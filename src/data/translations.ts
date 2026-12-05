export const translations: {
  ru: TranslationsInterface;
  en: TranslationsInterface;
} = {
  ru: {
    desc: "Backend-разработчик. Проектирую и разрабатываю API, серверную архитектуру и интеграции. Создаю CRM-системы, административные панели и веб-приложения — от проектирования до развёртывания в production.",
    years: "ЛЕТ В РАЗРАБОТКЕ",
    projects: "Проекты и работы",
    stack: "Стек технологий",
    about: "Обо мне",
    contact: "Связаться",
    projectHead: "БАЗА ПРОЕКТОВ / {num} ЗАПИСИ",
    projectTitle: "Избранные проекты",
    stackTitle: "Инструменты разработки",
    aboutTitle: "О разработчике",
    aboutText:
      "Я backend-разработчик. Люблю разбираться в устройстве систем, проектировать понятную архитектуру и доводить функциональность до продакшена. Работаю с API, базами данных, интеграциями и серверной частью приложений. Также знаимаюсь разработкой веб приложений, CRM.",
    contactTitle: "Обсудим ваш проект?",
    contactText: "Напишите мне — обсудим задачу, сроки и формат работы.",
  },
  en: {
    desc: "Backend developer. I design and build APIs, server-side architecture and integrations. I develop CRM systems, admin panels and web applications — from initial design to production deployment.",
    years: "YEARS IN DEVOLOPMENT",
    projects: "Projects & work",
    stack: "Tech stack",
    about: "About me",
    contact: "Contact",
    projectHead: "PROJECT DATABASE / {num} RECORDS",
    projectTitle: "Selected projects",

    stackTitle: "Development toolkit",
    aboutTitle: "About the developer",
    aboutText:
      "I'm a backend developer who enjoys understanding systems, designing clear architecture and shipping features to production. I work with APIs, databases, integrations and server-side application logic. Также знаимаюсь разработкой веб приложений, CRM.",
    contactTitle: "Have a project in mind?",
    contactText:
      "Get in touch — let's discuss the scope, timeline and ways to work together.",
  },
};

export interface TranslationsInterface {
  desc: string;
  years: string;

  projects: string;
  stack: string;
  about: string;
  contact: string;

  projectHead: string;
  projectTitle: string;

  stackTitle: string;
  aboutTitle: string;
  aboutText: string;

  contactTitle: string;
  contactText: string;
}
