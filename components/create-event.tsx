"use client";
import { Plus } from "@gravity-ui/icons";
import {
  Button,
  Input,
  Label,
  Modal,
  Spinner,
  TextArea,
  TimeField,
  toast,
} from "@heroui/react";
import { useFiles } from "files-sdk/react";
import { type ChangeEvent, useActionState, useEffect, useState } from "react";
import { createEvent } from "@/app/(app)/events/actions";
import { PickDate } from "./date-picker";

export function CreateEvent() {
  const [imageKey, setImageKey] = useState("");
  const [open, setOpen] = useState(false);
  const files = useFiles({
    endpoint: "/api/files",
  });
  const [state, formAction, pending] = useActionState(createEvent, {
    success: false,
  });
  useEffect(() => {
    if (state.error) {
      toast.danger(state.error);
    } else if (state.success) {
      toast.success("Event Created");
      setOpen(false);
    }
  }, [state]);
  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (!e.target.files) return;

    try {
      const { key } = await files.upload(e.target.files[0]);
      setImageKey(key);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <Modal onOpenChange={setOpen} isOpen={open}>
      <Button isIconOnly aria-label="Create Event">
        <Plus />
      </Button>
      <Modal.Backdrop variant="blur">
        <Modal.Container placement="center">
          <form action={formAction}>
            <Modal.Dialog>
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading>Create Event</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <div className="w-full flex flex-col items-center justify-center gap-4">
                  <div className="grid grid-cols-1 w-full md:grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1 w-full md:col-span-1">
                      <Label htmlFor="poster">Poster</Label>
                      <Input
                        id="poster"
                        type="file"
                        variant="secondary"
                        onChange={handleUpload}
                        accept="image/*"
                      />
                    </div>
                    <div className="flex flex-col gap-1 w-full md:col-span-1">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Taylor Swift Concert"
                        type="text"
                        variant="secondary"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 w-full">
                    <Label htmlFor="description">Description</Label>
                    <TextArea
                      id="description"
                      name="description"
                      variant="secondary"
                    />
                  </div>
                  <div className="grid grid-cols-1 w-full md:grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1 w-full md:col-span-1">
                      <Label htmlFor="venue">Venue</Label>
                      <Input
                        id="venue"
                        name="venue"
                        placeholder="Delhi, India"
                        variant="secondary"
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col gap-1 w-full md:col-span-1">
                      <Label htmlFor="fee">Fee</Label>
                      <Input
                        id="fee"
                        name="fee"
                        placeholder="100"
                        type="number"
                        min={0}
                        variant="secondary"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 w-full md:grid-cols-2 gap-2">
                    <PickDate name="start_date" />
                    <PickDate name="end_date" />
                  </div>
                  <div className="grid grid-cols-1 w-full md:grid-cols-2 gap-2">
                    <TimeField
                      className="flex flex-col gap-1 w-full md:col-span-1"
                      name="start_time"
                    >
                      <Label>Start time</Label>
                      <TimeField.Group variant="secondary">
                        <TimeField.Input>
                          {(segment) => <TimeField.Segment segment={segment} />}
                        </TimeField.Input>
                      </TimeField.Group>
                    </TimeField>
                    <TimeField
                      className="flex flex-col gap-1 w-full md:col-span-1"
                      name="end_time"
                    >
                      <Label>End time</Label>
                      <TimeField.Group variant="secondary">
                        <TimeField.Input>
                          {(segment) => <TimeField.Segment segment={segment} />}
                        </TimeField.Input>
                      </TimeField.Group>
                    </TimeField>
                  </div>
                  <div className="grid grid-cols-1 w-full md:grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1 w-full md:col-span-1">
                      <Label htmlFor="time_zone">Time Zone</Label>
                      <Input
                        id="time_zone"
                        name="time_zone"
                        placeholder="Asia/Kolkata"
                        type="text"
                        variant="secondary"
                      />
                    </div>
                    <div className="flex flex-col gap-1 w-full md:col-span-1">
                      <Label htmlFor="capacity">Capacity</Label>
                      <Input
                        id="capacity"
                        name="capacity"
                        placeholder="12"
                        type="text"
                        variant="secondary"
                      />
                    </div>
                  </div>

                  <Input hidden value={imageKey} name="poster_key" readOnly />
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button type="submit" isDisabled={pending}>
                  {pending ? <Spinner size="sm" color="current" /> : "Create"}
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </form>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
