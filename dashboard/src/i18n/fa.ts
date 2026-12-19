import type { Country, MetricKey } from "@/data/series";

/** فرهنگ فارسی؛ کلیدها دقیقاً همان رشته انگلیسی رابط کاربری‌اند. */
export const FA_UI: Record<string, string> = {
  // ——— پوسته و ناوبری ———
  "Innovation Atlas": "اطلس نوآوری",
  "Italy × Finland · 2004–2025": "ایتالیا و فنلاند · ۲۰۰۴ تا ۲۰۲۵",
  Overview: "نمای کلی",
  "VIF regression": "رگرسیون VIF",
  "Distributed lag": "وقفه‌های توزیعی",
  "GII drivers": "پیشران‌های GII",
  Methodology: "روش‌شناسی",
  "Statistical analyses": "تحلیل‌های آماری",
  "Innovation outputs": "خروجی‌های نوآوری",
  "Inputs & index": "ورودی‌ها و شاخص",
  "Economy & society": "اقتصاد و جامعه",
  "Descriptive associations — not causal estimates":
    "همبستگی توصیفی، نه رابطه علّی",
  "Toggle color theme": "تغییر پوسته روشن و تاریک",
  "Toggle theme": "تغییر پوسته",
  "Switch to Persian": "نمایش فارسی",
  "Switch to English": "نمایش انگلیسی",
  "Ask the analyst": "از تحلیلگر بپرسید",
  Ask: "پرسش",
  "Open navigation": "باز کردن فهرست",
  Navigation: "فهرست",
  "Innovation Atlas home": "خانه اطلس نوآوری",
  Dashboard: "داشبورد",
  "Analyses · VIF regression": "تحلیل‌ها · رگرسیون VIF",
  "Analyses · Distributed lag": "تحلیل‌ها · وقفه‌های توزیعی",
  "Analyses · GII drivers": "تحلیل‌ها · پیشران‌های GII",
  "Indicators · {name}": "شاخص‌ها · {name}",
  Indicators: "شاخص‌ها",
  "Sources: World Bank WDI · IMF WEO (debt) · WIPO GII 2025 · EPO Patent Index · ISTAT / Statistics Finland · OECD & European Commission country reports. Processed 19 Nov 2026 · 22 annual observations per country.":
    "منابع: بانک جهانی (WDI)، صندوق بین‌المللی پول (WEO) برای بدهی، شاخص جهانی نوآوری ۲۰۲۵ (WIPO)، شاخص ثبت اختراع EPO، مرکز آمار ایتالیا و فنلاند، و گزارش‌های کشوری OECD و کمیسیون اروپا. پردازش: ۱۹ نوامبر ۲۰۲۶ — برای هر کشور ۲۲ مشاهده سالانه.",
  "All regressions are descriptive associations on small samples — no causal claims. HC3 robust errors are authoritative where reported.":
    "همه رگرسیون‌ها روی نمونه‌های کوچک اجرا شده‌اند و فقط همبستگی توصیفی را نشان می‌دهند؛ هیچ ادعای علّی مطرح نیست. هرجا خطای مقاوم HC3 گزارش شده، ملاک همان است.",

  // ——— نمای کلی ———
  "Italy × Finland": "ایتالیا و فنلاند",
  "2004–2025": "۲۰۰۴ تا ۲۰۲۵",
  "Money in.": "پول می‌رود…",
  "Invention out?": "اختراع می‌آید؟",
  "A 22-year, two-country autopsy of the link between economic conditions and innovation output. Italy's science outruns its patents. Finland's inputs outrun its exports. Eleven indicators, three statistical models — and an analyst you can interrogate.":
    "بررسی بیست‌ودو ساله دو کشور برای دیدن اینکه شرایط اقتصادی چگونه به خروجی نوآوری گره می‌خورد. علم ایتالیا از ثبت اختراعش جلو زده و ورودی‌های فنلاند از صادراتش. یازده شاخص، سه مدل آماری و تحلیلگری که می‌توانید سؤال‌پیچش کنید.",
  "Follow the divergence": "مسیر واگرایی را ببینید",
  "Give me the two-paragraph story of Italy vs Finland innovation, 2004–2025.":
    "داستان نوآوری ایتالیا و فنلاند بین ۲۰۰۴ تا ۲۰۲۵ را در دو بند خلاصه کن.",
  "{n} years": "{n} سال",
  "{n} indicators": "{n} شاخص",
  "2 economies": "۲ اقتصاد",
  "3 models": "۳ مدل",
  "{cells} data cells · {real} observed":
    "{cells} خانه داده · {real} مشاهده واقعی",
  "State of play · latest observations": "وضعیت امروز · آخرین داده‌ها",
  "Two systems, side by side": "دو نظام، کنار هم",
  "Absolute values with the 2004→2025 change. Scale differs ~10× by population — every indicator page offers per-capita and indexed views.":
    "مقادیر مطلق همراه با تغییر ۲۰۰۴ تا ۲۰۲۵. جمعیت دو کشور حدود ده برابر فرق دارد؛ در صفحه هر شاخص نمای سرانه و شاخص‌شده هم هست.",
  "rank 28/139 · in 37th / out 19th": "رتبه ۲۸ از ۱۳۹ · ورودی ۳۷، خروجی ۱۹",
  "rank 7/139 · in 5th / out 10th": "رتبه ۷ از ۱۳۹ · ورودی ۵، خروجی ۱۰",
  "business R&D only 0.76% GDP": "تحقیق و توسعه بنگاه‌ها فقط ۰٫۷۶٪ تولید",
  "Nokia era peaked at 3.73%": "اوج دوران نوکیا: ۳٫۷۳٪",
  "pharma-led surge since 2020": "جهش دارومحور از ۲۰۲۰",
  "−72% from the 2008 peak": "۷۲٪ کمتر از اوج ۲۰۰۸",
  "flat for two decades": "دو دهه بدون رشد",
  "2025 EPO rebound ≈ ⅔ Nokia": "رشد EPO در ۲۰۲۵؛ حدود دوسومش نوکیا",
  "Explore {name}": "بررسی {name}",
  "The qualitative read": "خوانش کیفی",
  "Two failure modes of the same machine": "دو جور شکست در یک سازوکار",
  "The European paradox, in one country": "پارادوکس اروپایی در یک کشور",
  "Journal articles, 2004–2025 · +78%": "مقالات علمی، ۲۰۰۴ تا ۲۰۲۵ · ۷۸٪ رشد",
  "World-class science: 2nd in Europe by volume, ~3% of the world's most-cited output — yet resident patenting is flat and EPO filings are ~1/5 of Germany's.":
    "علم در تراز جهانی: دوم اروپا از نظر تعداد مقاله و حدود ۳٪ از پراستنادترین مقالات دنیا؛ اما ثبت اختراع داخلی سال‌هاست درجا می‌زند و اظهارنامه‌های EPO حدود یک‌پنجم آلمان است.",
  "The translation layer is thin: SMEs too small to fund R&D (1 in 10 reports any), TTOs understaffed, VC at 0.03% of GDP.":
    "حلقه تبدیل دانش ضعیف است: بنگاه‌های کوچک توان تأمین مالی تحقیق و توسعه را ندارند (از هر ده بنگاه فقط یکی گزارش می‌دهد)، دفاتر انتقال فناوری کم‌نفرند و سرمایه‌گذاری جسورانه ۰٫۰۳٪ تولید است.",
  "The 2020–24 export surge is real but narrow: pharma plus a 7–12-year-old investment cycle finally monetising.":
    "جهش صادرات ۲۰۲۰ تا ۲۰۲۴ واقعی است اما باریک: دارو، به‌اضافه سرمایه‌گذاری‌های هفت تا دوازده سال پیش که تازه به درآمد رسیده‌اند.",
  "The science": "علم",
  "The gap": "شکاف",
  "When the giant tree falls": "وقتی درخت تناور می‌افتد",
  "Hi-tech exports, 2004–2025 · −72% in 2008–2013":
    "صادرات های‌تک، ۲۰۰۴ تا ۲۰۲۵ · ۷۲٪ افت بین ۲۰۰۸ و ۲۰۱۳",
  "Nokia was the anchor tenant: ~43% of EPO patents, 37% of national R&D, >20% of exports. When it fell, the measurable innovation system fell with it.":
    "نوکیا ستون اصلی بود: حدود ۴۳٪ اختراع‌های EPO، ۳۷٪ تحقیق و توسعه کشور و بیش از ۲۰٪ صادرات. وقتی افتاد، بخش قابل‌اندازه‌گیری نظام نوآوری هم با آن افت کرد.",
  "R&D intensity dropped 3.73% → 2.75% of GDP; recovery to 3.19% is real but partly public, and business R&D is still ~20% below 2009.":
    "شدت تحقیق و توسعه از ۳٫۷۳٪ به ۲٫۷۵٪ تولید رسید. برگشت به ۳٫۱۹٪ واقعی است اما بخشی از آن با پول دولت تأمین می‌شود و تحقیق و توسعه بنگاه‌ها هنوز حدود ۲۰٪ زیر سطح ۲۰۰۹ است.",
  "Today's problem is conversion: GII inputs 5th, outputs 10th — vibrant startups, no replacement anchor at scale.":
    "مسئله امروز تبدیل است: ورودی GII رتبه ۵، خروجی رتبه ۱۰. استارتاپ‌های پرانرژی هست، اما جایگزینی در آن مقیاس نیست.",
  "The collapse": "فروپاشی",
  "Go deeper": "یک لایه عمیق‌تر",
  "Three statistical analyses": "سه تحلیل آماری",
  "Same discipline everywhere: small-N, HC3 robust errors, descriptive associations only.":
    "قاعده در هر سه یکی است: نمونه کوچک، خطای مقاوم HC3 و فقط همبستگی توصیفی.",
  "GDP per capita carries Italy's exports; patents carry Finland's. R&D intensity is invisible contemporaneously in both.":
    "در ایتالیا تولید سرانه صادرات را توضیح می‌دهد و در فنلاند ثبت اختراع. شدت تحقیق و توسعه در همان سال، در هیچ‌کدام دیده نمی‌شود.",
  "log target": "هدف لگاریتمی",
  "First differences + break dummies + Newey–West HAC: lag VIFs collapse below ~5, yet joint R&D tests stay non-significant in 7 of 8 specifications. The lone significant cell fails its own robustness checks.":
    "با تفاضل مرتبه اول، متغیر مجازی شکست و خطای نیوی–وست، VIF وقفه‌ها به زیر ۵ می‌رسد؛ اما آزمون مشترک تحقیق و توسعه در هفت مشخصه از هشت مشخصه بی‌معنا می‌ماند. تنها مورد معنادار هم در آزمون‌های حساسیت دوام نمی‌آورد.",
  Target: "هدف",
  "Δ target": "هدف تفاضلی",
  "HAC L=1/2": "HAC با L=1 و L=2",
  "N 15–19": "N بین ۱۵ و ۱۹",
  "No significant linear driver of the GII score at N = {a}/{b} — adjusted R² is negative in both.":
    "با {a} و {b} مشاهده، هیچ پیشران خطی معناداری برای امتیاز GII پیدا نمی‌شود؛ R² تعدیل‌شده در هر دو منفی است.",
  "tautology-guarded": "کنترل همان‌گویی",
  "lag sensitivity": "حساسیت به وقفه",
  "Joint R&D test p (real-only): Italy {itB} baseline / {itA} AR(1); Finland {fiB} baseline / {fiA} AR(1)*. *The Finland AR(1) cell is fragile — residual autocorrelation, a non-stationary ΔR&D series, df = 6, and it vanishes under the all-available policy.":
    "p آزمون مشترک تحقیق و توسعه (فقط داده واقعی): ایتالیا {itB} در حالت پایه و {itA} با AR(1)؛ فنلاند {fiB} در حالت پایه و {fiA} با AR(1)*. *مورد فنلاند شکننده است: خودهمبستگی باقیمانده، سری نامانای ΔR&D، فقط ۶ درجه آزادی، و با وارد کردن همه داده‌ها از بین می‌رود.",
  "events.json": "events.json",
  "The shock timeline": "گاه‌شمار شوک‌ها",
  "Every band on every chart comes from this annotated set. Click an event to open its indicator, zoomed to the shock.":
    "هر نوار سایه‌دار روی نمودارها از همین فهرست می‌آید. روی هر رویداد کلیک کنید تا نمودار شاخص مربوطه روی همان بازه باز شود.",
  "How this was built — and why it refuses causal claims":
    "این داشبورد چطور ساخته شد و چرا ادعای علّی نمی‌کند",
  "Sources, interpolation & extrapolation provenance, the VIF≤5 discipline, HC3 errors, tautology exclusions, and the I(1) warning on the lag model.":
    "منابع، روش پر کردن داده‌های گمشده، قاعده VIF≤5، خطاهای HC3، حذف متغیرهای همان‌گو و هشدار I(1) مدل وقفه؛ به‌همراه گذر تازه تفاضلی با خطای نیوی–وست.",
  "Read the methodology": "خواندن روش‌شناسی",

  // ——— کاوشگر شاخص ———
  Absolute: "مطلق",
  "Per million": "به ازای میلیون نفر",
  "Per person": "سرانه",
  "Index = 100": "شاخص = ۱۰۰",
  "First observed year per country = 100":
    "نخستین سال دارای داده برای هر کشور = ۱۰۰",
  Export: "خروجی",
  "Current view": "نمای فعلی",
  "Chart as SVG": "نمودار (SVG)",
  "Data as CSV": "داده (CSV)",
  Reset: "بازنشانی",
  Normalization: "نرمال‌سازی",
  "Y scale": "مقیاس محور Y",
  Linear: "خطی",
  Log: "لگاریتمی",
  Style: "نوع نمایش",
  Line: "خط",
  Area: "سطح",
  "3-yr mean": "میانگین سه‌ساله",
  Events: "رویدادها",
  "Estimated pts": "نقاط برآوردی",
  "Dash Finland": "فنلاند خط‌چین",
  Range: "بازه",
  All: "همه",
  "Crisis 2007–2013": "بحران ۲۰۰۷–۲۰۱۳",
  "Recent 2016–2025": "سال‌های اخیر",
  "{a} – {b} · {n} pts": "{a} تا {b} · {n} نقطه",
  "Unit: ": "واحد: ",
  "per million people": "به ازای میلیون نفر",
  "US$ per person": "دلار به ازای هر نفر",
  "first observed year = 100": "نخستین سال دارای داده = ۱۰۰",
  interpolated: "درون‌یابی‌شده",
  extrapolated: "برون‌یابی‌شده",
  "no data": "بدون داده",
  "no data prov": "بدون داده",
  "in view {a}–{b}": "در بازه {a} تا {b}",
  "Latest ({y})": "آخرین ({y})",
  "Δ in view": "تغییر در بازه",
  Peak: "بیشینه",
  Trough: "کمینه",
  "No annotated shock events for this indicator.":
    "برای این شاخص رویدادی ثبت نشده است.",
  "Click to zoom the chart to this event.":
    "با کلیک، نمودار روی همین رویداد بزرگ‌نمایی می‌شود.",
  " · 3-yr mean": " · میانگین سه‌ساله",

  // ——— نمودار اصلی ———
  "The great divergence": "واگرایی بزرگ",
  "Italy × Finland · hover the shaded shocks":
    "ایتالیا و فنلاند · نشانگر را روی نوارهای شوک ببرید",
  "Hi-tech exports": "صادرات های‌تک",
  GII: "GII",
  "R&D %": "٪ تحقیق و توسعه",
  "Flagship metric": "شاخص اصلی",
  "bands = annotated shock events": "نوارها = رویدادهای ثبت‌شده",

  // ——— اجزای مشترک تحلیل ———
  "Analysis {i}": "تحلیل {i}",
  "Ask about this model": "درباره این مدل بپرسید",
  N: "N",
  "R²": "R²",
  "Adj. R²": "R² تعدیل‌شده",
  "Durbin–Watson": "دوربین–واتسون",
  AIC: "AIC",
  BIC: "BIC",
  "Omnibus p": "p آمنی‌بوس",
  "F-test p": "p آزمون F",
  "Annual observations in the fit.":
    "تعداد سال‌هایی که در برازش استفاده شده‌اند.",
  "Share of variance explained — trending levels inflate this.":
    "سهم واریانس توضیح‌داده‌شده؛ سری‌های رونددار این عدد را بزرگ‌تر از واقع نشان می‌دهند.",
  "Degrees-of-freedom-adjusted fit. Negative means worse than a mean-only model after the penalty.":
    "برازش پس از کسر جریمه درجه آزادی. منفی یعنی مدل از یک میانگین ساده هم بدتر است.",
  "≈2 is clean; <1.5 suggests positive residual autocorrelation (p-values optimistic).":
    "حدود ۲ یعنی مشکلی نیست؛ کمتر از ۱٫۵ نشانه خودهمبستگی مثبت باقیمانده‌هاست و p-مقادیر را خوش‌بینانه می‌کند.",
  "Comparable only between models on the same target series.":
    "فقط بین مدل‌هایی که روی یک سری هدف برازش شده‌اند قابل مقایسه است.",
  "Residual normality check; <0.05 flags non-normal residuals.":
    "آزمون نرمال بودن باقیمانده‌ها؛ کمتر از ۰٫۰۵ یعنی باقیمانده‌ها نرمال نیستند.",
  "Joint significance of all predictors. >0.05: the model as a whole is not significant.":
    "معناداری همه پیش‌بین‌ها با هم. بزرگ‌تر از ۰٫۰۵ یعنی مدل در کل معنادار نیست.",
  Predictor: "پیش‌بین",
  β: "β",
  "HC3 SE": "خطای HC3",
  "p (HC3)": "p (HC3)",
  Significance: "معناداری",
  "Conditional association": "تفسیر ضریب",
  "sig. 5%": "معنادار در ۵٪",
  "10% only": "فقط در ۱۰٪",
  "n.s.": "بی‌معنا",
  "(fragile: ±1.5-pt range)": "(شکننده: کل دامنه ±۱٫۵ واحد)",
  "No eliminations needed.": "هیچ متغیری حذف نشد.",
  "all remaining ≤ 5": "باقی‌مانده‌ها ≤ ۵",
  "Read with care": "با احتیاط بخوانید",
  VIF: "VIF",

  // ——— صفحه شاخص ———
  "In the statistical models": "جایگاه در مدل‌های آماری",
  "Our analysis take": "خوانش ما",
  Previous: "قبلی",
  Next: "بعدی",
  "Ask about this indicator": "درباره این شاخص بپرسید",
  "Summarize the {name} story for Italy vs Finland, with the key caveats.":
    "داستان {name} را برای ایتالیا و فنلاند با محدودیت‌های اصلی خلاصه کن.",
  "Indicator navigation": "جابجایی بین شاخص‌ها",

  // ——— گفت‌وگو ———
  "The Analyst": "تحلیلگر",
  Connected: "متصل",
  "Checking…": "در حال بررسی…",
  "Backend offline": "بک‌اند در دسترس نیست",
  "AI analyst chat": "گفت‌وگو با تحلیلگر",
  "Reset chat session": "شروع گفت‌وگوی تازه",
  "Close chat": "بستن گفت‌وگو",
  "Reset this conversation?": "گفت‌وگو از نو شروع شود؟",
  "Clears the transcript here and the backend's session memory (DELETE /chat/{id}…), then starts a fresh session id.":
    "هم متن گفت‌وگو اینجا پاک می‌شود و هم حافظه نشست روی سرور (DELETE /chat/{id}…). بعد یک شناسه تازه ساخته می‌شود.",
  "Keep chatting": "ادامه گفت‌وگو",
  "Reset session": "شروع دوباره",
  Both: "هر دو",
  Italy: "ایتالیا",
  Finland: "فنلاند",
  "All analyses": "همه تحلیل‌ها",
  "Data prep": "آماده‌سازی داده",
  "Country filter": "فیلتر کشور",
  "retrieval scope": "محدوده جست‌وجو",
  "Backend not reachable": "ارتباط با بک‌اند برقرار نشد",
  "Charts work offline; the chat needs FastAPI. Start it with":
    "نمودارها آفلاین هم کار می‌کنند؛ گفت‌وگو به FastAPI نیاز دارد. اجرا با",
  in: "در پوشه",
  "(port 9123).": "(پورت ۹۱۲۳).",
  "I answer from the analysis notes and model outputs — Italy × Finland, 2004–2025 — and cite the source sections. Descriptive associations, never causal claims. Try:":
    "پاسخ‌هایم را از یادداشت‌های تحلیل و خروجی مدل‌ها می‌سازم — ایتالیا و فنلاند، ۲۰۰۴ تا ۲۰۲۵ — و به بخش منبع ارجاع می‌دهم. فقط همبستگی توصیفی، نه ادعای علّی. مثلاً بپرسید:",
  "Ask about the data, the models, the caveats…":
    "درباره داده‌ها، مدل‌ها یا محدودیت‌ها بپرسید…",
  "Chat message": "متن پیام",
  "Stop generation": "توقف پاسخ",
  "Send message": "ارسال پیام",
  "Enter ↵ to send · Shift+Enter for a new line · answers grounded in retrieved context":
    "Enter برای ارسال · Shift+Enter برای خط جدید · پاسخ‌ها بر پایه منابع بازیابی‌شده",
  "Generation stopped.": "پاسخ متوقف شد.",
  "Request failed": "درخواست ناموفق بود",
  "{n} retrieved source": "{n} منبع بازیابی‌شده",
  "{n} retrieved sources": "{n} منبع بازیابی‌شده",
  "Session {id}. Persists across refreshes; Reset clears backend memory and mints a new id.":
    "نشست {id}. با بستن و باز کردن صفحه باقی می‌ماند؛ «شروع دوباره» حافظه سرور را پاک می‌کند و شناسه تازه می‌سازد.",
  "Backend returned HTTP {s}": "بک‌اند پاسخ HTTP {s} داد",
  "Could not reach the backend. Is FastAPI running on 127.0.0.1:9123?":
    "اتصال به بک‌اند برقرار نشد. آیا FastAPI روی 127.0.0.1:9123 اجرا شده است؟",
  "Does R&D spending drive hi-tech exports in either country?":
    "آیا هزینه تحقیق و توسعه صادرات های‌تک را بالا می‌برد؟",
  "Why is Finland's GDP-per-capita coefficient negative in the VIF model?":
    "چرا ضریب تولید سرانه فنلاند در مدل VIF منفی است؟",
  "What is the European paradox, Italian version?":
    "پارادوکس اروپایی در نسخه ایتالیایی یعنی چه؟",
  "Why was hitech_pct_manufactured excluded from the export models?":
    "چرا hitech_pct_manufactured از مدل‌های صادرات کنار گذاشته شد؟",
  "After first-differencing, break dummies and Newey–West errors, does the DLM finally identify an R&D lag?":
    "بعد از تفاضل‌گیری، متغیرهای شکست و خطای نیوی–وست، آیا مدل وقفه بالاخره اثری پیدا می‌کند؟",

  // ——— تحلیل ۱: VIF ———
  "Iterative VIF regression — what travels with hi-tech exports?":
    "رگرسیون VIF؛ چه چیزی با صادرات های‌تک همراه می‌شود؟",
  "Backward VIF elimination (threshold 5, one variable per iteration) over a six-variable pool, then OLS with HC3 robust errors, fit separately per country — no pooling across a ~10× scale gap. The log-transformed export target is primary; levels are a robustness check. N = 22 country-years each: descriptive associations, never causal estimates.":
    "حذف گام‌به‌گام متغیرهای هم‌خط (آستانه VIF=5، در هر گام یک متغیر) از یک استخر شش‌متغیره، بعد OLS با خطای مقاوم HC3؛ برای هر کشور جداگانه، چون مقیاس دو اقتصاد حدود ده برابر فرق دارد. مشخصه اصلی، لگاریتم صادرات است و سطوح فقط برای آزمون حساسیت. برای هر کشور ۲۲ سال داده: همبستگی توصیفی، نه برآورد علّی.",
  "log(hi-tech exports $)": "لگاریتم صادرات های‌تک ($)",
  "{n} candidates": "{n} متغیر",
  "VIF ≤": "VIF ≤",
  Errors: "خطاها",
  "N 22 × 2": "۲۲ × ۲",
  "Why does Finland show a negative GDP-per-capita coefficient in the VIF export model, and is it causal?":
    "چرا ضریب تولید سرانه فنلاند در مدل VIF منفی است؟ آیا این رابطه علّی است؟",
  "Log target · primary": "لگاریتم · مشخصه اصلی",
  "Levels · robustness": "سطوح · آزمون حساسیت",
  "Robustness only — the log specification is authoritative (target spans ~2 orders of magnitude).":
    "فقط برای مقایسه؛ مشخصه لگاریتمی ملاک است چون دامنه هدف حدود دو مرتبه بزرگی است.",
  "target:": "هدف:",
  "Elimination sequence": "ترتیب حذف متغیرها",
  "Initial VIFs — rose = eliminated, gold = above threshold":
    "VIF اولیه — قرمز: حذف‌شده، طلایی: بالای آستانه",
  "Final coefficients · HC3 authoritative": "ضرایب نهایی · ملاک HC3",
  "Log target: effects read as approximate % changes in exports.":
    "هدف لگاریتمی است؛ ضرایب را می‌توان تقریباً به‌صورت درصد تغییر صادرات خواند.",
  "Levels target (robustness): effects in current US$.":
    "هدف سطوح است (آزمون حساسیت)؛ ضرایب به دلار جاری‌اند.",
  "Cross-country comparison · log specification":
    "مقایسه دو کشور · مشخصه لگاریتمی",
  "dropped by VIF": "حذف‌شده در VIF",
  Fit: "برازش",
  "(concern)": "(نگران‌کننده)",
  "(acceptable)": "(قابل قبول)",
  "The two headline findings": "دو یافته اصلی",
  "(1) The sign flip on GDP per capita is not a data error — it reflects conditional dynamics and Finland's 2009 export crash (−48% in one year while income rose). (2) R&D intensity does not linearly explain exports in either country at the same-year horizon: dropped for Italy, retained-but-zero for Finland. That is precisely the question Analysis 2 takes to the lag structure.":
    "یک) منفی شدن ضریب تولید سرانه خطای داده نیست؛ نتیجه شرطی‌شدن به بقیه متغیرهاست و به سقوط صادرات فنلاند در ۲۰۰۹ برمی‌گردد، سالی که صادرات ۴۸٪ ریخت ولی درآمد بالا رفت. دو) شدت تحقیق و توسعه در افق همان سال صادرات هیچ‌کدام را توضیح نمی‌دهد: در ایتالیا حذف شد و در فنلاند ماند اما ضریبش صفر است. دقیقاً همین پرسش را تحلیل ۲ با وقفه‌ها دنبال می‌کند.",
  "Frequent questions": "پرسش‌های رایج",
  "Reading — Italy": "خوانش — ایتالیا",
  "Reading — Finland": "خوانش — فنلاند",

  // ——— تحلیل ۳: GII ———
  "GII drivers — can any lever move the composite?":
    "پیشران‌های GII؛ آیا اهرمی این شاخص را تکان می‌دهد؟",
  "The same VIF≤5 + HC3 discipline applied to the Global Innovation Index score. The candidate pool deliberately excludes patents, journal articles and hi-tech export levels — they are ingredients of the index itself. R&D enters at lags 0–2 with a sensitivity check; the surviving lag is chosen by elimination, then each lag is tested in isolation.":
    "همان قاعده VIF≤5 و HC3، این بار روی امتیاز شاخص جهانی نوآوری. ثبت اختراع، مقالات علمی و سطح صادرات های‌تک عمداً از استخر کنار گذاشته شده‌اند، چون خودشان جزء شاخص‌اند. تحقیق و توسعه با وقفه‌های ۰ تا ۲ وارد می‌شود؛ وقفه بازمانده با حذف انتخاب می‌شود و بعد هر وقفه جداگانه آزموده می‌شود.",
  "GII score (0–100)": "امتیاز GII (۰ تا ۱۰۰)",
  Pool: "استخر",
  "N 15 (IT) · 13 (FI)": "۱۵ ایتالیا · ۱۳ فنلاند",
  "3 tautological": "۳ متغیر همان‌گو",
  Excluded: "حذف‌شده",
  "Why can't the GII regression find any significant drivers, and what does that mean?":
    "چرا رگرسیون GII هیچ پیشران معناداری پیدا نمی‌کند و این چه معنایی دارد؟",
  "GII score · {span}": "امتیاز GII · {span}",
  "2011–2025": "۲۰۱۱ تا ۲۰۲۵",
  "2013–2025": "۲۰۱۳ تا ۲۰۲۵",
  "Initial VIFs": "VIF اولیه",
  "Final coefficients": "ضرایب نهایی",
  "hitech share flagged: partially tautological with GII":
    "سهم های‌تک: تا حدی با GII همان‌گوست",
  "Target: GII score (0–100). Effects in index points. HC3 authoritative.":
    "هدف امتیاز GII (۰ تا ۱۰۰) است؛ ضرایب به واحد شاخص‌اند و ملاک HC3 است.",
  "R&D lag sensitivity — each lag in isolation (same controls)":
    "حساسیت به وقفه تحقیق و توسعه — هر وقفه جداگانه، با همان کنترل‌ها",
  Lag: "وقفه",
  "R&D coef": "ضریب R&D",
  "R&D coefficient (GII pts)": "ضریب تحقیق و توسعه (واحد GII)",
  "{v} GII pts per +1pp R&D":
    "{v} واحد GII به ازای هر ۱ واحد درصد تحقیق و توسعه",
  "Metadata notes — carried verbatim from the analysis":
    "یادداشت‌های تحلیل، عیناً",

  // ——— تحلیل ۲: وقفه توزیعی ———
  "Distributed lag, repaired — and still no verdict":
    "مدل وقفه، این بار ترمیم‌شده — و باز هم بی‌نتیجه",
  "The levels DLM warned of spurious fit, lag VIFs up to 66 and I(1) series. This pass does everything it asked for: first differences of exports, R&D and GDP per capita; lags 0–2 only; explicit break dummies (GFC, pandemic, Italy surge / Nokia); Newey–West HAC errors (L=1 primary, L=2 sensitivity) with small-sample t inference; real-provenance data as primary and all-available as sensitivity; baseline and AR(1) dynamics. The mechanics improve — the inference does not.":
    "مدل قبلی روی سطوح، از برازش کاذب، VIF بالای ۶۰ و سری‌های I(1) هشدار می‌داد. این نسخه همه آن توصیه‌ها را اجرا می‌کند: تفاضل مرتبه اول صادرات، تحقیق و توسعه و تولید سرانه؛ فقط وقفه‌های ۰ تا ۲؛ متغیر مجازی برای شکست‌ها (بحران مالی، کرونا، جهش ایتالیا و نوکیا)؛ خطای نیوی–وست (L=1 اصلی و L=2 برای حساسیت) با توزیع t؛ داده واقعی به‌عنوان مشخصه اصلی و همه داده‌ها برای حساسیت؛ و دو حالت پایه و AR(1). نتیجه: آمار مدل بهتر شد، اما نتیجه‌گیری نه.",
  "Δ hi-tech exports ($B)": "Δ صادرات های‌تک (میلیارد دلار)",
  "ΔR&D lags 0–2": "وقفه‌های ΔR&D: ۰ تا ۲",
  "HAC L=1 / L=2": "HAC با L=1 و L=2",
  "N 16 → 15": "۱۶ به ۱۵",
  "Mechanically fixed, inferentially unconvinced":
    "مشکل فنی حل شد، سیگنال پیدا نشد",
  "First differences cut max lag VIF from {a} to {b} (Italy) and {c} to {d} (Finland); Durbin–Watson normalises toward 2. But the joint R&D test is non-significant in 7 of the 8 specifications below. The single significant cell — Finland, AR(1), real-only, p = {p} — still shows residual autocorrelation (LB1 p = {lb}), a non-stationary ΔR&D series, only 6 residual degrees of freedom, and it disappears under the all-available policy (p = {kill}).":
    "تفاضل‌گیری بیشترین VIF را از {a} به {b} در ایتالیا و از {c} به {d} در فنلاند رساند و دوربین–واتسون هم به ۲ نزدیک شد. با این حال آزمون مشترک تحقیق و توسعه در هفت مشخصه از هشت مشخصه زیر بی‌معناست. تنها مورد معنادار — فنلاند با AR(1) روی داده واقعی، p={p} — هنوز خودهمبستگی باقیمانده دارد (LB1 p={lb})، سری ΔR&D آن ناماناست، فقط ۶ درجه آزادی دارد و وقتی همه داده‌ها را وارد می‌کنیم از بین می‌رود (p={kill}).",
  "Data policy": "محدوده داده",
  "Real only · primary": "فقط واقعی · اصلی",
  "All available · sensitivity": "همه داده‌ها · حساسیت",
  Specification: "مشخصه مدل",
  Baseline: "پایه",
  "+ AR(1) dynamics": "با AR(1)",
  "HAC bandwidth": "پهنای باند HAC",
  "L = 1 · primary": "L=1 · اصلی",
  "L = 2 · sensitivity": "L=2 · حساسیت",
  "Δ exports target · control: Δ GDP per capita · break dummies":
    "هدف: Δصادرات · کنترل: Δتولید سرانه · متغیرهای شکست",
  "Joint R&D test": "آزمون مشترک تحقیق و توسعه",
  "F({a}, {b}) = {f}": "F({a}, {b}) = {f}",
  "HAC L=1 covariance · small-sample t":
    "کوواریانس HAC با L=1 · توزیع t نمونه کوچک",
  "R&D terms jointly significant — read the fragility card below":
    "جملات تحقیق و توسعه با هم معنادارند — کارت شکنندگی را ببینید",
  "R&D terms jointly non-significant":
    "جملات تحقیق و توسعه با هم بی‌معنا هستند",
  "ΔR&D lag profile — bars are β ($B per +1pp ΔR&D), whiskers are 95% HAC CIs":
    "ضرایب وقفه ΔR&D — میله‌ها β (میلیارد دلار به ازای ۱ واحد درصد) و خط‌ها بازه اطمینان ۹۵٪",
  "solid = sig. 5% · mid = 10% only · faded = n.s.":
    "پررنگ: معنادار در ۵٪ · نیمه‌پررنگ: فقط ۱۰٪ · کم‌رنگ: بی‌معنا",
  "ΔR&D lag (years)": "وقفه ΔR&D (سال)",
  Coefficients: "ضرایب",
  "p OLS": "p (OLS)",
  "p HAC1": "p (HAC1)",
  "p HAC2": "p (HAC2)",
  "95% CI ({bw})": "بازه ۹۵٪ ({bw})",
  "β in $B per +1pp ΔR&D (lags) or per +$1,000 ΔGDP pc; break dummies in $B.":
    "β برای وقفه‌ها به میلیارد دلار به ازای ۱ واحد درصد ΔR&D، برای کنترل به ازای ۱۰۰۰ دلار Δتولید سرانه، و برای متغیرهای شکست به میلیارد دلار است.",
  "Break dummies — the shocks the model actually prices":
    "متغیرهای شکست — شوک‌هایی که مدل واقعاً می‌بیند",
  "VIF by predictor — the multicollinearity fix worked":
    "VIF هر پیش‌بین — مشکل هم‌خطی حل شده است",
  "Residual diagnostics": "وضعیت باقیمانده‌ها",
  DW: "DW",
  "LB(1) p": "p (LB1)",
  "LB(2) p": "p (LB2)",
  "≈2 clean; >2.5 hints negative autocorrelation.":
    "حدود ۲ خوب است؛ بالای ۲٫۵ نشانه خودهمبستگی منفی است.",
  "Ljung–Box lag 1; <0.05 = detectable residual autocorrelation.":
    "آزمون لیونگ–باکس با یک وقفه؛ کمتر از ۰٫۰۵ یعنی خودهمبستگی باقیمانده دارد.",
  "Ljung–Box lag 2.": "آزمون لیونگ–باکس با دو وقفه.",
  "ADF stationarity — p-values": "آزمون مانایی ADF — p-مقادیر",
  Series: "سری",
  "Levels p": "p در سطوح",
  "Δ p": "p در تفاضل",
  "Δ status": "وضعیت تفاضل",
  "Δ exports": "Δصادرات",
  "Δ R&D": "ΔR&D",
  "Δ GDP pc": "Δتولید سرانه",
  stationary: "مانا",
  "non-stationary": "نامانا",
  "Fit window {a}–{b} · N = {n} · residual df = {df}":
    "بازه برازش {a} تا {b} · N={n} · درجه آزادی {df}",
  "Real-provenance observations only; interpolated/extrapolated edges excluded.":
    "فقط مشاهدات واقعی؛ سال‌های درون‌یابی و برون‌یابی کنار گذاشته شده‌اند.",
  "Includes interpolated and extrapolated edges (2007–2025) — sensitivity only.":
    "شامل سال‌های درون‌یابی و برون‌یابی (۲۰۰۷ تا ۲۰۲۵)؛ فقط برای حساسیت.",
  "What changed vs the levels DLM": "چه چیزی نسبت به مدل سطوح عوض شد",
  "Old levels": "مدل قبلی (سطوح)",
  "New · real baseline": "جدید · پایه واقعی",
  "New · real AR(1)": "جدید · AR(1) واقعی",
  "New · all baseline": "جدید · همه داده‌ها",
  "Max lag VIF": "بیشترین VIF",
  "Joint R&D p": "p آزمون مشترک",
  "The fix bought cleaner mechanics: collinearity collapsed and residual autocorrelation mostly cleared. It did not buy a signal — the old levels 'significance' (joint p {a} / {b}) evaporates once trends are differenced away ({c} / {d}).":
    "ترمیم، آمار مدل را تمیز کرد: هم‌خطی فرو ریخت و خودهمبستگی تا حد زیادی رفت. اما سیگنالی پیدا نشد؛ «معناداری» مدل سطوح (p={a} و {b}) با حذف روندها دود شد ({c} و {d}).",
  "The one significant cell — and why it still doesn't count":
    "تنها نتیجه معنادار — و چرا نمی‌شود به آن تکیه کرد",
  "Finland · AR(1) · real-only": "فنلاند · AR(1) · فقط داده واقعی",
  "Metadata notes — carried from the fixed-DLM run": "یادداشت‌های اجرای جدید",

  // ——— روش‌شناسی ———
  "Methodology — why these methods, and what they refuse to claim":
    "روش‌شناسی؛ چرا این روش‌ها و چرا ادعای علّی نمی‌کنیم",
  "A comparative, descriptive design: two countries, 22 annual observations each, three small-sample regressions with robust errors and aggressive collinearity discipline. The unit of analysis is the country-year. Nothing here identifies causation — and the design says so out loud at every step.":
    "یک طراحی مقایسه‌ای و توصیفی: دو کشور، برای هر کدام ۲۲ مشاهده سالانه، سه رگرسیون نمونه‌کوچک با خطای مقاوم و کنترل سخت‌گیرانه هم‌خطی. واحد تحلیل «کشور-سال» است. هیچ‌چیز اینجا علیت را نشان نمی‌دهد و طراحی در هر گام همین را می‌گوید.",
  "comparative, per-country": "مقایسه‌ای، به تفکیک کشور",
  "country-year": "کشور-سال",
  Window: "بازه",
  "HC3 authoritative": "ملاک: HC3",
  "Explain the methodology: why VIF threshold 5, why HC3, why the log target, and why no causal claims?":
    "روش‌شناسی را توضیح بده: چرا آستانه VIF برابر ۵، چرا HC3، چرا هدف لگاریتمی و چرا هیچ ادعای علّی؟",
  "Indicators & sources": "شاخص‌ها و منابع",
  "Eleven indicators. Codes are World Bank WDI series unless noted; debt follows IMF WEO and GII follows WIPO's post-2011 methodology.":
    "یازده شاخص. کدها سری‌های WDI بانک جهانی‌اند مگر آنکه چیز دیگری ذکر شود؛ بدهی از WEO صندوق بین‌المللی پول و GII از روش‌شناسی پس از ۲۰۱۱ وایپو.",
  Indicator: "شاخص",
  "Series code": "کد سری",
  Unit: "واحد",
  "Role in the analyses": "نقش در تحلیل‌ها",
  "Target of Analyses 1–2 (log primary).":
    "هدف تحلیل‌های ۱ و ۲ (لگاریتم، مشخصه اصلی).",
  "Target of Analysis 3.": "هدف تحلیل ۳.",
  "Normalisation only; excluded from pools.":
    "فقط برای نرمال‌سازی؛ از استخرها حذف شده.",
  "Composition check; excluded from export models (identity); flagged in GII model.":
    "برای بررسی ترکیب صادرات؛ از مدل صادرات حذف شده (اتحاد ریاضی) و در مدل GII پرچم دارد.",
  "Combined as patents_total in the models.":
    "در مدل‌ها زیر patents_total ترکیب می‌شود.",
  "Candidate predictor (VIF-selected).": "پیش‌بین نامزد (انتخاب با VIF).",
  "Pipeline & provenance": "مسیر داده و اصالت آن",
  "Every plotted cell knows whether it was observed, interpolated, or extrapolated — the charts mark estimated points, and the tooltips name them.":
    "هر نقطه روی نمودار می‌داند مشاهده واقعی است یا درون‌یابی و برون‌یابی؛ نقاط برآوردی علامت می‌خورند و راهنما هم نوعشان را می‌گوید.",
  "Raw pull": "دریافت داده خام",
  "World Bank WDI series + IMF WEO debt + WIPO GII, one row per country-year, 2004–2025 (data/raw/*.xlsx).":
    "سری‌های WDI بانک جهانی، بدهی WEO صندوق و GII وایپو؛ یک ردیف برای هر کشور-سال، ۲۰۰۴ تا ۲۰۲۵ (data/raw/*.xlsx).",
  "Clean & rename": "پاک‌سازی و یکدست‌سازی",
  "Snake_case keys, unit harmonisation, population join. Notebook 01_data_preparation.ipynb.":
    "نام‌گذاری snake_case، یکدست‌کردن واحدها و افزودن جمعیت؛ نوت‌بوک 01_data_preparation.ipynb.",
  "Gap treatment": "پر کردن جای خالی",
  "Interior gaps interpolated; edges linearly extrapolated (lead/trail); every cell tagged with provenance. GII pre-publication years stay missing — never fabricated.":
    "سال‌های میانی درون‌یابی و سال‌های ابتدا و انتها خطی برون‌یابی می‌شوند؛ هر خانه برچسب اصالت دارد. سال‌های پیش از انتشار GII خالی می‌مانند و هیچ عددی ساخته نمی‌شود.",
  "Feature engineering": "ساخت متغیرها",
  "Logs, lags 1–2, YoY growth, 3-yr means, per-capita normalisations, efficiency ratios — all provenance-tracked in dashboard_data.json.":
    "لگاریتم، وقفه‌های ۱ و ۲، رشد سالانه، میانگین سه‌ساله، نرمال‌سازی سرانه و نسبت‌های کارایی؛ همه با ردیابی اصالت در dashboard_data.json.",
  "Three analyses": "سه تحلیل",
  "VIF→OLS (HC3) on exports; distributed lag 0–5 on exports, plus the repaired first-difference pass with HAC errors; VIF→OLS (HC3) on GII with tautology exclusions and lag sensitivity.":
    "VIF و بعد OLS با HC3 روی صادرات؛ مدل وقفه ۰ تا ۵ روی صادرات به‌همراه گذر ترمیم‌شده تفاضلی با خطای HAC؛ و VIF و OLS با HC3 روی GII با حذف متغیرهای همان‌گو و آزمون حساسیت وقفه.",
  "Live cell audit ({n} cells):": "شمارش خانه‌های داده ({n} خانه):",
  "{n} observed": "{n} مشاهده واقعی",
  "{n} interpolated": "{n} درون‌یابی‌شده",
  "{n} extrapolated (edges)": "{n} برون‌یابی‌شده (سال‌های لبه)",
  "{n} missing (GII pre-publication)": "{n} خالی (پیش از انتشار GII)",
  "Known caveats carried from the source notes: Italy's raw 2015 non-resident patent spike (9,687) is a methodological outlier replaced by interpolation; Finland's 2024 non-resident count (59) may be a reporting artefact; 2024–25 journal/R&D tails are extrapolations, not observations.":
    "نکاتی که از یادداشت‌های منبع مانده است: جهش خام ثبت اختراع غیرمقیم ایتالیا در ۲۰۱۵ (۹٬۶۸۷) یک دورافتاده روش‌شناختی است و با درون‌یابی جایگزین شده؛ عدد ۲۰۲۴ فنلاند (۵۹) ممکن است خطای گزارش‌دهی باشد؛ و ارقام ۲۰۲۴–۲۰۲۵ مقالات و تحقیق و توسعه برون‌یابی‌اند، نه مشاهده.",
  "Method choices & exclusions": "انتخاب روش و متغیرهای حذف‌شده",
  "Why a log target?": "چرا هدف لگاریتمی؟",
  "Export levels span nearly two orders of magnitude across the sample. log(1 + exports) makes coefficients readable as approximate percentage effects and dampens scale-driven heteroskedasticity. Levels are kept as a robustness view, never the headline.":
    "سطح صادرات در این نمونه نزدیک دو مرتبه بزرگی تغییر می‌کند. log(1 + exports) ضرایب را تقریباً به درصد تغییر تبدیل می‌کند و ناهم‌واریانسی ناشی از مقیاس را کم می‌کند. سطوح را فقط برای مقایسه نگه داشته‌ایم، نه به‌عنوان نتیجه اصلی.",
  "Why VIF ≤ 5, one drop per iteration?": "چرا VIF ≤ ۵ و در هر گام فقط یک حذف؟",
  "Trending macro series are heavily collinear. Backward elimination removes exactly the worst offender per pass and refits, so the surviving set is stable and interpretable (all final VIFs ≤ 5). Dropping several at once would let numerical coincidence pick the winners.":
    "سری‌های کلانِ رونددار به‌شدت هم‌خط‌اند. حذف گام‌به‌گام در هر مرحله فقط بدترین متغیر را کنار می‌گذارد و مدل را دوباره برازش می‌کند؛ این‌طور مجموعه نهایی پایدار و قابل تفسیر می‌ماند (همه VIFهای نهایی ≤ ۵). اگر چند متغیر را یک‌جا حذف کنیم، تصادف عددی برنده‌ها را انتخاب می‌کند.",
  "Why HC3, and why per-country?": "چرا HC3 و چرا جدا برای هر کشور؟",
  "GFC and pandemic shocks change residual variance; Finland's residuals also fail normality (Omnibus p = 0.020). HC3 is authoritative wherever OLS disagrees. No pooling: Italy ≈ 59M people vs Finland ≈ 5.6M, and the innovation systems differ structurally — a pooled slope would average two different machines.":
    "شوک بحران مالی و کرونا واریانس باقیمانده‌ها را عوض می‌کند؛ باقیمانده‌های فنلاند آزمون نرمالیتی را هم رد می‌کنند (Omnibus p=۰٫۰۲۰). هرجا OLS و HC3 اختلاف دارند، ملاک HC3 است. داده‌ها را ادغام نمی‌کنیم: ایتالیا حدود ۵۹ میلیون نفر است و فنلاند ۵٫۶ میلیون، و ساختار دو نظام نوآوری فرق دارد؛ شیب مشترک، میانگین دو سازوکار متفاوت می‌شد.",
  "Why a DLM, and why the warning?": "چرا مدل وقفه و چرا هشدار؟",
  "Analysis 1 found no contemporaneous R&D association, so lags 0–5 are the natural follow-up. But all series are I(1): a levels DLM risks spurious fit, lag VIFs reach 66, and N shrinks to 17. The repaired pass — first differences, lags 0–2, break dummies and Newey–West errors — cleaned the mechanics but not the inference: joint R&D tests stay non-significant in 7 of 8 specifications.":
    "تحلیل ۱ هیچ رابطه‌ای در همان سال پیدا نکرد، پس وقفه‌های ۰ تا ۵ پیگیری طبیعی است. اما همه سری‌ها I(1) هستند: مدل وقفه روی سطوح خطر برازش کاذب دارد، VIF به ۶۶ می‌رسد و N به ۱۷ می‌رسد. گذر ترمیم‌شده — تفاضل مرتبه اول، وقفه‌های ۰ تا ۲، متغیر شکست و خطای نیوی–وست — آمار مدل را تمیز کرد اما نتیجه را نجات نداد: آزمون مشترک در هفت مشخصه از هشت مشخصه بی‌معنا ماند.",
  "Excluded from pools": "حذف‌شده از استخرها",
  Reason: "دلیل",
  Evidence: "شاهد",
  "Tautological: numerator is the export target itself. Early inclusion produced spurious significance and inflated R².":
    "همان‌گو: صورت این نسبت خودِ هدف صادرات است. در نسخه اولیه معناداری کاذب و R² متورم ساخت.",
  identity: "اتحاد ریاضی",
  "Algebraic: rd_pct_gdp × gdp_ppp_percapita. Generated a fake negative 'significant' coefficient in an earlier Finland run.":
    "جبری: rd_pct_gdp × gdp_ppp_percapita. در اجرای قبلی فنلاند یک ضریب منفیِ «معنادار» جعلی ساخت.",
  "Algebraic: patents_total ÷ population. Arbitrary drop-selection against its own numerator.":
    "جبری: patents_total ÷ population. حذفش در برابر صورت خودش کاملاً دلبخواه می‌شد.",
  "Weak prior: nearly flat within each country; collinear with patents and GDP pc; carries almost no signal for export movements.":
    "پیشین ضعیف: درون هر کشور تقریباً ثابت است، با ثبت اختراع و تولید سرانه هم‌خط است و برای توضیح نوسان صادرات تقریباً هیچ اطلاعی ندارد.",
  "flat series": "سری تقریباً ثابت",
  "Ingredients of the GII composite itself — regressing the index on them is partially circular.":
    "اجزای خود شاخص GII هستند؛ رگرسیون شاخص روی اجزایش تا حدی دور باطل است.",
  "composite pillars": "ارکان شاخص",
  "Limitations we state everywhere": "محدودیت‌هایی که همه‌جا تکرار می‌کنیم",
  "Reproducibility & stack": "تکرارپذیری و ابزارها",
  "Run it": "اجرا",
  Stack: "ابزارها",
  "Charts use Recharts — the library shadcn's chart theming targets — driven by CSS variables so light/dark themes and exports stay consistent. Chart data is bundled from":
    "نمودارها با Recharts ساخته شده‌اند — همان کتابخانه‌ای که پوسته نمودار shadcn برایش طراحی شده — و با متغیرهای CSS رنگ می‌گیرند تا پوسته روشن و تاریک و فایل‌های خروجی یکدست بمانند. داده نمودارها از",
  "; the AI analyst retrieves from the markdown knowledge base (VIF, DLM, GII, country analyses) and answers with source citations. Session memory lives server-side, keyed by a client-persisted UUID.":
    "بسته‌بندی شده است؛ تحلیلگر هوش مصنوعی از پایگاه دانش markdown (VIF، وقفه، GII و تحلیل‌های کشوری) بازیابی می‌کند و با ذکر منبع پاسخ می‌دهد. حافظه گفت‌وگو سمت سرور است و با شناسه‌ای که در مرورگر می‌ماند کلید می‌خورد.",

  // ——— ۴۰۴ ———
  "This indicator wandered off the chart": "این شاخص از نمودار بیرون افتاد",
  "The page you asked for doesn't exist. The overview has every indicator, analysis and the methodology.":
    "صفحه‌ای که دنبالش بودید وجود ندارد. در نمای کلی همه شاخص‌ها، تحلیل‌ها و روش‌شناسی را می‌بینید.",
  "Back to the overview": "بازگشت به نمای کلی",
};

