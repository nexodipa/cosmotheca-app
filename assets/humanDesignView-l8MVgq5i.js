import{c as x,g as L,r as G,a as j}from"./human-design-DL3ZS8Bc.js";import{A as a,t as A}from"./grimoire-lore-Pr7jbL18.js";function t(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let u="bodygraph",c=null,g=null,f="";function b(n,v,l,o={}){const p=l.lang||"es",k=l.theme||"noir",$=l.primaryProfile,s=x($.jd,p);c&&!s.centersMeta.some(e=>e.id===c)&&(c=null);function C(e,d){return e.map(i=>{const m=i.id==="earth"?a("hdEarth"):A(i.id,i.id,p);return`
        <div class="hd-gate-row ${d?"is-design":"is-personality"}">
          <span class="hd-gate-sym" aria-hidden="true">${i.symbol}</span>
          <span class="hd-gate-name">${t(m)}</span>
          <strong class="hd-gate-val">${i.label}</strong>
        </div>
      `}).join("")}function q(){if(g){const d=s.activeChannels.find(i=>i.id===g);if(d)return`
          <div class="hd-inspector-card ornate-plate">
            <div class="reading-kicker">${a("hdChannel")} ${d.id}</div>
            <h4 class="reading-headline" style="font-size:1.15rem">${t(d.localizedName)}</h4>
            <p class="reading-copy">${a("hdChannelGates",{g1:d.g1,g2:d.g2})}</p>
            <div class="hd-chip-row">
              <span class="hd-pill is-gold">${t(s.centersMeta.find(i=>i.id===d.a)?.localizedName||d.a)}</span>
              <span class="hd-pill is-gold">↔</span>
              <span class="hd-pill is-gold">${t(s.centersMeta.find(i=>i.id===d.b)?.localizedName||d.b)}</span>
            </div>
          </div>
        `}const e=s.centersMeta.find(d=>d.id===c)||s.centersMeta.find(d=>d.defined)||s.centersMeta[0];return`
      <div class="hd-inspector-card ornate-plate">
        <div class="reading-kicker">${e.defined?a("hdDefined"):a("hdOpen")}</div>
        <h4 class="reading-headline" style="font-size:1.15rem">${t(e.localizedName)}</h4>
        <p class="reading-copy">${t(e.tip)}</p>
        <div class="hd-chip-row">
          ${e.activeGates.length?e.activeGates.map(d=>`<span class="hd-pill mode-${d.mode}">${a("hdGate")} ${d.gate}</span>`).join(""):`<span class="trad-sub">${a("hdNoActiveGates")}</span>`}
        </div>
      </div>
    `}function y(e,d,i){const m={lifesWork:a("gkLifesWork"),evolution:a("gkEvolution"),radiance:a("gkRadiance"),purpose:a("gkPurpose"),attraction:a("gkAttraction"),iq:a("gkIQ"),eq:a("gkEQ"),sq:a("gkSQ"),core:a("gkCore"),vocation:a("gkVocation"),culture:a("gkCulture"),brand:a("gkBrand"),pearl:a("gkPearl")};return`
      <section class="trad-card gk-seq-card">
        <div class="insp-title">
          <span style="color:${d}">${t(e)}</span>
          <span class="trad-sub">${i.length}</span>
        </div>
        <div class="gk-sphere-grid">
          ${i.map(r=>`
            <article class="gk-sphere-item">
              <div class="gk-sphere-head">
                <span class="gk-sphere-role">${t(m[r.key]||r.key)}</span>
                <strong class="gk-sphere-num" style="color:${d}">${r.planetSymbol} ${r.label}</strong>
              </div>
              <div class="gk-triad">
                <span class="gk-shadow">${a("gkShadow")}: ${t(r.shadow)}</span>
                <span class="gk-gift">${a("gkGift")}: <strong>${t(r.gift)}</strong></span>
                <span class="gk-siddhi">${a("gkSiddhi")}: ${t(r.siddhi)}</span>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `}const S=L(p),h=f.trim().toLowerCase(),w=h?S.filter(e=>String(e.num)===h||e.shadow.toLowerCase().includes(h)||e.gift.toLowerCase().includes(h)||e.siddhi.toLowerCase().includes(h)):S.filter(e=>s.allGates.includes(e.num));n.innerHTML=`
    <div class="view-head-row">
      <div>
        <h2 class="reading-headline" style="margin:0">${a("hdTitle")}</h2>
        <p class="trad-sub" style="margin:4px 0 0">${t($.name)} · ${a("hdDesignDateLabel")}: ${s.designDateShort} (−88°)</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="primary-btn" id="hd-export-card">▣ ${a("hdStoryCardBtn")}</button>
        <button type="button" class="ghost-btn" id="hd-open-pdf">⬇ ${a("hdMasterPdfBtn")}</button>
      </div>
    </div>

    <section class="ornate-plate hd-hero-grid">
      <div>
        <div class="reading-kicker">${a("hdType")}</div>
        <h3 class="hd-type-name">${t(s.typeName)}</h3>
        <p class="reading-copy" style="margin-top:6px">${t(s.typeDesc)}</p>
      </div>
      <div class="hd-meta-matrix">
        <div class="hd-meta-cell"><span class="metric-label">${a("hdStrategy")}</span><strong>${t(s.strategy)}</strong></div>
        <div class="hd-meta-cell"><span class="metric-label">${a("hdAuthority")}</span><strong>${t(s.authorityName)}</strong></div>
        <div class="hd-meta-cell"><span class="metric-label">${a("hdProfile")}</span><strong>${t(s.profileCode)} · ${t(s.profileLabel)}</strong></div>
        <div class="hd-meta-cell"><span class="metric-label">${a("hdDefinition")}</span><strong>${t(s.splitLabel)}</strong></div>
        <div class="hd-meta-cell"><span class="metric-label">${a("hdSignature")}</span><strong>${t(s.signature)} / ${t(s.notSelf)}</strong></div>
        <div class="hd-meta-cell"><span class="metric-label">${a("hdCross")}</span><strong>${t(s.incarnationCross.angleLabel)} (${t(s.incarnationCross.code)})</strong></div>
      </div>
    </section>

    <div class="editorial-tabs scrollable-tabs" role="tablist" style="margin:14px 0">
      <button type="button" class="editorial-tab ${u==="bodygraph"?"active":""}" data-hd-tab="bodygraph">◈ ${a("hdTabBodyGraph")}</button>
      <button type="button" class="editorial-tab ${u==="genekeys"?"active":""}" data-hd-tab="genekeys">✧ ${a("hdTabGeneKeys")}</button>
    </div>

    ${u==="bodygraph"?`
      <div class="hd-layout-grid">
        <section class="trad-card hd-graph-card">
          <div class="hd-triple-wrap">
            <div class="hd-gate-col">
              <div class="hd-col-head is-design">${a("hdDesignCol")}</div>
              ${C(s.design,!0)}
            </div>
            <div class="hd-svg-wrap">
              ${G(s,{theme:k,selectedCenter:c,lang:p})}
            </div>
            <div class="hd-gate-col">
              <div class="hd-col-head is-personality">${a("hdPersonalityCol")}</div>
              ${C(s.personality,!1)}
            </div>
          </div>
          <p class="trad-sub" style="text-align:center;margin-top:8px">${a("hdTapCenterHint")}</p>
        </section>
        <div class="hd-side-stack">
          ${q()}
          <section class="trad-card">
            <div class="insp-title">
              <span>${a("hdActiveChannels")}</span>
              <span class="trad-sub">${s.activeChannels.length} / 36</span>
            </div>
            <div class="hd-channel-list">
              ${s.activeChannels.length?s.activeChannels.map(e=>`
                  <button type="button" class="hd-channel-btn ${g===e.id?"active":""}" data-hd-ch-btn="${e.id}">
                    <strong class="mono">${e.id}</strong>
                    <span>${t(e.localizedName)}</span>
                  </button>
                `).join(""):`<p class="trad-sub">${a("hdReflectorChannels")}</p>`}
            </div>
          </section>
          <section class="trad-card">
            <div class="insp-title"><span>${a("hdCentersSummary")}</span><span class="trad-sub">${s.definedCenters.length} / 9</span></div>
            <div class="hd-chip-row">
              ${s.centersMeta.map(e=>`
                <button type="button" class="hd-pill ${e.defined?"is-gold":""} ${c===e.id?"is-selected":""}" data-hd-center-btn="${e.id}">
                  ${e.defined?"●":"○"} ${t(e.localizedName)}
                </button>
              `).join("")}
            </div>
          </section>
        </div>
      </div>
    `:`
      <div class="gk-layout">
        <section class="trad-card" style="margin-bottom:14px">
          <div class="insp-title"><span>${a("gkHoloTitle")}</span><span class="trad-sub">${t($.name)}</span></div>
          ${j(s,{theme:k,lang:p})}
        </section>
        <div class="gk-seq-grid">
          ${y(a("gkSeqActivation"),"var(--mint, #6be2c2)",Object.values(s.sequences.activation))}
          ${y(a("gkSeqVenus"),"var(--rose, #ef8dc8)",Object.values(s.sequences.venus))}
          ${y(a("gkSeqPearl"),"var(--gold)",Object.values(s.sequences.pearl))}
        </div>
        <section class="trad-card" style="margin-top:14px">
          <div class="insp-title">
            <span>${a("gkExplorerHead")}</span>
            <input type="search" id="gk-search-input" class="compact-input" value="${t(f)}" placeholder="${a("gkSearchPlaceholder")}" style="max-width:240px" />
          </div>
          <div class="gk-table-grid">
            ${w.map(e=>`
              <article class="gk-key-chip ${s.allGates.includes(e.num)?"is-active":""}">
                <strong class="mono">${e.num}</strong>
                <div>
                  <div class="gk-chip-gift">${t(e.gift)}</div>
                  <div class="trad-sub">${t(e.shadow)} → ${t(e.siddhi)}</div>
                </div>
              </article>
            `).join("")}
          </div>
        </section>
      </div>
    `}
  `,n.querySelectorAll("[data-hd-tab]").forEach(e=>{e.addEventListener("click",()=>{u=e.dataset.hdTab,b(n,v,l,o)})}),n.querySelectorAll("[data-hd-center], [data-hd-center-btn]").forEach(e=>{e.addEventListener("click",()=>{c=e.dataset.hdCenter||e.dataset.hdCenterBtn,g=null,b(n,v,l,o)})}),n.querySelectorAll("[data-hd-channel], [data-hd-ch-btn]").forEach(e=>{e.addEventListener("click",()=>{g=e.dataset.hdChannel||e.dataset.hdChBtn,b(n,v,l,o)})}),n.querySelector("#gk-search-input")?.addEventListener("input",e=>{f=e.target.value;const d=e.target.selectionStart;b(n,v,l,o);const i=n.querySelector("#gk-search-input");if(i){i.focus();try{i.setSelectionRange(d,d)}catch{}}}),n.querySelector("#hd-export-card")?.addEventListener("click",()=>{o.onExportHumanDesignCard?.(s,$)}),n.querySelector("#hd-open-pdf")?.addEventListener("click",()=>{o.onOpenStudioReport?.("master_natal")})}export{b as renderHumanDesignView};
