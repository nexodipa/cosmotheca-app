import{$ as z,A as s,y as v,z as b,F as A,K as w,t as R,g as c,m as N}from"./grimoire-lore-Pr7jbL18.js";import{i as F}from"./synastry-pro-BoB6na4D.js";const g={es:{sunC:"Sol (Constelación)",moonC:"Luna (Constelación)",lunarPhase:"Fase Lunar",oblPrec:"Oblicuidad / Precesión",eclState:"Estado de eclipses",sect:"Secta",houses:"Casas",sunLabel:"Sol Natal / Activo",moonLabel:"Luna",lordYear:"Señor del Año",fortune:"Parte de la Fortuna",spirit:"Parte del Espíritu",lagna:"Lagna Sidéreo",moonNak:"Nakshatra Lunar",maha:"Mahadasha Activo",antar:"Antardasha",solarTerm:"Término solar (Jieqi)",moonMansion:"Mansión lunar (Xiu)",longCount:"Cuenta Larga",venusPhase:"Fase de Venus",mayaZod:"Zodiaco (Cód. París)",activeRaymi:"Raymi Activo",nextRaymi:"Próximo Raymi",riseSet:"Azimut Ortos / Ocasos",zenith:"Paso Cenital Solar",zeroShadow:"Sin sombra hoy",extraTrop:"Extratropical",corr:"Correlación GMT 584283"},en:{sunC:"Sun (Constellation)",moonC:"Moon (Constellation)",lunarPhase:"Lunar Phase",oblPrec:"Obliquity / Precession",eclState:"Eclipse status",sect:"Sect",houses:"Houses",sunLabel:"Natal / Active Sun",moonLabel:"Moon",lordYear:"Lord of the Year",fortune:"Part of Fortune",spirit:"Part of Spirit",lagna:"Sidereal Lagna",moonNak:"Lunar Nakshatra",maha:"Active Mahadasha",antar:"Antardasha",solarTerm:"Solar term (Jieqi)",moonMansion:"Lunar mansion (Xiu)",longCount:"Long Count",venusPhase:"Venus phase",mayaZod:"Zodiac (Paris Codex)",activeRaymi:"Active Raymi",nextRaymi:"Next Raymi",riseSet:"Sunrise / Sunset Az",zenith:"Solar Zenith Passage",zeroShadow:"Zero shadow today",extraTrop:"Extratropical",corr:"GMT 584283 Correlation"},ru:{sunC:"Солнце (созвездие)",moonC:"Луна (созвездие)",lunarPhase:"Фаза Луны",oblPrec:"Наклон / Прецессия",eclState:"Затмения",sect:"Секта",houses:"Дома",sunLabel:"Солнце",moonLabel:"Луна",lordYear:"Управитель года",fortune:"Жребий Фортуны",spirit:"Жребий Духа",lagna:"Сидер. Лагна",moonNak:"Накшатра Луны",maha:"Махадаша",antar:"Антардаша",solarTerm:"Солн. сезон (Цзеци)",moonMansion:"Стоянка Луны (Сю)",longCount:"Длинный счёт",venusPhase:"Фаза Венеры",mayaZod:"Зодиак (Париж. кодекс)",activeRaymi:"Активный Райми",nextRaymi:"След. Райми",riseSet:"Азимут восх. / зак.",zenith:"Зенитный проход Солнца",zeroShadow:"День без тени",extraTrop:"Вне тропиков",corr:"Корреляция GMT 584283"},de:{sunC:"Sonne (Sternbild)",moonC:"Mond (Sternbild)",lunarPhase:"Mondphase",oblPrec:"Schiefe / Präzession",eclState:"Finsternis-Status",sect:"Sekte",houses:"Häuser",sunLabel:"Sonne (natal/aktiv)",moonLabel:"Mond",lordYear:"Jahresherr",fortune:"Glückspunkt",spirit:"Geistpunkt",lagna:"Sider. Lagna",moonNak:"Mond-Nakshatra",maha:"Aktive Mahadasha",antar:"Antardasha",solarTerm:"Sonnenbegriff (Jieqi)",moonMansion:"Mondhaus (Xiu)",longCount:"Lange Zählung",venusPhase:"Venusphase",mayaZod:"Tierkreis (Pariser Kodex)",activeRaymi:"Aktives Raymi",nextRaymi:"Nächstes Raymi",riseSet:"Auf-/Untergang Az",zenith:"Solarer Zenitdurchgang",zeroShadow:"Schattenloser Tag",extraTrop:"Außertropisch",corr:"GMT 584283 Korrelation"},fr:{sunC:"Soleil (Constellation)",moonC:"Lune (Constellation)",lunarPhase:"Phase lunaire",oblPrec:"Obliquité / Précession",eclState:"État des éclipses",sect:"Secte",houses:"Maisons",sunLabel:"Soleil natal / actif",moonLabel:"Lune",lordYear:"Maître de l’année",fortune:"Part de Fortune",spirit:"Part d’Esprit",lagna:"Lagna sidéral",moonNak:"Nakshatra lunaire",maha:"Mahadasha active",antar:"Antardasha",solarTerm:"Terme solaire (Jieqi)",moonMansion:"Loge lunaire (Xiu)",longCount:"Compte long",venusPhase:"Phase de Vénus",mayaZod:"Zodiaque (Codex de Paris)",activeRaymi:"Raymi actif",nextRaymi:"Prochain Raymi",riseSet:"Azimut lever / coucher",zenith:"Passage zénithal solaire",zeroShadow:"Jour sans ombre",extraTrop:"Extratropical",corr:"Corrélation GMT 584283"},"zh-TW":{sunC:"太陽（星座）",moonC:"月亮（星座）",lunarPhase:"月相",oblPrec:"黃赤交角／歲差",eclState:"日月食狀態",sect:"晝夜盤屬性",houses:"宮位制",sunLabel:"本命／當前太陽",moonLabel:"月亮",lordYear:"小限年主星",fortune:"幸運點",spirit:"精神點",lagna:"恆星上升點",moonNak:"月亮二十七宿",maha:"當前大運",antar:"小運",solarTerm:"節氣",moonMansion:"二十八宿",longCount:"長紀曆",venusPhase:"金星相位",mayaZod:"馬雅黃道（巴黎古抄本）",activeRaymi:"當前 Raymi",nextRaymi:"下個 Raymi",riseSet:"日出／日落方位角",zenith:"太陽過天頂",zeroShadow:"無影之日",extraTrop:"回歸線外",corr:"GMT 584283 曆法對照"}};function V(m,r,S,h){const{astronomy:l,western:i,vedic:t,chinese:d,maya:o,andean:n}=r,a=g[c()]||g.es,u=r.shownBodies.find(e=>e.id==="sun"),p=r.shownBodies.find(e=>e.id==="moon"),f=z(l.lunar.diff_deg,28),x=s("houseShort"),k=c()==="zh-TW"?"歲":c()==="ru"?"л.":c()==="de"?"J.":c()==="en"?"y":"a",C=l.eclipse.isSolarEclipse?s("dashSolarEclipse",{t:l.eclipse.solarType}):l.eclipse.isLunarEclipse?s("dashLunarEclipse",{t:l.eclipse.lunarType}):s("dashNoEclipse"),P=u?v(u.lonDeg):i.bigThree.sun,T=p?v(p.lonDeg):i.bigThree.moon,L=v(r.houses.asc),$=i.lots?.fortune?v(i.lots.fortune.lonDeg??0):null,y=i.lots?.spirit?v(i.lots.spirit.lonDeg??0):null;m.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${s("dashTitle")}</h2>
        <p>${s("dashSub",{name:S.primaryProfile.name})}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="ghost-btn" id="dash-dossier">${s("dossierBtn")}</button>
      </div>
    </div>

    <div class="dash-grid">
      <!-- 1. IAU Astronomy -->
      <article class="trad-card">
        <div class="trad-card-head">
          <div>
            <h3>${s("dashIauTitle")}</h3>
            <div class="trad-sub">J2000 · BSC5P</div>
          </div>
          <div style="width:52px;height:52px;display:flex;align-items:center;justify-content:center">${f}</div>
        </div>
        <div class="metric-pair-grid">
          <div class="metric-cell"><div class="metric-label">${a.sunC}</div><div class="metric-value">${u?.iauConstellation.symbol||""} ${b(u?.iauConstellation)}</div></div>
          <div class="metric-cell"><div class="metric-label">${a.moonC}</div><div class="metric-value">${p?.iauConstellation.symbol||""} ${b(p?.iauConstellation)}</div></div>
          <div class="metric-cell"><div class="metric-label">${a.lunarPhase}</div><div class="metric-value">${(l.lunar.phase_fraction*100).toFixed(1)}% · ${l.lunar.age_days.toFixed(1)}d</div></div>
          <div class="metric-cell"><div class="metric-label">${a.oblPrec}</div><div class="metric-value">${l.obliquityDeg.toFixed(2)}° / +${l.precessionDeg.toFixed(2)}°</div></div>
        </div>
        <div class="insp-kv"><span class="insp-k">${a.eclState}</span><span class="insp-v">${C}</span></div>
        <div class="insp-kv"><span class="insp-k">${s("dashRetroNow")}</span><span class="insp-v">${r.retrogradeNow.map(e=>e.symbol).join(" ")||s("dashNone")}</span></div>
        <button type="button" class="ghost-btn" data-jump-view="sky_sphere">${s("dashOpenVault")}</button>
      </article>

      <!-- 2. Western & Hellenistic -->
      <article class="trad-card">
        <div class="trad-card-head">
          <div>
            <h3>${s("dashWestTitle")}</h3>
            <div class="trad-sub">${a.sect} ${A(i.sect)} · ${a.houses} ${w(r.houses.effectiveSystem)}</div>
          </div>
          <span style="color:var(--gold);font-size:20px">☉</span>
        </div>
        <div class="metric-pair-grid">
          <div class="metric-cell"><div class="metric-label">${a.sunLabel}</div><div class="metric-value">${P?.compact||"—"}</div></div>
          <div class="metric-cell"><div class="metric-label">${a.moonLabel}</div><div class="metric-value">${T?.compact||"—"}</div></div>
          <div class="metric-cell"><div class="metric-label">${s("inspAsc")}</div><div class="metric-value">${L?.compact||"—"}</div></div>
          <div class="metric-cell"><div class="metric-label">${a.lordYear} (${i.profection.ageYears}${k})</div><div class="metric-value" style="color:var(--gold)">${R(i.profection.timeLordId,i.profection.timeLordName)} (${x}${i.profection.house})</div></div>
        </div>
        <div class="insp-kv"><span class="insp-k">${a.fortune}</span><span class="insp-v">${$?$.text:i.lots.fortune.text}</span></div>
        <div class="insp-kv"><span class="insp-k">${a.spirit}</span><span class="insp-v">${y?y.text:i.lots.spirit.text}</span></div>
        <button type="button" class="ghost-btn" data-jump-view="year_tunnel">${s("dashOpenTunnel")}</button>
      </article>

      <!-- 3. Vedic Jyotish -->
      <article class="trad-card">
        <div class="trad-card-head">
          <div>
            <h3>${s("dashVedicTitle")}</h3>
            <div class="trad-sub">${t.ayanamshaName} (${t.ayanamshaDeg.toFixed(2)}°)</div>
          </div>
          <span style="color:var(--amber);font-size:18px">ॐ</span>
        </div>
        <div class="metric-pair-grid">
          <div class="metric-cell"><div class="metric-label">${a.lagna}</div><div class="metric-value">${t.lagna.rashi.name}</div></div>
          <div class="metric-cell"><div class="metric-label">${a.moonNak}</div><div class="metric-value">${t.moon.nakshatra.name} P${t.moon.pada}</div></div>
          <div class="metric-cell"><div class="metric-label">${a.maha}</div><div class="metric-value" style="color:${t.dasha.activeMahadasha.color}">${t.dasha.activeMahadasha.lord}</div></div>
          <div class="metric-cell"><div class="metric-label">${a.antar}</div><div class="metric-value">${t.dasha.activeAntardasha?.lord||"—"}</div></div>
        </div>
        <div class="insp-kv"><span class="insp-k">${s("inspTithi")} / Yoga</span><span class="insp-v">${t.panchanga.tithiName} · ${t.panchanga.yoga}</span></div>
        <div class="insp-kv"><span class="insp-k">Vara / Karana</span><span class="insp-v">${t.panchanga.vara.split(" ")[0]} · ${t.panchanga.karana}</span></div>
        <button type="button" class="ghost-btn" data-jump-trad="vedic">${s("dashOpenVedic")}</button>
      </article>

      <!-- 4. Chinese BaZi & Xiu -->
      <article class="trad-card">
        <div class="trad-card-head">
          <div>
            <h3>${s("dashChineseTitle")}</h3>
            <div class="trad-sub">${F(r.shownJd,c(),d.chineseCalendarLabel)}</div>
          </div>
          <span style="color:var(--rose);font-size:18px">${d.solarTerm.char}</span>
        </div>
        <div class="pillars-row">
          ${d.pillars.map((e,M)=>`
            <div class="pillar-card" style="padding:6px 4px">
              <div class="pillar-title" style="font-size:8.5px">${({es:["Año","Mes","Día","Hora"],en:["Year","Month","Day","Hour"],ru:["Год","Месяц","День","Час"],de:["Jahr","Monat","Tag","Stunde"],fr:["Année","Mois","Jour","Heure"],"zh-TW":["年柱","月柱","日柱","時柱"]}[c()]||["Año","Mes","Día","Hora"])[M]||e.title.split(" ")[0]}</div>
              <div class="pillar-char" style="font-size:20px;color:${e.stem.color}">${e.chars}</div>
              <div class="pillar-sub" style="font-size:8.5px">${N(e.animal)}</div>
            </div>
          `).join("")}
        </div>
        <div class="insp-kv"><span class="insp-k">${a.solarTerm}</span><span class="insp-v">${d.solarTerm.char} ${d.solarTerm.pinyin}</span></div>
        <div class="insp-kv"><span class="insp-k">${a.moonMansion}</span><span class="insp-v">${d.moonMansion.char} ${d.moonMansion.pinyin}</span></div>
        <button type="button" class="ghost-btn" data-jump-trad="chinese">${s("dashOpenChinese")}</button>
      </article>

      <!-- 5. Maya Cosmology -->
      <article class="trad-card">
        <div class="trad-card-head">
          <div>
            <h3>${s("dashMayaTitle")}</h3>
            <div class="trad-sub">${a.corr}</div>
          </div>
          <span style="color:var(--teal);font-family:var(--font-mono);font-size:12px">${o.lordOfNight.code}</span>
        </div>
        <div class="metric-pair-grid">
          <div class="metric-cell"><div class="metric-label">${a.longCount}</div><div class="metric-value" style="color:var(--teal)">${o.longCount.formatted}</div></div>
          <div class="metric-cell"><div class="metric-label">Tzolkin (260d)</div><div class="metric-value">${o.tzolkin.formatted}</div></div>
          <div class="metric-cell"><div class="metric-label">Haab’ (365d)</div><div class="metric-value">${o.haab.formatted}</div></div>
          <div class="metric-cell"><div class="metric-label">Venus</div><div class="metric-value">${o.venus.mayaName.split(" ")[0]} · ${o.venus.elongationDeg.toFixed(0)}°</div></div>
        </div>
        <div class="insp-kv"><span class="insp-k">${a.venusPhase}</span><span class="insp-v">${o.venus.phaseName}</span></div>
        <div class="insp-kv"><span class="insp-k">${a.mayaZod}</span><span class="insp-v">${o.sunZodiac.name}</span></div>
        <button type="button" class="ghost-btn" data-jump-trad="maya">${s("dashOpenMaya")}</button>
      </article>

      <!-- 6. Andean / Inca Cosmovision -->
      <article class="trad-card">
        <div class="trad-card-head">
          <div>
            <h3>${s("dashAndeanTitle")}</h3>
            <div class="trad-sub">Mayu · Yana Phuyu · Inti Watana</div>
          </div>
          <span style="color:var(--gold);font-size:18px">✦</span>
        </div>
        <div class="metric-pair-grid">
          <div class="metric-cell"><div class="metric-label">${a.activeRaymi}</div><div class="metric-value" style="color:var(--gold)">${n.activeRaymi.name}</div></div>
          <div class="metric-cell"><div class="metric-label">${a.nextRaymi}</div><div class="metric-value">${n.nextRaymi.name} (${n.daysToNextRaymi.toFixed(0)}d)</div></div>
          <div class="metric-cell"><div class="metric-label">Chakana (Crux)</div><div class="metric-value">${n.chakana.altitude>=0?s("visible"):s("belowHor")} (${n.chakana.altitude.toFixed(0)}°)</div></div>
          <div class="metric-cell"><div class="metric-label">Yacana (Llama)</div><div class="metric-value">${n.yacana.altitude>=0?s("visible"):s("belowHor")} (${n.yacana.altitude.toFixed(0)}°)</div></div>
        </div>
        <div class="insp-kv"><span class="insp-k">${a.riseSet}</span><span class="insp-v">${n.sunriseAz.toFixed(0)}° / ${n.sunsetAz.toFixed(0)}°</span></div>
        <div class="insp-kv"><span class="insp-k">${a.zenith}</span><span class="insp-v">${n.isZeroShadowDay?a.zeroShadow:n.inTropics?`Δ ${n.zenithDiff.toFixed(1)}°`:a.extraTrop}</span></div>
        <button type="button" class="ghost-btn" data-jump-trad="andean">${s("dashOpenAndean")}</button>
      </article>
    </div>
  `,m.querySelector("#dash-dossier")?.addEventListener("click",()=>h?.({action:"dossier"})),m.querySelectorAll("[data-jump-view]").forEach(e=>{e.addEventListener("click",()=>h?.({view:e.dataset.jumpView}))}),m.querySelectorAll("[data-jump-trad]").forEach(e=>{e.addEventListener("click",()=>h?.({traditionView:e.dataset.jumpTrad}))})}export{V as renderDashboardView};
