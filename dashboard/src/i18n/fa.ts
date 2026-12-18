import type { MetricKey } from "@/data/series";
import type { Country } from "@/data/series";

/** UI dictionary keyed by the exact English source string. */
export const FA_UI: Record<string, string> = {
  // Shell / nav
  "Innovation Atlas": "اطلس نوآوری",
  "Italy × Finland · 2004–2025": "ایتالیا × فنلاند · ۲۰۰۴–۲۰۲۵",
  Overview: "نمای کلی",
  "VIF regression": "رگرسیون VIF",
  "Distributed lag": "وقفه‌های توزیعی",
  "GII drivers": "پیشران‌های GII",
  Methodology: "روش‌شناسی",
  "Statistical analyses": "تحلیل‌های آماری",
  "Descriptive associations — not causal estimates":
    "همبستگی‌های توصیفی — نه برآوردهای علّی",
  "Toggle color theme": "تغییر پوسته روشن/تاریک",
  "Toggle theme": "تغییر پوسته",
  "Switch to Persian": "تغییر به فارسی",
  "Switch to English": "تغییر به انگلیسی",
  "Ask the analyst": "از تحلیلگر بپرس",
  Ask: "بپرس",
  "Open navigation": "باز کردن ناوبری",
  Navigation: "ناوبری",
  "Innovation Atlas home": "خانه اطلس نوآوری",
  Dashboard: "داشبورد",
  "Analyses · VIF regression": "تحلیل‌ها · رگرسیون VIF",
  "Analyses · Distributed lag": "تحلیل‌ها · وقفه‌های توزیعی",
  "Analyses · GII drivers": "تحلیل‌ها · پیشران‌های GII",
  "Indicators · {name}": "شاخص‌ها · {name}",
  Indicators: "شاخص‌ها",
  // Footer
  "Sources: World Bank WDI · IMF WEO (debt) · WIPO GII 2025 · EPO Patent Index · ISTAT / Statistics Finland · OECD & European Commission country reports. Processed 19 Nov 2026 · 22 annual observations per country.":
    "منابع: WDI بانک جهانی · WEO صندوق بین‌المللی پول (بدهی) · GII 2025 وایپو · شاخص ثبت اختراع EPO · ISTAT / مرکز آمار فنلاند · گزارش‌های کشوری OECD و کمیسیون اروپا. پردازش ۱۹ نوامبر ۲۰۲۶ · ۲۲ مشاهده سالانه برای هر کشور.",
  "All regressions are descriptive associations on small samples — no causal claims. HC3 robust errors are authoritative where reported.":
    "همه رگرسیون‌ها همبستگی‌های توصیفی روی نمونه‌های کوچک‌اند — هیچ ادعای علّی مطرح نیست. هرجا گزارش شده، خطاهای مقاوم HC3 ملاک‌اند.",
  // Groups
  "Innovation outputs": "خروجی‌های نوآوری",
  "Inputs & index": "ورودی‌ها و شاخص",
  "Economy & society": "اقتصاد و جامعه",
  // Overview
  "Italy × Finland": "ایتالیا × فنلاند",
  "2004–2025": "۲۰۰۴–۲۰۲۵",
  "Money in.": "پول وارد می‌شود.",
  "Invention out?": "اختراع خارج می‌شود؟",
  "A 22-year, two-country autopsy of the link between economic conditions and innovation output. Italy's science outruns its patents. Finland's inputs outrun its exports. Eleven indicators, three statistical models — and an analyst you can interrogate.":
    "کالبدشکافی ۲۲ ساله و دوکشوری از پیوند میان شرایط اقتصادی و خروجی نوآوری. علم ایتالیا از ثبت اختراع‌هایش جلو می‌زند؛ ورودی‌های فنلاند از صادراتش. یازده شاخص، سه مدل آماری — و تحلیلگری که می‌توانید بازجویی‌اش کنید.",
  "Follow the divergence": "دنبال کردن واگرایی",
  "Give me the two-paragraph story of Italy vs Finland innovation, 2004–2025.":
    "داستان نوآوری ایتالیا در برابر فنلاند، ۲۰۰۴–۲۰۲۵ را در دو بند بگو.",
  "{n} years": "{n} سال",
  "{n} indicators": "{n} شاخص",
  "2 economies": "۲ اقتصاد",
  "3 models": "۳ مدل",
  "{cells} data cells · {real} observed":
    "{cells} سلول داده · {real} مشاهده‌شده",
  "State of play · latest observations": "وضعیت موجود · آخرین مشاهدات",
  "Two systems, side by side": "دو سامانه، کنار هم",
  "Absolute values with the 2004→2025 change. Scale differs ~10× by population — every indicator page offers per-capita and indexed views.":
    "مقادیر مطلق همراه با تغییر ۲۰۰۴→۲۰۲۵. مقیاس جمعیتی حدود ۱۰ برابر تفاوت دارد — صفحه هر شاخص نماهای سرانه و شاخص‌شده را ارائه می‌کند.",
  "rank 28/139 · in 37th / out 19th": "رتبه ۲۸/۱۳۹ · ورودی ۳۷ / خروجی ۱۹",
  "rank 7/139 · in 5th / out 10th": "رتبه ۷/۱۳۹ · ورودی ۵ / خروجی ۱۰",
  "business R&D only 0.76% GDP":
    "تحقیق‌وتوسعه بنگاه‌ها فقط ۰٫۷۶٪ تولید ناخالص داخلی",
  "Nokia era peaked at 3.73%": "اوج دوران نوکیا ۳٫۷۳٪",
  "pharma-led surge since 2020": "جهش دارومحور از ۲۰۲۰",
  "−72% from the 2008 peak": "۷۲٪− نسبت به اوج ۲۰۰۸",
  "flat for two decades": "دو دهه راکد",
  "2025 EPO rebound ≈ ⅔ Nokia": "بازگشت EPO در ۲۰۲۵ ≈ دوسوم نوکیا",
  "Explore {name}": "کاوش {name}",
  "The qualitative read": "خوانش کیفی",
  "Two failure modes of the same machine": "دو شیوه شکستِ یک ماشین",
  "The European paradox, in one country": "پارادوکس اروپایی، در یک کشور",
  "Journal articles, 2004–2025 · +78%": "مقالات علمی، ۲۰۰۴–۲۰۲۵ · ۷۸٪+",
  "World-class science: 2nd in Europe by volume, ~3% of the world's most-cited output — yet resident patenting is flat and EPO filings are ~1/5 of Germany's.":
    "علم در تراز جهانی: دوم اروپا از نظر حجم، حدود ۳٪ از پراستنادترین خروجی جهان — اما ثبت اختراع مقیمان راکد است و اظهارنامه‌های EPO حدود یک‌پنجم آلمان.",
  "The translation layer is thin: SMEs too small to fund R&D (1 in 10 reports any), TTOs understaffed, VC at 0.03% of GDP.":
    "لایه ترجمه دانش نازک است: بنگاه‌های کوچک‌تر از آن‌اند که تحقیق‌وتوسعه را تأمین مالی کنند (از هر ۱۰ تا فقط ۱ مورد گزارش می‌دهد)، دفاتر انتقال فناوری کم‌نیرو، و سرمایه‌گذاری جسورانه ۰٫۰۳٪ تولید ناخالص داخلی.",
  "The 2020–24 export surge is real but narrow: pharma plus a 7–12-year-old investment cycle finally monetising.":
    "جهش صادرات ۲۰۲۰–۲۴ واقعی اما باریک است: دارو به‌علاوه چرخه سرمایه‌گذاری ۷–۱۲ ساله که سرانجام به درآمد می‌رسد.",
  "The science": "علم",
  "The gap": "شکاف",
  "When the giant tree falls": "وقتی درخت غول‌پیکر می‌افتد",
  "Hi-tech exports, 2004–2025 · −72% in 2008–2013":
    "صادرات های‌تک، ۲۰۰۴–۲۰۲۵ · ۷۲٪− در ۲۰۰۸–۲۰۱۳",
  "Nokia was the anchor tenant: ~43% of EPO patents, 37% of national R&D, >20% of exports. When it fell, the measurable innovation system fell with it.":
    "نوکیا مستأجر اصلی بود: حدود ۴۳٪ ثبت اختراع‌های EPO، ۳۷٪ تحقیق‌وتوسعه ملی، بیش از ۲۰٪ صادرات. وقتی افتاد، سامانه نوآوریِ قابل‌اندازه‌گیری هم با آن افتاد.",
  "R&D intensity dropped 3.73% → 2.75% of GDP; recovery to 3.19% is real but partly public, and business R&D is still ~20% below 2009.":
    "شدت تحقیق‌وتوسعه از ۳٫۷۳٪ به ۲٫۷۵٪ تولید ناخالص داخلی سقوط کرد؛ بازگشت به ۳٫۱۹٪ واقعی اما تا حدی دولتی است و تحقیق‌وتوسعه بنگاه‌ها هنوز حدود ۲۰٪ زیر سطح ۲۰۰۹.",
  "Today's problem is conversion: GII inputs 5th, outputs 10th — vibrant startups, no replacement anchor at scale.":
    "مسئله امروز تبدیل است: ورودی GII رتبه ۵، خروجی رتبه ۱۰ — استارتاپ‌های پرشور، اما هیچ لنگر جایگزینی در مقیاس.",
  "The collapse": "فروپاشی",
  "Go deeper": "عمیق‌تر شوید",
  "Three statistical analyses": "سه تحلیل آماری",
  "Same discipline everywhere: small-N, HC3 robust errors, descriptive associations only.":
    "همان انضباط در همه‌جا: نمونه کوچک، خطاهای مقاوم HC3، و فقط همبستگی‌های توصیفی.",
  "GDP per capita carries Italy's exports; patents carry Finland's. R&D intensity is invisible contemporaneously in both.":
    "تولید سرانه، صادرات ایتالیا را حمل می‌کند؛ ثبت اختراع، صادرات فنلاند را. شدت تحقیق‌وتوسعه در هر دو کشور در همان سال نامرئی است.",
  "log target": "هدف لگاریتمی",
  "First differences + break dummies + Newey–West HAC: lag VIFs collapse below ~5, yet joint R&D tests stay non-significant in 7 of 8 specifications. The lone significant cell fails its own robustness checks.":
    "تفاضل مرتبه اول + متغیرهای مجازی شکست + خطاهای نیوی–وست: VIF وقفه‌ها به زیر ۵ سقوط می‌کند، اما آزمون مشترک تحقیق‌وتوسعه در ۷ مشخصه از ۸ غیرمعنادار می‌ماند. تنها خانه معنادار هم از آزمون‌های مقاوم خودش جان سالم به در نمی‌برد.",
  "Δ target": "هدف تفاضلی",
  "HAC L=1/2": "HAC با L=1/2",
  "N 15–19": "N ۱۵–۱۹",
  "No significant linear driver of the GII score at N = {a}/{b} — adjusted R² is negative in both.":
    "هیچ پیشران خطی معناداری برای امتیاز GII در N = {a}/{b} — R² تعدیل‌شده در هر دو منفی است.",
  "tautology-guarded": "محافظت‌شده در برابر همان‌گویی",
  "lag sensitivity": "حساسیت وقفه",
  "Joint R&D test p (real-only): Italy {itB} baseline / {itA} AR(1); Finland {fiB} baseline / {fiA} AR(1)*. *The Finland AR(1) cell is fragile — residual autocorrelation, a non-stationary ΔR&D series, df = 6, and it vanishes under the all-available policy.":
    "p آزمون مشترک تحقیق‌وتوسعه (فقط واقعی): ایتالیا {itB} پایه / {itA} AR(1)؛ فنلاند {fiB} پایه / {fiA} AR(1)*. *خانه AR(1) فنلاند شکننده است — خودهمبستگی باقیمانده، سری نامانای ΔR&D، درجه آزادی ۶، و با سیاست «همه داده‌ها» ناپدید می‌شود.",
  "events.json": "events.json",
  "The shock timeline": "خط زمانی شوک‌ها",
  "Every band on every chart comes from this annotated set. Click an event to open its indicator, zoomed to the shock.":
    "هر نوار روی هر نمودار از همین مجموعه حاشیه‌نویسی‌شده می‌آید. روی یک رویداد کلیک کنید تا شاخص مربوطه با بزرگ‌نمایی روی شوک باز شود.",
  "How this was built — and why it refuses causal claims":
    "این چگونه ساخته شد — و چرا از ادعای علّی سر باز می‌زند",
  "Sources, interpolation & extrapolation provenance, the VIF≤5 discipline, HC3 errors, tautology exclusions, and the I(1) warning on the lag model.":
    "منابع، اصالت درون‌یابی و برون‌یابی، انضباط VIF≤5، خطاهای HC3، حذف‌های همان‌گو، و هشتم I(1) روی مدل وقفه — به‌علاوه گذر تفاضلی جدید با خطاهای نیوی–وست.",
  "Read the methodology": "خواندن روش‌شناسی",
  // Metric explorer
  Absolute: "مطلق",
  "Per million": "به ازای میلیون",
  "Per person": "سرانه",
  "Index = 100": "شاخص = ۱۰۰",
  "First observed year per country = 100":
    "نخستین سال مشاهده‌شده هر کشور = ۱۰۰",
  Export: "خروجی گرفتن",
  "Current view": "نمای فعلی",
  "Chart as SVG": "نمودار به‌صورت SVG",
  "Data as CSV": "داده به‌صورت CSV",
  Reset: "بازنشانی",
  Normalization: "نرمال‌سازی",
  "Y scale": "مقیاس Y",
  Linear: "خطی",
  Log: "لگاریتمی",
  Style: "سبک",
  Line: "خط",
  Area: "سطح",
  "3-yr mean": "میانگین ۳ساله",
  Events: "رویدادها",
  "Estimated pts": "نقاط برآوردی",
  "Dash Finland": "خط‌چین فنلاند",
  Range: "بازه",
  All: "همه",
  "Crisis 2007–2013": "بحران ۲۰۰۷–۲۰۱۳",
  "Recent 2016–2025": "اخیر ۲۰۱۶–۲۰۲۵",
  "{a} – {b} · {n} pts": "{a} – {b} · {n} نقطه",
  "Unit: ": "واحد: ",
  "per million people": "به ازای میلیون نفر",
  "US$ per person": "دلار به ازای هر نفر",
  "first observed year = 100": "نخستین سال مشاهده‌شده = ۱۰۰",
  interpolated: "درون‌یابی‌شده",
  extrapolated: "برون‌یابی‌شده",
  "no data": "بدون داده",
  "in view {a}–{b}": "در نما {a}–{b}",
  "Latest ({y})": "آخرین ({y})",
  "Δ in view": "تغییر در نما",
  Peak: "اوج",
  Trough: "حضیض",
  "No annotated shock events for this indicator.":
    "رویداد شوک حاشیه‌نویسی‌شده‌ای برای این شاخص نیست.",
  "Click to zoom the chart to this event.":
    "کلیک کنید تا نمودار روی این رویداد بزرگ‌نمایی شود.",
  " · 3-yr mean": " · میانگین ۳ساله",
  // Flagship
  "The great divergence": "واگرایی بزرگ",
  "Italy × Finland · hover the shaded shocks":
    "ایتالیا × فنلاند · روی شوک‌های سایه‌دار بروید",
  "Hi-tech exports": "صادرات های‌تک",
  GII: "GII",
  "R&D %": "٪ تحقیق‌وتوسعه",
  "Flagship metric": "شاخص اصلی",
  "bands = annotated shock events": "نوارها = رویدادهای شوک حاشیه‌نویسی‌شده",
  // Atoms / provenance
  "no data prov": "بدون داده",
  // Analysis shared
  "Analysis {i}": "تحلیل {i}",
  "Ask about this model": "درباره این مدل بپرس",
  N: "N",
  "R²": "R²",
  "Adj. R²": "R² تعدیل‌شده",
  "Durbin–Watson": "دوربین–واتسون",
  AIC: "AIC",
  BIC: "BIC",
  "Omnibus p": "p آمنیбус",
  "F-test p": "p آزمون F",
  "Annual observations in the fit.": "مشاهدات سالانه در برازش.",
  "Share of variance explained — trending levels inflate this.":
    "سهم واریانس تبیین‌شده — سطوح رونددار آن را متورم می‌کنند.",
  "Degrees-of-freedom-adjusted fit. Negative means worse than a mean-only model after the penalty.":
    "برازش تعدیل‌شده با درجه آزادی. منفی یعنی پس از جریمه، بدتر از مدل فقط-میانگین.",
  "≈2 is clean; <1.5 suggests positive residual autocorrelation (p-values optimistic).":
    "≈۲ پاک است؛ <۱٫۵ نشانه خودهمبستگی مثبت باقیمانده (p-مقادیر خوش‌بینانه).",
  "Comparable only between models on the same target series.":
    "فقط بین مدل‌های روی یک سری هدف قابل مقایسه.",
  "Residual normality check; <0.05 flags non-normal residuals.":
    "آزمون نرمالیتی باقیمانده؛ <۰٫۰۵ باقیمانده‌های غیرنرمال را علامت می‌زند.",
  "Joint significance of all predictors. >0.05: the model as a whole is not significant.":
    "معناداری مشترک همه پیش‌بین‌ها. >۰٫۰۵: مدل در کل معنادار نیست.",
  Predictor: "پیش‌بین",
  β: "β",
  "HC3 SE": "خطای HC3",
  "p (HC3)": "p (HC3)",
  Significance: "معناداری",
  "Conditional association": "همبستگی شرطی",
  "sig. 5%": "معنادار ۵٪",
  "10% only": "فقط ۱۰٪",
  "n.s.": "غیرمعنادار",
  "(fragile: ±1.5-pt range)": "(شکننده: بازه ±۱٫۵ واحد)",
  "No eliminations needed.": "حذفی لازم نبود.",
  "all remaining ≤ 5": "همه باقی‌مانده ≤ ۵",
  "Read with care": "با احتیاط بخوانید",
  VIF: "VIF",
  // Metric page
  "In the statistical models": "در مدل‌های آماری",
  "Our analysis take": "خوانش تحلیلی ما",
  Previous: "قبلی",
  Next: "بعدی",
  "Ask about this indicator": "درباره این شاخص بپرس",
  "Summarize the {name} story for Italy vs Finland, with the key caveats.":
    "داستان {name} را برای ایتالیا در برابر فنلاند با احتیاط‌های کلیدی خلاصه کن.",
  "Indicator navigation": "ناوبری شاخص‌ها",
  // Chat
  "The Analyst": "تحلیلگر",
  Connected: "متصل",
  "Checking…": "در حال بررسی…",
  "Backend offline": "بک‌اند آفلاین",
  "AI analyst chat": "گفت‌وگوی تحلیلگر هوش مصنوعی",
  "Reset chat session": "بازنشانی نشست گفت‌وگو",
  "Close chat": "بستن گفت‌وگو",
  "Reset this conversation?": "این گفت‌وگو بازنشانی شود؟",
  "Clears the transcript here and the backend's session memory (DELETE /chat/{id}…), then starts a fresh session id.":
    "رونوشت اینجا و حافظه نشست بک‌اند (DELETE /chat/{id}…) را پاک می‌کند و شناسه نشست تازه‌ای می‌سازد.",
  "Keep chatting": "ادامه گفت‌وگو",
  "Reset session": "بازنشانی نشست",
  Both: "هر دو",
  Italy: "ایتالیا",
  Finland: "فنلاند",
  "All analyses": "همه تحلیل‌ها",
  "Data prep": "آماده‌سازی داده",
  "Country filter": "فیلتر کشور",
  "retrieval scope": "دامنه بازیابی",
  "Backend not reachable": "بک‌اند در دسترس نیست",
  "Charts work offline; the chat needs FastAPI. Start it with":
    "نمودارها آفلاین کار می‌کنند؛ گفت‌وگو به FastAPI نیاز دارد. آن را اجرا کنید با",
  in: "در",
  "(port 9123).": "(پورت ۹۱۲۳).",
  "I answer from the analysis notes and model outputs — Italy × Finland, 2004–2025 — and cite the source sections. Descriptive associations, never causal claims. Try:":
    "من از یادداشت‌های تحلیل و خروجی مدل‌ها پاسخ می‌دهم — ایتالیا × فنلاند، ۲۰۰۴–۲۰۲۵ — و بخش‌های منبع را ذکر می‌کنم. همبستگی توصیفی، هرگز ادعای علّی. امتحان کنید:",
  "Ask about the data, the models, the caveats…":
    "درباره داده‌ها، مدل‌ها، احتیاط‌ها بپرسید…",
  "Chat message": "پیام گفت‌وگو",
  "Stop generation": "توقف تولید",
  "Send message": "ارسال پیام",
  "Enter ↵ to send · Shift+Enter for a new line · answers grounded in retrieved context":
    "Enter ↵ برای ارسال · Shift+Enter برای خط جدید · پاسخ‌ها متکی بر زمینه بازیابی‌شده",
  "Generation stopped.": "تولید متوقف شد.",
  "Request failed": "درخواست ناموفق",
  "{n} retrieved source": "{n} منبع بازیابی‌شده",
  "{n} retrieved sources": "{n} منبع بازیابی‌شده",
  "Session {id}. Persists across refreshes; Reset clears backend memory and mints a new id.":
    "نشست {id}. بین بارگذاری‌های مجدد می‌ماند؛ بازنشانی حافظه بک‌اند را پاک و شناسه تازه می‌سازد.",
  "Backend returned HTTP {s}": "بک‌اند HTTP {s} برگرداند",
  "Could not reach the backend. Is FastAPI running on 127.0.0.1:9123?":
    "اتصال به بک‌اند ممکن نشد. آیا FastAPI روی 127.0.0.1:9123 اجراست؟",
  "Does R&D spending drive hi-tech exports in either country?":
    "آیا هزینه تحقیق‌وتوسعه در هر یک از دو کشور صادرات های‌تک را پیش می‌برد؟",
  "Why is Finland's GDP-per-capita coefficient negative in the VIF model?":
    "چرا ضریب تولید سرانه فنلاند در مدل VIF منفی است؟",
  "What is the European paradox, Italian version?":
    "پارادوکس اروپایی، نسخه ایتالیایی، چیست؟",
  "Why was hitech_pct_manufactured excluded from the export models?":
    "چرا hitech_pct_manufactured از مدل‌های صادرات حذف شد؟",
  "After first-differencing, break dummies and Newey–West errors, does the DLM finally identify an R&D lag?":
    "پس از تفاضل‌گیری، متغیرهای مجازی شکست و خطاهای نیوی–وست، آیا مدل وقفه سرانجام وقفه تحقیق‌وتوسعه را شناسایی می‌کند؟",
  // VIF page
  "Iterative VIF regression — what travels with hi-tech exports?":
    "رگرسیون VIF تکرارشونده — چه چیزی با صادرات های‌تک همراه می‌شود؟",
  "Backward VIF elimination (threshold 5, one variable per iteration) over a six-variable pool, then OLS with HC3 robust errors, fit separately per country — no pooling across a ~10× scale gap. The log-transformed export target is primary; levels are a robustness check. N = 22 country-years each: descriptive associations, never causal estimates.":
    "حذف عقب‌رو VIF (آستانه ۵، یک متغیر در هر تکرار) روی استخر شش‌متغیره، سپس OLS با خطاهای مقاوم HC3، برازش جداگانه برای هر کشور — بدون ادغام در شکاف مقیاس ~۱۰برابری. هدف لگاریتمی صادرات مشخصه اصلی است؛ سطوح آزمون مقاوم‌اند. N = ۲۲ کشور-سال برای هر کدام: همبستگی توصیفی، هرگز برآورد علّی.",
  "log(hi-tech exports $)": "لگاریتم(صادرات های‌تک $)",
  "{n} candidates": "{n} نامزد",
  "VIF ≤": "VIF ≤",
  Errors: "خطاها",
  "N 22 × 2": "N ۲۲ × ۲",
  "Why does Finland show a negative GDP-per-capita coefficient in the VIF export model, and is it causal?":
    "چرا فنلاند در مدل صادرات VIF ضریب منفی تولید سرانه نشان می‌دهد، و آیا علّی است؟",
  "Log target · primary": "هدف لگاریتمی · اصلی",
  "Levels · robustness": "سطوح · مقاوم",
  "Robustness only — the log specification is authoritative (target spans ~2 orders of magnitude).":
    "فقط مقاوم — مشخصه لگاریتمی ملاک است (هدف حدود ۲ مرتبه بزرگی گسترده است).",
  "target:": "هدف:",
  "Elimination sequence": "توالی حذف",
  "Initial VIFs — rose = eliminated, gold = above threshold":
    "VIFهای اولیه — سرخ = حذف‌شده، طلایی = بالای آستانه",
  "Final coefficients · HC3 authoritative": "ضرایب نهایی · HC3 ملاک",
  "Log target: effects read as approximate % changes in exports.":
    "هدف لگاریتمی: اثرها به‌صورت تغییرات تقریبی٪ صادرات خوانده می‌شوند.",
  "Levels target (robustness): effects in current US$.":
    "هدف سطوح (مقاوم): اثرها به دلار جاری.",
  "Cross-country comparison · log specification":
    "مقایسه بین‌کشوری · مشخصه لگاریتمی",
  "dropped by VIF": "حذف‌شده توسط VIF",
  Fit: "برازش",
  "(concern)": "(نگران‌کننده)",
  "(acceptable)": "(قابل قبول)",
  "The two headline findings": "دو یافته اصلی",
  "(1) The sign flip on GDP per capita is not a data error — it reflects conditional dynamics and Finland's 2009 export crash (−48% in one year while income rose). (2) R&D intensity does not linearly explain exports in either country at the same-year horizon: dropped for Italy, retained-but-zero for Finland. That is precisely the question Analysis 2 takes to the lag structure.":
    "(۱) تغییر علامت تولید سرانه خطای داده نیست — بازتاب پویایی شرطی و سقوط صادرات ۲۰۰۹ فنلاند است (۴۸٪− در یک سال درحالی‌که درآمد بالا می‌رفت). (۲) شدت تحقیق‌وتوسعه در افق همان‌سال صادرات هیچ کشور را خطی توضیح نمی‌دهد: برای ایتالیا حذف شد، برای فنلاند ماند اما صفر. این دقیقاً پرسشی است که تحلیل ۲ به ساختار وقفه می‌برد.",
  "Frequent questions": "پرسش‌های پرتکرار",
  "Reading — Italy": "خوانش — ایتالیا",
  "Reading — Finland": "خوانش — فنلاند",
  // GII page
  "GII drivers — can any lever move the composite?":
    "پیشران‌های GII — آیا اهرمی شاخص ترکیبی را تکان می‌دهد؟",
  "The same VIF≤5 + HC3 discipline applied to the Global Innovation Index score. The candidate pool deliberately excludes patents, journal articles and hi-tech export levels — they are ingredients of the index itself. R&D enters at lags 0–2 with a sensitivity check; the surviving lag is chosen by elimination, then each lag is tested in isolation.":
    "همان انضباط VIF≤5 + HC3 روی امتیاز شاخص جهانی نوآوری. استخر نامزدها عمداً ثبت اختراع، مقالات علمی و سطوح صادرات های‌تک را کنار می‌گذارد — آن‌ها اجزای خود شاخص‌اند. تحقیق‌وتوسعه با وقفه‌های ۰–۲ و آزمون حساسیت وارد می‌شود؛ وقفه بازمانده با حذف انتخاب می‌شود، سپس هر وقفه جداگانه آزموده می‌شود.",
  "GII score (0–100)": "امتیاز GII (۰–۱۰۰)",
  Pool: "استخر",
  "N 15 (IT) · 13 (FI)": "N ۱۵ (ایتالیا) · ۱۳ (فنلاند)",
  "3 tautological": "۳ همان‌گو",
  Excluded: "حذف‌شده",
  "Why can't the GII regression find any significant drivers, and what does that mean?":
    "چرا رگرسیون GII هیچ پیشران معناداری نمی‌یابد، و این چه معنایی دارد؟",
  "GII score · {span}": "امتیاز GII · {span}",
  "2011–2025": "۲۰۱۱–۲۰۲۵",
  "2013–2025": "۲۰۱۳–۲۰۲۵",
  "Initial VIFs": "VIFهای اولیه",
  "Final coefficients": "ضرایب نهایی",
  "hitech share flagged: partially tautological with GII":
    "سهم های‌تک علامت‌خورده: تا حدی با GII همان‌گو",
  "Target: GII score (0–100). Effects in index points. HC3 authoritative.":
    "هدف: امتیاز GII (۰–۱۰۰). اثرها به واحد شاخص. HC3 ملاک.",
  "R&D lag sensitivity — each lag in isolation (same controls)":
    "حساسیت وقفه تحقیق‌وتوسعه — هر وقفه جداگانه (همان کنترل‌ها)",
  Lag: "وقفه",
  "R&D coef": "ضریب R&D",
  "R&D coefficient (GII pts)": "ضریب R&D (واحد GII)",
  "{v} GII pts per +1pp R&D": "{v} واحد GII به ازای +۱pp تحقیق‌وتوسعه",
  "Metadata notes — carried verbatim from the analysis":
    "یادداشت‌های فراداده — عیناً از تحلیل",
  // DLM page
  "Distributed lag, repaired — and still no verdict":
    "وقفه‌های توزیعی، ترمیم‌شده — و هنوز بدون حکم",
  "The levels DLM warned of spurious fit, lag VIFs up to 66 and I(1) series. This pass does everything it asked for: first differences of exports, R&D and GDP per capita; lags 0–2 only; explicit break dummies (GFC, pandemic, Italy surge / Nokia); Newey–West HAC errors (L=1 primary, L=2 sensitivity) with small-sample t inference; real-provenance data as primary and all-available as sensitivity; baseline and AR(1) dynamics. The mechanics improve — the inference does not.":
    "مدل وقفه سطوح از برازش کاذب، VIF وقفه تا ۶۶ و سری‌های I(1) هشدار می‌داد. این گذر همه خواسته‌هایش را انجام می‌دهد: تفاضل مرتبه اول صادرات، تحقیق‌وتوسعه و تولید سرانه؛ فقط وقفه‌های ۰–۲؛ متغیرهای مجازی شکست صریح (بحران مالی، همه‌گیری، جهش ایتالیا / نوکیا)؛ خطاهای نیوی–وست HAC (L=1 اصلی، L=2 حساسیت) با استنباط t نمونه‌کوچک؛ داده با اصالت واقعی به‌عنوان اصلی و همه-داده‌ها به‌عنوان حساسیت؛ پویایی پایه و AR(1). مکانیک بهتر می‌شود — استنباط نه.",
  "Δ hi-tech exports ($B)": "Δصادرات های‌تک (میلیارد $)",
  "ΔR&D lags 0–2": "وقفه‌های ΔR&D ۰–۲",
  "HAC L=1 / L=2": "HAC L=1 / L=2",
  "N 16 → 15": "N ۱۶ → ۱۵",
  "Mechanically fixed, inferentially unconvinced":
    "از نظر مکانیکی ترمیم شد، از نظر استنباقی قانع نشد",
  "Data policy": "سیاست داده",
  "Real only · primary": "فقط واقعی · اصلی",
  "All available · sensitivity": "همه موجود · حساسیت",
  Specification: "مشخصه",
  Baseline: "پایه",
  "+ AR(1) dynamics": "+ پویایی AR(1)",
  "HAC bandwidth": "پهنای باند HAC",
  "L = 1 · primary": "L = ۱ · اصلی",
  "L = 2 · sensitivity": "L = ۲ · حساسیت",
  "Δ exports target · control: Δ GDP per capita · break dummies":
    "هدف Δصادرات · کنترل: Δتولید سرانه · متغیرهای مجازی شکست",
  "Joint R&D test": "آزمون مشترک تحقیق‌وتوسعه",
  "F({a}, {b}) = {f}": "F({a}, {b}) = {f}",
  "HAC L=1 covariance · small-sample t": "کوواریانس HAC L=1 · t نمونه‌کوچک",
  "R&D terms jointly significant — read the fragility card below":
    "جملات تحقیق‌وتوسعه مشترکاً معنادار — کارت شکنندگی زیر را بخوانید",
  "R&D terms jointly non-significant": "جملات تحقیق‌وتوسعه مشترکاً غیرمعنادار",
  "ΔR&D lag profile — bars are β ($B per +1pp ΔR&D), whiskers are 95% HAC CIs":
    "نمای وقفه ΔR&D — میله‌ها β (میلیارد $ به ازای +۱pp ΔR&D)، سبیل‌ها بازه اطمینان ۹۵٪ HAC",
  "solid = sig. 5% · mid = 10% only · faded = n.s.":
    "توپر = معنادار ۵٪ · میانه = فقط ۱۰٪ · کم‌رنگ = غیرمعنادار",
  "{v}B per +1pp ΔR&D ({lag})": "{v}B به ازای +۱pp ΔR&D ({lag})",
  "ΔR&D lag (years)": "وقفه ΔR&D (سال)",
  Coefficients: "ضرایب",
  "p OLS": "p OLS",
  "p HAC1": "p HAC1",
  "p HAC2": "p HAC2",
  "95% CI ({bw})": "بازه ۹۵٪ ({bw})",
  "β in $B per +1pp ΔR&D (lags) or per +$1,000 ΔGDP pc; break dummies in $B.":
    "β به میلیارد $ به ازای +۱pp ΔR&D (وقفه‌ها) یا +۱۰۰۰$ Δتولید سرانه؛ متغیرهای مجازی شکست به میلیارد $.",
  "Break dummies — the shocks the model actually prices":
    "متغیرهای مجازی شکست — شوک‌هایی که مدل واقعاً قیمت‌گذاری می‌کند",
  "VIF by predictor — the multicollinearity fix worked":
    "VIF به تفکیک پیش‌بین — ترمیم هم‌خطی جواب داد",
  "Residual diagnostics": "تشخیص باقیمانده‌ها",
  DW: "DW",
  "LB(1) p": "p LB(1)",
  "LB(2) p": "p LB(2)",
  "≈2 clean; >2.5 hints negative autocorrelation.":
    "≈۲ پاک؛ >۲٫۵ نشانه خودهمبستگی منفی.",
  "Ljung–Box lag 1; <0.05 = detectable residual autocorrelation.":
    "لیونگ–باکس وقفه ۱؛ <۰٫۰۵ = خودهمبستگی قابل‌تشخیص باقیمانده.",
  "Ljung–Box lag 2.": "لیونگ–باکس وقفه ۲.",
  "ADF stationarity — p-values": "مانایی ADF — p-مقادیر",
  Series: "سری",
  "Levels p": "p سطوح",
  "Δ p": "p تفاضل",
  "Δ exports": "Δصادرات",
  "Δ R&D": "ΔR&D",
  "Δ GDP pc": "Δتولید سرانه",
  stationary: "مانا",
  "non-stationary": "نامانا",
  "non-stationary at 5%": "نامانا در ۵٪",
  "Fit window {a}–{b} · N = {n} · residual df = {df}":
    "پنجره برازش {a}–{b} · N = {n} · درجه آزادی باقیمانده = {df}",
  "Real-provenance observations only; interpolated/extrapolated edges excluded.":
    "فقط مشاهدات با اصالت واقعی؛ لبه‌های درون‌یابی/برون‌یابی‌شده کنار گذاشته شده‌اند.",
  "Includes interpolated and extrapolated edges (2007–2025) — sensitivity only.":
    "شامل لبه‌های درون‌یابی و برون‌یابی‌شده (۲۰۰۷–۲۰۲۵) — فقط حساسیت.",
  "What changed vs the levels DLM": "چه چیزی نسبت به مدل وقفه سطوح تغییر کرد",
  "Old levels": "سطوح قدیمی",
  "New · real baseline": "جدید · پایه واقعی",
  "New · real AR(1)": "جدید · AR(1) واقعی",
  "New · all baseline": "جدید · پایه همه",
  "Max lag VIF": "بیشینه VIF وقفه",
  "Joint R&D p": "p مشترک R&D",
  "LB(2) p": "p LB(2)",
  "The fix bought cleaner mechanics: collinearity collapsed and residual autocorrelation mostly cleared. It did not buy a signal — the old levels 'significance' (joint p {a} / {b}) evaporates once trends are differenced away ({c} / {d}).":
    "ترمیم، مکانیک پاک‌تری خرید: هم‌خطی فروپاشید و خودهمبستگی باقیمانده عمدتاً رفع شد. اما سیگنالی نخرید — «معناداری» سطوح قدیمی (p مشترک {a} / {b}) با تفاضل‌گیری روندها بخار می‌شود ({c} / {d}).",
  "The one significant cell — and why it still doesn't count":
    "تنها خانه معنادار — و چرا هنوز حساب نمی‌شود",
  "Finland · AR(1) · real-only": "فنلاند · AR(1) · فقط-واقعی",
  "Residual autocorrelation survives: LB(1) p = 0.028, and DW = 2.92 hints negative autocorrelation — HAC adjusts the covariance, it does not remove the dependence.":
    "خودهمبستگی باقیمانده جان می‌ماند: LB(1) p = ۰٫۰۲۸، و DW = ۲٫۹۲ نشانه خودهمبستگی منفی — HAC کوواریانس را تنظیم می‌کند، وابستگی را برنمی‌دارد.",
  "ΔR&D is still non-stationary (ADF p = 0.369): differencing did not fully cure the input series.":
    "ΔR&D هنوز ناماناست (ADF p = ۰٫۳۶۹): تفاضل‌گیری سری ورودی را کاملاً درمان نکرد.",
  "9 parameters on 15 observations (df = 6): R² = 0.984 is exactly what overfitting looks like at this sample size.":
    "۹ پارامتر روی ۱۵ مشاهده (df = ۶): R² = ۰٫۹۸۴ دقیقاً همان چیزی است که بیش‌برازش در این اندازه نمونه به نظر می‌رسد.",
  "No single R&D lag is significant at 5%: lag-0 p = 0.063 and lag-2 p = 0.083 reach only 10%, with opposite signs.":
    "هیچ وقفه منفرد تحقیق‌وتوسعه در ۵٪ معنادار نیست: وقفه ۰ p = ۰٫۰۶۳ و وقفه ۲ p = ۰٫۰۸۳ فقط به ۱۰٪ می‌رسند، با علامت‌های مخالف.",
  "The GFC dummy (−$8.24B, p < 0.001) does the heavy lifting — the model mostly re-fits the 2009 crash, not an R&D mechanism.":
    "متغیر مجازی بحران مالی (۸٫۲۴− میلیارد $، p < ۰٫۰۰۱) بار اصلی را می‌کشد — مدل عمدتاً سقوط ۲۰۰۹ را دوباره برازش می‌کند، نه یک سازوکار تحقیق‌وتوسعه.",
  "It vanishes under the all-available policy: joint p = 0.436, AR(1) term p = 0.540. A result that depends on excluding four edge years is not a finding.":
    "با سیاست همه-داده‌ها ناپدید می‌شود: p مشترک = ۰٫۴۳۶، جمله AR(1) p = ۰٫۵۴۰. نتیجه‌ای که به کنارگذاشتن چهار سال لبه‌ای وابسته است، یافته نیست.",
  "Metadata notes — carried from the fixed-DLM run":
    "یادداشت‌های فراداده — از اجرای مدل وقفه ترمیم‌شده",
  // Methodology
  "Methodology — why these methods, and what they refuse to claim":
    "روش‌شناسی — چرا این روش‌ها، و از چه ادعایی سر باز می‌زنند",
  "A comparative, descriptive design: two countries, 22 annual observations each, three small-sample regressions with robust errors and aggressive collinearity discipline. The unit of analysis is the country-year. Nothing here identifies causation — and the design says so out loud at every step.":
    "طراحی مقایسه‌ای و توصیفی: دو کشور، ۲۲ مشاهده سالانه برای هر کدام، سه رگرسیون نمونه‌کوچک با خطاهای مقاوم و انضباط سخت‌گیرانه هم‌خطی. واحد تحلیل کشور-سال است. هیچ‌چیز اینجا علیت را شناسایی نمی‌کند — و طراحی در هر گام این را بلند می‌گوید.",
  "comparative, per-country": "مقایسه‌ای، به تفکیک کشور",
  "country-year": "کشور-سال",
  Window: "پنجره",
  "HC3 authoritative": "HC3 ملاک",
  "Explain the methodology: why VIF threshold 5, why HC3, why the log target, and why no causal claims?":
    "روش‌شناسی را توضیح بده: چرا آستانه VIF ۵، چرا HC3، چرا هدف لگاریتمی، و چرا هیچ ادعای علّی؟",
  "Indicators & sources": "شاخص‌ها و منابع",
  "Eleven indicators. Codes are World Bank WDI series unless noted; debt follows IMF WEO and GII follows WIPO's post-2011 methodology.":
    "یازده شاخص. کدها سری‌های WDI بانک جهانی‌اند مگر آنکه ذکر شود؛ بدهی از WEO صندوق بین‌المللی پول و GII از روش‌شناسی پسا۲۰۱۱ وایپو.",
  Indicator: "شاخص",
  "Series code": "کد سری",
  Unit: "واحد",
  "Role in the analyses": "نقش در تحلیل‌ها",
  "Target of Analyses 1–2 (log primary).": "هدف تحلیل‌های ۱–۲ (لگاریتمی اصلی).",
  "Target of Analysis 3.": "هدف تحلیل ۳.",
  "Normalisation only; excluded from pools.":
    "فقط نرمال‌سازی؛ از استخرها حذف شده.",
  "Composition check; excluded from export models (identity); flagged in GII model.":
    "آزمون ترکیب؛ از مدل‌های صادرات حذف شده (اتحاد)؛ در مدل GII علامت‌خورده.",
  "Combined as patents_total in the models.":
    "در مدل‌ها به‌صورت patents_total ترکیب شده.",
  "Candidate predictor (VIF-selected).": "پیش‌بین نامزد (انتخاب‌شده با VIF).",
  "Pipeline & provenance": "خط لوله و اصالت",
  "Every plotted cell knows whether it was observed, interpolated, or extrapolated — the charts mark estimated points, and the tooltips name them.":
    "هر سلول رسم‌شده می‌داند مشاهده‌شده، درون‌یابی‌شده یا برون‌یابی‌شده است — نمودارها نقاط برآوردی را علامت می‌زنند و راهنماها نامشان را می‌گویند.",
  "Raw pull": "دریافت خام",
  "World Bank WDI series + IMF WEO debt + WIPO GII, one row per country-year, 2004–2025 (data/raw/*.xlsx).":
    "سری‌های WDI بانک جهانی + بدهی WEO صندوق + GII وایپو، یک ردیف برای هر کشور-سال، ۲۰۰۴–۲۰۲۵ (data/raw/*.xlsx).",
  "Clean & rename": "پاک‌سازی و تغییر نام",
  "Snake_case keys, unit harmonisation, population join. Notebook 01_data_preparation.ipynb.":
    "کلیدهای snake_case، هماهنگ‌سازی واحدها، الحاق جمعیت. نوت‌بوک 01_data_preparation.ipynb.",
  "Gap treatment": "مدیریت شکاف‌ها",
  "Interior gaps interpolated; edges linearly extrapolated (lead/trail); every cell tagged with provenance. GII pre-publication years stay missing — never fabricated.":
    "شکاف‌های داخلی درون‌یابی؛ لبه‌ها خطی برون‌یابی (آغاز/پایان)؛ هر سلول برچسب اصالت دارد. سال‌های پیش از انتشار GII بدون داده می‌مانند — هرگز جعل نمی‌شوند.",
  "Feature engineering": "مهندسی ویژگی",
  "Logs, lags 1–2, YoY growth, 3-yr means, per-capita normalisations, efficiency ratios — all provenance-tracked in dashboard_data.json.":
    "لگاریتم‌ها، وقفه‌های ۱–۲، رشد سالانه، میانگین‌های ۳ساله، نرمال‌سازی سرانه، نسبت‌های کارایی — همه با ردیابی اصالت در dashboard_data.json.",
  "Three analyses": "سه تحلیل",
  "VIF→OLS (HC3) on exports; distributed lag 0–5 on exports; VIF→OLS (HC3) on GII with tautology exclusions and lag sensitivity.":
    "VIF→OLS (HC3) روی صادرات؛ وقفه توزیعی ۰–۵ روی صادرات (به‌علاوه گذر ترمیم‌شده تفاضلی با HAC)؛ VIF→OLS (HC3) روی GII با حذف‌های همان‌گو و حساسیت وقفه.",
  "Live cell audit ({n} cells):": "ممیزی زنده سلول‌ها ({n} سلول):",
  "{n} observed": "{n} مشاهده‌شده",
  "{n} interpolated": "{n} درون‌یابی‌شده",
  "{n} extrapolated (edges)": "{n} برون‌یابی‌شده (لبه‌ها)",
  "{n} missing (GII pre-publication)": "{n} بدون داده (پیش از انتشار GII)",
  "Known caveats carried from the source notes: Italy's raw 2015 non-resident patent spike (9,687) is a methodological outlier replaced by interpolation; Finland's 2024 non-resident count (59) may be a reporting artefact; 2024–25 journal/R&D tails are extrapolations, not observations.":
    "احتیاط‌های شناخته‌شده از یادداشت‌های منبع: جهش خام ثبت اختراع غیرمقیم ایتالیا در ۲۰۱۵ (۹٬۶۸۷) یک دورافتاده روش‌شناختی است که با درون‌یابی جایگزین شد؛ شمار غیرمقیم ۲۰۲۴ فنلاند (۵۹) ممکن است مصنوع گزارش‌دهی باشد؛ دنباله‌های ۲۰۲۴–۲۵ مقالات/تحقیق‌وتوسعه برون‌یابی‌اند، نه مشاهده.",
  "Method choices & exclusions": "انتخاب‌های روش و حذف‌ها",
  "Why a log target?": "چرا هدف لگاریتمی؟",
  "Export levels span nearly two orders of magnitude across the sample. log(1 + exports) makes coefficients readable as approximate percentage effects and dampens scale-driven heteroskedasticity. Levels are kept as a robustness view, never the headline.":
    "سطوح صادرات در نمونه حدود دو مرتبه بزرگی گسترده‌اند. log(1 + exports) ضرایب را به‌صورت اثرهای درصدی تقریبی خوانا می‌کند و ناهم‌واریانسی ناشی از مقیاس را می‌کاهد. سطوح به‌عنوان نمای مقاوم نگه داشته می‌شوند، هرگز تیتر اصلی.",
  "Why VIF ≤ 5, one drop per iteration?": "چرا VIF ≤ ۵، یک حذف در هر تکرار؟",
  "Trending macro series are heavily collinear. Backward elimination removes exactly the worst offender per pass and refits, so the surviving set is stable and interpretable (all final VIFs ≤ 5). Dropping several at once would let numerical coincidence pick the winners.":
    "سری‌های کلان رونددار به‌شدت هم‌خط‌اند. حذف عقب‌رو در هر گذر دقیقاً بدترین متخلف را برمی‌دارد و دوباره برازش می‌کند، پس مجموعه بازمانده پایدار و تفسیرپذیر است (همه VIFهای نهایی ≤ ۵). حذف چندتایی یک‌جا می‌گذارد تصادف عددی برنده‌ها را انتخاب کند.",
  "Why HC3, and why per-country?": "چرا HC3، و چرا به تفکیک کشور؟",
  "GFC and pandemic shocks change residual variance; Finland's residuals also fail normality (Omnibus p = 0.020). HC3 is authoritative wherever OLS disagrees. No pooling: Italy ≈ 59M people vs Finland ≈ 5.6M, and the innovation systems differ structurally — a pooled slope would average two different machines.":
    "شوک‌های بحران مالی و همه‌گیری واریانس باقیمانده را تغییر می‌دهند؛ باقیمانده‌های فنلاند نرمالیتی را هم رد می‌کنند (Omnibus p = ۰٫۰۲۰). هرجا OLS اختلاف دارد HC3 ملاک است. بدون ادغام: ایتالیا ≈ ۵۹ میلیون نفر در برابر فنلاند ≈ ۵٫۶ میلیون، و سامانه‌های نوآوری ساختاراً متفاوت‌اند — شیب ادغام‌شده میانگین دو ماشین متفاوت می‌شد.",
  "Why a DLM, and why the warning?": "چرا مدل وقفه، و چرا هشدار؟",
  "Analysis 1 found no contemporaneous R&D association, so lags 0–5 are the natural follow-up. But all series are I(1): a levels DLM risks spurious fit, lag VIFs reach 66, and N shrinks to 17. The dashboard prints the metadata warning verbatim and treats the profile as descriptive until an ARDL/VECM pass exists.":
    "تحلیل ۱ هیچ همبستگی هم‌سال تحقیق‌وتوسعه نیافت، پس وقفه‌های ۰–۵ پیگیری طبیعی است. اما همه سری‌ها I(1)اند: مدل وقفه سطوح خطر برازش کاذب دارد، VIF وقفه به ۶۶ می‌رسد و N به ۱۷ می‌رسد. گذر ترمیم‌شده (تفاضل اول، وقفه‌های ۰–۲، متغیرهای مجازی شکست، خطاهای نیوی–وست) مکانیک را پاک کرد اما استنباط را نجات نداد — آزمون‌های مشترک تحقیق‌وتوسعه در ۷ spez از ۸ غیرمعنادار ماندند.",
  "Excluded from pools": "حذف‌شده از استخرها",
  Reason: "دلیل",
  Evidence: "شاهد",
  "Tautological: numerator is the export target itself. Early inclusion produced spurious significance and inflated R².":
    "همان‌گو: صورت کسر خود هدف صادرات است. گنجاندن اولیه معناداری کاذب و R² متورم تولید کرد.",
  identity: "اتحاد",
  "Algebraic: rd_pct_gdp × gdp_ppp_percapita. Generated a fake negative 'significant' coefficient in an earlier Finland run.":
    "جبری: rd_pct_gdp × gdp_ppp_percapita. در اجرای قبلی فنلاند ضریب «معنادار» منفی جعلی ساخت.",
  "Algebraic: patents_total ÷ population. Arbitrary drop-selection against its own numerator.":
    "جبری: patents_total ÷ population. انتخاب حذف دلبخواه در برابر صورت خودش.",
  "Weak prior: nearly flat within each country; collinear with patents and GDP pc; carries almost no signal for export movements.":
    "پیشین ضعیف: درون هر کشور تقریباً تخت؛ هم‌خط با ثبت اختراع و تولید سرانه؛ تقریباً هیچ سیگنالی برای حرکات صادرات ندارد.",
  "flat series": "سری تخت",
  "Ingredients of the GII composite itself — regressing the index on them is partially circular.":
    "اجزای خود شاخص ترکیبی GII — رگرسیون شاخص روی آن‌ها تا حدی دوری است.",
  "composite pillars": "ارکان شاخص",
  "Limitations we state everywhere": "محدودیت‌هایی که همه‌جا می‌گوییم",
  "Reproducibility & stack": "تکرارپذیری و پشته",
  "Run it": "اجرا",
  Stack: "پشته",
  "Charts use Recharts — the library shadcn's chart theming targets — driven by CSS variables so light/dark themes and exports stay consistent. Chart data is bundled from":
    "نمودارها از Recharts استفاده می‌کنند — کتابخانه‌ای که پوسته‌بندی نمودار shadcn هدف می‌گیرد — با متغیرهای CSS تا پوسته‌های روشن/تاریک و خروجی‌ها یکدست بمانند. داده نمودار بسته‌بندی شده از",
  "; the AI analyst retrieves from the markdown knowledge base (VIF, DLM, GII, country analyses) and answers with source citations. Session memory lives server-side, keyed by a client-persisted UUID.":
    "؛ تحلیلگر هوش مصنوعی از پایگاه دانش markdown (VIF، DLM، GII، تحلیل‌های کشوری) بازیابی می‌کند و با ذکر منبع پاسخ می‌دهد. حافظه نشست سمت سرور است، با کلید UUID ماندگار در کلاینت.",
  // 404
  "This indicator wandered off the chart": "این شاخص از نمودار گم شد",
  "The page you asked for doesn't exist. The overview has every indicator, analysis and the methodology.":
    "صفحه‌ای که خواستید وجود ندارد. نمای کلی همه شاخص‌ها، تحلیل‌ها و روش‌شناسی را دارد.",
  "Back to the overview": "بازگشت به نمای کلی",
};

