// DIBUJO DE PANTALLAS, MENÚ INFERIOR, CLICS Y ARRANQUE
function autoSync(){if(busy||!window.Android||!linked())return;const sel=Object.keys(BANKS).filter(b=>cfg(b).on).map(b=>({bank:b,sender:cfg(b).sender}));if(!sel.length)return;busy=true;Android.sync(linked(),'',JSON.stringify(sel),JSON.stringify([...(db.seen||[]),...db.data.map(m=>String(m.id))]))}
function render(){
if(!db.onboarded){document.getElementById('app').innerHTML=onboarding();document.getElementById('nav').innerHTML='';document.getElementById('nav').hidden=true;return}
document.getElementById('nav').hidden=false;let h=msg?`<p class="c a">${msg}</p>`:'';
if(form)h+=formHtml();
else if(tab==='Inicio')h+=inicio();
else if(tab==='Transacciones')h+='<h1>Transacciones</h1>'+(db.data.length?'<button class="ok" id="csv">Exportar CSV</button>':'')+(db.data.slice().sort((a,b)=>b.f-a.f).map(m=>{const s=cur;cur=m.cur;const x=`<div class="card row" data-edit="${m.id}"><div><div>${esc(m.n)}</div><div class="m">${m.c} · ${m.bank?m.bank+' · ':''}${new Date(m.f).toLocaleDateString('es-DO')}</div></div><b class="${m.t==='ingreso'?'g':''}">${m.t==='ingreso'?'+':'-'}${$(m.v)}</b></div>`;cur=s;return x}).join('')||'<p class="c m">Aún no hay movimientos</p>');
else if(tab==='Para ti')h+=paraTi();
else if(tab==='Presupuesto')h+=analisis();
else if(tab==='Cuentas')h+=cuentas();
else h+=admin();
document.getElementById('app').innerHTML=h;
const icons={
'Inicio':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2.8 10.4 9.2-7.7 9.2 7.7"/><path class="fill" d="M4.8 9.8 12 3.7l7.2 6.1v10.1a1.2 1.2 0 0 1-1.2 1.2h-4.2v-6.4H10v6.4H6a1.2 1.2 0 0 1-1.2-1.2z"/></svg>',
'Transacciones':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 2.8h7.2l5.8 5.8v12.1a.9.9 0 0 1-.9.9H6.5a1.7 1.7 0 0 1-1.7-1.7V4.5a1.7 1.7 0 0 1 1.7-1.7Z"/><path d="M13.5 3v6h5.7M8.5 13h7M8.5 16.5h7"/></svg>',
'Para ti':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.1"/><path d="m15.9 8.1-2.6 5.2-5.2 2.6 2.6-5.2z"/><circle cx="12" cy="12" r="1.1"/></svg>',
'Presupuesto':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V11.5M9.5 20V4M15 20v-6.5M20 20V8.5"/><path d="M2.5 20.5h19"/></svg>',
'Cuentas':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.8" y="5" width="18.4" height="14" rx="2.4"/><path d="M3 9h18M15.5 14h2.1"/><circle cx="15.5" cy="14" r=".7"/></svg>'};
const items=['Inicio','Transacciones','Para ti','Presupuesto','Cuentas'];
document.getElementById('nav').innerHTML=items.map(x=>`<button type="button" data-tab="${x}" class="${x===tab?'on':''}" aria-label="${x}" aria-current="${x===tab?'page':'false'}"><span class="navico">${icons[x]}</span><span>${x}</span></button>`).join('')}
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-edit],[data-raw],[data-limit]');if(!b||(b.tagName==='BUTTON'&&b.form&&(b.type==='submit')))return;msg='';const d=b.dataset;
if(d.ans){ans[d.ans]=d.val;render();return}
if(d.ob){
if(d.ob==='back')step--;else if(d.ob==='skip')finish();else if(d.ob==='mail')finish('Correo');else{if(d.ob==='notify'){db.notify=true;if(window.Android&&Android.askNotify)Android.askNotify()}
step++}save();scrollTo(0,0);render();return}
if(d.account){if(d.account==='oauth'){msg='La conexión OAuth todavía debe configurarse en Google Cloud; no se ha concedido ningún acceso.';accountView='consent'}else if(d.account==='gmail'||d.account==='microsoft'){accountProvider=d.account;accountView='consent'}else if(d.account==='other'){msg='Configura el proveedor de correo cuando añadamos su integración.';accountView='connect'}else if(d.account==='why'){msg='Pesolume necesita leer avisos bancarios autorizados para detectar movimientos. Nunca debe pedir tu contraseña de correo.';accountView='connect'}else accountView=d.account;render();return}if(d.bank){accountBank=d.bank;accountView='connect';render();return}if(d.tab){tab=d.tab;form=null;inside=false;if(tab==='Cuentas')accountView='intro'}else if(d.per)per=d.per;else if(d.cur)cur=d.cur;else if(d.add){form={t:d.add};scrollTo(0,0)}else if(d.edit){form={...db.data.find(m=>String(m.id)===d.edit)};scrollTo(0,0)}
else if(b.id==='google'){const sel=readBanks();if(!sel.length)msg='Marca al menos un banco';else if(window.Android&&Android.google)Android.google();else msg='La conexión Gmail necesita configurar OAuth 2.0; todavía no está activada.'}else if(d.limit){const v=prompt('Límite mensual de '+d.limit+' (0 para quitarlo)',db.limits[cur+d.limit]||'');if(v===null)return;const x=parseFloat(v.replace(/,/g,''));db.limits[cur+d.limit]=x>0?x:0;save()}
else if(b.id==='csv'){if(window.Android)Android.share(csv());else msg='La conexión Gmail necesita configurar OAuth 2.0; todavía no está activada.'}
else if(d.raw){const u=db.unread.find(u=>u.id===d.raw);form={t:'gasto',n:u.subject};scrollTo(0,0)}else if(b.id==='unlink'){Android.unlink();msg='Correo desvinculado'}else if(b.id==='cancel')form=null;else if(b.id==='out')inside=false;
else if(b.id==='del'){if(!confirm('¿Eliminar este movimiento?'))return;db.seen=(db.seen||[]).concat(String(form.id));db.data=db.data.filter(m=>m.id!==form.id);save();form=null}
else if(b.id==='clear'){if(!confirm('¿Borrar todos los movimientos?'))return;db.seen=(db.seen||[]).concat(db.data.map(m=>String(m.id)));db.data=[];save()}else return;render()});
document.addEventListener('submit',async e=>{e.preventDefault();msg='';const id=e.target.id,q=i=>document.getElementById(i).value;
if(id==='mail'){const sel=readBanks();
if(!sel.length)msg='Marca al menos un banco';else if(!window.Android)msg='La conexión Gmail requiere configurar OAuth 2.0 antes de sincronizar.';else{const acc=linked();busy=true;Android.sync(acc,'',JSON.stringify(sel),JSON.stringify([...(db.seen||[]),...db.data.map(m=>String(m.id))]))}}
else if(id==='f'){const n=q('n').trim(),v=parseFloat(q('v')),t=q('t'),pick=q('c');if(!n||!(v>0))return;const c=pick||category(n,t);if(pick)db.learn[n.toLowerCase()]=pick;
const m={id:form.id||Date.now(),f:form.f||Date.now(),n,v,t,c,cur:q('cu')};m.bank=form.bank;db.data=db.data.filter(x=>x.id!==m.id).concat(m);cur=m.cur;save();form=null;alerts([m])}
else if(id==='login'){const u=q('u').trim(),p=q('p');
if(!db.cred){if(!u||p!==q('p2'))msg='Las contraseñas no coinciden';else{const s=String(crypto.getRandomValues(new Uint32Array(4)));db.cred={u,s,h:await hash(p,s)};save();inside=true}}
else if(u===db.cred.u&&await hash(p,db.cred.s)===db.cred.h)inside=true;else msg='Usuario o contraseña incorrectos'}
render()});
render();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('No se pudo registrar el modo offline',err)));}
if(db.onboarded)setTimeout(autoSync,500);
