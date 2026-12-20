# Helvacı Ali Pursaklar · tanıtım sitesi taslağı

Helvacı Ali Pursaklar şubesi için hazırlanmış, **tanıtım amaçlı** tek sayfalık site. İşletmenin resmi sitesi değildir. Bu yüzden:

- Sayfanın en üstünde ve altında "Tanıtım amaçlı taslak" notu var.
- `<meta name="robots" content="noindex, nofollow">` ve `public/robots.txt` ile arama motorlarına kapalı.

Satış olursa bu üçünü kaldırın: `src/layouts/Base.astro` içindeki robots satırı, `public/robots.txt`, `src/pages/index.astro` içindeki `.draft-note` ve altbilgideki not.

## Teknoloji

- [Astro 7](https://astro.build), sıfır framework çalışma zamanı, tek HTML + küçük bir JS dosyası
- WebGL ebru zemini (tahin ile pekmezin karışması), imleçle karıştırılabilir, ekran dışındayken durur
- CSS scroll-driven animations (`animation-timeline: view()`), desteklemeyen tarayıcıda IntersectionObserver yedeği
- View Transitions API: menü süzme ve gece/gündüz geçişi
- İstanbul saatine göre canlı "Şu an açık / kapalı" rozeti, akşam 19:00'dan sonra otomatik gece teması
- `oklch()` renkler, `color-mix()`, container queries, değişken fontlar (Fraunces, Manrope; yerel, dış istek yok)
- Harita yalnızca tıklanınca yüklenir (hız ve gizlilik)
- `prefers-reduced-motion` tam destek, erişilebilir başlık yapısı ve odak stilleri
- Tüm tabak çizimleri bu projeye özel SVG, stok fotoğraf yok

## Çalıştırma

```bash
npm install
npm run dev     # http://localhost:4321/helvaci-ali-pursaklar-/
npm run build   # dist/
```

`main` dalına her gönderimde `.github/workflows/deploy.yml` siteyi GitHub Pages'e yayınlar. Kendi alan adına geçince `SITE` ve `BASE` ortam değişkenlerini ayarlayın (`BASE=/`).

## İşletmeden teyit edilecekler

Tüm bilgiler `src/data/site.ts` içinde.

| Bilgi | Durum |
| --- | --- |
| Telefon / WhatsApp | Kaynaklarda iki farklı numara var, boş bırakıldı. Doldurulunca "Ara" ve "WhatsApp" düğmeleri kendiliğinden çıkar. |
| Kapı numarası | Kaynaklarda 13/F ve 14 geçiyor, boş bırakıldı. |
| Çalışma saati | 10:00 – 01:00, tek kaynaktan. |
| Menü | Ürün adları markanın sayfaları ve basından. Şubenin güncel menüsüyle eşleştirin, fiyat yok. |
| Fotoğraflar | İşletmenin kendi fotoğraflarıyla kartlar zenginleştirilebilir. |

## Kaynaklar

- Instagram: [@helvaciali.pursaklar](https://www.instagram.com/helvaciali.pursaklar/) (giriş istediği için içerik okunamadı)
- Adres, saat, açılış tarihi: [pursaklarburada.com](https://www.pursaklarburada.com/helvaci-ali/)
- Adres ve konum: [Yandex Haritalar](https://yandex.com.tr/maps/org/helvaci_ali_pursaklar/189449717424/)
- Marka hikâyesi (1892, 1900, Ali Bozacılar, dört kuşak): [helvaciali.com/hakkimizda](https://www.helvaciali.com/hakkimizda)
- Ürün çeşitleri: [Gazete Vatan](https://www.gazetevatan.com/galeri/bursada-tezgah-basinda-basladi-simdi-para-basiyor-20-ulkede-yok-satan-lezzet-2347676), [TasteAtlas](https://www.tasteatlas.com/helvaci-ali)

Helvacı Ali adı ve markası sahiplerine aittir.
