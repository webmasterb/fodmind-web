# La escalera de la ficha contra la llamada de siempre (28-sep-2026)

**Por qué.** Del 26 al 28-sep las fichas dieron 1 clic en 34 vistas con cuatro botones
delante (tira, banda, llamada, cabecera); la portada, 7 en 29; la página del escáner, 2 en
5. Quien entra por la portada ya viene por la app; quien entra en una ficha viene por un
alimento, tiene su respuesta y se va. Lo que falta no es un botón mejor sino una duda
abierta que solo la app cierre. Julen pidió «la mejor forma de conseguir clics»; se
descartaron los engaños (X falsa, alertas, contadores inventados: clics sin intención de
instalar y riesgo para lo indexado) y esconder la respuesta (Google baja la página).

**Qué es.** Justo debajo de la ración, una pregunta que se contesta con un toque, la
respuesta al momento en la página y, detrás, la duda que queda con su botón a la tienda.
Tres ramas según lo que sabe el catálogo (`src/lib/escalera.ts`):

| Rama | Fichas | Pregunta | Respuesta en la web | Botón |
| --- | --- | --- | --- | --- |
| `racion` (ración segura > 0) | 378 | ¿Cuánto vas a comer? · segura / habitual / el doble | si esa cantidad se queda en bajo | «Sumar mi plato»: los FODMAP se suman |
| `evitar` (ración segura 0) | 773 | ¿Te lo vas a comer igual? · un poco / lo cambio | ni una ración pequeña es baja · hasta tres alternativas más bajas | el mismo |
| `diario` (sin ración) | 692 | ¿A ti te sienta bien? · sí / no / no lo sé | qué haría falta para saberlo | «Empezar mi diario»: cruza días con y sin él |

Con cifra de grado C, debajo de la respuesta: «Cifra estimada: nadie la ha medido
todavía». Ningún texto lleva el nombre dentro de la frase. `tests/escalera.test.mjs`
recorre 1.843 × 6: sin huecos, contadores válidos, en `racion` siempre una cantidad dentro
y otra fuera, y ninguna de `evitar` sin alternativa.

**Cómo se mide.** A cada visitante le toca escalera o llamada (`localStorage.fic-v`, mitad
y mitad), igual en todas las fichas; sin JS, la llamada. Las opciones son `<button data-ct>`
y Base.astro ya cuenta los botones además de los enlaces. `node scripts/eventos.mjs
<desde> <hasta>` termina con «La escalera contra la llamada»: cuántos llegan, cuántos tocan
el primer peldaño, cuántos ven el botón final y clics a la tienda por cada cien que llegan.
Campañas en la tienda: `web-esc-plato`, `web-esc-diario`.

**Lectura.** Una semana después del despliegue. Con ~11 vistas de ficha al día, solo vale
una diferencia grande; lo primero que dirá es si alguien toca el primer peldaño.

**Choques.** La prueba de `es` contra `it` (lectura el 5-oct) pierde la mitad de sus
fichas: a quien le toca la escalera no ve `CtaTi`. La tira sigue su reparto aparte (el de
las letras es independiente de este).

**Antes de desplegar.** `npm run build` pasa por `npm test` y hoy cae en «motor: sin
deriva con la app» (la app cambió label-crop, food-search, tolerance-model, barcode,
aliases e i18n): hay que correr `node scripts/sincronizar-motor.mjs` o desplegar sabiendo
que el motor va por detrás. No es de este cambio; ya fallaba antes.
