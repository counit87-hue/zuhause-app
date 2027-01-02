// Zeigt Mitteilungen aus Home Assistant an. Speichert nichts und greift nicht in das Laden der App ein.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let m = {}; try { m = e.data.json() || {}; } catch (x) { /* Auch ohne lesbaren Inhalt etwas anzeigen, sonst entzieht das iPhone die Erlaubnis. */ }
  e.waitUntil(self.registration.showNotification(String(m.title || "Zuhause"), { body: String(m.body || ""), icon: "symbol.png", lang: "de", ...(m.tag ? { tag: String(m.tag) } : {}), ...(m.timestamp ? { timestamp: m.timestamp } : {}) }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((l) => l.length ? l[0].focus() : self.clients.openWindow("./")));
});
