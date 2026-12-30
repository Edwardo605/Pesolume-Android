// DATOS: CATEGORÍAS, REGLAS Y GUARDADO
const cats=['Supermercado','Comida','Delivery','Entretenimiento','Transporte','Salud','Servicios','Suscripciones','Transferencias','Ingresos','Otros'];
const rules=[['supermercado|jumbo|la sirena|bravo','Supermercado'],['pedidosya|uber eats|delivery','Delivery'],['restaurant|pizza','Comida'],['cine|teatro|concierto|steam','Entretenimiento'],['uber|combustible|texaco','Transporte'],['farmacia','Salud'],['claro|altice|edeeste','Servicios'],['netflix|spotify','Suscripciones']];
const KEY='pesolume-vista';
let db={data:[],cred:null,learn:{}};
try{db=JSON.parse(localStorage.getItem(KEY))||db}catch(e){}
// No se insertan movimientos ficticios: una instalación nueva comienza vacía.
// Se conservan los diálogos nativos de confirmación y entrada del navegador.
