import type {
  eventAttendees,
  eventReactions,
  eventResponses,
  events,
  eventViews,
} from "./schema/events";

export type NewEvent = typeof events.$inferInsert;
export type NewEventView = typeof eventViews.$inferInsert;
export type NewEventReaction = typeof eventReactions.$inferInsert;
export type NewEventResponse = typeof eventResponses.$inferInsert;
export type NewEventAttendee = typeof eventAttendees.$inferInsert;
