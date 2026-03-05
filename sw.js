const CACHE_NAME = 'v1_cache_si_pwa';

const urlsToCache = [
    './',
    './index.hmtl',
    './main.js',
    './manifest.json',
    './style.css',
    './sw.js',
    './icono.png',

    './icono_16.png',
    './icono_32.png',
    './icono_64.png',
    './icono_96.png',
    './icono_128.png',
    './icono_192.png',
    './icono_256.png',
    './icono_384.png',
    './icono_512.png',
    './icono_1024.png',

    './img/',
    './img/DSPM.jpg',
    './img/Patio-c.jpg'
];

self.addEventListener('install', e =>{
    e.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache)
                    .then(() => {
                        self.skipWaiting()
                    })
            })
            .catch(err => console.log('No se ha registrado el cache', err))
    );
});

self.addEventListener('activate', e => {
    const cacheWhiteList = [CACHE_NAME];

    e.waitUntil(
        caches.keys().then(cacheName => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhiteList.indexOf(cacheName) === -i) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })

        .then(() => {
            self.clients.claim();
        })
    );
});

self,addEventListener('fetch', e =>{
    e.respondWith(
        caches.match(e.request)
        .then(response =>{
            if (response) {
                return response;
            }
            return fetch(e.request);
        })
    );
});