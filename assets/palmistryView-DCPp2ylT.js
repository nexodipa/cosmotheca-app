import{a as h,r as u}from"./palmistry-DVPyfvlg.js";import{A as e}from"./grimoire-lore-Pr7jbL18.js";function p(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const a={palmShape:"square",fingerLength:"long",heart:"curved",head:"sloping",life:"wide_arc",fate:"strong",mounts:{jupiter:"prominent",saturn:"balanced",apollo:"balanced",mercury:"balanced",mars:"balanced",luna:"prominent",venus:"balanced"},photoDataUrl:"",overlayOpacity:.78,overlayScale:1,mirrorHand:!1};function y(t,r,o){if(!t||!r)return;const s=new Image;s.onload=()=>{t.width=340,t.height=420;const c=t.getContext("2d");c.clearRect(0,0,340,420);const l=Math.max(340/s.width,420/s.height),v=s.width*l,n=s.height*l;c.save(),o&&(c.translate(340,0),c.scale(-1,1)),c.drawImage(s,(340-v)/2,(420-n)/2,v,n),c.restore()},s.src=r}function m(t,r,o,s={}){const g=o.lang||"es",$=o.theme||"noir",c=o.primaryProfile,l=h(a,r,g);t.innerHTML=`
    <div class="view-head-row">
      <div>
        <h2 class="reading-headline" style="margin:0">${e("palmTitle")}</h2>
        <p class="trad-sub" style="margin:4px 0 0">🔒 ${e("palmPrivacyBadge")}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="primary-btn" id="palm-export-card">▣ ${e("palmStoryCardBtn")}</button>
        <button type="button" class="ghost-btn" id="palm-save-journal">✎ ${e("saveToJournalBtn")}</button>
      </div>
    </div>

    <div class="palm-layout-grid">
      <section class="trad-card palm-stage-card">
        <div class="insp-title">
          <span>${e("palmGuideTitle")}</span>
          <div class="view-actions-inline" style="gap:6px">
            <label class="ghost-btn palm-upload-btn" for="palm-file-input">📷 ${e("palmUploadPhoto")}</label>
            <input type="file" id="palm-file-input" accept="image/*" hidden />
            ${a.photoDataUrl?'<button type="button" class="ghost-btn" id="palm-clear-photo">✕</button>':""}
          </div>
        </div>
        <div class="palm-canvas-wrap">
          ${a.photoDataUrl?'<canvas id="palm-photo-canvas" class="palm-photo-canvas"></canvas>':""}
          <div class="palm-svg-overlay" style="opacity:${a.photoDataUrl?a.overlayOpacity:1};transform:scale(${a.overlayScale}) ${a.mirrorHand?"scaleX(-1)":""}">
            ${u(l,{theme:$,overlayOnly:!!a.photoDataUrl,lang:g})}
          </div>
        </div>
        ${a.photoDataUrl?`
          <div class="palm-calib-bar">
            <label class="field"><span>${e("palmOverlayOpacity")}</span><input type="range" id="palm-op" min="0.2" max="1" step="0.05" value="${a.overlayOpacity}" /></label>
            <label class="field"><span>${e("palmOverlayScale")}</span><input type="range" id="palm-sc" min="0.7" max="1.25" step="0.02" value="${a.overlayScale}" /></label>
            <button type="button" class="ghost-btn" id="palm-mirror-btn">⇄ ${e("palmMirrorBtn")}</button>
          </div>
        `:`<p class="trad-sub" style="text-align:center;margin-top:8px">${e("palmTapMountHint")}</p>`}
      </section>

      <div class="palm-controls-stack">
        <section class="ornate-plate">
          <div class="reading-kicker">${p(l.elementLabel)}</div>
          <h3 class="reading-headline" style="color:${l.elementColor};margin:2px 0 6px">${p(l.handName)}</h3>
          <p class="reading-copy">${p(l.handTrait)}</p>
          ${l.natalLink?`<p class="palm-natal-link">✦ ${p(l.natalLink)}</p>`:""}
          <div class="trad-sub" style="margin-top:8px">◈ ${e("palmCrystalTip")}: <strong>${p(l.crystal)}</strong></div>
        </section>

        <section class="trad-card">
          <div class="insp-title"><span>${e("palmFormHead")}</span></div>
          <div class="palm-form-grid">
            <label class="field">
              <span>${e("palmShapeLabel")}</span>
              <select id="palm-shape" class="compact-select">
                <option value="square" ${a.palmShape==="square"?"selected":""}>${e("palmShapeSquare")}</option>
                <option value="rect" ${a.palmShape==="rect"?"selected":""}>${e("palmShapeRect")}</option>
              </select>
            </label>
            <label class="field">
              <span>${e("palmFingersLabel")}</span>
              <select id="palm-fingers" class="compact-select">
                <option value="short" ${a.fingerLength==="short"?"selected":""}>${e("palmFingersShort")}</option>
                <option value="long" ${a.fingerLength==="long"?"selected":""}>${e("palmFingersLong")}</option>
              </select>
            </label>
            <label class="field">
              <span>${e("palmLineHeart")}</span>
              <select id="palm-heart" class="compact-select">
                <option value="curved" ${a.heart==="curved"?"selected":""}>${e("palmOptCurved")}</option>
                <option value="straight" ${a.heart==="straight"?"selected":""}>${e("palmOptStraight")}</option>
                <option value="deep" ${a.heart==="deep"?"selected":""}>${e("palmOptDeep")}</option>
                <option value="forked" ${a.heart==="forked"?"selected":""}>${e("palmOptForked")}</option>
              </select>
            </label>
            <label class="field">
              <span>${e("palmLineHead")}</span>
              <select id="palm-head" class="compact-select">
                <option value="straight" ${a.head==="straight"?"selected":""}>${e("palmOptStraight")}</option>
                <option value="sloping" ${a.head==="sloping"?"selected":""}>${e("palmOptSloping")}</option>
                <option value="long" ${a.head==="long"?"selected":""}>${e("palmOptLong")}</option>
                <option value="short" ${a.head==="short"?"selected":""}>${e("palmOptShort")}</option>
              </select>
            </label>
            <label class="field">
              <span>${e("palmLineLife")}</span>
              <select id="palm-life" class="compact-select">
                <option value="wide_arc" ${a.life==="wide_arc"?"selected":""}>${e("palmOptWide")}</option>
                <option value="close_arc" ${a.life==="close_arc"?"selected":""}>${e("palmOptClose")}</option>
                <option value="deep" ${a.life==="deep"?"selected":""}>${e("palmOptDeep")}</option>
                <option value="chained" ${a.life==="chained"?"selected":""}>${e("palmOptChained")}</option>
              </select>
            </label>
            <label class="field">
              <span>${e("palmLineFate")}</span>
              <select id="palm-fate" class="compact-select">
                <option value="strong" ${a.fate==="strong"?"selected":""}>${e("palmOptStrong")}</option>
                <option value="mid_start" ${a.fate==="mid_start"?"selected":""}>${e("palmOptMidStart")}</option>
                <option value="branching" ${a.fate==="branching"?"selected":""}>${e("palmOptBranching")}</option>
                <option value="subtle" ${a.fate==="subtle"?"selected":""}>${e("palmOptSubtle")}</option>
              </select>
            </label>
          </div>
        </section>

        <section class="trad-card">
          <div class="insp-title"><span>${e("palmReadingLinesHead")}</span></div>
          <div class="palm-insight-list">
            <div class="palm-insight-row"><strong style="color:#ef8dc8">${e("palmLineHeart")}</strong><span>${p(l.lines.heart.text)}</span></div>
            <div class="palm-insight-row"><strong style="color:#8cb2ff">${e("palmLineHead")}</strong><span>${p(l.lines.head.text)}</span></div>
            <div class="palm-insight-row"><strong style="color:#6be2c2">${e("palmLineLife")}</strong><span>${p(l.lines.life.text)}</span></div>
            <div class="palm-insight-row"><strong style="color:var(--gold)">${e("palmLineFate")}</strong><span>${p(l.lines.fate.text)}</span></div>
          </div>
        </section>

        <section class="trad-card">
          <div class="insp-title"><span>${e("palmMountsHead")}</span><span class="trad-sub">${e("palmCycleMountHint")}</span></div>
          <div class="palm-mounts-grid">
            ${l.mounts.map(n=>`
              <button type="button" class="palm-mount-chip lvl-${n.level}" data-mount-btn="${n.id}">
                <span class="palm-mount-sym">${n.symbol}</span>
                <span>${p(n.localizedLabel)}</span>
                <small>${n.level==="prominent"?"▲":n.level==="subtle"?"▽":"●"}</small>
              </button>
            `).join("")}
          </div>
        </section>
      </div>
    </div>
  `,a.photoDataUrl&&y(t.querySelector("#palm-photo-canvas"),a.photoDataUrl,a.mirrorHand),t.querySelector("#palm-file-input")?.addEventListener("change",n=>{const i=n.target.files?.[0];if(!i)return;const d=new FileReader;d.onload=()=>{a.photoDataUrl=String(d.result||""),m(t,r,o,s)},d.readAsDataURL(i)}),t.querySelector("#palm-clear-photo")?.addEventListener("click",()=>{a.photoDataUrl="",m(t,r,o,s)}),t.querySelector("#palm-mirror-btn")?.addEventListener("click",()=>{a.mirrorHand=!a.mirrorHand,m(t,r,o,s)}),t.querySelector("#palm-op")?.addEventListener("input",n=>{a.overlayOpacity=Number(n.target.value);const i=t.querySelector(".palm-svg-overlay");i&&(i.style.opacity=String(a.overlayOpacity))}),t.querySelector("#palm-sc")?.addEventListener("input",n=>{a.overlayScale=Number(n.target.value);const i=t.querySelector(".palm-svg-overlay");i&&(i.style.transform=`scale(${a.overlayScale}) ${a.mirrorHand?"scaleX(-1)":""}`)});const v={"#palm-shape":"palmShape","#palm-fingers":"fingerLength","#palm-heart":"heart","#palm-head":"head","#palm-life":"life","#palm-fate":"fate"};for(const[n,i]of Object.entries(v))t.querySelector(n)?.addEventListener("change",d=>{a[i]=d.target.value,m(t,r,o,s)});t.querySelectorAll("[data-palm-mount], [data-mount-btn]").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.palmMount||n.dataset.mountBtn,d=a.mounts[i]||"balanced";a.mounts[i]=d==="subtle"?"balanced":d==="balanced"?"prominent":"subtle",m(t,r,o,s)})}),t.querySelector("#palm-export-card")?.addEventListener("click",()=>{s.onExportPalmistryCard?.(l,c)}),t.querySelector("#palm-save-journal")?.addEventListener("click",()=>{s.onSaveToJournal?.({title:`${l.handName} · ${e("palmTitle")}`,tag:e("palmTitle"),body:[l.handTrait,`${e("palmLineHeart")}: ${l.lines.heart.text}`,`${e("palmLineHead")}: ${l.lines.head.text}`,`${e("palmLineLife")}: ${l.lines.life.text}`,`${e("palmLineFate")}: ${l.lines.fate.text}`,l.natalLink].filter(Boolean).join(`

`)})})}export{m as renderPalmistryView};
