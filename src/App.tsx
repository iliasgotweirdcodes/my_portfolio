const profile = 'https://github.com/iliasgotweirdcodes'
const linkedin = 'https://www.linkedin.com/in/ilias-el-hlal-5ab9a024a/'
const email = 'iliaselhlal1@gmail.com'

const projects = [
  { number: '01', name: 'Minishell', category: 'Systems / Shell', description: 'An interactive Unix shell with command parsing, variable expansion, pipelines, redirections, and built-in commands.', tags: ['C', 'Processes', 'Parsing'], href: `${profile}/minishell`, mark: '>_' },
  { number: '02', name: 'so_long', category: 'Game / Graphics', description: 'A small 2D game built with MiniLibX, featuring map validation, movement, collectibles, and an exit goal.', tags: ['C', 'MiniLibX', 'Game logic'], href: `${profile}/so_long`, mark: '▦' },
  { number: '03', name: 'Push Swap', category: 'Algorithms / Data structures', description: 'A two-stack sorting program that produces a sequence of constrained moves to order a list of integers.', tags: ['C', 'Stacks', 'Sorting'], href: `${profile}/push_swap`, mark: '↕' },
  { number: '04', name: 'Philosophers', category: 'Concurrency / Simulation', description: 'A dining philosophers simulation using POSIX threads and mutexes to coordinate shared resources.', tags: ['C', 'Pthreads', 'Mutexes'], href: `${profile}/philosophers`, mark: '◌' },
]

const focusAreas = [
  { number: '01', title: 'Systems programming', copy: 'Working close to the operating system with processes, signals, memory, and Unix tools.' },
  { number: '02', title: 'Problem solving', copy: 'Turning constraints into clear algorithms and practical data structures.' },
  { number: '03', title: 'Web development', copy: 'Building interfaces with React, TypeScript, and modern web tools.' },
]

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="El hlal ilias, back to top">ilias<span>.</span></a>
        <nav className="site-nav" aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <a className="header-link" href={profile} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </header>
      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span /> El hlal ilias</div>
            <h1 id="hero-title">Full stack developer. <em>CS student.</em></h1>
            <p className="hero-intro">I study computer science at 1337, part of the 42 Network. Explore my work and connect with me here.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a><a className="text-link" href="#about">More about me <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="art-center">&lt;/&gt;</div><span className="art-label art-label-one">THINK</span><span className="art-label art-label-two">BUILD</span><span className="art-label art-label-three">REPEAT</span><span className="art-spark art-spark-one">✳</span><span className="art-spark art-spark-two">✳</span></div>
          <div className="hero-footer">Scroll to explore <span /></div>
        </section>
        <section className="work section" id="work" aria-labelledby="work-title">
          <div className="section-heading"><div><p className="section-kicker">01 / Selected work</p><h2 id="work-title">Things I&apos;ve <em>made.</em></h2></div><p className="section-aside">A few projects that taught me to think deeper, debug better, and keep building.</p></div>
          <div className="project-grid">{projects.map(project => <a className="project-card" href={project.href} target="_blank" rel="noopener noreferrer" key={project.number} aria-label={`View ${project.name} on GitHub`}><div className="project-art" data-project={project.number}><span className="project-mark">{project.mark}</span><span className="project-index">{project.number} / 04</span></div><div className="project-body"><p className="project-category">{project.category}</p><div className="project-title-row"><h3>{project.name}</h3><span aria-hidden="true">↗</span></div><p className="project-description">{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></a>)}</div>
          <a className="all-work-link" href={profile} target="_blank" rel="noopener noreferrer">See more on GitHub <span aria-hidden="true">↗</span></a>
        </section>
        <section className="about section" id="about" aria-labelledby="about-title">
          <div className="about-heading"><p className="section-kicker">02 / About me</p><h2 id="about-title">Learning and<br /><em>building.</em></h2><p>I&apos;m El hlal ilias, a full stack developer and computer science student at 1337 (42 Network). My public repositories cover systems programming, algorithms, and web development.</p></div>
          <div className="focus-list">{focusAreas.map(area => <div className="focus-item" key={area.number}><span className="focus-number">{area.number}</span><div><h3>{area.title}</h3><p>{area.copy}</p></div><span className="focus-star" aria-hidden="true">✳</span></div>)}</div>
        </section>
        <section className="contact section" id="contact" aria-labelledby="contact-title"><p className="section-kicker">03 / Get in touch</p><h2 id="contact-title">Let&apos;s<br /><em>connect.</em></h2><p>Reach out by email or find me on GitHub and LinkedIn.</p><a className="button button-light" href={`mailto:${email}`}>Send an email <span aria-hidden="true">↗</span></a><div className="contact-links"><a href={profile} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={`mailto:${email}`}>{email}</a></div><span className="contact-spark" aria-hidden="true">✳</span></section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#top" aria-label="El hlal ilias, back to top">ilias<span>.</span></a><span>El hlal ilias · Full stack developer</span><div className="footer-links"><a href={profile} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></footer>
    </div>
  </>
}
