/**
 * The Internet Explorer window: a start page with my places online, plus my LinkedIn page
 * rendered in the style of the early LinkedIn. The LinkedIn text itself lives in linkedin.js.
 */
export const web = {
  domain: 'my-socials.com',
  startTitle: 'My places online',
  startIntro: 'Pick one. Some open right here, some open in a new tab.',
  // `path` opens a page inside this window. `link` is a key in links.js and opens in a new tab.
  // Entries whose link has no url yet in links.js are hidden.
  sites: [
    { label: 'LinkedIn', blurb: 'My profile: roles, education, skills and languages.', path: 'linkedin' },
    { label: 'GitHub', blurb: 'My code. Opens in a new tab.', link: 'github' },
  ],
  footerNote: 'Not affiliated with LinkedIn or GitHub.',
}