import { useState } from 'react'

const email = 'Karangaian2@gmail.com'
const accessKey = '8ae8c1c3-4070-45db-bbfd-8b2a089efb35'

const projects = [
  {
    number: '01',
    type: 'Web application · Client project',
    title: 'Automated Calling Platform',
    description: 'A calling operations dashboard concept with contact management, CSV imports, consent tracking and campaign workflows.',
    stack: ['React', 'JavaScript', 'Dashboard UI'],
    status: 'In development',
  },
  {
    number: '02',
    type: 'Game development · Personal project',
    title: 'BhagNarutoBhag',
    description: 'A browser-based action game project focused on responsive gameplay, character progression and replayable levels.',
    stack: ['React', 'JavaScript', 'Game development'],
    status: 'In development',
  },
  {
    number: '03',
    type: 'Personal project',
    title: 'Developer Portfolio',
    description: 'A responsive personal website bringing together selected work, technical interests and ways to get in touch.',
    stack: ['React', 'Vite', 'CSS'],
    status: 'Live project source',
  },
]

const skills = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { group: 'Backend & data', items: ['Python', 'MySQL', 'REST APIs'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'NPM', 'VS Code'] },
]

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(true)
  const [sending, setSending] = useState(false)
  const [formMessage, setFormMessage] = useState('')

  const closeMenu = () => setMenuOpen(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setSending(true)
    setFormMessage('')
    const form = event.currentTarget
    const payload = Object.fromEntries(new FormData(form).entries())
    payload.access_key = accessKey
    payload.subject = 'New portfolio enquiry'

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message || 'Message could not be sent.')
      setFormMessage('Thanks for reaching out. Your message has been sent.')
      form.reset()
    } catch (error) {
      setFormMessage(error.message || 'Something went wrong. Please email me directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className={`site-shell ${dark ? 'theme-dark' : 'theme-light'}`}>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Ian Gitau home">
          <span className="brand-mark">IG</span>
          <span>Ian Gitau<span className="brand-dot">.</span></span>
        </a>
        <button className="mobile-menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
          {menuOpen ? '✕' : '☰'}
        </button>
        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <button className="theme-button" type="button" onClick={() => setDark(!dark)} aria-label="Toggle colour theme">{dark ? '☼' : '☾'}</button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · NAIROBI, KENYA</div>
            <h1>I build digital experiences that <span>make an impact.</span></h1>
            <p className="hero-lede">I'm Ian Gitau, a software developer interested in building useful, reliable and thoughtfully designed web applications.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <Arrow /></a>
              <a className="button button-secondary" href="#contact">Let's talk</a>
            </div>
            <div className="hero-footnote"><span>01 / 03</span><span>DESIGN · DEVELOPMENT · PROBLEM SOLVING</span></div>
          </div>
          <div className="hero-art" aria-label="Decorative abstract code illustration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-glow" />
            <div className="code-card">
              <div className="code-card-top"><span /><span /><span /><small>developer.js</small></div>
              <div className="code-lines">
                <p><i>01</i><span className="code-purple">const</span> developer = {'{'}</p>
                <p><i>02</i>&nbsp;&nbsp;name: <span className="code-green">'Ian Gitau'</span>,</p>
                <p><i>03</i>&nbsp;&nbsp;focus: <span className="code-green">'Building useful things'</span>,</p>
                <p><i>04</i>&nbsp;&nbsp;curiosity: <span className="code-orange">Infinity</span>,</p>
                <p><i>05</i>{'}'}</p>
                <p className="code-cursor"><i>06</i><span>_</span></p>
              </div>
              <div className="code-card-bottom"><span>● AVAILABLE FOR OPPORTUNITIES</span><span>KEN / 2026</span></div>
            </div>
            <div className="floating-chip chip-top">{"<"} build /&gt;</div>
            <div className="floating-chip chip-bottom">✳ Always learning</div>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of interest">
          <div>SOFTWARE DEVELOPMENT <b>✳</b> WEB APPLICATIONS <b>✳</b> CREATIVE PROBLEM SOLVING <b>✳</b> CONTINUOUS LEARNING <b>✳</b> SOFTWARE DEVELOPMENT <b>✳</b></div>
        </div>

        <section className="content-section section-wrap" id="about">
          <div className="section-kicker">01 — A LITTLE INTRODUCTION</div>
          <div className="about-grid">
            <h2>Curious by nature.<br /><span>Developer by craft.</span></h2>
            <div className="about-copy">
              <p className="large-copy">I enjoy turning ideas into practical digital products — from clean user interfaces to the logic that makes applications work.</p>
              <p>My work and learning span frontend development, backend fundamentals, databases and interactive applications. I care about clear code, thoughtful user experiences and solving the right problem before writing the first line.</p>
              <a className="text-link" href="#contact">Have a project in mind? <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="skills">
          <div className="section-heading">
            <div><div className="section-kicker">02 — WHAT I WORK WITH</div><h2>Tools of the trade<span>.</span></h2></div>
            <p>A growing toolkit for designing, building and improving digital products.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.group}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{skill.group}</h3>
                <div className="skill-tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <div className="section-heading">
            <div><div className="section-kicker">03 — SELECTED WORK</div><h2>Things I've been building<span>.</span></h2></div>
            <p>A selection of projects and experiments. More work will be added as it is ready to share.</p>
          </div>
          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <div className="project-type">{project.type}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
                <span className="project-status">{project.status}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="section-kicker">04 — LET'S CONNECT</div>
          <div className="contact-grid">
            <div>
              <h2>Have a good idea?<br /><span>Let's make it real.</span></h2>
              <p className="contact-intro">Have a project, opportunity or just want to say hello? Send me a message. I'd be glad to hear from you.</p>
              <a className="email-link" href={`mailto:${email}`}>{email} <Arrow /></a>
              <div className="social-links"><a href="https://github.com/Daniel-wlab" target="_blank" rel="noreferrer">GitHub <Arrow /></a></div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" placeholder="Jane Doe" required />
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" placeholder="jane@example.com" required />
              <label htmlFor="message">Your message</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell me a little about what you have in mind..." required />
              <button className="button button-primary submit-button" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send message'} <Arrow /></button>
              {formMessage && <p className="form-feedback" role="status">{formMessage}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">IG</span><span>Ian Gitau<span className="brand-dot">.</span></span></a>
        <p>Designed & built with care. © {new Date().getFullYear()} Ian Gitau.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  )
}
