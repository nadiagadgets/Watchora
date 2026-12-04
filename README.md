# Watchora

Minimal video website with a hidden admin route (`/admin`). The homepage has no Admin button and no video title/category fields.

## Features
- Responsive dark blue design
- Video cards use thumbnail URLs
- Supports direct MP4/WebM/OGG URLs and embeddable video URLs
- Admin can add/delete videos at `/admin`
- Cloudflare Pages Functions + D1 database
- Admin password is stored as a Cloudflare secret, not in source code

## Deploy to Cloudflare Pages

1. Upload this project to a GitHub repository.
2. In Cloudflare, create a D1 database named `watchora-db`.
3. Open the D1 database console and run the SQL from `schema.sql`.
4. Copy the D1 database ID into `wrangler.toml`, replacing `REPLACE_WITH_YOUR_D1_DATABASE_ID`.
5. Connect the GitHub repository to Cloudflare Pages.
6. Set the build command to empty (no build step) and the build output directory to `.`.
7. In Pages project settings, add a D1 binding:
   - Variable name: `DB`
   - Select your `watchora-db` database
8. In Pages project settings > Variables and Secrets, add:
   - Name: `ADMIN_PASSWORD`
   - Value: choose a strong, private password
   Set it for Production (and Preview too if you use Preview deployments).
9. Deploy. Open `https://YOUR-SITE.pages.dev/admin` to log in.

## Important
- Keep `ADMIN_PASSWORD` private. Do not put it in GitHub or frontend files.
- Use video hosting that permits embedding or direct playback. Some websites block embedding.
- The search box filters the URL fields because this simple version does not include video titles.
