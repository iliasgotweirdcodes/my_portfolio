const minishellTranscript = `minishell> echo "Hello, world!"
Hello, world!
minishell> export NAME=Ilias
minishell> echo "Hi, $NAME"
Hi, Ilias
minishell> echo "one two" | tr ' ' '\\n'
one
two`

export function OriginalMinishellDemo() {
  return <div className="original-demo">
    <div className="demo-heading"><span>ORIGINAL PROJECT / MINISHELL</span><span>Recorded from the C executable</span></div>
    <pre className="original-terminal" aria-label="Output recorded from the original Minishell program">{minishellTranscript}</pre>
    <p className="demo-note">This output came from the <a href="https://github.com/iliasgotweirdcodes/minishell/tree/744a3eae18e75511519d2d3ac4d927b2b82d4a5f" target="_blank" rel="noopener noreferrer">original Minishell source</a>. Run the repository locally to use its parser, built-ins, pipelines, and process execution.</p>
    <div className="original-run"><span>RUN THE C PROJECT<br />Requires Readline development files</span><code>git clone https://github.com/iliasgotweirdcodes/minishell.git<br />cd minishell<br />make CFLAGS=-Wno-error<br />./minishell</code></div>
  </div>
}

export function OriginalMazeDemo() {
  return <div className="original-demo">
    <div className="demo-heading"><span>ORIGINAL PROJECT / RAYCASTING MAZE</span><span>Recorded from the C executable</span></div>
    <div className="original-game-video"><video controls preload="metadata" playsInline poster="/raycasting-maze-poster.jpg" aria-label="Gameplay recorded from the original CUB_3D game"><source src="/raycasting-maze-original.mp4" type="video/mp4" />Your browser does not support video playback.</video></div>
    <p className="demo-note">Gameplay from the <a href="https://github.com/iliasgotweirdcodes/CUB_3D/tree/70f2853b4e5c963d7469c9c3c702c535044ab178" target="_blank" rel="noopener noreferrer">original cub3D source</a>, built with its MiniLibX library and recorded on a virtual X11 display.</p>
    <div className="original-run"><span>RUN ON LINUX / X11<br />Requires X11, Xext, and BSD development files</span><code>git clone https://github.com/iliasgotweirdcodes/CUB_3D.git<br />cd CUB_3D<br />make -C minilibx-linux<br />make -C bonus<br />cd bonus<br />./cub3D_bonus maps/map.cub</code></div>
  </div>
}
