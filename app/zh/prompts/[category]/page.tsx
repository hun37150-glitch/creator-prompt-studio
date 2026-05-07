import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PromptTool } from "@/components/PromptTool";
import { categories, getCategory } from "@/lib/prompt-data";
import { siteConfig } from "@/lib/site";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return categories.zh.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory("zh", slug);
  if (!category) {
    return {};
  }

  return {
    title: category.title,
    description: category.description,
    keywords: [...category.keywords],
    alternates: {
      canonical: `/zh/prompts/${category.slug}`
    },
    openGraph: {
      title: category.title,
      description: category.description,
      url: `${siteConfig.url}/zh/prompts/${category.slug}`,
      locale: "zh_CN"
    }
  };
}

export default async function ZhCategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategory("zh", slug);

  if (!category) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: category.title,
    description: category.description,
    author: { "@type": "Organization", name: siteConfig.name }
  };

  return (
    <main className="site-shell">
      <Header locale="zh" />
      <article className="article">
        <p className="eyebrow">提示词专题</p>
        <h1>{category.title}</h1>
        <p className="lead">{category.description}</p>
        <div className="article-body">
          <p>
            这个免费生成器可以把一个模糊选题整理成适合平台的 AI 提示词。你可以先参考下面的用法，再在工具里调整主题、受众和语气。
          </p>
          <ul className="article-list">
            {category.examples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
          <p>
            好提示词需要明确平台、受众、语气和输出格式。本站把这些关键项固定下来，方便你复制到 ChatGPT、Claude、Gemini
            或其他写作工具里继续生成。
          </p>
        </div>
      </article>
      <AdSlot locale="zh" label="专题广告位" />
      <section className="section">
        <PromptTool locale="zh" />
      </section>
      <Footer locale="zh" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
