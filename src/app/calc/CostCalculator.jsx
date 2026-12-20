'use client'

import { useEffect, useMemo, useState } from 'react'

// ───────────────────────── defaults ─────────────────────────
const DEFAULT_ROLES = [
  { id: 'cd', name: 'Креативный директор', salary: 6000, ss: 30, billable: 80 },
  { id: 'sa', name: 'Старший архитектор', salary: 3200, ss: 30, billable: 130 },
  { id: 'ar', name: 'Архитектор', salary: 2300, ss: 30, billable: 140 },
  { id: 'id', name: 'Дизайнер интерьера', salary: 2200, ss: 30, billable: 140 },
  { id: '3d', name: '3D-визуализатор', salary: 2000, ss: 30, billable: 140 },
  { id: 'pm', name: 'Проект-менеджер', salary: 2600, ss: 30, billable: 120 },
  { id: 'ff', name: 'FF&E-специалист', salary: 2100, ss: 30, billable: 140 },
]

const DEFAULT_OVERHEAD = [
  { id: 'rent', name: 'Аренда офиса и коммунальные', amount: 2500 },
  { id: 'soft', name: 'Софт и лицензии (Autodesk, Adobe, рендер)', amount: 900 },
  { id: 'acc', name: 'Бухгалтерия, юристы, банк', amount: 600 },
  { id: 'mkt', name: 'Маркетинг, сайт, PR', amount: 1200 },
  { id: 'adm', name: 'Администрация и прочее', amount: 1000 },
]

// hours per role for a 100 m² restaurant of normal complexity
const STAGE_BASE = [
  { id: 'concept', name: 'Концепция', hours: { cd: 14, sa: 20, ar: 10, id: 36, '3d': 44, pm: 10, ff: 0 } },
  { id: 'design', name: 'Дизайн-проект', hours: { cd: 8, sa: 24, ar: 70, id: 46, '3d': 36, pm: 14, ff: 6 } },
  { id: 'working', name: 'Рабочая документация', hours: { cd: 2, sa: 24, ar: 120, id: 20, '3d': 0, pm: 12, ff: 0 } },
  { id: 'ffe', name: 'FF&E: спецификации и закупка', hours: { cd: 4, sa: 4, ar: 10, id: 24, '3d': 0, pm: 14, ff: 70 } },
  { id: 'brand', name: 'Брендинг и гостевой опыт', hours: { cd: 10, sa: 0, ar: 0, id: 48, '3d': 8, pm: 6, ff: 0 } },
  { id: 'super', name: 'Авторский надзор', hours: { cd: 10, sa: 16, ar: 36, id: 10, '3d': 0, pm: 24, ff: 8 } },
]

const TYPES = [
  { id: 'restaurant', name: 'Ресторан', k: 1.0 },
  { id: 'bar', name: 'Бар / лаунж', k: 0.95 },
  { id: 'cafe', name: 'Кафе / кофейня', k: 0.8 },
  { id: 'hotel', name: 'Отель (общественные зоны + номера)', k: 1.35 },
  { id: 'beach', name: 'Пляжный клуб / терраса', k: 0.9 },
  { id: 'other', name: 'Другое', k: 1.0 },
]

const DEFAULT_PROJECT = {
  name: '',
  type: 'restaurant',
  area: 300,
  complexity: 1.0,
  stages: Object.fromEntries(STAGE_BASE.map((s) => [s.id, s.id !== 'brand'])),
  trips: 3,
  tripCost: 1200,
  prints: 800,
  subcontract: 0,
  contingency: 10,
  margin: 35,
  clientFee: 0,
}

const STORAGE = 'belenko-calc-v2'
const fmt = (n, d = 0) => (Number.isFinite(n) ? n : 0).toLocaleString('ru-RU', { maximumFractionDigits: d, minimumFractionDigits: d })
const eur = (n) => `${fmt(n)} €`

// hours scale sub-linearly with area: doubling the area ≈ +70 % hours
function autoHours(area, typeK, complexity) {
  const scale = Math.pow(Math.max(area, 30) / 100, 0.75) * typeK * complexity
  const out = {}
  for (const s of STAGE_BASE) {
    out[s.id] = {}
    for (const r of Object.keys(s.hours)) out[s.id][r] = Math.round(s.hours[r] * scale)
  }
  return out
}

