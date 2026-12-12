/**
 * About-me.exe: a tabbed window in the style of an XP properties dialog.
 *
 * Photos (optional): save images in src/assets/aboutme/ (jpg, png or webp). Name each file
 * after a tab id plus an optional number: me.jpg, me-2.jpg, food.jpg, music.jpg, teaching.jpg,
 * someday.jpg, quirks.jpg. A tab shows every photo it finds. No photo, no frame.
 * Photos show in the dev server as a dashed "photo goes here" hint, never on the live site.
 *
 * Text first drafted in chat from your own words. Read every tab once: if a line is not true
 * or not you, change it here. Blank lines start a new paragraph.
 */
export const about = {
  // true: a tab with no photo shows a small "coming soon" frame. false: no frame until a photo exists.
  placeholders: true,
  // Music tab: paste a Spotify playlist link (open.spotify.com/playlist/...) to show a small player
  // instead of a photo. Leave '' for none. Only Spotify playlist, album and track links work.
  spotify: 'https://open.spotify.com/playlist/49gGZ04ImuxYExgKTO3REb',
  windowTitle: 'About Meghana',
  title: 'A little bit of everything, and a whole lot of figuring things out.',
  tabs: [
    {
      id: 'me',
      label: 'Me',
      soon: 'photo coming soon',
      heading: "Hi, I'm Meghana!",
      text: `A 20-something engineering student who is still figuring out what to do with all the tabs open in her head.

My mind wanders everywhere, all the time. Tell me to lock in and I will lock in completely. Otherwise I'm usually funny and chilling around.

People see my face and assume I'm effortlessly good at everything. I'm not. I struggle a lot, I just don't announce it.`,
    },
    {
      id: 'food',
      label: 'Food',
      soon: 'food photos coming soon',
      heading: 'Feeding people',
      text: `Cooking is my love language. Yes, I can actually cook.

When nobody's watching, it's usually pasta, ramyeon, momos, besan ka cheela, bibimbap, schezwan fried rice or paneer masala.

If I'm cooking, it means I like you.`,
    },
    {
      id: 'music',
      label: 'Music',
      soon: 'a playlist is coming soon',
      heading: 'Currently blasting my ears',
      text: `On repeat right now: redred by Cortis, Party 4 U by Charli XCX and Sadi Galli Aaja by Ayushmann Khurrana.

Finding a good song and blasting my ears with it? Instant happiness. Singing in the bathroom, like nobody can hear me (hopefully)? A regular occurrence.

On screen it's web series: thrillers, suspense and action first, a romantic one once in a while.`,
    },
    {
      id: 'teaching',
      label: 'Teaching',
      soon: 'picture coming soon',
      heading: 'The classroom dream',
      text: `I take tuitions at home for primary and secondary school kids. Mostly numbers, basic maths, languages and the foundations, so they can read and write better.

I used to make them recite multiplication tables from 1 to 20, then states and capitals, then India map practice. The kids are very comfortable with me, so they say a lot of things.

Someday I'd like to do this in a proper classroom.`,
    },
    {
      id: 'someday',
      label: 'Someday',
      soon: 'picture coming soon',
      heading: 'The bigger picture',
      text: `I hope to become someone who can make life a little easier for others. I'd love to be financially comfortable enough to take care of my parents and family, and eventually support the education of children who might not otherwise have access to it.

It's a dream I've carried for a long time, and one I hope I get to work towards.

For now, I'm just taking things as they come, trying new things, making mistakes, cooking something new, and occasionally wondering how I'm supposed to have my life figured out already.`,
    },
    {
      id: 'quirks',
      label: 'Quirks',
      soon: 'picture coming soon',
      heading: "Things I'm weirdly into",
      list: [
        'Learning Korean. I passed TOPIK I on my first attempt.',
        'Learning sign language.',
        'K-pop.',
        'Painting, when I have the time and the patience.',
        'Law. I have a keen eye for it.',
        'Silly game ideas. I once designed a pixel-style chai-making ASMR game.',
        'UI/UX. I will critique your interface. Gently. Maybe.',
        'A very close group of school friends, who I hold dear.',
      ],
    },
  ],
  buttons: { ok: 'OK', cancel: 'Cancel', hi: 'Say hi' },
  footer: 'Thanks for stopping by!',
}