// Ancien service worker de Johanne & Cie : le site a déménagé sur
// https://johanne-cie.github.io/Boutique/ — ce worker se désinstalle tout seul.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(self.registration.unregister());
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("https://johanne-cie.github.io/Boutique/"));
});
