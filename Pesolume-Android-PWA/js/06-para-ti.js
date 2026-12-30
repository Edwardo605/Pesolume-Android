// PANTALLA PARA TI
function paraTi(){
const all=mine().filter(m=>m.t==='gasto');
const groups={};
for(const m of all){const key=m.n.trim().toLowerCase();const d=new Date(m.f);const month=d.getFullYear()*12+d.getMonth();const r=groups[key]=groups[key]||{name:m.n,items:[],months:new Set(),total:0,last:0,category:m.c};r.items.push(m);r.months.add(month);r.total+=m.v;if(m.f>r.last)r.last=m.f;}
const recurring=Object.values(groups).filter(r=>r.months.size>=2||r.category==='Suscripciones').sort((a,b)=>b.last-a.last);
const monthly=recurring.reduce((a,r)=>a+r.items.filter(inMonth).reduce((x,m)=>x+m.v,0),0);
const money=monthly;
let h='<h1>Para ti</h1><p class="c m">Actividad de tus gastos recurrentes</p>';
h+=`<div class="card"><div class="m">TOTAL DE PAGOS RECURRENTES ESTE MES</div><div class="big">${$(money)}</div><div class="m">${recurring.length} ${recurring.length===1?'servicio o gasto detectado':'servicios o gastos detectados'}</div></div>`;
if(!recurring.length){h+='<div class="card"><div class="c g" style="font-size:30px">◷</div><b>Aún no hay gastos recurrentes</b><p class="m">Cuando registres pagos del mismo comercio en distintos meses o gastos de la categoría Suscripciones, aparecerán aquí.</p></div>';return h}
const max=Math.max(1,...recurring.map(r=>r.items.reduce((a,m)=>a+m.v,0)));
h+='<h2>Tu actividad</h2>';
for(const r of recurring){const recent=r.items.slice().sort((a,b)=>b.f-a.f);const last=recent[0];const count=r.months.size;const total=r.items.reduce((a,m)=>a+m.v,0);const avg=total/r.items.length;const pct=Math.min(100,total/max*100);
 h+=`<div class="card"><div class="row"><div><b>${esc(r.name)}</b><div class="m">${esc(r.category)} · ${count} meses con actividad</div></div><b>${$(last.v)}</b></div><div class="bar"><i style="width:${pct}%"></i></div><div class="row m" style="margin-top:12px"><span>Último pago: ${new Date(last.f).toLocaleDateString('es-DO')}</span><span>Promedio: ${$(avg)}</span></div><hr><b class="m">MOVIMIENTOS RECIENTES</b>${recent.slice(0,4).map(m=>`<div class="row" style="padding-top:10px"><span class="m">${new Date(m.f).toLocaleDateString('es-DO')}</span><b>${$(m.v)}</b></div>`).join('')}</div>`;
}
return h}
