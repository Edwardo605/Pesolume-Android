// PANTALLA PRESUPUESTO
function analisis(){const all=mine(),g=all.filter(m=>m.t==='gasto'&&inMonth(m)),n=new Date();db.limits=db.limits||{};
const months=[5,4,3,2,1,0].map(k=>{const d=new Date(n.getFullYear(),n.getMonth()-k,1),l=all.filter(m=>{const x=new Date(m.f);return x.getMonth()===d.getMonth()&&x.getFullYear()===d.getFullYear()});return{name:d.toLocaleDateString('es-DO',{month:'long'}),g:sum(l,'gasto'),i:sum(l,'ingreso')}});
const top=Math.max(1,...months.map(m=>Math.max(m.g,m.i))),a=months[4].g,b=months[5].g;
const line=(v,c)=>`<div class="bar"><i style="width:${v/top*100}%;background:${c}"></i></div>`;
let h='<h1>Presupuesto del mes</h1><p class="c m">Toca una categoría para fijar su límite</p>';
h+=cats.filter(c=>c!=='Ingresos'&&c!=='Transferencias').map(c=>{const v=sum(g.filter(m=>m.c===c),'gasto'),l=db.limits[cur+c]||0;return `<div class="card" data-limit="${c}"><div class="row">${c}<b class="${l&&v>l?'a':''}">${$(v)}${l?' / '+$(l):''}</b></div><div class="bar"><i style="width:${l?Math.min(v/l*100,100):0}%;${l&&v>l?'background:var(--amb)':''}"></i></div>${l&&v>l?'<div class="a m">Pasaste el límite</div>':''}</div>`}).join('');
h+=`<h1>Mes a mes</h1><div class="card">${a?`<p>Gastos de este mes frente al anterior: <b>${b>a?'+':''}${Math.round((b-a)/a*100)}%</b></p>`:''}<div class="m">Verde: ingresos. Amarillo: gastos.</div>${months.map(m=>`<p>${m.name}<br><span class="m">${$(m.i)} · ${$(m.g)}</span></p>${line(m.i,'var(--g)')}${line(m.g,'var(--amb)')}`).join('')}</div>`;
const rec={};all.filter(m=>m.t==='gasto').forEach(m=>{const k=m.n.trim().toLowerCase(),d=new Date(m.f),r=rec[k]=rec[k]||{n:m.n,months:new Set(),sub:false,v:0,f:0};r.months.add(d.getFullYear()*12+d.getMonth());r.sub=r.sub||m.c==='Suscripciones';if(m.f>r.f){r.f=m.f;r.v=m.v}});
const list=Object.values(rec).filter(r=>r.sub||r.months.size>1);
h+='<h1>Suscripciones y pagos recurrentes</h1><div class="card">'+(list.map(r=>`<div class="row"><span>${esc(r.n)}</span><b>${$(r.v)}</b></div>`).join('<hr>')||'<span class="m">Aún no detecto ninguno</span>')+'</div>';
return h}
