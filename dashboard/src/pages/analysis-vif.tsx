import {
  AnalysisHero,
  CaveatCard,
  CoefTable,
  Faq,
  FitChips,
  ReadingCard,
  RemovalTrail,
  SigBadge,
  VifBars,
} from "@/components/analysis";
import { CountryTag } from "@/components/atoms";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VIF_METADATA, VIF_RESULTS, type VifModel } from "@/data/results";
import { COUNTRIES, type Country } from "@/data/series";
import { useI18n } from "@/i18n";
import { pVal } from "@/lib/format";
import { prettyFeature } from "@/lib/labels";
import { useState } from "react";

const FAQ_EN = [
  {
    q: "Does R&D spending drive hi-tech exports?",
    a: "Not directly in this regression. Italy dropped rd_pct_gdp during VIF elimination; Finland retained it but it is not significant (p ≈ 0.89). The distributed-lag model tests delayed effects. 'No' here means R&D does not linearly co-move with exports at the same-year horizon in these 22-year samples — not that R&D is unimportant.",
  },
  {
    q: "Why was hi-tech share of manufacturing removed?",
    a: "It is tautological with the target: hitech_pct_manufactured = hi-tech exports ÷ manufactured exports × 100. Its numerator IS the target. An early iteration included it and produced spuriously significant coefficients and an inflated R²; the revised pool never uses it.",
  },
  {
    q: "Why was R&D per capita excluded?",
    a: "rd_per_capita_ppp = rd_pct_gdp × gdp_ppp_percapita — an exact algebraic function of two other candidates (VIF > 15,000 when combined). Keeping all three forces the procedure to drop features by numerical coincidence rather than economic logic. patents_per_million was excluded for the same reason (VIF > 20,000).",
  },
  {
    q: "Why does Finland show a negative GDP-per-capita coefficient?",
    a: "A conditional-on-other-predictors effect. With R&D and patents controlled, residual GDP variation captures business-cycle dynamics — above all 2009, when exports crashed 48% while PPP income kept rising. The unconditional relationship is positive. Do not read it as 'higher income reduces exports'.",
  },
  {
    q: "Why is the Gini coefficient positive and significant for Finland?",
    a: "Shared trend: both Gini and exports drifted upward across 2004–2025. The whole Gini range is 26.8–28.3, so extrapolating a full point ('+79% exports per Gini point') is semantically unstable even when statistically significant. Treat it as descriptive of the joint trend, never a policy lever.",
  },
  {
    q: "Is this causal? Why HC3?",
    a: "No — descriptive conditional associations on 22 annual observations. HC3 corrects standard errors for heteroskedasticity (GFC/pandemic variance shifts; Finland's residuals fail normality, Omnibus p = 0.020). Where OLS and HC3 disagree, HC3 is authoritative. HC3 does not fix autocorrelation — Italy's DW = 1.18 still warns of optimistic p-values.",
  },
];
const FAQ_FA = [
  {
    q: "آیا هزینه تحقیق‌وتوسعه صادرات های‌تک را پیش می‌برد؟",
    a: "در این رگرسیون نه به‌طور مستقیم. ایتالیا rd_pct_gdp را در حذف VIF از دست داد؛ فنلاند آن را نگه داشت اما معنادار نیست (p ≈ ۰٫۸۹). مدل وقفه توزیعی اثرهای تأخیری را می‌آزماید. «نه» اینجا یعنی تحقیق‌وتوسعه در افق همان‌سال در این نمونه‌های ۲۲ساله خطی با صادرات همراه نمی‌شود — نه اینکه تحقیق‌وتوسعه بی‌اهمیت است.",
  },
  {
    q: "چرا سهم های‌تک از ساخت حذف شد؟",
    a: "با هدف همان‌گوست: hitech_pct_manufactured = صادرات های‌تک ÷ صادرات ساخت × ۱۰۰. صورتش خود هدف است. تکرار اولیه آن را گنجاند و ضرایب معنادار کاذب و R² متورم ساخت؛ استخر بازنگری‌شده هرگز از آن استفاده نمی‌کند.",
  },
  {
    q: "چرا تحقیق‌وتوسعه سرانه حذف شد؟",
    a: "rd_per_capita_ppp = rd_pct_gdp × gdp_ppp_percapita — تابع جبری دقیق دو نامزد دیگر (VIF > ۱۵٬۰۰۰ در ترکیب). نگه‌داشتن هر سه، رویه را مجبور می‌کند ویژگی‌ها را با تصادف عددی حذف کند نه منطق اقتصادی. patents_per_million به همان دلیل حذف شد (VIF > ۲۰٬۰۰۰).",
  },
  {
    q: "چرا فنلاند ضریب منفی تولید سرانه نشان می‌دهد؟",
    a: "اثر شرطی بر سایر پیش‌بین‌ها. با کنترل تحقیق‌وتوسعه و ثبت اختراع، واریانس باقیمانده تولید پویایی چرخه کسب‌وکار را می‌گیرد — بیش از همه ۲۰۰۹، وقتی صادرات ۴۸٪ سقوط کرد درحالی‌که درآمد PPP بالا می‌رفت. رابطه غیرشرطی مثبت است. آن را «درآمد بالاتر صادرات را کم می‌کند» نخوانید.",
  },
  {
    q: "چرا ضریب جینی برای فنلاند مثبت و معنادار است؟",
    a: "روند مشترک: هم جینی و هم صادرات در ۲۰۰۴–۲۰۲۵ بالا رفتند. کل بازه جینی ۲۶٫۸–۲۸٫۳ است، پس برون‌یابی یک واحد کامل («۷۹٪+ صادرات به ازای هر واحد جینی») حتی وقتی آماری معنادار است از نظر معنایی ناپایدار است. آن را توصیف روند مشترک بدانید، هرگز اهرم سیاست.",
  },
  {
    q: "آیا این علّی است؟ چرا HC3؟",
    a: "نه — همبستگی‌های شرطی توصیفی روی ۲۲ مشاهده سالانه. HC3 خطاهای استاندارد را برای ناهم‌واریانسی تصحیح می‌کند (تغییر واریانس بحران/همه‌گیری؛ باقیمانده‌های فنلاند نرمالیتی را رد می‌کنند، Omnibus p = ۰٫۰۲۰). هرجا OLS و HC3 اختلاف دارند، HC3 ملاک است. HC3 خودهمبستگی را رفع نمی‌کند — DW = ۱٫۱۸ ایتالیا هنوز هشدار p-مقادیر خوش‌بینانه است.",
  },
];

