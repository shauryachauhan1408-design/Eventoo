import { connection } from "next/server";
import { EventsPage } from "@/components/events-page";
import { getEventsByOrganiser } from "./actions";

export default async function Events() {
  await connection();
  const { success, data: events, error } = await getEventsByOrganiser();
  if (!success) return <div>{error}</div>;
  return (
    <div>
      <EventsPage events={events ?? []} />
    </div>
  );
}
