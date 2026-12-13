# La tira del escáner: cinco animaciones a prueba (25-sep-2026)

**Qué hay.** Desde el 25-sep todas las páginas llevan una tira fija abajo, visible al
abrir, con una animación del escáner y un botón «Escanear». Sustituye a la barra que
salía al bajar en móvil (`BarraApp`, 21-sep). Cinco variantes; a cada visitante le toca
una al azar, se guarda en `localStorage.tira-v` y la ve igual en todas las páginas. La X
la cierra para el resto de la sesión (`sessionStorage.tira`). Sale en móvil y en
escritorio (en escritorio el botón baja a la banda de descarga, como los demás).

| Letra | Animación | Lo que enseña |
| --- | --- | --- |
| a | el láser barre el paquete | veredicto y chip por producto |
| b | el visor de la cámara se tiñe | BAJO / MEDIO / ALTO en dos segundos |
| c | la cinta del súper con un arco | todo el catálogo y cualquier envase |
| d | el láser rojo del súper sobre un código | cuánto puedes comer, no solo sí o no |
| e | la lupa recorre la lista de ingredientes | los disparadores en la letra pequeña y la alternativa |

**Cada página habla de lo suyo (desde el 25-sep, segunda versión).** Julen pidió que el
texto no fuera fijo sino de cada alimento. Lo decide `src/lib/tira.ts`, puro, con los
alimentos que le pasa la página:

| Página | Alimento de la tira |
| --- | --- |
| ficha | el suyo; detrás, sus sustitutos de nivel más bajo o, si no tiene, bajos de su categoría; detrás de uno bajo, dos altos de su categoría como contraste |
| categoría | su primer alimento alto con salida en la categoría (frutas → plátano maduro) |
| nivel | los tres primeros de ese nivel (y categoría) |
| post del blog | los alimentos que enlaza (lactosa → leche de vaca) |
| artículo de la guía | el que trata, fijado a mano en `GUIA` (etiquetas → miel, sabor sin ajo → cebolla) |
| portada, índices, legal | el texto general de `i18n/tira.ts` |

Todo sale del catálogo: nivel, ración segura con la coma de cada idioma («hasta 24,5 g»,
«evitar» si es 0, «sin ración probada» si no está medida), FODMAP y sustitutos. Las
plantillas (`i18n/tira-foco.ts`) ponen el nombre delante para no depender del género ni del
artículo. En los títulos el nombre va sin paréntesis y, si pasa de 24 letras, cortado por
palabras con «…», porque lo que no puede perderse es el final («: tu ración segura»); si
dos recortes coinciden van enteros. `tests/tira.test.mjs` recorre los 1.843 × 6 y exige
título con su nombre, ningún título repetido, alternativas más bajas y cero huecos.

**Pantallas.** Banda a todo lo ancho en móvil (la animación se encoge por debajo de 400 px);
tarjeta flotante centrada y escalada desde 700 px (iPad, portátil); más baja con el móvil
apaisado; el hueco al final de la página se mide en vivo. Comprobado a 320, 360, 390,
844×390, 768, 1024, 1366 y 1920: texto y botón no se tocan en ninguna. Único límite
conocido: con los nombres más largos a 320 px dos títulos pierden el final.

**Toda la tira es el botón (25-sep).** Un toque en cualquier sitio salvo la X se reenvía al
enlace con `.click()`: mismo destino (tienda, app en Android, banda en escritorio) y un solo
clic en el contador. Comprobado tocando título, animación, hueco y botón con iPhone, Android
y ordenador. Cambia lo que cuenta como clic desde el primer día de la lectura, igual para
las cinco.

**Botón grande y titular grande en la E (25-sep, por petición de Julen).** El botón de las
cinco es un bloque de 94×64 px en móvil con el icono del visor encima del texto (antes
81×36) y una píldora de 50 px de alto en iPad y ordenador. La X del móvil sale al borde de
arriba como pastilla: junto al botón grande, tocar la esquina del botón la cerraba.
Comprobado con toques en la esquina del botón y en la X, a 360 y 320 px, en las cinco. La E
cambia su titular por una pregunta grande (19 px) según el nivel, con el nombre en una
etiqueta encima: alto «¿Por qué te sienta mal?», moderado «Sí, pero ¿cuánto?», bajo «Luz
verde. ¿Y el resto?»; sin alimento, «¿Qué esconde tu compra?».

