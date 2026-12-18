"use server";
import { EmptyFilter, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { PAGE_SIZE } from "@/constants";
import { getDb } from "@/db";
import { eventResponses } from "@/db/schema/events";
import { getAuthServer } from "@/lib/auth/server";
import type { GetEventResponsesResponse } from "@/types";

export const getEventResponses = async (
  eventId: string,
  page: number = 1,
  email?: string,
): Promise<GetEventResponsesResponse> => {
  try {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      return { success: false, error: "Unauthorised" };
    }
    const event = await getDb().query.events.findFirst({
      where: { id: eventId, organiserId: session.user.id },
      with: {
        responses: {
          with: { attendees: { columns: { id: true } } },
          where: { email: email ?? EmptyFilter },
          limit: PAGE_SIZE,
          offset: (page - 1) * PAGE_SIZE,
        },
      },
      columns: { name: true },
    });
    if (!event) {
      return { success: false, error: "Event not found" };
    }
    return {
      success: true,
      data: { name: event.name, responses: event.responses },
    };
  } catch (error) {
    console.error("Error at getEventResponses", error);
    return { success: false, error: "Internal Server Error" };
  }
};

export const deleteEventResponse = async (
  eventId: string,
  responseId: string,
): Promise<GetEventResponsesResponse> => {
  try {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      return { success: false, error: "Unauthorised" };
    }
    const event = await getDb().query.events.findFirst({
      where: { id: eventId, organiserId: session.user.id },
      columns: { id: true },
    });
    if (!event) {
      return { success: false, error: "Event not found" };
    }
    await getDb()
      .delete(eventResponses)
      .where(eq(eventResponses.id, responseId));
    revalidatePath(`/events/${eventId}/responses`);
    return { success: true };
  } catch (error) {
    console.error("Error at deleteEventResponse", error);
    return { success: false, error: "Internal Server Error" };
  }
};
