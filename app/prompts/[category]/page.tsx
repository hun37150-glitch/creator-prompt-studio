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
  return categories.en.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory("en", slug);
  if (!category) {
    return {};
  }

  return {
    title: category.title,
    description: category.description,
    keywords: [...category.keywords],
    alternates: {
      canonical: `/prompts/${category.slug}`
    },
    openGraph: {
      title: category.title,
      description: category.description,
      url: `${siteConfig.url}/prompts/${category.slug}`
    }
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategory("en", slug);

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
      <Header locale="en" />
      <article className="article">
        <p className="eyebrow">Prompt guide</p>
        <h1>{category.title}</h1>
        <p className="lead">{category.description}</p>
        <div className="article-body">
          <p>
            This free generator helps creators turn a rough topic into a platform-aware prompt. Use the examples below
            as starting points, then refine the topic and audience in the tool.
          </p>
          <ul className="article-list">
            {category.examples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
          <p>
            Good prompts are specific about platform, audience, tone, and format. The generator keeps those parts visible
            so you can reuse the prompt in ChatGPT, Claude, Gemini, or any writing tool you prefer.
          </p>
        </div>
      </article>
      <AdSlot locale="en" label="Guide sponsor space" />
      <section className="section">
        <PromptTool locale="en" />
      </section>
      <Footer locale="en" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
