export default function Hero() {
  return (
    <section className="pt-[140px] pb-20 px-6 text-center relative overflow-hidden">
      {/* Radial glow */}
      <div className="absolute -top-50 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,var(--color-pulse-glow)_0%,transparent_70%)] opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-pulse/10 border border-pulse/20 rounded-full px-4 py-1.5 text-xs font-semibold text-pulse2 uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-pulse2 animate-[pulse_2s_infinite]" />
          Lead Gen Engine v3.0
        </div>

        {/* Title */}
        <h1 className="text-[clamp(36px,5vw,64px)] font-black tracking-tight leading-[1.1] mb-5">
          De la donnée publique
          <br />
          au <span className="text-pulse2">lead qualifié</span>
          <br />
          en <span className="text-amber">5 minutes</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-text2 max-w-[640px] mx-auto mb-10 leading-relaxed">
          SocialPulse scrap, enrichit et score automatiquement vos prospects B2B.
          Pipeline <strong className="text-text">PLAN → SCRAP → EXPLOIT → FACTURE</strong>. Multi-secteur, multi-région.
        </p>

        {/* CTAs */}
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-7 py-3.5 rounded-[10px] text-sm font-semibold cursor-pointer bg-pulse text-white border-0 hover:bg-pulse2 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_var(--color-pulse-glow)] transition-all duration-200"
          >
            Voir la Demo
          </button>
          <button
            onClick={() => document.getElementById('verticals')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-7 py-3.5 rounded-[10px] text-sm font-semibold cursor-pointer bg-white/5 text-text border border-border2 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            Secteurs couverts
          </button>
        </div>
      </div>

      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
    </section>
  )
}
