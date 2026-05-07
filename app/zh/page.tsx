import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PromptTool } from "@/components/PromptTool";
import { categories } from "@/lib/prompt-data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "免费 AI 自媒体提示词生成器",
  description: siteConfig.zhDescription,
  alternates: {
    canonical: "/zh",
    languages: {
      en: "/",
      zh: "/zh"
    }
  },
  openGraph: {
    title: "免费 AI 自媒体提示词生成器",
    description: siteConfig.zhDescription,
    locale: "zh_CN"
  }
};

export default function ZhHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Creator Prompt Studio",
    applicationCategory: "ContentApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" }
  };

  return (
    <main className="site-shell">
      <Header locale="zh" />
      <section className="hero-band">
        <div className="hero">
          <div>
            <p className="eyebrow">免费 AI 自媒体提示词生成器</p>
            <h1>Creator Prompt Studio</h1>
            <p className="lead">
              为小红书、TikTok、YouTube Shorts、公众号和博客生成结构化提示词。无需登录、无需数据库、无需付费 API。
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#tool">
                开始生成
              </a>
              <Link className="button secondary" href="/">
                English
              </Link>
            </div>
          </div>
          <div className="visual-panel" aria-hidden="true" />
        </div>
        <AdSlot locale="zh" label="增长推荐位" />
      </section>

      <section className="section">
        <PromptTool locale="zh" />
      </section>

      <section className="section">
        <div className="insights">
          <div className="info-card">
            <h3>零 API 成本</h3>
            <p>首版用本地模板生成提示词，适合免费部署和低成本试水。</p>
          </div>
          <div className="info-card">
            <h3>覆盖创作者平台</h3>
            <p>支持小红书、TikTok、YouTube Shorts、公众号和博客等内容场景。</p>
          </div>
          <div className="info-card">
            <h3>为流量而建</h3>
            <p>内置 SEO 专题页和广告位预留，方便后续接广告或联盟收益。</p>
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">提示词专题</p>
        <h2>围绕搜索需求扩展流量入口</h2>
        <div className="seo-grid">
          {categories.zh.map((category) => (
            <Link className="seo-card" key={category.slug} href={`/zh/prompts/${category.slug}`}>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <Footer locale="zh" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
