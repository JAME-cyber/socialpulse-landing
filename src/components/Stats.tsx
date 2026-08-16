export default function Stats() {
  const stats = [
    { value: '2 382', label: 'Leads générés', color: 'text-pulse2' },
    { value: '105', label: 'Tests unitaires', color: 'text-amber2' },
    { value: '12', label: 'Secteurs B2B', color: 'text-green2' },
    { value: '8', label: 'Régions couvertes', color: 'text-cyan2' },
  ]

  return (
    <section className="py-12 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-bg2 border border-border rounded-xl p-6 text-center transition-all duration-300 hover:border-pulse/30 hover:-translate-y-0.5">
              <div className={`text-[36px] font-black tracking-tight mb-1 ${s.color}`}>{s.value}</div>
              <div className="text-[11px] text-text3 uppercase tracking-widest font-semibold">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
