package iq.eohua.quranbook;

import android.app.Activity;
import android.content.*;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.*;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.*;

/** غلاف خفيف: يعرض ملفات التطبيق المضمّنة، ويحفظ الفيديو والصور في الجهاز. */
public class MainActivity extends Activity {
  static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/index.html";
  static final Map<String, String> MIME = new HashMap<>();
  static { String[] m = {"html","text/html","js","text/javascript","css","text/css","png","image/png","jpg","image/jpeg","webp","image/webp","woff2","font/woff2","mp3","audio/mpeg","webmanifest","application/manifest+json","json","application/json"}; for (int i = 0; i < m.length; i += 2) MIME.put(m[i], m[i + 1]); }
  WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    make();
  }

  void make() {
    web = new WebView(this);
    web.setBackgroundColor(Color.rgb(11, 26, 20));
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100); s.setSupportZoom(false);
    if (BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true);
    web.addJavascriptInterface(new Bridge(), "NativeApp");
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onConsoleMessage(ConsoleMessage m) { if (BuildConfig.DEBUG) android.util.Log.i("QBWEB", m.message() + " @" + m.sourceId() + ":" + m.lineNumber()); return true; }
    });
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl(); if (!HOST.equals(u.getHost())) return null;
        String p = u.getPath() == null || u.getPath().equals("/") ? "/index.html" : u.getPath();
        try {
          InputStream in = getAssets().open("www" + p);
          String x = p.substring(p.lastIndexOf('.') + 1), t = MIME.containsKey(x) ? MIME.get(x) : "application/octet-stream";
          Map<String, String> h = new HashMap<>(); h.put("Cache-Control", "no-cache"); h.put("Content-Length", String.valueOf(in.available()));
          return new WebResourceResponse(t, t.startsWith("text") ? "utf-8" : null, 200, "OK", h, in);
        } catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<>(), new ByteArrayInputStream(new byte[0])); }
      }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (HOST.equals(r.getUrl().getHost())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException ignored) {}
        return true;
      }
      @Override public void onPageFinished(WebView v, String u) { String js = BuildConfig.DEBUG ? getIntent().getStringExtra("js") : null; if (js != null) v.postDelayed(() -> v.evaluateJavascript(new String(Base64.decode(js, 0)), null), 6000); }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { ((ViewGroup) v.getParent()).removeView(v); v.destroy(); make(); return true; }
    });
    setContentView(web);
    web.loadUrl(HOME);
  }

  @Override public void onBackPressed() {
    web.evaluateJavascript("window.appBack?appBack():false", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
  }
  @Override protected void onPause() { super.onPause(); web.evaluateJavascript("window.appPause&&appPause()", null); }

  /** يستقبل الملف قطعًا ويكتبه في معرض الجهاز. */
  class Bridge {
    Uri uri; File legacy; OutputStream out; String mime;
    @JavascriptInterface public boolean begin(String name, String type) {
      try {
        abort(); mime = type; boolean vid = type.startsWith("video"); String dir = (vid ? Environment.DIRECTORY_MOVIES : Environment.DIRECTORY_PICTURES);
        if (Build.VERSION.SDK_INT >= 29) {
          ContentValues v = new ContentValues();
          v.put(MediaStore.MediaColumns.DISPLAY_NAME, name); v.put(MediaStore.MediaColumns.MIME_TYPE, type);
          v.put(MediaStore.MediaColumns.RELATIVE_PATH, dir + "/كتاب القرآن"); v.put(MediaStore.MediaColumns.IS_PENDING, 1);
          uri = getContentResolver().insert(vid ? MediaStore.Video.Media.EXTERNAL_CONTENT_URI : MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
          out = new BufferedOutputStream(getContentResolver().openOutputStream(uri));
        } else {
          if (checkSelfPermission(android.Manifest.permission.WRITE_EXTERNAL_STORAGE) != 0) { runOnUiThread(() -> requestPermissions(new String[]{android.Manifest.permission.WRITE_EXTERNAL_STORAGE}, 1)); return false; }
          File d = new File(Environment.getExternalStoragePublicDirectory(dir), "كتاب القرآن"); d.mkdirs(); legacy = new File(d, name);
          out = new BufferedOutputStream(new FileOutputStream(legacy));
        }
        return true;
      } catch (Exception e) { abort(); return false; }
    }
    @JavascriptInterface public boolean chunk(String b64) { try { out.write(Base64.decode(b64, Base64.DEFAULT)); return true; } catch (Exception e) { abort(); return false; } }
    @JavascriptInterface public boolean end(boolean share) {
      try {
        out.close(); out = null;
        if (Build.VERSION.SDK_INT >= 29) { ContentValues v = new ContentValues(); v.put(MediaStore.MediaColumns.IS_PENDING, 0); getContentResolver().update(uri, v, null, null); if (share) send(uri); }
        else android.media.MediaScannerConnection.scanFile(MainActivity.this, new String[]{legacy.getPath()}, new String[]{mime}, (p, u) -> { if (share && u != null) send(u); });
        uri = null; return true;
      } catch (Exception e) { abort(); return false; }
    }
    void send(Uri u) { runOnUiThread(() -> { Intent i = new Intent(Intent.ACTION_SEND).setType(mime).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION); i.setClipData(ClipData.newRawUri("", u)); startActivity(Intent.createChooser(i, "مشاركة")); }); }
    void abort() { try { if (out != null) out.close(); } catch (IOException ignored) {} if (out != null && uri != null) getContentResolver().delete(uri, null, null); out = null; uri = null; }
  }
}
