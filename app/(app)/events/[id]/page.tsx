import { getEvent } from "@/app/(app)/actions";
import { EditEvent } from "@/components/edit-event";
import { EventPoster } from "@/components/event-poster";

export default async function Event({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { success, data: event, error } = await getEvent(id);
  if (!success || !event) return <div>{error}</div>;

  return (
    <div>
      <EventPoster posterKey={event.posterKey ?? undefined} />
      <EditEvent event={event} />
    </div>
  );
}