export const FA_COUNTRIES: Record<Country, string> = {
  Italy: "ایتالیا",
  Finland: "فنلاند",
};

export const FA_FEATURES: Record<string, string> = {
  const: "عرض از مبدأ",
  rd_pct_gdp: "شدت تحقیق‌وتوسعه (٪ تولید)",
  rd_pct_gdp_lag1: "شدت تحقیق‌وتوسعه (t−1)",
  rd_pct_gdp_lag2: "شدت تحقیق‌وتوسعه (t−2)",
  gdp_ppp_percapita: "تولید سرانه (PPP $)",
  log_gdp_ppp_percapita: "لگاریتم تولید سرانه",
  patents_total: "کل ثبت اختراع",
  journal_articles: "مقالات علمی",
  gov_debt_pct_gdp: "بدهی دولت (٪ تولید)",
  gini_index: "ضریب جینی",
  hitech_pct_manufactured: "سهم های‌تک از صادرات ساخت",
  rd_lag0: "R&D (t)",
  rd_lag1: "R&D (t−1)",
  rd_lag2: "R&D (t−2)",
  rd_lag3: "R&D (t−3)",
  rd_lag4: "R&D (t−4)",
  rd_lag5: "R&D (t−5)",
  d_rd_lag0: "ΔR&D (t)",
  d_rd_lag1: "ΔR&D (t−1)",
  d_rd_lag2: "ΔR&D (t−2)",
  d_gdp_pc_1k: "Δتولید سرانه (هزار $)",
  d_export_lag1: "Δصادرات (t−1)",
  break_gfc_2008_2009: "شکست: بحران مالی ۰۸–۰۹",
  break_covid_2020_2021: "شکست: همه‌گیری ۲۰–۲۱",
  break_italy_surge_2022_2024: "شکست: جهش ایتالیا ۲۲–۲۴",
  break_nokia_2009_2014: "شکست: نوکیا ۰۹–۱۴",
};

