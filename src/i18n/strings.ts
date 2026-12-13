import type { Locale } from '../lib/rutas';

// El id suelto, porque el Smart App Banner lo pide sin la URL alrededor.
// La guardia de verificar.mjs comprueba que los dos digan lo mismo.
export const APP_ID = '6795241315';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6795241315';
export const PAQUETE_ANDROID = 'com.fodmapguide.app';
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${PAQUETE_ANDROID}`;

/**
 * LOS ENLACES A LAS TIENDAS LLEVAN CAMPAÑA, todos.
 *
 * Sin parámetros, App Store Connect suma cada descarga que llega de aquí en
 * un solo «Web Referrer» —y solo si la cabecera Referer sobrevive—, y Play no
 * la atribuye a nada. Con `pt` (el proveedor de la cuenta) y `ct` (la campaña)
 * Apple la lista en Analytics › Campaigns por campaña; con `referrer=utm_…`
 * Play la lista en Adquisición › UTM. Así se sabe qué botón trae descargas y
 * cuál solo se pulsa, que es lo único que decide dónde poner el siguiente.
 *
 * La campaña va la ÚLTIMA en las dos URLs a propósito: el script del salto a
 * la tienda (Base.astro) pega el nombre del botón al final.
 */
export const APPLE_PT = '128340095';
export const enlaceAppStore = (campana: string) =>
  `https://apps.apple.com/app/apple-store/id${APP_ID}?pt=${APPLE_PT}&mt=8&ct=${campana}`;
export const enlacePlay = (campana: string, fuente = 'fodmind.com', medio = 'web') =>
  `${PLAY_STORE_URL}&referrer=${encodeURIComponent(`utm_source=${fuente}&utm_medium=${medio}&utm_campaign=${campana}`)}`;
export const CONTACT_EMAIL = 'soporte@fodmind.com';

export interface Strings {
  navAlimentos: string;
  navGuia: string;
  navBlog: string;
  ctaApp: string;
  ctaEscanerTitulo: string;
  ctaEscanerTexto: string;
  ctaEscanerAlt: string;
  /** Lo de abajo existe solo en el idioma donde se prueba (es, 21-sep-2026); el resto es control. */
  ctaPrueba?: string;
  qrTexto?: string;
  ctaTiTitulo?: string;
  ctaTiTexto?: string;
  ctaTiBoton?: string;
  ctaTiEjemplo?: string;
  ctaTiSospechosos?: string;
  ctaTiSinEl?: string;
  ctaTiDias?: string;
  ctaListaTitulo?: string;
  ctaListaTexto?: string;
  ctaListaBoton?: string;
  faqPuente?: string;
  faqPuenteBoton?: string;
  provenanciaCWeb?: string;
  provenanciaCApp?: string;
  cerrar: string;
  badgeApple: string;
  badgePlay: string;
  ctaEscanear: string;
  navEscaner: string;
  escanerH1: string;
  escanerIntro: string;
  escanerBotonCodigo: string;
  escanerTope: string;
  escanerCamaraNo: string;
  metaEscanerTitle: string;
  metaEscanerDesc: string;
  lectorNota: string;
  lectorAviso: string;
  searchPlaceholder: string;
  readMore: string;
  seeCategory: string;

  heroBadge: string;
  heroTitle: string;
  heroText: string;
  heroCta: string;
  heroCtaSecondary: string;
  statFoods: string;
  statOffline: string;
  statLangs: string;

  featuresTitle: string;
  features: { icon: string; t: string; d: string }[];

  exploreTitle: string;
  exploreText: string;
  exploreCta: string;

  faqTitle: string;
  faq: { q: string; a: string }[];

  levelNames: Record<'low' | 'moderate' | 'high', string>;
  levelDescriptions: Record<'low' | 'moderate' | 'high', string>;
  safeServing: string;
  typicalServing: string;
  /** Compara la ración habitual con la segura. Admite {t}, {r} y {u}. */
  servingContext: string;
  servingContextZero: string;
  fodmapPresent: string;
  fodmapTypes: Record<'fructans' | 'gos' | 'lactose' | 'fructose' | 'sorbitol' | 'mannitol', string>;
  noLimit: string;
  notEstablished: string;
  similarTitle: string;
  similarSub: string;
  notice: string;
  foodFaqQ: string;
  faqALow: string;
  faqAModerate: string;
  faqAHigh: string;
  faqAHighZero: string;
  faqANoLimit: string;
  faqANotEstablished: string;
  foodMetaTitle: string;
  foodMetaDescLow: string;
  foodMetaDescModerate: string;
  foodMetaDescHigh: string;
  foodMetaDescNull: string;
  foodMetaDescNoEst: string;

  foodsIndexTitle: string;
  foodsIndexText: string;
  categoriesTitle: string;
  catMetaTitle: string;
  catMetaDesc: string;
  nFoods: string;

  guideTitle: string;
  guideText: string;
  guideIndexTitle: string;

  blogTitle: string;
  blogText: string;
  blogIndexTitle: string;

  privacyTitle: string;
  privacyBody: string[];
  termsTitle: string;
  termsBody: string[];

  footerDisclaimer: string;
  footerSources: string;
  langSwitch: string;

  notFoundTitle: string;
  notFoundText: string;
  metaHomeTitle: string;
  metaHomeDesc: string;
}

