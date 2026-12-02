# 1-ci sinif sınaq testi

React + Vite ilə yazılmış test tətbiqi: Azərbaycan dili (334), ingilis dili (333) və riyaziyyat (333) — cəmi 1000 sual, 20-lik dəstlərlə.

## İşə salmaq

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ qovluğuna yığır
```

## Vercel-ə yükləmək

1. Layihəni GitHub-a push edin.
2. Vercel → **Add New → Project** → repozitoriyanı seçin.
3. Framework Preset avtomatik **Vite** olacaq (Build: `npm run build`, Output: `dist`). **Deploy** basın.

Və ya terminaldan: `npx vercel` (sonra `npx vercel --prod`).

## Struktur

```
src/
  App.jsx                 ekranlar arası keçid, sessiya və nəticə hesablanması
  components/
    Home.jsx              ad, fənn kartları, sıfırlama
    Quiz.jsx              sual ardıcıllığı, irəliləmə zolağı
    Question.jsx          bir sual və variantlar
    Result.jsx            bal, ulduzlar, səhv cavablar, növbəti dəst
    StarRating.jsx        0–3 ulduz
  hooks/useProgress.js    dəst mövqeyi və ən yaxşı ballar (localStorage)
  data/
    bank.json             1000 sual: [mətn, [3 variant], düzgün indeks]
    subjects.js           fənn rəngləri, dəst köməkçiləri
  styles.css
```

## Sual əlavə etmək

`src/data/bank.json`-da müvafiq fənnin massivinə `["Sual mətni", ["A", "B", "C"], 1]` formatında sətir əlavə edin (sonuncu rəqəm düzgün variantın indeksidir: 0, 1 və ya 2). Dəstlər avtomatik yenidən bölünür.

Qeyd: irəliləyiş yalnız həmin cihazın brauzerində saxlanılır.
