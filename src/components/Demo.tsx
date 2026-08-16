import { useState, useRef, useCallback } from 'react'
import { SECTORS, REGIONS, ADDRESSES, CONTACTS, TITLES, PIPELINE_STEPS } from '../data/sectors'

/* ── helpers ─────────────────────────────────────────────────────────── */
function ts(): string {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`
}

function clean(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '')
}

function genEmail(first: string, last: string, company: string): string {
  const domain = company.replace(/[^a-zA-Z0-9]/g, '').toLowerCase().slice(0, 12) + '.ch'
  return `${clean(first)}.${clean(last)}@${domain}`
}

interface Lead {
  company: { name: string; size: number; addr: string }
  contact: { name: string; title: string; email: string }
  score: number
  signal: string
  signalLabel: string
  signalCls: string
  signalIcon: string
}

function scoreClass(score: number): string {
  if (score >= 80) return 'hot'
  if (score >= 60) return 'warm'
  return 'cold'
}

function signalInfo(score: number): { label: string; cls: string; icon: string } {
  if (score >= 80) return { label: 'Fort', cls: 'signal-high', icon: '🟢' }
  if (score >= 60) return { label: 'Moyen', cls: 'signal-med', icon: '🟡' }
  return { label: 'Faible', cls: 'signal-low', icon: '🔴' }
}

function scoreLead(size: number, sectorId: string, regionId: string): number {
  let s = 0
  if (size >= 50 && size <= 200) s += 25
  else if (size < 50) s += 12
  else s += 18
  const highValue = ['finance', 'sante', 'tech', 'immobilier']
  s += highValue.includes(sectorId) ? 30 : 20
  s += Math.floor(Math.random() * 25) + 5
  const topRegions = ['geneve', 'lausanne', 'paris', 'lyon']
  s += topRegions.includes(regionId) ? 20 : 12
  return Math.min(100, s)
}

function genEmailContent(contact: string, company: string, signal: string, sectorId: string): string {
  const pitch: Record<string, string> = {
    comptable: 'optimiser vos processus comptables',
    avocat: 'moderniser votre gestion cabinet',
    sante: 'digitaliser votre parcours patient',
    immobilier: 'booster votre portefeuille mandats',
    tech: 'accélérer votre croissance',
    rh: 'automatiser votre recrutement',
    btp: 'gérer vos chantiers plus efficacement',
    marketing: 'générer plus de leads pour vos clients',
    restaurant: 'attirer plus de couverts',
    formation: 'développer votre audience formation',
  }
  return `Bonjour ${contact},\n\nJ'ai remarqué que ${company} ${signal.toLowerCase()} — c'est souvent le signe d'un moment stratégique pour ${pitch[sectorId] || 'développer votre activité'}.\n\nSocialPulse aide des entreprises comme la vôtre à identifier et convertir de nouveaux prospects B2B automatiquement.\n\nUn échange de 15 minutes pour voir si ça match ?\n\nCordialement,\nL'équipe SocialPulse`
}

/* ── log line component ──────────────────────────────────────────────── */
function LogLine({ msg, cls, delay }: { msg: string; cls?: string; delay?: number }) {
  return (
    <div
      className="animate-[fadeIn_0.3s_forwards] opacity-0"
      style={{ animationDelay: delay ? `${delay}ms` : undefined }}
    >
      <span className="text-text3 mr-2">[{ts()}]</span>
      <span className={cls === 'success' ? 'text-green2' : cls === 'data' ? 'text-amber2' : cls === 'error' ? 'text-red2' : 'text-pulse2'}>
        {msg}
      </span>
    </div>
  )
}

/* ── pipeline step card ──────────────────────────────────────────────── */
function PipelineVisual({ activeStep, completedSteps }: { activeStep: number; completedSteps: Set<number> }) {
  const COLORS = ['var(--color-pulse)', 'var(--color-cyan)', 'var(--color-amber)', 'var(--color-green)']
  return (
    <div className="flex flex-col gap-0">
      {PIPELINE_STEPS.map((step, i) => {
        const isActive = activeStep === i
        const isCompleted = completedSteps.has(i)
        return (
          <div key={step.id}>
            <div
              className={`relative p-10 border rounded-2xl bg-bg2 transition-all duration-400 ${
                isActive
                  ? 'border-pulse shadow-[0_0_40px_var(--color-pulse-glow)] scale-[1.02]'
                  : isCompleted
                    ? 'border-green opacity-70'
                    : 'border-border'
              }`}
            >
              <span
                className={`absolute -top-3 left-6 bg-bg2 px-3 py-0.5 rounded-full text-[11px] font-bold border border-border2 ${
                  isActive ? '!bg-pulse !text-white !border-pulse' : isCompleted ? '!bg-green !text-white !border-green' : 'text-pulse2'
                }`}
              >
                {step.num}
              </span>
              <div className="text-[28px] mb-3">{step.icon}</div>
              <h3 className="text-[22px] font-bold tracking-tight mb-2">{step.title}</h3>
              <p className="text-sm text-text2 leading-relaxed">{step.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {step.tags.map((tag) => (
                  <span key={tag.label} className={`text-[10px] font-semibold px-2 py-0.5 rounded ${TAG_STYLES[tag.type]}`}>
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
            {i < PIPELINE_STEPS.length - 1 && (
              <div className={`flex justify-center py-2 text-xl ${isActive ? 'text-pulse2 animate-bounce' : 'text-text3'}`}>↓</div>
            )}
          </div>
        )
      })}
    </div>
  )
}

const TAG_STYLES: Record<string, string> = {
  scraper: 'bg-cyan/10 text-cyan2 border border-cyan/20',
  ai: 'bg-pulse/10 text-pulse2 border border-pulse/20',
  enrich: 'bg-amber/10 text-amber2 border border-amber/20',
  outreach: 'bg-green/10 text-green2 border border-green/20',
}

/* ── lead card ───────────────────────────────────────────────────────── */
function LeadCard({ lead, delay }: { lead: Lead; delay: number }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="bg-bg2 border border-border rounded-[14px] p-6 transition-all duration-300 opacity-0 translate-y-5 hover:border-pulse hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,.3)]"
      style={{ animation: `fadeSlideIn 0.5s ${delay}ms forwards` }}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="text-[17px] font-bold tracking-tight">{lead.company.name}</div>
          <div className="text-[12px] text-text2 mt-0.5">{lead.company.size} employés — {lead.company.addr}</div>
        </div>
        <div className={`text-[28px] font-black tracking-tight ${scoreClass(lead.score) === 'hot' ? 'text-green2' : scoreClass(lead.score) === 'warm' ? 'text-amber2' : 'text-red2'}`}>
          {lead.score}
        </div>
      </div>

      <div className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-md mb-3 ${lead.signalCls}`}>
        {lead.signalIcon} Signal: {lead.signalLabel} — {lead.signal}
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        {[
          ['Contact', lead.contact.name],
          ['Titre', lead.contact.title],
          ['Email', lead.contact.email],
          ['Signal', lead.signal.slice(0, 35) + '…'],
        ].map(([k, v]) => (
          <div key={k} className="text-[12px] text-text2">
            <strong className="text-text block mb-0.5">{k}</strong>
            {v}
          </div>
        ))}
      </div>

      <button
        onClick={() => setOpen(!open)}
        className="w-full py-2 bg-pulse/10 border border-pulse/20 text-pulse2 rounded-lg text-[12px] font-semibold cursor-pointer font-[inherit] hover:bg-pulse/20 transition-all duration-200"
      >
        {open ? "📧 Masquer l'email" : "📧 Voir l'email d'approche"}
      </button>
      <div
        className={`bg-bg border border-border rounded-lg p-3 text-[12px] leading-relaxed text-text2 mt-3 overflow-hidden transition-all duration-400 ${
          open ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0 p-0 border-0'
        }`}
      >
        {genEmailContent(lead.contact.name, lead.company.name, lead.signal, 'comptable').split('\n').map((line, i) => (
          <span key={i}>{line}<br /></span>
        ))}
      </div>
    </div>
  )
}

