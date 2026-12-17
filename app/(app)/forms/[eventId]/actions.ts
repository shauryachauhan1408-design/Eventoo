"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { uuidv7 } from "uuidv7";
import z, { ZodError } from "zod/v4";
import { getDb } from "@/db";
import {
  eventAttendees,
  eventReactions,
  eventResponses,
  eventViews,
} from "@/db/schema/events";
import type { NewEventAttendee } from "@/db/types";
import type { CreateEventResponseResponse } from "@/types";
import { createEventResponseInput } from "./zod";

export const createUniqueEventView = async (eventId: string) => {
  try {
    const cookieStore = await cookies();
    let visiterId = cookieStore.get("visiter_id")?.value;
    if (visiterId) {
      return;
    }

    visiterId = uuidv7();
    cookieStore.set("visiter_id", visiterId);
    await getDb().insert(eventViews).values({ visiterId, eventId });
    revalidatePath(`/events/${eventId}`);
  } catch (error) {
    console.error("Error at createUniqueEventView", error);
  }
};

export const createEventReaction = async (
  eventId: string,
  type: "like" | "dislike",
) => {
  try {
    const cookieStore = await cookies();
    const visiterId = cookieStore.get("visiter_id")?.value;
    if (!visiterId) {
      return;
    }
    const reaction = await getDb().query.eventReactions.findFirst({
      where: { visiterId, eventId },
    });
    if (reaction) {
      await getDb()
        .update(eventReactions)
        .set({ type })
        .where(
          and(
            eq(eventReactions.visiterId, visiterId),
            eq(eventReactions.eventId, eventId),
          ),
        );
    } else {
      await getDb().insert(eventReactions).values({ visiterId, eventId, type });
    }
    revalidatePath(`/events/${eventId}`);
  } catch (error) {
    console.error("Error at createEventReaction", error);
  }
};

export const createEventResponse = async (
  _prevState: { success: boolean; error?: string },
  formData: FormData,
): Promise<CreateEventResponseResponse> => {
  try {
    const formAttendeeCount = formData.get("attendee_count") as string;
    const { email, eventId, attendeeCount, attendees } =
      createEventResponseInput.parse({
        email: formData.get("email") as string,
        eventId: formData.get("event_id") as string,
        attendeeCount: formAttendeeCount,
        attendees: Array.from(
          { length: Number(formAttendeeCount) },
          (_, i) => ({
            name: formData.get(`attendee-${i}-name`) as string,
            age: formData.get(`attendee-${i}-age`) as string,
            gender: formData.get(`attendee-${i}-gender`) as string,
          }),
        ),
      });
    const event = await getDb().query.events.findFirst({
      where: { id: eventId },
      columns: { fee: true, capacity: true },
      with: { attendees: { columns: { id: true } } },
    });
    if (!event) {
      return { success: false, error: "Event not found" };
    }
    const remSeats = event.capacity - event.attendees.length;
    if (remSeats === 0) {
      return { success: false, error: "Event is full" };
    } else if (remSeats < attendeeCount) {
      return {
        success: false,
        error: `Only ${remSeats} seats remain available`,
      };
    }
    await getDb().transaction(async (tx) => {
      const [dbEventResponse] = await tx
        .insert(eventResponses)
        .values({ email, eventId, total_fee: event.fee * attendeeCount })
        .returning();
      const dbEventAttendees: NewEventAttendee[] = attendees.map(
        (attendee) => ({
          eventId,
          eventResponseId: dbEventResponse.id,
          ...attendee,
        }),
      );
      await tx.insert(eventAttendees).values(dbEventAttendees);
    });

    return { success: true };
  } catch (error) {
    if (error instanceof ZodError) {
      return { success: false, error: z.prettifyError(error) };
    }
    console.error("Error at createEventResponse", error);
    return { success: false, error: "Internal Server Error" };
  }
};
