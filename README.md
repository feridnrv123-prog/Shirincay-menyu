# Şirinçay — onlayn menyu

## İlk dəfə quraşdırma
1. github.com → **New repository** → ad: `sirincay-menu` → **Create**.
2. **uploading an existing file** linkinə basın və bu qovluğun **içindəkiləri**
   (`public`, `check.js`, `netlify.toml`, `README.md`) sürüşdürüb atın → **Commit changes**.
   `netlify.toml` repozitoriyanın ən üst səviyyəsində olmalıdır. (Kompüterdən etmək rahatdır.)
3. app.netlify.com → **Add new project** → **Import an existing project** → **GitHub** → repozitoriyanı seçin.
4. Heç nə dəyişmədən **Deploy**. Parametrlər `netlify.toml`-dan götürülür.
5. Sayt hamıya açıq deyilsə, Netlify panelində onu public edin (publish).

## Qiymət dəyişmək
GitHub → `public/menu.js` → qələm ikonu → dəyişin → **Commit changes**.
1–2 dəqiqəyə sayt yenilənir. Netlify-a girmək lazım deyil.

Səhv yazılsa (məsələn vergül unudulsa) yayım dayanır və saytda köhnə versiya qalır.

## Pulsuz planda limit
Ayda 300 kredit verilir, hər canlı yayım 15 kredit aparır (≈20 yayım), trafik də kredit sərf edir.
Buna görə dəyişiklikləri toplayıb bir dəfəyə **Commit** edin.
