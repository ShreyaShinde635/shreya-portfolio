import { Download, Github, Linkedin, Mail } from 'lucide-react'
import { me } from '../data.js'
export const Resume = () => __HAS_RESUME__ && <a className="btn" href="/resume.pdf" download="Shreya_Shinde_Resume.pdf"><Download size={16}/>Download resume</a>
export const Socials = () => <div className="row">
  <a className="icon" href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
  <a className="icon" href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
  <a className="icon" href={`mailto:${me.email}`} aria-label="Email"><Mail/></a></div>
export const Section = ({ id, title, children }) => <section id={id}><h2>{title}</h2>{children}</section>
export const Tags = ({ items }) => <ul className="tags">{items.map(t => <li key={t}>{t}</li>)}</ul>
