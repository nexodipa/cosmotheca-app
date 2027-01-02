import{c as y,a as k,b as w,d as S,e as P}from"./predictive-pro-DKWNOyLl.js";import{A as a,t as x,a as D,C as L}from"./grimoire-lore-Pr7jbL18.js";function e(o){return String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let p="annual",h="career";function f(o,v,n,g={}){const r=n.lang||"es",m=n.theme||"noir",$=n.primaryProfile,b=v?.shownJd??n.shownJd,c=y($,b,{lang:r,houseSystem:n.houseSystem}),l=k($,b,n.houseSystem,r),i=w(v,null,r);o.innerHTML=`
    <div class="view-head-row">
      <div>
        <h2 class="reading-headline" style="margin:0">${a("fcTitle")}</h2>
        <p class="trad-sub" style="margin:4px 0 0">${e($.name)} · ${a("fcSub")}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="primary-btn" id="fc-export-card">▣ ${a("fcStoryCardBtn")}</button>
        <button type="button" class="ghost-btn" id="fc-open-pdf">⬇ ${a("fcPdfBtn")}</button>
      </div>
    </div>

    <div class="fc-peak-strip">
      <div class="fc-peak-card ornate-plate">
        <span class="metric-label">${a("fcPeakCareer")}</span>
        <strong style="color:var(--gold)">${e(c.peakCareerMonth.label)} (${c.peakCareerMonth.career}%)</strong>
      </div>
      <div class="fc-peak-card ornate-plate">
        <span class="metric-label">${a("fcPeakWealth")}</span>
        <strong style="color:var(--mint, #6be2c2)">${e(c.peakWealthMonth.label)} (${c.peakWealthMonth.wealth}%)</strong>
      </div>
      <div class="fc-peak-card ornate-plate">
        <span class="metric-label">${a("fcPeakLove")}</span>
        <strong style="color:var(--rose, #ef8dc8)">${e(c.peakLoveMonth.label)} (${c.peakLoveMonth.love}%)</strong>
      </div>
      <div class="fc-peak-card ornate-plate">
        <span class="metric-label">${a("fcProgMoon")}</span>
        <strong style="color:#a89bff">${e(l.lunarPhaseName)}</strong>
      </div>
    </div>

    <div class="editorial-tabs scrollable-tabs" role="tablist" style="margin:14px 0">
      <button type="button" class="editorial-tab ${p==="annual"?"active":""}" data-fc-tab="annual">∿ ${a("fcTabAnnual")}</button>
      <button type="button" class="editorial-tab ${p==="vocation"?"active":""}" data-fc-tab="vocation">✦ ${a("fcTabVocation")}</button>
      <button type="button" class="editorial-tab ${p==="progressions"?"active":""}" data-fc-tab="progressions">☽ ${a("fcTabProgressions")}</button>
    </div>

    ${p==="vocation"?`
      <div class="fc-voc-grid">
        <section class="ornate-plate">
          <div class="reading-kicker">${a("fcVocationMcLabel")} · ${e(i.mcSignName)}</div>
          <h3 class="reading-headline" style="color:var(--gold)">${e(i.archetype)}</h3>
          <p class="reading-copy" style="margin-top:6px">${e(i.moneyLane)}</p>
          <div class="hd-meta-matrix" style="margin-top:12px">
            <div class="hd-meta-cell"><span class="metric-label">${a("fcHouse2")}</span><strong>${e(i.h2SignName)}</strong></div>
            <div class="hd-meta-cell"><span class="metric-label">${a("fcHouse6")}</span><strong>${e(i.h6SignName)}</strong></div>
            <div class="hd-meta-cell"><span class="metric-label">${a("fcPartFortune")}</span><strong>⊗ ${e(i.pofSignName)} ${i.pofDeg}°</strong></div>
            <div class="hd-meta-cell"><span class="metric-label">♃ / ♄</span><strong>${e(i.jupiterSignName)} / ${e(i.saturnSignName)}</strong></div>
          </div>
        </section>
        <section class="trad-card">
          <div class="insp-title"><span>${a("fcWealthPlanets")}</span></div>
          <div class="palm-insight-list">
            <div class="palm-insight-row"><strong>${a("fcHouse10")} (MC)</strong><span>${i.h10Planets.length?e(i.h10Planets.join(" · ")):e(i.mcSignName)}</span></div>
            <div class="palm-insight-row"><strong>${a("fcHouse2")}</strong><span>${i.h2Planets.length?e(i.h2Planets.join(" · ")):e(i.h2SignName)}</span></div>
          </div>
        </section>
      </div>
    `:p==="progressions"?`
      <div class="fc-voc-grid">
        <section class="ornate-plate">
          <div class="reading-kicker">${a("fcAgeProg",{age:l.ageYears})}</div>
          <h3 class="reading-headline">${e(l.lunarPhaseName)}</h3>
          <p class="reading-copy">${e(l.lunarPhaseTheme)}</p>
          <div class="compat-bar-track" style="margin:12px 0"><div class="compat-bar-fill" style="width:${l.pctInPhase}%;background:#a89bff"></div></div>
          <div class="trad-sub">${a("fcNextPhaseIn",{pct:l.pctInPhase,yrs:l.approxYearsToNext})}</div>
        </section>
        <section class="trad-card">
          <div class="insp-title"><span>${a("fcProgBodies")}</span></div>
          <div class="table-wrapper" style="max-block-size:none">
            <table class="ephem-table">
              <thead><tr><th>${a("colBody")}</th><th>${a("colSign")}</th><th>${a("colDeg")}</th></tr></thead>
              <tbody>
                ${l.progBodies.map(t=>`
                  <tr>
                    <th scope="row">${t.symbol} ${x(t.id,t.id,r)}</th>
                    <td data-label="${a("colSign")}">${e(D(t.signIndex,r))}</td>
                    <td data-label="${a("colDeg")}">${t.degInSign.toFixed(1)}°</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
        <section class="trad-card" style="grid-column:1 / -1">
          <div class="insp-title"><span>${a("fcTightAspects")}</span></div>
          <div class="hd-chip-row">
            ${l.tightAspects.length?l.tightAspects.map(t=>`<span class="hd-pill is-gold">${t.aSymbol} ${L(t.name)} ${t.bSymbol} (${t.orb.toFixed(2)}°)</span>`).join(""):`<span class="trad-sub">${a("compatNoAspects")}</span>`}
          </div>
        </section>
      </div>
    `:(()=>{const t=S(c,h,r,6),u=[{id:"career",lbl:a("fcDomCareer")},{id:"love",lbl:a("fcDomLove")},{id:"wealth",lbl:a("fcDomWealth")},{id:"vitality",lbl:a("fcDomVitality")}];return`
      <section class="ornate-plate year-4lines-card">
        <div class="insp-title">
          <span>${e(a("fcFourLinesHead"))}</span>
          <span class="trad-sub">${e(a("fcFourLinesSub"))}</span>
        </div>
        ${P(c,{theme:m,lang:r})}
      </section>

      <section class="ornate-plate golden-days-panel">
        <div class="golden-panel-head">
          <div>
            <h3 class="reading-card-title" style="margin:0">${e(a("fcGoldenCalHead"))}</h3>
            <p class="trad-sub" style="margin:3px 0 0">${e(a("fcGoldenCalSub"))}</p>
          </div>
          <div class="golden-filter-row" role="group" aria-label="${e(a("fcGoldenCalHead"))}">
            ${u.map(s=>`<button type="button" class="ghost-btn ${h===s.id?"active":""}" data-golden-domain="${s.id}">${e(s.lbl)}</button>`).join("")}
          </div>
        </div>
        <div class="golden-cal-grid">
          ${t.months.map(s=>`
            <article class="golden-cal-month">
              <div class="golden-cal-head">
                <strong>${e(s.label)}</strong>
                <span class="golden-cal-score">${s.score}%</span>
              </div>
              <div class="golden-cal-weekdays">${t.weekdays.map(d=>`<span>${e(d)}</span>`).join("")}</div>
              <div class="golden-cal-days">
                ${'<span class="golden-day-cell is-empty" aria-hidden="true"></span>'.repeat(s.leadingBlanks)}
                ${s.cells.map(d=>`<span class="golden-day-cell ${d.isPeak?"is-peak":d.isGolden?"is-gold":""}" ${d.isPeak?`title="${e(s.powerReason)}"`:""}>${d.day}</span>`).join("")}
              </div>
              <div class="golden-cal-foot">✦ ${e(String(s.powerDate).slice(5))} · ${e(s.powerReason)}</div>
            </article>
          `).join("")}
        </div>
      </section>

      <div class="fc-months-grid">
        ${c.months.map(s=>`
          <article class="trad-card fc-month-card">
            <div class="trad-card-head">
              <strong>${e(s.label)}</strong>
              <span class="compat-score-pill" style="color:var(--gold)">${s.overall}%</span>
            </div>
            <div class="fc-mini-bars">
              <div><span>${a("fcDomCareer")}</span><div class="compat-bar-track"><div class="compat-bar-fill" style="width:${s.career}%;background:var(--gold)"></div></div></div>
              <div><span>${a("fcDomWealth")}</span><div class="compat-bar-track"><div class="compat-bar-fill" style="width:${s.wealth}%;background:var(--mint, #6be2c2)"></div></div></div>
              <div><span>${a("fcDomLove")}</span><div class="compat-bar-track"><div class="compat-bar-fill" style="width:${s.love}%;background:var(--rose, #ef8dc8)"></div></div></div>
              <div><span>${a("fcDomVitality")}</span><div class="compat-bar-track"><div class="compat-bar-fill" style="width:${s.vitality}%;background:#8cb2ff"></div></div></div>
            </div>
            <div class="fc-power-date">✦ ${s.powerDate} · ${e(s.powerReason)}</div>
            ${s.caution?`<div class="fc-caution">⚠ ${e(s.caution)}</div>`:""}
          </article>
        `).join("")}
      </div>
    `})()}
  `,o.querySelectorAll("[data-fc-tab]").forEach(t=>{t.addEventListener("click",()=>{p=t.dataset.fcTab,f(o,v,n,g)})}),o.querySelectorAll("[data-golden-domain]").forEach(t=>{t.addEventListener("click",()=>{h=t.dataset.goldenDomain||"career",f(o,v,n,g)})}),o.querySelector("#fc-export-card")?.addEventListener("click",()=>{g.onExportCareerCard?.({forecast:c,vocation:i,progressed:l,prof:$})}),o.querySelector("#fc-open-pdf")?.addEventListener("click",()=>{g.onOpenStudioReport?.("annual_forecast")})}export{f as renderCareerForecastView};
