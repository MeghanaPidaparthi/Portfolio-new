/**
 * @typedef {object} DesktopItem
 * @property {string} id
 * @property {string} label            Text under the desktop icon.
 * @property {string} icon             File name (no extension) in src/assets/icons/.
 * @property {string} appId            Which app opens (see src/apps/registry.jsx).
 * @property {string} [windowTitle]    Window and taskbar title, if different from the label.
 * @property {object} [props]          Passed to the app, e.g. which text file Notepad shows.
 * @property {{ w: number, h: number }} [size]  Opening size, if not the default.
 * @property {string} [windowIcon]      Title-bar icon (file name in src/assets/icons/), if different from the desktop icon.
 * @property {string} [windowKey]   Window key. Items that share one open the same window.
 * @property {boolean} [hidden]       Not shown on the desktop, but can still be opened by id (Start menu, welcome tour).
 * @property {boolean} [center]        Open centred instead of cascading.
 */

/**
 * Desktop shortcuts, in display order (two columns, filled row by row).
 * @type {DesktopItem[]}
 */
export const desktopIcons = [
  {
    id: 'projects',
    label: 'Projects',
    icon: 'projects',
    appId: 'projects',
    windowTitle: 'My Projects',
    size: { w: 900, h: 560 },
    center: true,
  },
  {
    id: 'web-explorer',
    label: 'Internet Explorer',
    icon: 'explorer',
    appId: 'web-explorer',
    windowTitle: 'My socials - Internet Explorer',
    windowIcon: 'explorer',
    size: { w: 840, h: 600 },
    center: true,
  },
  {
    id: 'about-me',
    label: 'About-me.exe',
    icon: 'aboutme',
    appId: 'about',
    windowTitle: 'About Meghana',
    windowIcon: 'aboutme',
    size: { w: 700, h: 500 },
    center: true,
  },
  {
    id: 'mail',
    label: 'Emails',
    icon: 'email',
    appId: 'mail',
    windowTitle: 'Contact me :)',
    windowIcon: 'mail-small',
    size: { w: 845, h: 579 },
    center: true,
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: 'experience',
    appId: 'experience',
    windowTitle: 'Experience - Internet Explorer',
    windowIcon: 'explorer',
    size: { w: 840, h: 600 },
    center: true,
  },
  {
    id: 'community',
    label: 'Community',
    icon: 'empty-folder',
    appId: 'community',
    windowTitle: 'Community - Internet Explorer',
    windowIcon: 'explorer',
    size: { w: 840, h: 600 },
    center: true,
  },
  {
    id: 'resume',
    label: 'Resume',
    icon: 'file',
    appId: 'resume',
    windowTitle: 'Resume.doc - WordPad',
    size: { w: 780, h: 640 },
    center: true,
  },
  {
    id: 'notepad',
    label: 'Notepad',
    icon: 'notepad',
    appId: 'notepad',
    windowTitle: 'scratch.txt - Notepad',
    props: { file: 'scratch' },
  },
  {
    id: 'gallery',
    label: 'Gallery',
    icon: 'gallery',
    appId: 'pictures',
    windowTitle: 'My Pictures',
    size: { w: 900, h: 560 },
    center: true,
  },
  {
    id: 'music',
    label: 'My Music',
    icon: 'music',
    appId: 'music',
    windowTitle: 'Windows Media Player',
    size: { w: 640, h: 540 },
    center: true,
  },
  {
    id: 'linkedin',
    hidden: true, // not on the desktop. Opens the same browser window, straight on the LinkedIn page.
    windowKey: 'web-explorer',
    label: 'LinkedIn',
    icon: 'explorer',
    appId: 'web-explorer',
    windowTitle: 'My socials - Internet Explorer',
    windowIcon: 'explorer',
    props: { initialPath: 'linkedin' },
    size: { w: 840, h: 600 },
    center: true,
  },
  {
    id: 'github',
    hidden: true, // not on the desktop. Opens the same browser window, straight on the GitHub page.
    windowKey: 'web-explorer',
    label: 'GitHub',
    icon: 'explorer',
    appId: 'web-explorer',
    windowTitle: 'My socials - Internet Explorer',
    windowIcon: 'explorer',
    props: { initialPath: 'github' },
    size: { w: 840, h: 600 },
    center: true,
  },
]