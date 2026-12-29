# BrainTruck

Sade HTML, CSS ve JavaScript ile yazılmış, mobil öncelikli Türkçe bulmaca oyunu.

## Özellikler
- Sözel, Sayısal, Mantık ve Karışık kategorileri, 5 zorluk seviyesi
- 3 soruluk turlar ve yıldızlı sonuç ekranı
- Harf Kaydırma, Anagram, Silinen Harfler
- Sayı Piramidi, Sayı Bilmecesi, Sayı Eşitsizliği
- Doğru-Yalan, Lambalar, Sayı Tahmini (+/−)
- Puan, XP, seri, günlük hedef, başarılar ve istatistikler
- Açılıp kapatılabilen ses efektleri

## Bilgisayarda çalıştırma
Oyun JavaScript modülleri kullandığı için yerel bir sunucu gerekir:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini açın.

## GitHub Pages ile yayınlama
1. Dosyaları deponun ana klasörüne yükleyin (`index.html` ve `src/` birlikte kalmalı).
2. **Settings → Pages** bölümünde dalı ve ana klasörü seçin.
3. Kaydedip yayının tamamlanmasını bekleyin.

Derleme adımı veya sunucu gerekmez.

## Testler
Node.js 18 veya üstü gerekir:

```bash
node tests/generator-tests.mjs
```

## Veri ve gizlilik
İlerleme yalnızca kullanılan tarayıcıda (`localStorage`) saklanır, cihazlar arasında eşitlenmez.
