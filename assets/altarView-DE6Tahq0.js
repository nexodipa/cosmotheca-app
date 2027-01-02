import{b as zt,M as Wt,V as Lt,c as Qt,a as Kt,d as Ut,L as Zt}from"./personalAltar-BpeAhurO.js";import{H as Yt,l as N,J as Mt,r as Xt,L as te,I as ee,M as U,K as Tt,N as vt,O as Pt,a as ae,j as re,s as j,P as ne,Q as oe,R as ie,S as se,T as le,U as Ct,V as At,W as ce,X as de,Y as pe,Z as ue}from"./index-DRoE0AvV.js";import{m as ve,r as $e}from"./cosmicPlanner-DEDs7JLn.js";import{buildConnectedPulse as be}from"./cosmicBridge-CzQC903E.js";import{A as t,al as ye,ai as me,aa as fe,n as et,ad as ge,g as he,a as xe,u as ke,c as we,j as Se,o as Le,a9 as Me}from"./grimoire-lore-Pr7jbL18.js";import{s as Te,c as Pe,a as Dt,d as Ce}from"./remindersBridge-B48ugqvV.js";import{a as Ae}from"./occultCraft-jkG24hdO.js";import{r as Ht}from"./studio-pro-Dpmk3z9s.js";import"./synastry-pro-BoB6na4D.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";const gt="COSMOTHECA_VAULT_V1",Bt=12e4;function ht(){const e=typeof globalThis<"u"?globalThis.crypto:null;if(!e||!e.subtle)throw new Error("Web Crypto API unavailable");return e}function $t(e){let i="";const s=e instanceof Uint8Array?e:new Uint8Array(e);for(let n=0;n<s.length;n++)i+=String.fromCharCode(s[n]);return typeof btoa=="function"?btoa(i):Buffer.from(s).toString("base64")}function bt(e){if(typeof atob=="function"){const i=atob(e),s=new Uint8Array(i.length);for(let n=0;n<i.length;n++)s[n]=i.charCodeAt(n);return s}return new Uint8Array(Buffer.from(e,"base64"))}async function jt(e,i){const s=ht(),n=new TextEncoder,l=await s.subtle.importKey("raw",n.encode(String(e||"")),{name:"PBKDF2"},!1,["deriveKey"]);return s.subtle.deriveKey({name:"PBKDF2",salt:i,iterations:Bt,hash:"SHA-256"},l,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}function De(e){try{const i=typeof e=="string"?JSON.parse(e):e;return!!(i&&i.format===gt&&i.salt&&i.iv&&i.ciphertext)}catch{return!1}}async function Fe(e,i){const s=String(i||"");if(s.length<4)throw new Error("Passphrase must be at least 4 characters.");const n=ht(),l=n.getRandomValues(new Uint8Array(16)),d=n.getRandomValues(new Uint8Array(12)),c=await jt(s,l),u=new TextEncoder().encode(JSON.stringify(e)),M=await n.subtle.encrypt({name:"AES-GCM",iv:d},c,u);return JSON.stringify({format:gt,kdf:"PBKDF2-SHA256",iterations:Bt,cipher:"AES-256-GCM",createdAt:new Date().toISOString(),salt:$t(l),iv:$t(d),ciphertext:$t(new Uint8Array(M))},null,2)}async function Ie(e,i){const s=typeof e=="string"?JSON.parse(e):e;if(!s||s.format!==gt||!s.salt||!s.iv||!s.ciphertext)throw new Error("Invalid encrypted vault format.");const n=String(i||"");if(!n)throw new Error("Passphrase required.");const l=ht(),d=bt(s.salt),c=bt(s.iv),p=bt(s.ciphertext),u=await jt(n,d),M=await l.subtle.decrypt({name:"AES-GCM",iv:c},u,p),P=new TextDecoder;return JSON.parse(P.decode(M))}const qe="inner_oraculum_oracle_history_v1";let O="ritual",Z="",ct="",R="",Q=!1,yt=null,mt=null,Y=null,X=null,tt=null,J=0,ot=null;function dt(){ot!==null&&(clearInterval(ot),ot=null)}const Ft={es:["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ru:["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"],de:["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],fr:["Jan","Fév","Mar","Avr","Mai","Juin","Juil","Août","Sep","Oct","Nov","Déc"],"zh-TW":["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"]},He=["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"],Be=[{id:"sun",sym:"☉",col:"#f4c36a",colIv:"#9b701d"},{id:"moon",sym:"☽",col:"#f8f4ec",colIv:"#4d4860"},{id:"mercury",sym:"☿",col:"#9ee8d8",colIv:"#1f7763"},{id:"venus",sym:"♀",col:"#f29bb2",colIv:"#b4406e"},{id:"mars",sym:"♂",col:"#ee897a",colIv:"#b44135"},{id:"jupiter",sym:"♃",col:"#dfc082",colIv:"#8c6620"},{id:"saturn",sym:"♄",col:"#a8b4ff",colIv:"#4452b3"}];function It(e,i,s){if(!i)return t("bentoTodayTag");const n=(e?.shownJd||2461e3)+i*30.4375,l=Se(n,e?.targetTz||0);return`${(Ft[s]||Ft.es)[Math.max(0,Math.min(11,l.month-1))]} ${l.year}`}function je(e,i){const s=Math.max(0,Math.min(100,Number(e)||0)),n=22,l=2*Math.PI*n,d=l*(1-s/100);return`<svg class="bento-align-ring" viewBox="0 0 56 56" role="img" aria-label="${s}%">
    <circle cx="28" cy="28" r="${n}" fill="none" stroke="${i?"rgba(24,22,38,0.12)":"rgba(242,232,212,0.12)"}" stroke-width="4.5" />
    <circle cx="28" cy="28" r="${n}" fill="none" stroke="${i?"#8c6620":"#f3dcac"}" stroke-width="4.5" stroke-linecap="round"
      stroke-dasharray="${l.toFixed(1)}" stroke-dashoffset="${d.toFixed(1)}" transform="rotate(-90 28 28)" />
    <text x="28" y="32" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="11.5" font-weight="700" fill="${i?"#161524":"#f8f4ec"}">${s}%</text>
  </svg>`}function qt(e,i=0,{theme:s="noir"}={}){const n=s==="ivory",l=160,d=160,c=Number(e?.natalHouses?.asc??0),p=(m,k)=>{const r=(180-(m-c))*Math.PI/180;return[l+Math.cos(r)*k,d-Math.sin(r)*k]},u=n?"rgba(140,102,32,0.28)":"rgba(223,192,130,0.26)",M=n?"rgba(24,22,38,0.10)":"rgba(248,244,236,0.11)",P=n?"#6e4e14":"#dfc082",T=n?"rgba(140,102,32,0.22)":"rgba(243,220,172,0.34)",A=(e?.shownJd||2461e3)+i*30.4375,q=(e?.natalBodies||e?.shownBodies||[]).filter(m=>["sun","moon","mercury","venus","mars","jupiter","saturn"].includes(m.id)),C=q.filter(m=>["sun","moon","venus","mars","jupiter"].includes(m.id)),D=Be.map(m=>{const k=i===0?(e?.shownBodies||[]).find(o=>o.id===m.id):null,r=k?et(k.lonDeg):et(ke(m.id,A).lonDeg);return{...m,lonDeg:r}}),v=D.find(m=>m.id==="sun")?.lonDeg??0,b=D.find(m=>m.id==="moon")?.lonDeg??90,w=et(b-v),E=Array.from({length:12},(m,k)=>{const r=c+k*30,[o,y]=p(r,46),[f,L]=p(r,104),[g,I]=p(k*30+15,114),[lt,W]=p(k*30,104),[G,B]=p(k*30,124);return`
      <line x1="${o.toFixed(1)}" y1="${y.toFixed(1)}" x2="${f.toFixed(1)}" y2="${L.toFixed(1)}" stroke="${M}" stroke-width="${k%3===0?1.1:.7}" />
      <line x1="${lt.toFixed(1)}" y1="${W.toFixed(1)}" x2="${G.toFixed(1)}" y2="${B.toFixed(1)}" stroke="${u}" stroke-width="0.7" />
      <text x="${g.toFixed(1)}" y="${(I+3.5).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="${P}" opacity="0.88">${He[k]}</text>
    `}).join(""),S=[];for(const m of D)for(const k of C){const r=Math.abs(we(m.lonDeg-k.lonDeg));let o="";if(r<=5.5||Math.abs(r-120)<=5.5||Math.abs(r-60)<=4.5?o=n?"rgba(140,102,32,0.40)":"rgba(243,220,172,0.42)":(Math.abs(r-90)<=4.5||Math.abs(r-180)<=5)&&(o=n?"rgba(184,68,134,0.34)":"rgba(242,155,178,0.36)"),o&&S.length<18){const[y,f]=p(m.lonDeg,134),[L,g]=p(k.lonDeg,86);S.push(`<line x1="${y.toFixed(1)}" y1="${f.toFixed(1)}" x2="${L.toFixed(1)}" y2="${g.toFixed(1)}" stroke="${o}" stroke-width="0.95" stroke-dasharray="${o.includes("155")||o.includes("184")?"2.5 2.5":""}" />`)}}const F=q.map(m=>{const[k,r]=p(et(m.lonDeg),86),o=n?"#4b475c":"#d8d2e6";return`<g>
      <circle cx="${k.toFixed(1)}" cy="${r.toFixed(1)}" r="3.4" fill="${o}" opacity="0.88" />
      <title>${a(m.id)} (natal)</title>
    </g>`}).join(""),V=D.map(m=>{const[k,r]=p(m.lonDeg,138),o=n?m.colIv:m.col;return`<g>
      <circle cx="${k.toFixed(1)}" cy="${r.toFixed(1)}" r="10.5" fill="${n?"rgba(255,254,251,0.92)":"rgba(12,13,27,0.88)"}" stroke="${o}" stroke-width="1.2" />
      <text x="${k.toFixed(1)}" y="${(r+3.6).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="${o}">${m.sym}</text>
      <title>${a(m.id)} · ${m.lonDeg.toFixed(0)}°</title>
    </g>`}).join(""),_=w*Math.PI/180,h=20,at=Math.cos(_),it=w<=180,pt=Math.max(.1,Math.abs(at)*h),z=it?1:0,K=it?at<0?1:0:at<0?0:1,rt=`M ${l} ${d-h} A ${h} ${h} 0 0 ${z} ${l} ${d+h} A ${pt.toFixed(2)} ${h} 0 0 ${K} ${l} ${d-h} Z`,st=`
    <g>
      <circle cx="${l}" cy="${d}" r="${h}" fill="${n?"#2b2738":"#121327"}" stroke="${n?"rgba(140,102,32,0.45)":"rgba(243,220,172,0.42)"}" stroke-width="0.9" />
      <path d="${rt}" fill="${n?"#f7f1e3":"#f8f4ec"}" opacity="0.96" />
      <circle cx="${l}" cy="${d}" r="${h}" fill="url(#lwMoonSheen)" opacity="0.35" />
    </g>`;return`<svg class="living-wheel-svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="Living Natal Chart">
    <defs>
      <radialGradient id="lwCenterGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${T}" />
        <stop offset="68%" stop-color="rgba(223,192,130,0.04)" />
        <stop offset="100%" stop-color="transparent" />
      </radialGradient>
      <radialGradient id="lwMoonSheen" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="transparent" />
      </radialGradient>
    </defs>
    <circle cx="${l}" cy="${d}" r="149" fill="none" stroke="${M}" stroke-width="0.9" stroke-dasharray="2 4" />
    <circle cx="${l}" cy="${d}" r="124" fill="none" stroke="${u}" stroke-width="1.2" />
    <circle cx="${l}" cy="${d}" r="104" fill="none" stroke="${u}" stroke-width="1" />
    <circle cx="${l}" cy="${d}" r="86" fill="none" stroke="${M}" stroke-width="0.8" />
    <circle cx="${l}" cy="${d}" r="46" fill="url(#lwCenterGlow)" stroke="${u}" stroke-width="1" />
    ${E}
    ${S.join("")}
    ${F}
    ${V}
    ${st}
  </svg>`}function a(e){return String(e??"").replace(/[<>&"]/g,i=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[i])}function Ne(){try{const e=localStorage.getItem(qe),i=e?JSON.parse(e):[];return Array.isArray(i)?i:[]}catch{return[]}}function Oe(e){const i=e.shownParts;return`${i.year}-${String(i.month).padStart(2,"0")}-${String(i.day).padStart(2,"0")}`}const Re=["fire","earth","air","water","fire","earth","air","water","fire","earth","air","water"];function Ee(e,i){const s=(e.shownBodies||e.bodies||[]).find(d=>d.id==="moon"),n=et(s?.lonDeg??0),l=Math.floor(n/30)%12;return{idx:l,name:xe(l,i),element:Re[l]||"water"}}const ft={serene:"#76E0B4",inspired:"#F6D776",sensitive:"#F299B5",driven:"#89A8DC",tired:"#B2A3D8",restless:"#F0A689"};function Je(e,i=40){const s=ft[e]||"#B2A3D8",n="#23192b";let l="",d="";e==="serene"?l=`<path d="M 14 24 Q 20 29 26 24" fill="none" stroke="${n}" stroke-width="2" stroke-linecap="round"/>`:e==="inspired"?(l=`<path d="M 13 23 Q 20 31 27 23" fill="none" stroke="${n}" stroke-width="2.1" stroke-linecap="round"/>`,d='<circle cx="11" cy="11" r="1.4" fill="#ffffff" fill-opacity="0.85"/><path d="M 29 9 L 30 11.5 L 32.5 12 L 30 12.8 L 29 15.2 L 28.2 12.8 L 25.8 12 L 28.2 11.5 Z" fill="#fffdf6" fill-opacity="0.9"/>'):e==="sensitive"?(l=`<path d="M 14.5 24.5 Q 20 27.5 25.5 24.5" fill="none" stroke="${n}" stroke-width="1.9" stroke-linecap="round"/>`,d='<circle cx="11.5" cy="22.5" r="2.6" fill="#e57a8a" fill-opacity="0.45"/><circle cx="28.5" cy="22.5" r="2.6" fill="#e57a8a" fill-opacity="0.45"/>'):e==="driven"?(l=`<path d="M 14 25 Q 20 28.5 26 23.5" fill="none" stroke="${n}" stroke-width="2" stroke-linecap="round"/>`,d=`<path d="M 12 14 L 17 15.4 M 28 14 L 23 15.4" stroke="${n}" stroke-width="1.6" stroke-linecap="round"/>`):e==="tired"?(l=`<path d="M 15.5 26 L 24.5 26" fill="none" stroke="${n}" stroke-width="1.9" stroke-linecap="round"/>`,d=`<path d="M 13 18.5 Q 15 16.5 17 18.5 M 23 18.5 Q 25 16.5 27 18.5" fill="none" stroke="${n}" stroke-width="1.8" stroke-linecap="round"/>`):l=`<path d="M 14 26 Q 17 23.5 20 26 Q 23 28.5 26 26" fill="none" stroke="${n}" stroke-width="1.9" stroke-linecap="round"/>`;const c=e==="tired"?"":`<circle cx="15" cy="18" r="2.05" fill="${n}"/><circle cx="25" cy="18" r="2.05" fill="${n}"/>`;return`<svg viewBox="0 0 40 40" width="${i}" height="${i}" aria-hidden="true">
    <circle cx="20" cy="20" r="18" fill="${s}"/>
    <circle cx="14" cy="12" r="5" fill="#ffffff" fill-opacity="0.22"/>
    ${c}${d}${l}
  </svg>`}function Ve(e,i){const s=Math.max(0,Math.min(8,Number(e)||0)),n=s/8,d=Math.max(0,n*44),c=58-d,p=i?"#6e82a8":"#b8ccf0",u=i?"#d49d3b":"#ffe08a",M="#a9cdf6",P="#78a5e0",T=i?"ioWaterIv":"ioWaterDk";return`<svg viewBox="0 0 56 68" width="52" height="64" class="water-glass-svg" aria-hidden="true">
    <defs>
      <linearGradient id="${T}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${M}"/>
        <stop offset="100%" stop-color="${P}"/>
      </linearGradient>
      <clipPath id="${T}Clip">
        <path d="M 13 14 L 43 14 L 39 58 Q 38.5 61 35 61 L 21 61 Q 17.5 61 17 58 Z"/>
      </clipPath>
    </defs>
    <path d="M 33 14 L 42 3" stroke="${u}" stroke-width="3.2" stroke-linecap="round"/>
    <g clip-path="url(#${T}Clip)">
      <rect x="10" y="${c.toFixed(1)}" width="36" height="${(d+6).toFixed(1)}" fill="url(#${T})" fill-opacity="0.86"/>
      ${s>0?`<ellipse cx="28" cy="${c.toFixed(1)}" rx="15" ry="2.2" fill="#d9ebff" fill-opacity="0.72"/>`:""}
      ${s>=2?`<rect x="19" y="${(c+5).toFixed(1)}" width="7.5" height="7.5" rx="2" transform="rotate(-14 23 ${(c+9).toFixed(1)})" fill="#eef7ff" fill-opacity="0.65"/>`:""}
      ${s>=4?`<rect x="29" y="${(c+9).toFixed(1)}" width="6.5" height="6.5" rx="2" transform="rotate(18 32 ${(c+12).toFixed(1)})" fill="#eef7ff" fill-opacity="0.58"/>`:""}
    </g>
    <path d="M 13 14 L 43 14 L 39 58 Q 38.5 61 35 61 L 21 61 Q 17.5 61 17 58 Z" fill="none" stroke="${p}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M 19 21 L 21 51" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
    <circle cx="46" cy="20" r="1.4" fill="#ffe08a" fill-opacity="0.85"/>
  </svg>`}function _e(e){const i=Number(e)||0;return i<5.5?"sleepQualPoor":i<6.8?"sleepQualFair":i<=8.5?"sleepQualGood":"sleepQualGreat"}function Ge(e,i){const s=Math.max(3,Math.min(11,Number(e)||7)),n=(s-3)/8,l=80,d=66,c=50,p=Math.PI*c,u=p*(1-n),M=i?"#5641e5":"#9e8eff",P=i?"rgba(42,34,102,0.10)":"rgba(188,184,255,0.14)",T=i?"#161534":"#f7f8ff",A=i?"#68648f":"#9594bb",q=Math.PI*(1-n),C=l+Math.cos(q)*c,D=d-Math.sin(q)*c;return`<svg viewBox="0 0 160 84" width="164" height="84" class="sleep-gauge-svg" role="img" aria-label="${a(t("altarSleepLbl"))} ${s}h">
    <path d="M ${l-c} ${d} A ${c} ${c} 0 0 1 ${l+c} ${d}" fill="none" stroke="${P}" stroke-width="9" stroke-linecap="round"/>
    <path d="M ${l-c} ${d} A ${c} ${c} 0 0 1 ${l+c} ${d}" fill="none" stroke="${M}" stroke-width="9" stroke-linecap="round"
      stroke-dasharray="${p.toFixed(1)}" stroke-dashoffset="${u.toFixed(1)}"/>
    <circle cx="${C.toFixed(1)}" cy="${D.toFixed(1)}" r="5.5" fill="#f7f8ff" stroke="${M}" stroke-width="2"/>
    <text x="${l}" y="${d-10}" text-anchor="middle" fill="${T}" font-family="Inter, system-ui, sans-serif" font-size="25" font-weight="600">${s.toFixed(1).replace(/\.0$/,"")}h</text>
    <text x="${l-c}" y="${d+14}" text-anchor="middle" fill="${A}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="8">3h</text>
    <text x="${l+c}" y="${d+14}" text-anchor="middle" fill="${A}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="8">11h</text>
  </svg>`}function ze(e,i){if(!e?.enabled||!e.startDateStr)return null;const s=p=>{const u=String(p||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);return u?Date.UTC(Number(u[1]),Number(u[2])-1,Number(u[3]))/864e5:null},n=s(e.startDateStr),l=s(i);if(n===null||l===null)return null;const d=Math.max(21,Math.min(35,Number(e.lengthDays)||28));return(Math.floor(l-n)%d+d)%d+1}function We(e,i,s,n){const p=2*Math.PI*38,u=[{frac:.18,color:"#ef8dc8"},{frac:.3,color:"#a89bff"},{frac:.14,color:"#f3d58d"},{frac:.38,color:"#7ab8ff"}];let M=0;const P=u.map(v=>{const b=v.frac*p-4,w=-M*p;return M+=v.frac,`<circle cx="48" cy="48" r="38" fill="none" stroke="${v.color}" stroke-width="6.5" stroke-linecap="round"
      stroke-dasharray="${b.toFixed(1)} ${(p-b).toFixed(1)}" stroke-dashoffset="${w.toFixed(1)}" transform="rotate(-90 48 48)"/>`}).join(""),T=(-90+(e-.5)/Math.max(1,i)*360)*(Math.PI/180),A=48+Math.cos(T)*38,q=48+Math.sin(T)*38;return`<svg viewBox="0 0 96 96" width="92" height="92" role="img" aria-label="Cycle vs Moon">
    <circle cx="48" cy="48" r="26" fill="${n?"rgba(91,70,232,0.12)":"rgba(124,107,255,0.22)"}"/>
    ${P}
    <circle cx="48" cy="48" r="20" fill="${n?"#eeecfa":"#1f1d45"}" stroke="${n?"#68648f":"#c5c4e3"}" stroke-opacity="0.35" stroke-width="1"/>
    <text x="48" y="46" text-anchor="middle" fill="${n?"#161534":"#cfc6ff"}" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="600">D${e}</text>
    <text x="48" y="59" text-anchor="middle" fill="${n?"#68648f":"#c5c4e3"}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="8">${s}%☽</text>
    <circle cx="${A.toFixed(1)}" cy="${q.toFixed(1)}" r="5" fill="#f7f8ff" stroke="#161534" stroke-width="1.4"/>
  </svg>`}function Qe(e,i){const s=[...e||[]].sort((S,F)=>(S.dateStr||"").localeCompare(F.dateStr||"")).slice(-28);if(s.length<2)return"";const n=640,l=152,d=28,c=18,p=n-d*2,u=l-c*2-12,M=i?"#5641e5":"#9e8eff",P=i?"#3d7ee0":"#f7f8ff",T=i?"rgba(91,70,232,0.10)":"rgba(138,122,255,0.15)",A=i?"rgba(42,34,102,0.09)":"rgba(188,184,255,0.12)",q=i?"#68648f":"#9594bb",C=S=>d+S/Math.max(1,s.length-1)*p,D=s.map((S,F)=>`${C(F).toFixed(1)},${(c+u-(Math.max(1,Math.min(5,S.energy||3))-1)/4*u).toFixed(1)}`).join(" "),v=s.map((S,F)=>{const V=Number.isFinite(Number(S.sleepHours))?Number(S.sleepHours):7,_=Math.max(0,Math.min(1,(V-3)/8));return`${C(F).toFixed(1)},${(c+u-_*u).toFixed(1)}`}).join(" "),b=s.map((S,F)=>{const V=Math.max(0,Math.min(100,Number(S.moonFrac)||50))/100;return`${C(F).toFixed(1)},${(c+u-V*u).toFixed(1)}`}),w=c+u,E=`M ${C(0).toFixed(1)} ${w.toFixed(1)} L ${b.join(" L ")} L ${C(s.length-1).toFixed(1)} ${w.toFixed(1)} Z`;return`<svg viewBox="0 0 ${n} ${l}" class="strategy-curve-svg" role="img" aria-label="${a(t("patternsCorrHead"))}">
    <line x1="${d}" y1="${c}" x2="${n-d}" y2="${c}" stroke="${A}" stroke-dasharray="3 3"/>
    <line x1="${d}" y1="${(c+u/2).toFixed(1)}" x2="${n-d}" y2="${(c+u/2).toFixed(1)}" stroke="${A}" stroke-dasharray="3 3"/>
    <line x1="${d}" y1="${w}" x2="${n-d}" y2="${w}" stroke="${A}"/>
    <path d="${E}" fill="${T}"/>
    <polyline points="${v}" fill="none" stroke="${P}" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="4 3"/>
    <polyline points="${D}" fill="none" stroke="${M}" stroke-width="2.1" stroke-linejoin="round"/>
    <text x="${d}" y="${l-4}" fill="${q}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="9">${a(s[0].dateStr.slice(5))}</text>
    <text x="${n-d}" y="${l-4}" text-anchor="end" fill="${q}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="9">${a(s[s.length-1].dateStr.slice(5))}</text>
  </svg>`}function Nt(e,{onUnlocked:i,scopeLabel:s=""}={}){e.innerHTML=`
    <div class="pin-gate-wrap">
      <form class="ornate-plate pin-gate-card" id="pin-gate-form" autocomplete="off">
        <div class="pin-gate-emblem" aria-hidden="true">${Ht({size:64,idPrefix:"pinGateLogo",showMedallion:!0})}</div>
        <h2 class="reading-card-title">${t("vaultLockedTitle")}</h2>
        <p class="reading-copy" style="text-align:center">${s||t("vaultLockedSub")}</p>
        <label class="field" style="width:100%">
          <span class="sr-only">${t("vaultPinPlaceholder")}</span>
          <input
            type="password"
            id="pin-gate-input"
            class="pin-input"
            inputmode="numeric"
            pattern="[0-9]*"
            maxlength="6"
            autocomplete="off"
            placeholder="••••"
            autofocus
            required
          />
        </label>
        ${ct?`<div class="pin-error" role="alert">${a(ct)}</div>`:""}
        <button type="submit" class="primary-btn" style="width:100%">${t("vaultUnlockBtn")}</button>
      </form>
    </div>
  `,e.querySelector("#pin-gate-form")?.addEventListener("submit",n=>{n.preventDefault();const l=e.querySelector("#pin-gate-input")?.value||"";de(l)?(ct="",i?.()):(ct=t("vaultPinWrong"),Nt(e,{onUnlocked:i,scopeLabel:s}))})}function x(e,i,s,n={}){if(dt(),Yt()){Nt(e,{scopeLabel:t("vaultLockedSub"),onUnlocked:()=>{n.onLockChanged?.(),x(e,i,s,n)}});return}const l=he(),d=s.theme==="ivory",c=s.primaryProfile,p=N(),u=Oe(i),M=new Date().getHours(),P=p.checkins.find(r=>r.profileId===c.id&&r.dateStr===u)||null,T=yt??P?.mood??"serene",A=mt??P?.energy??3,q=Y??P?.intention??"",C=X??P?.water??0,D=tt??P?.sleepHours??7,v=zt(i,c,{voice:p.voice,focus:p.focus,traditionPath:p.traditionPath,mood:T,energy:A,intention:q,hour:M,lang:l}),b=be(i,c,{...p,checkins:p.checkins},{oracleHistory:Xt(),journalEntries:Mt(),lang:l}),w=ve([],i,c,{voice:p.voice,lang:l}),E=Ee(i,l),S=p.cycleConfig||{enabled:!1,startDateStr:"",lengthDays:28},F=ze(S,u),V=te(p.checkins,c.id,u),_=ee(),h=ye(i,c,p,l),at=me(b.sanctuary.planetId,l),it=fe(i,c,l,p.traditionPath),pt=`
    <div class="editorial-tabs altar-tabs" role="tablist" aria-label="${t("vAltar")}">
      <button type="button" role="tab" aria-selected="${O==="ritual"}" class="editorial-tab ${O==="ritual"?"active":""}" data-altar-tab="ritual">✧ ${t("altarTabRitual")}</button>
      <button type="button" role="tab" aria-selected="${O==="mirror"}" class="editorial-tab ${O==="mirror"?"active":""}" data-altar-tab="mirror">◎ ${t("altarTabMirror")}</button>
      <button type="button" role="tab" aria-selected="${O==="patterns"}" class="editorial-tab ${O==="patterns"?"active":""}" data-altar-tab="patterns">△ ${t("altarTabPatterns")}</button>
      <button type="button" role="tab" aria-selected="${O==="vault"}" class="editorial-tab ${O==="vault"?"active":""}" data-altar-tab="vault">⚷ ${t("altarTabVault")}</button>
    </div>
  `;let z="";if(O==="ritual"){const r=Wt.map($=>`
      <button type="button" class="mood-sticker-btn ${T===$?"active":""}" data-mood="${$}" style="--sticker-col:${ft[$]||"#B2A3D8"}">
        <span class="mood-sticker-face">${Je($,40)}</span>
        <span class="mood-sticker-label">${t(`mood_${$}`)}</span>
      </button>
    `).join(""),o=(p.checkins||[]).filter($=>!$.profileId||$.profileId===c.id).sort(($,ut)=>($.dateStr||"").localeCompare(ut.dateStr||"")).slice(-10),y=o.length?`<div class="mood-streak-wrap">
          <div class="metric-label">${t("altarMoodStreakLbl")}</div>
          <div class="mood-streak-bars">
            ${o.map($=>{const ut=Math.max(24,Math.min(100,(Number($.energy)||3)/5*100)),Gt=ft[$.mood]||"#B2A3D8";return`<span class="mood-streak-col" style="height:${ut}%;background:${Gt}" title="${a($.dateStr)} · ${a(t(`mood_${$.mood}`))}"></span>`}).join("")}
          </div>
        </div>`:"",f=[1,2,3,4,5].map($=>`
      <button type="button" class="energy-dot ${A>=$?"on":""}" data-energy="${$}" aria-label="${t("altarEnergyLbl")} ${$}/5">${$}</button>
    `).join(""),L=Lt.map($=>`
      <button type="button" class="editorial-voice-btn ${p.voice===$?"active":""}" data-voice="${$}">${t(`voice_${$}`)}</button>
    `).join(""),g=v.transits.length?v.transits.map($=>`<span class="altar-transit-chip ${$.soft?"is-soft":"is-hard"}">${a($.label)}</span>`).join(""):`<span class="altar-transit-chip">${t("altarNoTransits")}</span>`,I=w.nextGoldenHour,lt=$e(w.planetaryHours.hours,w.activeHourIdx,w.goldenHourIndices,{theme:s.theme,size:184}),W=t(_e(D)),G=[{k:t("scanAlign"),v:`${w.alignmentScore}%`},{k:t("scanPhase"),v:`${v.moonFrac}%`},{k:t("scanRuler"),v:`${w.planetaryHours.dayRulerSymbol} ${w.planetaryHours.dayRulerName}`},{k:t("scanVoc"),v:w.voc.isVoidNow?t("scanActive"):t("scanClear")},{k:"DP",v:String(v.personalDay)},{k:"AP",v:String(v.personalYear)},{k:"✦",v:String(w.goldenHourIndices.length)}],B=b.identity,H=b.recommendedRitual,Ot=(i.shownBodies||i.bodies||[]).find($=>$.id==="moon"),xt=Ae(et(Ot?.lonDeg??0),l),nt=H?.herbs?.[0]||ge(it?.correspondences?.herb||"",1,l)[0]||null,kt=b.planner.suggestedTasks?.[0]?.text||"",wt=Array.isArray(H?.ingredients)&&H.ingredients.length?H.ingredients.slice(0,3).join(" · "):"",Rt=t({tarot:"oracleTabTarot",spanish:"oracleTabSpanish",iching:"oracleTabIChing",runes:"oracleTabRunes",pendulum:"oracleTabPendulum",geomancy:"oracleTabGeomancy",lenormand:"oracleTabLenormand",ogham:"oracleTabOgham",astragaloi:"oracleTabAstragaloi",kaucim:"oracleTabKauCim"}[b.todayOracle.recommendedMode]||"oracleTabTarot"),St=(b.planner.suggestedTasks||[]).slice(0,2),Et=qt(i,J,{theme:s.theme}),Jt=It(i,J,l),Vt=je(w.alignmentScore,d),_t=v.headline||v.affirmation||h.phaseArchetype.essence||"";z=`
      <section class="ornate-plate altar-top-bar">
        <div class="altar-top-bar-left">
          <div class="reading-kicker">${a(v.dateStr)} · ${a(v.phaseName)} (${v.moonFrac}%) · ${a(v.planetaryHour)}</div>
          <h3 class="altar-greeting">${a(v.greeting)}</h3>
          <div class="editorial-meta-ledger">
            <span class="altar-id-crest" aria-hidden="true">${Ht({size:20,idPrefix:"altarHeroLogo",showMedallion:!0})}</span>
            <span>☉ ${a(B.bigThree.sun.signName)}</span>
            <span>☽ ${a(B.bigThree.moon.signName)}</span>
            <span>↑ ${a(B.bigThree.asc.signName)}</span>
            <span class="ledger-accent">${a(B.dominantElement.label)}</span>
            <span class="ledger-trad" style="--pill-accent:${B.school.accent}">${B.school.icon} ${a(B.school.shortName)}</span>
            <span>${a(t(`rel_${B.relationshipStatus}`))}</span>
          </div>
        </div>
        <div class="altar-top-bar-right">
          <span class="bento-kicker">${t("altarVoiceLbl")}</span>
          <div class="altar-voice-seg" role="group">${L}</div>
        </div>
      </section>

      <section class="altar-bento-3" aria-label="${a(t("altarTitle"))}">
        <div class="altar-bento-col">
          <article class="trad-card bento-card">
            <div class="bento-card-head">
              <span class="bento-kicker">✦ ${a(t("bentoSkyToday"))}</span>
              <span class="trad-sub">${v.moonFrac}%</span>
            </div>
            <p class="bento-lead-copy">${a(_t)}</p>
            <div class="altar-transit-row">${g}</div>
          </article>

          <article class="trad-card bento-card is-gold-glow">
            <div class="bento-card-head">
              <span class="bento-kicker">◈ ${a(t("bentoGoldenWin"))}</span>
              <button type="button" class="bento-domain-pill" data-bento-open-election>✦ ${a(t("elecShortBtn"))}</button>
            </div>
            <div class="bento-orb-row">
              <span class="bento-gold-orb" aria-hidden="true"></span>
              <div style="min-width:0">
                <strong class="bento-window-time">${I?`${a(I.symbol)} ${a(I.startStr)}–${a(I.endStr)}`:"—"}</strong>
                <span class="bento-muted">${a(w.planetaryHours.currentHour?.name||t("plannerNextGold"))}</span>
              </div>
            </div>
            <div class="bento-domain-pills">
              <button type="button" class="bento-domain-pill" data-bento-open-forecast>${a(t("fcDomCareer"))}</button>
              <button type="button" class="bento-domain-pill" data-bento-open-forecast>${a(t("fcDomLove"))}</button>
              <button type="button" class="bento-domain-pill" data-bento-open-forecast>${a(t("fcDomWealth"))}</button>
              <button type="button" class="bento-domain-pill" data-bento-open-forecast>${a(t("fcDomVitality"))}</button>
            </div>
          </article>
        </div>

        <article class="ornate-plate living-wheel-card">
          <div class="living-wheel-head">
            <span class="bento-kicker">◎ ${a(t("bentoLivingChart"))}</span>
            <span class="living-month-badge" id="living-wheel-month-lbl">${a(Jt)}</span>
          </div>
          <div class="living-wheel-svg-host" id="living-wheel-svg-host">${Et}</div>
          <div class="living-scrubber-bar">
            <button type="button" class="living-play-btn" id="living-wheel-play" aria-label="Play / Pause" aria-pressed="false">▶</button>
            <input type="range" class="living-scrubber-input" id="living-wheel-scrubber" min="0" max="11" step="1" value="${J}" aria-label="${a(t("bentoScrubAria"))}" />
          </div>
          <div class="living-jump-row">
            <button type="button" class="bento-domain-pill" id="bento-open-wheel">◎ ${a(t("bentoOpenWheel"))}</button>
            <button type="button" class="bento-domain-pill" id="bento-open-sky">✦ ${a(t("bentoOpenSky"))}</button>
          </div>
        </article>

        <div class="altar-bento-col">
          <article class="trad-card bento-card">
            <div class="bento-card-head">
              <span class="bento-kicker">☰ ${a(t("bentoAgenda"))}</span>
              <span class="trad-sub">${b.planner.doneCount}/${b.planner.todayTaskCount}</span>
            </div>
            <div class="bento-agenda-top">
              ${Vt}
              <div style="min-width:0">
                <strong style="display:block;font-size:13px;color:var(--text-1)">${a(t("plannerAlignLbl"))}</strong>
                <span class="bento-muted">${I?`${a(I.symbol)} ${a(I.startStr)}`:a(w.planetaryHours.dayRulerName)}</span>
              </div>
            </div>
            ${St.length?`<ul class="bento-task-list">${St.map($=>`<li>◈ <span>${a($.text)}</span></li>`).join("")}</ul>`:""}
            <div><button type="button" class="ghost-btn altar-planner-cta" id="altar-open-planner">${t("altarOpenPlanner")}</button></div>
          </article>

          <article class="trad-card bento-card">
            <div class="bento-card-head">
              <span class="bento-kicker">☽ ${a(t("bentoPulse"))}</span>
              <span class="trad-sub">${a(E.name)}</span>
            </div>
            <div class="bento-pulse-metrics">
              <div class="bento-pulse-cell"><small>${a(t("altarWaterLbl"))}</small><strong>${C}/8</strong></div>
              <div class="bento-pulse-cell"><small>${a(t("altarSleepLbl"))}</small><strong>${D}h</strong></div>
              <div class="bento-pulse-cell"><small>${a(t("scanPhase"))}</small><strong>${v.moonFrac}%</strong></div>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <span class="bento-muted">${a(W)}</span>
              <button type="button" class="bento-domain-pill" id="bento-jump-checkin">↓ ${a(t("bentoJumpCheckin"))}</button>
            </div>
          </article>
        </div>
      </section>

      <section class="editorial-chronicle ornate-plate" aria-label="${a(t("chronicleHead"))}">
        <div class="editorial-chronicle-top">
          <span class="reading-kicker">◇ ${t("chronicleHead")} ◇</span>
          <span class="trad-sub">${a(h.rulerLore.symbol)} ${a(h.rulerLore.name)} · ${a(h.rulerLore.element)}</span>
        </div>
        <div class="editorial-chronicle-grid">
          <div class="editorial-chronicle-col">
            <div class="metric-label">${t("chroniclePhaseLbl")}</div>
            <h4 class="reading-card-title">${a(h.phaseArchetype.title)}</h4>
            <p class="reading-copy editorial-prose">${a(h.phaseArchetype.essence)}</p>
          </div>
          <div class="editorial-chronicle-col">
            <div class="metric-label">${t("chronicleRulerLbl")} · ${a(h.rulerLore.symbol)} ${a(h.rulerLore.name)}</div>
            <h4 class="reading-card-title">${a(h.rulerLore.virtue)}</h4>
            <p class="reading-copy editorial-prose">${a(h.rulerLore.note)}</p>
          </div>
        </div>
        <div class="editorial-do-dont">
          <div class="editorial-list-block is-favor">
            <div class="metric-label">✓ ${t("chronicleFavorsHead")}</div>
            <ul class="editorial-list">
              ${h.favors.map($=>`<li>${a($)}</li>`).join("")}
            </ul>
          </div>
          <div class="editorial-list-block is-avoid">
            <div class="metric-label">✕ ${t("chronicleAvoidsHead")}</div>
            <ul class="editorial-list">
              ${h.avoids.map($=>`<li>${a($)}</li>`).join("")}
            </ul>
          </div>
        </div>
        <div class="editorial-contemplation">
          <div class="editorial-contemplation-copy">
            <div class="metric-label">${t("chroniclePromptHead")}</div>
            <blockquote class="altar-affirmation">“${a(h.contemplationPrompt)}”</blockquote>
          </div>
          <button type="button" class="ghost-btn" id="chronicle-to-journal">${t("chronicleReflectBtn")}</button>
        </div>
      </section>

      <section class="altar-connected-wrap" aria-label="${a(t("altarConnectedHead"))}">
        <div class="sacred-divider" style="margin:6px 0 14px">◇ ${t("altarConnectedHead")} ◇</div>
        <div class="altar-connected-grid">
          <article class="trad-card altar-conn-card">
            <div class="metric-label">I · ${t("altarConnRitual")}</div>
            ${nt?`
              <div class="altar-herb-head">
                <img class="altar-herb-img" src="${a(nt.imageUrl)}" alt="${a(nt.name)}" width="104" height="104" decoding="async" />
                <div style="min-width:0">
                  <h4 class="altar-conn-title">${a(H?`${H.traditionIcon} ${H.title}`:B.school.shortName)}</h4>
                  <span class="herb-latin">${a(nt.name)} · ${a(nt.latin)}</span>
                </div>
              </div>
            `:`
              <h4 class="altar-conn-title">${a(H?`${H.traditionIcon} ${H.title}`:B.school.shortName)}</h4>
            `}
            <div class="trad-sub" style="margin-top:4px;color:var(--gold)">☾ M${xt.number} · ${a(xt.name)}</div>
            <p class="reading-copy altar-conn-sub">${a(H?`${t(`grimCat_${H.category}`)} · ${H.duration}`:B.school.motto)}${wt?` — ${a(wt)}`:""}</p>
            <div class="view-actions-inline">
              <button type="button" class="ghost-btn" id="conn-open-ritual">${t("altarConnOpenRitual")}</button>
              <button type="button" class="ghost-btn" id="conn-open-sigils">✧ ${a(t("grimTabSigils"))}</button>
              ${H?`<button type="button" class="ghost-btn" id="conn-ritual-plan">+ ${t("plannerTabToday")}</button>`:""}
            </div>
          </article>

          <article class="trad-card altar-conn-card is-featured">
            <div class="metric-label">II · ${t("altarConnOracle")}</div>
            <h4 class="altar-conn-title">${a(b.todayOracle.hasDrawToday?b.todayOracle.latest.headline:Rt)}</h4>
            <p class="reading-copy altar-conn-sub">${a(b.todayOracle.prompt)}</p>
            <div class="view-actions-inline">
              <button type="button" class="primary-btn" id="conn-open-oracle">${b.todayOracle.hasDrawToday?t("altarConnViewOracle"):t("altarConnAskOracle")}</button>
              ${b.partnerBridge.highlight?`<button type="button" class="ghost-btn" id="conn-open-compat">⚭ ${t("vCompat")}</button>`:""}
            </div>
          </article>

          <article class="trad-card altar-conn-card">
            <div class="metric-label">III · ${t("altarConnPlanner")}</div>
            <h4 class="altar-conn-title">${b.planner.doneCount} / ${b.planner.todayTaskCount} · ${b.planner.alignmentScore}%</h4>
            <p class="reading-copy altar-conn-sub">${I?`${t("plannerNextGold")}: ${a(I.symbol)} ${a(I.startStr)}–${a(I.endStr)}`:t("plannerAlignLbl")}${kt?` · ${a(kt)}`:""}</p>
            <div class="view-actions-inline">
              <button type="button" class="primary-btn" id="conn-open-election">✦ ${t("elecShortBtn")}</button>
              <button type="button" class="ghost-btn" id="conn-autofill-day">${t("altarConnAutoFill")}</button>
              <button type="button" class="ghost-btn" id="conn-open-planner">${t("altarOpenPlanner")}</button>
            </div>
          </article>

          <article class="trad-card altar-conn-card">
            <div class="metric-label">IV · ${t("altarConnSanctuary")}</div>
            <h4 class="altar-conn-title">${a(b.sanctuary.breathPattern)} · ${a(t(`mood_${b.sanctuary.mood}`))}</h4>
            <p class="reading-copy altar-conn-sub">${a(at.quality)} — ${a(b.sanctuary.reason)}</p>
            <div class="view-actions-inline">
              <button type="button" class="ghost-btn" id="conn-open-sanctuary">${t("altarConnBreathe")}</button>
            </div>
          </article>
        </div>
      </section>

      <div class="altar-two-col" style="margin-bottom:14px">
        <article class="trad-card altar-clock-card">
          <div class="insp-title">
            <span>${t("altarClockHead")}</span>
            <span class="trad-sub">${a(w.planetaryHours.currentHour?.name||"")}</span>
          </div>
          <div class="altar-clock-wrap">${lt}</div>
        </article>

        <article class="trad-card body-rhythm-card">
          <div class="insp-title">
            <span>${t("altarBodyHead")}</span>
            <span class="trad-sub">${a(E.name)}</span>
          </div>
          <div class="body-rhythm-grid">
            <div class="body-rhythm-block">
              <div class="metric-label">${t("altarWaterLbl")}</div>
              <div class="water-glass-wrap">
                ${Ve(C,d)}
                <div class="water-stepper-col">
                  <div class="water-stepper">
                    <button type="button" class="icon-btn" id="water-minus" aria-label="-1">−</button>
                    <span class="water-count">${t("altarGlasses",{n:C})}</span>
                    <button type="button" class="icon-btn" id="water-plus" aria-label="+1">+</button>
                  </div>
                  <p class="reading-copy body-rhythm-tip">${a(t("altarWaterTip",{sign:E.name}))}</p>
                </div>
              </div>
            </div>
            <div class="body-rhythm-block body-sleep-block">
              <div class="metric-label">${t("altarSleepLbl")}</div>
              ${Ge(D,d)}
              <span class="sleep-qual-badge">${a(W)}</span>
              <div class="sleep-pills-row" role="group" aria-label="${t("altarSleepLbl")}">
                ${[6.5,7,7.5,8,8.5].map($=>`<button type="button" class="sleep-pill-btn ${Number(D)===$?"active":""}" data-sleep-preset="${$}">${$}</button>`).join("")}
              </div>
              <input type="range" id="sleep-range" min="3" max="11" step="0.5" value="${D}" class="sleep-range" aria-label="${t("altarSleepLbl")}" />
              <p class="reading-copy body-rhythm-tip">${a(v.moonFrac>=85?t("altarSleepFullTip",{f:v.moonFrac}):t("altarSleepNormalTip"))}</p>
            </div>
          </div>
          <div class="cycle-toggle-row">
            <label class="planner-check-wrap">
              <input type="checkbox" id="cycle-enabled-cb" ${S.enabled?"checked":""} />
              <span>${t("altarCycleToggle")}</span>
            </label>
          </div>
          ${S.enabled?`
            <div class="cycle-config-row">
              ${F?We(F,S.lengthDays,v.moonFrac,d):""}
              <div class="cycle-inputs">
                <label class="field">
                  <span>${t("altarCycleStartLbl")}</span>
                  <input type="date" id="cycle-start-date" value="${a(S.startDateStr||u)}" />
                </label>
                <label class="field">
                  <span>${t("altarCycleLenLbl")}</span>
                  <input type="number" id="cycle-len-days" min="21" max="35" value="${S.lengthDays}" />
                </label>
                ${F?`<span class="cycle-pill-badge">✦ ${t("altarCycleDayRead",{d:F,len:S.lengthDays,phase:v.phaseName})}</span>`:""}
              </div>
            </div>
          `:""}
        </article>
      </div>

      <section class="trad-card altar-scan-card" style="margin-bottom:14px">
        <div class="insp-title"><span>${t("altarScanHead")}</span><span class="trad-sub">7 / 7</span></div>
        <div class="altar-scan-strip">
          ${G.map($=>`<div class="altar-scan-cell"><span class="metric-label">${a($.k)}</span><strong>${a($.v)}</strong></div>`).join("")}
        </div>
      </section>

      <div class="altar-two-col">
        <form class="trad-card altar-checkin-form" id="altar-checkin-form">
          <div class="insp-title">
            <span>${t("altarCheckinHead")}</span>
            <span class="trad-sub">${P?t("altarSavedToday"):t("altarFocus_"+p.focus)}</span>
          </div>
          <div>
            <div class="metric-label" style="margin-bottom:8px">${t("altarMoodLbl")}</div>
            <div class="mood-sticker-grid">${r}</div>
            ${y}
          </div>
          <div>
            <div class="metric-label" style="margin-bottom:6px">${t("altarEnergyLbl")} (${A}/5)</div>
            <div class="energy-steps">${f}</div>
          </div>
          <label class="field">
            <span>${t("altarIntentionLbl")}</span>
            <input type="text" id="altar-intention" maxlength="140" value="${a(q)}" placeholder="${t("altarIntentionPh")}" />
          </label>
          <button type="submit" class="primary-btn">${t("altarSaveCheckin")}</button>
        </form>

        <article class="trad-card altar-brief-card">
          <div class="insp-title">
            <span>${t("altarBriefHead")}</span>
            <span class="trad-sub">DP ${v.personalDay} · AP ${v.personalYear}</span>
          </div>
          <div class="altar-transit-list">${g}</div>
          <h4 class="reading-card-title" style="color:var(--gold)">${a(v.headline)}</h4>
          <p class="reading-copy">${a(v.reflection)}</p>
          <div class="altar-ritual-box">
            <div class="metric-label">${t("altarMicroRitual")}</div>
            <p class="reading-copy" style="margin:3px 0 0">${a(v.microRitual)}</p>
          </div>
          <blockquote class="altar-affirmation">“${a(v.affirmation)}”</blockquote>
          <div class="view-actions-inline" style="margin-top:6px">
            <button type="button" class="primary-btn" id="altar-export-card">${t("altarExportCard")}</button>
            <button type="button" class="ghost-btn" id="altar-to-journal">${t("oracleSaveJournal")}</button>
            <button type="button" class="ghost-btn" id="altar-to-sanctuary">${t("oracleListenHour")}</button>
            <button type="button" class="ghost-btn" id="altar-to-reading">${t("vReading")}</button>
          </div>
        </article>
      </div>
    `}else if(O==="mirror"){const r=p.mirror.filter(f=>!f.profileId||f.profileId===c.id),o=r[0]||null,y=Kt.map(f=>`
      <button type="button" class="ghost-btn ${Z===f?"active":""}" data-mirror-topic="${f}">${t(`mirrorTopic_${f}`)}</button>
    `).join("");z=`
      <form class="ornate-plate mirror-console" id="mirror-form">
        <div class="oracle-position-kicker">${t("mirrorKicker")}</div>
        <div class="mirror-topics">${y}</div>
        <label class="field">
          <span class="trad-sub">${t("mirrorInputLbl")}</span>
          <textarea id="mirror-input" rows="3" maxlength="260" placeholder="${t("mirrorInputPh")}" required></textarea>
        </label>
        <div style="display:flex;justify-content:flex-end">
          <button type="submit" class="primary-btn">${t("mirrorSubmitBtn")}</button>
        </div>
      </form>

      ${o?`
        <article class="ornate-plate mirror-reply-card">
          <div class="trad-card-head">
            <div>
              <span class="oracle-position-kicker">${a(o.topicLabel)} · ${a(o.dateStr)}</span>
              <h3 class="reading-card-title" style="color:var(--gold);margin-top:4px">${a(o.salutation)}</h3>
            </div>
            <span class="trad-sub">${a(o.planetaryHourLabel)}</span>
          </div>
          ${o.question?`<p class="mirror-user-quote">“${a(o.question)}”</p>`:""}
          <p class="oracle-prose" style="color:var(--text-1)">${a(o.mirrorText)}</p>
          <div class="journal-stamps">
            <span>◈ ${a(o.arcana?.numeral)} ${a(o.arcana?.name)}</span>
            <span>ᛟ ${a(o.rune?.glyph)} ${a(o.rune?.name)}</span>
            <span>${a(o.leadTransitLabel)}</span>
          </div>
          <div class="mirror-prompts-box">
            <div class="metric-label">${t("mirrorPromptsHead")}</div>
            <ul class="mirror-prompts-list">
              ${(o.prompts||[]).map(f=>`<li>${a(f)}</li>`).join("")}
            </ul>
            <p class="reading-copy" style="margin-top:6px;font-style:italic">${a(o.groundingStep)}</p>
          </div>
          <div class="view-actions-inline" style="margin-top:6px">
            <button type="button" class="ghost-btn" id="mirror-save-journal">${t("mirrorToJournal")}</button>
            <button type="button" class="ghost-btn" id="mirror-to-sanctuary">${t("oracleListenHour")}</button>
          </div>
        </article>
      `:""}

      ${r.length>1?`
        <section class="trad-card" style="margin-top:14px">
          <div class="insp-title">
            <span>${t("mirrorHistoryHead")} (${r.length})</span>
            <button type="button" class="ghost-btn danger-btn" id="mirror-clear-all">${t("mirrorClearAll")}</button>
          </div>
          <div class="oracle-history-list">
            ${r.slice(1).map(f=>`
              <div class="oracle-history-item">
                <div class="oracle-history-meta">
                  <strong style="color:var(--gold)">${a(f.topicLabel)} · ${a(f.arcana?.name)} · ${a(f.rune?.name)}</strong>
                  <span class="trad-sub">${a(f.dateStr)} — “${a(f.question)}”</span>
                </div>
                <button type="button" class="ghost-btn danger-btn" data-mirror-del="${a(f.id)}" aria-label="${t("delete")}">✕</button>
              </div>
            `).join("")}
          </div>
        </section>
      `:""}
    `}else if(O==="patterns"){const r=Ut({checkins:p.checkins,journalEntries:Mt(),oracleHistory:Ne(),mirrorEntries:p.mirror,profileId:c.id,todayDateStr:u,lang:l}),o=Math.max(1,...r.topMoods.map(g=>g.count)),y=Math.max(1,...r.topSymbols.map(g=>g.count)),f=(p.checkins||[]).filter(g=>!g.profileId||g.profileId===c.id),L=Qe(f,d);z=`
      <section class="ornate-plate patterns-insight-hero">
        <div class="oracle-position-kicker">${t("patternsInsightHead")}</div>
        <p class="reading-headline" style="font-size:18px;margin-top:4px">${a(r.insight)}</p>
        <p class="reading-copy" style="margin:6px 0 0;color:var(--gold)">${a(t("patternsMoonMoodPred",{sign:E.name,el:Le({fire:"Fuego",earth:"Tierra",air:"Aire",water:"Agua"}[E.element]||"Agua",l),tone:t(`patternsTone_${E.element}`)}))}</p>
      </section>

      <div class="patterns-kpi-grid">
        <div class="trad-card"><div class="metric-label">${t("patternsStreakNow")}</div><div class="numerology-big-num is-gold">${r.streak.current}d</div></div>
        <div class="trad-card"><div class="metric-label">${t("patternsStreakBest")}</div><div class="numerology-big-num">${r.streak.best}d</div></div>
        <div class="trad-card"><div class="metric-label">${t("patternsCheckins")}</div><div class="numerology-big-num">${r.totalCheckins}</div></div>
        <div class="trad-card"><div class="metric-label">${t("patternsMirrorCount")}</div><div class="numerology-big-num">${r.totalMirror}</div></div>
      </div>

      <section class="trad-card" style="margin-bottom:14px">
        <div class="insp-title">
          <span>${t("patternsCorrHead")}</span>
          <span class="trad-sub">${t("patternsCorrLegend")}</span>
        </div>
        ${L||`<p class="reading-copy">${t("patternsCorrNoData")}</p>`}
      </section>

      <div class="altar-two-col">
        <article class="trad-card">
          <div class="insp-title"><span>${t("patternsLunarHead")}</span><span class="trad-sub">1–5</span></div>
          <div class="patterns-bars">
            ${r.lunarEnergy.map(g=>`
              <div class="bar-row" style="grid-template-columns:104px minmax(0,1fr) 54px">
                <span>${a(g.label)}</span>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.round(g.avgEnergy/5*100)}%"></div></div>
                <span class="trad-sub" style="text-align:right">${g.count?`${g.avgEnergy}/5`:"—"}</span>
              </div>
            `).join("")}
          </div>
        </article>

        <article class="trad-card">
          <div class="insp-title"><span>${t("patternsMoodHead")}</span><span class="trad-sub">${r.totalCheckins}</span></div>
          <div class="patterns-bars">
            ${r.topMoods.length?r.topMoods.map(g=>`
              <div class="bar-row" style="grid-template-columns:104px minmax(0,1fr) 36px">
                <span>${a(g.label)}</span>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.round(g.count/o*100)}%"></div></div>
                <span class="trad-sub" style="text-align:right">${g.count}</span>
              </div>
            `).join(""):`<p class="reading-copy">${t("patternsNoData")}</p>`}
          </div>
        </article>
      </div>

      <section class="trad-card" style="margin-top:14px">
        <div class="insp-title">
          <span>${t("patternsSymbolsHead")}</span>
          <span class="trad-sub">${r.topJournalTag?`${t("journalStatTopTag")}: ${a(r.topJournalTag)}`:""}</span>
        </div>
        <div class="patterns-bars">
          ${r.topSymbols.length?r.topSymbols.map(g=>`
            <div class="bar-row" style="grid-template-columns:minmax(110px,180px) minmax(0,1fr) 36px">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a(g.label)}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.round(g.count/y*100)}%"></div></div>
              <span class="trad-sub" style="text-align:right">×${g.count}</span>
            </div>
          `).join(""):`<p class="reading-copy">${t("patternsNoSymbols")}</p>`}
        </div>
      </section>
    `}else{const r=Me(l);z=`
      <div class="altar-two-col">
        <article class="trad-card">
          <div class="insp-title"><span>${t("vaultIdentityHead")}</span><span class="trad-sub">${a(c.dateStr)}</span></div>
          <p class="reading-copy"><strong>${a(c.name)}</strong> · ${a(c.cityName)} (${a(c.timeStr)})</p>
          <label class="field">
            <span class="metric-label">${t("vaultTradLbl")}</span>
            <select id="vault-trad-select" class="compact-select">
              ${r.map(o=>`<option value="${o.id}" ${p.traditionPath===o.id?"selected":""}>${o.icon} ${a(o.name)}</option>`).join("")}
            </select>
          </label>
          <div>
            <div class="metric-label" style="margin-bottom:6px">${t("altarVoiceLbl")}</div>
            <div class="seg-group" role="group">
              ${Lt.map(o=>`<button type="button" class="ghost-btn ${p.voice===o?"active":""}" data-voice="${o}">${t(`voice_${o}`)}</button>`).join("")}
            </div>
          </div>
          <div>
            <div class="metric-label" style="margin-bottom:6px">${t("vaultFocusLbl")}</div>
            <div class="mood-grid">
              ${Zt.map(o=>`<button type="button" class="mood-chip ${p.focus===o?"active":""}" data-focus="${o}">${t(`altarFocus_${o}`)}</button>`).join("")}
            </div>
          </div>
          <div>
            <div class="metric-label" style="margin-bottom:6px">${t("vaultRelLbl")}</div>
            <div class="mood-grid">
              ${pe.map(o=>`<button type="button" class="mood-chip ${p.relationshipStatus===o?"active":""}" data-vault-rel="${o}">${t(`rel_${o}`)}</button>`).join("")}
            </div>
          </div>
          <div>
            <div class="metric-label" style="margin-bottom:6px">${t("vaultExpLbl")}</div>
            <div class="mood-grid">
              ${ue.map(o=>`<button type="button" class="mood-chip ${p.experienceLevel===o?"active":""}" data-vault-exp="${o}">${t(`exp_${o}`)}</button>`).join("")}
            </div>
          </div>
          <label class="cosmo-switch-row" for="vault-autosync">
            <div>
              <strong>${t("vaultAutoSyncLbl")}</strong>
              <span class="trad-sub" style="display:block">${t("vaultAutoSyncDesc")}</span>
            </div>
            <input type="checkbox" role="switch" id="vault-autosync" class="cosmo-switch" ${p.autoSync!==!1?"checked":""} />
          </label>
          <div class="view-actions-inline" style="margin-top:6px">
            <button type="button" class="ghost-btn" id="vault-edit-profile">${t("vaultEditProfile")}</button>
            <button type="button" class="ghost-btn" id="vault-replay-onboard">${t("vaultReplayOnboard")}</button>
          </div>
        </article>

        <article class="trad-card">
          <div class="insp-title">
            <span>${t("vaultPinHead")}</span>
            <span class="trad-sub" style="color:${_?"var(--gold)":"var(--text-3)"}">${_?t("vaultPinActive"):t("vaultPinOff")}</span>
          </div>
          <p class="reading-copy">${t("vaultPinDesc")}</p>
          ${_?`
            <form id="vault-clear-pin-form" class="vault-pin-row" autocomplete="off">
              <input type="password" id="vault-cur-pin" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="${t("vaultCurrentPinPh")}" class="compact-input" required />
              <button type="submit" class="ghost-btn danger-btn">${t("vaultRemovePin")}</button>
            </form>
            <div class="view-actions-inline">
              <button type="button" class="primary-btn" id="vault-lock-now">${t("vaultLockNow")}</button>
            </div>
          `:`
            <form id="vault-set-pin-form" class="vault-pin-row" autocomplete="off">
              <input type="password" id="vault-new-pin" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="${t("vaultPinPlaceholder")}" class="compact-input" required />
              <button type="submit" class="primary-btn">${t("vaultSavePin")}</button>
            </form>
          `}
          ${R?`<div class="${Q?"pin-error":"trad-sub"}" style="color:${Q?"var(--coral)":"var(--gold)"}">${a(R)}</div>`:""}
        </article>
      </div>

      <section class="trad-card" style="margin-top:14px">
        <div class="insp-title"><span>${t("vaultBackupHead")}</span><span class="trad-sub">.cosmotheca · AES-256-GCM · v6</span></div>
        <p class="reading-copy">${t("vaultBackupDesc")}</p>
        <div class="vault-crypto-row">
          <input type="password" id="vault-enc-pass" class="compact-input" placeholder="${a(t("vaultPassPh"))}" autocomplete="new-password" />
          <button type="button" class="primary-btn" id="vault-export-enc-btn">⚷ ${a(t("vaultExportEncBtn"))}</button>
        </div>
        <div class="view-actions-inline" style="margin-top:8px">
          <button type="button" class="ghost-btn" id="vault-export-btn">${t("vaultExportBtn")}</button>
          <input type="file" id="vault-import-file" accept=".cosmotheca,.json,application/json,application/octet-stream" hidden />
          <button type="button" class="ghost-btn" id="vault-import-btn">${t("vaultImportBtn")}</button>
        </div>
      </section>

      <section class="trad-card" style="margin-top:14px">
        <div class="insp-title">
          <span>🔔 ${a(t("remPanelHead"))}</span>
          <button type="button" class="ghost-btn" id="rem-export-ics-btn">⬇ .ics</button>
        </div>
        <p class="reading-copy">${a(t("remPanelSub"))}</p>
        <div class="rem-presets-row" style="margin:8px 0">
          ${Dt(i.shownJd,l).map(o=>`
            <button type="button" class="ghost-btn" data-rem-preset-id="${a(o.id)}" data-rem-preset-title="${a(o.title)}" data-rem-preset-body="${a(o.body)}" data-rem-preset-iso="${a(o.fireAtIso)}" data-rem-preset-label="${a(o.dateLabel)}">
              🔔 ${a(o.title)} <small style="opacity:0.7">(${a(o.dateLabel.slice(5,10))})</small>
            </button>
          `).join("")}
        </div>
        <div class="rem-active-list">
          ${(p.scheduledReminders||[]).length?(p.scheduledReminders||[]).map(o=>`
                <div class="oracle-history-item">
                  <div class="oracle-history-meta">
                    <strong style="color:var(--gold)">🔔 ${a(o.title)}</strong>
                    <span class="trad-sub">${a(o.dateLabel||o.fireAtIso.slice(0,16).replace("T"," "))}</span>
                  </div>
                  <button type="button" class="ghost-btn danger-btn" data-rem-del="${a(o.id)}" aria-label="${a(t("delete"))}">✕</button>
                </div>
              `).join(""):`<div class="trad-sub" style="text-align:center;padding:8px">${a(t("remEmpty"))}</div>`}
        </div>
      </section>
    `}e.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${t("altarTitle")}</h2>
        <p>${t("altarSub",{name:c.name})}</p>
      </div>
      <div class="view-actions-inline">
        <span class="altar-streak-pill">✦ ${V.current} ${V.current===1?{es:"día",en:"day",ru:"дн.",de:"Tag",fr:"jour","zh-TW":"天"}[l]||"día":t("altarDaysStreak")}</span>
        ${_?`<button type="button" class="ghost-btn" id="altar-quick-lock">⚷ ${t("vaultLockNow")}</button>`:""}
      </div>
    </div>
    ${pt}
    ${z}
  `,e.querySelectorAll("[data-altar-tab]").forEach(r=>{r.addEventListener("click",()=>{O=r.dataset.altarTab,R="",x(e,i,s,n)})}),e.querySelectorAll("[data-voice]").forEach(r=>{r.addEventListener("click",()=>{const o=N();U({...o,voice:r.dataset.voice}),x(e,i,s,n)})}),e.querySelectorAll("[data-focus]").forEach(r=>{r.addEventListener("click",()=>{const o=N();U({...o,focus:r.dataset.focus}),x(e,i,s,n)})}),e.querySelector("#vault-trad-select")?.addEventListener("change",r=>{const o=r.target.value||"eclectic",y=N();U({...y,traditionPath:o}),n.onTraditionChanged?.(o),x(e,i,s,n)}),e.querySelectorAll("[data-vault-rel]").forEach(r=>{r.addEventListener("click",()=>{const o=N();U({...o,relationshipStatus:r.dataset.vaultRel}),x(e,i,s,n)})}),e.querySelectorAll("[data-vault-exp]").forEach(r=>{r.addEventListener("click",()=>{const o=N();U({...o,experienceLevel:r.dataset.vaultExp}),x(e,i,s,n)})}),e.querySelector("#vault-autosync")?.addEventListener("change",r=>{const o=N();U({...o,autoSync:!!r.target.checked})}),e.querySelector("#altar-quick-lock")?.addEventListener("click",()=>{Tt(),n.onLockChanged?.(),x(e,i,s,n)}),e.querySelector("#chronicle-to-journal")?.addEventListener("click",()=>{n.onSaveToJournal?.({title:`${t("chronicleHead")} · ${h.phaseArchetype.title}`,tag:"Intuición",body:[`${h.rulerLore.symbol} ${h.rulerLore.name} — ${h.rulerLore.virtue}`,h.phaseArchetype.essence,`“${h.contemplationPrompt}”`].join(`

`)})}),e.querySelector("#conn-open-ritual")?.addEventListener("click",()=>{n.onOpenGrimoireTab?.("rituals")}),e.querySelector("#conn-open-sigils")?.addEventListener("click",()=>{n.onOpenGrimoireTab?.("sigils")}),e.querySelector("#conn-ritual-plan")?.addEventListener("click",()=>{const r=b.recommendedRitual;r&&n.onAutoScheduleDay?.([{text:r.title,intent:r.category==="abundance"?"money":r.category==="love"?"love":"wellness"}])}),e.querySelector("#conn-open-oracle")?.addEventListener("click",()=>{n.onOpenOracleWith?.({mode:b.todayOracle.recommendedMode,focus:b.todayOracle.recommendedFocus,intention:b.todayIntention||""})}),e.querySelector("#conn-open-compat")?.addEventListener("click",()=>{n.onOpenCompatibility?.()}),e.querySelector("#conn-autofill-day")?.addEventListener("click",()=>{n.onAutoScheduleDay?.(b.planner.suggestedTasks)}),e.querySelector("#conn-open-election")?.addEventListener("click",()=>{n.onOpenElection?.()}),e.querySelector("#conn-open-planner")?.addEventListener("click",()=>{n.onOpenPlanner?.()}),e.querySelector("#conn-open-sanctuary")?.addEventListener("click",()=>{n.onOpenSanctuary?.({planetId:b.sanctuary.planetId,pattern:b.sanctuary.breathPattern})}),e.querySelector("#altar-open-planner")?.addEventListener("click",()=>{n.onOpenPlanner?.()});const K=r=>{const o=v.moonFrac,y=o<=12?"new":o>=88?"full":o<50?"wax":"wan";Pt({profileId:c.id,dateStr:u,mood:T,energy:A,intention:e.querySelector("#altar-intention")?.value.trim()??q,moonFrac:o,phaseKey:y,water:C,sleepHours:D,cycleDay:F,...r})};e.querySelector("#water-minus")?.addEventListener("click",()=>{X=Math.max(0,C-1),K({water:X}),x(e,i,s,n)}),e.querySelector("#water-plus")?.addEventListener("click",()=>{X=Math.min(12,C+1),K({water:X}),x(e,i,s,n)}),e.querySelector("#sleep-range")?.addEventListener("change",r=>{tt=Number(r.target.value),K({sleepHours:tt}),x(e,i,s,n)}),e.querySelectorAll("[data-sleep-preset]").forEach(r=>{r.addEventListener("click",()=>{tt=Number(r.dataset.sleepPreset),K({sleepHours:tt}),x(e,i,s,n)})}),e.querySelector("#cycle-enabled-cb")?.addEventListener("change",r=>{vt({enabled:r.target.checked,startDateStr:S.startDateStr||u}),x(e,i,s,n)}),e.querySelector("#cycle-start-date")?.addEventListener("change",r=>{vt({startDateStr:r.target.value}),x(e,i,s,n)}),e.querySelector("#cycle-len-days")?.addEventListener("change",r=>{vt({lengthDays:Number(r.target.value)||28}),x(e,i,s,n)}),e.querySelectorAll("[data-mood]").forEach(r=>{r.addEventListener("click",()=>{yt=r.dataset.mood,Y=e.querySelector("#altar-intention")?.value??Y,x(e,i,s,n)})}),e.querySelectorAll("[data-energy]").forEach(r=>{r.addEventListener("click",()=>{mt=Number(r.dataset.energy),Y=e.querySelector("#altar-intention")?.value??Y,x(e,i,s,n)})}),e.querySelector("#altar-checkin-form")?.addEventListener("submit",r=>{r.preventDefault();const o=e.querySelector("#altar-intention")?.value.trim()||"",y=v.moonFrac,f=y<=12?"new":y>=88?"full":y<50?"wax":"wan";Pt({profileId:c.id,dateStr:u,mood:T,energy:A,intention:o,moonFrac:y,phaseKey:f,water:C,sleepHours:D,cycleDay:F});const L=N();let g=!1;if(L.autoSync!==!1){o&&((L.plannerTasks||[]).some(G=>(!G.profileId||G.profileId===c.id)&&G.dateStr===u&&G.text.toLowerCase()===o.toLowerCase())||(ae({profileId:c.id,dateStr:u,text:o,intent:L.focus==="love"?"love":L.focus==="craft"?"career":L.focus==="calm"?"wellness":"growth"}),g=!0));const I=i.shownParts;re({sourceId:`checkin_${c.id}_${u}`,title:`${t("vAltar")}: ${u}`,tag:"Intuición",body:[`${t(`mood_${T}`)} · ${A}/5 · ${v.phaseName} (${y}%)`,o?`“${o}”`:v.headline,v.affirmation].join(`

`),stamp:{jd:i.shownJd,dateStr:`${u} ${String(I.hour).padStart(2,"0")}:${String(I.minute).padStart(2,"0")}`,moonFrac:y,tithi:i.vedic?.panchanga?.tithiName||"",solarTerm:`${i.chinese?.solarTerm?.char||""} ${i.chinese?.solarTerm?.pinyin||""}`.trim(),tzolkin:i.maya?.tzolkin?.formatted||"",raymi:i.andean?.activeRaymi?.name||"",retro:i.retrogradeNow?.map(W=>W.symbol).join(" ")||"—"}}).added&&(g=!0)}yt=null,mt=null,Y=null,X=null,tt=null,j(g?t("altarCheckinSyncedToast"):t("altarCheckinSavedToast")),x(e,i,s,n)}),e.querySelector("#altar-export-card")?.addEventListener("click",()=>{n.onExportAltarCard?.(v)}),e.querySelector("#altar-to-journal")?.addEventListener("click",()=>{n.onSaveToJournal?.({title:`${t("vAltar")}: ${v.dateStr}`,tag:"Intuición",body:[v.greeting,v.headline,v.reflection,`${t("altarMicroRitual")}: ${v.microRitual}`,`“${v.affirmation}”`].join(`

`)})}),e.querySelector("#altar-to-sanctuary")?.addEventListener("click",()=>{n.onOpenSanctuaryWithPlanet?.(v.planetaryHourId)}),e.querySelector("#altar-to-reading")?.addEventListener("click",()=>{n.onOpenView?.("reading")}),e.querySelectorAll("[data-mirror-topic]").forEach(r=>{r.addEventListener("click",()=>{Z=Z===r.dataset.mirrorTopic?"":r.dataset.mirrorTopic,e.querySelectorAll("[data-mirror-topic]").forEach(o=>o.classList.toggle("active",o.dataset.mirrorTopic===Z))})}),e.querySelector("#mirror-form")?.addEventListener("submit",r=>{r.preventDefault();const o=e.querySelector("#mirror-input")?.value.trim();if(!o)return;const y=Qt(o,Z,i,c,{voice:p.voice,focus:p.focus,lang:l});ne(y),Z="",n.onPlayChime?.(),x(e,i,s,n)}),e.querySelector("#mirror-save-journal")?.addEventListener("click",()=>{const r=N().mirror.find(o=>!o.profileId||o.profileId===c.id);r&&n.onSaveToJournal?.({title:`${t("altarTabMirror")}: ${r.topicLabel}`,tag:"Intuición",body:[`“${r.question}”`,r.mirrorText,...r.prompts||[],r.groundingStep].join(`

`)})}),e.querySelector("#mirror-to-sanctuary")?.addEventListener("click",()=>{const r=N().mirror.find(o=>!o.profileId||o.profileId===c.id);n.onOpenSanctuaryWithPlanet?.(r?.planetaryHourId||"moon")}),e.querySelectorAll("[data-mirror-del]").forEach(r=>{r.addEventListener("click",()=>{oe(r.dataset.mirrorDel),x(e,i,s,n)})}),e.querySelector("#mirror-clear-all")?.addEventListener("click",()=>{ie(c.id),x(e,i,s,n)}),e.querySelector("#vault-edit-profile")?.addEventListener("click",()=>n.onEditProfile?.()),e.querySelector("#vault-replay-onboard")?.addEventListener("click",()=>n.onOpenOnboarding?.()),e.querySelector("#vault-lock-now")?.addEventListener("click",()=>{Tt(),n.onLockChanged?.(),x(e,i,s,n)}),e.querySelector("#vault-set-pin-form")?.addEventListener("submit",r=>{r.preventDefault();const o=e.querySelector("#vault-new-pin")?.value||"";se(o).ok?(R=t("vaultPinSavedToast"),Q=!1,j(R),n.onLockChanged?.()):(R=t("vaultPinInvalid"),Q=!0),x(e,i,s,n)}),e.querySelector("#vault-clear-pin-form")?.addEventListener("submit",r=>{r.preventDefault();const o=e.querySelector("#vault-cur-pin")?.value||"";le(o).ok?(R=t("vaultPinRemovedToast"),Q=!1,j(R),n.onLockChanged?.()):(R=t("vaultPinWrong"),Q=!0),x(e,i,s,n)}),e.querySelector("#vault-export-enc-btn")?.addEventListener("click",async()=>{const r=e.querySelector("#vault-enc-pass")?.value||"";if(r.length<4){R=t("vaultPassShortErr"),Q=!0,j(R),x(e,i,s,n);return}try{const o=Ct(),y=await Fe(o,r),L=`cosmotheca-boveda-${String(c.name||"inner").toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${u}.cosmotheca`;typeof window<"u"&&window.CosmoAndroid?.saveEncryptedVault?(window.CosmoAndroid.saveEncryptedVault(L,y),j(t("vaultExportEncToast"))):(At(y,L),j(t("vaultExportEncToast"))),R=""}catch{j(t("vaultRestoreErr"))}}),e.querySelector("#vault-export-btn")?.addEventListener("click",()=>{const r=Ct(),o=String(c.name||"inner").toLowerCase().replace(/[^a-z0-9]+/g,"-");At(JSON.stringify(r,null,2),`cosmotheca-boveda-${o}-${u}.json`)});const rt=e.querySelector("#vault-import-file");e.querySelector("#vault-import-btn")?.addEventListener("click",()=>rt?.click()),rt?.addEventListener("change",async()=>{const r=rt.files?.[0];if(r)try{const o=await r.text();let y;if(De(o)){let L=e.querySelector("#vault-enc-pass")?.value||"";if(!L&&typeof window<"u"&&typeof window.prompt=="function"&&(L=window.prompt(t("vaultPassPrompt"))||""),!L){j(t("vaultPassShortErr"));return}y=await Ie(o,L)}else y=JSON.parse(o);const f=ce(y);if(!f.ok)throw new Error("schema");j(t("vaultRestoredToast",{j:f.counts.journal,c:f.counts.checkins,o:f.counts.oracleHistory}),3600),n.onVaultRestored?.()}catch{j(t("vaultDecryptErr"))}}),e.querySelectorAll("[data-rem-preset-id]").forEach(r=>{r.addEventListener("click",()=>{const o=Te({id:r.dataset.remPresetId,kind:"lunar",title:r.dataset.remPresetTitle,body:r.dataset.remPresetBody,fireAtIso:r.dataset.remPresetIso,dateLabel:r.dataset.remPresetLabel});j(o.nativeScheduled?t("remSavedNativeToast"):t("remSavedToast")),x(e,i,s,n)})}),e.querySelectorAll("[data-rem-del]").forEach(r=>{r.addEventListener("click",()=>{const o=(N().scheduledReminders||[]).find(y=>y.id===r.dataset.remDel);Pe(o||{id:r.dataset.remDel}),j(t("journalDeleted")),x(e,i,s,n)})}),e.querySelector("#rem-export-ics-btn")?.addEventListener("click",()=>{const r=N().scheduledReminders||[],o=r.length?r:Dt(i.shownJd,l);Ce(o,`cosmotheca-reminders-${u}.ics`),j(t("remIcsToast"))});const st=()=>{const r=e.querySelector("#living-wheel-svg-host"),o=e.querySelector("#living-wheel-month-lbl");return!r||!document.body.contains(r)?(dt(),!1):(r.innerHTML=qt(i,J,{theme:s.theme}),o&&(o.textContent=It(i,J,l)),!0)},m=e.querySelector("#living-wheel-scrubber");m?.addEventListener("input",()=>{J=Math.max(0,Math.min(11,parseInt(m.value,10)||0)),st()});const k=e.querySelector("#living-wheel-play");k?.addEventListener("click",()=>{if(ot!==null){dt(),k.textContent="▶",k.setAttribute("aria-pressed","false");return}k.textContent="❚❚",k.setAttribute("aria-pressed","true"),ot=setInterval(()=>{J=(J+1)%12,m&&(m.value=String(J)),st()||dt()},900)}),e.querySelectorAll("[data-bento-open-forecast]").forEach(r=>{r.addEventListener("click",()=>n.onOpenView?.("career_forecast"))}),e.querySelectorAll("[data-bento-open-election]").forEach(r=>{r.addEventListener("click",()=>n.onOpenElection?.())}),e.querySelector("#bento-open-wheel")?.addEventListener("click",()=>{n.onOpenView?.("wheel")}),e.querySelector("#bento-open-sky")?.addEventListener("click",()=>{n.onOpenView?.("sky")}),e.querySelector("#bento-jump-checkin")?.addEventListener("click",()=>{e.querySelector("#altar-checkin-form")?.scrollIntoView({behavior:"smooth",block:"center"})})}export{x as renderAltarView,Nt as renderPinLockGate};
