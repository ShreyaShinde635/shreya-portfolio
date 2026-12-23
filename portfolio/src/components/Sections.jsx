import { ArrowUp } from 'lucide-react'
import { me, skills } from '../data.js'
import { Section, Socials, Tags } from './Common.jsx'
const Cards = ({ items }) => <div className="grid">{items.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
export const About = () => <Section id="about" title="About me">
  <p>I am currently pursuing my B.Tech in Computer Science and Engineering with a specialisation in Data Engineering with AI at KL University.</p>
  <p>I am interested in software development, data engineering, artificial intelligence and building practical technology solutions.</p>
  <p>Through hands-on projects, I have explored Python development, data processing, duplicate detection, AI-powered product analysis and financial statement analytics.</p>
  <p>I enjoy learning new technologies, solving problems and turning ideas into working applications. I am currently looking for opportunities where I can apply my knowledge, learn from experienced developers and contribute to meaningful technical projects.</p>
  <Cards items={[['Education','B.Tech CSE, 2023–2027'],['Technical interests','Software, data engineering and AI'],['Project-based learning','Four hands-on projects'],['Career interests','Software, AI/ML, data and Python roles'],['Mindset','Continuous learning']]}/></Section>
export const Skills = () => <Section id="skills" title="Technical skills"><div className="grid">
  {Object.entries(skills).map(([k, v]) => <div className="card" key={k}><h3>{k}</h3><Tags items={v}/></div>)}</div></Section>
export const Experience = () => <Section id="experience" title="Experience"><Cards items={[
  ['VOIS for Tech – AICTE Data Analytics Internship','Ongoing. Participating in a technology-focused internship programme with exposure to data analytics concepts and practical learning.'],
  ['Wipro Java Full Stack Programme','Successfully completed four milestones as part of the learning programme.']]}/></Section>
export const Certifications = () => <Section id="certifications" title="Certifications and achievements"><Cards items={[
  ['AWS Cloud Practitioner','Exam completed. Certificate pending.'],['Wipro Java Full Stack','Completed four milestones.']]}/></Section>
export const Education = () => <Section id="education" title="Education"><Cards items={[
  ['KL University','B.Tech in Computer Science and Engineering, Data Engineering with AI. 2023–2027, currently pursuing.']]}/></Section>
export const Contact = () => <Section id="contact" title="Let’s connect">
  <p>I am open to internship opportunities, entry-level technical roles, collaborations and opportunities to learn and grow.</p><p>{me.email}</p>
  <div className="row"><a className="btn primary" href={`mailto:${me.email}`}>Email me</a>
    <a className="btn" href={me.github} target="_blank" rel="noreferrer">GitHub</a>
    <a className="btn" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></Section>
export const Footer = () => <footer><p>Shreya Santosh Shinde<br/>Computer Science student, Data Engineering with AI</p><Socials/>
  <p>© {new Date().getFullYear()} Shreya Santosh Shinde</p><a className="btn" href="#home"><ArrowUp size={16}/>Back to top</a></footer>