export const FA_EVENTS: Record<
  string,
  { label: string; short: string; description: string }
> = {
  gfc: {
    label: "بحران مالی جهانی",
    short: "بحران مالی",
    description:
      "بحران مالی → فروپاشی تجارت جهانی. صادرات های‌تک فنلاند در ۲۰۰۹ حدود ۴۸٪ سقوط کرد.",
  },
  "nokia-decline": {
    label: "افول نوکیا → خرید مایکروسافت",
    short: "نوکیا",
    description:
      "نوکیا (حدود ۲۰٪ صادرات فنلاند در ۲۰۰۷) فروپاشید؛ کسب‌وکار موبایل در ۲۰۱۳–۱۴ به مایکروسافت فروخته شد. صادرات های‌تک فنلاند نصف شد؛ شدت تحقیق‌وتوسعه از ۳٫۷٪ به ۲٫۷۵٪ افتاد.",
  },
  eurozone: {
    label: "بحران بدهی منطقه یورو",
    short: "بحران یورو",
    description:
      "اسپرد ایتالیا جهش کرد، تولید سقوط کرد. نسبت تحقیق‌وتوسعه مکانیکاً بالا رفت (تولید در مخرج) درحالی‌که صادرات راکد ماند.",
  },
  covid: {
    label: "همه‌گیری کووید-۱۹",
    short: "همه‌گیری",
    description:
      "اختلال تجارت؛ هر دو کشور نوسان صادرات و افت GII را تجربه کردند.",
  },
  "italy-surge": {
    label: "جهش صادرات ایتالیا (۵۵٪+ در ۳ سال)",
    short: "جهش ایتالیا",
    description:
      "نوسان EUR/USD + رونق دفاعی/الکترونیک. صادرات های‌تک ایتالیا از ۴۵ به ۶۰ میلیارد دلار رسید.",
  },
  "gii-start-italy": {
    label: "نخستین انتشار GII (ایتالیا)",
    short: "آغاز GII",
    description: "داده شاخص جهانی نوآوری برای ایتالیا از ۲۰۱۱ آغاز می‌شود.",
  },
  "gii-start-finland": {
    label: "نخستین انتشار GII (فنلاند)",
    short: "آغاز GII",
    description: "داده شاخص جهانی نوآوری برای فنلاند از ۲۰۱۳ آغاز می‌شود.",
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
      "مرز تجاری‌سازی — و هدف رگرسیون تحلیل‌های VIF و وقفه. جهش دیرهنگام ایتالیا و فروپاشی نوکیای فنلاند اینجا زندگی می‌کنند.",
    modelNotes: {
      Italy:
        "هدف تحلیل ۱ (مشخصه لگاریتمی اصلی) و تحلیل ۲. R² لگاریتمی = ۰٫۹۳۳؛ فقط تولید سرانه معنادار. جهش ۵۵٪+ در ۲۰۲۲–۲۴ شکست ساختاری علامت‌خورده است. در گذر تفاضلی جدید، متغیر مجازی جهش معنادار می‌ماند اما جملات ΔR&D نه.",
      Finland:
        "هدف تحلیل‌های ۱–۲. R² لگاریتمی = ۰٫۸۷۱؛ سقوط ۴۸٪− در ۲۰۰۹ شکست ساختاری پشت ضریب منفی شرطی تولید است. در گذر تفاضلی، تنها آزمون مشترک معنادار (AR1 واقعی) شکننده است و با سیاست همه-داده‌ها ناپدید می‌شود.",
    },
  },
  patents_residents: {
    label: "اظهارنامه ثبت اختراع مقیمان",
    short: "ثبت اختراع مقیمان",
    unit: "اظهارنامه",
    blurb:
      "خروجی ابتکار داخلی. دو دهه تخت در ایتالیا؛ نوسان نوکیاشکل در فنلاند.",
    modelNotes: {
      Italy:
        "از طریق patents_total (مقیم + غیرمقیم) وارد مدل می‌شود: توسط VIF ماند، معنادار نیست (p = ۰٫۱۶۴، HC3).",
      Finland:
        "از طریق patents_total: پیش‌بین برجسته خروجی — ۰٫۰۸۷٪+ صادرات به ازای هر ثبت اختراع (p = ۰٫۰۱۱، HC3)، ≈ ۸٫۷٪+ به ازای ۱۰۰+ ثبت.",
    },
  },
  patents_nonresidents: {
    label: "اظهارنامه ثبت اختراع غیرمقیمان",
    short: "ثبت اختراع غیرمقیم",
    unit: "اظهارنامه",
    blurb:
      "اظهارنامه‌های خارجی در دفتر ملی — اقلیتی کوچک و باثبات در ایتالیا؛ سری‌ای رو به محو در فنلاند.",
    modelNotes: {
      Italy:
        "در مدل‌سازی به patents_total ترکیب شد. جهش خام ۲۰۱۵ (۹٬۶۸۷) دورافتاده روش‌شناختی علامت‌خورده است و اینجا با درون‌یابی جایگزین شده.",
      Finland:
        "به patents_total ترکیب شد. مقدار ۲۰۲۴ (۵۹) به‌عنوان مصنوع احتمالی گزارش‌دهی علامت خورده؛ ۲۰۲۵ برون‌یابی است.",
    },
  },
  journal_articles: {
    label: "مقالات علمی و فنی",
    short: "مقالات علمی",
    unit: "مقاله",
    blurb:
      "پایه علمی. قوی‌ترین شاخص ایتالیا (۷۸٪+)؛ برتری اشباع‌شده فنلاند (حدود ۲ برابر ایتالیا سرانه).",
    modelNotes: {
      Italy:
        "نخستین حذف VIF (VIF ۶۱٫۷ — هم‌خط با بلوک رونددار). از مدل GII به‌عنوان همان‌گو با رکن دانش شاخص حذف شد.",
      Finland:
        "نخستین حذف VIF (VIF ۲۲٫۶). از مدل GII به‌عنوان همان‌گو حذف شد. پایه علمی هرگز فرو نپاشید — لایه ترجمه فروپاشید.",
    },
  },
  hitech_pct_manufactured: {
    label: "سهم های‌تک از صادرات ساخت",
    short: "سهم های‌تک",
    unit: "٪ صادرات ساخت",
    blurb:
      "آزمون ترکیب: نویز قیمت را از داستان صادرات می‌گیرد. به‌عنوان اتحاد ریاضی از مدل‌های صادرات حذف شد.",
    modelNotes: {
      Italy:
        "هرگز پیش‌بین صادرات نیست (صورت = هدف). در مدل GII با پرچم همان‌گویی جزئی ماند: ۰٫۲۳− واحد به ازای pp، غیرمعنادار (p = ۰٫۵۰).",
      Finland:
        "همان حذف. مدل GII: ۰٫۲۵− واحد به ازای pp، غیرمعنادار (p = ۰٫۷۹). خود سری سهم، فروپاشی ترکیبی واقعی را تأیید می‌کند، ~۲۲٪ → ~۹٪.",
    },
  },
  rd_pct_gdp: {
    label: "هزینه تحقیق‌وتوسعه (٪ تولید ناخالص داخلی)",
    short: "شدت تحقیق‌وتوسعه",
    unit: "٪ تولید",
    blurb:
      "ورودی اصلی نوآوری — و پیش‌بینی که کل پروژه اثرش را می‌جوید: هم‌سال، با وقفه، یا نامرئی.",
    modelNotes: {
      Italy:
        "VIF: حذف شد (هم‌خط با تولید سرانه). وقفه سطوح: فقط حاشیه‌ای در ۱۰٪. گذر تفاضلی ترمیم‌شده (وقفه‌های ۰–۲، HAC): آزمون مشترک p = ۰٫۵۹ پایه / ۰٫۷۸ AR(1) — هیچ وقفه‌ای معنادار نیست. GII: ماند، غیرمعنادار.",
      Finland:
        "VIF: ماند اما عملاً صفر (p = ۰٫۸۹). گذر تفاضلی: پایه p = ۰٫۴۳؛ AR(1) واقعی p = ۰٫۰۰۹ اما شکننده (خودهمبستگی، ΔR&D نامانا، df=6) و با همه-داده‌ها p = ۰٫۴۴. GII: غیرمعنادار.",
    },
  },
  gii_score: {
    label: "شاخص جهانی نوآوری (امتیاز)",
    short: "امتیاز GII",
    unit: "امتیاز ۰–۱۰۰",
    blurb:
      "حکم ترکیبی. ایتالیا: تبدیل کارآمد ورودی‌های modest. فنلاند: ورودی‌های عالی، خروجی‌های رده دوم.",
    modelNotes: {
      Italy:
        "هدف تحلیل ۳. N = ۱۵ (۲۰۱۱–۲۰۲۵)؛ R² = ۰٫۳۰، R² تعدیل‌شده = ۰٫۰۸−؛ هیچ ضریبی معنادار نیست. علامت وقفه‌ها می‌چرخد: ۱۱٫۴+ → ۸٫۸− → ۱۶٫۳−.",
      Finland:
        "هدف تحلیل ۳. N = ۱۳ (۲۰۱۳–۲۰۲۵)؛ R² = ۰٫۳۰، R² تعدیل‌شده = ۰٫۲۱−؛ هیچ‌چیز معنادار نیست. ضرایب وقفه ۰٫۶۷ → ۱٫۴۰ → ۱٫۸۶ بالا می‌روند اما p ≥ ۰٫۶۲.",
    },
  },
  gdp_ppp_percapita: {
    label: "تولید ناخالص داخلی سرانه (PPP، دلار بین‌المللی جاری)",
    short: "تولید سرانه",
    unit: "دلار PPP",
    blurb:
      "سطح توسعه — قوی‌ترین و پایدارترین همبسته صادرات در مدل‌های VIF، با چرخش علامت تشخیصی بین کشورها.",
    modelNotes: {
      Italy:
        "مدل لگاریتمی VIF: ۲٫۷٪+ صادرات به ازای ۱۰۰۰$+ (p < ۰٫۰۰۱، HC3) — تنها پیش‌بین معنادار. همچنین متغیر کنترل مدل وقفه (در گذر تفاضلی: Δتولید سرانه).",
      Finland:
        "مدل لگاریتمی VIF: ۱٫۷٪− به ازای ۱۰۰۰$+ (p < ۰٫۰۰۱) — مصنوع چرخه شرطی بر ثبت اختراع و تحقیق‌وتوسعه، نه «درآمد صادرات را کم می‌کند».",
    },
  },
  gov_debt_pct_gdp: {
    label: "بدهی ناخالص دولت عمومی (٪ تولید)",
    short: "بدهی دولت",
    unit: "٪ تولید",
    blurb:
      "دالان مالی تحقیق‌وتوسعه عمومی. ایتالیا: میراثی الزام‌آور. فنلاند: دالانی که تنگ می‌شود.",
    modelNotes: {
      Italy:
        "VIF: ماند، منفی اما غیرمعنادار زیر HC3 (p = ۰٫۲۱۸؛ با خطاهای ساده معنادار — احتیاطی درباره خطاهای مقاوم). GII: غیرمعنادار.",
      Finland:
        "VIF: حذف شد (VIF ۱۳٫۴ پس از نخستین حذف). GII: ماند، غیرمعنادار (p = ۰٫۶۹). محدودیت، مسیر است نه سطح.",
    },
  },
  gini_index: {
    label: "ضریب جینی (نابرابری درآمد)",
    short: "ضریب جینی",
    unit: "۰–۱۰۰",
    blurb:
      "ظرفیت انتشار. شکاف منطقه‌ای ایتالیا ترمز جذب است؛ برابری فنلاند ورودی‌ها را ممکن می‌کند اما آن‌ها را ترجمه نمی‌کند.",
    modelNotes: {
      Italy:
        "VIF: ماند، غیرمعنادار (p = ۰٫۴۶۳). GII: غیرمعنادار. سازوکار فضایی است (ظرفیت جذب شمال–جنوب)، نه اهرم خطی ملی.",
      Finland:
        "VIF: مثبتِ «معنادار» (p < ۰٫۰۰۱) — صریحاً به‌عنوان مصنوع روند مشترک در بازه ۲۶٫۸–۲۸٫۳ علامت خورده. به‌عنوان سیاست نخوانید.",
    },
  },
  population: {
    label: "جمعیت (کل)",
    short: "جمعیت",
    unit: "نفر",
    blurb:
      "مخرجی که مقایسه ایتالیا–فنلاند را منصفانه می‌کند. عمداً از استخرهای رگرسیون کنار گذاشته شد.",
    modelNotes: {
      Italy:
        "از استخر VIF حذف شد: درون کشور تقریباً تخت، هم‌خط، پیشین ضعیف. هر نمای سرانه این داشبورد را نیرو می‌دهد.",
      Finland:
        "همان حذف، همان نقش. فنلاند ≈ ۵٫۶ میلیون در برابر ایتالیا ≈ ۵۸٫۹ میلیون — شکاف مقیاس ~۱۰٫۵برابری که نماهای سرانه خنثی می‌کنند.",
    },
  },
};

