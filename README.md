# digitalxsh — دیجیتال ایکس‌ش

وب‌سایت رسمی **digitalxsh**؛ فروشگاه آنلاین خدمات دیجیتال — پریمیوم، استارز و گرام با قیمت ارزان و تحویل آنی.

> **گران نخرید، ارزان بخرید!** خرید از طریق ربات تلگرام: [@digitalxshagent](https://t.me/digitalxshagent)

---

## ✨ ویژگی‌ها

- طراحی پریمیوم و اختصاصی با UI/UX مدرن (دارک، گلس‌مورفیسم، گرادیان‌های متحرک)
- کاملاً ریسپانسیو برای دسکتاپ، تبلت و موبایل
- **۳ زبانه**: فارسی (RTL) / English (LTR) / العربية (RTL) — با حافظه انتخاب زبان
- انیمیشن‌های جذاب: ذرات متحرک، کارت‌های سه‌بعدی (Tilt)، شمارنده آماری، افکت‌های اسکرول، مارکی متحرک
- فونت‌های فارسی وزیرمتن و اینتر — **هاست شده داخل پروژه** (بدون وابستگی به CDN خارجی)
- سئو و دسترسی‌پذیری: عنوان‌گذاری معنایی، ARIA، پشتیبانی از `prefers-reduced-motion`
- سبک و سریع: بدون هیچ فریم‌ورک و بدون build step — فقط HTML/CSS/JS خالص

## 📁 ساختار پروژه

```
.
├── index.html            # صفحه اصلی (تمام سکشن‌ها)
├── assets/
│   ├── css/style.css     # استایل کامل + ریسپانسیو + انیمیشن‌ها
│   ├── js/i18n.js        # سیستم ۳ زبانه (fa/en/ar)
│   ├── js/main.js        # انیمیشن‌ها، منو، شمارنده‌ها، آکاردئون و…
│   ├── fonts/            # فونت‌های وزیرمتن و اینتر (woff2)
│   └── img/logo.svg      # لوگو
├── install.sh            # نصب یک‌باره روی VPS (ubuntu/Debian/CentOS/Alpine)
└── README.md
```

## 🚀 نصب روی VPS

**سیستم عامل هدف: Debian 11 / 12** (Ubuntu 20.04+ هم به‌طور کامل پشتیبانی می‌شود).
اسکریپت خودکار نوع سیستم و مدیر بسته را تشخیص می‌دهد و همه‌چیز را با `apt-get` روی دبین نصب می‌کند.

### روش ۱) یک دستور از طریق گیت‌هاب (بدون کپی فایل)

```bash
curl -fsSL https://raw.githubusercontent.com/amirnamdar1389/onewp/arena/4f264ba2-onewp/install.sh | sudo bash -s -- yourdomain.com --ssl
```

یا اگر ترجیح می‌دهی اول اسکریپت را ببینی:

```bash
curl -fsSL -o install.sh https://raw.githubusercontent.com/amirnamdar1389/onewp/arena/4f264ba2-onewp/install.sh
sudo bash install.sh yourdomain.com --ssl
```

### روش ۲) کلون کردن ریپو و اجرای اسکریپت

```bash
git clone --depth 1 --branch arena/4f264ba2-onewp https://github.com/amirnamdar1389/onewp.git digitalxsh
cd digitalxsh
sudo bash install.sh
```

یا با دامنه و گواهی HTTPS:

```bash
sudo bash install.sh yourdomain.com you@email.com --ssl
```

`install.sh` این کارها را انجام می‌دهد:

1. نصب **nginx** (تشخیص خودکار apt / dnf / yum / apk)
2. کپی فایل‌های سایت در `/var/www/digitalxsh`
3. ساخت کانفیگ nginx بهینه (gzip، کش، هدرهای امنیتی)
4. باز کردن پورت‌های ۸۰/۴۴۳ در فایروال
5. در صورت اضافه کردن `--ssl`، صدور گواهی رایگان **Let's Encrypt**

### روش ۲) دستی (بدون اسکریپت)

```bash
sudo apt update && sudo apt install -y nginx
sudo mkdir -p /var/www/digitalxsh
sudo cp index.html /var/www/digitalxsh/
sudo cp -r assets /var/www/digitalxsh/
```

سپس کانفیگ زیر را در `/etc/nginx/conf.d/digitalxsh.conf` بسازید:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    root /var/www/digitalxsh;
    index index.html;

    gzip on;
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

```bash
sudo nginx -t && sudo systemctl reload nginx
```

## ☁️ نکته مهم برای کلودفلر (جلوگیری از خطای 521)

خطای **521** یعنی کلودفلر به سرور شما وصل نمی‌شود. برای جلوگیری از آن:

1. رکورد DNS دامنه را بسازید (A record به IP سرور).
2. تا زمانی که سایت روی سرور بالا نیامد، رکورد را **DNS only / خاکستری (grey cloud)** بگذارید.
3. بعد از اینکه سایت بالا آمد، کلودفلر را روشن کنید (پروکسی نارنجی / Proxied).
4. اگر می‌خواهید آی‌پی واقعی بازدیدکننده‌ها را در لاگ‌ها ببینید:
   ```bash
   sudo bash install.sh yourdomain.com --cloudflare
   ```
   این گزینه فایل `cloudflare-realip.conf` را فعال می‌کند.

> چون این سایت کاملاً **استاتیک** است (بدون PHP و دیتابیس)، nginx مستقیم فایل‌ها را سرو می‌کند و کلودفلر بدون مشکل به آن وصل می‌شود.

## 🌐 پیش‌نمایش محلی

بدون هیچ وابستگی‌ای:

```bash
cd /path/to/project
python3 -m http.server 8080
# یا: npx serve .
```

سپس در مرورگر: `http://localhost:8080`

## 🔧 شخصی‌سازی سریع

| کار | محل ویرایش |
|---|---|
| متن‌ها و قیمت‌ها | `assets/js/i18n.js` (کلیدها در سه زبان) |
| رنگ‌ها و تم | متغیرهای `:root` در `assets/css/style.css` |
| لینک ربات / شبکه‌های اجتماعی | `https://t.me/digitalxshagent` در `index.html` |
| آمار (سفارش، مشتری و…) | `data-target` در `index.html` + کلیدهای `stat_*` |

## 📄 لایسنس

© 2026 digitalxsh — تمامی حقوق محفوظ است.
