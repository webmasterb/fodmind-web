/**
 * LA ESCALERA DE LA FICHA (28-sep-2026): una pregunta que se contesta con un
 * toque, la respuesta al momento en la propia página y, detrás, la duda que
 * solo la app resuelve.
 *
 * En tres días las fichas dieron 1 clic en 34 vistas con cuatro botones
 * delante; la portada, 7 en 29. Lo que decide no es el botón sino que quede
 * una duda abierta: quien llega por «acelgas fodmap» ya tiene su respuesta y
 * «escanear» no le dice nada. Así que la ficha abre la siguiente duda con un
 * toque barato, la contesta gratis y deja la última a la app.
 *
 * Tres ramas, según lo que el catálogo sabe del alimento:
 * - `racion` (hay ración segura y no es cero): cantidades para tocar y si cada
 *   una se queda en bajo; detrás, que en el plato los FODMAP se suman.
 * - `evitar` (la ración segura es cero): si lo va a comer igual o lo cambia, y
 *   en ese caso por qué; detrás, el mismo plato.
 * - `diario` (no hay ración: sin límite o sin establecer): si le sienta bien;
 *   detrás, el diario que cruza días con y sin él.
 *
 * Puro: todo sale del alimento, el idioma y sus alternativas (las mismas que
 * la tira, de lib/tira.ts). tests/escalera.test.mjs recorre los 1.843 × 6.
 */
import type { Alimento, FodmapLevel } from './tipos';
import type { Locale } from './rutas';
import { ESCALERA } from '../i18n/escalera';
import { fmtPorcion, rellenar } from './formatos';
import { focoFicha } from './tira';

export interface Opcion {
  etiqueta: string;
  respuesta: string;
  /** Su contador: `web-<ct>`. */
  ct: string;
}

export interface Escalera {
  rama: 'racion' | 'evitar' | 'diario';
  pregunta: string;
  opciones: Opcion[];
  /** Debajo de cada respuesta cuando la cifra es de grado C. */
  nota: string | null;
  puente: string;
  boton: string;
  /** El botón final, a la tienda. */
  ct: string;
}

const RANGO: Record<FodmapLevel, number> = { low: 0, moderate: 1, high: 2 };
const redondea = (n: number) => Math.round(n * 10) / 10;

export function escalera(food: Alimento, locale: Locale): Escalera {
  const s = ESCALERA[locale];
  const nota = food.racionGradoC ? s.estimado : null;
  const plato = { puente: s.puentePlato, boton: s.botonPlato, ct: 'esc-plato' };

  if (food.safeServingG === null) {
    return {
      rama: 'diario',
      pregunta: s.diarioPregunta,
      opciones: [
        { etiqueta: s.si, respuesta: s.siR, ct: 'esc-d-si' },
        { etiqueta: s.no, respuesta: s.noR, ct: 'esc-d-no' },
        { etiqueta: s.nose, respuesta: s.noseR, ct: 'esc-d-nose' },
      ],
      nota: null,
      puente: s.puenteDiario,
      boton: s.botonDiario,
      ct: 'esc-diario',
    };
  }

  const u = food.servingUnit ?? 'g';
  const x = food.safeServingG;

  if (x === 0) {
    const mas = focoFicha(food)
      .slice(1)
      .filter((a) => RANGO[a.level] < RANGO[food.level])
      .slice(0, 3)
      .map((a) => a.names[locale]);
    const opciones: Opcion[] = [{ etiqueta: s.poco, respuesta: s.pocoR, ct: 'esc-e-poco' }];
    if (mas.length) opciones.push({ etiqueta: s.cambio, respuesta: rellenar(s.cambioR, { lista: mas.join(', ') }), ct: 'esc-e-cambio' });
    return { rama: 'evitar', pregunta: s.evitarPregunta, opciones, nota, ...plato };
  }

  // La ración segura, la habitual y una por encima de la mayor: dos o tres
  // cantidades, en orden. Con la habitual igual a la segura quedan dos.
  const base = [...new Set([x, food.typicalServingG ?? x].map(redondea))].sort((a, b) => a - b);
  const cantidades = [...base, redondea(base[base.length - 1] * 2)];
  const opciones = cantidades.map((g, i) => {
    const vals = { g: fmtPorcion(g, locale), x: fmtPorcion(x, locale), u };
    return {
      etiqueta: `${vals.g} ${u}`,
      respuesta: rellenar(g <= x ? s.dentro : s.fuera, vals),
      ct: `esc-r${i + 1}`,
    };
  });
  return { rama: 'racion', pregunta: s.racionPregunta, opciones, nota, ...plato };
}
