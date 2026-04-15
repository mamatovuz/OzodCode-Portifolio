import brandPanel from "../assets/OzodCode.png";
import cofoundix from "../assets/cofoundix.png";
import texturePanel from "../assets/fon uchun.jpg";
import textureSoft from "../assets/fon.jpg";
import portfolioShot from "../assets/image.png";
import taskTrack from "../assets/TaskTrack.png";

export const featuredProjects = [
  {
    title: "TaskTrack",
    category: "fullstack",
    label: "Full Stack",
    image: taskTrack,
    tags: ["React", "Node.js", "Dashboard"],
    description:
      "Vazifalarni boshqarish uchun qurilgan real ko'rinishdagi loyiha. Unda toza interfeys, tez ishlash va qulay dashboard oqimi asosiy e'tiborda.",
  },
  {
    title: "Portfolio UI",
    category: "backend",
    label: "Backend",
    image: portfolioShot,
    tags: ["Node.js", "API", "Arxitektura"],
    description:
      "Node.js asosida yozilgan backend struktura konsepti. API yozish, requestlarni boshqarish va tartibli kod tuzilmasi shu loyihaning markazida.",
  },
  {
    title: "Cofoundix",
    category: "frontend",
    label: "Frontend",
    image: cofoundix,
    tags: ["React", "UI", "Landing"],
    description:
      "Zamonaviy landing page uslubida qurilgan loyiha. Asosiy urg'u tipografiya, bloklar joylashuvi va foydalanuvchiga yoqimli ko'rinishga qaratilgan.",
  },
  {
    title: "Admin Panel",
    category: "frontend",
    label: "Frontend",
    image: brandPanel,
    tags: ["Dashboard", "UI", "Layout"],
    description:
      "Statistika, kartalar va boshqaruv bloklariga tayangan admin panel maketi. Dizayn soddaligi va foydalanish qulayligi birinchi o'rinda.",
  },
  {
    title: "API Monitoring",
    category: "backend",
    label: "Backend",
    image: texturePanel,
    tags: ["REST API", "Node.js", "Service"],
    description:
      "Backend oqimini kuzatish, servis holatini ko'rish va texnik monitoring uchun tayyorlangan konsept loyiha.",
  },
  {
    title: "Sync Chat",
    category: "fullstack",
    label: "Full Stack",
    image: textureSoft,
    tags: ["Chat", "Realtime", "UX"],
    description:
      "Xabar almashish va tezkor aloqa uchun o'ylangan loyiha. Unda sodda interfeys va foydalanuvchiga tushunarli oqim saqlangan.",
  },
];

export const projectFilters = [
  { id: "all", label: "Hammasi" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "fullstack", label: "Full Stack" },
];

export const stackItems = [
  { label: "HTML", icon: "fa-brands fa-html5", note: "Semantik tuzilma" },
  { label: "CSS", icon: "fa-brands fa-css3-alt", note: "Moslashuvchan dizayn" },
  { label: "JavaScript", icon: "fa-brands fa-js", note: "Interaktiv logika" },
  { label: "React", icon: "fa-brands fa-react", note: "Komponentlar" },
  { label: "Node.js", icon: "fa-brands fa-node-js", note: "Backend asoslari" },
  { label: "Tailwind", icon: "fa-solid fa-feather", note: "Tez UI tizimi" },
];

export const aboutStrengths = [
  {
    title: "Tez o'rganaman",
    icon: "fa-solid fa-bolt",
    description:
      "Yangi texnologiyalarni tez o'zlashtiraman va amaliy natija chiqarishga harakat qilaman.",
  },
  {
    title: "Muammo yechimi",
    icon: "fa-solid fa-puzzle-piece",
    description:
      "Murakkab vazifalarni mayda, aniq va bajarilishi oson bosqichlarga ajratib ishlayman.",
  },
  {
    title: "Toza kod",
    icon: "fa-solid fa-code",
    description:
      "Kodim o'qilishi oson, tartibli va keyinchalik kengaytirish uchun qulay bo'lishiga e'tibor beraman.",
  },
];

export const journeySteps = [
  {
    year: "1-bosqich",
    title: "HTML va CSS asoslari",
    description:
      "Web sahifa tuzilmasi, responsive dizayn va toza layoutni HTML hamda CSS orqali puxta o'rgandim.",
    tags: ["HTML5", "CSS3", "Responsive"],
  },
  {
    year: "2-bosqich",
    title: "JavaScript va React",
    description:
      "Frontendni jonlantirish uchun JavaScript, komponentli yondashuv uchun esa React bilan chuqur ishlay boshladim.",
    tags: ["ES6+", "APIs", "Async"],
  },
  {
    year: "Hozir",
    title: "Frontend yo'nalishida o'sish",
    description:
      "Hozir asosiy e'tiborim frontend tomonda: React, Tailwind CSS, JavaScript va kerakli joylarda Node.js bilan real loyihalar qurish.",
    tags: ["React", "Node.js", "Tailwind"],
  },
];

export const frontendSkills = [
  {
    title: "React.js",
    icon: "fa-brands fa-react",
    description:
      "Komponentlar, routing va tartibli UI oqimi bilan zamonaviy web interfeyslar yarataman.",
    level: 91,
  },
  {
    title: "JavaScript",
    icon: "fa-brands fa-js",
    description:
      "DOM, async jarayonlar va real vazifalarda ishlatiladigan mantiqiy yechimlar ustida yaxshi ishlayman.",
    level: 95,
  },
  {
    title: "Tailwind CSS",
    icon: "fa-solid fa-palette",
    description:
      "Tez va bir xil uslubdagi interfeyslarni qurish uchun Tailwind CSS'dan samarali foydalanaman.",
    level: 89,
  },
];

export const backendSkills = [
  {
    title: "Node.js",
    icon: "fa-brands fa-node-js",
    description:
      "REST API yozish, route tuzish va backend logikasini tushunishda Node.js bilimlarim bor.",
    level: 85,
    color: "#df2a1e",
  },
  {
    title: "Frontend Asoslari",
    icon: "fa-solid fa-database",
    description:
      "HTML, CSS va responsive yondashuv bilan chiroyli va ishlaydigan front-end sahifalar quraman.",
    level: 80,
    color: "#c91b47",
  },
];

export const toolStack = [
  {
    title: "Git",
    icon: "fa-solid fa-code-branch",
    note: "Versiya nazorati bilan tartibli ishlash",
  },
  {
    title: "REST API",
    icon: "fa-solid fa-diagram-project",
    note: "Frontend va backend ulanishlari",
  },
  {
    title: "Vercel",
    icon: "fa-solid fa-cloud",
    note: "Deploy va tayyor holatga chiqarish",
  },
  {
    title: "Docker",
    icon: "fa-brands fa-docker",
    note: "Muhitni bir xil saqlash uchun",
  },
];


export const contactChannels = [
  {
    label: "Email",
    value: "mamatovo354@gmail.com",
    href: "mailto:mamatovo354@gmail.com",
    icon: "fa-regular fa-envelope",
  },
  {
    label: "Telegram",
    value: "@Mamatov_ads",
    href: "https://t.me/Mamatov_ads",
    icon: "fa-brands fa-telegram",
  },
  {
    label: "GitHub",
    value: "github.com/mamatovuz",
    href: "https://github.com/mamatovuz",
    icon: "fa-brands fa-github",
  },
];
