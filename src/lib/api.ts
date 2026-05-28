import type { Booking } from '../types';

const PDT_OFFSET = '-07:00';

/**
 * Converts a 12-hour label like "9AM" or "1PM" to a zero-padded 24-hour string,
 * e.g. "09" or "13".
 */
function parseSlotHour(label: string): string {
  const isPM = label.endsWith('PM');
  const hour = parseInt(label.replace(/[AP]M$/, ''), 10);
  let h24 = hour;
  if (isPM && hour !== 12) h24 = hour + 12;
  if (!isPM && hour === 12) h24 = 0; // midnight edge-case
  return String(h24).padStart(2, '0');
}

/**
 * Builds ISO 8601 datetime strings for the start and end of a pickup slot.
 * `pickupSlot` uses an en-dash, e.g. "9AM–11AM".
 * Returns strings like "2026-06-05T09:00:00-07:00".
 */
function buildEventTimes(pickupDate: string, pickupSlot: string): { startDate: string; endDate: string } {
  const [startLabel, endLabel] = pickupSlot.split('–');
  const startDate = `${pickupDate}T${parseSlotHour(startLabel)}:00:00${PDT_OFFSET}`;
  const endDate   = `${pickupDate}T${parseSlotHour(endLabel)}:00:00${PDT_OFFSET}`;
  return { startDate, endDate };
}

export async function submitPickupRequest(booking: Booking): Promise<void> {
  const webhookUrl = import.meta.env.VITE_WEBHOOK_URL;
  if (!webhookUrl) throw new Error('VITE_WEBHOOK_URL is not set');

  const { startDate, endDate } = buildEventTimes(booking.pickupDate, booking.pickupSlot);

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: booking.name,
      phone: booking.phone,
      dorm: booking.dorm,
      room: booking.room,
      items: booking.items,
      pickupDate: booking.pickupDate,
      pickupSlot: booking.pickupSlot,
      startDate,
      endDate,
    }),
  });

  if (!res.ok) throw new Error(`Webhook error: ${res.status}`);
}
