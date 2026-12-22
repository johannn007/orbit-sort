(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=document.querySelector(`#sky`),t=e.getContext(`2d`);function n(){let n=18,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=innerWidth,a=innerHeight;e.width=i*2,e.height=a*2,t.scale(2,2);for(let e=0;e<i*a/1700;e++){let e=r()*i,n=r()*a*.82,o=r()**5*1.6+.3;if(t.fillStyle=`rgba(236,223,255,`+(.18+r()*.78)+`)`,t.shadowBlur=o*5,t.shadowColor=`#aacaff`,t.beginPath(),t.arc(e,n,o,0,Math.PI*2),t.fill(),o>1.72){t.beginPath();for(let i=0;i<8;i++){let a=i*Math.PI/4,o=i%2?1.2:3+r()*5;t.lineTo(e+o*Math.cos(a),n+o*Math.sin(a))}t.fill()}}t.shadowBlur=0;for(let[e,n,r]of[[.33,.16,100],[.91,.34,155],[.14,.42,72],[.78,.09,48]]){let o=t.createLinearGradient(e*i,n*a,e*i+r,n*a-r*.43);o.addColorStop(0,`#ffeaff`),o.addColorStop(.04,`#d7c6ff8a`),o.addColorStop(1,`#c7afff00`),t.fillStyle=o,t.beginPath(),t.moveTo(e*i,n*a),t.lineTo(e*i+r,n*a-r*.43),t.lineTo(e*i+2,n*a+1),t.fill()}for(let e=0;e<5;e++){let n=[];function o(e,t,i,a){if(i-e<3){n.push([e,t]);return}let s=(e+i)/2,c=(t+a)/2+(r()-.5)*(i-e)*.47;o(e,t,s,c),o(s,c,i,a)}let s=a*(.52+e*.06);for(let t=1;t<=16;t++){let n=a*(.51+e*.063+.2*Math.sin(t*Math.PI/16)+r()*.087);o((t-1)*i/16,s,t*i/16,n),s=n}let c=t.createLinearGradient(0,a*(.53+e*.06),0,a*(.76+e*.06));c.addColorStop(0,[`#af6ad0`,`#763fbc`,`#462583`,`#23165e`,`#130f39`][e]),c.addColorStop(1,[`#ea8cc5`,`#ac61dc`,`#7545b9`,`#42217b`,`#100d32`][e]),t.fillStyle=c,t.beginPath(),t.moveTo(0,a);for(let[e,r]of n)t.lineTo(e,r);t.lineTo(i,s),t.lineTo(i,a),t.fill()}}n(),addEventListener(`resize`,n);for(let e=0;e<28;e++){let e=document.createElement(`span`);e.className=`twinkle`,e.style.cssText=`left:`+Math.random()*98+`%;top:`+Math.random()*72+`%;animation-delay:-`+Math.random()*6+`s`,document.body.append(e)}var r=e=>e.length===4&&e.every(t=>t===e[0]),i=e=>e.every(e=>!e.length||r(e));function a(e,t){if(!e.length||e===t||r(e)||t.length===4||t.length&&t.at(-1)!==e.at(-1))return 0;let n=1;for(;n<4-t.length&&e.at(-1-n)===e.at(-1);)n++;return n}function o(e,t,n){let r=e.map(e=>e.slice()),i=a(e[t],e[n]);if(!i)throw Error(`Invalid move`);return r[n].push(...r[t].splice(-i)),r}function s(e){let t=new Set;function n(e,r){if(i(e))return[];if(r>70||t.size>18e3)return;let s=e.map(e=>e.join(``)).sort().join(`/`);if(t.has(s))return;t.add(s);let c=[];e.forEach((t,n)=>{let r=!1;e.forEach((e,i)=>{let o=a(t,e);if(o){if(!e.length){if(r||o===t.length)return;r=!0}c.push([n,i,e.length?10+o+(o===t.length?5:0):0])}})});for(let[t,i]of c.sort((e,t)=>t[2]-e[2])){let a=n(o(e,t,i),r+1);if(a)return[[t,i],...a]}}return n(e,0)}function c(e){let t=e*3011,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296,i=e<=8?4:e<=20?5:6;for(;;){let e=Array.from({length:i*4},(e,t)=>t%i),t=Array.from({length:i},()=>Array.from({length:4},()=>e.splice(Math.floor(n()*e.length),1)[0]));if(!t.some(r)&&(t.push([],[]),s(t)))return t}}function l(e,t){let n=JSON.stringify(e);if(t?.key===n)return t;if(t?.next===n&&t.path.length>1){let[,...r]=t.path;return{key:n,path:r,next:JSON.stringify(o(e,...r[0]))}}let r=s(e);if(!r?.length)return null;let[i,a]=r[0];return{key:n,path:r,next:JSON.stringify(o(e,i,a))}}var u=`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-volume-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
</svg>
`,d=`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-volume-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />
  <path d="m16.5 14.5 5-5" />
  <path d="m16.5 9.5 5 5" />
</svg>
`,f=`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-maximize"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3H5a2 2 0 0 0-2 2v3" />
  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
  <path d="M3 16v3a2 2 0 0 0 2 2h3" />
  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
</svg>
`,p=`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-minimize"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3v3a2 2 0 0 1-2 2H3" />
  <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
  <path d="M3 16h3a2 2 0 0 1 2 2v3" />
  <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
</svg>
`,m=`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,h={settings:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,"grid-2x2":`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-grid-2x2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v18" />
  <path d="M3 12h18" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
</svg>
`,"undo-2":`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-undo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>
`,plus:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,"rotate-ccw":`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-rotate-ccw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>
`,lightbulb:`<!-- @license lucide-static v1.94.0 - ISC -->
<svg
  class="lucide lucide-lightbulb"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
  <path d="M9 18h6" />
  <path d="M10 22h4" />
</svg>
`},g=e=>document.querySelector(e),_=g(`#board`),v=g(`dialog`);document.querySelectorAll(`[data-icon]`).forEach(e=>{let t=h[e.dataset.icon];e.insertAdjacentHTML(`afterbegin`,e.closest(`nav`)?`<b>`+t+`</b>`:t)});var y=g(`#fullscreen`),b=document.documentElement,x=()=>document.fullscreenElement||document.webkitFullscreenElement;function S(){let e=!!x();y.innerHTML=e?p:f,y.title=e?`Vollbild beenden (F)`:`Vollbild (F)`,y.setAttribute(`aria-pressed`,String(e))}function C(){K(`Vollbild`,navigator.standalone||matchMedia(`(display-mode: standalone)`).matches||matchMedia(`(display-mode: fullscreen)`).matches?`<p>Das Spiel läuft bereits als App. Die Systemleisten steuert dein Gerät.</p>`:`<p>Dieser Browser erlaubt hier kein Vollbild. Öffne den Link direkt in Safari oder Chrome.</p><p>Auf dem iPhone wähle in Safari <b>Teilen → Zum Home-Bildschirm</b>. Auf Android wähle im Browsermenü <b>App installieren</b> oder <b>Zum Startbildschirm hinzufügen</b>. Starte Orbit Sort danach über das neue Symbol.</p>`,{Weiterspielen:()=>v.close()})}y.onclick=async()=>{if(!A)try{x()?await(document.exitFullscreen??document.webkitExitFullscreen).call(document):b.requestFullscreen&&document.fullscreenEnabled?await b.requestFullscreen({navigationUI:`hide`}):!b.requestFullscreen&&b.webkitRequestFullscreen&&document.webkitFullscreenEnabled?b.webkitRequestFullscreen():C()}catch{C()}},document.addEventListener(`fullscreenchange`,S),document.addEventListener(`webkitfullscreenchange`,S),document.addEventListener(`webkitfullscreenerror`,C),S();function w(){let e=new Date;return e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate()}var T=function(){try{return JSON.parse(localStorage.getItem(`orbit-v1`))}catch{return null}}()||{id:1,best:{},b:c(1),history:[],audio:!0,bonus:!1},E=()=>T.id>40,D=e=>[``,`🥉`,`🥈`,`🥇`][T.medals?.[e]||0]||``,O=-1,k=-1,A=!1,j,M=[`Rot`,`Blau`,`Gelb`,`Grün`,`Violett`,`Pink`],N=window.orbitPictures??M.map((e,t)=>`./`+t+`.png`),P=matchMedia(`(prefers-reduced-motion: reduce)`),F=matchMedia(`(max-width:700px) and (orientation:portrait)`);function I(e=0,t=0){if(!T.audio||!window.AudioContext)return;j??=new AudioContext;let n=j.createOscillator(),r=j.createGain(),i=j.currentTime+t;n.frequency.value=392*2**(e/12),r.gain.setValueAtTime(.001,i),r.gain.exponentialRampToValueAtTime(.115,i+.012),r.gain.exponentialRampToValueAtTime(.001,i+.42),n.connect(r).connect(j.destination),n.start(i),n.stop(i+.45)}function L(){try{localStorage.setItem(`orbit-v1`,JSON.stringify(T))}catch{g(`#stats`).insertAdjacentText(`beforeend`,` · Nicht gespeichert`)}}function R(e){g(`#message`).textContent=e}function z(){O=k=-1}function B(){let e=T.b.length;_.style.setProperty(`--n`,F.matches?Math.ceil(e/2):e)}F.onchange=B;var V=e=>28.4-11.2*e;function H(){B(),g(`#sound`).innerHTML=T.audio?u:d,g(`#sound`).setAttribute(`aria-pressed`,String(T.audio)),document.body.dataset.theme=T.theme||0,g(`#title`).textContent=E()?`Tagesrätsel`:`Level `+String(T.id).padStart(2,`0`),g(`#stats`).innerHTML=`Züge <strong>`+T.history.length+`</strong>`+(T.best[T.id]?` · Rekord `+T.best[T.id]:``),g(`#undo`).disabled=!T.history.length,g(`#extra`).disabled=T.bonus,_.innerHTML=``,T.b.forEach((e,t)=>{let n=document.createElement(`button`);if(n.dataset.index=t+1,n.className=`rod`+(O===t?` active`:``)+(k===t?` target`:``)+(r(e)?` done`:``),n.setAttribute(`aria-label`,`Stab `+(t+1)+`: `+(e.map(e=>M[e]).join(`, `)||`leer`)),n.onclick=()=>W(t),e.forEach((e,t)=>{let r=document.createElement(`div`);r.className=`ring`,r.style.backgroundImage=`url(`+N[e]+`)`,r.style.transform=`translateY(`+V(t)+`%)`,T.symbols&&(r.innerHTML=`<span>`+[`♥`,`◆`,`★`,`●`,`▲`,`✿`][e]+`</span>`),n.append(r)}),e.length){let t=document.createElement(`div`);t.className=`shaft`,t.style.setProperty(`--cut`,55-V(e.length-1)+`%`),n.append(t)}if(_.append(n),O===t){let t=n.querySelectorAll(`.ring`)[e.length-1];n.append(t),t.style.transform=`translateY(-38%)`,P.matches||t.animate([{transform:`translateY(`+V(e.length-1)+`%)`},{transform:t.style.transform}],{duration:225,easing:`ease-out`})}}),R(k>=0?`Ziehe von Stab `+(O+1)+` zu Stab `+(k+1)+`.`:O>=0?`Wähle einen leeren Stab oder dieselbe Farbe.`:`Tippe auf einen Stab, um Ringe zu sortieren.`),L()}function U(e,t){if(P.matches)return;let n=_.children[e].getBoundingClientRect();for(let e=0;e<t;e++){let t=document.createElement(`i`);t.className=`spark`;let r=[`#ffd767`,`#ff75eb`,`#81faff`,`#fff`][e%4];t.style.cssText=`left:`+(n.x+n.width/2)+`px;top:`+(n.y+n.height*.42)+`px;background:`+r+`;box-shadow:0 0 10px `+r,document.body.append(t);let i=Math.random()*6.28,a=(.5+Math.random())*n.width;t.animate([{transform:`scale(.4)`},{transform:`translate(`+Math.sin(i)*a+`px,`+(Math.cos(i)*a-50)+`px)`,opacity:1,offset:.7},{transform:`translate(`+Math.sin(i)*a*1.1+`px,`+(Math.cos(i)*a+35)+`px)`,opacity:0}],450+Math.random()*600).finished.then(()=>t.remove())}}async function W(e){if(A)return;let t=O,n=T.b,s=n[e];if(t===e){z(),H();return}if(t<0||!a(n[t],s)){if(!s.length||r(s)){R(s.length?`Dieser Stab ist schon fertig.`:`Wähle zuerst einen farbigen Ring.`);return}O=e,k=-1,I(s.at(-1)*2),H();return}A=!0;let c=a(n[t],s),l=_.children[t],u=_.children[e],d=l.getBoundingClientRect(),f=u.getBoundingClientRect(),p=Array.from(l.querySelectorAll(`.ring`)).slice(-c);l.style.zIndex=5,l.querySelector(`.shaft`).style.setProperty(`--cut`,55-V(n[t].length-c-1)+`%`),I(4),P.matches||await Promise.all(p.map((e,t)=>{let n=f.y-d.y,r=f.x-d.x,i=-38-(c-1-t)*10+`%`;return e.animate([{transform:e.style.transform},{transform:`translateY(`+i+`)`,offset:.27},{transform:`translate(`+r+`px,calc(`+i+` + `+n+`px))`,offset:.66},{transform:`translate(`+r+`px,calc(`+V(s.length+t)+`% + `+n+`px))`}],{duration:500,easing:`ease-in-out`,fill:`forwards`}).finished})),T.history.push(n),T.b=o(n,t,e),z(),A=!1,H(),I(7),r(T.b[e])&&(U(e,35),[9,12,16].forEach((e,t)=>I(e,.1+t*.095))),i(T.b)&&q()}function G(e){T.plan=null,T.hints=0,T.id=e,T.history=[],T.b=c(e),T.bonus=!1,v.close(),z(),H()}function K(e,t,n={},r=!1){v.innerHTML=(r?``:`<button aria-label="Schließen" id="close">`+m+`</button>`)+`<h2>`+e+`</h2>`+t,r||(g(`#close`).onclick=()=>v.close()),v.oncancel=e=>{r&&e.preventDefault()},Object.entries(n).forEach(([e,t],n)=>{let r=document.createElement(`button`);r.textContent=e,r.onclick=t,n||(r.className=`primary`),v.append(r)}),v.open||v.showModal()}function q(){let e=T.bonus?1:T.hints?2:3;T.medals??={},T.medals[T.id]=Math.max(e,T.medals[T.id]||0),T.best[T.id]=Math.min(T.best[T.id]||1/0,T.history.length),L(),E()?K(`Tagesrätsel gelöst!`,`<p>`+D(T.id)+` · `+T.history.length+` Züge</p>`,{"Zur Kampagne":J,"Noch einmal":()=>G(T.id)},!0):K(T.id===40?`Galaxie geschafft!`:`Level geschafft!`,`<p>`+[``,`🥉 Bronze`,`🥈 Silber`,`🥇 Gold`][e]+`<br>`+T.history.length+` Züge · Rekord `+T.best[T.id]+` &nbsp; ✦</p>`,{[T.id===40?`Zurück zu Level 1`:`Nächstes Level`]:()=>G(T.id%40+1),"Noch einmal":()=>G(T.id)},!0)}function J(){Object.assign(T,T.campaign),delete T.campaign,v.close(),z(),H(),i(T.b)&&q()}g(`#sound`).onclick=()=>{T.audio=!T.audio,I(),L(),g(`#sound`).innerHTML=T.audio?u:d,g(`#sound`).setAttribute(`aria-pressed`,String(T.audio))},g(`#levels`).onclick=()=>{if(!A){if(E())K(`Tagesrätsel`,`<p>Deine Kampagne ist gespeichert. Beim Verlassen beginnt das Tagesrätsel wieder von vorn.</p>`,{"Zur Kampagne":J,Weiterspielen:()=>v.close()});else{K(`Level wählen`,`<div class="grid"></div>`,{[`✦ Tagesrätsel `+D(w())]:()=>{let{b:e,history:t,id:n,bonus:r,hints:i,plan:a}=T;T.campaign={b:e,history:t,id:n,bonus:r,hints:i,plan:a},G(w())}});for(let e=1;e<=40;e++){let t=document.createElement(`button`);t.textContent=e+D(e),t.disabled=e>1&&!T.best[e-1],e===T.id&&(t.className=`primary`),t.onclick=()=>{e===T.id?v.close():G(e)},g(`.grid`).append(t)}}}},g(`#options`).onclick=()=>{A||K(`Einstellungen`,`<p>Sortiere vier gleichfarbige Ringe auf jeden belegten Stab. Tippe erst auf den Ausgangsstab, dann auf einen freien Stab oder eine passende Farbe. Zusammenhängende Ringe wandern gemeinsam, soweit Platz ist.</p><p>🥇 Ohne Hilfe · 🥈 Mit Hinweis<br>🥉 Mit Extra-Stab</p>`,{[`Farbwelt: `+[`Orion`,`Aurora`,`Sonnenwind`][T.theme||0]]:()=>{T.theme=((T.theme||0)+1)%3,H(),g(`#options`).click()},[`Symbole `+(T.symbols?`aus`:`ein`)+`schalten`]:()=>{T.symbols=!T.symbols,H(),v.close()},Weiterspielen:()=>v.close()})},g(`#restart`).onclick=()=>{A||G(T.id)},g(`#undo`).onclick=()=>{!A&&T.history.length&&(T.b=T.history.pop(),T.bonus&&T.b.length===_.children.length-1&&T.b.push([]),z(),I(-4),H())},g(`#extra`).onclick=()=>{A||T.bonus||(T.b.push([]),T.bonus=!0,z(),I(12),H())},g(`#hint`).onclick=()=>{if(A)return;T.plan=l(T.b,T.plan);let e=T.plan?.path;e?.length?(T.hints=(T.hints||0)+1,[O,k]=e[0],I(9),H()):(z(),H(),R(`Kein Weg gefunden. Nimm einen Zug zurück.`))},H(),i(T.b)&&q(),document.addEventListener(`keydown`,e=>{A||v.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat||(e.key===`Escape`&&(z(),H()),e.key.toLowerCase()===`f`&&y.click(),e.key===`z`&&g(`#undo`).click(),e.key===`h`&&g(`#hint`).click(),/^[1-9]$/.test(e.key)&&_.children[Number(e.key)-1]&&W(Number(e.key)-1))});