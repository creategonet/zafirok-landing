import type { Language } from "./i18n";

/** Textele primei pagini și ale ferestrei de configurare, pe limbi. */
const ro = {
  nav: { fields: "Domenii", modules: "Module", prices: "Prețuri", contact: "Contact", about: "Despre", start: "Începe" },
  hero: {
    title: "Ce afacere ai?",
    text: "Clienții, comenzile, banii și site-ul, într-un singur loc.",
    pick: "Alege domeniul și pornești cu totul gata setat.",
    all: "Toate domeniile",
  },
  modules: {
    title: "Alege ce-ți trebuie",
    text: "Un singur modul sau mai multe. Restul le pornești oricând.",
    site: "Site web",
    program: "Program",
    extras: "Adaugă la site",
    siteNote: "Site-ul se plătește pe an, 12 $. Opțiunile, pe lună.",
    employees: "Câți angajați?",
    domain: "Domeniul îl cumperi pe crelto.com, direct din cont. Se leagă singur de site.",
    month: (amount: number) => `${amount} $ / lună`,
    from: (amount: number) => `de la ${amount} $ / lună`,
    employee: (amount: number) => `${amount} $ / angajat`,
    free: (products: number) => `gratuit până la ${products} produse`,
    included: "inclus",
    crelto: "pe crelto.com",
    next: "Continuă",
  },
  look: {
    title: "Așa arată",
    points: [
      { title: "Pe calculator și pe telefon", text: "Același program în browser și în aplicația pentru iPhone și Android." },
      { title: "Fiecare vede doar partea lui", text: "Tu hotărăști cine vede banii, clienții și comenzile." },
      { title: "În trei limbi", text: "Fiecare om din echipă lucrează în română, rusă sau engleză." },
    ],
    desktopAlt: "Prima pagină din Zafirok, cu încasări, comenzi și grafic, pe date demonstrative",
    phoneAlt: "Comenzile pe etape în aplicația de pe telefon, pe date demonstrative",
  },
  prices: {
    title: "Cât costă",
    text: "Plătești numai ce folosești. Primele 3 zile sunt gratuite, fără card.",
    cards: [
      {
        title: "Site web",
        lines: [
          ["Site-ul, plătit pe an: 12 $", "1 $ / lună"],
          ["Mai multe pagini", "+1 $"],
          ["Blog", "+1 $"],
          ["Fiecare limbă în plus", "+1 $"],
          ["Magazin, după numărul de produse", "de la +1 $"],
          ["Plată cu cardul", "+1 $"],
        ],
      },
      {
        title: "Program",
        lines: [
          ["CRM, comenzi și clienți", "9 $ / lună"],
          ["Producție, clinici, saloane, imobiliare", "+10 $"],
          ["Fiecare angajat", "+3 $"],
          ["Finanțe", "5 $"],
          ["Depozit cu peste 10 produse", "de la 5 $"],
          ["Preluări și livrări", "+5 $"],
        ],
      },
      {
        title: "Firmă de contabilitate",
        lines: [
          ["Fiecare utilizator", "3 $ / lună"],
          ["Fiecare companie din evidență", "+1 $"],
        ],
      },
    ],
    calculate: "Calculează prețul tău",
  },
  clients: {
    title: "Ce spun clienții",
    items: [
      { name: "Valeriu Starciuc", company: "ElectricSigur.com, electricitate și renovări", program: "Zafirok Construction", quote: "Acum înregistrez toate proiectele în CRM și este atât de ușor să țin evidența, chiar e o plăcere. (…) Recomand: este mai simplu decât să ții calculele pe foaie și îți ia mai puțin timp decât să notezi în caiet." },
      { name: "Irina Istrati", company: "Optim Prime Motors, service auto", program: "Zafirok Auto Service", quote: "Le-am sugerat câteva îmbunătățiri și le-au implementat foarte rapid. Este un sistem digital modern pentru service auto." },
      { name: "Vitalie Maican", company: "BimmerMD, service auto", program: "Zafirok Auto Service", quote: "Având câteva filiale, s-a dovedit a fi cea mai bună soluție. Este ușor de folosit, iar totul este gândit exact pentru nevoile pe care le avem într-un service auto." },
    ],
  },
  questions: {
    title: "Întrebări",
    items: [
      ["Pot lua doar un modul?", "Da. De exemplu, doar site-ul, cu 12 $ pe an. Clienții, comenzile și restul le vezi în cont, oprite, și le pornești când vrei, de la 9 $ pe lună."],
      ["Ce se întâmplă după ce aleg?", "Ajungi la crearea contului cu tot ce ai ales. Scrii emailul și parola, apoi numele firmei și telefonul, iar programul pornește gata setat."],
      ["Cât e gratuit?", "Primele 3 zile, fără card. La site, zilele încep când îl publici. La program, perioada crește până la 30 de zile pe măsură ce îl folosești."],
      ["Cum iau un domeniu pentru site?", "Îl cumperi pe crelto.com, direct din cont, și se leagă singur de site. Dacă ai deja un domeniu, îl legi pe acela."],
      ["Ce înseamnă CRM?", "Clienții și comenzile la un loc: cine te-a contactat, ce a cerut și ce urmează."],
      ["Domeniul meu nu e în listă. Ce fac?", "Alege „Alt domeniu”. Pornești cu clienți și comenzi pe etape, iar etapele le numești cum vrei."],
    ],
  },
  help: { title: "Nu știi ce să alegi?", text: "Spune-ne cu ce te ocupi și câți oameni ai. Alegem împreună.", call: "Sună la +373 69 113 495" },
  dialog: {
    chooseType: "Ce afacere ai?",
    change: "Schimbă",
    close: "Închide",
    employees: "Câți angajați ai, fără tine?",
    companies: "Câte companii ai în evidență?",
    less: "Mai puțin",
    more: "Mai mult",
    accountingIncluded: "Ai incluse",
    accountingList: ["Termene și declarații", "e-Factura și bancă pe companie", "Documente și portal pentru clienți", "Onorarii și încasări"],
    /** Sumele de plată: întâi cea lunară, apoi cea anuală. `least`: domeniul nu e ales, deci poate fi mai mult. */
    price: ({ month, year }: { month: number; year: number }, least = false) => [...(month ? [`${least ? "de la " : ""}${month} $ pe lună`] : []), ...(year ? [`${year} $ pe an`] : [])],
    after: "după 3 zile gratuite",
    nothing: "3 zile gratuite, fără card",
    start: "Creează contul",
  },
  footer: {
    text: "Program online pentru firme mici și mijlocii. Făcut de CreateGo, în Moldova.",
    site: "Zafirok", programs: "Programe", separate: "Site-uri aparte",
    main: "Zafirok CRM + ERP", rights: "Toate drepturile rezervate.", legal: "Informații juridice",
    privacy: "Confidențialitate", cookies: "Cookie-uri",
  },
};
export type HomeCopy = typeof ro;

