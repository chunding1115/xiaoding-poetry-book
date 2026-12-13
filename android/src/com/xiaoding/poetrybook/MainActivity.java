package com.xiaoding.poetrybook;

import android.annotation.TargetApi;
import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.webkit.WebChromeClient;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.File;
import java.io.FileOutputStream;

public class MainActivity extends Activity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        int paper = Color.rgb(243, 238, 227);
        getWindow().setStatusBarColor(paper);
        getWindow().setNavigationBarColor(paper);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            int flags = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            }
            getWindow().getDecorView().setSystemUiVisibility(flags);
        }

        webView = new WebView(this);
        webView.setBackgroundColor(paper);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN) {
            settings.setAllowFileAccessFromFileURLs(true);
            settings.setAllowUniversalAccessFromFileURLs(false);
        }

        webView.setWebChromeClient(new WebChromeClient());
        webView.addJavascriptInterface(new NativeShareBridge(), "XiaodingNative");
        if (Build.VERSION.SDK_INT >= 35) {
            int fallbackTop = Math.round(24 * getResources().getDisplayMetrics().density);
            Android15Insets.apply(getWindow(), webView, fallbackTop);
        }
        webView.setWebViewClient(new WebViewClient() {
            private boolean openExternal(Uri uri) {
                String scheme = uri.getScheme();
                if (scheme == null || "file".equals(scheme) || "about".equals(scheme)) {
                    return false;
                }
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri));
                } catch (Exception ignored) {
                    // Keep the local app stable if no external browser is available.
                }
                return true;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return openExternal(Uri.parse(url));
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return openExternal(request.getUrl());
            }
        });

        webView.loadUrl("file:///android_asset/www/index.html?native=1");
        setContentView(webView);
    }

    private final class NativeShareBridge {
        @JavascriptInterface
        public boolean isAndroidApp() {
            return true;
        }

        @JavascriptInterface
        public void shareImage(String encodedImage, String requestedName) {
            try {
                String safeName = "xiaoding-share-" + System.currentTimeMillis() + ".png";
                File folder = new File(getCacheDir(), "shared");
                if (!folder.exists() && !folder.mkdirs()) {
                    throw new IllegalStateException("Cannot create share folder");
                }
                File imageFile = new File(folder, safeName);
                try (FileOutputStream output = new FileOutputStream(imageFile)) {
                    output.write(Base64.decode(encodedImage, Base64.DEFAULT));
                }

                Uri uri = Uri.parse(
                    "content://com.xiaoding.poetrybook.shared/" + safeName
                );
                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType("image/png");
                shareIntent.putExtra(Intent.EXTRA_STREAM, uri);
                shareIntent.putExtra(Intent.EXTRA_TITLE, requestedName);
                shareIntent.setClipData(ClipData.newRawUri("分享图片", uri));
                shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                runOnUiThread(() -> startActivity(
                    Intent.createChooser(shareIntent, "分享诗句")
                ));
            } catch (Exception error) {
                runOnUiThread(() -> android.widget.Toast.makeText(
                    MainActivity.this,
                    "分享图片生成失败",
                    android.widget.Toast.LENGTH_SHORT
                ).show());
            }
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.loadUrl("about:blank");
            webView.stopLoading();
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    @TargetApi(35)
    private static final class Android15Insets {
        static void apply(Window window, WebView webView, int fallbackTop) {
            window.setDecorFitsSystemWindows(false);
            webView.setPadding(0, fallbackTop, 0, 0);
            webView.setOnApplyWindowInsetsListener((view, windowInsets) -> {
                Insets bars = windowInsets.getInsets(WindowInsets.Type.systemBars());
                view.setPadding(0, Math.max(bars.top, fallbackTop), 0, bars.bottom);
                return windowInsets;
            });
        }
    }
}
