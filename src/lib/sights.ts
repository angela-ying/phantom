import { timePart } from '@/lib/dates';
import type { DayPart, SightsPlan } from '@/lib/types';

/** When each part of the day starts, and how long it usually lasts. */
export const DAY_PARTS: Record<DayPart, { label: string; start: string; hours: number }> = {
  anytime: { label: 'Anytime', start: '09:00', hours: 3 },
  morning: { label: 'Morning', start: '09:00', hours: 3 },
  afternoon: { label: 'Afternoon', start: '13:00', hours: 4 },
  evening: { label: 'Evening', start: '18:00', hours: 3 },
  'full-day': { label: 'Full day', start: '09:00', hours: 9 },
};

function hoursText(h: number): string {
  return `~${Number.isInteger(h) ? h : h.toFixed(1)} h`;
}

/** "Morning · ~3 h", "Full day", "Sightseeing · ~2 h". */
export function sightsLabel(plan: SightsPlan): string {
  const fixed = !!timePart(plan.start.local);
  if (fixed || !plan.part) {
    return plan.durationHours ? `Sightseeing · ${hoursText(plan.durationHours)}` : 'Sightseeing';
  }
  const part = DAY_PARTS[plan.part];
  if (plan.part === 'full-day' || (plan.part === 'anytime' && !plan.durationHours)) return part.label;
  return plan.durationHours ? `${part.label} · ${hoursText(plan.durationHours)}` : part.label;
}

/** Duration in hours, falling back to the part's usual length (or 2 h for fixed times). */
export function sightsHours(plan: SightsPlan): number {
  return plan.durationHours ?? (plan.part ? DAY_PARTS[plan.part].hours : 2);
}

/** Plans that take the whole day on the calendar (an all-day event) rather than a time slot. */
export function isAllDay(plan: SightsPlan): boolean {
  return !timePart(plan.start.local) && (plan.part === 'full-day' || plan.part === 'anytime');
}
