// Stage bases, scope texts and cover images of the two calculators (HoReCa / Residential).
// hours per role for 100 m² of normal complexity — HoReCa
export const HORECA = {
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
    concept: { en: 'Design Concept', items: ['Space planning and layout options', 'Concept narrative, references and mood boards', 'Material and colour palette', '3D visualisations of the key areas', 'Printed concept set'], ru: 'Концепция', items_ru: ['Планировочные решения и варианты зонирования', 'Идея концепции, референсы и мудборды', 'Палитра материалов и цветов', '3D-визуализации ключевых зон', 'Печатный альбом концепции'], uk: 'Концепція', items_uk: ['Планувальні рішення та варіанти зонування', 'Ідея концепції, референси та мудборди', 'Палітра матеріалів і кольорів', '3D-візуалізації ключових зон', 'Друкований альбом концепції'] },
    design: { en: 'Design Development', items: ['General arrangement and furniture plans', 'Reflected ceiling and lighting layouts', 'Elevations and sections of all areas', 'Finish schedules and material boards', 'Coordination with MEP, kitchen and lighting consultants'], ru: 'Дизайн-проект', items_ru: ['Планы расстановки мебели и общие планы', 'Планы потолков и освещения', 'Развёртки и разрезы всех зон', 'Ведомости отделки и материалов', 'Координация с инженерами, кухней и светотехниками'], uk: 'Дизайн-проєкт', items_uk: ['Плани розстановки меблів і загальні плани', 'Плани стель і освітлення', 'Розгортки та розрізи всіх зон', 'Відомості оздоблення й матеріалів', 'Координація з інженерами, кухнею та світлотехніками'] },
    working: { en: 'Construction Documentation', items: ['Detailed plans, sections and elevations for construction', 'Bar, kitchen pass and millwork shop drawings', 'Custom furniture and joinery details', 'Finish, door and hardware schedules', 'Specification of all interior elements'], ru: 'Рабочая документация', items_ru: ['Детальные планы, разрезы и развёртки для строительства', 'Чертежи бара, раздачи кухни и столярных изделий', 'Детали нестандартной мебели и столярки', 'Ведомости отделки, дверей и фурнитуры', 'Спецификация всех элементов интерьера'], uk: 'Робоча документація', items_uk: ['Детальні плани, розрізи та розгортки для будівництва', 'Креслення бару, видачі кухні та столярних виробів', 'Деталі нестандартних меблів і столярки', 'Відомості оздоблення, дверей і фурнітури', 'Специфікація всіх елементів інтер’єру'] },
    ffe: { en: 'FF&E Specification & Procurement', items: ['FF&E schedule with cut sheets, quantities and budget', 'Selection of loose furniture, lighting and tableware', 'Alternative options to meet the project budget', 'Tenders, supplier negotiation and purchase orders', 'Logistics, delivery and installation supervision'], ru: 'FF&E: спецификация и закупка', items_ru: ['Спецификация FF&E с карточками, количеством и бюджетом', 'Подбор мебели, света и посуды', 'Альтернативы под бюджет проекта', 'Тендеры, переговоры с поставщиками и заказы', 'Логистика, поставка и контроль монтажа'], uk: 'FF&E: специфікація та закупівля', items_uk: ['Специфікація FF&E з картками, кількістю та бюджетом', 'Підбір меблів, світла та посуду', 'Альтернативи під бюджет проєкту', 'Тендери, перемовини з постачальниками та замовлення', 'Логістика, постачання та контроль монтажу'] },
    brand: { en: 'Branding', items: ['Naming support, logo and visual identity', 'Menus, signage and way-finding', 'Uniforms, tableware and printed matter', 'Guest journey and touchpoint design', 'Brand guidelines for the operator'], ru: 'Брендинг', items_ru: ['Помощь с неймингом, логотип и фирменный стиль', 'Меню, вывески и навигация', 'Униформа, посуда и печатные материалы', 'Гостевой путь и точки контакта', 'Брендбук для оператора'], uk: 'Брендинг', items_uk: ['Допомога з неймінгом, логотип і фірмовий стиль', 'Меню, вивіски та навігація', 'Уніформа, посуд і друковані матеріали', 'Гостьовий шлях і точки контакту', 'Брендбук для оператора'] },
    super: { en: 'Author Supervision', items: ['Review of contractor submittals and shop drawings', 'Site visits at the key construction stages', 'Approval of samples, mock-ups and prototypes', 'Design clarifications and RFIs during construction', 'Final walk-through and styling before opening'], ru: 'Авторский надзор', items_ru: ['Проверка материалов, образцов и чертежей подрядчика', 'Выезды на объект на ключевых этапах стройки', 'Утверждение образцов, макетов и прототипов', 'Разъяснения по проекту и ответы на вопросы подрядчика', 'Финальный обход и стайлинг перед открытием'], uk: 'Авторський нагляд', items_uk: ['Перевірка матеріалів, зразків і креслень підрядника', 'Виїзди на об’єкт на ключових етапах будівництва', 'Затвердження зразків, макетів і прототипів', 'Роз’яснення щодо проєкту та відповіді на запитання підрядника', 'Фінальний обхід і стайлінг перед відкриттям'] },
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
  typesRu: { restaurant: 'ресторан', bar: 'бар / лаунж', cafe: 'кафе', hotel: 'отель', beach: 'пляжный клуб', other: 'заведение' },
  typesUk: { restaurant: 'ресторан', bar: 'бар / лаунж', cafe: 'кафе', hotel: 'готель', beach: 'пляжний клуб', other: 'заклад' },
}

