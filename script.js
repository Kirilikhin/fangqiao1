const languages = ["zh", "en", "ru"];
const htmlLang = {
  zh: "zh-CN",
  en: "en",
  ru: "ru",
};

const copy = {
  zh: {
    "page.title": "方桥法务 | 中俄商业法务伙伴",
    "page.description": "为与俄罗斯有业务往来的中国企业提供公司设立、诉讼支持、合同合规与争议解决法务服务。",
    "skip": "跳到主要内容",
    "brand.name": "方桥法务",
    "brand.tagline": "中俄法律桥梁",
    "nav.services": "服务",
    "nav.process": "流程",
    "nav.cases": "场景",
    "nav.contact": "联系",
    "nav.cta": "预约通话",
    "hero.eyebrow": "面向中国企业的俄罗斯法务团队",
    "hero.title": "俄罗斯业务\n稳妥落地",
    "hero.copy": "把俄罗斯的公司设立、合同、争议与执行问题，转化为管理层可以判断和推进的步骤。",
    "hero.primary": "预约通话",
    "hero.secondary": "服务范围",
    "hero.proof.company": "公司设立",
    "hero.proof.dispute": "争议支持",
    "hero.proof.contract": "合同合规",
    "signals.time.value": "48小时",
    "signals.time.text": "完成初步风险地图",
    "signals.lang.value": "中英俄三语",
    "signals.lang.text": "材料、谈判、诉讼沟通",
    "signals.budget.value": "固定预算",
    "signals.budget.text": "阶段报价，避免失控",
    "signals.local.value": "本地执行",
    "signals.local.text": "俄罗斯程序与实务协调",
    "services.kicker": "服务范围",
    "services.title": "从市场进入到争议处理，一条线推进",
    "services.copy": "我们不堆砌法律术语，而是把每一步拆成可比较的方案、成本、时间和风险。",
    "service.company.title": "俄罗斯子公司设立",
    "service.company.copy": "股权结构、章程、注册地址、银行与税务衔接，提前处理控股与授权问题。",
    "service.contract.title": "合同与交易支持",
    "service.contract.copy": "俄文合同审阅、交付条款、管辖条款、付款风险、制裁与合规筛查。",
    "service.dispute.title": "诉讼与仲裁陪同",
    "service.dispute.copy": "证据整理、诉讼策略、庭审沟通、律师协调和管理层中文汇报。",
    "service.debt.title": "债务追收与执行",
    "service.debt.copy": "债务人资产线索、保全、执行程序、和解谈判与回款路径设计。",
    "process.kicker": "合作流程",
    "process.title": "先判断，再行动；先控险，再投入",
    "process.step1.title": "30分钟情况梳理",
    "process.step1.copy": "确认公司背景、俄罗斯关联方、交易或争议现状。",
    "process.step2.title": "风险地图与路线",
    "process.step2.copy": "列出可选方案、所需材料、时间线、费用区间与关键风险。",
    "process.step3.title": "本地执行与周报",
    "process.step3.copy": "与俄方律师、机关、法院或对手方协同，保持中文进度汇报。",
    "cases.kicker": "典型场景",
    "cases.title": "适合已经在俄罗斯推进业务的中国公司",
    "cases.copy": "无论是要进入俄罗斯、处理已有纠纷，还是把集团决策落实到当地，我们都从可执行性开始设计方案。",
    "case.manufacturing.title": "制造企业设立销售子公司",
    "case.manufacturing.copy": "处理股东授权、总经理权限、合同模板与首批员工合规。",
    "case.payment.title": "供应合同回款困难",
    "case.payment.copy": "从律师函、资产线索、保全申请到谈判或诉讼路径。",
    "case.partner.title": "俄方合作伙伴发生争议",
    "case.partner.copy": "评估管辖、证据、商业压力点和可接受的和解边界。",
    "contact.kicker": "初步联系",
    "contact.title": "把问题发来，先判断是否值得启动",
    "contact.copy": "请说明公司、俄罗斯关联方、要解决的事项和期望时间。我们会先整理成清晰的沟通摘要。",
    "contact.wechat": "微信：fangqiao-legal",
    "contact.locations": "上海 / 莫斯科 / 远程",
    "form.company": "公司名称",
    "form.company.placeholder": "例如：上海某设备有限公司",
    "form.contact": "联系方式",
    "form.contact.placeholder": "邮箱 / 微信 / Telegram",
    "form.services": "需要协助的事项",
    "form.choice.company": "子公司设立",
    "form.choice.contract": "合同审阅",
    "form.choice.dispute": "诉讼争议",
    "form.choice.debt": "债务追收",
    "form.brief": "情况简述",
    "form.brief.placeholder": "请写明俄方、金额/规模和期望时间。",
    "form.submit": "生成咨询摘要",
    "form.mail": "发送邮件",
    "result.title": "已生成咨询摘要",
    "result.summary": "{company}：{services}。联系方式：{contact}。",
    "mail.subject": "咨询请求：{company}",
    "mail.company": "公司名称：",
    "mail.contact": "联系方式：",
    "mail.services": "服务需求：",
    "mail.brief": "情况简述：",
    "footer.copy": "© 2026 方桥法务。概念网站演示。",
    "footer.notice": "页面内容仅为服务介绍，不构成法律意见。",
  },
  en: {
    "page.title": "Fangqiao Legal | China-Russia business law partner",
    "page.description": "Legal support for Chinese companies doing business in Russia: company setup, litigation support, contracts, compliance, and dispute resolution.",
    "skip": "Skip to main content",
    "brand.name": "Fangqiao Legal",
    "brand.tagline": "China-Russia legal bridge",
    "nav.services": "Services",
    "nav.process": "Process",
    "nav.cases": "Cases",
    "nav.contact": "Contact",
    "nav.cta": "Book a call",
    "hero.eyebrow": "Practical Russian counsel for Chinese companies",
    "hero.title": "Russian matters\nwith a clear legal path",
    "hero.copy": "Clear legal support for Russian entities, contracts, disputes, and enforcement, built for Chinese teams.",
    "hero.primary": "Book a call",
    "hero.secondary": "Services",
    "hero.proof.company": "Setup",
    "hero.proof.dispute": "Disputes",
    "hero.proof.contract": "Contracts",
    "signals.time.value": "48 hours",
    "signals.time.text": "to a first risk map",
    "signals.lang.value": "CN / EN / RU",
    "signals.lang.text": "documents, talks, and court communication",
    "signals.budget.value": "Fixed stages",
    "signals.budget.text": "clear fees before execution",
    "signals.local.value": "Local execution",
    "signals.local.text": "Russian procedure and practice",
    "services.kicker": "Service scope",
    "services.title": "One accountable track from market entry to disputes",
    "services.copy": "We translate legal uncertainty into options management can compare: route, timing, cost, materials, and risk.",
    "service.company.title": "Russian subsidiary setup",
    "service.company.copy": "Ownership structure, charter, registered address, banking, tax coordination, control, and authority planning.",
    "service.contract.title": "Contracts and transactions",
    "service.contract.copy": "Russian-language contract review, delivery terms, jurisdiction, payment risk, sanctions, and compliance screening.",
    "service.dispute.title": "Litigation and arbitration support",
    "service.dispute.copy": "Evidence, litigation strategy, hearing coordination, local counsel management, and executive reporting.",
    "service.debt.title": "Debt recovery and enforcement",
    "service.debt.copy": "Debtor asset leads, interim measures, enforcement proceedings, settlement talks, and recovery routes.",
    "process.kicker": "Process",
    "process.title": "Diagnose first, then act with discipline",
    "process.step1.title": "30-minute intake",
    "process.step1.copy": "We clarify the company, Russian counterparties, current transaction, or dispute status.",
    "process.step2.title": "Risk map and route",
    "process.step2.copy": "We outline options, required materials, timing, fee range, and key risks.",
    "process.step3.title": "Local execution and reporting",
    "process.step3.copy": "We coordinate lawyers, authorities, courts, or counterparties and keep management updated.",
    "cases.kicker": "Typical use cases",
    "cases.title": "Built for Chinese companies already active in Russia",
    "cases.copy": "Whether entering the market, handling an existing conflict, or implementing a group decision locally, we design from executability.",
    "case.manufacturing.title": "Manufacturer opens a sales subsidiary",
    "case.manufacturing.copy": "Shareholder approvals, director authority, contract templates, and first-employee compliance.",
    "case.payment.title": "Payment trouble under a supply contract",
    "case.payment.copy": "Demand letters, asset leads, interim measures, negotiation, and litigation routes.",
    "case.partner.title": "Dispute with a Russian partner",
    "case.partner.copy": "Jurisdiction, evidence, commercial leverage points, and acceptable settlement boundaries.",
    "contact.kicker": "First contact",
    "contact.title": "Send the issue. We will first test the route.",
    "contact.copy": "Share the company, Russian party, issue, and timeline. We will shape it into a clear intake summary.",
    "contact.wechat": "WeChat: fangqiao-legal",
    "contact.locations": "Shanghai / Moscow / Remote",
    "form.company": "Company name",
    "form.company.placeholder": "Example: Shanghai Equipment Co.",
    "form.contact": "Contact",
    "form.contact.placeholder": "Email / WeChat / Telegram",
    "form.services": "Support needed",
    "form.choice.company": "Subsidiary setup",
    "form.choice.contract": "Contract review",
    "form.choice.dispute": "Dispute",
    "form.choice.debt": "Debt recovery",
    "form.brief": "Brief",
    "form.brief.placeholder": "Russian party, amount or scale, desired timing.",
    "form.submit": "Generate summary",
    "form.mail": "Send email",
    "result.title": "Consultation summary generated",
    "result.summary": "{company}: {services}. Contact: {contact}.",
    "mail.subject": "Consultation request: {company}",
    "mail.company": "Company:",
    "mail.contact": "Contact:",
    "mail.services": "Services:",
    "mail.brief": "Brief:",
    "footer.copy": "© 2026 Fangqiao Legal. Concept website.",
    "footer.notice": "This page describes services and does not constitute legal advice.",
  },
  ru: {
    "page.title": "Fangqiao Legal | Юридический партнер для бизнеса Китай-Россия",
    "page.description": "Юридическое сопровождение китайских компаний с бизнесом в России: компании, споры, договоры, комплаенс и взыскание.",
    "skip": "Перейти к основному содержанию",
    "brand.name": "Fangqiao Legal",
    "brand.tagline": "Юристы для бизнеса Китай-Россия",
    "nav.services": "Услуги",
    "nav.process": "Процесс",
    "nav.cases": "Сценарии",
    "nav.contact": "Контакт",
    "nav.cta": "Обсудить",
    "hero.eyebrow": "Юридическое сопровождение китайских компаний в России",
    "hero.title": "Работа в России\nс понятной правовой опорой",
    "hero.copy": "Помогаем открывать структуры, проверять договоры, вести споры и добиваться исполнения решений в России.",
    "hero.primary": "Назначить звонок",
    "hero.secondary": "Услуги",
    "hero.proof.company": "Компании",
    "hero.proof.dispute": "Споры",
    "hero.proof.contract": "Договоры",
    "signals.time.value": "48 часов",
    "signals.time.text": "на первичную карту рисков",
    "signals.lang.value": "CN / EN / RU",
    "signals.lang.text": "документы, переговоры, суд",
    "signals.budget.value": "Бюджет",
    "signals.budget.text": "по этапам, без сюрпризов",
    "signals.local.value": "На месте",
    "signals.local.text": "российская процедура и практика",
    "services.kicker": "Услуги",
    "services.title": "От выхода на рынок до спора — один понятный маршрут",
    "services.copy": "Мы переводим юридические риски в решения, которые можно сравнить: путь, сроки, бюджет, документы и последствия.",
    "service.company.title": "Компания в России",
    "service.company.copy": "Структура владения, устав, адрес, банк, налоги и полномочия директора без лишней неопределённости.",
    "service.contract.title": "Договоры и сделки",
    "service.contract.copy": "Проверяем русскоязычные договоры: поставка, оплата, подсудность, санкционные и комплаенс-риски.",
    "service.dispute.title": "Споры и суды",
    "service.dispute.copy": "Собираем доказательства, выстраиваем позицию, координируем местных юристов и держим менеджмент в курсе.",
    "service.debt.title": "Взыскание",
    "service.debt.copy": "Ищем активы, готовим обеспечительные меры, сопровождаем исполнительное производство и переговоры.",
    "process.kicker": "Процесс",
    "process.title": "Сначала разбираемся, потом действуем",
    "process.step1.title": "30 минут на вводные",
    "process.step1.copy": "Уточняем компанию, российскую сторону, документы, срочность и коммерческую цель.",
    "process.step2.title": "Маршрут и риски",
    "process.step2.copy": "Показываем варианты действий, нужные материалы, сроки, бюджет и слабые места.",
    "process.step3.title": "Исполнение и отчёты",
    "process.step3.copy": "Координируем юристов, госорганы, суды или контрагентов и регулярно докладываем по делу.",
    "cases.kicker": "Типовые сценарии",
    "cases.title": "Когда российское направление уже требует решений",
    "cases.copy": "Если нужно выйти на рынок, закрыть конфликт или довести решение группы до исполнения, начинаем с того, что реально можно сделать.",
    "case.manufacturing.title": "Продажи через российскую компанию",
    "case.manufacturing.copy": "Полномочия участников, директор, договорные шаблоны, сотрудники и базовый комплаенс.",
    "case.payment.title": "Контрагент задерживает оплату",
    "case.payment.copy": "Претензия, поиск активов, обеспечительные меры, переговоры или иск.",
    "case.partner.title": "Конфликт с российским партнёром",
    "case.partner.copy": "Подсудность, доказательства, коммерческие рычаги и реалистичные условия мирового соглашения.",
    "contact.kicker": "Первичный контакт",
    "contact.title": "Опишите задачу — подскажем первый шаг",
    "contact.copy": "Укажите компанию, российскую сторону, задачу и желаемый срок. Мы соберём это в короткое резюме для разговора.",
    "contact.wechat": "WeChat: fangqiao-legal",
    "contact.locations": "Шанхай / Москва / удаленно",
    "form.company": "Компания",
    "form.company.placeholder": "Например: Shanghai Equipment Co.",
    "form.contact": "Контакт",
    "form.contact.placeholder": "Email / WeChat / Telegram",
    "form.services": "Что нужно",
    "form.choice.company": "Компания в РФ",
    "form.choice.contract": "Договор",
    "form.choice.dispute": "Спор",
    "form.choice.debt": "Взыскание",
    "form.brief": "Кратко о задаче",
    "form.brief.placeholder": "Российская сторона, сумма/масштаб, желаемый срок.",
    "form.submit": "Собрать резюме",
    "form.mail": "Отправить письмо",
    "result.title": "Резюме для консультации готово",
    "result.summary": "{company}: {services}. Контакт: {contact}.",
    "mail.subject": "Запрос на консультацию: {company}",
    "mail.company": "Компания:",
    "mail.contact": "Контакт:",
    "mail.services": "Услуги:",
    "mail.brief": "Описание:",
    "footer.copy": "© 2026 Fangqiao Legal. Концепт сайта.",
    "footer.notice": "Материалы сайта описывают услуги и не являются юридической консультацией.",
  },
};

