// BANCOS Y LOGOS
// Para cambiar un logo: copia la imagen en la carpeta bank-logos/ con el nombre indicado aquí.
const LOGOS={
 'Qik Banco Digital':'qik.svg',
 'Scotiabank':'scotiabank.svg',
 'Banco Caribe':'banco-caribe.svg',
 'Vimenca':'vimenca.svg',
 'Lafise':'lafise.svg',
 'Banesco':'banesco.svg',
 'Promerica':'promerica.svg',
 'BDI':'bdi.svg',
 'Asociación La Nacional':'la-nacional.svg',
 'Banreservas':'banreservas.svg',
 'Banco BHD':'bhd.svg',
 'Banco Popular':'popular.svg'
};
const bankNames=Object.keys(LOGOS);
// Bancos que se pueden sincronizar por correo (nombre: remitente a buscar)
const BANKS={Banreservas:'banreservas',BHD:'bhd',Promerica:'promerica'};
// Si la imagen no existe, se muestran las iniciales
function logoBanco(b){const f=LOGOS[b]||LOGOS['Banco '+b],s=b.replace(/^(Banco|Asociación) /,'').slice(0,2).toUpperCase();
return `<span class="bank-logo" data-ini="${s}"><img src="./bank-logos/${f}" alt="Logo de ${b}" onerror="this.parentNode.textContent=this.parentNode.dataset.ini"></span>`}
