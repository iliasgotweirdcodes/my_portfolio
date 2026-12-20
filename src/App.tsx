import { useEffect, useState } from 'react'
import ShellDemo from './ShellDemo'
import Cub3DGame from './Cub3DGame'

const github = 'https://github.com/iliasgotweirdcodes'
const linkedin = 'https://www.linkedin.com/in/ilias-el-hlal-5ab9a024a/'
const email = 'iliaselhlal1@gmail.com'

type Project = { number: string; name: string; subtitle: string; description: string; tools: string[]; visual: string; href?: string; status?: string }
const projects: Project[] = [
  { number: '01', name: 'TeamRoom', subtitle: 'Full stack / Team project', description: 'A collaborative workspace for team planning and real-time communication. I worked on direct and team chat, presence, and Socket.IO delivery.', tools: ['React', 'Express', 'PostgreSQL', 'Socket.IO'], visual: 'teamroom', href: 'https://github.com/abdelilahromani/ft_transcendence', status: 'Public on GitHub' },
  { number: '02', name: 'Interactive Unix Shell', subtitle: 'Systems / Shell', description: 'An interactive Unix shell with custom parsing, variable expansion, pipelines, redirections, and built-in commands.', tools: ['C', 'Unix', 'Processes'], visual: 'shell', href: `${github}/minishell` },
  { number: '03', name: 'cub3D', subtitle: 'Graphics / Raycasting game', description: 'A first-person maze game built in C with MiniLibX. Rays project a 2D map into a 3D view with walls, doors, movement, and a minimap. Play the browser adaptation below.', tools: ['C', 'MiniLibX', 'Raycasting'], visual: 'cub', href: `${github}/CUB_3D`, status: 'Public on GitHub' },
  { number: '04', name: 'Concurrency Simulator', subtitle: 'Concurrency / Simulation', description: 'A dining philosophers simulation using POSIX threads and mutexes to coordinate shared resources.', tools: ['C', 'Pthreads', 'Mutexes'], visual: 'concurrency', href: `${github}/philosophers` },
  { number: '05', name: 'Containerized Web Stack', subtitle: 'Infrastructure / DevOps', description: 'A web infrastructure setup with custom NGINX, WordPress, and MariaDB containers, secured with HTTPS and persistent storage.', tools: ['Docker', 'NGINX', 'MariaDB'], visual: 'stack', status: 'Private repository' },
]
const skills = ['C', 'C++', 'Python', 'React', 'TypeScript', 'Node.js', 'Express', 'NestJS', 'PostgreSQL', 'Socket.IO', 'Docker', 'Linux', 'Git']
const Arrow = () => <span aria-hidden="true">↗</span>

type Theme = 'day' | 'night'

function initialTheme(): Theme {
  const saved = window.localStorage.getItem('portfolio-theme')
  if (saved === 'day' || saved === 'night') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day'
}

function ProjectVisual({ kind }: { kind: string }) {
  return <div className={`project-visual visual-${kind}`} aria-hidden="true">
    {kind === 'teamroom' && <div className="teamroom-board"><div className="teamroom-rail">t.<i /><i /><i /></div><div className="teamroom-main"><small>TEAMROOM / WORKSPACE</small><strong>Good morning, team.</strong><div className="teamroom-columns"><span>To do<i /><i /></span><span>In progress<i /><i /></span><span>Done<i /><i /></span></div></div><div className="teamroom-chat">Team chat<span>Let’s build something great.</span><span>On it! ↗</span></div></div>}
    {kind === 'shell' && <div className="terminal"><div className="terminal-bar"><span>● ● ●</span><span>minishell</span><span>⌘</span></div><div className="terminal-body"><p><em>$</em> echo "hello, world"</p><p>hello, world</p><p><em>$</em> ls -la | grep .c</p><p>minishell.c</p><p><em>$</em> ▮</p></div></div>}
    {kind === 'cub' && <div className="cub-art"><div className="cub-art-ceiling" /><div className="cub-art-back" /><div className="cub-art-left" /><div className="cub-art-right" /><div className="cub-art-floor" /><span>CUB3D / RAYCASTING</span></div>}
    {kind === 'concurrency' && <div className="orbit"><div>THREADS<br />&amp; MUTEXES</div>{[1, 2, 3, 4, 5].map(n => <span className={`seat seat-${n}`} key={n}>{n}</span>)}</div>}
    {kind === 'stack' && <div className="stack-diagram"><div><small>01 / PROXY</small><strong>NGINX</strong></div><div><small>02 / APPLICATION</small><strong>WordPress</strong></div><div><small>03 / DATABASE</small><strong>MariaDB</strong></div></div>}
  </div>
}

