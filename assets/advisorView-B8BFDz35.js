import{b as O,a as J}from"./oracle-advisor-BHWjLEfl.js";import{c as j}from"./human-design-DL3ZS8Bc.js";import{c as D,a as H}from"./predictive-pro-DKWNOyLl.js";import{n as A,o as K,p as P}from"./studio-pro-Dpmk3z9s.js";import{r as M}from"./index-DRoE0AvV.js";import{A as a}from"./grimoire-lore-Pr7jbL18.js";import"./synastry-pro-BoB6na4D.js";const C="cosmotheca_advisor_thread_v1";function s(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function f(){try{const t=localStorage.getItem(C),o=t?JSON.parse(t):[];return Array.isArray(o)?o.slice(-30):[]}catch{return[]}}function $(t){try{localStorage.setItem(C,JSON.stringify(t.slice(-30)))}catch{}}let p=!1,h=!1;function l(t,o,d,r={}){const u=d.lang||"es",y=d.primaryProfile,m=o?.shownJd??d.shownJd,x=j(y.jd,u),T=D(y,m,{lang:u,houseSystem:d.houseSystem}),q=H(y,m,d.houseSystem,u),B=M()[0]||null,S={snapshot:o,profile:y,hd:x,forecast:T,progressed:q,latestOracleDraw:B,lang:u},n=O(S),k=f(),b=A(),L=[a("advChipLove"),a("advChipCareer"),a("advChipMoney"),a("advChipTiming"),a("advChipPurpose"),a("advChipShadow")];t.innerHTML=`
    <div class="view-head-row">
      <div>
        <h2 class="reading-headline" style="margin:0">${a("advTitle")}</h2>
        <p class="trad-sub" style="margin:4px 0 0">${a("advSub")}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="ghost-btn" id="adv-toggle-byok">⚙ ${b?a("advByokOn"):a("advByokBtn")}</button>
        <button type="button" class="ghost-btn" id="adv-clear-chat">↺ ${a("advClearBtn")}</button>
      </div>
    </div>

    <section class="adv-context-strip ornate-plate">
      <span class="hd-pill is-gold">☉ ${s(n.sunSign)}</span>
      <span class="hd-pill">☽ ${s(n.moonSign)}</span>
      <span class="hd-pill">AC ${s(n.ascSign)}</span>
      <span class="hd-pill is-gold">◈ ${s(n.hdType)}</span>
      <span class="hd-pill">☽→ ${s(n.progMoon)}</span>
      <span class="hd-pill">${a("fcPeakWealth")}: ${s(n.peakWealth)}</span>
    </section>

    ${h?`
      <section class="trad-card adv-byok-box">
        <div class="insp-title"><span>${a("advByokHead")}</span><span class="trad-sub">${a("advOfflineSafe")}</span></div>
        <p class="trad-sub" style="margin-bottom:8px">${a("advByokDesc")}</p>
        <div class="adv-byok-row">
          <input type="password" id="adv-byok-input" class="compact-input" value="${s(b)}" placeholder="AIza..." autocomplete="off" />
          <button type="button" class="primary-btn" id="adv-byok-save">${a("saveBtn")}</button>
          ${b?'<button type="button" class="ghost-btn" id="adv-byok-clear">✕</button>':""}
        </div>
      </section>
    `:""}

    <div class="adv-chips-row">
      ${L.map(e=>`<button type="button" class="ghost-btn adv-chip-btn" data-adv-q="${s(e)}">${s(e)}</button>`).join("")}
    </div>

    <section class="trad-card adv-thread" id="adv-thread">
      ${k.length===0?`
        <div class="adv-empty">
          <div class="adv-empty-glyph" aria-hidden="true">✦</div>
          <p class="reading-copy">${a("advEmptyCopy")}</p>
        </div>
      `:k.map((e,i)=>`
        <article class="adv-msg ${e.role==="user"?"is-user":"is-assistant"}">
          ${e.role==="user"?`<div class="adv-bubble">${s(e.text)}</div>`:`
              <div class="adv-bubble">
                <div class="adv-msg-head">
                  <strong>${s(e.headline||a("advTitle"))}</strong>
                  <span class="trad-sub">${e.source==="gemini-byok"?"Gemini BYOK":a("advSourceOffline")}</span>
                </div>
                <p class="reading-copy" style="margin:6px 0">${s(e.text)}</p>
                ${Array.isArray(e.evidenceChips)&&e.evidenceChips.length?`
                  <div class="hd-chip-row" style="margin:6px 0">${e.evidenceChips.map(c=>`<span class="hd-pill">${s(c)}</span>`).join("")}</div>
                `:""}
                ${Array.isArray(e.actionSteps)&&e.actionSteps.length?`
                  <ul class="adv-steps">${e.actionSteps.map(c=>`<li>${s(c)}</li>`).join("")}</ul>
                `:""}
                <div class="adv-msg-actions">
                  <button type="button" class="ghost-btn" data-adv-save="${i}">✎ ${a("saveToJournalBtn")}</button>
                </div>
              </div>
            `}
        </article>
      `).join("")}
      ${p?`<div class="adv-msg is-assistant"><div class="adv-bubble trad-sub">✦ ${a("advThinking")}</div></div>`:""}
    </section>

    <form id="adv-form" class="adv-composer">
      <input type="text" id="adv-input" class="compact-input" placeholder="${a("advPlaceholder")}" required autocomplete="off" />
      <button type="submit" class="primary-btn" ${p?"disabled":""}>${a("advSendBtn")}</button>
    </form>
  `;async function w(e){const i=String(e||"").trim();if(!i||p)return;const c=[...f(),{role:"user",text:i,ts:Date.now()}];$(c),p=!0,l(t,o,d,r);const v=await J(i,S,A());$([...c,{role:"assistant",headline:v.headline,text:v.answer,evidenceChips:v.evidenceChips,actionSteps:v.actionSteps,source:v.source,ts:Date.now()}]),p=!1,l(t,o,d,r);const g=t.querySelector("#adv-thread");g&&(g.scrollTop=g.scrollHeight)}t.querySelector("#adv-form")?.addEventListener("submit",e=>{e.preventDefault();const i=t.querySelector("#adv-input")?.value||"";w(i)}),t.querySelectorAll("[data-adv-q]").forEach(e=>{e.addEventListener("click",()=>w(e.dataset.advQ))}),t.querySelectorAll("[data-adv-save]").forEach(e=>{e.addEventListener("click",()=>{const i=f()[Number(e.dataset.advSave)];i&&r.onSaveToJournal?.({title:i.headline||a("advTitle"),tag:a("advTitle"),body:[i.text,...i.actionSteps||[]].join(`

`)})})}),t.querySelector("#adv-toggle-byok")?.addEventListener("click",()=>{h=!h,l(t,o,d,r)}),t.querySelector("#adv-byok-save")?.addEventListener("click",()=>{const e=t.querySelector("#adv-byok-input")?.value||"";K(e),h=!1,l(t,o,d,r)}),t.querySelector("#adv-byok-clear")?.addEventListener("click",()=>{P(),l(t,o,d,r)}),t.querySelector("#adv-clear-chat")?.addEventListener("click",()=>{$([]),l(t,o,d,r)})}export{l as renderAdvisorView};
