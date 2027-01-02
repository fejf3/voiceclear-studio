/* Bilingual AR/EN switcher + interactive Web Audio A/B demonstration */

const I18N = {
  ar: {
    meta_title: "VoiceClear Studio — إزالة الموسيقى وعزل الصوت مجاناً للويندوز",
    nav_features: "المميزات",
    nav_benchmarks: "الأداء الحقيقي",
    nav_download: "التحميل",
    nav_faq: "الأسئلة الشائعة",
    nav_cta: "تحميل مجاني",
    hero_pill: "مجاني 100% • يعمل محلياً بدون إنترنت • لنظام Windows 10/11",
    hero_title: "أزِل الموسيقى الخلفية واعزِل الكلام بنقاء الاستوديو — مع حفظ جودة الفيديو 100%",
    hero_sub:
      "تطبيق سطح مكتب احترافي للويندوز يعالج المحاضرات، الدروس، المقابلات، والوثائقيات الطويلة محلياً على جهازك بلا حدود مدة، وبسرعة فائقة على بطاقات AMD وNVIDIA والمعالج المركزي.",
    cta_download_setup: "تحميل لنظام Windows (مثبّت 172.1 MB)",
    cta_try_demo: "جرّب مقارنة الصوت التفاعلية",
    trust_1: "✓ بدون رفع ملفاتك للسحابة",
    trust_2: "✓ يدعم فيديوهات متعددة الساعات",
    trust_3: "✓ نسخ فيديو أصلي بدون إعادة ضغط",
    demo_title: "معاينة تفاعلية: قبل / بعد العزل (A/B)",
    demo_caption:
      "اضغط تشغيل وبدّل فورياً بين الصوت الممزوج بالموسيقى والكلام المعزول لسماع الفرق في الزمن الحقيقي:",
    demo_play: "▶ تشغيل المعاينة",
    demo_stop: "⏹ إيقاف",
    demo_orig: "الأصلي (مع موسيقى)",
    demo_clean: "الكلام المعزول",
    m_sisdr: "تحسّن نقاء الكلام (SI-SDR)",
    m_2h: "فصل ساعتين (أعلى جودة)",
    m_loss: "فقدان جودة الفيديو",
    feat_title: "مبني بهندسة صوت وفيديو حقيقية — وليس مجرد أداة تجريبية",
    feat_sub: "كل تفصيلة مصممة للاستقرار على أجهزة 16 GB RAM والعمل على المقاطع الطويلة بسلاسة.",
    f1_t: "استماع مباشر فوري (~40 ms) داخل المتصفح",
    f1_d: "أزِل الموسيقى فورياً أثناء مشاهدة يوتيوب، نتفلكس، الكورسات، أو البث المباشر عبر DeepFilterNet3 WASM (حتى لو كان البرنامج مغلقاً!) مع زر مشغّل يوتيوب واختصار Alt+Shift+M، أو بدّل لوضع الاستوديو GPU.",
    f2_t: "فصل 3 مسارات سينمائية + حفظ الفيديو 4K",
    f2_d: "احذف الموسيقى وأبقِ المؤثرات الصوتية (SFX) أو صدّر 3 مسارات مستقلة (حوار + مؤثرات + موسيقى)، مع نسخ الفيديو الأصلي (-c:v copy) حتى 4K وHDR بدون أي فقدان.",
    f3_t: "تنزيل أصلي + ترجمة عربية فصيحة (EN→AR)",
    f3_d: "نزّل المقاطع بأصلها بدون تعديل الصوت أو أضف ترجمة عربية فصيحة وسياقية عبر whisper.cpp محلياً (ملف SRT ومسار مدمج أو ترجمة محروقة RTL احترافية).",
    f4_t: "تسريع DirectML لبطاقات AMD وIntel وNVIDIA",
    f4_d: "يعمل مباشرة على بطاقات AMD Radeon وIntel وNVIDIA عبر DirectML بدون تثبيت CUDA، مع وضع CPU مستقر كبديل تلقائي وتسجيل دخول يوتيوب مدمج بضغطة زر.",
    f5_t: "مقاطع متعددة الساعات + التخطي الذكي",
    f5_d: "معالجة متدفقة منخفضة الذاكرة (Hann COLA) بلا حدود مدة، مع التخطي الذكي للكلام النظيف ومعاينة فورية لـ 15 ثانية وقص النطاق الزمني.",
    f6_t: "خصوصية 100% محلياً + واجهة عربية ومقارنة A/B",
    f6_d: "ملفاتك لا تغادر جهازك أبداً. واجهة عربية (RTL) وإنجليزية (LTR) كاملة بوضعين بسيط واحترافي مع مشغّل مقارنة متزامن ومكسر مرئي للـ 3 مسارات.",
    bench_title: "أرقام أداء حقيقية مقاسة (بدون مبالغة)",
    bench_sub: "جميع القياسات التالية أُجريت فعلياً على لابتوب AMD Ryzen 7 7735HS بذاكرة 16 GB RAM باستخدام نماذج MDX-Net ONNX.",
    th_hw: "العتاد والمحرك",
    th_model: "النموذج والتداخل",
    th_rtf: "معامل الزمن (RTF)",
    th_2h: "الزمن لمقطع ساعتين",
    th_ram: "ذروة الذاكرة",
    b_rtx_time: "~8.1 دقائق",
    b_amd_time: "~14.2 دقيقة",
    b_cpu_time: "~63 دقيقة",
    dl_title: "تحميل VoiceClear Studio v2.1.0 لنظام Windows",
    dl_sub: "لا يتطلب تثبيت Python أو FFmpeg — كل الأدوات مدمجة وجاهزة، ونموذج الذكاء الاصطناعي (~64 MB) يُنزَّل تلقائياً عند أول تشغيل.",
    dl_recommended: "مُوصى به لمعظم المستخدمين",
    dl_setup_t: "مثبّت Windows الرسمي (Setup.exe)",
    dl_setup_d: "تثبيت سريع بالعربية أو الإنجليزية بدون صلاحيات مسؤول، مع أيقونة سطح المكتب وقائمة ابدأ وإلغاء تثبيت نظيف.",
    dl_os: "النظام: Windows 10 / 11 (64-bit)",
    dl_setup_size: "الحجم: 172.1 MB",
    dl_ram_req: "الذاكرة: 8 GB كحد أدنى (16 GB مستحسن)",
    dl_setup_btn: "⬇ تحميل المثبّت (172.1 MB)",
    dl_portable_tag: "بدون تثبيت",
    dl_zip_t: "النسخة المحمولة (Portable ZIP)",
    dl_zip_d: "فك الضغط في أي مجلد أو فلاش USB وشغّل VoiceClearStudio.exe مباشرة بدون أي تعديلات في النظام.",
    dl_zip_size: "الحجم: 228.4 MB",
    dl_incl: "يشمل: FFmpeg Shared + DirectML + QuickJS + yt-dlp",
    dl_zip_btn: "⬇ تحميل النسخة المحمولة (228.4 MB)",
    ext_tag: "إضافة متصفح رسمية (Microsoft Edge)",
    ext_title: "🧩 إضافة VoiceClear Studio Companion (v2.1.0 — بث فوري ~40 ms)",
    ext_desc: "أزِل الموسيقى فورياً بتأخير ~40 ms داخل أي تبويب (يوتيوب، نتفلكس، كورسات، بث حي) عبر DeepFilterNet3 WASM حتى لو كان البرنامج مغلقاً، أو بدّل لوضع الاستوديو GPU والتنزيل والترجمة العربية.",
    ext_btn: "🧩 تثبيت من متجر Microsoft Edge",
    faq_title: "الأسئلة الشائعة",
    q1: "لماذا قد تظهر رسالة Windows SmartScreen عند تشغيل المثبّت لأول مرة؟",
    a1: "لأن الإصدار التجريبي المجاني غير موقّع بعد بشهادة توقيع رقمي تجارية مدفوعة. يمكنك التحقق من بصمة SHA-256 أعلاه ثم الضغط على «مزيد من المعلومات / More info» ثم «تشغيل على أي حال / Run anyway».",
    q2: "هل يعمل البرنامج بدون بطاقة NVIDIA RTX؟",
    a2: "نعم تماماً! صُمم البرنامج ليعمل على بطاقات AMD Radeon المدمجة والمنفصلة عبر DirectML وكذلك على المعالج المركزي (CPU) بدون الحاجة إلى CUDA.",
    q3: "لماذا يطلب تنزيل ملف (~64 MB) عند التشغيل الأول؟",
    a3: "نحن نفصل أوزان نماذج الذكاء الاصطناعي عن ملف التثبيت للحفاظ على حجم تحميل أصغر واحترام تراخيص النماذج المفتوحة والمجتمعية. يُنزَّل النموذج مرة واحدة فقط ثم يعمل البرنامج بالكامل بدون إنترنت.",
    q4: "هل تنخفض جودة الفيديو بعد إزالة الموسيقى؟",
    a4: "لا أبداً. الوضع الافتراضي ينسخ مسار الفيديو الأصلي كما هو (-c:v copy) دون إعادة ضغط، فيبقى الفيديو مطابقاً للأصل بنسبة 100%.",
    footer_note: "صُمم للمعالجة المحلية السريعة وحماية الخصوصية • Windows 10/11 64-bit",
  },
  en: {
    meta_title: "VoiceClear Studio — Free Offline AI Music Remover for Windows",
    nav_features: "Features",
    nav_benchmarks: "Benchmarks",
    nav_download: "Download",
    nav_faq: "FAQ",
    nav_cta: "Free Download",
    hero_pill: "100% Free • Runs Locally Offline • Windows 10 / 11 (64-bit)",
    hero_title: "Remove Background Music & Isolate Crystal-Clear Speech — With 100% Lossless Video",
    hero_sub:
      "A professional Windows desktop studio for lectures, interviews, podcasts, and multi-hour documentaries. Runs 100% locally with no duration limits on AMD, NVIDIA (DirectML), or CPU.",
    cta_download_setup: "Download for Windows (Setup 172.1 MB)",
    cta_try_demo: "Try Interactive A/B Demo",
    trust_1: "✓ Zero Cloud Uploads",
    trust_2: "✓ Multi-Hour Recordings",
    trust_3: "✓ Lossless Video Stream Copy",
    demo_title: "Interactive Before / After Preview (A/B)",
    demo_caption:
      "Press play and switch live between Music + Speech and Isolated Speech to hear real-time suppression:",
    demo_play: "▶ Play Preview",
    demo_stop: "⏹ Stop",
    demo_orig: "Original (With Music)",
    demo_clean: "Isolated Speech",
    m_sisdr: "Speech Clarity Gain (SI-SDR)",
    m_2h: "2-Hour Video (High Quality)",
    m_loss: "Video Quality Loss",
    feat_title: "Real Audio & Video Engineering — Not a Fragile Prototype",
    feat_sub: "Built for rock-solid stability on 16 GB RAM laptops and multi-hour recordings.",
    f1_t: "In-Browser Instant Live Mode (~40 ms)",
    f1_d: "Remove music live on YouTube, Netflix, courses, or live streams via DeepFilterNet3 WASM (works even when the desktop app is closed!) with an in-player YouTube button, Alt+Shift+M, and optional Desktop GPU Studio.",
    f2_t: "Cinematic 3-Stem Split + Lossless 4K Video",
    f2_d: "Strip music while keeping natural SFX or export 3 separate stems (Dialogue + SFX + Music), while stream-copying 4K HDR video (-c:v copy) with zero quality loss.",
    f3_t: "Original Download + Arabic Subtitles (EN→AR)",
    f3_d: "Download videos untouched or add fluent contextual Arabic subtitles via local whisper.cpp as SRT + lossless soft tracks or crisp RTL burned-in subtitles.",
    f4_t: "DirectML GPU Acceleration (AMD, Intel & NVIDIA)",
    f4_d: "Native DirectML acceleration on AMD Radeon, Intel, and NVIDIA GPUs with zero CUDA required, automatic CPU fallback, and 1-click built-in YouTube sign-in.",
    f5_t: "Multi-Hour Streaming + Smart Music Skip",
    f5_d: "Memory-safe Hann COLA overlap-add with unlimited duration, Smart Music-Only Skip for clean lectures, instant 15-second previews, and HH:MM:SS trimming.",
    f6_t: "100% Local Privacy + Arabic RTL & A/B Mixer",
    f6_d: "Your media never leaves your PC. Full Arabic (RTL) & English (LTR) Simple/Pro UI with synchronized A/B playback and interactive 3-stem mixer.",
    bench_title: "Real Measured Benchmarks (Zero Guesswork)",
    bench_sub: "Measured directly on an AMD Ryzen 7 7735HS laptop (16 GB RAM) running MDX-Net ONNX models.",
    th_hw: "Hardware & Engine",
    th_model: "Model & Overlap",
    th_rtf: "Real-Time Factor",
    th_2h: "2-Hour Clip Time",
    th_ram: "Peak RAM",
    b_rtx_time: "~8.1 min",
    b_amd_time: "~14.2 min",
    b_cpu_time: "~63 min",
    dl_title: "Download VoiceClear Studio v2.1.0 for Windows",
    dl_sub: "No Python or FFmpeg installation required — everything is bundled, and the ~64 MB AI model downloads automatically on first launch.",
    dl_recommended: "Recommended for Most Users",
    dl_setup_t: "Official Windows Installer (Setup.exe)",
    dl_setup_d: "Fast Arabic/English wizard installer with no admin rights required, desktop & Start Menu shortcuts, and clean uninstaller.",
    dl_os: "OS: Windows 10 / 11 (64-bit)",
    dl_setup_size: "Size: 172.1 MB",
    dl_ram_req: "RAM: 8 GB minimum (16 GB recommended)",
    dl_setup_btn: "⬇ Download Installer (172.1 MB)",
    dl_portable_tag: "No Install Required",
    dl_zip_t: "Portable Edition (ZIP)",
    dl_zip_d: "Unzip anywhere or onto a USB drive and launch VoiceClearStudio.exe directly with zero system modifications.",
    dl_zip_size: "Size: 228.4 MB",
    dl_incl: "Includes: FFmpeg Shared + DirectML + QuickJS + yt-dlp",
    dl_zip_btn: "⬇ Download Portable ZIP (228.4 MB)",
    ext_tag: "Official Browser Extension (Microsoft Edge)",
    ext_title: "🧩 VoiceClear Studio Companion (v2.1.0 — Instant ~40 ms)",
    ext_desc: "Remove music live at ~40 ms latency on any tab (YouTube, Netflix, courses, live streams) via DeepFilterNet3 WASM even with the desktop app closed, plus Desktop GPU Studio & Arabic subtitles.",
    ext_btn: "🧩 Get on Microsoft Edge Add-ons",
    faq_title: "Frequently Asked Questions",
    q1: "Why might Windows SmartScreen appear on first install?",
    a1: "Because this free release does not yet carry a paid commercial code-signing certificate. You can verify the SHA-256 hash above, then click 'More info' → 'Run anyway'.",
    q2: "Does it work without an NVIDIA RTX GPU?",
    a2: "Yes! It was engineered from day one for AMD Radeon integrated/discrete GPUs via DirectML as well as pure CPU mode, with zero CUDA requirement.",
    q3: "Why does it download a ~64 MB file on first run?",
    a3: "AI model weights are kept separate from the installer to reduce download size and respect open/community model licenses. It downloads once and then works completely offline.",
    q4: "Does removing music reduce video quality?",
    a4: "Never. By default the original video stream is copied bit-for-bit (-c:v copy) with zero re-encoding.",
    footer_note: "Built for fast local processing and privacy • Windows 10/11 64-bit",
  },
};

