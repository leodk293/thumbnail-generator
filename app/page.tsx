import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#060a12] text-[#f1f5f9] font-sans antialiased overflow-x-hidden selection:bg-cyan-500/30">
     

      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-10 py-28 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse,rgba(34,211,238,0.12)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute bottom-0 right-[-5%] w-[500px] h-[400px] bg-[radial-gradient(ellipse,rgba(251,146,60,0.1)_0%,transparent_65%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-cyan-400/25 rounded-full text-[0.72rem] font-medium tracking-widest uppercase text-[#22d3ee] bg-cyan-400/5 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              AI-Powered Thumbnail Studio
            </div>
            <h1 className="font-['Bebas_Neue'] text-[clamp(3.5rem,6vw,5.5rem)] leading-[0.93] tracking-tight mb-6 text-[#f1f5f9]">
              Build thumbnails<br />that <em className="not-italic text-transparent [-webkit-text-stroke:1px_#22d3ee]">demand</em><br />the click.
            </h1>
            <p className="text-[1.05rem] leading-relaxed text-[#8896aa] max-w-[440px] mb-10 font-light">
              Cinematic concepts, bold creator-brand styling, and a smooth path to generation — all from one focused studio.
            </p>
            
            <div className="flex items-center gap-4 mb-12">
              <Link href="/create" className="inline-flex items-center gap-2 px-8 py-3 bg-[#22d3ee] text-[#060a12] rounded-full text-[0.9rem] font-bold tracking-wide transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(34,211,238,0.35)]">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                Start creating
              </Link>
              <a href="#showcase" className="inline-flex items-center gap-2 px-7 py-3 bg-transparent text-[#f1f5f9] border border-white/15 rounded-full text-[0.9rem] font-medium transition-colors hover:bg-white/5">
                Explore designs
              </a>
            </div>
          </div>

          {/* CANVAS CARD */}
          <div id="showcase" className="border border-white/15 rounded-[1.5rem] bg-[#0c1220] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#111927]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="text-[0.72rem] font-medium tracking-[0.12em] uppercase text-[#8896aa]">Preview canvas</span>
              <span className="font-mono text-[0.68rem] text-[#8896aa] border border-white/10 rounded px-2 py-0.5">16 : 9</span>
            </div>
            <div className="p-5">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-[linear-gradient(135deg,#0f1f3d_0%,#0c1a2e_40%,#1a0e05_100%)] border border-white/10">
                <div className="absolute bottom-[-20%] left-[-10%] w-[70%] h-[70%] bg-[radial-gradient(ellipse,rgba(251,146,60,0.4)_0%,transparent_65%)]" />
                <div className="absolute top-[-10%] right-[5%] w-[50%] h-[60%] bg-[radial-gradient(ellipse,rgba(34,211,238,0.25)_0%,transparent_65%)]" />
                <div className="absolute inset-0 flex flex-col justify-between p-5">
                  <span className="self-start text-[0.6rem] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded bg-[#fb923c]/20 text-[#fb923c] border border-[#fb923c]/35">Viral concept</span>
                  <div className="font-['Bebas_Neue'] text-[clamp(1.4rem,3.5vw,2.2rem)] leading-[0.9] tracking-wide text-white drop-shadow-lg max-w-[55%]">
                    I rebuilt<br />my <span className="text-[#22d3ee]">channel</span><br />in 7 days
                  </div>
                </div>
                <div className="absolute right-0 bottom-0 top-0 w-[45%] flex items-end justify-center overflow-hidden">
                  <div className="w-[85%] h-[90%] bg-gradient-to-b from-white/10 to-white/5 rounded-t-[40%] border-t border-white/10 relative before:content-[''] before:absolute before:top-[15%] before:left-1/2 before:-translate-x-1/2 before:w-[38%] before:aspect-square before:rounded-full before:bg-white/10 before:border before:border-white/15" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-[0.62rem] font-semibold tracking-widest uppercase text-[#8896aa] mb-1.5">Style notes</div>
                  <div className="flex flex-wrap gap-1.5">
                    {["High contrast", "Dramatic light", "Oversized type"].map((tag, i) => (
                      <span key={tag} className={`text-[0.62rem] px-2 py-0.5 rounded ${i % 2 === 0 ? 'bg-cyan-400/15 text-[#22d3ee]' : 'bg-orange-400/15 text-[#fb923c]'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-[0.62rem] font-semibold tracking-widest uppercase text-[#8896aa] mb-1.5">Prompt direction</div>
                  <div className="text-[0.73rem] text-[#8896aa] font-mono leading-relaxed">
                    cinematic contrast, creator portrait, bold headline, orange & cyan lighting…
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="px-10 py-20 border-t border-white/10 bg-gradient-to-b from-transparent via-[#0c1220] to-transparent">
        <div className="text-center text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-[#22d3ee] mb-4">How it works</div>
        <h2 className="font-['Bebas_Neue'] text-[clamp(2rem,4vw,3rem)] text-center tracking-wider mb-14">From idea to image in three moves.</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            { id: "01", color: "#22d3ee", title: "Choose the vibe", copy: "Start with a landing page that sells confidence, energy, and creator polish from the first scroll." },
            { id: "02", color: "#fb923c", title: "Open the create page", copy: "Jump into a clean upload-and-prompt form that feels ready for generation." },
            { id: "03", color: "#22d3ee", title: "Experience focused", copy: "Everything here is design-driven, so users only see the polished shell — nothing extra." }
          ].map((item) => (
            <div key={item.id} className="group relative bg-white/5 border border-white/10 rounded-2xl p-8 transition-all hover:border-white/20 hover:bg-white/10">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#22d3ee] to-transparent opacity-0 transition-opacity group-hover:opacity-60" />
              <span className="absolute top-4 right-6 font-['Bebas_Neue'] text-[3.5rem] leading-none text-white/[0.05] tracking-wider">{item.id}</span>
              <div className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 fill-none stroke-2" style={{ stroke: item.color }} viewBox="0 0 24 24">
                   <circle cx="12" cy="12" r="10" />
                </svg>
              </div>
              <h3 className="text-[1.05rem] font-semibold mb-3">{item.title}</h3>
              <p className="text-[0.85rem] leading-relaxed text-[#8896aa] font-light">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="relative px-10 py-20 text-center border-t border-white/10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse,rgba(34,211,238,0.07)_0%,transparent_70%)] pointer-events-none" />
        <h2 className="relative z-10 font-['Bebas_Neue'] text-[clamp(2.5rem,5vw,4rem)] tracking-wider mb-4">Ready to forge your next hit?</h2>
        <p className="relative z-10 text-[0.95rem] text-[#8896aa] mb-8">Your next viral thumbnail is one concept away.</p>
        <Link href="/create" className="relative z-10 inline-flex items-center gap-2 px-10 py-4 bg-[#22d3ee] text-[#060a12] rounded-full text-base font-bold transition-all hover:-translate-y-0.5 hover:shadow-xl">
          <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          Start for free
        </Link>
      </section>

    </div>
  );
}