/* ── main Demo component ─────────────────────────────────────────────── */
export default function Demo() {
  const [sector, setSector] = useState('comptable')
  const [region, setRegion] = useState('geneve')
  const [leadCount, setLeadCount] = useState(25)
  const [isRunning, setIsRunning] = useState(false)
  const [status, setStatus] = useState<'idle' | 'running' | 'done'>('idle')
  const [activeStep, setActiveStep] = useState(-1)
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())
  const [progress, setProgress] = useState(0)
  const [logLines, setLogLines] = useState<{ msg: string; cls: string }[]>([])
  const [leads, setLeads] = useState<Lead[]>([])
  const [stats, setStats] = useState({ scraped: 0, enriched: 0, qualified: 0, hot: 0 })
  const [showCosts, setShowCosts] = useState(false)
  const consoleRef = useRef<HTMLDivElement>(null)

  const log = useCallback((msg: string, cls = 'action') => {
    setLogLines((prev) => [...prev, { msg, cls }])
  }, [])

  const run = useCallback(async () => {
    if (isRunning) return
    setIsRunning(true)
    setStatus('running')
    setLogLines([])
    setLeads([])
    setShowCosts(false)
    setCompletedSteps(new Set())
    setActiveStep(-1)
    setProgress(0)

    const sectorData = SECTORS.find((s) => s.id === sector) || SECTORS[0]
    const regionName = REGIONS.find((r) => r.id === region)?.name || region

    // ÉTAPE 1: PLAN
    setActiveStep(0)
    setProgress(5)
    await sleep(300)
    log(`ÉTAPE 1: PLAN — Ciblage`)
    await sleep(200)
    log(`${sectorData.name} — ${regionName}`, 'data')
    await sleep(200)
    log(`Objectif: ${leadCount} leads qualifiés`, 'data')
    await sleep(200)
    log(`Signaux d'achat: ${sectorData.signals.length} patterns`, 'action')
    sectorData.signals.forEach((s) => log(`  → ${s}`, 'data'))
    await sleep(300)
    log(`✅ PLAN validé`, 'success')
    setCompletedSteps(new Set([0]))
    setProgress(20)

    // ÉTAPE 2: SCRAP
    setActiveStep(1)
    await sleep(400)
    log(`\nÉTAPE 2: SCRAP — Extraction ciblée`)
    await sleep(200)
    log(`Google Maps Business Scraper...`)
    await sleep(400)

    const companies: { name: string; size: number; addr: string }[] = []
    for (let i = 0; i < Math.min(leadCount, 25); i++) {
      await sleep(80 + Math.random() * 100)
      const prefix = sectorData.companyPrefixes[i % sectorData.companyPrefixes.length]
      const suffix = sectorData.companySuffixes[i % sectorData.companySuffixes.length]
      const name = prefix + suffix
      const size = 20 + Math.floor(Math.random() * 180)
      const addr = ADDRESSES[i % ADDRESSES.length]
      companies.push({ name, size, addr })
      log(`  → ${name} (${size} employés, ${addr})`, 'data')
    }
    await sleep(200)
    log(`✅ ${companies.length} prospects scrapés`, 'success')
    setCompletedSteps(new Set([0, 1]))
    setProgress(45)

    // ÉTAPE 3: EXPLOIT
    setActiveStep(2)
    await sleep(400)
    log(`\nÉTAPE 3: EXPLOIT — Enrichissement & Scoring`)
    await sleep(200)
    log(`Contact Enricher (emails + décideurs)...`)

    const allLeads: Lead[] = []
    for (let i = 0; i < companies.length; i++) {
      await sleep(100 + Math.random() * 80)
      const c = companies[i]
      const contactName = CONTACTS[i % CONTACTS.length]
      const contactTitle = TITLES[i % TITLES.length]
      const email = genEmail(contactName.split(' ')[0], contactName.split(' ').pop() || '', c.name)
      const score = scoreLead(c.size, sector, region)
      const signal = sectorData.signals[i % sectorData.signals.length]
      const si = signalInfo(score)
      allLeads.push({
        company: c,
        contact: { name: contactName, title: contactTitle, email },
        score,
        signal,
        signalLabel: si.label,
        signalCls: si.cls,
        signalIcon: si.icon,
      })
      log(`  → ${c.name}: ${contactName} — Score: ${score} ${si.icon}`, 'data')
    }

    const qualified = allLeads.filter((l) => l.score >= 60)
    const hot = allLeads.filter((l) => l.score >= 80)
    log(`Scoring: ${qualified.length}/${allLeads.length} qualifiés, ${hot.length} hot leads`, 'success')
    setStats({ scraped: allLeads.length, enriched: allLeads.length, qualified: qualified.length, hot: hot.length })
    setLeads(allLeads.sort((a, b) => b.score - a.score))
    setCompletedSteps(new Set([0, 1, 2]))
    setProgress(70)

    // ÉTAPE 4: FACTURE
    setActiveStep(3)
    await sleep(400)
    log(`\nÉTAPE 4: FACTURE — Génération des livrables`)
    await sleep(200)
    log(`AI Writer: Rédaction emails personnalisés...`)
    await sleep(400)
    log(`✅ ${qualified.length} lead cards générées`, 'success')

    setCompletedSteps(new Set([0, 1, 2, 3]))
    setProgress(100)
    setShowCosts(true)

    log(`\n═══════════════════════════════════════`)
    log(`PIPELINE TERMINÉ en ${(Math.random() * 2 + 1.5).toFixed(1)} minutes`, 'success')
    log(`${allLeads.length} prospects → ${qualified.length} qualifiés → ${hot.length} hot leads`, 'success')
    log(`Coût: ~$${(allLeads.length * 0.08 + 1).toFixed(2)} total`, 'success')
    log(`═══════════════════════════════════════`)

    setStatus('done')
    setIsRunning(false)
  }, [sector, region, leadCount, isRunning, log])

  // Auto-scroll console
  if (consoleRef.current) {
    consoleRef.current.scrollTop = consoleRef.current.scrollHeight
  }

  const totalCost = leads.length * 0.08 + 1
  const costPerLead = stats.qualified > 0 ? (totalCost / stats.qualified).toFixed(2) : '0.00'

  return (
    <section className="py-20 px-6" id="demo">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 bg-pulse/[0.08] border border-pulse/15 rounded-full px-3.5 py-1 text-[11px] font-semibold text-pulse2 uppercase tracking-[1.5px] mb-4">
            Demo Live
          </div>
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-tight mb-3">
            Pipeline Interactif
          </h2>
          <p className="text-base text-text2 max-w-[560px] mx-auto">
            Configurez et lancez. Observez chaque étape en temps réel.
          </p>
        </div>

        {/* Config */}
        <div className="bg-bg2 border border-border rounded-2xl p-8 mb-10">
          <h3 className="text-lg font-bold mb-5 flex items-center gap-2.5">🛠️ Configuration</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-[12px] font-semibold text-text2 mb-1.5 uppercase tracking-wider">Secteur cible</label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full py-2.5 px-3.5 bg-bg border border-border2 rounded-lg text-text text-sm font-[inherit] focus:outline-none focus:border-pulse transition-colors"
                disabled={isRunning}
              >
                {SECTORS.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-text2 mb-1.5 uppercase tracking-wider">Région</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full py-2.5 px-3.5 bg-bg border border-border2 rounded-lg text-text text-sm font-[inherit] focus:outline-none focus:border-pulse transition-colors"
                disabled={isRunning}
              >
                {REGIONS.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-text2 mb-1.5 uppercase tracking-wider">Nombre de leads</label>
              <select
                value={leadCount}
                onChange={(e) => setLeadCount(Number(e.target.value))}
                className="w-full py-2.5 px-3.5 bg-bg border border-border2 rounded-lg text-text text-sm font-[inherit] focus:outline-none focus:border-pulse transition-colors"
                disabled={isRunning}
              >
                <option value={10}>10 leads</option>
                <option value={25}>25 leads</option>
                <option value={50}>50 leads</option>
              </select>
            </div>
          </div>

          <button
            onClick={run}
            disabled={isRunning}
            className={`w-full py-3.5 rounded-[10px] text-[15px] font-bold cursor-pointer font-[inherit] border-0 text-white transition-all duration-300 mt-2 ${
              isRunning
                ? 'bg-gradient-to-br from-amber to-[#d97706] opacity-80 cursor-not-allowed animate-[btnPulse_1.5s_infinite]'
                : 'bg-gradient-to-br from-pulse to-violet hover:-translate-y-0.5 hover:shadow-[0_8px_30px_var(--color-pulse-glow)]'
            }`}
          >
            {isRunning ? '⏳ Pipeline en cours...' : '⚡ Lancer le Pipeline'}
          </button>

          {/* Progress bar */}
          <div className="h-1 bg-bg4 rounded-full mt-4 overflow-hidden">
            <div
              className="h-full rounded-full bg-pulse transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Pipeline steps */}
        <PipelineVisual activeStep={activeStep} completedSteps={completedSteps} />

        {/* Console */}
        <div className="bg-bg2 border border-border rounded-2xl overflow-hidden mt-10 mb-10">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-bg3">
            <h4 className="text-[13px] font-semibold flex items-center gap-2">📋 Console Pipeline</h4>
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                status === 'running' ? 'bg-amber/10 text-amber2' : status === 'done' ? 'bg-green/10 text-green2' : 'bg-white/5 text-text3'
              }`}
            >
              {status === 'running' ? 'En cours...' : status === 'done' ? 'Terminé' : 'En attente'}
            </span>
          </div>
          <div
            ref={consoleRef}
            className="p-6 max-h-[500px] overflow-y-auto font-mono text-[13px] leading-[1.8]"
          >
            {logLines.length === 0 && (
              <div className="text-text3">[{ts()}] <span className="text-pulse2">SocialPulse v3.0 prêt. Configurez et lancez.</span></div>
            )}
            {logLines.map((l, i) => (
              <div key={i} className="animate-[fadeIn_0.3s_forwards] opacity-0">
                <span className="text-text3 mr-2">[{ts()}]</span>
                <span className={
                  l.cls === 'success' ? 'text-green2' : l.cls === 'data' ? 'text-amber2' : l.cls === 'error' ? 'text-red2' : 'text-pulse2'
                }>
                  {l.msg}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        {status !== 'idle' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { value: stats.scraped, label: 'Prospects Scrapés', color: 'text-pulse2' },
              { value: stats.enriched, label: 'Contacts Enrichis', color: 'text-amber2' },
              { value: stats.qualified, label: 'Leads Qualifiés', color: 'text-green2' },
              { value: stats.hot, label: 'Hot Leads (80+)', color: 'text-red2' },
            ].map((s) => (
              <div key={s.label} className="bg-bg2 border border-border rounded-xl p-5 text-center">
                <div className={`text-[32px] font-black tracking-tight mb-1 ${s.color}`}>{s.value}</div>
                <div className="text-[11px] text-text3 uppercase tracking-widest font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Lead cards */}
        {leads.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-5 mt-8">
            {leads.map((lead, i) => (
              <LeadCard key={`${lead.company.name}-${i}`} lead={lead} delay={i * 60} />
            ))}
          </div>
        )}

        {/* Cost table */}
        {showCosts && (
          <div className="bg-bg2 border border-border rounded-2xl p-8 mt-8" id="costs">
            <h3 className="text-xl font-bold mb-5">💵 Coût / Lead</h3>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  {['Étape', 'Service', 'Coût'].map((h) => (
                    <th key={h} className="text-left py-2.5 px-3 text-[11px] uppercase tracking-widest text-text3 border-b border-border font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Discovery', 'Google Maps Scraper', leads.length * 0.05],
                  ['Discovery', 'Annuaires professionnels', leads.length * 0.013],
                  ['Enrichment', 'Contact Enricher', leads.length * 0.02],
                  ['Enrichment', 'LinkedIn Profile', leads.length * 0.04],
                  ['Personnalisation', 'AI Writer', 0.5],
                ].map(([step, service, cost]) => (
                  <tr key={String(service)}>
                    <td className="py-2.5 px-3 border-b border-border text-text2">{step}</td>
                    <td className="py-2.5 px-3 border-b border-border">{service}</td>
                    <td className="py-2.5 px-3 border-b border-border font-bold font-mono text-green2">${(cost as number).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-between items-center py-4 px-3 text-lg font-extrabold border-t border-border mt-2">
              <span>Coût total pipeline</span>
              <span className="text-amber2 text-sm font-semibold">
                ${totalCost.toFixed(2)} → ${costPerLead}/lead qualifié ({stats.qualified} leads)
              </span>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn{to{opacity:1}}
        @keyframes fadeSlideIn{to{opacity:1;transform:translateY(0)}}
        @keyframes btnPulse{0%,100%{box-shadow:0 0 0 0 rgba(245,158,11,.4)}50%{box-shadow:0 0 20px 4px rgba(245,158,11,.2)}}
        .signal-high{background:rgba(16,185,129,.1);color:#34d399;border:1px solid rgba(16,185,129,.2)}
        .signal-med{background:rgba(245,158,11,.1);color:#fbbf24;border:1px solid rgba(245,158,11,.2)}
        .signal-low{background:rgba(239,68,68,.1);color:#f87171;border:1px solid rgba(239,68,68,.2)}
      `}</style>
    </section>
  )
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}