function ProjectCard({ project, view }: { project: Project; view: 'grid' | 'list' | 'full' }) {
  return <article className="project-card reveal">
    <div className="project-row"><span>{project.number}</span><h3>{project.name}</h3><span>{project.subtitle}</span><span>{project.status ?? 'View project'}</span></div>
    {view !== 'list' && (project.visual === 'teamroom' ? <div className="teamroom-video"><video controls preload="metadata" playsInline poster="/teamroom-poster.jpg" aria-label="TeamRoom project demonstration"><source src="/teamroom-demo.mp4" type="video/mp4" />Your browser does not support video playback.</video></div> : project.href ? <a className="project-visual-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={'View ' + project.name + ' on GitHub'} data-text="View project"><ProjectVisual kind={project.visual} /><span className="visual-hover" aria-hidden="true">View project <Arrow /></span></a> : <ProjectVisual kind={project.visual} />)}
    <div className="project-details"><div className="project-meta"><span>{project.number} / {project.subtitle}</span><span>{project.status ?? 'View project'}</span></div><div className="project-title"><h3>{project.name}</h3>{project.href && <a className="project-open" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={'View ' + project.name + ' on GitHub'} data-text="View project"><Arrow /></a>}</div><p>{project.description}</p><div className="project-tools" aria-label="Technologies used">{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div>{view === 'list' && project.href && <a className="project-list-link" href={project.href} target="_blank" rel="noopener noreferrer">View repository <Arrow /></a>}</div>
    {project.visual === 'teamroom' && view === 'list' && <div className="teamroom-video"><video controls preload="metadata" playsInline poster="/teamroom-poster.jpg" aria-label="TeamRoom project demonstration"><source src="/teamroom-demo.mp4" type="video/mp4" />Your browser does not support video playback.</video></div>}
    {project.visual === 'shell' && <ShellDemo />}
    {project.visual === 'cub' && <Cub3DGame />}
  </article>
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [view, setView] = useState<'grid' | 'list' | 'full'>('grid')
  const [cursor, setCursor] = useState({ x: -100, y: -100, text: '', visible: false })
  const [activeSection, setActiveSection] = useState('work')
  const [headerOnContact, setHeaderOnContact] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', theme === 'night')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'night' ? '#101010' : '#F9F8F7')
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const updateActiveSection = () => {
      const current = ['work', 'about', 'skills', 'contact'].reduce((active, id) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.45 ? id : active
      }, 'work')
      setActiveSection(current)
      const contact = document.getElementById('contact')?.getBoundingClientRect()
      setHeaderOnContact(Boolean(contact && contact.top <= 55 && contact.bottom > 55))
    }
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: .08 })
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const move = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest('[data-text]') : null
      setCursor({ x: event.clientX, y: event.clientY, text: target?.getAttribute('data-text') ?? '', visible: true })
    }
    const leave = () => setCursor(previous => ({ ...previous, visible: false }))
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  useEffect(() => {
    const name = document.querySelector<HTMLElement>('.hero-name')
    const wordmark = name?.querySelector<HTMLElement>('.hero-wordmark')
    const mark = name?.querySelector<HTMLElement>('sup')
    if (!name || !wordmark || !mark) return
    let fontReady = false
    let active = true
    const fitName = () => {
      if (!fontReady || !wordmark.offsetWidth) return
      const available = name.clientWidth - mark.offsetWidth - 4
      name.style.setProperty('--name-scale', String(available / wordmark.offsetWidth))
      name.style.setProperty('--name-shift', (available - wordmark.offsetWidth) + 'px')
      name.classList.add('is-ready')
    }
    const observer = new ResizeObserver(fitName)
    observer.observe(name)
    const revealName = () => {
      if (active) {
        fontReady = true
        fitName()
      }
    }
    document.fonts.load('400 16px "PP Neue Montreal Thin"').then(revealName, revealName)
    return () => {
      active = false
      observer.disconnect()
    }
  }, [])

  return <><a className="skip-link" href="#main">Skip to content</a><div className="site-shell" id="top">
    <header className={`site-header${headerOnContact ? ' on-contact' : ''}`}><span className="header-location">Khouribga, Morocco</span><div className="header-identity"><span>El Hlal Ilias</span><span>Full Stack Developer</span></div><div className="theme-switch" role="group" aria-label="Color theme"><button type="button" aria-pressed={theme === 'day'} onClick={() => setTheme('day')}><span className="theme-word">Daytime</span><i className="ri-sun-fill" aria-hidden="true" /></button><button type="button" aria-pressed={theme === 'night'} onClick={() => setTheme('night')}><span className="theme-word">Nighttime</span><i className="ri-contrast-2-fill" aria-hidden="true" /></button></div></header>
    <div id="mouse_cursor" className={cursor.text ? 'has-text' : ''} style={{ left: cursor.x, top: cursor.y, opacity: cursor.visible ? 1 : 0 }}>{cursor.text}</div>
    <main id="main">
      <section className="hero hero-top page-gutter" aria-labelledby="hero-title"><div className="hero-intro reveal"><p>Hello, I&apos;m a full stack developer based in Khouribga, Morocco.</p></div><div className="hero-main"><h1 id="hero-title" className="hero-name" aria-label="El Hlal Ilias"><span className="hero-wordmark">El Hlal Ilias</span><sup aria-hidden="true">©</sup></h1></div></section>
      <div className="hero-bio page-gutter"><p>I&apos;m a full stack developer and computer science student at 1337, part of the 42 Network. I build across the web, systems, and infrastructure.</p></div>
      <nav className="floating-nav" aria-label="Section navigation"><ul><li><a href="#work" aria-current={activeSection === 'work' ? 'location' : undefined}>Work</a></li><li><a href="#about" aria-current={activeSection === 'about' ? 'location' : undefined}>About</a></li><li><a href="#skills" aria-current={activeSection === 'skills' ? 'location' : undefined}>Skills</a></li><li><a href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined}>Contact</a></li></ul></nav>
      <div className="hero-middle"><section className="work page-gutter" id="work" aria-labelledby="work-title"><div className="section-topline"><span>01 / Work</span><span>Selected projects ({String(projects.length).padStart(2, '0')})</span></div><div className="section-intro reveal"><h2 id="work-title">Selected <em>work.</em></h2><p>A few projects from my work across full stack development, systems, concurrency, and infrastructure.</p></div><div className="work-controls"><div className="social-contact-btn-wrapper"><a href={github} target="_blank" rel="noopener noreferrer" data-text="GitHub">GitHub <Arrow /></a><a href={linkedin} target="_blank" rel="noopener noreferrer" data-text="LinkedIn">LinkedIn <Arrow /></a></div><div className="view-mode" role="group" aria-label="Project view">{(['grid', 'list', 'full'] as const).map(mode => <button type="button" className={view === mode ? 'is-active' : ''} aria-pressed={view === mode} onClick={() => setView(mode)} key={mode}>{mode[0].toUpperCase() + mode.slice(1)}</button>)}</div></div><div className={'project-grid view-' + view}>{projects.map(project => <ProjectCard project={project} view={view} key={project.number} />)}</div><a className="text-link more-work" href={github} target="_blank" rel="noopener noreferrer" data-text="GitHub">Explore more on GitHub <Arrow /></a></section>
      <section className="about page-gutter" id="about" aria-labelledby="about-title"><div className="section-topline"><span>02 / About</span><span>A little more about me</span></div><div className="about-layout"><h2 id="about-title">Curious about how<br /><em>things work.</em></h2><div className="about-copy"><p>I&apos;m El Hlal Ilias, a full stack developer and computer science student at <strong>1337 (42 Network)</strong>. My work brings together web applications, low-level programming, and infrastructure.</p><p>From real-time team tools to shells and containerized services, each project is a chance to understand a system and make it work better.</p><a className="text-link" href={linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <Arrow /></a></div></div><div className="education" id="education"><div><span className="eyebrow">Education</span><h3>Learning by building.</h3></div><div className="education-entry"><span>2024 — Present</span><div><strong>1337 Coding School</strong><p>42 Network · Common Core completed in 2026</p></div></div></div><div className="works-table reveal">{projects.map(project => <div className="works-table-row" key={project.number}><span>{project.number}</span><span>{project.name}</span><span>{project.subtitle}</span></div>)}</div></section>
      <section className="skills page-gutter" id="skills" aria-labelledby="skills-title"><div className="section-topline"><span>03 / Skills</span><span>My toolkit</span></div><div className="skills-layout"><div><h2 id="skills-title">Tools I<br /><em>work with.</em></h2><p>A practical toolkit shaped by building and shipping projects.</p></div><div className="skill-list">{skills.map((skill, index) => <div className="skill-item" key={skill}><span>{String(index + 1).padStart(2, '0')}</span><strong>{skill}</strong></div>)}</div></div></section>
      </div>
      <section className="contact page-gutter" id="contact" aria-labelledby="contact-title"><div className="section-topline"><span>04 / Contact</span><span>Get in touch</span></div><div className="contact-layout"><div><span className="eyebrow">Have an idea or an opportunity?</span><h2 id="contact-title">Let&apos;s make<br /><em>something</em> happen.</h2><p>For projects, opportunities, or a good conversation about software, send me a message. I&apos;m open to full stack opportunities where I can build useful software, solve real problems, and grow with a team.</p></div><div className="contact-actions"><a className="contact-primary" href={`mailto:${email}`}>Email me <Arrow /></a><a className="contact-secondary" href="/El_Hlal_Ilias_CV.pdf" download>Download my CV <span aria-hidden="true">↓</span></a><div className="contact-address"><span>Or write directly</span><a href={`mailto:${email}`}>{email}</a></div></div></div><div className="contact-links"><a href={github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a><a href="#top">Back to top ↑</a></div></section>
    </main><footer className="site-footer page-gutter"><span>© {new Date().getFullYear()} El Hlal Ilias</span><span>Designed with purpose. Built with curiosity.</span><span>Full Stack Developer</span></footer>
  </div></>
}