export const FA_COUNTRIES: Record<Country, string> = {
  Italy: "ایتالیا",
  Finland: "فنلاند",
};

export const FA_FEATURES: Record<string, string> = {
  const: "عرض از مبدأ",
  rd_pct_gdp: "شدت تحقیق و توسعه (٪ تولید)",
  rd_pct_gdp_lag1: "شدت تحقیق و توسعه (t−1)",
  rd_pct_gdp_lag2: "شدت تحقیق و توسعه (t−2)",
  gdp_ppp_percapita: "تولید سرانه (PPP، دلار)",
  log_gdp_ppp_percapita: "لگاریتم تولید سرانه",
  patents_total: "کل ثبت اختراع",
  journal_articles: "مقالات علمی",
  gov_debt_pct_gdp: "بدهی دولت (٪ تولید)",
  gini_index: "ضریب جینی",
  hitech_pct_manufactured: "سهم های‌تک از صادرات ساخت",
  rd_lag0: "تحقیق و توسعه (t)",
  rd_lag1: "تحقیق و توسعه (t−1)",
  rd_lag2: "تحقیق و توسعه (t−2)",
  rd_lag3: "تحقیق و توسعه (t−3)",
  rd_lag4: "تحقیق و توسعه (t−4)",
  rd_lag5: "تحقیق و توسعه (t−5)",
  d_rd_lag0: "ΔR&D (t)",
  d_rd_lag1: "ΔR&D (t−1)",
  d_rd_lag2: "ΔR&D (t−2)",
  d_gdp_pc_1k: "Δتولید سرانه (هزار دلار)",
  d_export_lag1: "Δصادرات (t−1)",
  break_gfc_2008_2009: "شکست: بحران مالی ۲۰۰۸–۰۹",
  break_covid_2020_2021: "شکست: کرونا ۲۰۲۰–۲۱",
  break_italy_surge_2022_2024: "شکست: جهش ایتالیا ۲۰۲۲–۲۴",
  break_nokia_2009_2014: "شکست: نوکیا ۲۰۰۹–۱۴",
};

