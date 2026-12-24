import type { Language } from "./i18n";
import { autoFields, modules, productionFields, serviceFields, standardField, type Field, type ModuleId } from "./modules";

type Text = Record<Language, string>;

/** Pagina „Ce program ți se potrivește”. Fiecare grup duce direct la pagina potrivită. */
export const guideGroups: { module: ModuleId; title: Text; text: Text; fields: Field[] }[] = [
  {
    module: "auto",
    title: { ro: "Repari mașini sau utilaje", ru: "Ремонтируете машины или технику", en: "You repair vehicles or machinery" },
    text: {
      ro: "Ții comenzile de lucru, clienții, istoricul mașinilor, mecanicii, facturile și stocul de piese.",
      ru: "Заказы, клиенты, история автомобилей, механики, счета и склад запчастей.",
      en: "You keep work orders, customers, vehicle history, mechanics, invoices and parts stock.",
    },
    fields: autoFields,
  },
  {
    module: "business",
    title: { ro: "Produci la comandă", ru: "Производите на заказ", en: "You produce to order" },
    text: {
      ro: "Ții clienții și comenzile pe etape și vezi cine la ce lucrează. Adaugi depozit, livrări și finanțe când ai nevoie.",
      ru: "Клиенты и заказы по этапам, видно, кто над чем работает. Склад, доставку и финансы добавляете, когда нужно.",
      en: "You keep clients and orders by stage and see who works on what. You add stock, deliveries and finance when you need them.",
    },
    fields: productionFields,
  },
  {
    module: "business",
    title: { ro: "Oferi servicii", ru: "Оказываете услуги", en: "You provide services" },
    text: {
      ro: "Ții clienții, lucrările și echipa într-un singur loc, cu modulul pregătit pentru domeniul tău.",
      ru: "Клиенты, работы и команда в одном месте, с модулем, подготовленным для вашей сферы.",
      en: "You keep clients, jobs and the team in one place, with the module prepared for your field.",
    },
    fields: [...serviceFields, standardField],
  },
  {
    module: "construction",
    title: { ro: "Construiești sau renovezi", ru: "Строите или делаете ремонт", en: "You build or renovate" },
    text: {
      ro: "Ții proiectele, echipele, pontajul, materialele, utilajele și bugetul fiecărui șantier.",
      ru: "Проекты, бригады, табель, материалы, техника и бюджет каждого объекта.",
      en: "You keep projects, crews, timesheets, materials, machinery and the budget of every site.",
    },
    fields: [
      {
        label: { ro: "Firme de construcții și renovări", ru: "Строительные и ремонтные фирмы", en: "Construction and renovation companies" },
        url: modules.construction.url,
      },
    ],
  },
  {
    module: "accounting",
    title: { ro: "Ții contabilitatea altor firme", ru: "Ведёте бухгалтерию других фирм", en: "You do the books for other companies" },
    text: {
      ro: "Ții clienții, termenele dărilor de seamă, sarcinile echipei și e-Factura. Evidența contabilă rămâne în 1C sau în programul pe care îl folosești.",
      ru: "Клиенты, сроки отчётов, задачи команды и e-Factura. Сам бухгалтерский учёт остаётся в 1С или в вашей программе.",
      en: "You keep clients, reporting deadlines, team tasks and e-Factura. The bookkeeping itself stays in 1C or in the program you use.",
    },
    fields: [
      {
        label: { ro: "Firme de contabilitate", ru: "Бухгалтерские фирмы", en: "Accounting firms" },
        url: modules.accounting.url,
      },
    ],
  },
];

const freeMonth: Text = { ro: "până la 30 de zile", ru: "до 30 дней", en: "up to 30 days" };
const freeMonthNoCard: Text = { ro: "până la 30 de zile, fără card", ru: "до 30 дней, без карты", en: "up to 30 days, no card" };

