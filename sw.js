// 通知を出すためだけのService Worker（ページのキャッシュはしない）
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// 通知を押したらタイマーの画面へ。閉じられていたら開き直す
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const page = list.find(c => c.url.startsWith(self.registration.scope));
    return page ? page.focus() : self.clients.openWindow(e.notification.data || self.registration.scope);
  }));
});
