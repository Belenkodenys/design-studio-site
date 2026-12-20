'use client'

// Print-only sheet: the commercial-offer basis (client-facing prices) plus an
// internal cost page. Shown only while the page is printed in "proposal" mode.
const fmt = (n, d = 0) => (Number.isFinite(Number(n)) ? Number(n) : 0).toLocaleString('ru-RU', { maximumFractionDigits: d, minimumFractionDigits: d })
const eur = (n) => `${fmt(n)} €`

export default function ProposalSheet({ P, project, calc, typeName }) {
  const margin = Math.min(Number(project.margin), 90) / 100
  const k = 1 / (1 - margin) // cost → price
  const stageBase = calc.stages.reduce((a, s) => a + s.labor + s.overhead, 0)
  // direct costs and contingency are spread over the stages in proportion to their size
  const spread = (v) => (stageBase ? v / stageBase : 0)
  const extra = calc.direct + calc.contingency
  const priceOf = (s) => (s.labor + s.overhead) * (1 + spread(extra)) * k
  const total = calc.fee
  const date = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
  const name = project.name || (P.id === 'horeca' ? 'Проект HoReCa' : 'Жилой интерьер')
  const area = Number(project.area) || 0

  return (
    <section className="calc-pdf" aria-hidden="true">
      {/* ───── page 1: offer basis ───── */}
      <div className="pdf-page">
        <header className="pdf-head">
          <div className="pdf-logo">BELENKO</div>
          <div className="pdf-meta">Belenko Design S.L. · Barcelona · belenko.design<br />{date}</div>
        </header>
        <h1>Коммерческое предложение — основа</h1>
        <p className="pdf-sub">{name}{typeName ? ` · ${typeName.toLowerCase()}` : ''}{area ? ` · ${fmt(area)} м²` : ''}</p>

        <table className="pdf-table">
          <thead><tr><th>Этап работ</th><th>Срок, ч</th><th>Стоимость</th><th>€/м²</th></tr></thead>
          <tbody>
            {calc.stages.map((s) => (
              <tr key={s.id}><td>{s.name}</td><td>{fmt(s.hours)}</td><td>{eur(priceOf(s))}</td><td>{area ? fmt(priceOf(s) / area) : '—'}</td></tr>
            ))}
            <tr className="total"><td>Итого</td><td>{fmt(calc.totalHours)}</td><td>{eur(total)}</td><td>{area ? fmt(total / area) : '—'}</td></tr>
          </tbody>
        </table>

        <div className="pdf-kpis">
          <div><span>Стоимость проектирования</span><strong>{eur(total)}</strong></div>
          <div><span>За м²</span><strong>{area ? `${fmt(total / area)} €` : '—'}</strong></div>
          <div><span>Ориентировочный срок</span><strong>≈ {calc.weeks} нед.</strong></div>
          <div><span>Команда</span><strong>{calc.people} чел.</strong></div>
        </div>

        <h2>Состав команды</h2>
        <table className="pdf-table small">
          <tbody>
            {calc.hoursByRole.filter((r) => r.hours > 0 || r.cost > 0).map((r) => (
              <tr key={r.id}><td>{r.name}</td><td>{r.n} чел.</td><td>{fmt(r.hours)} ч</td></tr>
            ))}
          </tbody>
        </table>
        <p className="pdf-note">Стоимость включает командировки ({project.trips} × {eur(project.tripCost)}), печать и образцы, резерв {project.contingency} %. Цены без НДС. Предложение действительно 30 дней.</p>
      </div>

      {/* ───── page 2: internal cost ───── */}
      <div className="pdf-page pdf-internal">
        <header className="pdf-head"><div className="pdf-logo">BELENKO</div><div className="pdf-meta">Внутренний расчёт · не для клиента · {date}</div></header>
        <h1>Себестоимость и маржа</h1>
        <p className="pdf-sub">{name} · маржа {project.margin} % · прибыль {eur(calc.profit)} ({fmt(calc.profitPct, 1)} %)</p>
        <table className="pdf-table">
          <thead><tr><th>Этап</th><th>Часы</th><th>Труд</th><th>Накладные</th><th>Себестоимость</th><th>Цена</th></tr></thead>
          <tbody>
            {calc.stages.map((s) => (
              <tr key={s.id}><td>{s.name}</td><td>{fmt(s.hours)}</td><td>{eur(s.labor)}</td><td>{eur(s.overhead)}</td><td>{eur(s.labor + s.overhead)}</td><td>{eur(priceOf(s))}</td></tr>
            ))}
            <tr><td>Прямые расходы</td><td></td><td></td><td></td><td>{eur(calc.direct)}</td><td></td></tr>
            <tr><td>Резерв {project.contingency} %</td><td></td><td></td><td></td><td>{eur(calc.contingency)}</td><td></td></tr>
            <tr className="total"><td>Итого</td><td>{fmt(calc.totalHours)}</td><td>{eur(calc.labor)}</td><td>{eur(calc.over)}</td><td>{eur(calc.cost)}</td><td>{eur(total)}</td></tr>
          </tbody>
        </table>
        <h2>Загрузка и ставки</h2>
        <table className="pdf-table small">
          <thead><tr><th>Роль</th><th>Чел.</th><th>Ставка</th><th>Часы</th><th>Стоимость</th></tr></thead>
          <tbody>
            {calc.hoursByRole.filter((r) => r.hours > 0 || r.cost > 0).map((r) => (
              <tr key={r.id}><td>{r.name}</td><td>{r.n}</td><td>{r.pay === 'm2' ? `${fmt(r.m2rate, 1)} €/м²` : `${fmt(r.rate, 1)} €/ч`}</td><td>{fmt(r.hours)}</td><td>{eur(r.cost)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
