import type { Metadata } from "next";
import { getEvent } from "@/app/(app)/actions";
import { EventViewTracker } from "@/components/event-view-tracker";
import { getDb } from "@/db";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ eventId: string }>;
}): Promise<Metadata> {
  const { eventId } = await params;
  const event = await getDb().query.events.findFirst({
    where: { id: eventId },
    columns: { name: true, description: true },
  });
  if (!event) {
    return {
      title: "Eventoo | Event Not Found",
      description: "Managing events is super easy",
    };
  }
  return {
    title: `Eventoo | ${event.name}`,
    description: event.description || "Managing events is super easy",
  };
}

export default async function Form({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const { success, data: event, error } = await getEvent(eventId);
  if (!success) return <div>{error}</div>;

  return (
    <div>
      <EventViewTracker eventId={eventId} />
      <div>{JSON.stringify(event)}</div>
    </div>
  );
}
