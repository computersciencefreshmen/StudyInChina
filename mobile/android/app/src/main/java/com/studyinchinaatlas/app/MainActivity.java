package com.studyinchinaatlas.app;

import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.Typeface;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.browser.customtabs.CustomTabColorSchemeParams;
import androidx.browser.customtabs.CustomTabsIntent;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;
import com.getcapacitor.BridgeWebViewClient;
import com.getcapacitor.Logger;
import java.lang.ref.WeakReference;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

public class MainActivity extends BridgeActivity {

    private static final String BASE_ORIGIN = "https://studyinchinaatlas.com";
    private static final Set<String> INTERNAL_HOSTS = new HashSet<>(
        Arrays.asList("studyinchinaatlas.com", "www.studyinchinaatlas.com")
    );
    private static final Set<String> SUPPORTED_LOCALES = new HashSet<>(
        Arrays.asList("en", "zh", "ru", "de", "fr", "es")
    );
    private static final int COLOR_PAPER = 0xFFFCF9F7;
    private static final int COLOR_ACTIVE_TAB = 0xFFB63B2A;
    private static final int COLOR_INACTIVE_TAB = 0xFF5C5A55;
    private static final int COLOR_LIGHT_DIVIDER = 0xFFE6E2DC;
    private static final int COLOR_LIGHT_PROGRESS_BG = 0xFFEFEAE4;

    private static final int COLOR_NIGHT_BG = 0xFF141918;
    private static final int COLOR_NIGHT_DIVIDER = 0xFF2A3330;
    private static final int COLOR_NIGHT_ACTIVE_TAB = 0xFF6FC29A;
    private static final int COLOR_NIGHT_INACTIVE_TAB = 0xFFB4C2BA;
    private static final int COLOR_NIGHT_CARD_BG = 0xFF1B2220;
    private static final int COLOR_NIGHT_TEXT_PRIMARY = 0xFFE9F0EB;
    private static final int COLOR_NIGHT_SECONDARY_BTN_BG = 0xFF232C29;
    private static final int COLOR_NIGHT_SECONDARY_BTN_BORDER = 0xFF35423D;

    private View rootLayout;
    private ProgressBar progressBar;
    private SwipeRefreshLayout swipeRefreshLayout;
    private FrameLayout errorOverlay;
    private View errorCard;
    private TextView errorEyebrowView;
    private TextView errorTitleView;
    private TextView errorMessageView;
    private TextView retryButton;
    private TextView homeButton;
    private View navDivider;
    private View bottomNav;
    private WebView managedWebView;

    private ImageView[] navIcons;
    private TextView[] navLabels;
    private int activeTabIndex = 0;

    private boolean isNightTheme = false;
    private int lastUiModeNight = Configuration.UI_MODE_NIGHT_UNDEFINED;
    private volatile boolean activityDestroyed = false;

    private String currentLocale = "en";
    private String lastLoadedUrl = BASE_ORIGIN + "/en";
    private String lastFailedUrl = null;

    private OnBackPressedCallback backPressedCallback;
    private ConnectivityManager connectivityManager;
    private ConnectivityManager.NetworkCallback networkCallback;
    private boolean networkCallbackRegistered = false;

    @Override
    protected void load() {
        View candidate = findViewById(com.getcapacitor.android.R.id.webview);
        if (candidate instanceof WebView) {
            ((WebView) candidate).addJavascriptInterface(new AtlasNativeTheme(this), "AtlasNativeTheme");
        }
        super.load();
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        activityDestroyed = false;
        super.onCreate(savedInstanceState);
        setTheme(R.style.AppTheme_NoActionBar);

        lastUiModeNight = getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        boolean initialNight = lastUiModeNight == Configuration.UI_MODE_NIGHT_YES;

        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);

        final Bridge activeBridge = getBridge();
        if (activeBridge == null || activeBridge.getWebView() == null) {
            return;
        }
        final WebView webView = activeBridge.getWebView();
        managedWebView = webView;

        ViewGroup previousParent = (ViewGroup) webView.getParent();
        if (previousParent != null) {
            previousParent.removeView(webView);
        }

        setContentView(R.layout.atlas_native_shell);