const ru: HomeCopy = {
  nav: { fields: "Сферы", modules: "Модули", prices: "Цены", contact: "Контакты", about: "О нас", start: "Начать" },
  hero: {
    title: "Чем вы занимаетесь?",
    text: "Клиенты, заказы, деньги и сайт в одном месте.",
    pick: "Выберите сферу и начните с уже настроенной программой.",
    all: "Все сферы",
  },
  modules: {
    title: "Выберите, что нужно",
    text: "Один модуль или несколько. Остальное включите в любой момент.",
    site: "Сайт",
    program: "Программа",
    extras: "Добавить к сайту",
    siteNote: "Сайт оплачивается за год, $12. Опции — помесячно.",
    employees: "Сколько сотрудников?",
    domain: "Домен покупаете на crelto.com, прямо из аккаунта. Он сам подключится к сайту.",
    month: (amount: number) => `$${amount} / мес.`,
    from: (amount: number) => `от $${amount} / мес.`,
    employee: (amount: number) => `$${amount} / сотрудник`,
    free: (products: number) => `бесплатно до ${products} товаров`,
    included: "включено",
    crelto: "на crelto.com",
    next: "Продолжить",
  },
  look: {
    title: "Как это выглядит",
    points: [
      { title: "На компьютере и на телефоне", text: "Одна и та же программа в браузере и в приложении для iPhone и Android." },
      { title: "Каждый видит только своё", text: "Вы решаете, кто видит деньги, клиентов и заказы." },
      { title: "На трёх языках", text: "Каждый в команде работает на румынском, русском или английском." },
    ],
    desktopAlt: "Главная страница Zafirok с поступлениями, заказами и графиком, на демонстрационных данных",
    phoneAlt: "Заказы по этапам в приложении на телефоне, на демонстрационных данных",
  },
  prices: {
    title: "Сколько стоит",
    text: "Платите только за то, чем пользуетесь. Первые 3 дня бесплатно, без карты.",
    cards: [
      {
        title: "Сайт",
        lines: [
          ["Сайт, оплата за год: $12", "$1 / мес."],
          ["Несколько страниц", "+$1"],
          ["Блог", "+$1"],
          ["Каждый дополнительный язык", "+$1"],
          ["Магазин, по числу товаров", "от +$1"],
          ["Оплата картой", "+$1"],
        ],
      },
      {
        title: "Программа",
        lines: [
          ["CRM, заказы и клиенты", "$9 / мес."],
          ["Производство, клиники, салоны, недвижимость", "+$10"],
          ["Каждый сотрудник", "+$3"],
          ["Финансы", "$5"],
          ["Склад, если товаров больше 10", "от $5"],
          ["Забор и доставка", "+$5"],
        ],
      },
      {
        title: "Бухгалтерская фирма",
        lines: [
          ["Каждый пользователь", "$3 / мес."],
          ["Каждая компания на учёте", "+$1"],
        ],
      },
    ],
    calculate: "Рассчитать свою цену",
  },
  clients: {
    title: "Что говорят клиенты",
    items: [
      { name: "Valeriu Starciuc", company: "ElectricSigur.com, электрика и ремонт", program: "Zafirok Construction", quote: "Теперь я вношу все проекты в CRM, и вести учёт так легко, что это даже в удовольствие. (…) Рекомендую: это проще, чем считать на листке, и занимает меньше времени, чем записывать в тетрадь." },
      { name: "Irina Istrati", company: "Optim Prime Motors, автосервис", program: "Zafirok Auto Service", quote: "Я предложила несколько улучшений, и их очень быстро внедрили. Это современная цифровая система для автосервиса." },
      { name: "Vitalie Maican", company: "BimmerMD, автосервис", program: "Zafirok Auto Service", quote: "У нас несколько филиалов, и это оказалось лучшим решением. Система простая в использовании, и всё продумано именно под задачи автосервиса." },
    ],
  },
  questions: {
    title: "Вопросы",
    items: [
      ["Можно взять только один модуль?", "Да. Например, только сайт за $12 в год. Клиентов, заказы и остальное вы увидите в аккаунте выключенными и включите, когда захотите, от $9 в месяц."],
      ["Что будет после выбора?", "Вы попадёте на создание аккаунта со всем, что выбрали. Введёте почту и пароль, затем название фирмы и телефон, и программа откроется уже настроенной."],
      ["Сколько это бесплатно?", "Первые 3 дня, без карты. У сайта дни начинаются с публикации. У программы срок растёт до 30 дней по мере того, как вы ею пользуетесь."],
      ["Как получить домен для сайта?", "Вы покупаете его на crelto.com, прямо из аккаунта, и он сам подключается к сайту. Если домен уже есть, подключите его."],
      ["Что такое CRM?", "Клиенты и заказы в одном месте: кто обратился, что просил и что дальше."],
      ["Моей сферы нет в списке. Что делать?", "Выберите «Другая сфера». Вы начнёте с клиентами и заказами по этапам, а этапы назовёте как удобно."],
    ],
  },
  help: { title: "Не знаете, что выбрать?", text: "Расскажите, чем вы занимаетесь и сколько у вас людей. Выберем вместе.", call: "Позвонить: +373 69 113 495" },
  dialog: {
    chooseType: "Чем вы занимаетесь?",
    change: "Изменить",
    close: "Закрыть",
    employees: "Сколько у вас сотрудников, кроме вас?",
    companies: "Сколько компаний вы ведёте?",
    less: "Меньше",
    more: "Больше",
    accountingIncluded: "Уже включено",
    accountingList: ["Сроки и отчётность", "e-Factura и банк по каждой компании", "Документы и кабинет для клиентов", "Гонорары и оплаты"],
    price: ({ month, year }: { month: number; year: number }, least = false) => [...(month ? [`${least ? "от " : ""}$${month} в месяц`] : []), ...(year ? [`$${year} в год`] : [])],
    after: "после 3 бесплатных дней",
    nothing: "3 дня бесплатно, без карты",
    start: "Создать аккаунт",
  },
  footer: {
    text: "Онлайн-программа для малого и среднего бизнеса. Сделано компанией CreateGo в Молдове.",
    site: "Zafirok", programs: "Программы", separate: "Отдельные сайты",
    main: "Zafirok CRM + ERP", rights: "Все права защищены.", legal: "Юридическая информация",
    privacy: "Конфиденциальность", cookies: "Cookie",
  },
};

