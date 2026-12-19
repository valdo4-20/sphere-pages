
// Stable internal prefix keeps installed app cache rotation compatible.
const RELEASE = {"version":"1.1.16","title":"Nova versão do sphere.","changes":["Rádio no sphere. com motor AURA único, identificador automático e tela de descanso em vinil.","A barra do player minimiza ao rolar para baixo e volta ao subir.","Marca Sphere ampliada e animação suave no nome do aplicativo.","Controles reorganizados no modo tela cheia e visual liquid glass atualizado.","AURA com movimento ambiente suave mesmo quando a reprodução está parada.","Ícones da navegação sem inclinação, com feedback de interação preservado.","Transição breve da AURA respeita a preferência de movimento reduzido."]};
const CACHE_PREFIX = 'cygnus-shell-';
const CACHE_NAME = CACHE_PREFIX + "1797467007270--Bw1mw-F0.jpg|assetsauraFileAnalysis.worker-CrRegpe-.js|assetsindex-BtL6eEK.css|assetsrefresh-cw-Bc4-XQTb.css|index.html-ad2-game5-nav20";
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
const PRECACHE = ["./","./index.html","./assets/index-BAimdIdR.js","./assets/rolldown-runtime-hePW80VL.js","./assets/jsx-runtime-BNakU3Ej.js","./assets/AppLayout-DHfG25Vc.js","./assets/refresh-cw-BUB4ftrc.js","./assets/createLucideIcon-DhX7lKvy.js","./assets/shuffle-C44OEtcm.js","./assets/formatDuration-DQQiic2A.js","./assets/eye-wVlMTuSA.js","./assets/streaks-ZBdKE-zF.js","./assets/headphones-DDL_CH49.js","./assets/pause-CmgkJb0u.js","./assets/list-music-BI3r-pgK.js","./assets/loader-circle-BMo704uU.js","./assets/pwa-C4kFo83q.js","./assets/x-Bl3AvO-r.js","./assets/Modal-DkWHifHm.js","./assets/PermissionsGate-u2dfEjq6.js","./assets/useUiTheme-D7KykZpp.js","./assets/auraProfiles-BLJAXEqB.js","./assets/FinderIcon-hTRt_ONH.js","./assets/play--UD2fOdd.js","./assets/plus-BFY9N1t-.js","./assets/radio-Dc615A-O.js","./assets/rotate-ccw-DMoBSi_L.js","./assets/search-DzSfm9ei.js","./assets/trash-BMdBGLsu.js","./assets/AddMusicDialog-CMHeKjY4.js","./assets/searchActivity-CfCcaQCH.js","./assets/RadioStationRow-CDreCsYm.js","./assets/Artwork-CnK7rNCi.js","./assets/disc-3-DB4aJAEt.js","./assets/auraCatalog-DENAxrW2.js","./assets/lyrics-uvf__dqZ.js","./assets/appUpdates-CTfcnSS-.js","./assets/HomePage-Cjjyi1Rm.js","./assets/calendar-days-9ex6kfj8.js","./assets/TrackList-Cc4O6gFt.js","./assets/SelectField-KO9WQH-A.js","./assets/check-wUPzfTEc.js","./assets/download-Bv0gOBCn.js","./assets/pencil-KcKwYnLR.js","./assets/metadataLookup-Bg5TjJVz.js","./assets/upload-kuIpX8te.js","./assets/collection-BlMrkXdJ.js","./assets/clock-3-CxAiGyDm.js","./assets/music-2-BQcltqxG.js","./assets/SectionHeading-BZXOrawu.js","./assets/artistBiography-B6mNI0_W.js","./assets/RadioCards-CWgekFCT.js","./assets/AppLayout-Bnl3uGvm.css","./assets/ExplorePage-JS2KS5YP.css","./assets/Find-BEXQ03re.css","./assets/GamePage-CXmu_ip5.css","./assets/LibraryPage-DcPS6Bbs.css","./assets/PermissionsGate-DFEZAGui.css","./assets/ProfileImageCropper-C7QS2NH-.css","./assets/ProfilePage-wcjzs7JL.css","./assets/SelectField-C8XFYMfp.css","./assets/SettingsPage-DlNsMkUu.css","./assets/TrackList-CfEGbpPG.css","./assets/TvApp-CznIPAY2.css","./assets/index-B_tL6eEK.css","./assets/refresh-cw-Bc4-XQTb.css","./manifest.webmanifest","./sphere-app-icon.svg","./sphere-favicon.ico","./sphere-mark-ui.png","./sphere-mark-ui-light.png","./desktop-tray-icon.png","./sphere-app-icon-180.png","./sphere-app-icon-192.png","./sphere-app-icon-512.png","./sphere-app-icon-maskable-512.png","./sphere-mascot.png","./desktop-app-icon.png","./tv-app-icon.png","./sphere-app-icon-rounded-180.png","./sphere-app-icon-rounded-192.png","./sphere-app-icon-rounded-512.png","./sphere-mascot-new.png","./sphere-moon-symbol.png","./studio-caju-logo.png","./sphere-mascot-animated.png","./privacy.md","./emoji/mega-pack/ATTRIBUTION.md","./find/index.html","./game/index.html","./gba/index.html","./emoji/mega-pack/heart.png","./emoji/mega-pack/fire.png","./emoji/mega-pack/smile.png","./emoji/mega-pack/hug.png","./emoji/mega-pack/hundred.png","./emoji/mega-pack/music.png","./emoji/mega-pack/thought.png","./emoji/mega-pack/brazil.png","./emoji/mega-pack/rainbow.png","./emoji/mega-pack/gem.png","./fonts/BotanicGrotesque-Regular.otf"].map((path) => new URL(path, SCOPE_URL).href);
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const meta = await caches.open(VERSION_META);
    if (!(await meta.match(VERSION_KEY))) {
      const previous = (await caches.keys()).filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).sort((a, b) => Number(b.slice(CACHE_PREFIX.length).split('-')[0]) - Number(a.slice(CACHE_PREFIX.length).split('-')[0]));
      await selectBuild(previous[0] || CACHE_NAME);
    }
    const cache = await caches.open(CACHE_NAME);
    const core = ['./', './index.html', './manifest.webmanifest'].map((path) => new URL(path, SCOPE_URL).href);
    await cache.addAll(core);
    await Promise.allSettled(PRECACHE.map((url) => cache.add(url)));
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
  // FIND, GAME and GBA are real embedded documents, never the SPA fallback.
  const embedded = url.pathname.endsWith('/find/index.html') || url.pathname.endsWith('/find/')
    ? './find/index.html'
    : url.pathname.endsWith('/game/index.html') || url.pathname.endsWith('/game/')
      ? './game/index.html'
      : url.pathname.endsWith('/gba/index.html') || url.pathname.endsWith('/gba/')
        ? './gba/index.html'
        : null;
  if (request.mode === 'navigate' && embedded) {
    event.respondWith((async () => {
      const cache = await caches.open(await selectedBuild());
      const cached = await cache.match(new URL(embedded, SCOPE_URL));
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(new URL(embedded, SCOPE_URL), response.clone());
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