// hours per role for a 100 m² apartment of normal complexity — Residential
export const RESIDENTIAL = {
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
    concept: { en: 'Concept & Space Planning', items: ['Measured survey analysis and brief', 'Layout options and zoning', 'Concept narrative, references and mood boards', 'Material and colour palette', 'Preliminary 3D views of the main rooms'], ru: 'Концепция и планировка', items_ru: ['Анализ обмеров и техническое задание', 'Варианты планировки и зонирования', 'Идея концепции, референсы и мудборды', 'Палитра материалов и цветов', 'Предварительные 3D-виды основных комнат'], uk: 'Концепція та планування', items_uk: ['Аналіз обмірів і технічне завдання', 'Варіанти планування та зонування', 'Ідея концепції, референси та мудборди', 'Палітра матеріалів і кольорів', 'Попередні 3D-види основних кімнат'] },
    design: { en: 'Design Development & Visualisation', items: ['Furniture and lighting plans', 'Photorealistic 3D visualisations of all rooms', 'Elevations of the key walls', 'Finish schedules and material boards', 'Coordination with engineers and contractors'], ru: 'Дизайн-проект и визуализации', items_ru: ['Планы мебели и освещения', 'Фотореалистичные 3D-визуализации всех комнат', 'Развёртки ключевых стен', 'Ведомости отделки и материалов', 'Координация с инженерами и подрядчиками'], uk: 'Дизайн-проєкт і візуалізації', items_uk: ['Плани меблів і освітлення', 'Фотореалістичні 3D-візуалізації всіх кімнат', 'Розгортки ключових стін', 'Відомості оздоблення й матеріалів', 'Координація з інженерами та підрядниками'] },
    working: { en: 'Construction Documentation', items: ['Demolition and construction plans', 'Ceiling, lighting and electrical layouts', 'Plumbing and floor finish plans', 'Joinery, wardrobe and kitchen shop drawings', 'Door, finish and hardware schedules'], ru: 'Рабочая документация', items_ru: ['Планы демонтажа и монтажа', 'Планы потолков, освещения и электрики', 'Планы сантехники и напольных покрытий', 'Чертежи столярки, гардеробных и кухни', 'Ведомости дверей, отделки и фурнитуры'], uk: 'Робоча документація', items_uk: ['Плани демонтажу та монтажу', 'Плани стель, освітлення та електрики', 'Плани сантехніки та підлогових покриттів', 'Креслення столярки, гардеробних і кухні', 'Відомості дверей, оздоблення та фурнітури'] },
    ffe: { en: 'Furniture, Lighting & Materials', items: ['FF&E schedule with cut sheets and budget', 'Selection of furniture, lighting, textiles and fittings', 'Alternative options to meet the budget', 'Supplier orders and delivery coordination'], ru: 'Мебель, свет и материалы', items_ru: ['Спецификация FF&E с карточками и бюджетом', 'Подбор мебели, света, текстиля и фурнитуры', 'Альтернативы под бюджет', 'Заказы у поставщиков и координация поставок'], uk: 'Меблі, світло та матеріали', items_uk: ['Специфікація FF&E з картками та бюджетом', 'Підбір меблів, світла, текстилю та фурнітури', 'Альтернативи під бюджет', 'Замовлення у постачальників і координація постачань'] },
    decor: { en: 'Decoration & Styling', items: ['Art, accessories and textile selection', 'Window treatments', 'Final styling and installation'], ru: 'Декорирование и стайлинг', items_ru: ['Подбор искусства, аксессуаров и текстиля', 'Оформление окон', 'Финальный стайлинг и установка'], uk: 'Декорування та стайлінг', items_uk: ['Підбір мистецтва, аксесуарів і текстилю', 'Оформлення вікон', 'Фінальний стайлінг і встановлення'] },
    super: { en: 'Author Supervision', items: ['Site visits at the key construction stages', 'Review of contractor questions and shop drawings', 'Approval of samples and mock-ups', 'Final walk-through and snagging'], ru: 'Авторский надзор', items_ru: ['Выезды на объект на ключевых этапах стройки', 'Ответы на вопросы подрядчика и проверка чертежей', 'Утверждение образцов и макетов', 'Финальный обход и приёмка'], uk: 'Авторський нагляд', items_uk: ['Виїзди на об’єкт на ключових етапах будівництва', 'Відповіді на запитання підрядника та перевірка креслень', 'Затвердження зразків і макетів', 'Фінальний обхід і приймання'] },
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
  typesRu: { apartment: 'квартира', penthouse: 'пентхаус', house: 'частный дом', renovation: 'реконструкция квартиры', studio: 'квартира', other: 'частная резиденция' },
  typesUk: { apartment: 'квартира', penthouse: 'пентхаус', house: 'приватний будинок', renovation: 'реконструкція квартири', studio: 'квартира', other: 'приватна резиденція' },
}

export const PRESETS = [HORECA, RESIDENTIAL]
