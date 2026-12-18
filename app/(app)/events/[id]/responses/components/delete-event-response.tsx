"use client";

import { TrashBin } from "@gravity-ui/icons";
import { AlertDialog, Button, toast } from "@heroui/react";
import { deleteEventResponse } from "../actions";

export function DeleteEventResponse({
  eventId,
  responseId,
  responseEmail,
}: {
  eventId: string;
  responseId: string;
  responseEmail: string;
}) {
  const handleDelete = async () => {
    try {
      const { success, error } = await deleteEventResponse(eventId, responseId);
      if (!success) {
        toast.danger(error);
        return;
      }
      toast.success("Response Deleted.");
    } catch (error) {
      console.error(error);
      toast.danger("Something went wrong");
    }
  };
  return (
    <AlertDialog>
      <Button
        isIconOnly
        aria-label="Delete"
        variant="danger-soft"
        className="absolute inset-e-3 top-3"
      >
        <TrashBin />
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
                This will permanently delete response from{" "}
                <strong>{responseEmail}</strong>
                and all of its data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button slot="close" variant="danger" onClick={handleDelete}>
                Delete Response
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
