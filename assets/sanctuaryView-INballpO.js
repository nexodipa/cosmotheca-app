import{l as _,E as j,F}from"./index-DRoE0AvV.js";import{M as N,ai as O,A as a,Q as V,g as U,t as R}from"./grimoire-lore-Pr7jbL18.js";import"./synastry-pro-BoB6na4D.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";const f={"4-4-6":{inhale:4,hold:4,exhale:6,label:"4–4–6"},"4-7-8":{inhale:4,hold:7,exhale:8,label:"4–7–8"},"5-5":{inhale:5,hold:0,exhale:5,label:"5–5"}},Q=["earth","sun","moon","venus","jupiter","saturn","mercury","mars"];let p=null,l=!1,h="4-4-6",q="earth",I=0;function te(){p!=null&&(cancelAnimationFrame(p),p=null),l=!1}function D(){let s="";for(let o=0;o<24;o++){const n=o*Math.PI*2/24,c=o%3===0?112:120,i=128;s+=`<line x1="${(150+Math.cos(n)*c).toFixed(1)}" y1="${(150+Math.sin(n)*c).toFixed(1)}" x2="${(150+Math.cos(n)*i).toFixed(1)}" y2="${(150+Math.sin(n)*i).toFixed(1)}" stroke="currentColor" stroke-opacity="${o%3===0?.72:.34}" stroke-width="${o%3===0?1.2:.7}"/>`}let r="";for(let o=0;o<8;o++){const n=o*Math.PI/4,c=o%2===0?64:18;r+=`${(150+Math.cos(n)*c).toFixed(1)},${(150+Math.sin(n)*c).toFixed(1)} `}return`<svg class="sanctuary-mandala-svg" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="color:var(--gold)">
    <defs>
      <linearGradient id="sancMoonGrad" x1="120" y1="120" x2="180" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#7c6bff"/>
        <stop offset="55%" stop-color="#c97bff"/>
        <stop offset="100%" stop-color="#f3d58d"/>
      </linearGradient>
      <radialGradient id="sancCoreGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#9e7bff" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#0d0c24" stop-opacity="0"/>
      </radialGradient>
      <mask id="sancMoonMask">
        <rect width="300" height="300" fill="#000"/>
        <circle cx="148" cy="150" r="21" fill="#fff"/>
        <circle cx="156" cy="143" r="17" fill="#000"/>
      </mask>
    </defs>
    <g class="sanctuary-spin">
      <circle cx="150" cy="150" r="134" fill="none" stroke="currentColor" stroke-opacity="0.38" stroke-width="0.9"/>
      <circle cx="150" cy="150" r="128" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="0.6"/>
      ${s}
      <polygon points="150,42 244,204 56,204" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="0.85"/>
      <polygon points="150,258 244,96 56,96" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="0.85"/>
      <polygon points="${r.trim()}" fill="none" stroke="currentColor" stroke-opacity="0.72" stroke-width="0.9"/>
    </g>
    <circle cx="150" cy="150" r="44" fill="url(#sancCoreGlow)"/>
    <circle cx="150" cy="150" r="34" fill="#141133" fill-opacity="0.88" stroke="url(#sancMoonGrad)" stroke-width="1.4"/>
    <ellipse cx="150" cy="150" rx="28" ry="10.5" transform="rotate(-24 150 150)" stroke="url(#sancMoonGrad)" stroke-opacity="0.65" stroke-width="0.9"/>
    <circle cx="148" cy="150" r="21" fill="#f7f8ff" mask="url(#sancMoonMask)"/>
    <path d="M159 130 L161.6 138.8 L170.5 141.4 L161.6 144 L159 152.8 L156.4 144 L147.5 141.4 L156.4 138.8 Z" fill="url(#sancMoonGrad)"/>
    <circle cx="131" cy="133" r="1.6" fill="#f3d58d"/>
  </svg>`}function g(s,r,o,n={}){const c=U(),i=n.audioEngine,L=!!o.sanctuaryZen,$=N(r.shownJd,r.targetLat,r.targetLon,o.primaryProfile?.tzOffset??0),Z=_(),w=r.shownParts,B=`${w.year}-${String(w.month).padStart(2,"0")}-${String(w.day).padStart(2,"0")}`,C=(Z.checkins||[]).find(e=>(!e.profileId||e.profileId===o.primaryProfile?.id)&&e.dateStr===B),b=j(C?.mood||"serene",$.currentHour.planetId,c);n.initialPattern&&f[n.initialPattern]?h=n.initialPattern:C&&!n.initialPlanet&&!l&&(h=b.breathPattern),n.initialPlanet&&F[n.initialPlanet]&&(q=n.initialPlanet,i?.setPlanetaryTone(q,!0));const m=i?.activePlanetTone||null,H=e=>e==="earth"?a("sancEarthOm"):R(e,V[e]?.name||e),S=m||b.planetId||"earth",z=O(S,c);s.innerHTML=`
    <div class="sanctuary-wrap">
      ${L?`<button type="button" class="ghost-btn sanctuary-zen-exit" id="sanc-exit-zen">${a("sancExitZen")}</button>`:""}

      <div class="reading-kicker">${a("sancKicker")} · ${$.currentHour.symbol} ${$.currentHour.name} (${$.currentHour.hz.toFixed(2)} Hz)</div>
      <div class="sanc-editorial-note">
        <span class="metric-label">${a("sancMoodTipLbl")} · ${a(`mood_${b.mood}`)}</span>
        <p>${b.reason}</p>
      </div>

      <div class="sanctuary-mandala-stage">
        <div class="sanctuary-breath-ring" id="sanc-ring"></div>
        ${D()}
      </div>

      <div>
        <div class="sanctuary-phase-label" id="sanc-phase">${l?a("sancInhale"):a("sancReady")}</div>
        <div class="sanctuary-phase-sub" id="sanc-timer">${f[h].label} · ${a("sancBreathSub")}</div>
      </div>

      <div class="sanctuary-controls">
        <div class="view-actions-inline" style="justify-content:center">
          <button type="button" class="primary-btn" id="sanc-breath-toggle">${l?a("sancPause"):a("sancStart")}</button>
          <div class="editorial-voice-seg" role="group" aria-label="Breathing rhythm">
            ${Object.values(f).map(e=>`
              <button type="button" class="editorial-voice-btn ${h===e.label.replace(/–/g,"-")?"active":""}" data-breath-pat="${e.label.replace(/–/g,"-")}">${e.label}</button>
            `).join("")}
          </div>
          <button type="button" class="ghost-btn ${L?"active":""}" id="sanc-zen-toggle">${L?a("sancExitZenShort"):a("sancZen")}</button>
        </div>

        <div class="sacred-divider" style="margin:8px 0 6px;width:100%">◇ ${a("sancCoustoHead")} ◇</div>

        <div class="sanc-cousto-grid">
          ${Q.map(e=>{const t=m===e,u=F[e],d=e==="earth"?"⊕":V[e]?.symbol||"☉",y=O(e,c);return`<button type="button" class="sanc-cousto-tile ${t?"active":""}" data-tone-id="${e}" aria-pressed="${t}">
              <span class="sanc-tile-top"><span>${d} ${H(e)}</span><strong>${u.toFixed(2)} Hz</strong></span>
              <span class="sanc-tile-qual">${y.quality}</span>
            </button>`}).join("")}
        </div>

        <div class="sanc-tone-caption">
          <div class="sanc-tone-caption-head">
            <span class="metric-label">${m?a("sancNowPlayingLbl"):a("sancTapToneHint")} · ${H(S)} (${(F[S]||136.1).toFixed(2)} Hz)</span>
            ${m?`<button type="button" class="ghost-btn danger-btn" id="sanc-tone-stop">${a("sancMute")}</button>`:""}
          </div>
          <p class="sanc-tone-res">${z.resonance}</p>
          <p class="sanc-tone-int">${z.intention}</p>
        </div>

        <div class="sanctuary-vol-row">
          <span>${a("sancVolume")}</span>
          <input type="range" id="sanc-vol" class="sanctuary-slider" min="0" max="1" step="0.02" value="${i?.volume??.34}" aria-label="${a("sancVolume")}" />
        </div>

        <div class="sacred-divider" style="margin:12px 0 6px;width:100%">◇ ${a("soundscapeHead")} ◇</div>
        <div class="sanc-soundscape-row" role="group" aria-label="${a("soundscapeHead")}">
          ${[{id:"rain",glyph:"⛆",key:"soundscape_rain"},{id:"hearth",glyph:"🜂",key:"soundscape_hearth"},{id:"temple",glyph:"◎",key:"soundscape_temple"}].map(e=>{const t=i?.activeSoundscape===e.id;return`<button type="button" class="ghost-btn sanc-sc-btn ${t?"active":""}" data-soundscape="${e.id}" aria-pressed="${t}">
              <span aria-hidden="true">${e.glyph}</span><span>${a(e.key)}</span>
            </button>`}).join("")}
        </div>
        <div class="sanctuary-vol-row">
          <span>${a("soundscapeVolLbl")}</span>
          <input type="range" id="sanc-sc-vol" class="sanctuary-slider" min="0" max="1" step="0.02" value="${i?.soundscapeVolume??.28}" aria-label="${a("soundscapeVolLbl")}" />
        </div>
      </div>
    </div>
  `;const x=s.querySelector("#sanc-ring"),A=s.querySelector("#sanc-phase"),E=s.querySelector("#sanc-timer"),G=e=>{if(!l||!x||!A||!document.body.contains(x)){p=null;return}const t=f[h]||f["4-4-6"],u=t.inhale+t.hold+t.exhale,d=(e-I)/1e3%u;let y=.76,k=.52,P=a("sancInhale"),M=1;if(d<t.inhale){const T=d/t.inhale,v=.5-.5*Math.cos(T*Math.PI);y=.72+v*.44,k=.42+v*.5,P=a("sancInhale"),M=Math.ceil(t.inhale-d)}else if(d<t.inhale+t.hold)y=1.16,k=.92,P=a("sancHold"),M=Math.ceil(t.inhale+t.hold-d);else{const T=(d-t.inhale-t.hold)/t.exhale,v=.5-.5*Math.cos(T*Math.PI);y=1.16-v*.44,k=.92-v*.5,P=a("sancExhale"),M=Math.ceil(u-d)}x.style.transform=`scale(${y.toFixed(3)})`,x.style.opacity=k.toFixed(2),A.textContent=P,E&&(E.textContent=`${t.label} · ${M} s`),p=requestAnimationFrame(G)};l&&(p!=null&&cancelAnimationFrame(p),p=requestAnimationFrame(G)),s.querySelector("#sanc-breath-toggle")?.addEventListener("click",()=>{l=!l,l&&(I=performance.now()),g(s,r,o,{...n,initialPlanet:null})}),s.querySelectorAll("[data-breath-pat]").forEach(e=>{e.addEventListener("click",()=>{h=e.dataset.breathPat,l&&(I=performance.now()),g(s,r,o,{...n,initialPlanet:null})})}),s.querySelector("#sanc-zen-toggle")?.addEventListener("click",()=>{n.onToggleZen?.()}),s.querySelector("#sanc-exit-zen")?.addEventListener("click",()=>{n.onToggleZen?.(!1)}),s.querySelectorAll("[data-tone-id]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.toneId,u=i?.activePlanetTone!==t;q=t,i?.setPlanetaryTone(t,u),g(s,r,o,{...n,initialPlanet:null})})}),s.querySelector("#sanc-tone-stop")?.addEventListener("click",()=>{i?.stopPlanetaryTone(),g(s,r,o,{...n,initialPlanet:null})}),s.querySelector("#sanc-vol")?.addEventListener("input",e=>{i?.setVolume(e.target.value)}),s.querySelectorAll("[data-soundscape]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.soundscape,u=i?.activeSoundscape!==t;i?.setSoundscape?.(t,u),g(s,r,o,{...n,initialPlanet:null})})}),s.querySelector("#sanc-sc-vol")?.addEventListener("input",e=>{i?.setSoundscapeVolume?.(Number(e.target.value))})}export{te as cleanupSanctuary,g as renderSanctuaryView};
