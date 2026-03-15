import { BookingDraft, normalizeServiceName } from "@/lib/appointments";
import { services } from "@/lib/site-data";

type AssistantMessage = {
  role: "user" | "assistant";
  content: string;
};

type FallbackReply = {
  reply: string;
  category: "service_support" | "booking" | "out_of_scope";
  bookingDraft?: BookingDraft;
};

const serviceKeywords = [
  { keywords: ["stretch", "marks"], service: "Stretch Mark Treatment" },
  { keywords: ["laser", "hair"], service: "Laser Hair Reduction" },
  { keywords: ["hydrafacial", "facial", "glow"], service: "Hydrafacial" },
  { keywords: ["peel", "pigmentation"], service: "Chemical Peel" },
  { keywords: ["ageing", "anti ageing", "anti-ageing", "fine lines"], service: "Anti-Ageing Skin Care" },
  { keywords: ["consultation", "not sure", "confused"], service: "Advanced Skin Consultation" },
];

function getLastUserMessage(messages: AssistantMessage[]) {
  return [...messages].reverse().find((message) => message.role === "user")?.content ?? "";
}

function extractPhone(text: string) {
  const match = text.match(/(\+?\d[\d\s-]{8,}\d)/);
  return match?.[1]?.replace(/\s+/g, " ").trim();
}

function extractDate(text: string) {
  return text.match(/\b\d{4}-\d{2}-\d{2}\b/)?.[0];
}

function extractTime(text: string) {
  return text.match(/\b([01]\d|2[0-3]):([0-5]\d)\b/)?.[0];
}

function extractName(text: string) {
  const match = text.match(/(?:my name is|i am|name is)\s+([a-zA-Z][a-zA-Z\s]{1,40})/i);
  return match?.[1]?.trim();
}

function extractService(text: string) {
  const lower = text.toLowerCase();

  for (const service of services) {
    if (lower.includes(service.name.toLowerCase())) {
      return service.name;
    }
  }

  for (const item of serviceKeywords) {
    if (item.keywords.every((keyword) => lower.includes(keyword))) {
      return item.service;
    }
  }

  return undefined;
}

function collectDraft(messages: AssistantMessage[]) {
  const userText = messages
    .filter((message) => message.role === "user")
    .map((message) => message.content)
    .join("\n");

  return {
    name: extractName(userText),
    phone: extractPhone(userText),
    service: normalizeServiceName(extractService(userText) ?? userText),
    appointmentDate: extractDate(userText),
    appointmentTime: extractTime(userText),
  } satisfies BookingDraft;
}

export function getFallbackAssistantResponse(messages: AssistantMessage[]): FallbackReply {
  const lastUserMessage = getLastUserMessage(messages);
  const lower = lastUserMessage.toLowerCase();

  const serviceMatch = extractService(lastUserMessage);
  if (
    lower.includes("book") ||
    lower.includes("appointment") ||
    lower.includes("slot") ||
    lower.includes("consultation")
  ) {
    const draft = collectDraft(messages);
    const missing: string[] = [];

    if (!draft.name) missing.push("name");
    if (!draft.phone) missing.push("phone number");
    if (!draft.service) missing.push("service");
    if (!draft.appointmentDate) missing.push("date in YYYY-MM-DD format");
    if (!draft.appointmentTime) missing.push("time in HH:MM 24-hour format");

    if (missing.length > 0) {
      return {
        category: "booking",
        bookingDraft: draft,
        reply: `I can help book your 15-minute appointment. Please share your ${missing.join(", ")}.`,
      };
    }

    return {
      category: "booking",
      bookingDraft: draft,
      reply: "Thanks, I have the details needed to try booking your 15-minute appointment.",
    };
  }

  if (serviceMatch) {
    const service = services.find((item) => item.name === serviceMatch);
    if (service) {
      return {
        category: "service_support",
        reply: `${service.name}: ${service.description} Common concerns include ${service.concerns.join(", ")}.`,
      };
    }
  }

  if (
    lower.includes("price") ||
    lower.includes("weather") ||
    lower.includes("news") ||
    lower.includes("movie") ||
    lower.includes("code")
  ) {
    return {
      category: "out_of_scope",
      reply:
        "I can only help with Skin Solutions services and 15-minute appointment booking.",
    };
  }

  return {
    category: "service_support",
    reply:
      "I can help with Hydrafacial, Chemical Peel, Stretch Mark Treatment, Laser Hair Reduction, Anti-Ageing Skin Care, and Advanced Skin Consultation. Ask about one of these services or share booking details.",
  };
}
