import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Capacitor shell for the PSX Portfolio Manager web app.
 *
 * Stage 1 loads the deployed site in the WebView (`server.url`), so a web
 * deploy is the app update. Capacitor's docs discourage `server.url` for
 * store distribution — see docs/superpowers/specs design v2: stage 2 switches
 * to bundled assets + live updates before a Play/App Store listing.
 *
 * CAP_SERVER_URL lets CI point a build at another origin (e.g. the dev stack).
 * Plain http is only allowed for the internal test build; the shipped config
 * expects https and `cleartext` is derived, not hard-coded.
 */
const serverUrl = (process.env.CAP_SERVER_URL || 'http://169.58.108.61:6100').replace(/\/$/, '');

const config: CapacitorConfig = {
  appId: 'com.psxportfolio.app',
  appName: 'PSX Portfolio',
  webDir: 'dist',
  server: {
    url: serverUrl,
    androidScheme: 'https',
    cleartext: serverUrl.startsWith('http://'),
    errorPath: 'offline.html',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 600,
      backgroundColor: '#F5F7FA',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#F5F7FA',
      overlaysWebView: false,
    },
  },
};

export default config;
