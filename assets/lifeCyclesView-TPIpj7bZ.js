import{c as p,a as u}from"./lifeCycles-B0DrANeq.js";import{A as i}from"./grimoire-lore-Pr7jbL18.js";let v=null;function $(a,t,c,l={}){const r=v??t.shownParts.year,s=p(c.primaryProfile,r,c.houseSystem),y=u(c.primaryProfile,t.shownJd),d=[],n=t.shownParts.year;for(let e=n-3;e<=n+5;e++)d.push(e);const m=e=>e==="active"?i("cycleActive"):e==="past"?i("cyclePast"):i("cycleUpcoming");a.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${i("cyclesTitle")}</h2>
        <p>${i("cyclesSub",{name:c.primaryProfile?.name||""})}</p>
      </div>
      <div class="view-actions-inline">
        <label class="sr-only" for="sr-year-select">${i("cyclesYearLbl")}</label>
        <select id="sr-year-select" class="compact-select">
          ${d.map(e=>`<option value="${e}" ${e===r?"selected":""}>${e}</option>`).join("")}
        </select>
      </div>
    </div>

    <section class="ornate-plate cycles-sr-hero">
      <div class="trad-card-head">
        <div>
          <div class="reading-kicker">${i("cyclesSrKicker",{year:s.targetYear,age:s.age})}</div>
          <h3 class="reading-headline" style="margin-bottom:2px">${s.dateTimeStr}</h3>
          <div class="trad-sub">Δ☉ ${s.sunErrorDeg.toFixed(4)}° · ${s.houseSystemLabel}</div>
        </div>
        <div class="view-actions-inline">
          <button type="button" class="primary-btn" id="sr-jump-3d">${i("cyclesView3d")}</button>
          <button type="button" class="ghost-btn" id="sr-jump-wheel">${i("cyclesViewWheel")}</button>
        </div>
      </div>

      <p class="reading-copy">${s.narrative}</p>

      <div class="cycles-sr-metrics">
        <div class="metric-cell">
          <div class="metric-label">ASC</div>
          <div class="metric-value">${s.asc}</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">MC</div>
          <div class="metric-value">${s.mc}</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">${i("big3Moon")}</div>
          <div class="metric-value">${s.moon}</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">${i("readingProfection")}</div>
          <div class="metric-value">${i("houseShort")}${s.profectionHouse} · ${s.timeLordName}</div>
        </div>
      </div>

      ${s.aspects.length?`
        <div class="journal-stamps">
          ${s.aspects.map(e=>`<span>${e.label} (${e.orb.toFixed(1)}°)</span>`).join("")}
        </div>
      `:""}
    </section>

    <div class="sacred-divider">◇ ${i("cyclesTimelineHead")} ◇</div>

    <div class="cycles-timeline">
      ${y.map(e=>`
        <article class="cycle-item ${e.status==="active"?"is-active":e.status==="past"?"is-past":""}">
          <div class="cycle-info">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="color:var(--gold);font-size:15px">${e.symbol}</span>
              <strong class="reading-card-title" style="margin:0">${e.title}</strong>
              <span class="cycle-badge">${m(e.status)}</span>
            </div>
            <div class="trad-sub" style="margin-top:3px">${e.dateStr} · ${i("cyclesAge",{age:e.ageYears})}</div>
            <p class="cycle-desc">${e.desc}</p>
          </div>
          <button type="button" class="ghost-btn" data-cycle-jd="${e.jd.toFixed(5)}">${i("journalView3d")}</button>
        </article>
      `).join("")}
    </div>
  `,a.querySelector("#sr-year-select")?.addEventListener("change",e=>{v=Number(e.target.value),$(a,t,c,l)}),a.querySelector("#sr-jump-3d")?.addEventListener("click",()=>{l.onJumpToDate?.(s.jd,"year_tunnel")}),a.querySelector("#sr-jump-wheel")?.addEventListener("click",()=>{l.onJumpToDate?.(s.jd,"wheel")}),a.querySelectorAll("[data-cycle-jd]").forEach(e=>{e.addEventListener("click",()=>{const o=Number(e.dataset.cycleJd);Number.isFinite(o)&&l.onJumpToDate?.(o,"year_tunnel")})})}export{$ as renderLifeCyclesView};
