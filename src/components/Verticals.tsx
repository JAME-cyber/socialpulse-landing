import { SECTORS } from '../data/sectors'

export default function Verticals() {
  return (
    <section className="py-20 px-6" id="verticals">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 bg-pulse/[0.08] border border-pulse/15 rounded-full px-3.5 py-1 text-[11px] font-semibold text-pulse2 uppercase tracking-[1.5px] mb-4">
            Couverture
          </div>
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-tight mb-3">
            Tous les secteurs B2B
          </h2>
          <p className="text-base text-text2 max-w-[560px] mx-auto">
            SocialPulse s'adapte à votre marché. Pas l'inverse.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-3">
          {SECTORS.map((s) => (
            <div
              key={s.id}
              className="bg-bg2 border border-border rounded-xl p-5 text-center transition-all duration-300 cursor-pointer hover:border-pulse hover:-translate-y-0.5"
            >
              <div className="text-[28px] mb-2">{s.icon}</div>
              <div className="text-[13px] font-bold">{s.name}</div>
              <div className="text-[11px] text-text3 mt-1">{s.count}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
