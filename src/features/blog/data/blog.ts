import type { Locale } from "@/i18n/routing";

interface PostBase {
  slug: string;
  category: string;
  /** ISO date; shown through formatPostDate. */
  date: string;
  tags: string[];
}

interface PostContent {
  title: string;
  excerpt: string;
  content: { heading?: string; body: string }[];
}

export type BlogPost = PostBase & PostContent;

/* ── Language-independent fields, newest first ── */
const BASE: PostBase[] = [
  { slug: "react-server-components", category: "React", date: "2026-04-15", tags: ["React", "Performance"] },
  { slug: "typescript-frontend-architecture", category: "TypeScript", date: "2026-03-02", tags: ["TypeScript", "Architecture"] },
  { slug: "css-grid-flexbox", category: "CSS", date: "2026-02-18", tags: ["CSS", "Layout"] },
  { slug: "nextjs-performance-tips", category: "Performance", date: "2026-01-10", tags: ["Next.js", "Performance"] },
  { slug: "react-hooks-patterns", category: "React", date: "2025-12-25", tags: ["React", "Hooks"] },
  { slug: "tailwind-best-practices", category: "CSS", date: "2025-12-05", tags: ["CSS", "Tailwind"] },
];

/* ── Localized content ── */
const CONTENT: Record<Locale, Record<string, PostContent>> = {
  uz: {
    "react-server-components": {
      title: "React Server Components — amaliy qo'llanma",
      excerpt: "RSC qanday ishlaydi va loyihalaringizda qanday qo'llash mumkinligi haqida to'liq ko'rsatma.",
      content: [
        { body: "React Server Components (RSC) — React 18 bilan taqdim etilgan yangi arxitektura. U komponentlarni server tomonida render qilishga imkon beradi, bu esa JavaScript bundle hajmini kamaytiradi va sahifa yuklash tezligini oshiradi." },
        { heading: "RSC nima?", body: "Server Components — bu faqat server tomonida ishlaydigan React komponentlari. Ular brauzerga JavaScript sifatida yetib bormaydi, faqat tayyor HTML ko'rinishida keladi. Bu ayniqsa ma'lumotlar bazasiga murojaat qiluvchi yoki katta kutubxonalar ishlatiladigan komponentlar uchun juda foydali." },
        { heading: "Client vs Server Components", body: "Standart React komponentlari (\"use client\") brauzerda ishlaydi va interaktivlikni ta'minlaydi. Server Components esa server tomonida ishlaydi — ular useState, useEffect kabi hooklarni ishlatol olmaydi, lekin to'g'ridan-to'g'ri ma'lumotlar bazasiga murojaat qila oladi." },
        { heading: "Qachon ishlatish kerak?", body: "Statik kontent, ma'lumotlar bazasidan ma'lumot olish, katta kutubxonalar (markdown parser, chart kutubxonalari) uchun Server Components ideal. Forma, modal, animatsiya kabi interaktiv qismlar uchun esa Client Components kerak." },
        { heading: "Next.js da RSC", body: "Next.js App Router'da barcha komponentlar default sifatida Server Component hisoblanadi. Interaktivlik kerak bo'lsa, fayl boshiga 'use client' direktiva qo'shiladi. Bu arxitektura loyihaning performance'ini sezilarli yaxshilaydi." },
      ],
    },
    "typescript-frontend-architecture": {
      title: "TypeScript bilan kuchli frontend arxitektura",
      excerpt: "Katta loyihalarda type safety va code maintainability qanday ta'minlanadi.",
      content: [
        { body: "TypeScript — JavaScript'ning tip xavfsizligini ta'minlovchi superset'i. Katta frontend loyihalarida TypeScript ishlatish kodni boshqarishni ancha osonlashtiradi va xatolarni oldindan aniqlaydi." },
        { heading: "Feature-module arxitektura", body: "Loyihani feature modullarga ajratish — zamonaviy frontend arxitekturasining asosi. Har bir feature o'z komponentlari, hook'lari, turlari va utilitalari bilan mustaqil modul sifatida yashaydi. Bu kodni topish va o'zgartirishni osonlashtiradi." },
        { heading: "Type definition strategiyalari", body: "Interface va Type alias'larni to'g'ri ishlatish muhim. Umumiy turlarni shared/types papkasida saqlash, feature-specific turlarni esa o'z modulida joylashtirish — bu pattern katta jamoalarda ishlashda juda samarali." },
        { heading: "Strict mode va linting", body: "TypeScript'ning strict modeni yoqish va ESLint bilan birga ishlatish xatolarni oldindan topishga yordam beradi. tsconfig.json'da strictNullChecks, noImplicitAny kabi qoidalarni yoqib qo'yish muhim." },
      ],
    },
    "css-grid-flexbox": {
      title: "CSS Grid va Flexbox: real loyihalarda",
      excerpt: "Qachon Grid, qachon Flexbox ishlatish kerak — amaliy misollar bilan.",
      content: [
        { body: "CSS Grid va Flexbox — zamonaviy veb-dizayndagi ikki asosiy layout tizimi. Ularning farqini va qaysi vaziyatda qaysi birini ishlatishni bilish har bir frontend dasturchisi uchun zarur." },
        { heading: "Flexbox — bir o'qli tartib", body: "Flexbox asosan bir yo'nalishda (gorizontal yoki vertikal) elementlarni joylashtirish uchun mo'ljallangan. Navigatsiya bar, button guruhlari, card ichidagi elementlar — bular uchun Flexbox ideal tanlov." },
        { heading: "CSS Grid — ikki o'qli tartib", body: "Grid tizimi ikki o'q bo'ylab (qator va ustun) elementlarni boshqarish imkonini beradi. Sahifaning asosiy layout'i, karta to'plamlari, gallery — Grid bu vazifalarni ancha oson hal qiladi." },
        { heading: "Qaysi birini tanlash kerak?", body: "Oddiy qoida: agar elementlar bir qatorga yoki bir ustunga joylashtirilyapti — Flexbox. Agar ikki o'qda ham boshqarish kerak bo'lsa — Grid. Ko'p hollarda ikkisini birga ishlatish eng yaxshi natija beradi." },
      ],
    },
    "nextjs-performance-tips": {
      title: "Next.js da performance optimallashtirish",
      excerpt: "Image optimization, lazy loading, bundle size kamaytirish — barcha usullar bir joyda.",
      content: [
        { body: "Next.js loyihasini tezlashtirish uchun bir nechta asosiy usullar mavjud. Ularni to'g'ri qo'llash sahifaning Core Web Vitals ko'rsatkichlarini sezilarli yaxshilaydi." },
        { heading: "Image optimallashtirish", body: "Next.js'ning Image komponenti rasmlarni avtomatik optimallashtiradi: WebP formatiga o'tkazadi, lazy loading qo'shadi va responsive rasmlar yaratadi. next/image'ni doim oddiy <img> o'rniga ishlating." },
        { heading: "Bundle size kamaytirish", body: "dynamic import() bilan katta komponentlarni lazy load qilish bundle hajmini kamaytiradi. Bundle analyzer orqali qaysi kutubxonalar ko'p joy egallaganligi ko'rish mumkin." },
        { heading: "Server Components va caching", body: "App Router'dagi Server Components va fetch() ning built-in caching mexanizmi sahifani tezlashtiradi. revalidate parametrini to'g'ri sozlash server load'ni kamaytiradi." },
      ],
    },
    "react-hooks-patterns": {
      title: "Custom hooks: eng yaxshi patterns",
      excerpt: "useLocalStorage, useFetch, useDebounce — real loyihalarda ishlatiladigan custom hooklar.",
      content: [
        { body: "Custom hooks — React'da logikani qayta ishlatishning eng qulay usuli. Ular komponentlardan murakkab mantiqni ajratib, kod bazasini tozaroq va test qilish osonroq qiladi." },
        { heading: "useLocalStorage", body: "localStorage bilan ishlashni encapsulate qiladigan bu hook qiymatni localStorage'da saqlaydi va state o'zgarganda yangilaydi. SSR bilan ishlaganda typeof window tekshiruvi zarur." },
        { heading: "useFetch", body: "API'lardan ma'lumot olish uchun universal hook. Loading, error va data holatlarini boshqaradi, AbortController orqali unmount vaqtida so'rovni bekor qiladi." },
        { heading: "useDebounce", body: "Foydalanuvchi kiritayotgan qiymatni delay bilan yangilaydigan hook — qidiruv inputlari uchun ideal. Bu server'ga ortiqcha so'rov yuborilishining oldini oladi." },
      ],
    },
    "tailwind-best-practices": {
      title: "Tailwind CSS best practices",
      excerpt: "Katta loyihalarda Tailwind'ni tartibli ishlatish — komponentlar, qoidalar va maslahatlar.",
      content: [
        { body: "Tailwind CSS kichik loyihalarda juda qulay, lekin katta jamoalarda ishlaganda bir nechta yaxshi qoidalarni bilish muhim. Aks holda className'lar nazoratdan chiqib ketishi mumkin." },
        { heading: "Komponentlashtirish", body: "Bir xil class'lar to'plamini qayta-qayta yozish o'rniga, React komponentlari yarating. Button, Card, Badge — bular alohida komponent sifatida ajratilsa, kelajakda o'zgartirishlar osonlashadi." },
        { heading: "Design tokens", body: "tailwind.config.ts'da loyiha uchun maxsus ranglar, fontlar va o'lchamlarni aniqlang. Arbitrary qiymatlar ([14px], [#5b8def]) o'rniga semantic tokenlar ishlating — bu consistency'ni ta'minlaydi." },
        { heading: "clsx va cva", body: "Shartli class'lar uchun clsx yoki cva kutubxonalarini ishlating. Bu uzoq ternary operatorlar o'rniga toza va o'qimli kod yozishga yordam beradi." },
      ],
    },
  },

  en: {
    "react-server-components": {
      title: "React Server Components: a practical guide",
      excerpt: "How RSC works and how to use it in your own projects.",
      content: [
        { body: "React Server Components (RSC) are a new architecture introduced with React 18. They let components render on the server, which shrinks the JavaScript bundle and makes pages load faster." },
        { heading: "What is RSC?", body: "Server Components are React components that run only on the server. They never reach the browser as JavaScript, only as finished HTML. This is especially useful for components that query a database or depend on large libraries." },
        { heading: "Client vs Server Components", body: "Regular React components (\"use client\") run in the browser and provide interactivity. Server Components run on the server: they can't use hooks such as useState or useEffect, but they can query the database directly." },
        { heading: "When should you use them?", body: "Server Components are ideal for static content, database reads and large libraries such as markdown parsers or charting tools. Interactive parts such as forms, modals and animations need Client Components." },
        { heading: "RSC in Next.js", body: "In the Next.js App Router every component is a Server Component by default. When you need interactivity, add the 'use client' directive at the top of the file. This architecture noticeably improves a project's performance." },
      ],
    },
    "typescript-frontend-architecture": {
      title: "A strong frontend architecture with TypeScript",
      excerpt: "How to keep large projects type-safe and maintainable.",
      content: [
        { body: "TypeScript is a superset of JavaScript that adds type safety. In large frontend projects it makes code much easier to manage and catches mistakes early." },
        { heading: "Feature-module architecture", body: "Splitting a project into feature modules is the basis of modern frontend architecture. Each feature lives as an independent module with its own components, hooks, types and utilities. That makes code easier to find and change." },
        { heading: "Strategies for type definitions", body: "It pays to use interfaces and type aliases properly. Keep shared types in a shared/types folder and feature-specific types inside their own module. This pattern works very well in large teams." },
        { heading: "Strict mode and linting", body: "Turning on TypeScript's strict mode and pairing it with ESLint helps you find mistakes early. Enable rules such as strictNullChecks and noImplicitAny in tsconfig.json." },
      ],
    },
    "css-grid-flexbox": {
      title: "CSS Grid and Flexbox in real projects",
      excerpt: "When to use Grid and when to use Flexbox, with practical examples.",
      content: [
        { body: "CSS Grid and Flexbox are the two main layout systems in modern web design. Every frontend developer should know how they differ and which one fits which situation." },
        { heading: "Flexbox: one-dimensional layout", body: "Flexbox is designed mainly for placing items in one direction, horizontal or vertical. It is ideal for navigation bars, button groups and the contents of a card." },
        { heading: "CSS Grid: two-dimensional layout", body: "Grid lets you control items along two axes, rows and columns. The main page layout, sets of cards and galleries are all much easier with Grid." },
        { heading: "Which one should you choose?", body: "A simple rule: if items go in a single row or column, use Flexbox. If you need control over both axes, use Grid. Often the best result comes from using them together." },
      ],
    },
    "nextjs-performance-tips": {
      title: "Optimizing performance in Next.js",
      excerpt: "Image optimization, lazy loading and a smaller bundle, all in one place.",
      content: [
        { body: "There are a few key ways to speed up a Next.js project. Applied properly, they noticeably improve a page's Core Web Vitals." },
        { heading: "Optimizing images", body: "The Next.js Image component optimizes images automatically: it converts them to WebP, adds lazy loading and creates responsive sizes. Always use next/image instead of a plain <img>." },
        { heading: "Reducing bundle size", body: "Lazy loading large components with dynamic import() reduces the bundle size. A bundle analyzer shows which libraries take up the most space." },
        { heading: "Server Components and caching", body: "Server Components in the App Router and the caching options of fetch() speed up the page. Setting revalidate correctly reduces server load." },
      ],
    },
    "react-hooks-patterns": {
      title: "Custom hooks: the best patterns",
      excerpt: "useLocalStorage, useFetch and useDebounce: custom hooks used in real projects.",
      content: [
        { body: "Custom hooks are the most convenient way to reuse logic in React. They pull complex logic out of components, which keeps the codebase cleaner and easier to test." },
        { heading: "useLocalStorage", body: "This hook wraps the work with localStorage: it stores the value there and updates it when the state changes. With SSR, a typeof window check is required." },
        { heading: "useFetch", body: "A general-purpose hook for loading data from APIs. It manages the loading, error and data states, and cancels the request on unmount with AbortController." },
        { heading: "useDebounce", body: "A hook that updates the value a user is typing after a delay, ideal for search inputs. It prevents unnecessary requests to the server." },
      ],
    },
    "tailwind-best-practices": {
      title: "Tailwind CSS best practices",
      excerpt: "Keeping Tailwind tidy in large projects: components, rules and tips.",
      content: [
        { body: "Tailwind CSS is very convenient in small projects, but in large teams it helps to know a few good rules. Otherwise the classNames can get out of control." },
        { heading: "Extract components", body: "Instead of writing the same set of classes again and again, create React components. When Button, Card and Badge are separate components, later changes become easier." },
        { heading: "Design tokens", body: "Define your project's own colors, fonts and sizes in tailwind.config.ts. Use semantic tokens instead of arbitrary values ([14px], [#5b8def]) to keep things consistent." },
        { heading: "clsx and cva", body: "Use the clsx or cva libraries for conditional classes. They help you write clean, readable code instead of long ternary operators." },
      ],
    },
  },

  ru: {
    "react-server-components": {
      title: "React Server Components: практическое руководство",
      excerpt: "Как работает RSC и как применять его в своих проектах.",
      content: [
        { body: "React Server Components (RSC) — новая архитектура, представленная вместе с React 18. Она позволяет рендерить компоненты на сервере, что уменьшает размер JavaScript-бандла и ускоряет загрузку страниц." },
        { heading: "Что такое RSC?", body: "Server Components — это React-компоненты, которые работают только на сервере. Они не попадают в браузер как JavaScript, а приходят готовым HTML. Это особенно полезно для компонентов, которые обращаются к базе данных или используют большие библиотеки." },
        { heading: "Client и Server Components", body: "Обычные React-компоненты (\"use client\") работают в браузере и отвечают за интерактивность. Server Components работают на сервере: они не могут использовать хуки вроде useState и useEffect, зато могут напрямую обращаться к базе данных." },
        { heading: "Когда их использовать?", body: "Server Components идеальны для статического контента, чтения из базы данных и больших библиотек (парсеры markdown, графики). Для интерактивных частей — форм, модальных окон, анимаций — нужны Client Components." },
        { heading: "RSC в Next.js", body: "В Next.js App Router все компоненты по умолчанию являются Server Components. Если нужна интерактивность, в начало файла добавляют директиву 'use client'. Такая архитектура заметно улучшает производительность проекта." },
      ],
    },
    "typescript-frontend-architecture": {
      title: "Сильная frontend-архитектура с TypeScript",
      excerpt: "Как обеспечить типобезопасность и поддерживаемость кода в больших проектах.",
      content: [
        { body: "TypeScript — надмножество JavaScript, которое добавляет типобезопасность. В больших frontend-проектах он заметно упрощает работу с кодом и помогает находить ошибки заранее." },
        { heading: "Модульная архитектура по фичам", body: "Разделение проекта на feature-модули — основа современной frontend-архитектуры. Каждая фича живёт как независимый модуль со своими компонентами, хуками, типами и утилитами. Такой код проще находить и менять." },
        { heading: "Стратегии описания типов", body: "Важно правильно использовать interface и type alias. Общие типы храните в папке shared/types, а типы отдельной фичи — внутри её модуля. Этот подход очень хорошо работает в больших командах." },
        { heading: "Strict mode и линтинг", body: "Strict mode в TypeScript вместе с ESLint помогает находить ошибки заранее. Включите в tsconfig.json такие правила, как strictNullChecks и noImplicitAny." },
      ],
    },
    "css-grid-flexbox": {
      title: "CSS Grid и Flexbox в реальных проектах",
      excerpt: "Когда использовать Grid, а когда Flexbox — на практических примерах.",
      content: [
        { body: "CSS Grid и Flexbox — две основные системы раскладки в современном веб-дизайне. Каждому frontend-разработчику важно знать, чем они отличаются и что подходит для конкретной ситуации." },
        { heading: "Flexbox — раскладка по одной оси", body: "Flexbox предназначен в основном для размещения элементов в одном направлении: по горизонтали или по вертикали. Он идеален для навигации, групп кнопок и содержимого карточек." },
        { heading: "CSS Grid — раскладка по двум осям", body: "Grid позволяет управлять элементами по двум осям: строкам и столбцам. Основную раскладку страницы, наборы карточек и галереи с Grid делать гораздо проще." },
        { heading: "Что выбрать?", body: "Простое правило: если элементы идут в одну строку или один столбец — Flexbox. Если нужно управлять обеими осями — Grid. Часто лучший результат даёт их сочетание." },
      ],
    },
    "nextjs-performance-tips": {
      title: "Оптимизация производительности в Next.js",
      excerpt: "Оптимизация изображений, lazy loading и уменьшение бандла — всё в одном месте.",
      content: [
        { body: "Есть несколько основных способов ускорить проект на Next.js. При правильном применении они заметно улучшают показатели Core Web Vitals." },
        { heading: "Оптимизация изображений", body: "Компонент Image в Next.js оптимизирует изображения автоматически: переводит в WebP, добавляет lazy loading и создаёт адаптивные размеры. Всегда используйте next/image вместо обычного <img>." },
        { heading: "Уменьшение бандла", body: "Ленивая загрузка больших компонентов через dynamic import() уменьшает размер бандла. Bundle analyzer показывает, какие библиотеки занимают больше всего места." },
        { heading: "Server Components и кеширование", body: "Server Components в App Router и возможности кеширования fetch() ускоряют страницу. Правильная настройка revalidate снижает нагрузку на сервер." },
      ],
    },
    "react-hooks-patterns": {
      title: "Custom hooks: лучшие паттерны",
      excerpt: "useLocalStorage, useFetch, useDebounce — пользовательские хуки из реальных проектов.",
      content: [
        { body: "Custom hooks — самый удобный способ переиспользовать логику в React. Они выносят сложную логику из компонентов, поэтому код становится чище и его проще тестировать." },
        { heading: "useLocalStorage", body: "Этот хук инкапсулирует работу с localStorage: сохраняет в нём значение и обновляет его при изменении состояния. При SSR обязательна проверка typeof window." },
        { heading: "useFetch", body: "Универсальный хук для получения данных из API. Управляет состояниями loading, error и data, а при размонтировании отменяет запрос через AbortController." },
        { heading: "useDebounce", body: "Хук, который обновляет вводимое пользователем значение с задержкой, — идеально для полей поиска. Он избавляет сервер от лишних запросов." },
      ],
    },
    "tailwind-best-practices": {
      title: "Tailwind CSS: лучшие практики",
      excerpt: "Как держать Tailwind в порядке в больших проектах: компоненты, правила и советы.",
      content: [
        { body: "Tailwind CSS очень удобен в небольших проектах, но в больших командах важно знать несколько хороших правил. Иначе className могут выйти из-под контроля." },
        { heading: "Выделяйте компоненты", body: "Вместо того чтобы снова и снова писать один и тот же набор классов, создавайте React-компоненты. Если Button, Card и Badge вынесены отдельно, вносить изменения потом проще." },
        { heading: "Design tokens", body: "Задайте в tailwind.config.ts свои цвета, шрифты и размеры. Вместо произвольных значений ([14px], [#5b8def]) используйте семантические токены — это сохраняет единообразие." },
        { heading: "clsx и cva", body: "Для условных классов используйте библиотеки clsx или cva. С ними код получается чистым и читаемым, без длинных тернарных операторов." },
      ],
    },
  },
};

export const postSlugs = BASE.map((p) => p.slug);

/** "all" is a sentinel resolved to a translated label in the UI; the rest are proper nouns. */
export const CATEGORIES = ["all", ...new Set(BASE.map((p) => p.category))];

export function getPosts(locale: Locale): BlogPost[] {
  return BASE.map((p) => ({ ...p, ...CONTENT[locale][p.slug] }));
}

export function getPostBySlug(slug: string, locale: Locale): BlogPost | undefined {
  return getPosts(locale).find((p) => p.slug === slug);
}

/* Written out rather than using Intl: Uzbek month names differ between Node and browsers, which breaks hydration. */
const MONTHS: Record<Locale, string[]> = {
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
};

export function formatPostDate(iso: string, locale: Locale) {
  const [year, month, day] = iso.split("-").map(Number);
  const name = MONTHS[locale][month - 1];
  return locale === "uz" ? `${year}-yil ${day}-${name}` : `${day} ${name} ${year}`;
}
