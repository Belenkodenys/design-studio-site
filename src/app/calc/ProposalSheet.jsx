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


const ROLE_RU = { cd: 'Креативный директор', sa: 'Старший архитектор', ar: 'Архитектор', id: 'Дизайнер интерьера', '3d': '3D-визуализатор', pm: 'Проект-менеджер', ff: 'FF&E-специалист', gd: 'Графический дизайнер' }

const WORKFLOW_RU = [
  ['Первый контакт', 'Бриф, информация об объекте и это коммерческое предложение.'],
  ['Договор', 'Согласование и подписание договора, графика и условий оплаты.'],
  ['Старт', 'Назначение команды, обмеры и первая рабочая встреча с клиентом.'],
  ['Концепция', 'Планировка, идея концепции, материалы и 3D-визуализации.'],
  ['Документация', 'Дизайн-проект и рабочая документация.'],
  ['FF&E', 'Спецификация, утверждение бюджета и закупка мебели, света и декора.'],
  ['Стройка', 'Авторский надзор на объекте до открытия.'],
]

const I18N = {
  en: {
    tagline: 'Architecture and interior design studio',
    proposalFor: 'Commercial proposal for:',
    coverLine: (t) => `Commercial proposal for interior design project for ${t}`,
    dateOfIssue: 'Date of issue',
    content: 'Content',
    toc: ['Studio profile', 'Project workflow', 'Letter', 'Scope of services', 'Project team', 'Project development schedule', 'Project fees', 'Payment schedule', 'Author supervision', 'Contacts'],
    profile: 'Studio profile',
    profileLead: (y) => `BELENKO is an architecture and interior design studio founded in 2000 and based in Barcelona. For ${y} years we have designed restaurants, bars, hotels and private residences as complete products: concept, interior, brand, furniture and opening.`,
    profileText: 'We design venues that work as a business: spaces that guests remember, return to and recommend. Every project is led personally by the founder, Denys Belenko, and delivered by an in-house team of architects, interior designers, 3D visualisers, FF&E specialists and project managers.',
    stats: ['years of practice', 'restaurants, bars, hotels and residences', 'countries — Europe, the Middle East and the USA', 'in-house team in Barcelona'],
    awards: 'Awards',
    workflow: 'Project workflow',
    dear: (c) => `Dear ${c || 'Client'},`,
    letter1: (name, area, type, addr) => `${name} is an opportunity we are excited about. The enclosed proposal sets out a complete scope of work for the interior design of a ${area} ${type}${addr ? ` at ${addr}` : ''}, together with the project team, schedule, fees and payment terms.`,
    letter2: 'Our approach is to design the venue as a product: a space that supports the concept, the operation and the economics of the business, and that guests feel from the first second. Every stage below is handled by a dedicated team and delivered as a complete, approved package.',
    letter3: (d) => `We are ready to start on ${d} and would be glad to discuss any adjustments to the scope at your convenience.`,
    sincerely: 'Yours sincerely,',
    founder: 'Founder and Creative Director, BELENKO',
    scope: 'Scope of services',
    scopeNote: 'Under this scope BELENKO acts as the designer of the project and coordinates with the consultants and contractors appointed by the client.',
    team: 'Project team',
    teamIntro: (n, d) => `The project is delivered by a dedicated team of ${n} specialists. Lead time of the design project: ${d} working days.`,
    daysTitle: 'Working days of the team', totalLeadShort: 'Design project, all stages', daysHint: 'Working days by stage are given in section 3.',
    specialists: 'Specialists involved', specialist: 'specialist', specialistsU: 'specialists', projectTeam: 'Project team',
    hoursByStage: 'Working hours by stage', hours: 'hours', totalHours: 'Total working hours',
    teamNote: 'stages are carried out partly in parallel; the calendar schedule is agreed with the client before the start of work.',
    schedule: 'Project development schedule',
    start: (d) => `Start of the project: ${d}*`,
    startNote: '* The starting date is valid for two weeks after the date of this proposal.',
    workingDays: 'working days', totalLead: 'Total lead time of the design project',
    scheduleNote: 'after each stage is completed, the time for client adjustments is agreed separately. Time required for revisions, approvals and permits is not included. Stages are carried out partly in parallel; the overall calendar schedule is agreed with the client.',
    fees: 'Project fees',
    feesIntro: (t) => `The cost of the design project for the ${t} is calculated as follows:`,
    feesSub: (a) => `Interior design project — ${a}`,
    designProject: (n, list) => `Design project, stages 1.1–1.${n} (${list})`,
    costPer: (u) => `Cost per ${u}`, totalDesign: 'Total cost of the design project',
    superSub: 'Author supervision during construction', superMonthly: 'Author supervision fee, per month of construction', superDuration: 'Estimated duration of construction', months: (n) => `${n} months`,
    feesNote: (cur) => `the fee does not include the cost of construction, materials, furniture and equipment, local permits and city submittals, measured survey / 3D scanning of the premises, and travel expenses (airfare and accommodation at cost). Prices are quoted in ${cur} and exclude VAT. The payment schedule is given in section 5.`,
    payment: 'Payment schedule', paymentSub: (m) => `Interior design fees — ${m}`,
    advanceFirst: (st) => `Advance payment before the start of the ${st.toLowerCase()} stage`,
    advance50: (st) => `${st} — advance payment 50 %`, completion50: (st) => `${st} — completion payment upon delivery 50 %`,
    total: 'Total',
    paymentSuper: (m) => `Author supervision is invoiced monthly from the start of construction works: ${m} per month.`,
    paymentNote: 'Payments are due within 5 banking days of the invoice. Each stage starts after the corresponding advance payment is received.',
    supervision: 'Author supervision',
    superIntro: 'From the start of construction BELENKO will:',
    superList: ['review contractor material and technical submittals and shop drawings;', 'review prototypes, samples and mock-ups provided by contractors and suppliers;', 'liaise with the other consultants and respond to queries so that the approved design intent is achieved;', 'adjust the design documents where constructability issues are raised on site;', 'carry out site inspections at the key stages and check the quality and detail of the works;', 'assist the procurement: follow the manufacturing of custom items, approve shop drawings, coordinate delivery and oversee installation;', 'carry out the final walk-through and styling before the opening.'],
    superFee: (m) => `Author supervision fee: ${m} per month`,
    superNotIncluded: 'Author supervision is not included in this proposal and can be quoted separately.',
    superNote: 'The author supervision fee is not included in the design project fee and is billed monthly after the start of construction works. Travel expenses are not included and are invoiced at cost (airfare, accommodation and local transport).',
    contacts: 'Get in touch with us', contactsTitle: 'Contacts', barcelona: 'Barcelona', inquiries: 'General inquiries', follow: 'Follow us',
    eur: 'euros', usd: 'US dollars',
    locale: 'en-US', dateLocale: 'en-GB',
  },
  ru: {
    tagline: 'Студия архитектуры и дизайна интерьеров',
    proposalFor: 'Коммерческое предложение для:',
    coverLine: (t) => `Коммерческое предложение на разработку дизайн-проекта интерьера: ${t}`,
    dateOfIssue: 'Дата выпуска',
    content: 'Содержание',
    toc: ['О студии', 'Этапы работы', 'Письмо', 'Состав услуг', 'Команда проекта', 'График разработки проекта', 'Стоимость проекта', 'График платежей', 'Авторский надзор', 'Контакты'],
    profile: 'О студии',
    profileLead: (y) => `BELENKO — студия архитектуры и дизайна интерьеров, основанная в 2000 году в Барселоне. ${y} лет мы проектируем рестораны, бары, отели и частные резиденции как законченный продукт: концепция, интерьер, бренд, мебель и открытие.`,
    profileText: 'Мы создаём заведения, которые работают как бизнес: пространства, которые гости запоминают, в которые возвращаются и которые рекомендуют. Каждый проект лично ведёт основатель студии Денис Беленко, а реализует собственная команда архитекторов, дизайнеров интерьера, 3D-визуализаторов, специалистов FF&E и проект-менеджеров.',
    stats: ['лет практики', 'ресторанов, баров, отелей и резиденций', 'стран — Европа, Ближний Восток и США', 'человек в команде в Барселоне'],
    awards: 'Награды',
    workflow: 'Этапы работы',
    dear: (c) => `Уважаемый(ая) ${c || 'клиент'},`,
    letter1: (name, area, type, addr) => `${name} — проект, который нас по-настоящему увлекает. В приложенном предложении — полный состав работ по дизайну интерьера: ${type}, ${area}${addr ? `, ${addr}` : ''}, а также команда проекта, график, стоимость и условия оплаты.`,
    letter2: 'Наш подход — проектировать заведение как продукт: пространство, которое поддерживает концепцию, операционную модель и экономику бизнеса и которое гость чувствует с первой секунды. Каждый этап ведёт выделенная команда и сдаёт его законченным, согласованным пакетом.',
    letter3: (d) => `Мы готовы начать ${d} и будем рады обсудить любые уточнения состава работ в удобное для вас время.`,
    sincerely: 'С уважением,',
    founder: 'Основатель и креативный директор BELENKO',
    scope: 'Состав услуг',
    scopeNote: 'В рамках этого состава работ BELENKO выступает автором проекта и координирует работу с консультантами и подрядчиками, назначенными клиентом.',
    team: 'Команда проекта',
    teamIntro: (n, d) => `Проект выполняет выделенная команда из ${n} специалистов. Срок разработки проекта: ${d} рабочих дней.`,
    daysTitle: 'Рабочие дни команды', totalLeadShort: 'Дизайн-проект, все этапы', daysHint: 'Рабочие дни по этапам приведены в разделе 3.',
    specialists: 'Задействованные специалисты', specialist: 'чел.', specialistsU: 'чел.', projectTeam: 'Команда проекта',
    hoursByStage: 'Рабочие часы по этапам', hours: 'часов', totalHours: 'Всего рабочих часов',
    teamNote: 'этапы выполняются частично параллельно; календарный график согласовывается с клиентом до начала работ.',
    schedule: 'График разработки проекта',
    start: (d) => `Начало работ: ${d}*`,
    startNote: '* Дата старта действительна в течение двух недель с даты этого предложения.',
    workingDays: 'рабочих дней', totalLead: 'Общий срок разработки проекта',
    scheduleNote: 'после завершения каждого этапа время на корректировки согласовывается отдельно. Время на правки, согласования и разрешения не включено. Этапы выполняются частично параллельно; общий календарный график согласовывается с клиентом.',
    fees: 'Стоимость проекта',
    feesIntro: (t) => `Стоимость дизайн-проекта (${t}) рассчитывается следующим образом:`,
    feesSub: (a) => `Дизайн-проект интерьера — ${a}`,
    designProject: (n, list) => `Дизайн-проект, этапы 1.1–1.${n} (${list})`,
    costPer: (u) => `Стоимость за ${u}`, totalDesign: 'Итого стоимость дизайн-проекта',
    superSub: 'Авторский надзор на этапе строительства', superMonthly: 'Авторский надзор, за месяц строительства', superDuration: 'Ориентировочный срок строительства', months: (n) => `${n} мес.`,
    feesNote: (cur) => `в стоимость не входят строительные работы, материалы, мебель и оборудование, местные разрешения и согласования, обмеры / 3D-сканирование помещения и командировочные расходы (перелёт и проживание по факту). Цены указаны в ${cur} без НДС. График платежей приведён в разделе 5.`,
    payment: 'График платежей', paymentSub: (m) => `Стоимость дизайн-проекта — ${m}`,
    advanceFirst: (st) => `Аванс до начала этапа «${st}»`,
    advance50: (st) => `${st} — аванс 50 %`, completion50: (st) => `${st} — оплата по сдаче этапа 50 %`,
    total: 'Итого',
    paymentSuper: (m) => `Авторский надзор оплачивается ежемесячно с начала строительных работ: ${m} в месяц.`,
    paymentNote: 'Оплата производится в течение 5 банковских дней с даты счёта. Каждый этап начинается после получения соответствующего аванса.',
    supervision: 'Авторский надзор',
    superIntro: 'С начала строительства BELENKO:',
    superList: ['проверяет материалы, технические заявки и чертежи подрядчика;', 'проверяет прототипы, образцы и макеты подрядчиков и поставщиков;', 'взаимодействует с другими консультантами и отвечает на вопросы, чтобы утверждённый замысел был реализован;', 'корректирует проектную документацию при возникновении вопросов реализации на объекте;', 'выезжает на объект на ключевых этапах и контролирует качество и детали работ;', 'сопровождает закупку: следит за изготовлением нестандартных изделий, утверждает чертежи, координирует поставку и контролирует монтаж;', 'проводит финальный обход и стайлинг перед открытием.'],
    superFee: (m) => `Авторский надзор: ${m} в месяц`,
    superNotIncluded: 'Авторский надзор не включён в это предложение и может быть рассчитан отдельно.',
    superNote: 'Авторский надзор не входит в стоимость дизайн-проекта и оплачивается ежемесячно после начала строительных работ. Командировочные расходы не включены и оплачиваются по факту (перелёт, проживание и местный транспорт).',
    contacts: 'Свяжитесь с нами', contactsTitle: 'Контакты', barcelona: 'Барселона', inquiries: 'Общие вопросы', follow: 'Мы в сети',
    eur: 'евро', usd: 'долларах США',
    locale: 'ru-RU', dateLocale: 'ru-RU',
  },
}

