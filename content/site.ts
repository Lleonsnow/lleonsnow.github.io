import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

const stack = [
  "TypeScript",
  "NestJS",
  "Next.js",
  "React",
  "Prisma",
  "PostgreSQL",
  "Redis",
  "BullMQ",
  "Docker",
  "Nginx",
  "Python",
  "FastAPI",
  "Laravel",
  "Vue",
  "Playwright",
  "LLM / RAG",
  "llama.cpp",
  "Figma",
] as const;

const shared = {
  name: "Leon",
  fullName: "Leon Snow",
  github: {
    url: "https://github.com/Lleonsnow",
    handle: "Lleonsnow",
  },
  telegram: {
    url: "https://t.me/snow_leonx",
    handle: "Leon",
  },
  stack,
} as const;

const copy = {
  ru: {
    role: "Backend · Full-stack · AI-автоматизация",
    tagline: "Платежи · очереди · интеграции · LLM-конвейеры",
    headline: "Делаю рабочие продукты и автоматизирую рутину.",
    bio: "Fullstack-разработчик с уклоном в backend, 5 лет в разработке. Последние проекты: магазин LAQUE на NestJS + Next.js и AI-платформа Nodefy с очередями генераций и биллингом. В свободное время собираю свои AI-инструменты: бота откликов на локальной LLM и конвейер для AI-мультсериала.",
    openTo: "Открыт к ролям backend / full-stack, удалённо",
    githubLabel: "GitHub",
    telegramLabel: "Telegram",
    nav: [
      { path: "/", label: "Главная" },
      { path: "/about", label: "О себе" },
      { path: "/projects", label: "Проекты" },
      { path: "/contact", label: "Контакты" },
    ],
    ui: {
      intro: "Вступление",
      stack: "Стек",
      featured: "Избранные проекты",
      allProjects: "Все проекты",
      contact: "Контакты",
      about: "О себе",
      projects: "Проекты",
      projectsLead:
        "Коммерческие проекты, свои AI-продукты и публичный код.",
      featuredShort: "Избранное",
      more: "Ещё",
      cases: "Свои AI-продукты",
      casesLead:
        "Сделал для себя и пользуюсь сам. Код закрыт, поэтому показываю, как всё устроено.",
      caseMore: "Как это устроено",
      caseReplay: "Повторить",
      caseLog: "пример прогона",
      experience: "Опыт",
      strengthsTitle: "Сильные стороны",
      ctaGithub: "GitHub",
      ctaContact: "Контакты",
      techLine: "TypeScript · NestJS · Python · Laravel · Docker · LLM",
      keyCta: "Написать в Telegram",
      galleryNote:
        "Предпросмотр носит ознакомительный характер: макеты и UI без коммерческих, персональных и иных конфиденциальных данных.",
      mockupNote:
        "UI реализован по дизайн-макетам; после завершения проекта доступ к материалам ограничен, публикация исходников макетов по требованию заказчика не допускается.",
    },
    strengths: [
      {
        title: "AI в продакшене",
        text: "LLM, RAG, OCR и агенты там, где они экономят часы: обработка счетов, бот откликов, голосовой ассистент, видеоконвейер",
      },
      {
        title: "Платежи и деньги",
        text: "ЮKassa, Giberno Pay, Долями, ОФД. Вебхуки с проверкой подписи, идемпотентность, reconcile, атомарное списание",
      },
      {
        title: "Очереди и фоновые задачи",
        text: "BullMQ, DAG-раннер, ретраи с экспоненциальной задержкой, восстановление зависших запусков",
      },
      {
        title: "E-commerce и интеграции",
        text: "Каталоги, заказы, МойСклад, Bitrix24, перенос с WordPress без сброса паролей клиентов",
      },
      {
        title: "Один на весь цикл",
        text: "На трёх проектах был единственным разработчиком: архитектура, код, серверы под стейджинг и прод, тесты, релизы",
      },
      {
        title: "Ширина стека",
        text: "TypeScript (NestJS, Next.js), PHP (Laravel, Filament), Python (FastAPI, aiogram); React, Vue, Angular",
      },
    ],
    experience: [
      {
        period: "май – авг 2026",
        place: "Nodefy",
        role: "Fullstack",
        text: "Node-платформа AI-генерации. Мои около 470 из 510 коммитов: DAG-раннер на BullMQ, биллинг, auth, статусы через SSE, серверы под стейджинг и прод.",
      },
      {
        period: "фев – сен 2026",
        place: "Digital-агентство",
        role: "Fullstack",
        text: "LAQUE Shop: перенос с WordPress на NestJS + Next.js, МойСклад, ЮKassa, Долями, ОФД. Creon: React + GSAP, Express, заявки в Bitrix24.",
      },
      {
        period: "май 2025 – фев 2026",
        place: "Уральская Горная Компания",
        role: "Backend / Fullstack",
        text: "Около 40 сайтов на поддержке. Новый сайт компании UGK Granite с нуля: Laravel API + Filament, Nuxt 3, свой репозиторий деплоя.",
      },
      {
        period: "янв – мар 2025",
        place: "Фриланс",
        role: "Backend",
        text: "Обработка счетов с AI: PDF → OCR → LLM → сверка с заказами на закупку → задача в CRM. Fastify + Prisma, eval на 22 кейсах.",
      },
      {
        period: "июл 2023 – дек 2024",
        place: "Свои проекты",
        role: "Fullstack",
        text: "Pchelka-CRM на NestJS + BullMQ, Telegram-магазин Pchelka, бот онлайн-записи к мастерам.",
      },
      {
        period: "янв – июн 2023",
        place: "Kub8",
        role: "Fullstack",
        text: "Laravel + Vue. Единственный разработчик: серверы, релизы и тесты на мне.",
      },
      {
        period: "май – дек 2022",
        place: "Minority Rights Group",
        role: "Fullstack",
        text: "Talk to Loop: Angular, Node.js, голосовые сценарии через Twilio, пайплайны на AWS.",
      },
      {
        period: "авг 2021 – апр 2022",
        place: "Webdiller",
        role: "Frontend",
        text: "Каталог, фильтры и формы заявок на PHP-сайте без остановки продаж.",
      },
    ],
    cases: [
      {
        id: "bot",
        kicker: "Свой проект · 2026",
        name: "Бот откликов",
        blurb:
          "Ищет вакансии на четырёх площадках, пишет письмо под каждую и ведёт переписку с работодателями.",
        lead: "Написал его для собственного поиска работы. Бот читает вакансию целиком, сверяет её с моим опытом и пишет письмо только из того, что я делал на самом деле. Модель локальная, поэтому тексты вакансий и мои данные никуда не уходят.",
        metrics: [
          { value: 4, label: "площадки: hh.ru, Хабр Карьера, Wellfound, Telegram" },
          { value: 6, label: "типов сообщений различает в чатах" },
          { value: 10, prefix: "~", label: "тыс. строк TypeScript" },
          { value: 85, label: "тестов на Vitest" },
        ],
        stack: "TypeScript · Playwright · SQLite · Zod · llama.cpp · Vitest",
        visual: "terminal",
        lines: [
          "$ npm run scan",
          "hh.ru · Хабр Карьера · Wellfound · Telegram-каналы",
          "найдено 47 новых вакансий",
          "− hard rules: 19 не подошли по стеку, формату, региону",
          "LLM-оценка: из 28 подходят 11",
          "резюме fullstack → письмо → линтер → ревизия",
          "− факт-чек: 1 фраза без подтверждения, удалена",
          "анкета: 6 полей, стаж посчитан кодом",
          "✓ отправлено 11 · отчёт sent-2026-12-07.md",
          "observer: приглашение на созвон → передал Леону",
        ],
        points: [
          {
            title: "Факт-чек письма",
            text: "Модель помечает фразы, которые не подтверждаются моим профилем, а код их вырезает. Список того, что мне нельзя приписывать, лежит в конфиге и попадает в каждый промпт.",
          },
          {
            title: "Линтер стиля и ревизии",
            text: "Шаблонные фразы, длина, привязка к тексту вакансии. Новая версия письма принимается, только если она лучше старой.",
          },
          {
            title: "Защита от prompt injection",
            text: "В вакансиях встречаются инструкции для нейросетей и кодовые слова. Промпт и код отделяют данные от команд.",
          },
          {
            title: "Переписка с работодателями",
            text: "Классификатор отличает вопрос, тестовое, приглашение, отказ и оффер. Тестовые и приглашения бот передаёт мне, на типовые вопросы отвечает сам и перед отправкой перечитывает чат.",
          },
          {
            title: "LLM на 8 ГБ видеопамяти",
            text: "Gemma 4 26B MoE в 4-битном кванте через llama.cpp, контекст 32k. Часть экспертов модели работает на CPU, чтобы влез длинный промпт с профилем.",
          },
          {
            title: "Без дублей и без сюрпризов",
            text: "Если интерфейс hh падает после клика, бот сначала проверяет, не ушёл ли отклик. По умолчанию всё запускается в dry-run, каждый отправленный отклик попадает в отчёт.",
          },
        ],
        note: "Репозиторий закрыт: в нём личные данные и настройки аккаунтов.",
      },
      {
        id: "factory",
        kicker: "Свой проект · 2026",
        name: "Контент-фабрика",
        blurb:
          "AI-мультсериал от сценария до публикации на шести площадках.",
        lead: "Собрал конвейер, который превращает сценарий в готовую серию: кадры, видео сцен, озвучка, монтаж, субтитры. В основе своя сборка node-редактора генеративных графов, ноды монтажа и замены реплик я дописал сам. Готовые серии публикую и веду каналы на YouTube, Instagram, Telegram, VK, VK Видео и Rutube.",
        metrics: [
          { value: 6, label: "сериалов в работе" },
          { value: 150, prefix: "~", label: "сцен в 30 сценариях" },
          { value: 25, prefix: "~", label: "готовых серий" },
          { value: 14.5, prefix: "$", decimals: 1, label: "себестоимость серии" },
        ],
        stack: "NestJS · Prisma · BullMQ · React Flow · ffmpeg · Python · KIE.ai",
        visual: "graph",
        lines: [
          "Сценарий|сцены, реплики, промпты",
          "Кадры|Nano Banana · Flux",
          "Видео сцен|Seedance 480p → 720p",
          "Голос|ElevenLabs · Qwen3-TTS",
          "Монтаж|своя нода на ffmpeg",
          "Субтитры|demucs + faster-whisper",
          "6 площадок|YouTube · Telegram · VK · …",
        ],
        points: [
          {
            title: "Свои ноды",
            text: "«Монтаж» склеивает до 16 клипов и дорожек с переходами и выравниванием громкости, в 9:16 и 16:9. «Замена реплики» переозвучивает одну фразу локальным TTS без перегенерации сцены.",
          },
          {
            title: "Экономика серии",
            text: "Черновик в 480p, финал в 720p, около $14,5 за серию. Стоимость генерации считается до запуска, по длительности клипа.",
          },
          {
            title: "Автосубтитры",
            text: "demucs отделяет голос от музыки, faster-whisper расшифровывает. YouTube получает .srt, остальные площадки получают видео с вшитыми субтитрами.",
          },
          {
            title: "Ведение каналов",
            text: "Под каждую площадку свои описания, лимиты и теги. В Telegram рубрики по дням и полуавтоматический постинг: бот готовит пост, я подтверждаю кнопкой.",
          },
          {
            title: "Посевы у блогеров",
            text: "Отбираю нано- и микроканалы по вовлечённости, а не по числу подписчиков. Отдельный промокод на каждый канал и трекер переговоров от первого письма до регистраций и оплат.",
          },
        ],
        note: "Платформа и сценарии в закрытом репозитории.",
      },
    ],
    featured: [
      {
        name: "LAQUE Shop",
        blurb: "Продакшен-магазин косметики",
        stack: "NestJS · Next.js · Prisma · PostgreSQL · МойСклад · ЮKassa · Docker",
        description:
          "Перенёс магазин с WordPress/WooCommerce на NestJS + Next.js: около 30 идемпотентных ETL-скриптов, пароли клиентов переехали без сброса. Подключил МойСклад, ЮKassa, Долями, ОФД и лояльность, после оплаты работают повторы с экспоненциальной задержкой. Около 470 коммитов, серверы и релизы тоже мои.",
        url: "https://laque-shop.ru",
        gallery: [
          "/media/projects/laque/desktop.png",
          "/media/projects/laque/home.png",
          "/media/projects/laque/mobile.png",
        ],
      },
      {
        name: "nodefy.pro",
        blurb: "Node-платформа AI-генерации",
        stack: "NestJS · Prisma · BullMQ · Redis · React Flow · SSE · Docker",
        description:
          "Пользователь собирает workflow генерации картинок, видео и аудио из нод. Мои около 470 из 510 коммитов: DAG-раннер на BullMQ с кэшем по отпечатку входа, биллинг с HMAC-вебхуками и reconcile, auth с ротацией refresh-токенов, статусы запусков через SSE.",
        url: "https://nodefy.pro",
        mockupNote: true,
      },
      {
        name: "UGK Granite",
        blurb: "Новый сайт Уральской Горной Компании",
        stack: "Laravel 10 · Filament 3 · Nuxt 3 · MySQL · Docker · Nginx · Figma",
        description:
          "Сделал с нуля, когда работал в УГК: каталог продукции из гранита, месторождения, проекты, статьи, регионы и мультиязычность. Проект разделён на три репозитория: frontend на Nuxt 3 с SSR и sitemap, backend на Laravel API с админкой на Filament (роли, журнал действий, медиатека, health-checks) и deploy с Docker Compose для dev и prod, Nginx с блокировкой ботов и автодеплоем. Около 1000 коммитов, UI сначала в Figma.",
        url: null,
        gallery: [
          "/media/projects/granit/figma-home.png",
          "/media/projects/granit/figma-catalog.png",
          "/media/projects/granit/figma-solutions.png",
          "/media/projects/granit/home.jpg",
          "/media/projects/granit/catalog.png",
          "/media/projects/granit/deposits.png",
          "/media/projects/granit/deposit.png",
          "/media/projects/granit/product.png",
          "/media/projects/granit/order.png",
        ],
      },
      {
        name: "Creon",
        blurb: "Сайт маркетингового агентства",
        stack: "React · GSAP · Express · Strapi · Bitrix24 · Docker",
        description:
          "Переписал скролл главной на ScrollTrigger + Lenis, кейсы тянутся из Strapi. На бэкенде Express: zod-валидация, rate limit, заявки с файлами уходят в Bitrix24 и на почту.",
        url: "https://creon-cg.com",
        mockupNote: true,
      },
      {
        name: "Купонатор",
        blurb: "Купоны и сертификаты",
        stack: "Next.js · Prisma · PostgreSQL · Docker · Nginx",
        description:
          "Роли user / merchant / admin, JWT в HttpOnly cookie, rate limit, санитизация HTML, проверка загрузок по magic bytes, импорт XML-фида промокодов Admitad.",
        url: "https://www.kuponator.pro",
        mockupNote: true,
      },
      {
        name: "Голосовой ассистент для созвонов",
        blurb: "Подсказки по базе знаний в реальном времени, без облака",
        stack: "Python · ONNX · RAG · llama.cpp · SSE",
        description:
          "Слушает разговор и подсказывает специалисту ответ. Распознавание GigaAM (ONNX), гибридный поиск по 600+ разделам базы знаний, Qwen 9B локально через llama.cpp, окно подсказок через SSE. Качество проверяю переигровкой журналов сессий.",
        url: null,
      },
      {
        name: "Talk to Loop (MRG)",
        blurb: "Гуманитарная feedback-платформа",
        stack: "Angular · Node.js · Twilio · WhatsApp · AWS",
        description:
          "Платформа анонимного мультиязычного фидбека для Minority Rights Group. Делал голосовые сценарии через Twilio, WhatsApp-бота, правил пайплайны на AWS и фронт на Angular.",
        url: "https://minorityrights.org/talk-to-loop/",
        mockupNote: true,
      },
      {
        name: "Академия КУБ8",
        blurb: "Персонализированные курсы академии",
        stack: "Laravel · Vue · MySQL",
        description:
          "Индивидуальные траектории обучения, прогресс по программе «Ключ», пакеты Мастер / Эксперт и сопровождение кураторов. Был единственным разработчиком.",
        url: "https://kub-8.com/academy/",
      },
      {
        name: "Pchelka",
        blurb: "Telegram-магазин",
        stack: "Aiogram 3 · Django / DRF · Next.js Mini App · PostgreSQL · Docker",
        description:
          "Каталог, корзина и заказы прямо в Telegram: бот и Mini App на общей PostgreSQL, проверка initData по HMAC, уведомления из Django через on_commit.",
        url: "https://github.com/Lleonsnow/Pchelka",
      },
      {
        name: "banking-system",
        blurb: "Двойная запись / ledger",
        stack: "NestJS · TypeORM · React · PostgreSQL · Docker · JWT",
        description:
          "Переводы, обмен USD/EUR и честный ledger. API + дашборд, Swagger, юнит-тесты.",
        url: "https://github.com/Lleonsnow/banking-system",
      },
      {
        name: "TraceDock",
        blurb: "Observability-платформа, pet-проект",
        stack: "NestJS · RabbitMQ · ClickHouse · TypeScript",
        description:
          "Микросервисы: приём событий в RabbitMQ с DLQ, батчевая запись в ClickHouse, алерты в Slack, Telegram и на почту.",
        url: null,
      },
    ],
    more: [
      {
        name: "Pchelka-CRM",
        blurb: "CRM и клиентский портал веб-студии: RBAC, чаты на WebSocket, шифрование доступов AES-256-GCM",
        stack: "NestJS, Prisma, BullMQ, Next.js",
        url: null,
      },
      {
        name: "file-exchange-task",
        blurb: "Файловый pipeline-бэкенд: api → services → repositories, pytest / mypy / ruff",
        stack: "FastAPI, Celery, Redis, PostgreSQL",
        url: "https://github.com/Lleonsnow/file-exchange-task",
      },
      {
        name: "credit-risk-summary",
        blurb: "Риск-сводка кредитного портфеля: семантическая модель в YAML и дашборд",
        stack: "PostgreSQL, YAML, Vega-Lite",
        url: "https://github.com/Lleonsnow/credit-risk-summary",
      },
      {
        name: "table_task",
        blurb: "UI на 1M строк: фильтры, DnD, infinite scroll",
        stack: "Next.js, Express, Docker",
        url: "https://github.com/Lleonsnow/table_task",
      },
      {
        name: "digital-business-card",
        blurb: "GraphQL API визитки",
        stack: "NestJS, Prisma, Docker",
        url: "https://github.com/Lleonsnow/digital-business-card",
      },
      {
        name: "girl",
        blurb: "Личный сайт + CMS",
        stack: "Nuxt 3, Django, PostgreSQL",
        url: "https://github.com/Lleonsnow/girl",
      },
    ],
  },
  en: {
    role: "Backend · Full-stack · AI automation",
    tagline: "Payments · queues · integrations · LLM pipelines",
    headline: "I ship working products and automate the busywork.",
    bio: "Backend-leaning full-stack developer with 5 years in development. Recent work: the LAQUE store on NestJS + Next.js and the Nodefy AI platform with generation queues and billing. On the side I build my own AI tools: a job application bot on a local LLM and a production line for an AI cartoon series.",
    openTo: "Open to remote backend / full-stack roles",
    githubLabel: "GitHub",
    telegramLabel: "Telegram",
    nav: [
      { path: "/", label: "Home" },
      { path: "/about", label: "About" },
      { path: "/projects", label: "Projects" },
      { path: "/contact", label: "Contact" },
    ],
    ui: {
      intro: "Intro",
      stack: "Stack",
      featured: "Featured projects",
      allProjects: "All projects",
      contact: "Contact",
      about: "About",
      projects: "Projects",
      projectsLead: "Client work, my own AI products, and public code.",
      featuredShort: "Featured",
      more: "More",
      cases: "My own AI products",
      casesLead:
        "Built for myself, used by me. The code is private, so here is how it works.",
      caseMore: "How it works",
      caseReplay: "Replay",
      caseLog: "sample run",
      experience: "Experience",
      strengthsTitle: "Strengths",
      ctaGithub: "GitHub",
      ctaContact: "Contact",
      techLine: "TypeScript · NestJS · Python · Laravel · Docker · LLM",
      keyCta: "Message on Telegram",
      galleryNote:
        "Preview is for reference only: UI mockups without commercial, personal, or other confidential data.",
      mockupNote:
        "UI was built from design mockups; after project completion access to design materials was restricted, and the client does not permit publishing the original mockups.",
    },
    strengths: [
      {
        title: "AI in production",
        text: "LLMs, RAG, OCR and agents where they save hours: invoice processing, a job application bot, a voice assistant, a video pipeline",
      },
      {
        title: "Payments and money",
        text: "YooKassa, Giberno Pay, BNPL, fiscal receipts. Signed webhooks, idempotency, reconciliation, atomic balance charges",
      },
      {
        title: "Queues and background jobs",
        text: "BullMQ, a DAG runner, retries with exponential backoff, recovery of stuck runs",
      },
      {
        title: "E-commerce and integrations",
        text: "Catalogs, orders, MoySklad, Bitrix24, a WordPress migration that kept customer passwords",
      },
      {
        title: "Whole loop, solo",
        text: "Sole developer on three projects: architecture, code, staging and production servers, tests, releases",
      },
      {
        title: "Stack range",
        text: "TypeScript (NestJS, Next.js), PHP (Laravel, Filament), Python (FastAPI, aiogram); React, Vue, Angular",
      },
    ],
    experience: [
      {
        period: "May – Aug 2026",
        place: "Nodefy",
        role: "Full-stack",
        text: "Node-based AI generation platform. About 470 of 510 commits are mine: a BullMQ DAG runner, billing, auth, SSE run statuses, staging and production servers.",
      },
      {
        period: "Feb – Sep 2026",
        place: "Digital agency",
        role: "Full-stack",
        text: "LAQUE Shop: migration from WordPress to NestJS + Next.js, MoySklad, YooKassa, BNPL, fiscal receipts. Creon: React + GSAP, Express, Bitrix24 leads.",
      },
      {
        period: "May 2025 – Feb 2026",
        place: "Ural Mining Company",
        role: "Backend / Full-stack",
        text: "Maintained about 40 websites. Built the new UGK Granite company site from scratch: Laravel API + Filament, Nuxt 3, a dedicated deploy repository.",
      },
      {
        period: "Jan – Mar 2025",
        place: "Freelance",
        role: "Backend",
        text: "AI invoice processing: PDF → OCR → LLM → purchase order matching → CRM task. Fastify + Prisma, evaluated on 22 cases.",
      },
      {
        period: "Jul 2023 – Dec 2024",
        place: "Own projects",
        role: "Full-stack",
        text: "Pchelka-CRM on NestJS + BullMQ, the Pchelka Telegram shop, a booking bot for beauty masters.",
      },
      {
        period: "Jan – Jun 2023",
        place: "Kub8",
        role: "Full-stack",
        text: "Laravel + Vue. Sole developer: servers, releases and testing.",
      },
      {
        period: "May – Dec 2022",
        place: "Minority Rights Group",
        role: "Full-stack",
        text: "Talk to Loop: Angular, Node.js, Twilio voice flows, AWS pipelines.",
      },
      {
        period: "Aug 2021 – Apr 2022",
        place: "Webdiller",
        role: "Frontend",
        text: "Catalog, filters and lead forms on a live PHP store.",
      },
    ],
    cases: [
      {
        id: "bot",
        kicker: "Own project · 2026",
        name: "Job application bot",
        blurb:
          "Finds vacancies on four platforms, writes a letter for each one and keeps up the conversation with employers.",
        lead: "I wrote it for my own job search. The bot reads the whole vacancy, checks it against my experience and writes a letter only from things I have actually done. The model runs locally, so neither the vacancies nor my data leave my machine.",
        metrics: [
          { value: 4, label: "platforms: hh.ru, Habr Career, Wellfound, Telegram" },
          { value: 6, label: "message types told apart in chats" },
          { value: 10, prefix: "~", label: "k lines of TypeScript" },
          { value: 85, label: "Vitest tests" },
        ],
        stack: "TypeScript · Playwright · SQLite · Zod · llama.cpp · Vitest",
        visual: "terminal",
        lines: [
          "$ npm run scan",
          "hh.ru · Habr Career · Wellfound · Telegram channels",
          "47 new vacancies found",
          "− hard rules: 19 rejected on stack, format, region",
          "LLM score: 11 of 28 are a fit",
          "fullstack resume → letter → linter → revision",
          "− fact check: 1 unsupported sentence removed",
          "questionnaire: 6 fields, experience computed in code",
          "✓ 11 sent · report sent-2026-12-07.md",
          "observer: call invitation → handed to Leon",
        ],
        points: [
          {
            title: "Letter fact check",
            text: "The model flags sentences my profile does not back up, and code cuts them out. A list of things I must never claim lives in config and goes into every prompt.",
          },
          {
            title: "Style linter and revisions",
            text: "Stock phrases, length, ties to the vacancy text. A new draft is accepted only if it beats the previous one.",
          },
          {
            title: "Prompt injection guard",
            text: "Vacancies sometimes hide instructions for AI or code words. The prompt and the code keep data apart from commands.",
          },
          {
            title: "Employer conversations",
            text: "A classifier tells a question from a test task, an invitation, a rejection or an offer. Test tasks and invitations come to me; routine questions get an answer after the bot re-reads the chat.",
          },
          {
            title: "An LLM on 8 GB of VRAM",
            text: "Gemma 4 26B MoE in a 4-bit quant on llama.cpp with a 32k context. Some experts run on the CPU so the long profile prompt fits.",
          },
          {
            title: "No duplicates, no surprises",
            text: "If the hh UI fails after a click, the bot checks whether the application went through before retrying. Everything starts in dry-run, and every sent application lands in a report.",
          },
        ],
        note: "The repository is private: it holds personal data and account settings.",
      },
      {
        id: "factory",
        kicker: "Own project · 2026",
        name: "Content factory",
        blurb: "An AI cartoon series from script to publishing on six platforms.",
        lead: "I built a pipeline that turns a script into a finished episode: frames, scene videos, voices, editing, subtitles. It runs on my own build of a generative node editor; I wrote the editing and line-replacement nodes myself. I publish the episodes and run the channels on YouTube, Instagram, Telegram, VK, VK Video and Rutube.",
        metrics: [
          { value: 6, label: "series in progress" },
          { value: 150, prefix: "~", label: "scenes across 30 scripts" },
          { value: 25, prefix: "~", label: "finished episodes" },
          { value: 14.5, prefix: "$", decimals: 1, label: "cost per episode" },
        ],
        stack: "NestJS · Prisma · BullMQ · React Flow · ffmpeg · Python · KIE.ai",
        visual: "graph",
        lines: [
          "Script|scenes, lines, prompts",
          "Frames|Nano Banana · Flux",
          "Scene video|Seedance 480p → 720p",
          "Voice|ElevenLabs · Qwen3-TTS",
          "Editing|custom ffmpeg node",
          "Subtitles|demucs + faster-whisper",
          "6 platforms|YouTube · Telegram · VK · …",
        ],
        points: [
          {
            title: "Custom nodes",
            text: "“Montage” joins up to 16 clips and tracks with transitions and loudness normalization, in 9:16 and 16:9. “Line replace” re-voices one sentence with a local TTS without regenerating the scene.",
          },
          {
            title: "Episode economics",
            text: "Drafts in 480p, final in 720p, about $14.5 per episode. Generation cost is computed before the run, from clip duration.",
          },
          {
            title: "Auto subtitles",
            text: "demucs separates voice from music, faster-whisper transcribes. YouTube gets an .srt, other platforms get video with burned-in subtitles.",
          },
          {
            title: "Running the channels",
            text: "Each platform gets its own descriptions, limits and tags. Telegram has daily rubrics and semi-automatic posting: a bot drafts the post, I approve it with a button.",
          },
          {
            title: "Influencer seeding",
            text: "I pick nano and micro channels by engagement, not follower count. One promo code per channel and a deal tracker from first email to sign-ups and payments.",
          },
        ],
        note: "The platform and scripts live in a private repository.",
      },
    ],
    featured: [
      {
        name: "LAQUE Shop",
        blurb: "Production cosmetics store",
        stack: "NestJS · Next.js · Prisma · PostgreSQL · MoySklad · YooKassa · Docker",
        description:
          "Moved the store from WordPress/WooCommerce to NestJS + Next.js: about 30 idempotent ETL scripts, and customer passwords carried over without a reset. Connected MoySklad, YooKassa, BNPL, fiscal receipts and loyalty, with post-payment retries on exponential backoff. About 470 commits, servers and releases included.",
        url: "https://laque-shop.ru",
        gallery: [
          "/media/projects/laque/desktop.png",
          "/media/projects/laque/home.png",
          "/media/projects/laque/mobile.png",
        ],
      },
      {
        name: "nodefy.pro",
        blurb: "Node-based AI generation platform",
        stack: "NestJS · Prisma · BullMQ · Redis · React Flow · SSE · Docker",
        description:
          "Users build image, video and audio generation workflows out of nodes. About 470 of 510 commits are mine: a BullMQ DAG runner with input-fingerprint caching, billing with HMAC webhooks and reconciliation, auth with refresh token rotation, run statuses over SSE.",
        url: "https://nodefy.pro",
        mockupNote: true,
      },
      {
        name: "UGK Granite",
        blurb: "New website for Ural Mining Company",
        stack: "Laravel 10 · Filament 3 · Nuxt 3 · MySQL · Docker · Nginx · Figma",
        description:
          "Built from scratch while at UGK: a granite product catalog, quarries, projects, articles, regions and multiple languages. The project is split into three repositories: a Nuxt 3 frontend with SSR and sitemaps, a Laravel API backend with a Filament admin (roles, activity log, media library, health checks), and deploy with Docker Compose for dev and prod, Nginx bot blocking and auto-deploy. About 1,000 commits, UI designed in Figma first.",
        url: null,
        gallery: [
          "/media/projects/granit/figma-home.png",
          "/media/projects/granit/figma-catalog.png",
          "/media/projects/granit/figma-solutions.png",
          "/media/projects/granit/home.jpg",
          "/media/projects/granit/catalog.png",
          "/media/projects/granit/deposits.png",
          "/media/projects/granit/deposit.png",
          "/media/projects/granit/product.png",
          "/media/projects/granit/order.png",
        ],
      },
      {
        name: "Creon",
        blurb: "Marketing agency website",
        stack: "React · GSAP · Express · Strapi · Bitrix24 · Docker",
        description:
          "Rewrote the home page scroll on ScrollTrigger + Lenis, case studies come from Strapi. The Express backend got zod validation, rate limiting, and leads with attachments sent to Bitrix24 and email.",
        url: "https://creon-cg.com",
        mockupNote: true,
      },
      {
        name: "Kuponator",
        blurb: "Coupons and gift certificates",
        stack: "Next.js · Prisma · PostgreSQL · Docker · Nginx",
        description:
          "user / merchant / admin roles, JWT in HttpOnly cookies, rate limiting, HTML sanitization, upload checks by magic bytes, Admitad XML promo feed import.",
        url: "https://www.kuponator.pro",
        mockupNote: true,
      },
      {
        name: "Voice assistant for calls",
        blurb: "Real-time knowledge base hints, no cloud",
        stack: "Python · ONNX · RAG · llama.cpp · SSE",
        description:
          "Listens to a call and suggests an answer to the specialist. GigaAM speech recognition (ONNX), hybrid search over 600+ knowledge base sections, Qwen 9B locally via llama.cpp, a hint window over SSE. Quality is checked by replaying session logs.",
        url: null,
      },
      {
        name: "Talk to Loop (MRG)",
        blurb: "Humanitarian feedback platform",
        stack: "Angular · Node.js · Twilio · WhatsApp · AWS",
        description:
          "Anonymous multilingual feedback platform for Minority Rights Group. I worked on Twilio voice flows, the WhatsApp bot, AWS pipeline fixes and the Angular frontend.",
        url: "https://minorityrights.org/talk-to-loop/",
        mockupNote: true,
      },
      {
        name: "KUB8 Academy",
        blurb: "Personalized academy courses",
        stack: "Laravel · Vue · MySQL",
        description:
          "Individual learning paths, progress through the Key programme, Master / Expert packages and curator support. I was the only developer.",
        url: "https://kub-8.com/academy/",
      },
      {
        name: "Pchelka",
        blurb: "Telegram shop",
        stack: "Aiogram 3 · Django / DRF · Next.js Mini App · PostgreSQL · Docker",
        description:
          "Catalog, cart and orders inside Telegram: the bot and the Mini App share one PostgreSQL, initData is verified by HMAC, Django sends bot notifications via on_commit.",
        url: "https://github.com/Lleonsnow/Pchelka",
      },
      {
        name: "banking-system",
        blurb: "Double-entry ledger",
        stack: "NestJS · TypeORM · React · PostgreSQL · Docker · JWT",
        description:
          "Transfers, USD/EUR exchange and a real ledger for money integrity. API + dashboard, Swagger, unit tests.",
        url: "https://github.com/Lleonsnow/banking-system",
      },
      {
        name: "TraceDock",
        blurb: "Observability platform, pet project",
        stack: "NestJS · RabbitMQ · ClickHouse · TypeScript",
        description:
          "Microservices: event ingest into RabbitMQ with a DLQ, batched writes to ClickHouse, alerts to Slack, Telegram and email.",
        url: null,
      },
    ],
    more: [
      {
        name: "Pchelka-CRM",
        blurb: "CRM and client portal for a web studio: RBAC, WebSocket chats, AES-256-GCM credential encryption",
        stack: "NestJS, Prisma, BullMQ, Next.js",
        url: null,
      },
      {
        name: "file-exchange-task",
        blurb: "File pipeline backend: api → services → repositories, pytest / mypy / ruff",
        stack: "FastAPI, Celery, Redis, PostgreSQL",
        url: "https://github.com/Lleonsnow/file-exchange-task",
      },
      {
        name: "credit-risk-summary",
        blurb: "Credit portfolio risk summary: YAML semantic model and a dashboard",
        stack: "PostgreSQL, YAML, Vega-Lite",
        url: "https://github.com/Lleonsnow/credit-risk-summary",
      },
      {
        name: "table_task",
        blurb: "1M-row UI: filters, DnD, infinite scroll",
        stack: "Next.js, Express, Docker",
        url: "https://github.com/Lleonsnow/table_task",
      },
      {
        name: "digital-business-card",
        blurb: "Business card GraphQL API",
        stack: "NestJS, Prisma, Docker",
        url: "https://github.com/Lleonsnow/digital-business-card",
      },
      {
        name: "girl",
        blurb: "Personal site + CMS",
        stack: "Nuxt 3, Django, PostgreSQL",
        url: "https://github.com/Lleonsnow/girl",
      },
    ],
  },
} as const;

export function getSite(locale: Locale) {
  const t = copy[locale];
  return {
    locale,
    name: shared.name,
    fullName: shared.fullName,
    role: t.role,
    tagline: t.tagline,
    headline: t.headline,
    bio: t.bio,
    openTo: t.openTo,
    github: { ...shared.github, label: t.githubLabel },
    telegram: { ...shared.telegram, label: t.telegramLabel },
    nav: t.nav.map((item) => ({
      href: localizedPath(locale, item.path),
      path: item.path,
      label: item.label,
    })),
    ui: t.ui,
    strengths: t.strengths,
    experience: t.experience,
    cases: t.cases,
    stack: shared.stack,
    featured: t.featured,
    more: t.more,
  };
}

export type SiteContent = ReturnType<typeof getSite>;
