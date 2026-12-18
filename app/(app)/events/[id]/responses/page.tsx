import { ArrowLeft, File } from "@gravity-ui/icons";
import { Avatar, Button, Card, Link } from "@heroui/react";
import { EmptyState } from "@/app/(app)/components/empty-state";
import { Pagination } from "@/app/(app)/components/pagination";
import { getEventResponses } from "./actions";
import { DeleteEventResponse } from "./components/delete-event-response";

export default async function EventResponses({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page: number; email: string }>;
}) {
  const { id } = await params;
  const { page, email } = await searchParams;
  const { success, data, error } = await getEventResponses(id, page, email);
  if (!success || !data) return <div>{error}</div>;

  return (
    <div className="flex w-full items-center justify-center">
      <div className="grid w-full max-w-2xl grid-cols-12 gap-4 p-4">
        <Link href={`/events/${id}`}>
          <Button variant="tertiary">
            <ArrowLeft />
          </Button>
        </Link>
        <Card className="col-span-12 flex h-auto flex-col sm:flex-row">
          <div className="flex flex-1 flex-col gap-3">
            <Card.Header className="gap-1">
              <Card.Title className="pe-8 text-2xl">{data.name}</Card.Title>
              <Card.Description>Manage Responses</Card.Description>
            </Card.Header>
          </div>
        </Card>
        <div className="col-span-12 flex flex-col gap-0.5 md:justify-between md:py-2">
          {data.responses.length === 0 ? (
            <EmptyState
              title="No Responses Found"
              description="Wait for your attendees to book"
            />
          ) : (
            data.responses.map((response) => (
              <Card
                key={response.id}
                className="w-full flex flex-row gap-3 p-1"
              >
                <Avatar className="size-14 rounded-xl bg-accent text-accent-foreground">
                  <File />
                </Avatar>
                <div className="flex flex-1 flex-col justify-center gap-1">
                  <Card.Title className="text-sm">{response.email}</Card.Title>
                  <Card.Description className="text-xs">
                    {response.attendees.length} Attendees
                  </Card.Description>
                  <DeleteEventResponse
                    eventId={id}
                    responseId={response.id}
                    responseEmail={response.email}
                  />
                </div>
              </Card>
            ))
          )}
          <div className="col-span-12">
            <Pagination />
          </div>
        </div>
      </div>
    </div>
  );
}
