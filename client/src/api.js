const BASE = "/api";

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export function searchArtisans({ q = "", trade = "", location = "", verifiedOnly = false } = {}) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (trade) params.set("trade", trade);
  if (location) params.set("location", location);
  if (verifiedOnly) params.set("verifiedOnly", "true");
  return fetch(`${BASE}/artisans?${params.toString()}`).then(handle);
}

export function getTrades() {
  return fetch(`${BASE}/artisans/trades`).then(handle);
}

export function getArtisan(id) {
  return fetch(`${BASE}/artisans/${id}`).then(handle);
}

export function createBooking(payload) {
  return fetch(`${BASE}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handle);
}

export function getBooking(id) {
  return fetch(`${BASE}/bookings/${id}`).then(handle);
}
