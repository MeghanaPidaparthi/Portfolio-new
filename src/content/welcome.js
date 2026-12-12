export const welcome = {
  windowTitle: 'Welcome to Meghana OS',
  heading: "hii, i’m Meghana :)",
  intro: 'final-year CS (AI) student. i write, build and lead teams.',
  // `open` is the id of a desktop icon in desktopIcons.js. Items without it are plain notes.
  items: [
    { label: "see what i've built", open: 'projects' },
    { label: 'read the long version of me', open: 'about-me' },
    { label: 'grab my resume', open: 'resume' },
    {
      label:
        'this site is an old computer on purpose. click around, it all works. if you get lost, ask the dog.',
    },
  ],
  // Next walks through these, one per page. `open` is a desktop icon id, `icon` a file in src/assets/icons/.
  // Add a page here when a new app is built (for example Community or My Music).
  tour: [
    {
      open: 'projects',
      icon: 'projects',
      heading: 'Projects',
      text: 'the things i am building: an invoice extraction project, a plant health app, a few ideas in the works and an LLM engineering course. open a folder to see what is inside.',
    },
    {
      open: 'experience',
      icon: 'experience',
      heading: 'Experience',
      text: 'my time at Ozibook, MLSC and MLSA, laid out like a little website. use the links to jump between them and see roles, dates and photos.',
    },
    {
      open: 'resume',
      icon: 'file',
      heading: 'Resume',
      text: 'my resume as a document you can read right here. open File and choose Download PDF to get the one built for job applications.',
    },
    {
      open: 'about-me',
      icon: 'aboutme',
      heading: 'About-me.exe',
      text: 'the longer version of me, in tabs: food, music, teaching and the things i am weirdly into. a good place to start if you want to know who is behind all this.',
    },
    {
      open: 'community',
      icon: 'explorer',
      heading: 'Community',
      text: 'events i helped run, including Agentathon 2025 and my MLSC club work, as a little website.',
    },
    {
      open: 'music',
      icon: 'music',
      heading: 'My Music',
      text: 'a playlist of what i am listening to, in a media player. press play.',
    },
    {
      open: 'mail',
      icon: 'email',
      heading: 'Emails',
      text: 'say hi without leaving the page. write a message here and it reaches my inbox.',
    },
    {
      open: 'gallery',
      icon: 'gallery',
      heading: 'Gallery',
      text: 'pictures from events and sessions i have been part of. more will show up here over time.',
    },
    {
      open: 'web-explorer',
      icon: 'explorer',
      heading: 'Internet Explorer',
      text: 'my LinkedIn and other places online, opened like a website from the old days. my LinkedIn page opens right inside this window.',
    },
  ],
  labels: { next: 'Next >', back: '< Back', finish: 'Finish', cancel: 'Cancel', openApp: 'open it now' },
}