const textNodes = document.querySelectorAll("[data-i18n]");
const placeholderNodes = document.querySelectorAll("[data-placeholder-key]");
const descriptionMeta = document.querySelector('meta[name="description"]');
const lockNodes = document.querySelectorAll("[data-lock]");
const langOptions = document.querySelectorAll("[data-lang-option]");
const langToggle = document.querySelector(".lang-toggle");
const header = document.querySelector("[data-header]");
const serviceButtons = document.querySelectorAll(".service-choice");
const servicesInput = document.querySelector('input[name="services"]');
const form = document.querySelector("#inquiryForm");
const result = document.querySelector("#formResult");
const mailLink = document.querySelector("#mailLink");
const revealItems = document.querySelectorAll(".reveal-item");

let currentLang = "zh";
const langShift = {
  zh: "0%",
  en: "100%",
  ru: "200%",
};
let resizeTimer = 0;
let languageSwitchTimer = 0;
let languageInTimer = 0;
let mailReady = false;

function t(key, lang = currentLang) {
  return copy[lang][key] || copy.zh[key] || key;
}

function interpolate(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] || "");
}

function applyText(lang) {
  document.title = t("page.title", lang);
  if (descriptionMeta) {
    descriptionMeta.content = t("page.description", lang);
  }

  textNodes.forEach((node) => {
    node.textContent = t(node.dataset.i18n, lang);
  });

  placeholderNodes.forEach((node) => {
    node.placeholder = t(node.dataset.placeholderKey, lang);
  });
}

