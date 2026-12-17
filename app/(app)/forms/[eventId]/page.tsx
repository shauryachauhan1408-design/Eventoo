import type { Metadata } from "next";
import { getEventWithStats } from "@/app/(app)/actions";
import { EventViewTracker } from "@/app/(app)/forms/[eventId]/components/event-view-tracker";
import { getDb } from "@/db";
import { EventFormPage } from "./components/event-form-page";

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
  const { success, data, error } = await getEventWithStats(eventId);
  if (!success || !data) return <div>{error}</div>;

  return (
    <div>
      <EventViewTracker eventId={eventId} />
      <EventFormPage data={data} />
    </div>
  );
}