const WORKFLOW = [
  ['Initial stage', 'Brief, site information and this commercial proposal.'],
  ['Agreement', 'Contract, schedule and payment terms are agreed and signed.'],
  ['Kick-off', 'Team assignment, survey and the first working session with the client.'],
  ['Concept', 'Planning, concept narrative, materials and 3D visualisations.'],
  ['Documentation', 'Design development and construction documentation.'],
  ['FF&E', 'Specification, budget approval and procurement of furniture, lighting and decor.'],
  ['Construction', 'Author supervision on site until the opening.'],
]

export default function ProposalSheet({ P, project, calc, roles, base = '', assets = {} }) {
  const ru = project.lang === 'ru'
  const T = I18N[ru ? 'ru' : 'en']
  const ft2mode = project.units === 'ft2'
  const FT2 = 10.7639
  // assets: optional data URIs prefetched by the PDF endpoint (keys: cover, coverSmall, logoDark, logoWhite)
  const photo = (src, w = 1400) => assets[w >= 1920 ? 'cover' : 'coverSmall'] || `${base}/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`
  const usd = project.currency === 'USD'
  const fx = usd ? Number(project.fx) || 1 : 1
  const cur = usd ? '$' : '€'
  const NNBSP = '\u202F', NBSP = '\u00A0'
  const group = (v, d = 0) => Number(v || 0).toLocaleString(T.locale, { maximumFractionDigits: d }).replace(/[,\s\u00A0]/g, NNBSP)
  const money = (v) => `${cur}${NBSP}${group(v * fx)}`
  const num = (v, d = 0) => group(v, d)
  const m2 = (v) => `${num(v)}${NBSP}${ru ? 'м²' : 'm²'}`
  const ft = (v) => `${num(v)}${NBSP}ft²`
  const unitName = ft2mode ? 'ft²' : (ru ? 'м²' : 'm²')
  const areaText = (am2) => ft2mode ? `${ft(Math.round(am2 * FT2))} (${m2(am2)})` : `${m2(am2)} (${ft(Math.round(am2 * FT2))})`
  const perUnit = (v, am2) => money(ft2mode ? (am2 ? v / (am2 * FT2) : 0) : (am2 ? v / am2 : 0))

  const margin = Math.min(Number(project.margin), 90) / 100
  const k = 1 / (1 - margin)
  const stageBase = calc.stages.reduce((a, s) => a + s.labor + s.overhead, 0)
  const extra = calc.direct + calc.contingency
  const priceOf = (s) => (s.labor + s.overhead) * (1 + (stageBase ? extra / stageBase : 0)) * k

  const area = calc.area ?? (ft2mode ? (Number(project.area) || 0) / FT2 : Number(project.area) || 0) // m²
  const ft2 = Math.round(area * FT2)
  const typeEn = ru ? (P.typesRu?.[project.type] || 'проект') : (P.typesEn?.[project.type] || 'Project')
  const name = project.name || (ru ? `Проект: ${typeEn}` : `${typeEn} project`)
  const stageName = (st) => ru ? (P.scope?.[st.id]?.ru || st.name) : st.en
  const roleName = (r) => ru ? (ROLE_RU[r.id] || r.name) : (ROLE_EN[r.id] || r.name)
  const WF = ru ? WORKFLOW_RU : WORKFLOW
  const today = new Date()
  const fmtDate = (d) => d.toLocaleDateString(T.dateLocale, { day: '2-digit', month: '2-digit', year: 'numeric' })
  const start = project.startDate ? new Date(project.startDate) : new Date(today.getTime() + 14 * 86400000)
  const startText = start.toLocaleDateString(T.locale, { month: 'long', day: 'numeric', year: 'numeric' })

  const designStages = calc.stages.filter((s) => s.id !== 'super')
  const superStage = calc.stages.find((s) => s.id === 'super')
  const designFee = designStages.reduce((a, s) => a + priceOf(s), 0)
  const superFee = superStage ? priceOf(superStage) : 0
  const superMonths = Math.max(1, Number(project.superMonths) || 6)
  const superManual = Number(project.superFeeMonthly) || 0
  const superMonthly = superManual > 0 ? superManual : superFee / superMonths

  // schedule: working days per stage = the slowest role on that stage (headcount, 70 % focus on one project)
  const team = project.team || {}
  // stage days per role ÷ (that role's working days per month ÷ 21.7 × 70 % focus × headcount)
  const dayCap = (r) => (Number(r.billable) / 21.7) * 0.7 * Math.max(1, Number(team[r.id]?.n) || 1)
  const days = (stage) => {
    let d = 0
    for (const r of roles) {
      if (team[r.id]?.on === false || r.pay === 'm2' || r.pay === 'project') continue // fixed-fee roles: days not counted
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
    if (i === 0) payments.push({ label: T.advanceFirst(stageName(st)), amount: pr })
    else {
      payments.push({ label: T.advance50(stageName(st)), amount: pr / 2 })
      payments.push({ label: T.completion50(stageName(st)), amount: pr / 2 })
    }
  })


  const Logo = ({ white, className = '' }) => (
    <img className={`pp-logo ${className}`} src={white ? (assets.logoWhite || base + '/calc/belenko-logo-white.png') : (assets.logoDark || base + '/calc/belenko-logo-dark.png')} alt={STUDIO.name} />
  )
  const Foot = ({ n, title }) => (
    <footer className="pp-foot"><span className="pp-run">{title || T.tagline}</span><span className="pp-folio">{n}</span></footer>
  )
  const Head = () => (
    <header className="pp-head"><Logo className="head" /><span>{T.tagline.toUpperCase()}</span></header>
  )

  let pn = 0
  return (
    <section className="calc-pdf pp" aria-hidden="true">
      {/* ─── cover ─── */}
      <div className="pp-page pp-cover">
        <img className="pp-cover-img" src={photo(P.cover, 1920)} alt="" />
        <div className="pp-cover-top"><Logo white className="big" /><div>{T.tagline}</div></div>
        <div className="pp-cover-mid">
          <div className="pp-eyebrow">{T.proposalFor}</div>
          <h1>{name}</h1>
        </div>
        <div className="pp-cover-bottom">
          <div>{T.coverLine(typeEn.toLowerCase())}</div>
          <div className="pp-cover-area">{areaText(area)}</div>
          <div className="pp-cover-row"><span>{project.address}</span><span>{T.dateOfIssue}: {fmtDate(today)}</span></div>
        </div>
      </div>

      {/* ─── contents ─── */}
      <div className="pp-page">
        <h1 className="pp-h1">{T.content}</h1>
        <ol className="pp-toc">
          {T.toc.map((t, i) => (
            <li key={t}><span>{t}</span><span>{i + 1}</span></li>
          ))}
        </ol>
        <img className="pp-half-img" src={photo(P.cover, 1400)} alt="" />
      </div>

      {/* ─── studio profile ─── */}
      <div className="pp-page">
        <h1 className="pp-h1">{T.profile}</h1>
        <p className="pp-lead">{T.profileLead(today.getFullYear() - STUDIO.founded)}</p>
        <p>{T.profileText}</p>
        <div className="pp-stats">
          <div><strong>{today.getFullYear() - STUDIO.founded}</strong><span>{T.stats[0]}</span></div>
          <div><strong>{STUDIO.projects}</strong><span>{T.stats[1]}</span></div>
          <div><strong>{STUDIO.countries}+</strong><span>{T.stats[2]}</span></div>
          <div><strong>{STUDIO.team}</strong><span>{T.stats[3]}</span></div>
        </div>
        <h2 className="pp-h2">{T.awards}</h2>
        <p>{STUDIO.awards.join(' · ')}</p>
        <Foot n={++pn} title={T.toc[0]} />
      </div>

      {/* ─── workflow ─── */}
      <div className="pp-page">
        <h1 className="pp-h1">{T.workflow}</h1>
        <ol className="pp-flow">
          {WF.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
        </ol>
        <Foot n={++pn} title={T.toc[1]} />
      </div>

      {/* ─── letter ─── */}
      <div className="pp-page">
        <div className="pp-letter">
          <p>{T.dear(project.client)}</p>
          <p>{T.letter1(name, ft2mode ? ft(ft2) : m2(area), typeEn.toLowerCase(), project.address)}</p>
          <p>{T.letter2}</p>
          <p>{T.letter3(startText)}</p>
          <p>{T.sincerely}<br />{ru ? 'Денис Беленко' : 'Denys Belenko'}<br /><span className="pp-muted">{T.founder}</span></p>
        </div>
        <Foot n={++pn} title={T.toc[2]} />
      </div>

      {/* ─── scope ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"1\u2003" + T.scope}</h1>
        <div className="pp-scope">
          {calc.stages.map((s, i) => {
            const sc = P.scope?.[s.id]
            return (
              <div key={s.id} className="pp-scope-block">
                <h3>1.{i + 1}{'\u2002'}{stageName(s)}</h3>
                <ul>{((ru ? sc?.items_ru : sc?.items) || sc?.items || []).map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            )
          })}
        </div>
        <p className="pp-note">{T.scopeNote}</p>
        <Foot n={++pn} title={T.toc[3]} />
      </div>

      {/* ─── team & hours ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"2\u2003" + T.team}</h1>
        <p className="pp-intro">{T.teamIntro(calc.people, totalDays)}</p>
        <div className="pp-two">
        <div>
        <div className="pp-sub">2.1 {T.specialists}</div>
        <table className="pp-table">
          <tbody>
            {calc.hoursByRole.filter((r) => r.hours > 0 || r.cost > 0).map((r) => (
              <tr key={r.id}><td>{roleName(r)}</td><td className="pp-num">{r.n}</td><td className="pp-unit">{r.n === 1 ? T.specialist : T.specialistsU}</td></tr>
            ))}
            <tr className="pp-total"><td>{T.projectTeam}</td><td className="pp-num">{calc.people}</td><td className="pp-unit">{T.specialistsU}</td></tr>
          </tbody>
        </table>
        </div>
        <div>
        <div className="pp-sub">2.2 {T.daysTitle}</div>
        <table className="pp-table">
          <tbody>
            <tr className="pp-total"><td>{T.totalLeadShort}</td><td className="pp-num">{totalDays}</td><td className="pp-unit">{T.workingDays}</td></tr>
          </tbody>
        </table>
        <p className="pp-small" style={{ marginTop: '4mm' }}>{T.daysHint}</p>
        </div>
        </div>
        <p className="pp-note"><b>{ru ? 'Примечание:' : 'Note:'}</b> {T.teamNote}</p>
        <Foot n={++pn} title={T.toc[4]} />
      </div>

      {/* ─── schedule ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"3\u2003" + T.schedule}</h1>
        <div className="pp-sub">{T.start(startText)}</div>
        <p className="pp-note" style={{ marginTop: 0 }}>{T.startNote}</p>
        <table className="pp-table">
          <tbody>
            {sched.map((st, i) => (
              <tr key={st.id}><td className="pp-idx">3.{i + 1}</td><td>{stageName(st)}</td><td className="pp-num">{st.days}</td><td className="pp-unit">{T.workingDays}</td></tr>
            ))}
            <tr className="pp-total"><td></td><td>{T.totalLead}</td><td className="pp-num">{totalDays}</td><td className="pp-unit">{T.workingDays}</td></tr>
          </tbody>
        </table>
        <p className="pp-note"><b>{ru ? 'Примечание:' : 'Note:'}</b> {T.scheduleNote}</p>
        <Foot n={++pn} title={T.toc[5]} />
      </div>

      {/* ─── fees ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"4\u2003" + T.fees}</h1>
        <p className="pp-intro">{T.feesIntro(typeEn.toLowerCase())}</p>
        <div className="pp-sub">4.1 {T.feesSub(areaText(area))}</div>
        <table className="pp-table">
          <tbody>
            <tr><td className="pp-idx"></td><td>{T.designProject(designStages.length, designStages.map((s) => stageName(s).toLowerCase()).join(', '))}</td><td className="pp-num">{money(designFee)}</td></tr>
            <tr><td className="pp-idx"></td><td>{T.costPer(unitName)}</td><td className="pp-num">{perUnit(designFee, area)}</td></tr>
            <tr className="pp-total"><td></td><td>{T.totalDesign}</td><td className="pp-num">{money(designFee)}</td></tr>
          </tbody>
        </table>
        {superStage && (
          <>
            <div className="pp-sub">4.2 {T.superSub}</div>
            <table className="pp-table"><tbody>
              <tr><td className="pp-idx"></td><td>{T.superMonthly}</td><td className="pp-num">{money(superMonthly)}</td></tr>
              <tr><td className="pp-idx"></td><td>{T.superDuration}</td><td className="pp-num">{T.months(superMonths)}</td></tr>
            </tbody></table>
          </>
        )}
        <p className="pp-note"><b>{ru ? 'Примечание:' : 'Note:'}</b> {T.feesNote(usd ? T.usd : T.eur)}</p>
        <Foot n={++pn} title={T.toc[6]} />
      </div>

      {/* ─── payment ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"5\u2003" + T.payment}</h1>
        <div className="pp-sub">5.1 {T.paymentSub(money(designFee))}</div>
        <table className="pp-table">
          <tbody>
            {payments.map((pm, i) => <tr key={i}><td className="pp-idx"></td><td>{pm.label}</td><td className="pp-num">{money(pm.amount)}</td></tr>)}
            <tr className="pp-total"><td></td><td>{T.total}</td><td className="pp-num">{money(designFee)}</td></tr>
          </tbody>
        </table>
        {superStage && <p className="pp-note">5.2 {T.paymentSuper(money(superMonthly))}</p>}
        <p className="pp-note">{T.paymentNote}</p>
        <Foot n={++pn} title={T.toc[7]} />
      </div>

      {/* ─── supervision ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"6\u2003" + T.supervision}</h1>
        <p className="pp-intro">{T.superIntro}</p>
        <ul className="pp-list">
          {T.superList.map((it) => <li key={it}>{it}</li>)}
        </ul>
        {superStage
          ? <div className="pp-sub">{T.superFee(money(superMonthly))}</div>
          : <div className="pp-sub">{T.superNotIncluded}</div>}
        <p className="pp-note">{T.superNote}</p>
        <Foot n={++pn} title={T.toc[8]} />
      </div>

      {/* ─── contacts ─── */}
      <div className="pp-page pp-contacts">
        <h1 className="pp-h1">{T.contacts}</h1>
        <div className="pp-contact-grid">
          <div><span>{T.barcelona}</span><b>{STUDIO.legal}</b>{STUDIO.address}<br />{STUDIO.phone}</div>
          <div><span>{T.inquiries}</span>{STUDIO.email}<br />{STUDIO.site}</div>
          <div><span>{T.follow}</span>instagram.com/belenko<br />pinterest.com/belenkodesign</div>
        </div>
        <Logo className="big pp-contact-logo" />
        <Foot n={++pn} title={T.toc[9]} />
      </div>
    </section>
  )
}
