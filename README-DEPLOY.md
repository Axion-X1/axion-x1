# AXION X1 — نشر الموقع / Deploying the site

## المحتويات
- `index.html` الموقع + لوحة التحكم (`#admin-panel`)
- `css/`, `js/`, `img/` الملفات الثابتة
- `content.json` المحتوى الافتراضي (يُستعمل إذا لم يوجد PHP)
- `api/api.php` واجهة الحفظ (المحتوى، الرسائل، رفع الصور، كلمة المرور)
- `data/` يُنشأ تلقائيًا: المحتوى المحفوظ، الرسائل، نسخ احتياطية (محمي من التصفح)
- `uploads/` الصور المرفوعة من لوحة التحكم
- `downloads/` ضع هنا `PCB-Studio-Setup.exe`

## النشر على استضافة PHP (Hostinger أو غيرها)
1. ارفع كل المجلد إلى `public_html`.
2. انسخ `api/config.sample.php` إلى `api/config.php` وضع كلمة مرور قوية في `admin_password` (واختياريًا بريدًا في `notify_email` لتصلك الطلبات).
3. ارفع ملف التثبيت إلى `downloads/PCB-Studio-Setup.exe`.
4. افتح `https://موقعك/#admin-panel` وادخل بكلمة المرور، ثم من «البرنامج والتحميل» ضع الرابط `downloads/PCB-Studio-Setup.exe`.
5. من «الإعدادات» غيّر كلمة المرور (تُحفظ مشفّرة في `data/auth.json`)، ثم يمكنك حذف السطر من `config.php`.
6. فعّل شهادة SSL (HTTPS) قبل استعمال لوحة التحكم.

المتطلبات: PHP 7.4 أو أحدث مع صلاحية كتابة في مجلدي `data` و `uploads`.

## Without PHP (static hosting)
The site works read-only from `content.json`. Edit in the dashboard, use **Settings › Export content (JSON)**, and replace `content.json` on the server.

## Backups
Every save keeps the previous version in `data/history/` (last 30).
