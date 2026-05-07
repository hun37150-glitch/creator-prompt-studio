import Link from "next/link";
import type { Locale } from "@/lib/site";
import { categories } from "@/lib/prompt-data";

type HeaderProps = {
  locale: Locale;
};

export function Header({ locale }: HeaderProps) {
  const alternateHref = locale === "zh" ? "/" : "/zh";
  const alternateLabel = locale === "zh" ? "English" : "中文";
  const category = categories[locale][0];

  return (
    <header className="nav">
      <Link className="brand" href={locale === "zh" ? "/zh" : "/"}>
        <span className="brand-mark">CP</span>
        <span>Creator Prompt Studio</span>
      </Link>
      <nav className="nav-links" aria-label={locale === "zh" ? "主导航" : "Main navigation"}>
        <Link className="nav-link" href={locale === "zh" ? "/zh#tool" : "/#tool"}>
          {locale === "zh" ? "生成器" : "Generator"}
        </Link>
        <Link className="nav-link" href={locale === "zh" ? `/zh/prompts/${category.slug}` : `/prompts/${category.slug}`}>
          {locale === "zh" ? "提示词专题" : "Prompt guides"}
        </Link>
        <Link className="nav-link" href={alternateHref}>
          {alternateLabel}
        </Link>
      </nav>
    </header>
  );
}
