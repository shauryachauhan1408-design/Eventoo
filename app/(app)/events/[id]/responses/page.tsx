import { ArrowLeft, File } from "@gravity-ui/icons";
import { Avatar, Button, Card, Link } from "@heroui/react";
import { Pagination } from "@/app/(app)/components/pagination";
import { getEventResponses } from "./actions";

export default async function EventResponses({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page: number }>;
}) {
  const { id } = await params;
  const { page } = await searchParams;
  const { success, data, error } = await getEventResponses(id, page);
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
              <Card.Title className="pe-8 text-2xl">Responses</Card.Title>
            </Card.Header>
          </div>
        </Card>
        <div className="col-span-12 flex flex-col gap-0.5 md:justify-between md:py-2">
          {data.map((response) => (
            <Card key={response.id} className="w-full flex flex-row gap-3 p-1">
              <Avatar className="size-14 rounded-xl bg-accent text-accent-foreground">
                <File />
              </Avatar>
              <div className="flex flex-1 flex-col justify-center gap-1">
                <Card.Title className="text-sm">{response.email}</Card.Title>
                <Card.Description className="text-xs">
                  {response.attendees.length} Attendees
                </Card.Description>
              </div>
            </Card>
          ))}
          <div className="col-span-12">
            <Pagination />
          </div>
        </div>
      </div>
    </div>
  );
}
