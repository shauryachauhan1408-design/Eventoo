import { connection } from "next/server";
import { getEventsByOrganiser } from "./actions";
import { EventsPage } from "./components/events-page";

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
