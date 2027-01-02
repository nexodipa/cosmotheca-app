import{Y as w,af as L,$ as u,A as l,L as N,g as M}from"./grimoire-lore-Pr7jbL18.js";let o=null,d=null,i=null;const g={es:["L","M","X","J","V","S","D"],en:["M","T","W","T","F","S","S"],ru:["П","В","С","Ч","П","С","В"],de:["M","D","M","D","F","S","S"],fr:["L","M","M","J","V","S","D"],"zh-TW":["一","二","三","四","五","六","日"]};function y(t,c,r,m={}){const p=M(),e=c.shownParts;(d===null||i===null)&&(d=e.year,i=e.month,o=e.day);const n=w(c.shownJd,r.primaryProfile?.tzOffset??0,p),v=L(d,i,c.targetLat??r.primaryProfile?.lat??0,c.targetLon??r.primaryProfile?.lon??0,r.primaryProfile?.tzOffset??0,p);(!o||o>v.days.length)&&(o=d===e.year&&i===e.month?e.day:1);const s=v.days.find(a=>a.day===o)||v.days[0],b=g[p]||g.es,h=Array.from({length:v.firstWeekdayMon0},()=>'<div class="almanac-cell is-blank" aria-hidden="true"></div>').join(""),f=v.days.map(a=>{const $=a.day===s.day,S=d===e.year&&i===e.month&&a.day===e.day;return`<button type="button" class="${["almanac-cell",$?"is-selected":"",S?"is-today":"",a.isNewMoon?"is-new":"",a.isFullMoon?"is-full":"",a.isEclipse?"is-eclipse":""].filter(Boolean).join(" ")}" data-alm-day="${a.day}" aria-pressed="${$}">
      <div class="almanac-cell-top">
        <span class="almanac-day-num">${a.day}</span>
        <span class="almanac-sign">${a.signSymbol}</span>
      </div>
      <div class="almanac-moon-ico">${u(a.diffDeg,12)}</div>
      <div class="almanac-marks">${a.isEclipse?'<span class="almanac-dot ecl">◎</span>':a.isFullMoon?'<span class="almanac-dot full">○</span>':a.isNewMoon?'<span class="almanac-dot new">●</span>':""}</div>
    </button>`}).join("");t.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${l("almanacTitle")}</h2>
        <p>${l("almanacSub")}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="ghost-btn" id="alm-prev" aria-label="Prev">‹</button>
        <span class="almanac-month-lbl">${N(i-1,p)} ${d}</span>
        <button type="button" class="ghost-btn" id="alm-next" aria-label="Next">›</button>
        <button type="button" class="ghost-btn" id="alm-sync">${l("almanacSync")}</button>
      </div>
    </div>

    <section class="ornate-plate almanac-voc-hero ${n.isVoidNow?"is-void":""}">
      <div class="almanac-voc-moon">${u(c.astronomy.lunar.diff_deg,28)}</div>
      <div class="almanac-voc-body">
        <div class="almanac-voc-top">
          <span class="oracle-position-kicker">${n.isVoidNow?l("vocActiveBadge"):l("vocClearBadge")}</span>
          <span class="trad-sub">${n.currentSignSymbol} ${n.currentSignName} → ${n.nextSignSymbol} ${n.nextSignName}</span>
        </div>
        <h3 class="reading-card-title">${n.isVoidNow?l("vocVoidTitle",{start:n.voidStartStr,end:n.voidEndStr,h:n.durationHours}):l("vocActiveTitle",{next:n.nextSignName,end:n.voidEndStr})}</h3>
        <p class="reading-copy">${n.guidance}</p>
        ${n.lastAspect?`<div class="journal-stamps"><span>${l("vocLastAspect")}: ${n.lastAspect.label} · ${n.lastAspect.timeStr}</span></div>`:""}
      </div>
    </section>

    <section class="almanac-grid-wrap">
      <div class="almanac-dows">${b.map(a=>`<span>${a}</span>`).join("")}</div>
      <div class="almanac-grid">${h}${f}</div>
    </section>

    <section class="trad-card almanac-detail">
      <div class="trad-card-head">
        <div style="display:flex;align-items:center;gap:12px;min-width:0">
          ${u(s.diffDeg,22)}
          <div style="min-width:0">
            <div class="trad-sub">${s.dateStr} · ${s.signSymbol} ${s.signName}</div>
            <h4 class="reading-card-title">${s.phaseName} (${Math.round(s.phaseFraction*100)}%)</h4>
          </div>
        </div>
        <span class="oracle-position-kicker">${s.ritualTag}</span>
      </div>
      <p class="reading-copy">${s.ritualTip}</p>
      <div class="journal-stamps">
        <span>Tithi: ${s.tithiName}</span>
        <span>${s.nakshatraName}</span>
        <span>${s.tzolkin}</span>
        ${s.isEclipse?'<span style="color:var(--coral)">◎ Eclipse</span>':""}
      </div>
      <div class="view-actions-inline" style="margin-top:8px">
        <button type="button" class="primary-btn" id="alm-jump-3d">${l("almanacJump3d")}</button>
        <button type="button" class="ghost-btn" id="alm-to-journal">${l("almanacJournal")}</button>
      </div>
    </section>
  `,t.querySelector("#alm-prev")?.addEventListener("click",()=>{i-=1,i<1&&(i=12,d-=1),o=1,y(t,c,r,m)}),t.querySelector("#alm-next")?.addEventListener("click",()=>{i+=1,i>12&&(i=1,d+=1),o=1,y(t,c,r,m)}),t.querySelector("#alm-sync")?.addEventListener("click",()=>{d=e.year,i=e.month,o=e.day,y(t,c,r,m)}),t.querySelectorAll("[data-alm-day]").forEach(a=>{a.addEventListener("click",()=>{o=Number(a.dataset.almDay),y(t,c,r,m)})}),t.querySelector("#alm-jump-3d")?.addEventListener("click",()=>{m.onJumpToDate?.(s.jd)}),t.querySelector("#alm-to-journal")?.addEventListener("click",()=>{m.onSaveToJournal?.(s.jd,`${s.phaseName} · ${s.signName}`,s.ritualTip)})}export{y as renderLunarAlmanacView};