export const FA_EVENTS: Record<
  string,
  { label: string; short: string; description: string }
> = {
  gfc: {
    label: "بحران مالی جهانی",
    short: "بحران مالی",
    description:
      "بحران مالی به سقوط تجارت جهانی انجامید. صادرات های‌تک فنلاند در ۲۰۰۹ حدود ۴۸٪ ریخت.",
  },
  "nokia-decline": {
    label: "افول نوکیا و فروش به مایکروسافت",
    short: "نوکیا",
    description:
      "نوکیا که در ۲۰۰۷ حدود ۲۰٪ صادرات فنلاند را داشت فروپاشید و بخش موبایلش در ۲۰۱۳–۱۴ به مایکروسافت فروخته شد. صادرات های‌تک نصف شد و شدت تحقیق و توسعه از ۳٫۷٪ به ۲٫۷۵٪ رسید.",
  },
  eurozone: {
    label: "بحران بدهی منطقه یورو",
    short: "بحران یورو",
    description:
      "اسپرد اوراق ایتالیا جهش کرد و تولید افت کرد. نسبت تحقیق و توسعه به‌طور مکانیکی بالا رفت (چون تولید در مخرج است) در حالی که صادرات درجا می‌زد.",
  },
  covid: {
    label: "همه‌گیری کرونا",
    short: "کرونا",
    description:
      "تجارت جهانی مختل شد؛ هر دو کشور نوسان صادرات و افت GII را تجربه کردند.",
  },
  "italy-surge": {
    label: "جهش صادرات ایتالیا؛ بیش از ۵۵٪ در سه سال",
    short: "جهش ایتالیا",
    description:
      "نوسان یورو به دلار به‌اضافه رونق دفاعی و الکترونیک. صادرات های‌تک ایتالیا از ۴۵ به ۶۰ میلیارد دلار رسید.",
  },
  "gii-start-italy": {
    label: "نخستین انتشار GII برای ایتالیا",
    short: "آغاز GII",
    description: "داده شاخص جهانی نوآوری برای ایتالیا از ۲۰۱۱ شروع می‌شود.",
  },
  "gii-start-finland": {
    label: "نخستین انتشار GII برای فنلاند",
    short: "آغاز GII",
    description: "داده شاخص جهانی نوآوری برای فنلاند از ۲۰۱۳ شروع می‌شود.",
  },
};

