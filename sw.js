
// Stable internal prefix keeps installed app cache rotation compatible.
const RELEASE = {"version":"1.1.16","title":"AURA e feedback visual","changes":["AURA com movimento ambiente suave mesmo quando a reprodução está parada.","Ícones da navegação sem inclinação, com feedback de interação preservado.","Transição breve da AURA respeita a preferência de movimento reduzido."]};
const CACHE_PREFIX = 'cygnus-shell-';
const CACHE_NAME = CACHE_PREFIX + "1796975564303-Bw1mw-F0.jpg|assetsauraFileAnalysis.worker-CrRegpe-.js|assetsindex-Dik6OMjv.css|assetsrefresh-cw-Bc4-XQTb.css|index.html";
const SCOPE_URL = self.registration.scope;
const VERSION_META = 'sphere-version-choice';
const VERSION_KEY = new URL('./__sphere_selected_build__', SCOPE_URL).href;
async function selectedBuild() {
  const meta = await caches.open(VERSION_META);
  const selected = await meta.match(VERSION_KEY);
  return selected ? selected.text() : CACHE_NAME;
}
async function selectBuild(name) {
  const meta = await caches.open(VERSION_META);
  await meta.put(VERSION_KEY, new Response(name));
}
const PRECACHE = ["./","./index.html","./assets/index-CuD7yCxw.js","./assets/rolldown-runtime-hePW80VL.js","./assets/AppLayout-BJEmdJpI.js","./assets/refresh-cw-HEejw5sd.js","./assets/createLucideIcon-bo7g7vOK.js","./assets/chevron-down-Pw25kthW.js","./assets/formatDuration-rr-ijWEP.js","./assets/eye-D6MnKFYC.js","./assets/streaks-myz9699s.js","./assets/headphones-Cco0N0XG.js","./assets/heart-DNbXma3X.js","./assets/shuffle-CFt5NKKW.js","./assets/pwa-Dtn28WbZ.js","./assets/Modal-wK6aRxYt.js","./assets/AuraCanvas-CCFg0PdT.js","./assets/useUiTheme-JcozMo9-.js","./assets/auraProfiles-Ch5RtCqz.js","./assets/pause-zGttt4hm.js","./assets/Artwork-DJrYcDw4.js","./assets/disc-3-ee_gvhN-.js","./assets/plus-JiICkq9l.js","./assets/rotate-ccw-Bt8PMKUE.js","./assets/trash-DSKW9JAY.js","./assets/AddMusicDialog-DCGefPZV.js","./assets/searchActivity-CfCcaQCH.js","./assets/auraCatalog-DENAxrW2.js","./assets/lyrics-DhE5FJpT.js","./assets/appUpdates-CTfcnSS-.js","./assets/HomePage-DQB5zXcy.js","./assets/clock-3-B_fYCGtz.js","./assets/TrackList-DdH397yM.js","./assets/SelectField-FLk5yRa6.js","./assets/check-DsJ3TTgf.js","./assets/download-C7SrChpd.js","./assets/image-plus-B4CHgPUe.js","./assets/pencil-DSHDINht.js","./assets/metadataLookup-Ct1aJT5K.js","./assets/upload-B7UZgDmr.js","./assets/collection-BlMrkXdJ.js","./assets/music-2-D_nzFzEi.js","./assets/SectionHeading-Dmden8K3.js","./assets/artistBiography-B6mNI0_W.js","./assets/AppLayout-BOh4r5cq.css","./assets/ExplorePage-JS2KS5YP.css","./assets/LibraryPage-DcPS6Bbs.css","./assets/ProfileImageCropper-C7QS2NH-.css","./assets/ProfilePage-BRxO_4P4.css","./assets/SelectField-C8XFYMfp.css","./assets/SettingsPage-DlNsMkUu.css","./assets/TrackList-CfEGbpPG.css","./assets/TvApp-CLMY7Fnd.css","./assets/index-Dik6OMjv.css","./assets/refresh-cw-Bc4-XQTb.css","./manifest.webmanifest","./sphere-favicon.ico","./sphere-mark-ui.png","./sphere-mark-ui-light.png","./desktop-tray-icon.png","./sphere-app-icon-180.png","./sphere-app-icon-192.png","./sphere-app-icon-512.png","./sphere-app-icon-maskable-512.png","./sphere-mascot.png","./desktop-app-icon.png","./tv-app-icon.png","./sphere-app-icon-rounded-180.png","./sphere-app-icon-rounded-192.png","./sphere-app-icon-rounded-512.png","./sphere-mascot-new.png","./sphere-moon-symbol.png","./studio-caju-logo.png","./sphere-mascot-animated.png","./privacy.md","./emoji/mega-pack/ATTRIBUTION.md","./find/index.html","./emoji/mega-pack/heart.png","./emoji/mega-pack/fire.png","./emoji/mega-pack/smile.png","./emoji/mega-pack/hug.png","./emoji/mega-pack/hundred.png","./emoji/mega-pack/music.png","./emoji/mega-pack/thought.png","./emoji/mega-pack/brazil.png","./emoji/mega-pack/rainbow.png","./emoji/mega-pack/gem.png","./fonts/BotanicGrotesque-Regular.otf"].map((path) => new URL(path, SCOPE_URL).href);
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const meta = await caches.open(VERSION_META);
    if (!(await meta.match(VERSION_KEY))) {
      const previous = (await caches.keys()).filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).sort((a, b) => Number(b.slice(CACHE_PREFIX.length).split('-')[0]) - Number(a.slice(CACHE_PREFIX.length).split('-')[0]));
      await selectBuild(previous[0] || CACHE_NAME);
    }
    await (await caches.open(CACHE_NAME)).addAll(PRECACHE);
  })());
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then(async (keys) => {
    const versions = keys.filter((key) => key.startsWith(CACHE_PREFIX)).sort((a, b) => Number(b.slice(CACHE_PREFIX.length).split('-')[0]) - Number(a.slice(CACHE_PREFIX.length).split('-')[0]));
    const selected = await selectedBuild();
    return Promise.all(versions.slice(3).filter(key => key !== selected).map((key) => caches.delete(key)));
  }).then(() => self.clients.claim()));
});
self.addEventListener('message', (event) => {
  if (event.data === 'SPHERE_UPDATE_INFO') event.waitUntil(selectedBuild().then(selected => event.ports[0]?.postMessage({ build: CACHE_NAME, selected, release: RELEASE })));
  if (['SPHERE_ACTIVATE_UPDATE', 'AURIVO_ACTIVATE_UPDATE', 'CYGNUS_ACTIVATE_UPDATE'].includes(event.data)) {
    event.waitUntil(selectBuild(CACHE_NAME).then(async () => {
      await self.skipWaiting();
      event.ports[0]?.postMessage({ activated: true });
    }));
  }
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL('./#/profile', SCOPE_URL).href;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (clients) => {
    const client = clients.find((item) => item.url.startsWith(SCOPE_URL));
    if (client) { await client.navigate(target); return client.focus(); }
    return self.clients.openWindow(target);
  }));
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(SCOPE_URL)) return;
  // FIND is a real embedded document, never the SPA navigation fallback.
  if (request.mode === 'navigate' && (url.pathname.endsWith('/find/index.html') || url.pathname.endsWith('/find/'))) {
    event.respondWith((async () => {
      const cache = await caches.open(await selectedBuild());
      const cached = await cache.match(new URL('./find/index.html', SCOPE_URL));
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(new URL('./find/index.html', SCOPE_URL), response.clone());
      return response;
    })());
    return;
  }
  if (request.mode === 'navigate') {
    event.respondWith(selectedBuild().then(name => caches.open(name)).then(async (cache) => (await cache.match(request, { ignoreSearch: true })) || (await cache.match(new URL('./', SCOPE_URL))) || cache.match(new URL('./index.html', SCOPE_URL))).then((cached) => cached || fetch(request)));
    return;
  }
  if (!['script', 'style', 'font', 'image'].includes(request.destination)) return;
  event.respondWith((async () => {
    const cacheNames = await caches.keys();
    const selected = await selectedBuild();
    const versions = [...new Set([selected, CACHE_NAME, ...cacheNames.filter((key) => key.startsWith(CACHE_PREFIX))])];
    for (const name of versions) {
      const cached = await (await caches.open(name)).match(request, { ignoreSearch: true });
      if (cached) return cached;
    }
    const response = await fetch(request);
    if (response.ok) void caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
    return response;
  })());
});