/** Persian takes: verdict, paragraphs, stat labels (values stay numeric). */
export const FA_TAKES: Record<
  MetricKey,
  Record<
    Country,
    { verdict: string; paragraphs: string[]; statLabels: string[] }
  >
> = {
  patents_residents: {
    Italy: {
      verdict: "دو دهه رکود",
      paragraphs: [
        "ثبت اختراع مقیمان بیست سال عملاً تخت بوده: ۹٬۲۵۵ در ۲۰۰۷، حضیض بحران بدهی ۸٬۳۰۷ در ۲۰۱۳، و ۸٬۴۷۸ در ۲۰۲۳ — افت خالص حدود ۸٪. سال‌های همه‌گیری رکورد سری را ساختند (۱۰٬۰۶۱ و ۱۰٬۲۸۱)، سازگار با شتاب‌دهنده اروپایی نوآوری پزشکی و تأمین مالی عمومی.",
        "سیگنال ۲۰۲۴ مهم است: اظهارنامه‌های EPO ایتالیا ۴٫۵٪ به ۴٬۸۵۳ افت کرد، نخستین انقباض واقعی در یک دهه — کندی تأمین مالی و سرمایه‌گذاری، نه فروپاشی مختص ایتالیا. ساختاراً بنگاه‌ها حمایت را بیشتر از مسیر EPO می‌برند، پس سری ملی مقیمان خروجی ابتکار را کم‌نمایی می‌کند. ایتالیا حدود یک‌پنجم حجم EPO آلمان را اظهار می‌کند: ~۳٬۱۰۰ اظهارنامه بین‌المللی سالانه در برابر ۱۶٬۸۰۰ آلمان و ۸٬۱۰۰ فرانسه. شکاف، شکاف مقیاس در بخش رو به تجاری‌سازی است، نه فروپاشی ابتکار.",
      ],
      statLabels: [
        "۲۰۰۷ → ۲۰۲۳",
        "اوج سری (۲۰۲۱)",
        "EPO ۲۰۲۴",
        "در برابر EPO آلمان",
      ],
    },
    Finland: {
      verdict: "نوسان نوکیاشکل",
      paragraphs: [
        "ثبت اختراع فنلاند دقیقاً به‌دلیل تمرکز نوسانی است: ۲٬۰۱۱ در ۲۰۰۴ → ۱٬۲۶۰ در ۲۰۱۶ (۳۷٪−)، سپس بازگشتی ناهموار به ۱٬۷۷۰ در ۲۰۲۴. زمان‌بندی با وقفه نوکیا را دنبال می‌کند — در اوج، نوکیا ۴۳٪ اظهارنامه‌های EPO فنلاند را داشت و در ۲۰۱۱ هنوز ۲۷٪. صندوق بین‌المللی پول مستند کرد که گرنت‌ها از ۲۰۰۷ منقبض شدند و از روند اروپا فاصله گرفتند.",
        "پس از ۲۰۱۳ سامانه از تمرکز درآمد: ثبت کمتر به ازای هر بنگاه، پخش‌شده میان بنگاه‌های بیشتر — تنوع، اما بدون مولد بزرگ جدید. بازگشت ۲۰۲۵ (اظهارنامه‌های EPO ۴۴٪+ به ۳٬۴۵۷، بزرگ‌ترین رشد میان اعضای EPO) چشمگیر است اما خوانش محتاطانه لازم دارد: نوکیا به‌تنهایی نزدیک دوسوم اظهارنامه‌های فنلاند را ثبت کرد. ورود IQM Quantum Computers به ۱۰ متقاضی برتر تنوع در حاشیه است؛ کل همچنان به نوکیا وابسته است.",
      ],
      statLabels: [
        "۲۰۰۴ → ۲۰۱۶",
        "مقیمان ۲۰۲۴",
        "EPO ۲۰۲۵",
        "سهم نوکیا از ۲۰۲۵",
      ],
    },
  },
  patents_nonresidents: {
    Italy: {
      verdict: "پایه باریک اظهارنامه خارجی",
      paragraphs: [
        "اظهارنامه‌های غیرمقیم در باند باریک ~۷۸۰–۱٬۲۰۰ در کل دوره می‌مانند، با افزایشی ملایم اخیر (۱٬۱۴۵ در ۲۰۲۳، ۱٬۱۸۸ در ۲۰۲۴) حتی وقتی مقیمان افت کردند. متقاضیان خارجی اقلیتی کوچک و باثبات از خط لوله ملی‌اند؛ سهم مقیمان حدود ۸۸–۹۳٪ می‌ماند.",
        "احتیاط داده: خوراک خام بانک جهانی جهش ۲۰۱۵ به ۹٬۶۸۷ را نشان می‌دهد که تحلیل آن را دورافتاده روش‌شناختی می‌داند، نه جهش واقعی. سری پردازش‌شده اینجا آن را با درون‌یابی داخلی (۸۷۷) جایگزین می‌کند و نقطه روی نمودار برآوردی علامت می‌خورد.",
      ],
      statLabels: ["باند معمول", "دورافتاده خام ۲۰۱۵", "۲۰۲۴", "سهم مقیمان"],
    },
    Finland: {
      verdict: "سری خارجی رو به محو",
      paragraphs: [
        "اظهارنامه‌های خارجی در دفتر فنلاند از ۲۰۹ (۲۰۰۴) به ۵۹ (۲۰۲۴–۲۵) فروپاشید. سهم مقیمان اکنون ≈۹۷٪ — تصویر آینه‌ای سامانه‌ای که خط لوله ثبتش در دست بنگاه‌های داخلی، بیش از همه نوکیا، است.",
        "تحلیل صریحاً احتیاط می‌کند که رقم بسیار پایین ۲۰۲۴ (۵۹) ممکن است مسئله گزارش‌دهی یا روش‌شناختی باشد نه فروپاشی واقعی اظهارنامه خارجی. دنباله این سری را موقت بخوانید؛ مقدار ۲۰۲۵ carried-forward و برون‌یابی علامت‌خورده است.",
      ],
      statLabels: ["۲۰۰۴ → ۲۰۲۴", "سهم مقیمان", "احتیاط ۲۰۲۴", "۲۰۲۵"],
    },
  },
  journal_articles: {
    Italy: {
      verdict: "قوی‌ترین شاخص",
      paragraphs: [
        "خروجی علمی قوت بی‌ابهام ایتالیاست: ۴۴٬۳۲۴ مقاله در ۲۰۰۴ → ۸۲٬۷۷۱ در ۲۰۲۳ (۷۸٪+)، با اوج همه‌گیری ۸۵٬۷۰۰ در ۲۰۲۱. سه فاز: رشد سریع تا ۲۰۱۳ (~۵۰٪+)، تختی ۲۰۱۴–۲۰۱۹ (بحران بدهی و کاهش بودجه دانشگاه)، سپس رشد همه‌گیری و تعدیل ملایم.",
        "کیفیت حجم را تقویت می‌کند: دوم اروپا از نظر حجم انتشار پس از آلمان، حدود ۳٪ از پراستنادترین خروجی جهان. پارادوکس همین‌جاست: خود وزارت دانشگاه و تحقیق تولید علمی بالا بدون ثبت اختراع یا بازده اقتصادی متناسب را می‌پذیرد. این روشن‌ترین تشخیص محل شکست سامانه است: نه خلق دانش، بلکه ترجمه.",
      ],
      statLabels: [
        "۲۰۰۴ → ۲۰۲۳",
        "اوج (۲۰۲۱)",
        "سهم پراستناد جهان",
        "رتبه حجم اروپا",
      ],
    },
    Finland: {
      verdict: "برتری اشباع‌شده",
      paragraphs: [
        "۲۸٪+ در دو دهه (۸٬۷۷۵ → ۱۱٬۵۴۳ در ۲۰۲۲) — کمتر از نصف رشد ایتالیا، اما به دلیل معکوس: فنلاند دوره را با سامانه انتشار بالغی آغاز کرد که نزدیک ظرفیت کامل کار می‌کرد. ایتالیا از پایه پایین‌تر catch-up می‌کرد؛ فنلاند مرزی را نگه می‌داشت.",
        "تفاوت سطح تعیین‌کننده است: حدود ۱٬۳۰۰–۱٬۵۰۰ انتشار به ازای میلیون نفر — حدود دو برابر خروجی سرانه ایتالیا، رتبه ۶ جهانی در ۲۰۲۳ — با سهم بالای مقالات ۱۰٪ پراستناد و همکاری بین‌المللی فشرده. پایه دانشگاهی با نوکیا فرو نپاشید. به همین دلیل شکاف ورودی–خروجی GII مسئله تجاری‌سازی است، نه کیفیت علم.",
      ],
      statLabels: [
        "۲۰۰۴ → ۲۰۲۲",
        "سرانه در برابر ایتالیا",
        "رتبه سرانه (۲۰۲۳)",
        "نقش در سامانه",
      ],
    },
  },
  rd_pct_gdp: {
    Italy: {
      verdict: "تدریجی، ساختاراً پایین",
      paragraphs: [
        "شدت تحقیق‌وتوسعه از ۱٫۰۵٪ به ~۱٫۳۹٪ تولید رسید (۳۲٪+ نسبی در بیست سال)، سریع‌ترین در ۲۰۱۰–۲۰۲۰ زیر Horizon 2020. افت ظاهری پس از همه‌گیری اثر مخرج است: تولید سریع‌تر از هزینه تحقیق‌وتوسعه رشد کرد. ایتالیا همچنان بسیار زیر میانگین اتحادیه اروپا (۲٫۱۴٪) و هدف ۳٪ است؛ در دهه گذشته GERD/GDP فقط ۰٫۰۴pp رشد کرد.",
        "مسئله ساختاری تحقیق‌وتوسعه بنگاه‌هاست: ۰٫۷۶٪ تولید در برابر میانگین ۱٫۴۹٪ اتحادیه، با ۷۳٫۱٪ متمرکز در بنگاه‌های بزرگ. فقط یک بنگاه کوچک از هر ده مورد هزینه تحقیق‌وتوسعه گزارش می‌دهد و این سهم بین ۲۰۲۰ و ۲۰۲۴ ۱۱٪ افت کرد. دانشگاه و دولت بار نامتناسبی می‌کشند — دقیقاً چرا شمار مقالات رشد می‌کند اما ثبت اختراع دنبال نمی‌کند.",
      ],
      statLabels: [
        "شدت ۲۰۲۵",
        "R&D بنگاه‌ها",
        "سهم بنگاه بزرگ",
        "میانگین اتحادیه",
      ],
    },
    Finland: {
      verdict: "بالا، اما ساختاراً زخمی",
      paragraphs: [
        "با ۳٫۱۹٪ تولید (۲۰۲۵) فنلاند بیش از دو برابر شدت ایتالیا هزینه می‌کند و رتبه ۹ جهانی دارد — اما کل، تعدیلی خشن را پنهان می‌کند. تحقیق‌وتوسعه در ۲۰۰۹ به اوج ۳٫۷۳٪ رسید و تا ۲۰۱۶ به ۲٫۷۵٪ سقوط کرد: حدود یک واحد کامل درصد تولید در هفت سال. نوکیا در ۲۰۰۸ ۳۷٪ تحقیق‌وتوسعه ناخالص داخلی و در اوج نزدیک نیمی از تحقیق‌وتوسعه بنگاه‌ها بود؛ تحقیق‌وتوسعه بنگاه‌ها از ۲۰۰۹ ~۳۰٪ افت کرد و تأمین مالی نوآوری مشارکتی سریع برداشته شد.",
        "بازگشت واقعی اما جزئی و متنوع‌تر است: تحقیق‌وتوسعه دارو ۳۱٪+ و ICT ۵۴٪+ بین ۲۰۰۹ و ۲۰۱۶ حتی وقتی الکترونیک فروپاشید. با این‌همه تحقیق‌وتوسعه بنگاه و دولت هنوز ~۲۰٪ و ~۲۸٪ زیر سطح ۲۰۰۹‌اند. نسبت بالا تا حدی با هزینه عمومی و بخش خصوصی کوچک‌تر و متنوع نگه داشته می‌شود — نه بازگشت پایه تحقیق‌وتوسعه شرکتی پیشا۲۰۱۳.",
      ],
      statLabels: [
        "شدت ۲۰۲۵",
        "۲۰۰۹ → ۲۰۱۶",
        "سهم نوکیا از GERD '08",
        "R&D بنگاه در برابر ۲۰۰۹",
      ],
    },
  },
  hitech_exports_usd: {
    Italy: {
      verdict: "جهشی دیرهنگام و باریک",
      paragraphs: [
        "توقف، ثبات، سپس شتاب: ۲۷٫۸ میلیارد $ در ۲۰۰۷، افت بحران بدهی، بازگشت modest به ۳۲٫۹ میلیارد $ تا ۲۰۱۴ — سپس انفجار از ۳۲٫۹ (۲۰۲۰) به ۵۲٫۲ میلیارد $ (۲۰۲۳)، ۵۳٪+ در سه سال، و رسیدن به ۶۰٫۲ میلیارد $ در ۲۰۲۴. سهم های‌تک از صادرات ساخت از ۶٫۷٪ به ۱۲٫۳٪ رفت و تأیید می‌کند جابه‌جایی ترکیبی واقعی است، نه فقط قیمت.",
        "دو پیشران: صادرات دارو و فناوری پزشکی (مزیت دیرینه ایتالیا که تقاضای همه‌گیری و بازتولید تقویتش کرد)، و تجاری‌سازی دیرهنگام اختراع‌های ۲۰۱۰–۲۰۱۵ — وقفه ۷–۱۲ ساله اختراع-به-درآمد که زیرساخت ترجمه ضعیف ایتالیا آن را کش می‌دهد. جهش واقعی اما شکننده است: در چند بخش متمرکز و وابسته به چرخه سرمایه‌گذاری پیشین، نه خط لوله ثبت اختراعی که پیوسته پر شود.",
      ],
      statLabels: ["۲۰۲۴", "۲۰۲۰ → ۲۰۲۳", "وقفه تجاری‌سازی", "سهم ساخت ۲۰۲۴"],
    },
    Finland: {
      verdict: "فروپاشی ۷۲٪",
      paragraphs: [
        "اینجا شوک نوکیا بیشترین نمود را دارد: ۱۶٫۹ میلیارد $ (۲۰۰۸) → ۴٫۷ میلیارد $ (۲۰۱۳)، افت ۷۲٪ در پنج سال. گوشی موبایل به‌تنهایی از ۱۳٪ صادرات کالای فنلاند در ۲۰۰۰ به ۱٪ در ۲۰۱۳ رسید. کمیسیون اروپا برآورد کرد فروپاشی گوشی حدود نیمی از کل زیان سهم بازار صادرات فنلاند را توضیح می‌دهد؛ نوکیا مستقیماً ۳–۴٪ تولید، بیش از ۲۰٪ صادرات و ~۲۳٪ مالیات شرکتی (۲۰۰۳) را تولید می‌کرد.",
        "بازگشت جزئی است: ۵٫۳ میلیارد $ در ۲۰۲۳، ~۴٫۹ میلیارد $ در ۲۰۲۴–۲۵، با جابه‌جایی ترکیب به دارو، ICT و فناوری دفاعی/دوکاربردی. هیچ‌کدام به مقیاس صادرات دوران گوشی نرسیده. سری تشخیص ملی را تأیید می‌کند: فنلاند از نوکیا متنوع شد بدون جایگزینی مقیاسش — و در مدل‌های VIF سقوط ۲۰۰۹ این هدف (۴۸٪− در یک سال) شکست ساختاری‌ای است که ضریب شرطی تولید فنلاند را منفی می‌کند.",
      ],
      statLabels: [
        "۲۰۰۸ → ۲۰۱۳",
        "۲۰۲۵",
        "گوشی، صادرات کالا",
        "سهم نوکیا از صادرات",
      ],
    },
  },
  hitech_pct_manufactured: {
    Italy: {
      verdict: "ترکیب سرانجام جابه‌جا می‌شود",
      paragraphs: [
        "سهم محصولات های‌تک در صادرات ساخت از ۶٫۷٪ (۲۰۰۷) به ۱۰٫۱٪ (۲۰۲۳) و ۱۲٫۳٪ (۲۰۲۴) بالا رفت. چون این نسبت نویز قیمت و نرخ ارز را می‌گیرد، تأیید می‌کند جهش صادرات ۲۰۲۰–۲۰۲۴ جابه‌جایی ترکیبی واقعی به بخش‌های های‌تک است — دارو، medtech، دفاع و ساخت پیشرفته.",
        "یادداشت مدل‌سازی: این متغیر عمداً از رگرسیون‌های صادرات کنار گذاشته شد. صورتش خود هدف است (صادرات های‌تک ÷ صادرات ساخت)، پس رگرسیون صادرات روی آن اتحاد ریاضی است. تکرار اولیه آن را گنجاند و ضرایب «معنادار» کاذب ساخت — استخر VIF بازنگری‌شده هرگز از آن استفاده نمی‌کند.",
      ],
      statLabels: [
        "۲۰۰۷ → ۲۰۲۴",
        "۲۰۲۴",
        "نقش در مدل صادرات",
        "نقش در مدل GII",
      ],
    },
    Finland: {
      verdict: "از ۲۰٪+ به ~۹٪",
      paragraphs: [
        "سری سهم داستان فروپاشی را به‌صورت واقعی می‌گوید: ~۲۲٪ صادرات ساخت در میانه ۲۰۰۰ → ۹٫۰٪ تا ۲۰۱۳، و تثبیت حدود ۹–۱۰٪ از آن پس. سقوط دلار اسمی تا حدی قیمت بود؛ این نسبت فروپاشی ترکیبی واقعی از ساختار ۲۰٪+ دوران نوکیا را تأیید می‌کند.",
        "یک دهه بعد سهم برنگشته — سبد صادرات فنلاند متنوع شد (دارو، ICT، دفاع/دوکاربردی) اما هیچ‌چیز تمرکز ارزش های‌تک دوران گوشی را بازتولید نمی‌کند. مثل ایتالیا، این متغیر به‌عنوان همان‌گو از مدل‌های صادرات حذف شد؛ فقط با پرچم صریح همان‌گویی جزئی وارد مدل GII می‌شود.",
      ],
      statLabels: [
        "میانه ۲۰۰۰ → ۲۰۲۵",
        "حضیض (۲۰۱۳)",
        "باند پسا۲۰۱۶",
        "نقش در مدل صادرات",
      ],
    },
  },
  gini_index: {
    Italy: {
      verdict: "نابرابری به‌عنوان ترمز انتشار",
      paragraphs: [
        "به‌طور چشمگیری باثبات — ۳۴٫۳ در ۲۰۰۴، ۳۳٫۷ در ۲۰۲۵ — اما ثبات در سطح بالا سه فاز را می‌پوشاند: افزایش دوران بحران (۲۰۰۷–۲۰۱۲، ریاضت که به فرودستان خورد)، اوج نابرابری (۲۰۱۳–۲۰۱۷، شکاف شمال–جنوب)، و بهبودی شکننده (۲۰۱۸–۲۰۲۲) با حمایت‌های همه‌گیری که با برداشتنشان برگشت.",
        "پیوند نوآوری غیرمستقیم اما نیرومند است: تحقیق‌وتوسعه، ثبت اختراع و نوآوری باکیفیت به‌شدت در مرکز-شمال متمرکز است — بانک ایتالیا نوآوری را «در سلطه فزاینده بنگاه‌های مستقر» می‌یابد با اوج کیفیت در مرکز-شمال. ظرفیت جذب ناهموار توزیع شده، پس دوبرابرشدن صادرات های‌تک جینی را تکان نداد: منافع منطقه‌ای و بخشی متمرکز بودند. بدون ظرفیت جذب جنوب، رشد کل تحقیق‌وتوسعه شکاف نوآوری را پهن می‌کند نه باریک.",
      ],
      statLabels: ["۲۰۲۵", "بازه ۲۲ساله", "الگوی فضایی", "نتیجه مدل VIF"],
    },
    Finland: {
      verdict: "پایه فراگیر، قله نازک",
      paragraphs: [
        "یکی از پایین‌ترین ضرایب جینی جهان، در باند باریک ۲۶٫۸–۲۸٫۳. همراه با اعتماد بالا و نهادهای قوی، نابرابری پایین از ورودی‌های نوآوری پشتیبانی می‌کند — آموزش، تحقیق پایه، ثبات اجتماعی — و توسعه منطقه‌ای نسبتاً یکنواخت.",
        "اما نابرابری پایین شرط-enable است، نه سازوکار ترجمه. سامانه فنلاند در پایه فراگیر و در قله نازک است: افراد بسیار تحصیل‌کرده و علم قوی تولید می‌کند اما در تولید تجاری‌سازهای بزرگ تحقیق‌وتوسعه‌محور می‌ماند. نامتقارنی GII (ورودی ۵، خروجی ۱۰) بیان کمی همان است. احتیاط: ضریب مثبت «معنادار» جینی در مدل صادرات VIF مصنوع روند مشترک در بازه ±۱٫۵ واحد است — اهرم سیاست نیست.",
      ],
      statLabels: ["۲۰۲۵", "بازه ۲۲ساله", "رتبه ورودی / خروجی GII", "ضریب VIF"],
    },
  },
  gdp_ppp_percapita: {
    Italy: {
      verdict: "رشد بدون سود نوآوری",
      paragraphs: [
        "حدوداً دوبرابر: ۲۹٬۵۸۱ $ (۲۰۰۴) → ۶۲٬۸۰۳ $ (۲۰۲۵). اما مسیر سه‌تکه می‌شود: ۲۰٪+ واقعی پیش از بحران (۲۰۰۴–۲۰۰۸)، توقف هفت‌ساله حول ۳۴–۳۷ هزار $ (۲۰۰۹–۲۰۱۵)، و جهش ~۵۰٪ پس از ۲۰۱۶ که بخش مهمی‌اش تورم است نه بهره‌وری. جهش صادرات های‌تک ۲۰۲۱–۲۰۲۳ کمک کرد؛ GII و ثبت اختراع متناسب بهبود نیافتند.",
        "گفتنی است هزینه تحقیق‌وتوسعه در توقف به رشد ادامه داد — تحقیق عمومی نسبتاً از چرخه کسب‌وکار عایق است درحالی‌که سرمایه‌گذاری نوآوری خصوصی procyclical و مقید است. در مدل لگاریتمی VIF، تولید سرانه تنها پیش‌بین معنادار ایتالیاست: ۲٫۷٪+ صادرات های‌تک به ازای هر ۱۰۰۰$ درآمد PPP اضافی (p < ۰٫۰۰۱، HC3). سطح توسعه، نه ورودی نوآوری، همبستگی را حمل می‌کند.",
      ],
      statLabels: ["۲۰۰۴ → ۲۰۲۵", "توقف", "اثر VIF", "معناداری VIF"],
    },
    Finland: {
      verdict: "دهه ازدست‌رفته، سپس بازگشت",
      paragraphs: [
        "۳۱٬۱۹۵ $ (۲۰۰۴) → ۶۵٬۸۸۵ $ (۲۰۲۵)، با توقفی کش‌دار به‌دلیل نوکیا در میانه: ۳۷٬۹۸۸ $ در ۲۰۰۹ و فقط ۴۲٬۲۵۸ $ در ۲۰۱۵ — به‌زحمت ۱۱٪+ در شش سال. شتاب پسا۲۰۱۶ بازتاب تنوع، خدمات و مقیاس‌گیری استارتاپ (به‌علاوه تورم) است، نه موتور تحقیق‌وتوسعه شرکتی احیاشده: شدت تحقیق‌وتوسعه وقتی درآمد راکد بود افت کرد، سپس وقتی درآمد شتاب گرفت فقط جزئی برگشت.",
        "در مدل لگاریتمی VIF ضریب شرطی تولید فنلاند منفی است (۱٫۷٪− صادرات به ازای ۱۰۰۰$+، p < ۰٫۰۰۱). این «درآمد صادرات را کم می‌کند» نیست: با کنترل ثبت اختراع و تحقیق‌وتوسعه، واریانس باقیمانده تولید چرخه کسب‌وکار را می‌گیرد — بیش از همه ۲۰۰۹، وقتی صادرات ۴۸٪ سقوط کرد درحالی‌که درآمد PPP بالا می‌رفت. رابطه غیرشرطی مثبت است؛ چرخش علامت مصنوع شکست ساختاری است و در سراسر تحلیل چنین پرچم می‌خورد.",
      ],
      statLabels: ["۲۰۰۴ → ۲۰۲۵", "۲۰۰۹ → ۲۰۱۵", "اثر VIF (شرطی)", "خوانش"],
    },
  },
  gov_debt_pct_gdp: {
    Italy: {
      verdict: "قید مالی الزام‌آور",
      paragraphs: [
        "بالای ۱۰۰٪ تولید در کل دوره — دومین بالاترین منطقه یورو پس از یونان. سه فاز: رشد سریع از ۱۰۳٫۵٪ (۲۰۰۷) به ۱۳۴٫۸٪ (۲۰۱۴)؛ فلات ریاضتی حول ۱۳۴٪؛ جهش همه‌گیری به ۱۵۴٫۴٪ در ۲۰۲۰، بزرگ‌ترین افزایش تک‌ساله تاریخ ایتالیا. افت به ~۱۳۴٪ تا ۲۰۲۳ عمدتاً مصنوع تورم است: تولید اسمی رشد کرد، بار واقعی کوچک نشد.",
        "پیامد نوآوری مستقیم است: خدمت بدهی و تحکیم، تحقیق‌وتوسعه عمومی و بودجه دانشگاه را بیرون می‌رانند. حمایت عمومی ایتالیا از نوآوری «کم‌کامل‌تر و کم‌سخاوت‌تر» از همتایان اتحادیه است و بار به شمال صنعتی و برنامه‌های چارچوب اتحادیه می‌افتد — جایی که نرخ موفقیت ایتالیا (~۷٫۵٪ در برابر میانگین ۱۳٪) زیر حد است. بدهی نویز پس‌زمینه کلان نیست؛ فعالانه شکل می‌دهد چه کسی توان نوآوری دارد.",
      ],
      statLabels: [
        "۲۰۲۵",
        "اوج همه‌گیری (۲۰۲۰)",
        "نرخ موفقیت Horizon",
        "نتیجه مدل VIF",
      ],
    },
    Finland: {
      verdict: "دالانی که تنگ می‌شود",
      paragraphs: [
        "از ۳۲٫۶٪ تولید (۲۰۰۸) به ۸۶٫۸٪ (۲۰۲۵)، با پیش‌بینی‌های صندوق/کمیسیون نزدیک ۸۹–۹۱٪ در ۲۰۲۶. رشد، شوک دوقلوی بحران مالی و فروپاشی نوکیا را دنبال می‌کند، فلاتی پیشا-همه‌گیری در ۶۵–۶۸٪، سپس صعود پیوسته پسا۲۰۲۰. فنلاند رتبه اعتباری بالا و خدمت بدهی قابل‌مدیریت دارد — این تله ایتالیا نیست.",
        "اما جهت حرکت برای سیاست نوآوری مهم است: بازگشت تحقیق‌وتوسعه پسانوکیا تا حدی عمومی تأمین شده و نسبت بدهی صعودی فضای مالی تحقیق‌وتوسعه عمومی، دانشگاه‌ها و نهادهایی مثل Business Finland را تنگ می‌کند. اگر تحکیم گاز بگیرد، جزء عمومی سامانه نوآوری می‌تواند قربانی بعدی باشد — سامانه را به scale-up خصوصی می‌راند، دقیقاً ضعیف‌ترین بُعدش. VIF بدهی را برای هم‌خطی در فنلاند حذف کرد؛ مدل GII آن را نگه می‌دارد، غیرمعنادار.",
      ],
      statLabels: [
        "۲۰۰۸ → ۲۰۲۵",
        "پیش‌بینی ۲۰۲۶",
        "وضعیت قید",
        "نتیجه مدل VIF",
      ],
    },
  },
  population: {
    Italy: {
      verdict: "زمینه، نه پیشران",
      paragraphs: [
        "جمعیت ایتالیا حول ۶۰٫۳ میلیون در ۲۰۱۴ اوج گرفت و به‌آرامی تا ۵۸٫۹ میلیون در ۲۰۲۵ افت کرد. روایت نوآوری اختصاصی برای این سری نیست — نقش تحلیلی‌اش مخرج پشت نرمال‌سازی‌های سرانه است (ثبت اختراع به ازای میلیون، مقاله به ازای میلیون، صادرات های‌تک سرانه)، جایی که مقایسه ایتالیا–فنلاند منصفانه می‌شود.",
        "عمداً از استخر نامزد VIF کنار گذاشته شد: درون نمونه تقریباً تخت، هم‌خط با شمار ثبت اختراع و تولید سرانه، و تقریباً بدون اطلاعات برای توضیح حرکات صادرات. نگه‌داشتنش نویز اضافه می‌کرد، نه سیگنال.",
      ],
      statLabels: ["۲۰۲۵", "اوج (۲۰۱۴)", "نقش تحلیلی", "استخر VIF"],
    },
    Finland: {
      verdict: "زمینه، نه پیشران",
      paragraphs: [
        "رشد پیوسته از ۵٫۲۳ میلیون (۲۰۰۴) به ۵٫۶۵ میلیون (۲۰۲۵)، حدود ۸٪+. مثل ایتالیا، این سری زیرساخت است نه داستان: نماهای سرانه را نیرو می‌دهد که مقیاس واقعی فنلاند را آشکار می‌کنند — حدود دو برابر مقالات ایتالیا به ازای میلیون، و شکاف صادرات های‌تک سرانه بسیار کوچک‌تر از شکاف دلار خام.",
        "به همان دلایل از استخر VIF حذف شد: تختی درون کشور، هم‌خطی، پیشین ضعیف. نماهای سرانه و شاخص داشبورد روی هر شاخص شمارشی دقیقاً به این دلیل وجود دارند که مقایسه مطلق ایتالیا–فنلاند بدون این مخرج گمراه‌کننده است.",
      ],
      statLabels: ["۲۰۲۵", "۲۰۰۴ → ۲۰۲۵", "نقش تحلیلی", "استخر VIF"],
    },
  },
  gii_score: {
    Italy: {
      verdict: "دهه افت نسبی",
      paragraphs: [
        "امتیاز از ۴۰٫۶۹ (۲۰۱۱) به اوج ۴۷٫۸۵ (۲۰۱۳) رفت، سپس به ۴۴٫۹۰ (۲۰۲۵) لغزید؛ رتبه از ۲۶ (۲۰۲۳–۲۴) به ۲۸ از ۱۳۹. نامتقارنی ورودی–خروجی تشخیصی است: خروجی رتبه ۱۹ در برابر ورودی ۳۷ — ایتالیا ورودی‌های modest را نسبتاً کارآمد تبدیل می‌کند، معکوس نمای فنلاند.",
        "افت، فروپاشی علم نیست. ورودی‌های راکد است — تحقیق‌وتوسعه بنگاه ۰٫۷۶٪ تولید، سرمایه جسورانه ۰٫۰۳٪ تولید (نصف میانگین اتحادیه) — به‌علاوه گلوگاه ترجمه unchanged: دفاتر انتقال فناوری کم‌نیرو (۵٫۷ FTE در برابر میانگین ۱۱ اتحادیه) و خلق spin-off عمومی که از ۱۶۲ (۲۰۱۸) به ۸۶ (۲۰۲۳) افتاد. رگرسیون اختصاصی GII هیچ پیشران خطی معناداری در N=۱۵ نمی‌یابد؛ گلوگاه ساختاری است، نه یک اهرم.",
      ],
      statLabels: [
        "امتیاز / رتبه ۲۰۲۵",
        "رتبه ورودی / خروجی",
        "سرمایه جسورانه",
        "Spin-off ۲۰۱۸ → ۲۰۲۳",
      ],
    },
    Finland: {
      verdict: "ورودی تراز جهانی، خروجی رده دوم",
      paragraphs: [
        "رتبه ۷ از ۱۳۹ در ۲۰۲۵ (امتیاز ۵۷٫۷)، با ورودی ۵ و خروجی ۱۰ — و شکاف تبدیل پهن‌تر شده: رتبه خروجی ۸ (۲۰۲۰) → ۱۰ (۲۰۲۵) لغزید درحالی‌که ورودی ۸ → ۵ بهبود یافت. مسیر بلندمدت امتیاز در ۶۱٫۸ (۲۰۱۲) اوج می‌گیرد، در ۵۶٫۹ (۲۰۲۲) حضیض، و فقط جزئی برمی‌گردد.",
        "سازوکارها: شکاف تأمین مالی follow-on (≈۷۰٪ سرمایه جسورانه ۲۰۲۴ منشأ خارجی داشت)، همکاری دانشگاه–صنعت زیر همتایان OECD، لایه نازک بنگاه‌های بزرگ تحقیق‌وتوسعه‌محور، و تخصص‌های deep-tech (کوانتوم، هوش مصنوعی، دفاع) که وقفه تجاری‌سازی‌شان یعنی ورودی امروز خروجی فرداست. زیست‌بوم استارتاپ — ۴٬۲۰۰ شرکت، ۱۵ یونیکورن، تأمین مالی رکوردی ۲۰۲۵ — پرشور است اما هنوز مقیاس نگرفته. مسئله فنلاند تبدیل است، نه شرایط.",
      ],
      statLabels: [
        "امتیاز / رتبه ۲۰۲۵",
        "رتبه ورودی / خروجی",
        "سهم خارجی VC ۲۰۲۴",
        "زیست‌بوم استارتاپ",
      ],
    },
  },
};

