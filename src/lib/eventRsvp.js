// lib/eventRsvp.js
// Shared config and helpers for the RSVP popup on the Sales Meet calendar.

import { format, isValid, parseISO } from 'date-fns';

/**
 * HubSpot RSVP form used by the Sales Meet calendar.
 *
 * Verified against the live form (portal 21626983, region na2):
 *  - the form renders "Full Name" / "Phone No." / "Email" plus one event field;
 *  - that event field is a contact property holding the event as
 *    `<code> DD/MM/YYYY` (e.g. `HP 26/12/2026`), so we only ever supply its
 *    value — the visitor never picks an event themselves;
 *  - HubSpot's embed pre-populates form fields from the query string of the
 *    page URL, so the value has to be on the URL *before* the form is created.
 *
 * The property must actually be ON the form (a "Hidden field" module is the
 * right one) — HubSpot stores nothing for a value whose field the form does not
 * render, so removing the field from the form silently drops the event.
 *
 * The property has been renamed in the portal before (it shipped as
 * `when_are_you_meeting_us` and is now `site_location__date`), so every known
 * internal name is prefilled — HubSpot ignores params that match no field.
 *
 * Its options are checked by HubSpot's own validator before a submission is
 * accepted (`POST .../submissions-validation/v1/validate/<portal>/<form>`), so a
 * value that is not byte-identical to an option is silently dropped. The live
 * list (2026-12-24) is: HP 26/12/2026, AD 20/12/2026, EC 05/12/2026,
 * GP 13/12/2026, GMH 01/11/2026, GMH 4/10/2026, GMH 27/09/2026, GMH 20/09/2026,
 * GH 06/09/2026, GMH 22/03/2026, GMH 29/03/2026, AT 5/04/2026, GV 12/04/2026,
 * GV 19/04/2026, GH 26/04/2026, GH 10/05/2026, GH 17/05/2026, GH 24/05/2026,
 * GH 30/05/2026, AT 26/05/2026, GV 3/06/2026, GV 11/06/2026.
 * Note the inconsistent zero-padding in that list (`GMH 4/10/2026`, not
 * `04/10/2026`), so when adding an event on a single-digit day either add the
 * HubSpot option with the padded date or pin the exact string with
 * `hubspotValue` on the event.
 *
 * When adding a new Sales Meet, make sure the value produced by
 * `getRsvpEventValue()` matches an existing option of that property exactly.
 * Set `rsvpCode` (e.g. "HP") on the event to pin the short code, or
 * `hubspotValue` to pin the whole option string.
 */
export const RSVP_FORM = {
  portalId: '21626983',
  formId: '32a66b29-2a52-4d80-8e72-a0f2226058f0',
  region: 'na2',
  scriptUrl: 'https://js.hsforms.net/forms/v2.js',
  scriptId: 'flivv-rsvp-hubspot-form',
  // Internal names of the HubSpot contact property carrying the event.
  eventProperties: ['site_location__date', 'when_are_you_meeting_us'],
};

// Property the form currently uses; prefilled first, and used in fallback links.
export const RSVP_EVENT_PROPERTY = RSVP_FORM.eventProperties[0];

// Words that carry no location meaning when deriving a short code ("HP").
const GENERIC_WORDS = new Set([
  'a', 'an', 'and', 'at', 'by', 'event', 'for', 'in', 'meet', 'meeting',
  'meets', 'of', 'sale', 'sales', 'session', 'the', 'with',
]);

/** Event date as `DD/MM/yyyy`, in the visitor's timezone (the date the card shows). */
export function formatRsvpDate(start) {
  if (!start) return '';
  const date = typeof start === 'string' ? parseISO(start) : new Date(start);
  if (!isValid(date)) return '';
  return format(date, 'dd/MM/yyyy');
}

/** Short code for the event, e.g. "Hyatt Place" -> "HP". */
export function getRsvpShortCode(event = {}) {
  const pinned = (event.rsvpCode || '').trim();
  if (pinned) return pinned;

  const source = `${event.title || ''} ${event.venue || ''}`;
  const words = source
    .split(/[^A-Za-z0-9]+/)
    .filter((word) => word && !GENERIC_WORDS.has(word.toLowerCase()));

  if (!words.length) return '';
  return words
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

/**
 * Value written to the HubSpot dropdown, e.g. `HP 26/12/2026`.
 * `hubspotValue` wins over everything so an exact option can be pinned.
 */
export function getRsvpEventValue(event = {}) {
  const pinned = (event.hubspotValue || '').trim();
  if (pinned) return pinned;

  const code = getRsvpShortCode(event);
  const date = formatRsvpDate(event.start);
  if (!date) return code;
  return code ? `${code} ${date}` : date;
}

/**
 * Events that register through the shared HubSpot form open the in-page popup.
 * Events pointing at a bespoke registration page (e.g. `/flivvqatarevent`)
 * keep opening that page exactly as before.
 */
export function opensRsvpPopup(event = {}) {
  const url = (event.rsvpUrl || '').trim();
  if (!url) return true;

  try {
    const { pathname } = new URL(url, 'https://flivvqatar.invalid');
    return pathname.replace(/\/+$/, '') === '/eventsform';
  } catch {
    return false;
  }
}

/** `/eventsform?site_location__date=...` — used when the embed cannot render. */
export function buildRsvpFormUrl(event = {}) {
  const value = getRsvpEventValue(event);
  if (!value) return '/eventsform';

  const params = new URLSearchParams({ [RSVP_EVENT_PROPERTY]: value });
  return `/eventsform?${params.toString()}`;
}