export const guidePrices: { module: ModuleId; price: Text; free: Text }[] = [
  {
    module: "business",
    price: {
      ro: "9 $ pe lună, cu un administrator. Modulul pentru domeniul tău: încă 10 $. Fiecare angajat: încă 3 $.",
      ru: "$9 в месяц с одним администратором. Модуль для вашей сферы: ещё $10. Каждый сотрудник: ещё $3.",
      en: "$9 a month with one administrator. The module for your field: $10 more. Each employee: $3 more.",
    },
    free: { ro: "demo gratuit, la cerere", ru: "бесплатное демо по запросу", en: "free demo on request" },
  },
  {
    module: "auto",
    price: {
      ro: "19 $ pe lună, apoi plătești doar ce adaugi: mecanici, finanțe, depozit de piese, SMS.",
      ru: "$19 в месяц, дальше платите только за то, что добавили: механики, финансы, склад запчастей, SMS.",
      en: "$19 a month, then you pay only for what you add: mechanics, finance, parts stock, SMS.",
    },
    free: freeMonthNoCard,
  },
  {
    module: "construction",
    price: {
      ro: "19 $ pe lună, cu un administrator. Fiecare angajat: încă 3 $.",
      ru: "$19 в месяц с одним администратором. Каждый сотрудник: ещё $3.",
      en: "$19 a month with one administrator. Each employee: $3 more.",
    },
    free: freeMonthNoCard,
  },
  {
    module: "accounting",
    price: {
      ro: "3 $ pentru fiecare utilizator și 1 $ pentru fiecare companie gestionată, pe lună.",
      ru: "$3 за каждого пользователя и $1 за каждую компанию на обслуживании, в месяц.",
      en: "$3 for each user and $1 for each company you manage, a month.",
    },
    free: freeMonth,
  },
];

export const guideQuestions: { question: Text; answer: Text }[] = [
  {
    question: { ro: "Ce este un CRM?", ru: "Что такое CRM?", en: "What is a CRM?" },
    answer: {
      ro: "CRM este programul în care ții clienții: cine sunt, ce au cerut, ce ați vorbit și ce urmează de făcut cu fiecare.",
      ru: "CRM — это программа, где вы ведёте клиентов: кто они, что просили, о чём договорились и что делать дальше с каждым.",
      en: "A CRM is the program where you keep your clients: who they are, what they asked for, what you agreed and what comes next with each one.",
    },
  },
  {
    question: { ro: "Ce este un ERP?", ru: "Что такое ERP?", en: "What is an ERP?" },
    answer: {
      ro: "ERP este programul în care ții munca firmei: comenzile, stocul, echipa, costurile și banii.",
      ru: "ERP — это программа, где вы ведёте работу фирмы: заказы, склад, команду, затраты и деньги.",
      en: "An ERP is the program where you keep the work of the company: orders, stock, team, costs and money.",
    },
  },
  {
    question: { ro: "Am nevoie de CRM sau de ERP?", ru: "Мне нужна CRM или ERP?", en: "Do I need a CRM or an ERP?" },
    answer: {
      ro: "Dacă pierzi cereri sau uiți să revii la clienți, ai nevoie întâi de CRM. Dacă nu știi cât te costă o comandă, ce ai în stoc sau cine la ce lucrează, ai nevoie și de ERP. În Zafirok le ai pe amândouă în același program.",
      ru: "Если вы теряете заявки или забываете перезвонить клиентам, сначала нужна CRM. Если не знаете, во сколько обходится заказ, что есть на складе или кто над чем работает, нужна и ERP. В Zafirok обе части в одной программе.",
      en: "If you lose requests or forget to get back to clients, you need a CRM first. If you do not know what an order costs you, what is in stock or who works on what, you also need an ERP. In Zafirok both are in the same program.",
    },
  },
  {
    question: {
      ro: "Cât costă un program CRM sau ERP pentru o firmă mică?",
      ru: "Сколько стоит CRM или ERP для небольшой фирмы?",
      en: "How much does a CRM or ERP cost for a small company?",
    },
    answer: {
      ro: "În Zafirok plătești lunar: de la 9 $ pentru CRM + ERP, de la 19 $ pentru service auto sau construcții, iar o firmă de contabilitate plătește 3 $ pe utilizator și 1 $ pe companie. De exemplu, un atelier de mobilă cu un administrator și doi angajați plătește 25 $ pe lună: 9 $ baza, 10 $ modulul de mobilă și 6 $ angajații.",
      ru: "В Zafirok оплата помесячная: от $9 за CRM + ERP, от $19 за программу для автосервиса или стройки, а бухгалтерская фирма платит $3 за пользователя и $1 за компанию. Например, мебельная мастерская с одним администратором и двумя сотрудниками платит $25 в месяц: $9 база, $10 модуль для мебели и $6 за сотрудников.",
      en: "In Zafirok you pay monthly: from $9 for CRM + ERP, from $19 for auto repair or construction, while an accounting firm pays $3 per user and $1 per company. For example, a furniture workshop with one administrator and two employees pays $25 a month: $9 for the base, $10 for the furniture module and $6 for the employees.",
    },
  },
  {
    question: { ro: "Pot începe cu puțin și adăuga pe parcurs?", ru: "Можно начать с малого и добавлять постепенно?", en: "Can I start small and add more later?" },
    answer: {
      ro: "Da. Activezi doar ce îți trebuie acum și plătești separat pentru fiecare lucru adăugat.",
      ru: "Да. Вы включаете только то, что нужно сейчас, и отдельно платите за каждое дополнение.",
      en: "Yes. You turn on only what you need now and pay separately for each thing you add.",
    },
  },
  {
    question: { ro: "Domeniul meu nu e în listă. Ce fac?", ru: "Моей сферы нет в списке. Что делать?", en: "My field is not on the list. What do I do?" },
    answer: {
      ro: "Începi cu varianta de bază, care are clienți, comenzi pe etape și acces pentru echipă. Sau ne suni la +373 69 113 495 și îți spunem ce ți se potrivește.",
      ru: "Начните с базового варианта: клиенты, заказы по этапам и доступ для команды. Или позвоните нам по номеру +373 69 113 495, и мы подскажем, что вам подойдёт.",
      en: "Start with the basic version, which has clients, orders by stage and team access. Or call us at +373 69 113 495 and we will tell you what fits.",
    },
  },
];

