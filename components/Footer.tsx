import type { Locale } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="footer">
      <span>Creator Prompt Studio</span>
      <span>
        {locale === "zh"
          ? "免费工具站首版：无登录、无数据库、无 API 成本。"
          : "Free tool MVP: no login, no database, no API cost."}
      </span>
    </footer>
  );
}
