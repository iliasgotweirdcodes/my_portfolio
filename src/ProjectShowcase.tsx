export type ShowcaseKind = 'teamroom' | 'stack'

export default function ProjectShowcase({ kind }: { kind: ShowcaseKind }) {
  return <div className="project-media">
    <div className={`showcase-frame showcase-${kind}${kind === 'teamroom' ? ' showcase-video' : ''}`}>
      {kind === 'teamroom'
        ? <video controls preload="none" playsInline poster="/teamroom_thumbnail.png" aria-label="TeamRoom project demonstration"><source src="/teamroom-demo.mp4" type="video/mp4" />Your browser does not support video playback.</video>
        : <picture><source media="(max-width: 743px)" srcSet="/inception_thumbnail_mobile.png" /><img className="showcase-thumbnail" src="/inception_thumbnail.png" alt="Containerized Web Stack architecture: HTTPS through NGINX to WordPress and MariaDB, with secrets and persistent volumes" /></picture>}
    </div>
  </div>
}
