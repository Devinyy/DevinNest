export interface PersonaItem {
  id: "explorer" | "builder" | "creator" | "mixologist";
  index: string;
  zh: string;
  en: string;
  badge: string;
  headline: string;
  desc: string;
  highlights: string[];
  highlightLinks?: Array<{ label: string; href: string }>;
  ctaText: string;
  ctaHref: string;
  secondaryText?: string;
  secondaryHref?: string;
  avatar: string;
  avatarAlt: string;
  cardBg: string;
  stageTint: string;
  glowColor: string;
  hoverBorder: string;
  textColor: string;
  mutedColor: string;
  accent: string;
  borderColor: string;
  pillBg: string;
}

export const HERO_PERSONAS: PersonaItem[] = [
  {
    id: "explorer",
    index: "01",
    zh: "探索",
    en: "Explorer",
    badge: "AI & Tech Notes",
    headline: "在好奇中探索，在生活里记录",
    desc: "持续追踪 AI Agent、前端工程化与技术演进，把每一次踩坑、拆解与灵感沉淀成可读的长文与时间线。",
    highlights: ["最新文章归档", "AI 实践与工程笔记", "时间线与标签检索"],
    highlightLinks: [
      { label: "最新文章归档", href: "#latest-articles" },
      { label: "AI 实践与工程笔记", href: "/bloglist" },
      { label: "时间线与标签检索", href: "/bloglist" },
    ],
    ctaText: "阅读博客文章 →",
    ctaHref: "/bloglist",
    secondaryText: "看最新文章 ↓",
    secondaryHref: "#latest-articles",
    avatar: "/images/personas/explorer.webp",
    avatarAlt: "Devin 探索维度 3D 潮玩形象",
    cardBg:
      "radial-gradient(circle at 50% 42%, rgba(251, 191, 36, 0.12), transparent 62%), rgba(16, 20, 24, 0.48)",
    stageTint:
      "radial-gradient(circle at 75% 48%, rgba(251, 191, 36, 0.16), transparent 54%), rgba(15, 19, 24, 0.62)",
    glowColor: "rgba(251, 191, 36, 0.22)",
    hoverBorder: "rgba(251, 191, 36, 0.48)",
    textColor: "#f5f5f7",
    mutedColor: "rgba(245, 245, 247, 0.74)",
    accent: "#fbbf24",
    borderColor: "rgba(255, 255, 255, 0.14)",
    pillBg: "rgba(251, 191, 36, 0.14)",
  },
  {
    id: "builder",
    index: "02",
    zh: "造物",
    en: "Builder",
    badge: "Engineering & Open Source",
    headline: "把想法工程化，造出趁手的工具",
    desc: "从 AI 研发执行框架 DevinHarness、个人 Skills 集合，到 Laya3D 游戏框架与口袋Wiki，热衷从 0 到 1 交付作品。",
    highlights: ["DevinHarness · AI 研发框架", "devin-skills · 效率工作流", "Laya3D & 口袋Wiki"],
    highlightLinks: [
      { label: "DevinHarness · AI 研发框架", href: "https://github.com/Devinyy/project-harness" },
      { label: "devin-skills · 效率工作流", href: "https://github.com/Devinyy/devin-skills" },
      { label: "Laya3D & 口袋Wiki", href: "#personal-projects" },
    ],
    ctaText: "查看个人项目 ↓",
    ctaHref: "#personal-projects",
    secondaryText: "GitHub @Devinyy ↗",
    secondaryHref: "https://github.com/Devinyy",
    avatar: "/images/personas/builder.webp",
    avatarAlt: "Devin 造物维度 3D 潮玩形象",
    cardBg:
      "radial-gradient(circle at 50% 42%, rgba(103, 232, 249, 0.12), transparent 62%), rgba(16, 20, 24, 0.48)",
    stageTint:
      "radial-gradient(circle at 75% 48%, rgba(103, 232, 249, 0.16), transparent 54%), rgba(15, 19, 24, 0.62)",
    glowColor: "rgba(103, 232, 249, 0.22)",
    hoverBorder: "rgba(103, 232, 249, 0.48)",
    textColor: "#f5f5f7",
    mutedColor: "rgba(245, 245, 247, 0.74)",
    accent: "#67e8f9",
    borderColor: "rgba(255, 255, 255, 0.14)",
    pillBg: "rgba(103, 232, 249, 0.14)",
  },
  {
    id: "creator",
    index: "03",
    zh: "创作",
    en: "Creator",
    badge: "Fragments & Playful Web",
    headline: "记录日常碎片，也保留一点玩心",
    desc: "代码与发布之外，用日常碎片留住相机里的光影与瞬间灵感，也在站点里藏了一点手写字与小游戏的温度。",
    highlights: ["日常碎片时间轴", "摄影与生活片段", "生活切片与随手记"],
    highlightLinks: [
      { label: "日常碎片时间轴", href: "/fragmentlist" },
      { label: "摄影与生活片段", href: "/bloglist" },
      { label: "生活切片与随手记", href: "/fragmentlist" },
    ],
    ctaText: "逛逛日常碎片 →",
    ctaHref: "/fragmentlist",
    secondaryText: "浏览生活切片 ↓",
    secondaryHref: "#diary-cards-section",
    avatar: "/images/personas/creator.webp",
    avatarAlt: "Devin 创作维度 3D 潮玩形象",
    cardBg:
      "radial-gradient(circle at 50% 42%, rgba(251, 146, 60, 0.12), transparent 62%), rgba(16, 20, 24, 0.48)",
    stageTint:
      "radial-gradient(circle at 75% 48%, rgba(251, 146, 60, 0.16), transparent 54%), rgba(15, 19, 24, 0.62)",
    glowColor: "rgba(251, 146, 60, 0.22)",
    hoverBorder: "rgba(251, 146, 60, 0.48)",
    textColor: "#f5f5f7",
    mutedColor: "rgba(245, 245, 247, 0.74)",
    accent: "#fdba74",
    borderColor: "rgba(255, 255, 255, 0.14)",
    pillBg: "rgba(251, 146, 60, 0.14)",
  },
  {
    id: "mixologist",
    index: "04",
    zh: "微醺",
    en: "Mixologist",
    badge: "Cocktail & Mocktail",
    headline: "下班之后，认真调制每一杯风味",
    desc: "收藏酒精特调与无酒精 Mocktail 配方：从热带迷踪、彩虹分层到世界杯特调，用颜色与比例记录夜晚的松弛感。",
    highlights: ["酒精 / 无酒精双线配方", "图文灯箱与风味标签", "独家调酒配方本"],
    highlightLinks: [
      { label: "酒精 / 无酒精双线配方", href: "/cocktail" },
      { label: "图文灯箱与风味标签", href: "/cocktail" },
      { label: "独家调酒配方本", href: "/cocktail" },
    ],
    ctaText: "打开调酒配方本 →",
    ctaHref: "/cocktail",
    avatar: "/images/personas/mixologist.webp",
    avatarAlt: "Devin 微醺维度 3D 潮玩形象",
    cardBg:
      "radial-gradient(circle at 50% 42%, rgba(244, 114, 182, 0.12), transparent 62%), rgba(16, 20, 24, 0.48)",
    stageTint:
      "radial-gradient(circle at 75% 48%, rgba(244, 114, 182, 0.16), transparent 54%), rgba(15, 19, 24, 0.62)",
    glowColor: "rgba(244, 114, 182, 0.22)",
    hoverBorder: "rgba(244, 114, 182, 0.48)",
    textColor: "#f5f5f7",
    mutedColor: "rgba(245, 245, 247, 0.74)",
    accent: "#f9a8d4",
    borderColor: "rgba(255, 255, 255, 0.14)",
    pillBg: "rgba(244, 114, 182, 0.14)",
  },
];
