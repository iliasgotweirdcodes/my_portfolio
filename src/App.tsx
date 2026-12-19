import type { PointerEvent } from 'react'

const github = 'https://github.com/iliasgotweirdcodes'
const linkedin = 'https://www.linkedin.com/in/ilias-el-hlal-5ab9a024a/'
const email = 'iliaselhlal1@gmail.com'

type Project = {
  number: string
  name: string
  subtitle: string
  description: string
  tools: string[]
  visual: 'teamroom' | 'minishell' | 'philosophers' | 'inception'
  screenshot?: string
  href?: string
  status?: string
}

const projects: Project[] = [
  {
    number: '01',
    name: 'TeamRoom',
    subtitle: 'Full stack / Team project',
    description: 'A collaborative workspace for team planning and real-time communication. I worked on direct and team chat, presence, and Socket.IO delivery.',
    tools: ['React', 'Express', 'PostgreSQL', 'Socket.IO'],
    visual: 'teamroom',
    status: 'Private · Coming soon',
  },
  {
    number: '02',
    name: 'Interactive Unix Shell',
    subtitle: 'Systems / Shell',
    description: 'An interactive Unix shell with custom parsing, variable expansion, pipelines, redirections, and built-in commands.',
    tools: ['C', 'Unix', 'Processes'],
    visual: 'minishell',
    href: `${github}/minishell`,
  },
  {
    number: '03',
    name: 'Concurrency Simulator',
    subtitle: 'Concurrency / Simulation',
    description: 'A dining philosophers simulation using POSIX threads and mutexes to coordinate shared resources.',
    tools: ['C', 'Pthreads', 'Mutexes'],
    visual: 'philosophers',
    href: `${github}/philosophers`,
  },
  {
    number: '04',
    name: 'Containerized Web Stack',
    subtitle: 'Infrastructure / DevOps',
    description: 'A web infrastructure setup with custom NGINX, WordPress, and MariaDB containers, secured with HTTPS and persistent storage.',
    tools: ['Docker', 'NGINX', 'MariaDB'],
    visual: 'inception',
    status: 'Private repository',
  },
]

