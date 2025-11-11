// app/libs/getCurrentUser.ts
const DEFAULT_BASE = 'http://localhost:8080';

export type UserInfo = {
  id: number;
  username?: string;
  email?: string;
  job_title?: string;
  [key: string]: any;
};

/**
 * Fetch the current user from /users/me.
 * Returns normalized { id, username, ... } or null if not logged in.
 */
export default async function getCurrentUser(): Promise<UserInfo | null> {
  const BASE_URL = (process.env.NEXT_PUBLIC_BASE_URL || DEFAULT_BASE).replace(/\/$/, '');
  const endpoint = `${BASE_URL}/users/me`;

  try {
    const res = await fetch(endpoint, {
      method: 'GET',
      credentials: 'include', // include cookies for session auth
    });

    const text = await res.text().catch(() => '');
    let data: any = {};

    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      console.warn('getCurrentUser: Non-JSON response:', text);
      return null;
    }

    // Handle unauthenticated or failed response
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        console.warn('getCurrentUser: not logged in');
        return null;
      }
      console.warn(`getCurrentUser: failed (${res.status})`, data);
      return null;
    }

    // Some APIs return { data: {...} }
    const userData = data.data ?? data;

    // Expect { user_id: number | string, username: string, ... }
    // Convert user_id to number if it's a string
    const userId = typeof userData.user_id === 'string' 
      ? parseInt(userData.user_id, 10) 
      : userData.user_id;

    if (typeof userId !== 'number' || isNaN(userId)) {
      console.warn('getCurrentUser: invalid or missing user_id', userData);
      return null;
    }

    const user: UserInfo = {
      id: userId,
      username: userData.username,
      email: userData.email,
      job_title: userData.job_title,
      ...userData,
    };

    return user;
  } catch (err) {
    console.error('getCurrentUser: unexpected error', err);
    return null;
  }
}