export const FA_METRICS: Record<
  MetricKey,
  {
    label: string;
    short: string;
    unit: string;
    blurb: string;
    modelNotes: Record<Country, string>;
  }
> = {
  hitech_exports_usd: {
    label: "صادرات محصولات با فناوری بالا (دلار جاری)",
    short: "صادرات های‌تک",
    unit: "دلار جاری",
    blurb:
      "جایی که دانش به پول تبدیل می‌شود — و هدف رگرسیون در تحلیل‌های VIF و وقفه. جهش دیرهنگام ایتالیا و فروپاشی نوکیای فنلاند همین‌جا دیده می‌شود.",
    modelNotes: {
      Italy:
        "هدف تحلیل ۱ (مشخصه اصلی: لگاریتم) و تحلیل ۲. در مدل لگاریتمی R²=۰٫۹۳۳ و فقط تولید سرانه معنادار است. جهش بیش از ۵۵٪ در ۲۰۲۲–۲۴ یک شکست ساختاری علامت‌خورده است؛ در گذر تفاضلی هم همین متغیر شکست معنادار می‌ماند، نه وقفه‌های تحقیق و توسعه.",
      Finland:
        "هدف تحلیل‌های ۱ و ۲. در مدل لگاریتمی R²=۰٫۸۷۱؛ سقوط ۴۸٪ در ۲۰۰۹ همان شکست ساختاری است که ضریب شرطی تولید را منفی می‌کند. در گذر تفاضلی، تنها آزمون مشترک معنادار (AR1 روی داده واقعی) شکننده است و با وارد کردن همه داده‌ها از بین می‌رود.",
    },
  },
  patents_residents: {
    label: "اظهارنامه ثبت اختراع مقیمان",
    short: "ثبت اختراع مقیمان",
    unit: "اظهارنامه",
    blurb:
      "خروجی اختراع داخلی. دو دهه بی‌رشد در ایتالیا؛ نوسانی به شکل سرنوشت نوکیا در فنلاند.",
    modelNotes: {
      Italy:
        "از طریق patents_total (مقیم و غیرمقیم) وارد مدل می‌شود: در VIF ماند اما معنادار نشد (p=۰٫۱۶۴ با HC3).",
      Finland:
        "از طریق patents_total: مهم‌ترین پیش‌بین خروجی — به ازای هر ثبت اختراع ۰٫۰۸۷٪ صادرات بیشتر (p=۰٫۰۱۱ با HC3)، یعنی حدود ۸٫۷٪ به ازای ۱۰۰ ثبت.",
    },
  },
  patents_nonresidents: {
    label: "اظهارنامه ثبت اختراع غیرمقیمان",
    short: "ثبت اختراع غیرمقیم",
    unit: "اظهارنامه",
    blurb:
      "اظهارنامه خارجی‌ها در دفتر ملی؛ اقلیتی کوچک و باثبات در ایتالیا و سری‌ای رو به محو در فنلاند.",
    modelNotes: {
      Italy:
        "برای مدل‌سازی در patents_total ادغام شد. جهش خام ۲۰۱۵ (۹٬۶۸۷) دورافتاده روش‌شناختی است و اینجا با درون‌یابی جایگزین شده.",
      Finland:
        "در patents_total ادغام شد. عدد ۲۰۲۴ (۵۹) احتمالاً خطای گزارش‌دهی است و ۲۰۲۵ برون‌یابی شده.",
    },
  },
  journal_articles: {
    label: "مقالات علمی و فنی",
    short: "مقالات علمی",
    unit: "مقاله",
    blurb:
      "پایه علمی. قوی‌ترین شاخص ایتالیا با ۷۸٪ رشد؛ در فنلاند برتری‌ای اشباع‌شده، حدود دو برابر ایتالیا به‌ازای جمعیت.",
    modelNotes: {
      Italy:
        "نخستین حذف VIF (VIF=۶۱٫۷؛ هم‌خط با بلوک رونددار). در مدل GII هم به‌عنوان جزء همان‌گوی شاخص کنار گذاشته شد.",
      Finland:
        "نخستین حذف VIF (VIF=۲۲٫۶) و حذف از مدل GII به همان دلیل. پایه علمی هرگز فرو نریخت؛ حلقه تبدیل دانش فرو ریخت.",
    },
  },
  hitech_pct_manufactured: {
    label: "سهم های‌تک از صادرات تولید",
    short: "سهم های‌تک",
    unit: "٪ صادرات ساخت",
    blurb:
      "سنجه ترکیب صادرات: نویز قیمت را کنار می‌زند. از مدل‌های صادرات حذف شد چون اتحاد ریاضی با هدف است.",
    modelNotes: {
      Italy:
        "هرگز پیش‌بین صادرات نیست، چون صورتش خود هدف است. در مدل GII با پرچم همان‌گویی جزئی ماند: ۰٫۲۳− واحد به ازای هر واحد درصد، بی‌معنا (p=۰٫۵۰).",
      Finland:
        "همان حذف. در مدل GII: ۰٫۲۵− واحد به ازای هر واحد درصد، بی‌معنا (p=۰٫۷۹). خودِ سری سهم، فروپاشی واقعی ترکیب صادرات را تأیید می‌کند: از حدود ۲۲٪ به ۹٪.",
    },
  },
  rd_pct_gdp: {
    label: "هزینه تحقیق و توسعه (٪ تولید ناخالص داخلی)",
    short: "شدت تحقیق و توسعه",
    unit: "٪ تولید",
    blurb:
      "ورودی اصلی نوآوری و همان متغیری که کل پروژه دنبال اثرش می‌گردد: در همان سال، با وقفه، یا هیچ.",
    modelNotes: {
      Italy:
        "VIF: حذف شد (هم‌خط با تولید سرانه). مدل وقفه روی سطوح: فقط در آستانه ۱۰٪. گذر تفاضلی با HAC: آزمون مشترک p=۰٫۵۹ در حالت پایه و ۰٫۷۸ با AR(1) — هیچ وقفه‌ای معنادار نیست. GII: ماند ولی بی‌معنا.",
      Finland:
        "VIF: ماند اما ضریبش عملاً صفر است (p=۰٫۸۹). گذر تفاضلی: پایه p=۰٫۴۳؛ AR(1) روی داده واقعی p=۰٫۰۰۹ اما شکننده (خودهمبستگی، ΔR&D نامانا، ۶ درجه آزادی) و با همه داده‌ها p=۰٫۴۴. GII: بی‌معنا.",
    },
  },
  gii_score: {
    label: "شاخص جهانی نوآوری (امتیاز)",
    short: "امتیاز GII",
    unit: "امتیاز ۰ تا ۱۰۰",
    blurb:
      "حکم نهایی شاخص ترکیبی. ایتالیا ورودی کم را نسبتاً خوب تبدیل می‌کند؛ فنلاند ورودی عالی دارد و خروجی متوسط.",
    modelNotes: {
      Italy:
        "هدف تحلیل ۳. N=۱۵ (۲۰۱۱ تا ۲۰۲۵)، R²=۰٫۳۰ و R² تعدیل‌شده ۰٫۰۸−؛ هیچ ضریبی معنادار نیست. علامت وقفه‌ها می‌چرخد: ۱۱٫۴+ ← ۸٫۸− ← ۱۶٫۳−.",
      Finland:
        "هدف تحلیل ۳. N=۱۳ (۲۰۱۳ تا ۲۰۲۵)، R²=۰٫۳۰ و R² تعدیل‌شده ۰٫۲۱−؛ هیچ‌چیز معنادار نیست. ضرایب وقفه ۰٫۶۷ ← ۱٫۴۰ ← ۱٫۸۶ بالا می‌روند اما همه p ≥ ۰٫۶۲.",
    },
  },
  gdp_ppp_percapita: {
    label: "تولید ناخالص داخلی سرانه (PPP، دلار بین‌المللی جاری)",
    short: "تولید سرانه",
    unit: "دلار PPP",
    blurb:
      "سطح توسعه؛ قوی‌ترین و پایدارترین همبسته صادرات در مدل‌های VIF، با چرخش علامت بین دو کشور که خودش یک سرنخ است.",
    modelNotes: {
      Italy:
        "در مدل لگاریتمی VIF: به ازای هر ۱۰۰۰ دلار درآمد بیشتر، ۲٫۷٪ صادرات بیشتر (p<۰٫۰۰۱ با HC3) — تنها پیش‌بین معنادار. متغیر کنترل مدل وقفه هم هست (در گذر تفاضلی: Δتولید سرانه).",
      Finland:
        "در مدل لگاریتمی VIF: ۱٫۷٪ کمتر به ازای هر ۱۰۰۰ دلار (p<۰٫۰۰۱). این اثر چرخه‌ای است که پس از کنترل ثبت اختراع و تحقیق و توسعه باقی می‌ماند، نه اینکه «درآمد صادرات را کم می‌کند».",
    },
  },
  gov_debt_pct_gdp: {
    label: "بدهی ناخالص دولت (٪ تولید)",
    short: "بدهی دولت",
    unit: "٪ تولید",
    blurb:
      "فضای مالی تحقیق و توسعه عمومی. در ایتالیا یک محدودیت جدی و در فنلاند فضایی که دارد تنگ می‌شود.",
    modelNotes: {
      Italy:
        "VIF: ماند، ضریب منفی اما با HC3 بی‌معنا (p=۰٫۲۱۸؛ با خطای ساده معنادار بود — نمونه‌ای از اهمیت خطای مقاوم). GII: بی‌معنا.",
      Finland:
        "VIF: حذف شد (VIF=۱۳٫۴ پس از حذف اول). GII: ماند ولی بی‌معنا (p=۰٫۶۹). مسئله مسیر بدهی است، نه سطح فعلی آن.",
    },
  },
  gini_index: {
    label: "ضریب جینی (نابرابری درآمد)",
    short: "ضریب جینی",
    unit: "۰ تا ۱۰۰",
    blurb:
      "ظرفیت پخش‌شدن نوآوری. شکاف شمال و جنوب ایتالیا ترمز جذب است؛ برابری فنلاند ورودی می‌سازد اما آن را به محصول تبدیل نمی‌کند.",
    modelNotes: {
      Italy:
        "VIF: ماند ولی بی‌معنا (p=۰٫۴۶۳). GII: بی‌معنا. سازوکار اصلی فضایی است (ظرفیت جذب شمال و جنوب)، نه یک اهرم خطی ملی.",
      Finland:
        "VIF: ضریب مثبت و «معنادار» (p<۰٫۰۰۱) که صریحاً به‌عنوان اثر روند مشترک در دامنه ۲۶٫۸ تا ۲۸٫۳ پرچم خورده است. آن را توصیه سیاستی نخوانید.",
    },
  },
  population: {
    label: "جمعیت (کل)",
    short: "جمعیت",
    unit: "نفر",
    blurb:
      "مخرجی که مقایسه ایتالیا و فنلاند را منصفانه می‌کند. عمداً از استخر رگرسیون کنار گذاشته شد.",
    modelNotes: {
      Italy:
        "از استخر VIF حذف شد: درون کشور تقریباً ثابت، هم‌خط و کم‌اطلاع. همه نماهای سرانه داشبورد را همین متغیر می‌سازد.",
      Finland:
        "همان حذف و همان نقش. فنلاند حدود ۵٫۶ میلیون نفر است و ایتالیا ۵۸٫۹ میلیون؛ اختلاف مقیاس ده‌برابری که نماهای سرانه خنثی می‌کنند.",
    },
  },
};

