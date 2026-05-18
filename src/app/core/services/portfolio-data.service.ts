import { Injectable } from '@angular/core';

export interface SkillCategory {
  category: string;
  categoryAr: string;
  color: string;
  skills: string[];
}

export interface Project {
  id: number;
  name: string;
  nameAr: string;
  type: string;
  typeAr: string;
  description: string;
  descriptionAr: string;
  tech: string[];
  features: string[];
  featuresAr: string[];
  github: string;
  demo: string;
  region: string;
  color: string;
}

export interface Experience {
  title: string;
  titleAr: string;
  company: string;
  companyAr: string;
  period: string;
  periodAr: string;
  type: string;
  typeAr: string;
  description: string;
  descriptionAr: string;
  tech: string[];
  current: boolean;
}

export interface Education {
  degree: string;
  degreeAr: string;
  institution: string;
  institutionAr: string;
  period: string;
  periodAr: string;
  description: string;
  descriptionAr: string;
  gpa?: string;
  icon: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  labelAr: string;
  icon: string;
  color: string;
}

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: 'Backend',
    categoryAr: 'الخلفية',
    color: 'blue',
    skills: ['ASP.NET Core', 'Web API', 'C#', 'Entity Framework Core', 'LINQ', 'Repository Pattern', 'Unit of Work', 'Dependency Injection', 'Middleware', 'Hangfire', 'Minimal APIs']
  },
  {
    category: 'Frontend',
    categoryAr: 'الواجهة الأمامية',
    color: 'purple',
    skills: ['Angular 17/18', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'RxJS', 'Angular Material', 'Reactive Forms', 'NgRx']
  },
  {
    category: 'Databases',
    categoryAr: 'قواعد البيانات',
    color: 'green',
    skills: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Firebase']
  },
  {
    category: 'APIs',
    categoryAr: 'واجهات البرمجة',
    color: 'orange',
    skills: ['REST API', 'GraphQL', 'SignalR', 'gRPC', 'Third-party Integration']
  },
  {
    category: 'Auth & Security',
    categoryAr: 'المصادقة والأمان',
    color: 'pink',
    skills: ['JWT', 'ASP.NET Identity', 'OAuth2', 'Role-Based Authorization', 'Claims-Based Auth', 'CORS', 'XSS Protection', 'CSRF Protection']
  },
  {
    category: 'Deployment',
    categoryAr: 'النشر',
    color: 'cyan',
    skills: ['IIS', 'Linux Server', 'Docker', 'Nginx', 'cPanel', 'GitHub Pages']
  },
  {
    category: 'Performance',
    categoryAr: 'الأداء',
    color: 'yellow',
    skills: ['Caching', 'Redis Caching', 'Async/Await', 'Lazy Loading', 'Pagination', 'Query Optimization', 'Indexing']
  },
  {
    category: 'Tools',
    categoryAr: 'الأدوات',
    color: 'slate',
    skills: ['Git', 'GitHub', 'Postman', 'Swagger', 'Visual Studio', 'VS Code', 'SSMS', 'Figma', 'Trello', 'Jira', 'Notion']
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    name: 'ShipmentFulfillment',
    nameAr: 'نظام الشحن والتنفيذ',
    type: 'Enterprise Logistics',
    typeAr: 'لوجستيات المؤسسات',
    description: 'A shipment fulfillment and logistics management system designed to streamline order processing, shipment tracking, inventory coordination, and operational workflows for enterprise environments in Saudi Arabia.',
    descriptionAr: 'نظام إدارة الشحن والتنفيذ اللوجستي مصمم لتبسيط معالجة الطلبات وتتبع الشحنات وتنسيق المخزون وسير العمل التشغيلي.',
    tech: ['ASP.NET Core', '.NET 8', 'Angular', 'SQL Server', 'MySQL', 'EF Core'],
    features: ['Shipment lifecycle management', 'Order tracking dashboard', 'Fulfillment workflow automation', 'Admin dashboards & reporting', 'Role-based access management'],
    featuresAr: ['إدارة دورة حياة الشحنة', 'لوحة تتبع الطلبات', 'أتمتة سير العمل', 'لوحات إدارية وتقارير', 'إدارة الصلاحيات'],
    github: '#',
    demo: '',
    region: 'Saudi Arabia',
    color: 'blue'
  },
  {
    id: 2,
    name: 'HelpDesk',
    nameAr: 'نظام الدعم الفني',
    type: 'IT Service Management',
    typeAr: 'إدارة خدمات تقنية المعلومات',
    description: 'A centralized helpdesk and support management platform built to handle internal support requests, issue tracking, ticket escalation, and service management workflows.',
    descriptionAr: 'منصة مركزية لإدارة الدعم الفني تتعامل مع طلبات الدعم الداخلية وتتبع المشكلات وتصعيد التذاكر.',
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'EF Core', 'REST API'],
    features: ['Ticket creation & assignment', 'Priority & SLA management', 'Admin & technician dashboards', 'Status tracking & notifications', 'Reporting & analytics'],
    featuresAr: ['إنشاء وتعيين التذاكر', 'إدارة الأولويات وSLA', 'لوحات الإدارة والتقنيين', 'تتبع الحالة والإشعارات', 'التقارير والتحليلات'],
    github: '#',
    demo: '',
    region: '',
    color: 'purple'
  },
  {
    id: 3,
    name: 'GRC System',
    nameAr: 'نظام الحوكمة والمخاطر',
    type: 'Enterprise GRC Platform',
    typeAr: 'منصة حوكمة المؤسسات',
    description: 'An enterprise-grade Governance, Risk, and Compliance (GRC) platform designed to help organizations manage cybersecurity governance, risks, compliance processes, evidence tracking, and operational oversight.',
    descriptionAr: 'منصة متكاملة للحوكمة والمخاطر والامتثال مصممة لمساعدة المؤسسات على إدارة حوكمة الأمن السيبراني والمخاطر وعمليات الامتثال.',
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'JWT', 'EF Core', 'REST API'],
    features: ['Risk management modules', 'Policies & controls management', 'Evidence tracking system', 'Vulnerability management', 'Cyber awareness management'],
    featuresAr: ['وحدات إدارة المخاطر', 'إدارة السياسات والضوابط', 'نظام تتبع الأدلة', 'إدارة الثغرات الأمنية', 'إدارة الوعي السيبراني'],
    github: '#',
    demo: '',
    region: '',
    color: 'green'
  },
  {
    id: 4,
    name: 'Quran Competition',
    nameAr: 'مسابقة القرآن الكريم',
    type: 'Registration System',
    typeAr: 'نظام التسجيل',
    description: 'A scalable Quran competition registration and management platform designed to support public registrations with high concurrency handling, capacity control, and duplicate prevention.',
    descriptionAr: 'منصة تسجيل وإدارة مسابقة قرآنية قابلة للتوسع مصممة لدعم التسجيلات العامة مع معالجة التزامن العالي والتحكم في السعة.',
    tech: ['ASP.NET Core MVC', 'Angular', 'SQL Server', 'MemoryCache', 'Rate Limiting'],
    features: ['Public student registration', 'Capacity & seat control', 'Duplicate prevention', 'Rate limiting & caching', 'DataTables & reporting'],
    featuresAr: ['تسجيل الطلاب العام', 'التحكم في السعة والمقاعد', 'منع التسجيل المكرر', 'تحديد المعدل والتخزين المؤقت', 'DataTables والتقارير'],
    github: '#',
    demo: '',
    region: '',
    color: 'orange'
  },
  {
    id: 5,
    name: 'Ajel',
    nameAr: 'آجل - اشتري الآن وادفع لاحقاً',
    type: 'BNPL E-Commerce',
    typeAr: 'تجارة إلكترونية بالتقسيط',
    description: 'A Saudi-based Buy Now Pay Later platform enabling users to purchase products with installment-based payment options and flexible deferred payment plans.',
    descriptionAr: 'منصة سعودية للشراء الآن والدفع لاحقاً تتيح للمستخدمين شراء المنتجات بخيارات دفع بالتقسيط.',
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'MySQL', 'REST API'],
    features: ['Product purchasing workflows', 'Installment payment management', 'User financial tracking', 'Merchant & customer workflows', 'Order & payment dashboards'],
    featuresAr: ['سير عمل شراء المنتجات', 'إدارة مدفوعات التقسيط', 'تتبع مالي للمستخدم', 'سير عمل التاجر والعميل', 'لوحات الطلبات والمدفوعات'],
    github: '#',
    demo: '',
    region: 'Saudi Arabia',
    color: 'pink'
  },
  {
    id: 6,
    name: 'Al Mashair Smart Pest Control',
    nameAr: 'المشاعر المقدسة - مكافحة الآفات الذكية',
    type: 'IoT Monitoring Platform',
    typeAr: 'منصة مراقبة إنترنت الأشياء',
    description: 'A smart operational platform for the Holy Sites in Saudi Arabia (Mina, Arafat, Muzdalifah, Madinah) to monitor and manage intelligent pest control systems.',
    descriptionAr: 'منصة تشغيلية ذكية للمشاعر المقدسة في المملكة العربية السعودية (منى، عرفات، مزدلفة، المدينة المنورة) لمراقبة وإدارة أنظمة مكافحة الآفات.',
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'MySQL', 'REST API', 'IoT'],
    features: ['Smart trap monitoring dashboards', 'Pest & insect detection', 'Real-time operational tracking', 'Geographic monitoring interfaces', 'Maintenance & response workflows'],
    featuresAr: ['لوحات مراقبة المصائد الذكية', 'كشف الآفات والحشرات', 'التتبع التشغيلي الفوري', 'واجهات المراقبة الجغرافية', 'سير عمل الصيانة والاستجابة'],
    github: '#',
    demo: '',
    region: 'Saudi Arabia',
    color: 'cyan'
  },
  {
    id: 7,
    name: 'E-Commerce Platform',
    nameAr: 'منصة التجارة الإلكترونية',
    type: 'E-Commerce Web App',
    typeAr: 'تطبيق تجارة إلكترونية',
    description: 'A scalable e-commerce platform supporting product management, customer orders, authentication, and online purchasing workflows with a modern responsive UI.',
    descriptionAr: 'منصة تجارة إلكترونية قابلة للتوسع تدعم إدارة المنتجات وطلبات العملاء والمصادقة وسير عمل الشراء عبر الإنترنت.',
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'EF Core', 'REST API'],
    features: ['Product catalog & categories', 'Shopping cart & checkout', 'Order management', 'Authentication & user accounts', 'Admin dashboard'],
    featuresAr: ['كتالوج المنتجات والفئات', 'سلة التسوق والدفع', 'إدارة الطلبات', 'المصادقة وحسابات المستخدمين', 'لوحة الإدارة'],
    github: '#',
    demo: '',
    region: '',
    color: 'yellow'
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    title: 'Full-Stack Developer',
    titleAr: 'مطور متكامل',
    company: 'Freelance / Remote Projects',
    companyAr: 'مشاريع مستقلة / عن بُعد',
    period: '2023 – Present',
    periodAr: '2023 – حتى الآن',
    type: 'Full-Time',
    typeAr: 'دوام كامل',
    description: 'Designing and developing enterprise-grade full-stack web applications for clients across Saudi Arabia and the Middle East. Specializing in ASP.NET Core backend APIs, Angular frontends, and SQL Server databases.',
    descriptionAr: 'تصميم وتطوير تطبيقات ويب متكاملة على مستوى المؤسسات للعملاء في المملكة العربية السعودية والشرق الأوسط. متخصص في واجهات برمجة ASP.NET Core والواجهات الأمامية بـ Angular وقواعد بيانات SQL Server.',
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'EF Core', 'REST API', 'JWT', 'Docker'],
    current: true
  },
  {
    title: '.NET Backend Developer',
    titleAr: 'مطور خلفية .NET',
    company: 'Software Development Projects',
    companyAr: 'مشاريع تطوير البرمجيات',
    period: '2022 – 2023',
    periodAr: '2022 – 2023',
    type: 'Contract',
    typeAr: 'عقد',
    description: 'Built scalable RESTful APIs using ASP.NET Core following clean architecture patterns. Implemented repository pattern, unit of work, and dependency injection across multiple projects.',
    descriptionAr: 'بناء واجهات برمجة RESTful قابلة للتوسع باستخدام ASP.NET Core وفق أنماط البنية النظيفة. تطبيق نمط المستودع ووحدة العمل وحقن التبعيات عبر مشاريع متعددة.',
    tech: ['ASP.NET Core', 'C#', 'EF Core', 'SQL Server', 'REST API', 'LINQ'],
    current: false
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    degree: 'Bachelor of Computer Science',
    degreeAr: 'بكالوريوس علوم الحاسب',
    institution: 'Faculty of Computers and Information',
    institutionAr: 'كلية الحاسبات والمعلومات',
    period: '2019 – 2023',
    periodAr: '2019 – 2023',
    description: 'Graduated with focus on software engineering, algorithms, database management, and web development. Strong foundation in computer science fundamentals.',
    descriptionAr: 'تخرجت مع التركيز على هندسة البرمجيات والخوارزميات وإدارة قواعد البيانات وتطوير الويب. أساس قوي في أساسيات علوم الحاسب.',
    icon: '🎓'
  },
  {
    degree: 'ASP.NET Core Full-Stack Diploma',
    degreeAr: 'دبلوم ASP.NET Core متكامل',
    institution: 'ITI (Information Technology Institute)',
    institutionAr: 'معهد تكنولوجيا المعلومات (ITI)',
    period: '2023',
    periodAr: '2023',
    description: 'Intensive professional training covering ASP.NET Core, Entity Framework Core, Angular, SQL Server, and modern full-stack development practices.',
    descriptionAr: 'تدريب مهني مكثف يغطي ASP.NET Core وEntity Framework Core وAngular وSQL Server وممارسات التطوير الحديثة.',
    icon: '📜'
  }
];

export const STATS_DATA: Stat[] = [
  { value: 7, suffix: '+', label: 'Projects Delivered', labelAr: 'مشروع منجز', icon: '🚀', color: 'blue' },
  { value: 2, suffix: '+', label: 'Years Experience', labelAr: 'سنوات خبرة', icon: '⚡', color: 'purple' },
  { value: 8, suffix: '', label: 'Tech Categories', labelAr: 'فئة تقنية', icon: '🛠', color: 'green' },
  { value: 3, suffix: '+', label: 'Saudi Deployments', labelAr: 'نشر في السعودية', icon: '🌍', color: 'orange' }
];

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  getSkills(): SkillCategory[] {
    return SKILLS_DATA;
  }

  getProjects(): Project[] {
    return PROJECTS_DATA;
  }

  getExperience(): Experience[] {
    return EXPERIENCE_DATA;
  }

  getEducation(): Education[] {
    return EDUCATION_DATA;
  }

  getStats(): Stat[] {
    return STATS_DATA;
  }
}
