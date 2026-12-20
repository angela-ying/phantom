/**
 * Finds travel confirmations in Gmail and turns them into reservations.
 * Read-only: uses the gmail.readonly scope and never modifies mail.
 */

import type { GoogleRequest } from '@/lib/google/http';
import { parseEmail, type EmailContent } from '@/lib/parsing';
import type { Reservation } from '@/lib/types';

const API = 'https://gmail.googleapis.com/gmail/v1/users/me';

/** Senders whose confirmations don't always use obvious subjects. */
const TRAVEL_SENDERS = [
  'airbnb.com', 'booking.com', 'expedia.com', 'hotels.com', 'vrbo.com', 'opentable.com',
  'resy.com', 'exploretock.com', 'getyourguide.com', 'viator.com', 'amtrak.com',
  'united.com', 'delta.com', 'aa.com', 'alaskaair.com', 'southwest.com', 'jetblue.com',
  'marriott.com', 'hilton.com', 'hyatt.com', 'ihg.com', 'hertz.com', 'avis.com', 'enterprise.com',
];

export function buildQuery(afterEpochSeconds?: number): string {
  const subjects = 'subject:(confirmation OR confirmed OR itinerary OR reservation OR booking OR "e-ticket" OR "your trip")';
  const senders = `from:(${TRAVEL_SENDERS.join(' OR ')})`;
  const window = afterEpochSeconds ? `after:${afterEpochSeconds}` : 'newer_than:1y';
  return `(${subjects} OR ${senders}) ${window} -in:chats -in:spam -in:trash`;
}

interface MessagePart {
  mimeType?: string;
  headers?: { name: string; value: string }[];
  body?: { data?: string; size?: number };
  parts?: MessagePart[];
}

export interface GmailMessage {
  id: string;
  internalDate?: string;
  payload?: MessagePart;
}

/** base64url -> UTF-8 string, without relying on TextDecoder (not on all RN engines). */
export function decodeBase64Url(data: string): string {
  const b64 = data.replace(/-/g, '+').replace(/_/g, '/');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const bytes: number[] = [];
  let buffer = 0;
  let bits = 0;
  for (const c of b64) {
    if (c === '=') break;
    const v = chars.indexOf(c);
    if (v < 0) continue;
    buffer = (buffer << 6) | v;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      bytes.push((buffer >> bits) & 0xff);
    }
  }
  return utf8(bytes);
}

function utf8(bytes: number[]): string {
  let out = '';
  for (let i = 0; i < bytes.length; ) {
    const b = bytes[i++];
    let cp: number;
    if (b < 0x80) cp = b;
    else if (b >> 5 === 0x6) cp = ((b & 0x1f) << 6) | (bytes[i++] & 0x3f);
    else if (b >> 4 === 0xe) cp = ((b & 0x0f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f);
    else
      cp =
        ((b & 0x07) << 18) | ((bytes[i++] & 0x3f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f);
    out += String.fromCodePoint(cp);
  }
  return out;
}

export function messageToEmail(msg: GmailMessage): EmailContent {
  const header = (name: string) =>
    msg.payload?.headers?.find((h) => h.name.toLowerCase() === name)?.value ?? '';
  let html: string | undefined;
  let text: string | undefined;
  const walk = (part?: MessagePart) => {
    if (!part) return;
    if (part.body?.data) {
      if (part.mimeType === 'text/html' && !html) html = decodeBase64Url(part.body.data);
      else if (part.mimeType === 'text/plain' && !text) text = decodeBase64Url(part.body.data);
    }
    part.parts?.forEach(walk);
  };
  walk(msg.payload);
  return { subject: header('subject'), from: header('from'), html, text };
}

export interface ScanResult {
  reservations: Reservation[];
  scannedMessageIds: string[];
}

/**
 * Scan for confirmations. Pass ids already processed to skip refetching them,
 * and `afterEpochSeconds` for incremental scans.
 */
export async function scanGmail(
  request: GoogleRequest,
  opts: { skipIds?: Set<string>; afterEpochSeconds?: number; maxMessages?: number; onProgress?: (done: number, total: number) => void } = {},
): Promise<ScanResult> {
  const q = buildQuery(opts.afterEpochSeconds);
  const max = opts.maxMessages ?? 300;
  const ids: string[] = [];
  let pageToken: string | undefined;
  do {
    const params = new URLSearchParams({ q, maxResults: '100' });
    if (pageToken) params.set('pageToken', pageToken);
    const page = await request<{ messages?: { id: string }[]; nextPageToken?: string }>(
      `${API}/messages?${params}`,
    );
    for (const m of page.messages ?? []) if (!opts.skipIds?.has(m.id)) ids.push(m.id);
    pageToken = page.nextPageToken;
  } while (pageToken && ids.length < max);

  const todo = ids.slice(0, max);
  const reservations: Reservation[] = [];
  const CONCURRENCY = 5;
  let done = 0;
  for (let i = 0; i < todo.length; i += CONCURRENCY) {
    const batch = await Promise.all(
      todo.slice(i, i + CONCURRENCY).map((id) => request<GmailMessage>(`${API}/messages/${id}?format=full`)),
    );
    for (const msg of batch) {
      const email = messageToEmail(msg);
      const receivedAt = msg.internalDate ? new Date(Number(msg.internalDate)).toISOString() : undefined;
      reservations.push(
        ...parseEmail(email, { messageId: msg.id, subject: email.subject, from: email.from, receivedAt }),
      );
    }
    done += batch.length;
    opts.onProgress?.(done, todo.length);
  }
  return { reservations, scannedMessageIds: todo };
}