export const STR: Record<Locale, Strings> = {
  es: {
    navAlimentos: 'Alimentos',
    navGuia: 'Guía',
    navBlog: 'Blog',
    ctaApp: 'Descargar la app',
    ctaEscanerTitulo: '¿En el súper? Escanea la etiqueta',
    ctaEscanerTexto:
      'Apunta con la cámara a la lista de ingredientes: la app marca cada palabra FODMAP y te dice por qué. Gratis en iOS y Android.',
    ctaEscanerAlt: 'Resultado del lector de etiquetas de Fodmind: los ingredientes con FODMAP, marcados en rojo',
    ctaPrueba: '1.843 alimentos, cada uno con su procedencia: medido, calculado o estimado. Sin cuenta. Gratis en iOS y Android.',
    qrTexto: 'Escanea con el móvil para instalarla',
    ctaTiTitulo: 'Eso es lo que dice la tabla. Lo que te sienta a ti lo dice tu diario.',
    ctaTiTexto:
      'Apunta lo que comes y cómo te encuentras: la app compara los días con {name} y los días sin, y te dice si es sospechoso o bien tolerado.',
    ctaTiBoton: 'Ver si me sienta bien',
    ctaTiEjemplo: 'Ejemplo. Con tu diario, las cifras son las tuyas.',
    ctaTiSospechosos: 'Sospechosos',
    ctaTiSinEl: 'los días sin él, 1 de cada 8',
    ctaTiDias: '4 de 5 días',
    ctaListaTitulo: 'Esta lista es para la mayoría. La tuya la hace tu diario.',
    ctaListaTexto: 'La app cruza lo que comes con cómo te encuentras y separa lo que te sienta bien de lo sospechoso.',
    ctaListaBoton: 'Hacer mi lista',
    faqPuente: 'Lo que te sienta a ti se ve en el diario de la app: días con {name} frente a días sin.',
    faqPuenteBoton: 'Probar con mi diario',
    provenanciaCWeb: 'Ningún laboratorio ha publicado una medición de este alimento: el nivel es una estimación, no una medida.',
    provenanciaCApp: 'La app marca en cada alimento si el dato es medido, calculado o estimado.',
    cerrar: 'Cerrar',
    badgeApple: 'Descárgalo en el',
    badgePlay: 'Disponible en',
    ctaEscanear: 'Escanear el paquete',
    navEscaner: 'Escáner',
    escanerH1: 'Escáner FODMAP',
    escanerIntro: 'El mismo lector que la app: apunta al código de barras o pega la lista y ve qué palabras son un FODMAP y por qué.',
    escanerBotonCodigo: 'Escanear un código de barras',
    escanerTope: 'Tres códigos al día en la web. En la app, sin límite y sin conexión.',
    escanerCamaraNo: 'No he podido abrir la cámara. Permite el acceso o pega la lista de ingredientes.',
    metaEscanerTitle: 'Escáner FODMAP online: lee la etiqueta de cualquier producto',
    metaEscanerDesc:
      'Escanea el código de barras o pega la lista de ingredientes y ve qué palabras son un FODMAP, con el mismo lector que la app Fodmind. Gratis, en el navegador.',
    lectorNota: 'En la tienda no hace falta pegar nada: apunta con la cámara y la app lee el paquete.',
    lectorAviso: 'Solo palabras: la app además pesa la ración y lo que tú toleras.',
    searchPlaceholder: 'Buscar un alimento…',
    readMore: 'Leer más',
    seeCategory: 'Ver la categoría',

    heroBadge: 'Escáner FODMAP para iOS y Android',
    heroTitle: '¿Puedo comer esto? Escanéalo y lo sabes.',
    heroText:
      'Fodmind clasifica 1.843 alimentos con un semáforo FODMAP, escanea códigos de barras, lee etiquetas con la cámara y te acompaña en la dieta baja en FODMAP fase a fase.',
    heroCta: 'Descargar gratis',
    heroCtaSecondary: 'Explorar alimentos',
    statFoods: '1.843 alimentos clasificados',
    statOffline: 'Sin cuentas ni anuncios, funciona offline',
    statLangs: 'En 6 idiomas',

    featuresTitle: 'Todo lo que necesitas para la dieta baja en FODMAP',
    features: [
      {
        icon: '📷',
        t: 'Lector de etiquetas',
        d: 'Fotografía la lista de ingredientes de un producto y Fodmind te dice si es bajo en FODMAP.',
      },
      {
        icon: '🔎',
        t: 'Escáner de código de barras',
        d: 'Escanea cualquier envase y consulta su clasificación al momento, en el supermercado.',
      },
      {
        icon: '🚦',
        t: 'Semáforo por raciones',
        d: 'Verde, ámbar o rojo según la ración de verdad que se come, no solo según la tabla de laboratorio.',
      },
      {
        icon: '🗺️',
        t: 'Guía por fases',
        d: 'Eliminación, reintroducción y personalización explicadas paso a paso, con retos prácticos.',
      },
      {
        icon: '📔',
        t: 'Diario de síntomas',
        d: 'Anota comidas y síntomas con su intensidad y descubre tus desencadenantes.',
      },
      {
        icon: '🍳',
        t: 'Recetas',
        d: 'Recetas bajas en FODMAP filtrables para cada comida del día.',
      },
    ],

    exploreTitle: '1.843 alimentos, con su ración segura',
    exploreText:
      'Cada alimento lleva su semáforo, su ración segura en gramos y los FODMAPs que contiene. Empieza por lo que más buscas:',
    exploreCta: 'Ver todos los alimentos',

    faqTitle: 'Preguntas frecuentes',
    faq: [
      {
        q: '¿Qué son los FODMAP?',
        a: 'Son hidratos de carbono de cadena corta (oligosacáridos, disacáridos, monosacáridos y polioles) que se absorben mal en el intestino delgado y fermentan, causando gases, hinchazón y dolor en personas con intestino sensible.',
      },
      {
        q: '¿Es gratis?',
        a: 'Puedes descargar Fodmind gratis y consultar el buscador de alimentos. El lector de etiquetas, la guía completa y el diario se desbloquean con una suscripción, con una semana de prueba gratis.',
      },
      {
        q: '¿Funciona sin conexión?',
        a: 'Sí. La base de alimentos, la guía y el diario funcionan 100 % offline. Solo el lector de etiquetas necesita conexión para enviar la foto al servidor.',
      },
      {
        q: '¿Sustituye el consejo de un dietista?',
        a: 'No. Fodmind es una herramienta educativa que te ayuda a seguir la dieta baja en FODMAP, pero no diagnostica ni sustituye a un profesional sanitario.',
      },
    ],

    levelNames: {
      low: 'Bajo en FODMAP',
      moderate: 'Moderado',
      high: 'Alto en FODMAP',
    },
    levelDescriptions: {
      low: 'Puedes comer una ración normal sin problema.',
      moderate: 'La ración segura es menor que la habitual: ajusta la cantidad.',
      high: 'La ración habitual supera la ración segura. Mira cuánto cabe: no es una prohibición.',
    },
    safeServing: 'Ración segura',
    typicalServing: 'Ración habitual',
    servingContext: 'Una ración normal son {t} {u} y la segura {r} {u}: la diferencia es lo que decide si sienta bien.',
    servingContextZero: 'Una ración normal son {t} {u}, y no hay ninguna cantidad establecida como segura.',
    fodmapPresent: 'FODMAPs en cantidad relevante',
    fodmapTypes: {
      fructans: 'Fructanos',
      gos: 'GOS (galacto-oligosacáridos)',
      lactose: 'Lactosa',
      fructose: 'Fructosa en exceso',
      sorbitol: 'Sorbitol',
      mannitol: 'Manitol',
    },
    noLimit: 'Sin límite práctico',
    notEstablished: 'Ración baja no establecida',
    similarTitle: 'Parecidos que sí puedes',
    similarSub: 'Cumplen un papel parecido en el plato, con mejor tolerancia.',
    notice:
      'Información educativa, no consejo médico. Datos compilados de literatura científica pública y verificados alimento a alimento.',
    foodFaqQ: '{name}: ¿alimento bajo en FODMAP?',
    faqALow:
      'Sí. {name}: nivel bajo en FODMAP en una ración de {r} {u}. Ten en cuenta que los FODMAP se acumulan a lo largo del día: junto a otros alimentos con el mismo FODMAP, la tolerancia puede cambiar.',
    faqAModerate:
      'Con matices. {name}: nivel moderado. La ración segura ({r} {u}) es más pequeña que la habitual: ajusta la cantidad y no la superes.',
    faqAHigh:
      'En ración habitual, no. {name}: nivel alto en FODMAP. La ración segura ({r} {u}) es mucho menor que una normal: ajusta la cantidad y observa tu tolerancia.',
    faqAHighZero:
      'No. {name}: nivel alto en FODMAP y sin una ración segura establecida. En la fase de eliminación de la dieta se evita.',
    faqANoLimit:
      'Sí. {name}: sin límite práctico conocido; cuenta como alimento bajo en FODMAP en cantidades normales de consumo.',
    faqANotEstablished:
      'No hay datos suficientes para fijar una ración segura de {name}. Ve con cautela y consulta la etiqueta del producto concreto.',
    foodMetaTitle: '{name}: ¿alimento bajo en FODMAP? Ración segura y semáforo',
    foodMetaDescLow:
      '{name}: nivel bajo en FODMAP en una ración de {r} {u}. Ración segura, FODMAP que contiene y alternativas, en Fodmind.',
    foodMetaDescModerate:
      '{name}: nivel moderado en FODMAP, con una ración segura de {r} {u}. Cuánto se puede comer y alternativas, en Fodmind.',
    foodMetaDescHigh:
      '{name}: nivel alto en FODMAP en ración habitual. Ración segura, el porqué y con qué sustituir, en Fodmind.',
    foodMetaDescNull:
      '{name}: sin límite práctico conocido, nivel bajo en FODMAP en cantidades normales. Ración, FODMAP y alternativas en Fodmind.',
    foodMetaDescNoEst:
      '{name}: ración baja no establecida. Clasificación FODMAP, FODMAPs presentes y alternativas en Fodmind.',

    foodsIndexTitle: 'Alimentos y FODMAPs',
    foodsIndexText:
      'Busca un alimento o explora por categoría. Cada ficha muestra el semáforo FODMAP, la ración segura en gramos y los FODMAPs que contiene.',
    categoriesTitle: 'Por categorías',
    catMetaTitle: 'Alimentos {cat} y FODMAP: cuáles puedes comer',
    catMetaDesc:
      'Lista de {cat} con su clasificación FODMAP: semáforo, ración segura en gramos y FODMAPs presentes. Con el escáner de Fodmind lo compruebas en el súper.',
    nFoods: '{n} alimentos',

    guideTitle: 'Guía de la dieta baja en FODMAP',
    guideText:
      'Qué son los FODMAPs, cómo funciona la eliminación, cómo reintroducir alimentos y cómo personalizar tu dieta: el método completo, gratis.',
    guideIndexTitle: 'La guía',

    blogTitle: 'Blog',
    blogText: 'Guías prácticas sobre la dieta baja en FODMAP, sin listas copiadas ni promesas milagro.',
    blogIndexTitle: 'El blog',

    privacyTitle: 'Política de privacidad',
    privacyBody: [
      'Fodmind no tiene cuentas, no pide datos personales y no muestra publicidad. Las búsquedas de alimentos, el diario y la guía funcionan íntegramente en tu dispositivo y esa información no sale de él.',
      'Escáner de etiquetas y de platos: si fotografías la lista de ingredientes de un producto o un plato, la foto se envía a nuestro servidor para leerla mejor que tu móvil. Nuestro servidor no la guarda; el proveedor externo de reconocimiento de imagen puede conservarla hasta 30 días.',
      'El escáner de código de barras funciona en el propio móvil y no envía nada más allá de la consulta.',
      'Compras: las suscripciones se gestionan por Apple (App Store) o Google (Play Store). El estado de tu suscripción nos llega de forma anónima a través de RevenueCat para desbloquear las funciones premium. No conocemos tu identidad ni tus datos de pago.',
      'Esta web no usa cookies de seguimiento. Las visitas se miden de forma anónima y agregada con Cloudflare Web Analytics, y los clics en los botones de descarga se cuentan también de forma agregada, sin identificadores.',
      'Contacto: soporte@fodmind.com',
    ],
    termsTitle: 'Términos de uso',
    termsBody: [
      'Fodmind es una herramienta educativa sobre la dieta baja en FODMAP. No diagnostica, no trata y no sustituye el consejo de un médico o dietista-nutricionista. Si tienes síntomas digestivos, consulta a un profesional sanitario antes de empezar una dieta de eliminación.',
      'La base de datos se compila de literatura científica pública y se verifica alimento a alimento, pero puede contener errores u quedar desactualizada. Los productos comerciales cambian de fórmula: comprueba siempre la etiqueta del producto concreto.',
      'Las suscripciones se renuevan automáticamente salvo cancelación. Puedes gestionarlas o cancelarlas desde la configuración de tu cuenta de App Store o Google Play. La prueba gratuita, si está disponible, se convierte en suscripción de pago si no se cancela antes de terminar.',
      'Fodmind, su logotipo y el contenido de esta web son propiedad de su autor. Los datos de alimentos pueden citarse con atribución y enlace a esta web.',
      'Nos reservamos el derecho de modificar la app y esta web. La ley aplicable es la española.',
    ],

    footerDisclaimer: 'Fodmind es una herramienta educativa y no sustituye el consejo de un profesional sanitario.',
    footerSources:
      'Base de datos propia compilada de literatura científica pública (Monash University, Ciqual, y otras fuentes citadas en la app).',
    langSwitch: 'Idioma',

    notFoundTitle: 'Esta página no existe',
    notFoundText: 'Puede que el enlace esté mal escrito o que la página se haya movido. Busca el alimento desde aquí:',
    metaHomeTitle: 'Fodmind — Escáner FODMAP: semáforo de alimentos, lector de etiquetas y guía',
    metaHomeDesc:
      'Escanea un producto, fotografía una etiqueta o busca entre 1.843 alimentos y sabrás al instante si es bajo en FODMAP. Guía por fases, diario y recetas. Gratis en iOS y Android.',
  },

  en: {
    navAlimentos: 'Foods',
    navGuia: 'Guide',
    navBlog: 'Blog',
    ctaApp: 'Get the app',
    ctaEscanerTitulo: 'In the supermarket? Scan the label',
    ctaEscanerTexto:
      'Point the camera at the ingredient list: the app marks every FODMAP word and tells you why. Free on iOS and Android.',
    ctaEscanerAlt: 'Result from the Fodmind label reader: the FODMAP ingredients, marked in red',
    cerrar: 'Close',
    badgeApple: 'Download on the',
    badgePlay: 'Get it on',
    ctaEscanear: 'Scan the pack',
    navEscaner: 'Scanner',
    escanerH1: 'FODMAP scanner',
    escanerIntro: 'The same reader as the app: point at the barcode or paste the list and see which words are a FODMAP and why.',
    escanerBotonCodigo: 'Scan a barcode',
    escanerTope: 'Three barcodes a day on the web. In the app, unlimited and offline.',
    escanerCamaraNo: 'I could not open the camera. Allow access or paste the ingredient list.',
    metaEscanerTitle: 'FODMAP scanner online: read the label of any product',
    metaEscanerDesc:
      'Scan the barcode or paste the ingredient list and see which words are a FODMAP, with the same reader as the Fodmind app. Free, in the browser.',
    lectorNota: 'In the shop there is nothing to paste: point the camera and the app reads the pack.',
    lectorAviso: 'Words only: the app also weighs the portion and what you tolerate.',
    searchPlaceholder: 'Search a food…',
    readMore: 'Read more',
    seeCategory: 'View category',

    heroBadge: 'FODMAP scanner for iOS and Android',
    heroTitle: 'Can I eat this? Scan it and you’ll know.',
    heroText:
      'Fodmind classifies 1,843 foods with a FODMAP traffic light, scans barcodes, reads ingredient labels with your camera and walks you through the low FODMAP diet phase by phase.',
    heroCta: 'Download free',
    heroCtaSecondary: 'Browse foods',
    statFoods: '1,843 foods classified',
    statOffline: 'No accounts, no ads, works offline',
    statLangs: 'In 6 languages',

    featuresTitle: 'Everything you need for the low FODMAP diet',
    features: [
      {
        icon: '📷',
        t: 'Label reader',
        d: 'Photograph a product’s ingredient list and Fodmind tells you whether it is low FODMAP.',
      },
      {
        icon: '🔎',
        t: 'Barcode scanner',
        d: 'Scan any package and check its rating on the spot, right in the supermarket.',
      },
      {
        icon: '🚦',
        t: 'Serving-based traffic light',
        d: 'Green, amber or red based on the serving people actually eat, not just the lab table.',
      },
      {
        icon: '🗺️',
        t: 'Phase-by-phase guide',
        d: 'Elimination, reintroduction and personalization explained step by step, with practical challenges.',
      },
      {
        icon: '📔',
        t: 'Symptom diary',
        d: 'Log meals and symptoms with intensity and discover your personal triggers.',
      },
      {
        icon: '🍳',
        t: 'Recipes',
        d: 'Filterable low FODMAP recipes for every meal of the day.',
      },
    ],

    exploreTitle: '1,843 foods, each with its safe serving',
    exploreText:
      'Every food comes with its traffic light, its safe serving in grams and the FODMAPs it contains. Start with what you search most:',
    exploreCta: 'See all foods',

    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'What are FODMAPs?',
        a: 'They are short-chain carbohydrates (oligosaccharides, disaccharides, monosaccharides and polyols) that are poorly absorbed in the small intestine and ferment, causing gas, bloating and pain in people with sensitive guts.',
      },
      {
        q: 'Is it free?',
        a: 'You can download Fodmind for free and use the food search. The label reader, the full guide and the diary are unlocked with a subscription, which includes a one-week free trial.',
      },
      {
        q: 'Does it work offline?',
        a: 'Yes. The food database, the guide and the diary work 100% offline. Only the label reader needs a connection to send the photo to the server.',
      },
      {
        q: 'Does it replace a dietitian?',
        a: 'No. Fodmind is an educational tool that helps you follow the low FODMAP diet, but it does not diagnose and does not replace a healthcare professional.',
      },
    ],

    levelNames: {
      low: 'Low FODMAP',
      moderate: 'Moderate',
      high: 'High FODMAP',
    },
    levelDescriptions: {
      low: 'You can eat a normal serving without a problem.',
      moderate: 'The safe serving is smaller than a regular one: adjust the amount.',
      high: 'A regular serving exceeds the safe serving. Check how much fits: it is not a ban.',
    },
    safeServing: 'Safe serving',
    typicalServing: 'Typical serving',
    servingContext: 'A normal serving is {t} {u} and the safe one {r} {u}: that gap is what decides whether it sits well.',
    servingContextZero: 'A normal serving is {t} {u}, and no amount has been established as safe.',
    fodmapPresent: 'FODMAPs in relevant amounts',
    fodmapTypes: {
      fructans: 'Fructans',
      gos: 'GOS (galacto-oligosaccharides)',
      lactose: 'Lactose',
      fructose: 'Excess fructose',
      sorbitol: 'Sorbitol',
      mannitol: 'Mannitol',
    },
    noLimit: 'No practical limit',
    notEstablished: 'Low serving not established',
    similarTitle: 'Similar foods you can eat',
    similarSub: 'They play a similar role on the plate, with better tolerance.',
    notice:
      'Educational information, not medical advice. Data compiled from public scientific literature and verified food by food.',
    foodFaqQ: '{name}: a low FODMAP food?',
    faqALow:
      'Yes. {name}: low in FODMAPs at a {r} {u} serving. Keep in mind that FODMAPs stack up over the day: alongside other foods containing the same FODMAP, tolerance can change.',
    faqAModerate:
      'With nuances. {name}: moderate. The safe serving ({r} {u}) is smaller than a regular serving: adjust the amount and do not exceed it.',
    faqAHigh:
      'In a regular serving, no. {name}: high in FODMAPs. The safe serving ({r} {u}) is far smaller than a normal one: adjust the amount and watch your tolerance.',
    faqAHighZero:
      'No. {name}: high in FODMAPs, with no safe serving established. It is one to avoid during the elimination phase of the diet.',
    faqANoLimit: 'Yes. {name}: no known practical limit; it counts as a low FODMAP food in normal amounts.',
    faqANotEstablished:
      'There is not enough data to establish a safe serving for {name}. Be cautious and check the label of the specific product.',
    foodMetaTitle: '{name}: low FODMAP or not? Safe serving and traffic light',
    foodMetaDescLow:
      '{name}: low in FODMAPs at a {r} {u} serving. Safe serving, the FODMAPs involved and alternatives, on Fodmind.',
    foodMetaDescModerate:
      '{name}: moderate in FODMAPs, with a safe serving of {r} {u}. How much fits and the alternatives, on Fodmind.',
    foodMetaDescHigh:
      '{name}: high in FODMAPs at a regular serving. Safe serving, the reason why and what to swap in, on Fodmind.',
    foodMetaDescNull:
      '{name}: no known practical limit, low in FODMAPs in normal amounts. Serving, FODMAPs and alternatives on Fodmind.',
    foodMetaDescNoEst:
      '{name}: low serving not established. FODMAP rating, FODMAPs present and alternatives on Fodmind.',

    foodsIndexTitle: 'Foods and FODMAPs',
    foodsIndexText:
      'Search for a food or browse by category. Each entry shows the FODMAP traffic light, the safe serving in grams and the FODMAPs it contains.',
    categoriesTitle: 'By category',
    catMetaTitle: '{cat} and FODMAPs: which ones you can eat',
    catMetaDesc:
      'List of {cat} with their FODMAP rating: traffic light, safe serving in grams and FODMAPs present. Check them in the shop with the Fodmind scanner.',
    nFoods: '{n} foods',

    guideTitle: 'Low FODMAP diet guide',
    guideText:
      'What FODMAPs are, how elimination works, how to reintroduce foods and how to personalize your diet: the complete method, free.',
    guideIndexTitle: 'The guide',

    blogTitle: 'Blog',
    blogText: 'Practical guides about the low FODMAP diet, with no copied lists and no miracle promises.',
    blogIndexTitle: 'The blog',

    privacyTitle: 'Privacy policy',
    privacyBody: [
      'Fodmind has no accounts, asks for no personal data and shows no ads. Food searches, the diary and the guide run entirely on your device and that information never leaves it.',
      'Label and plate scanner: if you photograph a product’s ingredient list or a plate, the photo is sent to our server, which reads it better than your phone. Our server does not store it; the external image recognition provider may retain it for up to 30 days.',
      'The barcode scanner runs on the phone itself and sends nothing beyond the lookup.',
      'Purchases: subscriptions are handled by Apple (App Store) or Google (Play Store). Your subscription status reaches us anonymously through RevenueCat to unlock premium features. We never learn your identity or payment details.',
      'This website uses no tracking cookies. Visits are measured anonymously and in aggregate with Cloudflare Web Analytics, and taps on the download buttons are counted in aggregate too, with no identifiers.',
      'Contact: soporte@fodmind.com',
    ],
    termsTitle: 'Terms of use',
    termsBody: [
      'Fodmind is an educational tool about the low FODMAP diet. It does not diagnose, treat, or replace the advice of a physician or registered dietitian. If you have digestive symptoms, talk to a healthcare professional before starting an elimination diet.',
      'The database is compiled from public scientific literature and verified food by food, but it may contain errors or become outdated. Commercial products change formulas: always check the label of the specific product.',
      'Subscriptions renew automatically unless cancelled. You can manage or cancel them from your App Store or Google Play account settings. The free trial, when available, converts into a paid subscription if not cancelled before it ends.',
      'Fodmind, its logo and the content of this website are the property of their author. Food data may be quoted with attribution and a link to this website.',
      'We reserve the right to modify the app and this website. Spanish law applies.',
    ],

    footerDisclaimer: 'Fodmind is an educational tool and does not replace the advice of a healthcare professional.',
    footerSources:
      'Own database compiled from public scientific literature (Monash University, Ciqual and other sources cited in the app).',
    langSwitch: 'Language',

    notFoundTitle: 'This page does not exist',
    notFoundText: 'The link may be mistyped, or the page may have moved. Look the food up from here:',
    metaHomeTitle: 'Fodmind — FODMAP scanner: food traffic light, label reader and guide',
    metaHomeDesc:
      'Scan a product, photograph a label or search 1,843 foods and know instantly whether it is low FODMAP. Phase guide, diary and recipes. Free on iOS and Android.',
  },

  fr: {
    navAlimentos: 'Aliments',
    navGuia: 'Guide',
    navBlog: 'Blog',
    ctaApp: 'Télécharger l’app',
    ctaEscanerTitulo: 'Au supermarché ? Scannez l’étiquette',
    ctaEscanerTexto:
      'Visez la liste des ingrédients avec l’appareil photo : l’app repère chaque mot FODMAP et vous dit pourquoi. Gratuite sur iOS et Android.',
    ctaEscanerAlt: 'Résultat du lecteur d’étiquettes Fodmind : les ingrédients FODMAP, marqués en rouge',
    cerrar: 'Fermer',
    badgeApple: 'Télécharger dans l’',
    badgePlay: 'Disponible sur',
    ctaEscanear: 'Scanner le paquet',
    navEscaner: 'Scanner',
    escanerH1: 'Scanner FODMAP',
    escanerIntro: 'Le même lecteur que l’app : visez le code-barres ou collez la liste et voyez quels mots sont des FODMAP et pourquoi.',
    escanerBotonCodigo: 'Scanner un code-barres',
    escanerTope: 'Trois codes-barres par jour sur le web. Dans l’app, sans limite et hors ligne.',
    escanerCamaraNo: 'Impossible d’ouvrir l’appareil photo. Autorisez l’accès ou collez la liste d’ingrédients.',
    metaEscanerTitle: 'Scanner FODMAP en ligne : lisez l’étiquette de n’importe quel produit',
    metaEscanerDesc:
      'Scannez le code-barres ou collez la liste d’ingrédients et voyez quels mots sont des FODMAP, avec le même lecteur que l’app Fodmind. Gratuit, dans le navigateur.',
    lectorNota: 'En magasin, rien à coller : visez avec l’appareil photo et l’app lit le paquet.',
    lectorAviso: 'Des mots seulement : l’app pèse aussi la portion et ce que vous tolérez.',
    searchPlaceholder: 'Rechercher un aliment…',
    readMore: 'Lire la suite',
    seeCategory: 'Voir la catégorie',

    heroBadge: 'Scanner FODMAP pour iOS et Android',
    heroTitle: 'Puis-je manger ça ? Scannez et vous saurez.',
    heroText:
      'Fodmind classe 1 843 aliments avec un feu tricolore FODMAP, scanne les codes-barres, lit les étiquettes avec la caméra et vous accompagne dans le régime pauvre en FODMAP, phase par phase.',
    heroCta: 'Télécharger gratuitement',
    heroCtaSecondary: 'Explorer les aliments',
    statFoods: '1 843 aliments classés',
    statOffline: 'Sans comptes ni pub, fonctionne hors ligne',
    statLangs: 'En 6 langues',

    featuresTitle: 'Tout ce qu’il faut pour le régime pauvre en FODMAP',
    features: [
      {
        icon: '📷',
        t: 'Lecteur d’étiquettes',
        d: 'Photographiez la liste d’ingrédients d’un produit et Fodmind vous dit s’il est pauvre en FODMAP.',
      },
      {
        icon: '🔎',
        t: 'Scanner de code-barres',
        d: 'Scannez n’importe quel emballage et consultez sa classification sur le champ, au supermarché.',
      },
      {
        icon: '🚦',
        t: 'Feu tricolore par portions',
        d: 'Vert, orange ou rouge selon la portion réellement mangée, pas seulement selon le tableau de laboratoire.',
      },
      {
        icon: '🗺️',
        t: 'Guide phase par phase',
        d: 'Élimination, réintroduction et personnalisation expliquées pas à pas, avec des défis pratiques.',
      },
      {
        icon: '📔',
        t: 'Journal des symptômes',
        d: 'Notez repas et symptômes avec leur intensité et découvrez vos déclencheurs.',
      },
      {
        icon: '🍳',
        t: 'Recettes',
        d: 'Recettes pauvres en FODMAP filtrables pour chaque repas de la journée.',
      },
    ],

    exploreTitle: '1 843 aliments, chacun avec sa portion sûre',
    exploreText:
      'Chaque aliment a son feu tricolore, sa portion sûre en grammes et les FODMAP qu’il contient. Commencez par ce que vous cherchez le plus :',
    exploreCta: 'Voir tous les aliments',

    faqTitle: 'Questions fréquentes',
    faq: [
      {
        q: 'Que sont les FODMAP ?',
        a: 'Ce sont des glucides à chaîne courte (oligosaccharides, disaccharides, monosaccharides et polyols) mal absorbés par l’intestin grêle qui fermentent, causant gaz, ballonnements et douleurs chez les personnes à l’intestin sensible.',
      },
      {
        q: 'Est-ce gratuit ?',
        a: 'Vous pouvez télécharger Fodmind gratuitement et consulter la recherche d’aliments. Le lecteur d’étiquettes, le guide complet et le journal se débloquent avec un abonnement, avec une semaine d’essai gratuit.',
      },
      {
        q: 'Fonctionne-t-il hors ligne ?',
        a: 'Oui. La base d’aliments, le guide et le journal fonctionnent à 100 % hors ligne. Seul le lecteur d’étiquettes a besoin d’une connexion pour envoyer la photo au serveur.',
      },
      {
        q: 'Remplace-t-il un diététicien ?',
        a: 'Non. Fodmind est un outil éducatif qui aide à suivre le régime pauvre en FODMAP, mais il ne diagnostique pas et ne remplace pas un professionnel de santé.',
      },
    ],

    levelNames: {
      low: 'Pauvre en FODMAP',
      moderate: 'Modéré',
      high: 'Riche en FODMAP',
    },
    levelDescriptions: {
      low: 'Vous pouvez en manger une portion normale sans problème.',
      moderate: 'La portion sûre est plus petite que l’habituelle : ajustez la quantité.',
      high: 'La portion habituelle dépasse la portion sûre. Regardez ce qui passe : ce n’est pas une interdiction.',
    },
    safeServing: 'Portion sûre',
    typicalServing: 'Portion habituelle',
    servingContext: 'Une portion normale, c’est {t} {u}, et la portion sûre {r} {u} : c’est cet écart qui décide de la tolérance.',
    servingContextZero: 'Une portion normale, c’est {t} {u}, et aucune quantité n’est établie comme sûre.',
    fodmapPresent: 'FODMAP en quantité significative',
    fodmapTypes: {
      fructans: 'Fructanes',
      gos: 'GOS (galacto-oligosaccharides)',
      lactose: 'Lactose',
      fructose: 'Fructose en excès',
      sorbitol: 'Sorbitol',
      mannitol: 'Mannitol',
    },
    noLimit: 'Pas de limite pratique',
    notEstablished: 'Portion sûre non établie',
    similarTitle: 'Des équivalents que vous pouvez manger',
    similarSub: 'Ils jouent un rôle similaire dans l’assiette, avec une meilleure tolérance.',
    notice:
      'Information éducative, pas un avis médical. Données compilées à partir de la littérature scientifique publique et vérifiées aliment par aliment.',
    foodFaqQ: '{name} : un aliment pauvre en FODMAP ?',
    faqALow:
      'Oui. {name} : aliment pauvre en FODMAP pour une portion de {r} {u}. Attention, les FODMAP s’accumulent au fil de la journée : avec d’autres aliments contenant le même FODMAP, la tolérance peut changer.',
    faqAModerate:
      'Avec des nuances. {name} : niveau modéré. La portion sûre ({r} {u}) est plus petite que la portion habituelle : ajustez la quantité sans la dépasser.',
    faqAHigh:
      'En portion habituelle, non. {name} : aliment riche en FODMAP. La portion sûre ({r} {u}) est bien plus petite qu’une portion normale : ajustez la quantité et observez votre tolérance.',
    faqAHighZero:
      'Non. {name} : aliment riche en FODMAP, sans portion sûre établie. À éviter pendant la phase d’élimination du régime.',
    faqANoLimit:
      'Oui. {name} : pas de limite pratique connue ; un aliment considéré comme pauvre en FODMAP aux quantités normalement consommées.',
    faqANotEstablished:
      'Il n’y a pas assez de données pour établir une portion sûre pour {name}. Prudence, et vérifiez l’étiquette du produit concerné.',
    foodMetaTitle: '{name} : est-ce pauvre en FODMAP ? Portion sûre et feu tricolore',
    foodMetaDescLow:
      '{name} : aliment pauvre en FODMAP pour une portion de {r} {u}. Portion sûre, FODMAP présents et alternatives, sur Fodmind.',
    foodMetaDescModerate:
      '{name} : niveau modéré en FODMAP, avec une portion sûre de {r} {u}. Quelle quantité manger et quelles alternatives, sur Fodmind.',
    foodMetaDescHigh:
      '{name} : aliment riche en FODMAP en portion habituelle. Portion sûre, explication et aliments de remplacement, sur Fodmind.',
    foodMetaDescNull:
      '{name} : pas de limite pratique connue, aliment pauvre en FODMAP aux quantités normales. Portion, FODMAP et alternatives sur Fodmind.',
    foodMetaDescNoEst:
      '{name} : portion sûre non établie. Classification FODMAP, FODMAP présents et alternatives sur Fodmind.',

    foodsIndexTitle: 'Aliments et FODMAP',
    foodsIndexText:
      'Cherchez un aliment ou explorez par catégorie. Chaque fiche montre le feu tricolore FODMAP, la portion sûre en grammes et les FODMAP présents.',
    categoriesTitle: 'Par catégories',
    catMetaTitle: '{cat} et FODMAP : lesquels manger',
    catMetaDesc:
      'Liste de {cat} avec leur classification FODMAP : feu tricolore, portion sûre en grammes et FODMAP présents. Vérifiez-les au supermarché avec le scanner Fodmind.',
    nFoods: '{n} aliments',

    guideTitle: 'Guide du régime pauvre en FODMAP',
    guideText:
      'Ce que sont les FODMAP, comment fonctionne l’élimination, comment réintroduire et personnaliser votre régime : la méthode complète, gratuitement.',
    guideIndexTitle: 'Le guide',

    blogTitle: 'Blog',
    blogText: 'Guides pratiques sur le régime pauvre en FODMAP, sans listes copiées ni promesses miracles.',
    blogIndexTitle: 'Le blog',

    privacyTitle: 'Politique de confidentialité',
    privacyBody: [
      'Fodmind n’a pas de comptes, ne demande aucune donnée personnelle et n’affiche aucune publicité. Les recherches d’aliments, le journal et le guide fonctionnent entièrement sur votre appareil et ces informations n’en sortent pas.',
      'Lecteur d’étiquettes et de plats : si vous photographiez la liste d’ingrédients d’un produit ou un plat, la photo est envoyée à notre serveur, qui la lit mieux que votre téléphone. Notre serveur ne la conserve pas ; le prestataire externe de reconnaissance d’image peut la conserver jusqu’à 30 jours.',
      'Le scanner de code-barres fonctionne sur le téléphone lui-même et n’envoie rien au-delà de la consultation.',
      'Achats : les abonnements sont gérés par Apple (App Store) ou Google (Play Store). Le statut de votre abonnement nous parvient de manière anonyme via RevenueCat pour débloquer les fonctions premium. Nous ne connaissons ni votre identité ni vos moyens de paiement.',
      'Ce site n’utilise pas de cookies de suivi. Les visites sont mesurées de façon anonyme et agrégée avec Cloudflare Web Analytics, et les clics sur les boutons de téléchargement sont aussi comptés de façon agrégée, sans identifiant.',
      'Contact : soporte@fodmind.com',
    ],
    termsTitle: 'Conditions d’utilisation',
    termsBody: [
      'Fodmind est un outil éducatif sur le régime pauvre en FODMAP. Il ne diagnostique pas, ne traite pas et ne remplace pas l’avis d’un médecin ou d’un diététicien-nutritionniste. En cas de symptômes digestifs, consultez un professionnel de santé avant de commencer un régime d’élimination.',
      'La base de données est compilée à partir de la littérature scientifique publique et vérifiée aliment par aliment, mais elle peut contenir des erreurs ou devenir obsolète. Les produits commerciaux changent de formule : vérifiez toujours l’étiquette du produit concerné.',
      'Les abonnements se renouvellent automatiquement sauf annulation. Vous pouvez les gérer ou les annuler depuis les réglages de votre compte App Store ou Google Play. L’essai gratuit, s’il est disponible, devient un abonnement payant s’il n’est pas annulé avant son terme.',
      'Fodmind, son logo et le contenu de ce site sont la propriété de leur auteur. Les données d’aliments peuvent être citées avec attribution et un lien vers ce site.',
      'Nous nous réservons le droit de modifier l’application et ce site. Le droit applicable est le droit espagnol.',
    ],

    footerDisclaimer: 'Fodmind est un outil éducatif et ne remplace pas l’avis d’un professionnel de santé.',
    footerSources:
      'Base de données propre, compilée à partir de la littérature scientifique publique (Monash University, Ciqual et autres sources citées dans l’app).',
    langSwitch: 'Langue',

    notFoundTitle: 'Cette page n’existe pas',
    notFoundText: 'Le lien est peut-être mal écrit, ou la page a été déplacée. Cherchez l’aliment ici :',
    metaHomeTitle: 'Fodmind — Scanner FODMAP : feu tricolore des aliments, lecteur d’étiquettes et guide',
    metaHomeDesc:
      'Scannez un produit, photographiez une étiquette ou cherchez parmi 1 843 aliments et sachez aussitôt s’il est pauvre en FODMAP. Guide par phases, journal et recettes. Gratuit sur iOS et Android.',
  },

  de: {
    navAlimentos: 'Lebensmittel',
    navGuia: 'Anleitung',
    navBlog: 'Blog',
    ctaApp: 'App laden',
    ctaEscanerTitulo: 'Im Supermarkt? Scanne das Etikett',
    ctaEscanerTexto:
      'Halte die Kamera auf die Zutatenliste: Die App markiert jedes FODMAP-Wort und sagt dir, warum. Gratis für iOS und Android.',
    ctaEscanerAlt: 'Ergebnis des Fodmind-Etiketten-Lesers: die FODMAP-Zutaten, rot markiert',
    cerrar: 'Schließen',
    badgeApple: 'Laden im',
    badgePlay: 'Jetzt bei',
    ctaEscanear: 'Packung scannen',
    navEscaner: 'Scanner',
    escanerH1: 'FODMAP-Scanner',
    escanerIntro: 'Derselbe Leser wie in der App: auf den Barcode zielen oder die Liste einfügen und sehen, welche Wörter ein FODMAP sind und warum.',
    escanerBotonCodigo: 'Barcode scannen',
    escanerTope: 'Drei Barcodes am Tag im Web. In der App ohne Limit und offline.',
    escanerCamaraNo: 'Ich konnte die Kamera nicht öffnen. Erlaube den Zugriff oder füge die Zutatenliste ein.',
    metaEscanerTitle: 'FODMAP-Scanner online: das Etikett jedes Produkts lesen',
    metaEscanerDesc:
      'Scanne den Barcode oder füge die Zutatenliste ein und sieh, welche Wörter ein FODMAP sind, mit demselben Leser wie die Fodmind-App. Gratis, im Browser.',
    lectorNota: 'Im Laden musst du nichts einfügen: Kamera drauf, die App liest die Packung.',
    lectorAviso: 'Nur Wörter: Die App wiegt außerdem die Portion und was du verträgst.',
    searchPlaceholder: 'Lebensmittel suchen…',
    readMore: 'Weiterlesen',
    seeCategory: 'Kategorie ansehen',

    heroBadge: 'FODMAP-Scanner für iOS und Android',
    heroTitle: 'Darf ich das essen? Einfach scannen.',
    heroText:
      'Fodmind ordnet 1.843 Lebensmittel mit einer FODMAP-Ampel ein, scannt Barcodes, liest Zutatenlisten mit der Kamera und begleitet dich durch die FODMAP-arme Ernährung, Phase für Phase.',
    heroCta: 'Kostenlos laden',
    heroCtaSecondary: 'Lebensmittel entdecken',
    statFoods: '1.843 Lebensmittel klassifiziert',
    statOffline: 'Ohne Konten und Werbung, funktioniert offline',
    statLangs: 'In 6 Sprachen',

    featuresTitle: 'Alles für die FODMAP-arme Ernährung',
    features: [
      {
        icon: '📷',
        t: 'Etiketten-Leser',
        d: 'Fotografiere die Zutatenliste eines Produkts und Fodmind sagt dir, ob es FODMAP-arm ist.',
      },
      {
        icon: '🔎',
        t: 'Barcode-Scanner',
        d: 'Scanne jede Verpackung und sieh sofort die Einstufung – mitten im Supermarkt.',
      },
      {
        icon: '🚦',
        t: 'Ampel nach Portionen',
        d: 'Grün, gelb oder rot nach der Portion, die wirklich gegessen wird – nicht nur nach der Labortabelle.',
      },
      {
        icon: '🗺️',
        t: 'Anleitung Phase für Phase',
        d: 'Eliminierung, Wiedereinführung und Personalisierung Schritt für Schritt, mit praktischen Tests.',
      },
      {
        icon: '📔',
        t: 'Symptomtagebuch',
        d: 'Halte Mahlzeiten und Symptome mit Intensität fest und entdecke deine Auslöser.',
      },
      {
        icon: '🍳',
        t: 'Rezepte',
        d: 'Filterbare FODMAP-arme Rezepte für jede Mahlzeit des Tages.',
      },
    ],

    exploreTitle: '1.843 Lebensmittel, jedes mit sicherer Portion',
    exploreText:
      'Jedes Lebensmittel hat seine Ampel, seine sichere Portion in Gramm und die FODMAPs, die es enthält. Starte mit dem, was du am häufigsten suchst:',
    exploreCta: 'Alle Lebensmittel ansehen',

    faqTitle: 'Häufige Fragen',
    faq: [
      {
        q: 'Was sind FODMAPs?',
        a: 'Das sind kurzkettige Kohlenhydrate (Oligosaccharide, Disaccharide, Monosaccharide und Polyole), die im Dünndarm schlecht aufgenommen werden und vergären. Bei empfindlichem Darm verursachen sie Blähungen, Bauchschmerzen und Unwohlsein.',
      },
      {
        q: 'Ist die App kostenlos?',
        a: 'Du kannst Fodmind kostenlos laden und die Lebensmittelsuche nutzen. Etiketten-Leser, vollständige Anleitung und Tagebuch schaltet ein Abo frei, mit einer Woche kostenlos zum Testen.',
      },
      {
        q: 'Funktioniert sie offline?',
        a: 'Ja. Lebensmitteldatenbank, Anleitung und Tagebuch funktionieren zu 100 % offline. Nur der Etiketten-Leser braucht eine Verbindung, um das Foto an den Server zu schicken.',
      },
      {
        q: 'Ersetzt sie einen Ernährungsberater?',
        a: 'Nein. Fodmind ist ein Bildungswerkzeug, das dir bei der FODMAP-armen Ernährung hilft. Es stellt keine Diagnosen und ersetzt keine medizinische Beratung.',
      },
    ],

    levelNames: {
      low: 'FODMAP-arm',
      moderate: 'Moderat',
      high: 'FODMAP-reich',
    },
    levelDescriptions: {
      low: 'Eine normale Portion ist unproblematisch.',
      moderate: 'Die sichere Portion ist kleiner als die übliche: Passe die Menge an.',
      high: 'Die übliche Portion übersteigt die sichere. Schau, wie viel passt: Das ist kein Verbot.',
    },
    safeServing: 'Sichere Portion',
    typicalServing: 'Übliche Portion',
    servingContext: 'Eine normale Portion sind {t} {u}, die sichere {r} {u}: dieser Abstand entscheidet, ob es bekommt.',
    servingContextZero: 'Eine normale Portion sind {t} {u}; eine sichere Menge ist nicht ermittelt.',
    fodmapPresent: 'FODMAPs in relevanter Menge',
    fodmapTypes: {
      fructans: 'Fructane',
      gos: 'GOS (Galacto-Oligosaccharide)',
      lactose: 'Laktose',
      fructose: 'Überschüssige Fruktose',
      sorbitol: 'Sorbit',
      mannitol: 'Mannit',
    },
    noLimit: 'Keine praktische Grenze',
    notEstablished: 'Sichere Portion nicht ermittelt',
    similarTitle: 'Ähnliche Lebensmittel, die du essen kannst',
    similarSub: 'Sie erfüllen auf dem Teller eine ähnliche Aufgabe und werden besser vertragen.',
    notice:
      'Bildungsinformation, kein medizinischer Rat. Daten aus öffentlicher wissenschaftlicher Literatur, Lebensmittel für Lebensmittel geprüft.',
    foodFaqQ: '{name}: FODMAP-arm oder nicht?',
    faqALow:
      'Ja. {name}: FODMAP-arm bei einer Portion von {r} {u}. Beachte: FODMAPs summieren sich über den Tag. Zusammen mit anderen Lebensmitteln mit demselben FODMAP kann sich die Toleranz ändern.',
    faqAModerate:
      'Mit Einschränkung. {name}: moderat. Die sichere Portion ({r} {u}) ist kleiner als die übliche. Passe die Menge an und überschreite sie nicht.',
    faqAHigh:
      'In üblicher Portionsgröße, nein. {name}: FODMAP-reich. Die sichere Portion ({r} {u}) ist viel kleiner als eine normale. Passe die Menge an und beobachte deine Toleranz.',
    faqAHighZero:
      'Nein. {name}: FODMAP-reich, ohne ermittelte sichere Portion. In der Eliminationsphase der Diät wird darauf verzichtet.',
    faqANoLimit: 'Ja. {name}: keine praktische Grenze bekannt; gilt in normalen Mengen als FODMAP-arm.',
    faqANotEstablished:
      'Es gibt nicht genug Daten, um eine sichere Portion für {name} festzulegen. Sei vorsichtig und prüfe das Etikett des konkreten Produkts.',
    foodMetaTitle: '{name}: FODMAP-arm oder nicht? Sichere Portion und Ampel',
    foodMetaDescLow:
      '{name}: FODMAP-arm bei einer Portion von {r} {u}. Sichere Portion, enthaltene FODMAPs und Alternativen – auf Fodmind.',
    foodMetaDescModerate:
      '{name}: moderat, mit einer sicheren Portion von {r} {u}. Wie viel möglich ist und welche Alternativen es gibt – auf Fodmind.',
    foodMetaDescHigh:
      '{name}: FODMAP-reich in üblicher Portion. Sichere Portion, der Grund und der passende Ersatz – auf Fodmind.',
    foodMetaDescNull:
      '{name}: keine praktische Grenze bekannt, in normalen Mengen FODMAP-arm. Portion, FODMAPs und Alternativen auf Fodmind.',
    foodMetaDescNoEst:
      '{name}: sichere Portion nicht ermittelt. FODMAP-Einstufung, enthaltene FODMAPs und Alternativen auf Fodmind.',

    foodsIndexTitle: 'Lebensmittel und FODMAPs',
    foodsIndexText:
      'Suche ein Lebensmittel oder stöbere nach Kategorie. Jede Karte zeigt die FODMAP-Ampel, die sichere Portion in Gramm und die enthaltenen FODMAPs.',
    categoriesTitle: 'Nach Kategorien',
    catMetaTitle: '{cat} und FODMAP: Was du essen kannst',
    catMetaDesc:
      'Liste von {cat} mit FODMAP-Einstufung: Ampel, sichere Portion in Gramm und enthaltene FODMAPs. Prüfe sie im Supermarkt mit dem Fodmind-Scanner.',
    nFoods: '{n} Lebensmittel',

    guideTitle: 'Anleitung zur FODMAP-armen Ernährung',
    guideText:
      'Was FODMAPs sind, wie die Eliminierung läuft, wie du Lebensmittel wiedereinführst und deine Ernährung personalisierst: die komplette Methode, gratis.',
    guideIndexTitle: 'Die Anleitung',

    blogTitle: 'Blog',
    blogText: 'Praktische Anleitungen zur FODMAP-armen Ernährung – ohne kopierte Listen und ohne Wunderversprechen.',
    blogIndexTitle: 'Der Blog',

    privacyTitle: 'Datenschutzerklärung',
    privacyBody: [
      'Fodmind hat keine Konten, fragt keine persönlichen Daten ab und zeigt keine Werbung. Lebensmittelsuche, Tagebuch und Anleitung laufen vollständig auf deinem Gerät; diese Informationen verlassen es nicht.',
      'Etiketten- und Gerichte-Scanner: Fotografierst du die Zutatenliste eines Produkts oder ein Gericht, wird das Foto an unseren Server gesendet, der es besser liest als dein Handy. Unser Server speichert es nicht; der externe Anbieter der Bilderkennung kann es bis zu 30 Tage aufbewahren.',
      'Der Barcode-Scanner läuft auf dem Handy selbst und sendet nichts über die Abfrage hinaus.',
      'Käufe: Abos werden über Apple (App Store) oder Google (Play Store) abgewickelt. Der Status deines Abos erreicht uns anonym über RevenueCat, um Premium-Funktionen freizuschalten. Deine Identität und Zahlungsdaten kennen wir nicht.',
      'Diese Website verwendet keine Tracking-Cookies. Besuche werden anonym und aggregiert mit Cloudflare Web Analytics gemessen, und Klicks auf die Download-Buttons werden ebenfalls nur aggregiert gezählt, ohne Kennungen.',
      'Kontakt: soporte@fodmind.com',
    ],
    termsTitle: 'Nutzungsbedingungen',
    termsBody: [
      'Fodmind ist ein Bildungswerkzeug zur FODMAP-armen Ernährung. Es diagnostiziert nicht, behandelt nicht und ersetzt nicht den Rat eines Arztes oder Diätassistenten. Bei Verdauungsbeschwerden sprich bitte mit einer Fachperson, bevor du eine Eliminierungsdiät beginnst.',
      'Die Datenbank stammt aus öffentlicher wissenschaftlicher Literatur und wird Lebensmittel für Lebensmittel geprüft, kann aber Fehler enthalten oder veralten. Kommerzielle Produkte ändern ihre Rezeptur: Prüfe immer das Etikett des konkreten Produkts.',
      'Abos verlängern sich automatisch, wenn sie nicht gekündigt werden. Verwalten oder kündigen kannst du sie in den Einstellungen deines App-Store- bzw. Google-Play-Kontos. Die kostenlose Testphase wird – wo verfügbar – zu einem kostenpflichtigen Abo, wenn sie nicht vorher gekündigt wird.',
      'Fodmind, sein Logo und der Inhalt dieser Website gehören ihrem Autor. Lebensmitteldaten dürfen mit Quellenangabe und Link auf diese Website zitiert werden.',
      'Wir behalten uns Änderungen an App und Website vor. Es gilt spanisches Recht.',
    ],

    footerDisclaimer: 'Fodmind ist ein Bildungswerkzeug und ersetzt nicht den Rat einer medizinischen Fachkraft.',
    footerSources:
      'Eigene Datenbank aus öffentlicher wissenschaftlicher Literatur (Monash University, Ciqual und weitere in der App genannte Quellen).',
    langSwitch: 'Sprache',

    notFoundTitle: 'Diese Seite gibt es nicht',
    notFoundText: 'Vielleicht ist der Link falsch geschrieben oder die Seite ist umgezogen. Such das Lebensmittel hier:',
    metaHomeTitle: 'Fodmind — FODMAP-Scanner: Lebensmittel-Ampel, Etiketten-Leser und Anleitung',
    metaHomeDesc:
      'Scanne ein Produkt, fotografiere ein Etikett oder suche unter 1.843 Lebensmitteln und weiß sofort, ob es FODMAP-arm ist. Phasen-Anleitung, Tagebuch und Rezepte. Gratis für iOS und Android.',
  },

  it: {
    navAlimentos: 'Alimenti',
    navGuia: 'Guida',
    navBlog: 'Blog',
    ctaApp: 'Scarica l’app',
    ctaEscanerTitulo: 'Al supermercato? Scansiona l’etichetta',
    ctaEscanerTexto:
      'Inquadra la lista degli ingredienti: l’app segna ogni parola FODMAP e ti dice perché. Gratis su iOS e Android.',
    ctaEscanerAlt: 'Risultato del lettore di etichette Fodmind: gli ingredienti FODMAP, segnati in rosso',
    cerrar: 'Chiudi',
    badgeApple: 'Scarica su',
    badgePlay: 'Disponibile su',
    ctaEscanear: 'Scansiona la confezione',
    navEscaner: 'Scanner',
    escanerH1: 'Scanner FODMAP',
    escanerIntro: 'Lo stesso lettore dell’app: inquadra il codice a barre o incolla la lista e scopri quali parole sono un FODMAP e perché.',
    escanerBotonCodigo: 'Scansiona un codice a barre',
    escanerTope: 'Tre codici al giorno sul web. Nell’app, senza limiti e offline.',
    escanerCamaraNo: 'Non sono riuscito ad aprire la fotocamera. Consenti l’accesso o incolla la lista di ingredienti.',
    metaEscanerTitle: 'Scanner FODMAP online: leggi l’etichetta di qualsiasi prodotto',
    metaEscanerDesc:
      'Scansiona il codice a barre o incolla la lista di ingredienti e scopri quali parole sono un FODMAP, con lo stesso lettore dell’app Fodmind. Gratis, nel browser.',
    lectorNota: 'In negozio non serve incollare nulla: inquadra con la fotocamera e l’app legge la confezione.',
    lectorAviso: 'Solo parole: l’app pesa anche la porzione e quello che tolleri.',
    searchPlaceholder: 'Cerca un alimento…',
    readMore: 'Leggi di più',
    seeCategory: 'Vedi la categoria',

    heroBadge: 'Scanner FODMAP per iOS e Android',
    heroTitle: 'Posso mangiarlo? Scansiona e lo scopri.',
    heroText:
      'Fodmind classifica 1.843 alimenti con un semaforo FODMAP, scansiona codici a barre, legge le etichette con la fotocamera e ti accompagna nella dieta povera di FODMAP, fase per fase.',
    heroCta: 'Scarica gratis',
    heroCtaSecondary: 'Esplora gli alimenti',
    statFoods: '1.843 alimenti classificati',
    statOffline: 'Senza account né pubblicità, funziona offline',
    statLangs: 'In 6 lingue',

    featuresTitle: 'Tutto ciò che serve per la dieta povera di FODMAP',
    features: [
      {
        icon: '📷',
        t: 'Lettore di etichette',
        d: 'Fotografa la lista degli ingredienti di un prodotto e Fodmind ti dice se è povero di FODMAP.',
      },
      {
        icon: '🔎',
        t: 'Scanner di codici a barre',
        d: 'Scansiona qualsiasi confezione e consulta subito la sua classificazione, al supermercato.',
      },
      {
        icon: '🚦',
        t: 'Semaforo per porzioni',
        d: 'Verde, giallo o rosso in base alla porzione che si mangia davvero, non solo alla tabella di laboratorio.',
      },
      {
        icon: '🗺️',
        t: 'Guida per fasi',
        d: 'Eliminazione, reintroduzione e personalizzazione spiegate passo a passo, con prove pratiche.',
      },
      {
        icon: '📔',
        t: 'Diario dei sintomi',
        d: 'Annota pasti e sintomi con la loro intensità e scopri i tuoi fattori scatenanti.',
      },
      {
        icon: '🍳',
        t: 'Ricette',
        d: 'Ricette povere di FODMAP filtrabili per ogni pasto della giornata.',
      },
    ],

    exploreTitle: '1.843 alimenti, ognuno con la sua porzione sicura',
    exploreText:
      'Ogni alimento ha il suo semaforo, la sua porzione sicura in grammi e i FODMAP che contiene. Inizia da quelli che cerchi più spesso:',
    exploreCta: 'Vedi tutti gli alimenti',

    faqTitle: 'Domande frequenti',
    faq: [
      {
        q: 'Cosa sono i FODMAP?',
        a: 'Sono carboidrati a catena corta (oligosaccaridi, disaccaridi, monosaccaridi e polioli) mal assorbiti nell’intestino tenue, dove fermentano: nelle persone con intestino sensibile causano gas, gonfiore e dolore.',
      },
      {
        q: 'È gratis?',
        a: 'Puoi scaricare Fodmind gratis e usare la ricerca degli alimenti. Il lettore di etichette, la guida completa e il diario si sbloccano con un abbonamento, con una settimana di prova gratuita.',
      },
      {
        q: 'Funziona offline?',
        a: 'Sì. La base dati degli alimenti, la guida e il diario funzionano al 100 % offline. Solo il lettore di etichette richiede una connessione per inviare la foto al server.',
      },
      {
        q: 'Sostituisce un dietista?',
        a: 'No. Fodmind è uno strumento educativo che ti aiuta a seguire la dieta povera di FODMAP, ma non fa diagnosi e non sostituisce un professionista sanitario.',
      },
    ],

    levelNames: {
      low: 'Povero di FODMAP',
      moderate: 'Moderato',
      high: 'Ricco di FODMAP',
    },
    levelDescriptions: {
      low: 'Puoi mangiare una porzione normale senza problemi.',
      moderate: 'La porzione sicura è più piccola di quella abituale: regola la quantità.',
      high: 'La porzione abituale supera quella sicura. Guarda quanta ne passa: non è un divieto.',
    },
    safeServing: 'Porzione sicura',
    typicalServing: 'Porzione abituale',
    servingContext: 'Una porzione normale è {t} {u} e quella sicura {r} {u}: è questa differenza che decide se ti va giù bene.',
    servingContextZero: 'Una porzione normale è {t} {u}, e nessuna quantità è stabilita come sicura.',
    fodmapPresent: 'FODMAP in quantità rilevanti',
    fodmapTypes: {
      fructans: 'Fruttani',
      gos: 'GOS (galatto-oligosaccaridi)',
      lactose: 'Lattosio',
      fructose: 'Fruttosio in eccesso',
      sorbitol: 'Sorbitolo',
      mannitol: 'Mannitolo',
    },
    noLimit: 'Nessun limite pratico',
    notEstablished: 'Porzione sicura non stabilita',
    similarTitle: 'Simili che puoi mangiare',
    similarSub: 'Svolgono un ruolo simile nel piatto, con una tolleranza migliore.',
    notice:
      'Informazione educativa, non un consiglio medico. Dati compilati dalla letteratura scientifica pubblica e verificati alimento per alimento.',
    foodFaqQ: '{name}: un alimento povero di FODMAP?',
    faqALow:
      'Sì. {name}: alimento povero di FODMAP in una porzione di {r} {u}. Ricorda che i FODMAP si accumulano durante la giornata: insieme ad altri alimenti con lo stesso FODMAP, la tolleranza può cambiare.',
    faqAModerate:
      'Con riserve. {name}: livello moderato. La porzione sicura ({r} {u}) è più piccola di quella abituale: regola la quantità e non superarla.',
    faqAHigh:
      'Nella porzione abituale, no. {name}: alimento ricco di FODMAP. La porzione sicura ({r} {u}) è molto più piccola di una normale: regola la quantità e osserva la tua tolleranza.',
    faqAHighZero:
      'No. {name}: alimento ricco di FODMAP, senza una porzione sicura stabilita. Nella fase di eliminazione della dieta si evita.',
    faqANoLimit:
      'Sì. {name}: nessun limite pratico noto; un alimento considerato povero di FODMAP nelle quantità normalmente consumate.',
    faqANotEstablished:
      'Non ci sono dati sufficienti per stabilire una porzione sicura per {name}. Prudenza, e controlla l’etichetta del prodotto specifico.',
    foodMetaTitle: '{name}: alimento povero di FODMAP? Porzione sicura e semaforo',
    foodMetaDescLow:
      '{name}: alimento povero di FODMAP in una porzione di {r} {u}. Porzione sicura, FODMAP presenti e alternative, su Fodmind.',
    foodMetaDescModerate:
      '{name}: livello moderato, con una porzione sicura di {r} {u}. Quanto se ne può mangiare e quali alternative ci sono, su Fodmind.',
    foodMetaDescHigh:
      '{name}: alimento ricco di FODMAP nella porzione abituale. Porzione sicura, il perché e con cosa sostituire, su Fodmind.',
    foodMetaDescNull:
      '{name}: nessun limite pratico noto, alimento povero di FODMAP nelle quantità normali. Porzione, FODMAP e alternative su Fodmind.',
    foodMetaDescNoEst:
      '{name}: porzione sicura non stabilita. Classificazione FODMAP, FODMAP presenti e alternative su Fodmind.',

    foodsIndexTitle: 'Alimenti e FODMAP',
    foodsIndexText:
      'Cerca un alimento o esplora per categoria. Ogni scheda mostra il semaforo FODMAP, la porzione sicura in grammi e i FODMAP presenti.',
    categoriesTitle: 'Per categorie',
    catMetaTitle: '{cat} e FODMAP: quali puoi mangiare',
    catMetaDesc:
      'Elenco di {cat} con la classificazione FODMAP: semaforo, porzione sicura in grammi e FODMAP presenti. Verificali al supermercato con lo scanner di Fodmind.',
    nFoods: '{n} alimenti',

    guideTitle: 'Guida alla dieta povera di FODMAP',
    guideText:
      'Cosa sono i FODMAP, come funziona l’eliminazione, come reintrodurre gli alimenti e come personalizzare la dieta: il metodo completo, gratis.',
    guideIndexTitle: 'La guida',

    blogTitle: 'Blog',
    blogText: 'Guide pratiche sulla dieta povera di FODMAP, senza liste copiate né promesse miracolose.',
    blogIndexTitle: 'Il blog',

    privacyTitle: 'Informativa sulla privacy',
    privacyBody: [
      'Fodmind non ha account, non chiede dati personali e non mostra pubblicità. La ricerca degli alimenti, il diario e la guida funzionano interamente sul tuo dispositivo e queste informazioni non lo lasciano.',
      'Lettore di etichette e piatti: se fotografi la lista degli ingredienti di un prodotto o un piatto, la foto viene inviata al nostro server, che la legge meglio del telefono. Il nostro server non la conserva; il fornitore esterno di riconoscimento immagini può conservarla fino a 30 giorni.',
      'Lo scanner di codici a barre funziona sul telefono e non invia nulla oltre la consultazione.',
      'Acquisti: gli abbonamenti sono gestiti da Apple (App Store) o Google (Play Store). Lo stato dell’abbonamento ci arriva in forma anonima tramite RevenueCat per sbloccare le funzioni premium. Non conosciamo la tua identità né i tuoi dati di pagamento.',
      'Questo sito non usa cookie di tracciamento. Le visite vengono misurate in forma anonima e aggregata con Cloudflare Web Analytics, e anche i clic sui pulsanti di download vengono contati in forma aggregata, senza identificatori.',
      'Contatti: soporte@fodmind.com',
    ],
    termsTitle: 'Termini di utilizzo',
    termsBody: [
      'Fodmind è uno strumento educativo sulla dieta povera di FODMAP. Non fa diagnosi, non cura e non sostituisce il parere di un medico o di un dietista. In presenza di sintomi digestivi, consulta un professionista sanitario prima di iniziare una dieta di eliminazione.',
      'La base dati è compilata dalla letteratura scientifica pubblica e verificata alimento per alimento, ma può contenere errori o diventare datata. I prodotti commerciali cambiano formula: controlla sempre l’etichetta del prodotto specifico.',
      'Gli abbonamenti si rinnovano automaticamente salvo disdetta. Puoi gestirli o disdire dalle impostazioni del tuo account App Store o Google Play. La prova gratuita, dove disponibile, diventa un abbonamento a pagamento se non disdetta prima della scadenza.',
      'Fodmind, il suo logo e i contenuti di questo sito sono proprietà del loro autore. I dati degli alimenti possono essere citati con attribuzione e un link a questo sito.',
      'Ci riserviamo il diritto di modificare l’app e questo sito. La legge applicabile è quella spagnola.',
    ],

    footerDisclaimer: 'Fodmind è uno strumento educativo e non sostituisce il parere di un professionista sanitario.',
    footerSources:
      'Base dati propria compilata dalla letteratura scientifica pubblica (Monash University, Ciqual e altre fonti citate nell’app).',
    langSwitch: 'Lingua',

    notFoundTitle: 'Questa pagina non esiste',
    notFoundText: 'Questo link potrebbe essere sbagliato, o la pagina è stata spostata. Cerca l’alimento da qui:',
    metaHomeTitle: 'Fodmind — Scanner FODMAP: semaforo degli alimenti, lettore di etichette e guida',
    metaHomeDesc:
      'Scansiona un prodotto, fotografa un’etichetta o cerca tra 1.843 alimenti e scopri all’istante se è povero di FODMAP. Guida per fasi, diario e ricette. Gratis su iOS e Android.',
  },

  pt: {
    navAlimentos: 'Alimentos',
    navGuia: 'Guia',
    navBlog: 'Blog',
    ctaApp: 'Descarregar a app',
    ctaEscanerTitulo: 'No supermercado? Lê o rótulo com a app',
    ctaEscanerTexto:
      'Aponta a câmara à lista de ingredientes: a app marca cada palavra FODMAP e diz-te porquê. Grátis em iOS e Android.',
    ctaEscanerAlt: 'Resultado do leitor de rótulos Fodmind: os ingredientes FODMAP, marcados a vermelho',
    cerrar: 'Fechar',
    badgeApple: 'Descarregar na',
    badgePlay: 'Disponível no',
    ctaEscanear: 'Ler a embalagem',
    navEscaner: 'Scanner',
    escanerH1: 'Scanner FODMAP',
    escanerIntro: 'O mesmo leitor da app: aponta ao código de barras ou cola a lista e vê que palavras são um FODMAP e porquê.',
    escanerBotonCodigo: 'Ler um código de barras',
    escanerTope: 'Três códigos por dia na web. Na app, sem limite e sem ligação.',
    escanerCamaraNo: 'Não consegui abrir a câmara. Permite o acesso ou cola a lista de ingredientes.',
    metaEscanerTitle: 'Scanner FODMAP online: lê o rótulo de qualquer produto',
    metaEscanerDesc:
      'Lê o código de barras ou cola a lista de ingredientes e vê que palavras são um FODMAP, com o mesmo leitor da app Fodmind. Grátis, no navegador.',
    lectorNota: 'Na loja não é preciso colar nada: aponta a câmara e a app lê a embalagem.',
    lectorAviso: 'Só palavras: a app pesa também a porção e o que toleras.',
    searchPlaceholder: 'Procurar um alimento…',
    readMore: 'Ler mais',
    seeCategory: 'Ver a categoria',

    heroBadge: 'Scanner FODMAP para iOS e Android',
    heroTitle: 'Posso comer isto? Digitaliza e ficas a saber.',
    heroText:
      'A Fodmind classifica 1 843 alimentos com um semáforo FODMAP, digitaliza códigos de barras, lê etiquetas com a câmara e acompanha-te na dieta pobre em FODMAP, fase a fase.',
    heroCta: 'Descarregar grátis',
    heroCtaSecondary: 'Explorar alimentos',
    statFoods: '1 843 alimentos classificados',
    statOffline: 'Sem contas nem anúncios, funciona offline',
    statLangs: 'Em 6 idiomas',

    featuresTitle: 'Tudo o que precisas para a dieta pobre em FODMAP',
    features: [
      {
        icon: '📷',
        t: 'Leitor de etiquetas',
        d: 'Fotografa a lista de ingredientes de um produto e a Fodmind diz-te se é pobre em FODMAP.',
      },
      {
        icon: '🔎',
        t: 'Leitor de código de barras',
        d: 'Digitaliza qualquer embalagem e consulta a classificação na hora, no supermercado.',
      },
      {
        icon: '🚦',
        t: 'Semáforo por doses',
        d: 'Verde, amarelo ou vermelho conforme a dose que se come a sério, não só conforme a tabela de laboratório.',
      },
      {
        icon: '🗺️',
        t: 'Guia por fases',
        d: 'Eliminação, reintrodução e personalização explicadas passo a passo, com desafios práticos.',
      },
      {
        icon: '📔',
        t: 'Diário de sintomas',
        d: 'Regista refeições e sintomas com a intensidade e descobre os teus gatilhos.',
      },
      {
        icon: '🍳',
        t: 'Receitas',
        d: 'Receitas pobres em FODMAP filtráveis para cada refeição do dia.',
      },
    ],

    exploreTitle: '1 843 alimentos, cada um com a sua dose segura',
    exploreText:
      'Cada alimento traz o seu semáforo, a sua dose segura em gramas e os FODMAP que contém. Começa pelo que mais procuras:',
    exploreCta: 'Ver todos os alimentos',

    faqTitle: 'Perguntas frequentes',
    faq: [
      {
        q: 'O que são FODMAP?',
        a: 'São hidratos de carbono de cadeia curta (oligossacáridos, dissacáridos, monossacáridos e polióis) mal absorvidos no intestino delgado, onde fermentam: em pessoas com intestino sensível causam gases, distensão e dor.',
      },
      {
        q: 'É grátis?',
        a: 'Podes descarregar a Fodmind grátis e usar a pesquisa de alimentos. O leitor de etiquetas, o guia completo e o diário desbloqueiam-se com uma subscrição, com uma semana de teste grátis.',
      },
      {
        q: 'Funciona offline?',
        a: 'Sim. A base de alimentos, o guia e o diário funcionam 100 % offline. Só o leitor de etiquetas precisa de ligação para enviar a foto ao servidor.',
      },
      {
        q: 'Substitui um nutricionista?',
        a: 'Não. A Fodmind é uma ferramenta educativa que ajuda a seguir a dieta pobre em FODMAP, mas não faz diagnósticos nem substitui um profissional de saúde.',
      },
    ],

    levelNames: {
      low: 'Pobre em FODMAP',
      moderate: 'Moderado',
      high: 'Rico em FODMAP',
    },
    levelDescriptions: {
      low: 'Podes comer uma dose normal sem problema.',
      moderate: 'A dose segura é menor do que a habitual: ajusta a quantidade.',
      high: 'A dose habitual ultrapassa a dose segura. Vê quanto cabe: não é uma proibição.',
    },
    safeServing: 'Dose segura',
    typicalServing: 'Dose habitual',
    servingContext: 'Uma porção normal são {t} {u} e a segura {r} {u}: é essa diferença que decide se cai bem.',
    servingContextZero: 'Uma porção normal são {t} {u}, e nenhuma quantidade está estabelecida como segura.',
    fodmapPresent: 'FODMAP em quantidade relevante',
    fodmapTypes: {
      fructans: 'Frutanos',
      gos: 'GOS (galacto-oligossacáridos)',
      lactose: 'Lactose',
      fructose: 'Frutose em excesso',
      sorbitol: 'Sorbitol',
      mannitol: 'Manitol',
    },
    noLimit: 'Sem limite prático',
    notEstablished: 'Dose segura não estabelecida',
    similarTitle: 'Semelhantes que podes comer',
    similarSub: 'Desempenham um papel parecido no prato, com melhor tolerância.',
    notice:
      'Informação educativa, não conselho médico. Dados compilados de literatura científica pública e verificados alimento a alimento.',
    foodFaqQ: '{name}: um alimento pobre em FODMAP?',
    faqALow:
      'Sim. {name}: alimento pobre em FODMAP numa dose de {r} {u}. Tem em conta que os FODMAP acumulam-se ao longo do dia: com outros alimentos com o mesmo FODMAP, a tolerância pode mudar.',
    faqAModerate:
      'Com nuances. {name}: nível moderado. A dose segura ({r} {u}) é menor do que a habitual: ajusta a quantidade e não a ultrapasses.',
    faqAHigh:
      'Na dose habitual, não. {name}: alimento rico em FODMAP. A dose segura ({r} {u}) é muito menor do que uma dose normal: ajusta a quantidade e observa a tua tolerância.',
    faqAHighZero:
      'Não. {name}: alimento rico em FODMAP, sem dose segura estabelecida. Na fase de eliminação da dieta, evita-se.',
    faqANoLimit:
      'Sim. {name}: sem limite prático conhecido; um alimento considerado pobre em FODMAP nas quantidades habitualmente consumidas.',
    faqANotEstablished:
      'Não há dados suficientes para fixar uma dose segura para {name}. Vai com cautela e consulta a etiqueta do produto concreto.',
    foodMetaTitle: '{name}: alimento pobre em FODMAP? Dose segura e semáforo',
    foodMetaDescLow:
      '{name}: alimento pobre em FODMAP numa dose de {r} {u}. Dose segura, FODMAP presentes e alternativas, na Fodmind.',
    foodMetaDescModerate:
      '{name}: nível moderado, com uma dose segura de {r} {u}. Quanto se pode comer e que alternativas existem, na Fodmind.',
    foodMetaDescHigh:
      '{name}: alimento rico em FODMAP na dose habitual. Dose segura, o porquê e com que substituir, na Fodmind.',
    foodMetaDescNull:
      '{name}: sem limite prático conhecido, alimento pobre em FODMAP nas quantidades normais. Dose, FODMAP e alternativas na Fodmind.',
    foodMetaDescNoEst:
      '{name}: dose segura não estabelecida. Classificação FODMAP, FODMAP presentes e alternativas na Fodmind.',

    foodsIndexTitle: 'Alimentos e FODMAP',
    foodsIndexText:
      'Procura um alimento ou explora por categoria. Cada ficha mostra o semáforo FODMAP, a dose segura em gramas e os FODMAP presentes.',
    categoriesTitle: 'Por categorias',
    catMetaTitle: '{cat} e FODMAP: quais podes comer',
    catMetaDesc:
      'Lista de {cat} com a classificação FODMAP: semáforo, dose segura em gramas e FODMAP presentes. Confirma no supermercado com o scanner da Fodmind.',
    nFoods: '{n} alimentos',

    guideTitle: 'Guia da dieta pobre em FODMAP',
    guideText:
      'O que são os FODMAP, como funciona a eliminação, como reintroduzir alimentos e como personalizar a dieta: o método completo, grátis.',
    guideIndexTitle: 'O guia',

    blogTitle: 'Blog',
    blogText: 'Guias práticos sobre a dieta pobre em FODMAP, sem listas copiadas nem promessas milagrosas.',
    blogIndexTitle: 'O blog',

    privacyTitle: 'Política de privacidade',
    privacyBody: [
      'A Fodmind não tem contas, não pede dados pessoais e não mostra anúncios. As pesquisas de alimentos, o diário e o guia funcionam inteiramente no teu dispositivo e essa informação não sai dele.',
      'Leitor de etiquetas e de pratos: se fotografares a lista de ingredientes de um produto ou um prato, a foto é enviada ao nosso servidor, que a lê melhor do que o telemóvel. O nosso servidor não a guarda; o fornecedor externo de reconhecimento de imagem pode conservá-la até 30 dias.',
      'O leitor de código de barras funciona no próprio telemóvel e não envia nada além da consulta.',
      'Compras: as subscrições são geridas pela Apple (App Store) ou pela Google (Play Store). O estado da subscrição chega-nos de forma anónima através da RevenueCat para desbloquear as funções premium. Não conhecemos a tua identidade nem os teus dados de pagamento.',
      'Este site não usa cookies de rastreio. As visitas são medidas de forma anónima e agregada com o Cloudflare Web Analytics, e os cliques nos botões de descarga também são contados de forma agregada, sem identificadores.',
      'Contacto: soporte@fodmind.com',
    ],
    termsTitle: 'Termos de utilização',
    termsBody: [
      'A Fodmind é uma ferramenta educativa sobre a dieta pobre em FODMAP. Não faz diagnósticos, não trata e não substitui o conselho de um médico ou nutricionista. Se tens sintomas digestivos, consulta um profissional de saúde antes de começar uma dieta de eliminação.',
      'A base de dados é compilada de literatura científica pública e verificada alimento a alimento, mas pode conter erros ou ficar desatualizada. Os produtos comerciais mudam de fórmula: confirma sempre a etiqueta do produto concreto.',
      'As subscrições renovam-se automaticamente salvo cancelamento. Podes geri-las ou cancelá-las nas definições da tua conta App Store ou Google Play. O período de teste gratuito, quando disponível, converte-se numa subscrição paga se não for cancelado antes de terminar.',
      'A Fodmind, o seu logótipo e o conteúdo deste site são propriedade do seu autor. Os dados dos alimentos podem ser citados com atribuição e ligação para este site.',
      'Reservamo-nos o direito de modificar a app e este site. Aplica-se a lei espanhola.',
    ],

    footerDisclaimer: 'A Fodmind é uma ferramenta educativa e não substitui o conselho de um profissional de saúde.',
    footerSources:
      'Base de dados própria compilada de literatura científica pública (Monash University, Ciqual e outras fontes citadas na app).',
    langSwitch: 'Idioma',

    notFoundTitle: 'Esta página não existe',
    notFoundText: 'O link pode estar mal escrito ou a página pode ter mudado. Procura o alimento aqui:',
    metaHomeTitle: 'Fodmind — Scanner FODMAP: semáforo de alimentos, leitor de etiquetas e guia',
    metaHomeDesc:
      'Digitaliza um produto, fotografa uma etiqueta ou pesquisa entre 1 843 alimentos e fica a saber na hora se é pobre em FODMAP. Guia por fases, diário e receitas. Grátis em iOS e Android.',
  },
};

export function t(locale: Locale): Strings {
  return STR[locale];
}
