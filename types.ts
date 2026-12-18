import type { Event } from "@/db/types";

export type GetEventsByOrganiserResponse = {
  success: boolean;
  data?: Event[];
  error?: string;
};
export type SigninResponse = {
  success: boolean;
  error?: string;
};
export type SignupResponse = {
  success: boolean;
  error?: string;
  email?: string;
};

export type CreateEventResponseResponse = {
  success: boolean;
  error?: string;
};

export type CreateEventResponse = {
  success: boolean;
  error?: string;
};
export type EditEventResponse = {
  success: boolean;
  error?: string;
};
export type DeleteEventResponse = {
  success: boolean;
  error?: string;
};
export type GetEventResponsesResponse = {
  success: boolean;
  data?: {
    name: string;
    responses: {
      id: string;
      email: string;
      eventId: string;
      total_fee: number;
      attendees: {
        id: string;
      }[];
    }[];
  };
  error?: string;
};
export type DeleteEventResponseResponse = {
  success: boolean;
  error?: string;
};
export type GetEventResponse = {
  success: boolean;
  data?: Event;
  error?: string;
};

export type GetEventWithStatsResponse = {
  success: boolean;
  data?: {
    event: Event;
    attendee_count: number;
    view_count: number;
    like_count: number;
    dislike_count: number;
    response_count: number;
  };
  error?: string;
};
