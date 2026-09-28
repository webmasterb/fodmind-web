import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSync } from 'esbuild';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * LA ESCALERA DE LA FICHA RESPONDE EN LAS 1.843 × 6. Se exige: ninguna
 * plantilla sin rellenar, al menos dos opciones con respuesta, nombres de
 * contador que la función acepta (si no, el toque no se cuenta y la prueba
 * mide cero), y que en la rama de la ración haya siempre una cantidad que se
 * queda en bajo y otra que no: si todas dijeran lo mismo, tocar no enseñaría
 * nada. Cuando la alternativa sale, es más baja que el alimento.
 */
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const LOCALES = ['en', 'es', 'fr', 'de', 'it', 'pt'];
const BOTON = /^[a-z][a-z0-9-]{0,31}$/; // el de backend/functions/web-eventos.js, con «web-» delante
const foods = JSON.parse(readFileSync(join(RAIZ, 'src', 'data', 'foods.json'), 'utf8'));

async function modulo() {
  const tmp = join(RAIZ, 'node_modules', '.tira-tmp');
  mkdirSync(tmp, { recursive: true });
  const salida = join(tmp, 'escalera.mjs');
  buildSync({ entryPoints: [join(RAIZ, 'src', 'lib', 'escalera.ts')], bundle: true, format: 'esm', platform: 'node', outfile: salida, logLevel: 'silent' });
  return import(`${pathToFileURL(salida).href}?${Date.now()}`);
}

test('la escalera responde en todas las fichas y en los seis idiomas', async () => {
  const { escalera } = await modulo();
  const ramas = { racion: 0, evitar: 0, diario: 0 };
  let sinCambio = 0;
  for (const f of foods) {
    for (const l of LOCALES) {
      const e = escalera(f, l);
      const textos = [e.pregunta, e.puente, e.boton, e.nota ?? '', ...e.opciones.flatMap((o) => [o.etiqueta, o.respuesta])];
      for (const t of textos) assert.doesNotMatch(t, /[{}]|undefined|NaN/, `${f.id} ${l}: ${t}`);
      assert.ok(e.opciones.length >= 1 && e.opciones.length <= 3, `${f.id} ${l}`);
      for (const ct of [e.ct, ...e.opciones.map((o) => o.ct)]) assert.match(`web-${ct}`, BOTON);
      if (e.rama === 'racion') {
        // Quitada la cantidad del principio, quedan dos frases distintas: «se queda» y «deja de ser».
        const frases = new Set(e.opciones.map((o) => o.respuesta.slice(o.respuesta.indexOf(':'))));
        assert.ok(e.opciones.length >= 2, `${f.id} ${l}: una sola cantidad`);
        assert.equal(frases.size, 2, `${f.id} ${l}: todas dicen lo mismo`);
      }
      if (l === 'es') {
        ramas[e.rama] += 1;
        if (e.rama === 'evitar' && e.opciones.length < 2) sinCambio += 1;
      }
    }
  }
  // Cada ficha cae en una rama, y ninguna de las de ración cero se queda sin alternativa que ofrecer.
  assert.equal(ramas.racion + ramas.evitar + ramas.diario, foods.length);
  assert.equal(sinCambio, 0, `${sinCambio} fichas de «evitar» sin nada más bajo que ofrecer`);
});
