"use server";

import { revalidatePath } from "next/cache";
import { ZodError, z } from "zod/v4";
import { PAGE_SIZE } from "@/constants";
import { getDb } from "@/db";
import { events } from "@/db/schema/events";
import { getAuthServer } from "@/lib/auth/server";
import type {
  CreateEventResponse,
  GetEventsByOrganiserResponse,
} from "@/types";
import { createEventInput } from "./zod";

export const getEventsByOrganiser = async (
  page: number = 1,
): Promise<GetEventsByOrganiserResponse> => {
  try {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      return { success: false, error: "Unauthorised" };
    }
    return {
      success: true,
      data: await getDb().query.events.findMany({
        where: { organiserId: session.user.id },
        orderBy: (events, { desc }) => desc(events.id),
        limit: PAGE_SIZE,
        offset: (page - 1) * PAGE_SIZE,
      }),
    };
  } catch (error) {
    console.error("Error at getEventsByOrganiser", error);
    return { success: false, error: "Internal Server Error" };
  }
};

export const createEvent = async (
  _prevState: { success: boolean; error?: string },
  formData: FormData,
): Promise<CreateEventResponse> => {
  try {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      return { success: false, error: "Unauthorised" };
    }
    const parsedEventInput = createEventInput.parse({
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

    await getDb()
      .insert(events)
      .values({
        ...parsedEventInput,
        organiserId: session.user.id,
        organiserEmail: session.user.email,
      });
    revalidatePath("/events");

    return { success: true };
  } catch (error) {
    if (error instanceof ZodError) {
      return { success: false, error: z.prettifyError(error) };
    }
    console.error("Error at createEvent", error);
    return { success: false, error: "Internal Server Error" };
  }
};
