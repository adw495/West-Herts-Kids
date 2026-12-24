// What's on for one half term, shown on the stable /whats-on/half-term/ page. Key = the holiday id in term-dates.ts.
// Add a new entry for each half term; the page picks the next one by date and falls back to its general layout when
// there is no entry. Every fact comes from the organiser's own page (see `url`), checked on `checked`.
export type HalfTermCamp = { name: string; listing?: string; url: string; where: string; ages: string; dates: string; hours: string; price: string; note?: string };
export type HalfTermEvent = {
  name: string; url: string; when: string; where: string; cost: string; good: string;
  // For Event structured data. UK local time.
  ld: { start: string; end?: string; venue: string; street?: string; town: string; postcode: string; price?: number }[];
};
export type HalfTermGuide = {
  title: string; description: string; answer: string; checked: string;
  camps: HalfTermCamp[]; campsNote: string; waiting: { name: string; href: string }[];
  groups: { heading: string; events: HalfTermEvent[] }[];
  free: { text: string; href: string; label: string }[];
  faq: { q: string; a: string }[];
};

const WATERSMEET = { venue: 'Watersmeet Theatre', street: 'High Street', town: 'Rickmansworth', postcode: 'WD3 1EH' };
const PALACE = { venue: 'Watford Palace Theatre', street: '20 Clarendon Road', town: 'Watford', postcode: 'WD17 1JZ' };
const PUMP = { venue: 'Watford Pump House', street: '5 Local Board Road', town: 'Watford', postcode: 'WD17 2JP' };

