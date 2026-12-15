import { connection } from "next/server";
import { CreateEvent } from "@/components/create-event";
import { getEventsByOrganiser } from "./actions";

export default async function Events() {
  await connection();
  const { success, data: events, error } = await getEventsByOrganiser();
  if (!success) return <div>{error}</div>;
  return (
    <div className="flex justify-center items-center min-h-screen w-full">
      <div>
        {events?.map((event) => (
          <div key={event.id}>{JSON.stringify(event)}</div>
        ))}
      </div>
      <CreateEvent />
    </div>
  );
}
