// Local sponsor spots: one small, labelled ad per page, sold directly to local family businesses.
// Nothing here shows while SITE.mode is 'community' (see CLAUDE.md, "Low-stress and money rules").
//
// To add one (pocket-money mode only), copy the example into SPONSORS:
//   {
//     name: 'Business name',
//     text: 'One plain sentence, using only facts from their own website.',
//     href: 'https://their-website.co.uk/',
//     linkText: 'Visit their website',
//     pages: ['/whats-on/toddler-groups-watford/', '/category/baby-toddler/'],   // exact paths, with both slashes
//     start: '2027-02-01',
//     end: '2027-04-30',   // the spot disappears at the first build after this date
//   }
// Family-friendly local businesses only: no gambling, alcohol, vaping, loans or junk food.
export interface Sponsor {
  name: string;
  text: string;
  href: string;
  linkText: string;
  pages: string[];
  start: string;
  end: string;
}

export const SPONSORS: Sponsor[] = [];

// A made-up sponsor for looking at the design: `SPONSOR_DEMO=1 npm run build`. Never set on Cloudflare.
export const DEMO_SPONSOR: Sponsor = {
  name: 'Your local business here',
  text: 'One plain sentence about a local class, shop or party venue that families might like to know about.',
  href: 'https://example.com/',
  linkText: 'Visit their website',
  pages: [],
  start: '2000-01-01',
  end: '2999-12-31',
};
