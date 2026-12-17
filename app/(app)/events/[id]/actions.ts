"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { ZodError, z } from "zod/v4";
import { getDb } from "@/db";
import { events } from "@/db/schema/events";
import { getAuthServer } from "@/lib/auth/server";
import type { DeleteEventResponse, EditEventResponse } from "@/types";
import { editEventInput } from "./zod";

export const deleteEvent = async (id: string): Promise<DeleteEventResponse> => {
  try {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      return { success: false, error: "Unauthorised" };
    }
    const event = await getDb().query.events.findFirst({
      where: { id },
      columns: { id: true },
    });
    if (!event) {
      return { success: false, error: "Event not found" };
    }

    await getDb().delete(events).where(eq(events.id, id));
    return { success: true };
  } catch (error) {
    console.error("Error at deleteEvent", error);
    return { success: false, error: "Internal Server Error" };
  }
};

export const editEvent = async (
  _prevState: { success: boolean; error?: string },
  formData: FormData,
): Promise<EditEventResponse> => {
  try {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      return { success: false, error: "Unauthorised" };
    }
    const { eventId, ...parsedEventInput } = editEventInput.parse({
      eventId: formData.get("event_id") as string,
      posterKey: formData.get("poster_key") as string,
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      venue: formData.get("venue") as string,
      fee: formData.get("fee") as string,
      startDate: formData.get("start_date") as string,
      endDate: formData.get("end_date") as string,
      startTime: formData.get("start_time") as string,
      endTime: formData.get("end_time") as string,
      timeZone: formData.get("time_zone") as string,
      capacity: formData.get("capacity") as string,
    });

    const event = await getDb().query.events.findFirst({
      where: { id: eventId, organiserId: session.user.id },
      columns: { id: true },
    });
    if (!event) {
      return { success: false, error: "Event not found" };
    }

    await getDb()
      .update(events)
      .set({
        ...parsedEventInput,
      })
      .where(eq(events.id, eventId));
    revalidatePath(`/events/${event.id}`);

    return { success: true };
  } catch (error) {
    if (error instanceof ZodError) {
      return { success: false, error: z.prettifyError(error) };
    }
    console.error("Error at createEvent", error);
    return { success: false, error: "Internal Server Error" };
  }
};
