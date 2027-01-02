import{a5 as I,s as R,r as ee,a6 as te}from"./index-DRoE0AvV.js";import{A as t,h as ae,f as ie,I as se}from"./grimoire-lore-Pr7jbL18.js";import{c as G}from"./human-design-DL3ZS8Bc.js";import{h as le}from"./synastry-pro-BoB6na4D.js";import{c as re,a as ne,b as oe}from"./predictive-pro-DKWNOyLl.js";import{l as U,a as ce,b as de,i as pe,r as ue,u as me,d as be,e as ve,s as A,c as ge,f as ye,g as $e,h as he,j as fe,k as Se,m as we}from"./studio-pro-Dpmk3z9s.js";function i(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function xe(a,c="1995-03-21"){try{const r=new Date(`${c}T12:00:00Z`),u=(new Intl.DateTimeFormat("en-US",{timeZone:a,timeZoneName:"shortOffset"}).formatToParts(r).find(g=>g.type==="timeZoneName")?.value||"GMT").match(/GMT([+-]\d{1,2})(?::(\d{2}))?/);if(!u)return 0;const s=Number(u[1]),m=u[2]?Number(u[2])/60:0;return s>=0?s+m:s-m}catch{return-5}}function Ce(a){return new Promise(c=>{const r=new FileReader;r.onload=()=>{const n=String(r.result||"");if(a.type==="image/svg+xml"){c(n);return}const d=new Image;d.onload=()=>{const s=Math.min(1,360/Math.max(1,d.width)),m=document.createElement("canvas");m.width=Math.max(1,Math.round(d.width*s)),m.height=Math.max(1,Math.round(d.height*s)),m.getContext("2d").drawImage(d,0,0,m.width,m.height),c(m.toDataURL("image/png"))},d.onerror=()=>c(n),d.src=n},r.onerror=()=>c(""),r.readAsDataURL(a)})}let h="crm",j="",x=null,H=null,q="",B=!1;const W=["USD","EUR","MXN","COP","ARS","CLP","PEN","GBP","TWD"];function Le(a,c,r){const n=String(a||"").replace(/[^\d]/g,"");if(n.length<6)return"";const d=t("studioWaGreeting").replace("{name}",c||"").replace("{brand}",r||"Inner Oraculum");return`https://wa.me/${n}?text=${encodeURIComponent(d)}`}function b(a,c,r,n={}){n.initialTab&&(h=n.initialTab),n.initialReport&&(H=n.initialReport);const d=r.lang||"es",u=U(),s=ce(),m=de(),g=pe(),N=s.currency||"USD",M=s.reportPrices||{master_natal:35,synastry:45,annual_forecast:39,oracle_dossier:19},V=u.reduce((e,l)=>e+(Array.isArray(l.consultations)?l.consultations.length:0),0),J=u.reduce((e,l)=>{const o=Array.isArray(l.consultations)?l.consultations:[];return e+o.reduce((v,f)=>{const $=Number(M[f?.type]);return v+(Number.isFinite($)?$:Number(M.master_natal||0))},0)},0),K=g?`<span class="studio-tier-badge is-pro">${i(m.tier)} PRO ✓</span>`:'<span class="studio-tier-badge is-demo">DEMO</span>',P=j.trim().toLowerCase(),_=P?u.filter(e=>e.name.toLowerCase().includes(P)||e.cityName.toLowerCase().includes(P)||(e.tags||[]).some(l=>l.toLowerCase().includes(P))||e.email.toLowerCase().includes(P)):u,y=x?u.find(e=>e.id===x):null,Z=I.map(e=>`<option value="${e.id}" ${(y?.cityName||"Quito (Mitad del Mundo)").startsWith(e.name.split(" ")[0])?"selected":""}>${i(e.name)} (${i(e.country)})</option>`).join(""),k=[...r.profiles.map(e=>({kind:"prof",id:e.id,label:`★ ${e.name} (${e.dateStr})`,data:e})),...u.map(e=>({kind:"cli",id:e.id,label:`◎ ${e.name} (${e.dateStr})`,data:e}))],F=(e=0)=>k.map((l,o)=>`<option value="${o}" ${o===e?"selected":""}>${i(l.label)}</option>`).join(""),Q=(W.includes(N)?W:[N,...W]).map(e=>`<option value="${i(e)}" ${e===N?"selected":""}>${i(e)}</option>`).join(""),X=[{kind:"master_natal",kicker:`01 · ${t("studioKickMaster")}`,title:t("studioRepMasterNatal"),desc:t("studioRepMasterDesc")},{kind:"synastry",kicker:`02 · ${t("studioKickSyn")}`,title:t("studioRepSynastry"),desc:t("studioRepSynastryDesc")},{kind:"annual_forecast",kicker:`03 · ${t("studioKickAnn")}`,title:t("studioRepAnnual"),desc:t("studioRepAnnualDesc")},{kind:"oracle_dossier",kicker:`04 · ${t("studioKickOra")}`,title:t("studioRepOracle"),desc:t("studioRepOracleDesc")}];a.innerHTML=`
    <div class="view-head-row">
      <div>
        <h2 class="reading-headline" style="margin:0">${t("studioTitle")} ${K}</h2>
        <p class="trad-sub" style="margin:4px 0 0">${t("studioSub")}</p>
      </div>
      <div class="view-actions-inline">
        ${h==="crm"&&u.length?'<button type="button" class="ghost-btn" id="studio-export-csv">⬇ CSV</button>':""}
      </div>
    </div>

    <div class="editorial-tabs scrollable-tabs" role="tablist" style="margin:12px 0 16px">
      <button type="button" class="editorial-tab ${h==="crm"?"active":""}" data-st-tab="crm">◎ ${t("studioTabCrm")} (${u.length})</button>
      <button type="button" class="editorial-tab ${h==="reports"?"active":""}" data-st-tab="reports">⬇ ${t("studioTabReports")}</button>
      <button type="button" class="editorial-tab ${h==="branding"?"active":""}" data-st-tab="branding">✦ ${t("studioTabBranding")}</button>
      <button type="button" class="editorial-tab ${h==="license"?"active":""}" data-st-tab="license">🔑 ${t("studioTabLicense")}</button>
    </div>

    ${h==="crm"?`
      <div class="studio-crm-grid">
        <section class="trad-card">
          <div class="insp-title"><span>${y?t("studioEditClient"):t("studioNewClient")}</span>${y?'<button type="button" class="ghost-btn" id="cli-cancel-edit">✕</button>':""}</div>
          <form id="cli-form" class="studio-form">
            <label class="field"><span>${t("studioCliName")}</span><input type="text" id="cli-name" class="compact-input" value="${i(y?.name||"")}" required /></label>
            <div class="studio-row-2">
              <label class="field"><span>${t("birthDate")}</span><input type="date" id="cli-date" class="compact-input" value="${i(y?.dateStr||"1995-03-21")}" required /></label>
              <label class="field"><span>${t("birthTime")}</span><input type="time" id="cli-time" class="compact-input" value="${i(y?.timeStr||"12:00")}" required /></label>
            </div>
            <label class="field"><span>${t("birthCity")}</span><select id="cli-city" class="compact-select">${Z}</select></label>
            <div class="studio-row-2">
              <label class="field"><span>WhatsApp</span><input type="text" id="cli-wa" class="compact-input" value="${i(y?.whatsapp||"")}" placeholder="+593..." /></label>
              <label class="field"><span>Email</span><input type="email" id="cli-email" class="compact-input" value="${i(y?.email||"")}" placeholder="cliente@correo.com" /></label>
            </div>
            <label class="field"><span>${t("studioCliTags")}</span><input type="text" id="cli-tags" class="compact-input" value="${i((y?.tags||[]).join(", "))}" placeholder="VIP, Pareja, Anuario" /></label>
            <label class="field"><span>${t("studioCliNotes")}</span><textarea id="cli-notes" class="compact-input" rows="3">${i(y?.notes||"")}</textarea></label>
            <button type="submit" class="primary-btn">${t("saveBtn")}</button>
          </form>
        </section>

        <section class="trad-card">
          <div class="insp-title">
            <span>${t("studioClientsList")}</span>
            <input type="search" id="cli-search" class="compact-input" value="${i(j)}" placeholder="${t("studioSearchPh")}" style="max-width:210px" />
          </div>
          <div class="studio-cli-list">
            ${_.length===0?`<p class="trad-sub">${t("studioNoClients")}</p>`:_.map(e=>{const l=Le(e.whatsapp,e.name,s.brandName);return`
              <article class="studio-cli-card">
                <div class="trad-card-head">
                  <div>
                    <strong>${i(e.name)}</strong>
                    <div class="trad-sub">${i(e.dateStr)} ${i(e.timeStr)} · ${i(e.cityName)}</div>
                  </div>
                  <span class="trad-sub">${(e.consultations||[]).length} ses.</span>
                </div>
                ${(e.tags||[]).length?`<div class="hd-chip-row" style="margin:6px 0">${e.tags.map(o=>`<span class="hd-pill is-gold">${i(o)}</span>`).join("")}</div>`:""}
                ${e.notes?`<p class="trad-sub" style="margin:4px 0">${i(e.notes.slice(0,120))}</p>`:""}
                <div class="view-actions-inline" style="margin-top:8px;gap:6px;flex-wrap:wrap">
                  <button type="button" class="primary-btn" data-cli-load="${e.id}">${t("studioLoadChart")}</button>
                  ${l?`<a class="ghost-btn studio-wa-btn" href="${l}" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>`:""}
                  <button type="button" class="ghost-btn" data-cli-edit="${e.id}">${t("studioEditBtn")}</button>
                  <button type="button" class="ghost-btn" data-cli-del="${e.id}">✕</button>
                </div>
              </article>
            `}).join("")}
          </div>
        </section>
      </div>
    `:h==="reports"?`
      <div class="studio-rev-strip">
        <div class="studio-rev-kpi"><span>${t("studioRevClients")}</span><strong>${u.length}</strong></div>
        <div class="studio-rev-kpi"><span>${t("studioRevConsults")}</span><strong>${V}</strong></div>
        <div class="studio-rev-kpi is-gold"><span>${t("studioRevEst")}</span><strong id="studio-est-rev">${i(N)} ${J.toFixed(0)}</strong></div>
      </div>

      <section class="trad-card" style="margin-bottom:14px">
        <div class="insp-title"><span>${t("studioRepConfig")}</span><span class="trad-sub">${g?i(s.brandName):t("studioDemoWmBadge")}</span></div>
        <div class="studio-row-3">
          <label class="field"><span>${t("studioRepClientA")}</span><select id="rep-client-a" class="compact-select">${F(0)}</select></label>
          <label class="field"><span>${t("studioRepClientB")}</span><select id="rep-client-b" class="compact-select">${F(k.length>1?1:0)}</select></label>
          <label class="field"><span>${t("studioPaperTheme")}</span>
            <select id="rep-paper" class="compact-select">
              <option value="ivory" ${s.paperTheme==="ivory"?"selected":""}>${t("themeIvory")}</option>
              <option value="noir" ${s.paperTheme==="noir"?"selected":""}>${t("themeObsidian")}</option>
            </select>
          </label>
        </div>
        <div class="studio-row-2" style="margin-top:10px">
          <label class="field"><span>${t("studioRepNotes")}</span><textarea id="rep-notes" class="compact-input" rows="2" placeholder="${t("studioRepNotesPh")}"></textarea></label>
          <label class="field" style="max-width:160px"><span>${t("studioCurrency")}</span><select id="rep-currency" class="compact-select">${Q}</select></label>
        </div>
      </section>

      <div class="studio-reports-grid">
        ${X.map(e=>`
          <article class="ornate-plate studio-rep-card ${H===e.kind?"is-highlighted":""}">
            <div class="studio-rep-head">
              <div class="reading-kicker">${e.kicker}</div>
              <label class="studio-price-badge" title="${t("studioPriceHint")}">
                <span>${i(N)}</span>
                <input type="number" min="0" max="99999" step="1" class="studio-price-input" data-rep-price="${e.kind}" value="${M[e.kind]??0}" aria-label="${t("studioPriceHint")} ${e.title}" />
              </label>
            </div>
            <h3>${e.title}</h3>
            <p class="reading-copy">${e.desc}</p>
            <button type="button" class="primary-btn" data-gen-rep="${e.kind}">⬇ ${t("studioGenPdfBtn")}</button>
          </article>
        `).join("")}
      </div>
    `:h==="branding"?`
      <div class="studio-crm-grid">
        <section class="trad-card">
          <div class="insp-title"><span>${t("studioBrandSettings")}</span></div>
          <form id="brand-form" class="studio-form">
            <label class="field"><span>${t("studioBrandName")}</span><input type="text" id="br-name" class="compact-input" value="${i(s.brandName)}" /></label>
            <label class="field"><span>${t("studioBrandTagline")}</span><input type="text" id="br-tag" class="compact-input" value="${i(s.tagline)}" /></label>
            <label class="field"><span>${t("studioConsultant")}</span><input type="text" id="br-cons" class="compact-input" value="${i(s.consultantName)}" /></label>
            <div class="studio-row-2">
              <label class="field"><span>Instagram</span><input type="text" id="br-ig" class="compact-input" value="${i(s.instagram)}" placeholder="@inneroraculum" /></label>
              <label class="field"><span>WhatsApp</span><input type="text" id="br-wa" class="compact-input" value="${i(s.whatsapp)}" /></label>
            </div>
            <label class="field"><span>Website</span><input type="text" id="br-web" class="compact-input" value="${i(s.website)}" placeholder="inneroraculum.com" /></label>
            <label class="field"><span>${t("studioSignature")}</span><input type="text" id="br-sig" class="compact-input" value="${i(s.signature)}" placeholder="Con luz estelar," /></label>
            <div class="studio-row-2">
              <label class="field"><span>${t("studioPaperTheme")}</span>
                <select id="br-paper" class="compact-select">
                  <option value="ivory" ${s.paperTheme==="ivory"?"selected":""}>${t("themeIvory")}</option>
                  <option value="noir" ${s.paperTheme==="noir"?"selected":""}>${t("themeObsidian")}</option>
                </select>
              </label>
              <label class="field"><span>${t("studioAccentColor")}</span><input type="color" id="br-color" class="compact-input" value="${i(s.accentColor)}" style="height:38px;padding:2px" /></label>
            </div>
            <div class="view-actions-inline" style="gap:8px;flex-wrap:wrap">
              <label class="ghost-btn palm-upload-btn" for="br-logo-file">🖼 ${t("studioUploadLogo")}</label>
              <input type="file" id="br-logo-file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden />
              ${s.logoDataUrl?'<button type="button" class="ghost-btn" id="br-clear-logo">✕</button>':""}
              <button type="submit" class="primary-btn">${t("saveBtn")}</button>
            </div>
          </form>
        </section>
        <section class="ornate-plate studio-letterhead-preview" style="border-color:${i(s.accentColor)}">
          <div style="text-align:center">
            ${s.logoDataUrl?`<img src="${s.logoDataUrl}" alt="Logo" style="max-height:64px;max-width:200px;object-fit:contain" />`:ue({size:52,idPrefix:"studioPrevLogo"})}
            <div class="reading-kicker" style="color:${i(s.accentColor)};margin-top:10px">${i(s.brandName)}</div>
            <p class="trad-sub">${i(s.tagline)}</p>
            <hr style="border:0;border-top:1px solid var(--line-mid);margin:18px 0" />
            <p class="reading-copy" style="font-style:italic">${i(s.signature||"Inner Oraculum Studio")}</p>
            <p class="trad-sub">${[s.consultantName,s.instagram,s.whatsapp,s.website].filter(Boolean).map(i).join(" · ")||"IG · WhatsApp · Web"}</p>
          </div>
        </section>
      </div>
    `:`
      <section class="ornate-plate studio-license-card">
        <div class="reading-kicker">ECDSA P-256 · OFFLINE</div>
        <h3 class="reading-headline" style="margin:4px 0">${g?t("studioLicActiveHead"):t("studioLicDemoHead")}</h3>
        ${g?`
          <div class="hd-meta-matrix" style="margin:12px 0">
            <div class="hd-meta-cell"><span class="metric-label">Tier</span><strong>${i(m.tier)}</strong></div>
            <div class="hd-meta-cell"><span class="metric-label">${t("studioCliName")}</span><strong>${i(m.payload.holder)}</strong></div>
            <div class="hd-meta-cell"><span class="metric-label">ID</span><strong class="mono">${i(m.payload.id)}</strong></div>
            <div class="hd-meta-cell"><span class="metric-label">${t("studioLicExp")}</span><strong>${i(m.payload.exp||"∞")}</strong></div>
          </div>
          <button type="button" class="ghost-btn" id="lic-deactivate">${t("studioLicDeactivate")}</button>
        `:`
          <p class="reading-copy">${t("studioLicDemoBody")}</p>
          <textarea id="lic-input" class="compact-input mono" rows="3" placeholder="COSMO-STUDIO-..." style="margin:10px 0;font-size:12px"></textarea>
          <div class="view-actions-inline">
            <button type="button" class="primary-btn" id="lic-activate">🔑 ${t("studioLicVerifyBtn")}</button>
          </div>
        `}
        ${q?`<p style="margin-top:10px;color:${B?"var(--coral)":"var(--mint, #6be2c2)"}">${i(q)}</p>`:""}
      </section>
    `}
  `,a.querySelectorAll("[data-st-tab]").forEach(e=>{e.addEventListener("click",()=>{h=e.dataset.stTab,q="",b(a,c,r,{...n,initialTab:null})})}),a.querySelector("#cli-search")?.addEventListener("input",e=>{j=e.target.value;const l=e.target.selectionStart;b(a,c,r,{...n,initialTab:null});const o=a.querySelector("#cli-search");if(o){o.focus();try{o.setSelectionRange(l,l)}catch{}}}),a.querySelector("#cli-cancel-edit")?.addEventListener("click",()=>{x=null,b(a,c,r,{...n,initialTab:null})}),a.querySelector("#cli-form")?.addEventListener("submit",e=>{e.preventDefault();const l=a.querySelector("#cli-city").value,o=I.find(T=>T.id===l)||I[0],v=a.querySelector("#cli-date").value||"1995-03-21",f=a.querySelector("#cli-time").value||"12:00",[$,p,D]=v.split("-").map(Number),[O,C]=f.split(":").map(Number),w=xe(o.tz,v),L=se($,p,D,O,C,w);me({id:x||void 0,name:a.querySelector("#cli-name").value,dateStr:v,timeStr:f,tzOffset:w,cityName:o.name,lat:o.lat,lon:o.lon,jd:L,whatsapp:a.querySelector("#cli-wa").value,email:a.querySelector("#cli-email").value,tags:a.querySelector("#cli-tags").value,notes:a.querySelector("#cli-notes").value}),x=null,R(t("studioClientSaved")),b(a,c,r,{...n,initialTab:null})}),a.querySelectorAll("[data-cli-edit]").forEach(e=>{e.addEventListener("click",()=>{x=e.dataset.cliEdit,b(a,c,r,{...n,initialTab:null})})}),a.querySelectorAll("[data-cli-del]").forEach(e=>{e.addEventListener("click",()=>{be(e.dataset.cliDel),x===e.dataset.cliDel&&(x=null),b(a,c,r,{...n,initialTab:null})})}),a.querySelectorAll("[data-cli-load]").forEach(e=>{e.addEventListener("click",()=>{const l=U().find(o=>o.id===e.dataset.cliLoad);l&&n.onLoadClientAsProfile?.(l)})}),a.querySelector("#studio-export-csv")?.addEventListener("click",()=>{const e=ve(U()),l=new Blob([e],{type:"text/csv;charset=utf-8"}),o=URL.createObjectURL(l),v=document.createElement("a");v.href=o,v.download="cosmotheca-clientes-crm.csv",document.body.appendChild(v),v.click(),v.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3),R("CSV ✓")}),a.querySelector("#rep-currency")?.addEventListener("change",e=>{A({currency:e.target.value}),R(t("studioPricesSaved")),b(a,c,r,{...n,initialTab:null,initialReport:null})}),a.querySelectorAll("[data-rep-price]").forEach(e=>{e.addEventListener("change",()=>{const l=e.dataset.repPrice,o=Math.max(0,Math.min(99999,Number(e.value)||0));A({reportPrices:{[l]:o}}),R(t("studioPricesSaved")),b(a,c,r,{...n,initialTab:null,initialReport:null})})}),a.querySelectorAll("[data-gen-rep]").forEach(e=>{e.addEventListener("click",()=>{const l=e.dataset.genRep,o=Number(a.querySelector("#rep-client-a")?.value||0),v=Number(a.querySelector("#rep-client-b")?.value||0),f=a.querySelector("#rep-paper")?.value||s.paperTheme,$=a.querySelector("#rep-notes")?.value||"",p=k[o]?.data||r.primaryProfile,D=k[v]?.data||r.secondaryProfile||p,O=c?.shownJd??r.shownJd,C=String(p.name||"cliente").toLowerCase().replace(/[^a-z0-9]+/g,"-");let w="",L=`cosmotheca-${l}-${C}.html`;const T={...c,natalBodies:ie(p.jd,p.lat,p.lon,{includeNodes:!0}),natalHouses:ae(p.jd,p.lat,p.lon,r.houseSystem)};if(l==="master_natal"){const S=G(p.jd,d);w=ge(T,p,{branding:s,licensed:g,paperTheme:f,hd:S,notes:$,lang:d}),L=`carta-natal-maestra-${C}.html`}else if(l==="synastry"){const S=le(p,D,r.houseSystem,d,r.ayanamshaMode);w=ye(p,D,S,{branding:s,licensed:g,paperTheme:f,notes:$,lang:d}),L=`sinastria-pro-${C}.html`}else if(l==="annual_forecast"){const S=re(p,O,{lang:d,houseSystem:r.houseSystem}),Y=ne(p,O,r.houseSystem,d),E=oe(T,G(p.jd,d),d);w=$e(T,p,S,E,Y,{branding:s,licensed:g,paperTheme:f,notes:$,lang:d}),L=`anuario-12-meses-${C}.html`}else{const S=ee()[0]||null;w=he(p,S,T,{branding:s,licensed:g,paperTheme:f,notes:$,lang:d}),L=`dossier-oraculo-${C}.html`}let z=!1;k[o]?.kind==="cli"&&(fe(p.id,{type:l,summary:$||l}),z=!0),H=null,te(w,L),R(`${t("studioPdfReady")} ✓`),z?b(a,c,r,{...n,initialTab:null,initialReport:null}):a.querySelectorAll(".studio-rep-card.is-highlighted").forEach(S=>S.classList.remove("is-highlighted"))})}),a.querySelector("#br-logo-file")?.addEventListener("change",async e=>{const l=e.target.files?.[0];if(!l)return;const o=await Ce(l);A({logoDataUrl:o}),b(a,c,r,{...n,initialTab:null})}),a.querySelector("#br-clear-logo")?.addEventListener("click",()=>{A({logoDataUrl:""}),b(a,c,r,{...n,initialTab:null})}),a.querySelector("#brand-form")?.addEventListener("submit",e=>{e.preventDefault(),A({brandName:a.querySelector("#br-name").value,tagline:a.querySelector("#br-tag").value,consultantName:a.querySelector("#br-cons").value,instagram:a.querySelector("#br-ig").value,whatsapp:a.querySelector("#br-wa").value,website:a.querySelector("#br-web").value,signature:a.querySelector("#br-sig").value,paperTheme:a.querySelector("#br-paper").value,accentColor:a.querySelector("#br-color").value}),R(t("studioBrandSaved")),b(a,c,r,{...n,initialTab:null})}),a.querySelector("#lic-activate")?.addEventListener("click",async()=>{const e=a.querySelector("#lic-input")?.value||"",l=await Se(e);l.valid?(q=`${t("studioLicActivated")} (${l.tier} · ${l.payload.holder})`,B=!1):(q=`${t("studioLicInvalid")}: ${l.reason}`,B=!0),b(a,c,r,{...n,initialTab:null})}),a.querySelector("#lic-deactivate")?.addEventListener("click",()=>{we(),q=t("studioLicRemoved"),B=!1,b(a,c,r,{...n,initialTab:null})})}export{b as renderStudioProView};
