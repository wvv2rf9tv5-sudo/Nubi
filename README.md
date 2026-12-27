# Nubi · Mi foquita

[Jugar a Nubi](https://wvv2rf9tv5-sudo.github.io/Nubi/)

## Instalar en el iPhone

Abre la página publicada en Safari. Pulsa Compartir → Añadir a pantalla de inicio. Si aparece Abrir como app web, actívalo y pulsa Añadir. Abre Nubi desde el icono con internet la primera vez y espera unos segundos para que se guarden los recursos. Para comprobarlo, vuelve a abrirla en modo avión.

La partida se guarda en el dispositivo. El progreso de otro dominio no se importa. Borrar los datos del sitio puede borrar la partida.

Toca a Nubi para darle mimos, su nombre para cambiarlo y las monedas para ver los accesorios. Usa Jugar para pescar.

## Cuidados

- Pulsa las monedas para probar accesorios y paisajes. Puedes llevar un accesorio de cabeza, unas gafas y un collar a la vez. Solo se cobra la primera compra.
- Toca la cabeza, el hocico, la barriga o la cola. Desliza un dedo por el pelaje para acariciar.
- Pulsa Comer, mantén el dedo sobre un alimento y suéltalo en la boca. Los símbolos indican comida, alegría y energía. Los valores se limitan a 100. La sardina siempre es gratis.
- Al bajar del 20 % verás cambios en la foquita, en la roca y en los indicadores. Toca la campana para ver todo lo que necesita.

## Avisos

En iPhone se necesita iOS 16.4 o posterior y abrir Nubi desde su icono de inicio. Acepta el permiso de notificaciones desde la campana. Con la opción de juego abierto, el navegador debe seguir ejecutando la página.

### Con el juego cerrado

GitHub Pages solo sirve la web. El servicio opcional de avisos de este repositorio funciona por separado en Cloudflare Workers.

1. El propietario puede [desplegar el servidor de avisos en Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/wvv2rf9tv5-sudo/Nubi). Se necesita una cuenta propia. Revisa los permisos y las condiciones antes de aceptar. También puedes ejecutar `npx wrangler deploy` desde la raíz del repositorio con tu cuenta de Cloudflare. El archivo wrangler.toml configura el objeto que gestiona los horarios. No necesitas copiar claves en GitHub.
2. Abre la dirección HTTPS del Worker. Debe mostrar «Nubi · Servidor de avisos». Copia la URL de producción que termina en workers.dev.
3. En Nubi, pulsa la campana, elige Configurar avisos con el juego cerrado, pega esa URL y pulsa Vincular y activar. Acepta el permiso de iOS. Usa solo un servidor de confianza.
4. Para verificarlo, mantén el juego conectado hasta que una barra esté cerca del 20 %, cierra el juego y espera al cruce. Una barra que ya estaba baja al activar los avisos no genera recordatorios repetidos. Vuelve a subirla para rearmar su aviso.

El servidor recibe un identificador aleatorio, la dirección de entrega de Web Push y hasta cuatro horas previstas. No recibe tu nombre ni tu partida. Genera claves VAPID propias por instalación. El mensaje de cuidado se calcula en el dispositivo. Para eliminar el registro, pulsa Desactivar avisos con conexión. Si juegas sin internet, los horarios anteriores pueden seguir vigentes hasta que te reconectes. La entrega depende de la red, del servidor, de los permisos y de los modos de concentración.

La configuración está pensada para uso personal con la página de este repositorio. Antes de ofrecer el servidor a terceros, configura límites de uso. Si cambias de dominio, actualiza el origen de avisos.mjs.

## Perfil, baño y juegos

Pulsa el nombre para editarlo y probar el pelaje rosa perla (hembra) o azul glaciar (macho). La primera vez tendrás que escribir el nombre y elegir el género para empezar. Cambiar el género conserva tus monedas, compras, récords y necesidades.

En Baño, mantén pulsada la esponja y pásala por los cinco círculos. Levanta el dedo y arrastra la ducha por la espuma para recuperar hasta 55 puntos de higiene.

En Jugar encontrarás Pesca rápida, Parejas del mar, Eco polar y Surf entre hielos. Los récords se guardan por separado. Termina la partida para ganar monedas. Si sales antes, no se gasta energía ni se entregan premios.

## Logros y tienda mítica

Toca el trofeo para ver los 24 retos. Cuando hay premios disponibles aparece un punto rojo. Puedes cobrar las monedas de cada logro por separado o todas a la vez. Cada premio se cobra una sola vez. Las compras y los récords guardados cuentan. Los contadores nuevos empiezan desde esta actualización.

En la tienda, abre Míticas para probar las piezas antes de conseguirlas. Cada una tiene un reto y un precio. Completar el reto habilita la compra aunque todavía no hayas cobrado el premio.

| Pieza | Reto | Monedas |
| --- | --- | ---: |
| Reina del mar | Completa 50 baños | 650 |
| Supernova | Atrapa 200 estrellas en Surf | 900 |
| Fénix | Termina 50 partidas con al menos 12 puntos | 1200 |
| Palacio de cristal | Gana 2000 monedas en minijuegos | 1800 |
| Dragón astral | Termina 150 partidas con puntos | 2400 |
| Vía Láctea | Completa 21 de los otros 23 logros | 3500 |
