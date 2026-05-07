import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PromptTool } from "@/components/PromptTool";
import { categories } from "@/lib/prompt-data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free AI Prompt Generator for Creators",
  description:
    "Generate bilingual AI prompts for TikTok, YouTube Shorts, Xiaohongshu, newsletters, and blogs without API cost.",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      zh: "/zh"
    }
  }
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteConfig.name,
    applicationCategory: "ContentApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  };

  return (
    <main className="site-shell">
      <Header locale="en" />
      <section className="hero-band">
        <div className="hero">
          <div>
            <p className="eyebrow">Free AI prompt generator for creators</p>
            <h1>Creator Prompt Studio</h1>
            <p className="lead">
              Build platform-ready prompts for short videos, social posts, newsletters, and blog content. No login, no
              database, no paid API required.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#tool">
                Start generating
              </a>
              <Link className="button secondary" href="/zh">
                中文版本
              </Link>
            </div>
          </div>
          <div className="visual-panel" aria-hidden="true" />
        </div>
        <AdSlot locale="en" label="Launch partner space" />
      </section>

      <section className="section">
        <PromptTool locale="en" />
      </section>

      <section className="section">
        <div className="insights">
          <div className="info-card">
            <h3>Zero API cost</h3>
            <p>Local prompt templates keep the first version free to run on Vercel.</p>
          </div>
          <div className="info-card">
            <h3>Creator platforms</h3>
            <p>Generate prompts for TikTok, YouTube Shorts, Xiaohongshu, WeChat, and blogs.</p>
          </div>
          <div className="info-card">
            <h3>Built for traffic</h3>
            <p>SEO pages and reserved ad slots make the site ready for future monetization.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Prompt guides</p>
        <h2>SEO pages for creator search intent</h2>
        <div className="seo-grid">
          {categories.en.map((category) => (
            <Link className="seo-card" key={category.slug} href={`/prompts/${category.slug}`}>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <Footer locale="en" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
