import { parseHeuristic } from '@/lib/parsing/heuristic';
import { parseSchemaOrg } from '@/lib/parsing/schema-org';
import type { EmailSource, Reservation } from '@/lib/types';

export interface EmailContent {
  subject: string;
  from: string;
  html?: string;
  text?: string;
}

/** Strip tags so heuristics can read HTML-only emails. */
export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?>|<\/(p|div|tr|li|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim();
}

/** Structured markup first; keyword heuristics only if there is none. */
export function parseEmail(email: EmailContent, source?: EmailSource): Reservation[] {
  if (email.html) {
    const structured = parseSchemaOrg(email.html, source);
    if (structured.length) return structured;
  }
  const text = email.text || (email.html ? htmlToText(email.html) : '');
  return parseHeuristic({ subject: email.subject, from: email.from, text }, source);
}