export const FA_TAKES: Record<
  MetricKey,
  Record<
    Country,
    { verdict: string; paragraphs: string[]; statLabels: string[] }
  >
> = {
  patents_residents: {
    Italy: {
      verdict: "دو دهه درجا زدن",
      paragraphs: [
        "ثبت اختراع مقیمان بیست سال است تقریباً ثابت مانده: ۹٬۲۵۵ در ۲۰۰۷، کمینه ۸٬۳۰۷ در بحران بدهی ۲۰۱۳ و ۸٬۴۷۸ در ۲۰۲۳؛ یعنی حدود ۸٪ کمتر. رکورد سری در سال‌های کرونا ثبت شد (۱۰٬۰۶۱ و ۱۰٬۲۸۱)، هم‌راستا با شتاب نوآوری پزشکی و پول عمومی در کل اروپا.",
        "علامت ۲۰۲۴ مهم است: اظهارنامه‌های ایتالیا در EPO با ۴٫۵٪ کاهش به ۴٬۸۵۳ رسید؛ نخستین افت واقعی در یک دهه. این بیشتر کندی تأمین مالی و سرمایه‌گذاری است تا فروپاشی مخصوص ایتالیا. از نظر ساختاری هم بنگاه‌ها بیشتر از مسیر EPO حمایت می‌گیرند، پس سری ملی مقیمان خروجی اختراع را کمتر از واقع نشان می‌دهد. ایتالیا حدود یک‌پنجم آلمان در EPO اظهارنامه می‌دهد: نزدیک ۳٬۱۰۰ در سال برابر ۱۶٬۸۰۰ آلمان و ۸٬۱۰۰ فرانسه. شکاف، شکافِ مقیاس در بخشی است که به تجاری‌سازی نزدیک است، نه خشک‌شدن خلاقیت.",
      ],
      statLabels: [
        "۲۰۰۷ ← ۲۰۲۳",
        "رکورد سری (۲۰۲۱)",
        "EPO در ۲۰۲۴",
        "نسبت به آلمان",
      ],
    },
    Finland: {
      verdict: "نوسان به شکل نوکیا",
      paragraphs: [
        "ثبت اختراع فنلاند دقیقاً به این دلیل نوسانی است که متمرکز بود: ۲٬۰۱۱ در ۲۰۰۴ به ۱٬۲۶۰ در ۲۰۱۶ (۳۷٪ کمتر) و بعد بازگشتی ناهموار به ۱٬۷۷۰ در ۲۰۲۴. زمان‌بندی با یک تأخیر، مسیر نوکیا را دنبال می‌کند؛ نوکیا در اوج ۴۳٪ اظهارنامه‌های EPO فنلاند را داشت و در ۲۰۱۱ هنوز ۲۷٪. صندوق بین‌المللی پول هم ثبت کرد که گرنت‌ها از ۲۰۰۷ کوچک شدند و از روند اروپا فاصله گرفتند.",
        "پس از ۲۰۱۳ تمرکز شکست: ثبت کمتر به‌ازای هر بنگاه، اما پخش‌شده میان بنگاه‌های بیشتر؛ تنوع بیشتر بدون یک مولد بزرگ تازه. جهش ۲۰۲۵ چشمگیر است — اظهارنامه‌های EPO با ۴۴٪ رشد به ۳٬۴۵۷ رسید، بزرگ‌ترین رشد میان اعضا — اما باید محتاط خواندش: نوکیا به‌تنهایی نزدیک دوسوم اظهارنامه‌های فنلاند را ثبت کرد. ورود IQM Quantum Computers به ده متقاضی برتر تنوع در حاشیه است؛ کل همچنان به نوکیا وابسته است.",
      ],
      statLabels: [
        "۲۰۰۴ ← ۲۰۱۶",
        "مقیمان ۲۰۲۴",
        "EPO در ۲۰۲۵",
        "سهم نوکیا از ۲۰۲۵",
      ],
    },
  },
  patents_nonresidents: {
    Italy: {
      verdict: "پایه باریک اظهارنامه خارجی",
      paragraphs: [
        "اظهارنامه غیرمقیم‌ها در تمام دوره در بازه باریک ۷۸۰ تا ۱٬۲۰۰ مانده، با کمی رشد در سال‌های اخیر (۱٬۱۴۵ در ۲۰۲۳ و ۱٬۱۸۸ در ۲۰۲۴) حتی وقتی مقیمان افت کردند. متقاضیان خارجی اقلیتی کوچک و باثبات‌اند و سهم مقیمان حدود ۸۸ تا ۹۳٪ می‌ماند.",
        "یک نکته درباره داده: خوراک خام بانک جهانی برای ۲۰۱۵ عدد ۹٬۶۸۷ را نشان می‌دهد که تحلیل آن را خطای روش‌شناختی می‌داند، نه جهش واقعی. سری پردازش‌شده اینجا آن را با درون‌یابی (۸۷۷) جایگزین کرده و نقطه روی نمودار برآوردی علامت خورده است.",
      ],
      statLabels: ["بازه معمول", "دورافتاده خام ۲۰۱۵", "۲۰۲۴", "سهم مقیمان"],
    },
    Finland: {
      verdict: "سری خارجی رو به محو",
      paragraphs: [
        "اظهارنامه خارجی‌ها در دفتر فنلاند از ۲۰۹ در ۲۰۰۴ به ۵۹ در ۲۰۲۴–۲۵ رسید. سهم مقیمان حالا حدود ۹۷٪ است؛ تصویر آینه‌ای نظامی که خط لوله ثبت اختراعش دست بنگاه‌های داخلی است، بیش از همه نوکیا.",
        "تحلیل صریح هشدار می‌دهد که عدد بسیار پایین ۲۰۲۴ ممکن است مشکل گزارش‌دهی یا روش‌شناسی باشد، نه فروپاشی واقعی اظهارنامه خارجی. انتهای این سری را موقت بخوانید؛ عدد ۲۰۲۵ هم carried-forward و برون‌یابی است.",
      ],
      statLabels: ["۲۰۰۴ ← ۲۰۲۴", "سهم مقیمان", "احتیاط ۲۰۲۴", "۲۰۲۵"],
    },
  },
  journal_articles: {
    Italy: {
      verdict: "قوی‌ترین شاخص",
      paragraphs: [
        "تولید علمی نقطه قوت بی‌ابهام ایتالیاست: ۴۴٬۳۲۴ مقاله در ۲۰۰۴ به ۸۲٬۷۷۱ در ۲۰۲۳، یعنی ۷۸٪ رشد، با اوج ۸۵٬۷۰۰ در ۲۰۲۱. سه فاز دارد: رشد سریع تا ۲۰۱۳، تختی ۲۰۱۴ تا ۲۰۱۹ زیر فشار بحران بدهی و کاهش بودجه دانشگاه، و بعد رشد کرونایی و کمی عقب‌نشینی.",
        "کیفیت هم پشت حجم است: دوم اروپا از نظر تعداد انتشار پس از آلمان و حدود ۳٪ از پراستنادترین مقالات جهان. پارادوکس همین‌جاست؛ خود وزارت دانشگاه و تحقیق می‌پذیرد که تولید علمی بالا بدون ثبت اختراع و بازده اقتصادی متناسب مانده است. این روشن‌ترین نشانه محل شکست نظام است: نه در تولید دانش، بلکه در تبدیل آن.",
      ],
      statLabels: [
        "۲۰۰۴ ← ۲۰۲۳",
        "اوج (۲۰۲۱)",
        "سهم پراستناد جهان",
        "رتبه حجم در اروپا",
      ],
    },
    Finland: {
      verdict: "برتری اشباع‌شده",
      paragraphs: [
        "۲۸٪ رشد در دو دهه (۸٬۷۷۵ به ۱۱٬۵۴۳ در ۲۰۲۲)؛ کمتر از نصف رشد ایتالیا، اما به دلیل معکوس. فنلاند دوره را با نظام انتشار بالغی شروع کرد که نزدیک ظرفیت کامل کار می‌کرد. ایتالیا از پایه پایین‌تر عقب‌ماندگی را جبران می‌کرد و فنلاند مرز را نگه می‌داشت.",
        "تفاوت سطح تعیین‌کننده است: حدود ۱٬۳۰۰ تا ۱٬۵۰۰ مقاله به‌ازای هر میلیون نفر، نزدیک دو برابر ایتالیا و رتبه ششم جهان در ۲۰۲۳، با سهم بالای مقالات ۱۰٪ پراستناد و همکاری بین‌المللی فشرده. پایه دانشگاهی با نوکیا فرو نریخت. برای همین شکاف ورودی و خروجی GII مسئله تجاری‌سازی است، نه کیفیت علم.",
      ],
      statLabels: [
        "۲۰۰۴ ← ۲۰۲۲",
        "سرانه نسبت به ایتالیا",
        "رتبه سرانه (۲۰۲۳)",
        "نقش در نظام",
      ],
    },
  },
  rd_pct_gdp: {
    Italy: {
      verdict: "رشد آرام، سطح ساختاراً پایین",
      paragraphs: [
        "شدت تحقیق و توسعه از ۱٫۰۵٪ به حدود ۱٫۳۹٪ تولید رسید؛ ۳۲٪ رشد نسبی در بیست سال، با بیشترین شتاب در ۲۰۱۰ تا ۲۰۲۰ زیر Horizon 2020. افت ظاهری پس از کرونا اثر مخرج است: تولید سریع‌تر از هزینه تحقیق و توسعه رشد کرد. ایتالیا همچنان خیلی پایین‌تر از میانگین اتحادیه اروپا (۲٫۱۴٪) و هدف ۳٪ است؛ در دهه گذشته نسبت GERD به تولید فقط ۰٫۰۴ واحد درصد بالا رفت.",
        "مسئله ساختاری، تحقیق و توسعه بنگاه‌هاست: ۰٫۷۶٪ تولید در برابر میانگین ۱٫۴۹٪ اتحادیه، آن هم با ۷۳٫۱٪ تمرکز در بنگاه‌های بزرگ. فقط یک بنگاه کوچک از هر ده مورد هزینه تحقیق و توسعه گزارش می‌دهد و همین سهم بین ۲۰۲۰ و ۲۰۲۴ یازده درصد کم شد. بار روی دوش دانشگاه و دولت است؛ دقیقاً برای همین تعداد مقاله بالا می‌رود ولی ثبت اختراع دنبالش نمی‌آید.",
      ],
      statLabels: [
        "شدت در ۲۰۲۵",
        "تحقیق و توسعه بنگاه‌ها",
        "سهم بنگاه بزرگ",
        "میانگین اتحادیه",
      ],
    },
    Finland: {
      verdict: "بالا، اما ساختاراً زخمی",
      paragraphs: [
        "فنلاند با ۳٫۱۹٪ تولید در ۲۰۲۵ بیش از دو برابر ایتالیا هزینه می‌کند و رتبه نهم جهان را دارد؛ اما این عدد یک تعدیل خشن را پنهان می‌کند. تحقیق و توسعه در ۲۰۰۹ به اوج ۳٫۷۳٪ رسید و تا ۲۰۱۶ به ۲٫۷۵٪ سقوط کرد؛ نزدیک یک واحد کامل درصد تولید در هفت سال. نوکیا در ۲۰۰۸ سی‌وهفت درصد تحقیق و توسعه ناخالص داخلی و در اوج نزدیک نیمی از تحقیق و توسعه بنگاه‌ها بود؛ پس از ۲۰۰۹ تحقیق و توسعه بنگاه‌ها حدود ۳۰٪ کوچک شد و پول نوآوری مشارکتی هم سریع برداشته شد.",
        "بازگشت واقعی است اما ناقص و متنوع‌تر: بین ۲۰۰۹ و ۲۰۱۶ تحقیق و توسعه دارو ۳۱٪ و ICT ۵۴٪ رشد کرد، حتی وقتی الکترونیک فرو می‌ریخت. با این حال تحقیق و توسعه بنگاه و دولت هنوز حدود ۲۰٪ و ۲۸٪ زیر سطح ۲۰۰۹ است. نسبت بالا تا حدی با پول دولت و بخش خصوصی کوچک‌تر و متنوع‌تر نگه داشته می‌شود، نه با برگشت پایه شرکتی پیش از ۲۰۱۳.",
      ],
      statLabels: [
        "شدت در ۲۰۲۵",
        "۲۰۰۹ ← ۲۰۱۶",
        "سهم نوکیا از GERD ۲۰۰۸",
        "بنگاه‌ها نسبت به ۲۰۰۹",
      ],
    },
  },
  hitech_exports_usd: {
    Italy: {
      verdict: "جهشی دیرهنگام و باریک",
      paragraphs: [
        "اول توقف، بعد ثبات، بعد شتاب: ۲۷٫۸ میلیارد دلار در ۲۰۰۷، افت بحران بدهی، بازگشت آرام به ۳۲٫۹ میلیارد تا ۲۰۱۴ و بعد جهش از ۳۲٫۹ در ۲۰۲۰ به ۵۲٫۲ میلیارد در ۲۰۲۳؛ ۵۳٪ در سه سال و رسیدن به ۶۰٫۲ میلیارد در ۲۰۲۴. سهم های‌تک از صادرات ساخت هم از ۶٫۷٪ به ۱۲٫۳٪ رفت و نشان می‌دهد ماجرا فقط قیمت نیست، ترکیب صادرات واقعاً عوض شده است.",
        "دو موتور دارد: دارو و تجهیزات پزشکی، که مزیت دیرینه ایتالیاست و تقاضای کرونا و بازگشت تولید به داخل تقویتش کرد؛ و تجاری‌سازی دیرهنگام اختراع‌های ۲۰۱۰ تا ۲۰۱۵. فاصله هفت تا دوازده ساله اختراع تا درآمد را زیرساخت ضعیف تبدیل دانش در ایتالیا کش می‌دهد. جهش واقعی است اما شکننده: در چند بخش متمرکز است و به چرخه سرمایه‌گذاری قبلی تکیه دارد، نه به خط لوله‌ای که پیوسته پر شود.",
      ],
      statLabels: [
        "۲۰۲۴",
        "۲۰۲۰ ← ۲۰۲۳",
        "فاصله تا تجاری‌سازی",
        "سهم ساخت ۲۰۲۴",
      ],
    },
    Finland: {
      verdict: "فروپاشی ۷۲ درصدی",
      paragraphs: [
        "شوک نوکیا اینجا از همه‌جا واضح‌تر است: ۱۶٫۹ میلیارد دلار در ۲۰۰۸ به ۴٫۷ میلیارد در ۲۰۱۳؛ ۷۲٪ افت در پنج سال. گوشی موبایل به‌تنهایی از ۱۳٪ صادرات کالای فنلاند در ۲۰۰۰ به ۱٪ در ۲۰۱۳ رسید. کمیسیون اروپا برآورد کرد فروپاشی گوشی حدود نیمی از کل زیان سهم بازار صادرات فنلاند را توضیح می‌دهد؛ نوکیا مستقیماً ۳ تا ۴٪ تولید، بیش از ۲۰٪ صادرات و حدود ۲۳٪ مالیات شرکتی را می‌ساخت.",
        "بازگشت ناقص است: ۵٫۳ میلیارد در ۲۰۲۳ و حدود ۴٫۹ میلیارد در ۲۰۲۴–۲۵، با ترکیبی که به دارو، ICT و فناوری دفاعی و دوکاربردی چرخیده. هیچ‌کدام به مقیاس دوران گوشی نرسیده است. سری همان تشخیص ملی را تأیید می‌کند: فنلاند از نوکیا فاصله گرفت بدون اینکه مقیاسش را جایگزین کند. در مدل‌های VIF هم سقوط ۲۰۰۹ همین هدف (۴۸٪ در یک سال) شکستی است که ضریب شرطی تولید فنلاند را منفی می‌کند.",
      ],
      statLabels: [
        "۲۰۰۸ ← ۲۰۱۳",
        "۲۰۲۵",
        "گوشی از صادرات کالا",
        "سهم نوکیا از صادرات",
      ],
    },
  },
  hitech_pct_manufactured: {
    Italy: {
      verdict: "ترکیب صادرات بالاخره تکان خورد",
      paragraphs: [
        "سهم محصولات های‌تک از صادرات ساخت از ۶٫۷٪ در ۲۰۰۷ به ۱۰٫۱٪ در ۲۰۲۳ و ۱۲٫۳٪ در ۲۰۲۴ رسید. چون این نسبت نویز قیمت و نرخ ارز را می‌گیرد، تأیید می‌کند جهش ۲۰۲۰ تا ۲۰۲۴ یک جابه‌جایی واقعی به سمت بخش‌های های‌تک است: دارو، تجهیزات پزشکی، دفاع و ساخت پیشرفته.",
        "نکته مدل‌سازی: این متغیر عمداً از رگرسیون‌های صادرات کنار گذاشته شد. صورتش خود هدف است (صادرات های‌تک تقسیم بر صادرات ساخت)، پس رگرسیون صادرات روی آن اتحاد ریاضی است. نسخه اولیه آن را نگه داشت و ضرایب «معنادار» کاذب ساخت؛ استخر بازنگری‌شده VIF هرگز از آن استفاده نمی‌کند.",
      ],
      statLabels: [
        "۲۰۰۷ ← ۲۰۲۴",
        "۲۰۲۴",
        "نقش در مدل صادرات",
        "نقش در مدل GII",
      ],
    },
    Finland: {
      verdict: "از بیش از ۲۰٪ به حدود ۹٪",
      paragraphs: [
        "سری سهم، داستان فروپاشی را به‌صورت واقعی می‌گوید: حدود ۲۲٪ صادرات ساخت در میانه دهه ۲۰۰۰ به ۹٫۰٪ در ۲۰۱۳ و بعد تثبیت حول ۹ تا ۱۰٪. سقوط دلار اسمی تا حدی قیمت بود؛ این نسبت نشان می‌دهد ترکیب صادرات واقعاً از ساختار ۲۰٪+ دوران نوکیا فرو ریخت.",
        "یک دهه بعد سهم برنگشته است. سبد صادرات فنلاند متنوع شد — دارو، ICT، دفاع و دوکاربردی — اما هیچ‌کدام تمرکز ارزش های‌تک دوران گوشی را بازتولید نمی‌کند. مثل ایتالیا، این متغیر به‌عنوان همان‌گو از مدل صادرات حذف شد و فقط با پرچم صریح وارد مدل GII می‌شود.",
      ],
      statLabels: [
        "میانه ۲۰۰۰ ← ۲۰۲۵",
        "کمینه (۲۰۱۳)",
        "بازه پس از ۲۰۱۶",
        "نقش در مدل صادرات",
      ],
    },
  },
  gini_index: {
    Italy: {
      verdict: "نابرابری به‌عنوان ترمز پخش نوآوری",
      paragraphs: [
        "به‌طور چشمگیری باثبات است: ۳۴٫۳ در ۲۰۰۴ و ۳۳٫۷ در ۲۰۲۵. اما همین ثبات در سطح بالا سه فاز را می‌پوشاند: افزایش در سال‌های بحران و ریاضت (۲۰۰۷ تا ۲۰۱۲)، اوج نابرابری و شکاف شمال و جنوب (۲۰۱۳ تا ۲۰۱۷)، و بهبودی شکننده (۲۰۱۸ تا ۲۰۲۲) با حمایت‌های کرونایی که با برداشتنشان برگشت.",
        "پیوند با نوآوری غیرمستقیم اما قوی است: تحقیق و توسعه، ثبت اختراع و نوآوری باکیفیت به‌شدت در مرکز و شمال متمرکز است. بانک ایتالیا هم می‌گوید نوآوری «بیش از پیش در سلطه بنگاه‌های مستقر» است و اوج کیفیت در مرکز و شمال است. ظرفیت جذب ناهموار توزیع شده، پس دوبرابرشدن صادرات های‌تک جینی را تکان نداد؛ منافع منطقه‌ای و بخشی متمرکز ماند. بدون ظرفیت جذب در جنوب، رشد کل تحقیق و توسعه شکاف نوآوری را پهن‌تر می‌کند، نه باریک‌تر.",
      ],
      statLabels: ["۲۰۲۵", "دامنه ۲۲ ساله", "الگوی فضایی", "نتیجه مدل VIF"],
    },
    Finland: {
      verdict: "پایه فراگیر، قله نازک",
      paragraphs: [
        "یکی از پایین‌ترین ضرایب جینی جهان، در بازه باریک ۲۶٫۸ تا ۲۸٫۳. همراه با اعتماد بالا و نهادهای قوی، نابرابری پایین از ورودی‌های نوآوری پشتیبانی می‌کند: آموزش، تحقیق پایه، ثبات اجتماعی و توسعه منطقه‌ای نسبتاً یکنواخت.",
        "اما نابرابری پایین شرط لازم است، نه سازوکار تبدیل. نظام فنلاند در پایه فراگیر و در قله نازک است: افراد بسیار تحصیل‌کرده و علم قوی تولید می‌کند ولی در ساختن تجاری‌سازهای بزرگ تحقیق‌وتوسعه‌محور می‌ماند. نامتقارنی GII — ورودی ۵ و خروجی ۱۰ — بیان عددی همین است. یک احتیاط: ضریب مثبت و «معنادار» جینی در مدل صادرات VIF اثر روند مشترک در دامنه‌ای ±۱٫۵ واحدی است، نه اهرم سیاست.",
      ],
      statLabels: [
        "۲۰۲۵",
        "دامنه ۲۲ ساله",
        "رتبه ورودی / خروجی GII",
        "ضریب VIF",
      ],
    },
  },
  gdp_ppp_percapita: {
    Italy: {
      verdict: "رشد بدون سود نوآوری",
      paragraphs: [
        "تقریباً دوبرابر: ۲۹٬۵۸۱ دلار در ۲۰۰۴ به ۶۲٬۸۰۳ دلار در ۲۰۲۵. اما مسیر سه تکه است: رشد واقعی بیش از ۲۰٪ پیش از بحران، هفت سال توقف حول ۳۴ تا ۳۷ هزار دلار (۲۰۰۹ تا ۲۰۱۵)، و جهشی نزدیک ۵۰٪ پس از ۲۰۱۶ که بخش مهمی‌اش تورم است نه بهره‌وری. جهش صادرات های‌تک ۲۰۲۱ تا ۲۰۲۳ کمک کرد، اما GII و ثبت اختراع به همان نسبت بهتر نشدند.",
        "نکته گویا اینکه هزینه تحقیق و توسعه در همان سال‌های توقف به رشد ادامه داد؛ تحقیق عمومی نسبتاً از چرخه کسب‌وکار عایق است، در حالی که سرمایه‌گذاری نوآوری خصوصی هم‌چرخه و مقید است. در مدل لگاریتمی VIF، تولید سرانه تنها پیش‌بین معنادار ایتالیاست: به ازای هر ۱۰۰۰ دلار درآمد PPP بیشتر، ۲٫۷٪ صادرات های‌تک بیشتر (p<۰٫۰۰۱ با HC3). سطح توسعه همبستگی را حمل می‌کند، نه ورودی نوآوری.",
      ],
      statLabels: ["۲۰۰۴ ← ۲۰۲۵", "دوره توقف", "اثر در VIF", "معناداری"],
    },
    Finland: {
      verdict: "یک دهه ازدست‌رفته، بعد بازگشت",
      paragraphs: [
        "۳۱٬۱۹۵ دلار در ۲۰۰۴ به ۶۵٬۸۸۵ دلار در ۲۰۲۵، با توقفی کش‌دار در میانه به‌خاطر نوکیا: ۳۷٬۹۸۸ دلار در ۲۰۰۹ و فقط ۴۲٬۲۵۸ دلار در ۲۰۱۵؛ به‌زحمت ۱۱٪ در شش سال. شتاب پس از ۲۰۱۶ بازتاب تنوع، خدمات و بزرگ‌شدن استارتاپ‌ها است — به‌اضافه تورم — نه موتور احیاشده تحقیق و توسعه شرکتی. شدت تحقیق و توسعه وقتی درآمد راکد بود افت کرد و وقتی درآمد شتاب گرفت فقط بخشی از آن برگشت.",
        "در مدل لگاریتمی VIF ضریب شرطی تولید فنلاند منفی است: به ازای هر ۱۰۰۰ دلار، ۱٫۷٪ صادرات کمتر (p<۰٫۰۰۱). این «درآمد صادرات را کم می‌کند» نیست؛ با کنترل ثبت اختراع و تحقیق و توسعه، واریانس باقی‌مانده تولید چرخه کسب‌وکار را می‌گیرد، بیش از همه ۲۰۰۹ که صادرات ۴۸٪ ریخت ولی درآمد PPP بالا می‌رفت. رابطه بدون کنترل مثبت است؛ چرخش علامت اثر شکست ساختاری است و در سراسر تحلیل همین‌طور پرچم خورده.",
      ],
      statLabels: ["۲۰۰۴ ← ۲۰۲۵", "۲۰۰۹ ← ۲۰۱۵", "اثر شرطی در VIF", "خوانش"],
    },
  },
  gov_debt_pct_gdp: {
    Italy: {
      verdict: "محدودیت مالی جدی",
      paragraphs: [
        "در تمام دوره بالای ۱۰۰٪ تولید است؛ دومین رقم بالای منطقه یورو پس از یونان. سه فاز دارد: رشد سریع از ۱۰۳٫۵٪ در ۲۰۰۷ به ۱۳۴٫۸٪ در ۲۰۱۴، فلات ریاضتی حول ۱۳۴٪، و جهش کرونایی به ۱۵۴٫۴٪ در ۲۰۲۰ که بزرگ‌ترین افزایش یک‌ساله تاریخ ایتالیاست. افت به حدود ۱۳۴٪ تا ۲۰۲۳ عمدتاً اثر تورم است: تولید اسمی رشد کرد، بار واقعی کوچک نشد.",
        "پیامدش برای نوآوری مستقیم است: خدمت بدهی و تحکیم مالی، تحقیق و توسعه عمومی و بودجه دانشگاه را بیرون می‌راند. حمایت عمومی ایتالیا از نوآوری در مقایسه با شرکای اروپایی ناقص‌تر و کم‌سخاوت‌تر است و بار به دوش شمال صنعتی و برنامه‌های چارچوب اتحادیه می‌افتد؛ جایی که نرخ موفقیت ایتالیا حدود ۷٫۵٪ در برابر میانگین ۱۳٪ است. بدهی نویز پس‌زمینه نیست؛ فعالانه تعیین می‌کند چه کسی توان نوآوری دارد.",
      ],
      statLabels: [
        "۲۰۲۵",
        "اوج کرونا (۲۰۲۰)",
        "نرخ موفقیت Horizon",
        "نتیجه مدل VIF",
      ],
    },
    Finland: {
      verdict: "دالانی که تنگ می‌شود",
      paragraphs: [
        "از ۳۲٫۶٪ تولید در ۲۰۰۸ به ۸۶٫۸٪ در ۲۰۲۵، با پیش‌بینی صندوق و کمیسیون نزدیک ۸۹ تا ۹۱٪ در ۲۰۲۶. مسیر رشد، شوک دوقلوی بحران مالی و فروپاشی نوکیا را دنبال می‌کند، بعد فلاتی پیش از کرونا در ۶۵ تا ۶۸٪ و سپس صعود پیوسته پس از ۲۰۲۰. فنلاند رتبه اعتباری بالا و خدمت بدهی قابل‌مدیریت دارد؛ این تله ایتالیا نیست.",
        "اما جهت حرکت برای سیاست نوآوری مهم است. بازگشت تحقیق و توسعه پس از نوکیا تا حدی با پول عمومی بوده و نسبت بدهی صعودی، فضای مالی تحقیق و توسعه عمومی، دانشگاه‌ها و نهادهایی مثل Business Finland را تنگ می‌کند. اگر تحکیم مالی جدی شود، جزء عمومی نظام نوآوری می‌تواند قربانی بعدی باشد؛ یعنی هل‌دادن نظام به سمت بزرگ‌کردن مقیاس خصوصی، دقیقاً ضعیف‌ترین بُعدش. VIF بدهی را در فنلاند به‌خاطر هم‌خطی حذف کرد؛ مدل GII نگهش می‌دارد، بی‌معنا.",
      ],
      statLabels: [
        "۲۰۰۸ ← ۲۰۲۵",
        "پیش‌بینی ۲۰۲۶",
        "وضعیت محدودیت",
        "نتیجه مدل VIF",
      ],
    },
  },
  population: {
    Italy: {
      verdict: "زمینه است، نه پیشران",
      paragraphs: [
        "جمعیت ایتالیا حول ۶۰٫۳ میلیون در ۲۰۱۴ اوج گرفت و آرام به ۵۸٫۹ میلیون در ۲۰۲۵ رسید. این سری داستان نوآوری riêngی ندارد؛ نقشش مخرجِ نرمال‌سازی‌های سرانه است — ثبت اختراع به‌ازای میلیون، مقاله به‌ازای میلیون و صادرات های‌تک سرانه — جایی که مقایسه ایتالیا و فنلاند منصفانه می‌شود.",
        "عمداً از استخر نامزد VIF کنار گذاشته شد: درون نمونه تقریباً ثابت است، با شمار ثبت اختراع و تولید سرانه هم‌خط است و برای توضیح نوسان صادرات تقریباً هیچ اطلاعی ندارد. نگه‌داشتنش نویز اضافه می‌کرد، نه سیگنال.",
      ],
      statLabels: ["۲۰۲۵", "اوج (۲۰۱۴)", "نقش تحلیلی", "استخر VIF"],
    },
    Finland: {
      verdict: "زمینه است، نه پیشران",
      paragraphs: [
        "رشد پیوسته از ۵٫۲۳ میلیون در ۲۰۰۴ به ۵٫۶۵ میلیون در ۲۰۲۵، حدود ۸٪. مثل ایتالیا این سری زیرساخت است نه داستان: نماهای سرانه را می‌سازد که مقیاس واقعی فنلاند را نشان می‌دهند — حدود دو برابر ایتالیا مقاله به‌ازای میلیون، و شکاف صادرات های‌تک سرانه بسیار کوچک‌تر از شکاف دلار خام.",
        "به همان دلیل از استخر VIF حذف شد: تختی درون کشور، هم‌خطی و پیشین ضعیف. نماهای سرانه و شاخص داشبورد روی هر شاخص شمارشی دقیقاً به این دلیل وجود دارند که مقایسه مطلق ایتالیا و فنلاند بدون این مخرج گمراه‌کننده است.",
      ],
      statLabels: ["۲۰۲۵", "۲۰۰۴ ← ۲۰۲۵", "نقش تحلیلی", "استخر VIF"],
    },
  },
  gii_score: {
    Italy: {
      verdict: "یک دهه افت نسبی",
      paragraphs: [
        "امتیاز از ۴۰٫۶۹ در ۲۰۱۱ به اوج ۴۷٫۸۵ در ۲۰۱۳ رسید و بعد به ۴۴٫۹۰ در ۲۰۲۵ لغزید؛ رتبه هم از ۲۶ در ۲۰۲۳–۲۴ به ۲۸ از ۱۳۹. نامتقارنی ورودی و خروجی گویاست: خروجی رتبه ۱۹ در برابر ورودی ۳۷؛ یعنی ایتالیا ورودی کم را نسبتاً کارآمد تبدیل می‌کند، درست برعکس فنلاند.",
        "این افت فروپاشی علم نیست. ورودی‌ها راکد مانده‌اند — تحقیق و توسعه بنگاه ۰٫۷۶٪ تولید و سرمایه‌گذاری جسورانه ۰٫۰۳٪ تولید، نصف میانگین اتحادیه — و گلوگاه تبدیل هم سر جایش است: دفاتر انتقال فناوری کم‌نفر (۵٫۷ نفر تمام‌وقت در برابر میانگین ۱۱ اتحادیه) و ساخت شرکت‌های زایشی عمومی که از ۱۶۲ در ۲۰۱۸ به ۸۶ در ۲۰۲۳ رسید. رگرسیون اختصاصی GII هم در N=۱۵ هیچ پیشران خطی معناداری پیدا نمی‌کند؛ گلوگاه ساختاری است، نه یک اهرم.",
      ],
      statLabels: [
        "امتیاز و رتبه ۲۰۲۵",
        "رتبه ورودی / خروجی",
        "سرمایه‌گذاری جسورانه",
        "زایشی‌ها ۲۰۱۸ ← ۲۰۲۳",
      ],
    },
    Finland: {
      verdict: "ورودی در تراز جهانی، خروجی رده دوم",
      paragraphs: [
        "رتبه ۷ از ۱۳۹ در ۲۰۲۵ با امتیاز ۵۷٫۷؛ ورودی ۵ و خروجی ۱۰. شکاف تبدیل پهن‌تر هم شده: رتبه خروجی از ۸ در ۲۰۲۰ به ۱۰ در ۲۰۲۵ لغزید، در حالی که ورودی از ۸ به ۵ بهتر شد. مسیر بلندمدت امتیاز در ۶۱٫۸ در ۲۰۱۲ اوج می‌گیرد، در ۵۶٫۹ در ۲۰۲۲ حضیض می‌شود و فقط بخشی از آن برمی‌گردد.",
        "سازوکارها روشن‌اند: شکاف تأمین مالی مراحل بعدی (حدود ۷۰٪ سرمایه جسورانه ۲۰۲۴ منشأ خارجی داشت)، همکاری دانشگاه و صنعت پایین‌تر از همتایان OECD، لایه نازک بنگاه‌های بزرگ تحقیق‌وتوسعه‌محور، و تخصص‌های عمیق مثل کوانتوم، هوش مصنوعی و دفاع که تجاری‌سازی‌شان کند است؛ یعنی ورودی امروز خروجی فرداست. زیست‌بوم استارتاپ — ۴٬۲۰۰ شرکت، ۱۵ یونیکورن و رکورد تأمین مالی ۲۰۲۵ — پرانرژی است اما هنوز مقیاس نگرفته. مسئله فنلاند تبدیل است، نه شرایط.",
      ],
      statLabels: [
        "امتیاز و رتبه ۲۰۲۵",
        "رتبه ورودی / خروجی",
        "سهم خارجی VC در ۲۰۲۴",
        "زیست‌بوم استارتاپ",
      ],
    },
  },
};

