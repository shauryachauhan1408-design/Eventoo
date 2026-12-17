"use client";

import { TrashBin } from "@gravity-ui/icons";
import { AlertDialog, Button, ButtonGroup, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { deleteEvent } from "@/app/(app)/events/[id]/actions";

export function DeleteEvent({
  eventId,
  eventName,
}: {
  eventId: string;
  eventName: string;
}) {
  const router = useRouter();
  const handleDelete = async () => {
    try {
      const { success, error } = await deleteEvent(eventId);
      if (!success) {
        toast.danger(error);
        return;
      }
      toast.success("Event Deleted. Redirecting...");
      router.push("/events");
    } catch (error) {
      console.error(error);
      toast.danger("Something went wrong");
    }
  };
  return (
    <AlertDialog>
      <Button aria-label="Delete" variant="tertiary">
        <ButtonGroup.Separator />
        <TrashBin /> Delete
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-100">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>
                Delete event permanently?
              </AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>{eventName}</strong> event
                and all of its data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button slot="close" variant="danger" onClick={handleDelete}>
                Delete Event
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