function updateLanguageState(lang) {
  document.documentElement.lang = htmlLang[lang];
  document.body.classList.remove("is-zh", "is-en", "is-ru");
  document.body.classList.add(`is-${lang}`);
  if (langToggle) {
    langToggle.style.setProperty("--lang-shift", langShift[lang]);
  }

  langOptions.forEach((option) => {
    const isActive = option.dataset.langOption === lang;
    option.classList.toggle("is-active", isActive);
    option.setAttribute("aria-pressed", String(isActive));
  });
}

function syncSelectedServices() {
  const selected = [...serviceButtons]
    .filter((button) => button.classList.contains("is-active"))
    .map((button) => t(button.dataset.i18n));

  servicesInput.value = selected.join(", ");
}

function resetMailLink() {
  mailReady = false;
  mailLink.href = "mailto:legal@fangqiao.example";
  mailLink.setAttribute("aria-disabled", "true");
}

function applyLanguage(lang) {
  currentLang = lang;
  applyText(lang);
  updateLanguageState(lang);
  syncSelectedServices();
  result.hidden = true;
  resetMailLink();
}

function lockLanguageHeights() {
  const sandbox = document.createElement("div");
  sandbox.setAttribute("aria-hidden", "true");
  sandbox.style.cssText = [
    "position:absolute",
    "visibility:hidden",
    "pointer-events:none",
    "left:-10000px",
    "top:0",
    "width:1px",
    "height:auto",
    "overflow:hidden",
  ].join(";");

  lockNodes.forEach((node) => {
    node.style.minHeight = "";
  });

  document.body.appendChild(sandbox);

  lockNodes.forEach((node) => {
    const key = node.dataset.i18n;
    const rect = node.getBoundingClientRect();

    if (!key || rect.width === 0) {
      return;
    }

    const styles = window.getComputedStyle(node);
    const clone = node.cloneNode(false);
    clone.removeAttribute("data-i18n");
    clone.removeAttribute("data-lock");
    clone.style.boxSizing = styles.boxSizing;
    clone.style.display = styles.display === "inline" ? "block" : styles.display;
    clone.style.width = `${rect.width}px`;
    clone.style.minHeight = "0";
    clone.style.maxWidth = styles.maxWidth;
    clone.style.margin = "0";
    clone.style.padding = styles.padding;
    clone.style.border = styles.border;
    clone.style.font = styles.font;
    clone.style.fontWeight = styles.fontWeight;
    clone.style.fontSize = styles.fontSize;
    clone.style.lineHeight = styles.lineHeight;
    clone.style.letterSpacing = styles.letterSpacing;
    clone.style.textTransform = styles.textTransform;
    clone.style.whiteSpace = styles.whiteSpace;
    clone.style.overflowWrap = styles.overflowWrap;
    clone.style.wordBreak = styles.wordBreak;

    sandbox.appendChild(clone);

    let maxHeight = 0;
    languages.forEach((lang) => {
      clone.textContent = t(key, lang);
      maxHeight = Math.max(maxHeight, clone.getBoundingClientRect().height);
    });

    node.style.minHeight = `${Math.ceil(maxHeight)}px`;
    clone.remove();
  });

  sandbox.remove();
}

