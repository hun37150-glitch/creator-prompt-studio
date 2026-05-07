import type { Locale } from "@/lib/site";

type AdSlotProps = {
  locale: Locale;
  label?: string;
};

export function AdSlot({ locale, label }: AdSlotProps) {
  return (
    <aside className="ad-slot" aria-label={locale === "zh" ? "广告位预留" : "Reserved ad placement"}>
      <div>
        <strong>{label ?? (locale === "zh" ? "创作者推荐位" : "Creator recommendation slot")}</strong>
        <p>
          {locale === "zh"
            ? "首版可放收藏、分享或数字产品入口，后续替换为 AdSense 或联盟广告。"
            : "Use this for sharing prompts now, then replace it with AdSense or affiliate placements later."}
        </p>
      </div>
      <span>{locale === "zh" ? "广告位" : "Ad slot"}</span>
    </aside>
  );
}
