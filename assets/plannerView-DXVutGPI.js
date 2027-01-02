import{m as Y,P as j,c as M,a as V,S as B}from"./cosmicPlanner-DEDs7JLn.js";import{l as D,m as _,r as X,a as H,s as C,t as O,d as J,b as R,c as W,e as z}from"./index-DRoE0AvV.js";import{buildConnectedPulse as U}from"./cosmicBridge-CzQC903E.js";import{A as t,g as Z,$ as E}from"./grimoire-lore-Pr7jbL18.js";import"./personalAltar-BpeAhurO.js";import"./synastry-pro-BoB6na4D.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";let b="today",I="all",T=!0,L=!0,A=!0,p=null,g=null,F=!1;function r(n){return String(n??"").replace(/[<>&"]/g,l=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[l])}function K(n){const l=n.shownParts;return`${l.year}-${String(l.month).padStart(2,"0")}-${String(l.day).padStart(2,"0")}`}function Q(n,l){const u=l?"#5641e5":"#a89bff",k=l?"rgba(42,34,102,0.10)":"rgba(188,184,255,0.12)",q=l?"#68648f":"#9594bb",G=l?"rgba(86,65,229,0.12)":"rgba(124,107,255,0.20)",f=Math.max(20,Math.min(...n.map(i=>i.avgScore))-6),a=Math.min(100,Math.max(...n.map(i=>i.avgScore))+6),o=Math.max(8,a-f),e=n.map((i,x)=>{const S=32+x/Math.max(1,n.length-1)*576,N=126-(i.avgScore-f)/o*106;return{...i,x:S,y:N}}),s=e.map((i,x)=>`${x===0?"M":"L"} ${i.x.toFixed(1)} ${i.y.toFixed(1)}`).join(" "),m=126,v=`${s} L ${e[e.length-1].x.toFixed(1)} ${m.toFixed(1)} L ${e[0].x.toFixed(1)} ${m.toFixed(1)} Z`;return`
    <svg viewBox="0 0 640 160" class="strategy-curve-svg" role="img" aria-label="${r(t("yearCurveHead"))}">
      <line x1="32" y1="20" x2="608" y2="20" stroke="${k}" stroke-dasharray="3 3"/>
      <line x1="32" y1="${(20+106/2).toFixed(1)}" x2="608" y2="${(20+106/2).toFixed(1)}" stroke="${k}" stroke-dasharray="3 3"/>
      <line x1="32" y1="${m}" x2="608" y2="${m}" stroke="${k}"/>
      <path d="${v}" fill="${G}"/>
      <path d="${s}" fill="none" stroke="${u}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/>
      ${e.map(i=>`
        <circle cx="${i.x.toFixed(1)}" cy="${i.y.toFixed(1)}" r="${i.goldenCount>=8?4.2:3}" fill="${l?"#f8f7fe":"#0d0d26"}" stroke="${u}" stroke-width="1.6">
          <title>${r(i.label)}: ${i.avgScore}% · ${i.goldenCount}✦</title>
        </circle>
        <text x="${i.x.toFixed(1)}" y="154" text-anchor="middle" fill="${q}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="10">${r(i.label)}</text>
      `).join("")}
    </svg>
  `}function $(n,l,d,c={}){const w=Z(),P=d.theme==="ivory",y=d.primaryProfile,h=D(),u=K(l),k=l.shownParts.year;p===null&&(p=k>=2027?2027:2026),(!F||g===null)&&(g=_(h.focus));const q=U(l,y,h,{oracleHistory:X(),lang:w}),G=`
    <div class="seg-group planner-tabs" role="tablist" aria-label="${t("vPlanner")}">
      <button type="button" role="tab" aria-selected="${b==="today"}" class="ghost-btn ${b==="today"?"active":""}" data-planner-tab="today">☉ ${t("plannerTabToday")}</button>
      <button type="button" role="tab" aria-selected="${b==="week"}" class="ghost-btn ${b==="week"?"active":""}" data-planner-tab="week">◫ ${t("plannerTabWeek")}</button>
      <button type="button" role="tab" aria-selected="${b==="year"}" class="ghost-btn ${b==="year"?"active":""}" data-planner-tab="year">✦ ${t("plannerTabYear")} ${p}</button>
    </div>
  `;let f="";if(b==="today"){const a=(h.plannerTasks||[]).filter(s=>(!s.profileId||s.profileId===y.id)&&(!s.dateStr||s.dateStr===u)),o=Y(a,l,y,{voice:h.voice,lang:w}),e=o.nextGoldenHour;f=`
      <section class="ornate-plate planner-hero">
        <div class="planner-score-wrap">
          <div class="planner-score-num">${o.alignmentScore}<span>%</span></div>
          <div class="metric-label">${t("plannerAlignLbl")}</div>
        </div>
        <div class="planner-hero-info">
          <div class="reading-kicker">${r(u)} · ${r(o.planetaryHours.dayRulerSymbol)} ${r(o.planetaryHours.dayRulerName)}</div>
          <div class="planner-next-gold">
            <span class="planner-gold-star">✦</span>
            <span><strong>${t("plannerNextGold")}:</strong> ${e?`${r(e.symbol)} ${r(e.planetName)} · ${r(e.startStr)}–${r(e.endStr)}`:"—"}</span>
          </div>
          ${o.voc.isVoidNow?`<div class="planner-voc-pill">⚠ ${t("plannerBadgeVoid")} · ${r(o.voc.voidStartStr)}–${r(o.voc.voidEndStr)}</div>`:""}
        </div>
        <button type="button" class="ghost-btn" id="planner-autofill-btn">✦ ${t("plannerAutoFillBtn")}</button>
      </section>

      <form class="trad-card planner-task-form" id="planner-task-form" autocomplete="off">
        <div class="planner-form-row">
          <input type="text" id="planner-task-input" maxlength="120" placeholder="${r(t("plannerTaskPh"))}" required />
          <select id="planner-intent-select" class="compact-select" aria-label="${t("plannerIntentAuto")}">
            <option value="auto">${t("plannerIntentAuto")}</option>
            ${j.map(s=>`<option value="${s}">${t(`plannerIntent_${s}`)}</option>`).join("")}
          </select>
          <button type="submit" class="primary-btn">${t("plannerAddBtn")}</button>
        </div>
        <div class="planner-tpl-strip">
          <button type="button" class="mood-chip planner-tpl-btn" data-tpl="${r(t("plannerTpl1"))}" data-tpl-intent="career">+ ${r(t("plannerTpl1"))}</button>
          <button type="button" class="mood-chip planner-tpl-btn" data-tpl="${r(t("plannerTpl2"))}" data-tpl-intent="money">+ ${r(t("plannerTpl2"))}</button>
          <button type="button" class="mood-chip planner-tpl-btn" data-tpl="${r(t("plannerTpl3"))}" data-tpl-intent="love">+ ${r(t("plannerTpl3"))}</button>
        </div>
      </form>

      <section class="planner-task-list">
        ${o.matched.length?o.matched.map(s=>`
          <article class="trad-card planner-task-card ${s.done?"is-done":""}" style="--task-ribbon:${s.ribbonColor}">
            <div class="planner-task-main">
              <label class="planner-check-wrap">
                <input type="checkbox" data-task-toggle="${r(s.id)}" ${s.done?"checked":""} />
                <span class="planner-task-text">${r(s.text)}</span>
              </label>
              <button type="button" class="icon-btn planner-del-btn" data-task-del="${r(s.id)}" aria-label="${t("delete")}">✕</button>
            </div>
            <div class="planner-task-meta">
              <span class="planner-hour-pill"><span class="planner-planet-dot" style="background:${s.ribbonColor};color:${s.ribbonColor}"></span>${r(s.planetSymbol)} ${r(s.planetName)} · ${r(s.timeLabel)}</span>
              <span class="planner-intent-tag">${t(`plannerIntent_${s.resolvedIntent}`)}</span>
              ${s.isGolden?`<span class="planner-badge is-gold">${t("plannerBadgeGold")}</span>`:""}
              ${s.isVoidWarning?`<span class="planner-badge is-void">${t("plannerBadgeVoid")}</span>`:""}
            </div>
            <p class="reading-copy planner-task-advice">${r(s.advice)}</p>
          </article>
        `).join(""):`<div class="trad-card"><p class="reading-copy">${t("plannerEmptyTasks")}</p></div>`}
      </section>
    `}else if(b==="week"){const a=M(l.shownJd,l,y,{intentFilter:I,lang:w}),o=(h.plannerTasks||[]).filter(e=>!e.profileId||e.profileId===y.id);f=`
      <div class="planner-week-controls">
        <div class="planner-filter-strip" role="group">
          <button type="button" class="mood-chip ${I==="all"?"active":""}" data-week-intent="all">${t("plannerIntent_all")}</button>
          ${j.map(e=>`
            <button type="button" class="mood-chip ${I===e?"active":""}" data-week-intent="${e}">${t(`plannerIntent_${e}`)}</button>
          `).join("")}
        </div>
        <div class="seg-group" role="group">
          <button type="button" class="ghost-btn ${T?"active":""}" id="toggle-ov-gold">✦ ${t("weekOverlayGold")}</button>
          <button type="button" class="ghost-btn ${L?"active":""}" id="toggle-ov-voc">⚠ ${t("weekOverlayVoc")}</button>
          <button type="button" class="ghost-btn ${A?"active":""}" id="toggle-ov-ribbon">▤ ${t("weekOverlayRibbon")}</button>
        </div>
      </div>

      <section class="week-grid">
        ${a.map(e=>{const s=o.filter(S=>S.dateStr===e.dateStr).length,m=e.dateStr===u,v=A?`<div class="week-hour-ribbon" aria-hidden="true">${e.hourStrip.map(S=>`<span style="background:${S}"></span>`).join("")}</div>`:"",i=L&&e.voc.hasLongVoid?"voc-hatch":"",x=T&&e.isGoldenDay?`<span class="week-gold-badge">✦ ${t("weekGoldenDay")}</span>`:"";return`
            <button type="button" class="week-day-card ${m?"is-today":""} ${e.isGoldenDay&&T?"is-golden":""} ${i}" data-week-jd="${e.jd}">
              ${v}
              <div class="week-day-inner">
                <div class="week-day-head">
                  <span class="week-day-name">${r(e.dayShort)} ${e.dayNum}</span>
                  <span class="week-day-score">${e.score}%</span>
                </div>
                <div class="week-day-moon">
                  ${E(e.moonDiffDeg??0,12)}
                  <span>${r(e.moonSignSymbol)} ${r(e.moonSignName)}</span>
                </div>
                ${x}
                ${L&&e.voc.hasLongVoid?`<div class="week-voc-note">${t("weekVocLbl")} · ${r(e.voc.startStr)}–${r(e.voc.endStr)}</div>`:""}
                <div class="week-day-foot">
                  <span class="trad-sub">${r(e.dayRulerSymbol)} · ${t("weekTasksCount",{n:s})}</span>
                  <span class="week-jump-hint">${t("weekJump3d")}</span>
                </div>
              </div>
            </button>
          `}).join("")}
      </section>
    `}else{const a=V(p,g,y,{lang:w}),o=(h.yearGoals||[]).filter(e=>(!e.profileId||e.profileId===y.id)&&Number(e.year)===p&&e.domain===g);f=`
      <div class="planner-week-controls">
        <div class="seg-group" role="group">
          <button type="button" class="ghost-btn ${p===2026?"active":""}" data-strat-year="2026">2026</button>
          <button type="button" class="ghost-btn ${p===2027?"active":""}" data-strat-year="2027">2027</button>
        </div>
        <div class="planner-filter-strip" role="group">
          ${B.map(e=>`
            <button type="button" class="mood-chip ${g===e?"active":""}" data-strat-domain="${e}">${t(`plannerIntent_${e}`)}</button>
          `).join("")}
        </div>
      </div>

      <section class="ornate-plate strategy-hero">
        <div class="strategy-sun-emblem" aria-hidden="true">☉</div>
        <div class="strategy-hero-body">
          <div class="reading-kicker">${p} · ${t(`plannerIntent_${g}`)}</div>
          <h3 class="reading-headline" style="color:var(--gold)">${a.goldenCount} ${t("yearGoldenDays",{year:p})}</h3>
          <p class="reading-copy" style="margin:2px 0 0">${t("yearPeakMonth",{m:a.peakMonth?.label||"—",s:a.peakMonth?.avgScore||0})}</p>
        </div>
      </section>

      <div class="altar-two-col">
        <article class="trad-card">
          <div class="insp-title"><span>${t("yearCurveHead")}</span><span class="trad-sub">${p}</span></div>
          ${Q(a.monthlyCurve,P)}
        </article>

        <article class="trad-card">
          <div class="insp-title"><span>${t("yearTransitsHead",{year:p})}</span><span class="trad-sub">IAU</span></div>
          <ul class="strategy-transits-list">
            ${a.keyTransits.map(e=>`<li><span class="strategy-tr-sym">${r(e.symbol)}</span><span>${r(e.label)}</span></li>`).join("")}
          </ul>
        </article>
      </div>

      <section class="trad-card" style="margin-top:14px">
        <div class="insp-title">
          <span>${t("yearHeatmapHead")}</span>
          <span class="trad-sub">${t("yearHeatmapLegend")}</span>
        </div>
        <div class="strategy-heatmap">
          ${a.monthsGrid.map(e=>{const s=Array.from({length:e.firstDow}).map(()=>'<span class="heatmap-cell is-empty"></span>').join(""),m=e.days.map(v=>`<button type="button" class="heatmap-cell ${v.isPeak?"is-peak":v.isGolden?"is-gold":v.score<50?"is-low":""}" data-heat-jd="${v.jd}" title="${r(v.dateStr)} · ${v.score}%">${v.day}</button>`).join("");return`
              <div class="heatmap-month">
                <div class="heatmap-month-title">${r(e.label)}</div>
                <div class="heatmap-days">${s}${m}</div>
              </div>
            `}).join("")}
        </div>
      </section>

      <section class="trad-card" style="margin-top:14px">
        <div class="insp-title">
          <span>${t("yearGoalsHead",{year:p})}</span>
          <span class="trad-sub">${t(`plannerIntent_${g}`)}</span>
        </div>
        <form class="planner-goal-form" id="planner-goal-form" autocomplete="off">
          <input type="text" id="planner-goal-input" maxlength="100" placeholder="${r(t("yearGoalPh",{domain:t(`plannerIntent_${g}`)}))}" required />
          <button type="submit" class="primary-btn">${t("plannerAddBtn")}</button>
        </form>
        <div class="planner-goals-list">
          ${o.length?o.map(e=>`
            <div class="planner-goal-row ${e.done?"is-done":""}">
              <label class="planner-check-wrap">
                <input type="checkbox" data-goal-toggle="${r(e.id)}" ${e.done?"checked":""} />
                <span>${r(e.text)}</span>
              </label>
              <button type="button" class="icon-btn planner-del-btn" data-goal-del="${r(e.id)}" aria-label="${t("delete")}">✕</button>
            </div>
          `).join(""):`<p class="reading-copy">${t("yearGoalsEmpty")}</p>`}
        </div>
      </section>
    `}n.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${t("plannerTitle")}</h2>
        <p>${t("plannerSub",{year:p||k})}</p>
      </div>
    </div>
    ${G}
    ${f}
  `,n.querySelectorAll("[data-planner-tab]").forEach(a=>{a.addEventListener("click",()=>{b=a.dataset.plannerTab,$(n,l,d,c)})}),n.querySelector("#planner-autofill-btn")?.addEventListener("click",()=>{const a=new Set((D().plannerTasks||[]).filter(e=>(!e.profileId||e.profileId===y.id)&&e.dateStr===u).map(e=>e.text.toLowerCase()));let o=0;for(const e of q.planner.suggestedTasks){const s=String(e?.text||"").trim();!s||a.has(s.toLowerCase())||(H({profileId:y.id,dateStr:u,text:s,intent:e.intent||"auto"}),a.add(s.toLowerCase()),o++)}C(t("plannerAutoFillToast",{n:o})),$(n,l,d,c)}),n.querySelector("#planner-task-form")?.addEventListener("submit",a=>{a.preventDefault();const o=n.querySelector("#planner-task-input"),e=n.querySelector("#planner-intent-select")?.value||"auto",s=o?.value.trim();s&&(H({profileId:y.id,dateStr:u,text:s,intent:e}),C(t("plannerBadgeGold")),$(n,l,d,c))}),n.querySelectorAll("[data-tpl]").forEach(a=>{a.addEventListener("click",()=>{H({profileId:y.id,dateStr:u,text:a.dataset.tpl,intent:a.dataset.tplIntent}),$(n,l,d,c)})}),n.querySelectorAll("[data-task-toggle]").forEach(a=>{a.addEventListener("change",()=>{O(a.dataset.taskToggle),$(n,l,d,c)})}),n.querySelectorAll("[data-task-del]").forEach(a=>{a.addEventListener("click",()=>{J(a.dataset.taskDel),$(n,l,d,c)})}),n.querySelectorAll("[data-week-intent]").forEach(a=>{a.addEventListener("click",()=>{I=a.dataset.weekIntent,$(n,l,d,c)})}),n.querySelector("#toggle-ov-gold")?.addEventListener("click",()=>{T=!T,$(n,l,d,c)}),n.querySelector("#toggle-ov-voc")?.addEventListener("click",()=>{L=!L,$(n,l,d,c)}),n.querySelector("#toggle-ov-ribbon")?.addEventListener("click",()=>{A=!A,$(n,l,d,c)}),n.querySelectorAll("[data-week-jd]").forEach(a=>{a.addEventListener("click",()=>{c.onJumpToDate?.(Number(a.dataset.weekJd))})}),n.querySelectorAll("[data-strat-year]").forEach(a=>{a.addEventListener("click",()=>{p=Number(a.dataset.stratYear),$(n,l,d,c)})}),n.querySelectorAll("[data-strat-domain]").forEach(a=>{a.addEventListener("click",()=>{F=!0,g=a.dataset.stratDomain,$(n,l,d,c)})}),n.querySelectorAll("[data-heat-jd]").forEach(a=>{a.addEventListener("click",()=>{c.onJumpToDate?.(Number(a.dataset.heatJd))})}),n.querySelector("#planner-goal-form")?.addEventListener("submit",a=>{a.preventDefault();const o=n.querySelector("#planner-goal-input")?.value.trim();o&&(R({profileId:y.id,year:p,domain:g,text:o}),$(n,l,d,c))}),n.querySelectorAll("[data-goal-toggle]").forEach(a=>{a.addEventListener("change",()=>{W(a.dataset.goalToggle),$(n,l,d,c)})}),n.querySelectorAll("[data-goal-del]").forEach(a=>{a.addEventListener("click",()=>{z(a.dataset.goalDel),$(n,l,d,c)})})}export{$ as renderPlannerView};
