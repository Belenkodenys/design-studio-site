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


const ROLE_UK = { cd: 'Креативний директор', sa: 'Старший архітектор', ar: 'Архітектор', id: 'Дизайнер інтер’єру', '3d': '3D-візуалізатор', pm: 'Проєкт-менеджер', ff: 'FF&E-фахівець', gd: 'Графічний дизайнер' }

const WORKFLOW_UK = [
  ['Перший контакт', 'Бриф, інформація про об’єкт і ця комерційна пропозиція.'],
  ['Договір', 'Погодження та підписання договору, графіка та умов оплати.'],
  ['Старт', 'Призначення команди, обміри та перша робоча зустріч із клієнтом.'],
  ['Концепція', 'Планування, ідея концепції, матеріали та 3D-візуалізації.'],
  ['Документація', 'Дизайн-проєкт і робоча документація.'],
  ['FF&E', 'Специфікація, затвердження бюджету та закупівля меблів, світла й декору.'],
  ['Будівництво', 'Авторський нагляд на об’єкті до відкриття.'],
]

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
    toc: ['Studio profile', 'Scope of services', 'Project development schedule', 'Project fees and payment schedule', 'Design supervision', 'Contacts'],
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
    stageWord: 'Stage', deliverables: 'Deliverables',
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
    scheduleNote: 'after each stage is completed, the time for client adjustments is agreed separately. Time required for revisions, approvals and permits is not included. Shop drawings and FF&E specifications run alongside the construction documents; the overall calendar schedule is agreed with the client.',
    fees: 'Project fees',
    feesIntro: (t) => `The cost of the design project for the ${t} is calculated as follows:`,
    feesSub: (a) => `Interior design project — ${a}`,
    designProject: (n, list) => `Design project, stages 1.1–1.${n} (${list})`,
    costPer: (u) => `Cost per ${u}`, totalDesign: 'Total cost of the design project',
    superSub: 'Author supervision during construction', superMonthly: 'Author supervision fee, per month of construction', superDuration: 'Estimated duration of construction', months: (n) => `${n} months`,
    feesNote: (cur) => `the fee does not include the cost of construction, materials, furniture and equipment, local permits and city submittals, measured survey / 3D scanning of the premises, and travel expenses (airfare and accommodation at cost). Prices are quoted in ${cur} and exclude VAT. The payment schedule is given in section 3.2.`,
    payment: 'Payment schedule', paymentSub: 'Payment schedule', feesTitle: 'Design project fee', areaRow: 'Design area',
    stageRow: (n, name) => `Stage ${n} — ${name}`, stagesRow: (ns, names) => `Stages ${ns.slice(0, -1).join(', ')} and ${ns[ns.length - 1]} — ${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`,
    paymentHead: ['Design stages', 'Payment'], allIncluded: 'All stages are included in the total fee of the design project. Payment amounts are calculated from the total fee.',
    superTerms: 'Design supervision — terms', superTermsRef: 'terms in section 3.3',
    advanceFirst: (st) => `Advance payment before the start of the ${st.toLowerCase()} stage`,
    advance50: (st) => `${st} — advance payment 50 %`, completion50: (st) => `${st} — completion payment upon delivery 50 %`,
    total: 'Total',
    paymentSuper: (m, n) => `Design supervision: the first ${n} months are included in the design project fee; each subsequent month is invoiced separately at ${m} per month.`,
    paymentNote: 'Payments are due within 5 banking days of the invoice. Each stage starts after the corresponding advance payment is received.',
    supervision: 'Design supervision',
    superIntro: 'From the start of construction BELENKO will:',
    superList: ['review contractor material and technical submittals and shop drawings;', 'review prototypes, samples and mock-ups provided by contractors and suppliers;', 'liaise with the other consultants and respond to queries so that the approved design intent is achieved;', 'adjust the design documents where constructability issues are raised on site;', 'carry out site inspections at the key stages and check the quality and detail of the works;', 'assist the procurement: follow the manufacturing of custom items, approve shop drawings, coordinate delivery and oversee installation;', 'carry out the final walk-through and styling before the opening.'],
    superFee: (m, n) => `First ${n} months included · then ${m} per month`,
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
    toc: ['О студии', 'Состав услуг', 'График разработки проекта', 'Стоимость и график платежей', 'Авторский надзор', 'Контакты'],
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
    stageWord: 'Этап', deliverables: 'Результат',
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
    scheduleNote: 'после завершения каждого этапа время на корректировки согласовывается отдельно. Время на правки, согласования и разрешения не включено. Чертежи изделий и FF&E Specifications ведутся параллельно с рабочей документацией; общий календарный график согласовывается с клиентом.',
    fees: 'Стоимость проекта',
    feesIntro: (t) => `Стоимость дизайн-проекта (${t}) рассчитывается следующим образом:`,
    feesSub: (a) => `Дизайн-проект интерьера — ${a}`,
    designProject: (n, list) => `Дизайн-проект, этапы 1.1–1.${n} (${list})`,
    costPer: (u) => `Стоимость за ${u}`, totalDesign: 'Итого стоимость дизайн-проекта',
    superSub: 'Авторский надзор на этапе строительства', superMonthly: 'Авторский надзор, за месяц строительства', superDuration: 'Ориентировочный срок строительства', months: (n) => `${n} мес.`,
    feesNote: (cur) => `в стоимость не входят строительные работы, материалы, мебель и оборудование, местные разрешения и согласования, обмеры / 3D-сканирование помещения и командировочные расходы (перелёт и проживание по факту). Цены указаны в ${cur} без НДС. График платежей приведён в п. 3.2.`,
    payment: 'График платежей', paymentSub: 'График платежей', feesTitle: 'Стоимость дизайн-проекта', areaRow: 'Площадь проектирования',
    stageRow: (n, name) => `Этап ${n} — ${name}`, stagesRow: (ns, names) => `Этапы ${ns.slice(0, -1).join(', ')} и ${ns[ns.length - 1]} — ${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`,
    paymentHead: ['Этапы проектирования', 'Оплата'], allIncluded: 'Все этапы включены в общую стоимость дизайн-проекта. Суммы платежей рассчитаны от общей стоимости.',
    superTerms: 'Авторский надзор — условия', superTermsRef: 'условия — в п. 3.3',
    advanceFirst: (st) => `Аванс до начала этапа «${st}»`,
    advance50: (st) => `${st} — аванс 50 %`, completion50: (st) => `${st} — оплата по сдаче этапа 50 %`,
    total: 'Итого',
    paymentSuper: (m, n) => `Авторский надзор: первые ${n} мес. включены в стоимость дизайн-проекта; каждый последующий месяц оплачивается отдельно — ${m} в месяц.`,
    paymentNote: 'Оплата производится в течение 5 банковских дней с даты счёта. Каждый этап начинается после получения соответствующего аванса.',
    supervision: 'Авторский надзор',
    superIntro: 'С начала строительства BELENKO:',
    superList: ['проверяет материалы, технические заявки и чертежи подрядчика;', 'проверяет прототипы, образцы и макеты подрядчиков и поставщиков;', 'взаимодействует с другими консультантами и отвечает на вопросы, чтобы утверждённый замысел был реализован;', 'корректирует проектную документацию при возникновении вопросов реализации на объекте;', 'выезжает на объект на ключевых этапах и контролирует качество и детали работ;', 'сопровождает закупку: следит за изготовлением нестандартных изделий, утверждает чертежи, координирует поставку и контролирует монтаж;', 'проводит финальный обход и стайлинг перед открытием.'],
    superFee: (m, n) => `Первые ${n} мес. включены · далее ${m} в месяц`,
    superNotIncluded: 'Авторский надзор не включён в это предложение и может быть рассчитан отдельно.',
    superNote: 'Авторский надзор не входит в стоимость дизайн-проекта и оплачивается ежемесячно после начала строительных работ. Командировочные расходы не включены и оплачиваются по факту (перелёт, проживание и местный транспорт).',
    contacts: 'Свяжитесь с нами', contactsTitle: 'Контакты', barcelona: 'Барселона', inquiries: 'Общие вопросы', follow: 'Мы в сети',
    eur: 'евро', usd: 'долларах США',
    locale: 'ru-RU', dateLocale: 'ru-RU',
  },
  uk: {
    tagline: 'Студія архітектури та дизайну інтер’єрів',
    proposalFor: 'Комерційна пропозиція для:',
    coverLine: (ty) => `Комерційна пропозиція на розроблення дизайн-проєкту інтер’єру: ${ty}`,
    dateOfIssue: 'Дата випуску',
    content: 'Зміст',
    toc: ['Про студію', 'Склад послуг', 'Графік розроблення проєкту', 'Вартість і графік платежів', 'Авторський нагляд', 'Контакти'],
    profile: 'Про студію',
    profileLead: (y) => `BELENKO — студія архітектури та дизайну інтер’єрів, заснована 2000 року в Барселоні. ${y} років ми проєктуємо ресторани, бари, готелі та приватні резиденції як завершений продукт: концепція, інтер’єр, бренд, меблі та відкриття.`,
    profileText: 'Ми створюємо заклади, які працюють як бізнес: простори, які гості запам’ятовують, до яких повертаються і які рекомендують. Кожен проєкт особисто веде засновник студії Денис Беленко, а реалізує власна команда архітекторів, дизайнерів інтер’єру, 3D-візуалізаторів, фахівців FF&E та проєкт-менеджерів.',
    stats: ['років практики', 'ресторанів, барів, готелів і резиденцій', 'країн — Європа, Близький Схід і США', 'людей у команді в Барселоні'],
    awards: 'Нагороди',
    workflow: 'Етапи роботи',
    dear: (c) => `Шановний(а) ${c || 'клієнте'},`,
    letter1: (name, area, ty, addr) => `${name} — проєкт, який нас по-справжньому захоплює. У доданій пропозиції — повний склад робіт з дизайну інтер’єру: ${ty}, ${area}${addr ? `, ${addr}` : ''}, а також команда проєкту, графік, вартість і умови оплати.`,
    letter2: 'Наш підхід — проєктувати заклад як продукт: простір, що підтримує концепцію, операційну модель та економіку бізнесу і який гість відчуває з першої секунди. Кожен етап веде виділена команда і здає його завершеним, погодженим пакетом.',
    letter3: (d) => `Ми готові розпочати ${d} і будемо раді обговорити будь-які уточнення складу робіт у зручний для вас час.`,
    sincerely: 'З повагою,',
    founder: 'Засновник і креативний директор BELENKO',
    scope: 'Склад послуг',
    stageWord: 'Етап', deliverables: 'Результат',
    scopeNote: 'У межах цього складу робіт BELENKO виступає автором проєкту та координує роботу з консультантами й підрядниками, призначеними клієнтом.',
    team: 'Команда проєкту',
    teamIntro: (n, d) => `Проєкт виконує виділена команда з ${n} фахівців. Термін розроблення проєкту: ${d} робочих днів.`,
    daysTitle: 'Робочі дні команди', totalLeadShort: 'Дизайн-проєкт, усі етапи', daysHint: 'Робочі дні за етапами наведено в розділі 3.',
    specialists: 'Залучені фахівці', specialist: 'ос.', specialistsU: 'ос.', projectTeam: 'Команда проєкту',
    hoursByStage: 'Робочі години за етапами', hours: 'годин', totalHours: 'Усього робочих годин',
    teamNote: 'етапи виконуються частково паралельно; календарний графік погоджується з клієнтом до початку робіт.',
    schedule: 'Графік розроблення проєкту',
    start: (d) => `Початок робіт: ${d}*`,
    startNote: '* Дата старту дійсна протягом двох тижнів від дати цієї пропозиції.',
    workingDays: 'робочих днів', totalLead: 'Загальний термін розроблення проєкту',
    scheduleNote: 'після завершення кожного етапу час на коригування погоджується окремо. Час на правки, погодження та дозволи не включено. Креслення виробів і FF&E Specifications ведуться паралельно з робочою документацією; загальний календарний графік погоджується з клієнтом.',
    fees: 'Вартість проєкту',
    feesIntro: (ty) => `Вартість дизайн-проєкту (${ty}) розраховується так:`,
    feesSub: (a) => `Дизайн-проєкт інтер’єру — ${a}`,
    designProject: (n, list) => `Дизайн-проєкт, етапи 1.1–1.${n} (${list})`,
    costPer: (u) => `Вартість за ${u}`, totalDesign: 'Разом вартість дизайн-проєкту',
    superSub: 'Авторський нагляд на етапі будівництва', superMonthly: 'Авторський нагляд, за місяць будівництва', superDuration: 'Орієнтовний термін будівництва', months: (n) => `${n} міс.`,
    feesNote: (cur) => `у вартість не входять будівельні роботи, матеріали, меблі та обладнання, місцеві дозволи й погодження, обміри / 3D-сканування приміщення та відрядні витрати (переліт і проживання за фактом). Ціни вказано в ${cur} без ПДВ. Графік платежів наведено в п. 3.2.`,
    payment: 'Графік платежів', paymentSub: 'Графік платежів', feesTitle: 'Вартість дизайн-проєкту', areaRow: 'Площа проєктування',
    stageRow: (n, name) => `Етап ${n} — ${name}`, stagesRow: (ns, names) => `Етапи ${ns.slice(0, -1).join(', ')} і ${ns[ns.length - 1]} — ${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`,
    paymentHead: ['Етапи проєктування', 'Оплата'], allIncluded: 'Усі етапи включено до загальної вартості дизайн-проєкту. Суми платежів розраховано від загальної вартості.',
    superTerms: 'Авторський нагляд — умови', superTermsRef: 'умови — у п. 3.3',
    advanceFirst: (st) => `Аванс до початку етапу «${st}»`,
    advance50: (st) => `${st} — аванс 50 %`, completion50: (st) => `${st} — оплата після здачі етапу 50 %`,
    total: 'Разом',
    paymentSuper: (m, n) => `Авторський нагляд: перші ${n} міс. включено у вартість дизайн-проєкту; кожен наступний місяць оплачується окремо — ${m} на місяць.`,
    paymentNote: 'Оплата здійснюється протягом 5 банківських днів від дати рахунку. Кожен етап починається після отримання відповідного авансу.',
    supervision: 'Авторський нагляд',
    superIntro: 'З початку будівництва BELENKO:',
    superList: ['перевіряє матеріали, технічні заявки та креслення підрядника;', 'перевіряє прототипи, зразки та макети підрядників і постачальників;', 'взаємодіє з іншими консультантами та відповідає на запитання, щоб затверджений задум було реалізовано;', 'коригує проєктну документацію в разі питань реалізації на об’єкті;', 'виїжджає на об’єкт на ключових етапах і контролює якість та деталі робіт;', 'супроводжує закупівлю: стежить за виготовленням нестандартних виробів, затверджує креслення, координує постачання та контролює монтаж;', 'проводить фінальний обхід і стайлінг перед відкриттям.'],
    superFee: (m, n) => `Перші ${n} міс. включено · далі ${m} на місяць`,
    superNotIncluded: 'Авторський нагляд не включено до цієї пропозиції; його можна розрахувати окремо.',
    superNote: 'Авторський нагляд не входить у вартість дизайн-проєкту та оплачується щомісяця після початку будівельних робіт. Відрядні витрати не включено й оплачуються за фактом (переліт, проживання та місцевий транспорт).',
    contacts: 'Зв’яжіться з нами', contactsTitle: 'Контакти', barcelona: 'Барселона', inquiries: 'Загальні питання', follow: 'Ми в мережі',
    eur: 'євро', usd: 'доларах США',
    locale: 'uk-UA', dateLocale: 'uk-UA',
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

// minimal black-and-white Gantt: one bar per stage, sequential, 5-day weeks
function Gantt({ rows, total, weekLabel, weeksWord, totalLabel, daysLabel }) {
  const W = 560, labelW = 200, left = labelW, right = W - 4, top = 30, rowH = 40, barH = 16
  const span = right - left
  const bars = rows.map((r) => ({ ...r, s: r.start, e: r.end }))
  const horizon = Math.max(total, ...bars.map((b) => b.e))
  const weeks = Math.max(1, Math.ceil(horizon / 5))
  const x = (d) => left + (d / (weeks * 5)) * span
  const H = top + rows.length * rowH + 44
  return (
    <svg className="pp-gantt" viewBox={`0 0 ${W} ${H}`} width="100%" xmlns="http://www.w3.org/2000/svg" fontFamily="Inter, Helvetica, Arial, sans-serif" fill="#111">
      {Array.from({ length: weeks + 1 }, (_, i) => (
        <g key={i}>
          <line x1={x(i * 5)} x2={x(i * 5)} y1={top - 6} y2={H - 34} stroke={i === 0 || i === weeks ? '#111' : '#cfcdc8'} strokeWidth={i === 0 || i === weeks ? 0.8 : 0.5} />
          {i < weeks && <text x={x(i * 5 + 2.5)} y={top - 14} fontSize="10" textAnchor="middle" fill="#6f6d68" letterSpacing="0.8">{i + 1}</text>}
        </g>
      ))}
      <text x={0} y={top - 14} fontSize="9" fill="#6f6d68" letterSpacing="1.4">{weeksWord.toUpperCase()}</text>
      {bars.map((b, i) => {
        const y = top + i * rowH + rowH / 2
        return (
          <g key={b.id}>
            <text x={0} y={y + 4.5} fontSize="13">{b.name}</text>
            <line x1={left} x2={right} y1={y} y2={y} stroke="#e4e2dd" strokeWidth="0.5" />
            <rect x={x(b.s)} y={y - barH / 2} width={Math.max(1.5, x(b.e) - x(b.s))} height={barH} fill="#111" />
            {x(b.e) + 20 > right ? <text x={x(b.e) - 5} y={y + 3.5} fontSize="10.5" fill="#fff" textAnchor="end">{b.days}</text> : <text x={x(b.e) + 5} y={y + 3.5} fontSize="10.5" fill="#6f6d68">{b.days}</text>}
          </g>
        )
      })}
      <line x1={x(total)} x2={x(total)} y1={top - 6} y2={H - 34} stroke="#111" strokeWidth="1.2" />
      <line x1={0} x2={right} y1={H - 28} y2={H - 28} stroke="#111" strokeWidth="0.8" />
      <text x={0} y={H - 9} fontSize="9.5" letterSpacing="1.2" fill="#6f6d68">{`${totalLabel} · ${weeksWord.toLowerCase()} 1–${weeks}`.toUpperCase()}</text>
      <text x={right} y={H - 9} fontSize="13" textAnchor="end">{total} {daysLabel}</text>
    </svg>
  )
}

export default function ProposalSheet({ P, project, calc, roles, base = '', assets = {} }) {
  const lang = ['ru', 'uk'].includes(project.lang) ? project.lang : 'en'
  const ru = lang !== 'en' // Cyrillic layout (RU or UK)
  const uk = lang === 'uk'
  const T = I18N[lang]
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
  const priceOf = (s) => (s.labor + s.overhead) * (1 + (stageBase ? extra / stageBase : 0)) * (s.id === 'super' ? (calc.kSuper ?? k) : (calc.kDesign ?? k))

  const area = calc.area ?? (ft2mode ? (Number(project.area) || 0) / FT2 : Number(project.area) || 0) // m²
  const ft2 = Math.round(area * FT2)
  const typeEn = uk ? (P.typesUk?.[project.type] || 'проєкт') : ru ? (P.typesRu?.[project.type] || 'проект') : (P.typesEn?.[project.type] || 'Project')
  const name = project.name || (uk ? `Проєкт: ${typeEn}` : ru ? `Проект: ${typeEn}` : `${typeEn} project`)
  const stageName = (st) => uk ? (P.scope?.[st.id]?.uk || st.name) : ru ? (P.scope?.[st.id]?.ru || st.name) : st.en
  const stageShort = (st) => { const sc = P.scope?.[st.id] || {}; return (uk ? sc.short_uk : ru ? sc.short_ru : sc.short_en) || stageName(st) }
  const roleName = (r) => uk ? (ROLE_UK[r.id] || r.name) : ru ? (ROLE_RU[r.id] || r.name) : (ROLE_EN[r.id] || r.name)
  const WF = uk ? WORKFLOW_UK : ru ? WORKFLOW_RU : WORKFLOW
  const today = new Date()
  const fmtDate = (d) => d.toLocaleDateString(T.dateLocale, { day: '2-digit', month: '2-digit', year: 'numeric' })
  const start = project.startDate ? new Date(project.startDate) : new Date(today.getTime() + 14 * 86400000)
  const startText = start.toLocaleDateString(T.locale, { month: 'long', day: 'numeric', year: 'numeric' })

  const designStages = calc.stages.filter((s) => s.id !== 'super')
  const superStage = calc.stages.find((s) => s.id === 'super')
  const designFee = designStages.reduce((a, s) => a + priceOf(s), 0)
  const superFee = superStage ? priceOf(superStage) : 0
  const superMonths = Math.max(1, Number(project.superMonths) || 6)
  const superIncluded = Math.max(0, Number(project.superIncluded ?? 4) || 0)
  const superManual = Number(project.superFeeMonthly) || 0
  const superMonthly = superManual > 0 ? superManual : superFee / superMonths

  // schedule: working days per stage = the slowest role on that stage (headcount, 70 % focus on one project)
  const team = project.team || {}
  // stage days per role ÷ (that role's working days per month ÷ 21.7 × 70 % focus × headcount)
  const dayCap = (r) => (20 / 21.7) * 0.7 * Math.max(1, Number(team[r.id]?.n) || 1)
  const days = (stage) => {
    let d = 0
    for (const r of roles) {
      if (team[r.id]?.on === false) continue
      const h = Number(calc.stageHours?.[stage.id]?.[r.id] || 0)
      if (h) d = Math.max(d, h / dayCap(r))
    }
    return Math.max(1, Math.ceil(d))
  }
  // stages run partly in parallel: concept → design → working documentation is the critical path;
  // FF&E and decoration start after the design project; branding runs from day one alongside
  // and never extends the lead time.
  const AFTER = { concept: null, design: 'concept', working: 'design', shop: 'design', ffe: 'design', decor: 'design', brand: null }
  const PARALLEL = new Set(['brand'])
  const plain = designStages.map((st) => ({ ...st, days: days(st) }))
  const endOf = {}
  const sched = plain.map((st, i) => {
    const dep = AFTER[st.id] === undefined ? plain[i - 1]?.id : AFTER[st.id]
    const start = dep && endOf[dep] != null ? endOf[dep] : 0
    endOf[st.id] = start + st.days
    return { ...st, start, end: start + st.days, parallel: PARALLEL.has(st.id) }
  })
  const totalDays = Math.max(1, ...sched.filter((st) => !st.parallel).map((st) => st.end))

  // payment schedule: Stage 1 (PP) 30 %, Stage 2 (SD) 30 %, Stages 3–5 (CD, Shop Drawings, FF&E) 40 % of the total fee
  const PCT = { concept: 30, design: 30 }
  const ids = designStages.map((st) => st.id)
  const restIds = ids.filter((id) => !(id in PCT))
  const rawShares = []
  for (const id of ids) if (id in PCT) rawShares.push({ ids: [id], pct: PCT[id] })
  if (restIds.length) rawShares.push({ ids: restIds, pct: 40 })
  const pctSum = rawShares.reduce((a, r) => a + r.pct, 0) || 1
  const stageNo = (id) => ids.indexOf(id) + 1
  const payments = rawShares.map((r) => {
    const pct = Math.round((r.pct / pctSum) * 100)
    const nos = r.ids.map(stageNo)
    const names = r.ids.map((id) => { const sc = P.scope?.[id] || {}; return (r.ids.length === 1 ? sc.en : sc.short_en) || stageShort(designStages.find((st) => st.id === id)) })
    const label = nos.length === 1 ? T.stageRow(nos[0], names[0]) : T.stagesRow(nos, names)
    return { label, pct, amount: designFee * r.pct / pctSum }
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
  // pages: profile, workflow, letter, scope (3 stages per page), team, schedule (table + Gantt), fees, payment, supervision, contacts
  const scopeChunks = []
  {
    const lines = (txt, per = 78) => Math.max(1, Math.ceil(String(txt || '').length / per))
    const weight = (st) => {
      const sc = P.scope?.[st.id] || {}
      const L = (k) => (uk ? sc[`${k}_uk`] : ru ? sc[`${k}_ru`] : sc[k]) || sc[k]
      let w = 4 // heading + gap
      for (const it of L('items') || []) w += lines(it, 70)
      if (st.id === 'super') w += 8 + lines(L('intro')) + lines(L('purpose')) + 2 + (L('terms') ? L('terms')(4, '0').reduce((a, t) => a + lines(t, 70), 0) : 0)
      else w += lines(L('result'), 95)
      return w
    }
    let cur = [], used = 0
    for (const st of calc.stages) {
      const w = weight(st)
      const budget = scopeChunks.length === 0 && cur.length === 0 ? 29 : 34
      if (cur.length && used + w > (scopeChunks.length === 0 ? 29 : 34)) { scopeChunks.push(cur); cur = []; used = 0 }
      cur.push(st); used += w; void budget
    }
    if (cur.length) scopeChunks.push(cur)
  }
  const scopePages = Math.max(1, scopeChunks.length)
  const payPages = 1
  const tocPage = [1, 2, 2 + scopePages, 4 + scopePages, 5 + scopePages + payPages, 6 + scopePages + payPages]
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
            <li key={t}><span>{t}</span><span>{tocPage[i]}</span></li>
          ))}
        </ol>
        <img className="pp-half-img" src={photo(P.cover, 1400)} alt="" />
      </div>

      {/* ─── studio profile ─── */}
      <div className="pp-page pp-profile">
        <h1 className="pp-h1">{T.profile}</h1>
        <p className="pp-lead">{T.profileLead(today.getFullYear() - STUDIO.founded)}</p>
        <p>{T.profileText}</p>
        <div className="pp-stats">
          <div><strong>{today.getFullYear() - STUDIO.founded}</strong><span>{T.stats[0]}</span></div>
          <div><strong>{STUDIO.projects}</strong><span>{T.stats[1]}</span></div>
          <div><strong>{STUDIO.countries}+</strong><span>{T.stats[2]}</span></div>
          <div><strong>{STUDIO.team}</strong><span>{T.stats[3]}</span></div>
        </div>
        <h2 className="pp-h2" style={{ marginTop: '8mm' }}>{T.awards}</h2>
        <div className="pp-awards">
          {[['rbda', 'Restaurant & Bar Design Awards'], ['kgda', 'Kyoto Global Design Awards'], ['fis', 'FoodInSpace Awards'], ['mix', 'Mix Awards North']].map(([k, alt]) => (
            <img key={k} src={assets.awards?.[k] || `${base}/calc/awards/${k}.png`} alt={alt} className={`pp-award pp-award-${k}`} />
          ))}
        </div>
        <Foot n={++pn} title={T.toc[0]} />
      </div>

      {/* ─── scope ─── */}
      {scopeChunks.map((chunk, ci) => (
        <div className="pp-page" key={ci}>
          <Head />
          {ci === 0 ? <h1 className="pp-h1 num">{"1\u2003" + T.scope}</h1> : <div className="pp-cont">{"1\u2003" + T.scope}</div>}
          <div className="pp-scope">
            {chunk.map((st) => {
              const n = calc.stages.indexOf(st) + 1
              const sc = P.scope?.[st.id] || {}
              const L = (k) => (uk ? sc[`${k}_uk`] : ru ? sc[`${k}_ru`] : sc[k]) || sc[k]
              const items = L('items') || []
              const isSuper = st.id === 'super'
              return (
                <div key={st.id} className="pp-scope-block">
                  <h3>{T.stageWord} {n}. {stageName(st)}</h3>
                  {isSuper && <p className="pp-scope-p">{L('intro')}</p>}
                  <ul className={isSuper ? 'pp-dash' : 'pp-numbered'}>
                    {items.map((it, i) => <li key={it}>{!isSuper && <span className="pp-li-n">{n}.{i + 1}.</span>}{it}</li>)}
                  </ul>
                  {!isSuper && L('result') && <p className="pp-result"><b>{T.deliverables}:</b> {L('result')}</p>}
                  {isSuper && (
                    <>
                      <p className="pp-scope-p">{L('purpose')}</p>
                      <h4 className="pp-scope-h4">{L('termsTitle')}</h4>
                      <ul className="pp-dash">{(L('terms') || (() => []))(superIncluded, money(superMonthly)).map((it) => <li key={it}>{it}</li>)}</ul>
                    </>
                  )}
                </div>
              )
            })}
          </div>
          <Foot n={++pn} title={T.toc[1]} />
        </div>
      ))}

      {/* ─── schedule ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"2\u2003" + T.schedule}</h1>
        <div className="pp-sub">{T.start(startText)}</div>
        <p className="pp-note" style={{ marginTop: 0 }}>{T.startNote}</p>
        <table className="pp-table pp-sched">
          <tbody>
            {sched.map((st, i) => (
              <tr key={st.id}><td className="pp-idx">2.{i + 1}</td><td>{stageName(st)}</td><td className="pp-num">{st.days}</td><td className="pp-unit">{T.workingDays}</td></tr>
            ))}
            <tr className="pp-total"><td></td><td>{T.totalLead}</td><td className="pp-num">{totalDays}</td><td className="pp-unit">{T.workingDays}</td></tr>
          </tbody>
        </table>
        <Foot n={++pn} title={T.toc[2]} />
      </div>
      <div className="pp-page">
        <Head />
        <div className="pp-cont">{"2\u2003" + T.schedule}</div>
        <Gantt rows={sched.map((st) => ({ id: st.id, name: stageShort(st), days: st.days, start: st.start, end: st.end }))} total={totalDays} weekLabel={uk ? 'Тиждень' : ru ? 'Неделя' : 'Week'} weeksWord={uk ? 'Тижні' : ru ? 'Недели' : 'Weeks'} totalLabel={T.totalLead} daysLabel={T.workingDays} />
        <p className="pp-note"><b>{uk ? 'Примітка:' : ru ? 'Примечание:' : 'Note:'}</b> {T.scheduleNote}</p>
        <Foot n={++pn} title={T.toc[2]} />
      </div>

      {/* ─── fees & payment ─── */}
      <div className="pp-page pp-fees">
        <Head />
        <h1 className="pp-h1 num">{"3\u2003" + T.toc[3]}</h1>
        <div className="pp-sub" style={{ marginTop: 0 }}>3.1 {T.feesTitle}</div>
        <table className="pp-table">
          <tbody>
            <tr><td className="pp-idx"></td><td>{T.areaRow}</td><td className="pp-num">{areaText(area)}</td></tr>
            <tr className="pp-key"><td className="pp-idx"></td><td>{T.costPer(unitName)}</td><td className="pp-num">{perUnit(designFee, area)}</td></tr>
            <tr className="pp-total pp-key pp-key-big"><td></td><td>{T.totalDesign}</td><td className="pp-num">{money(designFee)}</td></tr>
          </tbody>
        </table>
        <div className="pp-sub">3.2 {T.paymentSub}</div>
        <table className="pp-table pp-pay">
          <thead><tr><th className="pp-idx"></th><th>{T.paymentHead[0]}</th><th className="pp-pct">{T.paymentHead[1]}</th><th className="pp-num"></th></tr></thead>
          <tbody>
            {payments.map((pm, i) => <tr key={i}><td className="pp-idx"></td><td>{pm.label}</td><td className="pp-pct">{pm.pct} %</td><td className="pp-num">{money(pm.amount)}</td></tr>)}
            <tr className="pp-total"><td></td><td>{T.total}</td><td className="pp-pct">100 %</td><td className="pp-num">{money(designFee)}</td></tr>
          </tbody>
        </table>
        {superStage && (() => { const sc = P.scope?.super || {}; const L = (k) => (uk ? sc[`${k}_uk`] : ru ? sc[`${k}_ru`] : sc[k]) || sc[k]; return (
          <>
            <div className="pp-sub">3.3 {T.superTerms}</div>
            <ul className="pp-list pp-list-sm">{(L('terms') || (() => []))(superIncluded, money(superMonthly)).map((it) => <li key={it}>{it}</li>)}</ul>
          </>
        ) })()}
        <p className="pp-note"><b>{uk ? 'Примітка:' : ru ? 'Примечание:' : 'Note:'}</b> {T.feesNote(usd ? T.usd : T.eur)} {T.paymentNote}</p>
        <Foot n={++pn} title={T.toc[3]} />
      </div>

      {/* ─── supervision ─── */}
      <div className="pp-page">
        <Head />
        <h1 className="pp-h1 num">{"4\u2003" + T.supervision}</h1>
        {(() => { const sc = P.scope?.super || {}; const L = (k) => (uk ? sc[`${k}_uk`] : ru ? sc[`${k}_ru`] : sc[k]) || sc[k]; return (
          <>
            <p className="pp-intro">{L('intro')}</p>
            <ul className="pp-list">{(L('items') || []).map((it) => <li key={it}>{it}</li>)}</ul>
            <p className="pp-scope-p">{L('purpose')}</p>
            {superStage
              ? <div className="pp-sub">{T.superDuration}: {T.months(superMonths)} · {T.superTermsRef}</div>
              : <div className="pp-sub">{T.superNotIncluded}</div>}
          </>
        ) })()}
        <Foot n={++pn} title={T.toc[4]} />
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
        <Foot n={++pn} title={T.toc[5]} />
      </div>
    </section>
  )
}
