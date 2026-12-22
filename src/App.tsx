import { useEffect, useState } from 'react'
import { Code2, Home, Mail, Moon, Sun, User } from 'lucide-react'
import ProjectShowcase, { type ShowcaseKind } from './ProjectShowcase'

const github = 'https://github.com/iliasgotweirdcodes'
const linkedin = 'https://www.linkedin.com/in/ilias-el-hlal-5ab9a024a/'
const email = 'iliaselhlal1@gmail.com'

type Project = { number: string; name: string; subtitle: string; description: string; tools: string[]; visual: ShowcaseKind | 'shell' | 'cub' | 'concurrency'; href: string; status?: string }
const projects: Project[] = [
  { number: '01', name: 'TeamRoom', subtitle: 'Full stack / Team project', description: 'A collaborative workspace for team planning and real-time communication. Built end-to-end across the full stack — authentication, teams, tasks, messaging, presence, notifications, and deployment.', tools: ['React', 'TypeScript', 'Vite', 'React Query', 'React Router', 'Express', 'Zod', 'JWT', 'Socket.IO', 'Prisma', 'PostgreSQL', 'Docker Compose', 'Nginx'], visual: 'teamroom', href: 'https://github.com/abdelilahromani/ft_transcendence', status: 'Public on GitHub' },
  { number: '02', name: 'Interactive Unix Shell', subtitle: 'Systems / Shell', description: 'An interactive Unix shell with custom parsing, variable expansion, pipelines, redirections, and built-in commands.', tools: ['C', 'Unix', 'Processes'], visual: 'shell', href: `${github}/minishell`, status: 'Public on GitHub' },
  { number: '03', name: 'Raycasting Maze', subtitle: 'Graphics / First-person game', description: 'A first-person maze game built in C with MiniLibX. Rays project a 2D map into a 3D view with textured walls, doors, movement, and a minimap.', tools: ['C', 'MiniLibX', 'Raycasting'], visual: 'cub', href: `${github}/CUB_3D`, status: 'Public on GitHub' },
  { number: '04', name: 'Concurrency Simulator', subtitle: 'Concurrency / Simulation', description: 'A dining philosophers simulation using POSIX threads and mutexes to coordinate shared resources.', tools: ['C', 'Pthreads', 'Mutexes'], visual: 'concurrency', href: `${github}/philosophers`, status: 'Public on GitHub' },
  { number: '05', name: 'Containerized Web Stack', subtitle: 'Infrastructure / DevOps', description: 'A Docker Compose web stack built from custom NGINX, WordPress, and MariaDB images, served over HTTPS with persistent storage.', tools: ['Docker', 'NGINX', 'MariaDB'], visual: 'stack', href: `${github}/inception`, status: 'Public on GitHub' },
]
const showcaseProjects = projects.filter((project): project is Project & { visual: ShowcaseKind } => project.visual === 'teamroom' || project.visual === 'stack')
const skills = ['C', 'C++', 'Python', 'JavaScript', 'React', 'TypeScript', 'Node.js', 'Express', 'NestJS', 'PostgreSQL', 'Socket.IO', 'Docker', 'Linux', 'Git']
const Arrow = () => <span aria-hidden="true">↗</span>

type Theme = 'day' | 'night'

