// app/libs/createEvent.ts
import getCurrentUser from './getCurrentUser';

export type CreateEventPayload = {
  name: string;
  detail: string;
  location: string;
  date: string;
  organizerId: number | string;
};

export type CreateEventResponse = {
  event_id: number;
  joining_code: string;
  [k: string]: any;
};

const DEFAULT_BASE = 'http://localhost:8080';

export default async function createEvent(
  name: string,
  detail: string,
  location: string,
  date: string
): Promise<CreateEventResponse> {
  const BASE_URL = (process.env.NEXT_PUBLIC_BASE_URL || DEFAULT_BASE).replace(/\/$/, '');
  const endpoint = `${BASE_URL}/events/`;

  // Get the current user's ID first
  const user = await getCurrentUser();
  
  if (!user) {
    throw new Error('User not authenticated. Please log in first.');
  }
  
  const organizerId = user.id;

  // Convert date to RFC3339 / ISO string
  const isoDate = (() => {
    try {
      const d = new Date(date);
      if (Number.isNaN(d.getTime())) throw new Error('Invalid date');
      return d.toISOString();
    } catch {
      return date;
    }
  })();

  const payload: CreateEventPayload = {
    name,
    detail,
    location,
    date: isoDate,
    organizerId,
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  const text = await res.text().catch(() => '');
  let data: any = undefined;

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Server returned non-JSON response: ${text}`);
  }

  if (!res.ok) {
    const message =
      (data && (data.message || data.error || data.detail)) ||
      `Request failed with status ${res.status}`;
    const error = new Error(message);
    (error as any).status = res.status;
    (error as any).response = data;
    throw error;
  }

  // The API returns { success, status_code, data: { event_id, joining_code } }
  // Extract the actual event data from the wrapper
  if (data.data) {
    return data.data as CreateEventResponse;
  }
  
  // Fallback if API returns data directly
  return data as CreateEventResponse;
}