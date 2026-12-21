'use client'

import { useEffect, useMemo, useState } from 'react'
import { PRESETS, HORECA } from './presets'
import { buildSchedule } from './schedule'

// ───────────────────────── defaults ─────────────────────────
const DEFAULT_ROLES = [
  { id: 'cd', name: 'Креативный директор', salary: 6000, ss: 30, billable: 10 },
  { id: 'sa', name: 'Старший архитектор', salary: 3200, ss: 30, billable: 16 },
  { id: 'ar', name: 'Архитектор', salary: 2300, ss: 30, billable: 18 },
  { id: 'id', name: 'Дизайнер интерьера', salary: 2200, ss: 30, billable: 18 },
  { id: '3d', name: '3D-визуализатор', salary: 2000, ss: 30, billable: 18 },
  { id: 'pm', name: 'Проект-менеджер', salary: 2600, ss: 30, billable: 15 },
  { id: 'ff', name: 'FF&E-специалист', salary: 2100, ss: 30, billable: 18 },
  { id: 'gd', name: 'Графический дизайнер', salary: 2000, ss: 30, billable: 18 },
]

const DEFAULT_OVERHEAD = [
  { id: 'rent', name: 'Аренда офиса и коммунальные', amount: 2500 },
  { id: 'soft', name: 'Софт и лицензии (Autodesk, Adobe, рендер)', amount: 900 },
  { id: 'acc', name: 'Бухгалтерия, юристы, банк', amount: 600 },
  { id: 'mkt', name: 'Маркетинг, сайт, PR', amount: 1200 },
  { id: 'adm', name: 'Администрация и прочее', amount: 1000 },
]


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
  priceM2: 0,
  client: '',
  address: '',
  currency: 'EUR',
  fx: 1.08,
  startDate: '',
  superMonths: 6,
  superIncluded: 4,
  superFeeMonthly: 0,
  lang: 'en',
  units: 'm2',
})

const TEAM_STORAGE = 'belenko-calc-team-v2'
const TEAM_STORAGE_V1 = 'belenko-calc-team-v1'
export const FT2 = 10.7639
export const areaM2 = (project) => { const a = Number(project.area) || 0; return project.units === 'ft2' ? a / FT2 : a }
const WORKDAYS = 20 // working days in a month: day rate = salary ÷ 20
const fmt = (n, d = 0) => (Number.isFinite(Number(n)) ? Number(n) : 0).toLocaleString('ru-RU', { maximumFractionDigits: d, minimumFractionDigits: d })
const eur = (n) => `${fmt(n)} €`

export default function CostCalculator() {
  const [tab, setTab] = useState('horeca')
  const [lang, setLang] = useState('en')
  const [roles, setRoles] = useState(DEFAULT_ROLES)
  const [overhead, setOverhead] = useState(DEFAULT_OVERHEAD)
  const [loaded, setLoaded] = useState(false)

  // team and overhead are shared by both calculators
  useEffect(() => {
    try {
      let raw = localStorage.getItem(TEAM_STORAGE)
      let legacy = false
      if (!raw) { raw = localStorage.getItem(TEAM_STORAGE_V1); legacy = Boolean(raw) }
      if (raw) {
        const d = JSON.parse(raw)
        if (legacy && d.roles) d.roles = d.roles.map((r) => ({ ...r, billable: Math.max(1, Math.round(Number(r.billable) / 8)) })) // hours → days
        if (d.roles) setRoles([...d.roles, ...DEFAULT_ROLES.filter((r) => !d.roles.some((x) => x.id === r.id))])
        if (d.overhead) setOverhead(d.overhead)
        if (d.tab) setTab(d.tab)
        if (d.lang) setLang(d.lang)
      }
    } catch {}
    setLoaded(true)
  }, [])
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem(TEAM_STORAGE, JSON.stringify({ roles, overhead, tab, lang })) } catch {}
  }, [roles, overhead, tab, lang, loaded])

  const P = PRESETS.find((p) => p.id === tab) || HORECA
  if (!loaded) return <main className="calc" />
  return (
    <Calculator key={P.id} P={P} roles={roles} setRoles={setRoles} overhead={overhead} setOverhead={setOverhead} lang={lang}
      tabs={<div className="calc-tabs-row">
        <nav className="calc-tabs">{PRESETS.map((p) => (
          <button key={p.id} type="button" className={p.id === tab ? 'on' : ''} onClick={() => setTab(p.id)}>{p.label}</button>
        ))}</nav>
        <nav className="calc-tabs calc-lang" aria-label="Язык коммерческого предложения">
          <span>Язык КП</span>
          <button type="button" className={lang === 'ru' ? 'on' : ''} onClick={() => setLang('ru')}>RU</button>
          <button type="button" className={lang === 'uk' ? 'on' : ''} onClick={() => setLang('uk')}>UK</button>
          <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
        </nav>
      </div>} />
  )
}