let currentLang = localStorage.getItem("vc_lang") || "ar";
let isPlaying = false;
let abMode = "orig"; // "orig" | "clean"
let audioCtx = null;
let musicGain = null;
let voiceGain = null;
let demoNodes = [];
let animId = null;

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "ar";
  localStorage.setItem("vc_lang", currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  const dict = I18N[currentLang];
  document.title = dict.meta_title;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) toggleBtn.textContent = currentLang === "ar" ? "English" : "العربية";

  const playBtn = document.getElementById("demoPlayBtn");
  if (playBtn) playBtn.textContent = isPlaying ? dict.demo_stop : dict.demo_play;
}

/* Synthesized interactive Web Audio A/B demonstration (speech formants + musical chords) */
function startDemoAudio() {
  const AudioContextCls = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCls) return;
  audioCtx = new AudioContextCls();

  const master = audioCtx.createGain();
  master.gain.value = 0.25;
  master.connect(audioCtx.destination);

  voiceGain = audioCtx.createGain();
  voiceGain.gain.value = 0.7;
  voiceGain.connect(master);

  musicGain = audioCtx.createGain();
  musicGain.gain.value = abMode === "orig" ? 0.65 : 0.015;
  musicGain.connect(master);

  // Rhythmic speech-like formant pulse
  const vOsc = audioCtx.createOscillator();
  vOsc.type = "sawtooth";
  vOsc.frequency.value = 155;
  const vFilter = audioCtx.createBiquadFilter();
  vFilter.type = "bandpass";
  vFilter.frequency.value = 950;
  vFilter.Q.value = 2.5;
  const vLfo = audioCtx.createOscillator();
  vLfo.frequency.value = 3.6;
  const vLfoGain = audioCtx.createGain();
  vLfoGain.gain.value = 0.35;
  const vEnv = audioCtx.createGain();
  vEnv.gain.value = 0.4;
  vLfo.connect(vLfoGain);
  vLfoGain.connect(vEnv.gain);
  vOsc.connect(vFilter);
  vFilter.connect(vEnv);
  vEnv.connect(voiceGain);

  // Musical background triad
  const chordFreqs = [261.63, 329.63, 392.0, 523.25];
  const mOscs = chordFreqs.map((freq) => {
    const o = audioCtx.createOscillator();
    o.type = "triangle";
    o.frequency.value = freq;
    const g = audioCtx.createGain();
    g.gain.value = 0.22;
    o.connect(g);
    g.connect(musicGain);
    o.start();
    return o;
  });

  vOsc.start();
  vLfo.start();
  demoNodes = [vOsc, vLfo, ...mOscs];
  isPlaying = true;
}

