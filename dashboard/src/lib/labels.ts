import type { Lang } from "@/i18n";
import { FA_FEATURES } from "@/i18n/fa";

export const FEATURE_LABELS: Record<string, string> = {
  const: "Intercept",
  rd_pct_gdp: "R&D intensity (% GDP)",
  rd_pct_gdp_lag1: "R&D intensity (t−1)",
  rd_pct_gdp_lag2: "R&D intensity (t−2)",
  gdp_ppp_percapita: "GDP per capita (PPP $)",
  log_gdp_ppp_percapita: "log GDP per capita",
  patents_total: "Total patents",
  journal_articles: "Journal articles",
  gov_debt_pct_gdp: "Gov. debt (% GDP)",
  gini_index: "Gini index",
  hitech_pct_manufactured: "Hi-tech share of mfg. exports",
  rd_lag0: "R&D (t)",
  rd_lag1: "R&D (t−1)",
  rd_lag2: "R&D (t−2)",
  rd_lag3: "R&D (t−3)",
  rd_lag4: "R&D (t−4)",
  rd_lag5: "R&D (t−5)",
  d_rd_lag0: "ΔR&D (t)",
  d_rd_lag1: "ΔR&D (t−1)",
  d_rd_lag2: "ΔR&D (t−2)",
  d_gdp_pc_1k: "ΔGDP pc ($1k)",
  d_export_lag1: "Δexports (t−1)",
  break_gfc_2008_2009: "Break: GFC 08–09",
  break_covid_2020_2021: "Break: pandemic 20–21",
  break_italy_surge_2022_2024: "Break: Italy surge 22–24",
  break_nokia_2009_2014: "Break: Nokia 09–14",
};

export function prettyFeature(key: string, lang: Lang = "en"): string {
  if (lang === "fa") return FA_FEATURES[key] ?? FEATURE_LABELS[key] ?? key;
  return FEATURE_LABELS[key] ?? key;
}

const EFFECT_UNIT: Record<
  string,
  { mult: number; per: string; perFa: string }
> = {
  gdp_ppp_percapita: {
    mult: 1000,
    per: "per +$1,000 GDP pc",
    perFa: "به ازای +۱۰۰۰$ تولید سرانه",
  },
  log_gdp_ppp_percapita: {
    mult: 0.1,
    per: "per +0.1 log GDP pc",
    perFa: "به ازای +۰٫۱ لگاریتم تولید سرانه",
  },
  patents_total: {
    mult: 100,
    per: "per +100 patents",
    perFa: "به ازای +۱۰۰ ثبت اختراع",
  },
  journal_articles: {
    mult: 1000,
    per: "per +1,000 articles",
    perFa: "به ازای +۱۰۰۰ مقاله",
  },
  rd_pct_gdp: {
    mult: 0.1,
    per: "per +0.1pp R&D",
    perFa: "به ازای +۰٫۱pp تحقیق‌وتوسعه",
  },
  rd_pct_gdp_lag1: {
    mult: 0.1,
    per: "per +0.1pp R&D (t−1)",
    perFa: "به ازای +۰٫۱pp تحقیق‌وتوسعه (t−1)",
  },
  rd_pct_gdp_lag2: {
    mult: 0.1,
    per: "per +0.1pp R&D (t−2)",
    perFa: "به ازای +۰٫۱pp تحقیق‌وتوسعه (t−2)",
  },
  gini_index: { mult: 1, per: "per +1 Gini pt", perFa: "به ازای +۱ واحد جینی" },
  gov_debt_pct_gdp: {
    mult: 10,
    per: "per +10pp debt",
    perFa: "به ازای +۱۰pp بدهی",
  },
  hitech_pct_manufactured: {
    mult: 1,
    per: "per +1pp hi-tech share",
    perFa: "به ازای +۱pp سهم های‌تک",
  },
};

export type EffectTarget = "log-exports" | "level-exports" | "gii";

export function effectLabel(
  feature: string,
  coef: number,
  target: EffectTarget,
  lang: Lang = "en",
): string | null {
  const unit = EFFECT_UNIT[feature];
  if (!unit || feature === "const") return null;
  const raw = coef * unit.mult;
  const fa = lang === "fa";
  const per = fa ? unit.perFa : unit.per;
  const sign = (n: number) => (n >= 0 ? "+" : "−");
  if (target === "log-exports") {
    const pct = raw * 100;
    return fa
      ? `${sign(pct)}${Math.abs(pct).toFixed(2)}٪ صادرات ${per}`
      : `${sign(pct)}${Math.abs(pct).toFixed(2)}% exports ${per}`;
  }
  if (target === "level-exports") {
    const b = raw / 1e9;
    return fa
      ? `${sign(b)}${Math.abs(b).toFixed(2)} میلیارد $ صادرات ${per}`
      : `${sign(b)}$${Math.abs(b).toFixed(2)}B exports ${per}`;
  }
  return fa
    ? `${sign(raw)}${Math.abs(raw).toFixed(2)} واحد GII ${per}`
    : `${sign(raw)}${Math.abs(raw).toFixed(2)} GII pts ${per}`;
}
