import { getEvent } from "@/app/(app)/actions";
import { EditEvent } from "@/components/edit-event";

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
      <EditEvent event={event} />
    </div>
  );
}