        rootLayout = findViewById(R.id.atlas_root);
        progressBar = findViewById(R.id.atlas_progress);
        swipeRefreshLayout = findViewById(R.id.atlas_swipe_refresh);
        errorOverlay = findViewById(R.id.atlas_error_overlay);
        errorCard = findViewById(R.id.atlas_error_card);
        errorEyebrowView = findViewById(R.id.atlas_error_eyebrow);
        errorTitleView = findViewById(R.id.atlas_error_title);
        errorMessageView = findViewById(R.id.atlas_error_message);
        retryButton = findViewById(R.id.atlas_btn_retry);
        homeButton = findViewById(R.id.atlas_btn_home);
        navDivider = findViewById(R.id.atlas_nav_divider);
        bottomNav = findViewById(R.id.atlas_bottom_nav);

        ViewCompat.setOnApplyWindowInsetsListener(rootLayout, (view, windowInsets) -> {
            Insets bars = windowInsets.getInsets(
                WindowInsetsCompat.Type.systemBars()
                    | WindowInsetsCompat.Type.displayCutout()
                    | WindowInsetsCompat.Type.ime()
            );
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return WindowInsetsCompat.CONSUMED;
        });

        swipeRefreshLayout.addView(
            webView,
            new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        );
        swipeRefreshLayout.setOnChildScrollUpCallback((parent, child) -> webView.getScrollY() > 0);
        swipeRefreshLayout.setOnRefreshListener(() -> {
            hideErrorOverlay();
            if (webView.getUrl() != null && webView.getUrl().startsWith("https://")) {
                webView.reload();
            } else {
                webView.loadUrl(lastLoadedUrl);
            }
        });

        configureWebViewSettings(webView);
        attachWebClients(activeBridge, webView);
        setupBottomNavigation(webView);
        updateNavLabelsForLocale(currentLocale);
        setActiveTab(0);
        applyNativeTheme(initialNight);

