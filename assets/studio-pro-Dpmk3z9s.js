import{r as j,a as q}from"./human-design-DL3ZS8Bc.js";import{f as J,r as Q,a as Z}from"./synastry-pro-BoB6na4D.js";import{r as Y}from"./predictive-pro-DKWNOyLl.js";import{a as x,t as F}from"./grimoire-lore-Pr7jbL18.js";function X({size:e=32,idPrefix:o="cosmoLogo",animated:n=!1,showMedallion:t=!1,className:r="",ariaLabel:s=""}={}){const l=Math.max(12,Math.round(Number(e)||32)),i=String(o||"cosmoLogo").replace(/[^a-zA-Z0-9_-]/g,""),c=`${i}_grad`,d=`${i}_bg`,p=`${i}_glow`,g=`${i}_moonMask`,f=n?' class="onb-crest-ring-a"':"",m=n?' class="onb-crest-ring-b"':"",h=n?' class="onb-crest-orbit"':"",u=n?' class="onb-crest-orbit-2"':"",y=n?' class="onb-crest-star"':"",S=s?`role="img" aria-label="${String(s).replace(/[<>&"]/g,b=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[b])}"`:'aria-hidden="true"',C=r?` class="${r}"`:"",k=t?`
      <rect x="6" y="6" width="148" height="148" rx="38" fill="url(#${d})"/>
      <ellipse cx="64" cy="54" rx="52" ry="48" fill="url(#${p})" opacity="0.72"/>
      <rect x="6.75" y="6.75" width="146.5" height="146.5" rx="37.25" stroke="url(#${c})" stroke-opacity="0.48" stroke-width="1.5"/>
    `:`<circle cx="80" cy="80" r="38" fill="url(#${p})" opacity="0.58"/>`;return`<svg${C} viewBox="0 0 160 160" width="${l}" height="${l}" fill="none" xmlns="http://www.w3.org/2000/svg" ${S}>
  <defs>
    <linearGradient id="${c}" x1="18" y1="18" x2="142" y2="142" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7c6bff"/>
      <stop offset="52%" stop-color="var(--onb-accent, #c97bff)"/>
      <stop offset="100%" stop-color="#f3d58d"/>
    </linearGradient>
    <radialGradient id="${d}" cx="0.38" cy="0.28" r="0.88">
      <stop offset="0%" stop-color="#251d5e"/>
      <stop offset="58%" stop-color="#120f2e"/>
      <stop offset="100%" stop-color="#090a1a"/>
    </radialGradient>
    <radialGradient id="${p}" cx="0.5" cy="0.45" r="0.52">
      <stop offset="0%" stop-color="#9e7bff" stop-opacity="0.62"/>
      <stop offset="55%" stop-color="#c97bff" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0d0c24" stop-opacity="0"/>
    </radialGradient>
    <mask id="${g}">
      <rect width="160" height="160" fill="#000"/>
      <circle cx="77" cy="80" r="31" fill="#fff"/>
      <circle cx="88" cy="70" r="25" fill="#000"/>
    </mask>
  </defs>
  ${k}
  <circle${f} cx="80" cy="80" r="62" stroke="url(#${c})" stroke-opacity="0.52" stroke-width="1.35" stroke-dasharray="3.5 5.5"/>
  <circle${m} cx="80" cy="80" r="51" stroke="url(#${c})" stroke-opacity="0.34" stroke-width="1.15"/>
  <ellipse${h} cx="80" cy="80" rx="57" ry="21" transform="rotate(-24 80 80)" stroke="url(#${c})" stroke-opacity="0.74" stroke-width="1.35"/>
  <ellipse${u} cx="80" cy="80" rx="51" ry="17" transform="rotate(34 80 80)" stroke="url(#${c})" stroke-opacity="0.38" stroke-width="0.95"/>
  <line x1="80" y1="12" x2="80" y2="18.5" stroke="#cfc6ff" stroke-opacity="0.82" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="80" y1="141.5" x2="80" y2="148" stroke="#cfc6ff" stroke-opacity="0.82" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="12" y1="80" x2="18.5" y2="80" stroke="#cfc6ff" stroke-opacity="0.82" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="141.5" y1="80" x2="148" y2="80" stroke="#cfc6ff" stroke-opacity="0.82" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="77" cy="80" r="31" fill="#f7f8ff" mask="url(#${g})"/>
  <path${y} d="M92 48 L95.7 61 L108.5 64.7 L95.7 68.4 L92 81.4 L88.3 68.4 L75.5 64.7 L88.3 61 Z" fill="url(#${c})"/>
  <path d="M92 52 L94.4 61.7 L104 64.7 L94.4 67.7 L92 77.4 L89.6 67.7 L80 64.7 L89.6 61.7 Z" fill="#f7f8ff" fill-opacity="0.92"/>
  <path d="M51 45 L52.6 50.4 L58 52 L52.6 53.6 L51 59 L49.4 53.6 L44 52 L49.4 50.4 Z" fill="#f3d58d"/>
  <circle cx="116" cy="112" r="2.2" fill="#a89bff"/>
  <circle cx="46" cy="116" r="1.7" fill="#7ab8ff"/>
</svg>`}function L(e,o,n,t,r){e.beginPath();for(let s=0;s<8;s++){const l=s*Math.PI/4-Math.PI/2,i=s%2===0?t:r,c=o+Math.cos(l)*i,d=n+Math.sin(l)*i;s===0?e.moveTo(c,d):e.lineTo(c,d)}e.closePath()}function me(e,o,n,t,r={}){const s=!!r.isIvory,l=s?"#2b2166":"#120f2e",i="#7c6bff",c="#c97bff",d="#f3d58d",p="#f7f8ff",g="#f7f8ff";e.save(),e.translate(o,n);const f=e.createRadialGradient(-t*.18,-t*.22,t*.08,0,0,t*1.18);f.addColorStop(0,s?"rgba(105, 86, 255, 0.36)":"rgba(124, 107, 255, 0.42)"),f.addColorStop(.58,s?"rgba(201, 123, 255, 0.16)":"rgba(201, 123, 255, 0.22)"),f.addColorStop(1,"rgba(13, 12, 36, 0)"),e.fillStyle=f,e.beginPath(),e.arc(0,0,t*1.18,0,Math.PI*2),e.fill();const m=e.createRadialGradient(-t*.28,-t*.3,t*.05,0,0,t*.96);m.addColorStop(0,s?"#3c2e91":"#251d5e"),m.addColorStop(.62,l),m.addColorStop(1,s?"#1a1540":"#090a1a"),e.fillStyle=m,e.beginPath(),e.arc(0,0,t*.96,0,Math.PI*2),e.fill();const h=e.createLinearGradient(-t,-t,t,t);h.addColorStop(0,i),h.addColorStop(.55,c),h.addColorStop(1,d),e.strokeStyle=h,e.lineWidth=Math.max(1.2,t*.048),e.beginPath(),e.arc(0,0,t*.92,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(207, 198, 255, 0.45)",e.lineWidth=Math.max(.8,t*.022),e.beginPath(),e.arc(0,0,t*.76,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(207, 198, 255, 0.85)",e.lineWidth=Math.max(1,t*.032);for(let P=0;P<360;P+=90){const $=P*Math.PI/180;e.beginPath(),e.moveTo(Math.cos($)*t*.92,Math.sin($)*t*.92),e.lineTo(Math.cos($)*t*1.04,Math.sin($)*t*1.04),e.stroke()}e.save(),e.rotate(-24*Math.PI/180),e.strokeStyle=h,e.globalAlpha=.72,e.lineWidth=Math.max(.9,t*.028),e.beginPath(),e.ellipse(0,0,t*.72,t*.27,0,0,Math.PI*2),e.stroke(),e.restore();const u=t*.44,y=-t*.04,S=t*.14,C=-t*.13,k=t*.36;e.fillStyle=g,e.beginPath(),e.arc(y,0,u,0,Math.PI*2),e.fill();const b=e.createRadialGradient(-t*.28,-t*.3,t*.05,0,0,t*.96);b.addColorStop(0,s?"#3c2e91":"#251d5e"),b.addColorStop(.62,l),b.addColorStop(1,s?"#1a1540":"#090a1a"),e.fillStyle=b,e.beginPath(),e.arc(S,C,k,0,Math.PI*2),e.fill(),e.fillStyle="rgba(168, 155, 255, 0.75)",L(e,t*.19,-t*.17,t*.3,t*.085),e.fill(),e.fillStyle=p,L(e,t*.19,-t*.17,t*.23,t*.06),e.fill(),e.fillStyle=d,L(e,-t*.36,-t*.34,t*.13,t*.036),e.fill(),e.restore()}const G={kty:"EC",crv:"P-256",x:"jpg9EwWDJQ_xxzialTedAywT587B6AVBzzagdJWrhxE",y:"ip0H5C0SxHMTuTfUwbdqkfD9Qd2n1CRPJlmie6_GNbw",ext:!0,key_ops:["verify"]},ee=new Set(["PRO","STUDIO"]),z="COSMO";function te(){const o=(typeof globalThis<"u"?globalThis:null)?.crypto?.subtle;if(!o)throw new Error("Web Crypto subtle API is unavailable in this environment.");return o}function ae(e){return new TextDecoder().decode(e)}function W(e){const o=String(e??"").trim();if(!/^[A-Za-z0-9_-]+$/.test(o))throw new Error("Invalid base64url encoding");const n=o.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((o.length+3)%4);if(typeof Buffer<"u")return new Uint8Array(Buffer.from(n,"base64"));const t=atob(n),r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}function ne(e){const o=String(e??"").trim().replace(/\s+/g,"");if(!o)return{ok:!1,reason:"empty"};const n=o.split(".");if(n.length!==2)return{ok:!1,reason:"format"};const[t,r]=n,s=t.indexOf("-"),l=t.indexOf("-",s+1);if(s<0||l<0)return{ok:!1,reason:"format"};const i=t.slice(0,s).toUpperCase(),c=t.slice(s+1,l).toUpperCase(),d=t.slice(l+1);if(i!==z||!ee.has(c)||!d||!r)return{ok:!1,reason:"format"};try{const p=W(d),g=W(r);if(g.length!==64)return{ok:!1,reason:"signature_length"};const f=ae(p),m=JSON.parse(f);return!m||typeof m!="object"||m.v!==1?{ok:!1,reason:"payload_schema"}:String(m.tier||"").toUpperCase()!==c?{ok:!1,reason:"tier_mismatch"}:!m.holder||!m.id?{ok:!1,reason:"payload_missing_fields"}:{ok:!0,tier:c,payload:m,payloadStr:f,payloadBytes:p,sigBytes:g,token:`${z}-${c}-${d}.${r}`}}catch{return{ok:!1,reason:"decode_error"}}}function E(e,o=new Date){if(!e?.exp)return!1;const n=String(e.exp).trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(n))return!1;const t=o.toISOString().slice(0,10);return n<t}function oe(e=G){return!!(e&&e.kty==="EC"&&e.crv==="P-256"&&typeof e.x=="string"&&typeof e.y=="string"&&!e.x.startsWith("REPLACE_")&&!e.y.startsWith("REPLACE_"))}async function re(e,o=null){const n=ne(e);if(!n.ok)return{valid:!1,tier:null,payload:null,expired:!1,reason:n.reason};const t=o||G;if(!oe(t))return{valid:!1,tier:n.tier,payload:n.payload,expired:!1,reason:"key_not_configured"};try{const r=te(),s={kty:t.kty,crv:t.crv,x:t.x,y:t.y,ext:!0,key_ops:["verify"]},l=await r.importKey("jwk",s,{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]);return await r.verify({name:"ECDSA",hash:{name:"SHA-256"}},l,n.sigBytes,n.payloadBytes)?E(n.payload)?{valid:!1,tier:n.tier,payload:n.payload,expired:!0,reason:"expired"}:{valid:!0,tier:n.tier,payload:n.payload,expired:!1,token:n.token,reason:"ok"}:{valid:!1,tier:n.tier,payload:null,expired:!1,reason:"invalid_signature"}}catch{return{valid:!1,tier:null,payload:null,expired:!1,reason:"crypto_error"}}}const U="cosmotheca_studio_clients_v1",R="cosmotheca_studio_branding_v1",I="cosmotheca_studio_license_v1",N="cosmotheca_byok_gemini_key",H={brandName:"Inner Oraculum",tagline:"Consultoría Astral & Esotérica",logoDataUrl:"",instagram:"",whatsapp:"",website:"",consultantName:"",signature:"",paperTheme:"ivory",accentColor:"#c9a24b",currency:"USD",reportPrices:{master_natal:35,synastry:45,annual_forecast:39,oracle_dossier:19}},B=globalThis.__COSMO_MEM_LOCAL__||=new Map;function T(e){try{if(typeof localStorage<"u")return localStorage.getItem(e)}catch{}return B.get(e)??null}function v(e,o){try{if(typeof localStorage<"u"){o==null?localStorage.removeItem(e):localStorage.setItem(e,String(o));return}}catch{}o==null?B.delete(e):B.set(e,String(o))}function _(e,o){if(!e)return o;try{return JSON.parse(e)??o}catch{return o}}function D(){const e=_(T(U),[]);return Array.isArray(e)?e:[]}function O(e){v(U,JSON.stringify(Array.isArray(e)?e:[]))}function fe(e){if(!e||!String(e.name||"").trim())return null;const o=D(),n=new Date().toISOString(),t=e.id||`cli_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,r=o.findIndex(i=>i.id===t),s=r>=0?o[r]:null,l={id:t,name:String(e.name).trim().slice(0,80),dateStr:String(e.dateStr||"1995-03-21").trim(),timeStr:String(e.timeStr||"12:00").trim(),tzOffset:Number.isFinite(Number(e.tzOffset))?Number(e.tzOffset):-5,cityName:String(e.cityName||"Quito").trim().slice(0,80),lat:Number.isFinite(Number(e.lat))?Number(e.lat):-.1807,lon:Number.isFinite(Number(e.lon))?Number(e.lon):-78.4678,jd:Number.isFinite(Number(e.jd))?Number(e.jd):2.4497982083333335e6,email:String(e.email||"").trim().slice(0,120),whatsapp:String(e.whatsapp||"").trim().slice(0,40),tags:Array.isArray(e.tags)?e.tags.map(i=>String(i).trim()).filter(Boolean).slice(0,8):String(e.tags||"").split(",").map(i=>i.trim()).filter(Boolean).slice(0,8),notes:String(e.notes||"").trim().slice(0,3e3),consultations:Array.isArray(e.consultations)?e.consultations:s?.consultations||[],createdAt:s?.createdAt||n,updatedAt:n};return r>=0?o[r]=l:o.unshift(l),O(o),l}function he(e){const o=D().filter(n=>n.id!==e);return O(o),o}function ye(e,o){const n=D(),t=n.findIndex(l=>l.id===e);if(t<0)return null;const s=[{id:o?.id||`con_${Date.now().toString(36)}`,dateStr:o?.dateStr||new Date().toISOString().slice(0,10),type:String(o?.type||"natal"),summary:String(o?.summary||"").trim().slice(0,800)},...n[t].consultations||[]].slice(0,50);return n[t]={...n[t],consultations:s,updatedAt:new Date().toISOString()},O(n),n[t]}function se(e){return`"${String(e??"").replace(/"/g,'""')}"`}function be(e=D()){const n=[["id","name","dateStr","timeStr","tzOffset","cityName","lat","lon","email","whatsapp","tags","notes","consultationsCount","updatedAt"].join(",")];for(const t of e)n.push([t.id,t.name,t.dateStr,t.timeStr,t.tzOffset,t.cityName,t.lat,t.lon,t.email,t.whatsapp,Array.isArray(t.tags)?t.tags.join("; "):"",t.notes,Array.isArray(t.consultations)?t.consultations.length:0,t.updatedAt].map(se).join(","));return n.join(`
`)}function K(e,o=H.reportPrices){const n=e&&typeof e=="object"?e:{},t={};for(const r of["master_natal","synastry","annual_forecast","oracle_dossier"]){const s=Number(n[r]);t[r]=Number.isFinite(s)&&s>=0?Math.min(99999,Math.round(s*100)/100):o[r]}return t}function V(e){const o=String(e||"").trim().toUpperCase().replace(/[^A-Z]/g,"").slice(0,5);return/^[A-Z]{2,5}$/.test(o)?o:H.currency}function ie(){const e=_(T(R),{}),o=e&&typeof e=="object"?e:{};return{...H,...o,paperTheme:o.paperTheme==="noir"?"noir":"ivory",brandName:String(o.brandName||H.brandName).trim().slice(0,80),currency:V(o.currency),reportPrices:K(o.reportPrices)}}function Se(e){const o=ie(),n=e&&typeof e=="object"?e:{},t={...o,...n};return t.brandName=String(t.brandName||H.brandName).trim().slice(0,80),t.tagline=String(t.tagline||"").trim().slice(0,120),t.consultantName=String(t.consultantName||"").trim().slice(0,80),t.signature=String(t.signature||"").trim().slice(0,120),t.instagram=String(t.instagram||"").trim().slice(0,80),t.whatsapp=String(t.whatsapp||"").trim().slice(0,40),t.website=String(t.website||"").trim().slice(0,120),t.paperTheme=t.paperTheme==="noir"?"noir":"ivory",t.accentColor=/^#[0-9a-fA-F]{6}$/.test(String(t.accentColor||""))?t.accentColor:"#c9a24b",t.currency=V(t.currency),t.reportPrices=K(n.reportPrices?{...o.reportPrices,...n.reportPrices}:o.reportPrices,o.reportPrices),t.logoDataUrl=typeof t.logoDataUrl=="string"&&t.logoDataUrl.startsWith("data:image/")?t.logoDataUrl.slice(0,35e4):"",v(R,JSON.stringify(t)),t}function le(){const e=_(T(I),null);return!e||typeof e!="object"||!e.token||!e.payload?null:E(e.payload)?{...e,valid:!1,expired:!0}:{...e,valid:!!e.verified,expired:!1}}async function $e(e,o=null){const n=await re(e,o);if(!n.valid)return n;const t={token:n.token,tier:n.tier,payload:n.payload,verified:!0,activatedAt:new Date().toISOString()};return v(I,JSON.stringify(t)),{...n,stored:t}}function ve(){v(I,null)}function Ce(){const e=le();return!!(e&&e.valid&&!e.expired&&(e.tier==="PRO"||e.tier==="STUDIO"))}function ke(){return String(T(N)||"").trim()}function Pe(e){const o=String(e||"").trim().slice(0,200);return v(N,o||null),o}function xe(){v(N,null)}const de=["es","en","ru","de","fr","zh-TW"],M=e=>de.includes(e)?e:"es",A={es:{defaultTagline:"Consultoría Astral & Esotérica",printBtn:"Imprimir / Guardar PDF",demoFooter:"Generado con Cosmotheca Demo · {brand} — Activa tu licencia Pro en Studio para marca blanca sin sello",defaultClient:"Cliente",defaultSeeker:"Consultante",notesHead:"Notas del Consultor",guideHead:"Interpretación & Guía del Consultor",colPlanet:"Planeta",colSign:"Signo",colDeg:"Grado",colHouse:"Casa",masterTitle:"Carta Natal Maestra",masterSub:"Síntesis Astronómica · Diseño Humano · Claves Genéticas",triadHead:"Tríada Natal & Ejes",sun:"Sol",moon:"Luna",ascMc:"Ascendente / MC",birth:"Nacimiento",positionsHead:"Posiciones Planetarias",hdHead:"Diseño Humano · BodyGraph (−88°)",hdType:"Tipo",hdAuth:"Autoridad",hdProf:"Perfil",hdStrat:"Estrategia",hdCross:"Cruz",gkHead:"Claves Genéticas · Perfil Hologenético",synTitle:"Sinastría & Carta Compuesta",synAffHead:"Índice de Afinidad Global",synCompat4:"Compatibilidad 4 Tradiciones",synProIdx:"Índice Sinastría Pro",synPillars:"4 Pilares de la Relación",synBiWheel:"Bi-Wheel Doble de Sinastría",synComp:"Carta Compuesta (Midpoint)",annTitle:"Anuario Solar 12 Meses",annSub:"Progresiones Secundarias · Finanzas · Fechas de Poder",annVocHead:"Brújula Vocacional & Progresiones Secundarias",annMcArch:"Arquetipo MC",annProgMoon:"Luna Progresada",ageUnit:"a",annCurveHead:"Curva Anual de 12 Meses",annPeakCar:"Pico Carrera",annPeakWea:"Pico Finanzas",annPeakLov:"Pico Amor",annCalHead:"Calendario Estratégico Mes a Mes",lblCar:"Carrera",lblWea:"Finanzas",lblLov:"Amor",lblVit:"Vitalidad",oraTitle:"Dossier de Consulta de Oráculo",oraDefaultHead:"Consulta de Oráculo",oraDefaultSum:"Lectura simbólica sincronizada con el cielo vivo.",oraSynthHead:"Síntesis de la Consulta",oraSpread:"Oráculo / Tirada",oraDateMoon:"Fecha / Fase Lunar",oraQ:"Pregunta"},en:{defaultTagline:"Astral & Esoteric Advisory",printBtn:"Print / Save PDF",demoFooter:"Generated with Cosmotheca Demo · {brand} — Activate a Pro license in Studio for clean white-label reports",defaultClient:"Client",defaultSeeker:"Querent",notesHead:"Consultant Notes",guideHead:"Consultant Interpretation & Guidance",colPlanet:"Planet",colSign:"Sign",colDeg:"Degree",colHouse:"House",masterTitle:"Master Natal Chart",masterSub:"Astronomical Synthesis · Human Design · Gene Keys",triadHead:"Natal Triad & Angles",sun:"Sun",moon:"Moon",ascMc:"Ascendant / MC",birth:"Birth",positionsHead:"Planetary Positions",hdHead:"Human Design · BodyGraph (−88°)",hdType:"Type",hdAuth:"Authority",hdProf:"Profile",hdStrat:"Strategy",hdCross:"Cross",gkHead:"Gene Keys · Hologenetic Profile",synTitle:"Synastry & Composite Chart",synAffHead:"Global Affinity Index",synCompat4:"4-Tradition Compatibility",synProIdx:"Synastry Pro Index",synPillars:"4 Relationship Pillars",synBiWheel:"Double Synastry Bi-Wheel",synComp:"Midpoint Composite Chart",annTitle:"12-Month Solar Forecast",annSub:"Secondary Progressions · Finance · Power Dates",annVocHead:"Vocation Compass & Secondary Progressions",annMcArch:"MC Archetype",annProgMoon:"Progressed Moon",ageUnit:"y",annCurveHead:"12-Month Solar Curve",annPeakCar:"Career Peak",annPeakWea:"Finance Peak",annPeakLov:"Love Peak",annCalHead:"Month-by-Month Strategic Calendar",lblCar:"Career",lblWea:"Finance",lblLov:"Love",lblVit:"Vitality",oraTitle:"Oracle Consultation Dossier",oraDefaultHead:"Oracle Consultation",oraDefaultSum:"Symbolic reading synchronized with the live sky.",oraSynthHead:"Consultation Synthesis",oraSpread:"Oracle / Spread",oraDateMoon:"Date / Lunar Phase",oraQ:"Question"},ru:{defaultTagline:"Астральное и эзотерическое консультирование",printBtn:"Печать / Сохранить PDF",demoFooter:"Создано в Cosmotheca Demo · {brand} — Активируйте лицензию Pro в Studio для белого бренда без метки",defaultClient:"Клиент",defaultSeeker:"Кверент",notesHead:"Заметки консультанта",guideHead:"Толкование и рекомендации консультанта",colPlanet:"Планета",colSign:"Знак",colDeg:"Градус",colHouse:"Дом",masterTitle:"Мастер-натальная карта",masterSub:"Астрономический синтез · Дизайн Человека · Генные Ключи",triadHead:"Натальная триада и оси",sun:"Солнце",moon:"Луна",ascMc:"Асцендент / MC",birth:"Рождение",positionsHead:"Положения планет",hdHead:"Дизайн Человека · Бодиграф (−88°)",hdType:"Тип",hdAuth:"Авторитет",hdProf:"Профиль",hdStrat:"Стратегия",hdCross:"Крест",gkHead:"Генные Ключи · Хологенетический профиль",synTitle:"Синастрия и композитная карта",synAffHead:"Общий индекс гармонии",synCompat4:"Совместимость 4 традиций",synProIdx:"Индекс синастрии Pro",synPillars:"4 опоры отношений",synBiWheel:"Двойная би-карта синастрии",synComp:"Композитная карта (средние точки)",annTitle:"Солярный годовой прогноз (12 мес.)",annSub:"Вторичные прогрессии · Финансы · Даты силы",annVocHead:"Компас призвания и вторичные прогрессии",annMcArch:"Архетип MC",annProgMoon:"Прогрессивная Луна",ageUnit:"л.",annCurveHead:"Годовая кривая 12 месяцев",annPeakCar:"Пик карьеры",annPeakWea:"Пик финансов",annPeakLov:"Пик любви",annCalHead:"Стратегический календарь по месяцам",lblCar:"Карьера",lblWea:"Финансы",lblLov:"Любовь",lblVit:"Энергия",oraTitle:"Досье консультации Оракула",oraDefaultHead:"Консультация Оракула",oraDefaultSum:"Символическое чтение, синхронизированное с живым небом.",oraSynthHead:"Синтез консультации",oraSpread:"Оракул / Расклад",oraDateMoon:"Дата / Фаза Луны",oraQ:"Вопрос"},de:{defaultTagline:"Astrale & esoterische Beratung",printBtn:"Drucken / Als PDF speichern",demoFooter:"Erstellt mit Cosmotheca Demo · {brand} — Pro-Lizenz im Studio aktivieren für White-Label ohne Wasserzeichen",defaultClient:"Klient",defaultSeeker:"Fragende Person",notesHead:"Notizen der Beratung",guideHead:"Deutung & Empfehlungen der Beratung",colPlanet:"Planet",colSign:"Zeichen",colDeg:"Grad",colHouse:"Haus",masterTitle:"Meister-Geburtshoroskop",masterSub:"Astronomische Synthese · Human Design · Gene Keys",triadHead:"Geburtstriade & Achsen",sun:"Sonne",moon:"Mond",ascMc:"Aszendent / MC",birth:"Geburt",positionsHead:"Planetenstände",hdHead:"Human Design · BodyGraph (−88°)",hdType:"Typ",hdAuth:"Autorität",hdProf:"Profil",hdStrat:"Strategie",hdCross:"Kreuz",gkHead:"Gene Keys · Hologenetisches Profil",synTitle:"Synastrie & Komposit-Horoskop",synAffHead:"Globaler Resonanzindex",synCompat4:"4-Traditionen-Kompatibilität",synProIdx:"Synastrie-Pro-Index",synPillars:"4 Säulen der Beziehung",synBiWheel:"Doppeltes Synastrie-Bi-Wheel",synComp:"Mittelpunkt-Komposit-Horoskop",annTitle:"12-Monats-Solarprognose",annSub:"Sekundärprogressionen · Finanzen · Krafttage",annVocHead:"Berufungskompass & Sekundärprogressionen",annMcArch:"MC-Archetyp",annProgMoon:"Progredierter Mond",ageUnit:"J.",annCurveHead:"Jahreskurve über 12 Monate",annPeakCar:"Karriere-Höhepunkt",annPeakWea:"Finanz-Höhepunkt",annPeakLov:"Liebes-Höhepunkt",annCalHead:"Strategischer Monatskalender",lblCar:"Karriere",lblWea:"Finanzen",lblLov:"Liebe",lblVit:"Vitalität",oraTitle:"Orakel-Beratungsdossier",oraDefaultHead:"Orakel-Beratung",oraDefaultSum:"Symbolische Lesung synchronisiert mit dem Live-Himmel.",oraSynthHead:"Synthese der Beratung",oraSpread:"Orakel / Legung",oraDateMoon:"Datum / Mondphase",oraQ:"Frage"},fr:{defaultTagline:"Conseil astral & ésotérique",printBtn:"Imprimer / Enregistrer en PDF",demoFooter:"Généré avec Cosmotheca Demo · {brand} — Activez une licence Pro dans Studio pour un marque blanche sans filigrane",defaultClient:"Client",defaultSeeker:"Consultant",notesHead:"Notes du consultant",guideHead:"Interprétation & conseils du consultant",colPlanet:"Planète",colSign:"Signe",colDeg:"Degré",colHouse:"Maison",masterTitle:"Thème Natal Maître",masterSub:"Synthèse astronomique · Design Humain · Clés Génétiques",triadHead:"Triade Natale & Axes",sun:"Soleil",moon:"Lune",ascMc:"Ascendant / MC",birth:"Naissance",positionsHead:"Positions Planétaires",hdHead:"Design Humain · BodyGraph (−88°)",hdType:"Type",hdAuth:"Autorité",hdProf:"Profil",hdStrat:"Stratégie",hdCross:"Croix",gkHead:"Clés Génétiques · Profil Hologénétique",synTitle:"Synastrie & Thème Composite",synAffHead:"Indice d’affinité global",synCompat4:"Compatibilité 4 traditions",synProIdx:"Indice Synastrie Pro",synPillars:"4 piliers de la relation",synBiWheel:"Double Bi-Wheel de Synastrie",synComp:"Thème Composite (mi-points)",annTitle:"Annuaire Solaire 12 Mois",annSub:"Progressions secondaires · Finances · Dates clés",annVocHead:"Boussole vocationnelle & progressions secondaires",annMcArch:"Archétype MC",annProgMoon:"Lune progressée",ageUnit:"ans",annCurveHead:"Courbe annuelle sur 12 mois",annPeakCar:"Pic carrière",annPeakWea:"Pic finances",annPeakLov:"Pic amour",annCalHead:"Calendrier stratégique mois par mois",lblCar:"Carrière",lblWea:"Finances",lblLov:"Amour",lblVit:"Vitalité",oraTitle:"Dossier de consultation d’oracle",oraDefaultHead:"Consultation d’oracle",oraDefaultSum:"Lecture symbolique synchronisée avec le ciel vivant.",oraSynthHead:"Synthèse de la consultation",oraSpread:"Oracle / Tirage",oraDateMoon:"Date / Phase lunaire",oraQ:"Question"},"zh-TW":{defaultTagline:"星象與神祕學顧問工作室",printBtn:"列印 / 儲存為 PDF",demoFooter:"由 Cosmotheca 示範版產生 · {brand} — 於工作室啟用 Pro 授權即可移除浮水印並使用白牌報告",defaultClient:"個案",defaultSeeker:"問卜者",notesHead:"顧問筆記",guideHead:"顧問解讀與指引",colPlanet:"行星",colSign:"星座",colDeg:"度數",colHouse:"宮位",masterTitle:"大師本命星盤報告",masterSub:"天文星盤綜合 · 人類圖 · 基因天命",triadHead:"本命三巨頭與四軸",sun:"太陽",moon:"月亮",ascMc:"上升 / 天頂 MC",birth:"出生資訊",positionsHead:"行星落點總表",hdHead:"人類圖 · 身體圖 (−88°)",hdType:"類型",hdAuth:"內在權威",hdProf:"人生角色",hdStrat:"策略",hdCross:"輪迴交叉",gkHead:"基因天命 · 全息基因圖譜",synTitle:"合盤與組合盤報告",synAffHead:"整體契合度指標",synCompat4:"四大傳統合盤契合度",synProIdx:"專業合盤指標",synPillars:"關係四大支柱",synBiWheel:"雙層合盤星輪 (Bi-Wheel)",synComp:"中點組合盤 (Composite)",annTitle:"12 個月流年太陽年報",annSub:"次限推運 · 財務脈動 · 關鍵吉日",annVocHead:"天職羅盤與次限推運",annMcArch:"天頂 MC 原型",annProgMoon:"推運月亮",ageUnit:"歲",annCurveHead:"12 個月流年趨勢曲線",annPeakCar:"事業高峰",annPeakWea:"財務高峰",annPeakLov:"感情高峰",annCalHead:"逐月策略行事曆",lblCar:"事業",lblWea:"財務",lblLov:"感情",lblVit:"活力",oraTitle:"神諭諮詢檔案",oraDefaultHead:"神諭諮詢",oraDefaultSum:"與即時天象同步的象徵解讀。",oraSynthHead:"諮詢摘要",oraSpread:"神諭 / 牌陣",oraDateMoon:"日期 / 月相",oraQ:"提問"}};function a(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function w({lang:e="es",title:o,subtitle:n,clientName:t,branding:r={},licensed:s=!1,paperTheme:l="ivory",bodyHtml:i}){const c=M(e),d=A[c],p=(l||r.paperTheme||"ivory")==="ivory",g=/^#[0-9a-fA-F]{6}$/.test(r.accentColor||"")?r.accentColor:p?"#9a7424":"#d4af37",f=p?"#faf6ee":"#0f0b18",m=p?"#ffffff":"#181226",h=p?"#1e1710":"#f4ecdc",u=p?"#635340":"#b7abc9",y=p?"rgba(130,96,38,0.28)":"rgba(212,175,55,0.28)",S=r.brandName||"Inner Oraculum",C=r.tagline||d.defaultTagline,k=r.logoDataUrl?`<img src="${r.logoDataUrl}" alt="${a(S)}" style="max-height:56px;max-width:180px;object-fit:contain" />`:X({size:48,idPrefix:"proRepLogo"}),b=[r.consultantName?a(r.consultantName):"",r.instagram?`IG: ${a(r.instagram)}`:"",r.whatsapp?`WhatsApp: ${a(r.whatsapp)}`:"",r.website?a(r.website):""].filter(Boolean).join(" · "),P=s?"":'<div class="demo-wm" aria-hidden="true">COSMOTHECA DEMO</div>',$=s?`${a(S)}${b?` · ${b}`:""}`:d.demoFooter.replace("{brand}",a(S));return`<!DOCTYPE html>
<html lang="${c}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${a(o)} — ${a(t)}</title>
<style>
  @page { size: A4; margin: 16mm 14mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 0;
    font-family: Georgia, "Times New Roman", "Noto Serif TC", "PingFang TC", "Microsoft JhengHei", serif;
    background: ${f}; color: ${h}; line-height: 1.55;
  }
  .demo-wm {
    position: fixed; bottom: 10mm; right: 10mm;
    font-family: ui-monospace, monospace; font-size: 9px; letter-spacing: 0.14em;
    color: ${g}; opacity: 0.38; pointer-events: none;
  }
  .page { max-width: 820px; margin: 0 auto; padding: 30px 28px; }
  .cover {
    text-align: center; padding: 48px 26px; border: 1.5px solid ${g};
    border-radius: 14px; background: ${m}; margin-bottom: 24px;
    page-break-after: always;
  }
  .brand-line { font-family: ui-monospace, monospace; font-size: 11px; letter-spacing: 0.18em; color: ${g}; text-transform: uppercase; margin-top: 12px; }
  .cover h1 { font-size: 32px; letter-spacing: 0.04em; margin: 22px 0 8px; }
  .cover h2 { font-size: 20px; font-weight: 400; color: ${u}; margin: 0 0 22px; }
  .client-pill { display: inline-block; padding: 8px 22px; border: 1px solid ${y}; border-radius: 999px; font-family: ui-monospace, monospace; font-size: 12px; }
  .section {
    background: ${m}; border: 1px solid ${y}; border-radius: 12px;
    padding: 20px 22px; margin-bottom: 18px; break-inside: avoid;
  }
  .section h3 {
    margin: 0 0 10px; font-size: 15px; letter-spacing: 0.1em;
    text-transform: uppercase; color: ${g}; font-family: ui-monospace, monospace;
    border-bottom: 1px solid ${y}; padding-bottom: 6px;
  }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .kpi { border: 1px solid ${y}; border-radius: 10px; padding: 10px 12px; }
  .kpi span { display: block; font-family: ui-monospace, monospace; font-size: 10px; color: ${u}; text-transform: uppercase; }
  .kpi strong { font-size: 15px; }
  table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
  th, td { padding: 6px 8px; border-bottom: 1px solid ${y}; text-align: left; }
  th { font-family: ui-monospace, monospace; font-size: 10.5px; color: ${g}; text-transform: uppercase; }
  .svg-center { max-width: 440px; margin: 8px auto; }
  .month-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .month-box { border: 1px solid ${y}; border-radius: 8px; padding: 9px; font-size: 11.5px; break-inside: avoid; }
  .notes-box { white-space: pre-wrap; font-style: italic; color: ${h}; border-left: 3px solid ${g}; padding-left: 12px; }
  .sig { margin-top: 26px; text-align: right; font-style: italic; color: ${g}; }
  footer { margin-top: 26px; padding-top: 12px; border-top: 1px solid ${y}; text-align: center; font-family: ui-monospace, monospace; font-size: 10px; color: ${u}; }
  @media print {
    body { background: ${f}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .page { padding: 0; max-width: none; }
    .no-print { display: none !important; }
  }
</style>
</head>
<body>
${P}
<div class="page">
  <div class="no-print" style="text-align:right;margin-bottom:12px">
    <button onclick="window.print()" style="padding:8px 16px;background:${g};color:#111;border:0;border-radius:8px;cursor:pointer;font-weight:700">${a(d.printBtn)}</button>
  </div>
  <section class="cover">
    <div>${k}</div>
    <div class="brand-line">${a(S)} · ${a(C)}</div>
    <h1>${a(o)}</h1>
    <h2>${a(n)}</h2>
    <div class="client-pill">${a(t)} · ${new Date().toISOString().slice(0,10)}</div>
    ${b?`<p style="margin-top:28px;font-size:11.5px;color:${u}">${b}</p>`:""}
  </section>
  ${i}
  ${r.signature?`<div class="sig">${a(r.signature)}</div>`:""}
  <footer>${$}</footer>
</div>
</body>
</html>`}function He(e,o,n={}){const t=M(n.lang),r=A[t],s=n.paperTheme||n.branding?.paperTheme||"ivory",l=n.hd||null,i=e?.natalBodies||[],c=e?.natalHouses||{asc:0,mc:0},d=i.find(u=>u.id==="sun"),p=i.find(u=>u.id==="moon"),g=x(Math.floor(((c.asc||0)%360+360)%360/30)%12,t),f=x(Math.floor(((c.mc||0)%360+360)%360/30)%12,t),m=i.slice(0,12).map(u=>`
    <tr>
      <td>${u.symbol} ${a(F(u.id,u.id,t))}</td>
      <td>${a(x(u.signIndex,t))}</td>
      <td>${(u.degInSign||0).toFixed(2)}°${u.isRetrograde?" ℞":""}</td>
      <td>${u.house||1}</td>
    </tr>
  `).join(""),h=`
    <section class="section">
      <h3>${a(r.triadHead)}</h3>
      <div class="grid-3">
        <div class="kpi"><span>${a(r.sun)}</span><strong>☉ ${d?a(x(d.signIndex,t)):"—"}</strong></div>
        <div class="kpi"><span>${a(r.moon)}</span><strong>☽ ${p?a(x(p.signIndex,t)):"—"}</strong></div>
        <div class="kpi"><span>${a(r.ascMc)}</span><strong>${a(g)} · ${a(f)}</strong></div>
      </div>
      <p style="font-size:12px;margin:10px 0 0;color:inherit">${a(r.birth)}: ${a(o?.dateStr||"")} ${a(o?.timeStr||"")} · ${a(o?.cityName||"")}</p>
    </section>

    <section class="section">
      <h3>${a(r.positionsHead)}</h3>
      <table>
        <thead><tr><th>${a(r.colPlanet)}</th><th>${a(r.colSign)}</th><th>${a(r.colDeg)}</th><th>${a(r.colHouse)}</th></tr></thead>
        <tbody>${m}</tbody>
      </table>
    </section>

    ${l?`
      <section class="section" style="page-break-before:always">
        <h3>${a(r.hdHead)}</h3>
        <div class="grid-3" style="margin-bottom:12px">
          <div class="kpi"><span>${a(r.hdType)}</span><strong>${a(l.typeName)}</strong></div>
          <div class="kpi"><span>${a(r.hdAuth)}</span><strong>${a(l.authorityName)}</strong></div>
          <div class="kpi"><span>${a(r.hdProf)}</span><strong>${a(l.profileCode)} · ${a(l.profileLabel)}</strong></div>
        </div>
        <div class="svg-center" style="max-width:300px">${j(l,{theme:s,lang:t})}</div>
        <p><strong>${a(r.hdStrat)}:</strong> ${a(l.strategy)} · <strong>${a(r.hdCross)}:</strong> ${a(l.incarnationCross.angleLabel)} (${a(l.incarnationCross.code)})</p>
      </section>

      <section class="section">
        <h3>${a(r.gkHead)}</h3>
        <div class="svg-center">${q(l,{theme:s,lang:t})}</div>
        <div class="grid-2" style="margin-top:10px">
          ${Object.values(l.sequences.activation).map(u=>`
            <div class="kpi"><span>${u.planetSymbol} ${u.label}</span><strong>${a(u.gift)}</strong><br/><small>${a(u.shadow)} → ${a(u.siddhi)}</small></div>
          `).join("")}
        </div>
      </section>
    `:""}

    ${n.notes?`<section class="section"><h3>${a(r.notesHead)}</h3><div class="notes-box">${a(n.notes)}</div></section>`:""}
  `;return w({lang:t,title:r.masterTitle,subtitle:r.masterSub,clientName:o?.name||r.defaultClient,branding:n.branding,licensed:!!n.licensed,paperTheme:s,bodyHtml:h})}function Me(e,o,n,t={}){const r=M(t.lang),s=A[r],l=t.paperTheme||t.branding?.paperTheme||"ivory",i=J(n,r).map(d=>`
    <tr><td>${d.symbol} ${a(F(d.id,d.id,r))}</td><td>${a(d.signName)}</td><td>${d.degLabel}</td><td>${d.house}</td></tr>
  `).join(""),c=`
    <section class="section">
      <h3>${a(s.synAffHead)}</h3>
      <div class="grid-2">
        <div class="kpi"><span>${a(s.synCompat4)}</span><strong style="font-size:24px">${n.compat.totalScore}%</strong></div>
        <div class="kpi"><span>${a(s.synProIdx)}</span><strong style="font-size:24px">${n.totalPro}%</strong></div>
      </div>
      <p>${a(n.compat.narrative)}</p>
    </section>

    <section class="section">
      <h3>${a(s.synPillars)}</h3>
      <div class="grid-2">
        ${n.pillars.map(d=>`<div class="kpi"><span>${a(d.name)}</span><strong>${d.score}%</strong><br/><small>${a(d.desc)}</small></div>`).join("")}
      </div>
    </section>

    <section class="section" style="page-break-before:always">
      <h3>${a(s.synBiWheel)}</h3>
      <div class="svg-center">${Q(n,{theme:l,lang:r})}</div>
    </section>

    <section class="section">
      <h3>${a(s.synComp)}</h3>
      <div class="svg-center" style="max-width:320px">${Z(n,{theme:l})}</div>
      <table>
        <thead><tr><th>${a(s.colPlanet)}</th><th>${a(s.colSign)}</th><th>${a(s.colDeg)}</th><th>${a(s.colHouse)}</th></tr></thead>
        <tbody>${i}</tbody>
      </table>
    </section>

    ${t.notes?`<section class="section"><h3>${a(s.notesHead)}</h3><div class="notes-box">${a(t.notes)}</div></section>`:""}
  `;return w({lang:r,title:s.synTitle,subtitle:`${e?.name||"A"} ↔ ${o?.name||"B"}`,clientName:`${e?.name||"A"} & ${o?.name||"B"}`,branding:t.branding,licensed:!!t.licensed,paperTheme:l,bodyHtml:c})}function Ae(e,o,n,t,r,s={}){const l=M(s.lang),i=A[l],c=s.paperTheme||s.branding?.paperTheme||"ivory",d=`
    <section class="section">
      <h3>${a(i.annVocHead)}</h3>
      <div class="grid-2">
        <div class="kpi"><span>${a(i.annMcArch)} (${a(t?.mcSignName||"")})</span><strong>${a(t?.archetype||"")}</strong><br/><small>${a(t?.moneyLane||"")}</small></div>
        <div class="kpi"><span>${a(i.annProgMoon)} (${r?.ageYears||0} ${a(i.ageUnit)})</span><strong>${a(r?.lunarPhaseName||"")}</strong><br/><small>${a(r?.lunarPhaseTheme||"")}</small></div>
      </div>
    </section>

    <section class="section">
      <h3>${a(i.annCurveHead)}</h3>
      ${Y(n,{theme:c})}
      <div class="grid-3" style="margin-top:10px">
        <div class="kpi"><span>${a(i.annPeakCar)}</span><strong>${a(n?.peakCareerMonth?.label||"")} (${n?.peakCareerMonth?.career||0}%)</strong></div>
        <div class="kpi"><span>${a(i.annPeakWea)}</span><strong>${a(n?.peakWealthMonth?.label||"")} (${n?.peakWealthMonth?.wealth||0}%)</strong></div>
        <div class="kpi"><span>${a(i.annPeakLov)}</span><strong>${a(n?.peakLoveMonth?.label||"")} (${n?.peakLoveMonth?.love||0}%)</strong></div>
      </div>
    </section>

    <section class="section" style="page-break-before:always">
      <h3>${a(i.annCalHead)}</h3>
      <div class="month-grid">
        ${(n?.months||[]).map(p=>`
          <div class="month-box">
            <strong>${a(p.label)} · ${p.overall}%</strong>
            <div>${a(i.lblCar)} ${p.career}% · ${a(i.lblWea)} ${p.wealth}%</div>
            <div>${a(i.lblLov)} ${p.love}% · ${a(i.lblVit)} ${p.vitality}%</div>
            <div>✦ ${p.powerDate} (${a(p.powerReason)})</div>
            ${p.caution?`<div>⚠ ${a(p.caution)}</div>`:""}
          </div>
        `).join("")}
      </div>
    </section>

    ${s.notes?`<section class="section"><h3>${a(i.notesHead)}</h3><div class="notes-box">${a(s.notes)}</div></section>`:""}
  `;return w({lang:l,title:i.annTitle,subtitle:i.annSub,clientName:o?.name||i.defaultClient,branding:s.branding,licensed:!!s.licensed,paperTheme:c,bodyHtml:d})}function Te(e,o,n,t={}){const r=M(t.lang),s=A[r],l=t.paperTheme||t.branding?.paperTheme||"ivory",i=o||{},c=i.headline||i.spreadName||i.mode||s.oraDefaultHead,d=i.summary||i.synthesis||i.advice||s.oraDefaultSum,p=i.dateStr||new Date().toISOString().slice(0,10),g=`
    <section class="section">
      <h3>${a(s.oraSynthHead)}</h3>
      <div class="grid-2" style="margin-bottom:10px">
        <div class="kpi"><span>${a(s.oraSpread)}</span><strong>${a(c)}</strong></div>
        <div class="kpi"><span>${a(s.oraDateMoon)}</span><strong>${a(p)} · ${a(n?.lunar?.name||"—")}</strong></div>
      </div>
      ${i.intention||i.question?`<p><strong>${a(s.oraQ)}:</strong> “${a(i.intention||i.question)}”</p>`:""}
      <p>${a(d)}</p>
    </section>

    ${t.notes?`<section class="section"><h3>${a(s.guideHead)}</h3><div class="notes-box">${a(t.notes)}</div></section>`:""}
  `;return w({lang:r,title:s.oraTitle,subtitle:`${c}`,clientName:e?.name||s.defaultSeeker,branding:t.branding,licensed:!!t.licensed,paperTheme:l,bodyHtml:g})}export{ie as a,le as b,He as c,he as d,be as e,Me as f,Ae as g,Te as h,Ce as i,ye as j,$e as k,D as l,ve as m,ke as n,Pe as o,xe as p,me as q,X as r,Se as s,fe as u};
