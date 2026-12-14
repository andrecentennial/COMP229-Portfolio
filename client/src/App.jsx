import { useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import Admin from './Admin.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const projects = [
  { title: 'Gym Staff Scheduling System', type: 'Full-stack application concept', description: 'A scheduling tool designed around staff availability, opening, mid and closing shifts, and minimum front-desk and fitness-centre coverage.', status: 'In progress' },
  { title: 'Neural Network Learning Project', type: 'Python · Artificial Intelligence', description: 'A class project exploring single- and multi-hidden-layer neural networks, training samples, epochs and prediction error.', status: 'Course project' },
  { title: 'Student Portfolio API', type: 'React · Express · MongoDB', description: 'This portfolio project demonstrates a React frontend, REST API, MongoDB persistence, authentication and role-based access.', status: 'In progress' }
];
const education = [{ title: 'Software Engineering — Artificial Intelligence (Co-op)', school: 'Centennial College', period: 'September 2024 – Present', detail: 'Coursework includes web application development, programming, databases and artificial intelligence.' }];
function Header() {
  const links = ['Home','About','Projects','Education','Services','Contact'];
  return <header className="header"><Link className="brand" to="/">AB<span>.</span></Link><nav aria-label="Main navigation">{links.map(x => <NavLink key={x} to={x === 'Home' ? '/' : '/' + x.toLowerCase()}>{x}</NavLink>)}</nav><Link className="nav-cta" to="/admin">Admin</Link><Link className="nav-cta" to="/contact">Contact <span>↗</span></Link></header>;
}
function Home() {
  return <><section className="hero"><p className="eyebrow"><span className="pulse" /> SOFTWARE ENGINEERING · ARTIFICIAL INTELLIGENCE</p><h1>Learning by building things<br/>with <em>code & curiosity.</em></h1><p className="lead">I'm Andre' Blake, a Software Engineering — Artificial Intelligence student at Centennial College, developing my skills in web applications, programming and AI.</p><div className="actions"><Link className="button primary" to="/projects">Explore my work <span>↗</span></Link><Link className="button secondary" to="/contact">Get in touch</Link></div><div className="hero-foot"><span>BASED IN CANADA</span><span>OPEN TO LEARNING & COLLABORATION</span></div></section><section className="intro-grid"><div><p className="eyebrow">01 / INTRODUCTION</p><h2>Curious mind.<br/><em>Practical mindset.</em></h2></div><p className="body-copy">I enjoy turning ideas into working software and learning how the pieces fit together — from the user interface to APIs, databases and intelligent systems. I'm focused on growing through hands-on projects and collaboration.</p></section></>;
}
function About() { return <Page eyebrow="02 / ABOUT ME" title={<>A little about<br/><em>my journey.</em></>}><p className="body-copy">I'm a student building a foundation in software engineering and artificial intelligence. I value clear communication, steady learning and solving problems step by step. My goal is to contribute to real software projects while continuing to strengthen my technical skills.</p><div className="info-grid"><Info label="PROGRAM" value="Software Engineering — Artificial Intelligence (Co-op)"/><Info label="SCHOOL" value="Centennial College"/><Info label="FOCUS" value="Web development · Databases · AI"/><Info label="LOCATION" value="Canada"/></div><p className="note">Add a professional headshot and your approved résumé PDF to the project before submission.</p></Page>; }
function Info({label,value}) { return <div className="info"><span>{label}</span><strong>{value}</strong></div>; }
function Page({eyebrow,title,children}) { return <section className="page"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{children}</section>; }
function Projects() { return <Page eyebrow="03 / SELECTED WORK" title={<>Projects &<br/><em>experiments.</em></>}><div className="cards">{projects.map((p,i)=><article className="project-card" key={p.title}><div className="card-top"><span>0{i+1} / PROJECT</span><span className="status">{p.status}</span></div><h2>{p.title}</h2><p className="project-type">{p.type}</p><p>{p.description}</p></article>)}</div><p className="note">Project descriptions should reflect your actual contribution. Add screenshots, repository links and outcomes as each project is completed.</p></Page>; }
function Education() { return <Page eyebrow="04 / EDUCATION" title={<>Learning with<br/><em>purpose.</em></>}><div className="timeline">{education.map(e=><article key={e.title}><span>{e.period}</span><h2>{e.title}</h2><h3>{e.school}</h3><p>{e.detail}</p></article>)}</div><h2 className="subhead">Current learning areas</h2><div className="tags"><span>JavaScript</span><span>React</span><span>Node.js</span><span>SQL & MongoDB</span><span>Python</span><span>Artificial Intelligence</span><span>Agile practices</span></div></Page>; }
function Services() { return <Page eyebrow="05 / WHAT I CAN CONTRIBUTE" title={<>Skills in<br/><em>development.</em></>}><div className="service-list"><div><b>01</b><h2>Web application development</h2><p>Building responsive interfaces and learning full-stack application workflows.</p></div><div><b>02</b><h2>Database & API fundamentals</h2><p>Working with REST APIs, data models and MongoDB persistence.</p></div><div><b>03</b><h2>AI & programming projects</h2><p>Applying programming concepts to coursework and practical experiments.</p></div></div><p className="note">These are student-level capabilities and learning areas, not a claim of professional service experience.</p></Page>; }
function Contact() {
  const [form,setForm] = useState({firstname:'',lastname:'',email:''});
  const [message,setMessage] = useState('');
  const [busy,setBusy] = useState(false);
  const navigate = useNavigate();
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  async function submit(e) {
    e.preventDefault(); setMessage(''); setBusy(true);
    try {
      const response = await fetch(API + '/contacts', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not submit your message.');
      setMessage('Thanks — your contact details were submitted successfully.');
      setForm({firstname:'',lastname:'',email:''});
      setTimeout(() => navigate('/'), 1200);
    } catch (err) { setMessage(err.message + ' Please check that the API is running.'); }
    finally { setBusy(false); }
  }
  return <Page eyebrow="06 / CONTACT" title={<>Let's start a<br/><em>conversation.</em></>}><div className="contact-grid"><div><p className="body-copy">Have a question, an opportunity to learn together, or a project idea? Send me a note.</p><a className="email-link" href="mailto:iamblakeandre@gmail.com">iamblakeandre@gmail.com ↗</a><p className="social-link"><a href="https://github.com/andrecentennial" target="_blank" rel="noreferrer">GitHub ↗</a></p></div><form className="contact-form" onSubmit={submit}><label>First name<input name="firstname" value={form.firstname} onChange={change} required maxLength="60"/></label><label>Last name<input name="lastname" value={form.lastname} onChange={change} required maxLength="60"/></label><label>Email address<input name="email" type="email" value={form.email} onChange={change} required maxLength="120"/></label><button className="button primary" disabled={busy}>{busy?'Sending…':'Send details ↗'}</button>{message && <p role="status" className="form-message">{message}</p>}</form></div></Page>;
}
function Auth({signup=false}) {
 const [form,setForm]=useState({name:'',email:'',password:''}); const [message,setMessage]=useState('');
 async function submit(e){e.preventDefault();setMessage('');try{const r=await fetch(API+(signup?'/auth/signup':'/auth/signin'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});const d=await r.json();if(!r.ok)throw new Error(d.message||'Authentication failed');localStorage.setItem('portfolioToken',d.token);setMessage('Signed in successfully.');}catch(err){setMessage(err.message);}}
 return <Page eyebrow="ACCOUNT" title={signup?<>Create an<br/><em>account.</em></>:<>Welcome<br/><em>back.</em></>}><form className="contact-form auth-form" onSubmit={submit}>{signup&&<label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>}<label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" minLength="8" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label><button className="button primary">{signup?'Sign up':'Sign in'}</button>{message&&<p role="status">{message}</p>}</form></Page>;
}
export default function App(){return <><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/projects" element={<Projects/>}/><Route path="/education" element={<Education/>}/><Route path="/services" element={<Services/>}/><Route path="/contact" element={<Contact/>}/><Route path="/signin" element={<Auth/>}/><Route path="/signup" element={<Auth signup/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<Page eyebrow="404" title={<>Page not<br/><em>found.</em></>}><Link to="/">Return home ↗</Link></Page>}/></Routes></main><footer><Link className="brand" to="/">AB<span>.</span></Link><p>Designed & built as a learning portfolio.</p><span>© {new Date().getFullYear()} Andre' Blake</span></footer></>;}
