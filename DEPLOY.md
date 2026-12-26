# نشر الموقع وملفات التحميل مجاناً والظهور في بحث جوجل

## 1. استضافة ملفات التحميل الضخمة مجاناً (GitHub Releases)
1. أنشئ مستودعاً عاماً على GitHub (مثلاً: `voiceclear-audio-studio`).
2. من صفحة المستودع اضغط **Releases ← Draft a new release**.
3. اختر Tag باسم `v1.0.0` وارفع الملفين من مجلد `dist\release\`:
   - `VoiceClearStudio-Setup-1.0.0-x64.exe` (`257.8 MB`)
   - `VoiceClearStudio-1.0.0-Portable-x64.zip` (`351.0 MB`)
4. اضغط **Publish release**.

## 2. تحديث الروابط في الموقع
في ملفات مجلد `website\`:
- استبدل `YOUR_USERNAME` باسم حسابك على GitHub في:
  - `website\index.html` (روابط التحميل `downloadSetupLink` و`downloadZipLink`)
  - `website\robots.txt`
  - `website\sitemap.xml`

## 3. نشر الموقع مجاناً (اختر إحدى الطريقتين)
- **GitHub Pages (مجاني 100%):**
  من إعدادات المستودع `Settings ← Pages` اختر النشر من مجلد `/website` (أو ارفع محتويات `website/` على فرع `gh-pages`).
- **Cloudflare Pages (أسرع عالمياً مع SSL مجاني):**
  ادخل إلى https://pages.cloudflare.com ← **Create a project ← Direct Upload** واسحب مجلد `website\` بالكامل — سيصبح الموقع حياً خلال 30 ثانية!

## 4. الظهور في نتائج بحث جوجل (Google Search Console)
1. افتح https://search.google.com/search-console وأضف رابط موقعك.
2. أضف ملف الخريطة `sitemap.xml` في قسم **Sitemaps**.
3. الصفحة جاهزة بالفعل بـ **JSON-LD `SoftwareApplication` Schema** وكلمات مفتاحية عربية وإنجليزية لتظهر كبطاقة تطبيق في نتائج البحث.
