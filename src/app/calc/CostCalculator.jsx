'use client'

import { useEffect, useMemo, useState } from 'react'
import ProposalSheet from './ProposalSheet'

// ───────────────────────── defaults ─────────────────────────
const DEFAULT_ROLES = [
  { id: 'cd', name: 'Креативный директор', salary: 6000, ss: 30, billable: 80 },
  { id: 'sa', name: 'Старший архитектор', salary: 3200, ss: 30, billable: 130 },
  { id: 'ar', name: 'Архитектор', salary: 2300, ss: 30, billable: 140 },
  { id: 'id', name: 'Дизайнер интерьера', salary: 2200, ss: 30, billable: 140 },
  { id: '3d', name: '3D-визуализатор', salary: 2000, ss: 30, billable: 140 },
  { id: 'pm', name: 'Проект-менеджер', salary: 2600, ss: 30, billable: 120 },
  { id: 'ff', name: 'FF&E-специалист', salary: 2100, ss: 30, billable: 140 },
  { id: 'gd', name: 'Графический дизайнер', salary: 2000, ss: 30, billable: 140 },
]

const DEFAULT_OVERHEAD = [
  { id: 'rent', name: 'Аренда офиса и коммунальные', amount: 2500 },
  { id: 'soft', name: 'Софт и лицензии (Autodesk, Adobe, рендер)', amount: 900 },
  { id: 'acc', name: 'Бухгалтерия, юристы, банк', amount: 600 },
  { id: 'mkt', name: 'Маркетинг, сайт, PR', amount: 1200 },
  { id: 'adm', name: 'Администрация и прочее', amount: 1000 },
]

// hours per role for 100 m² of normal complexity — HoReCa
const HORECA = {
  id: 'horeca',
  label: 'HoReCa',
  title: 'Себестоимость проектирования · HoReCa',
  baseNote: 'ресторан 100 м²',
  stages: [
    { id: 'concept', name: 'Концепция', hours: { cd: 14, sa: 20, ar: 10, id: 36, '3d': 44, pm: 10, ff: 0, gd: 8 } },
    { id: 'design', name: 'Дизайн-проект', hours: { cd: 8, sa: 24, ar: 70, id: 46, '3d': 36, pm: 14, ff: 6, gd: 6 } },
    { id: 'working', name: 'Рабочая документация', hours: { cd: 2, sa: 24, ar: 120, id: 20, '3d': 0, pm: 12, ff: 0, gd: 0 } },
    { id: 'ffe', name: 'FF&E: спецификации и закупка', hours: { cd: 4, sa: 4, ar: 10, id: 24, '3d': 0, pm: 14, ff: 70, gd: 0 } },
    { id: 'brand', name: 'Брендинг', hours: { cd: 10, sa: 0, ar: 0, id: 16, '3d': 8, pm: 6, ff: 0, gd: 56 } },
    { id: 'super', name: 'Авторский надзор', hours: { cd: 10, sa: 16, ar: 36, id: 10, '3d': 0, pm: 24, ff: 8, gd: 4 } },
  ],
  offByDefault: ['brand'],
  scope: {
    concept: { en: 'Design Concept', items: ['Space planning and layout options', 'Concept narrative, references and mood boards', 'Material and colour palette', '3D visualisations of the key areas', 'Printed concept set'] },
    design: { en: 'Design Development', items: ['General arrangement and furniture plans', 'Reflected ceiling and lighting layouts', 'Elevations and sections of all areas', 'Finish schedules and material boards', 'Coordination with MEP, kitchen and lighting consultants'] },
    working: { en: 'Construction Documentation', items: ['Detailed plans, sections and elevations for construction', 'Bar, kitchen pass and millwork shop drawings', 'Custom furniture and joinery details', 'Finish, door and hardware schedules', 'Specification of all interior elements'] },
    ffe: { en: 'FF&E Specification & Procurement', items: ['FF&E schedule with cut sheets, quantities and budget', 'Selection of loose furniture, lighting and tableware', 'Alternative options to meet the project budget', 'Tenders, supplier negotiation and purchase orders', 'Logistics, delivery and installation supervision'] },
    brand: { en: 'Branding & Guest Experience', items: ['Naming support, logo and visual identity', 'Menus, signage and way-finding', 'Uniforms, tableware and printed matter', 'Guest journey and touchpoint design', 'Brand guidelines for the operator'] },
    super: { en: 'Author Supervision', items: ['Review of contractor submittals and shop drawings', 'Site visits at the key construction stages', 'Approval of samples, mock-ups and prototypes', 'Design clarifications and RFIs during construction', 'Final walk-through and styling before opening'] },
  },
  types: [
    { id: 'restaurant', name: 'Ресторан', k: 1.0 },
    { id: 'bar', name: 'Бар / лаунж', k: 0.95 },
    { id: 'cafe', name: 'Кафе / кофейня', k: 0.8 },
    { id: 'hotel', name: 'Отель (общественные зоны + номера)', k: 1.35 },
    { id: 'beach', name: 'Пляжный клуб / терраса', k: 0.9 },
    { id: 'other', name: 'Другое', k: 1.0 },
  ],
  area: 300,
  trips: 3,
  placeholder: 'Например, Steakhouse Kyiv',
  cover: '/projects/belenko-interior-design-steakhouse-atmosphere-poster-3x.webp',
  typesEn: { restaurant: 'Restaurant', bar: 'Bar & Lounge', cafe: 'Café', hotel: 'Hotel', beach: 'Beach Club', other: 'Hospitality Venue' },
}

