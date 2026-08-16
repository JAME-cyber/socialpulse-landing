const PLANS = [
  {
    name: 'Starter',
    price: '0',
    period: '/mois',
    description: 'Pour tester SocialPulse sans engagement',
    cta: 'Essai Gratuit',
    ctaStyle: 'bg-white/5 text-text border border-border2 hover:bg-white/10',
    features: [
      { text: '1 secteur au choix', included: true },
      { text: '50 leads/mois', included: true },
      { text: 'Score lead 0-100', included: true },
      { text: 'Email personnalisé', included: true },
      { text: 'Multi-secteur', included: false },
      { text: 'Enrichissement avancé', included: false },
      { text: 'API access', included: false },
      { text: 'Support prioritaire', included: false },
    ],
    highlight: false,
  },
  {
    name: 'Pro',
    price: '49',
    period: '/mois',
    description: 'Pour les agences et freelances qui prospectent sérieusement',
    cta: 'Commencer',
    ctaStyle: 'bg-pulse text-white hover:bg-pulse2 hover:shadow-[0_8px_24px_var(--color-pulse-glow)]',
    features: [
      { text: '12 secteurs B2B', included: true },
      { text: '500 leads/mois', included: true },
      { text: 'Score lead + signaux', included: true },
      { text: 'Emails personnalisés', included: true },
      { text: 'Enrichissement contacts', included: true },
      { text: 'Multi-région', included: true },
      { text: 'API access', included: false },
      { text: 'Support prioritaire', included: false },
    ],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: '149',
    period: '/mois',
    description: 'Pour les équipes et entreprises à volume',
    cta: 'Contacter Sales',
    ctaStyle: 'bg-white/5 text-text border border-border2 hover:bg-white/10',
    features: [
      { text: 'Secteurs sur-mesure', included: true },
      { text: 'Leads illimités', included: true },
      { text: 'Scoring avancé + IA', included: true },
      { text: 'Séquences outreach', included: true },
      { text: 'Enrichissement complet', included: true },
      { text: 'Toutes régions', included: true },
      { text: 'API + Webhooks', included: true },
      { text: 'Support dédié', included: true },
    ],
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <section className="py-20 px-6" id="pricing">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 bg-pulse/[0.08] border border-pulse/15 rounded-full px-3.5 py-1 text-[11px] font-semibold text-pulse2 uppercase tracking-[1.5px] mb-4">
            Tarifs
          </div>
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-tight mb-3">
            Un prix pour chaque ambition
          </h2>
          <p className="text-base text-text2 max-w-[560px] mx-auto">
            Commencez gratuitement. Évoluez quand vous êtes prêt.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 transition-all duration-300 relative ${
                plan.highlight
                  ? 'bg-bg2 border-2 border-pulse shadow-[0_0_60px_var(--color-pulse-glow)] scale-[1.02]'
                  : 'bg-bg2 border border-border hover:border-pulse/30'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-pulse text-white text-[11px] font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Populaire
                </div>
              )}

              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-[13px] text-text3 mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-[48px] font-black tracking-tight">{plan.price === '0' ? 'Gratuit' : `€${plan.price}`}</span>
                {plan.price !== '0' && <span className="text-text3 text-sm">{plan.period}</span>}
              </div>

              <button
                className={`w-full py-3 rounded-xl text-sm font-semibold cursor-pointer font-[inherit] transition-all duration-200 hover:-translate-y-0.5 mb-8 ${plan.ctaStyle}`}
              >
                {plan.cta}
              </button>

              <div className="flex flex-col gap-3">
                {plan.features.map((f) => (
                  <div key={f.text} className="flex items-center gap-2.5">
                    <span className={`text-sm ${f.included ? 'text-green2' : 'text-text3'}`}>
                      {f.included ? '✓' : '—'}
                    </span>
                    <span className={`text-[13px] ${f.included ? 'text-text2' : 'text-text3'}`}>
                      {f.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
