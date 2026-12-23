// Term dates for local secondary schools, one page each at /school-term-dates/<slug>/.
// Every date is from the school's own website or PDF (see `source`), read on `checked`. Dates are for STUDENTS.
// `half` and `off` are the first and last weekday off. Add a school only when its own dates have been read in full.
export type SchoolYear = {
  label: '2026/27' | '2027/28';
  source: string;
  autumn: { start: string; startNote?: string; startTba?: true; half: [string, string]; end: string; endNote?: string };
  spring: { start: string; half: [string, string]; end: string; endNote?: string };
  summer: { start: string; half: [string, string]; end: string; endNote?: string };
  off: { on: string; to?: string; why: string }[]; // extra days with no students, outside the holidays above
  note?: string;
};
export type School = { slug: string; name: string; short: string; place: string; website: string; checked: string; years: SchoolYear[]; missing?: string };

const D = '2026-12-23';
export const SCHOOLS: School[] = [
  {
    slug: 'rickmansworth-school', name: 'Rickmansworth School', short: 'Rickmansworth School', place: 'Croxley Green', website: 'https://www.rickmansworth.herts.sch.uk/', checked: D,
    years: [
      { label: '2026/27', source: 'https://www.rickmansworth.herts.sch.uk/592/term-dates',
        autumn: { start: '2026-09-02', startTba: true, startNote: 'Term began on Tuesday 1 September 2026, which was an INSET day', half: ['2026-10-26', '2026-10-30'], end: '2026-12-18' },
        spring: { start: '2027-01-04', half: ['2027-02-15', '2027-02-19'], end: '2027-03-25' },
        summer: { start: '2027-04-12', half: ['2027-05-31', '2027-06-04'], end: '2027-07-16' },
        off: [{ on: '2026-11-27', why: 'INSET day' }, { on: '2027-07-19', to: '2027-07-21', why: 'INSET days' }],
        note: 'The school’s term dates PDF shows the summer term running to 21 July, but the last three days are INSET days with no students. Its calendar gives Friday 16 July as the last day of term.' },
      { label: '2027/28', source: 'https://www.rickmansworth.herts.sch.uk/592/term-dates',
        autumn: { start: '2027-09-03', half: ['2027-10-25', '2027-10-29'], end: '2027-12-17' },
        spring: { start: '2028-01-04', half: ['2028-02-14', '2028-02-18'], end: '2028-03-31' },
        summer: { start: '2028-04-18', half: ['2028-05-29', '2028-06-02'], end: '2028-07-21' },
        off: [{ on: '2027-11-25', to: '2027-11-26', why: 'INSET days' }] },
    ],
  },
  {
    slug: 'watford-grammar-school-for-boys', name: 'Watford Grammar School for Boys', short: 'Watford Boys', place: 'Watford', website: 'https://www.watfordboys.org/', checked: D,
    years: [
      { label: '2026/27', source: 'https://www.watfordboys.org/81/term-dates',
        autumn: { start: '2026-09-03', startNote: 'Years 7 and 12 had an induction day on Wednesday 2 September', half: ['2026-10-23', '2026-10-30'], end: '2026-12-18' },
        spring: { start: '2027-01-04', half: ['2027-02-15', '2027-02-19'], end: '2027-03-25' },
        summer: { start: '2027-04-12', half: ['2027-05-31', '2027-06-04'], end: '2027-07-16' },
        off: [{ on: '2026-09-24', why: 'INSET day' }, { on: '2027-06-08', why: 'INSET day' }] },
      { label: '2027/28', source: 'https://www.watfordboys.org/81/term-dates',
        autumn: { start: '2027-09-02', startTba: true, startNote: 'Term begins on Wednesday 1 September 2027 with an INSET day. The school says the students’ return date is still to be confirmed', half: ['2027-10-18', '2027-10-29'], end: '2027-12-17' },
        spring: { start: '2028-01-04', half: ['2028-02-14', '2028-02-18'], end: '2028-03-31' },
        summer: { start: '2028-04-18', half: ['2028-05-29', '2028-06-02'], end: '2028-07-20' },
        off: [{ on: '2027-11-18', why: 'INSET day' }, { on: '2028-06-13', why: 'INSET day' }] },
    ],
  },
  {
    slug: 'watford-grammar-school-for-girls', name: 'Watford Grammar School for Girls', short: 'Watford Girls', place: 'Watford', website: 'https://www.watfordgrammarschoolforgirls.org.uk/', checked: D,
    missing: 'The school has also published a 2027/28 PDF on its term dates page. We haven’t been able to check it yet.',
    years: [
      { label: '2026/27', source: 'https://www.watfordgrammarschoolforgirls.org.uk/school-life/term-dates/',
        autumn: { start: '2026-09-07', startNote: 'Year 12 started on Thursday 3 and Year 7 on Friday 4 September', half: ['2026-10-26', '2026-10-30'], end: '2026-12-18', endNote: 'early finish' },
        spring: { start: '2027-01-04', half: ['2027-02-15', '2027-02-19'], end: '2027-03-25', endNote: 'early finish' },
        summer: { start: '2027-04-12', half: ['2027-05-31', '2027-06-04'], end: '2027-07-16', endNote: 'early finish' },
        off: [{ on: '2026-11-27', why: 'INSET day' }, { on: '2027-06-28', why: 'INSET day' }],
        note: 'Students also finish early on Friday 30 April 2027 for Founders’ Day, and only Year 12 is in on Friday 25 June 2027.' },
    ],
  },
  {
    slug: 'future-academies-watford', name: 'Future Academies Watford', short: 'Future Academies Watford', place: 'Garston, Watford', website: 'https://watford.futureacademies.org/', checked: D,
    years: [
      { label: '2026/27', source: 'https://watford.futureacademies.org/Term-Dates/',
        autumn: { start: '2026-09-03', half: ['2026-10-23', '2026-11-06'], end: '2026-12-18', endNote: '12 noon finish' },
        spring: { start: '2027-01-05', half: ['2027-02-15', '2027-02-19'], end: '2027-03-25', endNote: '12 noon finish' },
        summer: { start: '2027-04-13', half: ['2027-05-31', '2027-06-04'], end: '2027-07-22', endNote: '12 noon finish' },
        off: [{ on: '2026-12-07', why: 'INSET day' }],
        note: 'The two-week October break includes an INSET day on Friday 23 October. Monday 4 January and Monday 12 April 2027 are INSET days too, so students go back a day later than most schools.' },
      { label: '2027/28', source: 'https://watford.futureacademies.org/Term-Dates/',
        autumn: { start: '2027-09-06', startNote: 'Years 7, 11 and 12 start on Thursday 2 September', half: ['2027-10-25', '2027-11-05'], end: '2027-12-17', endNote: '12 noon finish' },
        spring: { start: '2028-01-05', half: ['2028-02-14', '2028-02-18'], end: '2028-03-31', endNote: '12 noon finish' },
        summer: { start: '2028-04-19', half: ['2028-05-29', '2028-06-02'], end: '2028-07-21', endNote: '12 noon finish' },
        off: [{ on: '2027-10-15', why: 'INSET day' }, { on: '2027-12-06', why: 'INSET day' }] },
    ],
  },
  {
    slug: 'croxley-danes-school', name: 'Croxley Danes School', short: 'Croxley Danes', place: 'Croxley Green', website: 'https://www.croxleydanes.org.uk/', checked: D,
    years: [
      { label: '2026/27', source: 'https://www.croxleydanes.org.uk/2696/term-dates-2026-2027',
        autumn: { start: '2026-09-04', startNote: 'Years 7 and 12 started on Thursday 3 September', half: ['2026-10-26', '2026-10-30'], end: '2026-12-18', endNote: '1.15pm finish' },
        spring: { start: '2027-01-05', half: ['2027-02-15', '2027-02-19'], end: '2027-03-24', endNote: '1.15pm finish' },
        summer: { start: '2027-04-12', half: ['2027-05-31', '2027-06-04'], end: '2027-07-21', endNote: '1.15pm finish' },
        off: [{ on: '2026-09-25', why: 'INSET day' }, { on: '2026-11-23', to: '2026-11-24', why: 'occasional day and day in lieu' }],
        note: 'Monday 4 January and Thursday 25 March 2027 are INSET days with no students.' },
      { label: '2027/28', source: 'https://www.croxleydanes.org.uk/3109/term-dates-2027-2028',
        autumn: { start: '2027-09-07', startNote: 'Years 7 and 12 start on Monday 6 September', half: ['2027-10-25', '2027-10-29'], end: '2027-12-17', endNote: '1.15pm finish' },
        spring: { start: '2028-01-05', half: ['2028-02-14', '2028-02-18'], end: '2028-03-31', endNote: '1.15pm finish' },
        summer: { start: '2028-04-18', half: ['2028-05-29', '2028-06-02'], end: '2028-07-21', endNote: '1.15pm finish' },
        off: [{ on: '2027-09-24', why: 'INSET day' }, { on: '2027-11-22', to: '2027-11-23', why: 'occasional day and day in lieu' }],
        note: 'The school says one more trust INSET day in the summer term of 2028 is still to be set.' },
    ],
  },
  {
    slug: 'st-clement-danes-school', name: 'St Clement Danes School', short: 'St Clement Danes', place: 'Chorleywood', website: 'https://www.stclementdanes.org.uk/', checked: D,
    missing: 'We didn’t find 2027/28 dates on the school’s website when we checked.',
    years: [
      { label: '2026/27', source: 'https://www.stclementdanes.org.uk/196/term-dates-20262027',
        autumn: { start: '2026-09-07', startNote: 'Years 7 and 12 started on Thursday 3 September', half: ['2026-10-26', '2026-10-30'], end: '2026-12-18' },
        spring: { start: '2027-01-05', half: ['2027-02-15', '2027-02-19'], end: '2027-03-24' },
        summer: { start: '2027-04-12', half: ['2027-05-31', '2027-06-04'], end: '2027-07-21', endNote: '1.15pm finish' },
        off: [{ on: '2026-10-05', why: 'INSET day' }, { on: '2026-11-23', to: '2026-11-24', why: 'occasional day and day in lieu' }],
        note: 'Monday 4 January and Thursday 25 March 2027 are INSET days with no students.' },
    ],
  },
  {
    slug: 'westfield-academy', name: 'Westfield Academy', short: 'Westfield Academy', place: 'Watford', website: 'https://www.westfield.herts.sch.uk/', checked: D,
    years: [
      { label: '2026/27', source: 'https://www.westfield.herts.sch.uk/page/?title=Term+Dates&pid=16',
        autumn: { start: '2026-09-07', startNote: 'Years 7 and 12 started on Friday 4 September', half: ['2026-10-26', '2026-10-30'], end: '2026-12-18' },
        spring: { start: '2027-01-05', half: ['2027-02-15', '2027-02-19'], end: '2027-03-25' },
        summer: { start: '2027-04-12', half: ['2027-05-31', '2027-06-04'], end: '2027-07-21' },
        off: [{ on: '2026-10-02', why: 'staff day' }, { on: '2026-11-26', to: '2026-11-27', why: 'INSET day and occasional day' }, { on: '2027-01-29', why: 'INSET day' }],
        note: 'Monday 4 January 2027 is an INSET day, so students go back on Tuesday 5 January.' },
      { label: '2027/28', source: 'https://www.westfield.herts.sch.uk/page/?title=Term+Dates&pid=16',
        autumn: { start: '2027-09-06', startNote: 'Years 7 and 12 start on Friday 3 September', half: ['2027-10-25', '2027-10-29'], end: '2027-12-17' },
        spring: { start: '2028-01-05', half: ['2028-02-14', '2028-02-18'], end: '2028-03-31' },
        summer: { start: '2028-04-18', half: ['2028-05-29', '2028-06-02'], end: '2028-07-21' },
        off: [{ on: '2027-10-08', why: 'staff day' }, { on: '2027-11-26', why: 'occasional day' }, { on: '2028-01-28', why: 'staff day' }],
        note: 'The school’s page also lists an INSET day on “25th November 2028”, which is probably 25 November 2027. Check with the school before you plan around it.' },
    ],
  },
  {
    slug: 'parmiters-school', name: 'Parmiter’s School', short: 'Parmiter’s', place: 'Garston, Watford', website: 'https://www.parmiters.herts.sch.uk/', checked: D,
    years: [
      { label: '2026/27', source: 'https://www.parmiters.herts.sch.uk/',
        autumn: { start: '2026-09-04', startNote: 'Years 7 and 12 had an induction day on Thursday 3 September', half: ['2026-10-22', '2026-10-30'], end: '2026-12-18', endNote: '12 noon finish' },
        spring: { start: '2027-01-04', half: ['2027-02-15', '2027-02-22'], end: '2027-03-25', endNote: '12 noon finish' },
        summer: { start: '2027-04-12', half: ['2027-05-28', '2027-06-04'], end: '2027-07-16', endNote: '12 noon finish' },
        off: [{ on: '2026-11-27', why: 'occasional day' }],
        note: 'Half terms are longer than the county’s because INSET days sit next to them: 22 and 23 October, Monday 22 February and Friday 28 May. Students with GCSE or A level exams still come in for those on 28 May.' },
    ],
  },
  {
    slug: 'queens-school-bushey', name: 'Queens’ School, Bushey', short: 'Queens’ School', place: 'Bushey', website: 'https://www.queens.herts.sch.uk/', checked: D,
    years: [
      { label: '2026/27', source: 'https://www.queens.herts.sch.uk/about-us/term-dates',
        autumn: { start: '2026-09-03', startNote: 'Years 7 and 12 started on Wednesday 2 September', half: ['2026-10-26', '2026-10-30'], end: '2026-12-18', endNote: 'early finish' },
        spring: { start: '2027-01-04', half: ['2027-02-15', '2027-02-19'], end: '2027-03-25', endNote: 'early finish' },
        summer: { start: '2027-04-12', half: ['2027-05-31', '2027-06-04'], end: '2027-07-16', endNote: 'early finish' },
        off: [{ on: '2026-10-09', why: 'INSET day' }, { on: '2027-03-15', why: 'INSET day' }, { on: '2027-06-25', why: 'INSET day' }] },
      { label: '2027/28', source: 'https://www.queens.herts.sch.uk/about-us/term-dates',
        autumn: { start: '2027-09-03', startNote: 'Years 7 and 12 start on Thursday 2 September', half: ['2027-10-21', '2027-11-01'], end: '2027-12-17', endNote: 'early finish' },
        spring: { start: '2028-01-04', half: ['2028-02-14', '2028-02-18'], end: '2028-03-31', endNote: 'early finish' },
        summer: { start: '2028-04-18', half: ['2028-05-29', '2028-06-02'], end: '2028-07-21', endNote: 'early finish' },
        off: [{ on: '2028-03-17', why: 'INSET day' }, { on: '2028-06-30', why: 'INSET day' }],
        note: 'October 2027 half term is longer than the county’s: INSET days on 21 and 22 October and an occasional day on Monday 1 November sit either side of it.' },
    ],
  },
  {
    slug: 'kings-langley-school', name: 'Kings Langley School', short: 'Kings Langley School', place: 'Kings Langley', website: 'https://www.kls.herts.sch.uk/', checked: D,
    missing: 'We’ve only checked the school’s 2026/27 dates so far.',
    years: [
      { label: '2026/27', source: 'https://www.kls.herts.sch.uk/assets/Documents/Attachments/School-Term-Dates-2026-27.pdf',
        autumn: { start: '2026-09-07', startNote: 'Year 7 had an induction on Friday 4 September', half: ['2026-10-23', '2026-10-30'], end: '2026-12-18', endNote: '1.30pm finish' },
        spring: { start: '2027-01-05', half: ['2027-02-15', '2027-02-19'], end: '2027-03-25', endNote: '1.30pm finish' },
        summer: { start: '2027-04-12', half: ['2027-05-31', '2027-06-04'], end: '2027-07-22', endNote: '1.30pm finish' },
        off: [{ on: '2026-11-27', why: 'occasional day' }, { on: '2027-07-02', why: 'INSET day' }],
        note: 'Friday 23 October 2026 and Monday 4 January 2027 are INSET days.' },
    ],
  },
];

