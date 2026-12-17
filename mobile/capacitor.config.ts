import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.studyinchinaatlas.app',
  appName: 'Study in China Atlas',
  webDir: 'www',
  appendUserAgent: 'StudyInChinaAtlasApp/1.0 (Capacitor)',
  server: {
    url: 'https://studyinchinaatlas.com/en',
    errorPath: 'offline.html',
    cleartext: false,
    allowNavigation: ['studyinchinaatlas.com', 'www.studyinchinaatlas.com'],
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 900,
      backgroundColor: '#FCF9F7',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#FCF9F7',
      overlaysWebView: false,
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_atlas',
      iconColor: '#B63B2A',
    },
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  ios: {
    contentInset: 'automatic',
    allowsLinkPreview: false,
    scrollEnabled: true,
  },
}

export default config
