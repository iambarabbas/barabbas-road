'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/components/Icon';
import { YOUTH_EVENTS } from '@/data/youth-events';

const SORTED = [...YOUTH_EVENTS].sort((a, b) => a.date.localeCompare(b.date));

// Noon UTC keeps the calendar day the same whatever time zone formats it.
function format(date: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(new Date(`${date}T12:00:00Z`));
}

export function YouthEvents() {
  // The site is a static export, so "today" has to be worked out in the browser.
  const [today, setToday] = useState('');
  useEffect(() => {
    setToday(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));
  }, []);

  const events = SORTED.filter((e) => e.date >= today);

  if (events.length === 0) {
    return (
      <p style={{ color: 'var(--text-muted)', fontSize: '17px', lineHeight: 1.6, margin: 0 }}>
        New dates are on the way. Join the email list below and we&apos;ll let you know.
      </p>
    );
  }

  return (
    <ul
      style={{
        listStyle: 'none',
        margin: 0,
        padding: 0,
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        background: 'var(--surface-page)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {events.map((e, i) => (
        <li
          key={`${e.date}-${e.title}`}
          style={{ display: 'flex', alignItems: 'center', gap: '18px', padding: '22px 24px', borderTop: i === 0 ? 'none' : '1px solid var(--border-subtle)' }}
        >
          <div
            aria-hidden="true"
            style={{
              flexShrink: 0,
              width: '60px',
              padding: '9px 0',
              borderRadius: 'var(--radius-md)',
              background: 'var(--gold-100)',
              color: 'var(--gold-700)',
              textAlign: 'center',
              fontFamily: 'var(--font-semicond)',
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '.08em' }}>{format(e.date, { month: 'short' })}</div>
            <div style={{ fontSize: '26px', marginTop: '4px' }}>{format(e.date, { day: 'numeric' })}</div>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 style={{ fontSize: '22px', margin: 0, lineHeight: 1.1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 12px' }}>
              {e.title}
              {e.tentative && (
                <span style={{ fontFamily: 'var(--font-semicond)', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--gold-700)', border: '1px solid currentColor', borderRadius: 'var(--radius-md)', padding: '4px 8px' }}>
                  Tentative
                </span>
              )}
            </h3>
            <div style={{ color: 'var(--text-muted)', fontSize: '15px', marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px 16px' }}>
              {[
                { icon: 'calendar', text: format(e.date, { weekday: 'long', month: 'long', day: 'numeric' }) },
                { icon: 'clock', text: e.time ?? 'Time to be announced' },
                { icon: 'mapPin', text: e.location ?? 'Location to be announced' },
              ].map((d) => (
                <span key={d.icon} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <Icon name={d.icon} size={14} /> {d.text}
                </span>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
