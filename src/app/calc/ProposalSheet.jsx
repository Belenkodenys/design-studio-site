// Client-facing commercial proposal (English), printed to PDF from the
// calculator. Structure follows the studio's proposal template: cover,
// contents, studio profile, workflow, letter, scope, schedule, fees, payment
// schedule, author supervision, contacts. All figures come from `calc`.

const STUDIO = {
  name: 'BELENKO',
  tagline: 'Architecture and interior design studio',
  legal: 'Belenko Design S.L.',
  address: 'Barcelona, Spain',
  email: 'office@belenko.design',
  phone: '+34 671 825 489',
  site: 'belenko.design',
  founded: 2000,
  projects: 250,
  countries: 11,
  team: 18,
  awards: ['Restaurant & Bar Design Awards', 'Kyoto Global Design Awards', 'FoodInSpace Awards', 'Mix Awards North'],
}

const ROLE_EN = { cd: 'Creative director', sa: 'Senior architect', ar: 'Architect', id: 'Interior designer', '3d': '3D visualiser', pm: 'Project manager', ff: 'FF&E specialist', gd: 'Graphic designer' }

const WORKFLOW = [
  ['Initial stage', 'Brief, site information and this commercial proposal.'],
  ['Agreement', 'Contract, schedule and payment terms are agreed and signed.'],
  ['Kick-off', 'Team assignment, survey and the first working session with the client.'],
  ['Concept', 'Planning, concept narrative, materials and 3D visualisations.'],
  ['Documentation', 'Design development and construction documentation.'],
  ['FF&E', 'Specification, budget approval and procurement of furniture, lighting and decor.'],
  ['Construction', 'Author supervision on site until the opening.'],
]

