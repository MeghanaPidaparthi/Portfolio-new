import Experience from './experience/Experience.jsx'
import WebExplorer from './web/WebExplorer.jsx'
import About from './about/About.jsx'
import Community from './community/Community.jsx'
import Mail from './mail/Mail.jsx'
import Music from './music/Music.jsx'
import Notepad from './notepad/Notepad.jsx'
import Pictures from './pictures/Pictures.jsx'
import Projects from './projects/Projects.jsx'
import Resume from './resume/Resume.jsx'
import PlaceholderApp from './PlaceholderApp.jsx'
import Welcome from './welcome/Welcome.jsx'

/** Built apps, by appId. Each app is a component that receives { windowId, title, ...props }. */
const apps = { about: About, community: Community, music: Music, experience: Experience, mail: Mail, notepad: Notepad, pictures: Pictures, projects: Projects, resume: Resume, 'web-explorer': WebExplorer, welcome: Welcome }

/** Renders the app for an appId, falling back to the placeholder until it is built. */
export function AppView({ appId, ...props }) {
  const App = apps[appId] ?? PlaceholderApp
  return <App {...props} />
}