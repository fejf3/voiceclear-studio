<div align="center">

# 🎙️ VoiceClear Audio & Video Studio

**Free, 100% Local AI Music Removal, Speech Isolation & Lossless 4K Video Preservation for Windows**

**برنامج مجاني بالكامل يعمل محلياً على جهازك لإزالة الموسيقى وعزل الكلام والأصوات البشرية مع الحفاظ على جودة الفيديو الأصلية حتى 4K**

[![Latest Release](https://img.shields.io/github/v/release/fejf3/voiceclear-studio?style=for-the-badge&color=2563eb)](https://github.com/fejf3/voiceclear-studio/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%2F%2011%20x64-0d9488?style=for-the-badge)](#download)
[![Privacy](https://img.shields.io/badge/Privacy-100%25%20Local%20Offline-22c55e?style=for-the-badge)](#features)
[![GPU](https://img.shields.io/badge/GPU-AMD%20%7C%20Intel%20%7C%20NVIDIA%20%7C%20CPU-6366f1?style=for-the-badge)](#performance)

[**⬇ Download v1.2.1 for Windows**](https://github.com/fejf3/voiceclear-studio/releases/latest) · [**🧩 Edge Add-ons Companion**](#browser-extension) · [**العربية**](#العربية)

</div>

---

## ✨ Features

- **100% Local & Private:** Runs completely on your own PC — zero cloud uploads, zero subscriptions, zero duration limits.
- **No NVIDIA CUDA Required:** Runs fast on **AMD Radeon**, **Intel Arc/Iris**, and **NVIDIA** GPUs via DirectML, plus a safe CPU fallback.
- **Lossless 4K Video Preservation:** Replaces only the audio track (`-c:v copy`) — zero video quality loss, preserves 4K/2K/1080p, HDR, chapters, and subtitles.
- **Multiple AI Separation Models:**
  - `Kim Vocal 2 (ONNX)` — fast, high-suppression vocals & speech isolation
  - `UVR-MDX-NET-Voc_FT (ONNX)` — balanced vocal & speech extraction
  - `Bandit v2 Speech / Dialogue Only (ONNX 48kHz)` — cinematic dialogue isolation for hard layered music & SFX
  - `UVR_MDXNET_KARA_2 (ONNX)` — lead-vocal-only cleanup
  - `Mel-Band RoFormer Vocals (PyTorch MIT)` — top-tier accuracy for acoustic strings (Oud, Violin, Guitar)
- **Two-Pass Hard-Instrument Isolation:** Automatic complementary 2-pass scrubbing for difficult multi-layered tracks (e.g., `Kim Vocal 2` → `Bandit v2 Speech` for spoken content).
- **YouTube & Local Media:** Supports local video/audio files and permitted YouTube URLs with auto **4K / 2K / 1080p** detection and fast `aria2c` downloading.
- **Mobile Access (QR):** Control processing from Android or iPhone over local Wi-Fi and download results directly to your phone.
- **Browser Extension Companion:** One-click Manifest V3 extension for Microsoft Edge / Chrome / Brave that auto-pairs with the silent background service (`--headless-bridge`).
- **Bilingual UI:** Complete **Arabic (RTL)** & **English (LTR)** interface with Dark/Light modes.

---

## ⬇️ Download

| Edition | File | Size | SHA-256 |
| :--- | :--- | :---: | :--- |
| **Installer (Recommended)** | [`VoiceClearStudio-Setup-1.2.1-x64.exe`](https://github.com/fejf3/voiceclear-studio/releases/download/v1.2.1/VoiceClearStudio-Setup-1.2.1-x64.exe) | 294.1 MB | `729e59264f41f8aa7cc53779c9e13a70a3fd92e729d7c1881bc7ba824f862b5f` |
| **Portable (No Install)** | [`VoiceClearStudio-1.2.1-Portable-x64.zip`](https://github.com/fejf3/voiceclear-studio/releases/download/v1.2.1/VoiceClearStudio-1.2.1-Portable-x64.zip) | 401.7 MB | `8166793501f016314c32f2f920075ad14a10a363b4f1bebfb088ba950119b1db` |

> **First launch note:** Windows SmartScreen may show *"Windows protected your PC"* because the app is new and unsigned. Click **More info → Run anyway**. On first launch, the Onboarding Wizard downloads the compact AI model (~64 MB) once, then works completely offline.

---

## ⚡ Performance (Measured on Real Hardware)

| Model | Hardware Backend | Steady-State RTF | Real-World Speed |
| :--- | :--- | :---: | :--- |
| `UVR-MDX-NET-Voc_FT` | AMD Radeon 680M (DirectML) | `0.1169×` | **8.55× real-time** (4.5× faster than CPU) |
| `Kim Vocal 2` | DirectML (RTX 4050 Laptop) | `0.0676×` | **~8.1 min for a 2-hour video** |
| `Bandit v2 Speech` | DirectML (48 kHz) | `~0.9×` | **+32.66 dB SIR** music suppression |

---

## 🧩 Browser Extension

**VoiceClear Studio Companion** for Microsoft Edge (Manifest V3) — *currently in Microsoft Edge Add-ons review (`0RDCKH01PZ77`)*. Sends permitted media links straight to your local desktop app with live progress and auto-reveal in Windows Explorer.

---

## العربية

**VoiceClear Studio** هو برنامج مجاني يعمل **100% محلياً على جهازك** لإزالة الموسيقى وعزل الكلام والأصوات البشرية من الفيديوهات والملفات الصوتية مع **الحفاظ الكامل على جودة الفيديو الأصلية حتى 4K بدون إعادة ترميز**.

### أهم المميزات:
- خصوصية تامة 100% — بدون رفع أي ملفات للإنترنت وبدون حدود لمدة الفيديو.
- يعمل على أجهزة **AMD** و**Intel** و**NVIDIA** (وحتى بدون كرت شاشة عبر المعالج CPU).
- يدعم نماذج متقدمة: `Kim Vocal 2`، `UVR Voc_FT`، `Bandit v2 Speech` (للكلام والحوار)، `Karaoke 2`، و`Mel-Band RoFormer` (للموسيقى الصعبة والعود والوتريات).
- ميزة **العزل المضاعف (2-Pass)** للآلات الصعبة وطبقات الموسيقى المدمجة.
- ميزة **وصول الجوال (QR)** للتحكم وتنزيل النتائج من أندرويد وآيفون على نفس شبكة الواي فاي.
- واجهة **عربية (RTL) وإنجليزية (LTR)** كاملة مع الوضع الداكن والفاتح.

### التحميل المباشر:
- [**تحميل مثبّت Windows الرسمي (`Setup-1.2.1-x64.exe` — 294 MB)**](https://github.com/fejf3/voiceclear-studio/releases/download/v1.2.1/VoiceClearStudio-Setup-1.2.1-x64.exe)
- [**تحميل النسخة المحمولة (`Portable-1.2.1-x64.zip` — 402 MB)**](https://github.com/fejf3/voiceclear-studio/releases/download/v1.2.1/VoiceClearStudio-1.2.1-Portable-x64.zip)

*(عند التشغيل لأول مرة، لو ظهرت شاشة Windows SmartScreen اضغط **More info ← Run anyway**).*

---

## ⚖️ Responsible Use & Legal Notice

Process only media you own or have explicit permission to download/edit. Do not bypass DRM, paywalls, or platform access controls. Third-party model weights remain under their respective upstream licenses.
