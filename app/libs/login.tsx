'use server';

export default async function loginUser(email: string, password: string) {
  const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080';

  const response = await fetch(`${BACKEND_URL}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    let message = `Login failed (status ${response.status})`;
    try {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const payload = await response.json();
        message = payload?.message || payload?.error || message;
      } else {
        const text = await response.text();
        message = text || message;
      }
    } catch {}
    throw new Error(message);
  }

  const data = await response.json();
  const token = data?.jwtToken;

  if (!token) throw new Error('No token received from server');
  return token;
}
