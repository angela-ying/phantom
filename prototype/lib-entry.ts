// Entry for the browser prototype: the app's real, framework-free trip logic.
export { addDays, datePart, daysBetween, formatDay, formatRange, formatTime, timePart, today } from '@/lib/dates';
export { demoReservations } from '@/lib/demo';
export { dayStops, directionsUrl, distanceKm, routeKm } from '@/lib/geo';
export { DAY_PARTS, sightsLabel } from '@/lib/sights';
export { buildTimeline } from '@/lib/timeline';
export { currentOrNextTrip, groupIntoTrips } from '@/lib/trips';
export { bestOrder } from '@/lib/geo';
export { guideFor } from '@/lib/guides';
export { leg, tourFor, walkingUrl } from '@/lib/walk';
export { AREAS } from '@/lib/areas';
export { planFromSuggestion, suggestPlans } from '@/lib/suggest';
export { cityKey } from '@/lib/areas';
export { tripChecks } from '@/lib/checks';
export { firstName, isFor, peopleLabel, tripPeople } from '@/lib/people';
export { acceptReservation, inboxItems, suggestTrip } from '@/lib/inbox';
