import { getDb } from "@/db";
import type { GetEventResponse, GetEventWithStatsResponse } from "@/types";

export const getEvent = async (id: string): Promise<GetEventResponse> => {
  try {
    const event = await getDb().query.events.findFirst({
      where: { id },
    });
    if (!event) {
      return { success: false, error: "Event not found" };
    }
    return { success: true, data: event };
  } catch (error) {
    console.error("Error at getEvent", error);
    return { success: false, error: "Internal Server Error" };
  }
};

export const getEventWithStats = async (
  id: string,
): Promise<GetEventWithStatsResponse> => {
  try {
    const event = await getDb().query.events.findFirst({
      where: { id },
      with: {
        attendees: { columns: { id: true } },
        views: { columns: { id: true } },
        likes: { columns: { id: true } },
        dislikes: { columns: { id: true } },
        responses: { columns: { id: true } },
      },
    });
    if (!event) {
      return { success: false, error: "Event not found" };
    }
    return {
      success: true,
      data: {
        event,
        attendee_count: event.attendees.length,
        view_count: event.views.length,
        like_count: event.likes.length,
        dislike_count: event.dislikes.length,
        response_count: event.responses.length,
      },
    };
  } catch (error) {
    console.error("Error at getEventWithStats", error);
    return { success: false, error: "Internal Server Error" };
  }
};