function setLanguage(lang) {
  if (lang === currentLang) {
    return;
  }

  window.clearTimeout(languageSwitchTimer);
  window.clearTimeout(languageInTimer);
  document.body.classList.remove("language-in");
  document.body.classList.add("language-out");
  updateLanguageState(lang);

  languageSwitchTimer = window.setTimeout(() => {
    applyLanguage(lang);
    document.body.classList.remove("language-out");
    document.body.classList.add("language-in");

    languageInTimer = window.setTimeout(() => {
      document.body.classList.remove("language-in");
    }, 380);
  }, 210);
}

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function setupRevealAnimations() {
  document.body.classList.add("animations-ready");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.24) {
      item.classList.add("is-visible");
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 28% 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
}

langOptions.forEach((option) => {
  option.addEventListener("click", () => {
    setLanguage(option.dataset.langOption);
  });
});

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const activeCount = [...serviceButtons].filter((item) => item.classList.contains("is-active")).length;
    const shouldStayActive = button.classList.contains("is-active") && activeCount === 1;

    if (!shouldStayActive) {
      button.classList.toggle("is-active");
      syncSelectedServices();
      result.hidden = true;
      resetMailLink();
    }
  });
});

form.addEventListener("input", () => {
  result.hidden = true;
  resetMailLink();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const company = String(data.get("company") || "").trim();
  const contact = String(data.get("contact") || "").trim();
  const services = String(data.get("services") || "").trim();
  const brief = String(data.get("brief") || "").trim();

  result.hidden = false;
  result.querySelector("strong").textContent = t("result.title");
  result.querySelector("span").textContent = interpolate(t("result.summary"), {
    company,
    services,
    contact,
  });

  const subject = interpolate(t("mail.subject"), { company });
  const body = [
    t("mail.company"),
    company,
    "",
    t("mail.contact"),
    contact,
    "",
    t("mail.services"),
    services,
    "",
    t("mail.brief"),
    brief,
  ].join("\n");

  mailLink.href = `mailto:legal@fangqiao.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  mailReady = true;
  mailLink.setAttribute("aria-disabled", "false");
});

mailLink.addEventListener("click", (event) => {
  if (!mailReady || mailLink.getAttribute("aria-disabled") === "true") {
    event.preventDefault();
  }
});

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(lockLanguageHeights, 160);
});

applyLanguage("zh");
lockLanguageHeights();
updateHeader();
setupRevealAnimations();

if (document.fonts) {
  document.fonts.ready.then(lockLanguageHeights);
}
