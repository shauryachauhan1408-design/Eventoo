import { pgSchema, snakeCase, unique } from "drizzle-orm/pg-core";
import { uuidv7 } from "uuidv7";
import { eventAttendeeGender, eventReactionType } from "./enums";

export const neonAuth = pgSchema("neon_auth");

export const users = neonAuth.table("user", (t) => ({
  id: t.uuid().primaryKey(),
}));

export const app = snakeCase.schema("app");

export const events = app.table("events", (t) => ({
  id: t
    .uuid()
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  posterKey: t.text(),
  name: t.text().notNull(),
  description: t.text(),
  venue: t.text().notNull(),
  fee: t.integer().notNull().default(0),
  startDate: t.date({ mode: "string" }).notNull(),
  endDate: t.date({ mode: "string" }).notNull(),
  startTime: t.time().notNull(),
  endTime: t.time().notNull(),
  timeZone: t.text().notNull().default("Asia/Kolkata"),
  organiserId: t
    .uuid()
    .notNull()
    .references(() => users.id),
  organiserEmail: t.text().notNull(),
  capacity: t.integer().notNull().default(1),
}));

export const eventViews = app.table("event_views", (t) => ({
  id: t
    .uuid()
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  eventId: t
    .uuid()
    .notNull()
    .references(() => events.id, { onDelete: "cascade" }),
  visiterId: t.uuid().notNull().unique(),
}));

export const eventReactions = app.table(
  "event_reactions",
  (t) => ({
    id: t
      .uuid()
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    eventId: t
      .uuid()
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    visiterId: t.uuid().notNull(),
    type: eventReactionType().notNull(),
  }),
  (t) => [unique().on(t.eventId, t.visiterId)],
);

export const eventResponses = app.table("event_responses", (t) => ({
  id: t
    .uuid()
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  eventId: t
    .uuid()
    .notNull()
    .references(() => events.id, { onDelete: "cascade" }),
  total_fee: t.integer().notNull(),
  email: t.text().notNull(),
}));

export const eventAttendees = app.table("event_attendees", (t) => ({
  id: t
    .uuid()
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  eventId: t
    .uuid()
    .notNull()
    .references(() => events.id, { onDelete: "cascade" }),
  eventResponseId: t
    .uuid()
    .notNull()
    .references(() => eventResponses.id, { onDelete: "cascade" }),
  name: t.text().notNull(),
  age: t.integer().notNull(),
  gender: eventAttendeeGender().notNull(),
}));
