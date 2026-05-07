"use client";

import { useMemo, useState } from "react";
import {
  defaultFormState,
  generatePrompt,
  outputLabels,
  platformLabels,
  toneLabels,
  type OutputType,
  type Platform,
  type PromptFormState,
  type Tone
} from "@/lib/prompt-data";
import type { Locale } from "@/lib/site";

type PromptToolProps = {
  locale: Locale;
};

const platforms = Object.keys(platformLabels.en) as Platform[];
const tones = Object.keys(toneLabels.en) as Tone[];
const outputs = Object.keys(outputLabels.en) as OutputType[];

export function PromptTool({ locale }: PromptToolProps) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<PromptFormState>({
    ...defaultFormState,
    language: locale,
    topic: locale === "zh" ? "AI 工具如何提升自媒体效率" : defaultFormState.topic,
    audience: locale === "zh" ? "想稳定更新内容的个人创作者" : defaultFormState.audience
  });

  const prompt = useMemo(() => generatePrompt(form), [form]);

  function update<K extends keyof PromptFormState>(key: K, value: PromptFormState[K]) {
    setCopied(false);
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function copyPrompt() {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
  }

  return (
    <div className="tool-grid" id="tool">
      <section className="tool-panel" aria-labelledby="tool-heading">
        <p className="eyebrow">{locale === "zh" ? "免费生成器" : "Free generator"}</p>
        <h2 id="tool-heading">
          {locale === "zh" ? "生成可直接复制的创作者提示词" : "Generate a creator prompt you can copy instantly"}
        </h2>
        <div className="form-grid">
          <label className="field">
            <span>{locale === "zh" ? "平台" : "Platform"}</span>
            <select value={form.platform} onChange={(event) => update("platform", event.target.value as Platform)}>
              {platforms.map((platform) => (
                <option key={platform} value={platform}>
                  {platformLabels[locale][platform]}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>{locale === "zh" ? "内容主题" : "Content topic"}</span>
            <textarea value={form.topic} onChange={(event) => update("topic", event.target.value)} />
          </label>

          <label className="field">
            <span>{locale === "zh" ? "目标受众" : "Target audience"}</span>
            <input value={form.audience} onChange={(event) => update("audience", event.target.value)} />
          </label>

          <label className="field">
            <span>{locale === "zh" ? "语气" : "Tone"}</span>
            <select value={form.tone} onChange={(event) => update("tone", event.target.value as Tone)}>
              {tones.map((tone) => (
                <option key={tone} value={tone}>
                  {toneLabels[locale][tone]}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>{locale === "zh" ? "输出类型" : "Output type"}</span>
            <select value={form.outputType} onChange={(event) => update("outputType", event.target.value as OutputType)}>
              {outputs.map((output) => (
                <option key={output} value={output}>
                  {outputLabels[locale][output]}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>{locale === "zh" ? "结果语言" : "Prompt language"}</span>
            <select value={form.language} onChange={(event) => update("language", event.target.value as Locale)}>
              <option value="en">English</option>
              <option value="zh">中文</option>
            </select>
          </label>
        </div>
      </section>

      <section className="result-panel" aria-live="polite">
        <div className="result-header">
          <div>
            <p className="eyebrow">{locale === "zh" ? "生成结果" : "Generated prompt"}</p>
            <h2>{locale === "zh" ? "复制到任意 AI 工具" : "Copy into any AI tool"}</h2>
          </div>
          <button className="copy-button" type="button" onClick={copyPrompt}>
            {copied ? (locale === "zh" ? "已复制" : "Copied") : locale === "zh" ? "复制" : "Copy"}
          </button>
        </div>
        <pre className="result-box">{prompt}</pre>
      </section>
    </div>
  );
}
