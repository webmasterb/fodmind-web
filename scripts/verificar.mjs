/**
 * Verificación del build. Comprueba el dist, no el código: lo desplegado es
 * lo que cuenta. Se ejecuta después de `astro build`:
 *
 *   node scripts/verificar.mjs
 */

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(RAIZ, 'dist');
const LANGS = ['en', 'es', 'fr', 'de', 'it', 'pt'];
/** El idioma raíz se lee de rutas.ts: aquí no se repite la decisión. */
const LOCALE_RAIZ = readFileSync(join(RAIZ, 'src', 'lib', 'rutas.ts'), 'utf8').match(/LOCALE_RAIZ: Locale = '(\w+)'/)?.[1];
const base = (lang) => (lang === LOCALE_RAIZ ? '' : `/${lang}`);
const dir = (lang) => (lang === LOCALE_RAIZ ? [] : [lang]);
const SEG = {
  alimentos: { es: 'alimentos', en: 'foods', fr: 'aliments', de: 'lebensmittel', it: 'alimenti', pt: 'alimentos' },
  guia: { es: 'guia', en: 'guide', fr: 'guide', de: 'guide', it: 'guida', pt: 'guia' },
  blog: { es: 'blog', en: 'blog', fr: 'blog', de: 'blog', it: 'blog', pt: 'blog' },
};

