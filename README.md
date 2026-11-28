# falfora.com

Falfora'nın web sitesi. Sade HTML + CSS, derleme adımı yok. Cloudflare Pages üzerinde ücretsiz yayınlanır.

- `index.html` : tek sayfa ana site (Hakkında, Blog, Ürünler, Tarot Kursu)
- `blog/` : blog yazıları (yeni yazı için mevcut bir dosyayı kopyalayıp düzenle, ana sayfadaki Blog kartlarına ekle)
- `yakinda.html` : Ürünler "Yakında" sayfası
- `assets/` : stil, script ve ikon

Cloudflare Workers ayarı: `wrangler.jsonc` dosyası siteyi statik olarak yayınlar. Build command boş, deploy command `npx wrangler deploy`.
