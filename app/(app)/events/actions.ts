"use server";

import { headers } from "next/headers";
import { PAGE_SIZE } from "@/constants";
import { getDb } from "@/db";
import { auth } from "@/lib/auth";
import type { GetEventsByOrganiserResponse } from "@/types";

export const getEventsByOrganiser = async (
  page: number = 1,
): Promise<GetEventsByOrganiserResponse> => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session) return { success: false, error: "Unauthorised" };
    return {
      success: true,
      data: await getDb().query.events.findMany({
        where: { organiserEmail: session.user.email },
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
