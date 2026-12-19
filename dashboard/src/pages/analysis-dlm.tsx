import {
  AnalysisHero,
  CaveatCard,
  ReadingCard,
  VifBars,
} from "@/components/analysis";
import { CountryTag } from "@/components/atoms";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { Segmented } from "@/components/ui/segmented";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DLM_COMPARISON,
  DLM_FIXED,
  DLM_FIXED_META,
  T_CRIT,
  type DlmSpec,
  type FixedDlmModel,
  type SourcePolicy,
} from "@/data/dlm-fixed";
import { COUNTRIES, type Country } from "@/data/series";
import { useI18n } from "@/i18n";
import { FA_DLM_NOTES, FA_DLM_WARNINGS } from "@/i18n/fa";
import { numLabel, pVal } from "@/lib/format";
import { prettyFeature } from "@/lib/labels";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  FlaskConical,
  ShieldAlert,
} from "lucide-react";
import { Fragment, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  ErrorBar,
  LabelList,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";

const EN_NOTES = [
  "Original levels DLM results are preserved separately.",
  "First differences reduce trend-related non-stationarity but do not guarantee uncorrelated residuals.",
  "Newey-West HAC adjusts coefficient covariance estimates and does not remove residual autocorrelation.",
  "The dynamic specification includes lagged export changes.",
  "The primary specification uses real-provenance observations only.",
  "The all_available specification includes interpolated and extrapolated observations.",
  "R-squared values are not directly comparable between levels and first-differenced models.",
  "Results are exploratory and do not establish causality.",
];
const EN_WARNINGS: Record<string, string> = {
  nonstationary_diff:
    "At least one first-differenced series remains non-stationary.",
  autocorrelation: "Residual autocorrelation remains detectable.",
  small_sample: "Small estimation sample; interpret inference cautiously.",
};

type Bw = 1 | 2;

interface LagDatum {
  lag: string;
  coef: number;
  err: [number, number];
  ci: [number, number];
  p: number;
  tone: "ok" | "ten" | "ns";
}

function pOf(coef: FixedDlmModel["coefficients"][number], bw: Bw) {
  return bw === 1 ? coef.p_hac1 : coef.p_hac2;
}
function ciOf(
  model: FixedDlmModel,
  coef: FixedDlmModel["coefficients"][number],
  bw: Bw,
): [number, number] {
  if (bw === 1) return coef.ci95_hac1;
  const tc = T_CRIT[model.df_resid] ?? 2.2;
  const se = coef.se_hac2;
  return [coef.coef - tc * se, coef.coef + tc * se];
}
function sigTone(p: number): "ok" | "ten" | "ns" {
  return p < 0.05 ? "ok" : p < 0.1 ? "ten" : "ns";
}
function signedB(n: number, digits = 2) {
  return `${n >= 0 ? "+" : "−"}$${Math.abs(n).toFixed(digits)}B`;
}

function SigBadgeP({ p }: { p: number }) {
  const { t } = useI18n();
  const tone = sigTone(p);
  if (tone === "ok")
    return (
      <Badge className="bg-italy/15 text-italy hover:bg-italy/15">
        {t("sig. 5%")}
      </Badge>
    );
  if (tone === "ten")
    return (
      <Badge className="bg-gold/15 text-gold hover:bg-gold/15">
        {t("10% only")}
      </Badge>
    );
  return (
    <Badge variant="outline" className="text-muted-foreground">
      {t("n.s.")}
    </Badge>
  );
}

function LagTip({
  active,
  label,
  rows,
}: {
  active?: boolean;
  label?: string | number;
  rows: LagDatum[];
}) {
  const { t } = useI18n();
  if (!active || label === undefined) return null;
  const row = rows.find((r) => r.lag === String(label));
  if (!row) return null;
  return (
    <div className="min-w-[190px] rounded-lg border border-border bg-popover/95 px-3 py-2 shadow-xl backdrop-blur">
      <div className="mb-1 text-xs font-semibold">{row.lag}</div>
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="text-muted-foreground">β</span>
        <span className="font-semibold tabular">{signedB(row.coef, 1)}</span>
      </div>
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="text-muted-foreground">95% CI</span>
        <span className="font-mono tabular">
          [{row.ci[0].toFixed(1)}, {row.ci[1].toFixed(1)}]
        </span>
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-3 border-t border-border pt-1.5 text-xs">
        <span className="text-muted-foreground tabular">p {pVal(row.p)}</span>
        <SigBadgeP p={row.p} />
      </div>
      <div className="mt-1 text-[10px] text-muted-foreground">
        {t(
          "β in $B per +1pp ΔR&D (lags) or per +$1,000 ΔGDP pc; break dummies in $B.",
        )}
      </div>
    </div>
  );
}

function LagProfile({
  model,
  bw,
  country,
}: {
  model: FixedDlmModel;
  bw: Bw;
  country: Country;
}) {
  const { t, lang } = useI18n();
  const accent = country === "Italy" ? "var(--italy)" : "var(--finland)";
  const data: LagDatum[] = model.coefficients
    .filter((c) => model.rd_lag_terms.includes(c.feature))
    .map((c) => {
      const ci = ciOf(model, c, bw);
      const p = pOf(c, bw);
      return {
        lag: prettyFeature(c.feature, lang),
        coef: c.coef,
        err: [c.coef - ci[0], ci[1] - c.coef],
        ci,
        p,
        tone: sigTone(p),
      };
    });
  return (
    <div className="chart-ltr">
      <ChartContainer
        config={{ coef: { label: "β ($B)", color: accent } }}
        height={260}
      >
        <BarChart
          data={data}
          margin={{ top: 24, right: 8, bottom: 4, left: 0 }}
        >
          <XAxis
            dataKey="lag"
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            label={{
              value: t("ΔR&D lag (years)"),
              position: "insideBottom",
              offset: -2,
              fill: "var(--muted-foreground)",
              fontSize: 10,
            }}
          />
          <YAxis
            width={56}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) => `${v}B`}
          />
          <ReferenceLine y={0} stroke="var(--border)" />
          <ChartTooltip
            cursor={{ fill: "var(--muted)", fillOpacity: 0.35 }}
            content={<LagTip rows={data} />}
          />
          <Bar
            dataKey="coef"
            name="β ($B)"
            radius={[5, 5, 0, 0]}
            isAnimationActive={false}
          >
            {data.map((d) => (
              <Cell
                key={d.lag}
                fill={
                  d.tone === "ns"
                    ? "var(--muted-foreground)"
                    : d.coef >= 0
                      ? accent
                      : "var(--rose)"
                }
                fillOpacity={
                  d.tone === "ok" ? 0.9 : d.tone === "ten" ? 0.55 : 0.28
                }
              />
            ))}
            <ErrorBar
              dataKey="err"
              direction="y"
              width={7}
              strokeWidth={1.5}
              stroke="var(--foreground)"
              strokeOpacity={0.65}
            />
            <LabelList
              dataKey="p"
              position="top"
              formatter={(p) => numLabel(p, (n) => `p ${pVal(n)}`)}
              style={{ fill: "var(--muted-foreground)", fontSize: 9.5 }}
            />
          </Bar>
        </BarChart>
      </ChartContainer>
    </div>
  );
}

