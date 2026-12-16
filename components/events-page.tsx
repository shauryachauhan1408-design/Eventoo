import { ArrowUpRight, Person } from "@gravity-ui/icons";
import { Button, ButtonGroup, Card } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import type { NewEvent as Event } from "@/db/types";
import { CreateEvent } from "./create-event";
import { EventPoster } from "./event-poster";

export function EventsPage({ events }: { events: Event[] }) {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="grid w-full max-w-2xl grid-cols-12 gap-4 p-4">
        <Card className="col-span-12">
          <Card.Header>
            <div className="grid grid-cols-12">
              <div className="flex justify-start items-center col-span-3 gap-2">
                <Image src="/icon.svg" width={24} height={24} alt="Eventoo" />
                <h1 className="text-[18px] hidden md:block">Eventoo</h1>
              </div>
              <div className="col-span-6" />
              <div className="flex justify-end items-center col-span-3 gap-2">
                <ButtonGroup variant="tertiary">
                  <CreateEvent />
                  <Button isIconOnly aria-label="User">
                    <ButtonGroup.Separator />
                    <Person />
                  </Button>
                </ButtonGroup>
              </div>
            </div>
          </Card.Header>
        </Card>
        {events.length === 0 ? (
          <div>No Events Found</div>
        ) : (
          events.map((event) => (
            <Link
              href={`/events/${event.id}`}
              className="col-span-12 md:col-span-6 flex flex-col gap-0.5 cursor-pointer"
              key={event.id}
            >
              <Card className="col-span-12 min-h-50 overflow-hidden rounded-3xl md:col-span-6">
                <EventPoster posterKey={event.posterKey ?? undefined} />
              </Card>
              <Card>
                <Card.Header>
                  <Card.Title>{event.name}</Card.Title>
                  <Card.Description>{event.venue}</Card.Description>
                  <ArrowUpRight
                    aria-label="Close banner"
                    className="absolute inset-e-3 top-3"
                  />
                </Card.Header>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