function CountryVif({
  country,
  model,
  spec,
}: {
  country: Country;
  model: VifModel;
  spec: "log" | "levels";
}) {
  const { t, lang } = useI18n();
  const dropped = new Set(model.removal_history.map((s) => s.dropped));
  const accent = country === "Italy" ? "var(--italy)" : "var(--finland)";
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex flex-wrap items-center gap-3">
          <CountryTag country={country} />
          <span className="text-xs font-normal text-muted-foreground">
            {t("target:")} <span className="font-mono">{model.target}</span>
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <FitChips fit={model.fit} n={model.n_obs} />
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("Elimination sequence")}
          </div>
          <RemovalTrail steps={model.removal_history} />
        </div>
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("Initial VIFs — rose = eliminated, gold = above threshold")}
          </div>
          <VifBars
            entries={model.vif_initial}
            dropped={dropped}
            accent={accent}
          />
        </div>
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("Final coefficients · HC3 authoritative")}
          </div>
          <CoefTable
            rows={model.coefficients}
            target={spec === "log" ? "log-exports" : "level-exports"}
            caption={
              spec === "log"
                ? t(
                    "Log target: effects read as approximate % changes in exports.",
                  )
                : t("Levels target (robustness): effects in current US$.")
            }
          />
        </div>
        {country === "Italy" ? (
          <ReadingCard title={t("Reading — Italy")}>
            {lang === "fa" ? (
              <>
                <p>
                  فقط <strong>تولید سرانه</strong> در ۵٪ زیر HC3 جان می‌ماند: هر
                  ۱۰۰۰$ درآمد PPP اضافی با ≈{" "}
                  <strong>۲٫۷٪+ صادرات های‌تک</strong> همراه است، با
                  ثابت‌نگه‌داشتن بقیه. ثبت اختراع، بدهی و جینی پس از حساب‌کردن
                  سطح توسعه چیزی قابل‌تشخیص اضافه نمی‌کنند — و شدت تحقیق‌وتوسعه
                  پیش از شروع استنباط به‌دلیل هم‌خطی حذف شد.
                </p>
                <p>
                  DW = ۱٫۱۷۶ خودهمبستگی مثبت باقیمانده را علامت می‌زند:
                  برآوردهای نقطه‌ای سازگار می‌مانند، اما حتی p-مقادیر HC3 ممکن
                  است خوش‌بینانه باشند. پیش از هر ادعای قوی‌تر به Newey–West یا
                  گذر ARDL نیاز است.
                </p>
              </>
            ) : (
              <>
                <p>
                  Only <strong>GDP per capita</strong> survives at 5% under HC3:
                  each additional $1,000 of PPP income is associated with ≈{" "}
                  <strong>+2.7% hi-tech exports</strong>, holding the rest
                  constant. Patents, debt and Gini add nothing detectable once
                  development level is accounted for — and R&D intensity was
                  eliminated for collinearity before inference even began.
                </p>
                <p>
                  DW = 1.176 flags positive residual autocorrelation: point
                  estimates stay consistent, but even HC3 p-values may be
                  optimistic. Newey–West or an ARDL pass would be needed before
                  any stronger claim.
                </p>
              </>
            )}
          </ReadingCard>
        ) : (
          <ReadingCard title={t("Reading — Finland")}>
            {lang === "fa" ? (
              <>
                <p>
                  سه پیش‌بین از چهار معنادارند، دو تا با علامت‌های خلاف شهود.{" "}
                  <strong>ثبت اختراع</strong>: ۰٫۰۸۷٪+ صادرات به ازای هر ثبت (p
                  = ۰٫۰۱۱) — حجم خروجی نوآوری با فعالیت تجاری های‌تک همراه است.{" "}
                  <strong>جینی</strong>: مثبت (p &lt; ۰٫۰۰۱) اما مصنوع روند
                  مشترک در بازه ±۱٫۵ واحد. <strong>تولید سرانه</strong>: منفی (p
                  &lt; ۰٫۰۰۱) — مصنوع چرخه شوک نوکیای ۲۰۰۹، نه اثر درآمد.
                </p>
                <p>
                  <strong>شدت تحقیق‌وتوسعه عملاً صفر است</strong> (p = ۰٫۸۹):
                  تحقیق‌وتوسعه بالای فنلاند هیچ همبستگی خطی مستقیمی با سطوح
                  صادرات اینجا نشان نمی‌دهد — اثرهای با وقفه (تحلیل ۲)، جدایی
                  نوکیا، یا تحقیق عمومی غیرصادراتی توضیح‌های نامزدند.
                </p>
              </>
            ) : (
              <>
                <p>
                  Three of four predictors are significant, two with
                  counterintuitive signs. <strong>Patents</strong>: +0.087%
                  exports per patent (p = 0.011) — innovation output volume
                  tracks commercial hi-tech activity. <strong>Gini</strong>:
                  positive (p &lt; 0.001) but a shared-trend artefact over a
                  ±1.5-pt range. <strong>GDP pc</strong>: negative (p &lt;
                  0.001) — the 2009 Nokia-shock cycle artefact, not an income
                  effect.
                </p>
                <p>
                  <strong>R&D intensity is essentially zero</strong> (p = 0.89):
                  Finland's high R&D shows no direct linear association with
                  export levels here — lagged effects (Analysis 2), the Nokia
                  decoupling, or non-exported public research are the candidate
                  explanations.
                </p>
              </>
            )}
          </ReadingCard>
        )}
      </CardContent>
    </Card>
  );
}

