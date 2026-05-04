// Dummy service worker to prevent 404 errors
// This is an empty service worker that does nothing

self.addEventListener('install', (event) => {
  console.log('Service worker installed');
});

self.addEventListener('activate', (event) => {
  console.log('Service worker activated');
});

// No-op fetch handler
self.addEventListener('fetch', (event) => {
  // Let the browser handle all fetch requests normally
});

