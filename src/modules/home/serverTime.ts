// src/common/utils/serverClock.ts

import api from "@/services/api";
import { HOME_ENDPOINTS } from "./endpoints";

let offsetMs = 0;
let lastRoundTripMs = 0;

export async function syncServerClock() {
  const t0 = Date.now();

  try {
    const response = await api.get(HOME_ENDPOINTS.serverTime);
    const t1 = Date.now();

    const roundTripMs = t1 - t0;
    const serverTime = new Date(response.data.data.serverTime).getTime();

    // Assume the request and response each took half the round trip.
    // The server's clock, at the moment it handled the request,
    // should line up with "t0 + half the round trip" on our own clock.
    const estimatedDeviceTimeAtServerMoment = t0 + roundTripMs / 2;

    offsetMs = serverTime - estimatedDeviceTimeAtServerMoment;
    lastRoundTripMs = roundTripMs;
  } catch {
    // Sync failed — keep whatever offset we already had (possibly 0,
    // on first load). Deliberately not throwing: a failed clock sync
    // should never block the app from rendering or starting a session.
  }
}

export function getCorrectedNow() {
  return Date.now() + offsetMs;
}

export function getLastRoundTripMs() {
  return lastRoundTripMs;
}
