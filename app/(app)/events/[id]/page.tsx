import { getEvent } from "@/app/(app)/actions";

export default async function Event({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { success, data: event, error } = await getEvent(id);
  if (!success) return <div>{error}</div>;

  return <div>{JSON.stringify(event)}</div>;
}
