// src/frontend/lib/api.ts
const BASE_URL = "http://localhost:8080";

export const api = {
getSession: async (sessionId: string) => {
    const res = await fetch(`${BASE_URL}/sessions/${sessionId}`);
    if (!res.ok) throw new Error("Failed to fetch session");
    return res.json();
  },

  getEvents: async (sessionId: string) => {
    const res = await fetch(`${BASE_URL}/events/${sessionId}`);
    if (!res.ok) throw new Error("Failed to fetch events");
    return res.json();
  },

  getInsights: async (sessionId: string) => {
    const res = await fetch(`${BASE_URL}/insights/${sessionId}`);
    if (!res.ok) throw new Error("Failed to fetch insights");
    return res.json();
  }
};
