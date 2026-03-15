import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { services } from "@/lib/site-data";

export const APPOINTMENT_SLOT_MINUTES = 15;
const CLINIC_START_HOUR = 10;
const CLINIC_END_HOUR = 18;

export type AppointmentRecord = {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes?: string | null;
  createdAt: string;
};

export type BookingDraft = {
  name?: string;
  phone?: string;
  service?: string;
  appointmentDate?: string;
  appointmentTime?: string;
  notes?: string;
};

export const allowedServiceNames = services.map((service) => service.name);

function mapAppointment(record: {
  id: string;
  name: string;
  phone: string;
  service: string;
  appointmentDate: string;
  appointmentTime: string;
  notes: string | null;
  createdAt: Date;
}): AppointmentRecord {
  return {
    id: record.id,
    name: record.name,
    phone: record.phone,
    service: record.service,
    date: record.appointmentDate,
    time: record.appointmentTime,
    notes: record.notes,
    createdAt: record.createdAt.toISOString(),
  };
}

export async function readAppointments() {
  const appointments = await db.appointment.findMany({
    orderBy: { startAt: "asc" },
  });

  return appointments.map(mapAppointment);
}

export async function isSlotAvailable(date: string, time: string) {
  const existing = await db.appointment.findFirst({
    where: {
      appointmentDate: date,
      appointmentTime: time,
    },
    select: { id: true },
  });

  return !existing;
}

export function normalizeServiceName(service?: string) {
  if (!service) return undefined;
  const normalized = service.trim().toLowerCase();
  return allowedServiceNames.find((item) => item.toLowerCase() === normalized);
}

export function getMissingBookingFields(draft: BookingDraft) {
  const normalizedService = normalizeServiceName(draft.service);
  const missing: string[] = [];

  if (!draft.name) missing.push("name");
  if (!draft.phone) missing.push("phone number");
  if (!normalizedService) missing.push("service");
  if (!draft.appointmentDate) missing.push("appointment date");
  if (!draft.appointmentTime) missing.push("appointment time");

  return missing;
}

export function validateBookingDraft(draft: BookingDraft) {
  const normalizedService = normalizeServiceName(draft.service);
  if (!normalizedService) {
    return {
      ok: false as const,
      reason: `Please choose one of our services: ${allowedServiceNames.join(", ")}.`,
    };
  }

  if (!draft.appointmentDate || !draft.appointmentTime) {
    return {
      ok: false as const,
      reason: "Please share both the appointment date and time.",
    };
  }

  const slotCheck = validateSlot(draft.appointmentDate, draft.appointmentTime);
  if (!slotCheck.ok) {
    return slotCheck;
  }

  return {
    ok: true as const,
    normalizedService,
  };
}

export function validateSlot(date: string, time: string) {
  const dateValue = new Date(`${date}T${time}:00`);
  if (Number.isNaN(dateValue.getTime())) {
    return { ok: false as const, reason: "Please provide a valid appointment date and time." };
  }

  const [hoursString, minutesString] = time.split(":");
  const hours = Number(hoursString);
  const minutes = Number(minutesString);

  if (hours < CLINIC_START_HOUR || hours >= CLINIC_END_HOUR) {
    return {
      ok: false as const,
      reason: "Appointments are available between 10:00 AM and 6:00 PM.",
    };
  }

  if (minutes % APPOINTMENT_SLOT_MINUTES !== 0) {
    return {
      ok: false as const,
      reason: "Appointments must start on 15-minute intervals like 10:00, 10:15, or 10:30.",
    };
  }

  if (dateValue.getTime() <= Date.now()) {
    return {
      ok: false as const,
      reason: "Please choose a future appointment slot.",
    };
  }

  return { ok: true as const };
}

export async function createAppointment(draft: Required<BookingDraft>) {
  const startAt = new Date(`${draft.appointmentDate}T${draft.appointmentTime}:00`);

  try {
    const appointment = await db.appointment.create({
      data: {
        name: draft.name,
        phone: draft.phone,
        service: draft.service,
        appointmentDate: draft.appointmentDate,
        appointmentTime: draft.appointmentTime,
        startAt,
        durationMinutes: APPOINTMENT_SLOT_MINUTES,
        notes: draft.notes,
      },
    });

    return {
      ok: true as const,
      appointment: mapAppointment(appointment),
    };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        ok: false as const,
        reason: "That 15-minute slot is already booked. Please choose another time.",
      };
    }

    throw error;
  }
}
