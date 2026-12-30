// ADMINISTRADOR, VÍNCULO DE CORREO Y SINCRONIZACIÓN
function admin(){let h='<h1>Administrador</h1>';
if(inside)return h+`<div class="card"><p>Sesión: <b>${esc(db.cred.u)}</b></p><button class="ok" id="out">Cerrar sesión</button><hr><button id="clear" class="a">Borrar todos los movimientos</button></div>`;
return h+`<div class="card"><form id="login"><b>${db.cred?'Iniciar sesión':'Crea tu acceso'}</b><input id="u" placeholder="Usuario" autocomplete="off" required><input id="p" type="password" placeholder="Contraseña" minlength="6" required>${db.cred?'':'<input id="p2" type="password" placeholder="Repite la contraseña" required>'}<button class="ok">${db.cred?'Entrar':'Crear acceso'}</button></form></div>`}
let busy=false,typed='';
const linked=()=>window.Android?Android.account():'';
const cfg=b=>(db.banks||{})[b]||{on:true,sender:BANKS[b]};
function readBanks(){db.banks={};const sel=[];for(const b in BANKS){db.banks[b]={on:document.getElementById('on_'+b).checked,sender:document.getElementById('s_'+b).value.trim()};if(db.banks[b].on)sel.push({bank:b,sender:db.banks[b].sender})}save();return sel}
function onLinked(){msg='';busy=false;autoSync();render()}
function correo(){const acc=linked();
return `<h1>Vincular correo</h1><div class="card"><form id="mail"><b>1. Selecciona tus bancos</b>${Object.keys(BANKS).map(b=>`<div class="row"><label>${logoBanco(b)}<input type="checkbox" id="on_${b}" ${cfg(b).on?'checked':''} style="width:auto"> ${b}</label></div><input id="s_${b}" value="${esc(cfg(b).sender)}" aria-label="Remitente de ${b}">`).join('')}<div class="m">Puedes ajustar el remitente según los avisos que recibas de tu banco.</div>
<hr><b>2. Conexión segura con Gmail</b>${acc?`<p>Vinculado: <b class="g">${esc(acc)}</b></p><button class="ok" ${busy?'disabled':''}>${busy?'Leyendo correos...':'Leer correos ahora'}</button><button type="button" id="unlink" class="a">Desvincular</button>`:`<p class="m">La conexión automática con Gmail todavía requiere configurar OAuth 2.0. No introduzcas aquí tu contraseña de Gmail ni una contraseña de aplicación.</p><button type="button" class="ok" id="google">Configurar conexión Gmail</button>`}</form></div>`+((db.unread||[]).length?`<div class="card"><b>No reconocidos (${db.unread.length})</b>${db.unread.slice(0,30).map(u=>`<div class="m" data-raw="${u.id}" style="padding:8px 0">${esc(u.bank)}: ${esc(u.subject)}</div>`).join('')}</div>`:'')}

function onMail(r){busy=false;if(!r.ok){msg=esc(r.error)}else{let added=0;const before=db.data.length;db.seen=db.seen||[];db.unread=db.unread||[];
for(const m of r.list){db.seen.push(m.id);const p=parse(m.subject+'\n'+m.body);
if(!p){db.unread.unshift({id:m.id,bank:m.bank,subject:m.subject,body:m.body.slice(0,1500)});continue}
if(p.n==='Movimiento del banco')p.n=m.subject||p.n;
db.data.push({...p,id:m.id,f:m.date,c:category(p.n,p.t),bank:m.bank});added++}
db.unread=db.unread.slice(0,50);msg=`${added} movimientos nuevos de ${r.list.length} correos`;save();alerts(db.data.slice(before))}render()}
