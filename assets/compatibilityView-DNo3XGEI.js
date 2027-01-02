import{g as q,h as O,f as N,r as G,a as W}from"./synastry-pro-BoB6na4D.js";import{b as j,d as z}from"./cosmicPlanner-DEDs7JLn.js";import{s as A}from"./index-DRoE0AvV.js";import{A as e,t as g,C as H,g as B}from"./grimoire-lore-Pr7jbL18.js";import"./personalAltar-BpeAhurO.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";let h="overview";function s(a){return String(a??"").replace(/[<>&"]/g,l=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[l])}const $={es:{dims:["Occidental · Sinastría","China · BaZi & Wǔxíng","Védica · Tara Bala","Maya · Tzolkin"],swap:"Intercambiar A y B",scoreAria:"Afinidad {s} de 100"},en:{dims:["Western · Synastry","Chinese · BaZi & Wǔxíng","Vedic · Tara Bala","Maya · Tzolkin"],swap:"Swap A and B",scoreAria:"Affinity {s} out of 100"},ru:{dims:["Западная · Синастрия","Китай · Бацзы и У-Син","Ведическая · Тара Бала","Майя · Цолькин"],swap:"Поменять A и B",scoreAria:"Совместимость {s} из 100"},de:{dims:["Westlich · Synastrie","China · BaZi & Wǔxíng","Vedisch · Tara Bala","Maya · Tzolkin"],swap:"A und B tauschen",scoreAria:"Affinität {s} von 100"},fr:{dims:["Occidentale · Synastrie","Chine · BaZi & Wǔxíng","Védique · Tara Bala","Maya · Tzolkin"],swap:"Inverser A et B",scoreAria:"Affinité {s} sur 100"},"zh-TW":{dims:["西洋 · 合盤相位","中華 · 八字與五行","吠陀 · 星宿 Tara Bala","馬雅 · 卓爾金曆"],swap:"互換 A 與 B",scoreAria:"契合度 {s}／100"}};function J(a,l){const c=$[B()]||$.es,o=46,p=2*Math.PI*o,m=p*(1-a/100),y=l?"rgba(91,70,232,0.12)":"rgba(160,150,255,0.18)",r=l?"#5641e5":"#6f5bff",i=l?"#9e4be0":"#c97bff",d=l?"#161534":"#f7f8ff",b=l?"#68648f":"#9594bb";return`
    <svg viewBox="0 0 120 120" width="116" height="116" aria-label="${c.scoreAria.replace("{s}",a)}">
      <defs>
        <linearGradient id="nebulaScoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${r}"/>
          <stop offset="100%" stop-color="${i}"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="${o}" fill="none" stroke="${y}" stroke-width="6.5"/>
      <circle cx="60" cy="60" r="${o}" fill="none" stroke="url(#nebulaScoreGrad)" stroke-width="6.5"
        stroke-linecap="round"
        stroke-dasharray="${p.toFixed(1)}" stroke-dashoffset="${m.toFixed(1)}"
        transform="rotate(-90 60 60)"/>
      <text x="60" y="57" text-anchor="middle" fill="${d}" font-family="Inter, system-ui, sans-serif" font-size="26" font-weight="600">${a}</text>
      <text x="60" y="76" text-anchor="middle" fill="${b}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="10">/ 100</text>
    </svg>
  `}function D(a,l,c,o={}){const p=B(),m=$[p]||$.es,y=c.theme==="ivory",r=c.primaryProfile,i=c.secondaryProfile,d=q(r,i,c.houseSystem,c.ayanamshaMode),b=O(r,i,c.houseSystem,p,c.ayanamshaMode),w=l?.shownJd??c.shownJd,v=j(i,w,p),x=z(r,i,w,30,p),S=t=>c.profiles.map(n=>`<option value="${n.id}" ${n.id===t?"selected":""}>${s(n.name)} (${s(n.dateStr)})</option>`).join(""),k=y?"#5641e5":"#8c7bff",T=y?"#9e4be0":"#c97bff",P=y?"#3d7ee0":"#6fb8ff",C=y?"#279475":"#6be2c2",L=[{name:m.dims[0],accent:k,...d.western},{name:m.dims[1],accent:T,...d.chinese},{name:m.dims[2],accent:P,...d.vedic},{name:m.dims[3],accent:C,...d.maya}],M=N(b,p);a.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${e("compatTitle")}</h2>
        <p>${e("compatSub")}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="ghost-btn" id="compat-love-oracle">◈ ${e("compatLoveOracleBtn")}</button>
        <button type="button" class="ghost-btn" id="compat-new-prof">${e("compatNewProf")}</button>
        <button type="button" class="ghost-btn" id="compat-export-card">${e("oracleExportCard")}</button>
        <button type="button" class="ghost-btn" id="compat-open-pdf">⬇ ${e("compatPdfProBtn")}</button>
        <button type="button" class="primary-btn" id="compat-open-biwheel">${e("compatOpenBiwheel")}</button>
      </div>
    </div>

    ${c.profiles.length<2?`
      <section class="ornate-plate compat-empty-card" style="margin-bottom:14px">
        <div>
          <h4 class="reading-card-title" style="color:var(--gold)">${e("compatNeedSecondTitle")}</h4>
          <p class="reading-copy" style="margin-top:4px">${e("compatNeedSecondBody")}</p>
        </div>
        <button type="button" class="primary-btn" id="compat-need-add">${e("compatNeedSecondBtn")}</button>
      </section>
    `:""}

    <section class="compat-selectors">
      <label class="field">
        <span>${e("compatProfA")}</span>
        <select id="compat-select-a" class="compact-select">${S(r.id)}</select>
      </label>
      <button type="button" class="icon-btn compat-swap-btn" id="compat-swap" title="${m.swap}" aria-label="${m.swap}">⇄</button>
      <label class="field">
        <span>${e("compatProfB")}</span>
        <select id="compat-select-b" class="compact-select">${S(i.id)}</select>
      </label>
    </section>

    <div class="editorial-tabs scrollable-tabs" role="tablist" style="margin:12px 0 16px">
      <button type="button" class="editorial-tab ${h==="overview"?"active":""}" data-syn-tab="overview">⚭ ${e("synTabOverview")}</button>
      <button type="button" class="editorial-tab ${h==="biwheel"?"active":""}" data-syn-tab="biwheel">◎ ${e("synTabBiwheel")}</button>
      <button type="button" class="editorial-tab ${h==="composite"?"active":""}" data-syn-tab="composite">✦ ${e("synTabComposite")}</button>
    </div>

    ${h==="biwheel"?`
      <section class="trad-card syn-wheel-card">
        <div class="insp-title">
          <span>${e("synBiwheelTitle")}</span>
          <span class="trad-sub">${s(r.name)} ↔ ${s(i.name)}</span>
        </div>
        <div class="syn-wheel-wrap">${G(b,{theme:c.theme,lang:p})}</div>
      </section>
    `:h==="composite"?`
      <div class="syn-comp-grid">
        <section class="trad-card syn-wheel-card">
          <div class="insp-title">
            <span>${e("synCompositeTitle")}</span>
            <span class="trad-sub">${s(r.name)} + ${s(i.name)}</span>
          </div>
          <div class="syn-wheel-wrap is-comp">${W(b,{theme:c.theme})}</div>
        </section>
        <section class="trad-card">
          <div class="insp-title"><span>${e("synCompositePlacements")}</span><span class="trad-sub">Midpoint</span></div>
          <div class="table-wrapper" style="max-block-size:none">
            <table class="ephem-table">
              <thead><tr><th>${e("colBody")}</th><th>${e("colSign")}</th><th>${e("colDeg")}</th><th>${e("colHouse")}</th></tr></thead>
              <tbody>
                ${M.map(t=>`
                  <tr>
                    <th scope="row">${t.symbol} ${g(t.id,t.id)}</th>
                    <td data-label="${e("colSign")}">${s(t.signName)}</td>
                    <td data-label="${e("colDeg")}">${t.degLabel}</td>
                    <td data-label="${e("colHouse")}">${t.house}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `:`
      <section class="ornate-plate compat-hero">
        <div>${J(d.totalScore,y)}</div>
        <div style="min-width:0">
          <div class="reading-kicker">${e("compatCombined")}</div>
          <h3 class="reading-headline">${d.label}</h3>
          <p class="reading-copy" style="margin-top:6px">${d.narrative}</p>
        </div>
      </section>

      <section class="trad-card" style="margin-bottom:16px">
        <div class="insp-title"><span>${e("synFourPillarsHead")}</span><span class="trad-sub">${b.totalPro}%</span></div>
        <div class="syn-pillars-grid">
          ${b.pillars.map(t=>`
            <article class="syn-pillar-item">
              <div class="trad-card-head">
                <strong style="color:${t.color}">${s(t.name)}</strong>
                <span class="compat-score-pill" style="color:${t.color}">${t.score}%</span>
              </div>
              <div class="compat-bar-track"><div class="compat-bar-fill" style="width:${t.score}%;background:${t.color}"></div></div>
              <p class="trad-sub">${s(t.desc)}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="ornate-plate partner-sky-card" style="margin-bottom:16px">
        <div class="insp-title">
          <span>${e("compatPartnerSkyHead",{name:i.name})}</span>
          <span class="trad-sub">${s(v.leadTransit||"✦")}</span>
        </div>
        <p class="reading-copy" style="margin:4px 0 8px">${s(v.summary)}</p>
        <blockquote class="partner-kind-quote">“${s(v.kindMessage)}”</blockquote>
        <div class="view-actions-inline" style="margin-top:8px">
          <button type="button" class="primary-btn" id="compat-copy-kind">✦ ${e("compatCopyMsg")}</button>
        </div>
      </section>

      <section class="trad-card" style="margin-bottom:16px">
        <div class="insp-title">
          <span>${e("compatSharedGoldenHead")}</span>
          <span class="trad-sub">${e("compatSharedGoldenSub")}</span>
        </div>
        <div class="shared-golden-strip">
          ${x.map((t,n)=>`
            <div class="shared-golden-card">
              <button type="button" class="shared-golden-main" data-shared-jd="${t.jd}">
                <div class="shared-golden-head">
                  <span class="shared-golden-date">${s(t.dayLabel)}</span>
                  <span class="shared-golden-score">${t.score}%</span>
                </div>
                <div class="shared-golden-moon">${s(t.moonSignSymbol)} ${s(t.moonSignName)}</div>
                <div class="trad-sub">${s(t.reason)}</div>
              </button>
              <button type="button" class="ghost-btn shared-golden-add" data-shared-plan="${n}">+ ${e("compatAddGoldenBtn")}</button>
            </div>
          `).join("")}
        </div>
      </section>

      <div class="dash-grid">
        ${L.map(t=>`
          <article class="trad-card">
            <div class="trad-card-head">
              <div>
                <h4 class="reading-card-title" style="color:${t.accent}">${t.name}</h4>
                <div class="trad-sub">${t.tag}</div>
              </div>
              <span class="compat-score-pill" style="color:${t.accent}">${t.score}%</span>
            </div>
            <div class="compat-bar-track">
              <div class="compat-bar-fill" style="width:${t.score}%;background:${t.accent}"></div>
            </div>
            <p class="reading-copy">${t.detail}</p>
          </article>
        `).join("")}
      </div>

      <section class="trad-card" style="margin-top:16px">
        <div class="insp-title"><span>${e("compatCrossTitle")}</span><span class="trad-sub">${s(r.name)} ↔ ${s(i.name)}</span></div>
        <div class="table-wrapper" style="max-block-size:none">
          <table class="ephem-table">
            <thead>
              <tr><th>${e("compatProfA")}</th><th>${e("compatAspect")}</th><th>${e("compatProfB")}</th><th>${e("compatOrb")}</th><th>${e("compatStrength")}</th></tr>
            </thead>
            <tbody>
              ${d.topAspects.map(t=>`
                <tr>
                  <th scope="row">${t.aSymbol} ${g(t.a,t.aName)}</th>
                  <td data-label="${e("compatAspect")}" style="color:${t.soft?"var(--gold)":"var(--coral)"}">${t.symbol} ${H(t.name)}</td>
                  <td data-label="${e("compatProfB")}">${t.bSymbol} ${g(t.b,t.bName)}</td>
                  <td data-label="${e("compatOrb")}">${t.orb.toFixed(2)}°</td>
                  <td data-label="${e("compatStrength")}">${Math.round(t.strength*100)}%</td>
                </tr>
              `).join("")||`<tr><td colspan="5">${e("compatNoAspects")}</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    `}
  `,a.querySelectorAll("[data-syn-tab]").forEach(t=>{t.addEventListener("click",()=>{h=t.dataset.synTab,D(a,l,c,o)})});const u=a.querySelector("#compat-select-a"),f=a.querySelector("#compat-select-b");u?.addEventListener("change",()=>o.onChangePair?.(u.value,f.value)),f?.addEventListener("change",()=>o.onChangePair?.(u.value,f.value)),a.querySelector("#compat-swap")?.addEventListener("click",()=>o.onChangePair?.(i.id,r.id)),a.querySelector("#compat-love-oracle")?.addEventListener("click",()=>o.onOpenOracleLove?.(r,i)),a.querySelector("#compat-new-prof")?.addEventListener("click",()=>o.onAddProfile?.()),a.querySelector("#compat-need-add")?.addEventListener("click",()=>o.onAddProfile?.()),a.querySelector("#compat-open-biwheel")?.addEventListener("click",()=>o.onOpenSynastryWheel?.()),a.querySelector("#compat-open-pdf")?.addEventListener("click",()=>o.onOpenStudioReport?.("synastry")),a.querySelector("#compat-export-card")?.addEventListener("click",()=>{o.onExportSynastryCard?.({...d,pillars:b.pillars},r,i)}),a.querySelector("#compat-copy-kind")?.addEventListener("click",async()=>{const t=v.kindMessage;try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(t);else{const n=document.createElement("textarea");n.value=t,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select(),document.execCommand("copy"),n.remove()}A(e("compatCopiedToast"))}catch{A(e("compatCopiedToast"))}}),a.querySelectorAll("[data-shared-jd]").forEach(t=>{t.addEventListener("click",()=>{o.onJumpToDate?.(Number(t.dataset.sharedJd))})}),a.querySelectorAll("[data-shared-plan]").forEach(t=>{t.addEventListener("click",()=>{const n=x[Number(t.dataset.sharedPlan)];n&&o.onAddSharedGoldenToPlanner?.(n,r,i)})})}export{D as renderCompatibilityView};
