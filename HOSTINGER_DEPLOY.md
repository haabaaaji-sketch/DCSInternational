# Hosting DCS International LLP on Hostinger

This project is a Vite + React + TypeScript application configured for clean deployment on Hostinger Web Hosting (Apache / LiteSpeed), Cloud Hosting, or VPS.

---

## 1. Configure Your Production Settings

Before building, copy `.env.production.example` to `.env.production` and fill in your real company details:

```bash
cp .env.production.example .env.production
```

Values you can set in `.env.production`:
- `VITE_CONTACT_EMAIL` — Official DCS email displayed on the website
- `VITE_CONTACT_PHONE` — Official telephone number
- `VITE_REGISTERED_ADDRESS` — Registered office address in India
- `VITE_LINKEDIN_URL` — Official LinkedIn URL (optional)
- `VITE_WHATSAPP_NUMBER` — WhatsApp Business number with country code (optional)
- `VITE_ENQUIRY_API_ENDPOINT` — Set to `"/api/contact.php"` for Hostinger PHP email delivery, or a Formspree / CRM endpoint URL

Also update `yourdomain.com` inside:
- `public/robots.txt`
- `public/sitemap.xml`

---

## 2. Build the Production Bundle

```bash
npm install
npm run build
```

This creates a clean, self-contained `dist/` folder containing:
- `index.html`, compiled JS & CSS bundles under `assets/`
- `assets/shrinivas-modak.jpg` (leadership portrait)
- `.htaccess` (SPA routing for React Router, HTTPS redirect, compression, caching, security headers)
- `favicon.svg`, `robots.txt`, `sitemap.xml`
- `api/contact.php` (optional Hostinger PHP enquiry handler)

Internal source uploads under `public/assets/aistudio/` are automatically excluded from `dist/`.

---

## 3. Upload to Hostinger (Shared / Business / Cloud Hosting)

1. Log in to **Hostinger hPanel** → **Websites** → **Manage** → **File Manager**.
2. Open the **`public_html/`** folder (delete the default `default.php` placeholder if present).
3. Enable **Show Hidden Files** in File Manager settings so you can verify `.htaccess` is included.
4. Zip the **contents** of `dist/` (not the outer `dist` folder itself), upload the zip to `public_html/`, and extract it directly inside `public_html/`.
   - Confirm `public_html/index.html`, `public_html/.htaccess`, `public_html/assets/`, and `public_html/api/contact.php` sit directly inside `public_html/`.
5. In **hPanel** → **Security** → **SSL**, ensure SSL is active for your domain (the included `.htaccess` redirects HTTP traffic to HTTPS automatically).

> **Alternative (Hostinger Git / Node Deployment):** Connect your repository in hPanel with Build Command `npm run build` and Output Directory `dist`.

---

## 4. Enable the Contact Form (Optional PHP Delivery)

1. In `public_html/api/contact.php`, set:
   - `$RECIPIENT_EMAIL` to your DCS inbox
   - `$SENDER_EMAIL` to a mailbox on your Hostinger domain (e.g., `noreply@yourdomain.com`) so SPF/DKIM checks pass
2. Ensure `.env.production` had `VITE_ENQUIRY_API_ENDPOINT="/api/contact.php"` when you ran `npm run build`.
3. Test a submission from `/contact` and confirm you receive the email.

*(Alternatively, leave `api/contact.php` unused and point `VITE_ENQUIRY_API_ENDPOINT` to Formspree or your CRM webhook.)*

---

## 5. Quick Post-Launch Checklist

- Open `/`, `/about`, `/services`, `/industries`, `/leadership`, `/ventures`, and `/contact` and **hard-refresh** each URL directly to confirm `.htaccess` SPA routing works with no 404s.
- Verify the leadership portrait loads on both the Homepage and `/leadership`.
- Verify HTTPS padlock is active and favicon appears in browser tabs.
- Verify the Contact form sends a test enquiry (if `VITE_ENQUIRY_API_ENDPOINT` is configured).
- Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.