export const FA_GII_NOTES: string[] = [
  "GII فقط از ۲۰۱۱ (ایتالیا) و ۲۰۱۳ (فنلاند) به بعد منتشر می‌شود.",
  "rd_pct_gdp ایتالیا ۲۰۲۴–۲۰۲۵ خطی برون‌یابی شده؛ ۲۰۲۴ فنلاند درون‌یابی داخلی است.",
  "hitech_pct_manufactured تا حدی با GII (رکن دانش) همان‌گوست؛ اگر بماند پرچم می‌خورد.",
  "نمونه کوچک: N=۱۵ (ایتالیا)، N=۱۳ (فنلاند). توصیفی، نه علّی.",
  "آزمون حساسیت وقفه R&D، lag0 / lag1 / lag2 را جداگانه مقایسه می‌کند؛ وقفه انتخاب‌شده VIF ممکن است متفاوت باشد.",
];

export const FA_DLM_NOTES: string[] = [
  "نتایج مدل وقفه سطوح اصلی جداگانه نگه داشته شده‌اند.",
  "تفاضل مرتبه اول نامانایی مرتبط با روند را کاهش می‌دهد اما باقیمانده‌های ناهمبسته را تضمین نمی‌کند.",
  "HAC نیوی–وست کوواریانس ضرایب را تنظیم می‌کند و خودهمبستگی باقیمانده را برنمی‌دارد.",
  "مشخصه پویا شامل تغییرات صادرات با وقفه است.",
  "مشخصه اصلی فقط مشاهدات با اصالت واقعی را استفاده می‌کند.",
  "مشخصه همه-داده‌ها مشاهدات درون‌یابی و برون‌یابی‌شده را شامل می‌شود.",
  "R² بین مدل‌های سطوح و تفاضلی مستقیماً قابل مقایسه نیست.",
  "نتایج اکتشافی‌اند و علیت را اثبات نمی‌کنند.",
];

export const FA_DLM_WARNINGS: Record<string, string> = {
  nonstationary_diff: "دست‌کم یکی از سری‌های تفاضلی هنوز ناماناست.",
  autocorrelation: "خودهمبستگی باقیمانده هنوز قابل‌تشخیص است.",
  small_sample: "نمونه برآورد کوچک؛ استنباط را با احتیاط تفسیر کنید.",
};
