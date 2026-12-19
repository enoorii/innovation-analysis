import { AnalysisHero, CaveatCard } from "@/components/analysis";
import { SectionTitle } from "@/components/atoms";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { provenanceCounts } from "@/data/series";
import { useI18n } from "@/i18n";
import { useAtlasData } from "@/i18n/localized";
import { Database, Filter, GitBranch, Layers, Sigma } from "lucide-react";

export default function MethodologyPage() {
  const { t, lang } = useI18n();
  const { metrics } = useAtlasData();
  const prov = provenanceCounts();
  const total = Object.values(prov).reduce((a, b) => a + b, 0);
  const extrapolated = prov.extrapolated_lead + prov.extrapolated_trail;

  const PIPELINE = [
    {
      icon: Database,
      title: t("Raw pull"),
      body: t(
        "World Bank WDI series + IMF WEO debt + WIPO GII, one row per country-year, 2004–2025 (data/raw/*.xlsx).",
      ),
    },
    {
      icon: Filter,
      title: t("Clean & rename"),
      body: t(
        "Snake_case keys, unit harmonisation, population join. Notebook 01_data_preparation.ipynb.",
      ),
    },
    {
      icon: GitBranch,
      title: t("Gap treatment"),
      body: t(
        "Interior gaps interpolated; edges linearly extrapolated (lead/trail); every cell tagged with provenance. GII pre-publication years stay missing — never fabricated.",
      ),
    },
    {
      icon: Layers,
      title: t("Feature engineering"),
      body: t(
        "Logs, lags 1–2, YoY growth, 3-yr means, per-capita normalisations, efficiency ratios — all provenance-tracked in dashboard_data.json.",
      ),
    },
    {
      icon: Sigma,
      title: t("Three analyses"),
      body: t(
        "VIF→OLS (HC3) on exports; distributed lag 0–5 on exports, plus the repaired first-difference pass with HAC errors; VIF→OLS (HC3) on GII with tautology exclusions and lag sensitivity.",
      ),
    },
  ];
  const EXCLUSIONS = [
    {
      feature: "hitech_pct_manufactured",
      reason: t(
        "Tautological: numerator is the export target itself. Early inclusion produced spurious significance and inflated R².",
      ),
      evidence: t("identity"),
    },
    {
      feature: "rd_per_capita_ppp",
      reason: t(
        "Algebraic: rd_pct_gdp × gdp_ppp_percapita. Generated a fake negative 'significant' coefficient in an earlier Finland run.",
      ),
      evidence: "VIF > 15,000",
    },
    {
      feature: "patents_per_million",
      reason: t(
        "Algebraic: patents_total ÷ population. Arbitrary drop-selection against its own numerator.",
      ),
      evidence: "VIF > 20,000",
    },
    {
      feature: "population",
      reason: t(
        "Weak prior: nearly flat within each country; collinear with patents and GDP pc; carries almost no signal for export movements.",
      ),
      evidence: t("flat series"),
    },
    {
      feature: "patents / articles / export levels (GII model)",
      reason: t(
        "Ingredients of the GII composite itself — regressing the index on them is partially circular.",
      ),
      evidence: t("composite pillars"),
    },
  ];
  const roleOf = (id: string) =>
    id === "hitech_exports_usd"
      ? t("Target of Analyses 1–2 (log primary).")
      : id === "gii_score"
        ? t("Target of Analysis 3.")
        : id === "population"
          ? t("Normalisation only; excluded from pools.")
          : id === "hitech_pct_manufactured"
            ? t(
                "Composition check; excluded from export models (identity); flagged in GII model.",
              )
            : id === "patents_nonresidents" || id === "patents_residents"
              ? t("Combined as patents_total in the models.")
              : t("Candidate predictor (VIF-selected).");

  return (
    <div className="space-y-12">
      <AnalysisHero
        index="—"
        title={t(
          "Methodology — why these methods, and what they refuse to claim",
        )}
        lede={t(
          "A comparative, descriptive design: two countries, 22 annual observations each, three small-sample regressions with robust errors and aggressive collinearity discipline. The unit of analysis is the country-year. Nothing here identifies causation — and the design says so out loud at every step.",
        )}
        chips={[
          { label: t("Fit"), value: t("comparative, per-country") },
          { label: t("Unit"), value: t("country-year") },
          { label: t("Window"), value: "2004–2025" },
          { label: t("Errors"), value: t("HC3 authoritative") },
        ]}
        ask={t(
          "Explain the methodology: why VIF threshold 5, why HC3, why the log target, and why no causal claims?",
        )}
      />

      <section id="sources" className="scroll-mt-24 space-y-4">
        <SectionTitle
          eyebrow="01"
          title={t("Indicators & sources")}
          lede={t(
            "Eleven indicators. Codes are World Bank WDI series unless noted; debt follows IMF WEO and GII follows WIPO's post-2011 methodology.",
          )}
        />
        <div className="overflow-x-auto rounded-xl border border-border bg-card/70">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("Indicator")}</TableHead>
                <TableHead>{t("Series code")}</TableHead>
                <TableHead>{t("Unit")}</TableHead>
                <TableHead>{t("Role in the analyses")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {metrics.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-medium">
                    <span className="inline-flex items-center gap-2">
                      <m.icon
                        className="size-3.5 text-muted-foreground"
                        aria-hidden
                      />
                      {m.short}
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-xs" dir="ltr">
                    {m.wb}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {m.unit}
                  </TableCell>
                  <TableCell className="max-w-[360px] text-xs text-muted-foreground">
                    {roleOf(m.id)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section id="pipeline" className="scroll-mt-24 space-y-4">
        <SectionTitle
          eyebrow="02"
          title={t("Pipeline & provenance")}
          lede={t(
            "Every plotted cell knows whether it was observed, interpolated, or extrapolated — the charts mark estimated points, and the tooltips name them.",
          )}
        />
        <div className="stagger grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {PIPELINE.map((s, i) => (
            <Card key={s.title} className="relative">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <span className="flex size-7 items-center justify-center rounded-lg border border-border bg-muted/60">
                    <s.icon className="size-3.5 text-finland" aria-hidden />
                  </span>
                  {i + 1}. {s.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-muted-foreground">
            {t("Live cell audit ({n} cells):", { n: total })}
          </span>
          <Badge variant="outline" className="text-muted-foreground">
            {t("{n} observed", { n: prov.real })}
          </Badge>
          <Badge variant="outline" className="border-gold/50 text-gold">
            {t("{n} interpolated", { n: prov.interpolated })}
          </Badge>
          <Badge variant="outline" className="border-gold/50 text-gold">
            {t("{n} extrapolated (edges)", { n: extrapolated })}
          </Badge>
          <Badge variant="outline" className="text-muted-foreground">
            {t("{n} missing (GII pre-publication)", { n: prov.missing })}
          </Badge>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {t(
            "Known caveats carried from the source notes: Italy's raw 2015 non-resident patent spike (9,687) is a methodological outlier replaced by interpolation; Finland's 2024 non-resident count (59) may be a reporting artefact; 2024–25 journal/R&D tails are extrapolations, not observations.",
          )}
        </p>
      </section>

      <section id="choices" className="scroll-mt-24 space-y-4">
        <SectionTitle eyebrow="03" title={t("Method choices & exclusions")} />
        <div className="grid gap-3 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">
                {t("Why a log target?")}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs leading-relaxed text-muted-foreground">
              {t(
                "Export levels span nearly two orders of magnitude across the sample. log(1 + exports) makes coefficients readable as approximate percentage effects and dampens scale-driven heteroskedasticity. Levels are kept as a robustness view, never the headline.",
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">
                {t("Why VIF ≤ 5, one drop per iteration?")}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs leading-relaxed text-muted-foreground">
              {t(
                "Trending macro series are heavily collinear. Backward elimination removes exactly the worst offender per pass and refits, so the surviving set is stable and interpretable (all final VIFs ≤ 5). Dropping several at once would let numerical coincidence pick the winners.",
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">
                {t("Why HC3, and why per-country?")}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs leading-relaxed text-muted-foreground">
              {t(
                "GFC and pandemic shocks change residual variance; Finland's residuals also fail normality (Omnibus p = 0.020). HC3 is authoritative wherever OLS disagrees. No pooling: Italy ≈ 59M people vs Finland ≈ 5.6M, and the innovation systems differ structurally — a pooled slope would average two different machines.",
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">
                {t("Why a DLM, and why the warning?")}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs leading-relaxed text-muted-foreground">
              {t(
                "Analysis 1 found no contemporaneous R&D association, so lags 0–5 are the natural follow-up. But all series are I(1): a levels DLM risks spurious fit, lag VIFs reach 66, and N shrinks to 17. The repaired pass — first differences, lags 0–2, break dummies and Newey–West errors — cleaned the mechanics but not the inference: joint R&D tests stay non-significant in 7 of 8 specifications.",
              )}
            </CardContent>
          </Card>
        </div>
        <div className="overflow-x-auto rounded-xl border border-border bg-card/70">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("Excluded from pools")}</TableHead>
                <TableHead>{t("Reason")}</TableHead>
                <TableHead>{t("Evidence")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {EXCLUSIONS.map((e) => (
                <TableRow key={e.feature}>
                  <TableCell className="font-mono text-xs" dir="ltr">
                    {e.feature}
                  </TableCell>
                  <TableCell className="max-w-[420px] text-xs text-muted-foreground">
                    {e.reason}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="border-rose/40 text-[10px] text-rose"
                    >
                      {e.evidence}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section id="limits" className="scroll-mt-24">
        <CaveatCard
          title={t("Limitations we state everywhere")}
          items={
            lang === "fa"
              ? [
                  "اندازه نمونه: ۲۲ مشاهده برای صادرات، ۱۵ تا ۱۹ برای مدل تفاضلی و ۱۵ و ۱۳ برای GII. فقط اثرهای بزرگ قابل‌تشخیص‌اند؛ بی‌معنا بودن به معنای نبودن نیست.",
                  "سطوح رونددار R² را متورم می‌کنند؛ لگاریتم کم می‌کند اما از بین نمی‌برد. گذر تفاضلی انجام‌شده نشان داد سیگنال مدل سطوح همان روند مشترک بوده است.",
                  "HC3 ناهم‌واریانسی را اصلاح می‌کند نه خودهمبستگی را. در گذر تفاضلی از نیوی–وست استفاده شد، اما خودهمبستگی در حالت AR(1) فنلاند باقی ماند.",
                  "شکست‌های ساختاری — نوکیا ۲۰۰۹ تا ۲۰۱۴ و جهش ۲۰۲۲–۲۴ ایتالیا — داخل همه پنجره‌ها هستند. در گذر تفاضلی با متغیر مجازی مدل شدند و همین شکست‌ها معنادار ماندند، نه تحقیق و توسعه.",
                  "ضرایب جینی یک واحد کامل را از دامنه‌ای ±۱٫۵ واحدی تعمیم می‌دهند: از نظر آماری معنادار، از نظر معنایی شکننده.",
                  "هیچ ادعای علّی: جمله «X باعث Y می‌شود» با این طراحی پشتیبانی نمی‌شود. برای آن داده تابلویی، شبه‌آزمایش یا مدل علّی سری زمانی لازم است.",
                ]
              : [
                  "Sample sizes: 22 (exports), 15–19 (differenced DLM), 15/13 (GII). Only large effects are detectable; non-significance is not absence.",
                  "Trending levels inflate R²; logging mitigates but does not remove shared-trend fit. The completed first-difference pass showed the levels signal was shared trend.",
                  "HC3 fixes heteroskedasticity, not autocorrelation; the differenced pass uses Newey–West HAC, yet residual autocorrelation survives in Finland's AR(1) cell.",
                  "Structural breaks — Nokia 2009–2014, Italy's 2022–24 surge — sit inside every window; the differenced pass models them with break dummies, and those breaks stay significant while R&D does not.",
                  "Gini coefficients extrapolate full points from ±1.5-point ranges: statistically significant, semantically fragile.",
                  "No causal claims anywhere: 'X causes Y' is unsupported by this design. Panel data, quasi-experiments or time-series causal models would be required.",
                ]
          }
        />
      </section>

      <section id="repro" className="scroll-mt-24 space-y-4">
        <SectionTitle eyebrow="04" title={t("Reproducibility & stack")} />
        <div className="grid gap-3 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">{t("Run it")}</CardTitle>
            </CardHeader>
            <CardContent>
              <pre
                className="overflow-x-auto rounded-lg border border-border bg-muted/60 p-3 font-mono text-[11px] leading-relaxed"
                dir="ltr"
              >
                {`# analysis (notebook 01, cells F2–F9)
#   TARGET_LOG = log_hitech_exports_usd
#   VIF_THRESHOLD = 5.0
# fixed DLM: first differences + break dummies + Newey-West HAC
# backend — FastAPI + ChromaDB RAG on :9123
cd backend && uv sync && uv run poe dev
uv run python scripts/ingest_knowledge.py   # (re)ingest knowledge/*.md
# dashboard — Vite dev proxy /api → :9123
cd dashboard && pnpm install && pnpm dev`}
              </pre>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">{t("Stack")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  "React 19",
                  "Vite",
                  "TypeScript",
                  "Tailwind 4",
                  "shadcn (Base UI)",
                  "Recharts",
                  "TanStack Query",
                  "FastAPI",
                  "ChromaDB",
                  "statsmodels",
                  "pandas",
                  "Newey–West HAC",
                  "Vazirmatn",
                ].map((s) => (
                  <Badge
                    key={s}
                    variant="outline"
                    className="text-[10px] text-muted-foreground"
                  >
                    {s}
                  </Badge>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {t(
                  "Charts use Recharts — the library shadcn's chart theming targets — driven by CSS variables so light/dark themes and exports stay consistent. Chart data is bundled from",
                )}{" "}
                <span className="font-mono" dir="ltr">
                  data/processed/*.json
                </span>
                {t(
                  "; the AI analyst retrieves from the markdown knowledge base (VIF, DLM, GII, country analyses) and answers with source citations. Session memory lives server-side, keyed by a client-persisted UUID.",
                )}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
