import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './app.css';
import { mount } from 'svelte';
import App from './App.svelte';
import { serviceWorker } from './lib/engines.js';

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
  .catch(() => {});
