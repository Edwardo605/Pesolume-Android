# Pesolume para Android (PWA)

Esta primera adaptación conserva la interfaz y las funciones locales del HTML original y añade la estructura necesaria para instalar Pesolume desde Chrome en Android.

## Qué incluye
- `index.html`: aplicación actual adaptada.
- `manifest.webmanifest`: nombre, iconos y modo de instalación.
- `sw.js`: caché básica para abrir la aplicación sin conexión después de la primera visita.
- `icons/`: iconos de la aplicación.

## Cómo probarla
1. Sube el contenido de esta carpeta a un hosting HTTPS estático (por ejemplo, GitHub Pages).
2. Abre la URL HTTPS en Chrome en tu teléfono Android.
3. En el menú de Chrome, elige **Instalar aplicación** o **Añadir a pantalla principal**.

También puedes abrir `index.html` localmente para revisar la interfaz, pero la instalación PWA y el service worker requieren servirla desde HTTPS (o localhost).

## Importante: Gmail y datos
- La integración Gmail NO está terminada en esta primera adaptación. El código original llamaba a `window.Android` y dependía de una capa Android que no venía en el HTML exportado.
- Se quitó el formulario que pedía una contraseña de aplicación de Gmail. No introduzcas contraseñas de Gmail en la app.
- La conexión debe implementarse con OAuth 2.0 y los permisos mínimos necesarios. Google puede exigir verificación para ciertos permisos de Gmail.
- Los movimientos existentes se guardan en `localStorage` del navegador/dispositivo. No se sincronizan entre dispositivos ni se respaldan automáticamente. Exporta tus datos con frecuencia.
- Se eliminaron los movimientos ficticios de la primera instalación y se restauraron los diálogos normales de confirmación y entrada.

## Siguiente etapa
Implementar OAuth 2.0 para Gmail, un backend seguro para procesar notificaciones bancarias y una estrategia de respaldo/sincronización. No se debe poner un `client_secret` ni tokens privados en el JavaScript del navegador.


## Dónde editar
| Quiero cambiar | Archivo |
|---|---|
| Bancos y logos | js/00-bancos.js |
| Colores y diseño | css/estilos.css |
| Datos: categorías, reglas y guardado | js/01-datos.js |
| Utilidades: dinero, fechas, categorías y lectura del aviso bancario | js/02-utilidades.js |
| Pantalla Inicio y formulario de movimientos | js/03-inicio.js |
| Administrador, vínculo de correo y sincronización | js/04-correo.js |
| Pantalla Presupuesto | js/05-presupuesto.js |
| Pantalla Para ti | js/06-para-ti.js |
| Pantalla Cuentas y exportar CSV | js/07-cuentas.js |
| Bienvenida y alertas | js/08-bienvenida.js |
| Dibujo de pantallas, menú inferior, clics y arranque | js/09-app.js |
