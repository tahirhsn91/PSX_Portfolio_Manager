import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';

/**
 * Native shell behaviour for the Capacitor build (stage 1).
 *
 * Everything here is a no-op in a browser: the web app must not know or care
 * that it is being wrapped. Loaded from main.tsx before React mounts so the
 * back button works from the first screen.
 */
export function installNativeShell(): void {
  if (!Capacitor.isNativePlatform()) return;

  document.documentElement.classList.add('native');

  void StatusBar.setStyle({ style: Style.Light }).catch(() => undefined);
  if (Capacitor.getPlatform() === 'android') {
    // iOS ignores a status-bar background: the system draws it.
    void StatusBar.setBackgroundColor({ color: '#F5F7FA' }).catch(() => undefined);
  }

  // Any link that leaves the site opens in the system browser instead of
  // trapping the user inside the shell with no way back.
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('/') || href.startsWith('mailto:')) return;

      try {
        const url = new URL(href, window.location.href);
        if (url.origin === window.location.origin) return;
        event.preventDefault();
        void Browser.open({ url: url.toString() }).catch(() => undefined);
      } catch {
        /* a malformed href is the web app's problem, not the shell's */
      }
    },
    true,
  );

  void App.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack) window.history.back();
    else void App.exitApp();
  });
}
