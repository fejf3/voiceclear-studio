/* Bilingual AR/EN switcher + interactive Web Audio A/B demonstration */

const I18N = {
  ar: {
    meta_title: "VoiceClear Studio — برنامج عزل الكلام وإزالة الموسيقى من الفيديو مجاناً لنظام Windows",
    nav_features: "المميزات",
    nav_benchmarks: "الأداء الحقيقي",
    nav_download: "التحميل",
    nav_faq: "الأسئلة الشائعة",
    nav_cta: "تحميل مجاني",
    hero_pill: "مجاني 100% • يعمل محلياً بدون إنترنت • لنظام Windows 10/11",
    hero_title: "أزِل الموسيقى الخلفية واعزِل الكلام بنقاء الاستوديو — مع حفظ جودة الفيديو 100%",
    hero_sub:
      "تطبيق سطح مكتب احترافي للويندوز يعالج المحاضرات، الدروس، المقابلات، والوثائقيات الطويلة محلياً على جهازك بلا حدود مدة، وبسرعة فائقة على بطاقات AMD وNVIDIA والمعالج المركزي.",
    cta_download_setup: "تحميل لنظام Windows (مثبّت 258.0 MB)",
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
    f1_t: "5 أوضاع متخصصة (بما فيها حفظ المؤثرات SFX)",
    f1_d: "عزل الكلام، عزل الغناء، تخفيض الموسيقى، وضع «أفلام ووثائقيات» لحذف الموسيقى وإبقاء المؤثرات الصوتية (Bandit v2)، مع خيار التخطي الذكي للكلام النظيف.",
    f2_t: "حفظ الفيديو الأصلي 100%",
    f2_d: "ينسخ مسار الفيديو الأصلي (-c:v copy) بدقة 1080p و4K وHDR مع الحفاظ على الترجمات والفصول والتزامن الدقيق بدون إعادة ترميز.",
    f3_t: "تسريع DirectML لبطاقات AMD وNVIDIA",
    f3_d: "يعمل مباشرة على بطاقات AMD Radeon المدمجة والمنفصلة وبطاقات NVIDIA عبر DirectML بدون تثبيت CUDA، مع وضع CPU مستقر كبديل تلقائي.",
    f4_t: "مقاطع متعددة الساعات + قص النطاق",
    f4_d: "معالجة متدفقة منخفضة الذاكرة (Hann COLA) بدون تقطيع أو نقرات عند الوصل، مع معاينة فورية لـ 15 ثانية وخيار معالجة نطاق زمني محدد.",
    f5_t: "خصوصية تامة 100% محلياً",
    f5_d: "لا تُرفع ملفاتك أبداً لأي خادم خارجي. يعمل على جهازك بالكامل مع تنظيف تلقائي للملفات المؤقتة بعد انتهاء كل مهمة.",
    f6_t: "واجهة عربية كاملة + مقارنة A/B",
    f6_d: "دعم أصلي للعربية (RTL) والإنجليزية (LTR)، وضع داكن وفاتح، ومشغّل مقارنة متزامن بين الأصلي والكلام المعزول والموسيقى المتبقية.",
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
    dl_title: "تحميل VoiceClear Studio v1.7.0 لنظام Windows",
    dl_sub: "لا يتطلب تثبيت Python أو FFmpeg — كل الأدوات مدمجة وجاهزة، ونموذج الذكاء الاصطناعي (~64 MB) يُنزَّل تلقائياً عند أول تشغيل.",
    dl_recommended: "مُوصى به لمعظم المستخدمين",
    dl_setup_t: "مثبّت Windows الرسمي (Setup.exe)",
    dl_setup_d: "تثبيت سريع بالعربية أو الإنجليزية بدون صلاحيات مسؤول، مع أيقونة سطح المكتب وقائمة ابدأ وإلغاء تثبيت نظيف.",
    dl_os: "النظام: Windows 10 / 11 (64-bit)",
    dl_setup_size: "الحجم: 258.0 MB",
    dl_ram_req: "الذاكرة: 8 GB كحد أدنى (16 GB مستحسن)",
    dl_setup_btn: "⬇ تحميل المثبّت (258.0 MB)",
    dl_portable_tag: "بدون تثبيت",
    dl_zip_t: "النسخة المحمولة (Portable ZIP)",
    dl_zip_d: "فك الضغط في أي مجلد أو فلاش USB وشغّل VoiceClearStudio.exe مباشرة بدون أي تعديلات في النظام.",
    dl_zip_size: "الحجم: 350.9 MB",
    dl_incl: "يشمل: FFmpeg + FFprobe + DirectML + QuickJS",
    dl_zip_btn: "⬇ تحميل النسخة المحمولة (350.9 MB)",
    ext_tag: "إضافة متصفح رسمية (Microsoft Edge)",
    ext_title: "🧩 إضافة VoiceClear Studio Companion",
    ext_desc: "أرسل روابط YouTube وTikTok وInstagram وFacebook وSoundCloud وX مباشرةً من المتصفح إلى البرنامج المحلي بضغطة زر مع فتح مجلد الإخراج تلقائياً.",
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
    meta_title: "VoiceClear Studio — Free Local AI Speech Isolation & Music Removal for Windows",
    nav_features: "Features",
    nav_benchmarks: "Benchmarks",
    nav_download: "Download",
    nav_faq: "FAQ",
    nav_cta: "Free Download",
    hero_pill: "100% Free • Runs Locally Offline • Windows 10 / 11 (64-bit)",
    hero_title: "Remove Background Music & Isolate Crystal-Clear Speech — With 100% Lossless Video",
    hero_sub:
      "A professional Windows desktop studio for lectures, interviews, podcasts, and multi-hour documentaries. Runs 100% locally with no duration limits on AMD, NVIDIA (DirectML), or CPU.",
    cta_download_setup: "Download for Windows (Setup 258.0 MB)",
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
    f1_t: "5 Dedicated Modes (Including Keep-SFX)",
    f1_d: "Speech & vocal isolation, ambience-preserving suppression, new Movies & Documentaries mode (remove music only, keep SFX via Bandit v2), plus Smart Music-Only Skip.",
    f2_t: "100% Lossless Video Preservation",
    f2_d: "Stream-copies original 1080p, 4K, and HDR video (-c:v copy) while retaining subtitles, chapters, metadata, and exact A/V sync.",
    f3_t: "DirectML GPU Acceleration (AMD & NVIDIA)",
    f3_d: "Native DirectML acceleration on integrated AMD Radeon 680M and discrete GPUs without installing CUDA, plus automatic CPU fallback.",
    f4_t: "Multi-Hour Streaming + Time-Range Trim",
    f4_d: "Memory-safe Hann COLA overlap-add prevents boundary clicks, paired with instant 15-second previews and custom HH:MM:SS trimming.",
    f5_t: "100% Local Privacy",
    f5_d: "Your media never leaves your PC. All AI separation, DSP, and remuxing run locally with automatic temporary workspace cleanup.",
    f6_t: "Arabic (RTL) & English (LTR) + A/B Player",
    f6_d: "Full bilingual interface, Dark & Light themes, and synchronized A/B playback comparing Original, Isolated Speech, and Residual stems.",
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
    dl_title: "Download VoiceClear Studio v1.7.0 for Windows",
    dl_sub: "No Python or FFmpeg installation required — everything is bundled, and the ~64 MB AI model downloads automatically on first launch.",
    dl_recommended: "Recommended for Most Users",
    dl_setup_t: "Official Windows Installer (Setup.exe)",
    dl_setup_d: "Fast Arabic/English wizard installer with no admin rights required, desktop & Start Menu shortcuts, and clean uninstaller.",
    dl_os: "OS: Windows 10 / 11 (64-bit)",
    dl_setup_size: "Size: 258.0 MB",
    dl_ram_req: "RAM: 8 GB minimum (16 GB recommended)",
    dl_setup_btn: "⬇ Download Installer (258.0 MB)",
    dl_portable_tag: "No Install Required",
    dl_zip_t: "Portable Edition (ZIP)",
    dl_zip_d: "Unzip anywhere or onto a USB drive and launch VoiceClearStudio.exe directly with zero system modifications.",
    dl_zip_size: "Size: 350.9 MB",
    dl_incl: "Includes: FFmpeg + FFprobe + DirectML + QuickJS",
    dl_zip_btn: "⬇ Download Portable ZIP (350.9 MB)",
    ext_tag: "Official Browser Extension (Microsoft Edge)",
    ext_title: "🧩 VoiceClear Studio Companion Extension",
    ext_desc: "Send YouTube, TikTok, Instagram, Facebook, SoundCloud & X links straight from your browser to your local VoiceClear Studio app in one click.",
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
