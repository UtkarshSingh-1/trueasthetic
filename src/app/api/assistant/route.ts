import { NextRequest, NextResponse } from "next/server";
import {
  allowedServiceNames,
  createAppointment,
  getMissingBookingFields,
  isSlotAvailable,
  type BookingDraft,
  validateBookingDraft,
} from "@/lib/appointments";
import { getFallbackAssistantResponse } from "@/lib/assistant-fallback";
import { clinicInfo, services } from "@/lib/site-data";
import { Prisma } from "@prisma/client";

type AssistantMessage = {
  role: "user" | "assistant";
  content: string;
};

type GeminiAssistantResponse = {
  category: "service_support" | "booking" | "out_of_scope";
  reply: string;
  bookingDraft?: BookingDraft;
};

const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";
const apiKey = process.env.GEMINI_API_KEY;

function buildSystemPrompt() {
  return `
You are the booking assistant for ${clinicInfo.name}, a clinic that only helps with these services:
${services.map((service) => `- ${service.name}: ${service.summary}`).join("\n")}

Your role is strictly limited:
- Answer only questions related to the clinic services above.
- Help users book appointments for those services.
- Appointments are exactly 15 minutes. Never offer longer appointments.
- Never answer unrelated questions, general world knowledge, coding, politics, entertainment, shopping, or anything outside clinic services and appointment booking.
- If the request is outside scope, politely refuse and redirect to supported service questions or booking.

When the user wants to book, gather:
- name
- phone
- service
- appointmentDate in YYYY-MM-DD
- appointmentTime in HH:MM 24-hour format
- optional notes

Return JSON only with this shape:
{
  "category": "service_support" | "booking" | "out_of_scope",
  "reply": "short helpful reply",
  "bookingDraft": {
    "name": "optional",
    "phone": "optional",
    "service": "optional",
    "appointmentDate": "optional",
    "appointmentTime": "optional",
    "notes": "optional"
  }
}
`;
}

async function callGemini(messages: AssistantMessage[]) {
  if (!apiKey) {
    return {
      category: "out_of_scope",
      reply:
        "The assistant is not configured yet. Add GEMINI_API_KEY to enable service chat and booking.",
    } satisfies GeminiAssistantResponse;
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: messages.map((message) => ({
        role: message.role === "assistant" ? "model" : "user",
        parts: [{ text: message.content }],
      })),
      systemInstruction: {
        parts: [{ text: buildSystemPrompt() }],
      },
      generationConfig: {
        temperature: 0.3,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini request failed: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  return JSON.parse(text) as GeminiAssistantResponse;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { messages?: AssistantMessage[] };
    const messages = body.messages?.slice(-8) ?? [];

    if (messages.length === 0) {
      return NextResponse.json(
        {
          reply:
            "Ask about our services or share the service, date, time, name, and phone number to book a 15-minute appointment.",
        },
        { status: 200 }
      );
    }

    let assistantResponse: GeminiAssistantResponse;

    try {
      assistantResponse = await callGemini(messages);
    } catch (error) {
      console.error("Gemini fallback:", error);
      assistantResponse = getFallbackAssistantResponse(messages);
    }

    if (assistantResponse.category === "out_of_scope") {
      return NextResponse.json({
        reply:
          "I can only help with Skin Solutions services and 15-minute appointment booking. Ask about our services or share booking details to continue.",
      });
    }

    if (assistantResponse.category === "booking" && assistantResponse.bookingDraft) {
      const missing = getMissingBookingFields(assistantResponse.bookingDraft);
      if (missing.length > 0) {
        return NextResponse.json({
          reply: `${assistantResponse.reply} I still need your ${missing.join(", ")} to confirm a 15-minute appointment.`,
          bookingStatus: "needs_details",
        });
      }

      const draftValidation = validateBookingDraft(assistantResponse.bookingDraft);
      if (!draftValidation.ok) {
        return NextResponse.json({
          reply: draftValidation.reason,
          bookingStatus: "invalid",
        });
      }

      let slotAvailable = false;

      try {
        slotAvailable = await isSlotAvailable(
          assistantResponse.bookingDraft.appointmentDate!,
          assistantResponse.bookingDraft.appointmentTime!
        );
      } catch (error) {
        console.error("Database availability check failed:", error);
        return NextResponse.json({
          reply:
            "I gathered your booking details, but appointment storage is not reachable right now. Please try again shortly after the database connection is fixed.",
          bookingStatus: "database_unavailable",
        });
      }

      if (!slotAvailable) {
        return NextResponse.json({
          reply: "That 15-minute slot is not available anymore. Please choose another time.",
          bookingStatus: "conflict",
        });
      }

      let bookingResult;

      try {
        bookingResult = await createAppointment({
          name: assistantResponse.bookingDraft.name!,
          phone: assistantResponse.bookingDraft.phone!,
          service: draftValidation.normalizedService,
          appointmentDate: assistantResponse.bookingDraft.appointmentDate!,
          appointmentTime: assistantResponse.bookingDraft.appointmentTime!,
          notes: assistantResponse.bookingDraft.notes,
        });
      } catch (error) {
        console.error("Database booking failed:", error);

        if (error instanceof Prisma.PrismaClientInitializationError) {
          return NextResponse.json({
            reply:
              "I collected your booking details, but the appointment database is unreachable right now. Please reconnect the database and try again.",
            bookingStatus: "database_unavailable",
          });
        }

        throw error;
      }

      if (!bookingResult.ok) {
        return NextResponse.json({
          reply: bookingResult.reason,
          bookingStatus: "conflict",
        });
      }

      return NextResponse.json({
        reply: `Your 15-minute appointment for ${bookingResult.appointment.service} is booked for ${bookingResult.appointment.date} at ${bookingResult.appointment.time}. We will contact you on ${bookingResult.appointment.phone} if needed.`,
        bookingStatus: "confirmed",
        appointment: bookingResult.appointment,
      });
    }

    return NextResponse.json({
      reply: assistantResponse.reply,
      bookingStatus: "chat",
      supportedServices: allowedServiceNames,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        reply:
          "The assistant could not complete that request right now. Please ask about a Skin Solutions service or try booking again in a moment.",
      },
      { status: 500 }
    );
  }
}
