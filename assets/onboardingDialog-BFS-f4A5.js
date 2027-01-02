import{a5 as V,a8 as ve,a2 as $e,B as Se,g as Le,a9 as ke,s as ae,Y as xe,Z as Te}from"./index-DRoE0AvV.js";import{n as X,a0 as J,t as Ee,ab as Ne,u as we,y as ue,o as be,a as pe,I as me,g as Q,A as n,S as se,a9 as Ae,$ as Ie}from"./grimoire-lore-Pr7jbL18.js";import{M as qe}from"./personalAltar-BpeAhurO.js";import{r as ge}from"./studio-pro-Dpmk3z9s.js";import"./synastry-pro-BoB6na4D.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";const fe=["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"],Me=["fire","earth","air","water"],ye=["Fuego","Tierra","Aire","Agua"],ie={es:{s1:"{name}, tu esencia une Sol en {sun}, Luna en {moon} y Ascendente en {asc}, con predominio de {element} y Camino de Vida {lifePath}.",s2:"Desde {school} ({exp}), orientaré tu Altar, Oráculo y Agenda Áurea hacia {focus} y tu momento {rel}.",exp:{curious:"inicio consciente",practitioner:"práctica viva",adept:"estudio profundo"},rel:{solo:"contigo mismo",partnered:"en pareja",exploring:"abierto a nuevos vínculos",healing:"de sanación y cierre"},foc:{purpose:"propósito",love:"amor y vínculos",calm:"calma interior",craft:"creación y obra",clarity:"claridad mental"}},en:{s1:"{name}, your essence blends Sun in {sun}, Moon in {moon}, and {asc} Rising, led by {element} and Life Path {lifePath}.",s2:"Through {school} ({exp}), I will tune your Altar, Oracle, and Golden Planner toward {focus} and your {rel} season.",exp:{curious:"fresh curiosity",practitioner:"active practice",adept:"deep study"},rel:{solo:"self-centered",partnered:"partnered",exploring:"open to new bonds",healing:"healing"},foc:{purpose:"purpose",love:"love & bonds",calm:"inner calm",craft:"creative craft",clarity:"clarity"}},ru:{s1:"{name}, твоя природа соединяет Солнце в {sun}, Луну в {moon} и Асцендент в {asc}, стихию {element} и Число пути {lifePath}.",s2:"Через традицию {school} ({exp}) я настрою Алтарь, Оракул и Золотую повестку на {focus} и этап «{rel}».",exp:{curious:"первые шаги",practitioner:"живая практика",adept:"глубокое изучение"},rel:{solo:"опора на себя",partnered:"в паре",exploring:"открыт к новым связям",healing:"исцеление"},foc:{purpose:"призвание",love:"любовь и связи",calm:"внутренний покой",craft:"творчество и дело",clarity:"ясность ума"}},de:{s1:"{name}, dein Wesen vereint Sonne in {sun}, Mond in {moon} und Aszendent {asc}, geprägt von {element} und Lebenszahl {lifePath}.",s2:"Mit {school} ({exp}) stimme ich Altar, Orakel und Goldenen Planer auf {focus} und deine Phase ({rel}) ab.",exp:{curious:"Neubeginn",practitioner:"aktive Praxis",adept:"tiefes Studium"},rel:{solo:"für dich selbst",partnered:"in Partnerschaft",exploring:"offen für Begegnung",healing:"Heilung"},foc:{purpose:"Bestimmung",love:"Liebe & Bindung",calm:"innere Ruhe",craft:"Schaffen & Werk",clarity:"Klarheit"}},fr:{s1:"{name}, ton essence unit Soleil en {sun}, Lune en {moon} et Ascendant {asc}, portée par {element} et le Chemin de vie {lifePath}.",s2:"Avec {school} ({exp}), j’accorderai ton Autel, l’Oracle et l’Agenda Doré sur {focus} et ta période {rel}.",exp:{curious:"découverte",practitioner:"pratique vivante",adept:"étude profonde"},rel:{solo:"centrée sur toi",partnered:"en couple",exploring:"ouverte aux rencontres",healing:"de guérison"},foc:{purpose:"vocation",love:"amour et liens",calm:"calme intérieur",craft:"création",clarity:"clarté"}},"zh-TW":{s1:"{name}，你的本質交會於太陽{sun}、月亮{moon}與上升{asc}，由{element}與生命靈數 {lifePath} 牽引。",s2:"依循{school}（{exp}），我將為你校準祭壇、神諭與黃金行事曆，聚焦於{focus}與你此刻的階段（{rel}）。",exp:{curious:"初探之路",practitioner:"日常實修",adept:"深度研習"},rel:{solo:"專注自我",partnered:"伴侶同行",exploring:"敞開相遇",healing:"療癒修復"},foc:{purpose:"天命與志向",love:"愛情與關係",calm:"內在平靜",craft:"創作與實踐",clarity:"思緒澄明"}}};function he(i){const p=String(i||"").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!p)return{y:1994,m:5,d:12,safeStr:"1994-05-12"};const c=Math.max(1800,Math.min(2200,Number(p[1])||1994)),y=Math.max(1,Math.min(12,Number(p[2])||5)),g=Math.max(1,Math.min(31,Number(p[3])||12));return{y:c,m:y,d:g,safeStr:`${String(c).padStart(4,"0")}-${String(y).padStart(2,"0")}-${String(g).padStart(2,"0")}`}}function Pe(i,p=!1){if(p)return{hh:12,mm:0,safeStr:"12:00"};const c=String(i||"").trim().match(/^(\d{1,2}):(\d{2})$/);if(!c)return{hh:12,mm:0,safeStr:"12:00"};const y=Math.max(0,Math.min(23,Number(c[1])||0)),g=Math.max(0,Math.min(59,Number(c[2])||0));return{hh:y,mm:g,safeStr:`${String(y).padStart(2,"0")}:${String(g).padStart(2,"0")}`}}function re(i,p="2026-06-15T12:00:00Z"){try{const y=(new Intl.DateTimeFormat("en-US",{timeZone:i,timeZoneName:"shortOffset"}).formatToParts(new Date(p)).find(g=>g.type==="timeZoneName")?.value||"").match(/GMT([+-]\d+(?::\d+)?)/);if(y){const[g,k]=y[1].split(":"),h=Number(g);return h+(k?Number(k)/60*Math.sign(h||1):0)}}catch{}return null}function Be(){const i={cityId:"quito",lat:-.1807,lon:-78.4678,tzOffset:-5};try{const p=Intl.DateTimeFormat().resolvedOptions().timeZone||"",c=V.find(h=>h.tz===p);if(c){const h=re(c.tz)??Number((-new Date().getTimezoneOffset()/60).toFixed(2));return{cityId:c.id,lat:Number(c.lat.toFixed(4)),lon:Number(c.lon.toFixed(4)),tzOffset:h}}const y=Number((-new Date().getTimezoneOffset()/60).toFixed(2));let g=null,k=999;for(const h of V){const u=re(h.tz);if(u==null)continue;const o=Math.abs(u-y);o<k&&(k=o,g={cityId:h.id,lat:Number(h.lat.toFixed(4)),lon:Number(h.lon.toFixed(4)),tzOffset:u})}return g&&k<=1?g:{...i,tzOffset:Number.isFinite(y)?y:-5}}catch{return i}}function Ce(i,p=null){const c=p||Q(),{y,m:g,d:k,safeStr:h}=he(i),u=me(y,g,k,12,0,0),o=we("sun",u),M=X(o.lonDeg),N=Math.floor(M/30)%12,P=N%4,B=ue(M,c);return{signIdx:N,signName:pe(N,c),signGlyph:fe[N],element:be(ye[P],c),elementKey:Me[P],compact:B.compact,label:B.text,dateStr:h}}function le(i={},p=null){const c=ie[p||Q()]?p||Q():"es",{y,m:g,d:k,safeStr:h}=he(i.dateStr),u=!!i.unknownTime,{hh:o,mm:M,safeStr:N}=Pe(i.timeStr,u),P=Number.isFinite(Number(i.lat))?Math.max(-89,Math.min(89,Number(i.lat))):-.1807,B=Number.isFinite(Number(i.lon))?Math.max(-180,Math.min(180,Number(i.lon))):-78.4678,x=Number.isFinite(Number(i.tzOffset))?Math.max(-12,Math.min(14,Number(i.tzOffset))):-5,C=i.cityId?V.find(E=>E.id===i.cityId):null,I=i.cityName||(C?C.name.split(" (")[0]:`${P.toFixed(2)}°, ${B.toFixed(2)}°`),T={id:i.id||`p_${Date.now()}`,name:String(i.name||"").trim()||"Cosmotheca",cityName:I,cityId:C?C.id:i.cityId||"",lat:P,lon:B,tzOffset:x,jd:me(y,g,k,o,M,x),dateStr:h,timeStr:N},w=ve({primaryProfile:T,secondaryProfile:T,shownJd:T.jd,chartMode:"natal",houseSystem:"whole_sign",ayanamshaMode:"lahiri",includeDwarfs:!1,includeMinorAspects:!1,philosophy:"western",relocationCity:null}),D=w.natalBodies||w.shownBodies||[],e=D.find(E=>E.id==="sun"),O=D.find(E=>E.id==="moon"),W=X(e?.lonDeg??0),A=X(O?.lonDeg??0),Y=X(w.natalHouses?.asc??0),z=E=>{const G=Math.floor(E/30)%12,Z=ue(E,c);return{signIdx:G,signName:pe(G,c),glyph:fe[G],element:be(ye[G%4],c),label:Z.text,compact:Z.compact}},j=z(W),K=z(A),F={...z(Y),isNoonFallback:u},H=i.traditionPath||"eclectic",a=J(H,c),l=$e(D,c),f=new Date().getUTCFullYear(),L=Se(T,f,T.name,c),v={value:L.lifePath.value,meaning:L.lifePath.meaning},m=w.western?.profection||{house:1,timeLordId:"sun",timeLordName:"Sol"},r={house:m.house,lordId:m.timeLordId,lordName:Ee(m.timeLordId,m.timeLordName,c)},s=i.focus||"purpose",d=i.relationshipStatus||"solo",$=i.experienceLevel||"practitioner",S=ie[c],b=`${S.s1} ${S.s2}`.replaceAll("{name}",T.name).replaceAll("{sun}",j.signName).replaceAll("{moon}",K.signName).replaceAll("{asc}",F.signName).replaceAll("{element}",l.label).replaceAll("{lifePath}",String(v.value)).replaceAll("{school}",a.shortName).replaceAll("{exp}",S.exp[$]||S.exp.practitioner).replaceAll("{focus}",S.foc[s]||S.foc.purpose).replaceAll("{rel}",S.rel[d]||S.rel.solo),q=Le(H),_=Ne(c,H),R={philosophy:q.philosophy,oracleMode:q.oracleMode,skyCulture:q.skyCulture,ritualTitle:_[0]?.title||""};return{profile:T,sun:j,moon:K,asc:F,lunarDiffDeg:w.astronomy?.lunar?.diff_deg??90,school:a,dominantElement:l,lifePath:v,profection:r,soulPortrait:b,autoLinks:R}}const ce=5;let U;function Oe(){if(U!==void 0)return U;if(typeof window>"u"||!window.CSS?.supports?.("transition-behavior","allow-discrete")||!document.body)return!1;const i=document.createElement("div");return i.style.cssText="transition: display 1s allow-discrete !important; display: block;",document.body.appendChild(i),getComputedStyle(i).display,i.style.display="none",U=getComputedStyle(i).display==="block",i.remove(),U}function ze(){return!!(typeof window<"u"&&window.CSS?.supports?.("overlay","auto")&&Oe())}async function te(i){if(!(!i||!i.open)){if(!ze()){i.setAttribute("data-closing","");const p=i.getAnimations?i.getAnimations({subtree:!0}):[];if(p.length>0&&await Promise.race([Promise.allSettled(p.map(c=>c.finished)),new Promise(c=>setTimeout(c,420))]),!i.hasAttribute("data-closing"))return;i.removeAttribute("data-closing")}i.close()}}const de=()=>!!(typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches),t=i=>String(i??"").replace(/[<>&"]/g,p=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[p]);function De(i){return n({tarot:"oracleTabTarot",spanish:"oracleTabSpanish",iching:"oracleTabIChing",runes:"oracleTabRunes",pendulum:"oracleTabPendulum",geomancy:"oracleTabGeomancy",lenormand:"oracleTabLenormand",ogham:"oracleTabOgham",astragaloi:"oracleTabAstragaloi",kaucim:"oracleTabKauCim"}[i]||"oracleTabTarot")}function Fe(i){return n({western:"philWestern",iau:"philIau",vedic:"philVedic",chinese:"philChinese",maya:"philMaya",andean:"philAndean"}[i]||"philWestern")}function _e(){return`<div class="onb-hero-emblem" aria-hidden="true">${ge({size:128,idPrefix:"onbHeroLogo",animated:!0,showMedallion:!0})}</div>`}function Ye({getTheme:i,getPersonalState:p,onComplete:c,onSkip:y,onPreviewTheme:g,onPreviewLang:k,onChime:h}){const u=document.getElementById("onboarding-dialog"),o=document.getElementById("onboarding-body"),M=document.getElementById("btn-onboard-skip"),N=document.getElementById("btn-onboard-motion"),P=document.getElementById("onboard-step-badge"),B=document.getElementById("onboard-progress");let x=0,C="forward",I=!1,T=[],w=null,D=null;const e={name:"",dateStr:"1994-05-12",timeStr:"09:30",unknownTime:!1,cityId:"quito",lat:-.1807,lon:-78.4678,tzOffset:-5,traditionPath:"eclectic",focus:"purpose",relationshipStatus:"solo",experienceLevel:"practitioner",initialMood:"serene",todayIntention:"",voice:"mystic",theme:"noir",lang:"es"};function O(){for(const a of T)clearTimeout(a);T=[]}function W(){P&&(P.textContent=`${x+1} / ${ce}`),B&&B.querySelectorAll(".onb-prog-seg").forEach((l,f)=>{l.classList.toggle("done",f<x),l.classList.toggle("active",f===x)});const a=J(e.traditionPath,e.lang);if(u?.style.setProperty("--onb-accent",a.accent||"#a89bff"),M&&(M.textContent=n("onbSkipBtn")),N){const l=I?n("onbPlayMotion"):n("onbPauseMotion");N.textContent=I?`▶ ${l}`:`⏸ ${l}`,N.setAttribute("aria-label",l)}u?.classList.toggle("is-motion-paused",I)}function A(a){O(),C=a>=x?"forward":"back",x=Math.max(0,Math.min(ce-1,a)),h?.(),F()}function Y(a){O();const l=w||le(e,e.lang),f={...l.profile,id:D||l.profile.id,isStarter:!1};te(u),c?.({profile:f,focus:e.focus,voice:e.voice,traditionPath:e.traditionPath,relationshipStatus:e.relationshipStatus,experienceLevel:e.experienceLevel,initialMood:e.initialMood,todayIntention:e.todayIntention,theme:e.theme,lang:e.lang,targetView:a==="year_tunnel"?"year_tunnel":"altar"})}function z(){O(),te(u),y?.()}function j(a){const l=Ce(a,e.lang);return`
      <span class="onb-sun-glyph" aria-hidden="true">${l.signGlyph}</span>
      <span class="onb-sun-meta">
        <span class="onb-sun-kicker">${t(n("onbLiveSunPrefix"))}</span>
        <strong>${t(l.signName)} · ${t(l.element)}</strong>
      </span>
      <span class="onb-sun-deg">${t(l.compact)}</span>
    `}function K(a){const l=e.name||a.profile.name||"Cosmotheca",f=Ie(a.lunarDiffDeg,42),L=a.school,v=a.autoLinks||{};return`
      <div class="onb-stage is-reveal">
        <div class="onb-reveal-head">
          <div class="onb-reveal-moon onb-stagger" style="--stagger:0">${f}</div>
          <div class="onb-stagger" style="--stagger:1;min-width:0">
            <span class="onb-kicker">✦ ${t(L.icon)} ${t(L.shortName)}</span>
            <h2 class="onboard-title onb-reveal-title">${t(n("onbRevealTitle",{name:l}))}</h2>
            <p class="reading-copy" style="margin:4px 0 0">${t(n("onbRevealSub"))}</p>
          </div>
        </div>

        <div class="onb-big3-grid">
          <article class="onb-big3-card onb-stagger" style="--stagger:2">
            <span class="onb-big3-sym" aria-hidden="true">☉</span>
            <span class="trad-sub">${t(n("onbSunLbl"))}</span>
            <strong>${t(a.sun.glyph)} ${t(a.sun.signName)}</strong>
            <span class="onb-big3-deg">${t(a.sun.compact)} · ${t(a.sun.element)}</span>
          </article>
          <article class="onb-big3-card onb-stagger" style="--stagger:3">
            <span class="onb-big3-sym" aria-hidden="true">☽</span>
            <span class="trad-sub">${t(n("onbMoonLbl"))}</span>
            <strong>${t(a.moon.glyph)} ${t(a.moon.signName)}</strong>
            <span class="onb-big3-deg">${t(a.moon.compact)} · ${t(a.moon.element)}</span>
          </article>
          <article class="onb-big3-card onb-stagger" style="--stagger:4">
            <span class="onb-big3-sym" aria-hidden="true">↑</span>
            <span class="trad-sub">${t(n("onbAscLbl"))}</span>
            <strong>${t(a.asc.glyph)} ${t(a.asc.signName)}</strong>
            <span class="onb-big3-deg">${t(a.asc.compact)}${a.asc.isNoonFallback?` · ${t(n("onbNoonNote"))}`:""}</span>
          </article>
        </div>

        <div class="editorial-meta-ledger onb-ledger onb-stagger" style="--stagger:4">
          <span>${t(n("onbDomElementLbl"))}: <strong>${t(a.dominantElement?.label||"—")}</strong></span>
          <span>${t(n("onbLifePathLbl"))}: <strong>${t(a.lifePath?.value??"—")}</strong></span>
          <span>${t(n("houseShort"))}${t(a.profection?.house??1)} · <strong>${t(a.profection?.lordName||"")}</strong></span>
        </div>

        <article class="onb-soul-portrait onb-stagger" style="--stagger:5">
          <div class="metric-label">${t(n("onbSoulPortraitHead"))}</div>
          <p>${t(a.soulPortrait||"")}</p>
        </article>

        <div class="onb-seal-bar onb-stagger" style="--stagger:5; --school-accent:${L.accent}">
          <span class="grim-ritual-trad-badge" style="--badge-accent:${L.accent}">${L.icon} ${t(L.name)}</span>
          <span class="onb-seal-motto">${t(L.motto)}</span>
        </div>

        <div class="onb-autolink-bar onb-stagger" style="--stagger:6">
          <span class="metric-label">${t(n("onbAutoLinkedHead"))}:</span>
          <div class="onb-autolink-chips">
            <span>☉ ${t(Fe(v.philosophy))}</span>
            <span>◈ ${t(De(v.oracleMode))}</span>
            <span>☾ ${t(n("vGrimoire"))}</span>
            <span>◷ ${t(n("vPlanner"))}</span>
            <span>✎ ${t(n("vJournal"))}</span>
          </div>
        </div>

        <div class="onboard-foot onb-reveal-foot onb-stagger" style="--stagger:6">
          <button type="button" class="ghost-btn" id="onb-back">← ${t(n("onbBackBtn"))}</button>
          <div class="onb-reveal-ctas">
            <button type="button" class="ghost-btn" id="onb-enter-sky">${t(n("onbEnterSky"))}</button>
            <button type="button" class="primary-btn onb-cta-glow" id="onb-finish" autofocus>✦ ${t(n("onbEnterAltar"))}</button>
          </div>
        </div>
      </div>
    `}function F(){if(!o)return;W();const a=`onb-stage is-${C}`;if(x===0){o.innerHTML=`
        <div class="${a} onb-intro">
          ${_e()}
          <span class="onb-kicker onb-stagger" style="--stagger:0">${t(n("onbIntroKicker"))}</span>
          <h2 class="onb-hero-title onb-stagger" style="--stagger:1">${t(n("onbIntroTitle"))}</h2>
          <p class="reading-copy onb-hero-sub onb-stagger" style="--stagger:2">${t(n("onbIntroSub"))}</p>
          <div class="onb-feat-row onb-stagger" style="--stagger:3">
            <span>${t(n("onbFeat1"))}</span>
            <span>${t(n("onbFeat2"))}</span>
            <span>${t(n("onbFeat3"))}</span>
          </div>
          <div class="onb-lang-row onb-stagger" style="--stagger:4" role="group" aria-label="${t(n("tipLang"))}">
            ${se.map(v=>`
              <button type="button" class="mood-chip ${e.lang===v.id?"active":""}" data-onb-lang="${v.id}">${v.code}</button>
            `).join("")}
          </div>
          <div class="onb-intro-ctas onb-stagger" style="--stagger:5">
            <button type="button" class="primary-btn onb-cta-glow" id="onb-start" autofocus>✦ ${t(n("onbStartBtn"))}</button>
            <button type="button" class="ghost-btn" id="onb-intro-skip">${t(n("onbSkipBtn"))}</button>
          </div>
        </div>
      `,o.querySelectorAll("[data-onb-lang]").forEach(v=>{v.addEventListener("click",()=>{e.lang=v.dataset.onbLang,k?.(e.lang),F()})}),o.querySelector("#onb-start")?.addEventListener("click",()=>A(1)),o.querySelector("#onb-intro-skip")?.addEventListener("click",z);return}if(x===1){const v=`<option value="">${t(n("profCustomCoords"))}</option>`+V.map(b=>`<option value="${b.id}" ${b.id===e.cityId?"selected":""}>${t(b.name)} (${t(b.country)})</option>`).join("");o.innerHTML=`
        <div class="${a}">
          <h2 class="onboard-title onb-stagger" style="--stagger:0">${t(n("onbStep1Title"))}</h2>
          <p class="reading-copy onb-stagger" style="--stagger:1;margin-top:4px">${t(n("onbStep1Sub"))}</p>

          <div class="onb-live-sun onb-stagger" id="onb-live-sun" style="--stagger:2" aria-live="polite">
            ${j(e.dateStr)}
          </div>

          <form id="onb-form-1" class="dialog-grid onb-stagger" style="--stagger:3;margin-top:12px">
            <label class="field span-2">
              <span>${t(n("onbNameLbl"))}</span>
              <input type="text" id="onb-name" maxlength="40" required value="${t(e.name)}" placeholder="${t(n("onbNamePh"))}" autofocus />
            </label>
            <label class="field">
              <span>${t(n("profDate"))}</span>
              <input type="date" id="onb-date" required value="${t(e.dateStr)}" />
            </label>
            <label class="field">
              <span>${t(n("profTime"))}</span>
              <input type="time" id="onb-time" value="${t(e.timeStr)}" ${e.unknownTime?"disabled":"required"} />
            </label>
            <label class="inline-check span-2">
              <input type="checkbox" id="onb-unknown-time" ${e.unknownTime?"checked":""} />
              <span>${t(n("profUnknownTime"))}</span>
            </label>
            <label class="field span-2">
              <span>${t(n("profCity"))}</span>
              <div style="display:flex;gap:6px">
                <select id="onb-city" style="flex:1;min-width:0">${v}</select>
                <button type="button" class="ghost-btn" id="onb-gps">${t(n("gpsBtn"))}</button>
              </div>
            </label>
            <details class="dialog-advanced span-2">
              <summary>${t(n("profAdvancedCoords"))}</summary>
              <div class="dialog-grid" style="margin-top:8px">
                <label class="field">
                  <span>${t(n("profLat"))}</span>
                  <input type="number" id="onb-lat" step="0.0001" min="-89" max="89" required value="${e.lat}" />
                </label>
                <label class="field">
                  <span>${t(n("profLon"))}</span>
                  <input type="number" id="onb-lon" step="0.0001" min="-180" max="180" required value="${e.lon}" />
                </label>
                <label class="field span-2">
                  <span>${t(n("profTz"))}</span>
                  <input type="number" id="onb-tz" step="0.25" min="-12" max="14" required value="${e.tzOffset}" />
                </label>
              </div>
            </details>
            <div class="onboard-foot span-2">
              <button type="button" class="ghost-btn" id="onb-back">← ${t(n("onbBackBtn"))}</button>
              <div class="onb-foot-right">
                <span class="trad-sub onb-priv-chip">${t(n("onbPrivacyNote"))}</span>
                <button type="submit" class="primary-btn onb-cta-glow">${t(n("onbNextBtn"))} →</button>
              </div>
            </div>
          </form>
        </div>
      `;const m=o.querySelector("#onb-date"),r=o.querySelector("#onb-live-sun"),s=()=>{e.dateStr=m.value||e.dateStr,r&&(r.innerHTML=j(e.dateStr),r.classList.remove("is-pulse"),r.offsetWidth,r.classList.add("is-pulse"))};m?.addEventListener("input",s),m?.addEventListener("change",s);const d=o.querySelector("#onb-time"),$=o.querySelector("#onb-unknown-time");$?.addEventListener("change",()=>{e.unknownTime=$.checked,d&&(d.disabled=e.unknownTime,d.required=!e.unknownTime,e.unknownTime&&(d.value="12:00"))});const S=o.querySelector("#onb-city");S?.addEventListener("change",()=>{const b=V.find(E=>E.id===S.value);if(e.cityId=b?b.id:"",!b)return;e.lat=Number(b.lat.toFixed(4)),e.lon=Number(b.lon.toFixed(4));const q=o.querySelector("#onb-lat"),_=o.querySelector("#onb-lon"),R=o.querySelector("#onb-tz");q&&(q.value=e.lat),_&&(_.value=e.lon);try{const E=new Date(`${m?.value||"1994-05-12"}T12:00:00Z`),Z=(new Intl.DateTimeFormat("en-US",{timeZone:b.tz,timeZoneName:"shortOffset"}).formatToParts(E).find(ee=>ee.type==="timeZoneName")?.value||"").match(/GMT([+-]\d+(?::\d+)?)/);if(Z){const[ee,ne]=Z[1].split(":"),oe=Number(ee);e.tzOffset=oe+(ne?Number(ne)/60*Math.sign(oe||1):0),R&&(R.value=e.tzOffset)}}catch{}}),o.querySelector("#onb-gps")?.addEventListener("click",async()=>{try{const b=await ke();e.cityId="",S&&(S.value=""),e.lat=Number(b.lat.toFixed(4)),e.lon=Number(b.lon.toFixed(4)),e.tzOffset=Number((-new Date().getTimezoneOffset()/60).toFixed(2));const q=o.querySelector("#onb-lat"),_=o.querySelector("#onb-lon"),R=o.querySelector("#onb-tz");q&&(q.value=e.lat),_&&(_.value=e.lon),R&&(R.value=String(e.tzOffset).replace(/\.00$/,"")),ae(n("gpsSet",{lat:b.lat.toFixed(2),lon:b.lon.toFixed(2)}))}catch(b){ae(b?.message||n("gpsError"))}}),o.querySelector("#onb-back")?.addEventListener("click",()=>A(0)),o.querySelector("#onb-form-1")?.addEventListener("submit",b=>{b.preventDefault(),e.name=o.querySelector("#onb-name").value.trim(),e.dateStr=o.querySelector("#onb-date").value,e.unknownTime=!!o.querySelector("#onb-unknown-time")?.checked,e.timeStr=e.unknownTime?"12:00":o.querySelector("#onb-time")?.value||"12:00",e.cityId=o.querySelector("#onb-city").value,e.lat=Number(o.querySelector("#onb-lat")?.value??e.lat),e.lon=Number(o.querySelector("#onb-lon")?.value??e.lon),e.tzOffset=Number(o.querySelector("#onb-tz")?.value??e.tzOffset),e.name&&A(2)});return}if(x===2){const v=Ae(e.lang),m=J(e.traditionPath,e.lang),r=["purpose","love","calm","craft","clarity"];o.innerHTML=`
        <div class="${a}">
          <h2 class="onboard-title onb-stagger" style="--stagger:0">${t(n("onbTradTitle"))}</h2>
          <p class="reading-copy onb-stagger" style="--stagger:1;margin-top:4px">${t(n("onbTradSub",{name:e.name}))}</p>

          <div class="onboard-section onb-stagger" style="--stagger:2">
            <div class="metric-label">${t(n("onbTradPathLbl"))}</div>
            <div class="onb-trad-grid">
              ${v.map(s=>`
                <button
                  type="button"
                  class="onb-trad-card ${e.traditionPath===s.id?"active":""}"
                  style="--pill-accent:${s.accent}"
                  data-onb-trad="${s.id}"
                  aria-pressed="${e.traditionPath===s.id}"
                  title="${t(s.name)}"
                >
                  <span class="onb-trad-ico" aria-hidden="true">${s.icon}</span>
                  <span class="onb-trad-name">${t(s.shortName)}</span>
                </button>
              `).join("")}
            </div>
            <div class="onb-trad-motto" id="onb-trad-motto" style="--school-accent:${m.accent}">
              <strong>${m.icon} ${t(m.name)}</strong>
              <span>${t(m.motto)}</span>
            </div>
          </div>

          <div class="onboard-section onb-stagger" style="--stagger:3">
            <div class="metric-label">${t(n("vaultFocusLbl"))}</div>
            <div class="onb-focus-row">
              ${r.map(s=>`
                <button type="button" class="mood-chip ${e.focus===s?"active":""}" data-onb-focus="${s}" aria-pressed="${e.focus===s}">${t(n(`altarFocus_${s}`))}</button>
              `).join("")}
            </div>
          </div>

          <div class="onboard-section onb-stagger" style="--stagger:4">
            <div class="metric-label">${t(n("onbRelLbl"))}</div>
            <div class="onb-focus-row">
              ${xe.map(s=>`
                <button type="button" class="mood-chip ${e.relationshipStatus===s?"active":""}" data-onb-rel="${s}" aria-pressed="${e.relationshipStatus===s}">${t(n(`rel_${s}`))}</button>
              `).join("")}
            </div>
          </div>

          <div class="onboard-section onb-stagger" style="--stagger:5">
            <div class="metric-label">${t(n("onbExpLbl"))}</div>
            <div class="onb-focus-row">
              ${Te.map(s=>`
                <button type="button" class="mood-chip ${e.experienceLevel===s?"active":""}" data-onb-exp="${s}" aria-pressed="${e.experienceLevel===s}">${t(n(`exp_${s}`))}</button>
              `).join("")}
            </div>
          </div>

          <div class="onboard-foot">
            <button type="button" class="ghost-btn" id="onb-back">← ${t(n("onbBackBtn"))}</button>
            <button type="button" class="primary-btn onb-cta-glow" id="onb-next">${t(n("onbNextBtn"))} →</button>
          </div>
        </div>
      `,o.querySelectorAll("[data-onb-trad]").forEach(s=>{s.addEventListener("click",()=>{e.traditionPath=s.dataset.onbTrad||"eclectic";const d=J(e.traditionPath,e.lang);u?.style.setProperty("--onb-accent",d.accent||"#a89bff"),o.querySelectorAll("[data-onb-trad]").forEach(S=>{const b=S===s;S.classList.toggle("active",b),S.setAttribute("aria-pressed",String(b))});const $=o.querySelector("#onb-trad-motto");$&&($.style.setProperty("--school-accent",d.accent),$.innerHTML=`<strong>${d.icon} ${t(d.name)}</strong><span>${t(d.motto)}</span>`),h?.()})}),o.querySelectorAll("[data-onb-focus]").forEach(s=>{s.addEventListener("click",()=>{e.focus=s.dataset.onbFocus,o.querySelectorAll("[data-onb-focus]").forEach(d=>{const $=d===s;d.classList.toggle("active",$),d.setAttribute("aria-pressed",String($))})})}),o.querySelectorAll("[data-onb-rel]").forEach(s=>{s.addEventListener("click",()=>{e.relationshipStatus=s.dataset.onbRel,o.querySelectorAll("[data-onb-rel]").forEach(d=>{const $=d===s;d.classList.toggle("active",$),d.setAttribute("aria-pressed",String($))})})}),o.querySelectorAll("[data-onb-exp]").forEach(s=>{s.addEventListener("click",()=>{e.experienceLevel=s.dataset.onbExp,o.querySelectorAll("[data-onb-exp]").forEach(d=>{const $=d===s;d.classList.toggle("active",$),d.setAttribute("aria-pressed",String($))})})}),o.querySelector("#onb-back")?.addEventListener("click",()=>A(1)),o.querySelector("#onb-next")?.addEventListener("click",()=>A(3));return}if(x===3){const v=["mystic","practical","poetic"];o.innerHTML=`
        <div class="${a}">
          <h2 class="onboard-title onb-stagger" style="--stagger:0">${t(n("onbStep3Title"))}</h2>
          <p class="reading-copy onb-stagger" style="--stagger:1;margin-top:4px">${t(n("onbStep3Sub"))}</p>

          <div class="onboard-section onb-stagger" style="--stagger:2">
            <div class="metric-label">${t(n("onbMoodTodayLbl"))}</div>
            <div class="onb-focus-row">
              ${qe.map(r=>`
                <button type="button" class="mood-chip ${e.initialMood===r?"active":""}" data-onb-mood="${r}" aria-pressed="${e.initialMood===r}">${t(n(`mood_${r}`))}</button>
              `).join("")}
            </div>
            <label class="field" style="margin-top:4px">
              <span class="trad-sub">${t(n("onbTodayIntentLbl"))}</span>
              <input type="text" id="onb-today-intention" maxlength="120" value="${t(e.todayIntention)}" placeholder="${t(n("onbTodayIntentPh"))}" />
            </label>
          </div>

          <div class="onboard-section onb-stagger" style="--stagger:3">
            <div class="metric-label">${t(n("altarVoiceLbl"))}</div>
            <div class="onboard-choice-grid">
              ${v.map(r=>`
                <button type="button" class="onboard-choice ${e.voice===r?"active":""}" data-onb-voice="${r}" aria-pressed="${e.voice===r}">
                  <strong>${t(n(`voice_${r}`))}</strong>
                  <span class="trad-sub">${t(n(`voiceDesc_${r}`))}</span>
                </button>
              `).join("")}
            </div>
          </div>

          <div class="onboard-section onb-stagger" style="--stagger:4">
            <div class="metric-label">${t(n("tipTheme"))}</div>
            <div class="onboard-choice-grid onb-theme-grid">
              <button type="button" class="onboard-choice onb-theme-card ${e.theme==="noir"?"active":""}" data-onb-theme="noir" aria-pressed="${e.theme==="noir"}">
                <span class="onb-swatch-bar is-noir" aria-hidden="true"></span>
                <strong>${t(n("themeObsidian"))}</strong>
                <span class="trad-sub">#090A1A · #7C6BFF</span>
              </button>
              <button type="button" class="onboard-choice onb-theme-card ${e.theme==="ivory"?"active":""}" data-onb-theme="ivory" aria-pressed="${e.theme==="ivory"}">
                <span class="onb-swatch-bar is-ivory" aria-hidden="true"></span>
                <strong>${t(n("themeIvory"))}</strong>
                <span class="trad-sub">#F3F2FC · #5641E5</span>
              </button>
            </div>
          </div>

          <div class="onboard-section onb-stagger" style="--stagger:5">
            <div class="metric-label">${t(n("tipLang"))}</div>
            <div class="mood-grid">
              ${se.map(r=>`
                <button type="button" class="mood-chip ${e.lang===r.id?"active":""}" data-onb-lang="${r.id}">${r.code} · ${r.label}</button>
              `).join("")}
            </div>
          </div>

          <div class="onboard-foot">
            <button type="button" class="ghost-btn" id="onb-back">← ${t(n("onbBackBtn"))}</button>
            <button type="button" class="primary-btn onb-cta-glow" id="onb-calc">✦ ${t(n("onbCalcBtn"))}</button>
          </div>
        </div>
      `;const m=o.querySelector("#onb-today-intention");m?.addEventListener("input",()=>{e.todayIntention=m.value}),o.querySelectorAll("[data-onb-mood]").forEach(r=>{r.addEventListener("click",()=>{e.initialMood=r.dataset.onbMood,o.querySelectorAll("[data-onb-mood]").forEach(s=>{const d=s===r;s.classList.toggle("active",d),s.setAttribute("aria-pressed",String(d))})})}),o.querySelectorAll("[data-onb-voice]").forEach(r=>{r.addEventListener("click",()=>{e.voice=r.dataset.onbVoice,o.querySelectorAll("[data-onb-voice]").forEach(s=>{const d=s===r;s.classList.toggle("active",d),s.setAttribute("aria-pressed",String(d))})})}),o.querySelectorAll("[data-onb-theme]").forEach(r=>{r.addEventListener("click",()=>{e.theme=r.dataset.onbTheme,g?.(e.theme),o.querySelectorAll("[data-onb-theme]").forEach(s=>{const d=s===r;s.classList.toggle("active",d),s.setAttribute("aria-pressed",String(d))})})}),o.querySelectorAll("[data-onb-lang]").forEach(r=>{r.addEventListener("click",()=>{e.todayIntention=m?.value||e.todayIntention,e.lang=r.dataset.onbLang,k?.(e.lang),F()})}),o.querySelector("#onb-back")?.addEventListener("click",()=>{e.todayIntention=m?.value||e.todayIntention,A(2)}),o.querySelector("#onb-calc")?.addEventListener("click",()=>{e.todayIntention=(m?.value||e.todayIntention||"").trim(),A(4)});return}w=le(e,e.lang);const l=I||de(),f=()=>{O(),o.innerHTML=K(w),o.querySelector("#onb-back")?.addEventListener("click",()=>A(3)),o.querySelector("#onb-enter-sky")?.addEventListener("click",()=>Y("year_tunnel")),o.querySelector("#onb-finish")?.addEventListener("click",()=>Y("altar"))};if(l){f();return}o.innerHTML=`
      <div class="onb-stage onb-calc-wrap" aria-live="polite">
        <div class="onb-calc-ring" aria-hidden="true">
          <div class="onb-calc-stack">
            <svg viewBox="0 0 140 140" width="136" height="136" fill="none">
              <circle cx="70" cy="70" r="60" stroke="currentColor" stroke-opacity="0.16" stroke-width="4"/>
              <circle class="onb-calc-arc" cx="70" cy="70" r="60" stroke="var(--onb-accent, #a89bff)" stroke-width="4" stroke-linecap="round" stroke-dasharray="377" stroke-dashoffset="377" transform="rotate(-90 70 70)"/>
              <circle class="onb-crest-ring-a" cx="70" cy="70" r="46" stroke="#f3d58d" stroke-opacity="0.52" stroke-width="1" stroke-dasharray="2 5"/>
            </svg>
            <div class="onb-calc-center-logo">${ge({size:58,idPrefix:"onbCalcLogo",showMedallion:!0})}</div>
          </div>
        </div>
        <h2 class="onboard-title">${t(n("onbCalcTitle"))}</h2>
        <p class="reading-copy onb-calc-msg" id="onb-calc-msg">${t(n("onbCalc1"))}</p>
        <button type="button" class="ghost-btn" id="onb-reveal-now">${t(n("onbRevealNowBtn"))}</button>
      </div>
    `,o.querySelector("#onb-reveal-now")?.addEventListener("click",f);const L=o.querySelector("#onb-calc-msg");T.push(setTimeout(()=>{L&&(L.textContent=n("onbCalc2"))},680)),T.push(setTimeout(()=>{L&&(L.textContent=n("onbCalc3"))},1360)),T.push(setTimeout(()=>f(),2080))}N?.addEventListener("click",()=>{I=!I,W()}),M?.addEventListener("click",z),u?.addEventListener("cancel",a=>{a.preventDefault(),z()});let H=!1;return u?.addEventListener("pointerdown",a=>{const l=u.getBoundingClientRect();H=a.clientX<l.left||a.clientX>l.right||a.clientY<l.top||a.clientY>l.bottom}),u?.addEventListener("pointerup",a=>{const l=u.getBoundingClientRect(),f=a.clientX<l.left||a.clientX>l.right||a.clientY<l.top||a.clientY>l.bottom;H&&f&&z()}),{open(a=null){O(),x=0,C="forward",w=null,I=de(),e.theme=i?.()==="ivory"?"ivory":"noir",e.lang=Q();const l=p?.()||{};if(e.traditionPath=l.traditionPath||"eclectic",e.focus=l.focus||"purpose",e.voice=l.voice||"mystic",e.relationshipStatus=l.relationshipStatus||"solo",e.experienceLevel=l.experienceLevel||"practitioner",e.initialMood="serene",e.todayIntention="",a&&!a.isStarter&&a.id!=="quito_demo")D=a.id,e.name=a.name||"",e.dateStr=a.dateStr||"1994-05-12",e.timeStr=a.timeStr||"09:30",e.unknownTime=!1,e.cityId=a.cityId||"",e.lat=a.lat??-.1807,e.lon=a.lon??-78.4678,e.tzOffset=a.tzOffset??-5;else{D=null;const f=Be();e.cityId=f.cityId,e.lat=f.lat,e.lon=f.lon,e.tzOffset=f.tzOffset}F(),u?.removeAttribute("data-closing"),u&&!u.open&&u.showModal()},isOpen(){return!!u?.open},close(){O(),te(u)}}}export{Ye as setupOnboardingDialog};