// hours per role for a 100 m² apartment of normal complexity — Residential
const RESIDENTIAL = {
  id: 'residential',
  label: 'Residential',
  title: 'Себестоимость проектирования · Residential',
  baseNote: 'квартира 100 м²',
  stages: [
    { id: 'concept', name: 'Концепция и планировка', hours: { cd: 8, sa: 12, ar: 16, id: 24, '3d': 8, pm: 6, ff: 0, gd: 4 } },
    { id: 'design', name: 'Дизайн-проект и визуализации', hours: { cd: 6, sa: 10, ar: 30, id: 50, '3d': 56, pm: 10, ff: 0, gd: 6 } },
    { id: 'working', name: 'Рабочая документация', hours: { cd: 1, sa: 14, ar: 90, id: 24, '3d': 0, pm: 8, ff: 0, gd: 0 } },
    { id: 'ffe', name: 'Комплектация: мебель, свет, материалы', hours: { cd: 3, sa: 2, ar: 6, id: 30, '3d': 0, pm: 12, ff: 50, gd: 0 } },
    { id: 'decor', name: 'Декорирование и стайлинг', hours: { cd: 4, sa: 0, ar: 0, id: 24, '3d': 0, pm: 4, ff: 12, gd: 6 } },
    { id: 'super', name: 'Авторский надзор', hours: { cd: 4, sa: 10, ar: 30, id: 16, '3d': 0, pm: 20, ff: 6, gd: 0 } },
  ],
  offByDefault: ['decor'],
  scope: {
    concept: { en: 'Concept & Space Planning', items: ['Measured survey analysis and brief', 'Layout options and zoning', 'Concept narrative, references and mood boards', 'Material and colour palette', 'Preliminary 3D views of the main rooms'] },
    design: { en: 'Design Development & Visualisation', items: ['Furniture and lighting plans', 'Photorealistic 3D visualisations of all rooms', 'Elevations of the key walls', 'Finish schedules and material boards', 'Coordination with engineers and contractors'] },
    working: { en: 'Construction Documentation', items: ['Demolition and construction plans', 'Ceiling, lighting and electrical layouts', 'Plumbing and floor finish plans', 'Joinery, wardrobe and kitchen shop drawings', 'Door, finish and hardware schedules'] },
    ffe: { en: 'Furniture, Lighting & Materials', items: ['FF&E schedule with cut sheets and budget', 'Selection of furniture, lighting, textiles and fittings', 'Alternative options to meet the budget', 'Supplier orders and delivery coordination'] },
    decor: { en: 'Decoration & Styling', items: ['Art, accessories and textile selection', 'Window treatments', 'Final styling and installation'] },
    super: { en: 'Author Supervision', items: ['Site visits at the key construction stages', 'Review of contractor questions and shop drawings', 'Approval of samples and mock-ups', 'Final walk-through and snagging'] },
  },
  types: [
    { id: 'apartment', name: 'Квартира', k: 1.0 },
    { id: 'penthouse', name: 'Пентхаус', k: 1.15 },
    { id: 'house', name: 'Дом / вилла', k: 1.25 },
    { id: 'renovation', name: 'Реконструкция старого фонда', k: 1.15 },
    { id: 'studio', name: 'Студия / малая квартира', k: 0.85 },
    { id: 'other', name: 'Другое', k: 1.0 },
  ],
  area: 120,
  trips: 0,
  placeholder: 'Например, Apartment T, Barcelona',
  cover: '/residential/belenko-interiors-barcelona-private-house-interior-design-living-room-arches-chandeliers.webp',
  typesEn: { apartment: 'Apartment', penthouse: 'Penthouse', house: 'Private House', renovation: 'Apartment Renovation', studio: 'Apartment', other: 'Private Residence' },
}

