import{f as N,T as V,t as O,v as q,h as E,ag as G,n as I,g as k,A as o,ah as z,I as J}from"./grimoire-lore-Pr7jbL18.js";import{D as _}from"./index-DRoE0AvV.js";import"./synastry-pro-BoB6na4D.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";const D=[["sirius","Sirio",101.29,-16.72,-1.46,"Canis Major","star"],["canopus","Canopus",95.99,-52.7,-.74,"Carina","star"],["arcturus","Arturo",213.92,19.18,-.05,"Boötes","star"],["vega","Vega",279.23,38.78,.03,"Lyra","star"],["capella","Capella",79.17,46,.08,"Auriga","star"],["rigel","Rigel",78.63,-8.2,.13,"Orion","star"],["procyon","Proción",114.83,5.22,.34,"Canis Minor","star"],["betelgeuse","Betelgeuse",88.79,7.41,.5,"Orion","star"],["achernar","Achernar",24.43,-57.24,.46,"Eridanus","star"],["hadar","Hadar",210.96,-60.37,.61,"Centaurus","star"],["altair","Altair",297.7,8.87,.76,"Aquila","star"],["acrux","Acrux (Chakana)",186.65,-63.1,.76,"Crux","star"],["aldebaran","Aldebarán",68.98,16.51,.86,"Taurus","star"],["spica","Espiga",201.3,-11.16,.97,"Virgo","star"],["antares","Antares",247.35,-26.43,.96,"Scorpius","star"],["pollux","Pólux",116.33,28.03,1.14,"Gemini","star"],["fomalhaut","Fomalhaut",344.41,-29.62,1.16,"Piscis Austrinus","star"],["deneb","Deneb",310.36,45.28,1.25,"Cygnus","star"],["mimosa","Mimosa",191.93,-59.69,1.25,"Crux","star"],["regulus","Régulo",152.09,11.97,1.35,"Leo","star"],["castor","Cástor",113.65,31.89,1.58,"Gemini","star"],["bellatrix","Bellatrix",81.28,6.35,1.64,"Orion","star"],["elnath","Elnath",81.57,28.61,1.65,"Taurus","star"],["alnilam","Alnilam",84.05,-1.2,1.69,"Orion","star"],["polaris","Polaris",37.95,89.26,1.98,"Ursa Minor","star"],["m45","Pléyades (M45)",56.75,24.12,1.6,"Taurus","dso"],["m42","Nebulosa de Orión (M42)",83.82,-5.39,4,"Orion","dso"],["m31","Galaxia de Andrómeda (M31)",10.68,41.27,3.4,"Andromeda","dso"]],C={es:{day:"Día (Sol sobre horizonte)",twilight:"Crepúsculo",night:"Noche astronómica",exc:"Óptimo",vis:"Visible",low:"Bajo horizonte",moonHigh:"Luna brillante — reduce contraste en cielo profundo.",moonLow:"Cielo favorable para estrellas y nebulosas."},en:{day:"Daylight (Sun above horizon)",twilight:"Twilight",night:"Astronomical night",exc:"Prime",vis:"Visible",low:"Below horizon",moonHigh:"Bright Moon — lowers deep-sky contrast.",moonLow:"Dark sky friendly for stars and nebulae."},ru:{day:"День (Солнце над горизонтом)",twilight:"Сумерки",night:"Астрономическая ночь",exc:"Отлично",vis:"Видно",low:"За горизонтом",moonHigh:"Яркая Луна — снижает контраст туманностей.",moonLow:"Хорошие условия для звёзд и туманностей."},de:{day:"Tag (Sonne über Horizont)",twilight:"Dämmerung",night:"Astronomische Nacht",exc:"Optimal",vis:"Sichtbar",low:"Unter Horizont",moonHigh:"Heller Mond — schwächt Deep-Sky-Kontrast.",moonLow:"Gute Bedingungen für Sterne und Nebel."},fr:{day:"Jour (Soleil levé)",twilight:"Crépuscule",night:"Nuit astronomique",exc:"Optimal",vis:"Visible",low:"Sous l’horizon",moonHigh:"Lune brillante — réduit le contraste profond.",moonLow:"Ciel favorable aux étoiles et nébuleuses."},"zh-TW":{day:"白晝（日出中）",twilight:"曙暮光",night:"天文黑夜",exc:"極佳",vis:"可見",low:"地平線下",moonHigh:"月光明亮，深空天體對比度降低。",moonLow:"暗空條件良好，利於觀賞恆星與星雲。"}};function L(i,s){const[e,d,u,r]=G(s);return[e,`${e}${d}`,d,`${u}${d}`,u,`${u}${r}`,r,`${e}${r}`][Math.round(I(i)/45)%8]}function S(i,s){return i>=30?{key:"prime",label:s.exc}:i>=5?{key:"visible",label:s.vis}:{key:"below",label:s.low}}function R(i,s,e,d=0,u=null){const r=u||k(),n=C[r]||C.es,v=N(i,s,e),m=v.find(a=>a.id==="sun"),p=v.find(a=>a.id==="moon"),t=V(i),c=m.altitude>0?"day":m.altitude>-12?"twilight":"night",y=n[c],$=t.phase_fraction>.65&&p.altitude>10?n.moonHigh:n.moonLow,f=v.filter(a=>["moon","mercury","venus","mars","jupiter","saturn","uranus","neptune"].includes(a.id)).map(a=>{const h=S(a.altitude,n);return{id:a.id,kind:"planet",symbol:a.symbol,name:O(a.id,a.name,r),constellation:a.iauConstellation?.spanish||a.iauConstellation?.name||"",az:a.azimuth,alt:a.altitude,dir:L(a.azimuth,r),mag:null,status:h.key,statusLabel:h.label}}).sort((a,h)=>h.alt-a.alt),w=D.map(([a,h,H,P,M,B,x])=>{const b=q(H,P,s,e,i),A=S(b.altitude,n);return{id:a,kind:x,symbol:x==="dso"?"◎":"✦",name:h,constellation:B,az:b.azimuth,alt:b.altitude,dir:L(b.azimuth,r),mag:M,status:A.key,statusLabel:A.label}}).sort((a,h)=>h.alt-a.alt),T=E(i,s,e,"whole_sign"),F=_(i,s,e,m).constellations.filter(a=>a.altitude>=5);return{jd:i,tzOffsetHours:d,skyState:c,skyCondition:y,sunAlt:Number(m.altitude.toFixed(1)),moonIllumPct:Math.round(t.phase_fraction*100),moonImpact:$,planets:f,stars:w,visibleCount:[...f,...w].filter(a=>a.alt>=5).length,andeanVisible:F,ascDeg:T.asc}}let g="visible";function l(i){return String(i??"").replace(/[<>&"]/g,s=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[s])}function j(i,s,e,d={}){const u=k(),r=e.primaryProfile?.tzOffset??0,n=R(s.shownJd,s.targetLat,s.targetLon,r,u),m=[...n.planets,...n.stars].filter(t=>g==="planet"?t.kind==="planet":g==="star"?t.kind!=="planet":g==="visible"?t.alt>=5:!0),p=s.shownParts;i.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${o("tonightTitle")}</h2>
        <p>${o("tonightSub",{city:e.primaryProfile.cityName})}</p>
      </div>
      <div class="view-actions-inline">
        ${n.skyState==="day"?`<button type="button" class="primary-btn" id="tonight-jump-21">${o("tonightJump21")}</button>`:""}
      </div>
    </div>

    <section class="ornate-plate tonight-hero">
      <div class="tonight-hero-stat">
        <div class="metric-label">${o("tonightCondition")}</div>
        <h3 class="reading-card-title" style="color:var(--gold)">${l(n.skyCondition)}</h3>
        <div class="trad-sub">☉ ${n.sunAlt}° · ☾ ${n.moonIllumPct}% · ${n.visibleCount} ${o("tonightVisibleCount")}</div>
      </div>
      <p class="reading-copy" style="margin:0">${l(n.moonImpact)}</p>
    </section>

    <div class="filter-pills" style="margin:12px 0">
      <button type="button" class="ghost-btn ${g==="visible"?"active":""}" data-tn-filter="visible">${o("tonightFilterVis")}</button>
      <button type="button" class="ghost-btn ${g==="planet"?"active":""}" data-tn-filter="planet">${o("tonightFilterPlanets")}</button>
      <button type="button" class="ghost-btn ${g==="star"?"active":""}" data-tn-filter="star">${o("tonightFilterStars")}</button>
      <button type="button" class="ghost-btn ${g==="all"?"active":""}" data-tn-filter="all">${o("calAll")}</button>
    </div>

    <div class="tonight-grid">
      ${m.map(t=>{const c=z(t.id||t.name,t.kind,u);return`
        <article class="trad-card tonight-item ${t.status==="prime"?"is-prime":""}">
          <div class="trad-card-head">
            <div style="display:flex;align-items:center;gap:8px;min-width:0">
              <span class="tonight-sym">${t.symbol}</span>
              <div style="min-width:0">
                <h4 class="reading-card-title" style="font-size:15px">${l(t.name)}</h4>
                <div class="trad-sub">${l(t.constellation)}${t.mag!=null?` · mag ${t.mag.toFixed(1)}`:""}</div>
              </div>
            </div>
            <span class="tonight-badge is-${t.status}">${l(t.statusLabel)}</span>
          </div>
          <div class="tonight-coords">
            <span>Alt ${t.alt.toFixed(0)}°</span>
            <span>Az ${t.az.toFixed(0)}° (${l(t.dir)})</span>
          </div>
          <p class="tonight-field-note">${l(c)}</p>
          <button type="button" class="ghost-btn" data-tn-focus="${t.az.toFixed(2)},${t.alt.toFixed(2)},${l(t.name)}">${o("tonightFocusBtn")}</button>
        </article>`}).join("")||`<div class="trad-card" style="grid-column:1/-1;text-align:center;color:var(--text-3)">${o("tonightEmpty")}</div>`}
    </div>

    ${n.andeanVisible.length?`
      <div class="sacred-divider" style="margin-top:16px">◇ ${o("tonightAndeanHead")} ◇</div>
      <div class="dash-grid">
        ${n.andeanVisible.map(t=>{const c=z(`${t.quechua||""} ${t.spanish||""} ${t.name||""}`,"andean",u);return`
          <article class="trad-card">
            <div class="trad-sub">Mayu · ${l(t.quechua||t.name)}</div>
            <h4 class="reading-card-title">${l(t.spanish||t.name)}</h4>
            <div class="tonight-coords"><span>Alt ${t.altitude.toFixed(0)}°</span><span>Az ${t.azimuth.toFixed(0)}°</span></div>
            <p class="tonight-field-note">${l(c)}</p>
          </article>`}).join("")}
      </div>
    `:""}
  `,i.querySelector("#tonight-jump-21")?.addEventListener("click",()=>{const t=J(p.year,p.month,p.day,21,0,r);d.onJumpToDate?.(t)}),i.querySelectorAll("[data-tn-filter]").forEach(t=>{t.addEventListener("click",()=>{g=t.dataset.tnFilter,j(i,s,e,d)})}),i.querySelectorAll("[data-tn-focus]").forEach(t=>{t.addEventListener("click",()=>{const[c,y,...$]=t.dataset.tnFocus.split(",");d.onFocusSkyTarget?.(Number(c),Number(y),$.join(","))})})}export{j as renderTonightView};
