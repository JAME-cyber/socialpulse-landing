const COMPLIANCE = [
  {
    icon: '🛡️',
    title: 'Données publiques uniquement',
    description: 'SocialPulse n\'exploite que des données publiques (Google Maps, annuaires, sites web). Aucune collecte de données privées.',
  },
  {
    icon: '📋',
    title: 'Conformité RGPD',
    description: 'Classification PM/EI via API Sirene. Les entrepreneurs individuels sont traités comme données personnelles avec opt-in ou intérêt légitime documenté.',
  },
  {
    icon: '✉️',
    title: 'Cold outreach B2B encadré',
    description: 'Opt-out systématique, mention légale CPCE L.34-5, notice RGPD. Conforme à la doctrine CNIL délib. 2013-367.',
  },
  {
    icon: '🔒',
    title: 'Traçabilité complète',
    description: 'Chaque lead est horodaté avec source, date et finalité. Audit trail pour justifier chaque traitement en cas de contrôle.',
  },
]

export default function Security() {
  return (
    <section className="py-20 px-6 border-t border-border" id="security">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 bg-green/[0.08] border border-green/15 rounded-full px-3.5 py-1 text-[11px] font-semibold text-green2 uppercase tracking-[1.5px] mb-4">
            Conformité
          </div>
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-tight mb-3">
            Conçu pour la <span className="text-green2">conformité légale</span>
          </h2>
          <p className="text-base text-text2 max-w-[560px] mx-auto">
            SocialPulse respecte le RGPD et la législation française sur la prospection commerciale.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {COMPLIANCE.map((item) => (
            <div
              key={item.title}
              className="bg-bg2 border border-border rounded-2xl p-7 flex items-start gap-4 transition-all duration-300 hover:border-green/30"
            >
              <div className="w-12 h-12 rounded-xl bg-green/10 flex items-center justify-center text-2xl shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="text-[16px] font-bold mb-1.5">{item.title}</h3>
                <p className="text-[13px] text-text2 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Audit badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green/5 border border-green/20 rounded-full px-5 py-2.5 text-[13px] text-green2 font-semibold">
            <span className="w-2 h-2 rounded-full bg-green2 animate-pulse" />
            Audit conformité 7 agents + contre-analyse adversariale — 2 FATAL identifiés et corrigés
          </div>
        </div>
      </div>
    </section>
  )
}
