import { defineRelations } from "drizzle-orm";
import {
  eventAttendees,
  eventReactions,
  eventResponses,
  events,
  eventViews,
} from "./schema/events";

export const relations = defineRelations(
  { events, eventViews, eventReactions, eventResponses, eventAttendees },
  (r) => ({
    events: {
      responses: r.many.eventResponses({
        from: r.events.id,
        to: r.eventResponses.eventId,
      }),
      attendees: r.many.eventAttendees({
        from: r.events.id,
        to: r.eventAttendees.eventId,
      }),
      views: r.many.eventViews({
        from: r.events.id,
        to: r.eventViews.eventId,
      }),
      likes: r.many.eventReactions({
        from: r.events.id,
        to: r.eventReactions.eventId,
        where: { type: "like" },
        alias: "likes",
      }),
      dislikes: r.many.eventReactions({
        from: r.events.id,
        to: r.eventReactions.eventId,
        where: { type: "dislike" },
        alias: "dislikes",
      }),
    },
    eventResponses: {
      attendees: r.many.eventAttendees({
        from: r.eventResponses.id,
        to: r.eventAttendees.eventResponseId,
      }),
    },
  }),
);