export const FA_GII_NOTES: string[] = [
  "GII فقط از ۲۰۱۱ برای ایتالیا و از ۲۰۱۳ برای فنلاند منتشر می‌شود.",
  "تحقیق و توسعه ایتالیا در ۲۰۲۴–۲۰۲۵ خطی برون‌یابی شده و عدد ۲۰۲۴ فنلاند درون‌یابی داخلی است.",
  "hitech_pct_manufactured تا حدی با رکن دانش GII همان‌گوست؛ اگر در مدل بماند، پرچم می‌خورد.",
  "نمونه کوچک است: ۱۵ مشاهده برای ایتالیا و ۱۳ برای فنلاند. نتیجه توصیفی است، نه علّی.",
  "آزمون حساسیت، وقفه‌های ۰ و ۱ و ۲ تحقیق و توسعه را جداگانه مقایسه می‌کند؛ وقفه‌ای که VIF انتخاب می‌کند ممکن است فرق داشته باشد.",
];

export const FA_DLM_NOTES: string[] = [
  "نتایج مدل وقفه روی سطوح جداگانه نگه داشته شده است.",
  "تفاضل مرتبه اول ناماناییِ ناشی از روند را کم می‌کند، اما بی‌همبسته بودن باقیمانده‌ها را تضمین نمی‌کند.",
  "خطای نیوی–وست فقط کوواریانس ضرایب را اصلاح می‌کند و خودهمبستگی باقیمانده را از بین نمی‌برد.",
  "مشخصه پویا وقفه تغییرات صادرات را هم دارد.",
  "مشخصه اصلی فقط از مشاهدات با اصالت واقعی استفاده می‌کند.",
  "مشخصه «همه داده‌ها» مشاهدات درون‌یابی و برون‌یابی‌شده را هم شامل می‌شود.",
  "R² مدل سطوح و مدل تفاضلی مستقیماً قابل مقایسه نیست.",
  "نتایج اکتشافی‌اند و علیت را ثابت نمی‌کنند.",
];

export const FA_DLM_WARNINGS: Record<string, string> = {
  nonstationary_diff: "دست‌کم یکی از سری‌های تفاضلی هنوز ناماناست.",
  autocorrelation: "خودهمبستگی باقیمانده هنوز قابل‌تشخیص است.",
  small_sample: "نمونه برآورد کوچک است؛ نتیجه را با احتیاط بخوانید.",
};
