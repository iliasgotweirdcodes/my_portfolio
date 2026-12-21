import { useEffect, useRef, useState } from 'react'

export type ShowcaseKind = 'teamroom' | 'shell' | 'cub' | 'concurrency' | 'stack'

const videos: Partial<Record<ShowcaseKind, { src: string; poster: string; label: string }>> = {
  teamroom: { src: '/teamroom-demo.mp4', poster: '/teamroom-poster.jpg', label: 'TeamRoom project demonstration' },
  shell: { src: '/minishell-original.mp4', poster: '/minishell-poster.jpg', label: 'Recorded terminal session running the original Minishell executable' },
  cub: { src: '/raycasting-maze-original.mp4', poster: '/raycasting-maze-poster.jpg', label: 'Gameplay recorded from the original CUB_3D executable' },
}

const philosopherOutput = `./philo 5 800 200 200 3
0 1 has taken a fork
0 1 has taken a fork
0 1 is eating
1 2 is thinking
1 3 has taken a fork
1 3 has taken a fork
1 3 is eating
1 4 is thinking
101 4 has taken a fork
200 1 is sleeping
200 5 has taken a fork
201 3 is sleeping
201 4 has taken a fork
201 4 is eating
201 2 has taken a fork
201 2 has taken a fork
201 2 is eating`

const webStackSource = `# selected lines from srcs/docker-compose.yml
services:
  mariadb:
    build: ./requirements/mariadb
    image: mariadb:webstack
    secrets:
      - db_password
      - db_root_password
  ...
  wordpress:
    build: ./requirements/wordpress
    depends_on:
      mariadb:
        condition: service_healthy
  ...
  nginx:
    build: ./requirements/nginx
    ports:
      - "443:443"`

export default function ProjectShowcase({ kind, href, name }: { kind: ShowcaseKind; href: string; name: string }) {
  const [compact, setCompact] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 743px)').matches)
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const query = window.matchMedia('(max-width: 743px)')
    const update = () => setCompact(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const video = kind === 'shell' && compact
    ? { ...videos.shell!, src: '/minishell-original-mobile.mp4', poster: '/minishell-poster-mobile.jpg' }
    : videos[kind]
  const autoPreview = kind === 'shell' || kind === 'cub'
  useEffect(() => {
    const element = videoRef.current
    if (!element || !autoPreview) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.25) {
        element.pause()
      } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        void element.play().catch(() => {
          // Native controls remain available when autoplay is blocked.
        })
      }
    }, { threshold: 0.25 })
    observer.observe(element)
    return () => {
      observer.disconnect()
      element.pause()
    }
  }, [autoPreview, video?.src])
  return <div className="project-media">
    <div className={`showcase-frame showcase-${kind}${video ? ' showcase-video' : ''}`}>
      {video
        ? <video ref={videoRef} key={video.src} controls preload="none" playsInline muted={autoPreview} loop={autoPreview} poster={video.poster} aria-label={video.label}><source src={video.src} type="video/mp4" />Your browser does not support video playback.</video>
        : <pre className="showcase-output" aria-label={kind === 'concurrency' ? 'Output captured from the philosophers executable' : 'Selected lines from the Containerized Web Stack Docker Compose file'}>{kind === 'concurrency' ? philosopherOutput : webStackSource}</pre>}
    </div>
    <div className="showcase-action"><a className="showcase-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={`See ${name} on GitHub`}>See project <span aria-hidden="true">↗</span></a></div>
  </div>
}
