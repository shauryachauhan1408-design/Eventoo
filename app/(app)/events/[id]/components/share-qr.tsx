"use client";
import { QrCode } from "@gravity-ui/icons";
import { AlertDialog, Button, ButtonGroup } from "@heroui/react";
import { useEffect, useRef, useState } from "react";
import { QRCode } from "react-qrcode-logo";

export function ShareQR({ eventId }: { eventId: string }) {
  const qrRef = useRef<QRCode | null>(null);
  const [url, setUrl] = useState("");
  useEffect(() => {
    setUrl(`${window.location.origin}/forms/${eventId}`);
  }, [eventId]);
  const handleDownload = () => qrRef.current?.download("png", "Eventoo");
  return (
    <AlertDialog>
      <Button aria-label="Share" variant="tertiary">
        <ButtonGroup.Separator />
        <QrCode /> Share
      </Button>
      <AlertDialog.Backdrop variant="blur">
        <AlertDialog.Container>
          <AlertDialog.Dialog>
            <AlertDialog.CloseTrigger />
            <AlertDialog.Body className="shadow-panel flex flex-col items-center rounded-3xl bg-surface p-4 text-center">
              <p className="text-sm text-muted">
                Share this QR code. Attendees can easily scan it to register.
              </p>
              <QRCode ref={qrRef} value={url} size={160} qrStyle="dots" />
              <Button
                className="mt-4"
                variant="primary"
                onClick={handleDownload}
              >
                Download QR Code
              </Button>
            </AlertDialog.Body>
            <AlertDialog.Footer />
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
