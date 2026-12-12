import { snakeCase } from "drizzle-orm/pg-core";

const app = snakeCase.schema("app");

export const eventReactionType = app.enum("type", ["like", "dislike"]);
export const eventAttendeeGender = app.enum("gender", [
  "male",
  "female",
  "others",
]);
