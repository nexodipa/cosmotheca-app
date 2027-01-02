import{B as Y,C as N}from"./index-DRoE0AvV.js";import{c as O,h as B,i as D,j as S,k as T,l as I,n as J}from"./kabbalah-studio-ELUlOdIB.js";import{A as a,g as V}from"./grimoire-lore-Pr7jbL18.js";import"./synastry-pro-BoB6na4D.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";import"./esoteric-atlas-BKdPD2fs.js";const w=new Map;let c="matrix",j="",A="",P="";function e(t){return String(t??"").replace(/[<>&"]/g,m=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[m])}function L(){return`
    <div class="mwg-subtabs" role="tablist" aria-label="${e(a("numTitle"))}">
      <button type="button" role="tab" aria-selected="${c==="matrix"}" class="mwg-subtab ${c==="matrix"?"active":""}" data-num-sub="matrix">
        <span aria-hidden="true">✧</span><span>${e(a("numTabMatrix"))}</span>
      </button>
      <button type="button" role="tab" aria-selected="${c==="gematria"}" class="mwg-subtab ${c==="gematria"?"active":""}" data-num-sub="gematria">
        <span aria-hidden="true">א</span><span>${e(a("numTabGematria"))}</span>
      </button>
      <button type="button" role="tab" aria-selected="${c==="xingming"}" class="mwg-subtab ${c==="xingming"?"active":""}" data-num-sub="xingming">
        <span aria-hidden="true">姓</span><span>${e(a("numTabXingming"))}</span>
      </button>
    </div>
  `}function b(t,m,p,u={}){const v=V(),H=p.theme==="ivory"?"ivory":"noir",g=p.primaryProfile,M=m.shownParts?.year||new Date().getUTCFullYear(),f=w.has(g.id)?w.get(g.id):g.name;if(c==="gematria"){const r=j||f||(v==="zh-TW"?"COSMOTHECA":"SOPHIA"),o=O(r),l=B(r),n=D(r),y=S(o.standard,v),h=S(l.total,v),x=S(n.compound,v),G=T(o.standard,"hebrew",v),R=T(l.total,"greek",v),C=I(v),k=s=>!s.exact.length&&!s.byRoot.length?"":`
        <div class="gem-res-strip">
          ${s.exact.map($=>`<button type="button" class="gem-res-chip is-exact" data-gem-preset="${e($.term)}"><strong>${e($.term)}</strong> · ${$.value} · ${e($.meaning)}</button>`).join("")}
          ${s.byRoot.slice(0,3).map($=>`<button type="button" class="gem-res-chip" data-gem-preset="${e($.term)}">${e($.term)} · ${$.value} (${e($.meaning)})</button>`).join("")}
        </div>
      `;t.innerHTML=`
      <div class="view-header">
        <div>
          <h2>א ${a("gemTitle")}</h2>
          <p>${a("gemSub")}</p>
        </div>
        <div class="view-actions-inline">
          <button type="button" class="ghost-btn" id="gem-to-journal">${a("oracleSaveJournal")}</button>
        </div>
      </div>
      ${L()}
      <form id="gem-form" class="trad-card numerology-bar">
        <label class="field" style="flex:1;min-width:190px">
          <span>${e(a("gemInputLbl"))}</span>
          <input type="text" id="gem-word-input" maxlength="80" value="${e(r)}" placeholder="שלום · σοφία · ASTRA" />
        </label>
        <button type="submit" class="primary-btn">${a("numCalcBtn")}</button>
      </form>
      <div class="gem-presets-row">
        ${["שלום","אמת","אהבה","σοφία","θεός","COSMOTHECA"].map(s=>`
          <button type="button" class="ghost-btn" data-gem-preset="${e(s)}">${e(s)}</button>
        `).join("")}
      </div>
      <div class="gem-cipher-grid">
        <article class="ornate-plate gem-card">
          <div class="metric-label">א ${e(a("gemHebrewHead"))}</div>
          <div class="numerology-big-num is-gold">${o.standard}</div>
          <div class="trad-sub">Gadol: ${o.gadol} · Root: ${o.reduced}</div>
          <div class="gem-letters-strip">${o.breakdown.slice(0,14).map(s=>`<span>${e(s.char)}<small>${s.value}</small></span>`).join("")}</div>
          <div class="journal-stamps" style="margin-top:10px"><span>${e(y.sephirah)}</span><span>${e(y.planet)}</span><span>${e(y.arcana)}</span></div>
          ${k(G)}
        </article>
        <article class="ornate-plate gem-card">
          <div class="metric-label">Ω ${e(a("gemGreekHead"))}</div>
          <div class="numerology-big-num">${l.total}</div>
          <div class="trad-sub">Milesian · Root: ${l.reduced}</div>
          <div class="gem-letters-strip">${l.breakdown.slice(0,14).map(s=>`<span>${e(s.char)}<small>${s.value}</small></span>`).join("")}</div>
          <div class="journal-stamps" style="margin-top:10px"><span>${e(h.sephirah)}</span><span>${e(h.planet)}</span><span>${e(h.arcana)}</span></div>
          ${k(R)}
        </article>
        <article class="ornate-plate gem-card">
          <div class="metric-label">☉ ${e(a("gemChaldeanHead"))}</div>
          <div class="numerology-big-num">${n.compound}</div>
          <div class="trad-sub">1–8 · Root: ${n.root}</div>
          <div class="gem-letters-strip">${n.breakdown.slice(0,14).map(s=>`<span>${e(s.char)}<small>${s.value}</small></span>`).join("")}</div>
          <div class="journal-stamps" style="margin-top:10px"><span>${e(x.sephirah)}</span><span>${e(x.planet)}</span><span>${e(x.arcana)}</span></div>
        </article>
      </div>
      <details class="ornate-plate cosmo-accordion" style="margin-top:14px">
        <summary><span>א ${e(a("gemLexiconHead"))} (${C.length})</span></summary>
        <div class="cosmo-accordion-body">
          <div class="gem-lexicon-grid">
            ${C.map(s=>`
              <button type="button" class="gem-lex-card" data-gem-preset="${e(s.term)}">
                <div class="gem-lex-top"><strong>${e(s.term)}</strong><span class="grim-ideal-pill">${s.value}</span></div>
                <span class="trad-sub">${e(s.translit)} · ${s.script==="hebrew"?"HE":"GR"}</span>
                <span class="gem-lex-gloss">${e(s.meaning)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </details>
    `,t.querySelectorAll("[data-num-sub]").forEach(s=>{s.addEventListener("click",()=>{c=s.dataset.numSub,s.scrollIntoView?.({behavior:"smooth",block:"nearest",inline:"center"}),b(t,m,p,u)})}),t.querySelector("#gem-form")?.addEventListener("submit",s=>{s.preventDefault(),j=t.querySelector("#gem-word-input")?.value.trim()||"",b(t,m,p,u)}),t.querySelectorAll("[data-gem-preset]").forEach(s=>{s.addEventListener("click",()=>{j=s.dataset.gemPreset,b(t,m,p,u)})}),t.querySelector("#gem-to-journal")?.addEventListener("click",()=>{u.onSaveToJournal?.({title:`א ${a("numTabGematria")}: ${r}`,tag:"Observación",body:`Hebrew: ${o.standard} (Gadol ${o.gadol}) · ${y.arcana}
Greek: ${l.total} · ${h.arcana}
Chaldean: ${n.compound} · ${x.arcana}`})});return}if(c==="xingming"){const r=A||"林",o=P||"星月",l=J(r,o,v);t.innerHTML=`
      <div class="view-header">
        <div>
          <h2>姓 ${a("xmTitle")}</h2>
          <p>${a("xmSub")}</p>
        </div>
        <div class="view-actions-inline">
          <button type="button" class="ghost-btn" id="xm-to-journal">${a("oracleSaveJournal")}</button>
        </div>
      </div>
      ${L()}
      <form id="xm-form" class="trad-card numerology-bar">
        <label class="field" style="flex:1;min-width:120px">
          <span>${e(a("xmSurnameLbl"))}</span>
          <input type="text" id="xm-surname-input" maxlength="4" value="${e(r)}" placeholder="林 / 陳 / 張" />
        </label>
        <label class="field" style="flex:1.4;min-width:140px">
          <span>${e(a("xmGivenLbl"))}</span>
          <input type="text" id="xm-given-input" maxlength="6" value="${e(o)}" placeholder="星月 / 宇軒" />
        </label>
        <button type="submit" class="primary-btn">${a("numCalcBtn")}</button>
      </form>

      <section class="ornate-plate xm-overview-card">
        <div class="reading-kicker">${e(a("xmSanCaiLbl"))}: <strong style="color:var(--gold)">${e(l.sanCai)}</strong> · ${l.auspiciousCount}/5</div>
        <div class="xm-strokes-strip">
          ${l.surnameStrokes.map(n=>`<span class="xm-char-chip"><strong>${e(n.char)}</strong><small>${n.strokes}</small></span>`).join("")}
          <span class="xm-plus" aria-hidden="true">·</span>
          ${l.givenStrokes.map(n=>`<span class="xm-char-chip"><strong>${e(n.char)}</strong><small>${n.strokes}</small></span>`).join("")}
        </div>
      </section>

      <div class="xm-five-grid">
        ${l.grids.map(n=>`
          <article class="trad-card xm-grid-card is-${n.verdict.grade}">
            <div class="trad-card-head">
              <div>
                <span class="metric-label">${e(n.zh)}</span>
                <div class="numerology-big-num ${n.key==="person"||n.key==="total"?"is-gold":""}">${n.val}</div>
              </div>
              <span class="xm-grade-pill is-${n.verdict.grade}">${e(n.verdict.label)}</span>
            </div>
            <div class="trad-sub">${e(n.element)} · #${n.verdict.num}/81</div>
            <p class="reading-copy" style="font-size:12px;margin-top:4px">${e(n.desc)}</p>
          </article>
        `).join("")}
      </div>
    `,t.querySelectorAll("[data-num-sub]").forEach(n=>{n.addEventListener("click",()=>{c=n.dataset.numSub,n.scrollIntoView?.({behavior:"smooth",block:"nearest",inline:"center"}),b(t,m,p,u)})}),t.querySelector("#xm-form")?.addEventListener("submit",n=>{n.preventDefault(),A=t.querySelector("#xm-surname-input")?.value.trim()||"林",P=t.querySelector("#xm-given-input")?.value.trim()||"星月",b(t,m,p,u)}),t.querySelector("#xm-to-journal")?.addEventListener("click",()=>{u.onSaveToJournal?.({title:`姓 姓名學: ${l.surname}${l.givenName}`,tag:"Observación",body:`${a("xmSanCaiLbl")}: ${l.sanCai}
${l.grids.map(n=>`${n.zh} ${n.val} (${n.element} · ${n.verdict.label})`).join(`
`)}`})});return}const i=Y(g,M,f,v),d=i.destinyMatrix,q=[{label:a("numLifePath"),obj:i.lifePath,gold:!0},{label:a("numExpression"),obj:i.expression},{label:a("numSoul"),obj:i.soulUrge},{label:a("numPersonality"),obj:i.personality},{label:a("numPersonalYear",{y:i.targetYear}),obj:i.personalYear,gold:!0},{label:a("numPersonalMonth"),obj:i.personalMonth}];t.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${a("numTitle")}</h2>
        <p>${a("numSub",{name:g.name})}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="ghost-btn" id="num-to-journal">${a("oracleSaveJournal")}</button>
      </div>
    </div>

    ${L()}

    <form id="num-name-form" class="trad-card numerology-bar">
      <label class="field" style="flex:1;min-width:180px">
        <span>${a("numNameLbl")}</span>
        <input type="text" id="num-name-input" maxlength="80" value="${e(f)}" placeholder="${a("numNamePh")}" />
      </label>
      <button type="submit" class="primary-btn">${a("numCalcBtn")}</button>
    </form>

    <section class="numerology-hero-grid">
      <article class="ornate-plate numerology-matrix-card">
        <div class="oracle-position-kicker">${a("numMatrixHead")}</div>
        <div class="numerology-svg-wrap">${N(d,{theme:H,size:244})}</div>
        <div class="numerology-center-tag">${a("numCenterArc")}: <strong>${d.center} · ${e(d.centerArcana)}</strong></div>
        <div class="journal-stamps" style="justify-content:center">
          <span>${a("numBirth")}: ${d.A} · ${e(d.dayArcana)}</span>
          <span>${a("numMonth")}: ${d.B} · ${e(d.monthArcana)}</span>
          <span>${a("numYear")}: ${d.C} · ${e(d.yearArcana)}</span>
          <span>Karma: ${d.D} · ${e(d.karmaArcana)}</span>
        </div>
      </article>

      <div class="numerology-core-grid">
        ${q.map(r=>`
          <article class="trad-card numerology-stat">
            <div class="metric-label">${r.label}</div>
            <div class="numerology-big-num ${r.gold?"is-gold":""}">${r.obj.value}</div>
            <p class="reading-copy">${e(r.obj.meaning)}</p>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="trad-card" style="margin-top:14px">
      <div class="insp-title"><span>${a("numPinnaclesHead")}</span><span class="trad-sub">${i.birthStr}</span></div>
      <div class="numerology-pinnacle-grid">
        ${i.pinnacles.map((r,o)=>`
          <div class="numerology-pin-cell ${r.active?"is-active":""}">
            <div class="trad-sub">${a("numPinnacle")} ${r.index} · ${r.range}</div>
            <div class="numerology-pin-val">${r.value} <small>/ ${a("numChallenge")} ${i.challenges[o]}</small></div>
            <p class="reading-copy">${e(r.meaning)}</p>
          </div>
        `).join("")}
      </div>
    </section>
  `,t.querySelectorAll("[data-num-sub]").forEach(r=>{r.addEventListener("click",()=>{c=r.dataset.numSub,r.scrollIntoView?.({behavior:"smooth",block:"nearest",inline:"center"}),b(t,m,p,u)})}),t.querySelector("#num-name-form")?.addEventListener("submit",r=>{r.preventDefault();const o=t.querySelector("#num-name-input")?.value.trim()||g.name;w.set(g.id,o),b(t,m,p,u)}),t.querySelector("#num-to-journal")?.addEventListener("click",()=>{u.onSaveToJournal?.({title:`${a("vNumerology")}: ${i.nameUsed}`,tag:"Observación",body:[`${a("numLifePath")}: ${i.lifePath.value} — ${i.lifePath.meaning}`,`${a("numExpression")}: ${i.expression.value} | ${a("numSoul")}: ${i.soulUrge.value} | ${a("numPersonality")}: ${i.personality.value}`,`${a("numPersonalYear",{y:i.targetYear})}: ${i.personalYear.value} — ${i.personalYear.meaning}`,`${a("numCenterArc")}: ${d.center} (${d.centerArcana})`].join(`
`)})})}export{b as renderNumerologyView};
