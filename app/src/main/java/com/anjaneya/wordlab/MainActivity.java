package com.anjaneya.wordlab;

import android.Manifest;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.webkit.WebViewAssetLoader;

import java.util.Locale;

/**
 * Word Lab: hosts the bundled web app (from /web) in a WebView.
 * Files are served from https://appassets.androidplatform.net/assets/ so the page
 * is a secure origin and localStorage keeps progress on the device.
 */
public class MainActivity extends Activity {
    private static final String HOME = "https://appassets.androidplatform.net/assets/index.html";
    static final String EXTRA_VIEW = "view";
    private static final int REQ_NOTIF = 7;
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        web = new WebView(this);
        web.setBackgroundColor(Color.WHITE);
        setContentView(web);
        applyInsets(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if ("appassets.androidplatform.net".equals(u.getHost())) return false;
                // Open outside links in the browser
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
        });

        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                int r = tts.setLanguage(Locale.UK);
                if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
                    tts.setLanguage(Locale.US);
                }
                ttsReady = true;
            }
        });

        web.addJavascriptInterface(new Bridge(), "AndroidApp");

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(HOME + viewHash(getIntent()));

        // First launch: reminders default to on at 19:00, so ask for notification permission once.
        Reminders.ensureChannel(this);
        if (!Reminders.prefs(this).getBoolean("asked", false)) {
            Reminders.prefs(this).edit().putBoolean("asked", true).apply();
            Reminders.schedule(this);
            askNotificationPermission();
        }
    }

    private static String viewHash(Intent i) {
        String v = i == null ? null : i.getStringExtra(EXTRA_VIEW);
        return v != null && v.matches("[a-z]+") ? "#" + v : "";
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        String h = viewHash(intent);
        if (!h.isEmpty() && web != null) web.evaluateJavascript("location.hash='" + h + "'", null);
    }

    @Override
    protected void onResume() {
        super.onResume();
        Reminders.clear(this);
    }

    private void askNotificationPermission() {
        if (Build.VERSION.SDK_INT >= 33 &&
                checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIF);
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        super.onRequestPermissionsResult(code, perms, results);
        if (code == REQ_NOTIF && web != null) {
            web.evaluateJavascript("window.onReminderChange&&window.onReminderChange()", null);
        }
    }

    /** Keep content clear of the status and navigation bars (edge-to-edge on Android 15+). */
    private void applyInsets(View v) {
        v.setOnApplyWindowInsetsListener((view, insets) -> {
            int l, t, r, b;
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                l = i.left; t = i.top; r = i.right; b = i.bottom;
            } else {
                l = insets.getSystemWindowInsetLeft(); t = insets.getSystemWindowInsetTop();
                r = insets.getSystemWindowInsetRight(); b = insets.getSystemWindowInsetBottom();
            }
            view.setPadding(l, t, r, b);
            return insets;
        });
        getWindow().getDecorView().setBackgroundColor(Color.parseColor("#A3182F"));
    }

    /** Methods the page can call as window.AndroidApp.* */
    private class Bridge {
        @JavascriptInterface
        public boolean speak(String text) {
            return speakIn(text, "en");
        }

        /** Speak in English ("en") or German ("de"). Returns false if that voice is unavailable. */
        @JavascriptInterface
        public boolean speakIn(String text, String lang) {
            if (!ttsReady || text == null) return false;
            int r;
            if ("de".equals(lang)) {
                r = tts.setLanguage(Locale.GERMANY);
            } else {
                r = tts.setLanguage(Locale.UK);
                if (r < 0) r = tts.setLanguage(Locale.US);
            }
            if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) return false;
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "wordlab");
            return true;
        }

        @JavascriptInterface
        public String getReminder() {
            return Reminders.settingsJson(MainActivity.this);
        }

        @JavascriptInterface
        public void setReminder(boolean on, int hour, int min) {
            if (hour < 0 || hour > 23 || min < 0 || min > 59) return;
            Reminders.save(MainActivity.this, on, hour, min);
            if (on) runOnUiThread(MainActivity.this::askNotificationPermission);
        }

        @JavascriptInterface
        public void syncSchedule(String json) {
            if (json != null && json.length() < 200_000) Reminders.saveSchedule(MainActivity.this, json);
        }

        @JavascriptInterface
        public void testReminder() {
            Reminders.show(MainActivity.this, true);
        }

        @JavascriptInterface
        public void copy(String text) {
            ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("Word Lab backup", text));
        }
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
