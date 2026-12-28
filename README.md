# Nubi · Mi foquita

[Jugar a Nubi](https://wvv2rf9tv5-sudo.github.io/Nubi/)

## Instalar en el iPhone

Abre la página publicada en Safari. Pulsa Compartir → Añadir a pantalla de inicio. Si aparece Abrir como app web, actívalo y pulsa Añadir. Abre Nubi desde el icono con internet la primera vez y espera unos segundos para que se guarden los recursos. Para comprobarlo, vuelve a abrirla en modo avión.

La partida se guarda en el dispositivo. El progreso de otro dominio no se importa. Borrar los datos del sitio puede borrar la partida.

Toca a Nubi para darle mimos, su nombre para cambiarlo y las monedas para ver los accesorios. En Jugar hay 15 minijuegos. Para conseguir ingredientes usa 🧭 Mi mundo → Pescar.

## Cuidados

- Pulsa las monedas para probar accesorios y paisajes. Puedes llevar un accesorio de cabeza, unas gafas y un collar a la vez. Solo se cobra la primera compra.
- Toca la cabeza, el hocico, la barriga o la cola. Desliza un dedo por el pelaje para acariciar.
- Pulsa Comer, mantén el dedo sobre un alimento y suéltalo en la boca. Los símbolos indican comida, alegría y energía. Los valores se limitan a 100. La sardina siempre es gratis. El menú permanece abierto en la misma página hasta que pulses Cerrar.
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

Pulsa el nombre para editarlo (hasta 15 caracteres) y probar el pelaje rosa perla (hembra) o azul glaciar (macho). La primera vez tendrás que escribir el nombre y elegir el género para empezar. Cambiar el género conserva tus monedas, compras, récords y necesidades.

En Baño, toca la esponja, suelta y frota los cinco círculos. Toca la ducha y desliza sobre la espuma para recuperar hasta 55 puntos de higiene. La herramienta sigue seleccionada entre pasadas. Las manchas se hacen más visibles al bajar la higiene.

En Jugar encontrarás Pesca rápida, Parejas del mar, Eco polar, Surf entre hielos, Burbujas, Diana, Sumas del mar, Torre de hielo, Huellas, Snowboard, Cazapeces, Rompecabezas, Explosión de colores, Penaltis y Carrera de focas. En Torre de hielo, toca para encajar cada bloque. En Huellas, memoriza la ruta y repítela en orden cuando se oculten los números. Los récords se guardan por separado. Termina la partida para ganar monedas. Si sales antes, no se gasta energía ni se entregan premios.

La música comienza al tocar el juego. Hay dos temas instrumentales, uno para la bahía y otro para jugar o entrenar. Puedes silenciarla con el altavoz. La preferencia se guarda en cada dispositivo.

## Logros y tienda mítica

Toca el trofeo para ver los 54 retos. Cuando hay premios disponibles aparece un punto rojo. Puedes cobrar las monedas de cada logro por separado o todas a la vez. Cada premio se cobra una sola vez. Las compras y los récords guardados cuentan. Los contadores nuevos empiezan desde esta actualización.

Hay 34 paisajes en total, incluidos los de la sección Míticas. En la tienda, abre Míticas para probar las piezas antes de conseguirlas. Hay 29 piezas míticas, cada una con su reto y su precio. Estos son algunos ejemplos. Completar el reto habilita la compra aunque todavía no hayas cobrado el premio.

| Pieza | Reto | Monedas |
| --- | --- | ---: |
| Reina del mar | Completa 50 baños | 650 |
| Supernova | Atrapa 200 estrellas en Surf | 900 |
| Fénix | Termina 50 partidas con al menos 12 puntos | 1200 |
| Palacio de cristal | Gana 2000 monedas en minijuegos | 1800 |
| Dragón astral | Termina 150 partidas con puntos | 2400 |
| Vía Láctea | Completa 21 de los otros 23 logros | 3500 |
| Ángel polar | Limpia 50 cacas | 850 |
| Visor de neón | Supera 150 obstáculos en Saltos | 1050 |
| Sol eterno | Llega a la adultez | 2800 |

## Crecimiento y salud

Pulsa la barra bajo las necesidades para abrir Cuidados. La edad avanza incluso con el juego cerrado. Para las partidas anteriores el reloj de crecimiento empieza al abrir esta versión. Los récords, las monedas y las compras se conservan.

| Etapa | Empieza el día | Ritmo de necesidades | Frecuencia aproximada de las cacas |
| --- | ---: | ---: | ---: |
| Bebé | 0 | 155 % | 24 min |
| Cría | 7 | 132 % | 44 min |
| Juvenil | 15 | 117 % | 70 min |
| Joven | 23 | 107 % | 100 min |
| Adultez | 30 | 100 % | 135 min |

Los intervalos varían un 25 %. Toca las cacas para limpiar la roca. Se acumulan dos como máximo y aceleran la pérdida de higiene. Cada barra tiene su propio contador de tiempo por debajo del 20 %. Tras tres horas seguidas aparece una enfermedad. También puede aparecer un resfriado al azar. La medicina gratuita del panel de Cuidados cura el malestar. Vuelve a subir las barras bajas para que no se repita.

El menú no avisa antes de dar comida. El exceso sobre el 100 % sigue aumentando el peso. Para reducir el exceso de peso, entra en Salud → Ejercicio · Saltos. Cada obstáculo superado reduce el exceso en 0,85 puntos, sin bajar del peso normal. Solo se puede entrenar cuando sobra peso. Toca brevemente para los cangrejos y mantén pulsado para los bloques altos de hielo. La velocidad aumenta durante 45 segundos y dispones de tres vidas. El ejercicio no genera monedas ni victorias de juego. El hambre por debajo del 20 % provoca una pérdida gradual de peso. Si Nubi está delgada, las comidas ayudan a recuperar el peso habitual.

Para descubrir los nueve mimos, toca la cabeza, el hocico, la barriga, la aleta izquierda o la cola. Prueba también las caricias, un abrazo largo, un doble toque y un deslizamiento rápido hacia arriba.


## Descanso

De 23:00 a 08:00, según la hora local del dispositivo, las necesidades bajan al 5 % del ritmo habitual. El modo Dormir aplica el mismo ritmo de día y lo reduce al 2 % por la noche. La energía se recupera a la misma velocidad que antes. Se reducen también los puntos de higiene que se pierden al aparecer una caca.

El tiempo con el juego cerrado se reparte entre las franjas diurnas y nocturnas. El crecimiento, los resfriados y el tiempo que llevan las barras por debajo del 20 % siguen usando horas reales.

Si tienes desplegado el servidor de avisos opcional, actualiza el Worker para que acepte previsiones de más de 24 horas cuando Nubi duerme.

## Mi mundo

Entra con la brújula 🧭 junto al nombre. Elige entre cinco personalidades. Los cuidados favoritos dan el doble de vínculo y a los 25, 100, 300 y 750 corazones se abren cuatro reacciones. La siesta cuenta si recupera al menos 30 puntos. En Mascotas puedes adoptar a Pipo, Lúa y Pinzas. Toca al acompañante cada 15 minutos para sumar alegría.

En Mi casa tienes dormitorio, salón, cocina, sala de juegos, jardín, piscina, gimnasio y baño. Selecciona la estancia y entra o decórala con 36 camas, muebles, juguetes y adornos. Puedes reutilizar cada compra en todas las estancias. Vuelve al mar desde ese menú. El cielo simula amanecer, día, atardecer y noche según la hora local del móvil. La lluvia y la nieve son del juego y no necesitan ubicación.

Hay un cofre por día local, sin perder progreso si faltas. Los dos primeros grupos de siete cofres dan accesorios exclusivos. La comida gratis se usa primero en Comer. Las expediciones duran 1, 3 o 6 horas. Cada ruta cambia el paisaje y te lleva en velero hasta recoger el botín. Recoge el botín al volver y visita cada lugar tres veces para desbloquear su premio. Los regalos de temporada y cumpleaños se reclaman en Eventos. Equipa los premios desde Tienda → Cabeza. El álbum conserva los últimos 60 recuerdos con fecha, etapa y atuendo. Las ilustraciones se recrean con el modelo actual de la foca.

## Nube

Desde 🧭 → Guardado puedes hacer una copia sin servidor. En el iPhone pulsa Compartir copia → Guardar en Archivos y elige iCloud Drive. También puedes descargar el JSON y moverlo allí. El archivo incluye nombre y progreso sin cifrado. Guárdalo en privado y vuelve a exportar después de jugar. En otro móvil pulsa Recuperar partida en la bienvenida o Guardado → Abrir desde Archivos. Revisa nombre, monedas y fecha antes de aceptar. Tras confirmar, aparecerá Partida recuperada con nombre, monedas y etapa. Pulsa Continuar jugando. Las necesidades se actualizan por el tiempo transcurrido. La opción Ver partida anterior permite deshacer el último reemplazo local.

Para copias automáticas se necesita un servidor propio. [Despliega o actualiza el Worker de Nubi](https://deploy.workers.cloudflare.com/?url=https://github.com/wvv2rf9tv5-sudo/Nubi) con tu cuenta de Cloudflare. Si ya usas el servidor de avisos, actualiza el código del mismo Worker conservando su configuración y sus datos. Revisa los permisos, límites de almacenamiento y posibles costes. La ruta /save es pública, restringe el origen del navegador pero no impide que otros clientes consuman cuota. Configura límites de solicitudes en tu cuenta. No hace falta activar notificaciones.

1. Pega la dirección https del Worker terminado en workers.dev en Guardado y pulsa Activar copia automática.
2. Guarda por separado la dirección y la clave de recuperación en un gestor privado. No las publiques en GitHub. Sin la clave no podrás recuperar la partida. Quien tenga la clave y la dirección puede leer o borrar la copia.
3. Los cambios se envían mientras juegas con conexión. Antes de cambiar de móvil, pulsa Guardar ahora y comprueba la hora de la última copia. En el otro móvil introduce dirección y clave, pulsa Buscar mi partida y confirma la recuperación.
4. Si hay dos versiones, se detiene el envío. Guarda un archivo de la local antes de revisar la remota. No se combinan partidas. Desvincular conserva la copia del servidor. Eliminar copia remota conserva el juego local.

El móvil cifra cada copia con AES-GCM antes de enviarla. El servidor guarda la última versión cifrada, identificador derivado de una clave aleatoria de 256 bits, vector de inicialización, fecha y revisión. La clave permanece en el dispositivo. Los permisos, las suscripciones de avisos y la configuración del servidor no viajan en la partida.

## Nubi 13 · Mi mundo

La brújula reúne todas las actividades en una pantalla. Los puntos naranjas indican premios, botín o cosechas que puedes recoger. «Volver» conserva la posición del menú.

- **Hoy y progreso** reúne misiones, premios (cofre diario, ruleta y cofres de nivel), eventos y logros.
- **Pesca y cocina** reúne pesca, acuario, huerto y cocina.
- **Explorar y conocer** reúne el mapa, los viajes de expedición, las mascotas y los vecinos.
- **Casa y estilo** reúne la casa, la tienda, los pelajes y las colecciones.
- **Mi foca** reúne vínculo, álbum, historial y guardado.

## Actividades

Abre 🧭 Mi mundo. En «Pesca y cocina» puedes pasar directamente de Pescar al Acuario, el Huerto o la Cocina. Puedes cocinar desde el principio con la sardina, el limón y la fresa de bienvenida. Mira también el corazón junto a la comida favorita de la foca. Los sonidos de la foca comparten el control de volumen con la música.

- Lanza la caña en Pescar y toca al ver la señal. El cebo se consume al lanzar. Hay tres cañas y ocho especies de distintas rarezas. Las primeras capturas llenan el acuario.
- Planta y riega cada parcela del Huerto. Cosecha tres unidades cuando se cumpla el plazo de una a seis horas. En Cocina se desbloquean siete recetas. Arrastra los platos preparados desde la cuarta página de Comer o pulsa Servir mis platos.
- Cada 100 XP subes un nivel hasta 100. Ganas experiencia cuidando, jugando, pescando, cocinando, explorando y completando las tres misiones diarias. Busca los tesoros de las diez islas para conseguir gemas y cofres.
- En Premios hay una ruleta diaria, cofres comunes, raros y épicos, la celebración cada 30 días y una recompensa por puntuar el fin de semana. En Colecciones aparece de vez en cuando un mercader durante seis horas. Usa las gemas para conseguir pelajes y accesorios.
- En Mi casa, elige una estancia y pulsa Decorar y mover. Arrastra las piezas en la maqueta, cambia suelo, ventana y pared o apaga la luz. Usar la habitación abre su actividad. Usar mis objetos hace que la foca interactúe con la decoración.
- En Vecinos, crea una postal y comparte el código de forma privada. Su destinatario puede pegarlo en Abrir postal, comparar récords, ver la habitación elegida, enviarte un sushi o devolver la pelota por turnos. Las visitas son instantáneas de la última postal recibida. El intercambio es asíncrono y no requiere servidor. Cada regalo se recoge el mismo día una vez por remitente. El código de la postal contiene nombre, nivel, género, pelaje, habitación, récords e identificador de jugador. Nunca compartas la clave de recuperación de Guardado.

### Pruebas

Ejecuta desde la raíz con Node 24 los comandos `node tests/play.cjs`, `node tests/restore.cjs` y `node tests/islands.cjs`. Las pruebas usan datos locales y un servidor simulado.
