import{g as p,ak as g,A as e}from"./grimoire-lore-Pr7jbL18.js";import{s as v}from"./remindersBridge-B48ugqvV.js";import{s as b}from"./index-DRoE0AvV.js";import"./synastry-pro-BoB6na4D.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";const h=[{id:"all",key:"calAll"},{id:"eclipse",key:"calEclipse"},{id:"moon",key:"calMoon"},{id:"retrograde",key:"calRetro"},{id:"season",key:"calSeason"},{id:"planet",key:"calPlanet"}];let c=2026,r="all";function f(t,d){const l=Math.round(t-d);return l===0?e("calToday"):l>0?e("calInDays",{d:l}):e("calDaysAgo",{d:Math.abs(l)})}function u(t,d,l,s={}){const m=l?.lang||p(),o=g(c,m),y=r==="all"?o:o.filter(a=>a.category===r);t.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${e("calTitle",{year:c})}</h2>
        <p>${e("calSub")}</p>
      </div>
      <div class="view-actions-inline">
        <label class="sr-only" for="cal-year-select">${c}</label>
        <select id="cal-year-select" class="compact-select">
          ${[2025,2026,2027,2028].map(a=>`<option value="${a}" ${a===c?"selected":""}>${a}</option>`).join("")}
        </select>
      </div>
    </div>

    <div class="filter-pills" role="group" aria-label="${e("calTitle",{year:c})}">
      ${h.map(a=>`
        <button type="button" class="ghost-btn ${r===a.id?"active":""}" data-cal-cat="${a.id}">${e(a.key)}</button>
      `).join("")}
    </div>

    <div class="calendar-list">
      ${y.map(a=>{const i=f(a.jd,d.shownJd);return`
          <article class="calendar-item ${Math.abs(a.jd-d.shownJd)<1.5?"is-now":""}">
            <div class="calendar-date-col">
              <div class="calendar-date">${a.dateStr}</div>
              <div class="calendar-cd" style="color:${a.badgeColor}">${i}</div>
            </div>
            <div class="calendar-body">
              <div class="calendar-meta">
                <span class="calendar-dot" style="background:${a.badgeColor}"></span>
                <span class="calendar-tag">${a.traditionTag}</span>
              </div>
              <h4 class="calendar-title">${a.title}</h4>
              <p class="calendar-summary">${a.summary}</p>
            </div>
            <div class="calendar-actions">
              <button type="button" class="ghost-btn" data-jump-jd="${a.jd}">${e("calJump")}</button>
              <button type="button" class="ghost-btn" data-note-jd="${a.jd}" data-note-title="${a.title.replace(/"/g,"&quot;")}">${e("calNote")}</button>
              <button type="button" class="ghost-btn" data-cal-remind-jd="${a.jd}" data-cal-remind-title="${a.title.replace(/"/g,"&quot;")}" data-cal-remind-date="${a.dateStr}" aria-label="${e("remSetBtn")}">🔔</button>
            </div>
          </article>
        `}).join("")}
    </div>
  `,t.querySelector("#cal-year-select")?.addEventListener("change",a=>{c=Number(a.target.value),u(t,d,l,s)}),t.querySelectorAll("[data-cal-cat]").forEach(a=>{a.addEventListener("click",()=>{r=a.dataset.calCat,u(t,d,l,s)})}),t.querySelectorAll("[data-jump-jd]").forEach(a=>{a.addEventListener("click",()=>s.onJumpToDate?.(Number(a.dataset.jumpJd)))}),t.querySelectorAll("[data-note-jd]").forEach(a=>{a.addEventListener("click",()=>s.onNewJournalEntry?.(Number(a.dataset.noteJd),a.dataset.noteTitle))}),t.querySelectorAll("[data-cal-remind-jd]").forEach(a=>{a.addEventListener("click",()=>{const i=Number(a.dataset.calRemindJd),n=new Date((i-24405875e-1)*864e5).toISOString(),$=v({id:`cal_${a.dataset.calRemindDate}_${Math.round(i)}`,kind:"calendar",title:a.dataset.calRemindTitle||"Cosmotheca",body:a.dataset.calRemindDate||"",fireAtIso:n,dateLabel:a.dataset.calRemindDate||""});b($.nativeScheduled?e("remSavedNativeToast"):e("remSavedToast"))})})}export{u as renderCalendarView};
