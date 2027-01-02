import{t as n,C as h,A as e,o as x,aw as A}from"./grimoire-lore-Pr7jbL18.js";function F(u,o,f){const l=f?.theme==="ivory",s=o.bodies.slice(0,12),c=o.aspects,p=new Map;for(const a of c)p.set(`${a.a}|${a.b}`,a),p.set(`${a.b}|${a.a}`,a);const b=a=>a.soft?"var(--gold)":a.id==="square"||a.id==="opposition"?"var(--coral)":"var(--text-1)",$=a=>l?"var(--text-1)":a.color;let d='<div style="overflow:auto" class="scroller"><table class="ephem-table" style="width:auto"><tbody>';for(let a=0;a<s.length;a++){d+="<tr>";for(let r=0;r<a;r++){const t=p.get(`${s[a].id}|${s[r].id}`);d+=t?`<td style="text-align:center;color:${b(t)};background:var(--subtle-fill);padding:8px 10px" title="${n(t.a,t.aName)} ${h(t.name)} ${n(t.b,t.bName)} (${t.orb.toFixed(2)}°)">
            <div style="font-size:14px">${t.symbol}</div>
            <div style="font-size:9px;color:var(--text-3)">${t.orb.toFixed(1)}°</div>
          </td>`:'<td style="text-align:center;color:var(--line-mid);padding:8px 10px">·</td>'}const i=n(s[a].id,s[a].name).slice(0,3);d+=`<th scope="row" style="text-align:center;padding:8px 10px;color:${$(s[a])}">${s[a].symbol} ${i}</th>`,d+="</tr>"}d+="</tbody></table></div>";const m=l?{Fuego:"#a33f37",Tierra:"#7b5b19",Aire:"#6e5829",Agua:"#4b4439",Madera:"#5c4b27",Metal:"#685e4e"}:{Fuego:"#c4625a",Tierra:"#b8a47e",Aire:"#e8d49c",Agua:"#9aa4ad",Madera:"#a89f70",Metal:"#d9d2c2"},w=l?{Cardinal:"#9a7322",Fijo:"#7c523c",Mutable:"#4b4439"}:{Cardinal:"#d4af37",Fijo:"#c7a98d",Mutable:"#bdb4a2"},v=(a,i,r,t)=>Object.entries(a).map(([y,g])=>`
      <div class="bar-row">
        <span style="color:var(--text-2)">${t(y)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.round(g/Math.max(1,r)*100)}%;background:${i[y]||"var(--gold)"}"></div></div>
        <span style="font-family:var(--font-mono);text-align:right;font-variant-numeric:tabular-nums">${g}</span>
      </div>
    `).join(""),M=c.slice(0,24).map(a=>`
    <div class="aspect-row" style="border-bottom:1px solid var(--subtle-line);padding:5px 0">
      <span><strong style="color:${$(s.find(i=>i.id===a.a)||{})}">${a.aSymbol}</strong> ${n(a.a,a.aName)} <span style="color:${b(a)}">${a.symbol} ${h(a.name)}</span> ${a.bSymbol} ${n(a.b,a.bName)}</span>
      <span class="aspect-orb">${a.orb.toFixed(2)}° · ${a.applying?e("applying"):e("separating")}</span>
    </div>
  `).join("");u.innerHTML=`
    <div class="view-header">
      <div>
        <h2>${e("connTitle")}</h2>
        <p>${e("connSub")}</p>
      </div>
    </div>
    <div class="dash-grid">
      <div class="trad-card span-2-wide" style="max-width:100%;overflow:hidden">
        <div class="trad-card-head"><h3>${e("connTriangular")}</h3><span class="trad-sub">${e("connActiveCount",{n:c.length})}</span></div>
        ${d}
      </div>
      <div class="trad-card">
        <div class="trad-card-head"><h3>${e("connExact")}</h3><span class="trad-sub">${e("connByOrb")}</span></div>
        <div>${M||`<p style="color:var(--text-3)">${e("inspNoAspects")}</p>`}</div>
      </div>
      <div class="trad-card">
        <div class="trad-card-head"><h3>${e("connWestEl")}</h3><span class="trad-sub">10</span></div>
        ${v(o.western.elements,m,10,x)}
        <div class="trad-card-head" style="margin-top:8px"><h3>${e("connModalities")}</h3></div>
        ${v(o.western.modalities,w,10,A)}
        <div class="trad-card-head" style="margin-top:8px"><h3>${e("connWuxing")}</h3></div>
        ${v(o.chinese.elements,m,8,x)}
      </div>
    </div>
  `}export{F as renderConnectionsView};
