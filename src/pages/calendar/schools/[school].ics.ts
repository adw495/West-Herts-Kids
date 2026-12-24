// Subscribable calendar for one local secondary school: its own holidays and extra days off for students.
// Built from src/data/schools.ts (every date from the school's own site), so it updates when that file does.
import type { APIRoute } from 'astro';
import { SCHOOLS, breaksOf, addDays, type School } from '../../../data/schools';
import { SITE } from '../../../site.config';
import { allDay, calendar } from '../../../lib/ics';

export function getStaticPaths() { return SCHOOLS.map((s) => ({ params: { school: s.slug }, props: { s } })); }

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const GET: APIRoute = ({ props }) => {
  const s = (props as { s: School }).s;
  const page = `${SITE.url}/school-term-dates/${s.slug}/`;
  const stamp = `${s.checked.replace(/-/g, '')}T000000Z`;
  const note = `Dates from the school's own website (${s.name}), checked by West Herts Kids. Schools sometimes change INSET days, so check with the school. Dates and what's on: ${page}`;
  const events: string[] = [];
  for (const b of breaksOf(s)) {
    const uid = `${s.slug}-${slug(b.name)}`;
    if (b.off) events.push(...allDay(uid, stamp, b.off[0], b.off[1], `${b.name} (${s.short})`, note, page));
    else if (b.last && b.back) events.push(...allDay(uid, stamp, addDays(b.last, 1), addDays(b.back, -1), `${b.name} holidays (${s.short})`, note, page));
    else if (b.last) events.push(...allDay(`${uid}-last-day`, stamp, b.last, b.last, `Last day of term before ${b.name} (${s.short})`, note, page));
  }
  for (const y of s.years) for (const o of y.off) {
    events.push(...allDay(`${s.slug}-off-${o.on}`, stamp, o.on, o.to ?? o.on, `No school: ${o.why} (${s.short})`, note, page));
  }
  return calendar(`${s.short} holidays`, `${s.name} holidays and INSET days, from the school's own dates. Shared by ${SITE.name}.`, events);
};
