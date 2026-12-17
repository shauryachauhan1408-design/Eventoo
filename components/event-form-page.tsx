"use client";
import { Eye, ThumbsDown, ThumbsUp } from "@gravity-ui/icons";
import {
  Button,
  ButtonGroup,
  Card,
  Input,
  Label,
  ListBox,
  NumberField,
  Select,
  Spinner,
  toast,
} from "@heroui/react";
import { format, parse } from "date-fns";
import { useActionState, useEffect, useState } from "react";
import { uuidv7 } from "uuidv7";
import {
  createEventReaction,
  createEventResponse,
} from "@/app/(app)/forms/[eventId]/actions";
import type { NewEvent as Event } from "@/db/types";
import { EventPoster } from "./event-poster";

export function EventFormPage({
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
  const [attendeeCount, setAttendeeCount] = useState(1);
  const [state, formAction, pending] = useActionState(createEventResponse, {
    success: false,
  });
  useEffect(() => {
    if (state.error) {
      toast.danger(state.error);
    } else if (state.success) {
      toast.success("Submit Success");
    }
  }, [state]);
  const handleReaction = async (reaction: "like" | "dislike") => {
    try {
      if (!event.id) return;
      await createEventReaction(event.id, reaction);
    } catch (error) {
      console.error(error);
      toast.danger("Something went wrong");
    }
  };
  return (
    <div className="flex w-full items-center justify-center">
      <div className="grid w-full max-w-2xl grid-cols-12 gap-4 p-4">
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
              <ButtonGroup variant="tertiary">
                <Button>
                  <Eye />
                  <span className="text-xs font-semibold">
                    {stats.view_count}
                  </span>
                </Button>
                <Button
                  aria-label="Like"
                  onClick={async () => handleReaction("like")}
                >
                  <ButtonGroup.Separator />
                  <ThumbsUp />
                  <span className="text-xs font-semibold">
                    {stats.like_count}
                  </span>
                </Button>
                <Button
                  aria-label="Dislike"
                  onClick={async () => handleReaction("dislike")}
                >
                  <ButtonGroup.Separator />
                  <ThumbsDown />
                  <span className="text-xs font-semibold">
                    {stats.dislike_count}
                  </span>
                </Button>
              </ButtonGroup>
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
                    Availability
                  </span>
                  <Card.Title className="pe-8 text-sm sm:text-base">
                    {Number(event.capacity) - stats.attendee_count}/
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
        <form action={formAction} className="col-span-12">
          <Card className="col-span-12 rounded-3xl">
            <Card.Content>
              <div className="w-full flex flex-col items-center justify-center gap-4">
                <div className="grid grid-cols-1 w-full md:grid-cols-2 gap-2">
                  <div className="flex flex-col gap-1 w-full md:col-span-1">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      placeholder="jane@example.com"
                      type="email"
                      variant="secondary"
                    />
                  </div>
                  <div className="flex flex-col gap-1 w-full md:col-span-1">
                    <NumberField
                      className="w-full"
                      variant="secondary"
                      defaultValue={attendeeCount}
                      value={attendeeCount}
                      minValue={1}
                      name="attendee_count"
                      onChange={(count) => setAttendeeCount(count)}
                    >
                      <Label>No. of People</Label>
                      <NumberField.Group>
                        <NumberField.DecrementButton />
                        <NumberField.Input />
                        <NumberField.IncrementButton />
                      </NumberField.Group>
                    </NumberField>
                  </div>
                </div>
                {Array.from({ length: attendeeCount }, (_, i) => (
                  <div
                    key={uuidv7()}
                    className="grid grid-cols-1 w-full md:grid-cols-2 gap-2"
                  >
                    <div className="flex flex-col gap-1 w-full md:col-span-2">
                      <Label htmlFor={`attendee-${i}-name`}>Name</Label>
                      <Input
                        id={`attendee-${i}-name`}
                        name={`attendee-${i}-name`}
                        placeholder="Jane Doe"
                        variant="secondary"
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col gap-1 w-full md:col-span-1">
                      <Label htmlFor={`attendee-${i}-age`}>Age</Label>
                      <Input
                        id={`attendee-${i}-age`}
                        name={`attendee-${i}-age`}
                        placeholder="22"
                        variant="secondary"
                        type="number"
                      />
                    </div>
                    <div className="flex flex-col gap-1 w-full md:col-span-1">
                      <Select
                        className="w-full"
                        placeholder="Select one"
                        variant="secondary"
                        id={`attendee-${i}-gender`}
                        name={`attendee-${i}-gender`}
                      >
                        <Label>Gender</Label>
                        <Select.Trigger>
                          <Select.Value />
                          <Select.Indicator />
                        </Select.Trigger>
                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="male" textValue="male">
                              Male
                              <ListBox.ItemIndicator />
                            </ListBox.Item>
                            <ListBox.Item id="female" textValue="female">
                              Female
                              <ListBox.ItemIndicator />
                            </ListBox.Item>
                            <ListBox.Item id="others" textValue="others">
                              Others
                              <ListBox.ItemIndicator />
                            </ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>
                    </div>
                  </div>
                ))}
                <Input hidden readOnly value={event.id} name="event_id" />
                <div className="w-full flex justify-between items-center flex-row-reverse">
                  <Button type="submit" isDisabled={pending}>
                    {pending ? <Spinner size="sm" color="current" /> : "Book"}
                  </Button>
                  <span>
                    <span className="mr-2">Total</span>
                    <span className="font-semibold">
                      ${Number(event.fee) * attendeeCount}
                    </span>
                  </span>
                </div>
              </div>
            </Card.Content>
          </Card>
        </form>
      </div>
    </div>
  );
}
