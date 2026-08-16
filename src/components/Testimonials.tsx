const TESTIMONIALS = [
  {
    quote: "SocialPulse a transformé notre prospection. On passe de 2h/jour de recherche manuelle à 15 minutes de configuration. Les leads sortis du pipeline sont vraiment qualifiés.",
    name: "Sophie Favre",
    title: "Directrice Commerciale",
    company: "Fiduciaire du Lac SA",
    sector: "Comptabilité",
    rating: 5,
  },
  {
    quote: "Le scoring déterministe est un game-changer. On cible les bons prospects du premier coup. Notre taux de conversion a doublé en 3 semaines.",
    name: "Jean-Philippe Perrin",
    title: "Associé Fondateur",
    company: "Perrin & Martin Avocats",
    sector: "Juridique",
    rating: 5,
  },
  {
    quote: "La couverture multi-secteur nous permet de diversifier notre portefeuille clients. Le pipeline automatise 80% de notre travail de prospection.",
    name: "Thomas Rey",
    title: "Gérant",
    company: "FinGest Haute-Savoie",
    sector: "Finance",
    rating: 5,
  },
  {
    quote: "En tant qu'agence, SocialPulse est devenu notre outil principal pour générer des leads B2B pour nos clients. Le ROI est immédiat.",
    name: "Claire Roux",
    title: "Directrice d'Agence",
    company: "DigitalEdge Agency",
    sector: "Marketing",
    rating: 4,
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`text-sm ${i < count ? 'text-amber' : 'text-text3'}`}>★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-20 px-6" id="testimonials">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 bg-pulse/[0.08] border border-pulse/15 rounded-full px-3.5 py-1 text-[11px] font-semibold text-pulse2 uppercase tracking-[1.5px] mb-4">
            Témoignages
          </div>
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-tight mb-3">
            Ils ont adopté SocialPulse
          </h2>
          <p className="text-base text-text2 max-w-[560px] mx-auto">
            Découvrez comment nos clients transforment leur prospection B2B.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-bg2 border border-border rounded-2xl p-7 transition-all duration-300 hover:border-pulse/30 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,.2)]"
            >
              <Stars count={t.rating} />
              <p className="text-[15px] text-text2 leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-pulse/10 flex items-center justify-center text-sm font-bold text-pulse2">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-[14px] font-semibold">{t.name}</div>
                  <div className="text-[12px] text-text3">{t.title} — {t.company}</div>
                </div>
                <div className="ml-auto">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-pulse/10 text-pulse2 border border-pulse/20">
                    {t.sector}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
