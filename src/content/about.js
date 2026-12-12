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
  spotify: '',
  windowTitle: 'About Meghana',
  title: 'A little bit of everything, and a whole lot of figuring things out.',
  tabs: [
    {
      id: 'me',
      label: 'Me',
      soon: 'photo coming soon',
      heading: "Hi, I'm Meghana!",
      text: `A 20-something engineering student who is still figuring out what to do with all the tabs open in her head.

My mind wanders everywhere, honestly. I could be thinking about something completely random, overanalysing a conversation from three days ago, or suddenly deciding that I need to learn something new. Sometimes I have way too many thoughts. Other times, not a single functioning brain cell. It's a balance, I suppose.

I'm very much an introvert who enjoys talking when the vibe is right. I overthink things that don't need thinking and somehow forget to think when it actually matters.`,
    },
    {
      id: 'food',
      label: 'Food',
      soon: 'food photos coming soon',
      heading: 'Feeding people',
      text: `I'm quite fond of cooking. In fact, feeding people might just be my favourite way of showing affection.

I love experimenting with different cuisines, whether it's Indian, Italian, Mexican, Korean or whatever catches my attention next. Punjabi food has a special place in my heart, although I won't claim to cook it anywhere close to how Punjabis do.

I'm usually happiest when there's something cooking in the kitchen and someone around to share it with.`,
    },
    {
      id: 'music',
      label: 'Music',
      soon: 'a playlist is coming soon',
      heading: 'Currently blasting my ears',
      text: `Finding a good song and blasting my ears with it? Instant happiness.

Singing in the bathroom, like nobody can hear me (hopefully)? A regular occurrence.

Watching my favourite series with a bowl of nachos? An ideal evening.`,
    },
    {
      id: 'teaching',
      label: 'Teaching',
      soon: 'picture coming soon',
      heading: 'The classroom dream',
      text: `There's a part of me that has always wanted to teach. I genuinely enjoy mathematics and social studies, and I love the idea of helping younger students understand the world around them, build strong foundations and grow into thoughtful people.

Maybe someday I'll get to spend my afternoons teaching high school concepts and making a difference in a classroom.`,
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
        'K-pop.',
        'Law. I have a keen eye for it.',
        'Painting.',
        'Silly game ideas. I once designed a pixel-style chai-making ASMR game.',
        'UI/UX. I will critique your interface. Gently. Maybe.',
        'A very close group of school friends, who I hold dear.',
      ],
    },
  ],
  buttons: { ok: 'OK', cancel: 'Cancel', hi: 'Say hi' },
  footer: 'Thanks for stopping by!',
}