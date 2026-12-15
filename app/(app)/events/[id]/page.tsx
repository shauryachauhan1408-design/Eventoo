import type { Metadata } from "next";
import { getEventWithStats } from "@/app/(app)/actions";
import { EventPage } from "@/components/event-page";
import { DitherGradientShader } from "@/components/ui/dither-gradient-shader";
import { getDb } from "@/db";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const event = await getDb().query.events.findFirst({
    where: { id },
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

export default async function Event({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { success, data, error } = await getEventWithStats(id);
  if (!success || !data) return <div>{error}</div>;

  return (
    <DitherGradientShader className="w-full h-full" accentColor="#8c6a00">
      <EventPage data={data} />
    </DitherGradientShader>
  );
}