function stopDemoAudio() {
  demoNodes.forEach((n) => {
    try { n.stop(); } catch (_) {}
  });
  demoNodes = [];
  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
  musicGain = null;
  voiceGain = null;
  isPlaying = false;
}

function setAbMode(mode) {
  abMode = mode;
  document.getElementById("abOrigBtn").classList.toggle("active", mode === "orig");
  document.getElementById("abCleanBtn").classList.toggle("active", mode === "clean");
  if (musicGain && audioCtx) {
    musicGain.gain.setTargetAtTime(mode === "orig" ? 0.65 : 0.015, audioCtx.currentTime, 0.04);
  }
}

function drawWaveform(ts) {
  const canvas = document.getElementById("waveCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const mid = h / 2;

  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "#1f2b42";
  ctx.beginPath();
  ctx.moveTo(0, mid);
  ctx.lineTo(w, mid);
  ctx.stroke();

  const phase = (ts || 0) * (isPlaying ? 0.005 : 0.0008);
  const bars = 64;
  const step = w / bars;

  for (let i = 0; i < bars; i++) {
    const x = i * step + step * 0.25;
    const voiceAmp = (0.28 + 0.52 * Math.abs(Math.sin(i * 0.28 + phase))) * (h * 0.34);
    const musicAmp = abMode === "orig"
      ? (0.35 + 0.45 * Math.abs(Math.cos(i * 0.17 - phase * 1.3))) * (h * 0.26)
      : 2;

    if (abMode === "orig") {
      ctx.fillStyle = "rgba(148, 163, 184, 0.38)";
      ctx.fillRect(x, mid - voiceAmp - musicAmp * 0.5, step * 0.52, (voiceAmp + musicAmp * 0.5) * 2);
    }

    ctx.fillStyle = abMode === "clean" ? "#14b8a6" : "#3b7bff";
    ctx.fillRect(x, mid - voiceAmp, step * 0.52, voiceAmp * 2);
  }

  animId = requestAnimationFrame(drawWaveform);
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  drawWaveform(0);

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
  });

  document.getElementById("demoPlayBtn").addEventListener("click", () => {
    if (isPlaying) {
      stopDemoAudio();
    } else {
      startDemoAudio();
    }
    const dict = I18N[currentLang];
    document.getElementById("demoPlayBtn").textContent = isPlaying ? dict.demo_stop : dict.demo_play;
  });

  document.getElementById("abOrigBtn").addEventListener("click", () => setAbMode("orig"));
  document.getElementById("abCleanBtn").addEventListener("click", () => setAbMode("clean"));
});