function DiagChip({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string;
  hint: string;
  tone: "ok" | "warn" | "bad";
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <div
            className={cn(
              "rounded-lg border bg-card/70 px-2.5 py-2",
              tone === "ok" && "border-border",
              tone === "warn" && "border-gold/50",
              tone === "bad" && "border-rose/50",
            )}
          />
        }
      >
        <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
          {label}
        </div>
        <div
          className={cn(
            "text-sm font-semibold tabular",
            tone === "warn" && "text-gold",
            tone === "bad" && "text-rose",
          )}
        >
          {value}
        </div>
      </TooltipTrigger>
      <TooltipContent className="max-w-60 text-xs">{hint}</TooltipContent>
    </Tooltip>
  );
}

function CountryCard({
  country,
  policy,
  spec,
  bw,
}: {
  country: Country;
  policy: SourcePolicy;
  spec: DlmSpec;
  bw: Bw;
}) {
  const { t, lang } = useI18n();
  const model = DLM_FIXED[country][policy][spec];
  const joint = model.joint_rd_test;
  const jointSig = joint.p_value < 0.05;
  const rd = model.residual_diagnostics;
  const dwTone =
    rd.durbin_watson < 1.5 || rd.durbin_watson > 2.5 ? "warn" : "ok";
  const lb1Tone = rd.ljung_box[1].p_value < 0.05 ? "bad" : "ok";
  const lb2Tone = rd.ljung_box[2].p_value < 0.05 ? "bad" : "ok";
  const breaks = model.coefficients.filter((c) =>
    model.break_terms.includes(c.feature),
  );
  const adfRows = [
    { key: "exports", label: t("Δ exports") },
    { key: "rd", label: t("Δ R&D") },
    { key: "gdp_per_capita", label: t("Δ GDP pc") },
  ] as const;
  const fitHint = t("Fit window {a}–{b} · N = {n} · residual df = {df}", {
    a: model.year_start,
    b: model.year_end,
    n: model.n_obs,
    df: model.df_resid,
  });

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex flex-wrap items-center gap-3">
          <CountryTag country={country} />
          <span className="text-xs font-normal text-muted-foreground">
            {t("Δ exports target · control: Δ GDP per capita · break dummies")}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          <DiagChip
            label={t("N")}
            value={String(model.n_obs)}
            hint={fitHint}
            tone="ok"
          />
          <DiagChip
            label={t("R²")}
            value={model.fit.r_squared.toFixed(3)}
            hint={t(
              "Share of variance explained — trending levels inflate this.",
            )}
            tone="ok"
          />
          <DiagChip
            label={t("Adj. R²")}
            value={model.fit.adj_r_squared.toFixed(3)}
            hint={t(
              "Degrees-of-freedom-adjusted fit. Negative means worse than a mean-only model after the penalty.",
            )}
            tone={model.fit.adj_r_squared < 0.3 ? "warn" : "ok"}
          />
          <DiagChip
            label={t("DW")}
            value={rd.durbin_watson.toFixed(2)}
            hint={t("≈2 clean; >2.5 hints negative autocorrelation.")}
            tone={dwTone}
          />
          <DiagChip
            label={t("LB(1) p")}
            value={pVal(rd.ljung_box[1].p_value)}
            hint={t(
              "Ljung–Box lag 1; <0.05 = detectable residual autocorrelation.",
            )}
            tone={lb1Tone}
          />
          <DiagChip
            label={t("AIC")}
            value={model.fit.aic.toFixed(1)}
            hint={t(
              "Comparable only between models on the same target series.",
            )}
            tone="ok"
          />
        </div>

        <div
          className={cn(
            "rounded-xl border px-4 py-3",
            jointSig ? "border-rose/50 bg-rose/5" : "border-border bg-muted/30",
          )}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <FlaskConical
                className={cn(
                  "size-4",
                  jointSig ? "text-rose" : "text-muted-foreground",
                )}
                aria-hidden
              />
              {t("Joint R&D test")}
            </div>
            <span className="font-mono text-sm tabular" dir="ltr">
              {t("F({a}, {b}) = {f}", {
                a: joint.df_num,
                b: joint.df_denom,
                f: joint.statistic.toFixed(2),
              })}
            </span>
            <span
              className={cn(
                "font-mono text-lg font-semibold tabular",
                jointSig ? "text-rose" : "text-foreground",
              )}
            >
              p {pVal(joint.p_value)}
            </span>
            <SigBadgeP p={joint.p_value} />
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground">
            {t("HAC L=1 covariance · small-sample t")} ·{" "}
            {jointSig
              ? t(
                  "R&D terms jointly significant — read the fragility card below",
                )
              : t("R&D terms jointly non-significant")}
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t(
              "ΔR&D lag profile — bars are β ($B per +1pp ΔR&D), whiskers are 95% HAC CIs",
            )}
            <Badge
              variant="outline"
              className="text-[10px] normal-case text-muted-foreground"
            >
              {t("solid = sig. 5% · mid = 10% only · faded = n.s.")}
            </Badge>
          </div>
          <LagProfile model={model} bw={bw} country={country} />
        </div>

        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("Coefficients")}
          </div>
          <div className="overflow-x-auto rounded-lg border border-border">
            <Table>
              <caption className="border-b border-border bg-muted/40 px-3 py-2 text-start text-xs text-muted-foreground">
                {t(
                  "β in $B per +1pp ΔR&D (lags) or per +$1,000 ΔGDP pc; break dummies in $B.",
                )}
              </caption>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("Predictor")}</TableHead>
                  <TableHead className="text-end">{t("β")}</TableHead>
                  <TableHead className="text-end">{t("p OLS")}</TableHead>
                  <TableHead
                    className={cn("text-end", bw === 1 && "text-finland")}
                  >
                    {t("p HAC1")}
                  </TableHead>
                  <TableHead
                    className={cn("text-end", bw === 2 && "text-finland")}
                  >
                    {t("p HAC2")}
                  </TableHead>
                  <TableHead className="text-end">
                    {t("95% CI ({bw})", { bw: `HAC${bw}` })}
                  </TableHead>
                  <TableHead>{t("Significance")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {model.coefficients.map((c) => {
                  const [lo, hi] = ciOf(model, c, bw);
                  const isConst = c.feature === "const";
                  return (
                    <TableRow
                      key={c.feature}
                      className={cn(isConst && "text-muted-foreground")}
                    >
                      <TableCell className="font-medium">
                        {prettyFeature(c.feature, lang)}
                      </TableCell>
                      <TableCell className="text-end font-mono text-xs tabular">
                        {c.coef >= 0 ? "+" : "−"}
                        {Math.abs(c.coef).toFixed(2)}
                      </TableCell>
                      <TableCell className="text-end font-mono text-xs tabular">
                        {pVal(c.p_ols)}
                      </TableCell>
                      <TableCell
                        className={cn(
                          "text-end font-mono text-xs tabular",
                          bw === 1 && "font-semibold",
                        )}
                      >
                        {pVal(c.p_hac1)}
                      </TableCell>
                      <TableCell
                        className={cn(
                          "text-end font-mono text-xs tabular",
                          bw === 2 && "font-semibold",
                        )}
                      >
                        {pVal(c.p_hac2)}
                      </TableCell>
                      <TableCell
                        className="text-end font-mono text-xs tabular"
                        dir="ltr"
                      >
                        [{lo.toFixed(1)}, {hi.toFixed(1)}]
                      </TableCell>
                      <TableCell>
                        {isConst ? (
                          <span className="text-xs text-muted-foreground">
                            —
                          </span>
                        ) : (
                          <SigBadgeP p={pOf(c, bw)} />
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("Break dummies — the shocks the model actually prices")}
          </div>
          <div className="flex flex-wrap gap-2">
            {breaks.map((b) => (
              <span
                key={b.feature}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/70 px-2.5 py-1.5 text-xs"
              >
                <span className="font-medium">
                  {prettyFeature(b.feature, lang)}
                </span>
                <span className="font-mono tabular">{signedB(b.coef)}</span>
                <SigBadgeP p={pOf(b, bw)} />
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("VIF by predictor — the multicollinearity fix worked")}
          </div>
          <VifBars
            entries={model.vif}
            dropped={new Set()}
            accent={country === "Italy" ? "var(--italy)" : "var(--finland)"}
          />
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("Residual diagnostics")}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <DiagChip
                label={t("DW")}
                value={rd.durbin_watson.toFixed(2)}
                hint={t("≈2 clean; >2.5 hints negative autocorrelation.")}
                tone={dwTone}
              />
              <DiagChip
                label={t("LB(1) p")}
                value={pVal(rd.ljung_box[1].p_value)}
                hint={t(
                  "Ljung–Box lag 1; <0.05 = detectable residual autocorrelation.",
                )}
                tone={lb1Tone}
              />
              <DiagChip
                label={t("LB(2) p")}
                value={pVal(rd.ljung_box[2].p_value)}
                hint={t("Ljung–Box lag 2.")}
                tone={lb2Tone}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("ADF stationarity — p-values")}
            </div>
            <div className="overflow-x-auto rounded-lg border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("Series")}</TableHead>
                    <TableHead className="text-end">{t("Levels p")}</TableHead>
                    <TableHead className="text-end">{t("Δ p")}</TableHead>
                    <TableHead>{t("Δ status")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adfRows.map((r) => {
                    const lv = model.adf.levels[r.key];
                    const df = model.adf.first_differences[r.key];
                    return (
                      <TableRow key={r.key}>
                        <TableCell className="font-medium">{r.label}</TableCell>
                        <TableCell className="text-end font-mono text-xs tabular">
                          {pVal(lv.p_value)}
                        </TableCell>
                        <TableCell className="text-end font-mono text-xs tabular">
                          {pVal(df.p_value)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              df.stationary_5pct
                                ? "border-italy/50 text-italy"
                                : "border-rose/50 text-rose"
                            }
                          >
                            {df.stationary_5pct
                              ? t("stationary")
                              : t("non-stationary")}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
          <span className="tabular">{fitHint}</span>
          <span>·</span>
          <span>
            {policy === "real_only"
              ? t(
                  "Real-provenance observations only; interpolated/extrapolated edges excluded.",
                )
              : t(
                  "Includes interpolated and extrapolated edges (2007–2025) — sensitivity only.",
                )}
          </span>
        </div>
        {model.warnings.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {model.warnings.map((w) => (
              <Badge
                key={w}
                variant="outline"
                className="border-gold/50 text-[10px] text-gold"
              >
                {lang === "fa" ? FA_DLM_WARNINGS[w] : EN_WARNINGS[w]}
              </Badge>
            ))}
          </div>
        )}

        {country === "Italy" ? (
          spec === "baseline" ? (
            <ReadingCard title={t("Reading — Italy")}>
              {lang === "fa" ? (
                <>
                  <p>
                    هیچ‌کدام از وقفه‌های ΔR&D معنادار نیست (همه p بزرگ‌تر از
                    ۰٫۲۱) و آزمون مشترک هم p=۰٫۵۹ می‌دهد. چیزی که مدل واقعاً
                    می‌بیند <strong>متغیر شکست ۲۰۲۲–۲۰۲۴</strong> است: ۸٫۹۲+
                    میلیارد دلار با p=۰٫۰۱۱. یعنی جهش صادرات ایتالیا یک شکست
                    ساختاری است، نه واکنش به تغییر هزینه تحقیق و توسعه.
                  </p>
                  <p>
                    تفاضل‌گیری VIF وقفه‌ها را از بازه ۱۴ تا ۳۷ به ۱٫۹ تا ۵٫۲
                    رساند و دوربین–واتسون را به ۲٫۶۵؛ اما «معناداری» مدل سطوح
                    (p=۰٫۰۱۰) کامل از بین رفت. این دقیقاً همان کاری است که حذف
                    روند مشترک باید بکند.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    No ΔR&D term is significant (all p ≥ 0.21) and the joint
                    test gives p = 0.59. What the model actually prices is the{" "}
                    <strong>2022–24 surge dummy</strong>: +$8.92B (p = 0.011
                    under HAC1). Italy's export surge is a structural break, not
                    a response to R&D changes.
                  </p>
                  <p>
                    Differencing cut lag VIFs from 14–37 to 1.9–5.2 and moved DW
                    to 2.65 — but the old levels "significance" (joint p =
                    0.010) evaporated entirely. That is exactly what removing
                    the shared trend should do.
                  </p>
                </>
              )}
            </ReadingCard>
          ) : (
            <ReadingCard title={t("Reading — Italy")}>
              {lang === "fa" ? (
                <>
                  <p>
                    اضافه‌کردن وقفه صادرات (AR1) چیزی به نتیجه اضافه نمی‌کند: p
                    مشترک ۰٫۷۸ و خود جمله AR(1) هم بی‌معناست (p=۰٫۱۷). در عوض دو
                    متغیر شکست معنادار می‌شوند؛ بحران مالی ۳٫۴۴− میلیارد دلار
                    (p=۰٫۰۲۵) و جهش ۹٫۰۱+ میلیارد دلار (p=۰٫۰۱۹). یعنی مدل بیشتر
                    دارد دو شوک را بازسازی می‌کند.
                  </p>
                  <p>
                    با ۹ پارامتر روی ۱۵ مشاهده و فقط ۶ درجه آزادی، این مشخصه
                    بیشترین خطر بیش‌برازش را دارد؛ R² بالاتر (۰٫۷۸) اینجا به
                    معنای نتیجه قوی‌تر نیست.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Adding lagged Δexports (AR1) buys nothing for R&D inference:
                    joint p = 0.78, and the AR(1) term itself is n.s. (p =
                    0.17). Two break dummies turn significant — GFC −$3.44B (p =
                    0.025) and the surge +$9.01B (p = 0.019) — the model mostly
                    re-fits two shocks.
                  </p>
                  <p>
                    With 9 parameters on 15 observations (df = 6) this is the
                    most overfit cell; the higher R² (0.78) is not bought
                    inference.
                  </p>
                </>
              )}
            </ReadingCard>
          )
        ) : spec === "baseline" ? (
          <ReadingCard title={t("Reading — Finland")}>
            {lang === "fa" ? (
              <>
                <p>
                  هیچ وقفه‌ای معنادار نیست (p مشترک ۰٫۴۳). دو هشدار باقی
                  می‌ماند: خودهمبستگی باقیمانده (LB1 p=۰٫۰۳۹) و نامانا بودن ΔR&D
                  (ADF p=۰٫۳۶۹). تنها ضریب معنادار، متغیر شکست کروناست با ۱٫۱۴+
                  میلیارد دلار (p=۰٫۰۴۵) که کوچک و مرزی است.
                </p>
                <p>
                  در مدل سطوح، سقوط نوکیا «معناداری» قوی می‌ساخت (p=۰٫۰۰۰۶). با
                  تفاضل‌گیری آن هم‌روندی از بین می‌رود. داستان صادرات فنلاند را
                  همان شکست می‌گوید، نه وقفه تحقیق و توسعه.
                </p>
              </>
            ) : (
              <>
                <p>
                  No ΔR&D lag is significant (joint p = 0.43). Diagnostics leave
                  two flags: LB(1) p = 0.039 (residual autocorrelation) and ΔR&D
                  is still non-stationary (ADF p = 0.369). The only significant
                  coefficient is the pandemic dummy (+$1.14B, p = 0.045) — small
                  and marginal.
                </p>
                <p>
                  The Nokia collapse manufactured strong "significance" in
                  levels (joint p = 0.0006); differencing removes that
                  shared-trend association. The break, not an R&D lag, is
                  Finland's export story.
                </p>
              </>
            )}
          </ReadingCard>
        ) : (
          <ReadingCard title={t("Reading — Finland")}>
            {lang === "fa" ? (
              <>
                <p>
                  این تنها خانه‌ای است که آزمون مشترک معنادار می‌دهد (p=۰٫۰۰۹ و
                  R²=۰٫۹۸۴). اما هیچ وقفه‌ای به‌تنهایی در ۵٪ معنادار نیست (وقفه
                  ۰ با p=۰٫۰۶۳ و وقفه ۲ با p=۰٫۰۸۳، آن هم با علامت‌های مخالف)،
                  بار اصلی روی دوش متغیر بحران مالی است با ۸٫۲۴− میلیارد دلار، و
                  تشخیص‌ها هنوز خودهمبستگی (LB1 p=۰٫۰۲۸ و DW=۲٫۹۲) و نامانا بودن
                  ΔR&D را نشان می‌دهند.
                </p>
                <p>
                  کارت شکنندگی پایین را ببینید: با وارد کردن همه داده‌ها p مشترک
                  به ۰٫۴۳۶ می‌رسد. این یک یافته نیست، یک نتیجه شکننده است.
                </p>
              </>
            ) : (
              <>
                <p>
                  This is the only cell with a significant joint test (p =
                  0.009, R² = 0.984). But no single lag is significant at 5%
                  (lag-0 p = 0.063, lag-2 p = 0.083, opposite signs), the GFC
                  dummy (−$8.24B) does the heavy lifting, and diagnostics still
                  show autocorrelation (LB1 p = 0.028, DW = 2.92) and a
                  non-stationary ΔR&D.
                </p>
                <p>
                  Read the fragility card below: under the all-available policy
                  the joint p goes to 0.436. This is not a finding — it is a
                  fragile cell.
                </p>
              </>
            )}
          </ReadingCard>
        )}
      </CardContent>
    </Card>
  );
}

function ComparisonSection() {
  const { t } = useI18n();
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm">
          {t("What changed vs the levels DLM")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="overflow-x-auto rounded-lg border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("Series")}</TableHead>
                <TableHead className="text-end">{t("Old levels")}</TableHead>
                <TableHead className="text-end">
                  {t("New · real baseline")}
                </TableHead>
                <TableHead className="text-end">
                  {t("New · real AR(1)")}
                </TableHead>
                <TableHead className="text-end">
                  {t("New · all baseline")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {DLM_COMPARISON.map((r) => (
                <Fragment key={r.country}>
                  <TableRow className="bg-muted/30">
                    <TableCell colSpan={5} className="font-semibold">
                      <CountryTag country={r.country} />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">{t("N")}</TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {r.old_N}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {r.real_N}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {r.real_N - 1}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {r.all_N}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">{t("DW")}</TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {r.old_DW.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {r.real_DW.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {r.AR1_DW.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {r.all_DW.toFixed(2)}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">
                      {t("LB(2) p")}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {pVal(r.old_LB2_p)}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {pVal(r.real_LB2_p)}
                    </TableCell>
                    <TableCell
                      className={cn(
                        "text-end font-mono text-xs tabular",
                        r.AR1_LB2_p < 0.1 && "text-gold",
                      )}
                    >
                      {pVal(r.AR1_LB2_p)}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {pVal(r.all_LB2_p)}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">
                      {t("Max lag VIF")}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular text-rose">
                      {r.old_max_lag_VIF.toFixed(1)}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular text-italy">
                      {r.real_max_VIF.toFixed(1)}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      —
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      —
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">
                      {t("Joint R&D p")}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular text-rose">
                      {pVal(r.old_joint_RD_HC3_p)}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {pVal(r.real_joint_RD_p)}
                    </TableCell>
                    <TableCell
                      className={cn(
                        "text-end font-mono text-xs tabular",
                        r.AR1_joint_RD_p < 0.05 && "font-semibold text-gold",
                      )}
                    >
                      {pVal(r.AR1_joint_RD_p)}
                    </TableCell>
                    <TableCell className="text-end font-mono text-xs tabular">
                      {pVal(r.all_joint_RD_p)}
                    </TableCell>
                  </TableRow>
                </Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {DLM_COMPARISON.map((r) => (
            <div
              key={r.country}
              className="rounded-xl border border-border bg-card/70 p-3.5"
            >
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                <CountryTag country={r.country} />
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-italy/40 bg-italy/10 px-2.5 py-1 text-italy">
                  <ArrowDownRight className="size-3.5" aria-hidden />
                  {t("Max lag VIF")}{" "}
                  <span className="tabular" dir="ltr">
                    {r.old_max_lag_VIF.toFixed(1)} → {r.real_max_VIF.toFixed(1)}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-gold/40 bg-gold/10 px-2.5 py-1 text-gold">
                  <ArrowUpRight className="size-3.5" aria-hidden />
                  {t("Joint R&D p")}{" "}
                  <span className="tabular" dir="ltr">
                    {pVal(r.old_joint_RD_HC3_p)} → {pVal(r.real_joint_RD_p)}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {t(
            "The fix bought cleaner mechanics: collinearity collapsed and residual autocorrelation mostly cleared. It did not buy a signal — the old levels 'significance' (joint p {a} / {b}) evaporates once trends are differenced away ({c} / {d}).",
            {
              a: pVal(DLM_COMPARISON[0].old_joint_RD_HC3_p),
              b: pVal(DLM_COMPARISON[1].old_joint_RD_HC3_p),
              c: pVal(DLM_COMPARISON[0].real_joint_RD_p),
              d: pVal(DLM_COMPARISON[1].real_joint_RD_p),
            },
          )}
        </p>
      </CardContent>
    </Card>
  );
}

function FragilityCard() {
  const { t, lang } = useI18n();
  const items =
    lang === "fa"
      ? [
          "خودهمبستگی باقیمانده هنوز هست: LB1 p=۰٫۰۲۸ و DW=۲٫۹۲ که به خودهمبستگی منفی اشاره دارد. HAC فقط کوواریانس را اصلاح می‌کند، وابستگی را از بین نمی‌برد.",
          "ΔR&D هنوز ناماناست (ADF p=۰٫۳۶۹)؛ تفاضل‌گیری سری ورودی را کامل درمان نکرد.",
          "۹ پارامتر روی ۱۵ مشاهده یعنی ۶ درجه آزادی؛ R²=۰٫۹۸۴ در این اندازه نمونه بیشتر نشانه بیش‌برازش است تا برازش خوب.",
          "هیچ وقفه‌ای به‌تنهایی در ۵٪ معنادار نیست: وقفه ۰ با p=۰٫۰۶۳ و وقفه ۲ با p=۰٫۰۸۳ فقط به ۱۰٪ می‌رسند، آن هم با علامت‌های مخالف.",
          "بار اصلی روی دوش متغیر بحران مالی است (۸٫۲۴− میلیارد دلار، p<۰٫۰۰۱). مدل بیشتر سقوط ۲۰۰۹ را بازسازی می‌کند تا یک سازوکار تحقیق و توسعه.",
          "با استفاده از همه داده‌ها ناپدید می‌شود: p مشترک ۰٫۴۳۶ و جمله AR(1) با p=۰٫۵۴۰. نتیجه‌ای که به کنار گذاشتن چهار سال لبه‌ای بند باشد، یافته نیست.",
        ]
      : [
          "Residual autocorrelation survives: LB(1) p = 0.028, and DW = 2.92 hints negative autocorrelation — HAC adjusts the covariance, it does not remove the dependence.",
          "ΔR&D is still non-stationary (ADF p = 0.369): differencing did not fully cure the input series.",
          "9 parameters on 15 observations (df = 6): R² = 0.984 is exactly what overfitting looks like at this sample size.",
          "No single R&D lag is significant at 5%: lag-0 p = 0.063 and lag-2 p = 0.083 reach only 10%, with opposite signs.",
          "The GFC dummy (−$8.24B, p < 0.001) does the heavy lifting — the model mostly re-fits the 2009 crash, not an R&D mechanism.",
          "It vanishes under the all-available policy: joint p = 0.436, AR(1) term p = 0.540. A result that depends on excluding four edge years is not a finding.",
        ];
  return (
    <Card className="border-rose/40 bg-rose/5">
      <CardHeader className="pb-2">
        <CardTitle className="flex flex-wrap items-center gap-2 text-sm text-rose">
          <ShieldAlert className="size-4" aria-hidden />
          {t("The one significant cell — and why it still doesn't count")}
          <Badge
            variant="outline"
            className="border-rose/40 text-[10px] text-rose"
          >
            {t("Finland · AR(1) · real-only")}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-1.5 text-xs leading-relaxed text-muted-foreground">
          {items.map((it, i) => (
            <li key={i} className="flex gap-2">
              <span
                className="mt-1.5 size-1 shrink-0 rounded-full bg-rose"
                aria-hidden
              />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default function AnalysisDlmPage() {
  const { t, lang } = useI18n();
  const [policy, setPolicy] = useState<SourcePolicy>(
    DLM_FIXED_META.primary_policy,
  );
  const [spec, setSpec] = useState<DlmSpec>("baseline");
  const [bw, setBw] = useState<Bw>(1);
  const it = DLM_COMPARISON[0];
  const fi = DLM_COMPARISON[1];

  return (
    <div className="space-y-8">
      <AnalysisHero
        index="02"
        title={t("Distributed lag, repaired — and still no verdict")}
        lede={t(
          "The levels DLM warned of spurious fit, lag VIFs up to 66 and I(1) series. This pass does everything it asked for: first differences of exports, R&D and GDP per capita; lags 0–2 only; explicit break dummies (GFC, pandemic, Italy surge / Nokia); Newey–West HAC errors (L=1 primary, L=2 sensitivity) with small-sample t inference; real-provenance data as primary and all-available as sensitivity; baseline and AR(1) dynamics. The mechanics improve — the inference does not.",
        )}
        chips={[
          { label: t("Δ target"), value: t("Δ hi-tech exports ($B)") },
          { label: t("Lag"), value: t("ΔR&D lags 0–2") },
          { label: t("Errors"), value: t("HAC L=1 / L=2") },
          { label: t("N"), value: t("N 16 → 15") },
        ]}
        ask={t(
          "After first-differencing, break dummies and Newey–West errors, does the DLM finally identify an R&D lag?",
        )}
      />

      <Alert variant="destructive" className="border-rose/50 bg-rose/5">
        <AlertTriangle className="size-4" aria-hidden />
        <AlertTitle className="text-sm">
          {t("Mechanically fixed, inferentially unconvinced")}
        </AlertTitle>
        <AlertDescription className="text-xs leading-relaxed">
          {t(
            "First differences cut max lag VIF from {a} to {b} (Italy) and {c} to {d} (Finland); Durbin–Watson normalises toward 2. But the joint R&D test is non-significant in 7 of the 8 specifications below. The single significant cell — Finland, AR(1), real-only, p = {p} — still shows residual autocorrelation (LB1 p = {lb}), a non-stationary ΔR&D series, only 6 residual degrees of freedom, and it disappears under the all-available policy (p = {kill}).",
            {
              a: it.old_max_lag_VIF.toFixed(1),
              b: it.real_max_VIF.toFixed(1),
              c: fi.old_max_lag_VIF.toFixed(1),
              d: fi.real_max_VIF.toFixed(1),
              p: pVal(fi.AR1_joint_RD_p),
              lb: "0.028",
              kill: pVal(
                DLM_FIXED.Finland.all_available.dynamic_ar1.joint_rd_test
                  .p_value,
              ),
            },
          )}
        </AlertDescription>
      </Alert>

      <Card>
        <CardContent className="flex flex-wrap items-end gap-x-6 gap-y-3 py-4">
          <div className="space-y-1">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              {t("Data policy")}
            </div>
            <Segmented
              value={policy}
              onChange={setPolicy}
              ariaLabel={t("Data policy")}
              options={[
                { value: "real_only", label: t("Real only · primary") },
                {
                  value: "all_available",
                  label: t("All available · sensitivity"),
                },
              ]}
            />
          </div>
          <div className="space-y-1">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              {t("Specification")}
            </div>
            <Segmented
              value={spec}
              onChange={setSpec}
              ariaLabel={t("Specification")}
              options={[
                { value: "baseline", label: t("Baseline") },
                { value: "dynamic_ar1", label: t("+ AR(1) dynamics") },
              ]}
            />
          </div>
          <div className="space-y-1">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              {t("HAC bandwidth")}
            </div>
            <Segmented
              value={String(bw)}
              onChange={(v) => setBw(Number(v) as Bw)}
              ariaLabel={t("HAC bandwidth")}
              options={[
                { value: "1", label: t("L = 1 · primary") },
                { value: "2", label: t("L = 2 · sensitivity") },
              ]}
            />
          </div>
          <span className="ms-auto text-[11px] text-muted-foreground tabular">
            {DLM_FIXED_META.generated_at}
          </span>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        {COUNTRIES.map((c) => (
          <CountryCard
            key={c}
            country={c}
            policy={policy}
            spec={spec}
            bw={bw}
          />
        ))}
      </div>

      <ComparisonSection />
      <FragilityCard />

      <CaveatCard
        title={t("Metadata notes — carried from the fixed-DLM run")}
        items={lang === "fa" ? FA_DLM_NOTES : EN_NOTES}
      />
    </div>
  );
}
