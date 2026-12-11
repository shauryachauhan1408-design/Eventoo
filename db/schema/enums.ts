import { pgEnum } from "drizzle-orm/pg-core";

export const eventReactionType = pgEnum("type", ["like", "dislike"]);
export const eventAttendeeGender = pgEnum("gender", [
  "male",
  "female",
  "others",
]);