        retryButton.setOnClickListener(v -> {
            v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY);
            reloadRecoveryTarget(webView);
        });
        homeButton.setOnClickListener(v -> {
            v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY);
            hideErrorOverlay();
            lastFailedUrl = null;
            String homeUrl = BASE_ORIGIN + "/" + currentLocale;
            lastLoadedUrl = homeUrl;
            setActiveTab(0);
            webView.loadUrl(homeUrl);
        });

        registerBackNavigation(webView);
        registerNetworkMonitor(webView);
    }

    @Override
    public void onConfigurationChanged(@NonNull Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        int newUiModeNight = newConfig.uiMode & Configuration.UI_MODE_NIGHT_MASK;
        if (newUiModeNight != lastUiModeNight) {
            lastUiModeNight = newUiModeNight;
            applyNativeTheme(newUiModeNight == Configuration.UI_MODE_NIGHT_YES);
        }
    }

    private void configureWebViewSettings(@NonNull WebView webView) {
        webView.setBackgroundColor(COLOR_PAPER);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings settings = webView.getSettings();
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.setSafeBrowsingEnabled(true);
        }
    }

    private void attachWebClients(@NonNull Bridge activeBridge, @NonNull WebView webView) {
        activeBridge.setWebViewClient(new AtlasWebViewClient(activeBridge));
        webView.setWebChromeClient(new BridgeWebChromeClient(activeBridge) {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                super.onProgressChanged(view, newProgress);
                if (progressBar == null) return;
                if (newProgress >= 100) {
                    progressBar.setProgress(100);
                    progressBar.setVisibility(View.GONE);
                } else {
                    if (progressBar.getVisibility() != View.VISIBLE) {
                        progressBar.setVisibility(View.VISIBLE);
                    }
                    progressBar.setProgress(Math.max(newProgress, 8));
                }
            }
        });
    }

    private void setupBottomNavigation(@NonNull WebView webView) {
        LinearLayout tabHome = findViewById(R.id.nav_tab_home);
        LinearLayout tabPrograms = findViewById(R.id.nav_tab_programs);
        LinearLayout tabMatch = findViewById(R.id.nav_tab_match);
        LinearLayout tabCsc = findViewById(R.id.nav_tab_csc);
        LinearLayout tabSaved = findViewById(R.id.nav_tab_saved);

        navIcons = new ImageView[] {
            findViewById(R.id.nav_icon_home),
            findViewById(R.id.nav_icon_programs),
            findViewById(R.id.nav_icon_match),
            findViewById(R.id.nav_icon_csc),
            findViewById(R.id.nav_icon_saved),
        };
        navLabels = new TextView[] {
            findViewById(R.id.nav_label_home),
            findViewById(R.id.nav_label_programs),
            findViewById(R.id.nav_label_match),
            findViewById(R.id.nav_label_csc),
            findViewById(R.id.nav_label_saved),
        };

        View.OnClickListener listener = v -> {
            v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY);
            int id = v.getId();
            int tabIdx = 0;
            String suffix = "";
            if (id == R.id.nav_tab_programs) {
                tabIdx = 1;
                suffix = "/programs";
            } else if (id == R.id.nav_tab_match) {
                tabIdx = 2;
                suffix = "/match";
            } else if (id == R.id.nav_tab_csc) {
                tabIdx = 3;
                suffix = "/collections/csc-2027-deadlines";
            } else if (id == R.id.nav_tab_saved) {
                tabIdx = 4;
                suffix = "/favorites";
            }

            setActiveTab(tabIdx);
            hideErrorOverlay();
            String target = BASE_ORIGIN + "/" + currentLocale + suffix;
            lastLoadedUrl = target;
            webView.loadUrl(target);
        };

        tabHome.setOnClickListener(listener);
        tabPrograms.setOnClickListener(listener);
        tabMatch.setOnClickListener(listener);
        tabCsc.setOnClickListener(listener);
        tabSaved.setOnClickListener(listener);
    }

    private void registerBackNavigation(@NonNull WebView webView) {
        backPressedCallback = new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (activityDestroyed || managedWebView == null) {
                    finish();
                    return;
                }
                if (errorOverlay != null && errorOverlay.getVisibility() == View.VISIBLE) {
                    if (managedWebView.canGoBack()) {
                        hideErrorOverlay();
                        managedWebView.goBack();
                    } else {
                        finish();
                    }
                    return;
                }
                if (managedWebView.canGoBack()) {
                    managedWebView.goBack();
                    return;
                }
                finish();
            }
        };
        getOnBackPressedDispatcher().addCallback(this, backPressedCallback);
    }

    private void registerNetworkMonitor(@NonNull WebView webView) {
        try {
            connectivityManager = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (connectivityManager == null) return;
            networkCallback = new ConnectivityManager.NetworkCallback() {
                @Override
                public void onAvailable(@NonNull Network network) {
                    runOnUiThread(() -> {
                        if (!activityDestroyed
                            && !isFinishing()
                            && !isDestroyed()
                            && managedWebView != null
                            && errorOverlay != null
                            && errorOverlay.getVisibility() == View.VISIBLE) {
                            reloadRecoveryTarget(managedWebView);
                        }
                    });
                }
            };
            connectivityManager.registerDefaultNetworkCallback(networkCallback);
            networkCallbackRegistered = true;
        } catch (Exception ex) {
            Logger.warn("NetworkCallback unavailable: " + ex.getMessage());
        }
    }

    @Override
    public void onDestroy() {
        activityDestroyed = true;
        if (backPressedCallback != null) {
            backPressedCallback.remove();
            backPressedCallback = null;
        }
        if (connectivityManager != null && networkCallback != null && networkCallbackRegistered) {
            try {
                connectivityManager.unregisterNetworkCallback(networkCallback);
            } catch (Exception ignored) {
                // Ignore duplicate unregister on teardown.
            }
            networkCallbackRegistered = false;
        }
        networkCallback = null;
        if (swipeRefreshLayout != null) {
            swipeRefreshLayout.setOnRefreshListener(null);
            swipeRefreshLayout.setOnChildScrollUpCallback(null);
        }
        if (managedWebView != null) {
            try {
                managedWebView.stopLoading();
                managedWebView.removeJavascriptInterface("AtlasNativeTheme");
                managedWebView.setWebChromeClient(null);
            } catch (Exception ignored) {
                // WebView may already be tearing down.
            }
            managedWebView = null;
        }
        super.onDestroy();
    }

    private void reloadRecoveryTarget(@NonNull WebView webView) {
        String target = lastFailedUrl != null ? lastFailedUrl : lastLoadedUrl;
        if (target == null || !target.startsWith("https://")) {
            target = BASE_ORIGIN + "/" + currentLocale;
        }
        hideErrorOverlay();
        webView.loadUrl(target);
    }

    private void showErrorOverlay(String reasonDetail) {
        if (errorOverlay == null) return;
        if (swipeRefreshLayout != null) {
            swipeRefreshLayout.setRefreshing(false);
        }
        if (progressBar != null) {
            progressBar.setVisibility(View.GONE);
        }
        if ("zh".equals(currentLocale)) {
            errorTitleView.setText("网络连接中断，未能完成加载");
            errorMessageView.setText(
                reasonDetail != null
                    ? reasonDetail + "\n\n请检查 Wi-Fi 或移动网络后点击“重试”。"
                    : "请检查 Wi-Fi 或移动网络后点击“重试”，或返回首页继续浏览。"
            );
        } else {
            errorTitleView.setText("Connection interrupted · 页面加载中断");
            errorMessageView.setText(
                reasonDetail != null
                    ? reasonDetail + "\n\nPlease check your internet connection and tap Retry."
                    : "Please check your Wi-Fi or mobile data and tap Retry."
            );
        }
        errorOverlay.setVisibility(View.VISIBLE);
    }

    private void hideErrorOverlay() {
        if (errorOverlay != null && errorOverlay.getVisibility() != View.GONE) {
            errorOverlay.setVisibility(View.GONE);
        }
    }

    private void syncFromUrl(String url) {
        if (url == null || !url.startsWith("https://")) return;
        try {
            Uri uri = Uri.parse(url);
            String host = uri.getHost();
            if (host == null || !INTERNAL_HOSTS.contains(host.toLowerCase())) return;
            lastLoadedUrl = url;

            String path = uri.getPath();
            if (path == null || path.isEmpty() || "/".equals(path)) {
                setActiveTab(0);
                return;
            }
            String[] segments = path.substring(1).split("/");
            if (segments.length > 0 && SUPPORTED_LOCALES.contains(segments[0])) {
                if (!segments[0].equals(currentLocale)) {
                    currentLocale = segments[0];
                    updateNavLabelsForLocale(currentLocale);
                }
                if (segments.length == 1) {
                    setActiveTab(0);
                } else if ("programs".equals(segments[1]) || "universities".equals(segments[1])) {
                    setActiveTab(1);
                } else if ("match".equals(segments[1]) || "tools".equals(segments[1])) {
                    setActiveTab(2);
                } else if ("collections".equals(segments[1]) || "scholarships".equals(segments[1])) {
                    setActiveTab(3);
                } else if ("favorites".equals(segments[1])) {
                    setActiveTab(4);
                }
            }
        } catch (Exception ignored) {
            // Keep existing navigation state when URL is malformed.
        }
    }

    private int dpToPx(int dp) {
        return Math.round(dp * getResources().getDisplayMetrics().density);
    }

    private GradientDrawable createRoundedDrawable(int fillColor, int strokeColor, int strokeWidthDp, int radiusDp) {
        GradientDrawable drawable = new GradientDrawable();
        drawable.setShape(GradientDrawable.RECTANGLE);
        drawable.setColor(fillColor);
        drawable.setCornerRadius(dpToPx(radiusDp));
        if (strokeWidthDp > 0) {
            drawable.setStroke(dpToPx(strokeWidthDp), strokeColor);
        }
        return drawable;
    }

    private void applyNativeTheme(boolean isNight) {
        isNightTheme = isNight;
        final int bgColor = isNight ? COLOR_NIGHT_BG : COLOR_PAPER;
        final int dividerColor = isNight ? COLOR_NIGHT_DIVIDER : COLOR_LIGHT_DIVIDER;
        final int activeColor = isNight ? COLOR_NIGHT_ACTIVE_TAB : COLOR_ACTIVE_TAB;

        if (getWindow() != null) {
            getWindow().setBackgroundDrawable(new ColorDrawable(bgColor));
            getWindow().setStatusBarColor(bgColor);
            getWindow().setNavigationBarColor(bgColor);
            WindowInsetsControllerCompat insetsController = WindowCompat.getInsetsController(
                getWindow(),
                getWindow().getDecorView()
            );
            if (insetsController != null) {
                insetsController.setAppearanceLightStatusBars(!isNight);
                insetsController.setAppearanceLightNavigationBars(!isNight);
            }
        }

        if (rootLayout != null) {
            rootLayout.setBackgroundColor(bgColor);
        }
        if (managedWebView != null) {
            managedWebView.setBackgroundColor(bgColor);
        }
        if (swipeRefreshLayout != null) {
            swipeRefreshLayout.setColorSchemeColors(activeColor);
            swipeRefreshLayout.setProgressBackgroundColorSchemeColor(bgColor);
        }
        if (progressBar != null) {
            progressBar.setProgressTintList(ColorStateList.valueOf(activeColor));
            progressBar.setProgressBackgroundTintList(
                ColorStateList.valueOf(isNight ? COLOR_NIGHT_DIVIDER : COLOR_LIGHT_PROGRESS_BG)
            );
        }
        if (navDivider != null) {
            navDivider.setBackgroundColor(dividerColor);
        }
        if (bottomNav != null) {
            bottomNav.setBackgroundColor(bgColor);
        }
        if (errorOverlay != null) {
            errorOverlay.setBackgroundColor(bgColor);
        }
        if (errorCard != null) {
            errorCard.setBackground(
                createRoundedDrawable(isNight ? COLOR_NIGHT_CARD_BG : 0xFFFFFFFF, dividerColor, 1, 18)
            );
        }
        if (errorEyebrowView != null) {
            errorEyebrowView.setTextColor(activeColor);
        }
        if (errorTitleView != null) {
            errorTitleView.setTextColor(isNight ? COLOR_NIGHT_TEXT_PRIMARY : 0xFF20201E);
        }
        if (errorMessageView != null) {
            errorMessageView.setTextColor(isNight ? COLOR_NIGHT_INACTIVE_TAB : 0xFF484742);
        }
        if (retryButton != null) {
            retryButton.setBackground(
                createRoundedDrawable(isNight ? COLOR_NIGHT_ACTIVE_TAB : 0xFF20201E, 0, 0, 24)
            );
            retryButton.setTextColor(isNight ? COLOR_NIGHT_BG : COLOR_PAPER);
        }
        if (homeButton != null) {
            homeButton.setBackground(
                createRoundedDrawable(
                    isNight ? COLOR_NIGHT_SECONDARY_BTN_BG : 0xFFFFFFFF,
                    isNight ? COLOR_NIGHT_SECONDARY_BTN_BORDER : 0xFFD0CBC4,
                    1,
                    24
                )
            );
            homeButton.setTextColor(isNight ? COLOR_NIGHT_TEXT_PRIMARY : 0xFF20201E);
        }

        setActiveTab(activeTabIndex);
    }

    private static final class AtlasNativeTheme {

        private final WeakReference<MainActivity> activityRef;

        AtlasNativeTheme(@NonNull MainActivity activity) {
            this.activityRef = new WeakReference<>(activity);
        }

        @JavascriptInterface
        public void setTheme(final boolean isNight) {
            final MainActivity activity = activityRef.get();
            if (activity == null || activity.isFinishing() || activity.isDestroyed()) {
                return;
            }
            activity.runOnUiThread(() -> {
                if (!activity.activityDestroyed && !activity.isFinishing() && !activity.isDestroyed()) {
                    activity.applyNativeTheme(isNight);
                }
            });
        }
    }

    private void setActiveTab(int index) {
        activeTabIndex = index;
        if (navIcons == null || navLabels == null) return;
        int activeColor = isNightTheme ? COLOR_NIGHT_ACTIVE_TAB : COLOR_ACTIVE_TAB;
        int inactiveColor = isNightTheme ? COLOR_NIGHT_INACTIVE_TAB : COLOR_INACTIVE_TAB;
        for (int i = 0; i < navIcons.length; i++) {
            boolean isActive = (i == activeTabIndex);
            int color = isActive ? activeColor : inactiveColor;
            if (navIcons[i] != null) {
                navIcons[i].setColorFilter(color);
            }
            if (navLabels[i] != null) {
                navLabels[i].setTextColor(color);
                navLabels[i].setTypeface(null, isActive ? Typeface.BOLD : Typeface.NORMAL);
            }
        }
    }

    private void updateNavLabelsForLocale(String locale) {
        if (navLabels == null || navLabels.length < 5) return;
        if ("zh".equals(locale)) {
            navLabels[0].setText("首页");
            navLabels[1].setText("项目");
            navLabels[2].setText("匹配");
            navLabels[3].setText("奖学金");
            navLabels[4].setText("收藏");
        } else {
            navLabels[0].setText("Home");
            navLabels[1].setText("Programs");
            navLabels[2].setText("Match");
            navLabels[3].setText("CSC");
            navLabels[4].setText("Saved");
        }
    }

    private void openInCustomTab(@NonNull Uri uri) {
        try {
            CustomTabColorSchemeParams colors = new CustomTabColorSchemeParams.Builder()
                .setToolbarColor(isNightTheme ? COLOR_NIGHT_BG : COLOR_PAPER)
                .build();
            CustomTabsIntent customTabsIntent = new CustomTabsIntent.Builder()
                .setDefaultColorSchemeParams(colors)
                .setShowTitle(true)
                .build();
            customTabsIntent.launchUrl(this, uri);
        } catch (ActivityNotFoundException ex) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, uri));
            } catch (Exception ignored) {
                // Device has no browser handler installed.
            }
        }
    }

    private final class AtlasWebViewClient extends BridgeWebViewClient {

        AtlasWebViewClient(Bridge bridge) {
            super(bridge);
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (uri == null) return false;
            String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase() : "";
            String host = uri.getHost() != null ? uri.getHost().toLowerCase() : "";

            if ("https".equals(scheme) && INTERNAL_HOSTS.contains(host)) {
                return false;
            }
            if ("http".equals(scheme) || "https".equals(scheme)) {
                if ("studyinchinaatlas.com".equals(host) || "www.studyinchinaatlas.com".equals(host)) {
                    view.loadUrl(uri.toString().replaceFirst("^http://", "https://"));
                    return true;
                }
                openInCustomTab(uri);
                return true;
            }
            if ("mailto".equals(scheme) || "tel".equals(scheme)) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri));
                } catch (Exception ignored) {
                    // Ignore missing mail/dialer apps cleanly.
                }
                return true;
            }
            return true;
        }

        @Override
        public void onPageStarted(WebView view, String url, Bitmap favicon) {
            super.onPageStarted(view, url, favicon);
            if (url != null && url.startsWith("https://")) {
                hideErrorOverlay();
                syncFromUrl(url);
            }
        }

        @Override
        public void doUpdateVisitedHistory(WebView view, String url, boolean isReload) {
            super.doUpdateVisitedHistory(view, url, isReload);
            syncFromUrl(url);
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            super.onPageFinished(view, url);
            if (swipeRefreshLayout != null) {
                swipeRefreshLayout.setRefreshing(false);
            }
            if (progressBar != null) {
                progressBar.setVisibility(View.GONE);
            }
            syncFromUrl(url);
        }

        @Override
        public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            super.onReceivedError(view, request, error);
            if (!request.isForMainFrame()) return;
            int code = error.getErrorCode();
            CharSequence desc = error.getDescription();
            if (code == -1 && desc != null && desc.toString().contains("ERR_ABORTED")) {
                return;
            }
            Uri failedUri = request.getUrl();
            if (failedUri != null && "https".equalsIgnoreCase(failedUri.getScheme())) {
                lastFailedUrl = failedUri.toString();
            }
            showErrorOverlay(desc != null ? desc.toString() : null);
        }

        @Override
        public void onReceivedHttpError(
            WebView view,
            WebResourceRequest request,
            WebResourceResponse errorResponse
        ) {
            super.onReceivedHttpError(view, request, errorResponse);
            if (!request.isForMainFrame()) return;
            int statusCode = errorResponse != null ? errorResponse.getStatusCode() : 0;
            if (statusCode < 500) return;
            Uri failedUri = request.getUrl();
            if (failedUri != null && "https".equalsIgnoreCase(failedUri.getScheme())) {
                lastFailedUrl = failedUri.toString();
            }
            showErrorOverlay("Server temporary status: HTTP " + statusCode);
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            boolean crashed = detail != null && detail.didCrash();
            Logger.warn("WebView render process gone (didCrash=" + crashed + "), recovering...");
            if (view != null && !activityDestroyed && !isFinishing() && !isDestroyed()) {
                view.post(() -> {
                    if (!activityDestroyed && !isFinishing() && !isDestroyed()) {
                        reloadRecoveryTarget(view);
                    }
                });
            }
            return true;
        }
    }
}
