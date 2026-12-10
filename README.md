# Librya Marketing Website
Static HTML/CSS/JS. Generated from `build.py` (optional; edit HTML directly if you prefer).
## Before launch
1. Forms: set `data-endpoint` on each form (e.g. Formspree or your own endpoint). Until set, forms show an honest "not connected" message and send nothing.
2. Add real screenshots to `assets/images/screenshots/` and licensed photos to `assets/images/hero/` (record sources in `IMAGE-SOURCES.md`).
3. Confirm Available/Planned status in `features.html`; replace `[email to be confirmed]` and legal dates; have a lawyer review `legal/`.
4. Self-host a font in `assets/fonts/` if desired (system font stack is used now).
5. Minify CSS/JS for production; set caching/gzip in Nginx.
## Nginx
```
server { server_name librya.co.ke; root /var/www/librya_marketing; index index.html; error_page 404 /404.html;
 location ~* \.(css|js|png|jpg|webp|ico|svg)$ { expires 30d; add_header Cache-Control "public"; } gzip on; }
```
Deploy to a new directory and server block; do not touch the Django app.
