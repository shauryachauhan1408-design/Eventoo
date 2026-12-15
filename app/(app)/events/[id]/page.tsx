import { getEventWithStats } from "@/app/(app)/actions";
import { EventPage } from "@/components/event-page";

export default async function Event({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { success, data, error } = await getEventWithStats(id);
  if (!success || !data) return <div>{error}</div>;

  return <EventPage data={data} />;
}
