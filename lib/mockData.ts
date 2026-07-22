export type ProjectStatus =
  | "بانتظار الضمان"
  | "قيد التنفيذ"
  | "بانتظار تحديد النطاق"
  | "تم التسليم"
  | "مراجعة المرحلة";

export interface Project {
  id: string;
  name: string;
  client: string;
  budget: string;
  status: ProjectStatus;
  developer?: string;
  tech: string[];
}

export interface DevApplication {
  id: string;
  name: string;
  stack: string[];
  github: string;
  status: "جديد" | "قيد التقييم" | "مقبول" | "مرفوض";
}

export const projects: Project[] = [
  {
    id: "P-1042",
    name: "لوحة تحكم المخزون الداخلي",
    client: "نايل فيو للخدمات اللوجستية",
    budget: "2,400 دولار",
    status: "قيد التنفيذ",
    developer: "كريم ح.",
    tech: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "P-1041",
    name: "بوابة حجز العيادات",
    client: "رولوجي هيلث",
    budget: "3,800 دولار",
    status: "مراجعة المرحلة",
    developer: "سارة م.",
    tech: ["Next.js", "FastAPI"],
  },
  {
    id: "P-1040",
    name: "إعادة بناء الموقع التسويقي",
    client: "نوتيلوس للشحن",
    budget: "1,200 دولار",
    status: "بانتظار الضمان",
    developer: "عمر ط.",
    tech: ["Next.js", "Tailwind"],
  },
  {
    id: "P-1039",
    name: "تكامل نظام إدارة علاقات العملاء المخصص",
    client: "مجموعة ميريديان للتجزئة",
    budget: "5,600 دولار",
    status: "قيد التنفيذ",
    developer: "ليلى ك.",
    tech: ["Python", "PostgreSQL"],
  },
  {
    id: "P-1038",
    name: "أداة رفع صور الأشعة عن بعد",
    client: "فيزيتا لابز",
    budget: "900 دولار",
    status: "بانتظار تحديد النطاق",
    tech: ["React", "Node.js"],
  },
  {
    id: "P-1037",
    name: "تحديث صفحة الدفع للمتجر الإلكتروني",
    client: "شفاء ماركت",
    budget: "1,800 دولار",
    status: "تم التسليم",
    developer: "يوسف أ.",
    tech: ["Vue", "Node.js"],
  },
];

export const devApplications: DevApplication[] = [
  {
    id: "D-221",
    name: "حسن إبراهيم",
    stack: ["React", "TypeScript", "Node.js"],
    github: "github.com/hassanibrahim",
    status: "جديد",
  },
  {
    id: "D-220",
    name: "منى فتحي",
    stack: ["Vue", "FastAPI", "PostgreSQL"],
    github: "github.com/monafathy",
    status: "قيد التقييم",
  },
  {
    id: "D-219",
    name: "طارق عادل",
    stack: ["Next.js", "Python"],
    github: "github.com/tarekadel",
    status: "مقبول",
  },
  {
    id: "D-218",
    name: "نورهان سامي",
    stack: ["React", "Django"],
    github: "github.com/nourhansami",
    status: "جديد",
  },
];
