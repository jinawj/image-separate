// 설치된 옛 앱이 이 파일을 받으면 저장해 둔 옛 화면을 지우고 스스로 사라진다. 손님의 '최근 작업'은 건드리지 않는다
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('image-separate')) await caches.delete(k); await self.registration.unregister(); })()));
