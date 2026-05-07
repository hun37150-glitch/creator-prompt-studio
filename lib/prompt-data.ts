import type { Locale } from "@/lib/site";

export type Platform = "xiaohongshu" | "tiktok" | "youtube-shorts" | "wechat" | "blog";
export type Tone = "practical" | "friendly" | "bold" | "premium" | "educational";
export type OutputType = "ideas" | "hooks" | "script" | "outline" | "caption";

export type PromptFormState = {
  platform: Platform;
  topic: string;
  audience: string;
  tone: Tone;
  outputType: OutputType;
  language: Locale;
};

export const platformLabels: Record<Locale, Record<Platform, string>> = {
  en: {
    xiaohongshu: "Xiaohongshu",
    tiktok: "TikTok",
    "youtube-shorts": "YouTube Shorts",
    wechat: "WeChat Article",
    blog: "Blog"
  },
  zh: {
    xiaohongshu: "小红书",
    tiktok: "TikTok",
    "youtube-shorts": "YouTube Shorts",
    wechat: "公众号",
    blog: "博客"
  }
};

export const toneLabels: Record<Locale, Record<Tone, string>> = {
  en: {
    practical: "Practical",
    friendly: "Friendly",
    bold: "Bold",
    premium: "Premium",
    educational: "Educational"
  },
  zh: {
    practical: "实用",
    friendly: "亲切",
    bold: "大胆直接",
    premium: "高级克制",
    educational: "教学型"
  }
};

export const outputLabels: Record<Locale, Record<OutputType, string>> = {
  en: {
    ideas: "Content ideas",
    hooks: "Hooks",
    script: "Short video script",
    outline: "Long-form outline",
    caption: "Caption"
  },
  zh: {
    ideas: "选题灵感",
    hooks: "标题/开头",
    script: "短视频脚本",
    outline: "长文大纲",
    caption: "配文"
  }
};

const platformGuidance: Record<Locale, Record<Platform, string>> = {
  en: {
    xiaohongshu: "Use a lifestyle-native structure with a concrete pain point, sensory details, scannable bullet points, and a save-worthy checklist.",
    tiktok: "Open with a fast pattern interrupt, keep sentences short, add visual beats, and include a comment-driving ending.",
    "youtube-shorts": "Build a 30-45 second retention loop with a clear promise, fast proof, and a memorable final line.",
    wechat: "Use a thoughtful article frame with a strong opening story, clear sections, and practical takeaways.",
    blog: "Create a search-friendly structure with intent-matched headings, examples, and a concise conclusion."
  },
  zh: {
    xiaohongshu: "使用适合小红书的生活化表达：痛点明确、细节具体、段落好扫读，并加入值得收藏的清单。",
    tiktok: "用强开头打断注意力，句子要短，加入镜头节奏，并用结尾引导评论互动。",
    "youtube-shorts": "设计 30-45 秒留存结构：明确承诺、快速证明、结尾有记忆点。",
    wechat: "用公众号长文结构：开头故事或洞察，中段分层展开，结尾给出可行动建议。",
    blog: "使用适合搜索的结构：匹配搜索意图、标题清晰、有示例、有简洁结论。"
  }
};

const outputGuidance: Record<Locale, Record<OutputType, string>> = {
  en: {
    ideas: "Generate 12 content ideas grouped by awareness level, from beginner-friendly to expert-oriented.",
    hooks: "Generate 20 hooks split into curiosity, pain-point, contrarian, and proof-based angles.",
    script: "Write a scene-by-scene script with visual direction, narration, on-screen text, and CTA.",
    outline: "Create a complete outline with headline options, sections, examples, and a final takeaway.",
    caption: "Write 5 caption variants with different angles, line breaks, and lightweight CTAs."
  },
  zh: {
    ideas: "生成 12 个选题，按用户认知阶段分组，从入门到进阶逐步展开。",
    hooks: "生成 20 个标题或开头，分为好奇型、痛点型、反常识型和结果证明型。",
    script: "写出分镜脚本，包含画面、口播、屏幕文字和行动引导。",
    outline: "生成完整长文大纲，包含标题、章节、例子和结尾观点。",
    caption: "写 5 个配文版本，角度不同，分行自然，并带轻量行动引导。"
  }
};

export const defaultFormState: PromptFormState = {
  platform: "xiaohongshu",
  topic: "AI tools for creators",
  audience: "solo creators who want more consistent content",
  tone: "practical",
  outputType: "hooks",
  language: "en"
};