/** Los mapas de slugs se leen del código, no se repiten aquí. */
const leerConstante = (fichero, constante) => {
  const texto = readFileSync(join(RAIZ, 'src', 'i18n', fichero), 'utf8');
  const lineas = texto.slice(texto.indexOf(`const ${constante}`)).split(/\r?\n/);
  const mapa = {};
  let actual = null;
  for (const linea of lineas) {
    const abre = linea.match(/^  '?([a-zA-Z0-9_-]+)'?: \{$/);
    if (abre) {
      actual = abre[1];
      mapa[actual] = {};
      continue;
    }
    if (linea === '  },') {
      actual = null;
      continue;
    }
    if (linea === '};') break;
    const par = actual && linea.match(/^    ([a-z]{2}): '([^']+)',$/);
    if (par) mapa[actual][par[1]] = par[2];
  }
  return mapa;
};
const LOCALE_TAG = { es: 'es-ES', en: 'en', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', pt: 'pt-PT' };

let fallos = 0;
const ok = (cond, mensaje) => {
  if (cond) console.log(`  OK  ${mensaje}`);
  else {
    fallos++;
    console.log(`  X   ${mensaje}`);
  }
};

const leer = (ruta) => readFileSync(join(DIST, ruta), 'utf8');

console.log('dist/ — lo desplegable, medido');

ok(existsSync(join(DIST, 'index.html')), `landing ${LOCALE_RAIZ} existe (raíz)`);
ok(existsSync(join(DIST, 'robots.txt')), 'robots.txt existe');
for (const lang of LANGS) {
  if (lang !== LOCALE_RAIZ) ok(existsSync(join(DIST, lang, 'index.html')), `landing ${lang} existe`);
}
ok(
  leer('index.html').includes(`<html lang="${LOCALE_TAG[LOCALE_RAIZ]}"`),
  `la raíz se sirve en ${LOCALE_RAIZ}`
);
ok(
  leer('index.html').includes(`hreflang="x-default" href="https://fodmind.com/"`),
  'x-default apunta a la raíz'
);

const landing = leer('index.html');
ok(landing.includes('application/ld+json') && landing.includes('SoftwareApplication'), 'landing: JSON-LD SoftwareApplication');
ok(landing.includes('FAQPage'), 'landing: JSON-LD FAQPage');
ok((landing.match(/rel="alternate" hreflang=/g) ?? []).length === 7, 'landing: 6 hreflang + x-default');
ok(landing.includes('rel="canonical"'), 'landing: canonical');

const banana = JSON.parse(readFileSync(join(RAIZ, 'src', 'data', 'foods.json'), 'utf8')).find((f) => f.id === 'banana-unripe');
const sandia = JSON.parse(readFileSync(join(RAIZ, 'src', 'data', 'foods.json'), 'utf8')).find((f) => f.id === 'watermelon');

for (const lang of LANGS) {
  const ruta = [...dir(lang), SEG.alimentos[lang], banana.slug[lang], 'index.html'].join('/');
  const html = leer(ruta);
  ok(html.includes('100 g'), `banana ${lang}: ración 100 g`);
  ok((html.match(/rel="alternate" hreflang=/g) ?? []).length === 7, `banana ${lang}: hreflang completo`);
  ok(html.includes('BreadcrumbList') && html.includes('FAQPage'), `banana ${lang}: JSON-LD`);
}

const sandiaEs = [...dir('es'), SEG.alimentos.es, sandia.slug.es, 'index.html'].join('/');
const sandiaEn = [...dir('en'), SEG.alimentos.en, sandia.slug.en, 'index.html'].join('/');
ok(leer(sandiaEs).includes('9,4'), 'sandía es: coma decimal (9,4)');
ok(leer(sandiaEn).includes('9.4'), 'sandía en: punto decimal (9.4)');
ok(!leer(sandiaEs).includes('9.4'), 'sandía es: sin punto decimal');

const indice = leer('sitemap.xml');
ok(indice.includes('<sitemapindex'), 'sitemap.xml es el índice');
ok(
  LANGS.every((lang) => indice.includes(`/sitemap-${lang}.xml`)),
  'sitemap: los 6 sitemaps por idioma en el índice'
);
// AL BUSCADOR SOLO SE LE OFRECEN LAS FICHAS CON FUENTE (conFuente, en
// src/lib/datos.ts). Aquí se comprueba sobre el dist que el sitemap y el
// noindex dicen lo mismo: una ficha sin fuente dentro del sitemap, o una con
// fuente marcada noindex, es pedirle a Google dos cosas contrarias.
const todos = JSON.parse(readFileSync(join(RAIZ, 'src', 'data', 'foods.json'), 'utf8'));
const conFuente = (f) => f.procedencia.racion.fuentes.length + f.procedencia.lista.fuentes.length > 0;
const citados = todos.filter(conFuente);
const ajo = todos.find((f) => f.id === 'garlic');
ok(conFuente(ajo) && !conFuente(banana), 'el ajo cita fuente y el plátano verde no: son los dos testigos');
const NOINDEX = '<meta name="robots" content="noindex"';
let urlsTotales = 0;
for (const lang of LANGS) {
  const parcial = leer(`sitemap-${lang}.xml`);
  const urls = (parcial.match(/<loc>/g) ?? []).length;
  urlsTotales += urls;
  const loc = (f) => `<loc>https://fodmind.com${base(lang)}/${SEG.alimentos[lang]}/${f.slug[lang]}/</loc>`;
  const html = (f) => leer([...dir(lang), SEG.alimentos[lang], f.slug[lang], 'index.html'].join('/'));
  ok(parcial.includes(loc(ajo)), `sitemap-${lang}: la ficha de un alimento con fuente, en su idioma`);
  ok(!parcial.includes(loc(banana)), `sitemap-${lang}: una ficha sin fuente no entra`);
  const enSitemap = todos.filter((f) => parcial.includes(loc(f)));
  ok(
    enSitemap.length === citados.length && enSitemap.every(conFuente),
    `sitemap-${lang}: ${enSitemap.length} fichas, las ${citados.length} con fuente y ninguna más`
  );
  const malMarcadas = todos.filter((f) => html(f).includes(NOINDEX) === conFuente(f));
  ok(malMarcadas.length === 0, `fichas ${lang}: noindex en las ${todos.length - citados.length} sin fuente y solo en ellas`);
  ok(urls >= citados.length + 40 && urls <= citados.length + 200, `sitemap-${lang}: ${urls} URLs`);
  ok(parcial.includes('x-default'), `sitemap-${lang}: x-default`);
  ok(
    parcial.includes(`<loc>https://fodmind.com${base(lang)}/</loc>`),
    `sitemap-${lang}: su landing`
  );
}
ok(urlsTotales >= 1600 && urlsTotales <= 2600, `sitemap: ${urlsTotales} URLs entre los seis`);

// LAS LISTAS POR NIVEL, que son las que contestan a la búsqueda genérica.
const NIVEL_SLUG = leerConstante('niveles.ts', 'NIVEL_SLUG');
for (const nivel of Object.keys(NIVEL_SLUG)) {
  for (const lang of LANGS) {
    ok(
      existsSync(join(DIST, ...dir(lang), SEG.alimentos[lang], NIVEL_SLUG[nivel][lang], 'index.html')),
      `lista ${nivel} ${lang} existe`
    );
  }
}

// LOS 24 POSTS. Desaparecieron enteros del build sin un solo aviso el día que
// el campo del frontmatter se llamó `slug`, que Astro se queda como id.
let postsEnDist = 0;
for (const lang of LANGS) {
  const dirBlog = join(DIST, ...dir(lang), SEG.blog[lang]);
  const entradas = readdirSync(dirBlog).filter((e) => statSync(join(dirBlog, e)).isDirectory());
  postsEnDist += entradas.length;
  ok(entradas.length === 4, `blog ${lang}: ${entradas.length} posts (esperados 4)`);
}
ok(postsEnDist === 24, `blog: ${postsEnDist} posts en el dist`);

// Y LA GUÍA CON SU SLUG TRADUCIDO: el id es inglés y se servía tal cual.
const GUIA_SLUG = leerConstante('guia-slugs.ts', 'GUIA_SLUG');
for (const lang of LANGS) {
  ok(
    existsSync(join(DIST, ...dir(lang), SEG.guia[lang], GUIA_SLUG.elimination[lang], 'index.html')),
    `guía ${lang}: artículo con slug traducido`
  );
}

for (const lang of LANGS) ok(existsSync(join(DIST, 'search', `${lang}.json`)), `índice de búsqueda ${lang} desplegado`);

// LA PÁGINA DE FUENTES, que es donde se cumplen las licencias CC BY de las
// tablas de composición: la web publica los mismos números que la app.
const SEG_FUENTES = { es: 'fuentes', en: 'sources', fr: 'sources', de: 'quellen', it: 'fonti', pt: 'fontes' };
for (const lang of LANGS) {
  ok(
    existsSync(join(DIST, ...dir(lang), SEG_FUENTES[lang], 'index.html')),
    `página de fuentes ${lang} existe`
  );
}
const fuentesJson = JSON.parse(readFileSync(join(RAIZ, 'src', 'data', 'fuentes.json'), 'utf8'));
const fuentesEn = leer(join('sources', 'index.html'));
ok(
  fuentesJson.composicion.every((c) => fuentesEn.includes(c.quien)),
  `fuentes: las ${fuentesJson.composicion.length} tablas de composición, con su licencia`
);
ok(
  fuentesJson.bibliografia.every((c) => fuentesEn.includes(c.url)),
  `fuentes: las ${fuentesJson.bibliografia.length} referencias enlazadas`
);

// LA PROCEDENCIA, que es el dato que la app enseña y la web no enseñaba.
const manzanaEn = leer([...dir('en'), SEG.alimentos.en, 'apple', 'index.html'].join('/'));
ok(manzanaEn.includes(fuentesJson.textos.provenanceA.en), 'manzana en: grado de la procedencia');
ok(manzanaEn.includes(fuentesJson.textos.provenanceFrom.en), 'manzana en: quién lo publicó');
const cebollaEn = leer([...dir('en'), SEG.alimentos.en, 'onion', 'index.html'].join('/'));
ok(cebollaEn.includes('Muir JG'), 'cebolla en: la nota lleva su cita');

let restos = 0;
let sinDescarga = 0;
let sinMedicion = 0;
let examinadas = 0;
let tiraRepetida = 0;
let sinBanner = 0;
let anclaSuelta = 0;
let conNoreferrer = 0;
let sinCampana = 0;
let sinBarra = 0;
let bannerSinCampana = 0;
const APP_STORE = 'https://apps.apple.com/app/id6795241315';
const PLAY = 'https://play.google.com/store/apps/details?id=com.fodmapguide.app';
/**
 * El id del banner y el proveedor de campañas salen de strings.ts, no se
 * repiten aquí: si alguien cambia la app, esto tiene que fallar en vez de
 * seguir apuntando a la anterior.
 */
const strings = readFileSync(join(RAIZ, 'src', 'i18n', 'strings.ts'), 'utf8');
const APP_ID = strings.match(/APP_ID = '(\d+)'/)?.[1];
const APPLE_PT = strings.match(/APPLE_PT = '(\d+)'/)?.[1];
ok(Boolean(APP_ID) && APP_STORE.endsWith(`id${APP_ID}`), `APP_ID (${APP_ID}) y APP_STORE_URL dicen lo mismo`);
ok(Boolean(APPLE_PT), `APPLE_PT (${APPLE_PT}) está en strings.ts`);
/**
 * LOS ENLACES A LAS TIENDAS LLEVAN CAMPAÑA. Un enlace pelado a la tienda es
 * una descarga que App Store Connect suma a «Web Referrer» y Play a nada: se
 * pulsa y no se sabe desde dónde. Esto se niega a construir si vuelve a
 * aparecer uno sin `pt`/`ct` o sin `referrer=utm_…`, y exige que cada página
 * tenga al menos uno de cada tienda con campaña, que es la única forma de
 * saber qué botón trae descargas.
 */
const APPLE_CAMPANA = (ct) => `https://apps.apple.com/app/apple-store/id${APP_ID}?pt=${APPLE_PT}&mt=8&ct=${ct}`;
const PLAY_CAMPANA = (ct, fuente = 'fodmind.com', medio = 'web') =>
  `${PLAY}&referrer=${encodeURIComponent(`utm_source=${fuente}&utm_medium=${medio}&utm_campaign=${ct}`)}`;
const APPLE_PELADO = /<a\b[^>]*href="https:\/\/apps\.apple\.com\/app\/id\d+"/;
const PLAY_PELADO = /<a\b[^>]*href="https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.fodmapguide\.app"/;
/**
 * Un botón que dice «descargar» y solo desplaza la página.
 *
 * El botón de la cabecera saltaba a la tienda en móvil y el del hero no,
 * porque le faltaba `data-descarga` y nadie lo notó: los dos se ven igual y los
 * dos llevan al mismo ancla. Esto se niega a construir si vuelve a aparecer un
 * `href="#descargar"` sin la marca en el mismo elemento.
 */
const ANCLA = /<a\b[^>]*href="#descargar"[^>]*>/g;
const escanear = (dir) => {
  for (const entrada of readdirSync(dir)) {
    const ruta = join(dir, entrada);
    if (statSync(ruta).isDirectory()) escanear(ruta);
    else if (entrada.endsWith('.html')) {
      examinadas++;
      const contenido = readFileSync(ruta, 'utf8');
      if (contenido.includes('{name}') || contenido.includes('>undefined<') || contenido.includes('NaN</')) restos++;
      // La app se descarga desde CUALQUIER página: es a lo que viene el
      // tráfico del buscador. Sin esto, basta olvidar el CTA en una plantilla
      // nueva para tener 1.843 fichas sin salida a la tienda.
      if (!contenido.includes(APPLE_CAMPANA('')) || !contenido.includes(`${PLAY}&referrer=utm_source%3D`)) sinDescarga++;
      if (APPLE_PELADO.test(contenido) || PLAY_PELADO.test(contenido)) sinCampana++;
      // La tira fija de abajo (hasta el 25-sep-2026, la barra) y el botón de la cabecera: los dos con su
      // nombre de campaña, que es lo que el script pega al enlace.
      if (!/class="tira tira-[a-e]"/.test(contenido) || !/data-ct="tira-[a-e]"/.test(contenido) || !contenido.includes('data-ct="cabecera"')) sinBarra++;
      for (const a of contenido.match(ANCLA) || []) {
        if (!a.includes('data-descarga')) anclaSuelta++;
      }
      if (!contenido.includes('name="apple-itunes-app"')) sinBanner++;
      // Astro escribe el & del atributo como &#38;; el navegador lo lee como &.
      else if (!contenido.replace(/&#38;/g, '&').includes(`affiliate-data=pt=${APPLE_PT}&ct=web-banner`)) bannerSinCampana++;
      // noreferrer borraría la cabecera Referer y con ella el informe de
      // referentes web de App Store Connect, que es la única atribución que
      // hay sin pagar un SDK.
      if (/<a\b[^>]*(apps\.apple\.com|play\.google\.com)[^>]*noreferrer/.test(contenido)) conNoreferrer++;
      if (!contenido.includes('cloudflareinsights.com/beacon.min.js')) sinMedicion++;
      // Una sola variante de la tira en el HTML: con las cinco, cuatro iban
      // ocultas y cada página repetía cinco veces la misma frase.
      if ((contenido.match(/class="tira tira-[a-e]"/g) ?? []).length > 1) tiraRepetida++;
    }
  }
};
escanear(DIST);
ok(restos === 0, `sin restos de plantilla en ${examinadas} HTML`);
ok(tiraRepetida === 0, 'ninguna página lleva más de una variante de la tira');
ok(sinDescarga === 0, `las ${examinadas} páginas llevan a las dos tiendas`);
// La política de privacidad afirma que se mide; que sea verdad en todas.
ok(sinMedicion === 0, `las ${examinadas} páginas miden visitas, como dice la política`);
ok(sinBanner === 0, `las ${examinadas} páginas llevan la barra nativa de la App Store`);
ok(anclaSuelta === 0, 'ningún botón de descarga se quedó sin data-descarga');
ok(conNoreferrer === 0, 'ningún enlace a las tiendas lleva noreferrer');
ok(sinCampana === 0, 'ningún enlace a las tiendas va sin campaña');
ok(sinBarra === 0, `las ${examinadas} páginas llevan la tira fija y el botón de cabecera con su campaña`);
ok(bannerSinCampana === 0, 'la barra nativa de la App Store lleva la campaña web-banner');
// La ficha lleva la llamada contextual con la pantalla del lector en su idioma.
ok(manzanaEn.includes('data-ct="contextual"') && manzanaEn.includes('/app/lector-en.webp'), 'la ficha en inglés lleva la llamada al lector, con su captura');
// En español (la prueba del 21-sep-2026) el argumento depende del alimento: la
// sandía es fresca y lleva el «¿y para ti?» con su nombre en la tarjeta; un
// envasado sigue llevando el lector, con su captura y su botón renombrado.
ok(leer(sandiaEs).includes('data-ct="ti"') && leer(sandiaEs).includes('class="tarjeta-app-nombre"') && !leer(sandiaEs).includes('data-ct="contextual"'), 'la ficha española de un fresco lleva el «¿y para ti?» y no el lector');
const lecitinaEs = leer([...dir('es'), SEG.alimentos.es, 'lecitina-de-soja', 'index.html'].join('/'));
ok(lecitinaEs.includes('/app/lector-es.webp') && lecitinaEs.includes('Escanea la etiqueta') && lecitinaEs.includes('data-ct="escaner"'), 'la ficha española de un envasado lleva la llamada al lector, en español');
ok(!leer(sandiaEs).includes('data-ct="contextual"') && manzanaEn.includes('data-ct="contextual"') && !manzanaEn.includes('cta-prueba'), 'los demás idiomas siguen como estaban: son el control de la prueba');
// Los contadores: cada página dice qué es y manda los eventos a la función.
ok(leer(sandiaEs).includes('cloudfunctions.net/webEvento') && leer(sandiaEs).includes('const PG = "ficha"'), 'la ficha manda sus eventos con el tipo de página');
ok(existsSync(join(DIST, 'qr', 'index.html')) && leer('qr/index.html').includes('ct=web-qr'), 'la puerta del QR existe y lleva la campaña web-qr');
for (const l of LANGS) ok(existsSync(join(RAIZ, 'public', 'app', `lector-${l}.webp`)), `la captura del lector existe en ${l}`);
// El lector de la web y el botón que abre la app, en cada ficha.
ok(manzanaEn.includes('id="lector"') && manzanaEn.includes('data-abrir'), 'la ficha lleva el lector de la app y el botón que abre la app');
// El lector de la ficha y el de la página del escáner hablan con las palabras
// de la app: las tres cifras, en el idioma de la página.
ok(manzanaEn.includes('High in FODMAPs') && leer(sandiaEs).includes('Altos en FODMAP'), 'el lector usa los textos de la app en su idioma');
for (const l of LANGS) {
  const seg = { es: 'escaner', en: 'scanner', fr: 'scanner', de: 'scanner', it: 'scanner', pt: 'scanner' }[l];
  const p = join(DIST, ...dir(l), seg, 'index.html');
  ok(existsSync(p) && readFileSync(p, 'utf8').includes('lector-abrir-camara'), `la página del escáner existe en ${l}, con la cámara`);
}
ok(existsSync(join(RAIZ, 'src', 'motor', 'manifiesto.json')), 'el motor de la app está sincronizado (src/motor/manifiesto.json)');
// Los enlaces universales: el fichero de Apple con el equipo y la app, sin extensión.
const aasa = join(DIST, '.well-known', 'apple-app-site-association');
ok(existsSync(aasa), 'apple-app-site-association está en el dist');
if (existsSync(aasa)) {
  const j = JSON.parse(readFileSync(aasa, 'utf8'));
  const app = j.applinks?.details?.[0]?.appIDs?.[0] || '';
  ok(/^[A-Z0-9]{10}\.com\.fodmapguide\.app$/.test(app), `el AASA nombra la app con su equipo (${app})`);
}
// Y el de Android, que ademas necesita la huella del certificado con el que
// PLAY firma la app (App Signing), no la de la clave de subida: se copia de
// Play Console → Configuracion → Integridad de la app. Hasta que este pegada,
// Android no verifica los enlaces https y el boton de la ficha sigue abriendo
// la app por el intent://, que no depende de esto.
const assetlinks = join(DIST, '.well-known', 'assetlinks.json');
ok(existsSync(assetlinks), 'assetlinks.json está en el dist');
if (existsSync(assetlinks)) {
  const j = JSON.parse(readFileSync(assetlinks, 'utf8'));
  const destino = j[0]?.target ?? {};
  ok(destino.package_name === 'com.fodmapguide.app' && j[0]?.relation?.includes('delegate_permission/common.handle_all_urls'), 'assetlinks.json nombra el paquete de la app y delega todas las URL');
  const huellas = destino.sha256_cert_fingerprints ?? [];
  ok(huellas.length > 0 && huellas.every((h) => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(h)), `assetlinks.json lleva la huella SHA-256 de App Signing (${huellas[0]?.startsWith('PEGAR') ? 'todavía el marcador' : huellas.length + ' huella(s)'})`);
}

/**
 * EL SALTO A LA TIENDA, ejecutando el script TAL COMO SE SIRVE.
 *
 * No se comprueba la intención sino el fichero desplegado: se saca el script
 * del HTML y se corre contra un DOM de mentira con la cadena de agente de cada
 * aparato. Existe porque este salto ya falló en silencio —el botón del hero se
 * quedó meses sin la marca y nadie lo vio, porque un botón que solo desplaza la
 * página se parece mucho a uno que funciona—.
 */
const portada = readFileSync(join(DIST, 'index.html'), 'utf8');
const marca = portada.indexOf('var ua = navigator.userAgent');
const guion = marca < 0 ? null
  : portada.slice(portada.indexOf('>', portada.lastIndexOf('<script', marca)) + 1, portada.indexOf('</script>', marca));
ok(Boolean(guion), 'el script del salto a la tienda está en la página');
if (guion) {
  const APARATOS = [
    ['iPhone', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Version/18.0 Mobile/15E148 Safari/604.1', 0, APPLE_CAMPANA('web-cabecera')],
    // iPadOS manda cadena de Macintosh desde la 13: sin maxTouchPoints se pierde.
    ['iPad', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18.0 Safari/605.1.15', 5, APPLE_CAMPANA('web-cabecera')],
    ['Mac', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18.0 Safari/605.1.15', 0, '#descargar'],
    ['Android', 'Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/120 Mobile Safari/537.36', 5, PLAY_CAMPANA('web-cabecera')],
    ['TikTok/iOS', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) BytedanceWebview/d8a21c6 musical_ly_34.5.0', 0, APPLE_CAMPANA('web-cabecera')],
    ['escritorio', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36', 0, '#descargar'],
  ];
  for (const [nombre, ua, toques, espera] of APARATOS) {
    // El botón de mentira es el de la cabecera: el script pega su data-ct.
    const a = {
      href: '#descargar',
      'data-ct': 'cabecera',
      setAttribute(k, v) { this[k] = v; },
      getAttribute(k) { return this[k]; },
      hasAttribute(k) { return k in this; },
    };
    // Y las dos insignias de la banda: en un móvil solo queda la de su tienda.
    const insignia = (tienda) => ({ hidden: false, 'data-tienda': tienda, getAttribute(k) { return this[k]; } });
    const apple = insignia('apple');
    const play = insignia('play');
    const ctx = {
      navigator: { userAgent: ua, maxTouchPoints: toques },
      document: {
        readyState: 'complete',
        querySelectorAll: (sel) => (sel === '[data-tienda]' ? [apple, play] : [a]),
        addEventListener: () => {},
      },
    };
    createContext(ctx);
    runInContext(guion, ctx);
    ok(a.href === espera, `${nombre} va a ${espera === '#descargar' ? 'la banda de la página' : `${espera.split('/')[2]} con la campaña web-cabecera`}`);
    // El botón que abre la app: intent en Android con Play de reserva; en
    // iOS y escritorio, lo mismo que el resto.
    const abre = {
      href: '#descargar', 'data-ct': 'contextual', 'data-abrir': '',
      setAttribute(k, v) { this[k] = v; },
      getAttribute(k) { return this[k]; },
      hasAttribute(k) { return k in this; },
    };
    const ctx2 = {
      navigator: { userAgent: ua, maxTouchPoints: toques },
      document: { readyState: 'complete', querySelectorAll: (sel) => (sel === '[data-tienda]' ? [] : [abre]), addEventListener: () => {} },
    };
    createContext(ctx2);
    runInContext(guion, ctx2);
    const esperaAbre = espera === '#descargar' ? '#descargar'
      : espera.includes('apple.com') ? APPLE_CAMPANA('web-contextual')
        : `intent://escanear#Intent;scheme=fodmind;package=com.fodmapguide.app;S.browser_fallback_url=${encodeURIComponent(PLAY_CAMPANA('web-contextual'))};end`;
    ok(abre.href === esperaAbre, `${nombre}: el botón de abrir la app ${esperaAbre.startsWith('intent') ? 'usa el intent con Play de reserva' : esperaAbre === '#descargar' ? 'baja a la banda' : 'va a la App Store'}`);
    const visibles = [apple, play].filter((i) => !i.hidden).map((i) => i['data-tienda']).join('+') || 'ninguna';
    const esperaVisibles = espera === '#descargar' ? 'apple+play' : espera.includes('apple.com') ? 'apple' : 'play';
    ok(visibles === esperaVisibles, `${nombre} ve la insignia de ${esperaVisibles}`);
  }
}

console.log(fallos === 0 ? '\nTODO EN VERDE' : `\n${fallos} FALLOS`);
process.exit(fallos === 0 ? 0 : 1);
