/**
 * LOS TEXTOS DE LA ESCALERA DE LA FICHA (lib/escalera.ts).
 *
 * El nombre del alimento no entra en ninguna frase: la escalera va justo
 * debajo de la ración, con el nombre en el título de la página, y así ninguna
 * depende del género ni del artículo. `{g}` es la cantidad elegida, `{x}` la
 * ración segura, `{u}` la unidad y `{lista}` las alternativas separadas por
 * comas. Registro de strings.ts: vous en francés, du en alemán, tu en los demás.
 */
import type { Locale } from '../lib/rutas';

export interface TextosEscalera {
  racionPregunta: string;
  dentro: string;
  fuera: string;
  evitarPregunta: string;
  poco: string;
  pocoR: string;
  cambio: string;
  cambioR: string;
  estimado: string;
  puentePlato: string;
  botonPlato: string;
  diarioPregunta: string;
  si: string;
  no: string;
  nose: string;
  siR: string;
  noR: string;
  noseR: string;
  puenteDiario: string;
  botonDiario: string;
}

export const ESCALERA: Record<Locale, TextosEscalera> = {
  es: {
    racionPregunta: '¿Cuánto vas a comer?',
    dentro: '{g} {u}: se queda en bajo.',
    fuera: '{g} {u}: pasa de {x} {u} y deja de ser bajo.',
    evitarPregunta: '¿Te lo vas a comer igual?',
    poco: 'Sí, un poco',
    pocoR: 'Ni una ración pequeña se queda en bajo.',
    cambio: 'No, lo cambio',
    cambioR: 'Más bajos y de lo mismo: {lista}.',
    estimado: 'Cifra estimada: nadie la ha medido todavía.',
    puentePlato: 'Y en el plato los FODMAP se suman: lo que cuenta es la comida entera.',
    botonPlato: 'Sumar mi plato',
    diarioPregunta: '¿A ti te sienta bien?',
    si: 'Sí',
    no: 'No',
    nose: 'No lo sé',
    siR: 'Apúntalo: cuando algo te siente mal, sabrás que no fue esto.',
    noR: 'Puede ser esto, la cantidad o lo que lo acompañó. Se distingue comparando los días con y sin él.',
    noseR: 'Es lo normal: se sabe apuntando lo que comes y cómo te sientes durante unos días.',
    puenteDiario: 'Fodmind lo cruza por ti: los días que lo comes frente a los que no.',
    botonDiario: 'Empezar mi diario',
  },
  en: {
    racionPregunta: 'How much are you having?',
    dentro: '{g} {u}: stays low.',
    fuera: '{g} {u}: past {x} {u} it stops being low.',
    evitarPregunta: 'Having it anyway?',
    poco: 'Yes, a little',
    pocoR: 'Not even a small serving stays low.',
    cambio: 'No, I’ll swap it',
    cambioR: 'Lower and similar: {lista}.',
    estimado: 'Estimated figure: nobody has measured it yet.',
    puentePlato: 'And on the plate FODMAPs add up: what counts is the whole meal.',
    botonPlato: 'Add up my plate',
    diarioPregunta: 'Does it agree with you?',
    si: 'Yes',
    no: 'No',
    nose: 'Not sure',
    siR: 'Log it: when something doesn’t agree with you, you’ll know it wasn’t this.',
    noR: 'It could be this, the amount or what came with it. Comparing days with and without it tells them apart.',
    noseR: 'That’s normal: you find out by logging what you eat and how you feel for a few days.',
    puenteDiario: 'Fodmind does the comparing: the days you eat it against the days you don’t.',
    botonDiario: 'Start my diary',
  },
  fr: {
    racionPregunta: 'Combien allez-vous en manger ?',
    dentro: '{g} {u} : reste pauvre en FODMAP.',
    fuera: '{g} {u} : au-delà de {x} {u}, ce n’est plus pauvre en FODMAP.',
    evitarPregunta: 'Vous en mangez quand même ?',
    poco: 'Oui, un peu',
    pocoR: 'Même une petite portion n’est pas pauvre en FODMAP.',
    cambio: 'Non, je remplace',
    cambioR: 'Plus bas et du même genre : {lista}.',
    estimado: 'Chiffre estimé : personne ne l’a encore mesuré.',
    puentePlato: 'Et dans l’assiette, les FODMAP s’additionnent : c’est le repas entier qui compte.',
    botonPlato: 'Additionner mon assiette',
    diarioPregunta: 'Est-ce que vous le supportez bien ?',
    si: 'Oui',
    no: 'Non',
    nose: 'Je ne sais pas',
    siR: 'Notez-le : quand quelque chose passera mal, vous saurez que ce n’était pas ça.',
    noR: 'Ce peut être lui, la quantité ou ce qui l’accompagnait. On le distingue en comparant les jours avec et sans.',
    noseR: 'C’est normal : on le sait en notant ce qu’on mange et comment on se sent pendant quelques jours.',
    puenteDiario: 'Fodmind fait la comparaison pour vous : les jours où vous en mangez contre les autres.',
    botonDiario: 'Commencer mon journal',
  },
  de: {
    racionPregunta: 'Wie viel isst du?',
    dentro: '{g} {u}: bleibt FODMAP-arm.',
    fuera: '{g} {u}: über {x} {u} ist es nicht mehr FODMAP-arm.',
    evitarPregunta: 'Isst du es trotzdem?',
    poco: 'Ja, ein bisschen',
    pocoR: 'Nicht einmal eine kleine Portion bleibt FODMAP-arm.',
    cambio: 'Nein, ich tausche',
    cambioR: 'Niedriger und ähnlich: {lista}.',
    estimado: 'Geschätzter Wert: gemessen hat ihn noch niemand.',
    puentePlato: 'Und auf dem Teller addieren sich die FODMAP: Es zählt die ganze Mahlzeit.',
    botonPlato: 'Meinen Teller addieren',
    diarioPregunta: 'Verträgst du es?',
    si: 'Ja',
    no: 'Nein',
    nose: 'Weiß nicht',
    siR: 'Notier es: Wenn dir etwas nicht bekommt, weißt du, dass es das nicht war.',
    noR: 'Es kann daran liegen, an der Menge oder an dem, was dazu kam. Das zeigt der Vergleich der Tage mit und ohne.',
    noseR: 'Das ist normal: Man findet es heraus, indem man ein paar Tage notiert, was man isst und wie es einem geht.',
    puenteDiario: 'Fodmind vergleicht für dich: die Tage, an denen du es isst, mit denen ohne.',
    botonDiario: 'Mein Tagebuch starten',
  },
  it: {
    racionPregunta: 'Quanto ne mangi?',
    dentro: '{g} {u}: resta basso.',
    fuera: '{g} {u}: oltre {x} {u} non è più basso.',
    evitarPregunta: 'Lo mangi lo stesso?',
    poco: 'Sì, un po’',
    pocoR: 'Nemmeno una porzione piccola resta bassa.',
    cambio: 'No, lo cambio',
    cambioR: 'Più bassi e simili: {lista}.',
    estimado: 'Cifra stimata: nessuno l’ha ancora misurata.',
    puentePlato: 'E nel piatto i FODMAP si sommano: conta il pasto intero.',
    botonPlato: 'Somma il mio piatto',
    diarioPregunta: 'A te fa bene?',
    si: 'Sì',
    no: 'No',
    nose: 'Non lo so',
    siR: 'Annotalo: quando qualcosa ti farà male, saprai che non era questo.',
    noR: 'Può essere questo, la quantità o ciò che lo accompagnava. Si distingue confrontando i giorni con e senza.',
    noseR: 'È normale: si scopre annotando cosa mangi e come ti senti per qualche giorno.',
    puenteDiario: 'Fodmind fa il confronto per te: i giorni in cui lo mangi contro quelli senza.',
    botonDiario: 'Inizia il mio diario',
  },
  pt: {
    racionPregunta: 'Quanto vais comer?',
    dentro: '{g} {u}: fica em baixo.',
    fuera: '{g} {u}: acima de {x} {u} deixa de ser baixo.',
    evitarPregunta: 'Vais comê-lo na mesma?',
    poco: 'Sim, um pouco',
    pocoR: 'Nem uma porção pequena fica em baixo.',
    cambio: 'Não, troco',
    cambioR: 'Mais baixos e parecidos: {lista}.',
    estimado: 'Valor estimado: ninguém o mediu ainda.',
    puentePlato: 'E no prato os FODMAP somam-se: o que conta é a refeição inteira.',
    botonPlato: 'Somar o meu prato',
    diarioPregunta: 'Cai-te bem?',
    si: 'Sim',
    no: 'Não',
    nose: 'Não sei',
    siR: 'Aponta-o: quando algo te cair mal, saberás que não foi isto.',
    noR: 'Pode ser isto, a quantidade ou o que veio com ele. Distingue-se comparando os dias com e sem.',
    noseR: 'É normal: descobre-se apontando o que comes e como te sentes durante uns dias.',
    puenteDiario: 'A Fodmind compara por ti: os dias em que o comes contra os dias sem.',
    botonDiario: 'Começar o meu diário',
  },
};
