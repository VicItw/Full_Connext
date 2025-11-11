

export default async function joinEvent(joiningCode: string) {
  const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080';

  const response = await fetch(`${BACKEND_URL}/events/join`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      joining_code: joiningCode,
    }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error || `Join failed with status ${response.status}`);
  }

  return await response.json();
}
