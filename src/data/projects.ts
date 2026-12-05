export const projects: Project[] = [
  {
    id: "chat-master",
    ru: {
      title: "Чат-Мастер",
      category: "Backend Development",
      description:
        "Сервис связывающий заказчиков ремонтных работ с мастерами-исполнителями по геолокации. Заказчик создаёт заявку, мастер откликается, между ними открывается чат. Приложение работает как площадка для поиска — оплата происходит вне приложения.Платформы: Android и iOS.",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "Chats",
        "Yandex Geo API",
        "GreenSMS API",
        "Firebase",
      ],

      status: "В разработке/Запущен",
    },
    en: {
      title: "Chat Master",
      category: "Backend Development",
      description:
        "A service that connects customers of repair work with master performers by geolocation. The customer creates a request, the master responds, and a chat opens between them. The application works as a platform for searching - payment is made outside the application. Platforms: Android and iOS.",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "Chats",
        "Yandex Geo API",
        "GreenSMS API",
        "Firebase",
      ],

      status: "In development/Launched",
    },
    stack: [
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "Swagger",
      "Socket.IO",
      "JWT",
      "Redis",
      "Firebase",
    ],
    images: [
      "/img/projects/chat-master/1.webp",
    ],
    urls: ["https://chatmasterchas.ru/"],
  },

  {
    id: "freely",

    ru: {
      title: "Freely",
      category: "Веб-приложение, Backend",
      description:
        "Сервис для общения и знакомств. Разработка backend части(чаты) и веб-приложения(чаты).",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Messaging",
        "File uploads",
        "Real-time events",
        "Authentication",
        "Database integration",
        "Chats",
        "WebSocket",
        "Microservices",
      ],

      status: "Development/MVP launched",
    },
    en: {
      title: "Freely",
      category: "Web application, Backend",
      description:
        "A service for communication and dating. Development of the backend part and web application (chats).",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Messaging",
        "File uploads",
        "Real-time events",
        "Authentication",
        "Database integration",
        "Chats",
        "WebSocket",
        "Microservices",
      ],

      status: "Development/MVP launched",
    },
    stack: [
      "Laravel",
      "PHP",
      "NestJS",
      "MySQL",
      "Node.js",
      "Socket.IO",
      "Redis",
      "WebSocket",
      "JS/CSS/HTML (Frontend/Web/Blade)",
    ],
    images: [
      "/img/projects/freely/1.png",
      "/img/projects/freely/2.png",
      "/img/projects/freely/3.png",
    ],
    urls: ["https://freelyapp.ru"],
  },

  {
    id: "unbuyablezone(Quiz engine)",

    ru: {
      title: "Unbuyablezone (Quiz engine)",
      category: "Backend Development",
      description:
        "Сервис для создания и проведения викторин. Разработка backend части и CRM для администрирования (web-версия).",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "Admin panel",
        "Quiz engine",
        "Конуструктор викторин",
        "Конструктор вопросов",
        "Конструктор расписания и наград",
        "CRM(управление пользователями, викторинами, вопросами, расписанием и наградами, статистика)и метрики"
      ],
      status: "MVP launched",
    },
    en: {
      title: "Unbuyablezone (Quiz engine)",
      category: "Backend Development",
      description:
        "A service for creating and conducting quizzes. Development of the backend part and CRM for administration (web version).",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "Admin panel",
        "Quiz engine",
        "Quiz constructor",
        "Question constructor",
        "Schedule and reward constructor",
        "CRM (user management, quizzes, questions, schedule and rewards, statistics) and metrics"
      ],
      status: "MVP launched",
    },
    stack: [
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "Swagger",
      "JWT",
      "Node.js",
      "React(CRM)",
    ],
    images: [
      "/img/projects/quiz/1.png",
      "/img/projects/quiz/2.png",
      "/img/projects/quiz/1.webp",
      "/img/projects/quiz/2.webp",
    ],
  },
  {
    id: "Waylists(Путевые листы)",

    ru: {
      title: "Waylists (Путевые листы)",
      category: "Backend Development",
      description:
        "Закрытый сервис для создания и управления путевыми листами. Разработка backend части и CRM для администрирования (web-версия/Refine).",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "Admin panel",
        "Генерация путевых листов(PDF)",
        "CRM(управление пользователями, путевыми листами, статистика)и метрики",
        "Управление ролями и правами доступа"
      ],
      status: "MVP / Работает в продакшене",
    },
    en: {
      title: "Waylists (Trip Sheets)",
      category: "Backend Development",
      description:
        "A closed service for creating and managing trip sheets. Development of the backend part and CRM for administration (web version/Refine).",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "Admin panel",
        "Generation of trip sheets(PDF)",
        "CRM (user management, trip sheets, statistics) and metrics",
        "Role and access rights management"
      ],
      status: "MVP / Working in production",
    },
    stack: [
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "Swagger",
      "JWT",
      "Node.js",
      "React/Refine(CRM)",
      "PDF generation(pdf-lib)",
    ],
    images: [
      "img/projects/waylists/1.png",
      "img/projects/waylists/1.webp",
    ],
    
  },
  {
    id: "GruzGo (ГрузGo)",

    ru: {
      title: "GruzGo (ГрузGo)",
      category: "Backend Development",
      description:
        "Сервис для поиска грузоперевозчиков и заказчиков грузоперевозок а также услуги такси(Для Якутска). Разработка backend части и CRM для администрирования (web-версия/Refine).",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "Admin panel",
        "CRM(управление пользователями, грузоперевозками, заказами, статистика)и метрики",
        "Управление ролями и правами доступа",
        "Интеграция с внешними API (Yandex Geo, GreenSMS, Tinkoff, YooKassa, YooMoney)",
      ],
      status: "MVP / В разработке",
    },
    en: {
      title: "GruzGo (ГрузGo)",
      category: "Backend Development",
      description:
        "A service for finding freight carriers and customers of freight transportation as well as taxi services (For Yakutsk). Development of the backend part and CRM for administration (web version/Refine).",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "Admin panel",
        "CRM (user management, freight transportation, orders, statistics) and metrics",
        "Role and access rights management",
        "Integration with external APIs (Yandex Geo, GreenSMS, Tinkoff, YooKassa, YooMoney"
      ],
      status: "MVP / In development",
    },
    stack: [
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "Swagger",
      "JWT",
      "Node.js",
      "React/Refine(CRM)",
      "Payment integration (YooKassa, YooMoney, Tinkoff)"
    ],
    images: [
      "img/projects/taxi/1.png",
      "img/projects/taxi/1.webp",
    ],
    urls: ["https://gruzgo.com"],
  },
  {
    id: "Broccoli(Брокколи)",

    ru: {
      title: "Broccoli (Брокколи)",
      category: "Backend Development",
      description:
        "Сервис для покупки еды из точек (самообслуживание).Пользователь сканирует QR на холодильнике и после этого сканирует продукты. Разработка backend части.",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "QR code scanning",
        "Интеграция платежных систем (YooKassa, YooMoney)",
        "Интеграция с внешними APIs (МойСклад, АТОЛ,GreenSMS)",
      ],
      status: "MVP / В разработке",
    },
    en: {
      title: "Broccoli (Брокколи)",
      category: "Backend Development",
      description:
        "A service for buying food from points (self-service). The user scans the QR on the refrigerator and then scans the products. Development of the backend part.",
      roles: ["Backend Developer"],
      features: [
        "REST API",
        "Authentication",
        "Database integration",
        "QR code scanning",
        "Integration of payment systems (YooKassa, YooMoney)",
        "Integration with external APIs (MyWarehouse, ATOL, GreenSMS)",
      ],
      status: "MVP / In development",
    },
    stack: [
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "Swagger",
      "JWT",
      "Node.js",
      "Payment (YooKassa, YooMoney)",
      "External APIs (MyWarehouse, ATOL, GreenSMS)",
      "Redis",
    ],
    images: [
      "img/projects/broccoli/1.jpg",
      "img/projects/broccoli/2.jpg",
      "img/projects/broccoli/3.jpg",
    ],
    urls: ["https://app.broccoli-city.ru/"],
  }
];

export interface ProjectTranslate {
  title: string;
  category: string;
  description: string;
  roles: string[];
  features: string[];

  status: string;
}
export interface Project {
  id: string;
  ru: ProjectTranslate;
  en: ProjectTranslate;

  stack: string[];

  images?: string[];

  urls?: string[];
}