const skills = ['C', 'C++', 'React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'Docker', 'Linux', 'Git']

function trackHeat(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return
  const target = event.target.closest<HTMLElement>('[data-heat]')
  if (!target) return
  const rect = target.getBoundingClientRect()
  target.style.setProperty('--heat-x', `${event.clientX - rect.left}px`)
  target.style.setProperty('--heat-y', `${event.clientY - rect.top}px`)
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function CosmicBackdrop({ variant }: { variant: 'hero' | 'contact' }) {
  return <div className={`cosmic-layer cosmic-${variant}`} aria-hidden="true">
    <span className="crescent moon-one" /><span className="crescent moon-two" />
    {Array.from({ length: 7 }, (_, index) => <span className={`cosmic-star star-${index + 1}`} key={index}>✦</span>)}
  </div>
}

function ProjectVisual({ kind, screenshot, name }: { kind: Project['visual']; screenshot?: string; name: string }) {
  if (screenshot) {
    return <div className={`visual project-screenshot visual-${kind}`}><img src={screenshot} alt={`${name} application screenshot`} loading="lazy" /></div>
  }
  if (kind === 'teamroom') {
    return <div className="visual visual-teamroom" aria-hidden="true">
      <div className="mock-dashboard">
        <div className="mock-sidebar"><span className="mock-logo">T</span><i /><i /><i /><i /></div>
        <div className="mock-main"><div className="mock-top"><span>teamroom / workspace</span><b>● ● ●</b></div><div className="mock-title">Good morning, team.</div><div className="mock-columns"><div><b>To do</b><span /><span /></div><div><b>In progress</b><span /><span /></div><div><b>Done</b><span /><span /></div></div></div>
        <div className="mock-chat"><span>Team chat</span><i /><i /><i /></div>
      </div>
    </div>
  }
  if (kind === 'minishell') {
    return <div className="visual visual-minishell" aria-hidden="true"><div className="terminal"><div className="terminal-top"><span><i /><i /><i /></span><b>minishell</b></div><div className="terminal-lines"><p><em>$</em> echo "hello, world"</p><p>hello, world</p><p><em>$</em> ls -la | grep .c</p><p>minishell.c</p><p><em>$</em> <span className="cursor" /></p></div></div><span className="terminal-spark">✳</span></div>
  }
  if (kind === 'philosophers') {
    return <div className="visual visual-philosophers" aria-hidden="true"><div className="table-orbit"><div className="table-center">THREADS<br />&amp; MUTEXES</div>{Array.from({ length: 5 }, (_, index) => <span className={`seat seat-${index + 1}`} key={index}>{index + 1}</span>)}</div></div>
  }
  return <div className="visual visual-inception" aria-hidden="true"><div className="inception-stack"><div className="stack-card stack-nginx"><small>01 / PROXY</small><strong>NGINX</strong></div><div className="stack-card stack-wordpress"><small>02 / APP</small><strong>WordPress</strong></div><div className="stack-card stack-mariadb"><small>03 / DATA</small><strong>MariaDB</strong></div></div></div>
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card" data-heat>
    <ProjectVisual kind={project.visual} screenshot={project.screenshot} name={project.name} />
    <div className="project-info">
      <div className="project-meta"><span>{project.number} / {project.subtitle}</span>{project.status && <span className="project-status">{project.status}</span>}</div>
      <div className="project-heading"><h3>{project.name}</h3>{project.href && <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} on GitHub`} className="project-arrow"><Arrow diagonal /></a>}</div>
      <p>{project.description}</p>
      <div className="project-tools">{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
    </div>
  </article>
}

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="site-shell" id="top" onPointerMove={trackHeat}>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="El Hlal Ilias, back to top">ELIAS<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#work">Works</a><a href="#about">About</a><a href="#education">Education</a><a href="#skills">Skills</a></nav>
        <a className="header-contact" data-heat href={`mailto:${email}`}>Say hello <Arrow diagonal /></a>
      </header>

      <main id="main">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />
          <CosmicBackdrop variant="hero" />
          <div className="hero-content">
            <h1 id="hero-title"><span className="hero-name">EL HLAL ILIAS<span className="accent-period">.</span></span><span className="hero-role">Full Stack Developer</span></h1>
            <p className="hero-tagline">Building digital <em>experiences</em> with purpose.</p>
            <p>I&apos;m a full stack developer and computer science student at 1337, part of the 42 Network. I build across the web, systems, and infrastructure.</p>
            <div className="hero-actions"><a className="button button-primary" data-heat href="#work">Explore my work <Arrow diagonal /></a><a className="button button-ghost" data-heat href={`mailto:${email}`}>Get in touch <Arrow diagonal /></a></div>
          </div>
          <div className="hero-visual" aria-hidden="true"><div className="hero-planet" /><div className="hero-ring ring-outer"><span className="orbit-node orbit-node-outer">01</span></div><div className="hero-ring ring-inner"><span className="orbit-node orbit-node-inner">&#123; &#125;</span></div><div className="hero-core"><span>&lt;/&gt;</span></div><span className="hero-orbit-label label-one">DESIGN</span><span className="hero-orbit-label label-two">DEVELOP</span><span className="hero-orbit-label label-three">DEPLOY</span><span className="hero-star">✳</span></div>
          <div className="hero-bottom"><span>Scroll to explore</span><span className="hero-bottom-line" /><span>1337 · 42 Network</span></div>
        </section>

        <section className="work section-wrap" id="work" aria-labelledby="work-title">
          <div className="section-heading"><div><p className="overline">01 / Selected projects</p><h2 id="work-title">Work that <span>speaks.</span></h2></div><p>A selection of projects across full stack development, systems, concurrency, and infrastructure.</p></div>
          <div className="project-grid">{projects.map(project => <ProjectCard project={project} key={project.number} />)}</div>
          <a className="inline-link" href={github} target="_blank" rel="noopener noreferrer">More on GitHub <Arrow diagonal /></a>
        </section>

        <section className="about section-wrap" id="about" aria-labelledby="about-title"><div className="about-intro"><p className="overline">02 / About me</p><h2 id="about-title">A developer who likes to <span>go deeper.</span></h2></div><div className="about-copy"><p>I&apos;m El Hlal Ilias, a full stack developer and computer science student at <strong>1337 (42 Network)</strong>. My work brings together web applications, low-level programming, and infrastructure.</p><p>From real-time team tools to shells and containerized services, each project is a chance to understand a system and make it work better.</p><a className="inline-link" href={linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <Arrow diagonal /></a></div></section>

        <section className="education section-wrap" id="education" aria-labelledby="education-title"><div className="education-heading"><p className="overline">03 / Education</p><h2 id="education-title">Learning by <span>building.</span></h2></div><div className="education-card" data-heat><span className="education-years">2024 — 2027</span><div><h3>1337 Coding School</h3><p>42 Network</p></div><span className="education-symbol" aria-hidden="true">↗</span></div></section>

        <section className="skills section-wrap" id="skills" aria-labelledby="skills-title"><div className="section-heading"><div><p className="overline">04 / Toolkit</p><h2 id="skills-title">Tools I <span>work with.</span></h2></div><p>A practical toolkit shaped by building and shipping projects.</p></div><div className="skill-grid">{skills.map((skill, index) => <div className="skill-tile" data-heat key={skill}><span>{String(index + 1).padStart(2, '0')}</span><strong>{skill}</strong><i aria-hidden="true">↗</i></div>)}</div></section>

        <section className="contact section-wrap" id="contact" aria-labelledby="contact-title"><CosmicBackdrop variant="contact" /><p className="overline">05 / Contact</p><h2 id="contact-title">Have an idea?<br /><span>Let&apos;s talk.</span></h2><p>For projects, opportunities, or a good conversation about software, send me a message.</p><p className="availability">I&apos;m open to full stack opportunities where I can build useful software, solve real problems, and grow with a team.</p><a className="contact-email" href={`mailto:${email}`}>{email} <Arrow diagonal /></a><div className="contact-socials"><a href={github} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal /></a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow diagonal /></a></div></section>
      </main>

      <footer className="site-footer"><a className="brand" href="#top" aria-label="Back to top">ELIAS<span>.</span></a><div className="footer-signoff"><span>© {new Date().getFullYear()} El Hlal Ilias</span><q>the sky is the limit</q></div><a href="#top">Back to top ↑</a></footer>
    </div>
  </>
}
