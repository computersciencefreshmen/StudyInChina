# Study in China Atlas — Mobile Store Release & Feasibility Guide

## 1. Platform Feasibility Overview

| Channel | Current Readiness | Billing / Policy Constraint | Time to Live |
| :--- | :--- | :--- | :--- |
| **Google Play Store (`.aab`)** | Ready to upload signed `StudyInChinaAtlas-v1.0.0.aab` | Google Play Billing required for in-app digital purchases -> external Paddle/Creem checkout hidden inside native UA (`StudyInChinaAtlasApp`); free companion mode + account sync active. Personal Play developer accounts require **12 opted-in testers for 14 continuous days** (Closed Testing) before Production review. | 14+ days (closed test) + 1–7 days review |
| **Direct APK / Android Stores (Huawei AppGallery, Samsung Galaxy Store)** | Ready to distribute signed `StudyInChinaAtlas-v1.0.0.apk` | Same clean native APK with App Links, Back button handling, external browser routing for university links. | 1–3 days |
| **Apple App Store (`mobile/ios/`)** | Xcode project + `PrivacyInfo.xcprivacy` + Universal Links scaffolded; requires macOS / GitHub Actions `macos-15` + Apple Developer ($99/yr) | **Higher rejection risk on v1 as-is** due to Apple **Guideline 4.2 (Minimum Functionality)** if reviewed as a thin wrapper over the website, plus **Guideline 3.1.1 (IAP)** if any external purchase funnel appears (already guarded by `shouldHideExternalWebCheckout()`). Recommend adding 2–3 offline-capable native utilities (e.g. bundled SQLite/JSON offline shortlist + local deadline notifications + StoreKit 2 IAP) before App Store submission. | Requires Apple Dev account + macOS signing + ~1–2 weeks polish |

---

## 2. Generated Release Artifacts & Store Graphics

All signed release binaries and keystore credentials live **outside** Git in `C:\Users\Henry\.studyinchina-android\`:

- **Upload Keystore (KEEP PRIVATE & BACK UP)**: `C:\Users\Henry\.studyinchina-android\upload-keystore.jks`
- **Keystore Properties (KEEP PRIVATE)**: `C:\Users\Henry\.studyinchina-android\keystore.properties`
- **Google Play App Bundle**: `C:\Users\Henry\.studyinchina-android\releases\StudyInChinaAtlas-v1.0.0.aab`
- **Signed APK (Huawei / Samsung / Sideload / QA)**: `C:\Users\Henry\.studyinchina-android\releases\StudyInChinaAtlas-v1.0.0.apk`
- **Public SHA-256 Certificate Fingerprint**: `A5:B1:ED:58:F1:4E:5D:77:69:50:3F:95:F8:3A:27:D8:C3:A9:DA:47:B2:29:C6:2F:28:E4:A9:3C:C0:B6:C0:74` (published in `public/.well-known/assetlinks.json`)

Repository store-listing graphics (under `docs/mobile/store-assets/`):

- **512×512 App Icon**: `docs/mobile/store-assets/play-store-icon-512.png`
- **1024×500 Feature Graphic**: `docs/mobile/store-assets/play-store-feature-1024x500.png`

---

## 3. Google Play Console Submission Checklist

1. **Developer Verification & App Creation**
   - Register Google Play Console ($25 one-time fee), select App Name **Study in China Atlas**, Default language **English (United States)**, Category **Education**, Free app.
   - Enroll in **Play App Signing** and upload `StudyInChinaAtlas-v1.0.0.aab` in **Internal testing** or **Closed testing**.
2. **Required Store Policy URLs (Already Live After Production Deploy)**
   - **Privacy Policy URL**: `https://studyinchinaatlas.com/en/privacy`
   - **Account & Data Deletion URL**: `https://studyinchinaatlas.com/en/account-deletion`
   - **Support Email**: `support@studyinchinaatlas.com`
3. **Data Safety Form Answers**
   - Collects email address (optional OTP sign-in & deadline alerts) and user-submitted eligibility/CV inputs inside Match workspace.
   - All data encrypted in transit (`https://`).
   - Account & associated server data deletion supported at `https://studyinchinaatlas.com/en/account-deletion`.
   - No third-party ad SDKs, no tracking SDKs, no data sold.
4. **Content Rating & Target Audience**
   - Target age group: **16–18 and older** (prospective university students). Do not select Under-13 so Families policy does not apply.
   - Financial/Government declaration: Not a government app; displays official university and CSC source links with explicit non-affiliation disclaimer.
5. **12 Testers × 14 Days Closed Testing (Personal Accounts)**
   - Share the Play opt-in web link with at least 12 testers on Gmail accounts and keep them opted in continuously for 14 days before applying for Production access.

---

## 4. Apple App Store Path (Next Iteration)

1. Enroll in the **Apple Developer Program** ($99/year) and record your 10-character **Team ID**.
2. Replace `REPLACE_WITH_APPLE_TEAM_ID` in `public/.well-known/apple-app-site-association` with your Team ID and deploy.
3. Run `.github/workflows/mobile-build.yml` (`platform: ios`) or build on macOS (`mobile/ios/App/App.xcworkspace`) with Apple Distribution signing.
4. Before submitting to App Review:
   - Keep `NEXT_PUBLIC_NATIVE_IAP_ENABLED` unset unless Apple **StoreKit 2** IAP is wired via RevenueCat / Capacitor StoreKit plugin.
   - Expand offline bundled university/scholarship snapshots in `mobile/www/` so Guideline 4.2 reviewers see immediate native functionality even offline.
