import { connection } from "next/server";
import { getEventsByOrganiser } from "./actions";
import { EventsPage } from "./components/events-page";

export default async function Events({
  searchParams,
}: {
  searchParams: Promise<{ page: number }>;
}) {
  await connection();
  const { page } = await searchParams;
  const { success, data: events, error } = await getEventsByOrganiser(page);
  if (!success) return <div>{error}</div>;
  return (
    <div>
      <EventsPage events={events ?? []} />
    </div>
  );
}
