# Mohammad Abid Muslim Portfolio

A Next.js portfolio and printable CV covering humanitarian work, education, training, skills, and languages.

Run `npm ci` once, then `npm run dev` to open the development site. Run `npm run build` and `npm run check:export` to build and verify the static export. Run `npm start` to serve the export locally at http://127.0.0.1:3001/.

Profile content lives in `src/data/portfolio.ts`. The portrait is in `public/abid-muslim.png`.

The GitHub Pages workflow uses its configured base URL and path when building. For another static host, set `NEXT_PUBLIC_SITE_URL` to the canonical site URL and `NEXT_PUBLIC_BASE_PATH` to the URL subdirectory, if applicable, when building and checking the export.

The Documents section uses full-page images from `public/document-thumbnails/` for all 13 cards and enlarged previews. Their image dimensions are recorded in `src/data/document-previews.json`. Original files in the Git-ignored `public/documents/` directory enable local download links and are included in a local build's `out/` directory.