export function generatePrompt(state: PromptFormState) {
  const locale = state.language;
  const topic = state.topic.trim() || (locale === "zh" ? "AI 自媒体工具" : "AI tools for creators");
  const audience =
    state.audience.trim() || (locale === "zh" ? "想稳定输出内容的个人创作者" : "solo creators who want consistent output");
  const platform = platformLabels[locale][state.platform];
  const tone = toneLabels[locale][state.tone];
  const output = outputLabels[locale][state.outputType];

  if (locale === "zh") {
    return [
      "你是一名资深自媒体内容策划和增长编辑。",
      "",
      `请为「${platform}」创作「${output}」。`,
      `主题：${topic}`,
      `目标受众：${audience}`,
      `语气：${tone}`,
      "",
      "平台要求：",
      platformGuidance.zh[state.platform],
      "",
      "输出要求：",
      outputGuidance.zh[state.outputType],
      "",
      "请额外提供：",
      "1. 3 个可直接使用的标题或开头",
      "2. 内容结构建议",
      "3. 用户为什么会收藏、评论或转发",
      "4. 一个自然、不夸张的行动引导",
      "",
      "限制：避免空泛鸡汤，不要使用虚假数据，不要承诺无法证明的结果。"
    ].join("\n");
  }

  return [
    "You are a senior creator strategist and growth editor.",
    "",
    `Create ${output} for ${platform}.`,
    `Topic: ${topic}`,
    `Target audience: ${audience}`,
    `Tone: ${tone}`,
    "",
    "Platform guidance:",
    platformGuidance.en[state.platform],
    "",
    "Output guidance:",
    outputGuidance.en[state.outputType],
    "",
    "Also include:",
    "1. 3 ready-to-use hooks or title options",
    "2. A recommended content structure",
    "3. Why the audience would save, comment, or share it",
    "4. A natural, non-pushy call to action",
    "",
    "Constraints: avoid generic advice, fake numbers, and promises that cannot be supported."
  ].join("\n");
}

export const categories = {
  en: [
    {
      slug: "tiktok-hooks",
      title: "TikTok Hook Prompt Generator",
      description: "Create fast, punchy TikTok hooks for creator videos without paying for an AI API.",
      keywords: ["TikTok hooks", "AI prompt generator", "short video prompts"],
      examples: ["Turn a boring how-to into a scroll-stopping opening.", "Write hooks for a productivity tool review."]
    },
    {
      slug: "youtube-scripts",
      title: "YouTube Shorts Script Prompt Generator",
      description: "Generate structured prompts for 30-45 second YouTube Shorts scripts.",
      keywords: ["YouTube Shorts script", "creator prompt", "video script prompt"],
      examples: ["Create a retention loop for a software tutorial.", "Write a short script for a creator workflow tip."]
    },
    {
      slug: "blog-outlines",
      title: "Blog Outline Prompt Generator",
      description: "Build search-friendly article prompts with headings, examples, and takeaways.",
      keywords: ["blog outline prompt", "SEO content prompt", "AI writing prompt"],
      examples: ["Outline a comparison article.", "Plan a beginner guide for a creator niche."]
    }
  ],
  zh: [
    {
      slug: "xiaohongshu-titles",
      title: "小红书标题提示词生成器",
      description: "免费生成适合小红书的标题、开头和内容结构提示词。",
      keywords: ["小红书标题", "AI 提示词生成器", "自媒体工具"],
      examples: ["把普通经验改成有收藏感的标题。", "为 AI 工具测评生成小红书开头。"]
    },
    {
      slug: "short-video-scripts",
      title: "短视频脚本提示词生成器",
      description: "为 TikTok、视频号和 YouTube Shorts 生成短视频脚本提示词。",
      keywords: ["短视频脚本", "AI 脚本提示词", "自媒体提示词"],
      examples: ["生成 30 秒工具教程脚本。", "为知识类短视频设计分镜和口播。"]
    },
    {
      slug: "wechat-topics",
      title: "公众号选题提示词生成器",
      description: "生成公众号选题、长文大纲和内容结构提示词。",
      keywords: ["公众号选题", "长文大纲", "AI 写作提示词"],
      examples: ["为个人成长主题生成选题。", "把一个观点扩展成公众号大纲。"]
    }
  ]
} as const;

export function getCategory(locale: Locale, slug: string) {
  return categories[locale].find((category) => category.slug === slug);
}
