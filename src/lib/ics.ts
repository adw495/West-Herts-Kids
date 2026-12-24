// Small helpers for the subscribable .ics calendars (RFC 5545).
export const ymd = (iso: string) => iso.replace(/-/g, '');
export const nextDay = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};
export const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
// Fold lines at 75 octets.
export const fold = (line: string) => {
  const out: string[] = [];
  let rest = line;
  while (Buffer.byteLength(rest, 'utf8') > 75) {
    let n = 75;
    while (Buffer.byteLength(rest.slice(0, n), 'utf8') > 75) n--;
    out.push(rest.slice(0, n));
    rest = ' ' + rest.slice(n);
  }
  out.push(rest);
  return out.join('\r\n');
};
/** One all-day event; `end` is the last day it covers (inclusive). */
export const allDay = (uid: string, stamp: string, start: string, end: string, summary: string, description: string, url: string) => [
  'BEGIN:VEVENT',
  `UID:${uid}@westhertskids.co.uk`,
  `DTSTAMP:${stamp}`,
  `DTSTART;VALUE=DATE:${ymd(start)}`,
  `DTEND;VALUE=DATE:${ymd(nextDay(end))}`,
  `SUMMARY:${esc(summary)}`,
  `DESCRIPTION:${esc(description)}`,
  `URL:${url}`,
  'TRANSP:TRANSPARENT',
  'END:VEVENT',
];
export const calendar = (name: string, desc: string, events: string[]) => new Response([
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//West Herts Kids//School holidays//EN',
  'CALSCALE:GREGORIAN',
  'METHOD:PUBLISH',
  `X-WR-CALNAME:${esc(name)}`,
  `X-WR-CALDESC:${esc(desc)}`,
  'X-WR-TIMEZONE:Europe/London',
  'REFRESH-INTERVAL;VALUE=DURATION:P7D',
  'X-PUBLISHED-TTL:P7D',
  ...events,
  'END:VCALENDAR',
].map(fold).join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
