// BIENVENIDA Y ALERTAS
let step=0,ans={};
let accountView='intro', accountBank='', accountProvider='';
const Q=[['freq','Antes de empezar','¿Sabes en qué se te va el dinero?',['Casi siempre','A medias','La verdad, no']],
['goal','Tu meta','¿Qué quieres tener bajo control?',['Mis gastos del mes','Mis categorías','Lo que me queda disponible','Todo']],
['cat','Primer límite','¿Qué categoría te cuesta más frenar?',['Supermercado','Delivery','Transporte','Entretenimiento','Salud','Otros']]];
function onboarding(){const bar=`<div class="row">${step?'<button data-ob="back">← Atrás</button>':'<span></span>'}<button data-ob="skip" class="m">Omitir</button></div><div class="bar"><i style="width:${(step+1)/5*100}%"></i></div>`;
if(step<3){const[k,tag,q,o]=Q[step];return bar+`<p class="g"><b>${tag}</b></p><h2>${q}</h2>${o.map(x=>`<button class="opt ${ans[k]===x?'sel':''}" data-ans="${k}" data-val="${x}">${x}</button>`).join('')}<button class="ok wide" data-ob="next" ${ans[k]?'':'disabled'}>Continuar</button>`}
if(step===3)return bar+`<h2>Que Pesolume te avise</h2><p>Recibe una alerta cuando llegues al 80% de un límite o aparezca un gasto mucho mayor de lo normal.</p><button class="ok wide" data-ob="notify">Activar alertas</button><button class="wide m" data-ob="next">Ahora no</button>`;
return bar+`<h2>Conecta tu correo</h2><p>Pesolume lee los avisos de tus bancos y registra los movimientos por ti.</p><p>1. Eliges tus bancos.</p><p>2. Das permiso con una contraseña de aplicación de Gmail.</p><button class="ok wide" data-ob="mail">Conectar mi Gmail</button><button class="wide m" data-ob="skip">Más tarde</button>`}
function finish(to){db.onboarded=true;if(to)tab=to;save()}
const notify=(t,x)=>{if(db.notify&&window.Android&&Android.notify)Android.notify(t,x)};
function alerts(added){db.limits=db.limits||{};db.alerted=db.alerted||{};const n=new Date(),ym=n.getFullYear()+'-'+n.getMonth();
for(const key in db.limits){const l=db.limits[key],c=key.slice(3),mon=key.slice(0,3);if(!l)continue;const v=sum(db.data.filter(m=>m.cur===mon&&m.c===c&&inMonth(m)),'gasto'),level=v>l?100:v>=l*.8?80:0,id=ym+key;
if(level>(db.alerted[id]||0)){db.alerted[id]=level;const t=level===100?'Pasaste tu límite':'Cerca de tu límite';notify(t,c+': '+Math.round(v/l*100)+'% usado');msg=t+' de '+esc(c)}}
for(const m of added){if(m.t!=='gasto'||m.f<day(3))continue;const prev=db.data.filter(x=>x.t==='gasto'&&x.cur===m.cur&&x.id!==m.id);if(prev.length<5)continue;if(m.v>3*sum(prev,'gasto')/prev.length)notify('Gasto inusual',m.n+': '+m.v.toFixed(2)+' '+m.cur)}
save()}
