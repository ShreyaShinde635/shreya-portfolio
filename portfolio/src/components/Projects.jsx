import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Database, BarChart3, CreditCard, ShieldCheck, ExternalLink } from 'lucide-react'
import { projects } from '../data.js'
import { Section, Tags } from './Common.jsx'
const icons = { mergesafe: Database, delivery: BarChart3, smartspend: CreditCard, trust: ShieldCheck }
const Links = ({ p }) => p.links.map(([l, url]) => <a key={url} className="btn" href={url} target="_blank" rel="noreferrer">{l}<ExternalLink size={14}/></a>)
const Flow = ({ steps }) => <ol className="flow">{steps.map(s => <li key={s}>{s}</li>)}</ol>
const List = ({ title, items }) => items ? <><h4>{title}</h4><ul>{items.map(i => <li key={i}>{i}</li>)}</ul></> : null
function Details({ p, close }) {
  const ref = useRef()
  useEffect(() => { ref.current.showModal(); document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' } }, [])
  return <dialog ref={ref} onClose={close} aria-label={p.name}>
    <button className="btn" onClick={close}><ArrowLeft size={16}/>Back to projects</button>
    <h2>{p.name}</h2><p>{p.text}</p><h4>Problem</h4><p>{p.problem}</p><h4>Solution</h4><p>{p.solution}</p>
    <h4>Technology</h4><Tags items={p.stack}/><List title="Implemented features" items={p.features}/>
    <h4>Workflow</h4><Flow steps={p.flow}/>
    <List title="Illustrative examples, not verified results" items={p.examples}/>
    <List title="Future enhancements (not yet built)" items={p.future}/>
    {p.note && <p className="note">{p.note}</p>}<div className="row"><Links p={p}/></div></dialog>
}
export default function Projects() {
  const [sel, setSel] = useState(null)
  return <Section id="projects" title="Featured projects"><div className="grid two">
    {projects.map(p => { const Icon = icons[p.id]; return <article className="card project" key={p.id}>
      <div className={`art ${p.id}`} aria-hidden="true"><Icon size={46}/><span>{p.flow.slice(0, 3).join('  /  ')}</span></div>
      <h3>{p.name} {p.beta && <em className="beta">Beta</em>}</h3><strong>{p.title}</strong><p>{p.text}</p>
      <Tags items={p.stack.slice(0, 6)}/><ul>{p.features.slice(0, 3).map(f => <li key={f}>{f}</li>)}</ul>
      <div className="row"><button className="btn primary" onClick={() => setSel(p)}>View details</button><Links p={p}/></div></article> })}
  </div>{sel && <Details p={sel} close={() => setSel(null)}/>}</Section>
}