const at = (iso: string) => new Date(`${iso}T12:00:00Z`);
export const addDays = (iso: string, n: number) => { const d = at(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const isWe = (iso: string) => [0, 6].includes(at(iso).getUTCDay());
const EASTER_MONDAY = ['2028-04-17']; // bank holiday that would otherwise look like a school day after the break
export const nextSchoolDay = (iso: string) => { let d = addDays(iso, 1); while (isWe(d) || EASTER_MONDAY.includes(d)) d = addDays(d, 1); return d; };
export const fmtDay = (iso: string, year = false) => at(iso).toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', ...(year ? { year: 'numeric' } : {}) }).replace(',', '');
export const fmtShort = (iso: string) => at(iso).toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '').replace('Sept', 'Sep');

/** Breaks in date order: the last school day before each, and the day students go back (null if not published yet). */
export type Break = { name: string; last: string | null; lastNote?: string; off: [string, string] | null; back: string | null; year: string };
export function breaksOf(s: School): Break[] {
  return s.years.flatMap((y, i) => {
    const next = s.years[i + 1];
    const half = (name: string, h: [string, string]): Break => ({ name, last: null, off: h, back: nextSchoolDay(h[1]), year: y.label });
    const Y = Number(y.label.slice(0, 4));
    return [
      half(`October half term ${Y}`, y.autumn.half),
      { name: `Christmas ${Y}`, last: y.autumn.end, lastNote: y.autumn.endNote, off: null, back: y.spring.start, year: y.label },
      half(`February half term ${Y + 1}`, y.spring.half),
      { name: `Easter ${Y + 1}`, last: y.spring.end, lastNote: y.spring.endNote, off: null, back: y.summer.start, year: y.label },
      half(`May half term ${Y + 1}`, y.summer.half),
      { name: `Summer ${Y + 1}`, last: y.summer.end, lastNote: y.summer.endNote, off: null, back: next && !next.autumn.startTba ? next.autumn.start : null, year: y.label },
    ];
  });
}
