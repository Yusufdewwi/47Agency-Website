# 47 Agency — Website Source (VS Code Ready)

مشروع موقع **47 Agency** الكامل ومنظّم بملفات منفصلة لسهولة التعديل والتطوير داخل **Visual Studio Code**.

## هيكل المشروع

```text
47-agency-website/
├── index.html          # هيكل الصفحات والأقسام (Home, About, Services, Work, Process, Insights, Footer)
├── css/
│   └── styles.css      # جميع الأنماط والألوان والانتقالات والهيدر التفاعلي
├── js/
│   └── app.js          # الترجمات (EN / AR / TR)، التنقل، عدّاد التحميل 00→47، والنماذج
├── assets/
│   ├── logo.png            # شعار 47 Agency
│   ├── brand-identity.jpg  # صورة الهوية البصرية
│   ├── web-ui.jpg          # صورة واجهات الويب
│   └── studio-camera.jpg   # صورة الإنتاج المرئي
├── .vscode/
│   └── settings.json   # إعدادات مقترحة لبرنامج VS Code
└── README.md
```

## طريقة التشغيل والتعديل

1. فك ضغط الملف `47-agency-website-vscode.zip`.
2. افتح مجلد `47-agency-website` داخل **VS Code**.
3. لتشغيل المعاينة المباشرة، ثبّت إضافة **Live Server** ثم اضغط بزر الفأرة الأيمن على `index.html` واختر **Open with Live Server** (أو افتح `index.html` مباشرة في المتصفح).

## أبرز أماكن التعديل السريع

- **تعديل الألوان والخطوط والانتقالات:** داخل `css/styles.css` في قسم `:root`.
- **تعديل النصوص والترجمات (EN / AR / TR):** داخل `js/app.js` في كائنات اللغة (`I18N`).
- **تعديل روابط التواصل الاجتماعي:** داخل `index.html` في قسم `<footer>` تحت عمود `Follow` (`Instagram`, `Facebook`, `LinkedIn`, `TikTok`).
- **ربط نماذج التواصل بخادم/إيميل حقيقي:** داخل `js/app.js` عند دالة معالجة إرسال النموذج (`form.addEventListener('submit', ...)`).
