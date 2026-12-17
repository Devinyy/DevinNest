export interface PersonaItem {
  id: "explorer" | "builder" | "creator" | "mixologist";
  index: string;
  zh: string;
  en: string;
  badge: string;
  headline: string;
  desc: string;
  highlights: string[];
  ctaText: string;
  ctaHref: string;
  secondaryText?: string;
  secondaryHref?: string;
  avatar: string;
  avatarAlt: string;
  cardBg: string;
  stageTint: string;
  textColor: string;
  mutedColor: string;
  accent: string;
  borderColor: string;
  pillBg: string;
  isLightCard?: boolean;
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
    ctaText: "阅读博客文章 →",
    ctaHref: "/bloglist",
    secondaryText: "看最新文章 ↓",
    secondaryHref: "#latest-articles",
    avatar: "/images/personas/explorer.webp",
    avatarAlt: "Devin 探索维度 3D 潮玩形象",
    cardBg: "linear-gradient(155deg, #1b241f 0%, #0e1411 100%)",
    stageTint:
      "radial-gradient(circle at 72% 45%, rgba(251, 191, 36, 0.22), transparent 52%), linear-gradient(135deg, rgba(16, 28, 22, 0.90) 0%, rgba(10, 14, 13, 0.94) 65%, rgba(28, 24, 16, 0.92) 100%)",
    textColor: "#f5f5f4",
    mutedColor: "rgba(245, 245, 244, 0.78)",
    accent: "#fbbf24",
    borderColor: "rgba(251, 191, 36, 0.36)",
    pillBg: "rgba(251, 191, 36, 0.16)",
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
    ctaText: "查看个人项目 ↓",
    ctaHref: "#personal-projects",
    secondaryText: "GitHub @Devinyy ↗",
    secondaryHref: "https://github.com/Devinyy",
    avatar: "/images/personas/builder.webp",
    avatarAlt: "Devin 造物维度 3D 潮玩形象",
    cardBg: "linear-gradient(155deg, #1d4ed8 0%, #172554 100%)",
    stageTint:
      "radial-gradient(circle at 72% 45%, rgba(103, 232, 249, 0.24), transparent 52%), linear-gradient(135deg, rgba(20, 48, 132, 0.90) 0%, rgba(13, 29, 82, 0.95) 65%, rgba(24, 52, 138, 0.92) 100%)",
    textColor: "#ffffff",
    mutedColor: "rgba(255, 255, 255, 0.80)",
    accent: "#67e8f9",
    borderColor: "rgba(103, 232, 249, 0.42)",
    pillBg: "rgba(103, 232, 249, 0.18)",
  },
  {
    id: "creator",
    index: "03",
    zh: "创作",
    en: "Creator",
    badge: "Fragments & Playful Web",
    headline: "记录日常碎片，也保留一点玩心",
    desc: "代码与发布之外，用日常碎片留住相机里的光影与瞬间灵感，也在站点里藏了一点手写字与小游戏的温度。",
    highlights: ["日常碎片时间轴", "摄影与生活片段", "404 弹球小游戏"],
    ctaText: "逛逛日常碎片 →",
    ctaHref: "/fragmentlist",
    secondaryText: "浏览生活切片 ↓",
    secondaryHref: "#diary-cards-section",
    avatar: "/images/personas/creator.webp",
    avatarAlt: "Devin 创作维度 3D 潮玩形象",
    cardBg: "linear-gradient(155deg, #f5f0e8 0%, #e5dccd 100%)",
    stageTint:
      "radial-gradient(circle at 72% 45%, rgba(217, 119, 6, 0.16), transparent 52%), linear-gradient(135deg, rgba(244, 239, 230, 0.94) 0%, rgba(232, 223, 208, 0.96) 100%)",
    textColor: "#1f1d1a",
    mutedColor: "rgba(31, 29, 26, 0.74)",
    accent: "#b45309",
    borderColor: "rgba(31, 29, 26, 0.16)",
    pillBg: "rgba(180, 83, 9, 0.12)",
    isLightCard: true,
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
    ctaText: "打开调酒配方本 →",
    ctaHref: "/cocktail",
    avatar: "/images/personas/mixologist.webp",
    avatarAlt: "Devin 微醺维度 3D 潮玩形象",
    cardBg: "linear-gradient(155deg, #7f1d1d 0%, #450a0a 100%)",
    stageTint:
      "radial-gradient(circle at 72% 45%, rgba(249, 168, 212, 0.22), transparent 52%), linear-gradient(135deg, rgba(105, 20, 29, 0.91) 0%, rgba(56, 8, 14, 0.95) 65%, rgba(86, 16, 34, 0.92) 100%)",
    textColor: "#fff7ed",
    mutedColor: "rgba(255, 247, 237, 0.80)",
    accent: "#f9a8d4",
    borderColor: "rgba(249, 168, 212, 0.36)",
    pillBg: "rgba(249, 168, 212, 0.18)",
  },
];
