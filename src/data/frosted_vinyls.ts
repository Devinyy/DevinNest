export interface FrostedVinylSpec {
  id: "explorer" | "builder" | "creator" | "mixologist";
  index: string;
  zh: string;
  en: string;
  edition: string;
  focus: string;
  works: string;
  quote: string;
  ctaText: string;
  href: string;
  accent: string;
  tintHex: string;
}

export const FROSTED_VINYLS: FrostedVinylSpec[] = [
  {
    id: "explorer",
    index: "01",
    zh: "探索",
    en: "Explorer",
    edition: "SIDE A · 01 / 04",
    focus: "AI Agent & 深度技术长文",
    works: "博客归档 / 时间线 / 工程笔记",
    quote: "“在好奇中探索，在生活里记录……”",
    ctaText: "阅读博客文章 →",
    href: "/bloglist",
    accent: "#fbbf24",
    tintHex: "#242c24",
  },
  {
    id: "builder",
    index: "02",
    zh: "造物",
    en: "Builder",
    edition: "SIDE B · 02 / 04",
    focus: "DevinHarness & 开源工具",
    works: "project-harness / devin-skills / Laya3D",
    quote: "“把想法工程化，造出趁手的工具。”",
    ctaText: "查看个人项目 ↓",
    href: "#personal-projects",
    accent: "#67e8f9",
    tintHex: "#1a2842",
  },
  {
    id: "creator",
    index: "03",
    zh: "创作",
    en: "Creator",
    edition: "SIDE C · 03 / 04",
    focus: "日常碎片 & 摄影光影",
    works: "日常时间轴 / 摄影随笔 / 404 弹球",
    quote: "“留住代码之外的瞬间灵感与一点玩心。”",
    ctaText: "逛逛日常碎片 →",
    href: "/fragmentlist",
    accent: "#fdba74",
    tintHex: "#2e241b",
  },
  {
    id: "mixologist",
    index: "04",
    zh: "微醺",
    en: "Mixologist",
    edition: "SIDE D · 04 / 04",
    focus: "酒精特调 & Mocktail 配方",
    works: "热带迷踪 / 彩虹分层 / 世界杯特调",
    quote: "“下班之后，认真调制每一杯风味。”",
    ctaText: "打开调酒配方本 →",
    href: "/cocktail",
    accent: "#f9a8d4",
    tintHex: "#361822",
  },
];