function initialTheme(): Theme {
  try {
    const saved = window.localStorage.getItem('portfolio-theme')
    if (saved === 'day' || saved === 'night') return saved
  } catch {
    // Storage can be blocked by browser privacy settings.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day'
}

function ProjectCard({ project, showcaseNumber }: { project: Project & { visual: ShowcaseKind }; showcaseNumber: string }) {
  return <article className="project-card">
    <div className="project-details">
      <a className="project-header-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`See ${project.name} on GitHub`}>
        <div className="project-meta"><span>{showcaseNumber} / {project.subtitle}</span><span>{project.status ?? 'View project'}</span></div>
        <div className="project-title"><h3 className={project.visual === 'stack' ? 'project-title-stack' : undefined}>{project.name}</h3><span className="project-open"><Arrow /></span></div>
      </a>
      <p>{project.description}</p>
      <div className={`project-tools${project.name === 'TeamRoom' ? ' project-tools-full' : ''}`} aria-label="Technologies used">{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
    </div>
    <ProjectShowcase kind={project.visual} />
  </article>
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [view, setView] = useState<'grid' | 'list' | 'full'>('grid')
  const [activeSection, setActiveSection] = useState('work')
  const [scrolled, setScrolled] = useState(false)
  const [navOnDarkSurface, setNavOnDarkSurface] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', theme === 'night')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'night' ? '#101010' : '#F9F8F7')
    try {
      window.localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The theme still works for this visit when storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    const sectionIds = ['work', 'about', 'skills', 'contact'] as const
    const sections = sectionIds.map(id => document.getElementById(id))
    const contactElement = document.getElementById('contact')
    const navElement = document.querySelector('.floating-nav')
    const footerElement = document.querySelector('.site-footer')
    let frame = 0
    const updateActiveSection = () => {
      frame = 0
      setScrolled(window.scrollY > 16)
      const current = sections.reduce((active, section, index) => {
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.45 ? sectionIds[index] : active
      }, 'work')
      setActiveSection(current)
      const contact = contactElement?.getBoundingClientRect()
      const nav = navElement?.getBoundingClientRect()
      const footer = footerElement?.getBoundingClientRect()
      const navCenter = nav ? nav.top + nav.height / 2 : 0
      setNavOnDarkSurface(Boolean(nav && ((contact && contact.top <= navCenter && contact.bottom >= navCenter) ||
        (footer && footer.top <= navCenter && footer.bottom >= navCenter))))
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
    }
    updateActiveSection()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [view])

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
    const name = document.querySelector<HTMLElement>('.hero-name')
    const wordmark = name?.querySelector<HTMLElement>('.hero-wordmark')
    const mark = name?.querySelector<HTMLElement>('sup')
    if (!name || !wordmark || !mark) return
    let active = true
    let frame = 0
    const fitName = () => {
      name.style.removeProperty('font-size')
      const baseSize = parseFloat(window.getComputedStyle(name).fontSize)
      const naturalWidth = wordmark.getBoundingClientRect().width + mark.getBoundingClientRect().width + parseFloat(window.getComputedStyle(mark).marginLeft)
      if (!baseSize || !naturalWidth) return
      name.style.fontSize = `${baseSize * (name.clientWidth - 2) / naturalWidth}px`
      name.classList.add('is-ready')
    }
    const scheduleFit = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(fitName)
    }
    window.addEventListener('resize', scheduleFit)
    const revealName = () => {
      if (active) {
        fitName()
      }
    }
    document.fonts.load('400 100px "PP Neue Montreal"').then(revealName, revealName)
    return () => {
      active = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', scheduleFit)
    }
  }, [])

  return <><a className="skip-link" href="#main">Skip to content</a><div className="site-shell" id="top">
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} inert={scrolled}>
      <div className="header-identity"><span>El Hlal Ilias</span><span>Full Stack Developer</span></div>
      <div className={`theme-switch${theme === 'night' ? ' is-night' : ''}`} role="group" aria-label="Color theme">
        <span className="theme-switch-indicator" aria-hidden="true" />
        <button type="button" aria-pressed={theme === 'day'} aria-label="Switch to light theme" onClick={() => setTheme('day')}><Sun size={20} strokeWidth={1.75} aria-hidden="true" /></button>
        <button type="button" aria-pressed={theme === 'night'} aria-label="Switch to dark theme" onClick={() => setTheme('night')}><Moon size={20} strokeWidth={1.75} aria-hidden="true" /></button>
      </div>
    </header>
    <main id="main">
      <section className="hero hero-top page-gutter" aria-labelledby="hero-title"><div className="hero-main"><h1 id="hero-title" className="hero-name" aria-label="El Hlal Ilias"><span className="hero-wordmark">El Hlal Ilias</span><sup aria-hidden="true">©</sup></h1></div></section>
      <div className="hero-bio page-gutter"><p>Hello, I&apos;m El Hlal Ilias, a full stack developer and computer science student at 1337, part of the 42 Network, based in Khouribga, Morocco. I build across the web, systems, and infrastructure.</p></div>
      <nav className={`floating-nav${navOnDarkSurface ? ' on-dark-surface' : ''}`} aria-label="Section navigation"><ul>
        <li><a href="#work" aria-label="Work" aria-current={activeSection === 'work' ? 'location' : undefined}><Home size={19} strokeWidth={1.75} aria-hidden="true" /><span className="dock-tooltip" aria-hidden="true">Work</span></a></li>
        <li><a href="#about" aria-label="About" aria-current={activeSection === 'about' ? 'location' : undefined}><User size={19} strokeWidth={1.75} aria-hidden="true" /><span className="dock-tooltip" aria-hidden="true">About</span></a></li>
        <li><a href="#skills" aria-label="Skills" aria-current={activeSection === 'skills' ? 'location' : undefined}><Code2 size={19} strokeWidth={1.75} aria-hidden="true" /><span className="dock-tooltip" aria-hidden="true">Skills</span></a></li>
        <li><a href="#contact" aria-label="Contact" aria-current={activeSection === 'contact' ? 'location' : undefined}><Mail size={19} strokeWidth={1.75} aria-hidden="true" /><span className="dock-tooltip" aria-hidden="true">Contact</span></a></li>
      </ul></nav>
      <div className="hero-middle"><section className="work page-gutter" id="work" aria-labelledby="work-title"><div className="section-topline"><span>01 / Work</span><span>Featured projects ({String(showcaseProjects.length).padStart(2, '0')})</span></div><div className="section-intro reveal"><h2 id="work-title">Selected <em>work.</em></h2><p>I build across web applications, systems programming, and infrastructure, solving problems from architecture through deployment. Explore some of my projects below, or see more on GitHub.</p></div><div className="work-controls"><div className="social-contact-btn-wrapper"><a href={github} target="_blank" rel="noopener noreferrer" data-text="GitHub">GitHub <Arrow /></a><a href={linkedin} target="_blank" rel="noopener noreferrer" data-text="LinkedIn">LinkedIn <Arrow /></a></div><div className="view-mode" role="group" aria-label="Project view">{(['grid', 'list', 'full'] as const).map(mode => <button type="button" className={view === mode ? 'is-active' : ''} aria-pressed={view === mode} onClick={() => setView(mode)} key={mode}>{mode[0].toUpperCase() + mode.slice(1)}</button>)}</div></div><div className={'project-grid view-' + view}>{showcaseProjects.map((project, index) => <ProjectCard project={project} showcaseNumber={String(index + 1).padStart(2, '0')} key={project.number} />)}</div><a className="text-link more-work" href={github} target="_blank" rel="noopener noreferrer" data-text="GitHub">Explore more on GitHub <Arrow /></a></section>
      <section className="about page-gutter" id="about" aria-labelledby="about-title"><div className="section-topline"><span>02 / About</span><span>A little more about me</span></div><div className="about-layout"><h2 id="about-title">Curious about how<br /><em>things work.</em></h2><div className="about-copy"><p>I&apos;m El Hlal Ilias, a full stack developer and computer science student at <strong>1337 (42 Network)</strong>. My work brings together web applications, low-level programming, and infrastructure.</p><p>From real-time team tools to shells and containerized services, each project is a chance to understand a system and make it work better.</p><a className="text-link" href={linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <Arrow /></a></div></div><div className="education" id="education"><div><span className="eyebrow">Education</span><h3>Learning by building.</h3></div><div className="education-entry"><span>2024 — Present</span><div><strong>1337 Coding School</strong><p>42 Network · Common Core completed in 2026</p></div></div></div><div className="works-table reveal">{projects.map(project => <div className="works-table-row" key={project.number}><span>{project.number}</span><span className="works-table-name">{project.name}<a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`See ${project.name} on GitHub`} title={`See ${project.name} on GitHub`}>↗</a></span><span>{project.subtitle}</span></div>)}</div></section>
      <section className="skills page-gutter" id="skills" aria-labelledby="skills-title"><div className="section-topline"><span>03 / Skills</span><span>My toolkit</span></div><div className="skills-layout"><div><h2 id="skills-title">Tools I<br /><em>work with.</em></h2><p>A practical toolkit shaped by building and shipping projects.</p></div><div className="skill-list">{skills.map((skill, index) => <div className="skill-item" key={skill}><span>{String(index + 1).padStart(2, '0')}</span><strong>{skill}</strong></div>)}</div></div></section>
      </div>
      <section className="contact page-gutter" id="contact" aria-labelledby="contact-title"><div className="section-topline"><span>04 / Contact</span><span>Get in touch</span></div><div className="contact-layout"><div><span className="eyebrow">Have an idea or an opportunity?</span><h2 id="contact-title">Let&apos;s make<br /><em>something</em> happen.</h2><p>For projects, opportunities, or a good conversation about software, send me a message. I&apos;m open to full stack opportunities where I can build useful software, solve real problems, and grow with a team.</p></div><div className="contact-actions"><a className="contact-primary" href={`mailto:${email}`}>Email me <Arrow /></a><a className="contact-secondary" href="/El_Hlal_Ilias_CV.pdf" download>Download my CV <span aria-hidden="true">↓</span></a><div className="contact-address"><span>Or write directly</span><a href={`mailto:${email}`}>{email}</a></div></div></div><div className="contact-links"><a href={github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a><a href="#top">Back to top ↑</a></div></section>
    </main><footer className="site-footer page-gutter"><span>© {new Date().getFullYear()} El Hlal Ilias</span><span>Designed with purpose. Built with curiosity.</span><span>Full Stack Developer</span></footer>
  </div></>
}
