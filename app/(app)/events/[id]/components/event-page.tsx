import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  File,
  Persons,
  ThumbsDown,
  ThumbsUp,
} from "@gravity-ui/icons";
import { Avatar, Button, ButtonGroup, Card } from "@heroui/react";
import { format, parse } from "date-fns";
import Link from "next/link";
import type { Event } from "@/db/types";
import { EventPoster } from "../../../components/event-poster";
import { DeleteEvent } from "./delete-event";
import { EditEvent } from "./edit-event";
import { ShareQR } from "./share-qr";

export function EventPage({
  data: { event, ...stats },
}: {
  data: {
    event: Event;
    attendee_count: number;
    view_count: number;
    like_count: number;
    dislike_count: number;
    response_count: number;
  };
}) {
  const formattedEventStartDate = format(
    parse(event.startDate, "yyyy-MM-dd", new Date()),
    "MMM dd, yyyy",
  );

  const formattedEventStartTime = format(
    parse(event.startTime, "HH:mm:ss", new Date()),
    "hh:mm a",
  );

  const formattedEventEndDate = format(
    parse(event.endDate, "yyyy-MM-dd", new Date()),
    "MMM dd, yyyy",
  );

  const formattedEventEndTime = format(
    parse(event.endTime, "HH:mm:ss", new Date()),
    "hh:mm a",
  );
  return (
    <div className="flex w-full items-center justify-center">
      <div className="grid w-full max-w-2xl grid-cols-12 gap-4 p-4">
        <Link href="/events">
          <Button variant="tertiary">
            <ArrowLeft />
          </Button>
        </Link>
        <Card className="col-span-12 flex h-auto min-h-38 flex-col sm:flex-row">
          <div className="flex flex-1 flex-col gap-3">
            <Card.Header className="gap-1">
              <Card.Title className="pe-8 text-2xl">{event.name}</Card.Title>
              <Card.Description>{event.description}</Card.Description>
            </Card.Header>
            <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground max-w-48">
                  {event.venue}
                </span>
                <span className="text-xs text-muted">Venue</span>
              </div>
              <div className="flex flex-col gap-2">
                <ButtonGroup variant="tertiary">
                  <EditEvent event={event} />

                  <DeleteEvent eventId={event.id} eventName={event.name} />
                  <ShareQR eventId={event.id} />
                </ButtonGroup>
              </div>
            </Card.Footer>
          </div>
        </Card>

        <div className="col-span-12 grid grid-cols-12 gap-4">
          <div className="col-span-12 grid grid-cols-12 gap-4 lg:col-span-6">
            <Card className="col-span-12">
              <Card.Header className="gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted uppercase">
                    Fee
                  </span>
                  <Card.Title className="pe-8 text-sm sm:text-base">
                    {event.fee} $
                  </Card.Title>
                  <Card.Description className="text-xs sm:text-sm">
                    Per Attendee
                  </Card.Description>
                </div>
              </Card.Header>
            </Card>
            <Card className="col-span-12">
              <Card.Header className="gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted uppercase">
                    Capacity
                  </span>
                  <Card.Title className="pe-8 text-sm sm:text-base">
                    {event.capacity}
                  </Card.Title>
                </div>
              </Card.Header>
            </Card>
            <div className="col-span-12 grid grid-cols-12 gap-4">
              <Card className="col-span-12 gap-2 sm:col-span-6">
                <Card.Content className="mt-1">
                  <p className="text-sm leading-4 font-medium">Starting</p>
                  <p className="text-sm text-muted">
                    {formattedEventStartDate}
                  </p>
                  <p className="text-sm text-muted">
                    {formattedEventStartTime}
                  </p>
                </Card.Content>
              </Card>
              <Card className="col-span-12 gap-2 sm:col-span-6">
                <Card.Content className="mt-1">
                  <p className="text-sm leading-4 font-medium">Concluding</p>
                  <p className="text-sm text-muted">{formattedEventEndDate}</p>
                  <p className="text-sm text-muted">{formattedEventEndTime}</p>
                </Card.Content>
              </Card>
            </div>
          </div>
          <Card className="col-span-12 min-h-50 overflow-hidden rounded-3xl lg:col-span-6">
            <EventPoster posterKey={event.posterKey ?? undefined} />
          </Card>
        </div>
        <div className="col-span-12">
          <div className="flex flex-col gap-0.5 md:justify-between md:py-2">
            <div className="grid grid-cols-12 gap-2">
              <Link
                href={`/events/${event.id}/responses`}
                className="col-span-6"
              >
                <Card className="flex flex-row gap-3 p-1 col-span-6 cursor-pointer">
                  <Avatar className="size-14 rounded-xl bg-accent text-accent-foreground">
                    <File />
                  </Avatar>
                  <div className="flex flex-1 flex-col justify-center gap-1">
                    <Card.Title className="text-sm">
                      {stats.response_count}
                    </Card.Title>
                    <Card.Description className="text-xs">
                      Responses
                    </Card.Description>
                    <ArrowUpRight
                      aria-label="Close banner"
                      className="absolute inset-e-3 top-3"
                    />
                  </div>
                </Card>
              </Link>
              <Card className="flex flex-row gap-3 p-1 col-span-6">
                <Avatar className="size-14 rounded-xl bg-accent text-accent-foreground">
                  <Persons />
                </Avatar>
                <div className="flex flex-1 flex-col justify-center gap-1">
                  <Card.Title className="text-sm">
                    {stats.attendee_count}
                  </Card.Title>
                  <Card.Description className="text-xs">
                    Total Attendees
                  </Card.Description>
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-12 gap-2">
              <Card className="flex flex-row gap-3 p-1 col-span-6">
                <Avatar className="size-14 rounded-xl bg-accent text-accent-foreground">
                  <ThumbsUp />
                </Avatar>
                <div className="flex flex-1 flex-col justify-center gap-1">
                  <Card.Title className="text-sm">
                    {stats.like_count}
                  </Card.Title>
                  <Card.Description className="text-xs">Likes</Card.Description>
                </div>
              </Card>
              <Card className="flex flex-row gap-3 p-1 col-span-6">
                <Avatar className="size-14 rounded-xl bg-accent text-accent-foreground">
                  <ThumbsDown />
                </Avatar>
                <div className="flex flex-1 flex-col justify-center gap-1">
                  <Card.Title className="text-sm">
                    {stats.like_count}
                  </Card.Title>
                  <Card.Description className="text-xs">
                    Dislikes
                  </Card.Description>
                </div>
              </Card>
            </div>
            <Card className="flex flex-row gap-3 p-1">
              <Avatar className="size-14 rounded-xl bg-accent text-accent-foreground">
                <Eye />
              </Avatar>
              <div className="flex flex-1 flex-col justify-center gap-1">
                <Card.Title className="text-sm">{stats.view_count}</Card.Title>
                <Card.Description className="text-xs">Views</Card.Description>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