type GuideCopy = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  jumpToPrices: string;
  fieldsTitle: string;
  pricesTitle: string;
  pricesIntro: string;
  checked: string;
  program: string;
  price: string;
  free: string;
  questionsTitle: string;
  helpTitle: string;
  helpText: string;
  call: string;
  write: string;
};

export const guideCopy: Record<Language, GuideCopy> = {
  ro: {
    eyebrow: "Alege programul",
    title: "Ce program CRM sau ERP",
    accent: "ți se potrivește?",
    intro: "Alege cu ce te ocupi și ajungi direct la pagina domeniului tău, cu funcții și imagini din program.",
    jumpToPrices: "Vezi prețurile",
    fieldsTitle: "Cu ce te ocupi?",
    pricesTitle: "Cât costă fiecare program",
    pricesIntro: "Plătești lunar, numai pentru ce folosești.",
    checked: "Prețuri verificate la",
    program: "Program",
    price: "Preț",
    free: "Gratuit",
    questionsTitle: "Întrebări frecvente",
    helpTitle: "Vrei să te ajutăm să alegi?",
    helpText: "Spune-ne cu ce te ocupi și câți oameni ai. Îți arătăm programul potrivit și îți spunem prețul.",
    call: "Sună la +373 69 113 495",
    write: "Toate contactele",
  },
  ru: {
    eyebrow: "Выбор программы",
    title: "Какая CRM или ERP",
    accent: "подойдёт вашему бизнесу?",
    intro: "Выберите, чем вы занимаетесь, и сразу откройте страницу своей сферы с функциями и снимками программы.",
    jumpToPrices: "Смотреть цены",
    fieldsTitle: "Чем вы занимаетесь?",
    pricesTitle: "Сколько стоит каждая программа",
    pricesIntro: "Оплата помесячная и только за то, чем пользуетесь.",
    checked: "Цены проверены",
    program: "Программа",
    price: "Цена",
    free: "Бесплатно",
    questionsTitle: "Частые вопросы",
    helpTitle: "Помочь с выбором?",
    helpText: "Расскажите, чем вы занимаетесь и сколько у вас людей. Мы покажем подходящую программу и назовём цену.",
    call: "Позвонить: +373 69 113 495",
    write: "Все контакты",
  },
  en: {
    eyebrow: "Choose your program",
    title: "Which CRM or ERP",
    accent: "fits your business?",
    intro: "Pick what you do and go straight to the page for your field, with features and screenshots.",
    jumpToPrices: "See prices",
    fieldsTitle: "What do you do?",
    pricesTitle: "What each program costs",
    pricesIntro: "You pay monthly and only for what you use.",
    checked: "Prices checked on",
    program: "Program",
    price: "Price",
    free: "Free",
    questionsTitle: "Common questions",
    helpTitle: "Want help choosing?",
    helpText: "Tell us what you do and how many people you have. We will show you the right program and tell you the price.",
    call: "Call +373 69 113 495",
    write: "All contacts",
  },
};
