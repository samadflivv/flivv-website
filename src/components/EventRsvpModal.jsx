'use client';

// EventRsvpModal.jsx
// RSVP popup for the Sales Meet calendar: renders the existing HubSpot RSVP
// form inside a modal and pins the selected event onto the form's hidden
// dropdown property, so the visitor never picks an event themselves.

import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Clock, MapPin, X } from 'lucide-react';
import { format, isValid, parseISO } from 'date-fns';
import { RSVP_FORM, buildRsvpFormUrl, getRsvpEventValue } from '@/lib/eventRsvp';

// One shared loader for the HubSpot forms script (v2 API: hbspt.forms.create).
let scriptPromise = null;

function loadHubSpotScript() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('HubSpot forms require a browser'));
  }
  if (window.hbspt?.forms?.create) return Promise.resolve(window.hbspt);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const waitForApi = () => {
      let tries = 0;
      const timer = window.setInterval(() => {
        if (window.hbspt?.forms?.create) {
          window.clearInterval(timer);
          resolve(window.hbspt);
        } else if ((tries += 1) > 80) {
          window.clearInterval(timer);
          reject(new Error('HubSpot forms API did not become available'));
        }
      }, 250);
    };

    const existing = document.getElementById(RSVP_FORM.scriptId);
    if (existing) {
      waitForApi();
      return;
    }

    const script = document.createElement('script');
    script.id = RSVP_FORM.scriptId;
    script.src = RSVP_FORM.scriptUrl;
    script.async = true;
    script.onload = () => {
      if (window.hbspt?.forms?.create) resolve(window.hbspt);
      else waitForApi();
    };
    script.onerror = () => reject(new Error('HubSpot forms script failed to load'));
    document.head.appendChild(script);
  });

  // Allow a later open to retry after a failure.
  scriptPromise.catch(() => {
    scriptPromise = null;
  });

  return scriptPromise;
}

/**
 * HubSpot pre-populates form fields — hidden ones included — from the query
 * string of the page URL, and only reads it while the form is being created.
 * The value therefore has to be on the URL before `hbspt.forms.create()` runs.
 * Returns the previous path so the URL can be put back exactly on close.
 */
function pinEventOnUrl(value) {
  const url = new URL(window.location.href);
  const previousPath = `${url.pathname}${url.search}${url.hash}`;
  // Prefill every known internal name of the property; HubSpot ignores the
  // params that match no field on the form.
  RSVP_FORM.eventProperties.forEach((property) => {
    url.searchParams.set(property, value);
  });
  window.history.replaceState(
    window.history.state,
    '',
    `${url.pathname}${url.search}${url.hash}`,
  );
  return previousPath;
}

function restorePath(path) {
  if (!path) return;
  window.history.replaceState(window.history.state, '', path);
}

