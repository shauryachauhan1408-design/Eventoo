import type {
  eventAttendees,
  eventReactions,
  eventResponses,
  events,
  eventViews,
} from "./schema/events";

export type Event = typeof events.$inferSelect;
export type EventView = typeof eventViews.$inferSelect;
export type EventReaction = typeof eventReactions.$inferSelect;
export type EventResponse = typeof eventResponses.$inferSelect;
export type EventAttendee = typeof eventAttendees.$inferSelect;