export default function AnalysisVifPage() {
  const { t, lang } = useI18n();
  const [spec, setSpec] = useState<"log" | "levels">("log");
  const it = VIF_RESULTS.Italy.log;
  const fi = VIF_RESULTS.Finland.log;
  const comparison = [
    "gdp_ppp_percapita",
    "patents_total",
    "gini_index",
    "rd_pct_gdp",
    "gov_debt_pct_gdp",
  ].map((f) => {
    const itRow = it.coefficients.find((c) => c.feature === f);
    const fiRow = fi.coefficients.find((c) => c.feature === f);
    const cell = (row: typeof itRow) => {
      if (!row)
        return (
          <span className="text-xs text-muted-foreground">
            {t("dropped by VIF")}
          </span>
        );
      return (
        <span className="inline-flex items-center gap-2 text-xs">
          <span className="font-mono tabular">{row.coef >= 0 ? "+" : "−"}</span>
          <SigBadge row={row} />
          <span className="text-muted-foreground tabular">
            p {pVal(row.p_hc3)}
          </span>
        </span>
      );
    };
    return { f, itRow, fiRow, cell };
  });
  return (
    <div className="space-y-8">
      <AnalysisHero
        index="01"
        title={t(
          "Iterative VIF regression — what travels with hi-tech exports?",
        )}
        lede={t(
          "Backward VIF elimination (threshold 5, one variable per iteration) over a six-variable pool, then OLS with HC3 robust errors, fit separately per country — no pooling across a ~10× scale gap. The log-transformed export target is primary; levels are a robustness check. N = 22 country-years each: descriptive associations, never causal estimates.",
        )}
        chips={[
          {
            label: t("Δ target").replace("Δ ", ""),
            value: t("log(hi-tech exports $)"),
          },
          {
            label: t("Pool"),
            value: t("{n} candidates", {
              n: VIF_METADATA.candidate_pool.length,
            }),
          },
          { label: t("VIF ≤"), value: "5.0" },
          { label: t("Errors"), value: "HC3" },
          { label: t("N"), value: t("N 22 × 2") },
        ]}
        ask={t(
          "Why does Finland show a negative GDP-per-capita coefficient in the VIF export model, and is it causal?",
        )}
      />
      <Tabs
        value={spec}
        onChange={(v) => setSpec(v as "log" | "levels")}
        className="space-y-4"
      >
        <div className="flex flex-wrap items-center gap-3">
          <TabsList>
            <TabsTrigger value="log">{t("Log target · primary")}</TabsTrigger>
            <TabsTrigger value="levels">{t("Levels · robustness")}</TabsTrigger>
          </TabsList>
          {spec === "levels" && (
            <span className="text-xs text-gold">
              {t(
                "Robustness only — the log specification is authoritative (target spans ~2 orders of magnitude).",
              )}
            </span>
          )}
        </div>
        {(["log", "levels"] as const).map((s) => (
          <TabsContent key={s} value={s} className="space-y-4">
            <div className="grid gap-4 xl:grid-cols-2">
              {COUNTRIES.map((c) => (
                <CountryVif
                  key={c}
                  country={c}
                  model={VIF_RESULTS[c][s]}
                  spec={s}
                />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">
            {t("Cross-country comparison · log specification")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="overflow-x-auto rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("Predictor")}</TableHead>
                  <TableHead>{t("Italy")}</TableHead>
                  <TableHead>{t("Finland")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparison.map((r) => (
                  <TableRow key={r.f}>
                    <TableCell className="font-medium">
                      {prettyFeature(r.f, lang)}
                    </TableCell>
                    <TableCell>{r.cell(r.itRow)}</TableCell>
                    <TableCell>{r.cell(r.fiRow)}</TableCell>
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell className="font-medium">{t("Fit")}</TableCell>
                  <TableCell className="text-xs tabular">
                    R² {it.fit.r_squared.toFixed(3)} · DW {it.fit.dw.toFixed(2)}{" "}
                    {t("(concern)")}
                  </TableCell>
                  <TableCell className="text-xs tabular">
                    R² {fi.fit.r_squared.toFixed(3)} · DW {fi.fit.dw.toFixed(2)}{" "}
                    {t("(acceptable)")}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <Alert className="border-finland/40 bg-finland/5">
            <AlertTitle className="text-sm text-finland">
              {t("The two headline findings")}
            </AlertTitle>
            <AlertDescription className="text-xs leading-relaxed">
              {t(
                "(1) The sign flip on GDP per capita is not a data error — it reflects conditional dynamics and Finland's 2009 export crash (−48% in one year while income rose). (2) R&D intensity does not linearly explain exports in either country at the same-year horizon: dropped for Italy, retained-but-zero for Finland. That is precisely the question Analysis 2 takes to the lag structure.",
              )}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
      <CaveatCard
        items={
          lang === "fa"
            ? [
                "نمونه کوچک: N = ۲۲ برای هر کشور، df باقیمانده = ۱۷. «غیرمعنادار» می‌تواند یعنی غیرقابل‌تشخیص، نه غایب.",
                "سطوح رونددار: R² بالا (۰٫۸۷–۰٫۹۳) تا حدی روند مشترک را بازتاب می‌دهد؛ لگاریتم می‌کاهد اما حذف نمی‌کند.",
                "خودهمبستگی: DW ایتالیا ۱٫۱۸، فنلاند ۱٫۷۹. HC3 خودهمبستگی را تصحیح نمی‌کند — p-مقادیر ممکن است خوش‌بینانه باشند.",
                "شکنندگی جینی: هر دو سری در ±۱٫۵ واحد حرکت می‌کنند؛ برون‌یابی اثر یک واحد کامل از نظر معنایی ناپایدار است.",
                "شکست‌های ساختاری: سقوط ۲۰۰۹ فنلاند و جهش ۲۰۲۲–۲۴ ایتالیا به‌شدت رگرسیون‌های سطح را تحت تأثیر قرار می‌دهند؛ متغیرهای مجازی شکست گام بعدی طبیعی‌اند (در گذر تفاضلی DLM انجام شد).",
                "بدون ادعای علّی: اثبات علیت به داده تابلویی، شبه‌آزمایش یا طراحی علّی سری زمانی نیاز دارد.",
              ]
            : [
                "Small sample: N = 22 per country, residual df = 17. 'Non-significant' can mean undetectable, not absent.",
                "Levels on trending data: high R² (0.87–0.93) partly reflects shared trends; logging mitigates but does not eliminate this.",
                "Autocorrelation: Italy DW = 1.18, Finland 1.79. HC3 does not correct autocorrelation — p-values may be optimistic.",
                "Gini fragility: both series move within ±1.5 points; full-point effect extrapolations are semantically unstable.",
                "Structural breaks: Finland's 2009 crash and Italy's 2022–24 surge heavily influence level regressions; break dummies are a natural next step (done in the fixed differenced DLM pass).",
                "No causal claim: establishing causality would need panel data, quasi-experiments, or a proper time-series causal design.",
              ]
        }
      />
      <section className="space-y-3">
        <h2 className="text-sm font-semibold">{t("Frequent questions")}</h2>
        <Faq items={lang === "fa" ? FAQ_FA : FAQ_EN} />
      </section>
    </div>
  );
}
