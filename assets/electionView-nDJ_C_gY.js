import{g as pe,f as xe,j as Pe,I as mn,t as le,Q as Ee,B as hn,a as Ze,k as Me,n as k,u as gn,T as fn,U as Je,V as We,W as yn,X as $n,Y as en,_ as bn,h as vn,i as ce,A as g,$ as Sn}from"./grimoire-lore-Pr7jbL18.js";import{e as Ie,E as fe}from"./talismanEngine-D6VhXHOj.js";import{s as xn}from"./remindersBridge-B48ugqvV.js";import{s as Mn}from"./index-DRoE0AvV.js";import"./occultCraft-jkG24hdO.js";import"./synastry-pro-BoB6na4D.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";const Ln=["launch","love","money","ritual","communication","release"],se=new Map,Tn=32,ye=new Map,$e=[],be=new Map,wn=[1,3,5,7,9,12];function Oe(n,o){const a=Pe(n,o);return`${String(a.hour).padStart(2,"0")}:${String(a.minute).padStart(2,"0")}`}function Ge(n,o,a,i,s,d){const b=`${n}-${o}-${a}|${i.toFixed(2)}|${s.toFixed(2)}|${d}`;let u=ye.get(b);return u||(u=$n(n,o,a,i,s,d),ye.size>160&&ye.clear(),ye.set(b,u),u)}function Rn(n,o){for(const d of $e)if(n>=d.signStartJd&&n<d.ingressJd)return n>=d.voidStartJd&&n<d.ingressJd;const a=en(n,o,"es"),i=a.voidStartJd,s=a.voidEndJd??a.ingressJd;if(Number.isFinite(i)&&Number.isFinite(s)){const d={signStartJd:n-1e-4,voidStartJd:i,ingressJd:s};return $e.length>80&&$e.shift(),$e.push(d),n>=d.voidStartJd&&n<d.ingressJd}return!!a.isVoidNow}function Cn(n,o,a,i){const s=Pe(n,i),d=`${s.year}-${s.month}-${s.day}|${o.toFixed(2)}|${a.toFixed(2)}|${i}`,b=be.get(d);if(b)return b;const u=`${s.year}-${String(s.month).padStart(2,"0")}-${String(s.day).padStart(2,"0")}`,y=new Date(Date.UTC(s.year,s.month-1,s.day)).getUTCDay(),$=new Date(Date.UTC(s.year,s.month-1,s.day+1)),M=Ge(s.year,s.month,s.day,o,a,i),t=Ge($.getUTCFullYear(),$.getUTCMonth()+1,$.getUTCDate(),o,a,i),e=bn[y],c=Je.indexOf(e),T=Math.max(.05,M.sunsetJd-M.sunriseJd),I=Math.max(.05,t.sunriseJd-M.sunsetJd),z=T/12,_=I/12,N=[],x=xe(n,o,a,{includeDwarfs:!1,includeNodes:!1}),H=x.find(R=>R.id==="mercury"),F=x.find(R=>R.id==="venus"),l=!!H?.isRetrograde,L=!!F?.isRetrograde,f=l,v=L,q=x.filter(R=>["sun","moon","venus","jupiter","mars","mercury"].includes(R.id));for(const R of wn){const V=R<12,m=V?M.sunriseJd+R*z:M.sunsetJd+(R-12)*_,A=V?m+z:m+_,p=(m+A)*.5,D=Je[(c+R)%7],j=gn("moon",p).lonDeg,O=p-n,K=q.map(G=>{if(G.id==="moon"){const me=Math.floor(k(j)/30)%12;return{...G,lonDeg:j,signIndex:me,degInSign:k(j)-me*30}}const ie=k(G.lonDeg+(G.speedDegPerDay??0)*O),U=Math.floor(ie/30)%12;return{...G,lonDeg:ie,signIndex:U,degInSign:ie-U*30}}),h=k(fn(p).diff_deg??90),B=In(h),ee=Math.floor(k(j)/30)%12,ne=Rn(p,i);N.push({sIdx:R,planetId:D,timeRange:`${Oe(m,i)}–${Oe(A,i)}`,midJd:p,diffDeg:h,pKey:B,moonSignIdx:ee,isVoid:ne,mercRx:l,venRx:L,movers:K,partnerMovers:K.filter(G=>G.id==="moon"||G.id==="venus")})}const w={dateStr:u,dow:y,day:s.day,slots:N,hasMercRx:f,hasVenRx:v};return be.size>160&&be.clear(),be.set(d,w),w}const Ue={es:["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"],en:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],ru:["Вс","Пн","Вт","Ср","Чт","Пт","Сб"],de:["So","Mo","Di","Mi","Do","Fr","Sa"],fr:["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"],"zh-TW":["日","一","二","三","四","五","六"]},Le={launch:{primaryRulers:["sun","jupiter"],secondaryRulers:["mars","mercury"],clashRulers:[],idealPhases:["waxing_crescent","first_quarter","waxing_gibbous"],avoidPhases:["waning_crescent","last_quarter"],favorableSigns:[0,4,8,9,10,2],rxSensitive:"mercury",herbs:["bay_leaf","rosemary","cinnamon"]},love:{primaryRulers:["venus","moon"],secondaryRulers:["jupiter"],clashRulers:["saturn","mars"],idealPhases:["waxing_crescent","waxing_gibbous","full_moon"],avoidPhases:["waning_crescent"],favorableSigns:[1,6,3,11,4],rxSensitive:"venus",herbs:["rose","lavender","chamomile"]},money:{primaryRulers:["jupiter","venus"],secondaryRulers:["sun","mercury"],clashRulers:[],idealPhases:["waxing_crescent","first_quarter","waxing_gibbous","full_moon"],avoidPhases:["waning_crescent"],favorableSigns:[1,5,9,4,8],rxSensitive:"venus",herbs:["cinnamon","bay_leaf","mint"]},ritual:{primaryRulers:["moon","jupiter"],secondaryRulers:["saturn","sun"],clashRulers:[],idealPhases:["new_moon","full_moon","waxing_gibbous","waning_gibbous"],avoidPhases:[],favorableSigns:[3,7,11,8,10],rxSensitive:null,herbs:["mugwort_sage","frankincense_myrrh","palo_santo"]},communication:{primaryRulers:["mercury","venus"],secondaryRulers:["jupiter","sun"],clashRulers:["saturn"],idealPhases:["waxing_crescent","first_quarter","waxing_gibbous"],avoidPhases:["waning_crescent"],favorableSigns:[2,6,10,0,4,5],rxSensitive:"mercury",herbs:["mint","lavender","rosemary"]},release:{primaryRulers:["saturn","moon"],secondaryRulers:["mars"],clashRulers:[],idealPhases:["last_quarter","waning_gibbous","waning_crescent"],avoidPhases:["waxing_crescent","first_quarter"],favorableSigns:[7,11,3,5,9],rxSensitive:null,herbs:["rue","sea_salt","lavender"]}},_n={sun:"chamomile",moon:"lavender",mercury:"mint",venus:"rose",mars:"rosemary",jupiter:"bay_leaf",saturn:"rue"},Qe={es:{phaseIdeal:"Fase lunar ideal: {phase}.",phaseOppose:"Fase lunar menos favorable ({phase}).",vocClear:"Luna activa sin vacío de curso.",vocBad:"Luna Vacía de Curso: mejor revisar que sellar acuerdos.",rulerPrime:"Hora planetaria regente de {planet} (máxima afinidad).",rulerSec:"Hora de {planet} favorable para avanzar con orden.",rulerClash:"Hora de {planet}: conviene suavizar expectativas o esperar.",signGood:"Luna en {sign}, signo afín a tu propósito.",natalSoft:"Tránsito armónico: {a} {sym} {b} natal ({orb}°).",natalHard:"Tensión astral: {a} {sym} {b} natal ({orb}°); pide calma.",partnerSync:"Resonancia compartida con {name} ({sym} {orb}°).",mercRx:"Mercurio retrógrado: revisa detalles, contratos y mensajes antes de confirmar.",venusRx:"Venus retrógrada: prioriza cierres claros y cuidado en gastos o promesas afectivas.",sumPrime:"Ventana óptima para {intent} bajo la hora de {planet} y Luna en {sign}.",sumSolid:"Momento equilibrado con Luna en {sign} y apoyo de {planet}.",sumCaution:"Franja de cautela: {reason}",intentLbl:{launch:"lanzar o firmar",love:"el amor o una cita",money:"dinero y acuerdos",ritual:"ritual y magia",communication:"comunicar o viajar",release:"limpiar y soltar"}},en:{phaseIdeal:"Ideal lunar phase: {phase}.",phaseOppose:"Less supportive phase ({phase}).",vocClear:"Active Moon with no Void-of-Course pause.",vocBad:"Void-of-Course Moon: favor review over sealing new deals.",rulerPrime:"Prime planetary hour ruled by {planet}.",rulerSec:"Supportive {planet} hour for steady progress.",rulerClash:"{planet} hour asks for patience and softer pacing.",signGood:"Moon in {sign}, well matched to your intention.",natalSoft:"Supportive transit: {a} {sym} natal {b} ({orb}°).",natalHard:"Tense transit: {a} {sym} natal {b} ({orb}°); keep calm.",partnerSync:"Shared harmony with {name} ({sym} {orb}°).",mercRx:"Mercury retrograde: double-check details, drafts, and schedules before signing.",venusRx:"Venus retrograde: take extra care with big spending and relationship vows.",sumPrime:"Prime window for {intent} under {planet} hour and Moon in {sign}.",sumSolid:"Balanced window with Moon in {sign} and support from {planet}.",sumCaution:"Caution slot: {reason}",intentLbl:{launch:"launching or signing",love:"love or a date",money:"money and deals",ritual:"ritual and practice",communication:"talks or travel",release:"clearing and release"}},ru:{phaseIdeal:"Идеальная фаза Луны: {phase}.",phaseOppose:"Менее подходящая фаза ({phase}).",vocClear:"Активная Луна без холостого хода.",vocBad:"Луна без курса: лучше доработать детали, чем подписывать новое.",rulerPrime:"Главный планетарный час {planet} для вашей цели.",rulerSec:"Благоприятный час {planet} для спокойного шага.",rulerClash:"Час {planet}: действуйте мягче или подождите.",signGood:"Луна в знаке {sign}, созвучном намерению.",natalSoft:"Гармоничный транзит: {a} {sym} натальный {b} ({orb}°).",natalHard:"Напряжение: {a} {sym} натальный {b} ({orb}°); сохраняйте спокойствие.",partnerSync:"Общий резонанс с {name} ({sym} {orb}°).",mercRx:"Ретроградный Меркурий: перепроверяйте детали, тексты и сроки.",venusRx:"Ретроградная Венера: бережнее с крупными тратами и обещаниями.",sumPrime:"Лучшее окно для цели ({intent}) в час {planet}, Луна в {sign}.",sumSolid:"Ровный момент с Луной в {sign} и поддержкой {planet}.",sumCaution:"Осторожное окно: {reason}",intentLbl:{launch:"запуска и подписей",love:"любви и встречи",money:"денег и сделок",ritual:"ритуала и магии",communication:"общения и поездок",release:"очищения"}},de:{phaseIdeal:"Ideale Mondphase: {phase}.",phaseOppose:"Weniger passende Phase ({phase}).",vocClear:"Aktiver Mond ohne Leerlauf.",vocBad:"Mond im Leerlauf: lieber prüfen als neu besiegeln.",rulerPrime:"Stärkste Planetenstunde unter {planet}.",rulerSec:"Günstige {planet}-Stunde für ruhigen Fortschritt.",rulerClash:"{planet}-Stunde: langsamer vorgehen oder abwarten.",signGood:"Mond in {sign} passt sehr gut zu deiner Absicht.",natalSoft:"Guter Transit: {a} {sym} Geburts-{b} ({orb}°).",natalHard:"Spannung: {a} {sym} Geburts-{b} ({orb}°); ruhig bleiben.",partnerSync:"Gemeinsamer Einklang mit {name} ({sym} {orb}°).",mercRx:"Merkur rückläufig: Verträge, Termine und Nachrichten doppelt prüfen.",venusRx:"Venus rückläufig: besonnen bei größeren Ausgaben und Versprechen.",sumPrime:"Top-Zeitfenster für {intent} unter {planet} und Mond in {sign}.",sumSolid:"Stimmiges Zeitfenster mit Mond in {sign} unter {planet}.",sumCaution:"Vorsichtsfenster: {reason}",intentLbl:{launch:"Start & Unterschriften",love:"Liebe & Treffen",money:"Geld & Verträge",ritual:"Ritual & Magie",communication:"Gespräche & Reisen",release:"Klärung & Loslassen"}},fr:{phaseIdeal:"Phase lunaire idéale : {phase}.",phaseOppose:"Phase moins propice ({phase}).",vocClear:"Lune active sans pause hors cours.",vocBad:"Lune vide de cours : mieux vaut relire que sceller un accord.",rulerPrime:"Heure planétaire maîtresse de {planet}.",rulerSec:"Heure favorable de {planet} pour avancer sereinement.",rulerClash:"Heure de {planet} : douceur ou attente conseillée.",signGood:"Lune en {sign}, signe accordé à votre intention.",natalSoft:"Transit porteur : {a} {sym} {b} natal ({orb}°).",natalHard:"Tension : {a} {sym} {b} natal ({orb}°) ; gardez le calme.",partnerSync:"Résonance partagée avec {name} ({sym} {orb}°).",mercRx:"Mercure rétrograde : vérifiez détails, messages et contrats avant signature.",venusRx:"Vénus rétrograde : prudence sur les dépenses importantes et promesses affectives.",sumPrime:"Fenêtre idéale pour {intent} sous {planet}, Lune en {sign}.",sumSolid:"Moment équilibré avec la Lune en {sign} et le soutien de {planet}.",sumCaution:"Créneau de prudence : {reason}",intentLbl:{launch:"lancer ou signer",love:"l’amour ou un rendez-vous",money:"l’argent et les accords",ritual:"rituel et magie",communication:"échanger ou voyager",release:"purifier et lâcher"}},"zh-TW":{phaseIdeal:"理想月相：{phase}。",phaseOppose:"月相助力較弱（{phase}）。",vocClear:"月亮運行活躍，未處於空亡狀態。",vocBad:"月亮空亡：適合檢視修訂，不宜拍板新約。",rulerPrime:"{planet}主星行星時，契合度極高。",rulerSec:"{planet}行星時助力平穩，利於按部就班推進。",rulerClash:"{planet}行星時：建議放緩期待或稍作等待。",signGood:"月亮位於{sign}，與你的意圖相得益彰。",natalSoft:"和諧行運：{a} {sym} 本命{b}（容許度 {orb}°）。",natalHard:"張力行運：{a} {sym} 本命{b}（容許度 {orb}°），宜保持沉著。",partnerSync:"與{name}形成共鳴（{sym} {orb}°）。",mercRx:"水星逆行：簽約與發送訊息前請再三核對細節與時程。",venusRx:"金星逆行：大額支出與情感承諾宜審慎處理。",sumPrime:"{intent}之絕佳時窗：{planet}行星時，月入{sign}。",sumSolid:"月入{sign}並得{planet}相助，氣場平穩和諧。",sumCaution:"審慎時段：{reason}",intentLbl:{launch:"啟動或簽署",love:"愛情與約會",money:"財務與協議",ritual:"儀式與修習",communication:"溝通或遠行",release:"淨化與釋放"}}};function J(n,o){return String(n||"").replace(/\{(\w+)\}/g,(a,i)=>o[i]!=null?String(o[i]):"")}const Nn={new_moon:"new",waxing_crescent:"waxingCres",first_quarter:"firstQuarter",waxing_gibbous:"waxingGib",full_moon:"full",waning_gibbous:"waningGib",last_quarter:"lastQuarter",waning_crescent:"balsamic"};function In(n){const o=k(n);return o<22||o>=338?"new_moon":o<68?"waxing_crescent":o<112?"first_quarter":o<158?"waxing_gibbous":o<202?"full_moon":o<248?"waning_gibbous":o<292?"last_quarter":"waning_crescent"}function Dn(n,o,a){const i=Le[n]||Le.launch,s=_n[o]||i.herbs[0]||"bay_leaf",b=Math.max(0,["sun","moon","mercury","venus","mars","jupiter","saturn"].indexOf(o)),u=i.herbs[b%i.herbs.length]||s,y=We(u)||We(s);return y?yn(y,a):null}function kn(n,o,a={}){const i=Qe[a.lang||pe()]?a.lang||pe():"es",s=Qe[i],d=Le[a.intention]?a.intention:"launch",b=Le[d],u=Math.max(7,Math.min(30,Math.round(Number(a.horizonDays)||14))),y=a.secondaryProfile||null,$=!!(a.includePartner&&y&&y.id!==o?.id),M=o||{id:"default",lat:0,lon:0,tzOffset:0,jd:n},t=Number(M.tzOffset)||0,e=Number(M.lat)||0,c=Number(M.lon)||0,T=`${Math.floor(n*4)}|${M.id}|${Number(M.jd).toFixed(2)}|${d}|${u}|${$?y.id:"solo"}|${i}`;if(se.has(T))return se.get(T);const I=xe(M.jd,e,c,{includeDwarfs:!1,includeNodes:!1}).filter(m=>["sun","moon","mercury","venus","mars","jupiter","saturn"].includes(m.id)),z=$?xe(y.jd,y.lat??e,y.lon??c,{includeDwarfs:!1,includeNodes:!1}).filter(m=>["sun","moon","venus","jupiter"].includes(m.id)):[],_=Pe(n,t),N=mn(_.year,_.month,_.day,12,0,t),x=[],H=[];let F=!1,l=!1;for(let m=0;m<u;m++){const A=N+m,p=Cn(A,e,c,t),{dateStr:D,dow:j,day:O}=p;p.hasMercRx&&(F=!0),p.hasVenRx&&(l=!0);const K=(Ue[i]||Ue.es)[j],h=`${K} ${O}`;let B=0,ee=A,ne=0;for(const G of p.slots){const{sIdx:ie,planetId:U,timeRange:me,midJd:qe,diffDeg:te,pKey:Te,moonSignIdx:we,isVoid:he,mercRx:tn,venRx:an,movers:ze,partnerMovers:sn}=G,Fe=Ee[U]||Ee.moon,ae=le(U,Fe.name,i),on=Fe.symbol,Re=hn(Nn[Te]||"new",i),ge=Ze(we,i);he&&(ne+=1);let C=44;const E=[],Ce=[];b.idealPhases.includes(Te)?(C+=10,E.push(J(s.phaseIdeal,{phase:Re}))):b.avoidPhases.includes(Te)?(C-=9,E.push(J(s.phaseOppose,{phase:Re}))):C+=1,he?(C-=22,E.push(s.vocBad)):(C+=6,E.push(s.vocClear)),b.primaryRulers.includes(U)?(C+=12,E.push(J(s.rulerPrime,{planet:ae}))):b.secondaryRulers.includes(U)?(C+=6,E.push(J(s.rulerSec,{planet:ae}))):b.clashRulers.includes(U)&&(C-=8,E.push(J(s.rulerClash,{planet:ae}))),b.favorableSigns.includes(we)&&(C+=7,E.push(J(s.signGood,{sign:ge})));const rn=Me(ze,I,{includeMinor:!1,orbScale:.72}).filter(S=>S.orb<=5).sort((S,Q)=>S.orb-Q.orb);let _e=0,Ne=0,Ve=!1,je=!1;for(const S of rn)if(S.soft&&_e<17){const Q=Math.max(1,Math.round(9*(1-S.orb/6))),Y=Math.min(Q,17-_e);_e+=Y,C+=Y,Ve||(Ve=!0,E.push(J(s.natalSoft,{a:le(S.a,S.aName,i),sym:S.symbol,b:le(S.b,S.bName,i),orb:S.orb.toFixed(1)})))}else if(!S.soft&&Ne<16&&(S.id==="square"||S.id==="opposition")&&["mars","saturn","sun","moon"].includes(S.a)){const Q=Math.max(1,Math.round(8*(1-S.orb/6))),Y=Math.min(Q,16-Ne);Ne+=Y,C-=Y,je||(je=!0,E.push(J(s.natalHard,{a:le(S.a,S.aName,i),sym:S.symbol,b:le(S.b,S.bName,i),orb:S.orb.toFixed(1)})))}if($&&z.length){const S=Me(sn,z,{includeMinor:!1,orbScale:.68}).filter(Q=>Q.soft&&Q.orb<=5).sort((Q,Y)=>Q.orb-Y.orb)[0];S&&(C+=Math.max(1,Math.round(7*(1-S.orb/6))),E.push(J(s.partnerSync,{name:y.name,sym:S.symbol,orb:S.orb.toFixed(1)})))}b.rxSensitive==="mercury"&&tn?(C-=10,Ce.push(s.mercRx)):b.rxSensitive==="venus"&&an&&(C-=10,Ce.push(s.venusRx));const ln=ze.find(S=>S.id==="moon"),Be=k(ln?.lonDeg??15)%30;d==="ritual"&&(te<=15||te>=345||Math.abs(te-180)<=15)?C+=3:(d==="launch"||d==="money")&&te>15&&te<175&&Be>=5&&Be<=25&&(C+=2),C=Math.max(18,Math.min(96,Math.round(C)));const cn=Dn(d,U,i),dn=s.intentLbl[d]||d,un=he?J(s.sumCaution,{reason:s.vocBad}):C>=74?J(s.sumPrime,{intent:dn,planet:ae,sign:ge}):J(s.sumSolid,{planet:ae,sign:ge}),pn={id:`el_${D}_${ie}`,score:C,dateStr:D,weekdayLabel:K,dayLabel:h,timeRange:me,midJd:qe,planetId:U,planetSymbol:on,planetName:ae,moonSignIdx:we,moonSignName:ge,moonPhaseName:Re,moonDiffDeg:te,isVoid:he,retrogradeAlerts:Ce,herb:cn,reasons:E.slice(0,4),summary:un};x.push(pn),C>B&&(B=C,ee=qe)}H.push({dateStr:D,dayLabel:h,bestScore:B,bestJd:ee,isVoidHeavy:ne>=3})}const L=[...x].sort((m,A)=>A.score-m.score||m.midJd-A.midJd),f=[],v=new Set;for(const m of L)if(!v.has(m.dateStr)&&(v.add(m.dateStr),f.push(m),f.length>=5))break;const q=[...x].sort((m,A)=>{const p=m.isVoid?-15:0,D=A.isVoid?-15:0;return m.score+p-(A.score+D)||m.midJd-A.midJd}),w=[],R=new Set;for(const m of q)if(!R.has(m.dateStr)&&(R.add(m.dateStr),w.push(m),w.length>=3))break;const V={intention:d,horizonDays:u,includePartner:$,scannedSlots:x.length,dailyCurve:H,topWindows:f,avoidWindows:w,mercuryRxNow:F,venusRxNow:l};if(se.size>=Tn){const m=se.keys().next().value;se.delete(m)}return se.set(T,V),V}const Hn=["es","en","ru","de","fr","zh-TW"],nn=n=>Hn.includes(n||pe())?n||pe():"es",P=(n,o)=>n&&(n[o]||n.es||n.en)||"",An=n=>String(n??"").replace(/[<>&"]/g,o=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[o]);let Pn=0;const Ke=["mars","venus","mercury","moon","sun","mercury","venus","mars","jupiter","saturn","saturn","jupiter"],de={sun:"☉",moon:"☾",mercury:"☿",venus:"♀",mars:"♂",jupiter:"♃",saturn:"♄"},oe={sun:{es:"Sol",en:"Sun",ru:"Солнце",de:"Sonne",fr:"Soleil","zh-TW":"太陽"},moon:{es:"Luna",en:"Moon",ru:"Луна",de:"Mond",fr:"Lune","zh-TW":"月亮"},mercury:{es:"Mercurio",en:"Mercury",ru:"Меркурий",de:"Merkur",fr:"Mercure","zh-TW":"水星"},venus:{es:"Venus",en:"Venus",ru:"Венера",de:"Venus",fr:"Vénus","zh-TW":"金星"},mars:{es:"Marte",en:"Mars",ru:"Марс",de:"Mars",fr:"Mars","zh-TW":"火星"},jupiter:{es:"Júpiter",en:"Jupiter",ru:"Юпитер",de:"Jupiter",fr:"Jupiter","zh-TW":"木星"},saturn:{es:"Saturno",en:"Saturn",ru:"Сатурн",de:"Saturn",fr:"Saturne","zh-TW":"土星"}},He=[{id:"self",house:1,name:{es:"Identidad y rumbo",en:"Self & path",ru:"Я и путь",de:"Selbst & Weg",fr:"Soi & cap","zh-TW":"自我與方向"}},{id:"money",house:2,name:{es:"Dinero y recursos",en:"Money & assets",ru:"Деньги и ресурсы",de:"Geld & Mittel",fr:"Finances & biens","zh-TW":"財運與資源"}},{id:"messages",house:3,name:{es:"Noticias y contratos",en:"News & siblings",ru:"Вести и бумаги",de:"Nachrichten",fr:"Nouvelles & écrits","zh-TW":"消息與文書"}},{id:"home",house:4,name:{es:"Hogar y raíces",en:"Home & property",ru:"Дом и корни",de:"Heim & Grund",fr:"Foyer & terre","zh-TW":"家宅與根基"}},{id:"love_joy",house:5,name:{es:"Romance y creación",en:"Romance & craft",ru:"Роман и творчество",de:"Liebe & Kunst",fr:"Romance & art","zh-TW":"戀情與創作"}},{id:"health_work",house:6,name:{es:"Salud y rutina",en:"Health & service",ru:"Здоровье и быт",de:"Gesundheit",fr:"Santé & routine","zh-TW":"健康與日常"}},{id:"partner",house:7,name:{es:"Pareja o socio",en:"Partner / union",ru:"Партнёр / союз",de:"Partner / Bund",fr:"Partenaire / union","zh-TW":"伴侶與合夥"}},{id:"shared",house:8,name:{es:"Recursos compartidos",en:"Shared funds",ru:"Общие дела",de:"Geteilte Mittel",fr:"Fonds partagés","zh-TW":"共享財與轉化"}},{id:"travel",house:9,name:{es:"Viajes y estudios",en:"Travel & study",ru:"Путь и учёба",de:"Reisen & Lehre",fr:"Voyage & étude","zh-TW":"遠行與高學"}},{id:"career",house:10,name:{es:"Carrera y éxito",en:"Career & honor",ru:"Карьера и честь",de:"Beruf & Ruf",fr:"Carrière & honneur","zh-TW":"事業與聲望"}},{id:"friends",house:11,name:{es:"Deseos y aliados",en:"Hopes & allies",ru:"Надежды и друзья",de:"Hoffnung & Bund",fr:"Vœux & alliés","zh-TW":"願景與貴人"}},{id:"hidden",house:12,name:{es:"Lo oculto y cierre",en:"Hidden & closure",ru:"Тайное и исход",de:"Verborgenes",fr:"Caché & clôture","zh-TW":"隱密與宿業"}}],qn={yes_clear:{es:"Sí claro (aplicación armónica)",en:"Clear Yes (harmonic applying)",ru:"Ясное «Да»",de:"Klares Ja",fr:"Oui clair","zh-TW":"明確成局（吉相入局）"},yes_effort:{es:"Sí con esfuerzo (tensión o recepción)",en:"Yes with effort",ru:"«Да» с усилием",de:"Ja mit Mühe",fr:"Oui avec effort","zh-TW":"勞而有成（需調適磨合）"},delay:{es:"Demora / aún no madura",en:"Delay / not yet ripe",ru:"Задержка / рано",de:"Verzögerung",fr:"Délai / pas encore mûr","zh-TW":"遲滯／時機未熟"},no_block:{es:"No / sin perfección activa",en:"No / no active perfection",ru:"Нет / без связи",de:"Nein / keine Verbindung",fr:"Non / sans perfection","zh-TW":"無緣成局（未見入相）"},caution_stricture:{es:"Cautela: consideración previa",en:"Caution: stricture active",ru:"Осторожность: знак вопроса",de:"Vorsicht: Einschränkung",fr:"Prudence : stricture active","zh-TW":"慎斷：盤面示警"}},re={earlyAsc:{es:"ASC < 3°: es demasiado pronto para juzgar.",en:"ASC < 3°: too early to judge.",ru:"ASC < 3°: судить слишком рано.",de:"ASC < 3°: zu früh für ein Urteil.",fr:"ASC < 3° : trop tôt pour juger.","zh-TW":"上升點不足 3°：時機過早，變數猶多。"},lateAsc:{es:"ASC > 27°: la situación ya está resuelta o tardía.",en:"ASC > 27°: too late or already decided.",ru:"ASC > 27°: исход уже решён.",de:"ASC > 27°: bereits entschieden.",fr:"ASC > 27° : déjà joué ou tardif.","zh-TW":"上升點逾 27°：事態幾成定局，難以更動。"},vocMoon:{es:"Luna vacía de curso: nada nuevo prosperará por ahora.",en:"Void-of-Course Moon: nothing new comes of it.",ru:"Луна без курса: ничего не выйдет.",de:"Mond im Leerlauf: kaum Veränderung.",fr:"Lune hors cours : rien ne bouge.","zh-TW":"月亮空亡：暫難生出實質進展。"},viaCombusta:{es:"Luna en Vía Combusta (15° Libra–15° Escorpio): turbulencia.",en:"Moon in Via Combusta: emotional turbulence.",ru:"Луна в Сожжённом пути: смятение.",de:"Mond auf Via Combusta: Unruhe.",fr:"Lune en Voie Brûlée : agitation.","zh-TW":"月亮落燃燒之路：情勢動盪不穩。"},saturnH1:{es:"Saturno en Casa 1: pesadez o bloqueo en el consultante.",en:"Saturn in House 1: heavy burden on querent.",ru:"Сатурн в 1 доме: тяжесть вопроса.",de:"Saturn im 1. Haus: Hemmung.",fr:"Saturne en Maison 1 : entrave.","zh-TW":"土星鎮第一宮：問卜者壓力沉重，宜緩行。"},saturnH7:{es:"Saturno en Casa 7: cautela en el juicio o en el otro.",en:"Saturn in House 7: caution in judgment.",ru:"Сатурн в 7 доме: осторожность в суждении.",de:"Saturn im 7. Haus: Vorsicht.",fr:"Saturne en Maison 7 : prudence.","zh-TW":"土星鎮第七宮：須防判斷偏差或對方延宕。"}};function Ae(n,o){let a=k(n)-k(o);return a>180&&(a-=360),a<-180&&(a+=360),a}function zn(n,o,a,i){if(n===a)return!1;const s=fe[a]?.domicile.includes(o)||fe[a]?.exalt===o,d=fe[n]?.domicile.includes(i)||fe[n]?.exalt===i;return!!(s&&d)}function Fn(n,o,a){const i=Math.abs(Math.abs(Ae(n.lonDeg,o.lonDeg))-a),s=.05,d=k(n.lonDeg+(n.speedDegPerDay??0)*s),b=k(o.lonDeg+(o.speedDegPerDay??0)*s);return Math.abs(Math.abs(Ae(d,b))-a)<i}function Vn(n=null){const o=nn(n);return He.map(a=>({...a,label:P(a.name,o)}))}function jn({question:n="",topicId:o="partner",jd:a,lat:i=0,lon:s=0,tzOffset:d=0,lang:b=null}={}){const u=nn(b),y=He.find(h=>h.id===o)||He[6],$=vn(a,i,s,"porphyry"),M=xe(a,i,s,{includeDwarfs:!1,includeNodes:!1}),t=["sun","moon","mercury","venus","mars","jupiter","saturn"],e=M.filter(h=>t.includes(h.id)),c=$.asc,T=Math.floor(k(c)/30)%12,I=Number((k(c)%30).toFixed(1)),z=$.cusps[y.house-1],_=Math.floor(k(z)/30)%12,N=Ke[T],x=Ke[_],H=e.find(h=>h.id===N)||e[0],F=e.find(h=>h.id===x)||e[1],l=e.find(h=>h.id==="moon")||e[1],L=e.find(h=>h.id==="saturn"),f=Ie(N,e,u),v=Ie(x,e,u),q=Ie("moon",e,u),w=zn(N,f.signIdx,x,v.signIdx),R=en(a,d,u),V=a>=R.voidStartJd&&a<R.ingressJd,m=[];if(I<3&&m.push({code:"earlyAsc",text:P(re.earlyAsc,u)}),I>27&&m.push({code:"lateAsc",text:P(re.lateAsc,u)}),V&&m.push({code:"vocMoon",text:P(re.vocMoon,u)}),l.lonDeg>=195&&l.lonDeg<=225&&m.push({code:"viaCombusta",text:P(re.viaCombusta,u)}),L){const h=ce(L.lonDeg,$.cusps);h===1&&m.push({code:"saturnH1",text:P(re.saturnH1,u)}),h===7&&y.house!==7&&m.push({code:"saturnH7",text:P(re.saturnH7,u)})}const p=Me([H,l],[F]).filter(h=>h.p1!==h.p2).map(h=>{const B=h.p1==="moon"?l:H,ee={conjunction:0,sextile:60,square:90,trine:120,opposition:180}[h.type]??0,ne=Fn(B,F,ee);return{...h,applying:ne}}).sort((h,B)=>Number(B.applying)-Number(h.applying)||h.orbDeg-B.orbDeg)[0]||null;let D="no_block";N===x?D=Me([l],[H]).find(B=>["conjunction","trine","sextile"].includes(B.type))?"yes_effort":m.length?"caution_stricture":"delay":p&&p.applying?["conjunction","trine","sextile"].includes(p.type)?D=m.some(h=>h.code==="vocMoon")?"delay":"yes_clear":w||f.dignityScore>=4||v.dignityScore>=4?D="yes_effort":D="delay":w&&!V?D="yes_effort":m.length>=2?D="caution_stricture":D="no_block";const j=`${de[N]} ${P(oe[N],u)}`,O=`${de[x]} ${P(oe[x],u)}`,K={es:`Consultante (H1): ${j} en ${f.signName} ${f.degInSign}° (${f.dignityLabel}). Asunto (H${y.house}): ${O} en ${v.signName} ${v.degInSign}° (${v.dignityLabel}). ${w?"Recepción mutua activa.":""} ${p?`Aspecto principal: ${p.type} (${p.applying?"aplicativo":"separativo"}, orbe ${p.orbDeg.toFixed(1)}°).`:"Sin aspecto ptolemaico directo en curso."}`,en:`Querent (H1): ${j} in ${f.signName} ${f.degInSign}° (${f.dignityLabel}). Quesited (H${y.house}): ${O} in ${v.signName} ${v.degInSign}° (${v.dignityLabel}). ${w?"Mutual reception active.":""} ${p?`Key aspect: ${p.type} (${p.applying?"applying":"separating"}, orb ${p.orbDeg.toFixed(1)}°).`:"No direct Ptolemaic aspect in orb."}`,ru:`Кверент (H1): ${j} (${f.signName} ${f.degInSign}°). Вопрос (H${y.house}): ${O} (${v.signName} ${v.degInSign}°). ${w?"Взаимная рецепция.":""} ${p?`Аспект: ${p.type} (${p.applying?"сходящийся":"расходящийся"}, орб ${p.orbDeg.toFixed(1)}°).`:"Прямого аспекта нет."}`,de:`Fragender (H1): ${j} (${f.signName} ${f.degInSign}°). Thema (H${y.house}): ${O} (${v.signName} ${v.degInSign}°). ${w?"Gegenseitige Rezeption.":""} ${p?`Aspekt: ${p.type} (${p.applying?"applikativ":"separativ"}, Orb ${p.orbDeg.toFixed(1)}°).`:"Kein direkter Aspekt."}`,fr:`Consultant (M1) : ${j} (${f.signName} ${f.degInSign}°). Sujet (M${y.house}) : ${O} (${v.signName} ${v.degInSign}°). ${w?"Réception mutuelle.":""} ${p?`Aspect : ${p.type} (${p.applying?"appliquant":"séparant"}, orbe ${p.orbDeg.toFixed(1)}°).`:"Aucun aspect direct."}`,"zh-TW":`問卜者（一宮主）：${j} 落 ${f.signName} ${f.degInSign}°（${f.dignityLabel}）。所問之事（${y.house}宮主）：${O} 落 ${v.signName} ${v.degInSign}°（${v.dignityLabel}）。${w?"兩星互容有情。":""}${p?`主相位：${p.type}（${p.applying?"入相趨合":"離相已過"}，容許度 ${p.orbDeg.toFixed(1)}°）。`:"暫無直接主相位容許度內。"}`};return{question:String(n||"").trim(),topic:{...y,label:P(y.name,u)},ascDeg:c,ascSignName:Ze(T,u),ascDegInSign:I,houses:$,bodies:e.map(h=>({id:h.id,glyph:de[h.id],name:P(oe[h.id],u),lonDeg:h.lonDeg,house:ce(h.lonDeg,$.cusps),isRetrograde:!!h.isRetrograde})),querent:{...f,glyph:de[N],name:P(oe[N],u),house:ce(H.lonDeg,$.cusps)},quesited:{...v,glyph:de[x],name:P(oe[x],u),house:ce(F.lonDeg,$.cusps),topicHouse:y.house},moon:{...q,glyph:"☾",name:P(oe.moon,u),house:ce(l.lonDeg,$.cusps),isVoid:V},mutualReception:w,strictures:m,primaryAspect:p,verdict:D,verdictLabel:P(qn[D],u),summary:(K[u]||K.es).replace(/\s+/g," ").trim()}}function Bn(n,{theme:o="noir"}={}){const a=o==="ivory",i=a?"#f6f2e9":"#0a0b1a",s=a?"rgba(122,92,28,0.28)":"rgba(223,192,130,0.26)",d=a?"#8c661c":"#dfc082",b=a?"#503fc7":"#a494ff",u=a?"#2b2210":"#efe7d4",y="'JetBrains Mono', 'Noto Sans TC', ui-monospace, monospace",$="'Cinzel', 'Noto Serif TC', Georgia, serif",M=`hor_${(++Pn).toString(36)}`,t=190,e=190,c=n.ascDeg??0,T=l=>(180-(k(l)-c))*Math.PI/180,I=n.houses?.cusps||[],z=I.map((l,L)=>{const f=T(l),v=[0,3,6,9].includes(L),q=L+1===n.topic?.house,w=t+Math.cos(f)*62,R=e+Math.sin(f)*62,V=t+Math.cos(f)*168,m=e+Math.sin(f)*168,A=l+k((I[(L+1)%12]??l+30)-l)*.5,p=T(A);return`
      <line x1="${w.toFixed(1)}" y1="${R.toFixed(1)}" x2="${V.toFixed(1)}" y2="${m.toFixed(1)}" stroke="${q?b:v?d:s}" stroke-width="${q?2:v?1.5:.9}"/>
      <text x="${(t+Math.cos(p)*154).toFixed(1)}" y="${(e+Math.sin(p)*154+3).toFixed(1)}" text-anchor="middle" font-family="${y}" font-size="8.5" fill="${q?b:d}">${L+1}</text>
    `}).join(""),_=[],N=(n.bodies||[]).map(l=>{const L=T(l.lonDeg);let f=114;for(const V of _)Math.abs(Ae(V.lon,l.lonDeg))<11&&(f=f===114?88:134);_.push({lon:l.lonDeg});const v=t+Math.cos(L)*f,q=e+Math.sin(L)*f,w=l.id===n.querent.planetId||l.id===n.quesited.planetId,R=l.id===n.querent.planetId?d:l.id===n.quesited.planetId?b:u;return`
      <circle cx="${v.toFixed(1)}" cy="${q.toFixed(1)}" r="${w?12:9.5}" fill="${i}" stroke="${R}" stroke-width="${w?1.8:1}"/>
      <text x="${v.toFixed(1)}" y="${(q+4.5).toFixed(1)}" text-anchor="middle" font-family="${$}" font-size="${w?13:11}" fill="${R}">${l.glyph}</text>
    `}).join(""),x=(n.bodies||[]).find(l=>l.id===n.querent.planetId),H=(n.bodies||[]).find(l=>l.id===n.quesited.planetId);let F="";if(x&&H&&x.id!==H.id){const l=T(x.lonDeg),L=T(H.lonDeg);F=`<line x1="${(t+Math.cos(l)*102).toFixed(1)}" y1="${(e+Math.sin(l)*102).toFixed(1)}" x2="${(t+Math.cos(L)*102).toFixed(1)}" y2="${(e+Math.sin(L)*102).toFixed(1)}" stroke="${b}" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.82"/>`}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 380" id="${M}" class="horary-svg" role="img" aria-label="Horary Chart">
  <rect width="380" height="380" rx="18" fill="${i}" stroke="${s}"/>
  <circle cx="${t}" cy="${e}" r="168" fill="none" stroke="${d}" stroke-width="1.3"/>
  <circle cx="${t}" cy="${e}" r="142" fill="none" stroke="${s}"/>
  <circle cx="${t}" cy="${e}" r="62" fill="none" stroke="${d}" stroke-width="1"/>
  ${z}
  ${F}
  ${N}
  <text x="${t}" y="${e-6}" text-anchor="middle" font-family="${$}" font-size="11" letter-spacing="1.6" fill="${d}">ASC ${n.ascDegInSign}°</text>
  <text x="${t}" y="${e+12}" text-anchor="middle" font-family="${y}" font-size="9" fill="${u}">${An(n.ascSignName)}</text>
</svg>`}let Z="election",W="launch",De=14,ve=!1,ke="partner",Se="",ue=null,Ye=null;const En={launch:"✦",love:"♡",money:"◈",ritual:"☾",communication:"☿",release:"✧"},r=n=>String(n??"").replace(/[<>&"]/g,o=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[o]);function Jn(n,o){if(!Array.isArray(n)||n.length<2)return"";const a=680,i=148,s=28,d=18,b=a-s*2,u=i-d*2-14,y=o?"#9a7322":"#dfc082",$=o?"#5641e5":"#9e8eff",M=o?"rgba(42,34,102,0.10)":"rgba(188,184,255,0.12)",t=o?"#68648f":"#9594bb",e=o?"rgba(154,115,34,0.11)":"rgba(223,192,130,0.14)",c=n.map(l=>l.bestScore),T=Math.max(15,Math.min(...c)-8),I=Math.min(100,Math.max(...c)+6),z=Math.max(10,I-T),_=n.map((l,L)=>({...l,x:s+L/Math.max(1,n.length-1)*b,y:d+u-(l.bestScore-T)/z*u})),N=_.map((l,L)=>`${L===0?"M":"L"} ${l.x.toFixed(1)} ${l.y.toFixed(1)}`).join(" "),x=d+u,H=`${N} L ${_[_.length-1].x.toFixed(1)} ${x.toFixed(1)} L ${_[0].x.toFixed(1)} ${x.toFixed(1)} Z`,F=n.length>20?4:n.length>10?2:1;return`
    <svg viewBox="0 0 ${a} ${i}" class="elec-pulse-svg" role="img" aria-label="${r(g("elecPulseHead"))}">
      <line x1="${s}" y1="${d}" x2="${a-s}" y2="${d}" stroke="${M}" stroke-dasharray="3 3"/>
      <line x1="${s}" y1="${(d+u/2).toFixed(1)}" x2="${a-s}" y2="${(d+u/2).toFixed(1)}" stroke="${M}" stroke-dasharray="3 3"/>
      <line x1="${s}" y1="${x}" x2="${a-s}" y2="${x}" stroke="${M}"/>
      <path d="${H}" fill="${e}"/>
      <path d="${N}" fill="none" stroke="${y}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
      ${_.map((l,L)=>{const f=l.bestScore>=80,v=f?5.2:3.2,q=l.isVoidHeavy?"#e57a8a":f?$:y;return`
          <g class="elec-pulse-pt" data-elec-jump-jd="${l.bestJd}" role="button" tabindex="0" aria-label="${r(l.dayLabel)}: ${l.bestScore}/100">
            <circle cx="${l.x.toFixed(1)}" cy="${l.y.toFixed(1)}" r="10" fill="transparent"/>
            <circle cx="${l.x.toFixed(1)}" cy="${l.y.toFixed(1)}" r="${v}" fill="${o?"#f8f7fe":"#090a1a"}" stroke="${q}" stroke-width="1.8">
              <title>${r(l.dateStr)} · ${l.bestScore}/100</title>
            </circle>
            ${L%F===0||L===_.length-1?`<text x="${l.x.toFixed(1)}" y="${i-4}" text-anchor="middle" fill="${t}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="9">${r(l.dayLabel.split(" ")[1]||l.dayLabel)}</text>`:""}
          </g>
        `}).join("")}
    </svg>
  `}function Xe(){return`
    <div class="mwg-subtabs" role="tablist" aria-label="${r(g("elecTitle"))}">
      <button type="button" role="tab" aria-selected="${Z==="election"}" class="mwg-subtab ${Z==="election"?"active":""}" data-elec-mode="election">
        <span aria-hidden="true">✦</span><span>${r(g("elecModeElection"))}</span>
      </button>
      <button type="button" role="tab" aria-selected="${Z==="horary"}" class="mwg-subtab ${Z==="horary"?"active":""}" data-elec-mode="horary">
        <span aria-hidden="true">⚖</span><span>${r(g("elecModeHorary"))}</span>
      </button>
    </div>
  `}function X(n,o,a,i={}){const s=pe(),d=a.theme==="ivory",b=a.primaryProfile,u=a.secondaryProfile,y=Array.isArray(a.profiles)&&a.profiles.length>1&&u&&u.id!==b?.id;if(y||(ve=!1),Z==="horary"){const t=Vn(s),e=ue?jn({question:ue.question,topicId:ue.topicId,jd:ue.jd,lat:b?.lat??0,lon:b?.lon??0,tzOffset:b?.tzOffset??0,lang:s}):null;n.innerHTML=`
      <div class="view-header">
        <div>
          <h2>⚖ ${g("horaryTitle")}</h2>
          <p>${g("horarySub")}</p>
        </div>
        <div class="view-actions-inline">
          <span class="grim-ideal-pill">Lilly · Porphyry</span>
        </div>
      </div>

      ${Xe()}

      <form id="horary-form" class="ornate-plate elec-controls">
        <label class="field" for="horary-question-input">
          <span>${r(g("horaryQuestionLbl"))}</span>
          <input type="text" id="horary-question-input" maxlength="160" value="${r(Se)}" placeholder="${r(g("horaryQuestionPh"))}" />
        </label>
        <div class="sigil-control-group" style="margin-top:10px">
          <span class="trad-sub">${r(g("horaryTopicLbl"))}</span>
          <div class="horary-topic-pills" role="group" aria-label="${r(g("horaryTopicLbl"))}">
            ${t.map(c=>`
              <button type="button" class="ghost-btn ${c.id===ke?"active":""}" data-horary-topic="${c.id}">
                <span>H${c.house}</span><span>${r(c.label)}</span>
              </button>
            `).join("")}
          </div>
        </div>
        <div class="view-actions-inline" style="margin-top:12px">
          <button type="submit" class="primary-btn">⚖ ${r(g("horaryCastBtn"))}</button>
          ${e?`<button type="button" class="ghost-btn" id="horary-save-journal">✎ ${r(g("oracleSaveJournal"))}</button>`:""}
        </div>
      </form>

      ${e?`
        ${e.strictures.length?`
          <div class="elec-rx-banner" role="note">
            ${e.strictures.map(c=>`<span>⚠ ${r(c.text)}</span>`).join("")}
          </div>
        `:""}

        <div class="horary-result-grid">
          <section class="ornate-plate horary-wheel-card">
            ${Bn(e,{theme:d?"ivory":"noir"})}
          </section>
          <section class="ornate-plate horary-verdict-card">
            <div class="reading-kicker">ASC ${e.ascDegInSign}° ${r(e.ascSignName)} · H${e.topic.house} ${r(e.topic.label)}</div>
            <h3 class="reading-headline" style="color:var(--gold);margin:6px 0 8px">${r(e.verdictLabel)}</h3>
            <p class="reading-copy">${r(e.summary)}</p>
            <div class="horary-sig-grid">
              <div class="trad-card">
                <span class="metric-label">${r(g("horaryQuerentLbl"))} (H1)</span>
                <strong>${e.querent.glyph} ${r(e.querent.name)}</strong>
                <span class="trad-sub">${r(e.querent.signName)} ${e.querent.degInSign}° · H${e.querent.house}</span>
                <span class="trad-sub">${r(e.querent.dignityLabel)}</span>
              </div>
              <div class="trad-card">
                <span class="metric-label">${r(g("horaryQuesitedLbl"))} (H${e.topic.house})</span>
                <strong>${e.quesited.glyph} ${r(e.quesited.name)}</strong>
                <span class="trad-sub">${r(e.quesited.signName)} ${e.quesited.degInSign}° · H${e.quesited.house}</span>
                <span class="trad-sub">${r(e.quesited.dignityLabel)}</span>
              </div>
              <div class="trad-card">
                <span class="metric-label">${r(g("horaryMoonLbl"))}</span>
                <strong>☾ ${r(e.moon.signName)} ${e.moon.degInSign}°</strong>
                <span class="trad-sub">H${e.moon.house}${e.moon.isVoid?" · VoC":""}</span>
              </div>
            </div>
            ${e.mutualReception?`<div class="grim-ideal-pill" style="margin-top:10px">⇄ ${r(g("horaryMutualRec"))}</div>`:""}
          </section>
        </div>
      `:`
        <section class="trad-card" style="text-align:center;padding:28px;margin-top:14px">
          <div style="font-size:28px;color:var(--gold);margin-bottom:6px">⚖</div>
          <h3 class="reading-card-title">${r(g("horaryIdleTitle"))}</h3>
          <p class="reading-copy" style="max-width:52ch;margin:6px auto 0">${r(g("horaryIdleBody"))}</p>
        </section>
      `}
    `,n.querySelectorAll("[data-elec-mode]").forEach(c=>{c.addEventListener("click",()=>{Z=c.dataset.elecMode,c.scrollIntoView?.({behavior:"smooth",block:"nearest",inline:"center"}),X(n,o,a,i)})}),n.querySelector("#horary-question-input")?.addEventListener("input",c=>{Se=c.target.value}),n.querySelectorAll("[data-horary-topic]").forEach(c=>{c.addEventListener("click",()=>{ke=c.dataset.horaryTopic,X(n,o,a,i)})}),n.querySelector("#horary-form")?.addEventListener("submit",c=>{c.preventDefault(),Se=n.querySelector("#horary-question-input")?.value||"",Ye=o.shownJd,ue={question:Se,topicId:ke,jd:Ye},X(n,o,a,i)}),n.querySelector("#horary-save-journal")?.addEventListener("click",()=>{e&&i.onSaveToJournal?.({title:`⚖ ${e.verdictLabel}`,tag:"Oráculo",body:[e.question?`“${e.question}”`:"",`H${e.topic.house} ${e.topic.label}`,e.summary,e.strictures.map(c=>`⚠ ${c.text}`).join(`
`)].filter(Boolean).join(`

`)})});return}const $=kn(o.shownJd,b,{intention:W,horizonDays:De,secondaryProfile:y?u:null,includePartner:ve&&y,lang:s}),M=[];($.mercuryRxNow&&W==="launch"||$.mercuryRxNow&&W==="communication")&&M.push(`☿℞ ${g("elecRxAlert")}`),$.venusRxNow&&(W==="love"||W==="money")&&M.push(`♀℞ ${g("elecRxAlert")}`),n.innerHTML=`
    <div class="view-header">
      <div>
        <h2>✦ ${g("elecTitle")}</h2>
        <p>${g("elecSub")}</p>
      </div>
      <div class="view-actions-inline">
        <span class="grim-ideal-pill">${$.scannedSlots} · ${$.horizonDays}d</span>
      </div>
    </div>

    ${Xe()}

    <section class="ornate-plate elec-controls">
      <div class="elec-intent-row" role="group" aria-label="${g("elecTitle")}">
        ${Ln.map(t=>`
          <button
            type="button"
            class="elec-intent-btn ${W===t?"active":""}"
            data-elec-intent="${t}"
            aria-pressed="${W===t}"
          >
            <span aria-hidden="true">${En[t]||"✦"}</span>
            <span>${r(g(`elecIntent_${t}`))}</span>
          </button>
        `).join("")}
      </div>
      <div class="elec-opts-row">
        <div class="elec-horizon-group" role="group" aria-label="${g("elecHorizonLbl")}">
          <span class="trad-sub">${g("elecHorizonLbl")}</span>
          ${[7,14,30].map(t=>`
            <button type="button" class="ghost-btn ${De===t?"active":""}" data-elec-horizon="${t}">${t}d</button>
          `).join("")}
        </div>
        ${y?`
          <label class="planner-check-wrap elec-partner-toggle">
            <input type="checkbox" id="elec-partner-cb" ${ve?"checked":""} />
            <span>⚭ ${r(g("elecPartnerToggle"))} (${r(u.name)})</span>
          </label>
        `:""}
      </div>
    </section>

    ${M.length?`
      <div class="elec-rx-banner" role="note">
        ${M.map(t=>`<span>${r(t)}</span>`).join("")}
      </div>
    `:""}

    <section class="trad-card elec-pulse-card">
      <div class="insp-title">
        <span>${g("elecPulseHead")}</span>
        <span class="trad-sub">${r(g(`elecIntent_${W}`))} · ${b.cityName}</span>
      </div>
      ${Jn($.dailyCurve,d)}
    </section>

    <div class="sacred-divider" style="margin:14px 0 12px">◇ ${g("elecTopHead")} ◇</div>
    <div class="elec-top-grid">
      ${$.topWindows.map((t,e)=>{const c=Math.max(0,Math.min(1,t.score/100)),T=20,I=2*Math.PI*T,z=I*(1-c);return`
          <article class="trad-card elec-window-card ${e===0?"is-best":""}">
            <div class="elec-win-head">
              <div class="elec-score-ring" aria-label="${t.score}/100">
                <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
                  <circle cx="24" cy="24" r="${T}" fill="none" stroke="var(--line-mid)" stroke-width="3.2"/>
                  <circle cx="24" cy="24" r="${T}" fill="none" stroke="${e===0?"var(--gold-bright)":"var(--gold)"}" stroke-width="3.2" stroke-linecap="round"
                    stroke-dasharray="${I.toFixed(1)}" stroke-dashoffset="${z.toFixed(1)}" transform="rotate(-90 24 24)"/>
                </svg>
                <strong>${t.score}</strong>
              </div>
              <div class="elec-win-meta">
                <div class="reading-kicker">#${e+1} · ${r(t.dateStr)} (${r(t.weekdayLabel)})</div>
                <h4 class="reading-card-title">${r(t.planetSymbol)} ${r(t.planetName)} · ${r(t.timeRange)}</h4>
                <div class="elec-moon-line">
                  <span class="elec-moon-mini" aria-hidden="true">${Sn(t.moonDiffDeg,18)}</span>
                  <span>${r(t.moonPhaseName)} · ${r(t.moonSignName)}</span>
                </div>
              </div>
            </div>
            <p class="reading-copy">${r(t.summary)}</p>
            <ul class="elec-reasons">
              ${t.reasons.map(_=>`<li>${r(_)}</li>`).join("")}
            </ul>
            ${t.retrogradeAlerts.length?`<div class="elec-retro-tag">${r(t.retrogradeAlerts[0])}</div>`:""}
            ${t.herb?`
              <button type="button" class="elec-herb-ally" data-elec-herb="${r(t.herb.id)}">
                <img src="${r(t.herb.imageUrl)}" alt="${r(t.herb.name)}" width="72" height="54" loading="lazy" decoding="async" />
                <span>
                  <small>${r(g("elecBotanicalAlly"))}</small>
                  <strong>${r(t.herb.name)}</strong>
                  <em>${r(t.herb.latin)}</em>
                </span>
              </button>
            `:""}
            <div class="view-actions-inline" style="margin-top:auto;padding-top:6px">
              <button type="button" class="primary-btn" data-elec-plan="${r(t.id)}">+ ${r(g("elecAddPlan"))}</button>
              <button type="button" class="ghost-btn" data-elec-remind="${r(t.id)}">🔔 ${r(g("remSetBtn"))}</button>
              <button type="button" class="ghost-btn" data-elec-3d="${t.midJd}">${r(g("elecView3d"))}</button>
              <button type="button" class="ghost-btn" data-elec-journal="${r(t.id)}">✎ ${r(g("elecToJournal"))}</button>
            </div>
          </article>
        `}).join("")}
    </div>

    ${$.avoidWindows.length?`
      <section class="trad-card elec-avoid-card" style="margin-top:16px">
        <div class="insp-title">
          <span>☾ ${g("elecAvoidHead")}</span>
          <span class="trad-sub">VoC / ℞</span>
        </div>
        <div class="elec-avoid-grid">
          ${$.avoidWindows.map(t=>`
            <div class="elec-avoid-item">
              <div class="elec-avoid-top">
                <strong>${r(t.dateStr)} · ${r(t.timeRange)}</strong>
                <span class="elec-avoid-score">${t.score}</span>
              </div>
              <span class="trad-sub">${r(t.planetSymbol)} ${r(t.planetName)} · ${r(t.moonSignName)}${t.isVoid?" · VoC":""}</span>
              <p class="reading-copy" style="font-size:12px;margin:2px 0 0">${r(t.reasons[0]||t.summary)}</p>
            </div>
          `).join("")}
        </div>
      </section>
    `:""}
  `,n.querySelectorAll("[data-elec-mode]").forEach(t=>{t.addEventListener("click",()=>{Z=t.dataset.elecMode,t.scrollIntoView?.({behavior:"smooth",block:"nearest",inline:"center"}),X(n,o,a,i)})}),n.querySelectorAll("[data-elec-intent]").forEach(t=>{t.addEventListener("click",()=>{W=t.dataset.elecIntent||"launch",X(n,o,a,i)})}),n.querySelectorAll("[data-elec-horizon]").forEach(t=>{t.addEventListener("click",()=>{De=Number(t.dataset.elecHorizon)||14,X(n,o,a,i)})}),n.querySelector("#elec-partner-cb")?.addEventListener("change",t=>{ve=!!t.target.checked,X(n,o,a,i)}),n.querySelectorAll("[data-elec-jump-jd], [data-elec-3d]").forEach(t=>{const e=()=>{const c=Number(t.dataset.elecJumpJd||t.dataset.elec3d);Number.isFinite(c)&&i.onJumpToDate?.(c)};t.addEventListener("click",e),t.getAttribute("role")==="button"&&t.addEventListener("keydown",c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),e())})}),n.querySelectorAll("[data-elec-plan]").forEach(t=>{t.addEventListener("click",()=>{const e=$.topWindows.find(c=>c.id===t.dataset.elecPlan);e&&i.onAddToPlanner?.(e,W)})}),n.querySelectorAll("[data-elec-remind]").forEach(t=>{t.addEventListener("click",()=>{const e=$.topWindows.find(I=>I.id===t.dataset.elecRemind);if(!e)return;const c=new Date((e.midJd-24405875e-1)*864e5).toISOString(),T=xn({id:`elec_${e.id}`,kind:"election",title:`✦ ${g(`elecIntent_${W}`)} · ${e.planetSymbol} ${e.planetName}`,body:`${e.dateStr} ${e.timeRange} · ${e.moonPhaseName} · ${e.score}/100`,fireAtIso:c,dateLabel:`${e.dateStr} ${e.timeRange}`});Mn(T.nativeScheduled?g("remSavedNativeToast"):g("remSavedToast"))})}),n.querySelectorAll("[data-elec-journal]").forEach(t=>{t.addEventListener("click",()=>{const e=$.topWindows.find(c=>c.id===t.dataset.elecJournal);e&&i.onSaveToJournal?.({title:`✦ ${g(`elecIntent_${W}`)} · ${e.dateStr}`,tag:"Evento",body:[`${e.planetSymbol} ${e.planetName} (${e.timeRange}) · ${e.moonPhaseName} · ${e.moonSignName} · ${e.score}/100`,e.summary,e.reasons.map(c=>`- ${c}`).join(`
`)].join(`

`)})})}),n.querySelectorAll("[data-elec-herb]").forEach(t=>{t.addEventListener("click",()=>{i.onOpenHerb?.(t.dataset.elecHerb)})})}export{X as renderElectionView};
