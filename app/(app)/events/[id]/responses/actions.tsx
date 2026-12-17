import { PAGE_SIZE } from "@/constants";
import { getDb } from "@/db";
import { getAuthServer } from "@/lib/auth/server";
import type { GetEventResponsesResponse } from "@/types";

export const getEventResponses = async (
  eventId: string,
  page: number = 1,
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
          limit: PAGE_SIZE,
          offset: (page - 1) * PAGE_SIZE,
        },
      },
      columns: { id: true },
    });
    if (!event) {
      return { success: false, error: "Event not found" };
    }
    return { success: true, data: event.responses };
  } catch (error) {
    console.error("Error at getEventResponses", error);
    return { success: false, error: "Internal Server Error" };
  }
};