function Calculator({ P, roles, setRoles, overhead, setOverhead, tabs, lang }) {
  const STAGE_BASE = P.stages
  const TYPES = P.types
  const STORAGE = `belenko-calc-${P.id}-v2`
  const STORAGE_V1 = `belenko-calc-${P.id}-v1`
  const loadSaved = () => {
    try {
      const d = JSON.parse(localStorage.getItem(STORAGE) || 'null')
      if (d) return d
      const old = JSON.parse(localStorage.getItem(STORAGE_V1) || 'null')
      if (old?.hours) { // hours → working days
        const h = {}
        for (const st of Object.keys(old.hours)) { h[st] = {}; for (const r of Object.keys(old.hours[st])) h[st][r] = Math.round(Number(old.hours[st][r] || 0) / 8 * 2) / 2 }
        return { ...old, hours: h }
      }
      return old
    } catch { return null }
  }
  const [project, setProject] = useState(() => {
    const d = loadSaved()
    const base = defaultProject(P)
    const pr = d?.project ? { ...base, ...d.project, stages: { ...base.stages, ...(d.project.stages || {}) } } : base
    if (d?.hours && !Object.values(pr.team || {}).some((t) => t && t.days != null)) { // old saves: matrix → days per specialist
      const team = { ...(pr.team || {}) }
      for (const st of Object.keys(d.hours)) for (const r of Object.keys(d.hours[st])) {
        team[r] = { ...(team[r] || { on: true, n: 1 }), days: Math.round(((team[r]?.days || 0) + Number(d.hours[st][r] || 0)) * 2) / 2 }
      }
      pr.team = team
    }
    return pr
  })
  useEffect(() => {
    try { localStorage.setItem(STORAGE, JSON.stringify({ project })) } catch {}
  }, [project, STORAGE])

  // Days are entered per specialist for the whole project; they are split across the active
  // stages in the proportions of the base table (equally when the base has no entry).
  const splitDays = (team, stagesOn) => {
    const out = {}
    const activeIds = STAGE_BASE.filter((st) => stagesOn[st.id]).map((st) => st.id)
    for (const r of roles) {
      const total = Number(team?.[r.id]?.days) || 0
      const weights = activeIds.map((id) => Number(STAGE_BASE.find((st) => st.id === id)?.hours?.[r.id] || 0))
      const wsum = weights.reduce((a, w) => a + w, 0)
      activeIds.forEach((id, i) => {
        out[id] = out[id] || {}
        out[id][r.id] = total ? (wsum ? total * weights[i] / wsum : total / activeIds.length) : 0
      })
    }
    return out
  }
  const hours = useMemo(() => splitDays(project.team, project.stages), [project.team, project.stages, roles, STAGE_BASE]) // eslint-disable-line react-hooks/exhaustive-deps
  // ─────────── calculations ───────────
  const calc = useMemo(() => {
    const rate = {}
    let teamBillable = 0
    for (const r of roles) {
      const monthly = Number(r.salary) // gross monthly cost of the specialist
      const bill = WORKDAYS
      rate[r.id] = monthly / bill
      teamBillable += bill
    }
    const overheadMonthly = overhead.reduce((a, o) => a + Number(o.amount || 0), 0)
    const overheadPerHour = teamBillable ? overheadMonthly / teamBillable : 0

    const team = project.team || {}
    const inTeam = (r) => team[r.id]?.on !== false
    const headcount = (r) => Math.max(1, Number(team[r.id]?.n) || 1)
    const active = roles.filter(inTeam)
    const area0 = areaM2(project)
    const perM2 = (r) => r.pay === 'm2'
    const perProject = (r) => r.pay === 'project'
    const fixedFee = (r) => perM2(r) ? Number(r.m2rate || 0) * (Number(r.m2area) > 0 ? Number(r.m2area) : area0) : perProject(r) ? Number(r.projectFee || 0) * headcount(r) : 0
    // for roles paid per m² or per project, the fee is spread over their stages in proportion to days (equally if no days)
    const activeStages = STAGE_BASE.filter((s) => project.stages[s.id])
    const roleHoursTotal = {}
    for (const r of active) roleHoursTotal[r.id] = activeStages.reduce((a, s) => a + Number(hours[s.id]?.[r.id] || 0), 0)
    const stages = activeStages.map((s) => {
      let h = 0, labor = 0
      for (const r of active) {
        const v = Number(hours[s.id]?.[r.id] || 0)
        if (perM2(r) || perProject(r)) {
          // fixed fee: days are not counted (no overhead, no duration)
          const fee = fixedFee(r)
          const share = roleHoursTotal[r.id] > 0 ? v / roleHoursTotal[r.id] : 1 / Math.max(activeStages.length, 1)
          labor += fee * share
        } else {
          h += v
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
    const area = area0
    const targetK = 1 / (1 - Math.min(Number(project.margin), 90) / 100)
    // supervision cost (with its share of direct costs and contingency) is priced by the target margin;
    // the design stages are priced either by the target margin or by a manual client price per m²
    const supStage = stages.find((s) => s.id === 'super')
    const extraK = labor + over ? 1 + (direct + contingency) / (labor + over) : 1
    const supCost = supStage ? (supStage.labor + supStage.overhead) * extraK : 0
    const designCost = cost - supCost
    const priceM2 = Number(project.priceM2) || 0 // manual client price per m² (0 = from the target margin)
    const designFee = priceM2 > 0 && area > 0 ? priceM2 * area : designCost * targetK
    const superFee = supCost * targetK
    const fee = designFee + superFee
    const effMargin = designFee > 0 ? (1 - designCost / designFee) * 100 : 0
    const kDesign = designCost > 0 ? designFee / designCost : targetK
    const kSuper = targetK
    const hoursByRole = active.map((r) => {
      const fixed = perM2(r) || perProject(r)
      const h = stages.reduce((a, s) => a + Number(hours[s.id]?.[r.id] || 0), 0) // for fixed-fee roles the days only drive the schedule
      const cost = fixed ? fixedFee(r) : h * rate[r.id]
      return { ...r, n: headcount(r), rate: rate[r.id], hours: h, cost }
    })
    // duration: the slowest role sets the pace; each person gives ~70 % of billable hours to one project
    let weeks = 0, bottleneck = ''
    for (const r of hoursByRole) {
      const perWeek = (WORKDAYS / 4.33) * 0.7 * r.n // working days per week this role gives the project
      const w = perWeek ? r.hours / perWeek : 0
      if (w > weeks) { weeks = w; bottleneck = r.name }
    }
    weeks = Math.ceil(weeks)
    const people = hoursByRole.filter((r) => r.hours > 0 || r.cost > 0).reduce((a, r) => a + r.n, 0)
    // author supervision per month of construction (cost and price with margin)
    const sup = stages.find((s) => s.id === 'super')
    const supMonths = Math.max(1, Number(project.superMonths) || 6)
    const marginK = targetK
    const supShare = base ? (sup ? (sup.labor + sup.overhead) * (1 + (labor + over ? (direct + contingency) / (labor + over) : 0)) : 0) : 0
    const supCostMonthly = sup ? supShare / supMonths : 0
    const supManual = Number(project.superFeeMonthly) || 0
    const supFeeMonthly = supManual > 0 ? supManual : supCostMonthly * marginK
    const profit = fee - cost
    const profitPct = fee > 0 ? (profit / fee) * 100 : 0
    return { rate, overheadMonthly, overheadPerHour, stages, totalHours, labor, over, direct, contingency, cost, fee, area, priceM2, effMargin, kDesign, kSuper, designFee, designCost, hoursByRole, profit, profitPct, weeks, bottleneck, people, inTeam, stageHours: hours, totalDays: totalHours, fixedPay: (r) => r.pay === 'm2' || r.pay === 'project', supMonths, supCostMonthly, supFeeMonthly, hasSuper: Boolean(sup) }
  }, [roles, overhead, project, hours, STAGE_BASE, P])

  const schedule = useMemo(() => buildSchedule(calc.stages.filter((s) => s.id !== 'super'), { roles, team: project.team, stageHours: hours, stageDuration: project.stageDuration }), [calc.stages, roles, project.team, hours, project.stageDuration])
  const schedById = Object.fromEntries(schedule.sched.map((s) => [s.id, s]))

  // ─────────── helpers ───────────
  const upRole = (i, k, v) => setRoles((rs) => rs.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const upOver = (i, k, v) => setOverhead((os) => os.map((o, j) => (j === i ? { ...o, [k]: v } : o)))
  const upProj = (k, v) => setProject((p) => ({ ...p, [k]: v }))
  const [pdfBusy, setPdfBusy] = useState(false)
  const downloadPdf = async () => {
    if (pdfBusy) return
    setPdfBusy(true)
    try {
      const res = await fetch('/calc/pdf', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preset: P.id, project: { ...project, lang }, roles, calc: { ...calc, inTeam: undefined } }),
      })
      if (!res.ok) throw new Error(await res.text())
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Belenko-proposal-${(project.name || P.label).replace(/[^\w\-]+/g, '-')}.pdf`
      document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
    } catch (e) {
      alert('Не удалось собрать PDF: ' + (e.message || e))
    } finally { setPdfBusy(false) }
  }
  const reset = () => {
    if (!confirm('Сбросить все значения к настройкам по умолчанию?')) return
    setRoles(DEFAULT_ROLES); setOverhead(DEFAULT_OVERHEAD); setProject(defaultProject(P))
  }

  return (
    <main className="calc">
      <header className="calc-head">
        <div>
          <div className="calc-brand">BELENKO · внутренний инструмент</div>
          <h1>Себестоимость проектирования</h1>
          {tabs}
        </div>
        <div className="calc-actions">
          <button type="button" onClick={downloadPdf} disabled={pdfBusy}>{pdfBusy ? 'Собираю PDF…' : 'Скачать КП (PDF)'}</button>
          <button type="button" onClick={reset}>Сбросить</button>
        </div>
      </header>

      {/* ───── results ───── */}
      <section className="calc-results">
        <div className="calc-kpi main">
          <span>Себестоимость проекта</span>
          <strong>{eur(calc.cost)}</strong>
          <small>{calc.area ? `${fmt(calc.cost / calc.area)} €/м²` : ''}{project.units === 'ft2' && calc.area ? ` (${fmt(calc.cost / calc.area / FT2, 1)} €/ft²)` : ''} · {fmt(calc.totalHours, 1)} раб. дн. · {calc.people} чел. · ≈ {calc.weeks} нед.{calc.bottleneck ? ` (темп задаёт: ${calc.bottleneck.toLowerCase()})` : ''}</small>
        </div>
        <div className="calc-kpi">
          <span>{calc.priceM2 > 0 ? `Гонорар при цене ${fmt(calc.priceM2)} €/м² (маржа проекта ${fmt(calc.effMargin, 1)} %)` : `Рекомендуемый гонорар (маржа ${project.margin} %)`}</span>
          <strong>{eur(calc.fee)}</strong>
          <small>{calc.area ? `дизайн-проект ${eur(calc.designFee)} · ${fmt(calc.designFee / calc.area)} €/м²` : ''}{project.units === 'ft2' && calc.area ? ` (${fmt(calc.designFee / calc.area / FT2, 1)} €/ft²)` : ''}{calc.hasSuper ? ` · авторский надзор ${eur(calc.supFeeMonthly)}/мес` : ''}</small>
        </div>
        <div className="calc-kpi">
          <span>Прибыль при рекомендуемом гонораре</span>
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
                {TYPES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </label>
            <label>Площадь, {project.units === 'ft2' ? 'ft²' : 'м²'}
              <div className="calc-unit">
                <input type="number" min="0" value={project.area} onChange={(e) => upProj('area', e.target.value)} />
                <select value={project.units || 'm2'} onChange={(e) => {
                  const u = e.target.value; if (u === project.units) return
                  const a = Number(project.area) || 0
                  setProject((pr) => ({ ...pr, units: u, area: Math.round(u === 'ft2' ? a * FT2 : a / FT2) }))
                }}>
                  <option value="m2">м²</option>
                  <option value="ft2">ft²</option>
                </select>
              </div>
            </label>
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
            <p className="calc-hint" style={{ margin: '0 0 6px' }}>Срок этапа в рабочих днях для графика КП: пусто — считается автоматически из дней команды. Общий срок: {schedule.totalDays} раб. дн.</p>
            {STAGE_BASE.map((s) => (
              <div key={s.id} className="calc-stage-row">
                <label className="calc-check">
                  <input type="checkbox" checked={!!project.stages[s.id]} onChange={(e) => upProj('stages', { ...project.stages, [s.id]: e.target.checked })} />
                  {s.name}{s.id === 'super' && calc.hasSuper && <span className="calc-tag">{eur(calc.supFeeMonthly)}/мес</span>}
                </label>
                {s.id !== 'super' && project.stages[s.id] && (
                  <label className="calc-dur"><input type="number" min="0" step="1" placeholder={String(schedById[s.id]?.auto ?? '')} value={project.stageDuration?.[s.id] ?? ''} onChange={(e) => upProj('stageDuration', { ...(project.stageDuration || {}), [s.id]: e.target.value })} /><span>раб. дн.</span></label>
                )}
              </div>
            ))}
          </div>
          {project.stages.super && (
            <div className="calc-row three" style={{ marginTop: 14 }}>
              <label>Авторский надзор, месяцев стройки<input type="number" min="1" value={project.superMonths} onChange={(e) => upProj('superMonths', e.target.value)} /></label>
              <label>Авторский надзор, € в месяц (0 = из расчёта дней)<input type="number" min="0" step="50" value={project.superFeeMonthly ?? 0} onChange={(e) => upProj('superFeeMonthly', e.target.value)} /></label>
              <label>Месяцев надзора включено в стоимость проекта (для КП)<input type="number" min="0" value={project.superIncluded ?? 4} onChange={(e) => upProj('superIncluded', e.target.value)} /></label>
            </div>
          )}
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
                    <span className="calc-days-fixed">{r.pay === 'm2' ? 'за м²' : r.pay === 'project' ? 'за проект' : 'по дням'}</span>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="calc-hint">Галочка включает специалиста в проект; «− 1 +» — сколько таких специалистов работают параллельно (влияет на срок). Дни на проект и форма оплаты задаются в разделе «Команда и ставки».</p>

          <h2>Прямые расходы</h2>
          <div className="calc-row three">
            <label>Командировок, шт.<input type="number" min="0" value={project.trips} onChange={(e) => upProj('trips', e.target.value)} /></label>
            <label>Стоимость поездки, €<input type="number" min="0" value={project.tripCost} onChange={(e) => upProj('tripCost', e.target.value)} /></label>
            <label>Печать, образцы, €<input type="number" min="0" value={project.prints} onChange={(e) => upProj('prints', e.target.value)} /></label>
          </div>
          <div className="calc-row three">
            <label>Субподряд (инженерия и пр.), €<input type="number" min="0" value={project.subcontract} onChange={(e) => upProj('subcontract', e.target.value)} /></label>
            <label>Резерв на риски, %<input type="number" min="0" value={project.contingency} onChange={(e) => upProj('contingency', e.target.value)} /></label>
            <label>Целевая маржа, %<input type="number" min="0" max="90" value={project.margin} onChange={(e) => upProj('margin', e.target.value)} disabled={Number(project.priceM2) > 0} /></label>
          </div>
          <div className="calc-row two">
            <label>Цена для клиента, €/м² — вручную (0 = по марже)<input type="number" min="0" step="5" value={project.priceM2 ?? 0} onChange={(e) => upProj('priceM2', e.target.value)} /></label>
            <div className="calc-role-rate"><span>Гонорар за дизайн-проект при этой цене</span><strong>{Number(project.priceM2) > 0 ? `${eur(calc.designFee)} · маржа ${fmt(calc.effMargin, 1)} %` : `— (по марже ${project.margin} %: ${eur(calc.designFee)})`}</strong></div>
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
          </div>
          <p className="calc-hint">Эти поля идут только в PDF коммерческого предложения: обложка, письмо, график, стоимость и график платежей формируются из расчёта автоматически.</p>
        </section>

        {/* ───── team ───── */}
        <section className="calc-card">
          <h2>Команда и ставки</h2>
          <p className="calc-hint" style={{ marginTop: 0 }}>Выберите форму оплаты для каждого специалиста: <b>по дням</b> — оклад в месяц и дни на проект (гонорар = оклад ÷ 20 рабочих дней × дни); <b>за м²</b> — цена за м² и количество метров; <b>за проект</b> — фиксированный гонорар. Накладные: {fmt(calc.overheadPerHour)} € на рабочий день.</p>
          <div className="calc-roles">
            {roles.map((r, i) => {
              const pay = r.pay || 'hour'
              return (
                <div key={r.id} className="calc-role">
                  <input className="calc-role-name" value={r.name} onChange={(e) => upRole(i, 'name', e.target.value)} />
                  <select value={pay} onChange={(e) => upRole(i, 'pay', e.target.value)}>
                    <option value="hour">по дням</option>
                    <option value="m2">за м²</option>
                    <option value="project">за проект</option>
                  </select>
                  {pay === 'hour' && (
                    <>
                      <label>Оклад, €/мес<input type="number" min="0" value={r.salary} onChange={(e) => upRole(i, 'salary', e.target.value)} /></label>
                      <label>Дней на проект<input type="number" min="0" step="0.5" value={project.team?.[r.id]?.days ?? ''} onChange={(e) => upProj('team', { ...(project.team || {}), [r.id]: { ...(project.team?.[r.id] || { on: true, n: 1 }), days: e.target.value } })} /></label>
                      <div className="calc-role-rate"><span>Гонорар за проект · {fmt(calc.rate[r.id])} €/день × {fmt(Number(project.team?.[r.id]?.days) || 0, 1)} дн.</span><strong>{eur((Number(project.team?.[r.id]?.days) || 0) * calc.rate[r.id])}</strong></div>
                    </>
                  )}
                  {pay === 'm2' && (
                    <>
                      <label>Цена, €/м²<input type="number" min="0" step="0.5" value={r.m2rate ?? 0} onChange={(e) => upRole(i, 'm2rate', e.target.value)} /></label>
                      <label>Метров, м²<input type="number" min="0" placeholder={String(Math.round(calc.area))} value={r.m2area ?? ''} onChange={(e) => upRole(i, 'm2area', e.target.value)} /></label>
<label>Дней на проект (для графика)<input type="number" min="0" step="0.5" value={project.team?.[r.id]?.days ?? ''} onChange={(e) => upProj('team', { ...(project.team || {}), [r.id]: { ...(project.team?.[r.id] || { on: true, n: 1 }), days: e.target.value } })} /></label>
                      <div className="calc-role-rate"><span>Гонорар</span><strong>{eur(Number(r.m2rate || 0) * (Number(r.m2area) > 0 ? Number(r.m2area) : calc.area))}</strong></div>
                    </>
                  )}
                  {pay === 'project' && (
                    <>
                      <label>Гонорар за проект, €<input type="number" min="0" step="50" value={r.projectFee ?? 0} onChange={(e) => upRole(i, 'projectFee', e.target.value)} /></label>
                      <div />
<label>Дней на проект (для графика)<input type="number" min="0" step="0.5" value={project.team?.[r.id]?.days ?? ''} onChange={(e) => upProj('team', { ...(project.team || {}), [r.id]: { ...(project.team?.[r.id] || { on: true, n: 1 }), days: e.target.value } })} /></label>
                      <div className="calc-role-rate"><span>Гонорар</span><strong>{eur(Number(r.projectFee || 0))}</strong></div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </div>


      <div className="calc-grid">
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
              <tr><td>На рабочий день команды</td><td className="num">{fmt(calc.overheadPerHour, 1)} €</td></tr>
            </tbody>
          </table>
          <p className="calc-hint">Накладные распределяются на все рабочие дни команды ({fmt(roles.length * WORKDAYS)} дн./мес, по 20 на специалиста).</p>
        </section>

        {/* ───── breakdown ───── */}
        <section className="calc-card">
          <h2>Структура себестоимости</h2>
          <div className="calc-scroll"><table className="calc-table">
            <thead><tr><th>Этап</th><th>Раб. дни</th><th>Труд</th><th>Накладные</th><th>Итого</th></tr></thead>
            <tbody>
              {calc.stages.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}{s.id === 'super' && <div className="calc-sub">в месяц стройки ({calc.supMonths} мес.): {eur(calc.supCostMonthly)} себестоимость · {eur(calc.supFeeMonthly)} {Number(project.superFeeMonthly) > 0 ? 'вручную' : 'с маржой'}</div>}</td>
                  <td>{fmt(s.hours, 1)}</td><td>{eur(s.labor)}</td><td>{eur(s.overhead)}</td><td>{eur(s.labor + s.overhead)}</td>
                </tr>
              ))}
              <tr><td>Прямые расходы</td><td></td><td></td><td></td><td>{eur(calc.direct)}</td></tr>
              <tr><td>Резерв {project.contingency} %</td><td></td><td></td><td></td><td>{eur(calc.contingency)}</td></tr>
              <tr className="total"><td>Себестоимость</td><td>{fmt(calc.totalHours, 1)}</td><td>{eur(calc.labor)}</td><td>{eur(calc.over)}</td><td>{eur(calc.cost)}</td></tr>
            </tbody>
          </table></div>
          <h2>Загрузка по ролям</h2>
          <div className="calc-scroll"><table className="calc-table">
            <thead><tr><th>Роль</th><th>Чел.</th><th>Ставка</th><th>Раб. дни</th><th>Стоимость</th></tr></thead>
            <tbody>
              {calc.hoursByRole.filter((r) => r.hours > 0 || r.cost > 0).map((r) => (
                <tr key={r.id}><td>{r.name}</td><td>{r.n}</td><td>{r.pay === 'm2' ? `${fmt(r.m2rate, 1)} €/м²` : r.pay === 'project' ? `${fmt(r.projectFee)} €/проект` : `${fmt(r.rate)} €/день`}</td><td>{calc.fixedPay(r) ? '—' : fmt(r.hours, 1)}</td><td>{eur(r.cost)}</td></tr>
              ))}
            </tbody>
          </table></div>
        </section>
      </div>

      <footer className="calc-foot">Все значения сохраняются в этом браузере. Страница закрыта от индексации.</footer>
    </main>
  )
}
