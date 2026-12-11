// ホーム画面に置くためだけのサービスワーカー（何もキャッシュしない＝いつも最新の状態ファイルを読む）
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
