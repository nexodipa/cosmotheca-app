import{l as f,G as S}from"./index-DRoE0AvV.js";import{a0 as C,$ as L,A as e,aj as w,y as x,g as N}from"./grimoire-lore-Pr7jbL18.js";import{e as j,b as H}from"./esoteric-atlas-BKdPD2fs.js";import"./synastry-pro-BoB6na4D.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";function J(n,s,m,d={}){const g=N(),p=f(),i=S(s,m.primaryProfile,p),$=C(p.traditionPath||"eclectic",g),h=L(s.astronomy.lunar.diff_deg,34),b=(i.domains||[]).map(a=>{const l=Array.from({length:5},(c,v)=>`<span class="domain-dot ${v<a.tier?"on":""}" aria-hidden="true"></span>`).join("");return`
      <article class="editorial-domain-card" data-domain="${a.id}">
        <header class="editorial-domain-head">
          <div class="editorial-domain-title-wrap">
            <span class="editorial-domain-sym" aria-hidden="true">${a.symbol}</span>
            <span class="metric-label">${a.title}</span>
          </div>
          <div class="domain-meter" aria-label="${a.title}: ${a.score}%">
            <strong>${a.score}%</strong>
            <span class="domain-dots">${l}</span>
          </div>
        </header>
        <h4 class="reading-card-title">${a.headline}</h4>
        <p class="reading-copy editorial-prose">${a.reading}</p>
        <dl class="domain-cues">
          <div><dt>✓ ${e("readingFavorLbl")}</dt><dd>${a.doCue}</dd></div>
          <div><dt>✕ ${e("readingAvoidLbl")}</dt><dd>${a.avoidCue}</dd></div>
        </dl>
      </article>
    `}).join(""),u=a=>`
    <p class="reading-copy editorial-prose">${a.text}</p>
    ${a.depth?`<p class="reading-copy editorial-depth">${a.depth}</p>`:""}
    ${a.light?`
      <div class="editorial-polarity">
        <span><strong>${e("readingLightLbl")}:</strong> ${a.light}</span>
        <span><strong>${e("readingShadowLbl")}:</strong> ${a.shadow}</span>
      </div>
    `:""}
    ${a.dailyKey?`<p class="editorial-daily-key"><strong>${e("readingDailyKeyLbl")}:</strong> ${a.dailyKey}</p>`:""}
  `;n.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${e("readingTitle")}</h2>
        <p>${e("readingSub",{name:m.primaryProfile.name,city:m.primaryProfile.cityName})}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="primary-btn" id="reading-share-card">${e("readingShareCard")}</button>
        <button type="button" class="ghost-btn" id="reading-dossier">${e("dossierBtn")}</button>
        <button type="button" class="ghost-btn" id="reading-journal">${e("readingJournal")}</button>
        <button type="button" class="ghost-btn" id="reading-tunnel">${e("readingTunnel")}</button>
      </div>
    </div>

    <div class="oracle-personal-bar" style="--school-accent:${$.accent}">
      <div class="oracle-personal-meta">
        <span class="grim-ritual-trad-badge" style="--badge-accent:${$.accent}">${$.icon} ${$.shortName}</span>
        <span class="trad-sub">${e("vaultFocusLbl")}: <strong>${e(`altarFocus_${p.focus}`)}</strong> · ${e(`voice_${p.voice}`)}</span>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="ghost-btn" id="reading-open-altar">✧ ${e("mobAltar")}</button>
        <button type="button" class="ghost-btn" id="reading-open-grimoire">☾ ${e("mobGrimoire")}</button>
        <button type="button" class="ghost-btn" id="reading-open-oracle">◈ ${e("mobOracle")}</button>
      </div>
    </div>

    <section class="reading-hero">
      <div class="reading-hero-moon">${h}</div>
      <div class="reading-hero-copy">
        <div class="reading-kicker">${i.phaseName} · ${s.shownParts.year}-${String(s.shownParts.month).padStart(2,"0")}-${String(s.shownParts.day).padStart(2,"0")}</div>
        <h3 class="reading-headline">${i.headline}</h3>
        <div class="reading-brief-grid">
          ${i.todayBrief.map(a=>`
            <article class="reading-brief-item">
              <div class="reading-brief-kicker">${a.kicker}</div>
              <div class="reading-brief-title">${a.title}</div>
              <p class="reading-brief-body">${a.body}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="reading-section">
      <div class="sacred-divider">◇ ${e("readingDomainsHead")} ◇</div>
      <div class="editorial-domains-grid">${b}</div>
    </section>

    <section class="reading-section">
      <div class="sacred-divider">◇ ${e("readingNatalHead")} ◇</div>
      <div class="dash-grid reading-big3-grid">
        <article class="trad-card">
          <div class="metric-label">${e("readingSunNatal")} · ${i.natalCore.sun.degree}</div>
          <h4 class="reading-card-title" style="color:var(--gold)">☉ ${i.natalCore.sun.title}</h4>
          ${u(i.natalCore.sun)}
        </article>
        <article class="trad-card">
          <div class="metric-label">${e("readingMoonNatal")} · ${i.natalCore.moon.degree}</div>
          <h4 class="reading-card-title">☽ ${i.natalCore.moon.title}</h4>
          ${u(i.natalCore.moon)}
        </article>
        <article class="trad-card">
          <div class="metric-label">${e("readingAscNatal")} · ${i.natalCore.asc.degree}</div>
          <h4 class="reading-card-title">ASC · ${i.natalCore.asc.title}</h4>
          ${u(i.natalCore.asc)}
        </article>
        <article class="trad-card">
          <div class="metric-label">${e("readingProfection")}</div>
          <h4 class="reading-card-title" style="color:var(--gold)">${i.natalCore.profection.title} · ${i.natalCore.profection.lord}</h4>
          <p class="reading-copy editorial-prose">${i.natalCore.profection.text}</p>
        </article>
      </div>
    </section>

    <section class="reading-section">
      <div class="sacred-divider">◇ ${e("readingAtlasHead")} ◇</div>
      ${(()=>{const a=s.natalBodies||s.bodies||[],l=s.birthJd??s.shownJd,c=j(a,s.houses,g),v=H(a,s.houses,l,g,1.6),y=w(s.western,g),r=t=>String(t??"").replace(/[<>&"]/g,o=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[o]);return`
          <div class="dash-grid reading-atlas-grid">
            ${[c.sun?{lbl:e("codexDecanSun"),d:c.sun}:null,c.moon?{lbl:e("codexDecanMoon"),d:c.moon}:null,c.asc?{lbl:e("codexDecanAsc"),d:c.asc}:null].filter(Boolean).map(({lbl:t,d:o})=>`
              <article class="trad-card reading-decan-card">
                <span class="metric-label">${r(t)}</span>
                <h4 class="reading-card-title" style="color:var(--gold)">${o.signGlyph} ${r(o.spanLabel)}</h4>
                <div class="trad-sub">${r(o.rulerGlyph)} ${r(o.rulerName)} · <strong>${r(o.tarotCard)}</strong></div>
                <p class="reading-copy" style="font-size:12px;margin-top:4px">${r(o.theme)}</p>
              </article>
            `).join("")}
          </div>
          <div class="ornate-plate reading-atlas-strip" style="margin-top:12px">
            <div class="metric-label" style="margin-bottom:6px">★ ${r(e("readingStarHitsHead"))} (≤ 1.6°)</div>
            <div class="wheel-chip-row">
              ${v.length?v.map(t=>`<span class="grim-ideal-pill">★ ${r(t.pointGlyph)} ${r(t.pointName)} ☌ ${r(t.starName)} (${t.orb.toFixed(2)}°)</span>`).join(""):`<span class="trad-sub">${r(e("codexStarsNoHits"))}</span>`}
            </div>
            <div class="metric-label" style="margin:12px 0 6px">⊗ ${r(e("readingLotsSummaryHead"))}</div>
            <div class="wheel-chip-row">
              ${y.map(t=>`<span class="wheel-decan-chip">${r(t.symbol)} <strong>${r(t.name)}</strong> · ${r(x(t.lonDeg).text)} (H${t.house})</span>`).join("")}
            </div>
          </div>
        `})()}
    </section>

    <section class="reading-section">
      <div class="sacred-divider">◇ ${e("readingSixHead")} ◇</div>
      <div class="dash-grid">
        ${i.sixTraditions.map(a=>`
          <article class="trad-card">
            <div class="trad-card-head">
              <div>
                <h4 class="reading-card-title" style="color:var(--gold)">${a.label}</h4>
                <div class="trad-sub">${a.tag}</div>
              </div>
            </div>
            <p class="reading-copy editorial-prose">${a.summary}</p>
            ${a.culturalNote?`<p class="editorial-trad-note">${a.culturalNote}</p>`:""}
            <button type="button" class="ghost-btn" data-open-trad="${a.id}">${e("readingExplore")}</button>
          </article>
        `).join("")}
      </div>
    </section>
  `,n.querySelector("#reading-share-card")?.addEventListener("click",()=>d.onOpenCard?.()),n.querySelector("#reading-dossier")?.addEventListener("click",()=>d.onExportDossier?.()),n.querySelector("#reading-journal")?.addEventListener("click",()=>d.onOpenJournal?.()),n.querySelector("#reading-tunnel")?.addEventListener("click",()=>d.onJumpView?.("year_tunnel")),n.querySelector("#reading-open-altar")?.addEventListener("click",()=>d.onOpenAltar?.()),n.querySelector("#reading-open-grimoire")?.addEventListener("click",()=>d.onOpenGrimoire?.()),n.querySelector("#reading-open-oracle")?.addEventListener("click",()=>d.onOpenOracle?.()),n.querySelectorAll("[data-open-trad]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.openTrad;l==="iau"?d.onJumpView?.("sky_sphere"):l==="western"?d.onJumpView?.("wheel"):d.onOpenTradition?.(l)})})}export{J as renderReadingView};
