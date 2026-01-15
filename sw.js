const CACHE_NAME = 'prayer-app-v2-update'; // Изменили версию
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/manifest.json',
    '/assets/cross.png',
    '/assets/back-arrow.png'
    // Иконки prayer-hands.png больше нет, убираем из списка
];

// Установка: кэшируем файлы
self.addEventListener('install', (e) => {
    // Заставляем новый воркер активироваться немедленно
    self.skipWaiting(); 
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

// Активация: удаляем старые кэши
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keyList) => {
            return Promise.all(keyList.map((key) => {
                if (key !== CACHE_NAME) {
                    return caches.delete(key);
                }
            }));
        })
    );
    return self.clients.claim();
});

// Запрос: отдаем из кэша
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});