const en: HomeCopy = {
  nav: { fields: "Fields", modules: "Modules", prices: "Prices", contact: "Contact", about: "About", start: "Start" },
  hero: {
    title: "What's your business?",
    text: "Clients, orders, money and website in one place.",
    pick: "Pick your field and start with everything already set up.",
    all: "All fields",
  },
  modules: {
    title: "Pick what you need",
    text: "Just one module or several. Turn on the rest anytime.",
    site: "Website",
    program: "Program",
    extras: "Add to your site",
    siteNote: "The site is paid yearly, $12. Options are monthly.",
    employees: "How many employees?",
    domain: "You buy the domain on crelto.com, right from your account. It connects to your site by itself.",
    month: (amount: number) => `$${amount} / month`,
    from: (amount: number) => `from $${amount} / month`,
    employee: (amount: number) => `$${amount} / employee`,
    free: (products: number) => `free up to ${products} products`,
    included: "included",
    crelto: "on crelto.com",
    next: "Continue",
  },
  look: {
    title: "What it looks like",
    points: [
      { title: "On your computer and phone", text: "The same program in the browser and in the iPhone and Android app." },
      { title: "Everyone sees only their part", text: "You decide who sees the money, the clients and the orders." },
      { title: "In three languages", text: "Each person on the team works in Romanian, Russian or English." },
    ],
    desktopAlt: "The Zafirok home screen with payments, orders and a chart, on demo data",
    phoneAlt: "Orders by stage in the phone app, on demo data",
  },
  prices: {
    title: "What it costs",
    text: "You pay only for what you use. The first 3 days are free, with no card.",
    cards: [
      {
        title: "Website",
        lines: [
          ["The site, paid yearly: $12", "$1 / month"],
          ["More pages", "+$1"],
          ["Blog", "+$1"],
          ["Each extra language", "+$1"],
          ["Shop, by number of products", "from +$1"],
          ["Card payments", "+$1"],
        ],
      },
      {
        title: "Program",
        lines: [
          ["CRM, orders and clients", "$9 / month"],
          ["Production, clinics, salons, real estate", "+$10"],
          ["Each employee", "+$3"],
          ["Finances", "$5"],
          ["Warehouse with more than 10 products", "from $5"],
          ["Pickups and deliveries", "+$5"],
        ],
      },
      {
        title: "Accounting firm",
        lines: [
          ["Each user", "$3 / month"],
          ["Each company you manage", "+$1"],
        ],
      },
    ],
    calculate: "Work out your price",
  },
  clients: {
    title: "What clients say",
    items: [
      { name: "Valeriu Starciuc", company: "ElectricSigur.com, electrical work and renovation", program: "Zafirok Construction", quote: "Now I record every project in the CRM and keeping track is so easy it's actually a pleasure. (…) I recommend it: it's simpler than doing the maths on paper and takes less time than writing things down in a notebook." },
      { name: "Irina Istrati", company: "Optim Prime Motors, auto repair", program: "Zafirok Auto Service", quote: "I suggested a few improvements and they implemented them very quickly. It's a modern digital system for auto services." },
      { name: "Vitalie Maican", company: "BimmerMD, auto repair", program: "Zafirok Auto Service", quote: "With several branches, it turned out to be the best solution. It's easy to use, and everything is designed exactly for the needs we have in an auto service." },
    ],
  },
  questions: {
    title: "Questions",
    items: [
      ["Can I get just one module?", "Yes. For example, only the website, for $12 a year. Clients, orders and the rest show in your account, switched off, and you turn them on when you want, from $9 a month."],
      ["What happens after I choose?", "You land on the sign-up page with everything you chose. You enter your email and password, then the company name and phone, and the program opens already set up."],
      ["How much is free?", "The first 3 days, with no card. For a website, the days start when you publish it. For the program, the free period grows up to 30 days as you use it."],
      ["How do I get a domain for my site?", "You buy it on crelto.com, right from your account, and it connects to your site by itself. If you already have a domain, you connect that one."],
      ["What does CRM mean?", "Clients and orders in one place: who contacted you, what they asked for and what comes next."],
      ["My field is not on the list. What do I do?", "Pick “Another field”. You start with clients and orders by stage, and you name the stages as you like."],
    ],
  },
  help: { title: "Not sure what to pick?", text: "Tell us what you do and how many people you have. We will choose together.", call: "Call +373 69 113 495" },
  dialog: {
    chooseType: "What's your business?",
    change: "Change",
    close: "Close",
    employees: "How many employees, besides you?",
    companies: "How many companies do you manage?",
    less: "Less",
    more: "More",
    accountingIncluded: "Included",
    accountingList: ["Deadlines and tax returns", "e-Factura and bank for each company", "Documents and a client portal", "Fees and payments"],
    price: ({ month, year }: { month: number; year: number }, least = false) => [...(month ? [`${least ? "from " : ""}$${month} a month`] : []), ...(year ? [`$${year} a year`] : [])],
    after: "after 3 free days",
    nothing: "3 free days, no card",
    start: "Create account",
  },
  footer: {
    text: "Online software for small and medium businesses. Made by CreateGo, in Moldova.",
    site: "Zafirok", programs: "Programs", separate: "Separate sites",
    main: "Zafirok CRM + ERP", rights: "All rights reserved.", legal: "Legal information",
    privacy: "Privacy", cookies: "Cookies",
  },
};

export const homeCopy: Record<Language, HomeCopy> = { ro, ru, en };