export default function ProposalSheet({ P, project, calc, roles, base = '' }) {
  const photo = (src, w = 1400) => `${base}/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=72`
  const usd = project.currency === 'USD'
  const fx = usd ? Number(project.fx) || 1 : 1
  const cur = usd ? '$' : '€'
  const NNBSP = '\u202F', NBSP = '\u00A0'
  const group = (v, d = 0) => Number(v || 0).toLocaleString('en-US', { maximumFractionDigits: d }).replace(/,/g, NNBSP)
  const money = (v) => `${cur}${NBSP}${group(v * fx)}`
  const num = (v, d = 0) => group(v, d)
  const m2 = (v) => `${num(v)}${NBSP}m²`
  const ft = (v) => `${num(v)}${NBSP}ft²`

  const margin = Math.min(Number(project.margin), 90) / 100
  const k = 1 / (1 - margin)
  const stageBase = calc.stages.reduce((a, s) => a + s.labor + s.overhead, 0)
  const extra = calc.direct + calc.contingency
  const priceOf = (s) => (s.labor + s.overhead) * (1 + (stageBase ? extra / stageBase : 0)) * k

  const area = Number(project.area) || 0
  const ft2 = Math.round(area * 10.7639)
  const typeEn = P.typesEn?.[project.type] || 'Project'
  const name = project.name || `${typeEn} project`
  const today = new Date()
  const fmtDate = (d) => d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const start = project.startDate ? new Date(project.startDate) : new Date(today.getTime() + 14 * 86400000)
  const startText = start.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  const designStages = calc.stages.filter((s) => s.id !== 'super')
  const superStage = calc.stages.find((s) => s.id === 'super')
  const designFee = designStages.reduce((a, s) => a + priceOf(s), 0)
  const superFee = superStage ? priceOf(superStage) : 0
  const superMonths = Math.max(1, Number(project.superMonths) || 6)
  const superMonthly = superFee / superMonths

  // schedule: working days per stage = the slowest role on that stage (headcount, 70 % focus on one project)
  const team = project.team || {}
  const dayCap = (r) => (Number(r.billable) / 21.7) * 0.7 * Math.max(1, Number(team[r.id]?.n) || 1)
  const days = (stage) => {
    let d = 0
    for (const r of roles) {
      if (team[r.id]?.on === false) continue
      const h = Number(calc.stageHours?.[stage.id]?.[r.id] || 0)
      if (h) d = Math.max(d, h / dayCap(r))
    }
    return Math.max(1, Math.ceil(d))
  }
  const sched = designStages.map((st) => ({ ...st, days: days(st) }))
  const totalDays = sched.reduce((a, st) => a + st.days, 0)

  // payment schedule: first stage 100 % in advance, the rest 50 / 50
  const payments = []
  sched.forEach((st, i) => {
    const pr = priceOf(st)
    if (i === 0) payments.push({ label: `Advance payment before the start of the ${st.en.toLowerCase()} stage`, amount: pr })
    else {
      payments.push({ label: `${st.en} — advance payment 50 %`, amount: pr / 2 })
      payments.push({ label: `${st.en} — completion payment upon delivery 50 %`, amount: pr / 2 })
    }
  })


  const Logo = ({ white, className = '' }) => (
    <img className={`pp-logo ${className}`} src={base + (white ? '/calc/belenko-logo-white.png' : '/calc/belenko-logo-dark.png')} alt={STUDIO.name} />
  )
  const Foot = ({ n, title }) => (
    <footer className="pp-foot"><span className="pp-run">{title || STUDIO.tagline}</span><span className="pp-folio">{n}</span></footer>
  )
  const Head = () => (
    <header className="pp-head"><Logo className="head" /><span>{STUDIO.tagline.toUpperCase()}</span></header>
  )

  let pn = 0
  return (
    <section className="calc-pdf pp" aria-hidden="true">
      {/* ─── cover ─── */}
      <div className="pp-page pp-cover">
        <img className="pp-cover-img" src={photo(P.cover, 1920)} alt="" />
        <div className="pp-cover-top"><Logo white className="big" /><div>{STUDIO.tagline}</div></div>
        <div className="pp-cover-mid">
          <div className="pp-eyebrow">Commercial proposal for:</div>
          <h1>{name}</h1>
        </div>
        <div className="pp-cover-bottom">
          <div>Commercial proposal for interior design project for {typeEn.toLowerCase()}</div>
          <div className="pp-cover-area">{m2(area)} · {ft(ft2)}</div>
          <div className="pp-cover-row"><span>{project.address}</span><span>Date of issue: {fmtDate(today)}</span></div>
        </div>
      </div>

      {/* ─── contents ─── */}
      <div className="pp-page">
        <h1 className="pp-h1">Content</h1>
        <ol className="pp-toc">
          {['Studio profile', 'Project workflow', 'Letter', 'Scope of services', 'Project team', 'Project development schedule', 'Project fees', 'Payment schedule', 'Author supervision', 'Contacts'].map((t, i) => (
            <li key={t}><span>{t}</span><span>{i + 1}</span></li>
          ))}
        </ol>
        <img className="pp-half-img" src={photo(P.cover, 1400)} alt="" />
      </div>

      {/* ─── studio profile ─── */}
      <div className="pp-page">
        <h1 className="pp-h1">Studio profile</h1>
        <p className="pp-lead">{STUDIO.name} is an architecture and interior design studio founded in {STUDIO.founded} and based in Barcelona. For {today.getFullYear() - STUDIO.founded} years we have designed restaurants, bars, hotels and private residences as complete products: concept, interior, brand, furniture and opening.</p>
        <p>We design venues that work as a business: spaces that guests remember, return to and recommend. Every project is led personally by the founder, Denys Belenko, and delivered by an in-house team of architects, interior designers, 3D visualisers, FF&E specialists and project managers.</p>
        <div className="pp-stats">
          <div><strong>{today.getFullYear() - STUDIO.founded}</strong><span>years of practice</span></div>
          <div><strong>{STUDIO.projects}</strong><span>restaurants, bars, hotels and residences</span></div>
          <div><strong>{STUDIO.countries}+</strong><span>countries — Europe, the Middle East and the USA</span></div>
          <div><strong>{STUDIO.team}</strong><span>in-house team in Barcelona</span></div>
        </div>
        <h2 className="pp-h2">Awards</h2>
        <p>{STUDIO.awards.join(' · ')}</p>
        <Foot n={++pn} title="Studio profile" />
      </div>

      {/* ─── workflow ─── */}
      <div className="pp-page">
        <h1 className="pp-h1">Project workflow</h1>
        <ol className="pp-flow">
          {WORKFLOW.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
        </ol>
        <Foot n={++pn} title="Project workflow" />
      </div>

      {/* ─── letter ─── */}
      <div className="pp-page">
        <div className="pp-letter">
          <p>Dear {project.client || 'Client'},</p>
          <p>{name} is an opportunity we are excited about. The enclosed proposal sets out a complete scope of work for the interior design of a {m2(area)} {typeEn.toLowerCase()}{project.address ? ` at ${project.address}` : ''}, together with the project team, schedule, fees and payment terms.</p>
          <p>Our approach is to design the venue as a product: a space that supports the concept, the operation and the economics of the business, and that guests feel from the first second. Every stage below is handled by a dedicated team and delivered as a complete, approved package.</p>
          <p>We are ready to start on {startText} and would be glad to discuss any adjustments to the scope at your convenience.</p>
          <p>Yours sincerely,<br />Denys Belenko<br /><span className="pp-muted">Founder and Creative Director, {STUDIO.name}</span></p>
        </div>
        <Foot n={++pn} title="Letter" />
      </div>

      {/* ─── scope ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"1\u2003Scope of services"}</h1>
        <div className="pp-scope">
          {calc.stages.map((s, i) => {
            const sc = P.scope?.[s.id]
            return (
              <div key={s.id} className="pp-scope-block">
                <h3>1.{i + 1}{'\u2002'}{sc?.en || s.name}</h3>
                <ul>{(sc?.items || []).map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            )
          })}
        </div>
        <p className="pp-note">Under this scope {STUDIO.name} acts as the designer of the project and coordinates with the consultants and contractors appointed by the client.</p>
        <Foot n={++pn} title="Scope of services" />
      </div>

      {/* ─── team & hours ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"2\u2003Project team"}</h1>
        <p className="pp-intro">The project is delivered by a dedicated team of {calc.people} specialists. Total working time of the team: {num(calc.totalHours)} hours.</p>
        <div className="pp-two">
        <div>
        <div className="pp-sub">2.1 Specialists involved</div>
        <table className="pp-table">
          <tbody>
            {calc.hoursByRole.filter((r) => r.hours > 0 || r.cost > 0).map((r) => (
              <tr key={r.id}><td>{ROLE_EN[r.id] || r.name}</td><td className="pp-num">{r.n}</td><td className="pp-unit">{r.n === 1 ? 'specialist' : 'specialists'}</td></tr>
            ))}
            <tr className="pp-total"><td>Project team</td><td className="pp-num">{calc.people}</td><td className="pp-unit">specialists</td></tr>
          </tbody>
        </table>
        </div>
        <div>
        <div className="pp-sub">2.2 Working hours by stage</div>
        <table className="pp-table">
          <tbody>
            {calc.stages.map((s, i) => (
              <tr key={s.id}><td>{s.en}</td><td className="pp-num">{num(s.hours)}</td><td className="pp-unit">hours</td></tr>
            ))}
            <tr className="pp-total"><td>Total working hours</td><td className="pp-num">{num(calc.totalHours)}</td><td className="pp-unit">hours</td></tr>
          </tbody>
        </table>
        </div>
        </div>
        <p className="pp-note"><b>Note:</b> stages are carried out partly in parallel; the calendar schedule is agreed with the client before the start of work.</p>
        <Foot n={++pn} title="Project team" />
      </div>

      {/* ─── schedule ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"3\u2003Project development schedule"}</h1>
        <div className="pp-sub">Start of the project: {startText}*</div>
        <p className="pp-note" style={{ marginTop: 0 }}>* The starting date is valid for two weeks after the date of this proposal.</p>
        <table className="pp-table">
          <tbody>
            {sched.map((st, i) => (
              <tr key={st.id}><td className="pp-idx">3.{i + 1}</td><td>{st.en}</td><td className="pp-num">{st.days}</td><td className="pp-unit">working days</td></tr>
            ))}
            <tr className="pp-total"><td></td><td>Total lead time of the design project</td><td className="pp-num">{totalDays}</td><td className="pp-unit">working days</td></tr>
          </tbody>
        </table>
        <p className="pp-note"><b>Note:</b> after each stage is completed, the time for client adjustments is agreed separately. Time required for revisions, approvals and permits is not included. Stages are carried out partly in parallel; the overall calendar schedule is agreed with the client.</p>
        <Foot n={++pn} title="Project development schedule" />
      </div>

      {/* ─── fees ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"4\u2003Project fees"}</h1>
        <p className="pp-intro">The cost of the design project for the {typeEn.toLowerCase()} is calculated as follows:</p>
        <div className="pp-sub">4.1 Interior design project — {m2(area)} ({ft(ft2)})</div>
        <table className="pp-table">
          <tbody>
            <tr><td className="pp-idx"></td><td>Design project, stages 1.1–1.{designStages.length} ({designStages.map((s) => s.en.toLowerCase()).join(', ')})</td><td className="pp-num">{money(designFee)}</td></tr>
            <tr><td className="pp-idx"></td><td>Cost per m²</td><td className="pp-num">{money(area ? designFee / area : 0)}</td></tr>
            <tr><td className="pp-idx"></td><td>Cost per ft²</td><td className="pp-num">{money(ft2 ? designFee / ft2 : 0)}</td></tr>
            <tr className="pp-total"><td></td><td>Total cost of the design project</td><td className="pp-num">{money(designFee)}</td></tr>
          </tbody>
        </table>
        {superStage && (
          <>
            <div className="pp-sub">4.2 Author supervision during construction</div>
            <table className="pp-table"><tbody>
              <tr><td className="pp-idx"></td><td>Author supervision fee, per month of construction</td><td className="pp-num">{money(superMonthly)}</td></tr>
              <tr><td className="pp-idx"></td><td>Estimated duration of construction</td><td className="pp-num">{superMonths} months</td></tr>
            </tbody></table>
          </>
        )}
        <p className="pp-note"><b>Note:</b> the fee does not include the cost of construction, materials, furniture and equipment, local permits and city submittals, measured survey / 3D scanning of the premises, and travel expenses (airfare and accommodation at cost). Prices are quoted {usd ? 'in US dollars' : 'in euros'} and exclude VAT. The payment schedule is given in section 5.</p>
        <Foot n={++pn} title="Project fees" />
      </div>

      {/* ─── payment ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"5\u2003Payment schedule"}</h1>
        <div className="pp-sub">5.1 Interior design fees — {money(designFee)}</div>
        <table className="pp-table">
          <tbody>
            {payments.map((pm, i) => <tr key={i}><td className="pp-idx"></td><td>{pm.label}</td><td className="pp-num">{money(pm.amount)}</td></tr>)}
            <tr className="pp-total"><td></td><td>Total</td><td className="pp-num">{money(designFee)}</td></tr>
          </tbody>
        </table>
        {superStage && <p className="pp-note">5.2 Author supervision is invoiced monthly from the start of construction works: {money(superMonthly)} per month.</p>}
        <p className="pp-note">Payments are due within 5 banking days of the invoice. Each stage starts after the corresponding advance payment is received.</p>
        <Foot n={++pn} title="Payment schedule" />
      </div>

      {/* ─── supervision ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"6\u2003Author supervision"}</h1>
        <p className="pp-intro">From the start of construction {STUDIO.name} will:</p>
        <ul className="pp-list">
          <li>review contractor material and technical submittals and shop drawings;</li>
          <li>review prototypes, samples and mock-ups provided by contractors and suppliers;</li>
          <li>liaise with the other consultants and respond to queries so that the approved design intent is achieved;</li>
          <li>adjust the design documents where constructability issues are raised on site;</li>
          <li>carry out site inspections at the key stages and check the quality and detail of the works;</li>
          <li>assist the procurement: follow the manufacturing of custom items, approve shop drawings, coordinate delivery and oversee installation;</li>
          <li>carry out the final walk-through and styling before the opening.</li>
        </ul>
        {superStage
          ? <div className="pp-sub">Author supervision fee: {money(superMonthly)} per month</div>
          : <div className="pp-sub">Author supervision is not included in this proposal and can be quoted separately.</div>}
        <p className="pp-note">The author supervision fee is not included in the design project fee and is billed monthly after the start of construction works. Travel expenses are not included and are invoiced at cost (airfare, accommodation and local transport).</p>
        <Foot n={++pn} title="Author supervision" />
      </div>

      {/* ─── contacts ─── */}
      <div className="pp-page pp-contacts">
        <h1 className="pp-h1">Get in touch with us</h1>
        <div className="pp-contact-grid">
          <div><span>Barcelona</span><b>{STUDIO.legal}</b>{STUDIO.address}<br />{STUDIO.phone}</div>
          <div><span>General inquiries</span>{STUDIO.email}<br />{STUDIO.site}</div>
          <div><span>Follow us</span>instagram.com/belenko<br />pinterest.com/belenkodesign</div>
        </div>
        <Logo className="big pp-contact-logo" />
        <Foot n={++pn} title="Contacts" />
      </div>
    </section>
  )
}
