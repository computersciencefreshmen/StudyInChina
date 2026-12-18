# Capacitor & AndroidX R8 / ProGuard keep rules for Study in China Atlas

-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod

# Keep native app classes and custom MainActivity WebView helpers
-keep class com.studyinchinaatlas.app.** { *; }
-keep class com.studyinchinaatlas.app.MainActivity$AtlasNativeTheme { *; }
-keepclassmembers class com.studyinchinaatlas.app.MainActivity$AtlasNativeTheme {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep Capacitor runtime & plugin reflection hooks
-keep class com.getcapacitor.** { *; }
-keep @com.getcapacitor.annotation.CapacitorPlugin class * { *; }
-keep class * extends com.getcapacitor.Plugin { *; }
-keep class com.capacitorjs.** { *; }

# Preserve WebView JavaScript interfaces
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep AndroidX Custom Tabs & SwipeRefreshLayout classes used cleanly by MainActivity
-keep class androidx.browser.customtabs.** { *; }
-keep class androidx.swiperefreshlayout.widget.** { *; }
-dontwarn android.webkit.**
