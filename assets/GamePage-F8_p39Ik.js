import{r as e}from"./rolldown-runtime-hePW80VL.js";import{n as t,t as n}from"./jsx-runtime-BNakU3Ej.js";var r=e(t(),1),i=n(),a=`
  html, body { height: 100%; overflow: hidden !important; scrollbar-width: none; }
  * { scrollbar-width: none !important; -ms-overflow-style: none !important; }
  *::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
  body { background: #050505; }
  .perm-overlay { overflow-y: auto; padding: 104px 18px 118px; }
  .welcome { min-height: 100dvh; box-sizing: border-box; padding-top: 104px; padding-bottom: 118px; }
  /* Dentro do sphere o jogo ocupa a tela toda: sem a coluna estreita
     de 760px do avulso e sem repetir logo/nome (a navegação e a
     assinatura do sphere já estão na tela). Só o turno fica, discreto. */
  .game {
    height: 100dvh; box-sizing: border-box; padding-top: 92px;
    width: 100%; max-width: none; margin: 0;
    padding-left: clamp(18px, 4vw, 72px);
    padding-right: clamp(18px, 4vw, 72px);
  }
  .brand-mark, .brand-text strong { display: none !important; }
  .brand { gap: 0; }
  .brand-text span { font-size: 13px; }
  .topbar { padding-top: 6px; padding-bottom: 10px; }
  .status { grid-template-columns: 1fr 1fr 1fr; gap: 10px clamp(18px, 3vw, 44px); }
  .story { padding-top: 30px; }
  .turn .narrative p { max-width: 1180px; font-size: clamp(18px, 1.35vw, 21px); }
  .turn .action span { max-width: min(85%, 900px); }
  .composer { padding-bottom: 112px; }
  /* Editor: respiro para navegação (topo) e player (base), senão o
     rodapé Voltar/Continuar fica embaixo do player do sphere. */
  .editor {
    height: 100dvh; box-sizing: border-box;
    padding-top: 92px; padding-bottom: 112px;
    width: 100%; max-width: none; margin: 0;
    padding-left: clamp(18px, 4vw, 72px);
    padding-right: clamp(18px, 4vw, 72px);
  }
  .welcome-settings { top: 104px; }
  .sheet { max-height: calc(100dvh - 232px); overflow-y: auto; }
  @media (max-width: 900px) {
    .perm-overlay { padding: 92px 14px 152px; }
    .welcome { padding-top: 92px; padding-bottom: 152px; }
    .game { padding-top: 80px; padding-left: 18px; padding-right: 18px; }
    .status { grid-template-columns: 1fr 1fr; }
    .composer { padding-bottom: 144px; }
    .editor { padding-top: 80px; padding-bottom: 144px; padding-left: 18px; padding-right: 18px; }
    .welcome-settings { top: 92px; }
    .sheet { max-height: calc(100dvh - 252px); }
  }
`;function o(e,t){if(e.documentElement.dataset.sphereActivityBridge)return;e.documentElement.dataset.sphereActivityBridge=`1`;let n=0,r=()=>document.querySelector(`.app-shell`)?.classList.contains(`sphere-rest-idle`)??!1,i=(e,t)=>{window.dispatchEvent(new CustomEvent(`sphere:embedded-activity`,{detail:{type:e,key:t}}))},a=e=>{let t=e.type;if(t===`pointermove`||t===`touchmove`){let e=performance.now();if(e-n<200)return;n=e}i(t,e.key),r()&&t!==`pointermove`&&t!==`touchmove`&&(e.preventDefault(),e.stopPropagation())};t.addEventListener(`pointermove`,a,{passive:!0,capture:!0}),t.addEventListener(`pointerdown`,a,{capture:!0}),t.addEventListener(`touchstart`,a,{passive:!1,capture:!0}),t.addEventListener(`touchmove`,a,{passive:!0,capture:!0}),t.addEventListener(`wheel`,a,{passive:!1,capture:!0}),t.addEventListener(`keydown`,a,{capture:!0}),t.addEventListener(`input`,a,{capture:!0}),t.addEventListener(`focusin`,e=>{i(`focusin`);let t=e.target;r()&&t?.blur?.()},{capture:!0})}function s(){let[e,t]=(0,r.useState)(!1),[n,s]=(0,r.useState)(!1),[c,l]=(0,r.useState)(0),[u]=(0,r.useState)(()=>new URL(`./game/index.html`,window.location.href).href);return(0,r.useEffect)(()=>{if(e)return;let t=window.setTimeout(()=>s(!0),7e3);return()=>window.clearTimeout(t)},[e,c]),(0,i.jsxs)(`section`,{className:`game-page${e?` is-ready`:``}`,"aria-label":`sphere.game — aventura em texto`,children:[!e&&!n&&(0,i.jsx)(`p`,{role:`status`,className:`game-loading`,children:`Abrindo sphere.game…`}),n&&!e&&(0,i.jsxs)(`div`,{className:`game-loading`,role:`alert`,children:[(0,i.jsx)(`p`,{children:`O jogo demorou para abrir.`}),(0,i.jsx)(`button`,{type:`button`,onClick:()=>{s(!1),l(e=>e+1)},children:`Tentar de novo`})]}),(0,i.jsx)(`iframe`,{src:c?`${u}?tentativa=${c}`:u,title:`sphere.game — aventura em texto`,onLoad:e=>{try{let t=e.currentTarget.contentDocument,n=e.currentTarget.contentWindow;if(t&&!t.getElementById(`sphere-embedded-style`)){let e=t.createElement(`style`);e.id=`sphere-embedded-style`,e.textContent=a,t.head.appendChild(e)}t&&n&&o(t,n)}catch{}t(!0)}},c)]})}export{s as GamePage};