export const PRESETS = [HORECA, RESIDENTIAL]

const defaultProject = (P) => ({
  name: '',
  type: P.types[0].id,
  area: P.area,
  complexity: 1.0,
  stages: Object.fromEntries(P.stages.map((s) => [s.id, !P.offByDefault.includes(s.id)])),
  team: Object.fromEntries(DEFAULT_ROLES.map((r) => [r.id, { on: true, n: 1 }])),
  trips: P.trips,
  tripCost: 1200,
  prints: 800,
  subcontract: 0,
  contingency: 10,
  margin: 35,
  clientFee: 0,
  client: '',
  address: '',
  currency: 'EUR',
  fx: 1.08,
  startDate: '',
  superMonths: 6,
})

const TEAM_STORAGE = 'belenko-calc-team-v1'
const fmt = (n, d = 0) => (Number.isFinite(Number(n)) ? Number(n) : 0).toLocaleString('ru-RU', { maximumFractionDigits: d, minimumFractionDigits: d })
const eur = (n) => `${fmt(n)} €`

// hours scale sub-linearly with area: doubling the area ≈ +70 % hours
function autoHours(P, area, typeK, complexity) {
  const scale = Math.pow(Math.max(area, 30) / 100, 0.75) * typeK * complexity
  const out = {}
  for (const s of P.stages) {
    out[s.id] = {}
    for (const r of Object.keys(s.hours)) out[s.id][r] = Math.round(s.hours[r] * scale)
  }
  return out
}

export default function CostCalculator() {
  const [tab, setTab] = useState('horeca')
  const [roles, setRoles] = useState(DEFAULT_ROLES)
  const [overhead, setOverhead] = useState(DEFAULT_OVERHEAD)
  const [loaded, setLoaded] = useState(false)

  // team and overhead are shared by both calculators
  useEffect(() => {
    try {
      const raw = localStorage.getItem(TEAM_STORAGE)
      if (raw) {
        const d = JSON.parse(raw)
        if (d.roles) setRoles([...d.roles, ...DEFAULT_ROLES.filter((r) => !d.roles.some((x) => x.id === r.id))])
        if (d.overhead) setOverhead(d.overhead)
        if (d.tab) setTab(d.tab)
      }
    } catch {}
    setLoaded(true)
  }, [])
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem(TEAM_STORAGE, JSON.stringify({ roles, overhead, tab })) } catch {}
  }, [roles, overhead, tab, loaded])

  const P = PRESETS.find((p) => p.id === tab) || HORECA
  if (!loaded) return <main className="calc" />
  return (
    <Calculator key={P.id} P={P} roles={roles} setRoles={setRoles} overhead={overhead} setOverhead={setOverhead}
      tabs={<nav className="calc-tabs">{PRESETS.map((p) => (
        <button key={p.id} type="button" className={p.id === tab ? 'on' : ''} onClick={() => setTab(p.id)}>{p.label}</button>
      ))}</nav>} />
  )
}

