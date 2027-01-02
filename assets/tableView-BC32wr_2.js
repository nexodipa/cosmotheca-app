import{j as D}from"./synastry-pro-BoB6na4D.js";import{A as e,y as v,at as b,t as w,z as x,au as S}from"./grimoire-lore-Pr7jbL18.js";function o(l,a=2){return Number.isFinite(l)?l.toFixed(a):"—"}function M(l,a,r){const n=r?.theme==="ivory",p=new Map(a.vedic.placements.map(t=>[t.id,t])),$=a.western.bodyDignities,h=e("houseShort"),i=e("philIau"),g=a.shownBodies.map(t=>{const y=v(t.lonDeg),d=p.get(t.id),c=D(t.raJ2000Deg),u=b(t.lonDeg),s=$[t.id],m=t.isRetrograde?' <span class="retro-badge">℞</span>':"";return`
      <tr>
        <th scope="row"><span style="color:${n?"var(--gold)":t.color};margin-right:6px">${t.symbol}</span>${w(t.id,t.name)}${m}</th>
        <td data-label="${e("colTropical")}">${y.text}</td>
        <td data-label="${e("colSidereal")}">${d?`${d.rashi.name} · ${d.nakshatra.name} P${d.pada}`:"—"}</td>
        <td data-label="${i}">${t.iauConstellation.symbol} ${x(t.iauConstellation)}</td>
        <td data-label="28 Xiu">${c.char} ${c.pinyin}</td>
        <td data-label="Maya">${u.name}</td>
        <td data-label="${e("colHouse")}">${h}${t.house}</td>
        <td data-label="${e("colSpeed")}" style="color:${t.isRetrograde?"var(--coral)":"var(--text-1)"}">${t.speedDegPerDay>=0?"+":""}${o(t.speedDegPerDay,3)}</td>
        <td data-label="${e("colDignity")}">${s?S(s.status):"—"}</td>
        <td data-label="RA / Dec">${o(t.raJ2000Deg,1)}° / ${t.decJ2000Deg>=0?"+":""}${o(t.decJ2000Deg,1)}°</td>
        <td data-label="Az / Alt">${o(t.azimuth,0)}° / ${t.altitude>=0?"+":""}${o(t.altitude,0)}°</td>
      </tr>
    `}).join("");l.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${e("tableTitle")}</h2>
        <p>${e("tableSub")}</p>
      </div>
    </div>
    <div tabindex="0" role="region" aria-labelledby="ephem-table-caption" class="table-wrapper scroller">
      <table class="ephem-table">
        <caption id="ephem-table-caption" class="sr-only">${e("tableTitle")}</caption>
        <thead>
          <tr>
            <th scope="col">${e("colBody")}</th>
            <th scope="col">${e("colTropical")}</th>
            <th scope="col">${e("colSidereal")}</th>
            <th scope="col">${i}</th>
            <th scope="col">28 Xiu</th>
            <th scope="col">Maya</th>
            <th scope="col">${e("colHouse")}</th>
            <th scope="col">${e("colSpeed")}</th>
            <th scope="col">${e("colDignity")}</th>
            <th scope="col">RA / Dec</th>
            <th scope="col">Az / Alt</th>
          </tr>
        </thead>
        <tbody>${g}</tbody>
      </table>
    </div>
  `}export{M as renderTableView};