**El mismo titular grande en las cinco (25-sep, por petición de Julen).** Etiqueta con el
nombre y la pregunta de su nivel, igual en todas; debajo, una sola línea propia de cada
animación: a nivel y nombre, b ración y nombre, c el veredicto, d nivel, ración y nombre,
e la alternativa. Así la prueba compara animaciones y no frases. Los títulos por variante
de antes («en el súper», «en 2 segundos», «tu ración segura», «y 1842 más») salen.

**Arreglo en la B el 25-sep.** Los turnos de lo que rota iban por `nth-of-type` y en el
visor no coincidían: marco de un color, dos veredictos superpuestos y el nombre de otro
producto. Van por clase (t1-t3) y el test lo vigila. Como la B estuvo así unas horas y el
texto de las cinco cambió a la vez, la lectura cuenta desde el 26-sep.

**Cómo se mide.** Los tres contadores de `Base.astro` cuentan el botón de cada letra sin
tocar nada: `web-tira-a` … `web-tira-e`, «visto» (la mitad visible, una vez por página) y
«clic». `node scripts/eventos.mjs 2026-09-26 2026-10-02` imprime al final una tabla por
letra con vistos, clics y clics por cien vistos. Las tiendas separan además las descargas
por campaña `web-tira-<letra>` (App Store Connect → Analytics → Campaigns, umbral 5;
Play por UTM, solo desde la VM).

**Lectura: 2-oct-2026, con los datos del 26-sep al 2-oct.** Con ~25 clics/día desde el
buscador y cinco letras, en una semana cada letra habrá salido unas 35 veces: solo se verá
una diferencia grande. Si
ninguna despunta, dejar correr dos semanas más antes de quedarse con una. Cuando se
decida, la ganadora se queda como única tira y las otras cuatro salen del componente.

**Con la prueba del 21-sep** (`es` contra `it`, botones de la ficha): la tira sale en los
seis idiomas por igual, así que no cambia la comparación entre idiomas, pero puede
quitarle clics a los botones de `es` en prueba. Al leer el 5-oct, mirar la fila de la tira
junto a las demás.

**Ficheros.** `src/components/TiraEscaner.astro` (las cinco, el reparto y la X),
`src/lib/tira.ts` (qué dice cada página), `src/i18n/tira.ts` (el texto general) y
`src/i18n/tira-foco.ts` (las plantillas con alimento), `tests/tira.test.mjs`,
`scripts/eventos.mjs` (la tabla final),
`docs/propuestas-escaner/` (las cinco maquetas de partida y el guion que las fotografía).

**Decisiones que costaron algo.** El fondo de la tira es opaco: con alfa 0,97 Chrome sin
cabeza mezcla capas viejas en las capturas y no se puede verificar. Con
`prefers-reduced-motion` cada tira se queda quieta en su momento de veredicto con un solo
producto. Los títulos tienen dos líneas como mucho y lo que rota una por dato, con puntos
suspensivos, porque rota en posición absoluta y la altura de la tira no puede bailar.

## Lectura adelantada del 28-sep-2026 (la del 2-oct sigue pendiente)

La tarea programada saltó el 28-sep, no el 2-oct: son tres días (26 al 28-sep, el último
incompleto) de los siete previstos. `node scripts/eventos.mjs 2026-09-26 2026-09-28`:

| Tira | Vistos | Clics | Clics por 100 vistos |
| --- | --- | --- | --- |
| a | 26 | 0 | 0,00 |
| b | 12 | 0 | 0,00 |
| c | 13 | 0 | 0,00 |
| d | 34 | 0 | 0,00 |
| e | 9 | 0 | 0,00 |

