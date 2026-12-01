import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './app.css';
import { mount } from 'svelte';
import App from './App.svelte';
import { serviceWorker } from './lib/engines.js';
import { toast } from './lib/state.svelte.js';

mount(App, { target: document.getElementById('app') });

// On StaticDelivr the service worker supplies images and wasm, so the first visit reloads once it takes over.
const hadController = !!navigator.serviceWorker?.controller;
serviceWorker()
  .then(() => {
    if (location.hostname !== 'cdn.staticdelivr.com' || hadController || sessionStorage.getItem('shroud:sw-reload')) return;
    sessionStorage.setItem('shroud:sw-reload', '1');
    if (navigator.serviceWorker.controller) location.reload();
    else navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
  })
  .then(() => {
    // The worker loads each engine on its own and reports any that the browser could not run.
    navigator.serviceWorker.addEventListener('message', (e) => {
      const f = e.data?.shroudSw?.failures;
      if (f?.length) {
        console.error('shroud: service worker could not load', f);
        toast(`An engine failed to load in this browser: ${f[0]}`, { icon: 'alert', duration: 12000 });
      }
    });
    navigator.serviceWorker.controller?.postMessage('shroud:sw-status');
  })
  .catch((e) => toast(`Shroud's service worker did not start: ${e.message}`, { icon: 'alert', duration: 12000 }));
