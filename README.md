# Al-Fahl Gaming — web app + WebView APK

- `web/` — the app (same files that are served at https://al-fahl-gaming.surge.sh)
- `app/` — the Android WebView wrapper (no browser chrome, loads `file:///android_asset/www/index.html`)
- `build.sh` — builds the APK without Gradle: aapt2 → javac → d8 → zipalign → apksigner
- `.github/workflows/build-apk.yml` — runs `build.sh` on a free runner and uploads `al-fahl-gaming.apk` as an artifact
- `icon-1024.png` — source icon; `build.sh` generates every mipmap density from it
