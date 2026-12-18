import { EVENTS, SHORT_EVENT_LABEL, type ShockEvent } from "@/data/events";
import { METRICS, type MetricDef } from "@/data/metrics";
import { TAKES, type Take } from "@/data/takes";
import type { Country, MetricKey } from "@/data/series";
import { useMemo } from "react";
import { useI18n, type Lang } from "./index";
import { FA_COUNTRIES, FA_EVENTS, FA_METRICS, FA_TAKES } from "./fa";

/** English patches for copy superseded by the fixed-DLM run. */
const EN_MODEL_NOTES_PATCH: Partial<
  Record<MetricKey, Record<Country, string>>
> = {
  rd_pct_gdp: {
    Italy:
      "VIF: dropped (collinear with GDP pc). Levels DLM: marginal at 10% only. Fixed first-difference pass (lags 0–2, HAC): joint R&D p = 0.59 baseline / 0.78 AR(1) — no lag is significant. GII: retained, n.s.",
    Finland:
      "VIF: retained but essentially zero (p = 0.89). Fixed pass: baseline joint p = 0.43; AR(1) real-only p = 0.009 but fragile (residual autocorrelation, non-stationary ΔR&D, df = 6) and vanishes under all-available (p = 0.44). GII: n.s.",
  },
  hitech_exports_usd: {
    Italy:
      "Target of Analysis 1 (log spec primary) and Analysis 2. Log-model R² = 0.933; only GDP per capita significant. The 2022–24 +55% surge is a flagged structural break — in the fixed differenced pass the surge dummy stays significant while ΔR&D terms do not.",
    Finland:
      "Target of Analyses 1–2. Log-model R² = 0.871; the 2009 −48% crash is the structural break behind the negative conditional GDP coefficient. In the fixed pass, the only significant joint R&D cell (AR(1), real-only) is fragile and disappears under the all-available policy.",
  },
};

export interface LocalizedEvent extends ShockEvent {
  label: string;
  description: string;
  short: string;
}

export function countryName(c: Country, lang: Lang): string {
  return lang === "fa" ? FA_COUNTRIES[c] : c;
}

export function useAtlasData() {
  const { lang } = useI18n();
  return useMemo(() => {
    const take = (id: MetricKey, c: Country): Take => {
      const base = TAKES[id][c];
      if (lang !== "fa") return base;
      const f = FA_TAKES[id][c];
      return {
        ...base,
        verdict: f.verdict,
        paragraphs: f.paragraphs,
        stats: base.stats.map((s, i) => ({
          ...s,
          label: f.statLabels[i] ?? s.label,
        })),
      };
    };
    const metrics: MetricDef[] = METRICS.map((m) => {
      const patch = EN_MODEL_NOTES_PATCH[m.id];
      const base: MetricDef = {
        ...m,
        modelNotes: patch ? { ...m.modelNotes, ...patch } : m.modelNotes,
        takeItaly: take(m.id, "Italy"),
        takeFinland: take(m.id, "Finland"),
      };
      if (lang !== "fa") return base;
      const f = FA_METRICS[m.id];
      return {
        ...base,
        label: f.label,
        short: f.short,
        unit: f.unit,
        blurb: f.blurb,
        modelNotes: f.modelNotes,
      };
    });
    const metricBySlug: Record<string, MetricDef> = Object.fromEntries(
      metrics.map((m) => [m.slug, m]),
    );
    const metricById = Object.fromEntries(
      metrics.map((m) => [m.id, m]),
    ) as Record<MetricKey, MetricDef>;
    const events: LocalizedEvent[] = EVENTS.map((e) => {
      const f = lang === "fa" ? FA_EVENTS[e.id] : undefined;
      return {
        ...e,
        label: f?.label ?? e.label,
        description: f?.description ?? e.description,
        short: f?.short ?? SHORT_EVENT_LABEL[e.id] ?? e.label,
      };
    });
    const eventById = (id: string) => events.find((e) => e.id === id);
    const neighbors = (slug: string) => {
      const i = metrics.findIndex((m) => m.slug === slug);
      return {
        prev: i > 0 ? metrics[i - 1] : null,
        next: i >= 0 && i < metrics.length - 1 ? metrics[i + 1] : null,
      };
    };
    return {
      metrics,
      metricBySlug,
      metricById,
      events,
      eventById,
      neighbors,
      take,
    };
  }, [lang]);
}