export default function CostCalculator() {
  const [roles, setRoles] = useState(DEFAULT_ROLES)
  const [overhead, setOverhead] = useState(DEFAULT_OVERHEAD)
  const [project, setProject] = useState(DEFAULT_PROJECT)
  const [hours, setHours] = useState(() => autoHours(DEFAULT_PROJECT.area, 1, 1))
  const [loaded, setLoaded] = useState(false)

  // restore / persist
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE)
      if (raw) {
        const d = JSON.parse(raw)
        if (d.roles) setRoles(d.roles)
        if (d.overhead) setOverhead(d.overhead)
        if (d.project) setProject({ ...DEFAULT_PROJECT, ...d.project })
        if (d.hours) setHours(d.hours)
      }
    } catch {}
    setLoaded(true)
  }, [])
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem(STORAGE, JSON.stringify({ roles, overhead, project, hours })) } catch {}
  }, [roles, overhead, project, hours, loaded])

  const typeK = TYPES.find((t) => t.id === project.type)?.k ?? 1
  const regenerate = () => setHours(autoHours(Number(project.area) || 0, typeK, Number(project.complexity) || 1))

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

    const stages = STAGE_BASE.filter((s) => project.stages[s.id]).map((s) => {
      let h = 0, labor = 0
      for (const r of roles) {
        const v = Number(hours[s.id]?.[r.id] || 0)
        h += v
        labor += v * rate[r.id]
      }
      return { id: s.id, name: s.name, hours: h, labor, overhead: h * overheadPerHour }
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
    const hoursByRole = roles.map((r) => ({
      ...r,
      rate: rate[r.id],
      hours: stages.reduce((a, s) => a + Number(hours[s.id]?.[r.id] || 0), 0),
    }))
    const clientFee = Number(project.clientFee) || 0
    const profit = clientFee ? clientFee - cost : fee - cost
    const profitPct = clientFee ? (profit / clientFee) * 100 : Number(project.margin)
    const weeks = teamBillable ? Math.ceil((totalHours / (teamBillable / 4.33)) * 2.2) : 0 // team never works on one project only
    return { rate, overheadMonthly, overheadPerHour, stages, totalHours, labor, over, direct, contingency, cost, fee, area, hoursByRole, profit, profitPct, weeks }
  }, [roles, overhead, project, hours])

  // ─────────── helpers ───────────
  const upRole = (i, k, v) => setRoles((rs) => rs.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const upOver = (i, k, v) => setOverhead((os) => os.map((o, j) => (j === i ? { ...o, [k]: v } : o)))
  const upProj = (k, v) => setProject((p) => ({ ...p, [k]: v }))
  const upHours = (s, r, v) => setHours((h) => ({ ...h, [s]: { ...(h[s] || {}), [r]: v } }))
  const reset = () => {
    if (!confirm('Сбросить все значения к настройкам по умолчанию?')) return
    setRoles(DEFAULT_ROLES); setOverhead(DEFAULT_OVERHEAD); setProject(DEFAULT_PROJECT)
    setHours(autoHours(DEFAULT_PROJECT.area, 1, 1))
  }
  const logout = async () => { await fetch('/api/calc/login', { method: 'DELETE' }); location.reload() }

  return (
    <main className="calc">
      <header className="calc-head">
        <div>
          <div className="calc-brand">BELENKO · внутренний инструмент</div>
          <h1>Себестоимость проектирования</h1>
        </div>
        <div className="calc-actions">
          <button type="button" onClick={() => window.print()}>Печать / PDF</button>
          <button type="button" onClick={reset}>Сбросить</button>
          <button type="button" onClick={logout} className="ghost">Выйти</button>
        </div>
      </header>

      {/* ───── results ───── */}
      <section className="calc-results">
        <div className="calc-kpi main">
          <span>Себестоимость проекта</span>
          <strong>{eur(calc.cost)}</strong>
          <small>{calc.area ? `${fmt(calc.cost / calc.area)} €/м²` : ''} · {fmt(calc.totalHours)} ч · ≈ {calc.weeks} нед.</small>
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
            <label>Название<input value={project.name} onChange={(e) => upProj('name', e.target.value)} placeholder="Например, Steakhouse Kyiv" /></label>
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
          <button type="button" className="calc-auto" onClick={regenerate}>Пересчитать часы по площади и типу</button>
          <p className="calc-hint">Часы считаются от базы «ресторан 100 м²» с коэффициентом площади (степень 0.75), типа и сложности. После этого их можно править вручную в таблице ниже.</p>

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
            <thead><tr><th>Роль</th><th>€/час</th><th>Часы</th><th>Стоимость</th></tr></thead>
            <tbody>
              {calc.hoursByRole.filter((r) => r.hours > 0).map((r) => (
                <tr key={r.id}><td>{r.name}</td><td>{fmt(r.rate, 1)}</td><td>{fmt(r.hours)}</td><td>{eur(r.hours * r.rate)}</td></tr>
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
            <thead><tr><th>Этап</th>{roles.map((r) => <th key={r.id}>{r.name}</th>)}<th>Σ</th></tr></thead>
            <tbody>
              {STAGE_BASE.map((s) => (
                <tr key={s.id} className={project.stages[s.id] ? '' : 'off'}>
                  <td>{s.name}</td>
                  {roles.map((r) => (
                    <td key={r.id}><input type="number" min="0" value={hours[s.id]?.[r.id] ?? 0} onChange={(e) => upHours(s.id, r.id, e.target.value)} /></td>
                  ))}
                  <td>{fmt(roles.reduce((a, r) => a + Number(hours[s.id]?.[r.id] || 0), 0))}</td>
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
          <p className="calc-hint">Ставка = оклад × (1 + налоги работодателя) ÷ оплачиваемые часы в месяц. Накладные добавляются отдельно: {fmt(calc.overheadPerHour, 1)} €/час.</p>
          <div className="calc-scroll">
            <table className="calc-table edit">
              <thead><tr><th>Роль</th><th>Оклад gross, €/мес</th><th>Налоги, %</th><th>Billable ч/мес</th><th>€/час</th></tr></thead>
              <tbody>
                {roles.map((r, i) => (
                  <tr key={r.id}>
                    <td><input value={r.name} onChange={(e) => upRole(i, 'name', e.target.value)} /></td>
                    <td><input type="number" min="0" value={r.salary} onChange={(e) => upRole(i, 'salary', e.target.value)} /></td>
                    <td><input type="number" min="0" value={r.ss} onChange={(e) => upRole(i, 'ss', e.target.value)} /></td>
                    <td><input type="number" min="1" value={r.billable} onChange={(e) => upRole(i, 'billable', e.target.value)} /></td>
                    <td>{fmt(calc.rate[r.id], 1)}</td>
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
