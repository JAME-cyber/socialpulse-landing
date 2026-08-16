const BEFORE = [
  { icon: '🔍', text: 'Recherche manuelle de prospects sur Google Maps' },
  { icon: '⏱️', text: 'Heures passées à enrichir chaque contact' },
  { icon: '📧', text: 'Emails génériques avec 2% de taux de réponse' },
  { icon: '🎲', text: 'Scoring lead basé sur le ressenti, pas la data' },
  { icon: '📊', text: 'Aucune traçabilité du pipeline commercial' },
]

const AFTER = [
  { icon: '⚡', text: 'Pipeline automatisé : 25 leads en 5 minutes' },
  { icon: '🎯', text: 'Enrichissement IA : emails, décideurs, signaux d\'achat' },
  { icon: '💌', text: 'Emails personnalisés avec 15-20% de taux de réponse' },
  { icon: '📈', text: 'Scoring déterministe 0-100 basé sur 4 critères' },
  { icon: '🔄', text: 'Boucle d\'amélioration continue : chaque cycle s\'affine' },
]

export default function BeforeAfter() {
  return (
    <section className="py-20 px-6" id="before-after">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 bg-pulse/[0.08] border border-pulse/15 rounded-full px-3.5 py-1 text-[11px] font-semibold text-pulse2 uppercase tracking-[1.5px] mb-4">
            Comparaison
          </div>
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-tight mb-3">
            Avant vs <span className="text-pulse2">Avec SocialPulse</span>
          </h2>
          <p className="text-base text-text2 max-w-[560px] mx-auto">
            Ce qui change quand chaque prospect est qualifié automatiquement.
          </p>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Before */}
          <div className="bg-bg2 border border-red/20 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-red" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red/10 flex items-center justify-center text-xl">😫</div>
              <div>
                <h3 className="text-lg font-bold text-red2">Sans SocialPulse</h3>
                <p className="text-[12px] text-text3">Aujourd'hui</p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {BEFORE.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-red/5 rounded-xl border border-red/10">
                  <span className="text-lg mt-0.5 opacity-60">{item.icon}</span>
                  <span className="text-[14px] text-text2 leading-relaxed line-through decoration-red/30">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* After */}
          <div className="bg-bg2 border border-green/20 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-green" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-green/10 flex items-center justify-center text-xl">🚀</div>
              <div>
                <h3 className="text-lg font-bold text-green2">Avec SocialPulse</h3>
                <p className="text-[12px] text-text3">Résultat</p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {AFTER.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-green/5 rounded-xl border border-green/10">
                  <span className="text-lg mt-0.5">{item.icon}</span>
                  <span className="text-[14px] text-text2 leading-relaxed">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
