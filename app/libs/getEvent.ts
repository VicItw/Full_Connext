

export default async function getEvent(eventId: string) {
  const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080';

  const response = await fetch(`${BACKEND_URL}/events/${eventId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Failed to get event details');
  }

  const data = await response.json();
  return data.data;
}