export default function EventRsvpModal({ event, onClose }) {
  const containerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

  // HubSpot's v2 API only mounts into a CSS selector (a DOM element is
  // accepted silently but never renders), so the target needs a stable id.
  const targetIdRef = useRef('');
  if (!targetIdRef.current) {
    targetIdRef.current = `rsvp-hubspot-form-${Math.random().toString(36).slice(2, 8)}`;
  }

  const rsvpValue = getRsvpEventValue(event || {});
  const formUrl = buildRsvpFormUrl(event || {});

  const eventDate = (() => {
    if (!event?.start) return null;
    const date = parseISO(event.start);
    return isValid(date) ? date : null;
  })();

  // Mount the HubSpot form for the selected event.
  useEffect(() => {
    if (!event) return undefined;

    const container = containerRef.current;
    if (!container) return undefined;

    let cancelled = false;
    let observer;
    let readyTimeout;
    let previousPath = '';

    const markReady = () => {
      if (cancelled) return;
      setStatus('ready');
      observer?.disconnect();
      window.removeEventListener('message', handleMessage);
      if (readyTimeout) window.clearTimeout(readyTimeout);
    };

    // HubSpot's documented global form event; supplements the DOM watcher below
    // because it can fire inconsistently for the embed-script method.
    const handleMessage = (messageEvent) => {
      const data = messageEvent?.data;
      if (
        data &&
        data.type === 'hsFormCallback' &&
        data.eventName === 'onFormReady' &&
        (!data.id || data.id === RSVP_FORM.formId)
      ) {
        markReady();
      }
    };

    container.innerHTML = '';
    setStatus('loading');
    setErrorMessage('');

    loadHubSpotScript()
      .then((hbspt) => {
        if (cancelled) return;

        previousPath = pinEventOnUrl(rsvpValue);

        observer = new MutationObserver(() => {
          if (container.querySelector('iframe')) markReady();
        });
        observer.observe(container, { childList: true, subtree: true });
        window.addEventListener('message', handleMessage);

        hbspt.forms.create({
          region: RSVP_FORM.region,
          portalId: RSVP_FORM.portalId,
          formId: RSVP_FORM.formId,
          target: `#${targetIdRef.current}`,
        });

        // Safety net: never leave the spinner up forever.
        readyTimeout = window.setTimeout(() => {
          if (cancelled) return;
          if (container.querySelector('iframe')) markReady();
          else setStatus('error');
        }, 12000);
      })
      .catch((error) => {
        if (cancelled) return;
        console.error('RSVP form failed to load:', error);
        setErrorMessage(error?.message || 'Could not load the registration form');
        setStatus('error');
      });

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('message', handleMessage);
      if (readyTimeout) window.clearTimeout(readyTimeout);
      restorePath(previousPath);
      if (container) container.innerHTML = '';
    };
  }, [event, rsvpValue]);

  // Escape closes, background scroll stays put while the modal is open.
  useEffect(() => {
    if (!event) return undefined;

    const onKeyDown = (keyEvent) => {
      if (keyEvent.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [event, onClose]);

  if (!event) return null;

  return (
    // data-lenis-prevent: Lenis (site-wide smooth scroll) ignores wheel/touch
    // events from inside these elements, so the modal scrolls itself instead of
    // moving the page behind it.
    <div
      className="fixed inset-0 z-[70] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      data-lenis-prevent
      data-lenis-prevent-touch
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative flex min-h-full items-start justify-center p-4 sm:items-center sm:p-6">
        <div className="relative my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
          {/* Header */}
          <div className="border-b border-gray-200 bg-[#03045e] px-5 py-4 sm:px-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#ffea00]">
                  RSVP
                </p>
                <h2
                  id="rsvp-modal-title"
                  className="mt-1 text-xl font-bold text-white sm:text-2xl"
                >
                  {event.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/60"
                aria-label="Close RSVP form"
              >
                <X size={22} />
              </button>
            </div>

            {/* Event summary */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
              {eventDate && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={16} />
                  {format(eventDate, 'EEEE, d MMMM yyyy')}
                </span>
              )}
              {eventDate && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={16} />
                  {format(eventDate, 'h:mm a')}
                </span>
              )}
              {(event.venue || event.city) && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={16} />
                  {[event.venue, event.city].filter(Boolean).join(', ')}
                </span>
              )}
            </div>
          </div>

          {/* Form */}
          <div className="relative px-3 pb-6 pt-5 sm:px-6">
            <div ref={containerRef} id={targetIdRef.current} className="min-h-[300px]" />

            {status === 'loading' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white">
                <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#03045e] border-t-transparent" />
                <p className="text-sm text-gray-500">Loading registration form…</p>
              </div>
            )}

            {status === 'error' && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-gray-700">
                <p className="font-medium text-red-700">The form could not load.</p>
                {errorMessage && <p className="mt-1 text-red-600">{errorMessage}</p>}
                <a
                  href={formUrl}
                  className="mt-3 inline-flex items-center gap-1.5 font-medium text-[#ff002b] hover:underline"
                >
                  Open the registration page instead
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
