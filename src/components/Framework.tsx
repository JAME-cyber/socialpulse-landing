import { PIPELINE_STEPS } from '../data/sectors'

const COLORS = ['var(--color-pulse)', 'var(--color-cyan)', 'var(--color-amber)', 'var(--color-green)']
const TEXT_COLORS = ['text-pulse2', 'text-cyan2', 'text-amber2', 'text-green2']

const TAG_STYLES: Record<string, string> = {
  scraper: 'bg-cyan/10 text-cyan2 border border-cyan/20',
  ai: 'bg-pulse/10 text-pulse2 border border-pulse/20',
  enrich: 'bg-amber/10 text-amber2 border border-amber/20',
  outreach: 'bg-green/10 text-green2 border border-green/20',
}

export default function Framework() {
  return (
    <section className="py-20 px-6" id="framework">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 bg-pulse/[0.08] border border-pulse/15 rounded-full px-3.5 py-1 text-[11px] font-semibold text-pulse2 uppercase tracking-[1.5px] mb-4">
            Méthodologie
          </div>
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-tight mb-3">
            Le Framework
          </h2>
          <p className="text-base text-text2 max-w-[560px] mx-auto">
            4 étapes. Une boucle. Chaque cycle s'affine.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PIPELINE_STEPS.map((step, i) => (
            <div
              key={step.id}
              className="bg-bg2 border border-border rounded-[14px] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,.3)] relative overflow-hidden"
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-[3px]"
                style={{ background: COLORS[i] }}
              />

              <div className="text-[36px] mb-3">{step.icon}</div>
              <div className={`text-[11px] font-bold uppercase tracking-[2px] mb-2 ${TEXT_COLORS[i]}`}>
                {step.num}
              </div>
              <h4 className="text-xl font-extrabold tracking-tight mb-2">{step.title.split(' — ')[0]}</h4>
              <p className="text-[13px] text-text2 leading-relaxed">{step.description}</p>

              {/* Agent tags */}
              <div className="flex flex-wrap gap-1.5 mt-3 justify-center">
                {step.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded ${TAG_STYLES[tag.type]}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
