/* Does nothing on purpose: while it holds this folder, no other worker of the site answers or stores for it. */
addEventListener('install', () => skipWaiting());
addEventListener('activate', (e) => e.waitUntil(clients.claim()));
