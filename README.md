# Moh Studi!

Revision apps for primary school (KSSR), all in one website.

| Tahun | Subject | Folder |
|---|---|---|
| 4 | Sejarah | `tahun-4/sejarah/` |
| 4 | Bahasa Arab | `tahun-4/bahasa-arab/` |
| 4 | Pendidikan Islam | `tahun-4/pendidikan-islam/` |
| 4 | Sains | `tahun-4/sains/` |
| 3 | Bahasa Arab | `tahun-3/bahasa-arab/` |
| 3 | Mathematics (Part 1) | `tahun-3/maths-1/` |
| 3 | Mathematics (Part 2) | `tahun-3/maths-2/` |
| 3 | Pendidikan Islam | `tahun-3/pendidikan-islam/` |

`index.html` at the top is the home page. Every app has a 🏠 Moh Studi! button that leads back to it.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub, for example `moh-studi`.
2. Upload everything in this folder (keep the folders as they are), so `index.html` sits at the top of the repository.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/moh-studi/`.

## Notes

- Everything is plain HTML, so no build step is needed.
- Fonts load from Google Fonts, so the site needs internet the first time.
- Progress and settings are saved in each visitor's own browser (localStorage).
- To add a new subject, put its folder next to the others and add one line to the `APPS` list near the bottom of `index.html`.
