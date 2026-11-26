# VASSA Web Studio

Website portofolio dan layanan pembuatan website untuk UMKM dan perusahaan.

## Tech Stack

- Next.js (App Router) dengan TypeScript (strict mode)
- Tailwind CSS
- Font: Plus Jakarta Sans (judul dan teks utama) & DM Sans (label, tombol, teks pendukung)
- Data lokal statis di `src/data/`

## Struktur Proyek

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── data/
    ├── pricing.ts
    ├── projects.ts
    └── site.ts
```

Rute halaman yang direncanakan:
- `/` (Beranda)
- `/layanan`
- `/portofolio`
- `/portofolio/[slug]`
- `/tentang`
- `/kontak`

## Perintah Pengembangan

```bash
npm install
npm run dev
npm run build
npm run lint
```
