// UTILIDADES: DINERO, FECHAS, CATEGORÍAS Y LECTURA DEL AVISO BANCARIO
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){msg='No se pudo guardar'}};
let tab='Inicio',per='Hoy',cur='DOP',msg='',form=null,inside=false;
const $=v=>(v<0?'-':'')+(cur==='USD'?'US$':'RD$')+Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const day=(d=0)=>{const x=new Date();x.setHours(0,0,0,0);x.setDate(x.getDate()-d);return x.getTime()};
const mine=()=>db.data.filter(m=>m.cur===cur);
const sum=(l,t)=>l.filter(m=>m.t===t).reduce((a,m)=>a+m.v,0);
const inMonth=m=>{const a=new Date(m.f),n=new Date();return a.getMonth()===n.getMonth()&&a.getFullYear()===n.getFullYear()};
const inPer=m=>per==='Hoy'?m.f>=day():per==='Ayer'?m.f>=day(1)&&m.f<day():per==='Semana'?m.f>=day(6):per==='Mes'?inMonth(m):new Date(m.f).getFullYear()===new Date().getFullYear();
function category(n,t){const k=n.trim().toLowerCase();if(db.learn[k])return db.learn[k];const r=rules.find(r=>new RegExp(r[0]).test(k));if(r)return r[1];return t==='ingreso'?'Ingresos':t==='transferencia'?'Transferencias':'Otros'}
function parse(text){const t=text.toLowerCase();if(/declinad|rechazad|reversad|no aprobad/.test(t))return null;
const a=text.match(/monto[^\n\d]{0,20}?(RD\$|US\$|DOP|USD)\s*([\d,]+(?:\.\d{1,2})?)/i)||text.match(/(RD\$|US\$|DOP|USD)\s*([\d,]+(?:\.\d{1,2})?)/i);if(!a)return null;const v=parseFloat(a[2].replace(/,/g,''));if(!(v>0))return null;
const type=/recibid|recibiste|dep[oó]sito|acreditad|n[oó]mina|a tu favor/.test(t)?'ingreso':/transferencia|transferiste/.test(t)?'transferencia':/consumo|compra|retiro|pago|d[eé]bito|cargo/.test(t)?'gasto':null;if(!type)return null;
const c=text.match(/(?:comercio|establecimiento|beneficiario|concepto)\s*:\s*([^\n\r|]+)/i);
return{v,t:type,n:c?c[1].trim():'Movimiento del banco',cur:a[1].toUpperCase()[0]==='U'?'USD':'DOP'}}
async function hash(p,salt){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+p));return Array.from(new Uint8Array(b)).join('.')}