function Calculator({ P, roles, setRoles, overhead, setOverhead, tabs }) {
  const STAGE_BASE = P.stages
  const TYPES = P.types
  const STORAGE = `belenko-calc-${P.id}-v1`
  const [project, setProject] = useState(() => {
    try { const d = JSON.parse(localStorage.getItem(STORAGE) || 'null'); if (d?.project) return { ...defaultProject(P), ...d.project } } catch {}
    return defaultProject(P)
  })
  const [hours, setHours] = useState(() => {
    try { const d = JSON.parse(localStorage.getItem(STORAGE) || 'null'); if (d?.hours) return d.hours } catch {}
    return autoHours(P, P.area, 1, 1)
  })
  useEffect(() => {
    try { localStorage.setItem(STORAGE, JSON.stringify({ project, hours })) } catch {}
  }, [project, hours, STORAGE])

  const typeK = TYPES.find((t) => t.id === project.type)?.k ?? 1
  const regenerate = () => setHours(autoHours(P, Number(project.area) || 0, typeK, Number(project.complexity) || 1))

  // ─────────── calculations ───────────
  const calc = useMemo(() => {
    const rate = {}
    let teamBillable = 0
    for (const r of roles) {
      const monthly = Number(r.salary) * (1 + Number(r.ss) / 100)
      const bill = Math.max(Number(r.billable), 1)
      rate[r.id] = monthly / bill
      teamBillable += bill
    }
    const overheadMonthly = overhead.reduce((a, o) => a + Number(o.amount || 0), 0)
    const overheadPerHour = teamBillable ? overheadMonthly / teamBillable : 0

    const team = project.team || {}
    const inTeam = (r) => team[r.id]?.on !== false
    const headcount = (r) => Math.max(1, Number(team[r.id]?.n) || 1)
    const active = roles.filter(inTeam)
    const area0 = Number(project.area) || 0
    const perM2 = (r) => r.pay === 'm2'
    // for roles paid per m², the fee is spread over their stages in proportion to hours (equally if no hours)
    const activeStages = STAGE_BASE.filter((s) => project.stages[s.id])
    const roleHoursTotal = {}
    for (const r of active) roleHoursTotal[r.id] = activeStages.reduce((a, s) => a + Number(hours[s.id]?.[r.id] || 0), 0)
    const stages = activeStages.map((s) => {
      let h = 0, labor = 0
      for (const r of active) {
        const v = Number(hours[s.id]?.[r.id] || 0)
        h += v
        if (perM2(r)) {
          const fee = Number(r.m2rate || 0) * area0
          const share = roleHoursTotal[r.id] > 0 ? v / roleHoursTotal[r.id] : 1 / Math.max(activeStages.length, 1)
          labor += fee * share
        } else {
          labor += v * rate[r.id]
        }
      }
      return { id: s.id, name: s.name, en: P.scope?.[s.id]?.en || s.name, hours: h, labor, overhead: h * overheadPerHour }
    })
    const totalHours = stages.reduce((a, s) => a + s.hours, 0)
    const labor = stages.reduce((a, s) => a + s.labor, 0)
    const over = stages.reduce((a, s) => a + s.overhead, 0)
    const direct = Number(project.trips) * Number(project.tripCost) + Number(project.prints) + Number(project.subcontract)
    const base = labor + over + direct
    const contingency = base * (Number(project.contingency) / 100)
    const cost = base + contingency
    const fee = cost / (1 - Math.min(Number(project.margin), 90) / 100)
    const area = Number(project.area) || 0
    const hoursByRole = active.map((r) => {
      const h = stages.reduce((a, s) => a + Number(hours[s.id]?.[r.id] || 0), 0)
      const cost = perM2(r) ? Number(r.m2rate || 0) * area0 : h * rate[r.id]
      return { ...r, n: headcount(r), rate: rate[r.id], hours: h, cost }
    })
    // duration: the slowest role sets the pace; each person gives ~70 % of billable hours to one project
    let weeks = 0, bottleneck = ''
    for (const r of hoursByRole) {
      const perWeek = (Number(r.billable) / 4.33) * 0.7 * r.n
      const w = perWeek ? r.hours / perWeek : 0
      if (w > weeks) { weeks = w; bottleneck = r.name }
    }
    weeks = Math.ceil(weeks)
    const people = hoursByRole.filter((r) => r.hours > 0 || r.cost > 0).reduce((a, r) => a + r.n, 0)
    const clientFee = Number(project.clientFee) || 0
    const profit = clientFee ? clientFee - cost : fee - cost
    const profitPct = clientFee ? (profit / clientFee) * 100 : Number(project.margin)
    return { rate, overheadMonthly, overheadPerHour, stages, totalHours, labor, over, direct, contingency, cost, fee, area, hoursByRole, profit, profitPct, weeks, bottleneck, people, inTeam, stageHours: hours }
  }, [roles, overhead, project, hours, STAGE_BASE, P])

  // ─────────── helpers ───────────
  const upRole = (i, k, v) => setRoles((rs) => rs.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const upOver = (i, k, v) => setOverhead((os) => os.map((o, j) => (j === i ? { ...o, [k]: v } : o)))
  const upProj = (k, v) => setProject((p) => ({ ...p, [k]: v }))
  const upHours = (s, r, v) => setHours((h) => ({ ...h, [s]: { ...(h[s] || {}), [r]: v } }))
  const [pdfMode, setPdfMode] = useState(null)
  const exportPdf = (mode) => {
    setPdfMode(mode)
    setTimeout(() => { window.print(); setTimeout(() => setPdfMode(null), 500) }, 60)
  }
  const reset = () => {
    if (!confirm('Сбросить все значения к настройкам по умолчанию?')) return
    setRoles(DEFAULT_ROLES); setOverhead(DEFAULT_OVERHEAD); setProject(defaultProject(P))
    setHours(autoHours(P, P.area, 1, 1))
  }

  return (
    <main className={`calc${pdfMode ? ` is-pdf-${pdfMode}` : ''}`}>
      <ProposalSheet P={P} project={project} calc={calc} roles={roles} />
      <header className="calc-head">
        <div>
          <div className="calc-brand">BELENKO · внутренний инструмент</div>
          <h1>Себестоимость проектирования</h1>
          {tabs}
        </div>
        <div className="calc-actions">
          <button type="button" onClick={() => exportPdf('proposal')}>Скачать КП (PDF)</button>
          <button type="button" onClick={() => exportPdf('full')} className="ghost">Печать расчёта</button>
          <button type="button" onClick={reset}>Сбросить</button>
        </div>
      </header>

      {/* ───── results ───── */}
      <section className="calc-results">
        <div className="calc-kpi main">
          <span>Себестоимость проекта</span>
          <strong>{eur(calc.cost)}</strong>
          <small>{calc.area ? `${fmt(calc.cost / calc.area)} €/м²` : ''} · {fmt(calc.totalHours)} ч · {calc.people} чел. · ≈ {calc.weeks} нед.{calc.bottleneck ? ` (темп задаёт: ${calc.bottleneck.toLowerCase()})` : ''}</small>
        </div>
        <div className="calc-kpi">
          <span>Рекомендуемый гонорар (маржа {project.margin} %)</span>
          <strong>{eur(calc.fee)}</strong>
          <small>{calc.area ? `${fmt(calc.fee / calc.area)} €/м²` : ''}</small>
        </div>
        <div className="calc-kpi">
          <span>{project.clientFee ? 'Прибыль при гонораре клиента' : 'Прибыль при рекомендуемом гонораре'}</span>
          <strong className={calc.profit < 0 ? 'neg' : ''}>{eur(calc.profit)}</strong>
          <small>{fmt(calc.profitPct, 1)} % от гонорара</small>
        </div>
      </section>

      <div className="calc-grid">
        {/* ───── project ───── */}
        <section className="calc-card">
          <h2>Проект</h2>
          <div className="calc-row">
            <label>Название<input value={project.name} onChange={(e) => upProj('name', e.target.value)} placeholder={P.placeholder} /></label>
          </div>
          <div className="calc-row three">
            <label>Тип объекта
              <select value={project.type} onChange={(e) => upProj('type', e.target.value)}>
                {TYPES.map((t) => <option key={t.id} value={t.id}>{t.name} (×{t.k})</option>)}
              </select>
            </label>
            <label>Площадь, м²<input type="number" min="0" value={project.area} onChange={(e) => upProj('area', e.target.value)} /></label>
            <label>Сложность
              <select value={project.complexity} onChange={(e) => upProj('complexity', e.target.value)}>
                <option value="0.8">Простая ×0.8</option>
                <option value="1">Обычная ×1.0</option>
                <option value="1.25">Высокая ×1.25</option>
                <option value="1.5">Премиум ×1.5</option>
              </select>
            </label>
          </div>
          <div className="calc-stages">
            {STAGE_BASE.map((s) => (
              <label key={s.id} className="calc-check">
                <input type="checkbox" checked={!!project.stages[s.id]} onChange={(e) => upProj('stages', { ...project.stages, [s.id]: e.target.checked })} />
                {s.name}
              </label>
            ))}
          </div>
          <h2>Команда проекта</h2>
          <div className="calc-team">
            {roles.map((r) => {
              const t = project.team?.[r.id] || { on: true, n: 1 }
              const set = (patch) => upProj('team', { ...(project.team || {}), [r.id]: { ...t, ...patch } })
              return (
                <div key={r.id} className={`calc-team-row${t.on === false ? ' off' : ''}`}>
                  <label className="calc-check">
                    <input type="checkbox" checked={t.on !== false} onChange={(e) => set({ on: e.target.checked })} />
                    {r.name}
                  </label>
                  <div className="calc-count">
                    <button type="button" onClick={() => set({ n: Math.max(1, (Number(t.n) || 1) - 1) })} disabled={t.on === false}>−</button>
                    <input type="number" min="1" value={t.n ?? 1} onChange={(e) => set({ n: e.target.value })} disabled={t.on === false} />
                    <button type="button" onClick={() => set({ n: (Number(t.n) || 1) + 1 })} disabled={t.on === false}>+</button>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="calc-hint">Галочка включает специалиста в проект (без неё его часы не считаются), число — сколько таких специалистов работают параллельно: это не меняет стоимость, но сокращает срок.</p>
          <button type="button" className="calc-auto" onClick={regenerate}>Пересчитать часы по площади и типу</button>
          <p className="calc-hint">Часы считаются от базы «{P.baseNote}» с коэффициентом площади (степень 0.75), типа и сложности. После этого их можно править вручную в таблице ниже.</p>

          <h2>Прямые расходы</h2>
          <div className="calc-row three">
            <label>Командировок, шт.<input type="number" min="0" value={project.trips} onChange={(e) => upProj('trips', e.target.value)} /></label>
            <label>Стоимость поездки, €<input type="number" min="0" value={project.tripCost} onChange={(e) => upProj('tripCost', e.target.value)} /></label>
            <label>Печать, образцы, €<input type="number" min="0" value={project.prints} onChange={(e) => upProj('prints', e.target.value)} /></label>
          </div>
          <div className="calc-row three">
            <label>Субподряд (инженерия и пр.), €<input type="number" min="0" value={project.subcontract} onChange={(e) => upProj('subcontract', e.target.value)} /></label>
            <label>Резерв на риски, %<input type="number" min="0" value={project.contingency} onChange={(e) => upProj('contingency', e.target.value)} /></label>
            <label>Целевая маржа, %<input type="number" min="0" max="90" value={project.margin} onChange={(e) => upProj('margin', e.target.value)} /></label>
          </div>
          <div className="calc-row">
            <label>Гонорар, который готов платить клиент, € (необязательно)<input type="number" min="0" value={project.clientFee} onChange={(e) => upProj('clientFee', e.target.value)} /></label>
          </div>

          <h2>Данные для коммерческого предложения</h2>
          <div className="calc-row three">
            <label>Имя клиента (для обращения)<input value={project.client} onChange={(e) => upProj('client', e.target.value)} placeholder="Yeva" /></label>
            <label>Адрес объекта<input value={project.address} onChange={(e) => upProj('address', e.target.value)} placeholder="1737 N Bayshore Dr, Miami, FL" /></label>
            <label>Дата старта<input type="date" value={project.startDate} onChange={(e) => upProj('startDate', e.target.value)} /></label>
          </div>
          <div className="calc-row three">
            <label>Валюта КП
              <select value={project.currency} onChange={(e) => upProj('currency', e.target.value)}>
                <option value="EUR">€ EUR</option>
                <option value="USD">$ USD</option>
              </select>
            </label>
            <label>Курс € → $ (для USD)<input type="number" min="0" step="0.01" value={project.fx} onChange={(e) => upProj('fx', e.target.value)} disabled={project.currency !== 'USD'} /></label>
            <label>Авторский надзор, месяцев стройки<input type="number" min="1" value={project.superMonths} onChange={(e) => upProj('superMonths', e.target.value)} /></label>
          </div>
          <p className="calc-hint">Эти поля идут только в PDF коммерческого предложения: обложка, письмо, график, стоимость и график платежей формируются из расчёта автоматически.</p>
        </section>

        {/* ───── breakdown ───── */}
        <section className="calc-card">
          <h2>Структура себестоимости</h2>
          <table className="calc-table">
            <thead><tr><th>Этап</th><th>Часы</th><th>Труд</th><th>Накладные</th><th>Итого</th></tr></thead>
            <tbody>
              {calc.stages.map((s) => (
                <tr key={s.id}><td>{s.name}</td><td>{fmt(s.hours)}</td><td>{eur(s.labor)}</td><td>{eur(s.overhead)}</td><td>{eur(s.labor + s.overhead)}</td></tr>
              ))}
              <tr><td>Прямые расходы</td><td></td><td></td><td></td><td>{eur(calc.direct)}</td></tr>
              <tr><td>Резерв {project.contingency} %</td><td></td><td></td><td></td><td>{eur(calc.contingency)}</td></tr>
              <tr className="total"><td>Себестоимость</td><td>{fmt(calc.totalHours)}</td><td>{eur(calc.labor)}</td><td>{eur(calc.over)}</td><td>{eur(calc.cost)}</td></tr>
            </tbody>
          </table>
          <h2>Загрузка по ролям</h2>
          <table className="calc-table">
            <thead><tr><th>Роль</th><th>Чел.</th><th>Ставка</th><th>Часы</th><th>Стоимость</th></tr></thead>
            <tbody>
              {calc.hoursByRole.filter((r) => r.hours > 0 || r.cost > 0).map((r) => (
                <tr key={r.id}><td>{r.name}</td><td>{r.n}</td><td>{r.pay === 'm2' ? `${fmt(r.m2rate, 1)} €/м²` : `${fmt(r.rate, 1)} €/ч`}</td><td>{fmt(r.hours)}</td><td>{eur(r.cost)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      {/* ───── hours matrix ───── */}
      <section className="calc-card">
        <h2>Часы по этапам и ролям</h2>
        <div className="calc-scroll">
          <table className="calc-table edit">
            <thead><tr><th>Этап</th>{roles.map((r) => <th key={r.id} className={calc.inTeam(r) ? '' : 'off'}>{r.name}</th>)}<th>Σ</th></tr></thead>
            <tbody>
              {STAGE_BASE.map((s) => (
                <tr key={s.id} className={project.stages[s.id] ? '' : 'off'}>
                  <td>{s.name}</td>
                  {roles.map((r) => (
                    <td key={r.id} className={calc.inTeam(r) ? '' : 'off'}><input type="number" min="0" value={hours[s.id]?.[r.id] ?? 0} onChange={(e) => upHours(s.id, r.id, e.target.value)} /></td>
                  ))}
                  <td>{fmt(roles.filter(calc.inTeam).reduce((a, r) => a + Number(hours[s.id]?.[r.id] || 0), 0))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="calc-grid">
        {/* ───── team ───── */}
        <section className="calc-card">
          <h2>Команда и ставки</h2>
          <p className="calc-hint">Ставка = оклад × (1 + налоги работодателя) ÷ оплачиваемые часы в месяц. Накладные добавляются отдельно: {fmt(calc.overheadPerHour, 1)} €/час. Для специалиста «за м²» стоимость = гонорар × площадь проекта, часы в матрице нужны только для срока и накладных.</p>
          <div className="calc-scroll">
            <table className="calc-table edit">
              <thead><tr><th>Роль</th><th>Оплата</th><th>Оклад gross, €/мес</th><th>Налоги, %</th><th>Billable ч/мес</th><th>Ставка</th></tr></thead>
              <tbody>
                {roles.map((r, i) => (
                  <tr key={r.id}>
                    <td><input value={r.name} onChange={(e) => upRole(i, 'name', e.target.value)} /></td>
                    <td>
                      <select value={r.pay || 'hour'} onChange={(e) => upRole(i, 'pay', e.target.value)}>
                        <option value="hour">по часам</option>
                        <option value="m2">за м²</option>
                      </select>
                    </td>
                    {r.pay === 'm2' ? (
                      <>
                        <td colSpan={3} className="calc-m2"><span>Гонорар, €/м² площади проекта</span><input type="number" min="0" step="0.5" value={r.m2rate ?? 0} onChange={(e) => upRole(i, 'm2rate', e.target.value)} /></td>
                        <td>{fmt(r.m2rate, 1)} €/м²</td>
                      </>
                    ) : (
                      <>
                        <td><input type="number" min="0" value={r.salary} onChange={(e) => upRole(i, 'salary', e.target.value)} /></td>
                        <td><input type="number" min="0" value={r.ss} onChange={(e) => upRole(i, 'ss', e.target.value)} /></td>
                        <td><input type="number" min="1" value={r.billable} onChange={(e) => upRole(i, 'billable', e.target.value)} /></td>
                        <td>{fmt(calc.rate[r.id], 1)} €/ч</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ───── overhead ───── */}
        <section className="calc-card">
          <h2>Накладные расходы студии, €/мес</h2>
          <table className="calc-table edit">
            <tbody>
              {overhead.map((o, i) => (
                <tr key={o.id}>
                  <td><input value={o.name} onChange={(e) => upOver(i, 'name', e.target.value)} /></td>
                  <td className="num"><input type="number" min="0" value={o.amount} onChange={(e) => upOver(i, 'amount', e.target.value)} /></td>
                </tr>
              ))}
              <tr className="total"><td>Итого в месяц</td><td className="num">{eur(calc.overheadMonthly)}</td></tr>
              <tr><td>На час работы команды</td><td className="num">{fmt(calc.overheadPerHour, 2)} €</td></tr>
            </tbody>
          </table>
          <p className="calc-hint">Накладные распределяются на все оплачиваемые часы команды ({fmt(roles.reduce((a, r) => a + Number(r.billable), 0))} ч/мес).</p>
        </section>
      </div>

      <footer className="calc-foot">Все значения сохраняются в этом браузере. Страница закрыта от индексации.</footer>
    </main>
  )
}
