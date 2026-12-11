package sh.surge.alfahl.gaming;

import android.app.Activity;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

public class MainActivity extends Activity {
    private static final String MANIFEST_URL = "https://al-fahl-gaming.surge.sh/app-version.json";
    private WebView web;
    private TextView bar;
    private final Handler ui = new Handler(Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        FrameLayout root = new FrameLayout(this);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient());
        web.setBackgroundColor(0xFF120A2A);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));

        bar = new TextView(this);
        bar.setText("تحديث خفيف…");
        bar.setTextColor(Color.WHITE);
        bar.setTextSize(12f);
        bar.setGravity(Gravity.CENTER);
        bar.setPadding(0, 12, 0, 12);
        bar.setBackgroundColor(0xE62B1760);
        bar.setVisibility(View.GONE);
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT, Gravity.TOP);
        root.addView(bar, lp);

        setContentView(root);
        web.loadUrl(startUrl());
        checkUpdate();
    }

    private SharedPreferences prefs() {
        return getSharedPreferences("upd", MODE_PRIVATE);
    }

    private String installedVersion() {
        try {
            return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (Exception e) {
            return "0";
        }
    }

    private String startUrl() {
        File f = new File(getFilesDir(), "web/index.html");
        if (f.exists() && prefs().getBoolean("ok", false)) {
            return "file://" + f.getAbsolutePath();
        }
        return "file:///android_asset/www/index.html";
    }

    private static int vnum(String v) {
        if (v == null) return 0;
        String d = v.replaceAll("[^0-9]", "");
        if (d.isEmpty()) return 0;
        if (d.length() > 9) d = d.substring(0, 9);
        return Integer.parseInt(d);
    }

    private void show(final String t) {
        ui.post(new Runnable() {
            public void run() {
                bar.setText(t);
                bar.setVisibility(View.VISIBLE);
            }
        });
    }

    private void hideSoon() {
        ui.postDelayed(new Runnable() {
            public void run() {
                bar.setVisibility(View.GONE);
            }
        }, 1500);
    }

    private void checkUpdate() {
        new Thread(new Runnable() {
            public void run() {
                File zipFile = null;
                try {
                    String js = fetch(MANIFEST_URL);
                    if (js == null) return;
                    JSONObject o = new JSONObject(js);
                    final String ver = o.optString("version", "");
                    String url = o.optString("url", "");
                    String sha = o.optString("sha256", "");
                    String have = prefs().getString("ver", installedVersion());
                    if (ver.isEmpty() || url.isEmpty()) return;
                    if (vnum(ver) <= vnum(have)) return;

                    show("تحديث خفيف… ٠٪");
                    zipFile = new File(getCacheDir(), "assets-" + ver + ".zip");
                    if (!download(url, zipFile)) { hideSoon(); return; }
                    if (!sha.isEmpty() && !sha.equalsIgnoreCase(sha256(zipFile))) {
                        show("التحديث مش مظبوط — هنكمل بالنسخة اللي عندك");
                        hideSoon();
                        return;
                    }
                    show("تحديث خفيف… تجهيز");
                    File tmp = new File(getFilesDir(), "web-tmp");
                    deleteTree(tmp);
                    if (!tmp.mkdirs() && !tmp.exists()) { hideSoon(); return; }
                    if (!unzip(zipFile, tmp)) {
                        deleteTree(tmp);
                        show("التحديث فشل — هنكمل بالنسخة اللي عندك");
                        hideSoon();
                        return;
                    }
                    File dst = new File(getFilesDir(), "web");
                    File old = new File(getFilesDir(), "web-old");
                    deleteTree(old);
                    if (dst.exists() && !dst.renameTo(old)) {
                        deleteTree(tmp);
                        show("التحديث فشل — هنكمل بالنسخة اللي عندك");
                        hideSoon();
                        return;
                    }
                    if (!tmp.renameTo(dst)) {
                        if (old.exists()) old.renameTo(dst);
                        deleteTree(tmp);
                        show("التحديث فشل — هنكمل بالنسخة اللي عندك");
                        hideSoon();
                        return;
                    }
                    deleteTree(old);
                    prefs().edit().putString("ver", ver).putBoolean("ok", true).apply();
                    final File index = new File(dst, "index.html");
                    ui.post(new Runnable() {
                        public void run() {
                            if (!index.exists()) { hideSoon(); return; }
                            bar.setText("تم التحديث لـ " + ver);
                            web.loadUrl("file://" + index.getAbsolutePath());
                            ui.postDelayed(new Runnable() {
                                public void run() {
                                    bar.setVisibility(View.GONE);
                                }
                            }, 2500);
                        }
                    });
                } catch (Throwable t) {
                    hideSoon();
                } finally {
                    if (zipFile != null) zipFile.delete();
                }
            }
        }).start();
    }

    private static String fetch(String urlStr) {
        HttpURLConnection c = null;
        try {
            URL u = new URL(urlStr);
            c = (HttpURLConnection) u.openConnection();
            c.setConnectTimeout(6000);
            c.setReadTimeout(6000);
            c.setRequestProperty("Cache-Control", "no-cache");
            if (c.getResponseCode() != 200) return null;
            InputStream in = new BufferedInputStream(c.getInputStream());
            StringBuilder sb = new StringBuilder();
            byte[] buf = new byte[4096];
            int n;
            while ((n = in.read(buf)) > 0) sb.append(new String(buf, 0, n, "UTF-8"));
            in.close();
            return sb.toString();
        } catch (Throwable t) {
            return null;
        } finally {
            if (c != null) c.disconnect();
        }
    }

    private boolean download(String urlStr, File out) {
        HttpURLConnection c = null;
        try {
            URL u = new URL(urlStr);
            c = (HttpURLConnection) u.openConnection();
            c.setConnectTimeout(8000);
            c.setReadTimeout(20000);
            c.setRequestProperty("Cache-Control", "no-cache");
            if (c.getResponseCode() != 200) return false;
            int total = c.getContentLength();
            InputStream in = new BufferedInputStream(c.getInputStream());
            OutputStream os = new FileOutputStream(out);
            byte[] buf = new byte[8192];
            int n, done = 0, lastPct = -1;
            while ((n = in.read(buf)) > 0) {
                os.write(buf, 0, n);
                done += n;
                if (total > 0) {
                    int pct = (int) (done * 100L / total);
                    if (pct / 10 != lastPct / 10) {
                        lastPct = pct;
                        show("تحديث خفيف… " + pct + "٪");
                    }
                }
            }
            os.flush();
            os.close();
            in.close();
            return out.length() > 0;
        } catch (Throwable t) {
            return false;
        } finally {
            if (c != null) c.disconnect();
        }
    }

    private static String sha256(File f) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            InputStream in = new BufferedInputStream(new java.io.FileInputStream(f));
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) md.update(buf, 0, n);
            in.close();
            StringBuilder sb = new StringBuilder();
            for (byte x : md.digest()) sb.append(String.format("%02x", x));
            return sb.toString();
        } catch (Throwable t) {
            return "";
        }
    }

    private static boolean unzip(File zip, File dir) {
        ZipInputStream zis = null;
        try {
            zis = new ZipInputStream(new BufferedInputStream(new java.io.FileInputStream(zip)));
            ZipEntry e;
            byte[] buf = new byte[8192];
            String base = dir.getCanonicalPath();
            while ((e = zis.getNextEntry()) != null) {
                File out = new File(dir, e.getName());
                if (!out.getCanonicalPath().startsWith(base)) return false;
                if (e.isDirectory()) {
                    out.mkdirs();
                    continue;
                }
                File parent = out.getParentFile();
                if (parent != null) parent.mkdirs();
                FileOutputStream fos = new FileOutputStream(out);
                int n;
                while ((n = zis.read(buf)) > 0) fos.write(buf, 0, n);
                fos.flush();
                fos.close();
            }
            return new File(dir, "index.html").exists();
        } catch (Throwable t) {
            return false;
        } finally {
            try {
                if (zis != null) zis.close();
            } catch (Exception ignored) {
            }
        }
    }

    private static void deleteTree(File f) {
        try {
            if (f == null || !f.exists()) return;
            if (f.isDirectory()) {
                File[] kids = f.listFiles();
                if (kids != null) for (File k : kids) deleteTree(k);
            }
            f.delete();
        } catch (Throwable ignored) {
        }
    }

    @Override
    public boolean onKeyDown(int code, KeyEvent e) {
        if (code == KeyEvent.KEYCODE_BACK && web != null && web.canGoBack()) {
            web.goBack();
            return true;
        }
        return super.onKeyDown(code, e);
    }
}
