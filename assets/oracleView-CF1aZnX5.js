import{l as De,g as Ta,f as ka,h as Se,i as Be,j as za,k as La}from"./index-DRoE0AvV.js";import{g as ye,M as Ca,a0 as Wa,A as a,a1 as ja,a2 as qa,a3 as Ae,a4 as He}from"./grimoire-lore-Pr7jbL18.js";import{C as xe,a as Re,P as Me,r as Ie,c as Ee,b as Ne}from"./pendulum-CRCk8H71.js";import{r as fe,a as Fe,t as Pa,b as Da,c as Ba,d as Aa,e as Oe,f as _e,g as Ge,h as Je}from"./oracles-expansion-CmdK-9pQ.js";import"./synastry-pro-BoB6na4D.js";import"./studio-pro-Dpmk3z9s.js";import"./human-design-DL3ZS8Bc.js";import"./predictive-pro-DKWNOyLl.js";const Ha="./assets/oracle/spanish/back.webp";function We(t){return`./assets/oracle/spanish/${t}.webp`}const Ra={oros:{el:"earth",name:{es:"Oros",en:"Coins",ru:"Монеты (Орос)",de:"Münzen (Oros)",fr:"Deniers (Oros)","zh-TW":"金幣"},kw:{es:"dinero · éxito · materia",en:"money · success · matter",ru:"деньги · успех · дело",de:"Geld · Erfolg · Materie",fr:"argent · réussite · concret","zh-TW":"金錢 · 成功 · 務實"},domain:{es:"prosperidad, trabajo y logros concretos",en:"prosperity, work, and tangible gains",ru:"достатка, труда и реальных результатов",de:"Wohlstand, Arbeit und greifbaren Ergebnissen",fr:"prospérité, travail et résultats concrets","zh-TW":"豐盛、事業與具體成果"}},copas:{el:"water",name:{es:"Copas",en:"Cups",ru:"Кубки (Копас)",de:"Kelche (Copas)",fr:"Coupes (Copas)","zh-TW":"聖杯"},kw:{es:"amor · hogar · afectos",en:"love · home · feelings",ru:"любовь · дом · чувства",de:"Liebe · Heim · Gefühl",fr:"amour · foyer · sentiments","zh-TW":"愛情 · 家庭 · 情感"},domain:{es:"amor, familia y bienestar emocional",en:"love, family, and emotional harmony",ru:"любви, семьи и душевного тепла",de:"Liebe, Familie und Herzenswärme",fr:"amour, famille et harmonie affective","zh-TW":"愛情、家人與情緒和諧"}},espadas:{el:"air",name:{es:"Espadas",en:"Swords",ru:"Мечи (Эспадас)",de:"Schwerter (Espadas)",fr:"Épées (Espadas)","zh-TW":"寶劍"},kw:{es:"verdad · corte · decisión",en:"truth · clarity · choice",ru:"правда · ясность · выбор",de:"Wahrheit · Schnitt · Wahl",fr:"vérité · clarté · décision","zh-TW":"真實 · 決斷 · 界線"},domain:{es:"decisiones claras, verdades y límites firmes",en:"clear decisions, truth, and steady boundaries",ru:"честных решений, правды и ясных границ",de:"klarer Entscheidungen, Wahrheit und Grenzen",fr:"décisions nettes, vérité et limites saines","zh-TW":"清晰抉擇、真相與堅定界線"}},bastos:{el:"fire",name:{es:"Bastos",en:"Clubs",ru:"Жезлы (Бастос)",de:"Keulen (Bastos)",fr:"Bâtons (Bastos)","zh-TW":"權杖"},kw:{es:"camino · esfuerzo · viaje",en:"path · drive · travel",ru:"путь · труд · дорога",de:"Weg · Kraft · Reise",fr:"route · effort · voyage","zh-TW":"道路 · 耕耘 · 遠行"},domain:{es:"movimiento, viajes y constancia diaria",en:"momentum, journeys, and steady effort",ru:"движения, дорог и настойчивости",de:"Bewegung, Reisen und Beharrlichkeit",fr:"mouvement, voyages et persévérance","zh-TW":"動能、旅途與每日恆心"}}},Ma={1:{lbl:{es:"As",en:"Ace",ru:"Туз",de:"Ass",fr:"As","zh-TW":"王牌"},up:{es:"Inicio muy fuerte y suerte directa en {d}.",en:"A strong beginning and clear good fortune in {d}.",ru:"Сильное начало и добрая удача в сфере {d}.",de:"Starker Anfang und Glück im Bereich {d}.",fr:"Départ très fort et belle chance en {d}.","zh-TW":"在{d}領域擁有強勁起點與直接好運。"},rev:{es:"Retraso breve antes de que llegue la buena noticia.",en:"A brief delay before the welcome news arrives.",ru:"Короткая задержка перед доброй новостью.",de:"Kurze Verzögerung vor der guten Nachricht.",fr:"Court délai avant l’arrivée de la bonne nouvelle.","zh-TW":"好消息到來前會有短暫延宕。"}},2:{lbl:{es:"2",en:"2",ru:"2",de:"2",fr:"2","zh-TW":"2"},up:{es:"Encuentro, acuerdo o mensaje cercano en {d}.",en:"A close meeting, agreement, or message in {d}.",ru:"Встреча, договор или весть в сфере {d}.",de:"Begegnung, Einigung oder Nachricht zu {d}.",fr:"Rencontre, accord ou message en {d}.","zh-TW":"{d}方面將迎來會面、協議或近處消息。"},rev:{es:"Conviene aclarar una duda pequeña antes de pactar.",en:"Clear up a small doubt before making promises.",ru:"Уточните мелочь до договорённости.",de:"Kläre einen kleinen Zweifel vor der Zusage.",fr:"Éclaircissez un doute avant de conclure.","zh-TW":"拍板約定前，先釐清一個小疑問。"}},3:{lbl:{es:"3",en:"3",ru:"3",de:"3",fr:"3","zh-TW":"3"},up:{es:"Crecimiento, alegría compartida y avance firme en {d}.",en:"Growth, shared joy, and steady progress in {d}.",ru:"Рост, радость и верное продвижение в {d}.",de:"Wachstum, Freude und Fortschritt bei {d}.",fr:"Croissance, joie partagée et progrès en {d}.","zh-TW":"{d}領域迎來成長、共享喜悅與穩健進展。"},rev:{es:"Alguien opina de más: sigue tu propio criterio.",en:"Filter outside noise and follow your own judgment.",ru:"Не слушайте лишние советы — доверьтесь себе.",de:"Lass dich nicht beirren und vertraue deinem Sinn.",fr:"Écartez les avis confus et suivez votre cap.","zh-TW":"過濾旁人雜音，跟隨自己的判斷。"}},4:{lbl:{es:"4",en:"4",ru:"4",de:"4",fr:"4","zh-TW":"4"},up:{es:"Base segura, descanso y estabilidad en {d}.",en:"Solid ground, calm rest, and stability in {d}.",ru:"Надёжная основа, покой и опора в {d}.",de:"Sicherer Boden, Ruhe und Halt bei {d}.",fr:"Base solide, repos et stabilité en {d}.","zh-TW":"在{d}領域擁有穩固根基、休憩與安定。"},rev:{es:"Cuidado con la rutina: haz un pequeño cambio hoy.",en:"Break stale routine with one simple shift today.",ru:"Освежите привычный порядок простым шагом.",de:"Durchbrich alte Routine mit einem kleinen Schritt.",fr:"Renouvelez la routine par un geste simple.","zh-TW":"今天以一個小改變打破僵化慣例。"}},5:{lbl:{es:"5",en:"5",ru:"5",de:"5",fr:"5","zh-TW":"5"},up:{es:"Buenas señales y apoyo inesperado en {d}.",en:"Encouraging signs and unexpected support in {d}.",ru:"Добрые знаки и неожиданная помощь в {d}.",de:"Gute Zeichen und unerwarteter Beistand bei {d}.",fr:"Bons signes et appui imprévu en {d}.","zh-TW":"{d}領域出現好兆頭與意料之外的援手。"},rev:{es:"Tómate un respiro para no discutir por detalles.",en:"Pause calmly instead of arguing over small details.",ru:"Сделайте паузу, чтобы избежать споров по пустякам.",de:"Atme durch statt über Kleinigkeiten zu streiten.",fr:"Respirez au lieu de débattre sur des détails.","zh-TW":"先喘口氣，避免為瑣事起爭執。"}},6:{lbl:{es:"6",en:"6",ru:"6",de:"6",fr:"6","zh-TW":"6"},up:{es:"Pronto se resuelve un asunto pendiente en {d}.",en:"A lingering matter resolves smoothly in {d}.",ru:"Скоро решится давний вопрос в {d}.",de:"Eine offene Sache löst sich bald bei {d}.",fr:"Une affaire en attente se règle bientôt en {d}.","zh-TW":"{d}領域一件懸而未決的事即將順遂解決。"},rev:{es:"Paciencia: el paso siguiente madura la próxima semana.",en:"Patience: the next step ripens next week.",ru:"Терпение: следующий шаг созреет на новой неделе.",de:"Geduld: der nächste Schritt reift nächste Woche.",fr:"Patience : l’étape suivante mûrit la semaine prochaine.","zh-TW":"保持耐心：下一步將於下週趨於成熟。"}},7:{lbl:{es:"7",en:"7",ru:"7",de:"7",fr:"7","zh-TW":"7"},up:{es:"Carta de suerte y recompensa merecida en {d}.",en:"A fortunate card bringing earned reward in {d}.",ru:"Счастливая карта и заслуженная награда в {d}.",de:"Glückskarte mit verdientem Lohn bei {d}.",fr:"Carte de chance et juste récompense en {d}.","zh-TW":"幸運之牌：在{d}領域迎來應得的回報。"},rev:{es:"No des todo por sentado; cuida lo que ya tienes.",en:"Stay grounded and protect what is already working.",ru:"Берегите то, что уже хорошо складывается.",de:"Bleib achtsam und schütze, was bereits läuft.",fr:"Veillez sur ce qui fonctionne déjà bien.","zh-TW":"勿視為理所當然，妥善珍惜既有成果。"}},8:{lbl:{es:"8",en:"8",ru:"8",de:"8",fr:"8","zh-TW":"8"},up:{es:"Orden, constancia y noticias en camino sobre {d}.",en:"Order, steady work, and news approaching in {d}.",ru:"Порядок, постоянство и скорые вести о {d}.",de:"Ordnung, Fleiß und kommende Nachrichten zu {d}.",fr:"Ordre, constance et nouvelles à venir en {d}.","zh-TW":"秩序、恆心，以及關於{d}的消息已在途中。"},rev:{es:"Evita dispersarte en demasiados frentes a la vez.",en:"Avoid splitting your focus across too many fronts.",ru:"Не распыляйтесь на слишком много дел сразу.",de:"Verzettele dich nicht an zu vielen Stellen.",fr:"Évitez de vous disperser sur trop de fronts.","zh-TW":"避免同時分散心力於太多戰線。"}},9:{lbl:{es:"9",en:"9",ru:"9",de:"9",fr:"9","zh-TW":"9"},up:{es:"Satisfecho cierre y gran bienestar en {d}.",en:"Rewarding closure and warm satisfaction in {d}.",ru:"Приятный итог и спокойное довольство в {d}.",de:"Erfüllter Abschluss und Zufriedenheit bei {d}.",fr:"Clôture heureuse et satisfaction en {d}.","zh-TW":"在{d}領域迎來滿意的收結與安適。"},rev:{es:"Última prueba menor antes del resultado final.",en:"One small final check before the outcome lands.",ru:"Малая проверка перед окончательным итогом.",de:"Ein letzter kleiner Check vor dem Ergebnis.",fr:"Ultime vérification avant l’aboutissement.","zh-TW":"結果落定之前的最後一道小檢驗。"}},10:{lbl:{es:"Sota",en:"Page (Sota)",ru:"Валет (Сота)",de:"Bube (Sota)",fr:"Valet (Sota)","zh-TW":"侍從"},up:{es:"Persona joven o mensaje fresco que mueve {d}.",en:"A youthful person or fresh message activating {d}.",ru:"Молодой человек или свежая весть о {d}.",de:"Eine junge Person oder frische Nachricht zu {d}.",fr:"Jeune personne ou message vif qui active {d}.","zh-TW":"年輕人物或新鮮消息正推動{d}領域。"},rev:{es:"Escucha con atención: un recado puede llegar incompleto.",en:"Listen carefully — a message may arrive half-told.",ru:"Проверьте точность полученных новостей.",de:"Höre genau hin: eine Info könnte unvollständig sein.",fr:"Vérifiez bien un message potentiellement incomplet.","zh-TW":"留心查證：傳來的訊息可能尚不完整。"}},11:{lbl:{es:"Caballo",en:"Knight (Caballo)",ru:"Рыцарь (Кабальо)",de:"Ritter (Caballo)",fr:"Cavalier (Caballo)","zh-TW":"騎士"},up:{es:"Llegada rápida, viaje o propuesta decidida en {d}.",en:"Swift arrival, trip, or decisive offer in {d}.",ru:"Скорый приезд, поездка или предложение в {d}.",de:"Rasche Ankunft, Reise oder Angebot zu {d}.",fr:"Arrivée rapide, déplacement ou offre en {d}.","zh-TW":"{d}領域將出現迅速抵達、出行或果斷提案。"},rev:{es:"Baja la prisa para no pasar por alto un detalle.",en:"Slow down briefly so nothing important slips past.",ru:"Сбавьте скорость, чтобы не упустить важное.",de:"Drossle das Tempo, um nichts zu übersehen.",fr:"Ralentissez pour ne rien manquer d’essentiel.","zh-TW":"放慢腳步，以免遺漏關鍵細節。"}},12:{lbl:{es:"Rey",en:"King (Rey)",ru:"Король (Рей)",de:"König (Rey)",fr:"Roi (Rey)","zh-TW":"國王"},up:{es:"Persona de confianza, apoyo firme o éxito sólido en {d}.",en:"Trusted ally, steady backing, or firm success in {d}.",ru:"Надёжная опора, совет или твёрдый успех в {d}.",de:"Verlässlicher Rückhalt oder solider Erfolg bei {d}.",fr:"Allié fiable, soutien solide et réussite en {d}.","zh-TW":"可信賴的助力、堅定支持，或在{d}領域取得紮實成功。"},rev:{es:"Mantén tu postura sin caer en terquedad.",en:"Hold your ground firmly without turning rigid.",ru:"Сохраняйте твёрдость без лишнего упрямства.",de:"Bleib standhaft, ohne starr zu werden.",fr:"Restez ferme sans devenir rigide.","zh-TW":"維持立場堅定，但不流於固執。"}}},Ve=Object.entries(Ra).flatMap(([t,s])=>Object.entries(Ma).map(([l,o])=>{const d=Number(l),u=`${t}_${String(d).padStart(2,"0")}`,v={},w={},S={},T={};for(const x of["es","en","ru","de","fr","zh-TW"]){const C=o.lbl[x]||o.lbl.es,j=s.name[x]||s.name.es;v[x]=x==="zh-TW"?`${j}${C}`:x==="en"?`${C} of ${j}`:`${C} de ${j}`,w[x]=s.kw[x],S[x]=o.up[x].replace("{d}",s.domain[x]),T[x]=o.rev[x].replace("{d}",s.domain[x])}return{id:u,suit:t,rank:d,el:s.el,isTraditional40:d!==8&&d!==9,name:v,kw:w,up:S,rev:T,imageUrl:We(u)}})),Ue={es:{single:["Carta del Día"],triad:["Pasado","Presente","Futuro"],cross:["Situación","En contra","A favor","Camino","Desenlace"]},en:{single:["Card of the Day"],triad:["Past","Present","Future"],cross:["Situation","Challenge","Ally","Path","Outcome"]},ru:{single:["Карта дня"],triad:["Прошлое","Настоящее","Будущее"],cross:["Ситуация","Препятствие","Помощь","Путь","Итог"]},de:{single:["Tageskarte"],triad:["Vergangenheit","Gegenwart","Zukunft"],cross:["Lage","Hürde","Hilfe","Weg","Ergebnis"]},fr:{single:["Carte du Jour"],triad:["Passé","Présent","Futur"],cross:["Situation","Obstacle","Allié","Chemin","Issue"]},"zh-TW":{single:["今日一牌"],triad:["過去","現在","未來"],cross:["現況","阻礙","助力","道路","結果"]}},Ke={es:{oros:"Predominan Oros: asunto ligado a dinero, compras, trabajo o seguridad material.",copas:"Predominan Copas: el corazón, la familia o la amistad marcan el desenlace.",espadas:"Predominan Espadas: pide hablar claro, poner límites y resolver dudas con lógica.",bastos:"Predominan Bastos: etapa de movimiento, viajes, trabajo físico o nuevas metas."},en:{oros:"Coins lead the spread: money, work, or practical stability drives the answer.",copas:"Cups lead the spread: love, family, or heartfelt ties shape the outcome.",espadas:"Swords lead the spread: honest dialogue, truth, and firm boundaries matter most.",bastos:"Clubs lead the spread: action, travel, and persistent effort carry momentum."},ru:{oros:"Преобладают Монеты: ключ в работе, финансах и практичной опоре.",copas:"Преобладают Кубки: итог решают чувства, семья и тёплая близость.",espadas:"Преобладают Мечи: важны честный разговор, ясность и границы.",bastos:"Преобладают Жезлы: время движения, поездок и настойчивого труда."},de:{oros:"Münzen dominieren: Geld, Arbeit oder greifbare Sicherheit prägen die Lage.",copas:"Kelche dominieren: Liebe, Familie und Gefühl bestimmen das Ergebnis.",espadas:"Schwerter dominieren: Klarheit, Wahrheit und klare Grenzen zählen.",bastos:"Keulen dominieren: Bewegung, Reisen und Tatkraft bestimmen den Weg."},fr:{oros:"Les Deniers dominent : travail, finances ou concret guident la réponse.",copas:"Les Coupes dominent : cœur, famille et liens affectifs dessinent l’issue.",espadas:"Les Épées dominent : parole claire, vérité et limites nettes sont clés.",bastos:"Les Bâtons dominent : élan, déplacements et persévérance mènent la danse."},"zh-TW":{oros:"金幣牌組居多：答案牽動財務、採購、工作或物質安全感。",copas:"聖杯牌組居多：情感、家庭或友誼將左右最終結果。",espadas:"寶劍牌組居多：須坦誠溝通、設下界線並以理性化解疑慮。",bastos:"權杖牌組居多：正值行動、旅途、勞務或設定新目標之階段。"}},Ze={es:["En los próximos 2 a 5 días","Antes de que acabe la semana","En las próximas 2 semanas"],en:["Within the next 2 to 5 days","Before the week ends","Over the next 2 weeks"],ru:["В ближайшие 2–5 дней","До конца недели","В ближайшие 2 недели"],de:["In den nächsten 2 bis 5 Tagen","Noch vor Ende der Woche","In den nächsten 2 Wochen"],fr:["Dans les 2 à 5 prochains jours","Avant la fin de la semaine","Dans les 2 prochaines semaines"],"zh-TW":["未來二至五天內","本週結束前","未來兩週內"]};function Ia(t){let s=2166136261;const l=String(t||"");for(let o=0;o<l.length;o++)s^=l.charCodeAt(o),s=Math.imul(s,16777619);return s>>>0}function Ea(t){let s=t>>>0||404812;return()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0)%1e5/1e5)}function Ye(t,s,l={}){const o=l.lang||ye(),d=l.spread==="cross"?"cross":l.spread==="triad"?"triad":"single",u=l.pool==="48"?"48":"40",v=String(l.intention||"").trim().slice(0,140),w=t.shownParts,S=`${w.year}-${String(w.month).padStart(2,"0")}-${String(w.day).padStart(2,"0")}`,T=l.drawSeed!=null?Number(l.drawSeed)>>>0:Ia(`spanish:${u}:${d}:${S}:${w.hour}:${w.minute}:${v}:${s?.name||""}`),x=Ea(T),C=d==="cross"?5:d==="triad"?3:1,j=(Ue[o]||Ue.es)[d],q=u==="48"?[...Ve]:Ve.filter(h=>h.isTraditional40),W={oros:0,copas:0,espadas:0,bastos:0},y=[];for(let h=0;h<C;h++){const b=q.splice(Math.floor(x()*q.length),1)[0],z=x()<.24;W[b.suit]+=1,y.push({position:j[h]||j[0],reversed:z,card:{id:b.id,suit:b.suit,rank:b.rank,element:b.el,name:b.name[o]||b.name.es,keywords:b.kw[o]||b.kw.es,imageUrl:b.imageUrl},message:z?b.rev[o]||b.rev.es:b.up[o]||b.up.es})}const p=Object.entries(W).sort((h,b)=>b[1]-h[1])[0][0],m=(Ke[o]||Ke.es)[p],f=Ze[o]||Ze.es,g=f[Math.floor(x()*f.length)],k=Ca(t.shownJd,t.targetLat??s?.lat??0,t.targetLon??s?.lon??0,s?.tzOffset??0,o);return{kind:"spanish",drawSeed:T,spread:d,pool:u,intention:v,dateStr:S,cards:y,dominantSuit:p,synthesis:`${y[0].message} ${m}`,timing:g,planetaryHourId:k.currentHour.planetId,planetaryHourLabel:`${k.currentHour.symbol} ${k.currentHour.name}`}}const Na=["es","en","ru","de","fr","zh-TW"],qe=t=>Na.includes(t||ye())?t||ye():"es",re=(t,s)=>t&&(t[s]||t.es||t.en)||"",O=t=>String(t??"").replace(/[<>&"]/g,s=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[s]);let ea=0;const aa=[{id:"via",rows:[1,1,1,1],planet:"☾",signIdx:3,element:"water",quality:"entering",name:{es:"Via (El Camino)",en:"Via (The Way)",ru:"Виа (Путь)",de:"Via (Der Weg)",fr:"Via (La Voie)","zh-TW":"Via（道路）"},kw:{es:"tránsito · cambio rápido · inicio solitario",en:"transit · rapid change · solitary path",ru:"путь · быстрые перемены · одиночный шаг",de:"Weg · rascher Wandel · Aufbruch",fr:"voie · changement rapide · départ","zh-TW":"行旅 · 速變 · 孤身啟程"},meaning:{es:"Movimiento inevitable y apertura de ruta. Señala giros veloces, viajes y decisiones que exigen avanzar con ligereza.",en:"Inevitable motion and an opening road. Points to swift turns, travel, and steps requiring lightness.",ru:"Неизбежное движение и открытая дорога. Указывает на быстрые повороты и необходимость действовать налегке.",de:"Unaufhaltsame Bewegung und offener Weg. Zeigt rasche Wendungen, Reisen und leichtes Voranschreiten.",fr:"Mouvement inévitable et route ouverte. Annonce des virages rapides, voyages et décisions agiles.","zh-TW":"流轉不居、前路開啟。暗示急速變化、遠行遷徙，宜輕裝順勢而行。"}},{id:"populus",rows:[2,2,2,2],planet:"☾",signIdx:3,element:"water",quality:"fixed",name:{es:"Populus (El Pueblo)",en:"Populus (The People)",ru:"Популюс (Народ)",de:"Populus (Das Volk)",fr:"Populus (Le Peuple)","zh-TW":"Populus（眾民）"},kw:{es:"multitud · espejo · estabilidad pasiva",en:"crowd · mirror · passive stability",ru:"множество · зеркало · пассивная устойчивость",de:"Menge · Spiegel · ruhige Stabilität",fr:"foule · miroir · stabilité passive","zh-TW":"群體 · 映鏡 · 靜穩"},meaning:{es:"Refleja lo que ya existe: comunidad, opinión pública y continuidad. Favorece la calma y la observación colectiva.",en:"Mirrors what already stands: community, consensus, and continuity. Favors calm collective observation.",ru:"Отражает текущее положение дел: общество, согласие и стабильность. Благоприятно для спокойного ожидания.",de:"Spiegelt den Ist-Zustand: Gemeinschaft, Echo und Beständigkeit. Begünstigt ruhiges Beobachten.",fr:"Reflète ce qui est déjà en place : collectif, écho et continuité. Invite à observer avec calme.","zh-TW":"如鏡映照現狀，關乎群體、輿論與眾意。宜沉著觀察、順應大勢。"}},{id:"fortuna_major",rows:[2,2,1,1],planet:"☉",signIdx:4,element:"fire",quality:"entering",name:{es:"Fortuna Major (Gran Fortuna)",en:"Fortuna Major (Greater Fortune)",ru:"Фортуна Майор (Великая удача)",de:"Fortuna Major (Großes Glück)",fr:"Fortuna Major (Grande Fortune)","zh-TW":"Fortuna Major（大吉星）"},kw:{es:"éxito firme · soberanía · apoyo interno",en:"assured success · sovereignty · inner backing",ru:"твёрдый успех · опора · внутренняя сила",de:"sicherer Erfolg · Souveränität · Rückhalt",fr:"succès solide · souveraineté · appui","zh-TW":"大成 · 主權 · 內在厚積"},meaning:{es:"Protección solar y logro duradero. Lo que maduraste con constancia rinde fruto seguro y digno.",en:"Solar protection and lasting attainment. What you matured steadily yields secure, honorable fruit.",ru:"Солнечная защита и прочное достижение. Выдержанный труд приносит надёжный и достойный плод.",de:"Sonnenschutz und dauerhafter Erfolg. Was geduldig reifte, trägt nun verlässliche Frucht.",fr:"Protection solaire et réussite durable. Votre constance porte un fruit sûr et noble.","zh-TW":"日輪庇佑、功果穩固。長期累積之實力終將綻放可靠而榮耀的收成。"}},{id:"fortuna_minor",rows:[1,1,2,2],planet:"☉",signIdx:4,element:"fire",quality:"exiting",name:{es:"Fortuna Minor (Fortuna Menor)",en:"Fortuna Minor (Lesser Fortune)",ru:"Фортуна Минор (Малая удача)",de:"Fortuna Minor (Kleines Glück)",fr:"Fortuna Minor (Petite Fortune)","zh-TW":"Fortuna Minor（小吉星）"},kw:{es:"ayuda externa · impulso breve · brillo",en:"outside help · swift boost · shine",ru:"помощь извне · быстрый импульс · блеск",de:"äußere Hilfe · rascher Schwung · Glanz",fr:"aide extérieure · élan bref · éclat","zh-TW":"外援 · 瞬時助益 · 耀眼"},meaning:{es:"Triunfo ágil y asistencia oportuna, aunque pasajera. Aprovecha la ventana con gratitud y consolida los cimientos.",en:"Agile victory and timely external help, though brief. Seize the opening and anchor your gains.",ru:"Быстрая победа и своевременная поддержка, хотя недолгая. Закрепите результат сразу.",de:"Flinker Erfolg und rasche Hilfe von außen, doch vergänglich. Nutze das Fenster klug.",fr:"Victoire agile et soutien extérieur opportun, mais bref. Consolidez vos acquis aussitôt.","zh-TW":"及時外援與快速突破，惟勢頭較短。宜把握當下良機，並立即鞏固根基。"}},{id:"acquisitio",rows:[2,1,2,1],planet:"♃",signIdx:8,element:"air",quality:"entering",name:{es:"Acquisitio (La Ganancia)",en:"Acquisitio (Gain)",ru:"Аквизицио (Приобретение)",de:"Acquisitio (Gewinn)",fr:"Acquisitio (Le Gain)","zh-TW":"Acquisitio（增益）"},kw:{es:"abundancia · recepción · crecimiento",en:"abundance · reception · expansion",ru:"достаток · получение · рост",de:"Fülle · Empfang · Wachstum",fr:"abondance · réception · expansion","zh-TW":"豐盛 · 收納 · 擴張"},meaning:{es:"Una de las figuras más benéficas para recibir bienes, conocimientos, contratos y respuestas favorables.",en:"Among the finest figures for receiving resources, wisdom, contracts, and favorable replies.",ru:"Одна из лучших фигур для получения благ, знаний, сделок и добрых ответов.",de:"Eine der stärksten Figuren für Gewinn, Wissen, Verträge und günstige Antworten.",fr:"L’une des meilleures figures pour recevoir biens, savoirs, contrats et accords.","zh-TW":"至吉之象，主財祿、學識、契約與佳音自然匯聚入懷。"}},{id:"amissio",rows:[1,2,1,2],planet:"♀",signIdx:1,element:"fire",quality:"exiting",name:{es:"Amissio (La Pérdida)",en:"Amissio (Loss)",ru:"Амиссио (Утрата)",de:"Amissio (Verlust)",fr:"Amissio (La Perte)","zh-TW":"Amissio（捨離）"},kw:{es:"soltar · gasto · amor desapegado",en:"letting go · release · unburdening",ru:"отпускание · трата · освобождение",de:"Loslassen · Abgabe · Entlastung",fr:"lâcher-prise · dépense · allègement","zh-TW":"釋放 · 損耗 · 放手"},meaning:{es:"Pide soltar lo material o viejas ataduras. Adversa para retener dinero, pero favorable en amor y sanación de apegos.",en:"Calls to release clinging or excess. Cautious for hoarding money, yet gentle for love and letting go.",ru:"Просит отпустить лишнее. Не для накопления, но благоприятна для освобождения от тяжести.",de:"Lädt zum Loslassen ein. Vorsicht beim Festhalten von Geld, günstig für Befreiung und Liebe.",fr:"Invite à lâcher prise. Prudente pour retenir l’argent, douce pour l’amour et le pardon.","zh-TW":"示現釋放與消耗。求財宜慎，然若問感情和解與放下執念則頗為溫柔。"}},{id:"laetitia",rows:[1,2,2,2],planet:"♃",signIdx:11,element:"air",quality:"entering",name:{es:"Laetitia (La Alegría)",en:"Laetitia (Joy)",ru:"Летиция (Радость)",de:"Laetitia (Freude)",fr:"Laetitia (La Joie)","zh-TW":"Laetitia（喜悅）"},kw:{es:"gozo · armonía · buenas noticias",en:"joy · harmony · uplifting news",ru:"радость · гармония · добрые вести",de:"Freude · Harmonie · gute Nachricht",fr:"joie · harmonie · bonnes nouvelles","zh-TW":"歡愉 · 和諧 · 佳音"},meaning:{es:"Elevación del ánimo, reconciliación y celebración. El cielo sonríe sobre la cuestión con ligereza luminosa.",en:"Lifted spirits, reconciliation, and celebration. A bright, buoyant blessing rests over the matter.",ru:"Подъём духа, примирение и праздник. Вопрос освещён лёгким и ясным благословением.",de:"Gehobene Stimmung, Versöhnung und Festlichkeit. Helle Leichtigkeit trägt die Frage.",fr:"Élévation du cœur, réconciliation et fête. Une clarté joyeuse accompagne la question.","zh-TW":"心神舒暢、破鏡重圓與慶祝佳期。所問之事沐浴於明朗喜氣之中。"}},{id:"tristitia",rows:[2,2,2,1],planet:"♄",signIdx:10,element:"earth",quality:"exiting",name:{es:"Tristitia (La Melancolía)",en:"Tristitia (Sorrow)",ru:"Тристиция (Печаль)",de:"Tristitia (Schwermut)",fr:"Tristitia (La Tristesse)","zh-TW":"Tristitia（沉思）"},kw:{es:"hondura · espera · sabiduría austera",en:"depth · pause · austere wisdom",ru:"глубина · пауза · строгая мудрость",de:"Tiefe · Pause · stille Weisheit",fr:"profondeur · pause · sagesse sobre","zh-TW":"深沉 · 緩行 · 淬鍊智慧"},meaning:{es:"Invita al recogimiento y la paciencia. Lo superficial cede paso a raíces sólidas y estudio profundo.",en:"Calls for quiet reflection and patience. Surface haste yields to deep roots and sober study.",ru:"Призывает к тишине и терпению. Поверхностное уступает место глубоким корням.",de:"Lädt zu Einkehr und Geduld ein. Tiefe Wurzeln und ernstes Studium stehen im Vordergrund.",fr:"Appelle au recueillement et à la patience. Le profond l’emporte sur l’empressement.","zh-TW":"主靜默內省與等待。浮躁退場，宜紮穩根基、深研哲理與靜待轉機。"}},{id:"puella",rows:[1,2,1,1],planet:"♀",signIdx:6,element:"water",quality:"entering",name:{es:"Puella (La Doncella)",en:"Puella (The Girl)",ru:"Пуэлла (Дева)",de:"Puella (Das Mädchen)",fr:"Puella (La Jeune Fille)","zh-TW":"Puella（柔美）"},kw:{es:"gracia · arte · paz afectiva",en:"grace · beauty · tender peace",ru:"грация · красота · мир чувств",de:"Anmut · Kunst · sanfter Friede",fr:"grâce · beauté · paix tendre","zh-TW":"優雅 · 藝術 · 溫柔之和"},meaning:{es:"Dulzura, diplomacia y receptividad estética. Favorece acuerdos pacíficos, creatividad y bienestar emocional.",en:"Sweetness, diplomacy, and aesthetic grace. Favors gentle accords, art, and emotional ease.",ru:"Мягкость, дипломатия и чуткость. Благоприятна для мира, творчества и гармонии.",de:"Sanftmut, Diplomatie und Schönheit. Begünstigt Frieden, Kunst und innere Ruhe.",fr:"Douceur, diplomatie et grâce esthétique. Favorise la paix, l’art et l’apaisement.","zh-TW":"柔和圓融與審美靈氣。利於和平協調、藝術創作及情誼滋養。"}},{id:"puer",rows:[1,1,2,1],planet:"♂",signIdx:0,element:"air",quality:"exiting",name:{es:"Puer (El Joven)",en:"Puer (The Boy)",ru:"Пуэр (Юноша)",de:"Puer (Der Knabe)",fr:"Puer (Le Jeune Homme)","zh-TW":"Puer（銳氣）"},kw:{es:"audacia · chispa · acción directa",en:"boldness · spark · direct action",ru:"смелость · искра · прямое действие",de:"Mut · Funke · direkter Vorstoß",fr:"audace · étincelle · action directe","zh-TW":"果敢 · 星火 · 直行"},meaning:{es:"Ímpetu juvenil, valentía y decisión frontal. Modera la prisa para que el fuego ilumine sin quemar.",en:"Youthful drive, courage, and direct motion. Temper haste so the flame lights without scorching.",ru:"Решительный порыв и смелость. Умерьте спешку, чтобы огонь светил ровно.",de:"Junger Tatendrang und Mut. Zügle die Eile, damit das Feuer klar leuchtet.",fr:"Élan courageux et action franche. Tempérez la hâte pour guider la flamme avec justesse.","zh-TW":"剛健銳利、勇往直前。須收斂急躁之氣，使烈焰照明而不灼傷。"}},{id:"albus",rows:[2,2,1,2],planet:"☿",signIdx:2,element:"water",quality:"entering",name:{es:"Albus (El Blanco)",en:"Albus (White)",ru:"Альбус (Белый)",de:"Albus (Das Weiße)",fr:"Albus (Le Blanc)","zh-TW":"Albus（澄白）"},kw:{es:"lucidez · sabiduría · paz mental",en:"lucidity · wisdom · calm intellect",ru:"ясность · мудрость · покой ума",de:"Klarheit · Weisheit · ruhiger Geist",fr:"lucidité · sagesse · esprit calme","zh-TW":"清明 · 睿智 · 靜慮"},meaning:{es:"Claridad intelectual, consejo justo y serenidad. Excelente para estudiar, negociar con honestidad y discernir.",en:"Clear intellect, fair counsel, and calm discernment. Ideal for study and honest agreements.",ru:"Ясный разум, верный совет и спокойствие. Хорош для учёбы и честных договорённостей.",de:"Geistesklarheit, fairer Rat und ruhige Urteilskraft. Ideal für Studium und ehrliche Verträge.",fr:"Clarté d’esprit, juste conseil et discernement serein. Idéal pour l’étude et le dialogue.","zh-TW":"智慮澄澈、良言相助。極利研學、公正協商與冷靜辨析。"}},{id:"rubeus",rows:[2,1,2,2],planet:"♂",signIdx:7,element:"air",quality:"exiting",name:{es:"Rubeus (El Rojo)",en:"Rubeus (Red)",ru:"Рубеус (Красный)",de:"Rubeus (Das Rote)",fr:"Rubeus (Le Rouge)","zh-TW":"Rubeus（赤焰）"},kw:{es:"intensidad · pasión · inversión brusca",en:"intensity · passion · sudden turn",ru:"страсть · накал · резкий разворот",de:"Intensität · Leidenschaft · Umschwung",fr:"intensité · passion · revirement","zh-TW":"熾烈 · 激情 · 劇變"},meaning:{es:"Energía volcánica que exige templanza. Advierte contra el exceso, pero rompe inercias estancadas.",en:"Volcanic passion demanding composure. Warns against excess yet shatters stagnant inertia.",ru:"Бурная энергия, требующая выдержки. Предостерегает от крайностей, но ломает застой.",de:"Vulkanische Kraft, die Maß fordert. Warnt vor Übermaß, bricht jedoch Starre auf.",fr:"Énergie ardente exigeant maîtrise. Met en garde contre l’excès mais brise l’inertie.","zh-TW":"能量熾烈，考驗定力。戒忌衝動過度，然亦可破除陳腐僵局。"}},{id:"caput_draconis",rows:[2,1,1,1],planet:"☊",signIdx:5,element:"earth",quality:"entering",name:{es:"Caput Draconis (Cabeza del Dragón)",en:"Caput Draconis (Dragon’s Head)",ru:"Капут Драконис (Голова Дракона)",de:"Caput Draconis (Drachenkopf)",fr:"Caput Draconis (Tête du Dragon)","zh-TW":"Caput Draconis（龍首）"},kw:{es:"umbral favorable · nuevo ciclo · auge",en:"auspicious threshold · fresh cycle",ru:"благой порог · новый цикл · подъём",de:"günstige Schwelle · Neubeginn",fr:"seuil propice · nouveau cycle","zh-TW":"吉兆門戶 · 新局開啟"},meaning:{es:"Puerta que se abre hacia lo nuevo. Propicio para inicios, alianzas y crecimiento de buen augurio.",en:"A doorway opening to the new. Favors beginnings, fresh alliances, and auspicious growth.",ru:"Дверь в новое. Благоприятна для начинаний, союзов и доброго роста.",de:"Ein Tor ins Neue öffnet sich. Günstig für Anfänge, Bündnisse und Wachstum.",fr:"Une porte s’ouvre vers le neuf. Propice aux départs, alliances et élans heureux.","zh-TW":"祥瑞之門開啟。極利開創事業、締結新緣與踏入新循環。"}},{id:"cauda_draconis",rows:[1,1,1,2],planet:"☋",signIdx:8,element:"fire",quality:"exiting",name:{es:"Cauda Draconis (Cola del Dragón)",en:"Cauda Draconis (Dragon’s Tail)",ru:"Кауда Драконис (Хвост Дракона)",de:"Cauda Draconis (Drachenschwanz)",fr:"Cauda Draconis (Queue du Dragon)","zh-TW":"Cauda Draconis（龍尾）"},kw:{es:"cierre · destierro · despedida",en:"closure · banishing · release",ru:"завершение · очищение · уход",de:"Abschluss · Bannen · Loslösung",fr:"clôture · bannissement · départ","zh-TW":"收束 · 淨化驅離 · 告別"},meaning:{es:"Marca finales necesarios y purificación. Desfavorable para iniciar algo duradero; excelente para cerrar ciclos.",en:"Marks necessary endings and cleansing. Weak for launching long vows; strong for closure.",ru:"Знаменует нужное завершение и очищение. Сильна для закрытия старых циклов.",de:"Zeigt notwendige Abschlüsse und Reinigung. Stark für das Beenden alter Zyklen.",fr:"Marque des fins nécessaires et purification. Forte pour clore un chapitre.","zh-TW":"主舊局收尾與去蕪存菁。不宜新立長約，極利了結宿怨與斷捨離。"}},{id:"conjunctio",rows:[2,1,1,2],planet:"☿",signIdx:5,element:"air",quality:"fixed",name:{es:"Conjunctio (La Conjunción)",en:"Conjunctio (Conjunction)",ru:"Конъюнкцио (Соединение)",de:"Conjunctio (Verbindung)",fr:"Conjunctio (La Conjonction)","zh-TW":"Conjunctio（聚合）"},kw:{es:"reunión · contrato · convergencia",en:"meeting · contract · convergence",ru:"встреча · союз · сближение",de:"Begegnung · Vertrag · Verbindung",fr:"rencontre · contrat · convergence","zh-TW":"會合 · 盟約 · 匯聚"},meaning:{es:"Reúne lo separado: hallazgos, acuerdos, citas y fusión de talentos. Su tono se tiñe de las figuras vecinas.",en:"Unites what was parted: meetings, accords, recoveries, and shared craft. Colored by neighbors.",ru:"Соединяет разделённое: встречи, находки и союзы. Уточняется соседними фигурами.",de:"Vereint Getrenntes: Treffen, Verträge und Zusammenarbeit. Durch Nachbarn gefärbt.",fr:"Réunit ce qui était séparé : rencontres, accords et retrouvailles.","zh-TW":"離者復合，主會面、簽約與尋回失物，吉凶隨鄰宮卦象而轉化。"}},{id:"carcer",rows:[1,2,2,1],planet:"♄",signIdx:9,element:"earth",quality:"fixed",name:{es:"Carcer (El Recinto)",en:"Carcer (The Prison)",ru:"Карцер (Ограда)",de:"Carcer (Der Kerker)",fr:"Carcer (La Prison)","zh-TW":"Carcer（固守）"},kw:{es:"límite · pausa · protección sellada",en:"boundary · halt · sealed shelter",ru:"граница · пауза · защита",de:"Grenze · Stillstand · Schutzraum",fr:"limite · pause · abri scellé","zh-TW":"界線 · 停駐 · 固若金湯"},meaning:{es:"Demora o encierro protector. Pide respeto a los límites actuales; excelente para guardar secretos y conservar.",en:"Delay or protective enclosure. Honors firm boundaries; strong for privacy and safeguarding.",ru:"Пауза или охраняющий круг. Хороша для сохранения тайн и границ.",de:"Verzögerung oder schützender Rahmen. Stark für Diskretion und Bewahrung.",fr:"Délai ou enceinte protectrice. Propice à la discrétion et à la préservation.","zh-TW":"遲滯與防護之牆。宜守成藏鋒、尊重現有限制，亦利保密與守宅。"}}],Fa=new Map(aa.map(t=>[t.rows.join(""),t]));function je(t){const s=t.slice(0,4).map(l=>Number(l)===2?2:1);return Fa.get(s.join(""))||aa[0]}function K(t,s){const l=[0,1,2,3].map(o=>(t.rows[o]+s.rows[o])%2===0?2:1);return je(l)}function ta(t){return t.rows.reduce((s,l)=>s+l,0)}function Oa(t){let s=2166136261;const l=String(t||"cosmotheca");for(let o=0;o<l.length;o++)s^=l.charCodeAt(o),s=Math.imul(s,16777619);return()=>{s+=1831565813;let o=Math.imul(s^s>>>15,1|s);return o^=o+Math.imul(o^o>>>7,61|o),((o^o>>>14)>>>0)/4294967296}}function Z(t,s){return{id:t.id,rows:t.rows,planet:t.planet,signIdx:t.signIdx,element:t.element,quality:t.quality,dots:ta(t),name:re(t.name,s),keywords:re(t.kw,s),meaning:re(t.meaning,s)}}function Te({question:t="",manualRows:s=null,seed:l=null,lang:o=null}={}){const d=qe(o);let u;if(Array.isArray(s)&&s.length===16)u=s.map(h=>Math.max(1,Math.round(Number(h)||1))%2===0?2:1);else{const h=Oa(l??`${t}|${Date.now()}|${Math.random()}`);u=Array.from({length:16},()=>Math.floor(h()*19+5)%2===0?2:1)}const v=[0,1,2,3].map(h=>je(u.slice(h*4,h*4+4))),w=[0,1,2,3].map(h=>je(v.map(b=>b.rows[h]))),S=[K(v[0],v[1]),K(v[2],v[3]),K(w[0],w[1]),K(w[2],w[3])],T=K(S[0],S[1]),x=K(S[2],S[3]),C=K(T,x),j=K(C,v[0]),q=C.rows[0],W=[];T.rows[0]===q&&W.push("RW"),x.rows[0]===q&&W.push("LW"),S.forEach((h,b)=>{h.rows[0]===q&&(b<2&&W.includes("RW")||b>=2&&W.includes("LW"))&&W.push(`N${b+1}`)}),v.forEach((h,b)=>{const z=b<2?"N1":"N2";h.rows[0]===q&&W.includes(z)&&W.push(`M${b+1}`)}),w.forEach((h,b)=>{const z=b<2?"N3":"N4";h.rows[0]===q&&W.includes(z)&&W.push(`D${b+1}`)});const y=[...v,...w,...S].map((h,b)=>({house:b+1,slot:b<4?`M${b+1}`:b<8?`D${b-3}`:`N${b-7}`,...Z(h,d)})),p=Z(C,d),m=Z(T,d),f=Z(x,d),g=Z(j,d),k={es:`Juez: ${p.name} (${p.dots} puntos, par). Testigos: ${m.name} (derecho) y ${f.name} (izquierdo). Reconciliador: ${g.name}. ${p.meaning}`,en:`Judge: ${p.name} (${p.dots} dots, even). Witnesses: ${m.name} (right) & ${f.name} (left). Reconciler: ${g.name}. ${p.meaning}`,ru:`Судья: ${p.name} (${p.dots} т., чёт). Свидетели: ${m.name} и ${f.name}. Примиритель: ${g.name}. ${p.meaning}`,de:`Richter: ${p.name} (${p.dots} P., gerade). Zeugen: ${m.name} & ${f.name}. Versöhner: ${g.name}. ${p.meaning}`,fr:`Juge : ${p.name} (${p.dots} pts, pair). Témoins : ${m.name} et ${f.name}. Réconciliateur : ${g.name}. ${p.meaning}`,"zh-TW":`裁判（Judge）：${p.name}（${p.dots} 點，偶數成局）。右證：${m.name}；左證：${f.name}。調和星：${g.name}。${p.meaning}`};return{question:String(t||"").trim(),manual:!!(Array.isArray(s)&&s.length===16),rawRows:u,mothers:v.map(h=>Z(h,d)),daughters:w.map(h=>Z(h,d)),nieces:S.map(h=>Z(h,d)),rightWitness:m,leftWitness:f,judge:p,reconciler:g,judgeDotsEven:ta(C)%2===0,viaPuncti:W,houses:y,summary:k[d]||k.es}}function de(t,s,l,o,d=3.2,u=10,v=11){return t.rows.map((w,S)=>{const T=(l+S*u).toFixed(1);return w===1?`<circle cx="${s.toFixed(1)}" cy="${T}" r="${d}" fill="${o}"/>`:`<circle cx="${(s-v*.5).toFixed(1)}" cy="${T}" r="${d}" fill="${o}"/><circle cx="${(s+v*.5).toFixed(1)}" cy="${T}" r="${d}" fill="${o}"/>`}).join("")}const $e={rw:{es:"T. DER.",en:"R. WIT.",ru:"ПР. СВ.",de:"R. ZEU.",fr:"T. DR.","zh-TW":"右證"},lw:{es:"T. IZQ.",en:"L. WIT.",ru:"Л. СВ.",de:"L. ZEU.",fr:"T. G.","zh-TW":"左證"},judge:{es:"JUEZ",en:"JUDGE",ru:"СУДЬЯ",de:"RICHTER",fr:"JUGE","zh-TW":"裁判"},rec:{es:"RECONC.",en:"RECONC.",ru:"ПРИМИР.",de:"VERSÖHN.",fr:"RÉCONC.","zh-TW":"調和"}};function _a(t,{theme:s="noir",lang:l=null}={}){const o=qe(l),d=s==="ivory",u=d?"#f6f2e9":"#0b0b1a",v=d?"#efe9dc":"#131329",w=d?"rgba(122,92,28,0.34)":"rgba(223,192,130,0.32)",S=d?"#8c661c":"#dfc082",T=d?"#4d3ac7":"#a494ff",x=d?"#2d2312":"#efe7d4",C="'JetBrains Mono', 'Noto Sans TC', ui-monospace, monospace",j="'Cinzel', 'Noto Serif TC', Georgia, serif",q=`geo_sh_${(++ea).toString(36)}`,W=[{fig:t.daughters[3],lbl:"D4"},{fig:t.daughters[2],lbl:"D3"},{fig:t.daughters[1],lbl:"D2"},{fig:t.daughters[0],lbl:"D1"},{fig:t.mothers[3],lbl:"M4"},{fig:t.mothers[2],lbl:"M3"},{fig:t.mothers[1],lbl:"M2"},{fig:t.mothers[0],lbl:"M1"}],y=[{fig:t.nieces[3],lbl:"N4"},{fig:t.nieces[2],lbl:"N3"},{fig:t.nieces[1],lbl:"N2"},{fig:t.nieces[0],lbl:"N1"}],p=560,m=310,f=16,g=(p-f*2)/8,k=new Set(t.viaPuncti||[]),h=W.map((A,se)=>{const H=f+se*g,R=k.has(A.lbl);return`
      <rect x="${H}" y="14" width="${g}" height="68" fill="${R?d?"rgba(77,58,199,0.09)":"rgba(164,148,255,0.12)":v}" stroke="${w}"/>
      <text x="${H+g/2}" y="27" text-anchor="middle" font-family="${C}" font-size="8.5" fill="${R?T:S}">${A.lbl}</text>
      ${de(A.fig,H+g/2,37,R?T:x,3,10,11)}
    `}).join(""),b=y.map((A,se)=>{const H=f+se*(g*2),R=k.has(A.lbl);return`
      <rect x="${H}" y="82" width="${g*2}" height="68" fill="${R?d?"rgba(77,58,199,0.09)":"rgba(164,148,255,0.12)":v}" stroke="${w}"/>
      <text x="${H+g}" y="95" text-anchor="middle" font-family="${C}" font-size="8.5" fill="${R?T:S}">${A.lbl}</text>
      ${de(A.fig,H+g,105,R?T:x,3.2,10,12)}
    `}).join(""),z=[{fig:t.leftWitness,lbl:re($e.lw,o),code:"LW"},{fig:t.rightWitness,lbl:re($e.rw,o),code:"RW"}].map((A,se)=>{const H=f+se*(g*4),R=k.has(A.code);return`
      <rect x="${H}" y="150" width="${g*4}" height="70" fill="${R?d?"rgba(77,58,199,0.09)":"rgba(164,148,255,0.12)":v}" stroke="${w}"/>
      <text x="${H+g*2}" y="164" text-anchor="middle" font-family="${C}" font-size="8.8" fill="${R?T:S}">${O(A.lbl)}</text>
      ${de(A.fig,H+g*2,175,R?T:x,3.4,10.5,13)}
    `}).join(""),L=f,he=f+g*5.6,ce=g*5.4,be=g*2.4;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p} ${m}" id="${q}" class="geo-shield-svg" role="img" aria-label="${O(t.judge.name)}">
  <rect width="${p}" height="${m}" rx="16" fill="${u}" stroke="${w}" stroke-width="1.2"/>
  ${h}
  ${b}
  ${z}
  <rect x="${L}" y="220" width="${ce}" height="76" fill="${v}" stroke="${S}" stroke-width="1.6"/>
  <text x="${L+ce/2}" y="236" text-anchor="middle" font-family="${j}" font-size="10.5" letter-spacing="1.6" fill="${S}">${O(re($e.judge,o))} · ${O(t.judge.name)}</text>
  ${de(t.judge,L+ce/2,248,S,3.7,11,15)}
  <rect x="${he}" y="220" width="${be}" height="76" fill="${v}" stroke="${w}" stroke-dasharray="4 3"/>
  <text x="${he+be/2}" y="236" text-anchor="middle" font-family="${C}" font-size="8.5" fill="${T}">${O(re($e.rec,o))}</text>
  ${de(t.reconciler,he+be/2,248,T,3.2,10.5,12)}
</svg>`}function Ga(t,{theme:s="noir",lang:l=null}={}){const o=qe(l),d=s==="ivory",u=d?"#f6f2e9":"#0b0b1a",v=d?"#efe9dc":"#131329",w=d?"rgba(122,92,28,0.34)":"rgba(223,192,130,0.32)",S=d?"#8c661c":"#dfc082",T=d?"#2d2312":"#efe7d4",x="'JetBrains Mono', 'Noto Sans TC', ui-monospace, monospace",C="'Cinzel', 'Noto Serif TC', Georgia, serif",j=`geo_hs_${(++ea).toString(36)}`,q=t.houses||[],y=[{h:1,x:10,y:150,w:92,hgt:100},{h:2,x:10,y:252,w:92,hgt:68},{h:3,x:10,y:322,w:92,hgt:68},{h:4,x:104,y:312,w:192,hgt:78},{h:5,x:298,y:322,w:92,hgt:68},{h:6,x:298,y:252,w:92,hgt:68},{h:7,x:298,y:150,w:92,hgt:100},{h:8,x:298,y:80,w:92,hgt:68},{h:9,x:298,y:10,w:92,hgt:68},{h:10,x:104,y:10,w:192,hgt:78},{h:11,x:10,y:10,w:92,hgt:68},{h:12,x:10,y:80,w:92,hgt:68}].map(p=>{const m=q[p.h-1];if(!m)return"";const f=p.x+p.w/2,g=[1,4,7,10].includes(p.h);return`
      <rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.hgt}" rx="6" fill="${v}" stroke="${g?S:w}" stroke-width="${g?1.4:1}"/>
      <text x="${p.x+7}" y="${p.y+13}" font-family="${x}" font-size="8.5" fill="${S}">H${p.h} · ${m.slot}</text>
      ${de(m,f,p.y+24,T,2.7,9,10)}
      <text x="${f}" y="${p.y+p.hgt-7}" text-anchor="middle" font-family="${x}" font-size="7.5" fill="${S}">${O(m.name.split(" ")[0].slice(0,12))}</text>
    `}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" id="${j}" class="geo-houses-svg" role="img" aria-label="12 Houses Geomantic Chart">
  <rect width="400" height="400" rx="16" fill="${u}" stroke="${w}" stroke-width="1.2"/>
  ${y}
  <rect x="108" y="94" width="184" height="212" rx="10" fill="${u}" stroke="${S}" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="200" y="152" text-anchor="middle" font-family="${C}" font-size="11" letter-spacing="2" fill="${S}">${O(re($e.judge,o))}</text>
  ${de(t.judge,200,174,S,4,13,16)}
  <text x="200" y="242" text-anchor="middle" font-family="${C}" font-size="10.5" fill="${T}">${O(t.judge.name)}</text>
  <text x="200" y="264" text-anchor="middle" font-family="${x}" font-size="8.5" fill="${S}">${O(t.judge.planet)} · ${O(t.judge.keywords.split("·")[0].trim())}</text>
</svg>`}const na="inner_oraculum_oracle_history_v1",ra=24,sa=new Set(["tarot","spanish","iching","runes","pendulum","geomancy","lenormand","ogham","astragaloi","kaucim"]),Xe=["general","love","work","energy","dreams"],Ja={general:"✨",love:"💗",work:"💼",energy:"🌿",dreams:"🌙"};let i="tarot",ke=!1,ze=!1,Qe=null,D=null,_=null,ie=null,Y=null,ue=null,G=null,X=null,Q=null,pe=null,ge=null,I=null,B=Array(16).fill(0),P=0,ve="shield",$="",E="forecast",ee="general",J="rws",oe="full",ae="triad",le="40",te="norn",V="line3",ne="triskel";function me(){try{const t=localStorage.getItem(na),s=t?JSON.parse(t):[];return Array.isArray(s)?s.filter(l=>sa.has(l?.mode)):[]}catch{return[]}}function ia(t){try{localStorage.setItem(na,JSON.stringify(t.slice(0,ra)))}catch{}}function N(t){const s=me().filter(l=>!(l.mode===t.mode&&l.drawSeed===t.drawSeed));s.unshift(t),ia(s)}const n=t=>String(t||"").replace(/[<>&"]/g,s=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[s]);function Le(t){return t==="spanish"?"🂡":t==="iching"?"☯":t==="runes"?"ᛟ":t==="pendulum"?"❖":t==="geomancy"?"⁖":t==="lenormand"?"🃏":t==="ogham"?"🌿":t==="astragaloi"?"🎲":t==="kaucim"?"🎋":"◈"}function Va(){let t=document.getElementById("oracle-card-lightbox");return t||(t=document.createElement("dialog"),t.id="oracle-card-lightbox",t.className="studio-dialog card-lightbox-dialog",t.setAttribute("closedby","any"),t.setAttribute("aria-labelledby","lightbox-card-title"),t.innerHTML=`
    <div class="lightbox-inner">
      <div class="lightbox-head">
        <h3 id="lightbox-card-title" class="lightbox-title"></h3>
        <button type="button" class="icon-btn" id="lightbox-close-btn" aria-label="${n(a("close"))}">✕</button>
      </div>
      <div class="lightbox-stage">
        <img id="lightbox-card-img" class="lightbox-img" alt="" />
      </div>
      <p id="lightbox-card-meta" class="lightbox-meta"></p>
      <p id="lightbox-card-msg" class="lightbox-msg"></p>
    </div>
  `,document.body.appendChild(t),t.querySelector("#lightbox-close-btn")?.addEventListener("click",()=>t.close()),"closedBy"in HTMLDialogElement.prototype||t.addEventListener("click",s=>{if(s.target!==t)return;const l=t.getBoundingClientRect();l.top<=s.clientY&&s.clientY<=l.top+l.height&&l.left<=s.clientX&&s.clientX<=l.left+l.width||t.close()}),t)}function Ce({src:t,title:s,meta:l,message:o,reversed:d=!1,isSpanish:u=!1}){const v=Va(),w=v.querySelector("#lightbox-card-img");v.querySelector("#lightbox-card-title").textContent=s||"",v.querySelector("#lightbox-card-meta").textContent=l||"",v.querySelector("#lightbox-card-msg").textContent=o||"",w.src=t,w.alt=s||"",w.classList.toggle("is-reversed",!!d),w.classList.toggle("is-spanish",!!u),v.open||v.showModal()}function M(t,s,l,o={}){const d=l.theme==="ivory"?"ivory":"noir",u=ye(),v=De(),w=v.traditionPath||"eclectic",S=Wa(w,u);if(o.initialConfig){const e=o.initialConfig;e.mode&&sa.has(e.mode)&&(i=e.mode,ke=!0),e.focus&&Xe.includes(e.focus)&&(ee=e.focus,ze=!0),typeof e.intention=="string"&&e.intention.trim()&&($=e.intention.trim())}else w!==Qe&&!ke&&(i=Ta(w).oracleMode||"tarot"),ze||(ee=ka(v.focus,v.relationshipStatus));Qe=w;const T=s.shownParts,x=`${T.year}-${String(T.month).padStart(2,"0")}-${String(T.day).padStart(2,"0")}`,C=(v.checkins||[]).find(e=>(!e.profileId||e.profileId===l.primaryProfile?.id)&&e.dateStr===x),j=String(C?.intention||"").trim(),q=me(),W=d==="ivory"?ja:qa,y=i==="tarot"&&D?Be(s,l.primaryProfile,{intention:D.intention,spread:D.spread,focus:D.focus,deck:D.deck,deckPool:D.deckPool,drawSeed:D.drawSeed,lang:u}):null,p=i==="spanish"&&_?Ye(s,l.primaryProfile,{intention:_.intention,spread:_.spread,pool:_.pool,drawSeed:_.drawSeed,lang:u}):null,m=i==="iching"&&ie?Ee(s,l.primaryProfile,{intention:ie.intention,drawSeed:ie.drawSeed,lang:u}):null,f=i==="runes"&&Y?He(s,l.primaryProfile,{intention:Y.intention,spread:Y.spread,drawSeed:Y.drawSeed,lang:u}):null,g=i==="pendulum"&&ue?Ne(s,l.primaryProfile,{question:ue.intention,drawSeed:ue.drawSeed,lang:u}):null,k=i==="geomancy"&&G?Te({question:G.intention,manualRows:G.manualRows||null,seed:G.drawSeed,lang:u}):null,h=i==="lenormand"&&X?Oe(s,l.primaryProfile,{intention:X.intention,spread:X.spread,drawSeed:X.drawSeed,lang:u}):null,b=i==="ogham"&&Q?_e(s,l.primaryProfile,{intention:Q.intention,spread:Q.spread,drawSeed:Q.drawSeed,lang:u}):null,z=i==="astragaloi"&&pe?Ge(s,l.primaryProfile,{question:pe.intention,drawSeed:pe.drawSeed,lang:u}):null,L=i==="kaucim"&&ge?Je(s,l.primaryProfile,{question:ge.intention,drawSeed:ge.drawSeed,lang:u}):null,he=!!(y||p||m||f||g||k||h||b||z||L),ce=J==="marseille"?a("oracleDeckCreditMarseille"):a("oracleDeckCreditRws"),be=La(),A=y?`
      <div class="oracle-spread-grid is-${y.spread}">
        ${y.cards.map((e,r)=>`
          <article class="ornate-plate oracle-card">
            <span class="oracle-position-kicker">${n(e.position)}</span>
            <button type="button" class="oracle-art-btn" data-zoom-tarot="${r}" title="${n(a("oracleZoomCard"))}" aria-label="${n(a("oracleZoomCard"))}: ${n(e.arcana.name)}">
              <img src="${n(e.arcana.imageUrl)}" alt="${n(e.arcana.name)}${e.reversed?" (℞)":""}" class="oracle-real-img ${e.reversed?"is-reversed":""}" loading="eager" decoding="async" />
            </button>
            <span class="oracle-numeral">${n(e.arcana.numeral)}${e.reversed?" · ℞":""}</span>
            <h3 class="oracle-arcana-name">${n(e.arcana.name)}</h3>
            <span class="oracle-keywords">${n(e.arcana.keywords)}</span>
            <p class="oracle-prose">${n(e.message)}</p>
          </article>
        `).join("")}
      </div>

      <section class="ornate-plate oracle-forecast-box">
        <div class="insp-title">
          <span>✦ ${a("oracleForecastHead")}</span>
          <span class="oracle-timing-pill">⏳ ${n(y.timing)}</span>
        </div>
        <p class="oracle-forecast-lead">${n(y.prediction)}</p>
        <div class="oracle-mini-grid">
          <div class="oracle-mini-card">
            <span class="trad-sub">💗 ${a("oracleFocus_love")}</span>
            <p>${n(y.loveForecast)}</p>
          </div>
          <div class="oracle-mini-card">
            <span class="trad-sub">💼 ${a("oracleFocus_work")}</span>
            <p>${n(y.workForecast)}</p>
          </div>
          <div class="oracle-mini-card">
            <span class="trad-sub">✨ ${a("oracleSignHead")}</span>
            <p>${n(y.signToWatch)}</p>
          </div>
          <div class="oracle-mini-card">
            <span class="trad-sub">🕯️ ${a("oracleWitchTipHead")}</span>
            <p>${n(y.witchTip)}</p>
          </div>
        </div>
        <div class="view-actions-inline" style="margin-top:12px">
          <button type="button" class="primary-btn" id="oracle-export-card">${a("oracleExportCard")}</button>
          <button type="button" class="ghost-btn" id="oracle-save-journal">${a("oracleSaveJournal")}</button>
          <button type="button" class="ghost-btn" id="oracle-listen-hour">${a("oracleListenHour")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-planner>+ ${a("oracleToPlannerBtn")}</button>
        </div>
      </section>

      <div class="sacred-divider">◇ ${a("oracleSynthesisHead")} ◇</div>
      <div class="oracle-synthesis-grid">
        <article class="trad-card">
          <div class="trad-sub">${a("oracleHexHead")} · #${y.hexagram.number}</div>
          <div class="oracle-hex-box">
            ${Se(y.hexagram,{theme:d,width:68,height:54})}
            <div style="min-width:0">
              <div class="oracle-hex-char">${y.hexagram.char}</div>
              <h4 class="reading-card-title">${n(y.hexagram.name)}</h4>
            </div>
          </div>
          <p class="reading-copy">${n(y.hexagram.advice)}</p>
        </article>
        <article class="trad-card">
          <div class="trad-sub">${a("oracleCelestialSeal")}</div>
          <p class="oracle-prose" style="color:var(--text-1)">${n(y.synthesis)}</p>
          <div class="journal-stamps">
            <span>${n(y.planetaryHourLabel)}</span>
            <span>${n(y.dateStr)}</span>
          </div>
        </article>
      </div>
      <p class="oracle-credit">${n(ce)}</p>
    `:(()=>{const e=Array.from({length:11},(U,F)=>{const Sa=((F-5)*5.2).toFixed(1),xa=Math.round(Math.pow(F-5,2)*1.45);return`<button type="button" class="tarot-arc-card" data-arc-draw="${F}" style="--arc-deg:${Sa}deg;--arc-y:${xa}px;z-index:${F===5?12:F+1}" aria-label="${n(a("oracleDrawBtn"))} (${F+1})"><img src="${n(be)}" alt="" decoding="async" /></button>`}).join(""),c=(E==="single"?[a("tarotSlotPresent")]:E==="cross"?[a("tarotSlotPast"),a("tarotSlotPresent"),a("tarotSlotFuture"),"IV","V"]:[a("tarotSlotPast"),a("tarotSlotPresent"),a("tarotSlotFuture")]).map((U,F)=>`<div class="tarot-drop-slot"><span>${F+1}</span><span>${n(U)}</span></div>`).join("");return`
      <div class="ornate-plate oracle-idle">
        <div class="tarot-arc-stage" role="group" aria-label="${n(a("oracleIdleTitle"))}">
          ${e}
        </div>
        <div class="tarot-drop-slots" aria-hidden="true">
          ${c}
        </div>
        <h3 class="reading-card-title">${a("oracleIdleTitle")}</h3>
        <p class="oracle-prose" style="max-width:50ch">${n(a("tarotArcHint"))}</p>
        <button type="button" class="primary-btn" id="oracle-quick-draw">${a("oracleDrawBtn")}</button>
        <p class="oracle-credit">${n(ce)}</p>
      </div>
    `})(),se=p?`
      <div class="oracle-spread-grid is-${p.spread}">
        ${p.cards.map((e,r)=>`
          <article class="ornate-plate oracle-card">
            <span class="oracle-position-kicker">${n(e.position)}</span>
            <button type="button" class="oracle-art-btn is-spanish" data-zoom-spanish="${r}" title="${n(a("oracleZoomCard"))}" aria-label="${n(a("oracleZoomCard"))}: ${n(e.card.name)}">
              <img src="${n(e.card.imageUrl)}" alt="${n(e.card.name)}${e.reversed?" (℞)":""}" class="oracle-real-img is-spanish ${e.reversed?"is-reversed":""}" loading="eager" decoding="async" />
            </button>
            <span class="oracle-numeral">${e.reversed?"℞ · ":""}${n(e.card.keywords)}</span>
            <h3 class="oracle-arcana-name">${n(e.card.name)}</h3>
            <p class="oracle-prose">${n(e.message)}</p>
          </article>
        `).join("")}
      </div>
      <section class="ornate-plate oracle-forecast-box">
        <div class="insp-title">
          <span>🂡 ${a("spanishSynthHead")}</span>
          <span class="oracle-timing-pill">⏳ ${n(p.timing)}</span>
        </div>
        <p class="oracle-forecast-lead">${n(p.synthesis)}</p>
        <div class="journal-stamps">
          <span>${n(p.planetaryHourLabel)}</span>
          <span>${n(p.dateStr)}</span>
        </div>
        <div class="view-actions-inline" style="margin-top:10px">
          <button type="button" class="primary-btn" id="spanish-export-card">${a("oracleExportCard")}</button>
          <button type="button" class="ghost-btn" id="spanish-save-journal">${a("oracleSaveJournal")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-planner>+ ${a("oracleToPlannerBtn")}</button>
        </div>
      </section>
      <p class="oracle-credit">${n(a("spanishDeckCredit"))}</p>
    `:`
      <div class="ornate-plate oracle-idle">
        <div class="oracle-idle-fan is-spanish" aria-hidden="true">
          <img src="${n(We("copas_01"))}" alt="" class="fan-card is-left" />
          <img src="${n(Ha)}" alt="" class="fan-card is-center" />
          <img src="${n(We("oros_07"))}" alt="" class="fan-card is-right" />
        </div>
        <h3 class="reading-card-title">${a("spanishIdleTitle")}</h3>
        <p class="oracle-prose" style="max-width:50ch">${a("spanishIdleBody")}</p>
        <button type="button" class="primary-btn" id="oracle-quick-draw">${a("spanishDrawBtn")}</button>
        <p class="oracle-credit">${n(a("spanishDeckCredit"))}</p>
      </div>
    `,H=m?`
      <section class="ornate-plate oracle-forecast-box">
        <div class="iching-hex-pair">
          <article class="iching-hex-panel">
            <span class="oracle-position-kicker">${a("ichingPrimaryHead")} · #${m.primaryHex.number}</span>
            <div class="oracle-hex-box" style="margin-top:10px">
              ${Se(m.primaryHex,{theme:d,width:88,height:70})}
              <div style="min-width:0">
                <div class="oracle-hex-char" style="font-size:38px">${m.primaryHex.char}</div>
                <h3 class="oracle-arcana-name" style="margin:2px 0 0">${n(m.primaryHex.pinyin)} · ${n(m.primaryHex.name)}</h3>
                <span class="trad-sub">${n(m.primaryHex.upperName)} / ${n(m.primaryHex.lowerName)}</span>
              </div>
            </div>
            <p class="oracle-prose" style="margin-top:10px">${n(m.advice)}</p>
          </article>
          ${m.transformedHex?`
            <article class="iching-hex-panel is-mutated">
              <span class="oracle-position-kicker">${a("ichingMutatedHead")} · #${m.transformedHex.number}</span>
              <div class="oracle-hex-box" style="margin-top:10px">
                ${Se(m.transformedHex,{theme:d,width:88,height:70})}
                <div style="min-width:0">
                  <div class="oracle-hex-char" style="font-size:38px">${m.transformedHex.char}</div>
                  <h3 class="oracle-arcana-name" style="margin:2px 0 0">${n(m.transformedHex.pinyin)} · ${n(m.transformedHex.name)}</h3>
                  <span class="trad-sub">${n(m.transformedHex.upperName)} / ${n(m.transformedHex.lowerName)}</span>
                </div>
              </div>
              <p class="oracle-prose" style="margin-top:10px">${n(m.transformedHex.advice)}</p>
            </article>
          `:`
            <article class="iching-hex-panel">
              <span class="oracle-position-kicker">${a("ichingMutatedHead")}</span>
              <p class="oracle-prose" style="margin-top:12px">${a("ichingNoChange")}</p>
            </article>
          `}
        </div>
        <p class="oracle-forecast-lead" style="margin-top:8px">${n(m.synthesis)}</p>
        <div class="insp-title" style="margin-top:6px">
          <span>${a("ichingThrowsHead")}</span>
          <span class="oracle-timing-pill">⏳ ${n(m.timing)}</span>
        </div>
        <div class="iching-coins-list">
          ${[...m.throws].reverse().map(e=>`
            <div class="iching-throw-row ${e.changing?"is-changing":""}">
              <span class="iching-line-num">L${e.lineNum}</span>
              <div class="iching-coin-trio">
                ${e.coins.map(r=>`<img src="${r===3?xe:Re}" alt="${r===3?"Yang (3)":"Yin (2)"}" class="iching-coin-img" loading="eager" />`).join("")}
              </div>
              <span class="iching-line-sum">${e.sum}</span>
              <span class="iching-line-lbl">${n(e.label)}${e.changing?" · ★":""}</span>
            </div>
          `).join("")}
        </div>
        <div class="view-actions-inline" style="margin-top:12px">
          <button type="button" class="primary-btn" id="iching-export-card">${a("oracleExportCard")}</button>
          <button type="button" class="ghost-btn" id="iching-save-journal">${a("oracleSaveJournal")}</button>
          <button type="button" class="ghost-btn" id="iching-listen-hour">${a("oracleListenHour")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-planner>+ ${a("oracleToPlannerBtn")}</button>
        </div>
      </section>
    `:`
      <div class="ornate-plate oracle-idle">
        <div class="iching-idle-coins" aria-hidden="true">
          <img src="${xe}" alt="" class="iching-coin-idle" />
          <img src="${Re}" alt="" class="iching-coin-idle" />
          <img src="${xe}" alt="" class="iching-coin-idle" />
        </div>
        <h3 class="reading-card-title">${a("ichingIdleTitle")}</h3>
        <p class="oracle-prose" style="max-width:50ch">${a("ichingIdleBody")}</p>
        <button type="button" class="primary-btn" id="oracle-quick-draw">${a("ichingDrawBtn")}</button>
      </div>
    `,R=f?`
      <div class="oracle-spread-grid is-${f.spread}">
        ${f.runes.map(e=>`
          <article class="ornate-plate oracle-card rune-card">
            <span class="oracle-position-kicker">${n(e.position)}</span>
            <div class="rune-stone-plate ${f.spread==="odin_cross"?"is-compact":""}">
              <img src="${W}" alt="" class="rune-stone-img" loading="eager" />
              <div class="rune-stone-glyph">${Ae(e.rune,{theme:d,size:f.spread==="odin_cross"?68:88,reversed:e.reversed})}</div>
            </div>
            <span class="oracle-numeral">${e.reversed?"℞ · ":""}${n(e.rune.keywords)}</span>
            <h3 class="oracle-arcana-name">${n(e.rune.name)} <span style="color:var(--gold)">${e.rune.glyph}</span></h3>
            <p class="oracle-prose">${n(e.message)}</p>
          </article>
        `).join("")}
      </div>
      <section class="ornate-plate oracle-forecast-box">
        <div class="insp-title">
          <span>◇ ${a("oracleSynthesisHead")}</span>
          ${f.timing?`<span class="oracle-timing-pill">⏳ ${n(f.timing)}</span>`:""}
        </div>
        <p class="oracle-forecast-lead">${n(f.synthesis)}</p>
        ${f.talismanTip?`<p class="oracle-witch-line">✦ ${n(f.talismanTip)}</p>`:""}
        <div class="journal-stamps"><span>${n(f.planetaryHourLabel)}</span><span>${n(f.dateStr)}</span></div>
        <div class="view-actions-inline" style="margin-top:10px">
          <button type="button" class="primary-btn" id="rune-export-card">${a("oracleExportCard")}</button>
          <button type="button" class="ghost-btn" id="rune-save-journal">${a("oracleSaveJournal")}</button>
          <button type="button" class="ghost-btn" id="rune-listen-hour">${a("oracleListenHour")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-planner>+ ${a("oracleToPlannerBtn")}</button>
        </div>
      </section>
    `:`
      <div class="ornate-plate oracle-idle">
        <div class="rune-stone-plate is-idle" aria-hidden="true">
          <img src="${W}" alt="" class="rune-stone-img" />
          <div class="rune-stone-glyph">${Ae({path:"M30 14 L46 32 L18 68 M30 14 L14 32 L42 68"},{theme:d,size:78})}</div>
        </div>
        <h3 class="reading-card-title">${a("runeIdleTitle")}</h3>
        <p class="oracle-prose" style="max-width:48ch">${a("runeIdleBody")}</p>
        <button type="button" class="primary-btn" id="oracle-quick-draw">${a("runeDrawBtn")}</button>
      </div>
    `,oa=g?`
      <article class="ornate-plate pendulum-stage">
        <div class="pendulum-crystal-stage is-swinging" style="--swing-deg:${g.swingAngleDeg}deg">
          ${Ie(g,{theme:d,size:220})}
          <div class="pendulum-crystal-pivot">
            <img src="${Me}" alt="" class="pendulum-crystal-img" loading="eager" />
          </div>
        </div>
        <div class="pendulum-verdict is-${g.tone}">
          <span class="oracle-position-kicker">${a("pendResultHead")} · ${g.confidencePct}%</span>
          <h3 class="pendulum-verdict-title">${n(g.verdictLabel)}</h3>
          ${g.question?`<p class="pendulum-question">“${n(g.question)}”</p>`:""}
          <p class="oracle-forecast-lead">${n(g.summary)}</p>
          <div class="oracle-mini-grid">
            <div class="oracle-mini-card">
              <span class="trad-sub">⏳ ${a("oracleTimingHead")}</span>
              <p>${n(g.timing)}</p>
            </div>
            <div class="oracle-mini-card">
              <span class="trad-sub">☽ ${a("pendMoonNote")}</span>
              <p>${n(g.whyMoon)}</p>
            </div>
          </div>
          <p class="oracle-witch-line">✦ ${n(g.witchTip)}</p>
          <div class="view-actions-inline" style="margin-top:10px;justify-content:center">
            <button type="button" class="primary-btn" id="pend-export-card">${a("oracleExportCard")}</button>
            <button type="button" class="ghost-btn" id="pend-save-journal">${a("oracleSaveJournal")}</button>
            <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
            <button type="button" class="ghost-btn" data-oracle-to-planner>+ ${a("oracleToPlannerBtn")}</button>
          </div>
        </div>
      </article>
    `:`
      <div class="ornate-plate oracle-idle">
        <div class="pendulum-crystal-stage is-idle" aria-hidden="true">
          ${Ie({swingAngleDeg:0},{theme:d,size:200})}
          <div class="pendulum-crystal-pivot">
            <img src="${Me}" alt="" class="pendulum-crystal-img" />
          </div>
        </div>
        <h3 class="reading-card-title">${a("pendIdleTitle")}</h3>
        <p class="oracle-prose" style="max-width:50ch">${a("pendIdleBody")}</p>
        <button type="button" class="primary-btn" id="oracle-quick-draw">${a("pendDrawBtn")}</button>
      </div>
    `,la=B.filter(e=>e>0).length,da=k?`
      <article class="ornate-plate geomancy-result">
        <div class="geomancy-res-head">
          <div>
            <div class="reading-kicker">⁖ ${n(a("oracleTabGeomancy"))} · ${k.manual?n(a("geoManualTag")):n(a("geoInstantTag"))}</div>
            <h3 class="reading-headline" style="color:var(--gold);margin:4px 0">${n(k.judge.name)}</h3>
            <span class="trad-sub">${n(k.judge.planet)} · ${n(k.judge.keywords)}</span>
          </div>
          <div class="seg-group" role="group" aria-label="Geomancy chart view">
            <button type="button" class="ghost-btn ${ve==="shield"?"active":""}" data-geo-view="shield">${n(a("geoViewShield"))}</button>
            <button type="button" class="ghost-btn ${ve==="houses"?"active":""}" data-geo-view="houses">${n(a("geoViewHouses"))}</button>
          </div>
        </div>

        <div class="geomancy-svg-stage">
          ${ve==="houses"?Ga(k,{theme:d,lang:u}):_a(k,{theme:d,lang:u})}
        </div>

        <p class="oracle-prose" style="margin-top:10px">${n(k.summary)}</p>

        <div class="oracle-pair-grid">
          <div class="oracle-mini-card">
            <span class="trad-sub">${n(a("geoWitnessesLbl"))}</span>
            <p><strong>${n(k.rightWitness.name)}</strong> / ${n(k.leftWitness.name)}</p>
          </div>
          <div class="oracle-mini-card">
            <span class="trad-sub">${n(a("geoReconcilerLbl"))}</span>
            <p><strong>${n(k.reconciler.name)}</strong> · Via: ${n(k.viaPuncti.join(" → ")||"—")}</p>
          </div>
        </div>

        <div class="view-actions-inline" style="margin-top:12px;justify-content:center">
          <button type="button" class="primary-btn" id="geo-save-journal">${a("oracleSaveJournal")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
          <button type="button" class="ghost-btn" id="geo-reset-pad">⁖ ${n(a("geoNewCastBtn"))}</button>
        </div>
      </article>
    `:`
      <div class="ornate-plate geo-sand-panel">
        <div class="reading-kicker">⁖ ${n(a("geoSandTitle"))} · ${n(a("geoRowCounter",{n:Math.min(16,P+1)}))}</div>
        <p class="oracle-prose" style="max-width:56ch;margin:4px auto 12px;text-align:center">${n(a("geoSandSub"))}</p>
        <button type="button" class="geo-sand-pad" id="geo-sand-tap" aria-label="${n(a("geoTapHint"))}">
          <span class="geo-sand-hint">${n(a("geoTapHint"))}</span>
          <span class="geo-sand-count">${B[P]?"• ".repeat(Math.min(16,B[P])).trim():"—"}</span>
          <span class="trad-sub">${B[P]||0} ${B[P]?B[P]%2===0?"(••)":"(•)":""}</span>
        </button>
        <div class="geo-sand-grid" aria-label="16 sand rows">
          ${B.map((e,r)=>`
            <span class="geo-sand-cell ${r===P?"is-cur":e>0?"is-done":""}">
              <small>${r+1}</small>
              <strong>${e===0?"·":e%2===0?"••":"•"}</strong>
            </span>
          `).join("")}
        </div>
        <div class="view-actions-inline" style="justify-content:center;margin-top:12px">
          <button type="button" class="ghost-btn" id="geo-next-row" ${B[P]===0?"disabled":""}>${n(P<15?a("geoNextRowBtn"):a("geoCastPadBtn"))} →</button>
          <button type="button" class="ghost-btn" id="geo-clear-pad">${n(a("geoResetPadBtn"))}</button>
          <button type="button" class="primary-btn" id="oracle-quick-draw">⁖ ${n(a("geoInstantBtn"))}</button>
        </div>
        ${la===16?`<div style="text-align:center;margin-top:8px"><button type="button" class="primary-btn" id="geo-cast-manual">⁖ ${n(a("geoCastPadBtn"))}</button></div>`:""}
      </div>
    `,ca=h?`
      <div class="lenormand-grid is-${h.spread}">
        ${h.cards.map((e,r)=>`
          <article class="ornate-plate lenormand-card">
            <span class="oracle-position-kicker">${n(e.position)}</span>
            <button type="button" class="oracle-art-btn" data-zoom-lenormand="${r}" title="${n(a("oracleZoomCard"))}" aria-label="${n(a("oracleZoomCard"))}: ${n(e.name)}">
              <div class="lenormand-svg-wrap">${fe(e.card,{theme:d,lang:u})}</div>
            </button>
            <strong class="oracle-arcana-name" style="font-size:15px">${e.card.num}. ${n(e.name)}</strong>
            <span class="oracle-keywords">${n(e.keywords)}</span>
            ${h.spread!=="box9"?`<p class="oracle-prose">${n(e.meaning)}</p>`:""}
          </article>
        `).join("")}
      </div>
      <section class="ornate-plate oracle-forecast-box" style="margin-top:14px">
        <div class="insp-title">
          <span>🃏 ${n(a("lenormandCenterHead"))}</span>
          <span class="oracle-timing-pill">${n(h.centerTheme)}</span>
        </div>
        ${h.pairs.length?`
          <div class="lenormand-pairs-list">
            <span class="trad-sub">${n(a("lenormandPairsHead"))}</span>
            ${h.pairs.map(e=>`
              <div class="lenormand-pair-row">
                <strong>${e.mirror?"⟷ ":""}${n(e.pairLabel)}</strong>
                <span>${n(e.synthesis)}</span>
              </div>
            `).join("")}
          </div>
        `:`<p class="oracle-forecast-lead">${n(h.cards[0].meaning)}</p>`}
        <div class="view-actions-inline" style="margin-top:12px">
          <button type="button" class="ghost-btn" id="lenormand-save-journal">${a("oracleSaveJournal")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-planner>+ ${a("oracleToPlannerBtn")}</button>
        </div>
      </section>
    `:`
      <section class="ornate-plate oracle-empty-stage">
        <div class="lenormand-preview-fan">
          <div class="lenormand-svg-wrap mini">${fe({num:16,id:"stars",pip:"6♥",suit:"H",polarity:"positive",name:{[u]:a("oracleTabLenormand")},timing:{[u]:"1799"}},{theme:d,lang:u})}</div>
          <div class="lenormand-svg-wrap mini">${fe({num:33,id:"key",pip:"8♦",suit:"D",polarity:"positive",name:{[u]:"36"},timing:{[u]:"Lenormand"}},{theme:d,lang:u})}</div>
        </div>
        <p class="reading-copy" style="max-width:520px;margin:10px auto 0">${n(a("lenormandEmptyDesc"))}</p>
      </section>
    `,ua=b?`
      <div class="ogham-cast-grid is-${b.spread}">
        ${b.fews.map(e=>`
          <article class="ornate-plate ogham-stave-card">
            <span class="oracle-position-kicker">${n(e.position)}</span>
            <div class="ogham-svg-wrap">${Fe(e.few,{theme:d,lang:u})}</div>
            <span class="trad-sub">${n(e.season)} · Aicme ${e.few.aicme}</span>
            <span class="oracle-keywords">${n(e.keywords)}</span>
            <p class="oracle-prose">${n(e.meaning)}</p>
            <blockquote class="grim-affirmation" style="margin-top:8px;font-size:12.5px">“${n(e.counsel)}”</blockquote>
          </article>
        `).join("")}
      </div>
      <div class="view-actions-inline" style="margin-top:12px">
        <button type="button" class="ghost-btn" id="ogham-save-journal">${a("oracleSaveJournal")}</button>
        <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
        <button type="button" class="ghost-btn" data-oracle-to-planner>+ ${a("oracleToPlannerBtn")}</button>
      </div>
    `:`
      <section class="ornate-plate oracle-empty-stage">
        <div class="ogham-svg-wrap mini" style="margin:0 auto">${Fe({letter:"D",strokes:2,side:"left",oldIrish:"Dair",tree:{[u]:"Beith-Luis-Nin"}},{theme:d,lang:u})}</div>
        <p class="reading-copy" style="max-width:520px;margin:10px auto 0">${n(a("oghamEmptyDesc"))}</p>
      </section>
    `,pa=z?`
      <section class="ornate-plate oracle-forecast-box">
        <div class="ast-svg-host">${Da(z,{theme:d,lang:u})}</div>
        <div class="insp-title" style="margin-top:12px">
          <span>🎲 ${n(z.oracle.deity)} — ${n(z.oracle.epithet)}</span>
          <span class="oracle-timing-pill">${z.total} · ${n(z.oracle.verdict)}</span>
        </div>
        <p class="oracle-forecast-lead">${n(z.oracle.verse)}</p>
        <blockquote class="grim-affirmation" style="margin-top:8px">✦ ${n(z.oracle.action)}</blockquote>
        <div class="view-actions-inline" style="margin-top:12px">
          <button type="button" class="ghost-btn" id="astragaloi-save-journal">${a("oracleSaveJournal")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
          <button type="button" class="ghost-btn" data-oracle-to-planner>+ ${a("oracleToPlannerBtn")}</button>
        </div>
      </section>
    `:`
      <section class="ornate-plate oracle-empty-stage">
        <p class="reading-copy" style="max-width:520px;margin:0 auto">${n(a("astragaloiEmptyDesc"))}</p>
      </section>
    `,ga=L?`
      <section class="ornate-plate kaucim-layout">
        <div class="kaucim-stick-col">
          ${Ba(L.lot,{theme:d,lang:u})}
        </div>
        <div class="kaucim-copy-col">
          <div class="reading-kicker">${n(L.lot.allusion)}</div>
          <h3 class="reading-headline" style="color:${L.lot.gradeColor}">#${L.lot.num} · ${n(L.lot.gradeLabel)}</h3>
          <h4 class="oracle-arcana-name" style="margin:4px 0 8px">${n(L.lot.title)}</h4>
          <blockquote class="grim-affirmation" style="margin:0 0 12px">${n(L.lot.poem)}</blockquote>
          <div class="kaucim-domains-grid">
            <div class="oracle-mini-card"><span class="trad-sub">${n(a("kcDomCareer"))}</span><p>${n(L.lot.domains.career)}</p></div>
            <div class="oracle-mini-card"><span class="trad-sub">${n(a("kcDomLove"))}</span><p>${n(L.lot.domains.love)}</p></div>
            <div class="oracle-mini-card"><span class="trad-sub">${n(a("kcDomWealth"))}</span><p>${n(L.lot.domains.wealth)}</p></div>
            <div class="oracle-mini-card"><span class="trad-sub">${n(a("kcDomHealth"))}</span><p>${n(L.lot.domains.health)}</p></div>
            <div class="oracle-mini-card"><span class="trad-sub">${n(a("kcDomTravel"))}</span><p>${n(L.lot.domains.travel)}</p></div>
          </div>
          <div class="jiaobei-stage">
            <div class="view-actions-inline" style="align-items:center;justify-content:space-between;flex-wrap:wrap">
              <span class="trad-sub">${n(a("kcJiaobeiHead"))}</span>
              <button type="button" class="primary-btn" id="kc-toss-jiaobei">☾ ${n(a("kcJiaobeiBtn"))}</button>
            </div>
            ${I?`
              <div class="jiaobei-result">
                <div class="jiaobei-svg-wrap">${Aa(I,{theme:d})}</div>
                <div>
                  <strong style="color:var(--gold)">${n(I.title)}</strong>
                  <p class="reading-copy" style="font-size:12.5px;margin-top:4px">${n(I.meaning)}</p>
                </div>
              </div>
            `:`<p class="trad-sub" style="margin-top:6px">${n(a("kcJiaobeiHint"))}</p>`}
          </div>
          <div class="view-actions-inline" style="margin-top:12px">
            <button type="button" class="ghost-btn" id="kaucim-save-journal">${a("oracleSaveJournal")}</button>
            <button type="button" class="ghost-btn" data-oracle-to-ritual>☾ ${a("oracleToRitualBtn")}</button>
            <button type="button" class="ghost-btn" data-oracle-to-planner>+ ${a("oracleToPlannerBtn")}</button>
          </div>
        </div>
      </section>
    `:`
      <section class="ornate-plate oracle-empty-stage">
        <p class="reading-copy" style="max-width:520px;margin:0 auto">${n(a("kaucimEmptyDesc"))}</p>
      </section>
    `,ma=(e,r)=>{const c=String(e||r||"").trim();return u==="zh-TW"&&{"Sí / No":"是非卜","3 Coins":"三枚銅錢",single:"今日一牌",triad:"三張牌陣",forecast:"運勢預測",cross:"五張十字",norn:"諾倫三女神",odin_cross:"奧丁十字",line3:"三牌連線",line5:"五牌鏡像",box9:"九宮方陣",triskel:"三才樹枝",cauldron:"聖釜五枝","5 Astragaloi":"五枚距骨","60 Lots":"六十靈籤",pendulum:"靈擺",iching:"易經",runes:"盧恩符文",spanish:"西班牙古牌",tarot:"塔羅牌",geomancy:"土占神盾",shield:"土占神盾",lenormand:"雷諾曼",ogham:"歐甘樹文",astragaloi:"距骨占卜",kaucim:"觀音靈籤"}[c]||c},ha=q.length?`
      <section class="trad-card oracle-history">
        <div class="insp-title"><span>${a("oracleHistoryHead")}</span><span class="trad-sub">${q.length}/${ra}</span></div>
        <div class="oracle-history-list">
          ${q.map(e=>`
            <div class="oracle-history-item">
              <div class="oracle-history-meta">
                <strong style="color:var(--gold)">${Le(e.mode)} ${n(e.headline)}</strong>
                <span class="trad-sub">${n(e.dateStr)} · ${n(ma(e.spread,e.mode))}${e.intention?` · “${n(e.intention)}”`:""}</span>
              </div>
              <div class="view-actions-inline">
                <button type="button" class="ghost-btn" data-hist-open="${e.id}">${a("oracleHistOpen")}</button>
                <button type="button" class="ghost-btn danger-btn" data-hist-del="${e.id}" aria-label="${a("delete")}">✕</button>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `:"",ba=i==="tarot"?`
      <div class="oracle-sub-controls">
        <div class="seg-group" role="group" aria-label="Tarot deck">
          <button type="button" class="ghost-btn ${J==="rws"?"active":""}" data-tarot-deck="rws">${a("tarotDeckRws")}</button>
          <button type="button" class="ghost-btn ${J==="marseille"?"active":""}" data-tarot-deck="marseille">${a("tarotDeckMarseille")}</button>
        </div>
        <div class="seg-group" role="group" aria-label="Tarot pool">
          <button type="button" class="ghost-btn ${oe==="full"?"active":""}" data-tarot-pool="full">${a("tarotPoolFull")}</button>
          <button type="button" class="ghost-btn ${oe==="major"?"active":""}" data-tarot-pool="major">${a("tarotPoolMajor")}</button>
        </div>
      </div>
      <div class="oracle-focus-pills" role="group" aria-label="${a("oracleFocusLbl")}">
        ${Xe.map(e=>`
          <button type="button" class="ghost-btn ${ee===e?"active":""}" data-oracle-focus="${e}">${Ja[e]} ${a(`oracleFocus_${e}`)}</button>
        `).join("")}
      </div>
    `:i==="spanish"?`
        <div class="oracle-sub-controls">
          <div class="seg-group" role="group" aria-label="Spanish deck pool">
            <button type="button" class="ghost-btn ${le==="40"?"active":""}" data-spanish-pool="40">${a("spanishPool40")}</button>
            <button type="button" class="ghost-btn ${le==="48"?"active":""}" data-spanish-pool="48">${a("spanishPool48")}</button>
          </div>
        </div>
      `:"",$a=i==="tarot"?`
      <button type="button" class="ghost-btn ${E==="single"?"active":""}" data-spread="single">${a("oracleSingle")}</button>
      <button type="button" class="ghost-btn ${E==="forecast"?"active":""}" data-spread="forecast">${a("oracleForecastSpread")}</button>
      <button type="button" class="ghost-btn ${E==="triad"?"active":""}" data-spread="triad">${a("oracleTriad")}</button>
      <button type="button" class="ghost-btn ${E==="cross"?"active":""}" data-spread="cross">${a("oracleCross")}</button>
    `:i==="spanish"?`
        <button type="button" class="ghost-btn ${ae==="single"?"active":""}" data-spread="single">${a("spanishSingle")}</button>
        <button type="button" class="ghost-btn ${ae==="triad"?"active":""}" data-spread="triad">${a("spanishTriad")}</button>
        <button type="button" class="ghost-btn ${ae==="cross"?"active":""}" data-spread="cross">${a("spanishCross")}</button>
      `:i==="runes"?`
          <button type="button" class="ghost-btn ${te==="single"?"active":""}" data-spread="single">${a("runeSingle")}</button>
          <button type="button" class="ghost-btn ${te==="norn"?"active":""}" data-spread="norn">${a("runeNorn")}</button>
          <button type="button" class="ghost-btn ${te==="odin_cross"?"active":""}" data-spread="odin_cross">${a("runeCross")}</button>
        `:i==="lenormand"?`
            <button type="button" class="ghost-btn ${V==="single"?"active":""}" data-spread="single">${a("lenormandSingle")}</button>
            <button type="button" class="ghost-btn ${V==="line3"?"active":""}" data-spread="line3">${a("lenormandLine3")}</button>
            <button type="button" class="ghost-btn ${V==="line5"?"active":""}" data-spread="line5">${a("lenormandLine5")}</button>
            <button type="button" class="ghost-btn ${V==="box9"?"active":""}" data-spread="box9">${a("lenormandBox9")}</button>
          `:i==="ogham"?`
              <button type="button" class="ghost-btn ${ne==="single"?"active":""}" data-spread="single">${a("oghamSingle")}</button>
              <button type="button" class="ghost-btn ${ne==="triskel"?"active":""}" data-spread="triskel">${a("oghamTriskel")}</button>
              <button type="button" class="ghost-btn ${ne==="cauldron"?"active":""}" data-spread="cauldron">${a("oghamCauldron")}</button>
            `:i==="iching"?'<span class="trad-sub">☯ King Wen 64</span>':i==="geomancy"?`<span class="trad-sub">⁖ 16 ${n(a("geoFiguresTag"))}</span>`:i==="astragaloi"?'<span class="trad-sub">🎲 5 × [1,3,4,6]</span>':i==="kaucim"?'<span class="trad-sub">🎋 60 觀音靈籤</span>':`<span class="trad-sub">${a("pendHintShort")}</span>`,fa=i==="spanish"?a("spanishDrawBtn"):i==="iching"?a("ichingDrawBtn"):i==="runes"?a("runeDrawBtn"):i==="pendulum"?a("pendDrawBtn"):i==="geomancy"?a("geoInstantBtn"):i==="lenormand"?a("lenormandDrawBtn"):i==="ogham"?a("oghamDrawBtn"):i==="astragaloi"?a("astragaloiDrawBtn"):i==="kaucim"?a("kaucimDrawBtn"):a("oracleDrawBtn"),va=i==="pendulum"||i==="geomancy"||i==="astragaloi"||i==="kaucim"?a("pendQuestionPh"):a("oracleIntentionPh"),ya=i==="pendulum"||i==="geomancy"||i==="astragaloi"||i==="kaucim"?a("pendQuestionLbl"):a("oracleIntentionLbl"),wa=i==="spanish"?se:i==="iching"?H:i==="runes"?R:i==="pendulum"?oa:i==="geomancy"?da:i==="lenormand"?ca:i==="ogham"?ua:i==="astragaloi"?pa:i==="kaucim"?ga:A;t.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${a("oracleTitle")}</h2>
        <p>${a("oracleSub")}</p>
      </div>
      ${he?`<div class="view-actions-inline"><button type="button" class="ghost-btn" id="oracle-clear">${a("oracleNewDraw")}</button></div>`:""}
    </div>

    <div class="seg-group oracle-mode-tabs scrollable-tabs" role="tablist" aria-label="Oracle system">
      <button type="button" role="tab" aria-selected="${i==="tarot"}" class="tab-btn ${i==="tarot"?"active":""}" data-oracle-mode="tarot">◈ ${a("oracleTabTarot")}</button>
      <button type="button" role="tab" aria-selected="${i==="spanish"}" class="tab-btn ${i==="spanish"?"active":""}" data-oracle-mode="spanish">🂡 ${a("oracleTabSpanish")}</button>
      <button type="button" role="tab" aria-selected="${i==="lenormand"}" class="tab-btn ${i==="lenormand"?"active":""}" data-oracle-mode="lenormand">🃏 ${a("oracleTabLenormand")}</button>
      <button type="button" role="tab" aria-selected="${i==="iching"}" class="tab-btn ${i==="iching"?"active":""}" data-oracle-mode="iching">☯ ${a("oracleTabIChing")}</button>
      <button type="button" role="tab" aria-selected="${i==="kaucim"}" class="tab-btn ${i==="kaucim"?"active":""}" data-oracle-mode="kaucim">🎋 ${a("oracleTabKauCim")}</button>
      <button type="button" role="tab" aria-selected="${i==="runes"}" class="tab-btn ${i==="runes"?"active":""}" data-oracle-mode="runes">ᛟ ${a("oracleTabRunes")}</button>
      <button type="button" role="tab" aria-selected="${i==="ogham"}" class="tab-btn ${i==="ogham"?"active":""}" data-oracle-mode="ogham">🌿 ${a("oracleTabOgham")}</button>
      <button type="button" role="tab" aria-selected="${i==="geomancy"}" class="tab-btn ${i==="geomancy"?"active":""}" data-oracle-mode="geomancy">⁖ ${a("oracleTabGeomancy")}</button>
      <button type="button" role="tab" aria-selected="${i==="astragaloi"}" class="tab-btn ${i==="astragaloi"?"active":""}" data-oracle-mode="astragaloi">🎲 ${a("oracleTabAstragaloi")}</button>
      <button type="button" role="tab" aria-selected="${i==="pendulum"}" class="tab-btn ${i==="pendulum"?"active":""}" data-oracle-mode="pendulum">❖ ${a("oracleTabPendulum")}</button>
    </div>

    <div class="oracle-personal-bar" style="--school-accent:${S.accent}">
      <div class="oracle-personal-meta">
        <span class="grim-ritual-trad-badge" style="--badge-accent:${S.accent}">${S.icon} ${n(S.shortName)}</span>
        <span class="trad-sub">${n(a("oracleTunedWith",{name:l.primaryProfile.name,focus:a("altarFocus_"+v.focus)}))}</span>
      </div>
      ${j?`<button type="button" class="mood-chip" id="oracle-use-today-intent">✦ ${n(a("oracleUseTodayIntent"))}: “${n(j.slice(0,32))}${j.length>32?"…":""}”</button>`:""}
    </div>

    <form id="oracle-form" class="ornate-plate oracle-console">
      <label class="field">
        <span class="trad-sub">${ya}</span>
        <input type="text" id="oracle-intention" class="oracle-intention-input" maxlength="140" placeholder="${va}" value="${n($)}" />
      </label>
      ${ba}
      <div class="oracle-controls-row">
        <div class="seg-group oracle-spread-group" role="group" aria-label="Spread">${$a}</div>
        <button type="submit" class="primary-btn">${fa}</button>
      </div>
    </form>

    ${wa}
    ${ha}
  `;const we=()=>{$=t.querySelector("#oracle-intention")?.value||"";const e=(Date.now()^Math.floor(Math.random()*4294967295))>>>0;if(i==="spanish"){_={drawSeed:e,intention:$,spread:ae,pool:le};const c=Ye(s,l.primaryProfile,{..._,lang:u});N({id:`oh_${Date.now()}`,mode:"spanish",drawSeed:e,spread:ae,pool:le,intention:$,dateStr:c.dateStr,headline:c.cards[0].card.name})}else if(i==="iching"){ie={drawSeed:e,intention:$};const c=Ee(s,l.primaryProfile,{...ie,lang:u});N({id:`oh_${Date.now()}`,mode:"iching",drawSeed:e,spread:"3 Coins",intention:$,dateStr:c.dateStr,headline:`${c.primaryHex.char} #${c.primaryHex.number} ${c.primaryHex.pinyin}`})}else if(i==="runes"){Y={drawSeed:e,intention:$,spread:te};const c=He(s,l.primaryProfile,{...Y,lang:u});N({id:`oh_${Date.now()}`,mode:"runes",drawSeed:e,spread:te,intention:$,dateStr:c.dateStr,headline:`${c.runes[0].rune.glyph} ${c.runes[0].rune.name}`})}else if(i==="pendulum"){ue={drawSeed:e,intention:$};const c=Ne(s,l.primaryProfile,{question:$,drawSeed:e,lang:u});N({id:`oh_${Date.now()}`,mode:"pendulum",drawSeed:e,spread:"Sí / No",intention:$,dateStr:c.dateStr,headline:c.verdictLabel})}else if(i==="geomancy"){G={drawSeed:e,intention:$,manualRows:null};const c=Te({question:$,seed:e,lang:u});N({id:`oh_${Date.now()}`,mode:"geomancy",drawSeed:e,spread:"shield",intention:$,dateStr:x,headline:c.judge.name})}else if(i==="lenormand"){X={drawSeed:e,intention:$,spread:V};const c=Oe(s,l.primaryProfile,{...X,lang:u});N({id:`oh_${Date.now()}`,mode:"lenormand",drawSeed:e,spread:V,intention:$,dateStr:c.dateStr,headline:c.headline})}else if(i==="ogham"){Q={drawSeed:e,intention:$,spread:ne};const c=_e(s,l.primaryProfile,{...Q,lang:u});N({id:`oh_${Date.now()}`,mode:"ogham",drawSeed:e,spread:ne,intention:$,dateStr:c.dateStr,headline:c.headline})}else if(i==="astragaloi"){pe={drawSeed:e,intention:$};const c=Ge(s,l.primaryProfile,{question:$,drawSeed:e,lang:u});N({id:`oh_${Date.now()}`,mode:"astragaloi",drawSeed:e,spread:"5 Astragaloi",intention:$,dateStr:c.dateStr,headline:c.headline})}else if(i==="kaucim"){ge={drawSeed:e,intention:$},I=null;const c=Je(s,l.primaryProfile,{question:$,drawSeed:e,lang:u});N({id:`oh_${Date.now()}`,mode:"kaucim",drawSeed:e,spread:"60 Lots",intention:$,dateStr:c.dateStr,headline:c.headline})}else{D={drawSeed:e,intention:$,spread:E,focus:ee,deck:J,deckPool:oe};const c=Be(s,l.primaryProfile,{...D,lang:u});N({id:`oh_${Date.now()}`,mode:"tarot",drawSeed:e,spread:E,focus:ee,deck:J,deckPool:oe,intention:$,dateStr:c.dateStr,headline:`${c.cards[0].arcana.numeral} ${c.cards[0].arcana.name}`})}if(De().autoSync!==!1){const c=me()[0];c&&za({sourceId:`oracle_${i}_${e}`,title:`${Le(i)} ${c.headline}`.slice(0,80),tag:"Oráculo",body:[$?`“${$}”`:"",`${c.headline} · ${c.spread||i}`,`${S.icon} ${S.shortName} · ${c.dateStr}`].filter(Boolean).join(`

`),stamp:{jd:s.shownJd,dateStr:`${x} ${String(T.hour).padStart(2,"0")}:${String(T.minute).padStart(2,"0")}`,moonFrac:Math.round((s.astronomy?.lunar?.phase_fraction??.5)*100),tithi:s.vedic?.panchanga?.tithiName||"",solarTerm:`${s.chinese?.solarTerm?.char||""} ${s.chinese?.solarTerm?.pinyin||""}`.trim(),tzolkin:s.maya?.tzolkin?.formatted||"",raymi:s.andean?.activeRaymi?.name||"",retro:s.retrogradeNow?.map(F=>F.symbol).join(" ")||"—"}}).added&&o.onAutoLogged?.()}o.onPlayChime?.(),M(t,s,l,{...o,initialConfig:null})};t.querySelectorAll("[data-oracle-mode]").forEach(e=>{e.addEventListener("click",()=>{$=t.querySelector("#oracle-intention")?.value||$,i=e.dataset.oracleMode||"tarot",ke=!0,e.scrollIntoView({block:"nearest",inline:"nearest"}),M(t,s,l,{...o,initialConfig:null})})}),t.querySelectorAll("[data-tarot-deck]").forEach(e=>{e.addEventListener("click",()=>{$=t.querySelector("#oracle-intention")?.value||$,J=e.dataset.tarotDeck==="marseille"?"marseille":"rws",D&&(D={...D,deck:J}),M(t,s,l,{...o,initialConfig:null})})}),t.querySelectorAll("[data-tarot-pool]").forEach(e=>{e.addEventListener("click",()=>{$=t.querySelector("#oracle-intention")?.value||$,oe=e.dataset.tarotPool==="major"?"major":"full",t.querySelectorAll("[data-tarot-pool]").forEach(r=>r.classList.toggle("active",r===e))})}),t.querySelectorAll("[data-spanish-pool]").forEach(e=>{e.addEventListener("click",()=>{$=t.querySelector("#oracle-intention")?.value||$,le=e.dataset.spanishPool==="48"?"48":"40",t.querySelectorAll("[data-spanish-pool]").forEach(r=>r.classList.toggle("active",r===e))})}),t.querySelectorAll("[data-oracle-focus]").forEach(e=>{e.addEventListener("click",()=>{$=t.querySelector("#oracle-intention")?.value||$,ee=e.dataset.oracleFocus||"general",ze=!0,t.querySelectorAll("[data-oracle-focus]").forEach(r=>r.classList.toggle("active",r===e))})}),t.querySelector("#oracle-use-today-intent")?.addEventListener("click",()=>{$=j;const e=t.querySelector("#oracle-intention");e&&(e.value=j,e.focus())}),t.querySelectorAll("[data-oracle-to-ritual]").forEach(e=>{e.addEventListener("click",()=>o.onOpenGrimoireRituals?.())}),t.querySelectorAll("[data-oracle-to-planner]").forEach(e=>{e.addEventListener("click",()=>{const r=me()[0],c=r?`${Le(r.mode)} ${r.headline}`:a("oracleTitle");o.onAddToPlanner?.(c,v.focus==="love"?"love":"growth")})}),t.querySelector("#oracle-form")?.addEventListener("submit",e=>{e.preventDefault(),we()}),t.querySelector("#oracle-quick-draw")?.addEventListener("click",we),t.querySelectorAll("[data-arc-draw]").forEach(e=>{e.addEventListener("click",we)}),t.querySelector("#oracle-clear")?.addEventListener("click",()=>{i==="spanish"?_=null:i==="iching"?ie=null:i==="runes"?Y=null:i==="pendulum"?ue=null:i==="geomancy"?(G=null,B=Array(16).fill(0),P=0):i==="lenormand"?X=null:i==="ogham"?Q=null:i==="astragaloi"?pe=null:i==="kaucim"?(ge=null,I=null):D=null,M(t,s,l,{...o,initialConfig:null})}),t.querySelectorAll("[data-spread]").forEach(e=>{e.addEventListener("click",()=>{$=t.querySelector("#oracle-intention")?.value||$,i==="spanish"?ae=e.dataset.spread:i==="runes"?te=e.dataset.spread:i==="lenormand"?V=e.dataset.spread:i==="ogham"?ne=e.dataset.spread:E=e.dataset.spread,t.querySelectorAll("[data-spread]").forEach(r=>r.classList.toggle("active",r===e))})}),y&&(t.querySelectorAll("[data-zoom-tarot]").forEach(e=>{e.addEventListener("click",()=>{const r=y.cards[Number(e.dataset.zoomTarot)];r&&Ce({src:r.arcana.imageUrl,title:`${r.arcana.numeral} · ${r.arcana.name}${r.reversed?" (℞)":""}`,meta:`${r.position} · ${r.arcana.keywords}`,message:r.message,reversed:r.reversed})})}),t.querySelector("#oracle-export-card")?.addEventListener("click",()=>{o.onExportOracleCard?.(y)}),t.querySelector("#oracle-save-journal")?.addEventListener("click",()=>{const e=y.cards.map(r=>`${r.position}: ${r.arcana.numeral} ${r.arcana.name}${r.reversed?" ℞":""} — ${r.message}`);o.onSaveToJournal?.({title:`${a("oracleTabTarot")}: ${y.cards[0].arcana.name}`,tag:"Oráculo",body:[y.intention?`“${y.intention}”`:"",...e,y.prediction,`⏳ ${y.timing}`].filter(Boolean).join(`

`)})}),t.querySelector("#oracle-listen-hour")?.addEventListener("click",()=>{o.onOpenSanctuaryWithPlanet?.(y.planetaryHourId)})),p&&(t.querySelectorAll("[data-zoom-spanish]").forEach(e=>{e.addEventListener("click",()=>{const r=p.cards[Number(e.dataset.zoomSpanish)];r&&Ce({src:r.card.imageUrl,title:`${r.card.name}${r.reversed?" (℞)":""}`,meta:`${r.position} · ${r.card.keywords}`,message:r.message,reversed:r.reversed,isSpanish:!0})})}),t.querySelector("#spanish-export-card")?.addEventListener("click",()=>{o.onExportSpanishCard?.(p)}),t.querySelector("#spanish-save-journal")?.addEventListener("click",()=>{const e=p.cards.map(r=>`${r.position}: ${r.card.name}${r.reversed?" ℞":""} — ${r.message}`);o.onSaveToJournal?.({title:`${a("oracleTabSpanish")}: ${p.cards[0].card.name}`,tag:"Oráculo",body:[p.intention?`“${p.intention}”`:"",...e,p.synthesis,`⏳ ${p.timing}`].filter(Boolean).join(`

`)})})),m&&(t.querySelector("#iching-export-card")?.addEventListener("click",()=>{o.onExportIChingCard?.(m)}),t.querySelector("#iching-save-journal")?.addEventListener("click",()=>{const e=m.throws.map(r=>`L${r.lineNum}: [${r.coins.join(",")}] = ${r.sum} (${r.label})`);o.onSaveToJournal?.({title:`I-Ching #${m.primaryHex.number} ${m.primaryHex.pinyin}`,tag:"Oráculo",body:[m.intention?`“${m.intention}”`:"",m.synthesis,m.advice,...e].filter(Boolean).join(`

`)})}),t.querySelector("#iching-listen-hour")?.addEventListener("click",()=>{o.onOpenSanctuaryWithPlanet?.(m.planetaryHourId)})),f&&(t.querySelector("#rune-export-card")?.addEventListener("click",()=>{o.onExportRuneCard?.(f)}),t.querySelector("#rune-save-journal")?.addEventListener("click",()=>{const e=f.runes.map(r=>`${r.position}: ${r.rune.glyph} ${r.rune.name}${r.reversed?" ℞":""} — ${r.message}`);o.onSaveToJournal?.({title:`${a("oracleTabRunes")}: ${f.runes[0].rune.name}`,tag:"Oráculo",body:[f.intention?`“${f.intention}”`:"",...e,f.synthesis,f.talismanTip||""].filter(Boolean).join(`

`)})}),t.querySelector("#rune-listen-hour")?.addEventListener("click",()=>{o.onOpenSanctuaryWithPlanet?.(f.planetaryHourId)})),g&&(t.querySelector("#pend-export-card")?.addEventListener("click",()=>{o.onExportPendulumCard?.(g)}),t.querySelector("#pend-save-journal")?.addEventListener("click",()=>{o.onSaveToJournal?.({title:`${a("oracleTabPendulum")}: ${g.verdictLabel}`,tag:"Oráculo",body:[g.question?`“${g.question}”`:"",g.summary,`⏳ ${g.timing}`,g.whyMoon,g.witchTip].filter(Boolean).join(`

`)})})),t.querySelector("#geo-sand-tap")?.addEventListener("click",()=>{B[P]=Math.min(24,(B[P]||0)+1),M(t,s,l,{...o,initialConfig:null})});const Pe=()=>{$=t.querySelector("#oracle-intention")?.value||$;const e=B.map(U=>Math.max(1,U||1)),r=(Date.now()^Math.floor(Math.random()*4294967295))>>>0;G={drawSeed:r,intention:$,manualRows:e};const c=Te({question:$,manualRows:e,lang:u});N({id:`oh_${Date.now()}`,mode:"geomancy",drawSeed:r,manualRows:e,spread:"shield",intention:$,dateStr:x,headline:c.judge.name}),o.onPlayChime?.(),M(t,s,l,{...o,initialConfig:null})};t.querySelector("#geo-next-row")?.addEventListener("click",()=>{P<15?(P+=1,M(t,s,l,{...o,initialConfig:null})):Pe()}),t.querySelector("#geo-cast-manual")?.addEventListener("click",Pe),t.querySelector("#geo-clear-pad")?.addEventListener("click",()=>{B=Array(16).fill(0),P=0,M(t,s,l,{...o,initialConfig:null})}),t.querySelector("#geo-reset-pad")?.addEventListener("click",()=>{G=null,B=Array(16).fill(0),P=0,M(t,s,l,{...o,initialConfig:null})}),t.querySelectorAll("[data-geo-view]").forEach(e=>{e.addEventListener("click",()=>{ve=e.dataset.geoView==="houses"?"houses":"shield",M(t,s,l,{...o,initialConfig:null})})}),k&&t.querySelector("#geo-save-journal")?.addEventListener("click",()=>{o.onSaveToJournal?.({title:`⁖ ${k.judge.name}`,tag:"Oráculo",body:[k.question?`“${k.question}”`:"",k.summary,`Via Puncti: ${k.viaPuncti.join(" → ")||"—"}`].filter(Boolean).join(`

`)})}),h&&(t.querySelectorAll("[data-zoom-lenormand]").forEach(e=>{e.addEventListener("click",()=>{const r=h.cards[Number(e.dataset.zoomLenormand)];if(!r)return;const c=fe(r.card,{theme:d,lang:u}),U=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(c)}`;Ce({src:U,title:`${r.card.num}. ${r.name} (${r.card.pip})`,meta:`${r.position} · ${r.keywords}`,message:r.meaning})})}),t.querySelector("#lenormand-save-journal")?.addEventListener("click",()=>{const e=h.cards.map(c=>`${c.position}: ${c.card.num}. ${c.name} — ${c.keywords}`),r=h.pairs.map(c=>`${c.pairLabel}: ${c.synthesis}`);o.onSaveToJournal?.({title:`🃏 ${a("oracleTabLenormand")}: ${h.headline}`,tag:"Oráculo",body:[h.intention?`“${h.intention}”`:"",...e,...r].filter(Boolean).join(`

`)})})),b&&t.querySelector("#ogham-save-journal")?.addEventListener("click",()=>{const e=b.fews.map(r=>`${r.position}: ${r.few.oldIrish} (${r.tree}) — ${r.meaning}`);o.onSaveToJournal?.({title:`🌿 ${a("oracleTabOgham")}: ${b.headline}`,tag:"Oráculo",body:[b.intention?`“${b.intention}”`:"",...e].filter(Boolean).join(`

`)})}),z&&t.querySelector("#astragaloi-save-journal")?.addEventListener("click",()=>{o.onSaveToJournal?.({title:`🎲 ${z.total} · ${z.oracle.deity}`,tag:"Oráculo",body:[z.question?`“${z.question}”`:"",`[${z.rolls.map(e=>e.value).join(", ")}] = ${z.total} (${z.oracle.verdict})`,z.oracle.verse,z.oracle.action].filter(Boolean).join(`

`)})}),L&&(t.querySelector("#kc-toss-jiaobei")?.addEventListener("click",()=>{const e=(Date.now()^Math.floor(Math.random()*4294967295))>>>0;I=Pa(e,u),o.onPlayChime?.(),M(t,s,l,{...o,initialConfig:null})}),t.querySelector("#kaucim-save-journal")?.addEventListener("click",()=>{o.onSaveToJournal?.({title:`🎋 ${L.headline}`,tag:"Oráculo",body:[L.question?`“${L.question}”`:"",`${L.lot.allusion} — ${L.lot.gradeLabel}`,L.lot.poem,I?`${I.title}: ${I.meaning}`:""].filter(Boolean).join(`

`)})})),t.querySelectorAll("[data-hist-open]").forEach(e=>{e.addEventListener("click",()=>{const r=me().find(c=>c.id===e.dataset.histOpen);r&&($=r.intention||"",r.mode==="spanish"?(i="spanish",ae=r.spread||"triad",le=r.pool==="48"?"48":"40",_={drawSeed:r.drawSeed,intention:r.intention,spread:ae,pool:le}):r.mode==="iching"?(i="iching",ie={drawSeed:r.drawSeed,intention:r.intention}):r.mode==="runes"?(i="runes",te=r.spread||"single",Y={drawSeed:r.drawSeed,intention:r.intention,spread:te}):r.mode==="pendulum"?(i="pendulum",ue={drawSeed:r.drawSeed,intention:r.intention}):r.mode==="geomancy"?(i="geomancy",G={drawSeed:r.drawSeed,intention:r.intention,manualRows:r.manualRows||null}):r.mode==="lenormand"?(i="lenormand",V=["single","line3","line5","box9"].includes(r.spread)?r.spread:"line3",X={drawSeed:r.drawSeed,intention:r.intention,spread:V}):r.mode==="ogham"?(i="ogham",ne=["single","triskel","cauldron"].includes(r.spread)?r.spread:"triskel",Q={drawSeed:r.drawSeed,intention:r.intention,spread:ne}):r.mode==="astragaloi"?(i="astragaloi",pe={drawSeed:r.drawSeed,intention:r.intention}):r.mode==="kaucim"?(i="kaucim",I=null,ge={drawSeed:r.drawSeed,intention:r.intention}):(i="tarot",E=r.spread||"single",ee=r.focus||"general",J=r.deck==="marseille"?"marseille":"rws",oe=r.deckPool==="major"?"major":"full",D={drawSeed:r.drawSeed,intention:r.intention,spread:E,focus:ee,deck:J,deckPool:oe}),M(t,s,l,{...o,initialConfig:null}))})}),t.querySelectorAll("[data-hist-del]").forEach(e=>{e.addEventListener("click",()=>{const r=me().filter(c=>c.id!==e.dataset.histDel);ia(r),M(t,s,l,{...o,initialConfig:null})})})}export{M as renderOracleView};
