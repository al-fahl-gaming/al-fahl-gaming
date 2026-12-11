#!/usr/bin/env bash
# Builds the Al-Fahl Gaming APK without Gradle: aapt2 -> javac -> d8 -> apksigner.
set -euo pipefail
SDK="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-/usr/local/lib/android/sdk}}"
BT="$(ls -d "$SDK"/build-tools/* | sort -V | tail -1)"
PLATFORM="$(ls -d "$SDK"/platforms/android-* | sort -V | tail -1)"
APP=app/src/main
OUT=out
rm -rf "$OUT" && mkdir -p "$OUT/res" "$OUT/classes" "$OUT/gen"

# icons are committed per density (mipmap-mdpi..xxxhdpi) so the build needs no image tools
for d in mdpi hdpi xhdpi xxhdpi xxxhdpi; do
  mkdir -p "$OUT/res/mipmap-$d"
  cp "$APP/res/mipmap-$d/ic_launcher.png" "$OUT/res/mipmap-$d/ic_launcher.png"
done
mkdir -p "$OUT/res/values"
cp "$APP"/res/values/strings.xml "$OUT/res/values/strings.xml"

"$BT/aapt2" compile --dir "$OUT/res" -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/base.apk" -I "$PLATFORM/android.jar" \
  --manifest "$APP/AndroidManifest.xml" \
  -A "$APP/assets" \
  -R "$OUT/res.zip" --java "$OUT/gen" --auto-add-overlay

javac -source 8 -target 8 -nowarn -d "$OUT/classes" \
  -bootclasspath "$PLATFORM/android.jar" \
  $(find "$APP/java" "$OUT/gen" -name '*.java')

"$BT/d8" --lib "$PLATFORM/android.jar" --min-api 21 --output "$OUT" \
  $(find "$OUT/classes" -name '*.class')

cp "$OUT/base.apk" "$OUT/unsigned.apk"
(cd "$OUT" && zip -q -u unsigned.apk classes.dex)
"$BT/zipalign" -f 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"

if [ ! -f keystore.jks ]; then
  keytool -genkeypair -keystore keystore.jks -alias alfahl -keyalg RSA -keysize 2048 \
    -validity 10000 -storepass alfahl2026 -keypass alfahl2026 \
    -dname "CN=Al Fahl Gaming, O=Al Fahl, C=EG"
fi
"$BT/apksigner" sign --ks keystore.jks --ks-pass pass:alfahl2026 --key-pass pass:alfahl2026 \
  --out al-fahl-gaming.apk "$OUT/aligned.apk"
"$BT/apksigner" verify --print-certs al-fahl-gaming.apk | head -5
ls -la al-fahl-gaming.apk
