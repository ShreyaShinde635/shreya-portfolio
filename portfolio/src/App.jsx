import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import { About, Skills, Experience, Certifications, Education, Contact, Footer } from './components/Sections.jsx'
export default function App() {
  return <><Navbar/><main><Hero/><About/><Skills/><Projects/><Experience/><Certifications/><Education/><Contact/></main><Footer/></>
}
