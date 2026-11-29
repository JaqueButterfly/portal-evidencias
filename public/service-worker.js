// Nombre de la memoria cache
const CACHE_NAME = "portal-evidencias-v1";

// Archivos principales de la aplicacion
const archivos = [
    "./",
    "./index.html",
    "./manifest.json",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

// Instalar el Service Worker
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(archivos);
        })
    );
});

// Eliminar versiones anteriores de la cache
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((nombres) => {
            return Promise.all(
                nombres
                    .filter(nombre =>
                        nombre.startsWith("portal-evidencias-") &&
                        nombre !== CACHE_NAME
                    )
                    .map(nombre => caches.delete(nombre))
            );
        })
    );
});

// Permitir el funcionamiento sin internet
self.addEventListener("fetch", (event) => {

    if (event.request.method !== "GET" ||
        new URL(event.request.url).origin !== self.location.origin) {
        return;
    }

    event.respondWith(
        fetch(event.request)
            .then((respuesta) => {
                if (respuesta.ok) {
                    const copia = respuesta.clone();

                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, copia);
                    });
                }

                return respuesta;
            })
            .catch(async () => {
                const guardado = await caches.match(event.request);

                if (guardado) {
                    return guardado;
                }

                if (event.request.mode === "navigate") {
                    return caches.match("./index.html");
                }

                return Response.error();
            })
    );
});
