import{M as h,A as t}from"./grimoire-lore-Pr7jbL18.js";function v(i,n,d,o={}){const r=h(n.shownJd,n.targetLat,n.targetLon,d.primaryProfile?.tzOffset??0),e=r.currentHour,u=Math.round(r.progress01*100),c=r.hours.filter(a=>a.isDay),p=r.hours.filter(a=>!a.isDay),l=a=>a.map(s=>`
    <button type="button" class="hour-row ${s.isCurrent?"is-current":""}" data-hour-jd="${(s.startJd+(s.endJd-s.startJd)*.5).toFixed(6)}">
      <span class="hour-num">${String(s.periodIndex).padStart(2,"0")}</span>
      <span class="hour-sym">${s.symbol}</span>
      <span style="min-width:0;overflow-wrap:break-word">
        <strong style="font-weight:${s.isCurrent?600:500};color:${s.isCurrent?"var(--text-1)":"inherit"}">${s.name}</strong>
        <span class="trad-sub" style="margin-left:6px">${s.hz.toFixed(2)} Hz</span>
      </span>
      <span class="hour-range">${s.startStr}–${s.endStr}</span>
    </button>
  `).join("");i.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${t("hoursTitle")}</h2>
        <p>${t("hoursSub",{city:d.primaryProfile?.cityName||`${n.targetLat.toFixed(1)}°, ${n.targetLon.toFixed(1)}°`})}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="ghost-btn" id="hours-jump-now">${t("today")}</button>
      </div>
    </div>

    <section class="ornate-plate hours-hero">
      <div class="hours-glyph" aria-hidden="true">${e.symbol}</div>
      <div style="min-width:0">
        <div class="reading-kicker">${t(r.isDay?"hoursDiurnalNow":"hoursNocturnalNow")} · ${t("hoursDayRuler")}: ${r.dayRulerSymbol} ${r.dayRulerName}</div>
        <h3 class="reading-headline" style="margin-bottom:4px">${t("hoursCurrentLbl",{name:e.name})}</h3>
        <p class="reading-copy">${r.ritualGuidance}</p>
        <div class="hours-progress-track" role="progressbar" aria-valuenow="${u}" aria-valuemin="0" aria-valuemax="100">
          <div class="hours-progress-fill" style="width:${u}%"></div>
        </div>
        <div class="hours-meta-row">
          <span>${e.startStr} – ${e.endStr} (${e.durationMinutes} min)</span>
          <span>${t("hoursRemaining",{min:r.remainingMinutes})}</span>
          <span>${t("hoursSunrise")}: ${r.sunriseStr}</span>
          <span>${t("hoursSunset")}: ${r.sunsetStr}</span>
          ${r.polarFallback?`<span>${t("hoursPolarNote")}</span>`:""}
        </div>
        <div class="view-actions-inline" style="margin-top:12px">
          <button type="button" class="primary-btn" id="hours-listen-sanctuary">${t("hoursListenBtn",{hz:e.hz.toFixed(2)})}</button>
        </div>
      </div>
    </section>

    <div class="hours-columns">
      <section class="trad-card">
        <div class="trad-card-head">
          <h3>${t("hoursDiurnalTitle")}</h3>
          <span class="trad-sub">${r.sunriseStr} → ${r.sunsetStr}</span>
        </div>
        <div>${l(c)}</div>
      </section>

      <section class="trad-card">
        <div class="trad-card-head">
          <h3>${t("hoursNocturnalTitle")}</h3>
          <span class="trad-sub">${r.sunsetStr} → ${r.nextSunriseStr}</span>
        </div>
        <div>${l(p)}</div>
      </section>
    </div>
  `,i.querySelector("#hours-listen-sanctuary")?.addEventListener("click",()=>{o.onOpenSanctuaryWithPlanet?.(e.planetId)}),i.querySelector("#hours-jump-now")?.addEventListener("click",()=>{o.onJumpNow?.()}),i.querySelectorAll("[data-hour-jd]").forEach(a=>{a.addEventListener("click",()=>{const s=Number(a.dataset.hourJd);Number.isFinite(s)&&o.onSelectJd?.(s)})})}export{v as renderPlanetaryHoursView};