export const HALF_TERM_GUIDES: Record<string, HalfTermGuide> = {
  '2027-feb-half-term': {
    title: 'February half term 2027 Watford: 15–19 Feb, camps from £28',
    description: 'February half term in Watford and Rickmansworth, 15 to 19 February 2027: holiday camps with prices and hours, family shows, £3.50 films and free days out.',
    answer: 'February half term is Monday 15 to Friday 19 February 2027. Holiday camps start at £28 a day (Xtra Time, Watford). Watersmeet in Rickmansworth has family films Sunday to Wednesday, Watford Palace has The Magic Flute on 16 and 17 February, and Frozen Jr is at the Pump House from 18 to 20 February.',
    checked: '2026-12-23',
    camps: [
      { name: 'Xtra Time', listing: 'xtra-time-watford', url: 'https://www.xtratime.co.uk/holiday-camps/', where: 'Cassiobury (The New Fields) and Willow Tree Primary School, Watford', ages: '4–12', dates: 'Mon 15 to Fri 19 Feb', hours: 'Multi Sports 9am–4pm; Multi Activities 8am–6pm', price: '£28 a day (9am–4pm) or £35 (8am–6pm)', note: 'Friday Fun Day £16 or £26' },
      { name: 'Mother Nature Science Camps', listing: 'mother-nature-science-camps-rickmansworth', url: 'https://mother-nature-science-camp.classforkids.io/camp/243', where: 'Merchant Taylors’ Prep, Moor Park, Rickmansworth', ages: '5–11', dates: 'Mon 15 to Fri 19 Feb', hours: '9am–3.30pm', price: '£100 a day or £345 for the week', note: 'Drop-off from 8.30am and pick-up until 4pm, £5 each' },
      { name: 'FizzBug', listing: 'fizzbug-holiday-club-south-oxhey', url: 'https://fizzbug.co.uk/locations/south-oxhey-leisure-centre/', where: 'South Oxhey Leisure Centre, WD19 7AX', ages: '4–11', dates: 'Every school holiday, Monday to Friday', hours: '8.30am–5.30pm, or until 3pm', price: 'From £31.50', note: 'Swimming optional; takes childcare vouchers. Check your dates when you book' },
      { name: 'Fun Fest Northwood', url: 'https://fun-fest.co.uk/northwood/', where: 'Eastbury Farm Primary School, Northwood HA6 3DG (just outside our area)', ages: '3–11', dates: 'Mon 15 to Fri 19 Feb', hours: '8am–6pm, or half days', price: '£42 a day, £24 half day, £190 for the week', note: 'Booking opens 4 January' },
    ],
    campsNote: 'These camps run in many school holidays but hadn’t published February dates when we last checked (14 to 23 December 2026). We add dates as they appear.',
    waiting: [
      { name: 'Progressive Watford', href: '/activities/progressive-watford-holiday-camps/' },
      { name: 'Let’s Play, Watford Woodside', href: '/activities/lets-play-watford-woodside/' },
      { name: 'Watford FC Trust football camps', href: '/activities/watford-fc-cse-trust-football-camps/' },
      { name: 'We Make Footballers', href: '/activities/we-make-footballers-watford/' },
      { name: 'Rickmansworth Gymnastics Club', href: '/activities/rickmansworth-gymnastics-club/' },
      { name: 'Code Ninjas Watford', href: '/activities/code-ninjas-watford/' },
      { name: 'Cygnets Art School, Chorleywood', href: '/activities/cygnets-art-school-chorleywood/' },
    ],
    groups: [
      {
        heading: 'The weekend before: 13 and 14 February',
        events: [
          { name: 'Chitty Chitty Bang Bang', url: 'https://watfordpalacetheatre.co.uk/events/chitty-chitty-bang-bang/', when: 'Saturday 13 February, 2.30pm and 7.30pm. Also Tuesday 9 to Friday 12 February, 7.30pm.', where: 'Watford Palace Theatre, 20 Clarendon Road, WD17 1JZ', cost: '£24 to £28', good: 'Family musical from Abbots Langley Gilbert & Sullivan Society, with two teams of young performers. For all ages.', ld: [{ start: '2027-02-13T14:30', ...PALACE, price: 24 }, { start: '2027-02-13T19:30', ...PALACE, price: 24 }] },
          { name: 'Mega Fun Weekend', url: 'https://www.tickettailor.com/events/megafundays/2459880', when: 'Sunday 14 February, 10.30am to 4.30pm. Saturday 13 February is sold out.', where: 'Watford Woodside Leisure Centre, WD25 7HH', cost: 'Early bird £10.99 a person, all activities included', good: 'Inflatables and games for ages 2 to 11. Toddler tickets cover the toddler section only, and it’s stay and play, so grown-ups supervise.', ld: [{ start: '2027-02-14T10:30', end: '2027-02-14T16:30', venue: 'Watford Woodside Leisure Centre', street: 'Horseshoe Lane', town: 'Watford', postcode: 'WD25 7HH', price: 10.99 }] },
          { name: 'Film: Forgotten Island (U)', url: 'https://www.watersmeet.co.uk/forgotten-island', when: 'Sunday 14 February, 11am and 3pm', where: 'Watersmeet, High Street, Rickmansworth, WD3 1EH', cost: '£3.50 children, £4.50 adults', good: 'Animated adventure, 109 minutes.', ld: [{ start: '2027-02-14T11:00', ...WATERSMEET, price: 3.5 }, { start: '2027-02-14T15:00', ...WATERSMEET, price: 3.5 }] },
        ],
      },
      {
        heading: 'Half-term week: 15 to 20 February',
        events: [
          { name: 'Film: Wildwood (12A)', url: 'https://www.watersmeet.co.uk/wildwood', when: 'Monday 15 February, 11am and 3pm', where: 'Watersmeet, High Street, Rickmansworth, WD3 1EH', cost: '£3.50 children, £4.50 adults', good: 'Rated 12A, so better for older children. 132 minutes.', ld: [{ start: '2027-02-15T11:00', ...WATERSMEET, price: 3.5 }, { start: '2027-02-15T15:00', ...WATERSMEET, price: 3.5 }] },
          { name: 'Comic Art Masterclass with Kev F Sutherland', url: 'https://www.watersmeet.co.uk/comic-art', when: 'Tuesday 16 February, 10am, 1pm and 4pm', where: 'Watersmeet, High Street, Rickmansworth, WD3 1EH', cost: '£20', good: 'Two-hour comic-drawing workshop for ages 7 and up. His earlier workshops here sold out.', ld: [{ start: '2027-02-16T10:00', end: '2027-02-16T12:00', ...WATERSMEET, price: 20 }, { start: '2027-02-16T13:00', end: '2027-02-16T15:00', ...WATERSMEET, price: 20 }, { start: '2027-02-16T16:00', end: '2027-02-16T18:00', ...WATERSMEET, price: 20 }] },
          { name: 'Film: Bollywoof', url: 'https://watersmeet-tickets.ticketsolve.com/ticketbooth/shows/1173696137', when: 'Tuesday 16 February, 11am and 3pm', where: 'Watersmeet, High Street, Rickmansworth, WD3 1EH', cost: 'Shown when you book', good: 'Animated musical comedy about a spaniel lost in Kolkata, 1 hour 36 minutes.', ld: [{ start: '2027-02-16T11:00', ...WATERSMEET }, { start: '2027-02-16T15:00', ...WATERSMEET }] },
          { name: 'The Magic Flute', url: 'https://watfordpalacetheatre.co.uk/events/the-magic-flute/', when: 'Tuesday 16 February, 6pm, and Wednesday 17 February, 11am', where: 'Watford Palace Theatre, 20 Clarendon Road, WD17 1JZ', cost: '£17 standard ticket', good: 'Mozart’s opera as a family dance show. Suggested for ages 7 and up, 70 minutes with no interval, captioned at every performance.', ld: [{ start: '2027-02-16T18:00', ...PALACE, price: 17 }, { start: '2027-02-17T11:00', ...PALACE, price: 17 }] },
          { name: 'Film: Hexed', url: 'https://watersmeet-tickets.ticketsolve.com/ticketbooth/shows/1173696106', when: 'Wednesday 17 February, 11am and 3pm', where: 'Watersmeet, High Street, Rickmansworth, WD3 1EH', cost: 'Shown when you book', good: 'Animated Disney film about a teenager who discovers witch powers, 1 hour 49 minutes.', ld: [{ start: '2027-02-17T11:00', ...WATERSMEET }, { start: '2027-02-17T15:00', ...WATERSMEET }] },
          { name: 'Frozen Jr', url: 'https://pumphouse.info/events/frozen-jr/', when: 'Thursday 18 February, 7.30pm; Friday 19 and Saturday 20 February, 2.30pm and 7.30pm', where: 'Watford Pump House, 5 Local Board Road, WD17 2JP', cost: '£15', good: 'Performed by Ricky Players Youth Theatre. Any age, 90 minutes.', ld: [{ start: '2027-02-18T19:30', ...PUMP, price: 15 }, { start: '2027-02-19T14:30', ...PUMP, price: 15 }, { start: '2027-02-19T19:30', ...PUMP, price: 15 }, { start: '2027-02-20T14:30', ...PUMP, price: 15 }, { start: '2027-02-20T19:30', ...PUMP, price: 15 }] },
          { name: 'Hogwarts House Spirit', url: 'https://www.wbstudiotour.co.uk/whats-on/', when: '23 January to 19 April 2027', where: 'Warner Bros. Studio Tour London, Leavesden, WD25 7LR', cost: 'Adults £61, children 5 to 15 £48, family £192', good: 'A seasonal feature at the Studio Tour. Tickets must be booked in advance.', ld: [] },
        ],
      },
      {
        heading: 'The Sunday after: 21 February',
        events: [
          { name: 'Chinese New Year Culture Show', url: 'https://watfordpalacetheatre.co.uk/events/chinese-new-year-culture-show/', when: 'Sunday 21 February, 6pm', where: 'Watford Palace Theatre, 20 Clarendon Road, WD17 1JZ', cost: '£18 standard ticket', good: 'Dance and music for the Year of the Goat, for all ages.', ld: [{ start: '2027-02-21T18:00', ...PALACE, price: 18 }] },
        ],
      },
    ],
    free: [
      { text: 'Parks with playgrounds and a café, from Cassiobury to the Aquadrome:', href: '/whats-on/playgrounds-parks-watford-rickmansworth/', label: 'playgrounds and parks' },
      { text: 'More that costs nothing:', href: '/whats-on/free-things-to-do-kids-watford/', label: 'free things to do' },
      { text: 'If it rains:', href: '/whats-on/indoor-rainy-day-kids-watford/', label: 'indoor and rainy-day ideas' },
      { text: 'For little ones:', href: '/whats-on/soft-play-watford/', label: 'soft play compared, from £3' },
    ],
    faq: [
      { q: 'What holiday camps are on in Watford for February half term 2027?', a: 'Xtra Time runs from 15 to 19 February at Cassiobury and Willow Tree Primary School for ages 4 to 12, from £28 a day. FizzBug runs at South Oxhey Leisure Centre in every school holiday for ages 4 to 11, from £31.50. Mother Nature Science Camps is at Merchant Taylors’ Prep in Moor Park for ages 5 to 11, £100 a day or £345 for the week. Fun Fest Northwood, just outside our area, is £42 a day for ages 3 to 11, with booking from 4 January.' },
      { q: 'What’s cheap to do with kids in February half term near Watford?', a: 'Watersmeet in Rickmansworth charges £3.50 for children and £4.50 for adults for Forgotten Island (Sunday 14 February) and Wildwood (Monday 15 February). Parks and playgrounds are free.' },
      { q: 'Are the Three Rivers Play Rangers on in February half term?', a: 'No. Three Rivers council says Play Rangers is on its winter break until Friday 19 February 2027, with sessions back from Monday 22 February.' },
    ],
  },
};
