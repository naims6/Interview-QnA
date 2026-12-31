"use client";

import { useEffect } from "react";

/**
 * Registers the minimal PWA service worker on the client so browsers
 * recognize the app as installable without interfering with Next.js caching.
 */
export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore registration failures in unsupported or restricted contexts.
      });
    }
  }, []);

  return null;
}
