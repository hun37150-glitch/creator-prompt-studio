export const siteConfig = {
  name: "Creator Prompt Studio",
  url: "https://creator-prompt-studio.vercel.app",
  description:
    "A free bilingual AI prompt generator for creators making social posts, short videos, newsletters, and blog content.",
  zhDescription: "免费 AI 自媒体提示词生成器，帮助创作者生成小红书、短视频、公众号和博客提示词。"
};

export type Locale = "en" | "zh";

export const localePaths = {
  en: "/",
  zh: "/zh"
} as const;
