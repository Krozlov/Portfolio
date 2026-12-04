import Reveal from './Reveal'
import SectionHead from './SectionHead'

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-border max-md:py-16">
      <SectionHead index="03 · about" title="Who's writing this code" />
      <Reveal>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-12 items-start max-md:grid-cols-1 max-md:gap-8">
          <div className="font-mono text-[14.5px] text-text">
            <p>
              <span className="text-violet">const</span> engineer = <span className="text-violet">{'{'}</span>
            </p>
            <p className="pl-5">
              focus: <span className="text-green">"backend systems and developer tooling"</span>,
            </p>
            <p className="pl-5">
              believes: <span className="text-green">"boring technology, used well, beats clever technology used poorly"</span>,
            </p>
            <p className="pl-5">
              currently: <span className="text-green">"studying computer science, shipping side projects on weekends"</span>,
            </p>
            <p>
              <span className="text-violet">{'}'}</span>;
            </p>
            <p className="font-sans my-3.5 text-[15px]">
              I build backend services and the infrastructure around them. That means APIs that hold up under real
              traffic, databases that don't fall over, and CI pipelines that catch problems before users do. I like
              systems where every failure mode has already been thought through, and I get uncomfortable when it
              has not.
            </p>
            <p className="font-sans my-3.5 text-[15px]">
              Outside of shipping code, I'm usually deep in a lab assignment, tuning a Neovim config nobody asked me
              to tune, or benchmarking a query that was already fast enough.
            </p>
          </div>
          <div className="bg-panel border border-border rounded-[10px] px-6 py-[22px]">
            <FactRow k="Focus areas" v="Backend, DX tooling, infra" />
            <FactRow k="Primary languages" v="TypeScript, Go, Python" />
            <FactRow k="Databases" v="PostgreSQL, Redis" />
            <FactRow k="Infra" v="Docker, AWS, GitHub Actions" />
            <FactRow k="Editor" v="Neovim, tmux" />
            <FactRow k="Currently learning" v="Distributed systems, Rust" last />
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function FactRow({ k, v, last = false }: { k: string; v: string; last?: boolean }) {
  return (
    <div className={`flex justify-between py-[9px] font-mono text-[13px] ${last ? '' : 'border-b border-border'}`}>
      <span className="text-dim">{k}</span>
      <span className="text-bright text-right">{v}</span>
    </div>
  )
}
