const INTEGRATIONS = [
  { name: 'Google Maps', icon: '🗺️', desc: 'Scraping entreprises locales' },
  { name: 'OpenStreetMap', icon: '🌍', desc: 'Données géospatiales ODbL' },
  { name: 'LinkedIn', icon: '💼', desc: 'Enrichissement contacts pro' },
  { name: 'Pages Jaunes', icon: '📒', desc: 'Annuaire professionnel FR' },
  { name: 'Sirene (INSEE)', icon: '🏛️', desc: 'Données entreprises officielles' },
  { name: 'API Email', icon: '📧', desc: 'Vérification & deliverability' },
]

export default function Integrations() {
  return (
    <section className="py-20 px-6 border-t border-border" id="integrations">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 bg-pulse/[0.08] border border-pulse/15 rounded-full px-3.5 py-1 text-[11px] font-semibold text-pulse2 uppercase tracking-[1.5px] mb-4">
            Intégrations
          </div>
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-tight mb-3">
            Connecté à vos sources de données
          </h2>
          <p className="text-base text-text2 max-w-[560px] mx-auto">
            SocialPulse puise dans les meilleures sources pour des leads fiables.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {INTEGRATIONS.map((int) => (
            <div
              key={int.name}
              className="bg-bg2 border border-border rounded-xl p-6 text-center transition-all duration-300 hover:border-pulse/30 hover:-translate-y-0.5"
            >
              <div className="text-3xl mb-3">{int.icon}</div>
              <div className="text-[15px] font-bold mb-1">{int.name}</div>
              <div className="text-[12px] text-text3">{int.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
