"use client";
import { useEffect } from "react";
import { createUniqueEventView } from "@/app/(app)/forms/[eventId]/actions";

export function EventViewTracker({ eventId }: { eventId: string }) {
  useEffect(() => {
    createUniqueEventView(eventId);
  }, [eventId]);
  return null;
}
