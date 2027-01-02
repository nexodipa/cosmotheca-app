import{a5 as ba,a6 as De,a7 as ge,g as Ve,A as t,a8 as ha,o as ma,a as $a,n as Ct,M as va,a9 as ya,a0 as pt,aa as fa,ab as xa,ac as gt,$ as Sa,ad as ut,ae as ka,V as At,W as Pt,t as La}from"./grimoire-lore-Pr7jbL18.js";import{s as F,n as wa,o as Ta,p as Ia,q as Ca,u as zt,v as qa,w as Ma,l as Aa,x as Pa,y as jt,z as za,A as ja}from"./index-DRoE0AvV.js";import{g as je,c as Ye,r as Je,P as Qe,a as He,b as Ea,d as Ha,e as Ft,f as Ot,h as Na,i as _a,j as Ba,k as Da,C as Wt}from"./occultCraft-jkG24hdO.js";import{c as Ut,r as yt}from"./talismanEngine-D6VhXHOj.js";import{s as Ra}from"./remindersBridge-B48ugqvV.js";import{a as Ga,b as Fa,d as Kt,g as Vt,e as Oa,c as Wa}from"./esoteric-atlas-BKdPD2fs.js";import{g as Ua,a as Ka,b as Va,r as Et,m as ft,d as Yt,e as Ya,f as Ja}from"./kabbalah-studio-ELUlOdIB.js";import{g as Jt,a as Qa,r as Qt,c as Za,W as Xa}from"./shem-goetia-atlas-DU8KK0rB.js";import"./synastry-pro-BoB6na4D.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";const es=["es","en","ru","de","fr","zh-TW"],rt=a=>es.includes(a||Ve())?a||Ve():"es",Ee=(a,c)=>a&&(a[c]||a.es||a.en)||"",We=a=>String(a??"").replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[c]);let ts=0;function fe(a,c,i=-90,s="outer",r=200,n=200){return Array.from({length:a},(b,h)=>{const p=(i+h*360/a)*Math.PI/180;return{x:Number((r+Math.cos(p)*c).toFixed(1)),y:Number((n+Math.sin(p)*c).toFixed(1)),role:s}})}const xt=[{id:"flower_of_life",glyph:"❀",nodeCount:13,name:{es:"Flor de la Vida",en:"Flower of Life",ru:"Цветок Жизни",de:"Blume des Lebens",fr:"Fleur de Vie","zh-TW":"生命之花"},desc:{es:"13 nodos: centro emisor, corona interior de 6 y perímetro de 6 para irradiar armonía completa.",en:"13 nodes: central emitter, 6-stone inner ring, and 6-stone outer ring for balanced harmony.",ru:"13 узлов: центр, внутреннее кольцо из 6 камней и внешний круг для целостной гармонии.",de:"13 Knoten: Zentrum, innerer 6er-Ring und äußerer 6er-Kreis für ausgewogene Harmonie.",fr:"13 nœuds : centre, couronne intérieure de 6 et cercle extérieur de 6 pour l’harmonie.","zh-TW":"13 個晶位：中央主石、內環六星與外環六方，構築圓滿諧振場域。"},nodes:[{x:200,y:200,role:"center"},...fe(6,68,-90,"inner"),...fe(6,134,-60,"outer")]},{id:"metatron",glyph:"✡",nodeCount:13,name:{es:"Cubo de Metatrón",en:"Metatron’s Cube",ru:"Куб Метатрона",de:"Metatrons Würfel",fr:"Cube de Métatron","zh-TW":"梅塔特隆立方體"},desc:{es:"13 nodos con enlaces completos entre vértices para protección estructural, foco y claridad.",en:"13 nodes joined across all vertices for structural protection, clarity, and sovereign focus.",ru:"13 узлов с полными лучами для структурной защиты, ясности и собранной воли.",de:"13 vollverbundene Knoten für Schutz, Klarheit und gebündelte Ausrichtung.",fr:"13 nœuds reliés entre sommets pour protection structurée, clarté et concentration.","zh-TW":"13 個頂點全連線矩陣，凝聚幾何結構護衛、清晰思維與定力。"},nodes:[{x:200,y:200,role:"center"},...fe(6,70,-90,"inner"),...fe(6,140,-90,"outer")]},{id:"seed_of_life",glyph:"◎",nodeCount:7,name:{es:"Semilla de la Vida",en:"Seed of Life",ru:"Семя Жизни",de:"Samen des Lebens",fr:"Graine de Vie","zh-TW":"生命之種"},desc:{es:"7 nodos (1 + 6 círculos entrelazados): ideal para nuevos comienzos, sanación y rituales diarios.",en:"7 nodes (1 + 6 overlapping rings): ideal for fresh starts, gentle healing, and daily altars.",ru:"7 узлов (1 + 6 пересекающихся кругов): для новых начинаний, покоя и ежедневного алтаря.",de:"7 Knoten (1 + 6 Ringe): ideal für Neuanfang, sanfte Heilung und tägliche Rituale.",fr:"7 nœuds (1 + 6 cercles) : idéal pour nouveaux départs, douceur et rituels quotidiens.","zh-TW":"7 個晶位（1 主石＋6 重疊圓環）：適合開啟新章、溫和療癒與日常祭壇。"},nodes:[{x:200,y:200,role:"center"},...fe(6,92,-90,"inner")]},{id:"sri_yantra",glyph:"△",nodeCount:9,name:{es:"Sri Yantra",en:"Sri Yantra",ru:"Шри Янтра",de:"Sri Yantra",fr:"Sri Yantra","zh-TW":"吉祥聖圖（Sri Yantra）"},desc:{es:"9 nodos (bindu central + 4 puntas solares + 4 lunares): manifiesta intención y abundancia.",en:"9 nodes (central bindu + 4 solar & 4 lunar points): channels focused manifestation and flow.",ru:"9 узлов (бинду + 4 солнечные и 4 лунные вершины): для намерения и потока изобилия.",de:"9 Knoten (Bindu + 4 Sonnen- und 4 Mondspitzen): bündelt Absicht und Fülle.",fr:"9 nœuds (bindu central + 4 pointes solaires et 4 lunaires) : manifeste intention et abondance.","zh-TW":"9 個晶位（中央極點 Bindu＋四陽四陰交錯三角）：聚焦顯化意志與豐盛流動。"},nodes:[{x:200,y:200,role:"center"},...fe(4,82,-90,"inner"),...fe(4,136,-45,"outer")]}],as=[{id:"protection",templateId:"metatron",center:"clear_quartz",inner:"obsidian",outer:"black_tourmaline",planetId:"saturn",name:{es:"Escudo de Umbral",en:"Threshold Shield",ru:"Щит порога",de:"Schwellenschild",fr:"Bouclier du Seuil","zh-TW":"結界護宅陣"},intent:{es:"Protejo mi espacio, disuelvo lo ajeno y sostengo límites firmes.",en:"I shield my space, release foreign noise, and hold clear boundaries.",ru:"Я защищаю пространство и храню чистые границы.",de:"Ich schütze meinen Raum und wahre klare Grenzen.",fr:"Je protège mon espace et maintiens des limites claires.","zh-TW":"守護我的空間，淨化外擾，立下清明安穩的結界。"}},{id:"abundance",templateId:"sri_yantra",center:"citrine",inner:"tiger_eye",outer:"green_aventurine",planetId:"jupiter",name:{es:"Corriente Áurea",en:"Golden Current",ru:"Золотой поток",de:"Goldener Strom",fr:"Courant d’Or","zh-TW":"金脈豐盛陣"},intent:{es:"Abro caminos de prosperidad serena, trabajo justo y expansión.",en:"I open paths for steady prosperity, fair work, and growth.",ru:"Я открываю путь для устойчивого достатка и роста.",de:"Ich öffne Wege für stetigen Wohlstand und Wachstum.",fr:"J’ouvre des chemins de prospérité juste et d’essor.","zh-TW":"開啟穩健豐盛、正當回報與事業拓展之流。"}},{id:"love",templateId:"seed_of_life",center:"rose_quartz",inner:"moonstone",outer:"clear_quartz",planetId:"venus",name:{es:"Cáliz de Ternura",en:"Chalice of Grace",ru:"Чаша нежности",de:"Kelch der Anmut",fr:"Calice de Douceur","zh-TW":"柔心良緣陣"},intent:{es:"Cultivo afecto recíproco, escucha sincera y calma en el corazón.",en:"I cultivate mutual warmth, honest listening, and peace of heart.",ru:"Я питаю взаимное тепло, доверие и покой сердца.",de:"Ich nähre gegenseitige Wärme, Vertrauen und Herzensfrieden.",fr:"Je cultive la chaleur réciproque, l’écoute et la paix du cœur.","zh-TW":"滋養雙向溫情、真誠傾聽與心輪平靜。"}},{id:"intuition",templateId:"flower_of_life",center:"amethyst",inner:"labradorite",outer:"moonstone",planetId:"moon",name:{es:"Espejo de Selenia",en:"Lunar Mirror",ru:"Зеркало Селены",de:"Mondspiegel",fr:"Miroir Lunaire","zh-TW":"月鏡靈覺陣"},intent:{es:"Afino mi percepción sutil, los sueños lúcidos y la guía interior.",en:"I refine subtle perception, lucid dreams, and inner guidance.",ru:"Я утончаю интуицию, осознанные сны и внутренний голос.",de:"Ich verfeinere Intuition, Klarträume und innere Führung.",fr:"J’affine mon intuition, mes rêves lucides et ma guidance.","zh-TW":"淬鍊細微直覺、清明夢境與內在洞見。"}},{id:"clarity",templateId:"metatron",center:"lapis_lazuli",inner:"clear_quartz",outer:"amethyst",planetId:"mercury",name:{es:"Sello de Lucidez",en:"Seal of Lucidity",ru:"Печать ясности",de:"Siegel der Klarheit",fr:"Sceau de Lucidité","zh-TW":"青金清明陣"},intent:{es:"Ordeno mis ideas, hablo con verdad y decido con visión limpia.",en:"I clarify my mind, speak with truth, and choose with steady vision.",ru:"Я упорядочиваю мысли и принимаю ясные решения.",de:"Ich kläre meinen Geist und entscheide mit ruhiger Sicht.",fr:"J’éclaire mes pensées et décide avec justesse.","zh-TW":"整理思緒脈絡，真誠表達並做出清明抉擇。"}},{id:"lunar_healing",templateId:"flower_of_life",center:"garnet_onyx",inner:"rose_quartz",outer:"obsidian",planetId:"mars",name:{es:"Raíz de Vitalidad",en:"Root of Vitality",ru:"Корень силы",de:"Wurzel der Kraft",fr:"Racine de Vitalité","zh-TW":"熾根煥生陣"},intent:{es:"Renuevo mi energía vital desde la tierra y transformo el cansancio.",en:"I renew grounded vitality and transmute fatigue into calm force.",ru:"Я обновляю жизненную силу и преобразую усталость.",de:"Ich erneuere meine Lebenskraft und wandle Erschöpfung.",fr:"Je renouvelle ma force vitale et transforme la fatigue.","zh-TW":"自大地更新生命元氣，轉化疲憊為沉靜韌力。"}}];function ss(a=null){const c=rt(a);return xt.map(i=>({...i,localizedName:Ee(i.name,c),localizedDesc:Ee(i.desc,c)}))}function Zt(a=null){const c=rt(a);return as.map(i=>({...i,localizedName:Ee(i.name,c),localizedIntent:Ee(i.intent,c)}))}function is(a=null){const c=rt(a);return ba.map(i=>De(i,c))}function bt(a){return ge(a)?.color||"#dfc082"}function rs(a,c=.42){const i=String(a||"#dfc082").replace("#","");if(i.length!==6)return"#f3dcac";const s=Math.min(255,Math.round(parseInt(i.slice(0,2),16)+(255-parseInt(i.slice(0,2),16))*c)),r=Math.min(255,Math.round(parseInt(i.slice(2,4),16)+(255-parseInt(i.slice(2,4),16))*c)),n=Math.min(255,Math.round(parseInt(i.slice(4,6),16)+(255-parseInt(i.slice(4,6),16))*c));return`#${s.toString(16).padStart(2,"0")}${r.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}`}function St(a={},c={}){const i=rt(c.lang),s=xt.find(x=>x.id===a.templateId)||xt[0],r=ge(a.center)?a.center:"clear_quartz",n=ge(a.inner)?a.inner:"amethyst",b=ge(a.outer)?a.outer:"black_tourmaline",h=String(a.intent||"").trim(),p=c.theme==="ivory"?"ivory":"noir",$=Number(c.size)||400,l=p==="ivory"?"#f5f2e9":"#0a0a18",v=p==="ivory"?"#ece5d6":"#121226",f=p==="ivory"?"#8c661c":"#dfc082",y=p==="ivory"?"rgba(92,68,28,0.24)":"rgba(223,192,130,0.26)",m=p==="ivory"?"rgba(92,68,28,0.13)":"rgba(184,180,245,0.14)",k=p==="ivory"?"#2c2212":"#ece4cf",o=200,S=200;let d="";if(s.id==="flower_of_life"){const C=[`<circle cx="${o}" cy="${S}" r="68" fill="none" stroke="${y}" stroke-width="1"/>`];for(let A=0;A<6;A++){const I=(-90+A*60)*Math.PI/180;C.push(`<circle cx="${(o+Math.cos(I)*68).toFixed(1)}" cy="${(S+Math.sin(I)*68).toFixed(1)}" r="68" fill="none" stroke="${y}" stroke-width="1"/>`)}C.push(`<circle cx="${o}" cy="${S}" r="134" fill="none" stroke="${f}" stroke-width="1.2" opacity="0.7"/>`),C.push(`<circle cx="${o}" cy="${S}" r="144" fill="none" stroke="${m}" stroke-width="1"/>`),d=C.join("")}else if(s.id==="metatron"){const x=s.nodes,C=[];for(let I=0;I<x.length;I++)for(let z=I+1;z<x.length;z++)C.push(`<line x1="${x[I].x}" y1="${x[I].y}" x2="${x[z].x}" y2="${x[z].y}" stroke="${m}" stroke-width="0.9"/>`);const A=x.filter(I=>I.role==="outer").map(I=>`${I.x},${I.y}`).join(" ");C.push(`<polygon points="${A}" fill="none" stroke="${f}" stroke-width="1.3" opacity="0.75"/>`),C.push(`<circle cx="${o}" cy="${S}" r="140" fill="none" stroke="${y}" stroke-width="1"/>`),d=C.join("")}else if(s.id==="seed_of_life"){const C=[`<circle cx="${o}" cy="${S}" r="54" fill="none" stroke="${y}" stroke-width="1.2"/>`];for(let A=0;A<6;A++){const I=(-90+A*60)*Math.PI/180;C.push(`<circle cx="${(o+Math.cos(I)*54).toFixed(1)}" cy="${(S+Math.sin(I)*54).toFixed(1)}" r="54" fill="none" stroke="${y}" stroke-width="1.1"/>`)}C.push(`<circle cx="${o}" cy="${S}" r="108" fill="none" stroke="${f}" stroke-width="1.2" opacity="0.8"/>`),C.push(`<circle cx="${o}" cy="${S}" r="136" fill="none" stroke="${m}" stroke-width="1"/>`),d=C.join("")}else{const x=(C,A,I,z=1.2)=>`<polygon points="${[0,1,2].map(ce=>{const ie=(A+ce*120)*Math.PI/180;return`${(o+Math.cos(ie)*C).toFixed(1)},${(S+Math.sin(ie)*C).toFixed(1)}`}).join(" ")}" fill="none" stroke="${I}" stroke-width="${z}"/>`;d=`
      <circle cx="${o}" cy="${S}" r="154" fill="none" stroke="${y}" stroke-width="1"/>
      <circle cx="${o}" cy="${S}" r="136" fill="none" stroke="${f}" stroke-width="1.2" opacity="0.72"/>
      ${x(132,-90,f,1.35)}
      ${x(132,90,f,1.35)}
      ${x(94,-90,y,1.15)}
      ${x(94,90,y,1.15)}
      ${x(58,-90,m,1)}
      ${x(58,90,m,1)}
    `}const L={center:bt(r),inner:bt(n),outer:bt(b)},T=`cg_${s.id}_${r.slice(0,4)}_${(++ts).toString(36)}`,G=`
    <radialGradient id="${T}_bg" cx="50%" cy="46%" r="58%">
      <stop offset="0%" stop-color="${v}"/>
      <stop offset="100%" stop-color="${l}"/>
    </radialGradient>
    ${Object.entries(L).map(([x,C])=>`
      <radialGradient id="${T}_${x}" cx="36%" cy="32%" r="68%">
        <stop offset="0%" stop-color="${rs(C,.56)}"/>
        <stop offset="55%" stop-color="${C}"/>
        <stop offset="100%" stop-color="#14111d"/>
      </radialGradient>
    `).join("")}
  `,Q=s.nodes.filter(x=>x.role!=="center").map(x=>`
    <line x1="${o}" y1="${S}" x2="${x.x}" y2="${x.y}" stroke="${f}" stroke-width="0.65" stroke-dasharray="3 4" opacity="0.48"/>
  `).join(""),H=s.nodes.map(x=>{const C=x.role==="center"?20:x.role==="inner"?12.5:10.5,A=x.role==="center"?8:6,I=Array.from({length:A},(z,oe)=>{const ce=(-90+oe*360/A)*Math.PI/180,ie=C*.58;return`${(x.x+Math.cos(ce)*ie).toFixed(1)},${(x.y+Math.sin(ce)*ie).toFixed(1)}`}).join(" ");return`
      <g>
        <circle cx="${x.x}" cy="${x.y}" r="${C+4}" fill="${L[x.role]}" opacity="0.16"/>
        <circle cx="${x.x}" cy="${x.y}" r="${C}" fill="url(#${T}_${x.role})" stroke="${f}" stroke-width="${x.role==="center"?1.8:1.2}"/>
        <polygon points="${I}" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="0.7"/>
      </g>
    `}).join(""),qe=De(ge(r),i)?.name||"",_=De(ge(n),i)?.name||"",u=De(ge(b),i)?.name||"",w="'Cinzel', 'Noto Serif TC', 'Cormorant Garamond', Georgia, serif",M="'Inter', 'Noto Sans TC', system-ui, sans-serif",P=`${qe} · ${_} · ${u}`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="${$}" height="${$}" class="crystal-grid-svg" role="img" aria-label="${We(`${Ee(s.name,i)} — ${P}`)}">
  <defs>${G}</defs>
  <rect width="400" height="400" rx="20" fill="url(#${T}_bg)"/>
  <circle cx="${o}" cy="${S}" r="184" fill="none" stroke="${f}" stroke-width="1.4" opacity="0.55"/>
  <circle cx="${o}" cy="${S}" r="176" fill="none" stroke="${m}" stroke-width="0.9"/>
  ${d}
  ${Q}
  ${H}
  <text x="${o}" y="26" text-anchor="middle" font-family="${w}" font-size="11.5" letter-spacing="2.4" fill="${f}">${We(Ee(s.name,i).toUpperCase())}</text>
  <text x="${o}" y="376" text-anchor="middle" font-family="${M}" font-size="9.5" fill="${k}" opacity="0.88">${We(P)}</text>
  ${h?`<text x="${o}" y="391" text-anchor="middle" font-family="${M}" font-size="8.2" fill="${f}" opacity="0.82">${We(h.slice(0,48))}</text>`:""}
</svg>`}const e=a=>String(a??"").replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[c]);let J="sigils",$e="",U="kamea",B=null,ue="circle",be="gold",he=!1,Ze=!0,R=null,X="",le="",Ae="heptagram",Pe="gold",Ce=0,re="flower_of_life",Se="clear_quartz",ke="amethyst",Le="black_tourmaline",me="",ee="",Ie="free",se="",N=0,Be=5,pe=300,Te=!1,Z=null,Re=!1,j="planets",Xt="sun",kt="tiphareth",Xe="",Ge="decans",et="",E="tree",we="all",V="sephirah",K="tiphareth",ne="luminous",Lt=!0,wt=!1,ze=!0,tt="",Fe="all",Ke="pillar",at="שלום",te=1,W="all",Y="all",st="",Oe="all";const ae={es:"MI OBRA FLORECE EN PAZ",en:"MY WORK BLOOMS IN PEACE",ru:"МОЙ ПУТЬ В МИРЕ",de:"MEIN WERK BLÜHT IN RUHE",fr:"MON ŒUVRE FLEURIT EN PAIX","zh-TW":"願吾道昌明安寧"},it={es:"LUX · VERITAS · PAX",en:"LUX · VERITAS · PAX",ru:"СВЕТ · ИСТИНА · МИР",de:"LICHT · WAHRHEIT · FRIEDE",fr:"LUMIÈRE · VÉRITÉ · PAIX","zh-TW":"光華 · 真誠 · 安寧"};function ve(){Z!=null&&(clearInterval(Z),Z=null),Te=!1}function Ue({codexSub:a,forgeSub:c,kabSub:i,kabMode:s,shemOrdinal:r,ritualId:n,sigilId:b,savedSigils:h=[]}={}){if(a&&["planets","mansions","tree","alchemy","stars","decans"].includes(a)&&(j=a),c&&["sigils","talismans","grids"].includes(c)&&(J=c),i&&["tree","natal","shem72","practice","yetzirah"].includes(i)&&(E=i),s&&["luminous","qliphoth"].includes(s)&&(ne=s),r!=null&&Number.isFinite(Number(r))&&(te=Math.min(72,Math.max(1,Math.round(Number(r))))),typeof n=="string"&&n&&(Ie=n,N=0),typeof b=="string"&&b){se=b;const p=(Array.isArray(h)?h:[]).find($=>$.id===b);p&&($e=p.intent,U=p.method,B=p.planetId,ue=p.frame,be=p.ink,he=!!p.mirror,J="sigils")}}function Ne(a){const c=(a.shownBodies||a.bodies||[]).find(r=>r.id==="moon"),i=Ct(c?.lonDeg??0),s=a.astronomy?.lunar?.diff_deg??90;return{lon:i,diff:s}}function nt(a,c,i){const s=va(a.shownJd,a.targetLat??c.primaryProfile?.lat??0,a.targetLon??c.primaryProfile?.lon??0,c.primaryProfile?.tzOffset??0,i),r=Wt.includes(s.currentHour?.planetId)?s.currentHour.planetId:"sun";return{ph:s,rulerId:r}}function qt(a){const c=a.shownParts;return`${c.year}-${String(c.month).padStart(2,"0")}-${String(c.day).padStart(2,"0")}`}function ea(a){const c=Math.max(0,Math.round(a)),i=Math.floor(c/60),s=c%60;return`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`}async function ht(a,c){const s=new Blob([a],{type:"image/svg+xml;charset=utf-8"}),r=URL.createObjectURL(s);try{const n=await new Promise(($,l)=>{const v=new Image;v.onload=()=>$(v),v.onerror=l,v.src=r}),b=document.createElement("canvas");b.width=1080,b.height=1080,b.getContext("2d").drawImage(n,0,0,1080,1080);const p=b.toDataURL("image/png");await Ma(p,c)}catch{F(t("sigilExportErr"))}finally{URL.revokeObjectURL(r)}}function mt(a,c){const i=new Blob([a],{type:"image/svg+xml;charset=utf-8"}),s=URL.createObjectURL(i),r=document.createElement("a");r.href=s,r.download=c,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(s),4e3),F(t("sigilSvgSavedToast"))}function ns(){const a=[{id:"sigils",glyph:"✧",label:t("forgeSubSigils")},{id:"talismans",glyph:"☉",label:t("forgeSubTalisman")},{id:"grids",glyph:"◈",label:t("forgeSubGrid")}];return`
    <div class="mwg-subtabs" role="tablist" aria-label="${e(t("grimTabSigils"))}">
      ${a.map(c=>`
        <button
          type="button"
          role="tab"
          aria-selected="${J===c.id?"true":"false"}"
          class="mwg-subtab ${J===c.id?"active":""}"
          data-forge-sub="${c.id}"
        ><span aria-hidden="true">${c.glyph}</span><span>${e(c.label)}</span></button>
      `).join("")}
    </div>
  `}function ls(a){const{snapshot:c,appState:i,personal:s,L:r}=a,{rulerId:n}=nt(c,i,r);R||(R=n),X||(X=ae[r]||ae.es),le||(le=it[r]||it.es);const h=i.theme==="ivory"?"ivory":"noir",p=je(r),$=Ut(R,c.shownJd,c.targetLat??i.primaryProfile?.lat??0,c.targetLon??i.primaryProfile?.lon??0,i.primaryProfile?.tzOffset??0,45,r),l=$.topWindows[Ce]||$.topWindows[0],v=yt({planetId:R,intent:X,motto:le,shape:Ae,metal:Pe,intelligence:$.planetMeta.intelligence,spirit:$.planetMeta.spirit},{theme:h,size:380,dateStr:l?.dateStr||qt(c),mansionNum:l?.mansionNum||1}),f=Array.isArray(s.savedTalismans)?s.savedTalismans:[],y=[{id:"gold",dot:"#dfc082"},{id:"silver",dot:"#b8ccf0"},{id:"copper",dot:"#e29e78"},{id:"jade",dot:"#72d9b8"}];return`
    <div class="occult-folio-epigraph">
      <span aria-hidden="true">☉</span>
      <span>${e(t("talSub"))}</span>
    </div>

    <div class="sigil-workbench">
      <section class="ornate-plate sigil-controls-pane">
        <div class="reading-kicker">${$.planetMeta.symbol} ${e($.planetMeta.name)} · ${e($.currentCondition.signName)} ${$.currentCondition.degInSign}° · ${e($.currentCondition.dignityLabel)}</div>
        <h3 class="reading-card-title" style="color:var(--gold);margin:4px 0 10px">☉ ${e(t("talTitle"))}</h3>

        <div class="sigil-control-group">
          <span class="trad-sub">${e(t("sigilPlanetLbl"))}</span>
          <div class="sigil-planet-pills" role="group" aria-label="${e(t("sigilPlanetLbl"))}">
            ${p.map(m=>`
              <button type="button" class="ghost-btn ${m.id===R?"active":""}" data-tal-planet="${m.id}" style="--pill-accent:${m.accent}">
                <span aria-hidden="true">${m.symbol}</span><span>${e(m.name)}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <label class="field" for="tal-intent-input">
          <span>${e(t("sigilIntentLbl"))}</span>
          <input type="text" id="tal-intent-input" maxlength="120" value="${e(X)}" placeholder="${e(t("sigilIntentPh"))}" />
        </label>

        <label class="field" for="tal-motto-input">
          <span>${e(t("talMottoLbl"))}</span>
          <input type="text" id="tal-motto-input" maxlength="48" value="${e(le)}" />
        </label>

        <div class="sigil-control-row">
          <div class="sigil-control-group">
            <span class="trad-sub">${e(t("talShapeLbl"))}</span>
            <div class="sigil-chip-row">
              ${["heptagram","hexagram","circle"].map(m=>`
                <button type="button" class="ghost-btn ${Ae===m?"active":""}" data-tal-shape="${m}">${e(t(`talShape_${m}`))}</button>
              `).join("")}
            </div>
          </div>
          <div class="sigil-control-group">
            <span class="trad-sub">${e(t("talMetalLbl"))}</span>
            <div class="sigil-chip-row">
              ${y.map(m=>`
                <button type="button" class="ghost-btn ${Pe===m.id?"active":""}" data-tal-metal="${m.id}">
                  <span class="grim-candle-swatch" style="background:${m.dot};width:10px;height:10px"></span>
                  <span>${e(t(`talMetal_${m.id}`))}</span>
                </button>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="sacred-divider" style="margin:14px 0 8px">◇ ${e(t("talWindowsHead"))} (45 d) ◇</div>
        <div class="tal-windows-list">
          ${$.topWindows.map((m,k)=>`
            <article class="trad-card tal-win-card ${k===Ce?"is-active":""}">
              <div class="trad-card-head">
                <div>
                  <span class="trad-sub">${e(m.dateStr)} · ${e(m.startHm)}–${e(m.endHm)} · M${m.mansionNum}</span>
                  <h4 class="reading-card-title">${e(m.condition.signName)} ${m.condition.degInSign}° · ${e(m.condition.dignityLabel)}</h4>
                </div>
                <span class="grim-ideal-pill">${m.score}/100</span>
              </div>
              <p class="reading-copy" style="font-size:11.5px;margin-top:4px">${e(m.reasons.slice(0,3).join(" · "))}</p>
              ${m.warnings.length?`<p class="tal-warn-line">⚠ ${e(m.warnings.join(" · "))}</p>`:""}
              <div class="view-actions-inline" style="margin-top:8px">
                <button type="button" class="ghost-btn ${k===Ce?"active":""}" data-tal-win="${k}">◎ ${e(t("talUseWinBtn"))}</button>
                <button type="button" class="ghost-btn" data-tal-remind="${k}">🔔 ${e(t("remSetBtn"))}</button>
              </div>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="ornate-plate sigil-stage-plate">
        <div class="sigil-svg-host" id="tal-stage-mount">${v}</div>
        <div class="sigil-kamea-meta">
          <div><span class="metric-label">${e(t("codexIntelLbl"))}</span><strong>${e($.planetMeta.intelligence.split(" ")[0])}</strong></div>
          <div><span class="metric-label">${e(t("codexSpiritLbl"))}</span><strong>${e($.planetMeta.spirit.split(" ")[0])}</strong></div>
          <div><span class="metric-label">${e(t("talStateLbl"))}</span><strong>${e($.currentCondition.solarStateLabel)}</strong></div>
          <div><span class="metric-label">${e(t("codexColMetal"))}</span><strong>${e($.planetMeta.metal)}</strong></div>
        </div>
        <div class="view-actions-inline" style="justify-content:center;margin-top:12px">
          <button type="button" class="primary-btn" id="tal-save-btn">☉ ${e(t("talSaveBtn"))}</button>
          <button type="button" class="ghost-btn" id="tal-png-btn">⬇ ${e(t("sigilExportPng"))}</button>
          <button type="button" class="ghost-btn" id="tal-svg-btn">⬇ ${e(t("sigilExportSvg"))}</button>
          <button type="button" class="ghost-btn" id="tal-journal-btn">✎ ${e(t("vJournal"))}</button>
        </div>

        <details class="ornate-plate occult-accordion" style="margin-top:14px;text-align:left">
          <summary><span>✦ ${e(t("talStepsHead"))}</span></summary>
          <ol class="tal-steps-list">
            ${$.consecrationSteps.map(m=>`<li>${e(m)}</li>`).join("")}
          </ol>
        </details>
      </section>
    </div>

    <div class="sacred-divider">◇ ${e(t("talVaultHead"))} (${f.length}) ◇</div>
    ${f.length?`
      <div class="sigil-vault-grid">
        ${f.map(m=>{const k=yt({planetId:m.planetId,intent:m.intent,motto:m.motto,shape:m.shape,metal:m.metal},{theme:h,size:160,dateStr:m.dateStr,mansionNum:m.mansionNum}),o=Qe[m.planetId]||Qe.sun;return`
            <article class="trad-card sigil-vault-card">
              <button type="button" class="sigil-vault-preview" data-tal-load="${e(m.id)}" aria-label="${e(m.intent)}">${k}</button>
              <div class="sigil-vault-meta">
                <div class="trad-sub">${o.symbol} ${e(m.dateStr)} · ${m.score}/100 · M${m.mansionNum}</div>
                <strong class="sigil-vault-title">${e(m.intent)}</strong>
                <div class="view-actions-inline" style="margin-top:6px">
                  <button type="button" class="ghost-btn danger-btn" data-tal-del="${e(m.id)}" aria-label="${e(t("delete"))}">✕</button>
                </div>
              </div>
            </article>
          `}).join("")}
      </div>
    `:`<div class="trad-card" style="text-align:center;color:var(--text-3);padding:18px">${e(t("talVaultEmpty"))}</div>`}
  `}function os(a){const{appState:c,personal:i,L:s}=a,n=c.theme==="ivory"?"ivory":"noir",b=ss(s),h=Zt(s),p=is(s),$=b.find(d=>d.id===re)||b[0],l=p.find(d=>d.id===Se)||p[5],v=p.find(d=>d.id===ke)||p[0],f=p.find(d=>d.id===Le)||p[8],y=$.nodes.filter(d=>d.role==="inner").length,m=$.nodes.filter(d=>d.role==="outer").length;me||(me=h[0].localizedName),ee||(ee=h[0].localizedIntent);const k=St({templateId:$.id,center:l.id,inner:v.id,outer:f.id,intent:ee},{theme:n,lang:s,size:380}),o=Array.isArray(i.savedCrystalGrids)?i.savedCrystalGrids:[],S=[{role:t("gridRoleCenter"),stone:l,count:1},...y>0?[{role:t("gridRoleInner"),stone:v,count:y}]:[],...m>0?[{role:t("gridRoleOuter"),stone:f,count:m}]:[]];return`
    <div class="occult-folio-epigraph">
      <span aria-hidden="true">◈</span>
      <span>${e(t("gridSub"))}</span>
    </div>

    <div class="grid-presets-strip" role="group" aria-label="${e(t("gridPresetsLbl"))}">
      ${h.map(d=>`
        <button type="button" class="ghost-btn grid-preset-chip" data-grid-preset="${d.id}">
          <span>◈</span><span>${e(d.localizedName)}</span>
        </button>
      `).join("")}
    </div>

    <div class="sigil-workbench" style="margin-top:12px">
      <section class="ornate-plate sigil-controls-pane">
        <h3 class="reading-card-title" style="color:var(--gold);margin-bottom:10px">◈ ${e(t("gridTitle"))}</h3>

        <div class="sigil-control-group">
          <span class="trad-sub">${e(t("gridTemplateLbl"))}</span>
          <div class="sigil-chip-row">
            ${b.map(d=>`
              <button type="button" class="ghost-btn ${d.id===$.id?"active":""}" data-grid-tpl="${d.id}">
                <span aria-hidden="true">${d.glyph}</span><span>${e(d.localizedName)} (${d.nodeCount})</span>
              </button>
            `).join("")}
          </div>
          <p class="reading-copy" style="font-size:11.5px;margin-top:6px;color:var(--text-3)">${e($.localizedDesc)}</p>
        </div>

        <div class="grid-stone-selectors">
          <label class="field">
            <span>${e(t("gridRoleCenter"))} (1)</span>
            <select id="grid-center-sel" class="compact-input">
              ${p.map(d=>`<option value="${d.id}" ${d.id===l.id?"selected":""}>${e(d.name)} — ${e(d.ruler)}</option>`).join("")}
            </select>
          </label>
          <label class="field">
            <span>${e(t("gridRoleInner"))} (${y})</span>
            <select id="grid-inner-sel" class="compact-input">
              ${p.map(d=>`<option value="${d.id}" ${d.id===v.id?"selected":""}>${e(d.name)} — ${e(d.ruler)}</option>`).join("")}
            </select>
          </label>
          ${m>0?`
            <label class="field">
              <span>${e(t("gridRoleOuter"))} (${m})</span>
              <select id="grid-outer-sel" class="compact-input">
                ${p.map(d=>`<option value="${d.id}" ${d.id===f.id?"selected":""}>${e(d.name)} — ${e(d.ruler)}</option>`).join("")}
              </select>
            </label>
          `:""}
        </div>

        <label class="field" for="grid-name-input">
          <span>${e(t("gridNameLbl"))}</span>
          <input type="text" id="grid-name-input" maxlength="80" value="${e(me)}" />
        </label>
        <label class="field" for="grid-intent-input">
          <span>${e(t("sigilIntentLbl"))}</span>
          <input type="text" id="grid-intent-input" maxlength="140" value="${e(ee)}" />
        </label>

        <div class="sacred-divider" style="margin:12px 0 8px">◇ ${e(t("gridManifestHead"))} ◇</div>
        <div class="ritual-herb-strip">
          ${S.map(d=>`
            <button type="button" class="ritual-herb-chip" data-crystal-zoom-id="${e(d.stone.id)}" data-herb-title="${e(d.stone.name)}" data-herb-latin="${e(d.stone.formula)}" data-herb-img="${e(d.stone.imageUrl)}">
              <img class="ritual-herb-img" src="${e(d.stone.imageUrl)}" alt="${e(d.stone.name)}" width="96" height="72" loading="lazy" decoding="async" />
              <span class="ritual-herb-meta"><strong>${e(d.stone.name)} ×${d.count}</strong><em>${e(d.role)} · ${e(d.stone.formula)}</em></span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="ornate-plate sigil-stage-plate">
        <div class="sigil-svg-host" id="grid-stage-mount">${k}</div>
        <div class="view-actions-inline" style="justify-content:center;margin-top:12px">
          <button type="button" class="primary-btn" id="grid-save-btn">◈ ${e(t("gridSaveBtn"))}</button>
          <button type="button" class="ghost-btn" id="grid-png-btn">⬇ ${e(t("sigilExportPng"))}</button>
          <button type="button" class="ghost-btn" id="grid-svg-btn">⬇ ${e(t("sigilExportSvg"))}</button>
          <button type="button" class="ghost-btn" id="grid-journal-btn">✎ ${e(t("vJournal"))}</button>
        </div>
      </section>
    </div>

    <div class="sacred-divider">◇ ${e(t("gridVaultHead"))} (${o.length}) ◇</div>
    ${o.length?`
      <div class="sigil-vault-grid">
        ${o.map(d=>{const L=St({templateId:d.templateId,center:d.center,inner:d.inner,outer:d.outer,intent:""},{theme:n,lang:s,size:160});return`
            <article class="trad-card sigil-vault-card">
              <button type="button" class="sigil-vault-preview" data-grid-load="${e(d.id)}" aria-label="${e(d.name)}">${L}</button>
              <div class="sigil-vault-meta">
                <div class="trad-sub">${e(d.dateStr)}</div>
                <strong class="sigil-vault-title">${e(d.name)}</strong>
                <div class="view-actions-inline" style="margin-top:6px">
                  <button type="button" class="ghost-btn danger-btn" data-grid-del="${e(d.id)}" aria-label="${e(t("delete"))}">✕</button>
                </div>
              </div>
            </article>
          `}).join("")}
      </div>
    `:`<div class="trad-card" style="text-align:center;color:var(--text-3);padding:18px">${e(t("gridVaultEmpty"))}</div>`}
  `}function cs(a){const{snapshot:c,appState:i,personal:s,L:r}=a,n=ns();if(J==="talismans")return`${n}${ls(a)}`;if(J==="grids")return`${n}${os(a)}`;const{rulerId:b}=nt(c,i,r);B||(B=b),$e||($e=ae[r]||ae.es);const p=i.theme==="ivory"?"ivory":"noir",{diff:$}=Ne(c),l=qt(c),v=je(r),f=v.find(o=>o.id===B)||v[3],y=Ye($e,{method:U,planetId:B,frame:ue,mirror:he}),m=Je(y,{theme:p,ink:be,showGrid:Ze,showLabels:!0,size:380,dateStr:l,moonDiffDeg:$}),k=Array.isArray(s.savedSigils)?s.savedSigils:[];return`
    ${n}
    <div class="occult-folio-epigraph">
      <span aria-hidden="true">✧</span>
      <span>${e(t("sigilSub"))}</span>
    </div>

    <div class="sigil-workbench">
      <section class="ornate-plate sigil-controls-pane">
        <h3 class="reading-card-title" style="color:var(--gold);margin-bottom:10px">✧ ${e(t("sigilTitle"))}</h3>

        <label class="field" for="sigil-intent-input">
          <span>${e(t("sigilIntentLbl"))}</span>
          <input
            type="text"
            id="sigil-intent-input"
            maxlength="120"
            value="${e($e)}"
            placeholder="${e(t("sigilIntentPh"))}"
          />
        </label>

        <div class="sigil-reduction-box" id="sigil-reduction-mount">
          ${ta(y)}
        </div>

        <div class="sigil-control-group">
          <span class="trad-sub">${e(t("sigilMethodLbl"))}</span>
          <div class="editorial-voice-seg" role="group" aria-label="${e(t("sigilMethodLbl"))}">
            <button type="button" class="editorial-voice-btn ${U==="kamea"?"active":""}" data-sig-method="kamea">⊞ ${e(t("sigilMethodKamea"))}</button>
            <button type="button" class="editorial-voice-btn ${U==="rose"?"active":""}" data-sig-method="rose">◎ ${e(t("sigilMethodRose"))}</button>
          </div>
        </div>

        <div class="sigil-control-group">
          <span class="trad-sub">${e(t("sigilPlanetLbl"))}</span>
          <div class="sigil-planet-pills" role="group" aria-label="${e(t("sigilPlanetLbl"))}">
            ${v.map(o=>{const S=o.id===b;return`<button type="button" class="ghost-btn ${o.id===B?"active":""}" data-sig-planet="${o.id}" style="--pill-accent:${o.accent}">
                <span aria-hidden="true">${o.symbol}</span>
                <span>${e(o.name)}</span>
                ${S?`<span class="sigil-hour-dot" title="${e(t("sigilCurrentHour"))}">•</span>`:""}
              </button>`}).join("")}
          </div>
        </div>

        <div class="sigil-control-row">
          <div class="sigil-control-group">
            <span class="trad-sub">${e(t("sigilFrameLbl"))}</span>
            <div class="sigil-chip-row" role="group" aria-label="${e(t("sigilFrameLbl"))}">
              ${["circle","triangle","hexagram","minimal"].map(o=>`
                <button type="button" class="ghost-btn ${ue===o?"active":""}" data-sig-frame="${o}">${e(t(`sigilFrame_${o}`))}</button>
              `).join("")}
            </div>
          </div>

          <div class="sigil-control-group">
            <span class="trad-sub">${e(t("sigilInkLbl"))}</span>
            <div class="sigil-chip-row" role="group" aria-label="${e(t("sigilInkLbl"))}">
              ${[{id:"gold",dot:"#dfc082"},{id:"silver",dot:"#b8ccf0"},{id:"rubedo",dot:"#d96c7a"},{id:"chalk",dot:"#f5f2eb"}].map(o=>`
                <button type="button" class="ghost-btn ${be===o.id?"active":""}" data-sig-ink="${o.id}">
                  <span class="grim-candle-swatch" style="background:${o.dot};width:10px;height:10px"></span>
                  <span>${e(t(`sigilInk_${o.id}`))}</span>
                </button>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="sigil-toggles-row">
          <label class="sigil-check">
            <input type="checkbox" id="sigil-opt-grid" ${Ze?"checked":""} />
            <span>${e(t("sigilGridLbl"))}</span>
          </label>
          <label class="sigil-check">
            <input type="checkbox" id="sigil-opt-mirror" ${he?"checked":""} />
            <span>${e(t("sigilMirrorLbl"))}</span>
          </label>
        </div>
      </section>

      <section class="ornate-plate sigil-stage-plate">
        <div class="sigil-svg-host" id="sigil-stage-mount">${m}</div>

        <div class="sigil-kamea-meta" id="sigil-meta-mount">
          <div><span class="metric-label">${e(t("codexKameaOrderLbl"))}</span><strong>${f.symbol} ${f.kameaOrder}×${f.kameaOrder}</strong></div>
          <div><span class="metric-label">${e(t("codexKameaConstLbl"))}</span><strong>Σ ${f.kameaConst} · ${f.kameaSum}</strong></div>
          <div><span class="metric-label">${e(t("codexIntelLbl"))}</span><strong>${e(f.intelligence.split(" ")[0])}</strong></div>
          <div><span class="metric-label">${e(t("codexSpiritLbl"))}</span><strong>${e(f.spirit.split(" ")[0])}</strong></div>
        </div>

        <div class="view-actions-inline" style="justify-content:center;margin-top:12px">
          <button type="button" class="primary-btn" id="sigil-save-btn">✦ ${e(t("sigilSaveBtn"))}</button>
          <button type="button" class="ghost-btn" id="sigil-consecrate-btn">◎ ${e(t("sigilConsecrateBtn"))}</button>
          <button type="button" class="ghost-btn" id="sigil-png-btn">⬇ ${e(t("sigilExportPng"))}</button>
          <button type="button" class="ghost-btn" id="sigil-svg-btn">⬇ ${e(t("sigilExportSvg"))}</button>
          <button type="button" class="ghost-btn" id="sigil-journal-btn">✎ ${e(t("vJournal"))}</button>
        </div>
      </section>
    </div>

    <div class="sacred-divider">◇ ${e(t("sigilVaultHead"))} (${k.length}) ◇</div>
    ${k.length?`
      <div class="sigil-vault-grid">
        ${k.map(o=>{const S=Ye(o.intent,{method:o.method,planetId:o.planetId,frame:o.frame,mirror:o.mirror}),d=Je(S,{theme:p,ink:o.ink,showGrid:!1,showLabels:!1,size:160,dateStr:o.dateStr,moonDiffDeg:o.moonFrac/100*180}),L=Qe[o.planetId]||Qe.sun;return`
            <article class="trad-card sigil-vault-card">
              <button type="button" class="sigil-vault-preview" data-sig-load="${e(o.id)}" aria-label="${e(o.intent)}">
                ${d}
              </button>
              <div class="sigil-vault-meta">
                <div class="trad-sub">${L.symbol} ${L.order}×${L.order} · ${e(o.dateStr)} · M${o.mansionNum||1}</div>
                <strong class="sigil-vault-title">${e(o.intent)}</strong>
                <div class="view-actions-inline" style="margin-top:6px">
                  <button type="button" class="ghost-btn" data-sig-consecrate="${e(o.id)}">◎ ${e(t("grimPracticeBtn"))}</button>
                  <button type="button" class="ghost-btn danger-btn" data-sig-del="${e(o.id)}" aria-label="${e(t("delete"))}">✕</button>
                </div>
              </div>
            </article>
          `}).join("")}
      </div>
    `:`<div class="trad-card" style="text-align:center;color:var(--text-3);padding:20px">${e(t("sigilVaultEmpty"))}</div>`}
  `}function ta(a){const c=a.reduced.uniqueLetters,i=a.activeCells;return`
    <div class="sigil-reduction-steps">
      <div class="sigil-step">
        <span class="metric-label">${e(t("sigilStep1Lbl"))}</span>
        <span class="sigil-step-val">${e((a.reduced.cleaned||"—").slice(0,26))}</span>
      </div>
      <span class="sigil-arrow" aria-hidden="true">→</span>
      <div class="sigil-step">
        <span class="metric-label">${e(t("sigilStep2Lbl"))}</span>
        <span class="sigil-step-val">${e(c.join(" "))}</span>
      </div>
      ${a.method==="kamea"?`
        <span class="sigil-arrow" aria-hidden="true">→</span>
        <div class="sigil-step">
          <span class="metric-label">${e(t("sigilStep3Lbl"))}</span>
          <span class="sigil-step-val">${e(i.join(" · "))}</span>
        </div>
      `:""}
    </div>
  `}function ds(a,c){const{snapshot:i,appState:s,personal:r,L:n,rerender:b,switchToTab:h,callbacks:p}=c,l=s.theme==="ivory"?"ivory":"noir",{lon:v,diff:f}=Ne(i),y=He(v,n),m=qt(i);if(a.querySelectorAll("[data-forge-sub]").forEach(o=>{o.addEventListener("click",()=>{J=o.dataset.forgeSub,o.scrollIntoView?.({behavior:"smooth",block:"nearest",inline:"center"}),b()})}),J==="talismans"){const o=Ut(R||"sun",i.shownJd,i.targetLat??s.primaryProfile?.lat??0,i.targetLon??s.primaryProfile?.lon??0,s.primaryProfile?.tzOffset??0,45,n),S=o.topWindows[Ce]||o.topWindows[0],d=(L=380)=>yt({planetId:R||"sun",intent:X,motto:le,shape:Ae,metal:Pe,intelligence:o.planetMeta.intelligence,spirit:o.planetMeta.spirit},{theme:l,size:L,dateStr:S?.dateStr||m,mansionNum:S?.mansionNum||y.number});a.querySelector("#tal-intent-input")?.addEventListener("input",L=>{X=L.target.value;const T=a.querySelector("#tal-stage-mount");T&&(T.innerHTML=d(380))}),a.querySelector("#tal-motto-input")?.addEventListener("input",L=>{le=L.target.value;const T=a.querySelector("#tal-stage-mount");T&&(T.innerHTML=d(380))}),a.querySelectorAll("[data-tal-planet]").forEach(L=>{L.addEventListener("click",()=>{R=L.dataset.talPlanet,Ce=0,b()})}),a.querySelectorAll("[data-tal-shape]").forEach(L=>{L.addEventListener("click",()=>{Ae=L.dataset.talShape,b()})}),a.querySelectorAll("[data-tal-metal]").forEach(L=>{L.addEventListener("click",()=>{Pe=L.dataset.talMetal,b()})}),a.querySelectorAll("[data-tal-win]").forEach(L=>{L.addEventListener("click",()=>{Ce=Number(L.dataset.talWin)||0,b()})}),a.querySelectorAll("[data-tal-remind]").forEach(L=>{L.addEventListener("click",()=>{const T=o.topWindows[Number(L.dataset.talRemind)||0];if(!T)return;const G=Ra({id:T.id,kind:"talisman",title:`☉ ${o.planetMeta.name} — ${X.slice(0,42)}`,body:`${T.dateStr} ${T.startHm}–${T.endHm} · M${T.mansionNum} ${T.mansionName} · ${T.score}/100`,fireAtIso:T.startIsoUtc,dateLabel:`${T.dateStr} ${T.startHm}`});F(G.nativeScheduled?t("remSavedNativeToast"):t("remSavedToast"))})}),a.querySelector("#tal-save-btn")?.addEventListener("click",()=>{wa({intent:X||ae[n]||ae.es,motto:le||it[n]||it.es,planetId:R||"sun",shape:Ae,metal:Pe,dateStr:S?.dateStr||m,timeRange:S?`${S.startHm}-${S.endHm}`:"",score:S?.score||75,mansionNum:S?.mansionNum||y.number}),F(t("talSavedToast")),b()}),a.querySelector("#tal-png-btn")?.addEventListener("click",()=>{ht(d(1080),`cosmotheca-talisman-${R||"sun"}-${S?.dateStr||m}.png`)}),a.querySelector("#tal-svg-btn")?.addEventListener("click",()=>{mt(d(1080),`cosmotheca-talisman-${R||"sun"}-${S?.dateStr||m}.svg`)}),a.querySelector("#tal-journal-btn")?.addEventListener("click",()=>{p.onSaveToJournal?.({title:`☉ ${X.slice(0,56)}`,tag:"Hechizo",body:[`${o.planetMeta.symbol} ${o.planetMeta.name} (${o.currentCondition.dignityLabel})`,S?`${S.dateStr} · ${S.startHm}–${S.endHm} · ${S.score}/100 · M${S.mansionNum}`:m,le].filter(Boolean).join(`

`)})}),a.querySelectorAll("[data-tal-load]").forEach(L=>{L.addEventListener("click",()=>{const T=(r.savedTalismans||[]).find(G=>G.id===L.dataset.talLoad);T&&(R=T.planetId,X=T.intent,le=T.motto,Ae=T.shape,Pe=T.metal,b())})}),a.querySelectorAll("[data-tal-del]").forEach(L=>{L.addEventListener("click",()=>{Ta(L.dataset.talDel),F(t("journalDeleted")),b()})});return}if(J==="grids"){const o=Zt(n),S=(d=380)=>St({templateId:re,center:Se,inner:ke,outer:Le,intent:ee},{theme:l,lang:n,size:d});a.querySelectorAll("[data-grid-preset]").forEach(d=>{d.addEventListener("click",()=>{const L=o.find(T=>T.id===d.dataset.gridPreset);L&&(re=L.templateId,Se=L.center,ke=L.inner,Le=L.outer,me=L.localizedName,ee=L.localizedIntent,b())})}),a.querySelectorAll("[data-grid-tpl]").forEach(d=>{d.addEventListener("click",()=>{re=d.dataset.gridTpl,b()})}),a.querySelector("#grid-center-sel")?.addEventListener("change",d=>{Se=d.target.value,b()}),a.querySelector("#grid-inner-sel")?.addEventListener("change",d=>{ke=d.target.value,b()}),a.querySelector("#grid-outer-sel")?.addEventListener("change",d=>{Le=d.target.value,b()}),a.querySelector("#grid-name-input")?.addEventListener("input",d=>{me=d.target.value}),a.querySelector("#grid-intent-input")?.addEventListener("input",d=>{ee=d.target.value;const L=a.querySelector("#grid-stage-mount");L&&(L.innerHTML=S(380))}),a.querySelector("#grid-save-btn")?.addEventListener("click",()=>{Ia({name:me||o[0].localizedName,intent:ee,templateId:re,center:Se,inner:ke,outer:Le,dateStr:m}),F(t("gridSavedToast")),b()}),a.querySelector("#grid-png-btn")?.addEventListener("click",()=>{ht(S(1080),`cosmotheca-crystal-grid-${re}-${m}.png`)}),a.querySelector("#grid-svg-btn")?.addEventListener("click",()=>{mt(S(1080),`cosmotheca-crystal-grid-${re}-${m}.svg`)}),a.querySelector("#grid-journal-btn")?.addEventListener("click",()=>{p.onSaveToJournal?.({title:`◈ ${me||t("gridTitle")}`,tag:"Hechizo",body:[ee,`${re} · ${Se} / ${ke} / ${Le}`,`M${y.number} · ${y.name}`].filter(Boolean).join(`

`)})}),a.querySelectorAll("[data-grid-load]").forEach(d=>{d.addEventListener("click",()=>{const L=(r.savedCrystalGrids||[]).find(T=>T.id===d.dataset.gridLoad);L&&(re=L.templateId,Se=L.center,ke=L.inner,Le=L.outer,me=L.name,ee=L.intent,b())})}),a.querySelectorAll("[data-grid-del]").forEach(d=>{d.addEventListener("click",()=>{Ca(d.dataset.gridDel),F(t("journalDeleted")),b()})});return}const k=(o=!1)=>{const S=Ye($e,{method:U,planetId:B||"sun",frame:ue,mirror:he}),d=Je(S,{theme:l,ink:be,showGrid:Ze,showLabels:!0,size:o?1080:380,dateStr:m,moonDiffDeg:f,standalone:o});return{g:S,svg:d}};a.querySelector("#sigil-intent-input")?.addEventListener("input",o=>{$e=o.target.value;const{g:S,svg:d}=k(!1),L=a.querySelector("#sigil-stage-mount"),T=a.querySelector("#sigil-reduction-mount");L&&(L.innerHTML=d),T&&(T.innerHTML=ta(S))}),a.querySelectorAll("[data-sig-method]").forEach(o=>{o.addEventListener("click",()=>{U=o.dataset.sigMethod,b()})}),a.querySelectorAll("[data-sig-planet]").forEach(o=>{o.addEventListener("click",()=>{B=o.dataset.sigPlanet,b()})}),a.querySelectorAll("[data-sig-frame]").forEach(o=>{o.addEventListener("click",()=>{ue=o.dataset.sigFrame,b()})}),a.querySelectorAll("[data-sig-ink]").forEach(o=>{o.addEventListener("click",()=>{be=o.dataset.sigInk,b()})}),a.querySelector("#sigil-opt-grid")?.addEventListener("change",o=>{Ze=!!o.target.checked;const{svg:S}=k(!1),d=a.querySelector("#sigil-stage-mount");d&&(d.innerHTML=S)}),a.querySelector("#sigil-opt-mirror")?.addEventListener("change",o=>{he=!!o.target.checked;const{svg:S}=k(!1),d=a.querySelector("#sigil-stage-mount");d&&(d.innerHTML=S)}),a.querySelector("#sigil-save-btn")?.addEventListener("click",()=>{const{g:o}=k(!1),S=`sig_${Date.now()}`;zt({id:S,intent:o.intent||ae[n]||ae.es,reduced:o.reduced.uniqueLetters.join(""),method:U,planetId:B||"sun",frame:ue,ink:be,mirror:he,dateStr:m,moonFrac:Math.round((i.astronomy?.lunar?.phase_fraction??.5)*100),mansionNum:y.number}),F(t("sigilSavedToast")),b()}),a.querySelector("#sigil-consecrate-btn")?.addEventListener("click",()=>{const{g:o}=k(!1),S=`sig_${Date.now()}`;zt({id:S,intent:o.intent||ae[n]||ae.es,reduced:o.reduced.uniqueLetters.join(""),method:U,planetId:B||"sun",frame:ue,ink:be,mirror:he,dateStr:m,moonFrac:Math.round((i.astronomy?.lunar?.phase_fraction??.5)*100),mansionNum:y.number}),se=S,N=0,h("chamber")}),a.querySelector("#sigil-png-btn")?.addEventListener("click",()=>{const{svg:o}=k(!0);ht(o,`cosmotheca-sigil-${B||"sun"}-${m}.png`)}),a.querySelector("#sigil-svg-btn")?.addEventListener("click",()=>{const{svg:o}=k(!0);mt(o,`cosmotheca-sigil-${B||"sun"}-${m}.svg`)}),a.querySelector("#sigil-journal-btn")?.addEventListener("click",()=>{const{g:o}=k(!1);p.onSaveToJournal?.({title:`✧ ${o.intent.slice(0,56)}`,tag:"Hechizo",body:[`${o.kamea.symbol} ${U==="kamea"?`Kamea ${o.kamea.order}×${o.kamea.order} (Σ ${o.kamea.magicConst})`:t("sigilMethodRose")}`,`${t("sigilStep2Lbl")}: ${o.reduced.uniqueLetters.join(" · ")}`,`M${y.number} · ${y.name} (${y.spanLabel})`].join(`

`)})}),a.querySelectorAll("[data-sig-load]").forEach(o=>{o.addEventListener("click",()=>{const S=(r.savedSigils||[]).find(d=>d.id===o.dataset.sigLoad);S&&($e=S.intent,U=S.method,B=S.planetId,ue=S.frame,be=S.ink,he=!!S.mirror,b())})}),a.querySelectorAll("[data-sig-consecrate]").forEach(o=>{o.addEventListener("click",()=>{se=o.dataset.sigConsecrate,N=0,h("chamber")})}),a.querySelectorAll("[data-sig-del]").forEach(o=>{o.addEventListener("click",()=>{qa(o.dataset.sigDel),se===o.dataset.sigDel&&(se=""),F(t("journalDeleted")),b()})})}function aa(a,c,i){if(!i||i==="free")return null;const s=a.find(n=>n.id===i);if(s)return{...s,isCustom:!1};const r=c.find(n=>n.id===i);return r?{id:r.id,title:r.title,category:r.category,ingredients:r.ingredients?r.ingredients.split(",").map(n=>n.trim()).filter(Boolean):[],herbs:[],steps:r.steps.split(`
`).map(n=>n.trim()).filter(Boolean),affirmation:r.affirmation||"",isCustom:!0}:null}function ps(a){const{snapshot:c,appState:i,personal:s,activeSchool:r,allRituals:n,customSpells:b,L:h,callbacks:p}=a,{ph:$,rulerId:l}=nt(c,i,h),{lon:v,diff:f}=Ne(c),y=He(v,h),m=Ea(r.id,h),k=Array.isArray(s.savedSigils)?s.savedSigils:[],o=k.find(u=>u.id===se)||null,S=aa(n,b,Ie),d=je(h).find(u=>u.id===(o?.planetId||l)),T=i.theme==="ivory"?"ivory":"noir",G=p.audioEngine?.activePlanetTone||null,Q=H();function H(){if(Re&&o){const u=Ye(o.intent,{method:o.method,planetId:o.planetId,frame:o.frame,mirror:o.mirror});return Je(u,{theme:T,ink:o.ink,showGrid:!1,showLabels:!1,size:360,dateStr:o.dateStr,moonDiffDeg:f})}return Ha({moonDiffDeg:f,planetSymbol:d?.symbol||$.currentHour.symbol,planetName:d?.name||$.currentHour.name,planetColor:d?.accent||"#dfc082",mansionNum:y.number,mansionName:y.name,sigilLabel:o?o.reduced:"",theme:T,lang:h})}const qe=[t("chamberStep1"),t("chamberStep2"),t("chamberStep3"),t("chamberStep4"),t("chamberStep5")],_=[`<p class="reading-copy">${e(m.grounding)}</p>`,`<p class="reading-copy">${e(m.opening)}</p>
     <div class="chamber-quarter-row">
       ${Ft(h).slice(0,4).map(u=>`<span style="--q-accent:${u.accent}">${u.glyph} ${e(u.direction)} · ${e(u.elementName)}</span>`).join("")}
     </div>`,S?`${S.herbs?.length?`
          <div class="ritual-herb-strip" style="margin-bottom:10px">
            ${S.herbs.map(u=>`
              <button type="button" class="ritual-herb-chip" data-herb-zoom-id="${e(u.id)}" data-herb-title="${e(u.name)}" data-herb-latin="${e(u.latin)}" data-herb-img="${e(u.imageUrl)}">
                <img class="ritual-herb-img" src="${e(u.imageUrl)}" alt="${e(u.name)}" width="96" height="72" loading="lazy" decoding="async" />
                <span class="ritual-herb-meta"><strong>${e(u.name)}</strong><em>${e(u.latin)}</em></span>
              </button>
            `).join("")}
          </div>`:""}
         ${S.ingredients?.length?`<div class="witch-meta-pills" style="margin-bottom:8px">${S.ingredients.map(u=>`<span>${e(u)}</span>`).join("")}</div>`:""}
         <ol class="grim-steps">${S.steps.map(u=>`<li>${e(u)}</li>`).join("")}</ol>`:`<p class="reading-copy">${e(t("chamberFreeBody"))}</p>`,`<blockquote class="grim-affirmation">${e(S?.affirmation||(o?`“${o.intent}”`:r.motto))}</blockquote>`,`<p class="reading-copy">${e(m.closing)}</p>`];return`
    <div class="occult-folio-epigraph">
      <span aria-hidden="true">◎</span>
      <span>${e(t("chamberSub"))}</span>
    </div>

    <section class="ornate-plate chamber-top-bar">
      <label class="field" for="chamber-ritual-sel">
        <span>${e(t("chamberRitualLbl"))}</span>
        <select id="chamber-ritual-sel" class="compact-select">
          <option value="free" ${Ie==="free"?"selected":""}>◎ ${e(t("chamberFreeOpt"))}</option>
          ${b.map(u=>`<option value="${e(u.id)}" ${Ie===u.id?"selected":""}>✧ ${e(u.title)}</option>`).join("")}
          ${n.map(u=>`<option value="${e(u.id)}" ${Ie===u.id?"selected":""}>${u.traditionIcon} ${e(u.title)}</option>`).join("")}
        </select>
      </label>
      <label class="field" for="chamber-sigil-sel">
        <span>${e(t("chamberSigilLbl"))}</span>
        <select id="chamber-sigil-sel" class="compact-select">
          <option value="">${e(t("chamberNoneSigil"))}</option>
          ${k.map(u=>`<option value="${e(u.id)}" ${se===u.id?"selected":""}>✧ ${e(u.intent.slice(0,42))}</option>`).join("")}
        </select>
      </label>
    </section>

    <div class="chamber-layout">
      <section class="ornate-plate chamber-altar-pane">
        <div class="altar-blueprint-host">${Q}</div>

        <div class="chamber-timer-box">
          <div class="chamber-timer-display" id="chamber-timer-display">${ea(pe)}</div>
          <div class="sigil-chip-row" style="justify-content:center">
            ${[3,5,10,15,20].map(u=>`
              <button type="button" class="ghost-btn ${Be===u?"active":""}" data-chamber-dur="${u}">${u}m</button>
            `).join("")}
          </div>
          <div class="view-actions-inline" style="justify-content:center;margin-top:8px">
            <button type="button" class="primary-btn" id="chamber-timer-toggle">${Te?`⏸ ${e(t("chamberPause"))}`:`▶ ${e(t("chamberStart"))}`}</button>
            <button type="button" class="ghost-btn" id="chamber-timer-reset">↺ ${e(t("chamberReset"))}</button>
            <button type="button" class="ghost-btn" id="chamber-bell-btn">◎ ${e(t("chamberBell"))}</button>
            <button type="button" class="ghost-btn ${G===l?"active":""}" id="chamber-drone-btn">♪ ${e(t("chamberDrone"))}</button>
            ${o?`<button type="button" class="ghost-btn ${Re?"active":""}" id="chamber-gnosis-btn">◉ ${e(t("chamberGnosis"))}</button>`:""}
          </div>
          <div class="sanc-soundscape-row chamber-soundscape-row" style="justify-content:center;margin-top:8px">
            ${[{id:"rain",glyph:"⛆",key:"soundscape_rain"},{id:"hearth",glyph:"🜂",key:"soundscape_hearth"},{id:"temple",glyph:"◎",key:"soundscape_temple"}].map(u=>{const w=p.audioEngine?.activeSoundscape===u.id;return`<button type="button" class="ghost-btn ${w?"active":""}" data-chamber-sc="${u.id}" aria-pressed="${w}">${u.glyph} ${e(t(u.key))}</button>`}).join("")}
          </div>
        </div>
      </section>

      <section class="ornate-plate chamber-runner-pane">
        <div class="chamber-stepper" role="tablist" aria-label="${e(t("chamberTitle"))}">
          ${qe.map((u,w)=>`
            <button type="button" role="tab" aria-selected="${N===w}" class="chamber-step-pill ${N===w?"active":w<N?"done":""}" data-chamber-step="${w}">
              <span>${w+1}</span>
              <span class="chamber-step-name">${e(u)}</span>
            </button>
          `).join("")}
        </div>

        <div class="chamber-stage-body">
          <div class="reading-kicker">${e(r.icon)} ${e(r.shortName)} · ${e($.currentHour.symbol)} ${e($.currentHour.name)} · M${y.number}</div>
          <h3 class="reading-headline" style="margin:4px 0 10px">${e(qe[N])}</h3>
          ${_[N]}
        </div>

        <div class="chamber-runner-footer">
          <button type="button" class="ghost-btn" id="chamber-prev-btn" ${N===0?"disabled":""}>← ${e(t("chamberStepPrev"))}</button>
          <button type="button" class="primary-btn" id="chamber-seal-btn">✎ ${e(t("chamberSealJournal"))}</button>
          <button type="button" class="ghost-btn" id="chamber-next-btn" ${N===4?"disabled":""}>${e(t("chamberStepNext"))} →</button>
        </div>
      </section>
    </div>
  `}function gs(a,c){const{snapshot:i,appState:s,personal:r,activeSchool:n,allRituals:b,customSpells:h,L:p,rerender:$,callbacks:l}=c,{ph:v,rulerId:f}=nt(i,s,p),{lon:y}=Ne(i),m=He(y,p),o=(Array.isArray(r.savedSigils)?r.savedSigils:[]).find(T=>T.id===se)||null,S=aa(b,h,Ie),d=o?.planetId||f,L=()=>{Z!=null&&clearInterval(Z),Z=setInterval(()=>{if(!Te)return;pe-=1;const T=a.querySelector("#chamber-timer-display");T&&(T.textContent=ea(pe)),pe<=0&&(ve(),l.audioEngine?.playRitualBell?.(d),F(t("chamberDoneToast")),$())},1e3)};Te&&Z==null&&L(),a.querySelector("#chamber-ritual-sel")?.addEventListener("change",T=>{Ie=T.target.value,N=0,$()}),a.querySelector("#chamber-sigil-sel")?.addEventListener("change",T=>{se=T.target.value,se||(Re=!1),$()}),a.querySelectorAll("[data-chamber-dur]").forEach(T=>{T.addEventListener("click",()=>{Be=Number(T.dataset.chamberDur)||5,pe=Be*60,ve(),$()})}),a.querySelector("#chamber-timer-toggle")?.addEventListener("click",()=>{Te=!Te,Te?(pe<=0&&(pe=Be*60),l.audioEngine?.playRitualBell?.(d),L()):Z!=null&&(clearInterval(Z),Z=null),$()}),a.querySelector("#chamber-timer-reset")?.addEventListener("click",()=>{ve(),pe=Be*60,$()}),a.querySelector("#chamber-bell-btn")?.addEventListener("click",()=>{l.audioEngine?.playRitualBell?.(d)}),a.querySelector("#chamber-drone-btn")?.addEventListener("click",()=>{l.audioEngine?.activePlanetTone===f?l.audioEngine?.stopPlanetaryTone?.():l.audioEngine?.setPlanetaryTone?.(f,!0),$()}),a.querySelectorAll("[data-chamber-sc]").forEach(T=>{T.addEventListener("click",()=>{const G=T.dataset.chamberSc,Q=l.audioEngine?.activeSoundscape!==G;l.audioEngine?.setSoundscape?.(G,Q),$()})}),a.querySelector("#chamber-gnosis-btn")?.addEventListener("click",()=>{Re=!Re,$()}),a.querySelectorAll("[data-chamber-step]").forEach(T=>{T.addEventListener("click",()=>{N=Number(T.dataset.chamberStep)||0,l.audioEngine?.playRitualBell?.(d),$()})}),a.querySelector("#chamber-prev-btn")?.addEventListener("click",()=>{N>0&&(N-=1,$())}),a.querySelector("#chamber-next-btn")?.addEventListener("click",()=>{N<4&&(N+=1,l.audioEngine?.playRitualBell?.(d),$())}),a.querySelector("#chamber-seal-btn")?.addEventListener("click",()=>{ve();const T=Math.round((i.astronomy?.lunar?.phase_fraction??.5)*100);l.onSaveToJournal?.({title:`◎ ${S?.title||o?.intent?.slice(0,48)||t("chamberTitle")}`,tag:"Hechizo",body:[`${n.icon} ${n.name} · ${v.currentHour.symbol} ${v.currentHour.name} (${v.currentHour.startStr}–${v.currentHour.endStr})`,`☾ ${T}% · M${m.number} ${m.name} (${m.spanLabel})`,o?`✧ ${o.intent} (${o.reduced})`:"",S?.affirmation||""].filter(Boolean).join(`

`)})})}function sa(a,c,i){const s=String(i||"").trim().toLowerCase(),r=s?a.filter(n=>n.name.toLowerCase().includes(s)||n.latin.toLowerCase().includes(s)||n.keywords.toLowerCase().includes(s)||n.favors.toLowerCase().includes(s)||(n.xiuName||"").toLowerCase().includes(s)||(n.quadrant||"").toLowerCase().includes(s)||String(n.number)===s):a;return r.length?r.map((n,b)=>`
    <article class="trad-card codex-mansion-card ${n.number===c?"is-live":""}${b>=6?" mwg-deferred-card":""}">
      <div class="trad-card-head">
        <div>
          <span class="trad-sub">M${n.number} · ${e(n.spanLabel)}</span>
          <h4 class="reading-card-title">${e(n.name)}</h4>
          <span class="herb-latin">${e(n.latin)}</span>
        </div>
        ${n.number===c?`<span class="grim-ideal-pill">☾ ${e(t("codexLiveBadge"))}</span>`:""}
      </div>
      ${n.xiuName?`
        <div class="codex-xiu-row">
          <span class="codex-xiu-pill">宿 ${e(n.xiuName)}</span>
          <span class="trad-sub">${e(n.quadrant||"")}</span>
        </div>
      `:""}
      <div class="oracle-keywords" style="margin:6px 0">${e(n.keywords)}</div>
      <p class="reading-copy" style="font-size:12px"><strong>✓</strong> ${e(n.favors)}</p>
      <p class="reading-copy" style="font-size:11.5px;color:var(--text-3);margin-top:3px"><strong>☾</strong> ${e(n.avoid)}</p>
      ${n.picatrixNote?`
        <details class="enc-lore-details">
          <summary><span>✦ Picatrix</span></summary>
          <p class="reading-copy enc-lore-copy">${e(n.picatrixNote)}</p>
        </details>
      `:""}
    </article>
  `).join(""):`<div class="trad-card" style="grid-column:1/-1;text-align:center;color:var(--text-3)">${e(t("grimNoMatch"))}</div>`}function ia(a,c,i,s){const r=String(s||"").trim().toLowerCase();if(a==="shem"){const b=r?i.filter(h=>h.name.toLowerCase().includes(r)||h.hebrew.includes(r)||h.psalm.toLowerCase().includes(r)||h.choirLabel.toLowerCase().includes(r)||h.virtueText.toLowerCase().includes(r)||h.spanLabel.toLowerCase().includes(r)||String(h.number)===r):i;return b.length?b.map((h,p)=>`
      <article class="trad-card codex-shem-card${p>=6?" mwg-deferred-card":""}">
        <div class="trad-card-head">
          <div>
            <span class="trad-sub">#${h.number} · ${e(h.spanLabel)}</span>
            <h4 class="reading-card-title">${e(h.name)} <span class="codex-hebrew">${e(h.hebrew)}</span></h4>
            <span class="herb-latin">${e(h.choirLabel)} · ${e(h.sephirah)} · ${e(h.psalm)}</span>
          </div>
          <span class="codex-planet-badge" aria-hidden="true">${e(h.planetGlyph)}</span>
        </div>
        <p class="reading-copy" style="font-size:12px;margin-top:6px">${e(h.virtueText)}</p>
      </article>
    `).join(""):`<div class="trad-card" style="grid-column:1/-1;text-align:center;color:var(--text-3)">${e(t("grimNoMatch"))}</div>`}const n=r?c.filter(b=>b.signName.toLowerCase().includes(r)||b.rulerName.toLowerCase().includes(r)||b.tarotCard.toLowerCase().includes(r)||b.theme.toLowerCase().includes(r)||b.spanLabel.toLowerCase().includes(r)||String(b.number)===r):c;return n.length?n.map((b,h)=>`
    <article class="trad-card codex-decan-card${h>=6?" mwg-deferred-card":""}">
      <div class="trad-card-head">
        <div>
          <span class="trad-sub">D${b.number} · ${b.signGlyph} ${e(b.spanLabel)}</span>
          <h4 class="reading-card-title">${e(b.tarotCard)}</h4>
          <span class="herb-latin">${e(b.rulerGlyph)} ${e(b.rulerName)}</span>
        </div>
        <span class="codex-planet-badge" aria-hidden="true">${e(b.rulerGlyph)}</span>
      </div>
      <div class="oracle-keywords" style="margin-top:6px">${e(b.theme)}</div>
    </article>
  `).join(""):`<div class="trad-card" style="grid-column:1/-1;text-align:center;color:var(--text-3)">${e(t("grimNoMatch"))}</div>`}function us(a){const{snapshot:c,appState:i,L:s}=a,n=i.theme==="ivory"?"ivory":"noir",{lon:b}=Ne(c),h=He(b,s);let p="";if(j==="planets"){const $=je(s),l=$.find(v=>v.id===Xt)||$[3];p=`
      <div class="sigil-planet-pills" role="group" aria-label="${e(t("codexTabPlanets"))}">
        ${$.map(v=>`
          <button type="button" class="ghost-btn ${v.id===l.id?"active":""}" data-codex-planet="${v.id}">
            <span aria-hidden="true">${v.symbol}</span><span>${e(v.name)}</span>
          </button>
        `).join("")}
      </div>

      <section class="ornate-plate codex-planet-dossier" style="margin-top:14px;--school-accent:${l.accent}">
        <div class="codex-planet-head">
          <div>
            <div class="reading-kicker">${l.symbol} ${e(l.day)} · ${e(l.metal)} · ${e(l.element)}</div>
            <h3 class="reading-headline">${e(l.name)} — ${e(l.sephirah)}</h3>
            <p class="reading-copy" style="margin-top:6px">${e(l.operations)}</p>
          </div>
          <button type="button" class="primary-btn" data-codex-open-forge="${l.id}">✧ ${e(t("codexOpenForge"))}</button>
        </div>

        <div class="codex-dossier-grid">
          <div class="codex-mini-kamea-wrap">
            <div class="metric-label" style="margin-bottom:6px">Kamea ${l.kameaOrder}×${l.kameaOrder} (Σ ${l.kameaConst})</div>
            <div class="codex-mini-kamea" style="grid-template-columns:repeat(${l.kameaOrder}, minmax(0, 1fr))">
              ${l.kameaGrid.flat().map(v=>`<span>${v}</span>`).join("")}
            </div>
          </div>
          <div class="codex-kv-grid">
            <div><span class="metric-label">${e(t("codexIntelLbl"))}</span><strong>${e(l.intelligence)}</strong></div>
            <div><span class="metric-label">${e(t("codexSpiritLbl"))}</span><strong>${e(l.spirit)}</strong></div>
            <div><span class="metric-label">${e(t("codexArchangelLbl"))}</span><strong>${e(l.archangel)}</strong></div>
            <div><span class="metric-label">${e(t("codexTarotLbl"))}</span><strong>${e(l.tarotMajor)}</strong></div>
            <div><span class="metric-label">${e(t("codexIncenseLbl"))}</span><strong>${e(l.incense)}</strong></div>
            <div><span class="metric-label">${e(t("codexStonesLbl"))}</span><strong>${e(l.stones)}</strong></div>
            <div class="span-2"><span class="metric-label">${e(t("codexColorsLbl"))}</span><strong>${e(l.colors)}</strong></div>
            <div class="span-2"><span class="metric-label">${e(t("codexBodyLbl"))}</span><span>${e(l.bodyPsych)}</span></div>
          </div>
        </div>

        ${l.herbs?.length||l.crystals?.length?`
          <div class="ritual-herb-strip" style="margin-top:12px">
            ${(l.herbs||[]).map(v=>`
              <button type="button" class="ritual-herb-chip" data-herb-zoom-id="${e(v.id)}" data-herb-title="${e(v.name)}" data-herb-latin="${e(v.latin)}" data-herb-img="${e(v.imageUrl)}">
                <img class="ritual-herb-img" src="${e(v.imageUrl)}" alt="${e(v.name)}" width="96" height="72" loading="lazy" decoding="async" />
                <span class="ritual-herb-meta"><strong>${e(v.name)}</strong><em>${e(v.latin)}</em></span>
              </button>
            `).join("")}
            ${(l.crystals||[]).map(v=>`
              <button type="button" class="ritual-herb-chip" data-crystal-zoom-id="${e(v.id)}" data-herb-title="${e(v.name)}" data-herb-latin="${e(v.formula)}" data-herb-img="${e(v.imageUrl)}">
                <img class="ritual-herb-img" src="${e(v.imageUrl)}" alt="${e(v.name)}" width="96" height="72" loading="lazy" decoding="async" />
                <span class="ritual-herb-meta"><strong>${e(v.name)}</strong><em>${e(v.formula)}</em></span>
              </button>
            `).join("")}
          </div>
        `:""}
      </section>

      <section class="ornate-plate" style="margin-top:14px">
        <div class="table-wrapper trad-compare-wrap" tabindex="0" role="region" aria-labelledby="codex-planets-caption">
          <table class="trad-compare-table">
            <caption id="codex-planets-caption">${e(t("codexPlanetsTableCap"))}</caption>
            <thead>
              <tr>
                <th scope="col">${e(t("codexColPlanet"))}</th>
                <th scope="col">${e(t("codexColMetal"))}</th>
                <th scope="col">${e(t("codexColSephirah"))}</th>
                <th scope="col">Kamea</th>
                <th scope="col">${e(t("codexIntelLbl"))} / ${e(t("codexSpiritLbl"))}</th>
              </tr>
            </thead>
            <tbody>
              ${$.map(v=>`
                <tr class="${v.id===l.id?"is-active-row":""}">
                  <th scope="row" style="--row-accent:${v.accent}">${v.symbol} ${e(v.name)} · ${e(v.day)}</th>
                  <td>${e(v.metal)}</td>
                  <td>${e(v.sephirah)}</td>
                  <td>${v.kameaOrder}×${v.kameaOrder} (Σ ${v.kameaConst})</td>
                  <td>${e(v.intelligence.split(" ")[0])} / ${e(v.spirit.split(" ")[0])}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `}else if(j==="mansions"){const $=Ot(s);p=`
      <section class="ornate-plate codex-live-mansion-card">
        <div class="reading-kicker">☾ ${e(t("codexLiveMansion"))} · M${h.number} / 28</div>
        <h3 class="reading-headline" style="color:var(--gold)">${e(h.name)} — <em>${e(h.latin)}</em></h3>
        <div class="trad-sub" style="margin:4px 0 8px">${e(h.spanLabel)} · ${h.progressPct}% · <strong>宿 ${e(h.xiuName)}</strong> (${e(h.quadrant)})</div>
        <div class="codex-progress-track"><div class="codex-progress-fill" style="width:${h.progressPct}%"></div></div>
        <div class="oracle-keywords" style="margin:10px 0 6px">${e(h.keywords)}</div>
        <p class="reading-copy"><strong>✓</strong> ${e(h.favors)} — <strong>☾</strong> ${e(h.avoid)}</p>
        ${h.picatrixNote?`<p class="trad-sub" style="margin-top:6px">✦ ${e(h.picatrixNote)}</p>`:""}
      </section>

      <div class="filter-pills" style="margin:14px 0">
        <input type="search" id="codex-mansion-search" class="compact-input" placeholder="${e(t("codexMansionSearchPh"))}" value="${e(Xe)}" />
        <span class="grim-ideal-pill">28 · Picatrix · 二十八宿</span>
      </div>

      <div class="codex-mansion-grid" id="codex-mansion-grid">
        ${sa($,h.number,Xe)}
      </div>
    `}else if(j==="stars"){const $=Ga(c.shownJd,s),l=c.natalBodies||c.shownBodies||c.bodies||[],v=Fa(l,c.houses,c.shownJd,s,1.6),f=new Set(v.map(y=>y.starId));p=`
      <section class="ornate-plate codex-stars-banner">
        <div class="reading-kicker">★ ${e(t("codexStarsBannerHead"))}</div>
        <div class="wheel-chip-row" style="margin-top:8px">
          ${v.length?v.map(y=>`
              <button type="button" class="grim-ideal-pill codex-hit-btn" data-codex-open-talisman="${e(y.primaryPlanet)}">
                ★ ${e(y.pointGlyph)} ${e(y.pointName)} ☌ ${e(y.starName)} (${y.orb.toFixed(2)}°)
              </button>
            `).join(""):`<p class="reading-copy" style="font-size:12.5px;color:var(--text-3)">${e(t("codexStarsNoHits"))}</p>`}
        </div>
      </section>

      <section class="ornate-plate" style="margin-top:14px">
        <div class="mwg-table-wrap" tabindex="0" role="region" aria-labelledby="behenian-cap" style="--label-2:'${e(t("codexColLon"))}';--label-3:'${e(t("codexColMag"))}';--label-4:'${e(t("codexColPlanet"))}';--label-5:'${e(t("codexColStoneHerb"))}';--label-6:'${e(t("codexColAction"))}'">
          <table class="mwg-data-table codex-stars-table">
            <caption id="behenian-cap">${e(t("codexStarsTableCap"))}</caption>
            <thead>
              <tr>
                <th scope="col">${e(t("codexColStar"))}</th>
                <th scope="col">${e(t("codexColLon"))}</th>
                <th scope="col">${e(t("codexColMag"))}</th>
                <th scope="col">${e(t("codexColPlanet"))}</th>
                <th scope="col">${e(t("codexColStoneHerb"))}</th>
                <th scope="col">${e(t("codexColAction"))}</th>
              </tr>
            </thead>
            <tbody>
              ${$.map(y=>`
                <tr class="${f.has(y.id)?"is-active-row":""}">
                  <th scope="row">
                    <div>★ ${e(y.name)}</div>
                    <div class="codex-star-virtue">${e(y.virtue)}</div>
                  </th>
                  <td><code>${e(y.formatted)}</code></td>
                  <td>${y.mag.toFixed(2)}</td>
                  <td>${e(y.primaryPlanetGlyph)} ${e(y.primaryPlanetName)}</td>
                  <td>
                    <div>
                      <div>◆ ${e(y.stone)}</div>
                      <div class="codex-star-herb">✿ ${e(y.herb)}</div>
                    </div>
                  </td>
                  <td>
                    <button type="button" class="ghost-btn codex-tal-btn" data-codex-open-talisman="${e(y.primaryPlanet)}">☉ ${e(t("codexOpenTalismanBtn"))}</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `}else if(j==="decans"){const $=Kt(s),l=Vt(s),v=c.natalBodies||c.shownBodies||c.bodies||[],f=Oa(v,c.houses,s),y=Wa(v,c.houses,s),m=[{lbl:t("codexDecanSun"),subLbl:t("codexShemPhysical"),d:f.sun,ag:y.physical},{lbl:t("codexDecanMoon"),subLbl:t("codexShemEmotional"),d:f.moon,ag:y.emotional},{lbl:t("codexDecanAsc"),subLbl:t("codexShemIntellectual"),d:f.asc,ag:y.intellectual}].filter(k=>k.d||k.ag);p=`
      <section class="ornate-plate codex-natal-triplet">
        <div class="reading-kicker">✡ ${e(t("codexNatalTripletHead"))}</div>
        <div class="dash-grid" style="margin-top:10px">
          ${m.map(({lbl:k,subLbl:o,d:S,ag:d})=>`
            <article class="trad-card codex-triplet-card">
              <div class="metric-label">${e(k)}</div>
              ${S?`
                <h4 class="reading-card-title" style="color:var(--gold)">${S.signGlyph} ${e(S.tarotCard)}</h4>
                <div class="trad-sub">${e(S.spanLabel)} · ${e(S.rulerGlyph)} ${e(S.rulerName)} · ${e(S.theme)}</div>
              `:""}
              ${d?`
                <div class="codex-triplet-shem">
                  <span class="metric-label">${e(o)}</span>
                  <strong>#${d.number} ${e(d.name)} <span class="codex-hebrew">${e(d.hebrew)}</span></strong>
                  <div class="trad-sub">${e(d.choirLabel)} · ${e(d.psalm)}</div>
                  <p class="reading-copy" style="font-size:11.5px;margin-top:2px">${e(d.virtueText)}</p>
                </div>
              `:""}
            </article>
          `).join("")}
        </div>
      </section>

      <div class="filter-pills" style="margin:14px 0;justify-content:space-between;flex-wrap:wrap;gap:8px">
        <div class="sigil-chip-row" role="group" aria-label="${e(t("codexTabDecans"))}">
          <button type="button" class="ghost-btn ${Ge==="decans"?"active":""}" data-decan-sub="decans">◈ ${e(t("codexSubDecans36"))}</button>
          <button type="button" class="ghost-btn ${Ge==="shem"?"active":""}" data-decan-sub="shem">✡ ${e(t("codexSubShem72"))}</button>
        </div>
        <input type="search" id="codex-decan-search" class="compact-input" placeholder="${e(t("codexDecanSearchPh"))}" value="${e(et)}" />
      </div>

      <div class="codex-mansion-grid" id="codex-decan-grid">
        ${ia(Ge,$,l,et)}
      </div>
    `}else if(j==="tree"){const{sephiroth:$}=Na(s),l=$.find(f=>f.id===kt)||$[5],v=_a(l.id,{theme:n,lang:s});p=`
      <div class="sigil-chip-row" style="margin-bottom:12px" role="group" aria-label="${e(t("codexTabTree"))}">
        ${$.map(f=>`
          <button type="button" class="ghost-btn ${f.id===l.id?"active":""}" data-seph-pill="${f.id}">${f.num}. ${e(f.name)}</button>
        `).join("")}
      </div>
      <div class="codex-tree-layout">
        <section class="ornate-plate tree-svg-host" id="codex-tree-svg-mount">${v}</section>
        <section class="ornate-plate codex-seph-dossier" id="codex-seph-dossier" style="--school-accent:${l.color}">
          <div class="reading-kicker">${l.num} · ${e(l.hebrew)} · ${e(l.sphere)}</div>
          <h3 class="reading-headline" style="color:var(--gold)">${e(l.name)}</h3>
          <p class="reading-copy" style="margin:6px 0 12px">${e(l.meaning)}</p>
          <div class="codex-kv-grid">
            <div><span class="metric-label">${e(t("codexVirtueLbl"))}</span><strong>${e(l.virtue)}</strong></div>
            <div><span class="metric-label">${e(t("codexViceLbl"))}</span><strong>${e(l.vice)}</strong></div>
            <div><span class="metric-label">${e(t("codexArchangelLbl"))}</span><strong>${e(l.archangel)}</strong></div>
            <div><span class="metric-label">${e(t("codexTarotLbl"))}</span><strong>${e(l.tarot)}</strong></div>
          </div>
          <blockquote class="grim-affirmation" style="margin-top:12px">${e(l.practice)}</blockquote>
          <div class="view-actions-inline" style="margin-top:12px">
            <button type="button" class="primary-btn" data-codex-open-kab="1">✡ ${e(t("kabOpenStudioBtn"))}</button>
          </div>
        </section>
      </div>
    `}else{const $=Ft(s),l=Ba(s),v=Da(s);p=`
      <div class="sacred-divider" style="margin-top:4px">◇ ${e(t("codexQuartersHead"))} ◇</div>
      <div class="codex-quarters-grid">
        ${$.map(f=>`
          <article class="trad-card codex-quarter-card" style="--q-accent:${f.accent}">
            <div class="codex-quarter-head">
              <span class="codex-quarter-glyph" aria-hidden="true">${f.glyph}</span>
              <div>
                <span class="trad-sub">${e(f.direction)} · ${e(f.season)}</span>
                <h4 class="reading-card-title">${e(f.elementName)}</h4>
              </div>
            </div>
            <div class="school-meta-list" style="margin-top:8px;font-size:12px">
              <div><span class="trad-sub">${e(t("codexToolLbl"))}:</span> ${e(f.tool)}</div>
              <div><span class="trad-sub">${e(t("codexArchangelLbl"))}:</span> ${e(f.archangel)}</div>
              <div><span class="trad-sub">${e(t("codexTarotLbl"))}:</span> ${e(f.tarotSuit)}</div>
              <div><span class="trad-sub">${e(t("codexIncenseLbl"))}:</span> ${e(f.incense)}</div>
              <p class="reading-copy" style="margin-top:4px;font-size:12px">${e(f.circleRole)}</p>
            </div>
          </article>
        `).join("")}
      </div>

      <section class="codex-accordion-group" aria-label="${e(t("codexStagesHead"))}">
        <div class="sacred-divider">◇ ${e(t("codexStagesHead"))} ◇</div>
        ${l.map((f,y)=>`
          <details class="ornate-plate occult-accordion" ${y===0?"open":""}>
            <summary><span>${f.glyph} ${e(f.name)} · <em>${e(f.phase)}</em> (${e(f.ruler)})</span></summary>
            <div class="occult-accordion-body">
              <p class="reading-copy">${e(f.essence)}</p>
              <p class="trad-sub" style="margin-top:6px">✦ ${e(f.practice)}</p>
            </div>
          </details>
        `).join("")}
      </section>

      <section class="codex-accordion-group" aria-label="${e(t("codexPrinciplesHead"))}">
        <div class="sacred-divider">◇ ${e(t("codexPrinciplesHead"))} ◇</div>
        ${v.map((f,y)=>`
          <details class="ornate-plate occult-accordion" ${y===0?"open":""}>
            <summary><span>❖ ${e(f.title)}</span></summary>
            <div class="occult-accordion-body">
              <blockquote class="grim-affirmation" style="margin:0 0 8px">${e(f.axiom)}</blockquote>
              <p class="reading-copy">${e(f.application)}</p>
            </div>
          </details>
        `).join("")}
      </section>
    `}return`
    <div class="mwg-subtabs codex-subtabs" role="tablist" aria-label="${e(t("grimTabCodex"))}" style="margin-bottom:14px">
      <button type="button" role="tab" aria-selected="${j==="planets"}" class="mwg-subtab ${j==="planets"?"active":""}" data-codex-sub="planets">☉ ${e(t("codexTabPlanets"))}</button>
      <button type="button" role="tab" aria-selected="${j==="mansions"}" class="mwg-subtab ${j==="mansions"?"active":""}" data-codex-sub="mansions">☾ ${e(t("codexTabMansions"))}</button>
      <button type="button" role="tab" aria-selected="${j==="stars"}" class="mwg-subtab ${j==="stars"?"active":""}" data-codex-sub="stars">★ ${e(t("codexTabStars"))}</button>
      <button type="button" role="tab" aria-selected="${j==="decans"}" class="mwg-subtab ${j==="decans"?"active":""}" data-codex-sub="decans">✡ ${e(t("codexTabDecans"))}</button>
      <button type="button" role="tab" aria-selected="${j==="tree"}" class="mwg-subtab ${j==="tree"?"active":""}" data-codex-sub="tree">❖ ${e(t("codexTabTree"))}</button>
      <button type="button" role="tab" aria-selected="${j==="alchemy"}" class="mwg-subtab ${j==="alchemy"?"active":""}" data-codex-sub="alchemy">🜂 ${e(t("codexTabAlchemy"))}</button>
    </div>
    ${p}
  `}function bs(a,c){const{snapshot:i,L:s,rerender:r,switchToTab:n}=c;a.querySelectorAll("[data-codex-sub]").forEach(h=>{h.addEventListener("click",()=>{j=h.dataset.codexSub,h.scrollIntoView?.({behavior:"smooth",block:"nearest",inline:"center"}),r()})}),a.querySelectorAll("[data-codex-planet]").forEach(h=>{h.addEventListener("click",()=>{Xt=h.dataset.codexPlanet,r()})}),a.querySelectorAll("[data-codex-open-forge]").forEach(h=>{h.addEventListener("click",()=>{B=h.dataset.codexOpenForge,U="kamea",J="sigils",n("sigils")})}),a.querySelectorAll("[data-codex-open-talisman]").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.codexOpenTalisman;Wt.includes(p)&&(R=p),Ce=0,J="talismans",n("sigils")})}),a.querySelector("#codex-mansion-search")?.addEventListener("input",h=>{Xe=h.target.value;const{lon:p}=Ne(i),$=He(p,s).number,l=a.querySelector("#codex-mansion-grid");l&&(l.innerHTML=sa(Ot(s),$,Xe))}),a.querySelectorAll("[data-decan-sub]").forEach(h=>{h.addEventListener("click",()=>{Ge=h.dataset.decanSub,r()})}),a.querySelector("#codex-decan-search")?.addEventListener("input",h=>{et=h.target.value;const p=a.querySelector("#codex-decan-grid");p&&(p.innerHTML=ia(Ge,Kt(s),Vt(s),et))});const b=h=>{kt=h,r()};a.querySelectorAll("[data-seph-pill]").forEach(h=>{h.addEventListener("click",()=>b(h.dataset.sephPill))}),a.querySelectorAll("[data-sephirah-id]").forEach(h=>{h.addEventListener("click",()=>b(h.dataset.sephirahId)),h.addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),b(h.dataset.sephirahId))})}),a.querySelectorAll("[data-codex-open-kab]").forEach(h=>{h.addEventListener("click",()=>{E="tree",V="sephirah",K=kt||"tiphareth",n("kabbalah")})})}const hs=["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"],$t={resonance:{es:"Resonancia en el Árbol",en:"Tree Resonance",ru:"Отклик Древа",de:"Baum-Resonanz",fr:"Résonance dans l’Arbre","zh-TW":"生命樹共鳴"},sephiroth:{es:"Sefirot",en:"Sephiroth",ru:"Сфирот",de:"Sephiroth",fr:"Sephiroth","zh-TW":"對應質點"},soul:{es:"Nivel del alma",en:"Soul level",ru:"Уровень души",de:"Seelenebene",fr:"Plan de l’âme","zh-TW":"靈魂層次"}},Tt=(a,c)=>$t[a]&&($t[a][c]||$t[a].es)||a;function ra(a,c){const i=Ja(a,c);return i.sourceHebrew?`
    <div class="kab-temurah-grid" style="margin-top:12px">
      <div class="kab-kv-card">
        <span class="metric-label">${e(t("kabGematriaLbl"))}</span>
        <strong class="codex-hebrew kab-heb-lg" dir="rtl">${e(i.sourceHebrew)}</strong>
        <div class="trad-sub">= ${i.gematriaStandard} <span style="opacity:.7">(${i.gematriaGadol})</span></div>
      </div>
      <div class="kab-kv-card">
        <span class="metric-label">Atbash · אתב״ש</span>
        <strong class="codex-hebrew kab-heb-lg" dir="rtl">${e(i.atbash)}</strong>
      </div>
      <div class="kab-kv-card">
        <span class="metric-label">Albam · אלב״ם</span>
        <strong class="codex-hebrew kab-heb-lg" dir="rtl">${e(i.albam)}</strong>
      </div>
      <div class="kab-kv-card">
        <span class="metric-label">Avgad · אבג״ד</span>
        <strong class="codex-hebrew kab-heb-lg" dir="rtl">${e(i.avgad)}</strong>
      </div>
      <div class="kab-kv-card">
        <span class="metric-label">Notarikon</span>
        <strong class="codex-hebrew" dir="rtl">${e(i.notarikonFirst)} · ${e(i.notarikonLast)}</strong>
      </div>
      <div class="kab-kv-card">
        <span class="metric-label">☥ ${e(Tt("resonance",c))}</span>
        ${i.sephirahMatch?`<div class="trad-sub"><strong>${i.sephirahMatch.num}. ${e(i.sephirahMatch.name)}</strong> <span class="codex-hebrew">${e(i.sephirahMatch.hebrew)}</span></div>`:""}
        ${i.pathMatch?`<div class="trad-sub">#${i.pathMatch.num} <span class="codex-hebrew">${e(i.pathMatch.letter)}</span> · ${e(i.pathMatch.arcanum)}</div>`:""}
      </div>
    </div>
  `:`<p class="reading-copy" style="color:var(--text-3);margin:8px 0 0">${e(t("grimNoMatch"))}</p>`}function na(a,c,i,s){const r=String(c||"").trim().toLowerCase(),n=a.filter(b=>i!=="all"&&String(b.signIdx)!==String(i)?!1:r?b.name.toLowerCase().includes(r)||b.hebrew.includes(r)||b.psalm.toLowerCase().includes(r)||b.choirLabel.toLowerCase().includes(r)||b.virtueText.toLowerCase().includes(r)||b.spanLabel.toLowerCase().includes(r)||String(b.number)===r||String(b.gematria)===r:!0);return n.length?n.map((b,h)=>{const p=s.has(b.number);return`
      <article class="trad-card codex-shem-card ${p?"is-natal-shem":""}${h>=9?" mwg-deferred-card":""}">
        <div class="trad-card-head">
          <div>
            <span class="trad-sub">#${b.number} · ${e(b.spanLabel)} · = ${b.gematria}</span>
            <h4 class="reading-card-title">${e(b.name)} <span class="codex-hebrew" dir="rtl">${e(b.hebrew)}</span></h4>
            <span class="herb-latin">${e(b.choirLabel)} · ${e(b.sephirah)} · ${e(b.psalm)}</span>
          </div>
          <span class="codex-planet-badge" aria-hidden="true">${e(b.planetGlyph)}</span>
        </div>
        ${p?'<span class="grim-ideal-pill" style="margin-top:6px;display:inline-flex">✦ Natal</span>':""}
        <p class="reading-copy" style="font-size:12px;margin-top:6px">${e(b.virtueText)}</p>
        <button type="button" class="sg-open-atlas-btn" data-open-sg-ordinal="${b.number}">↗ ${e(t("sgOpenAtlasBtn"))}</button>
      </article>
    `}).join(""):`<div class="trad-card" style="grid-column:1/-1;text-align:center;color:var(--text-3)">${e(t("grimNoMatch"))}</div>`}function ms(a){const{snapshot:c,appState:i,L:s}=a,r=i.theme==="ivory"?"ivory":"noir",n=Ua(s,!0),b=Ka(s),h=Va(s),p=ze?n:n.filter(l=>!l.isDaat);let $="";if(E==="tree"){const l=n.find(k=>k.id===K)||n[5],v=b.find(k=>k.id===K)||b[0],f=Et({selectedType:V,selectedId:V==="path"?v.id:l.id,mode:ne,showLightning:Lt,showWorlds:wt,showDaat:ze,theme:r,lang:s}),y=k=>k&&(k[s]||k.es||k.en)||"";let m="";if(V==="path"){const k=n.find(S=>S.id===v.from),o=n.find(S=>S.id===v.to);m=`
        <section class="ornate-plate codex-seph-dossier kab-dossier" id="kab-dossier">
          <div class="reading-kicker">${e(t("kabPathLbl"))} #${v.num} · ${e(v.kind.toUpperCase())} · ${e(v.astroGlyph)} ${e(v.astroText)}</div>
          <h3 class="reading-headline" style="color:var(--gold)">
            <span class="codex-hebrew kab-heb-lg" dir="rtl">${e(v.letter)}</span>
            ${e(v.letterName)} · = ${v.value}
          </h3>
          <div class="trad-sub" style="margin-bottom:8px">${e(k?.nameText||v.from)} ⇄ ${e(o?.nameText||v.to)}</div>
          <p class="reading-copy" style="margin:6px 0 12px">${e(v.meaningText)}</p>
          <div class="codex-kv-grid">
            <div><span class="metric-label">${e(t("kabArcanumLbl"))}</span><strong>${v.arcanumNum} · ${e(v.arcanumText)}</strong></div>
            <div><span class="metric-label">${e(t("kabGematriaLbl"))}</span><strong>${v.value}</strong></div>
            <div><span class="metric-label">Sefer Yetzirah</span><strong>${e(v.intelligenceText)}</strong></div>
            <div><span class="metric-label">Astro</span><strong>${e(v.astroGlyph)} ${e(v.astroText)}</strong></div>
          </div>
        </section>
      `}else{const k=ne==="qliphoth"?l.qliphah:null,o=ne==="qliphoth"?"#c45872":l.queenColor||"#dfc082";m=`
        <section class="ornate-plate codex-seph-dossier kab-dossier ${ne==="qliphoth"?"is-qliphoth":""}" id="kab-dossier" style="--school-accent:${o}">
          <div class="reading-kicker">${l.isDaat?"✧":l.num} · <span class="codex-hebrew" dir="rtl">${e(k?k.hebrew:l.hebrew)}</span> · ${e(l.sphere)}</div>
          <h3 class="reading-headline" style="color:${ne==="qliphoth"?"#f2a4b6":"var(--gold)"}">${e(k?y(k.name):l.nameText)}</h3>
          <p class="reading-copy" style="margin:6px 0 12px">${e(k?y(k.shadow):l.meaningText)}</p>
          ${k?`
            <div class="kab-qliph-box">
              <div><span class="metric-label">${e(t("kabShadowLbl"))}</span><strong>${e(y(k.shadow))}</strong></div>
              <div style="margin-top:8px"><span class="metric-label">${e(t("kabIntegLbl"))}</span><strong>${e(y(k.integration))}</strong></div>
            </div>
          `:""}
          <div class="codex-kv-grid" style="margin-top:10px">
            <div><span class="metric-label">${e(t("kabDivineLbl"))}</span><strong>${e(l.divineName)} <span class="codex-hebrew" dir="rtl">${e(l.divineHebrew)}</span></strong></div>
            <div><span class="metric-label">${e(t("codexArchangelLbl"))}</span><strong>${e(l.archangel)}</strong></div>
            <div><span class="metric-label">${e(t("kabChoirLbl"))}</span><strong>${e(l.choir)}</strong></div>
            <div><span class="metric-label">${e(t("kabGematriaLbl"))}</span><strong>${l.gematria}</strong></div>
            <div><span class="metric-label">${e(t("codexTarotLbl"))}</span><strong>${e(l.tarot)}</strong></div>
            <div><span class="metric-label">${e(t("kabIncenseLbl"))}</span><strong>${e(l.incense)}</strong></div>
            <div><span class="metric-label">${e(t("kabCrystalLbl"))}</span><strong>${e(l.crystal)}</strong></div>
            <div><span class="metric-label">${e(t("kabHerbLbl"))}</span><strong>${e(l.herb)}</strong></div>
            <div><span class="metric-label">${e(t("codexVirtueLbl"))}</span><strong>${e(l.virtueText)}</strong></div>
            <div><span class="metric-label">${e(t("codexViceLbl"))}</span><strong>${e(l.viceText)}</strong></div>
          </div>
          <blockquote class="grim-affirmation" style="margin-top:12px">${e(l.practiceText)}</blockquote>
        </section>
      `}$=`
      <div class="kab-controls-bar">
        <div class="sigil-chip-row" role="group">
          <button type="button" class="ghost-btn ${ne==="luminous"?"active":""}" data-kab-mode="luminous">☀ ${e(t("kabModeLuminous"))}</button>
          <button type="button" class="ghost-btn ${ne==="qliphoth"?"active":""}" data-kab-mode="qliphoth">☾ ${e(t("kabModeQliphoth"))}</button>
        </div>
        <div class="kab-checks-row">
          <label class="kab-check"><input type="checkbox" id="kab-chk-lightning" ${Lt?"checked":""} /> <span>⚡ ${e(t("kabToggleLightning"))}</span></label>
          <label class="kab-check"><input type="checkbox" id="kab-chk-worlds" ${wt?"checked":""} /> <span>◈ ${e(t("kabToggleWorlds"))}</span></label>
          <label class="kab-check"><input type="checkbox" id="kab-chk-daat" ${ze?"checked":""} /> <span>✧ ${e(t("kabToggleDaat"))}</span></label>
        </div>
      </div>

      <div class="sigil-chip-row scrollable-tabs" style="margin:10px 0 8px" role="group" aria-label="Sephiroth">
        ${p.map(k=>`
          <button type="button" class="ghost-btn ${V==="sephirah"&&K===k.id?"active":""}" data-kab-seph-pill="${k.id}">
            ${k.isDaat?"✧":`${k.num}.`} ${e(k.translit)}
          </button>
        `).join("")}
      </div>
      <div class="kab-paths-strip scrollable-tabs" role="group" aria-label="22 Hebrew Paths">
        ${b.map(k=>`
          <button type="button" class="kab-letter-pill ${V==="path"&&K===k.id?"active":""}" data-kab-path-pill="${k.id}" title="#${k.num} ${e(k.letterName)} — ${e(k.arcanumText)}">
            <span class="codex-hebrew">${k.letter}</span>
            <small>${k.num}</small>
          </button>
        `).join("")}
      </div>

      <div class="codex-tree-layout" style="margin-top:12px">
        <section class="ornate-plate tree-svg-host kab-tree-host" id="kab-tree-svg-mount">${f}</section>
        ${m}
      </div>
    `}else if(E==="natal"){const l=ft(c,s),v=Et({selectedType:"sephirah",selectedId:l.daySephirah?.id||"tiphareth",mode:"luminous",showLightning:!1,showWorlds:!0,showDaat:ze,planetBadges:l.planetBadges,theme:r,lang:s}),f=[{lbl:t("codexShemPhysical"),ag:l.shemTriplet?.physical},{lbl:t("codexShemEmotional"),ag:l.shemTriplet?.emotional},{lbl:t("codexShemIntellectual"),ag:l.shemTriplet?.intellectual}].filter(m=>m.ag),y=(m,k,o)=>`
      <div class="kab-bar-row">
        <div class="kab-bar-meta"><span>${e(m)}</span><strong>${k}%</strong></div>
        <div class="kab-bar-track"><div class="kab-bar-fill" style="width:${k}%;background:${o}"></div></div>
      </div>
    `;$=`
      <div class="codex-tree-layout">
        <section class="ornate-plate tree-svg-host kab-tree-host">${v}</section>
        <div class="kab-natal-col">
          <section class="ornate-plate">
            <div class="reading-kicker">☥ ${e(t("kabPillarBalanceHead"))}</div>
            <div class="kab-bars" style="margin-top:8px">
              ${y(t("kabPillarSev"),l.pillars.severity,"#c94c5e")}
              ${y(t("kabPillarEq"),l.pillars.equilibrium,"#dfc082")}
              ${y(t("kabPillarMer"),l.pillars.mercy,"#4a7fd1")}
            </div>
          </section>
          <section class="ornate-plate">
            <div class="reading-kicker">◈ ${e(t("kabWorldsHead"))}</div>
            <div class="kab-bars" style="margin-top:8px">
              ${y(h[0].nameText,l.worlds.atziluth,"#eb8c34")}
              ${y(h[1].nameText,l.worlds.briah,"#4a7fd1")}
              ${y(h[2].nameText,l.worlds.yetzirah,"#a89bff")}
              ${y(h[3].nameText,l.worlds.assiah,"#6b9c78")}
            </div>
          </section>
          <div class="codex-kv-grid">
            <article class="trad-card">
              <div class="metric-label">${e(t("kabDaySephHead"))}</div>
              <h4 class="reading-card-title" style="color:var(--gold)">${l.daySephirah.num}. ${e(l.daySephirah.nameText)} <span class="codex-hebrew" dir="rtl">${e(l.daySephirah.hebrew)}</span></h4>
              <p class="reading-copy" style="font-size:12px">${e(l.daySephirah.meaningText)}</p>
              <button type="button" class="ghost-btn" style="margin-top:6px" data-kab-jump-seph="${l.daySephirah.id}">↗ ${e(t("kabSubTree"))}</button>
            </article>
            <article class="trad-card">
              <div class="metric-label">${e(t("kabDayPathHead"))}</div>
              <h4 class="reading-card-title" style="color:var(--gold)">#${l.dayPath.num} <span class="codex-hebrew" dir="rtl">${e(l.dayPath.letter)}</span> · ${e(l.dayPath.arcanumText)}</h4>
              <p class="reading-copy" style="font-size:12px">${e(l.dayPath.intelligenceText)}</p>
              <button type="button" class="ghost-btn" style="margin-top:6px" data-kab-jump-path="${l.dayPath.id}">↗ ${e(t("kabSubTree"))}</button>
            </article>
          </div>
        </div>
      </div>

      <section class="ornate-plate" style="margin-top:14px">
        <div class="reading-kicker">✡ ${e(t("kabNatalShemHead"))}</div>
        <div class="dash-grid" style="margin-top:10px">
          ${f.map(({lbl:m,ag:k})=>`
            <article class="trad-card codex-triplet-card">
              <span class="metric-label">${e(m)}</span>
              <h4 class="reading-card-title" style="color:var(--gold)">#${k.number} ${e(k.name)} <span class="codex-hebrew" dir="rtl">${e(k.hebrew)}</span></h4>
              <div class="trad-sub">${e(k.choirLabel)} · ${e(k.psalm)}</div>
              <p class="reading-copy" style="font-size:12px;margin-top:4px">${e(k.virtueText)}</p>
            </article>
          `).join("")}
        </div>
      </section>
    `}else if(E==="shem72"){const l=Yt(s),v=ft(c,s),f=new Set([v.shemTriplet?.physical?.number,v.shemTriplet?.emotional?.number,v.shemTriplet?.intellectual?.number].filter(Boolean));$=`
      <div class="filter-pills" style="margin-bottom:10px;gap:8px;flex-wrap:wrap">
        <input type="search" id="kab-shem-search" class="compact-input" placeholder="${e(t("kabSearchShemPh"))}" value="${e(tt)}" />
        <span class="grim-ideal-pill">72 Shem HaMephorash</span>
      </div>
      <div class="sigil-chip-row scrollable-tabs" style="margin-bottom:12px" role="group">
        <button type="button" class="ghost-btn ${Fe==="all"?"active":""}" data-kab-shem-sign="all">✦ 12</button>
        ${hs.map((y,m)=>`
          <button type="button" class="ghost-btn ${String(Fe)===String(m)?"active":""}" data-kab-shem-sign="${m}">${y}</button>
        `).join("")}
      </div>
      <div class="codex-mansion-grid" id="kab-shem-grid">
        ${na(l,tt,Fe,f)}
      </div>
    `}else if(E==="yetzirah"){const l=ha(s),v=we==="all"?l:l.filter(y=>y.group===we),f=y=>y==="mothers"?t("kabYetzirahMothers"):y==="doubles"?t("kabYetzirahDoubles"):t("kabYetzirahSimples");$=`
      <section class="ornate-plate" style="margin-bottom:14px">
        <div class="reading-kicker">א מ ש · Sefer Yetzirah · 22</div>
        <p class="reading-copy" style="margin-top:6px">${e(t("kabYetzirahIntro"))}</p>
        <div class="sigil-chip-row scrollable-tabs" style="margin-top:12px" role="group" aria-label="Sefer Yetzirah">
          <button type="button" class="ghost-btn ${we==="all"?"active":""}" data-kab-yetzirah-group="all">${e(t("kabYetzirahFilterAll"))} (22)</button>
          <button type="button" class="ghost-btn ${we==="mothers"?"active":""}" data-kab-yetzirah-group="mothers">${e(t("kabYetzirahMothers"))} (3)</button>
          <button type="button" class="ghost-btn ${we==="doubles"?"active":""}" data-kab-yetzirah-group="doubles">${e(t("kabYetzirahDoubles"))} (7)</button>
          <button type="button" class="ghost-btn ${we==="simples"?"active":""}" data-kab-yetzirah-group="simples">${e(t("kabYetzirahSimples"))} (12)</button>
        </div>
      </section>
      <div class="yetzirah-atlas-grid">
        ${v.map((y,m)=>`
          <article class="trad-card yetzirah-card yetzirah-grp-${y.group}${m>=9?" mwg-deferred-card":""}">
            <div class="yetzirah-card-head">
              <div class="yetzirah-glyph" dir="rtl" aria-hidden="true">${e(y.letter)}</div>
              <div style="min-width:0">
                <div class="trad-sub">${e(f(y.group))} · = ${y.gematria}</div>
                <h4 class="reading-card-title" style="color:var(--gold);margin-top:2px">${e(y.name)}</h4>
                <div class="yetzirah-attr">${e(y.attribution)}</div>
              </div>
            </div>
            <div class="yetzirah-polarity"><span>◈</span> ${e(y.polarity)}</div>
            <p class="reading-copy" style="font-size:12.5px">${e(y.meaning)}</p>
            <p class="enc-study-q"><strong>✦ ${e(t("encStudyQuestionLbl"))}:</strong> ${e(y.contemplation)}</p>
          </article>
        `).join("")}
      </div>
    `}else{const l=Ya(s),v=Ke==="cross"?l.cross.map(f=>`
        <article class="trad-card kab-step-card">
          <div class="trad-card-head">
            <span class="kab-step-num">${f.step}</span>
            <strong class="codex-hebrew kab-heb-lg" dir="rtl">${e(f.hebrew)}</strong>
          </div>
          <h4 class="reading-card-title" style="color:var(--gold)">${e(f.translit)}</h4>
          <div class="trad-sub">${e(f.targetText)}</div>
          <p class="reading-copy" style="margin-top:4px">${e(f.meaningText)}</p>
        </article>
      `).join(""):l.pillar.map((f,y)=>`
        <article class="trad-card kab-step-card" style="--step-col:${f.color}">
          <div class="trad-card-head">
            <span class="kab-step-swatch" style="background:${f.color}"></span>
            <strong class="codex-hebrew kab-heb-lg" dir="rtl">${e(f.hebrew)}</strong>
          </div>
          <h4 class="reading-card-title" style="color:var(--gold)">${y+1}. ${e(f.centerText)}</h4>
          <div class="trad-sub">${e(f.name)} · ⏱ ${e(f.breath)}</div>
          <p class="reading-copy" style="margin-top:4px">${e(f.cueText)}</p>
        </article>
      `).join("");$=`
      <div class="sigil-chip-row" style="margin-bottom:12px" role="group">
        <button type="button" class="ghost-btn ${Ke==="pillar"?"active":""}" data-kab-practice="pillar">☥ ${e(t("kabMiddlePillarHead"))}</button>
        <button type="button" class="ghost-btn ${Ke==="cross"?"active":""}" data-kab-practice="cross">✚ ${e(t("kabCrossHead"))}</button>
      </div>
      <div class="kab-steps-grid">
        ${v}
      </div>

      <section class="ornate-plate" style="margin-top:16px">
        <div class="reading-kicker">◈ ${e(t("kabWorldsHead"))}</div>
        <div class="table-wrapper" style="margin-top:10px">
          <table class="trad-compare-table kab-worlds-table">
            <thead>
              <tr>
                <th>${e(t("kabWorldsHead"))}</th>
                <th>י ה ו ה</th>
                <th>${e(Tt("sephiroth",s))}</th>
                <th>${e(Tt("soul",s))}</th>
              </tr>
            </thead>
            <tbody>
              ${h.map(f=>`
                <tr>
                  <th scope="row">${e(f.nameText)} <span class="codex-hebrew" dir="rtl">${e(f.hebrew)}</span></th>
                  <td><span class="codex-hebrew">${e(f.letter)}</span> · ${e(ma({fire:"Fuego",water:"Agua",air:"Aire",earth:"Tierra"}[f.element]||f.element,s))}</td>
                  <td>${e(f.sephirothRange)}</td>
                  <td>${e(f.soulText)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="ornate-plate" style="margin-top:16px">
        <div class="reading-kicker">א↔ת ${e(t("kabTemurahHead"))}</div>
        <div style="margin-top:10px">
          <input type="text" id="kab-temurah-input" class="compact-input kab-temurah-input" placeholder="${e(t("kabTemurahPh"))}" value="${e(at)}" maxlength="40" />
        </div>
        <div id="kab-temurah-out">
          ${ra(at,s)}
        </div>
      </section>
    `}return`
    <div class="mwg-subtabs codex-subtabs" role="tablist" aria-label="${e(t("grimTabKabbalah"))}" style="margin-bottom:14px">
      <button type="button" role="tab" aria-selected="${E==="tree"}" class="mwg-subtab ${E==="tree"?"active":""}" data-kab-sub="tree">☥ ${e(t("kabSubTree"))}</button>
      <button type="button" role="tab" aria-selected="${E==="natal"}" class="mwg-subtab ${E==="natal"?"active":""}" data-kab-sub="natal">☉ ${e(t("kabSubNatal"))}</button>
      <button type="button" role="tab" aria-selected="${E==="shem72"}" class="mwg-subtab ${E==="shem72"?"active":""}" data-kab-sub="shem72">✡ ${e(t("kabSubShem72"))}</button>
      <button type="button" role="tab" aria-selected="${E==="yetzirah"}" class="mwg-subtab ${E==="yetzirah"?"active":""}" data-kab-sub="yetzirah">א ${e(t("kabSubYetzirah"))}</button>
      <button type="button" role="tab" aria-selected="${E==="practice"}" class="mwg-subtab ${E==="practice"?"active":""}" data-kab-sub="practice">✚ ${e(t("kabSubPractice"))}</button>
    </div>
    ${$}
  `}function $s(a,c){const{snapshot:i,L:s,rerender:r}=c;a.querySelectorAll("[data-kab-sub]").forEach(p=>{p.addEventListener("click",()=>{E=p.dataset.kabSub,p.scrollIntoView?.({behavior:"smooth",block:"nearest",inline:"center"}),r()})}),a.querySelectorAll("[data-kab-mode]").forEach(p=>{p.addEventListener("click",()=>{ne=p.dataset.kabMode,r()})}),a.querySelector("#kab-chk-lightning")?.addEventListener("change",p=>{Lt=!!p.target.checked,r()}),a.querySelector("#kab-chk-worlds")?.addEventListener("change",p=>{wt=!!p.target.checked,r()}),a.querySelector("#kab-chk-daat")?.addEventListener("change",p=>{ze=!!p.target.checked,!ze&&V==="sephirah"&&K==="daat"&&(K="tiphareth"),r()});const n=p=>{V="sephirah",K=p,r()},b=p=>{V="path",K=p,r()};a.querySelectorAll("[data-kab-seph-pill]").forEach(p=>p.addEventListener("click",()=>n(p.dataset.kabSephPill))),a.querySelectorAll("[data-kab-path-pill]").forEach(p=>p.addEventListener("click",()=>b(p.dataset.kabPathPill))),a.querySelectorAll("[data-kab-seph]").forEach(p=>{p.addEventListener("click",()=>n(p.dataset.kabSeph)),p.addEventListener("keydown",$=>{($.key==="Enter"||$.key===" ")&&($.preventDefault(),n(p.dataset.kabSeph))})}),a.querySelectorAll("[data-kab-path]").forEach(p=>{p.addEventListener("click",()=>b(p.dataset.kabPath)),p.addEventListener("keydown",$=>{($.key==="Enter"||$.key===" ")&&($.preventDefault(),b(p.dataset.kabPath))})}),a.querySelectorAll("[data-kab-jump-seph]").forEach(p=>{p.addEventListener("click",()=>{E="tree",V="sephirah",K=p.dataset.kabJumpSeph,r()})}),a.querySelectorAll("[data-kab-jump-path]").forEach(p=>{p.addEventListener("click",()=>{E="tree",V="path",K=p.dataset.kabJumpPath,r()})});const h=()=>{const p=a.querySelector("#kab-shem-grid");if(!p)return;const $=Yt(s),l=ft(i,s),v=new Set([l.shemTriplet?.physical?.number,l.shemTriplet?.emotional?.number,l.shemTriplet?.intellectual?.number].filter(Boolean));p.innerHTML=na($,tt,Fe,v)};a.querySelector("#kab-shem-search")?.addEventListener("input",p=>{tt=p.target.value,h()}),a.querySelectorAll("[data-kab-shem-sign]").forEach(p=>{p.addEventListener("click",()=>{Fe=p.dataset.kabShemSign,r()})}),a.querySelectorAll("[data-kab-practice]").forEach(p=>{p.addEventListener("click",()=>{Ke=p.dataset.kabPractice,r()})}),a.querySelectorAll("[data-kab-yetzirah-group]").forEach(p=>{p.addEventListener("click",()=>{we=p.dataset.kabYetzirahGroup||"all",r()})}),a.querySelector("#kab-temurah-input")?.addEventListener("input",p=>{at=p.target.value;const $=a.querySelector("#kab-temurah-out");$&&($.innerHTML=ra(at,s))}),a.querySelectorAll("[data-open-sg-ordinal]").forEach(p=>{p.addEventListener("click",()=>{const $=Number(p.dataset.openSgOrdinal);Number.isFinite($)&&(te=Math.min(72,Math.max(1,Math.round($)))),typeof c.switchToTab=="function"&&c.switchToTab("shem_goetia")})})}const vs=["♈︎","♉︎","♊︎","♋︎","♌︎","♍︎","♎︎","♏︎","♐︎","♑︎","♒︎","♓︎"],ys=[1,3,9,32,36,68,72],la=["king","duke","prince","marquis","president","earl","knight"];function Ht(a){return String(a||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim()}function oa(a){const c=Ht(st);return a.filter(i=>{if(Oe!=="all"&&String(i.signIdx)!==String(Oe)||Y==="diurnal"&&!i.diurnal||Y==="nocturnal"&&i.diurnal||Y==="verified"&&i.evidenceStatus!=="verified"||la.includes(Y)&&i.goetia.rankBase!==Y)return!1;if(!c)return!0;const s=[String(i.ordinal),`#${i.ordinal}`,i.spanLabel,i.shem.name,i.shem.hebrewTriplet,i.shem.medialTriplet,i.shem.choirLabel,i.shem.sephirah,i.shem.psalm,i.shem.virtueText,i.goetia.name,i.goetia.variants.join(" "),i.goetia.rankLabel,i.goetia.domainText].join(" ");return Ht(s).includes(c)||s.includes(st.trim())})}function vt(a=[]){return`
    <div class="sg-cite-list" aria-label="${e(t("sgCitationsLbl"))}">
      ${a.filter(c=>c&&/^https:\/\//.test(c.url||"")).map(c=>`
        <a class="sg-cite-link" href="${e(c.url)}" target="_blank" rel="noopener noreferrer" title="${e(`${c.work} — ${c.author} (${c.year})`)}">
          ↗ ${e(c.author)} (${e(c.year)})
        </a>
      `).join("")}
    </div>
  `}function ca(a,c){return a.length?a.map(i=>{const s=i.ordinal===te,r=c.has(i.ordinal),n=i.goetia.weyer1577Ordinal===null?"· W:—":typeof i.goetia.weyer1577Ordinal=="number"?`· W:${i.goetia.weyer1577Ordinal}`:"";return`
      <button type="button" class="sg-dir-card ${s?"active":""} ${r?"is-natal":""}" data-sg-pick="${i.ordinal}" aria-pressed="${s}">
        <div class="sg-dir-card-top">
          <span>#${i.ordinal} · ${e(i.signGlyph)} ${e(i.spanInSign)}</span>
          <span>${r?"✦ ":""}${i.diurnal?"☀":"☾"} ${e(n)}</span>
        </div>
        <div class="sg-dir-names">
          <span class="sg-dir-angel">${e(i.shem.name)}</span>
          <span class="sg-dir-heb codex-hebrew" dir="rtl">${e(i.shem.hebrewTriplet)}</span>
        </div>
        <div class="sg-dir-spirit">${e(i.goetia.rankGlyph)} ${e(i.goetia.name)} · ${e(i.goetia.rankLabel)}</div>
      </button>
    `}).join(""):`<div class="trad-card" style="grid-column:1/-1;text-align:center;color:var(--text-3)">${e(t("sgNoMatch"))}</div>`}function da(a){return a?.nightVision?"night":a?.theme==="ivory"?"ivory":"noir"}function pa(a,c){const i=a?.natalBodies||a?.shownBodies||a?.bodies||[],s=a?.houses||null,r=Za(i,s,c);return{natal:r,ordinals:{sun:r.sun?.ordinal||null,moon:r.moon?.ordinal||null,asc:r.asc?.ordinal||null},set:new Set([r.sun?.ordinal,r.moon?.ordinal,r.asc?.ordinal].filter(Boolean))}}function fs(a){const{snapshot:c,appState:i,L:s}=a,r=Jt(s),n=r[Math.min(72,Math.max(1,te))-1]||r[0],{natal:b,ordinals:h,set:p}=pa(c,s),$=oa(r),l=new Set($.map(d=>d.ordinal)),v=da(i),f=n.goetia.weyer1577Ordinal===null?t("sgWeyerAbsent"):typeof n.goetia.weyer1577Ordinal=="number"?`#${n.goetia.weyer1577Ordinal} / 69`:t("sgWeyerPending"),y=W==="all"||W==="shem",m=W==="all"||W==="goetia",k=W==="all"||W==="modern",o=Qa(n.ordinal).map(d=>`
    <div class="sg-exodus-row">
      <span class="sg-exodus-ref">${e(d.ref)} · [${d.index}]</span>
      <div class="sg-exodus-heb codex-hebrew" dir="rtl">${e(d.before)}<mark class="sg-heb-hi">${e(d.match)}</mark>${e(d.after)}</div>
    </div>
  `).join(""),S=[b.sun?{glyph:"☉",lbl:t("sgNatalSun"),item:b.sun}:null,b.moon?{glyph:"☽",lbl:t("sgNatalMoon"),item:b.moon}:null,b.asc?{glyph:"↑",lbl:t("sgNatalAsc"),item:b.asc}:null].filter(Boolean);return`
    <section class="sg-panel" aria-label="${e(t("sgTitle"))}">
      <header class="sg-head">
        <span class="sg-eyebrow">${e(t("sgEyebrow"))}</span>
        <h3 class="sg-title">${e(t("sgTitle"))}</h3>
        <p class="sg-sub">${e(t("sgSub"))}</p>
      </header>

      <aside class="sg-disclaimer-box" role="note">
        <strong>${e(t("sgDisclaimerTitle"))}</strong>
        <span>${e(t("sgDisclaimerBody"))}</span>
      </aside>

      ${S.length?`
        <div class="sg-natal-bar">
          ${S.map(d=>`
            <button type="button" class="sg-natal-chip ${n.ordinal===d.item.ordinal?"active":""}" data-sg-pick="${d.item.ordinal}">
              <span class="sg-natal-chip-dot">${d.glyph}</span>
              <span>${e(d.lbl)}: <strong>#${d.item.ordinal}</strong> ${e(d.item.shem.name)} / ${e(d.item.goetia.name)}</span>
            </button>
          `).join("")}
        </div>
      `:""}

      <div class="sg-controls-grid">
        <div class="sg-control">
          <label for="sg-layer">${e(t("sgLayerLbl"))}</label>
          <select id="sg-layer">
            <option value="all" ${W==="all"?"selected":""}>${e(t("sgLayerAll"))}</option>
            <option value="shem" ${W==="shem"?"selected":""}>${e(t("sgLayerShem"))}</option>
            <option value="goetia" ${W==="goetia"?"selected":""}>${e(t("sgLayerGoetia"))}</option>
            <option value="modern" ${W==="modern"?"selected":""}>${e(t("sgLayerModern"))}</option>
          </select>
        </div>
        <div class="sg-control">
          <label for="sg-filter">${e(t("sgFilterLbl"))}</label>
          <select id="sg-filter">
            <option value="all" ${Y==="all"?"selected":""}>${e(t("sgFilterAll"))}</option>
            <option value="diurnal" ${Y==="diurnal"?"selected":""}>${e(t("sgFilterDiurnal"))}</option>
            <option value="nocturnal" ${Y==="nocturnal"?"selected":""}>${e(t("sgFilterNocturnal"))}</option>
            <option value="verified" ${Y==="verified"?"selected":""}>${e(t("sgFilterVerified"))}</option>
            ${la.map(d=>`<option value="${d}" ${Y===d?"selected":""}>${e(t(`sgRank_${d}`))}</option>`).join("")}
          </select>
        </div>
        <div class="sg-control">
          <label for="sg-search">${e(t("sgSearchPh"))}</label>
          <input id="sg-search" type="search" value="${e(st)}" placeholder="${e(t("sgSearchPh"))}" autocomplete="off"/>
        </div>
      </div>

      <div class="sg-stage-grid">
        <div class="sg-wheel-card">
          <div class="sg-wheel-nav">
            <button type="button" class="sg-wheel-nav-btn" id="sg-prev-btn" aria-label="${e(t("sgPrev"))}">‹ ${e(t("sgPrev"))}</button>
            <span class="sg-wheel-pos">#${n.ordinal} · ${n.startDeg}°–${n.endDeg}°</span>
            <button type="button" class="sg-wheel-nav-btn" id="sg-next-btn" aria-label="${e(t("sgNext"))}">${e(t("sgNext"))} ›</button>
          </div>
          <div id="sg-wheel-host">
            ${Qt({selectedOrdinal:n.ordinal,matchingSet:l,natalOrdinals:h,theme:v,lang:s})}
          </div>
          <div class="sg-deg-row">
            <label for="sg-deg-jump">${e(t("sgJumpDeg"))}</label>
            <input id="sg-deg-jump" class="sg-deg-input" type="number" min="0" max="359" step="1" value="${n.startDeg}"/>
            <span id="sg-match-meta" class="sg-match-meta">${$.length} / 72 ${e(t("sgMatching"))}</span>
          </div>
          <div class="sg-legend">
            <span class="sg-legend-item"><span class="sg-swatch sg-swatch-verified"></span>${e(t("sgBadgeVerified"))}</span>
            <span class="sg-legend-item"><span class="sg-swatch sg-swatch-diurnal"></span>${e(t("sgBadgeDiurnal"))} #1–36</span>
            <span class="sg-legend-item"><span class="sg-swatch sg-swatch-nocturnal"></span>${e(t("sgBadgeNocturnal"))} #37–72</span>
          </div>
          <div class="sg-quick-chips">
            ${ys.map(d=>{const L=r[d-1];return`<button type="button" class="sg-quick-chip ${n.ordinal===d?"active":""}" data-sg-pick="${d}">#${d} ${e(L.goetia.name)}</button>`}).join("")}
          </div>
        </div>

        <div class="sg-dossier-stack">
          <div class="sg-sector-banner">
            <div class="sg-banner-titles">
              <span class="sg-eyebrow">#${n.ordinal} / 72 · ${e(n.spanLabel)} (${n.startDeg}°–${n.endDeg}°)</span>
              <h4>${e(n.shem.name)} · ${e(n.goetia.name)}</h4>
            </div>
            <div class="sg-banner-badges">
              <span class="sg-badge ${n.evidenceStatus==="verified"?"sg-badge-verified":""}">${e(n.evidenceStatus==="verified"?t("sgBadgeVerified"):t("sgBadgeModern"))}</span>
              <span class="sg-badge ${n.diurnal?"sg-badge-diurnal":"sg-badge-nocturnal"}">${n.diurnal?"☀":"☾"} ${e(n.diurnal?t("sgBadgeDiurnal"):t("sgBadgeNocturnal"))}</span>
            </div>
          </div>

          ${y?`
            <article class="sg-layer-card sg-layer-shem">
              <div class="sg-layer-head">
                <div>
                  <span class="sg-layer-kicker">${e(t("sgShemHead"))}</span>
                  <h5 class="sg-layer-name">${e(n.shem.planetGlyph)} ${e(n.shem.name)}</h5>
                </div>
                <span class="sg-heb-large codex-hebrew" dir="rtl">${e(n.shem.hebrewTriplet)}</span>
              </div>
              <dl class="sg-kv-grid">
                <div class="sg-kv-item"><dt>${e(t("sgDerivLbl"))}</dt><dd dir="ltr"><span class="sg-deriv-part">14:19[${n.shem.exodusIndices.v19}]=<bdi dir="rtl" class="codex-hebrew">${e(n.shem.rawWlcLetters[0])}</bdi></span> · <span class="sg-deriv-part">20[${n.shem.exodusIndices.v20}]=<bdi dir="rtl" class="codex-hebrew">${e(n.shem.rawWlcLetters[1])}</bdi></span> · <span class="sg-deriv-part">21[${n.shem.exodusIndices.v21}]=<bdi dir="rtl" class="codex-hebrew">${e(n.shem.rawWlcLetters[2])}</bdi></span></dd></div>
                <div class="sg-kv-item"><dt>${e(t("sgGematriaLbl"))}</dt><dd>= ${n.shem.gematria}</dd></div>
                <div class="sg-kv-item"><dt>${e(t("sgChoirLbl"))}</dt><dd>${e(n.shem.choirLabel)} · ${e(n.shem.sephirah)}</dd></div>
                <div class="sg-kv-item"><dt>${e(t("sgPsalmLbl"))}</dt><dd>${e(n.shem.psalm)}</dd></div>
              </dl>
              <p class="sg-note"><strong>${e(n.shem.virtueText)}.</strong> ${e(n.shem.noteText)}</p>
              ${vt(n.shem.citations)}
            </article>
          `:""}

          ${m?`
            <article class="sg-layer-card sg-layer-goetia">
              <div class="sg-layer-head">
                <div>
                  <span class="sg-layer-kicker">${e(t("sgGoetiaHead"))}</span>
                  <h5 class="sg-layer-name">${e(n.goetia.rankGlyph)} ${e(n.goetia.name)}</h5>
                </div>
                <span class="sg-badge">${e(n.goetia.rankLabel)}</span>
              </div>
              <dl class="sg-kv-grid">
                <div class="sg-kv-item"><dt>${e(t("sgMetalLbl"))}</dt><dd>${e(n.goetia.metalLabel)}</dd></div>
                <div class="sg-kv-item"><dt>${e(t("sgLegionsLbl"))}</dt><dd>${n.goetia.legions}</dd></div>
                <div class="sg-kv-item"><dt>${e(t("sgWeyerLbl"))}</dt><dd>${e(f)}</dd></div>
                <div class="sg-kv-item"><dt>${e(t("sgPolarityLbl"))}</dt><dd>${e(n.diurnal?t("sgBadgeDiurnal"):t("sgBadgeNocturnal"))}</dd></div>
              </dl>
              ${n.goetia.variants.length?`<p class="sg-note"><strong>${e(t("sgVariantsLbl"))}:</strong> ${e(n.goetia.variants.join(" · "))}</p>`:""}
              <p class="sg-note">${e(n.goetia.domainText)}</p>
              ${n.goetia.recensionNoteText?`<p class="sg-caveat">${e(n.goetia.recensionNoteText)}</p>`:""}
              ${vt(n.goetia.citations)}
            </article>
          `:""}

          ${k?`
            <article class="sg-layer-card sg-layer-modern">
              <div class="sg-layer-head">
                <div>
                  <span class="sg-layer-kicker">${e(t("sgModernHead"))}</span>
                  <h5 class="sg-layer-name">${e(n.modernCorrespondence.quinanceLabel)}</h5>
                </div>
                <span class="sg-badge">${e(n.modernCorrespondence.system)}</span>
              </div>
              <p class="sg-note">${e(n.modernCorrespondence.pairingText)}</p>
              <p class="sg-caveat"><strong>${e(t("sgCaveatLbl"))}:</strong> ${e(n.modernCorrespondence.nonEquivalenceText)}</p>
              ${vt(n.modernCorrespondence.citations)}
            </article>
          `:""}

          <details class="sg-exodus-box">
            <summary>${e(t("sgExodusToggle"))}</summary>
            <p class="sg-note" style="margin-top:6px">${e(Xa.source)}</p>
            <div class="sg-exodus-verses">${o}</div>
          </details>
        </div>
      </div>

      <div class="sg-dir-head">
        <h4>${e(t("sgDirHead"))}</h4>
        <div class="sg-sign-chips">
          <button type="button" class="sg-quick-chip ${Oe==="all"?"active":""}" data-sg-sign="all">✦ ${e(t("sgSignAll"))}</button>
          ${vs.map((d,L)=>`
            <button type="button" class="sg-quick-chip ${String(Oe)===String(L)?"active":""}" data-sg-sign="${L}">${d} ${e($a(L,s))}</button>
          `).join("")}
        </div>
      </div>
      <div id="sg-dir-grid" class="sg-dir-grid">
        ${ca($,p)}
      </div>
    </section>
  `}function xs(a,c){const{snapshot:i,appState:s,L:r,rerender:n}=c,b=Jt(r),{ordinals:h,set:p}=pa(i,r),$=da(s),l=(y,m=!1)=>{const k=(Math.round(Number(y)||1)-1+72)%72+1;te=k,n(),m&&requestAnimationFrame(()=>{a.querySelector(`.sg-sector-path[data-sg-sector="${k}"]`)?.focus()})},v=()=>{a.querySelectorAll("[data-sg-sector]").forEach(y=>{y.addEventListener("click",()=>l(y.dataset.sgSector,!1)),y.addEventListener("keydown",m=>{m.key==="ArrowRight"||m.key==="ArrowDown"?(m.preventDefault(),l(te+1,!0)):m.key==="ArrowLeft"||m.key==="ArrowUp"?(m.preventDefault(),l(te-1,!0)):m.key==="Home"?(m.preventDefault(),l(1,!0)):m.key==="End"?(m.preventDefault(),l(72,!0)):(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),l(y.dataset.sgSector,!0))})})},f=()=>{a.querySelectorAll("[data-sg-pick]").forEach(y=>{y.addEventListener("click",()=>{l(y.dataset.sgPick,!1),a.querySelector(".sg-sector-banner")?.scrollIntoView({behavior:"smooth",block:"nearest"})})})};v(),f(),a.querySelector("#sg-prev-btn")?.addEventListener("click",()=>l(te-1,!1)),a.querySelector("#sg-next-btn")?.addEventListener("click",()=>l(te+1,!1)),a.querySelector("#sg-layer")?.addEventListener("change",y=>{W=y.target.value||"all",n()}),a.querySelector("#sg-filter")?.addEventListener("change",y=>{Y=y.target.value||"all",n()}),a.querySelector("#sg-deg-jump")?.addEventListener("change",y=>{const m=Number(y.target.value);if(!Number.isFinite(m))return;const k=Ct(m);l(Math.floor(k/5)+1,!1)}),a.querySelectorAll("[data-sg-sign]").forEach(y=>{y.addEventListener("click",()=>{Oe=y.dataset.sgSign||"all",n()})}),a.querySelector("#sg-search")?.addEventListener("input",y=>{st=y.target.value;const m=oa(b),k=new Set(m.map(L=>L.ordinal)),o=a.querySelector("#sg-dir-grid");o&&(o.innerHTML=ca(m,p),f());const S=a.querySelector("#sg-match-meta");S&&(S.textContent=`${m.length} / 72 ${t("sgMatching")}`);const d=a.querySelector("#sg-wheel-host");d&&(d.innerHTML=Qt({selectedOrdinal:te,matchingSet:k,natalOrdinals:h,theme:$,lang:r}),v())})}const Es=ve;let q="altar",Me="all",_e="all",xe="";const Nt=["all","love","protection","abundance","moon","calm"],ga=["astro_planets","astro_houses","oracles_codex","crystals","herbs","candles","moons","symbols","concepts","archetypes","texts"],_t=["all",...ga],g=a=>String(a??"").replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[c]),O=a=>String(a||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Ss(){let a=document.getElementById("grim-herb-lightbox");return a||(a=document.createElement("dialog"),a.id="grim-herb-lightbox",a.className="studio-dialog card-lightbox-dialog",a.setAttribute("aria-labelledby","herb-lightbox-title"),a.innerHTML=`
    <div class="lightbox-inner">
      <div class="lightbox-head">
        <div>
          <h3 id="herb-lightbox-title" class="lightbox-title"></h3>
          <div id="herb-lightbox-latin" class="herb-lightbox-latin"></div>
        </div>
        <button type="button" class="icon-btn" id="herb-lightbox-close" aria-label="${g(t("close"))}">✕</button>
      </div>
      <div class="lightbox-stage">
        <img id="herb-lightbox-img" class="lightbox-img herb-plate-img" alt="" width="480" height="360" loading="eager" decoding="async" />
      </div>
      <p id="herb-lightbox-meta" class="lightbox-meta"></p>
      <p id="herb-lightbox-msg" class="lightbox-msg"></p>
      <div class="lightbox-monograph" id="herb-lightbox-monograph" hidden>
        <p id="herb-lightbox-detail" class="enc-lore-copy"></p>
        <p id="herb-lightbox-question" class="enc-study-q"></p>
        <p id="herb-lightbox-source" class="enc-source-cite"></p>
        <p id="herb-lightbox-safety" class="enc-safety-note"></p>
      </div>
    </div>
  `,a.querySelector("#herb-lightbox-close")?.addEventListener("click",()=>a.close()),a.addEventListener("click",c=>{c.target===a&&a.close()}),document.body.appendChild(a),a)}function Bt({imageUrl:a,title:c,latin:i="",keywords:s="",use:r="",detail:n="",question:b="",source:h="",safety:p=""}){if(!a)return;const $=Ss(),l=$.querySelector("#herb-lightbox-img");l.src=a,l.alt=c||"",$.querySelector("#herb-lightbox-title").textContent=c||"";const v=$.querySelector("#herb-lightbox-latin");v.textContent=i||"",v.hidden=!i;const f=$.querySelector("#herb-lightbox-meta");f.textContent=s||"",f.hidden=!s;const y=$.querySelector("#herb-lightbox-msg");y.textContent=r||"",y.hidden=!r;const m=$.querySelector("#herb-lightbox-monograph"),k=$.querySelector("#herb-lightbox-detail"),o=$.querySelector("#herb-lightbox-question"),S=$.querySelector("#herb-lightbox-source"),d=$.querySelector("#herb-lightbox-safety");k.textContent=n||"",k.hidden=!n,o.innerHTML=b?`<strong>✦ ${g(t("encStudyQuestionLbl"))}:</strong> ${g(b)}`:"",o.hidden=!b,S.innerHTML=h?`<strong>◈ ${g(t("encSourceLbl"))}:</strong> ${g(h)}`:"",S.hidden=!h,d.innerHTML=p?`<strong>⚠ ${g(t("encSafetyLbl"))}:</strong> ${g(p)}`:"",d.hidden=!p,m.hidden=!(n||b||h||p),$.open||$.showModal()}function Dt(a,c){return c==="all"?ga.flatMap(i=>{const s=t(`grimLib_${i}`);return(a[i]||[]).map(r=>({...r,catLabel:s}))}):a[c]||a.astro_planets||a.crystals}function It(a,c){const i=O(c).trim();return i?a.filter(s=>O(s.name).includes(i)||O(s.keywords).includes(i)||O(s.use).includes(i)||s.meta&&O(s.meta).includes(i)||s.detail&&O(s.detail).includes(i)||s.source&&O(s.source).includes(i)||s.question&&O(s.question).includes(i)||s.safety&&O(s.safety).includes(i)||s.latin&&O(s.latin).includes(i)||s.catLabel&&O(s.catLabel).includes(i)):a}function Rt(a,c){const i=It(a,c);if(!i.length)return`<div class="trad-card" style="grid-column:1/-1;text-align:center;color:var(--text-3)">${t("grimNoMatch")}</div>`;const s=g(t("grimHerbZoomAria"));return i.map((r,n)=>{const b=n>=6?" mwg-deferred-card":"",p=!!(r.detail||r.question||r.source||r.safety)?`
      <details class="enc-lore-details">
        <summary><span>✦ ${g(t("encMoreLore"))}</span></summary>
        <div class="enc-lore-stack">
          ${r.detail?`<p class="reading-copy enc-lore-copy">${g(r.detail)}</p>`:""}
          ${r.question?`<p class="enc-study-q"><strong>✦ ${g(t("encStudyQuestionLbl"))}:</strong> ${g(r.question)}</p>`:""}
          ${r.source?`<p class="enc-source-cite"><strong>◈ ${g(t("encSourceLbl"))}:</strong> ${g(r.source)}</p>`:""}
          ${r.safety?`<p class="enc-safety-note"><strong>⚠ ${g(t("encSafetyLbl"))}:</strong> ${g(r.safety)}</p>`:""}
        </div>
      </details>
    `:"",$=r.meta?`<p class="enc-meta-chip">${g(r.meta)}</p>`:"";return r.imageUrl?`
        <article class="trad-card encyc-card has-herb-art${b}">
          <figure class="herb-plate-figure">
            <button
              type="button"
              class="herb-plate-btn"
              data-herb-zoom-id="${g(r.herbId||"")}"
              data-crystal-zoom-id="${g(r.crystalId||"")}"
              data-herb-title="${g(r.name)}"
              data-herb-latin="${g(r.latin||"")}"
              data-herb-kw="${g(r.keywords||"")}"
              data-herb-use="${g(r.use||"")}"
              data-herb-img="${g(r.imageUrl)}"
              aria-label="${s}: ${g(r.name)}"
            >
              <img class="herb-plate-img" src="${g(r.imageUrl)}" alt="${g(r.name)}" width="480" height="360" loading="lazy" decoding="async" />
              <span class="herb-plate-zoom" aria-hidden="true">⤢</span>
            </button>
          </figure>
          <div class="herb-card-body">
            <div class="herb-card-title-row">
              <div style="min-width:0">
                <h4 class="reading-card-title">${g(r.name)}</h4>
                ${r.latin?`<span class="herb-latin">${g(r.latin)}</span>`:""}
              </div>
              ${r.ruler?`<span class="herb-ruler-glyph" aria-hidden="true">${g(r.ruler)}</span>`:""}
            </div>
            <div class="grim-ritual-meta-row">
              ${r.catLabel?`<span class="encyc-cat-badge">${g(r.catLabel)}</span>`:""}
              <span class="oracle-keywords">${g(r.keywords)}</span>
            </div>
            <p class="reading-copy">${g(r.use)}</p>
            ${p}
          </div>
        </article>
      `:`
      <article class="trad-card encyc-card${b}">
        <div class="grim-swatch-row">
          <span class="grim-candle-swatch" style="background:${r.color}"></span>
          <h4 class="reading-card-title">${g(r.name)}</h4>
        </div>
        <div class="grim-ritual-meta-row">
          ${r.catLabel?`<span class="encyc-cat-badge">${g(r.catLabel)}</span>`:""}
          <span class="oracle-keywords">${g(r.keywords)}</span>
        </div>
        ${$}
        <p class="reading-copy">${g(r.use)}</p>
        ${p}
      </article>
    `}).join("")}function Gt(a,c=!1){if(!a||!a.history)return"";const i=Array.isArray(a.branches)?a.branches:[],s=Array.isArray(a.studySteps)?a.studySteps:[];return`
    <details class="grim-study-disclosure" style="--school-accent:${a.accent}" ${c?"open":""}>
      <summary><span>${g(t("grimStudyMoreSummary"))}</span></summary>
      <div class="grim-study-body">
        <div>
          <span class="trad-sub">${g(t("grimSchoolHistoryLbl"))}</span>
          <p class="reading-copy" style="margin-top:3px">${g(a.history)}</p>
        </div>
        <div>
          <span class="trad-sub">${g(t("grimSchoolCosmoLbl"))}</span>
          <p class="reading-copy" style="margin-top:3px">${g(a.cosmology)}</p>
        </div>
        ${i.length?`
          <div>
            <span class="trad-sub">${g(t("grimSchoolBranchesLbl"))}</span>
            <div class="grim-branches-row">
              ${i.map(r=>`<span>${g(r)}</span>`).join("")}
            </div>
          </div>
        `:""}
        <div>
          <span class="trad-sub">${g(t("grimSchoolFiguresLbl"))}:</span>
          <span class="reading-copy" style="font-size:12.5px"> ${g(a.keyFigures)}</span>
        </div>
        ${s.length?`
          <div>
            <span class="trad-sub">${g(t("grimSchoolPathLbl"))}</span>
            <ol class="grim-study-steps">${s.map(r=>`<li>${g(r)}</li>`).join("")}</ol>
          </div>
        `:""}
        ${a.commonMyths?`
          <div class="grim-myth-box">
            <span class="trad-sub">${g(t("grimSchoolMythLbl"))}</span>
            <p class="reading-copy" style="margin-top:3px;font-size:12.5px">${g(a.commonMyths)}</p>
          </div>
        `:""}
      </div>
    </details>
  `}function de(a,c,i,s={}){const r=["altar","kabbalah","shem_goetia","sigils","chamber","codex","rituals","schools","library"];s.initialTab&&r.includes(s.initialTab)&&(q=s.initialTab),s.initialLibCat&&_t.includes(s.initialLibCat)&&(_e=s.initialLibCat),typeof s.initialLibQuery=="string"&&(xe=s.initialLibQuery);const n=Ve(),b=Aa();(s.initialCodexSub||s.initialForgeSub||s.initialKabSub||s.initialKabMode||s.initialShemOrdinal||s.initialRitualId||s.initialSigilId)&&Ue({codexSub:s.initialCodexSub,forgeSub:s.initialForgeSub,kabSub:s.initialKabSub,kabMode:s.initialKabMode,shemOrdinal:s.initialShemOrdinal,ritualId:s.initialRitualId,sigilId:s.initialSigilId,savedSigils:b.savedSigils||[]}),q!=="chamber"&&ve();const h=b.traditionPath||"eclectic",p=ya(n),$=pt(h,n),l=fa(c,i.primaryProfile,n,h),v=c.shownParts,f=`${v.year}-${String(v.month).padStart(2,"0")}-${String(v.day).padStart(2,"0")}`,y=(b.checkins||[]).find(u=>(!u.profileId||u.profileId===i.primaryProfile?.id)&&u.dateStr===f),m=Pa(b.focus,y?.mood||"serene"),k=xa(n,h),o=gt(n),S=Array.isArray(b.customSpells)?b.customSpells:[],d=Sa(c.astronomy?.lunar?.diff_deg??90,56),L=(c.shownBodies||c.bodies||[]).find(u=>u.id==="moon"),T=He(Ct(L?.lonDeg??0),n),G=["sun","moon","mars","mercury","jupiter","venus","saturn"][new Date(Date.UTC(v.year,v.month-1,v.day)).getUTCDay()]||"sun",Q=je(n).find(u=>u.id===G)||je(n)[3],H={snapshot:c,appState:i,personal:b,activeSchool:$,allRituals:k,customSpells:S,L:n,callbacks:s,rerender:()=>de(a,c,i,{...s,initialTab:null,initialLibCat:null,initialLibQuery:null,initialHerbId:null,initialCodexSub:null,initialForgeSub:null,initialKabSub:null,initialKabMode:null,initialRitualId:null,initialSigilId:null}),switchToTab:u=>{q=u,q!=="chamber"&&ve(),de(a,c,i,{...s,initialTab:null,initialLibCat:null,initialLibQuery:null,initialHerbId:null,initialCodexSub:null,initialForgeSub:null,initialKabSub:null,initialKabMode:null,initialRitualId:null,initialSigilId:null})}},qe=`
    <div class="grim-school-strip scrollable-tabs" role="group" aria-label="${g(t("grimPathLabel"))}">
      ${p.map(u=>`
        <button
          type="button"
          class="grim-school-pill ${u.id===h?"active":""}"
          style="--pill-accent:${u.accent}"
          aria-pressed="${u.id===h}"
          data-trad-path="${u.id}"
          title="${g(u.name)}"
        >
          <span aria-hidden="true">${u.icon}</span>
          <span>${g(u.shortName)}</span>
        </button>
      `).join("")}
    </div>
  `;let _="";if(q==="kabbalah")_=ms(H);else if(q==="shem_goetia")_=fs(H);else if(q==="sigils")_=cs(H);else if(q==="chamber")_=ps(H);else if(q==="codex")_=us(H);else if(q==="altar"){const u=l.nextFestival||{icon:l.sabbat.icon,kicker:t("grimNextSabbat"),name:l.sabbat.name,sub:l.sabbat.sub,tip:l.sabbat.tip,daysAway:l.sabbat.daysAway};_=`
      <div class="occult-almanac-strip">
        <button type="button" class="occult-almanac-chip" data-jump-codex="mansions">
          <span class="trad-sub">☾ M${T.number}/28</span>
          <strong>${g(T.name)}</strong>
        </button>
        <button type="button" class="occult-almanac-chip" data-jump-codex="planets">
          <span class="trad-sub">${Q.symbol} ${g(Q.day)}</span>
          <strong>${g(Q.name)} · ${g(Q.metal)}</strong>
        </button>
        <div class="occult-almanac-actions">
          <button type="button" class="ghost-btn" data-grim-tab="sigils">✧ ${g(t("grimTabSigils"))}</button>
          <button type="button" class="ghost-btn" data-grim-tab="chamber">◎ ${g(t("grimTabChamber"))}</button>
        </div>
      </div>

      <div class="grim-school-meta-bar" style="--school-accent:${$.accent}">
        <span class="grim-ritual-trad-badge" style="--badge-accent:${$.accent}">${$.icon} ${g($.name)}</span>
        <span class="grim-school-motto-inline">${g($.motto)}</span>
      </div>

      <section class="ornate-plate grim-hero">
        <div class="grim-hero-moon">${d}</div>
        <div class="grim-hero-copy">
          <div class="reading-kicker">${g(l.heroKicker)}</div>
          <h3 class="reading-headline">${g(l.heroTitle)}</h3>
          <p class="reading-copy occult-dropcap" style="margin-top:6px">${g(l.heroVerdict)}</p>
          ${l.moonMagic.isVoidNow?`<div class="planner-voc-pill" style="margin-top:8px">☽ ${g(l.moonMagic.vocNote)}</div>`:""}
          <blockquote class="grim-affirmation">${g(l.schoolAffirmation)}</blockquote>
        </div>
      </section>

      <div class="witch-corresp-grid">
        ${l.schoolCards.map(w=>{const M=w.swatchHex?[]:ut(w.value,2,n);return M.length>0?`
              <article class="trad-card grim-corresp-card has-herb-thumb">
                <span class="trad-sub">${g(w.icon)} ${g(w.label)}</span>
                <div class="herb-corr-row">
                  <div class="herb-corr-thumbs ${M.length>1?"is-dual":""}">
                    ${M.map(P=>`
                      <button
                        type="button"
                        class="herb-corr-thumb-btn"
                        data-herb-zoom-id="${g(P.id)}"
                        data-herb-title="${g(P.name)}"
                        data-herb-latin="${g(P.latin)}"
                        data-herb-img="${g(P.imageUrl)}"
                        aria-label="${g(t("grimHerbZoomAria"))}: ${g(P.name)}"
                      >
                        <img class="herb-corr-img" src="${g(P.imageUrl)}" alt="${g(P.name)}" width="92" height="92" decoding="async" />
                      </button>
                    `).join("")}
                  </div>
                  <strong>${g(w.value)}</strong>
                </div>
              </article>
            `:`
            <article class="trad-card grim-corresp-card">
              <span class="trad-sub">${g(w.icon)} ${g(w.label)}</span>
              <div class="grim-swatch-row">
                ${w.swatchHex?`<span class="grim-candle-swatch" style="background:${w.swatchHex}"></span>`:""}
                <strong>${g(w.value)}</strong>
              </div>
            </article>
          `}).join("")}
      </div>

      <div class="dash-grid" style="margin-top:14px">
        <article class="trad-card">
          <h4 class="reading-card-title" style="color:var(--gold)">✓ ${t("grimDoHead")}</h4>
          <ul class="grim-list">${l.doList.map(w=>`<li>${g(w)}</li>`).join("")}</ul>
        </article>
        <article class="trad-card">
          <h4 class="reading-card-title">☾ ${t("grimAvoidHead")}</h4>
          <ul class="grim-list">${l.avoidList.map(w=>`<li>${g(w)}</li>`).join("")}</ul>
        </article>
      </div>

      <section class="ornate-plate grim-study-card" style="margin-top:14px;--school-accent:${$.accent}">
        ${Gt($,!1)}
      </section>

      <section class="ornate-plate sabbat-banner" style="margin-top:14px">
        <div class="sabbat-icon" aria-hidden="true">${g(u.icon)}</div>
        <div style="min-width:0;flex:1">
          <div class="trad-sub">${g(u.kicker)} · ${u.daysAway} ${t("grimDaysLeft")}</div>
          <h3 class="reading-card-title" style="color:var(--gold)">${g(u.name)}${u.sub?` — ${g(u.sub)}`:""}</h3>
          <p class="reading-copy" style="margin-top:4px">${g(u.tip)}</p>
        </div>
        <button type="button" class="ghost-btn" id="grim-open-oracle">${t("grimAskOracleBtn")}</button>
      </section>
    `}else if(q==="schools"){const u=ka(c,i.primaryProfile,n),w=p.filter(I=>I.id!=="eclectic"),M=g(t("grimCompareColSchool")),P=g(t("grimCompareColFocus")),x=g(t("grimCompareColElement")),C=g(t("grimCompareColTool")),A=g(t("grimCompareColPractice"));_=`
      <div class="trad-card" style="margin-bottom:14px">
        <div class="trad-card-head" style="gap:12px;flex-wrap:wrap">
          <p class="reading-copy" style="margin:0;flex:1;min-width:220px">${t("grimSchoolsIntro")}</p>
          ${h!=="eclectic"?`<button type="button" class="ghost-btn" data-activate-school="eclectic">✦ ${g(pt("eclectic",n).shortName)}</button>`:`<span class="grim-ideal-pill">✦ ${g(t("grimActiveSchoolBadge"))}: ${g($.shortName)}</span>`}
        </div>
      </div>

      <section class="ornate-plate" style="margin-bottom:16px">
        <div
          class="table-wrapper trad-compare-wrap"
          tabindex="0"
          role="region"
          aria-labelledby="trad-compare-caption"
        >
          <table
            class="trad-compare-table"
            style="--label-2:'${P}';--label-3:'${x}';--label-4:'${C}';--label-5:'${A}'"
          >
            <caption id="trad-compare-caption">${t("grimCompareTitle")}</caption>
            <thead>
              <tr>
                <th scope="col">${M}</th>
                <th scope="col">${P}</th>
                <th scope="col">${x}</th>
                <th scope="col">${C}</th>
                <th scope="col">${A}</th>
              </tr>
            </thead>
            <tbody>
              ${u.map(I=>{const z=ut(I.keyTool,1,n)[0]||null;return`
                  <tr class="${I.id===h?"is-active-row":""}">
                    <th scope="row" style="--row-accent:${I.accent}">
                      <span aria-hidden="true">${I.icon}</span> ${g(I.shortName)}
                    </th>
                    <td>${g(I.rulerFocus)}</td>
                    <td>${g(I.elementOrPhase)}</td>
                    <td>${z?`<span class="herb-inline-cell"><img class="herb-inline-avatar" src="${g(z.imageUrl)}" alt="" width="52" height="52" loading="lazy" decoding="async" aria-hidden="true" /><span>${g(I.keyTool)}</span></span>`:g(I.keyTool)}</td>
                    <td>${g(I.dailyPractice)}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <div class="trad-schools-grid">
        ${w.map(I=>{const z=I.id===h;return`
            <article class="trad-card school-card ${z?"is-active":""}" style="--school-accent:${I.accent}">
              <div class="trad-card-head">
                <div>
                  <span class="trad-sub">${g(I.era)}</span>
                  <h3 class="reading-card-title">${I.icon} ${g(I.name)}</h3>
                </div>
                ${z?`<span class="grim-ideal-pill">✓ ${t("grimActiveSchoolBadge")}</span>`:""}
              </div>
              <blockquote class="grim-school-motto">${g(I.motto)}</blockquote>
              <p class="reading-copy">${g(I.summary)}</p>
              <div class="school-meta-list">
                <div><span class="trad-sub">${t("grimSchoolTextsLbl")}:</span> <span>${g(I.texts)}</span></div>
                <div>
                  <span class="trad-sub">${t("grimSchoolPillarsLbl")}:</span>
                  <ul class="grim-list" style="margin-top:4px">${I.pillars.map(oe=>`<li>${g(oe)}</li>`).join("")}</ul>
                </div>
                <div><span class="trad-sub">${t("grimSchoolToolsLbl")}:</span> <span>${g(I.tools)}</span></div>
                <div><span class="trad-sub">${t("grimSchoolEthicLbl")}:</span> <span>${g(I.ethic)}</span></div>
              </div>
              <div style="margin-top:8px">
                ${Gt(I,!1)}
              </div>
              <div class="view-actions-inline" style="margin-top:auto;padding-top:8px">
                <button type="button" class="${z?"ghost-btn":"primary-btn"}" data-activate-school="${I.id}" ${z?"disabled":""}>
                  ${z?`✓ ${t("grimActiveSchoolBadge")}`:`${I.icon} ${t("grimActivateSchoolBtn")}`}
                </button>
                ${I.id==="kabbalah"?`<button type="button" class="ghost-btn" data-open-kab-studio="1">✡ ${g(t("kabOpenStudioBtn"))}</button>`:""}
              </div>
            </article>
          `}).join("")}
      </div>
    `}else if(q==="rituals"){const u=k.filter(x=>Me==="all"||x.category===Me),w=S.filter(x=>{const C=Me==="all"||x.category===Me,A=h==="eclectic"||!x.tradition||x.tradition==="eclectic"||x.tradition===h;return C&&A}),M=g(t("grimHerbZoomAria")),P=x=>!Array.isArray(x)||!x.length?"":`
        <div class="ritual-herb-strip">
          ${x.map(C=>`
            <button
              type="button"
              class="ritual-herb-chip"
              data-herb-zoom-id="${g(C.id)}"
              data-herb-title="${g(C.name)}"
              data-herb-latin="${g(C.latin)}"
              data-herb-img="${g(C.imageUrl)}"
              aria-label="${M}: ${g(C.name)}"
            >
              <img class="ritual-herb-img" src="${g(C.imageUrl)}" alt="${g(C.name)}" width="96" height="72" loading="lazy" decoding="async" />
              <span class="ritual-herb-meta">
                <strong>${g(C.name)}</strong>
                <em>${g(C.latin)}</em>
              </span>
            </button>
          `).join("")}
        </div>
      `;_=`
      <div class="filter-pills">
        <span class="grim-ideal-pill" aria-live="polite">${k.length} ${t("grimPracticesCount")} · ${$.icon} ${g($.shortName)}</span>
        ${Nt.map(x=>`
          <button type="button" class="ghost-btn ${Me===x?"active":""}" data-ritual-cat="${x}">${t(`grimCat_${x}`)}</button>
        `).join("")}
      </div>

      <details class="ornate-plate grim-new-spell" style="margin:14px 0">
        <summary>✎ ${t("grimAddSpellSummary")}</summary>
        <form id="grim-spell-form" class="dialog-grid" style="margin-top:12px">
          <label class="field span-2">
            <span>${t("grimSpellTitleLbl")}</span>
            <input type="text" id="gs-title" maxlength="80" required placeholder="${t("grimSpellTitlePh")}" />
          </label>
          <label class="field">
            <span>${t("grimRitualTradLbl")}</span>
            <select id="gs-tradition">
              ${p.map(x=>`<option value="${x.id}" ${x.id===h?"selected":""}>${x.icon} ${g(x.shortName)}</option>`).join("")}
            </select>
          </label>
          <label class="field">
            <span>${t("grimSpellCatLbl")}</span>
            <select id="gs-cat">
              ${Nt.filter(x=>x!=="all").map(x=>`<option value="${x}">${t(`grimCat_${x}`)}</option>`).join("")}
            </select>
          </label>
          <label class="field span-2">
            <span>${t("grimSpellMoonLbl")}</span>
            <select id="gs-moon">
              <option value="any">${t("grimMoon_any")}</option>
              <option value="new">${t("grimMoon_new")}</option>
              <option value="waxing">${t("grimMoon_waxing")}</option>
              <option value="full">${t("grimMoon_full")}</option>
              <option value="waning">${t("grimMoon_waning")}</option>
            </select>
          </label>
          <label class="field span-2">
            <span>${t("grimSpellIngLbl")}</span>
            <input type="text" id="gs-ing" maxlength="240" placeholder="${t("grimSpellIngPh")}" />
          </label>
          <label class="field span-2">
            <span>${t("grimSpellStepsLbl")}</span>
            <textarea id="gs-steps" rows="3" maxlength="600" placeholder="${t("grimSpellStepsPh")}" required></textarea>
          </label>
          <label class="field span-2">
            <span>${t("grimSpellAffLbl")}</span>
            <input type="text" id="gs-aff" maxlength="180" placeholder="${t("grimSpellAffPh")}" />
          </label>
          <div class="span-2" style="display:flex;justify-content:flex-end">
            <button type="submit" class="primary-btn">${t("grimSaveSpellBtn")}</button>
          </div>
        </form>
      </details>

      ${w.length?`
        <div class="sacred-divider">◇ ${t("grimMySpellsHead")} ◇</div>
        <div class="dash-grid" style="margin-bottom:16px">
          ${w.map(x=>{const C=pt(x.tradition||"eclectic",n),A=ut(`${x.title} ${x.ingredients}`,2,n);return`
              <article class="trad-card ritual-card is-custom" style="--ritual-hex:${C.accent}">
                <div class="trad-card-head">
                  <div>
                    <span class="grim-ritual-trad-badge" style="--badge-accent:${C.accent}">${C.icon} ${g(C.shortName)}</span>
                    <span class="trad-sub" style="margin-left:6px">${t(`grimCat_${x.category}`)} · ${t(`grimMoon_${x.moonPhase}`)}</span>
                    <h4 class="reading-card-title" style="color:var(--gold);margin-top:4px">${g(x.title)}</h4>
                  </div>
                  <button type="button" class="ghost-btn danger-btn" data-del-spell="${x.id}" aria-label="${t("delete")}">✕</button>
                </div>
                ${P(A)}
                ${x.ingredients?`<p class="trad-sub">✦ ${g(x.ingredients)}</p>`:""}
                <p class="reading-copy" style="white-space:pre-wrap">${g(x.steps)}</p>
                ${x.affirmation?`<p class="grim-ritual-aff">${g(x.affirmation)}</p>`:""}
                <div class="view-actions-inline" style="margin-top:8px">
                  <button type="button" class="primary-btn" data-ritual-chamber="${g(x.id)}">◎ ${g(t("grimPracticeBtn"))}</button>
                </div>
              </article>
            `}).join("")}
        </div>
      `:""}

      <div class="dash-grid">
        ${u.map((x,C)=>{const A=x.moonMatch==="any"||x.moonMatch===l.phaseKey||x.category===m,I=C>=6?" mwg-deferred-card":"";return`
            <article class="trad-card ritual-card ${A?"is-ideal":""}${I}" style="--ritual-hex:${x.candleHex}">
              <div class="trad-card-head">
                <div>
                  <div class="grim-ritual-meta-row">
                    <span class="grim-ritual-trad-badge" style="--badge-accent:${x.traditionAccent}">${x.traditionIcon} ${g(x.traditionName)}</span>
                    <span class="trad-sub">${t(`grimCat_${x.category}`)} · ${g(x.duration)}</span>
                  </div>
                  <h4 class="reading-card-title" style="margin-top:4px">${g(x.title)}</h4>
                </div>
                ${A?`<span class="grim-ideal-pill">✦ ${t("grimIdealToday")}</span>`:""}
              </div>
              ${P(x.herbs)}
              <div class="witch-meta-pills">
                ${x.ingredients.map(z=>`<span>${g(z)}</span>`).join("")}
              </div>
              <ol class="grim-steps">${x.steps.map(z=>`<li>${g(z)}</li>`).join("")}</ol>
              <p class="grim-ritual-aff">${g(x.affirmation)}</p>
              <div class="view-actions-inline" style="margin-top:8px">
                <button type="button" class="primary-btn" data-ritual-chamber="${g(x.id)}">◎ ${g(t("grimPracticeBtn"))}</button>
                <button type="button" class="ghost-btn" data-ritual-journal="${x.id}">${t("grimToJournalBtn")}</button>
                <button type="button" class="ghost-btn" data-ritual-planner="${x.id}">${t("grimToPlannerBtn")}</button>
                <button type="button" class="ghost-btn" data-ritual-sanctuary="${x.category}">♪ ${t("vSanctuary")}</button>
              </div>
            </article>
          `}).join("")}
      </div>
    `}else{const u=Dt(o,_e),w=It(u,xe).length;_=`
      <div class="filter-pills">
        <input type="search" id="grim-lib-search" class="compact-input" placeholder="${t("grimSearchPh")}" value="${g(xe)}" />
        <span class="grim-ideal-pill" id="grim-lib-count" aria-live="polite">${w} ${t("grimEntriesCount")}</span>
        ${_t.map(M=>`
          <button type="button" class="ghost-btn ${_e===M?"active":""}" data-lib-cat="${M}">${t(`grimLib_${M}`)}</button>
        `).join("")}
      </div>
      <div class="encyclopedia-grid" id="grim-encyc-grid" style="margin-top:14px">
        ${Rt(u,xe)}
      </div>
    `}if(a.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${t("grimTitle")}</h2>
        <p>${t("grimSub")}</p>
      </div>
      <div class="view-actions-inline">
        <button type="button" class="primary-btn" id="grim-download-btn">⬇ ${t("grimDownloadBtn")}</button>
        <button type="button" class="ghost-btn" id="grim-open-journal">✎ ${t("vJournal")}</button>
      </div>
    </div>

    ${qe}

    <div class="editorial-tabs grim-editorial-tabs scrollable-tabs" role="tablist" aria-label="${t("vGrimoire")}">
      <button type="button" role="tab" aria-selected="${q==="altar"}" class="editorial-tab ${q==="altar"?"active":""}" data-grim-tab="altar">☾ ${t("grimTabAltar")}</button>
      <button type="button" role="tab" aria-selected="${q==="kabbalah"}" class="editorial-tab ${q==="kabbalah"?"active":""}" data-grim-tab="kabbalah">✡ ${t("grimTabKabbalah")}</button>
      <button type="button" role="tab" aria-selected="${q==="shem_goetia"}" class="editorial-tab ${q==="shem_goetia"?"active":""}" data-grim-tab="shem_goetia">☥ ${t("grimTabShemGoetia")}</button>
      <button type="button" role="tab" aria-selected="${q==="sigils"}" class="editorial-tab ${q==="sigils"?"active":""}" data-grim-tab="sigils">✧ ${t("grimTabSigils")}</button>
      <button type="button" role="tab" aria-selected="${q==="chamber"}" class="editorial-tab ${q==="chamber"?"active":""}" data-grim-tab="chamber">◎ ${t("grimTabChamber")}</button>
      <button type="button" role="tab" aria-selected="${q==="codex"}" class="editorial-tab ${q==="codex"?"active":""}" data-grim-tab="codex">❖ ${t("grimTabCodex")}</button>
      <button type="button" role="tab" aria-selected="${q==="rituals"}" class="editorial-tab ${q==="rituals"?"active":""}" data-grim-tab="rituals">✦ ${t("grimTabRituals")}</button>
      <button type="button" role="tab" aria-selected="${q==="schools"}" class="editorial-tab ${q==="schools"?"active":""}" data-grim-tab="schools">◈ ${t("grimTabSchools")}</button>
      <button type="button" role="tab" aria-selected="${q==="library"}" class="editorial-tab ${q==="library"?"active":""}" data-grim-tab="library">✿ ${t("grimTabLibrary")}</button>
    </div>

    ${_}
  `,a.dataset.herbZoomBound||(a.dataset.herbZoomBound="1",a.addEventListener("click",u=>{const w=u.target.closest?.("[data-herb-img]");if(!w||!a.contains(w))return;const M=Ve(),P=w.dataset.herbZoomId||"",x=w.dataset.crystalZoomId||"",C=P?At(P):null,A=C?Pt(C,M):null;let I=w.dataset.herbKw||"",z=w.dataset.herbUse||"",oe="",ce="",ie="",lt="";if(P){const D=(gt(M).herbs||[]).find(Mt=>Mt.herbId===P);D&&(I=I||D.keywords||"",z=z||D.use||"",oe=D.detail||"",ce=D.question||"",ie=D.source||"",lt=D.safety||"")}let ot=w.dataset.herbLatin||A?.latin||"";if(x){const ct=ge(x),D=ct?De(ct,M):null,ye=(gt(M).crystals||[]).find(dt=>dt.crystalId===x);if(ye&&(I=I||ye.keywords||"",z=z||ye.use||"",oe=ye.detail||"",ce=ye.question||"",ie=ye.source||"",lt=ye.safety||""),D){const dt={sun:"☉",moon:"☽",mercury:"☿",venus:"♀",mars:"♂",jupiter:"♃",saturn:"♄",uranus:"♅",neptune:"♆",pluto:"♇"},ua=D.ruler?`${dt[D.ruler]||""} ${La(D.ruler)}`.trim():"";ot=[ot||D.formula,ua].filter(Boolean).join(" · ")}}Bt({imageUrl:w.dataset.herbImg||A?.imageUrl||"",title:w.dataset.herbTitle||A?.name||"",latin:ot,keywords:I,use:z,detail:oe,question:ce,source:ie,safety:lt})})),a.querySelector("#grim-download-btn")?.addEventListener("click",()=>{s.onDownloadGrimoire?.()}),a.querySelector("#grim-open-journal")?.addEventListener("click",()=>{s.onOpenJournal?.()}),a.querySelector("#grim-open-oracle")?.addEventListener("click",()=>{s.onOpenOracle?.()}),a.querySelectorAll("[data-trad-path]").forEach(u=>{u.addEventListener("click",()=>{const w=u.dataset.tradPath||"eclectic";jt(w),s.onTraditionChanged?.(w),u.scrollIntoView({block:"nearest",inline:"nearest"}),de(a,c,i,s)})}),a.querySelectorAll("[data-activate-school]").forEach(u=>{u.addEventListener("click",()=>{const w=u.dataset.activateSchool||"eclectic";jt(w),s.onTraditionChanged?.(w),q="altar",de(a,c,i,s)})}),a.querySelectorAll("[data-grim-tab]").forEach(u=>{u.addEventListener("click",()=>{q=u.dataset.grimTab||"altar",q!=="chamber"&&ve(),u.scrollIntoView({block:"nearest",inline:"nearest"}),H.rerender()})}),a.querySelectorAll("[data-jump-codex]").forEach(u=>{u.addEventListener("click",()=>{Ue({codexSub:u.dataset.jumpCodex}),H.switchToTab("codex")})}),a.querySelectorAll("[data-ritual-chamber]").forEach(u=>{u.addEventListener("click",()=>{Ue({ritualId:u.dataset.ritualChamber}),H.switchToTab("chamber")})}),a.querySelectorAll("[data-open-kab-studio]").forEach(u=>{u.addEventListener("click",()=>{Ue({kabSub:"tree",kabMode:"luminous"}),H.switchToTab("kabbalah")})}),q==="kabbalah"?$s(a,H):q==="shem_goetia"?xs(a,H):q==="sigils"?ds(a,H):q==="chamber"?gs(a,H):q==="codex"&&bs(a,H),a.querySelectorAll("[data-ritual-cat]").forEach(u=>{u.addEventListener("click",()=>{Me=u.dataset.ritualCat||"all",de(a,c,i,s)})}),a.querySelector("#grim-spell-form")?.addEventListener("submit",u=>{u.preventDefault(),za({title:a.querySelector("#gs-title")?.value,tradition:a.querySelector("#gs-tradition")?.value,category:a.querySelector("#gs-cat")?.value,moonPhase:a.querySelector("#gs-moon")?.value,ingredients:a.querySelector("#gs-ing")?.value,steps:a.querySelector("#gs-steps")?.value,affirmation:a.querySelector("#gs-aff")?.value}),F(t("grimSpellSavedToast")),de(a,c,i,s)}),a.querySelectorAll("[data-del-spell]").forEach(u=>{u.addEventListener("click",()=>{ja(u.dataset.delSpell),F(t("journalDeleted")),de(a,c,i,s)})}),a.querySelectorAll("[data-ritual-journal]").forEach(u=>{u.addEventListener("click",()=>{const w=k.find(M=>M.id===u.dataset.ritualJournal);w&&s.onSaveToJournal?.({title:`${w.traditionIcon} ${w.title}`,tag:"Hechizo",body:[`${w.traditionName} · ✦ ${w.ingredients.join(" · ")}`,w.steps.map((M,P)=>`${P+1}. ${M}`).join(`
`),w.affirmation].join(`

`)})})}),a.querySelectorAll("[data-ritual-planner]").forEach(u=>{u.addEventListener("click",()=>{const w=k.find(M=>M.id===u.dataset.ritualPlanner);w&&s.onAddToPlanner?.(w.title,w.category)})}),a.querySelectorAll("[data-ritual-sanctuary]").forEach(u=>{u.addEventListener("click",()=>{const w=u.dataset.ritualSanctuary,M={love:"venus",abundance:"jupiter",protection:"saturn",calm:"moon",moon:"moon"};s.onOpenSanctuaryWithPlanet?.(M[w]||"moon")})}),a.querySelectorAll("[data-lib-cat]").forEach(u=>{u.addEventListener("click",()=>{_e=u.dataset.libCat||"all",de(a,c,i,s)})}),a.querySelector("#grim-lib-search")?.addEventListener("input",u=>{xe=u.target.value;const w=Dt(o,_e),M=a.querySelector("#grim-encyc-grid");M&&(M.innerHTML=Rt(w,xe));const P=a.querySelector("#grim-lib-count");P&&(P.textContent=`${It(w,xe).length} ${t("grimEntriesCount")}`)}),s.initialHerbId){const u=(o.herbs||[]).find(M=>M.herbId===s.initialHerbId),w=u?null:Pt(At(s.initialHerbId),n);(u||w)&&Bt({imageUrl:u?.imageUrl||w?.imageUrl||"",title:u?.name||w?.name||"",latin:u?.latin||w?.latin||"",keywords:u?.keywords||"",use:u?.use||"",detail:u?.detail||"",question:u?.question||"",source:u?.source||"",safety:u?.safety||""})}}export{Es as cleanupGrimoireView,de as renderGrimoireView};