- Ninguna lidera: cero clics en las cinco con 94 vistos. En el mismo tramo hubo 109 vistas
  de página y 13 clics en otros botones (8 en `web-cabecera`), así que la medición de clics
  funciona y el despliegue tiene las cinco letras (`data-v="a"` sale en `/es/`).
- El reparto de vistos (d 34, e 9) es ruido de muestra pequeña: el visto cuenta por página
  y un solo visitante que abre varias fichas suma varias veces a su letra.
- Descargas por campaña: el informe «App Downloads Standard» de Analytics por API no trae
  columna de campaña; las de `web-tira-*` solo se ven en la web de ASC (umbral 5).
- Recomendación: no elegir. Leer el 2-oct con la semana entera como estaba previsto y, si
  sigue sin una letra con al menos 5 clics y el doble que la siguiente, dos semanas más.
  Que la tira entera lleve cero clics con casi cien vistos ya es un dato: si se mantiene,
  la pregunta no es qué animación sino si la tira quita clics a la cabecera.

## Lectura del 2-oct-2026

`node scripts/eventos.mjs 2026-09-26 2026-10-02`, siete días con datos:

| Tira | Vistos | Clics | Clics por 100 vistos |
| --- | --- | --- | --- |
| a | 71 | 1 | 1,41 |
| b | 54 | 2 | 3,70 |
| c | 47 | 2 | 4,26 |
| d | 149 | 1 | 0,67 |
| e | 26 | 0 | 0,00 |

- Lidera la C por tasa, pecho con pecho con la B, pero con 2 clics cada una. Ninguna llega
  a los 5 clics que se pidieron para dar por buena una diferencia: la distancia entre C y
  la última es un clic o dos, ruido puro.
- La tira entera: 6 clics en 347 vistos (1,7 por cien). En la misma semana hubo 373 vistas
  de página y 21 clics en `web-cabecera`, 3 en `web-hero` y 1 en banda, escáner-tope y
  lector cada uno: la tira es el segundo botón, a mucha distancia de la cabecera.
- Los vistos siguen descompensados (d 149, e 26) porque el visto cuenta por página y un
  visitante que abre muchas fichas carga su letra; con tan pocos visitantes eso pesa.
- Descargas por campaña `web-tira-*`: igual que el 28-sep, el informe de Analytics por API
  no trae columna de campaña y en la web de ASC el umbral es 5; con 6 clics en total no
  puede salir ninguna.
- Recomendación: no elegir. Dejar correr dos semanas más (lectura hacia el 16-oct) y
  volver a pedir una letra con al menos 5 clics y el doble que la siguiente. Si para
  entonces la tira sigue por debajo de 2 clics por cien vistos, la pregunta deja de ser qué
  animación y pasa a ser si la tira merece seguir.

## Cierre del 13-dic-2026

`node scripts/eventos.mjs 2026-09-26 2026-12-12`:

| Tira | Vistos | Clics | Clics por 100 vistos |
| --- | --- | --- | --- |
| a | 954 | 1 | 0,10 |
| b | 933 | 3 | 0,32 |
| c | 967 | 5 | 0,52 |
| d | 2.176 | 5 | 0,23 |
| e | 855 | 2 | 0,23 |

- Ninguna cumple la regla (5 clics y el doble que la siguiente): la C llega a 5 clics pero
  la B queda a menos del doble. Y no la va a cumplir: el tráfico orgánico se fue el 4-oct
  con la actualización de spam de Google y desde entonces casi todo lo «visto» no son
  personas.
- Se queda la C y las otras cuatro dejan de rendirse. No es por la prueba: con las cinco en
  el HTML, cada una de las 11.000 páginas llevaba cuatro tiras ocultas y la misma frase
  cinco veces, que es justo lo que no conviene enseñarle a Google ahora. Para reabrirla,
  `ACTIVAS` en `TiraEscaner.astro`.
- Toda la tira: 16 clics en 5.885 vistos (0,27 por cien), muy por debajo de los 2 que se
  pedían para que mereciera seguir. Esa pregunta queda abierta para cuando vuelva a haber
  visitas que medir.
