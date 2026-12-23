import { Resume, Socials } from './Common.jsx'
export default function Hero() {
  return <section id="home" className="hero"><div>
    <p className="badge">Open to internship and entry-level opportunities</p>
    <h1>Hi, I’m Shreya Shinde.</h1>
    <h3>Computer Science student, data engineering and AI, aspiring software engineer</h3>
    <p>I am a Computer Science undergraduate specialising in Data Engineering with AI. I enjoy building practical software applications, exploring AI-powered solutions and working with data to solve real-world problems. I am continuously learning, experimenting and improving my technical skills through hands-on projects.</p>
    <div className="row"><a className="btn primary" href="#projects">Explore my projects</a><Resume/><a className="btn" href="#contact">Contact me</a></div>
    <Socials/></div>
    <div className="pipe" aria-hidden="true">{['Raw records','Clean and validate','Match duplicates','Analyse with AI','Useful insight'].map(s => <span key={s}>{s}</span>)}</div>
  </section>
}
