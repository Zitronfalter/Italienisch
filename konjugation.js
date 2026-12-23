// Konjugation: bildet alle Formen eines Verbs – für „Nachschlagen“ → „Verben“.
//
// Konjugation.verb('andare')   → alle Zeiten (oder { fehler })
// Konjugation.suche('vado')    → erkennt auch Formen: { ...verb('andare'), gefunden: [...] }
//
// Unregelmäßige Verben stehen in TABELLE. Verben mit Vorsilbe (riprendere, ottenere,
// tradurre …) nehmen die Formen ihres Grundverbs. Alles andere wird nach der Regel gebildet;
// bei Verben auf -ere und -ire, die wir nicht kennen, sagt `sicher: false`, dass es
// Ausnahmen geben kann.

const Konjugation = (() => {
  const PERSONEN = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
  const REFLEXIV = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];

  // ---------- Unregelmäßige Verben ----------
  //
  // pres:  Gegenwart (6 Formen)           part:  Partizip (fatto)
  // fut:   Stamm Zukunft / „würde“ (far)  imp:   Stamm imperfetto (face → facevo)
  // impAlle: imperfetto, alle 6 Formen    rem:   starker Stamm passato remoto (fec → feci, fece, fecero)
  // remAlle: passato remoto, alle 6       cong:  congiuntivo presente Einzahl (sia)
  // congImp: Stamm congiuntivo imperfetto (fo → fossi)
  // tu:    Befehlsform für tu (fa')       voi:   Befehlsform für voi (siate)
  // ger:   gerundio                       keinBefehl: es gibt keine Befehlsform
  // teil:  nur ein Wortteil (durre → tradurre), selbst kein Verb
  const TABELLE = {
    essere: {
      pres: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], part: 'stato', fut: 'sar',
      impAlle: ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'],
      remAlle: ['fui', 'fosti', 'fu', 'fummo', 'foste', 'furono'],
      cong: 'sia', congImp: 'fo', tu: 'sii', voi: 'siate',
    },
    avere: {
      pres: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], fut: 'avr', rem: 'ebb',
      cong: 'abbia', tu: 'abbi', voi: 'abbiate',
    },
    fare: {
      pres: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], part: 'fatto', fut: 'far',
      imp: 'face', rem: 'fec', tu: "fa'", ger: 'facendo',
    },
    dire: {
      pres: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], part: 'detto', fut: 'dir',
      imp: 'dice', rem: 'diss', tu: "di'", ger: 'dicendo',
    },
    connettere: { part: 'connesso', rem: 'conness' },
    disconnettere: { part: 'disconnesso', rem: 'disconness' },
    dare: {
      pres: ['do', 'dai', 'dà', 'diamo', 'date', 'danno'], fut: 'dar',
      remAlle: ['diedi', 'desti', 'diede', 'demmo', 'deste', 'diedero'], cong: 'dia', congImp: 'de', tu: "da'",
    },
    stare: {
      pres: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], fut: 'star',
      remAlle: ['stetti', 'stesti', 'stette', 'stemmo', 'steste', 'stettero'], cong: 'stia', congImp: 'ste', tu: "sta'",
    },
    andare: { pres: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], fut: 'andr', tu: "va'" },
    venire: { pres: ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], part: 'venuto', fut: 'verr', rem: 'venn' },
    tenere: { pres: ['tengo', 'tieni', 'tiene', 'teniamo', 'tenete', 'tengono'], fut: 'terr', rem: 'tenn' },
    rimanere: {
      pres: ['rimango', 'rimani', 'rimane', 'rimaniamo', 'rimanete', 'rimangono'], part: 'rimasto', fut: 'rimarr', rem: 'rimas',
    },
    volere: { pres: ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], fut: 'vorr', rem: 'voll', keinBefehl: true },
    potere: { pres: ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], fut: 'potr', keinBefehl: true },
    dovere: { pres: ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], fut: 'dovr', cong: 'debba', keinBefehl: true },
    sapere: {
      pres: ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'], fut: 'sapr', rem: 'sepp', cong: 'sappia', tu: 'sappi', voi: 'sappiate',
    },
    uscire: { pres: ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'] },
    bere: {
      pres: ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'], part: 'bevuto', fut: 'berr', imp: 'beve', rem: 'bevv', ger: 'bevendo',
    },
    porre: {
      pres: ['pongo', 'poni', 'pone', 'poniamo', 'ponete', 'pongono'], part: 'posto', fut: 'porr', imp: 'pone', rem: 'pos', ger: 'ponendo',
    },
    durre: {
      teil: true, pres: ['duco', 'duci', 'duce', 'duciamo', 'ducete', 'ducono'], part: 'dotto', fut: 'durr', imp: 'duce', rem: 'duss', ger: 'ducendo',
    },
    trarre: {
      pres: ['traggo', 'trai', 'trae', 'traiamo', 'traete', 'traggono'], part: 'tratto', fut: 'trarr', imp: 'trae', rem: 'trass', ger: 'traendo',
    },
    scegliere: { pres: ['scelgo', 'scegli', 'sceglie', 'scegliamo', 'scegliete', 'scelgono'], part: 'scelto', rem: 'scels' },
    cogliere: { pres: ['colgo', 'cogli', 'coglie', 'cogliamo', 'cogliete', 'colgono'], part: 'colto', rem: 'cols' },
    togliere: { pres: ['tolgo', 'togli', 'toglie', 'togliamo', 'togliete', 'tolgono'], part: 'tolto', rem: 'tols' },
    sciogliere: { pres: ['sciolgo', 'sciogli', 'scioglie', 'sciogliamo', 'sciogliete', 'sciolgono'], part: 'sciolto', rem: 'sciols' },
    salire: { pres: ['salgo', 'sali', 'sale', 'saliamo', 'salite', 'salgono'] },
    morire: { pres: ['muoio', 'muori', 'muore', 'moriamo', 'morite', 'muoiono'], part: 'morto' },
    parire: { teil: true, pres: ['paio', 'pari', 'pare', 'pariamo', 'parite', 'paiono'], part: 'parso', rem: 'parv' },
    piacere: { pres: ['piaccio', 'piaci', 'piace', 'piacciamo', 'piacete', 'piacciono'], part: 'piaciuto', rem: 'piacqu' },
    tacere: { pres: ['taccio', 'taci', 'tace', 'tacciamo', 'tacete', 'tacciono'], part: 'taciuto', rem: 'tacqu' },
    nascere: { part: 'nato', rem: 'nacqu' },
    valere: { pres: ['valgo', 'vali', 'vale', 'valiamo', 'valete', 'valgono'], part: 'valso', fut: 'varr', rem: 'vals' },
    parere: { pres: ['paio', 'pari', 'pare', 'paiamo', 'parete', 'paiono'], part: 'parso', fut: 'parr', rem: 'parv' },
    sedere: { pres: ['siedo', 'siedi', 'siede', 'sediamo', 'sedete', 'siedono'] },
    cuocere: { pres: ['cuocio', 'cuoci', 'cuoce', 'cuociamo', 'cuocete', 'cuociono'], part: 'cotto', rem: 'coss' },
    spegnere: { pres: ['spengo', 'spegni', 'spegne', 'spegniamo', 'spegnete', 'spengono'], part: 'spento', rem: 'spens' },
    distinguere: { part: 'distinto', rem: 'distins' },
    cucire: { pres: ['cucio', 'cuci', 'cuce', 'cuciamo', 'cucite', 'cuciono'] },
    udire: { pres: ['odo', 'odi', 'ode', 'udiamo', 'udite', 'odono'] },
    cadere: { fut: 'cadr', rem: 'cadd' },
    vedere: { part: 'visto', fut: 'vedr', rem: 'vid' },
    vivere: { part: 'vissuto', fut: 'vivr', rem: 'viss' },
    conoscere: { part: 'conosciuto', rem: 'conobb' },
    crescere: { part: 'cresciuto', rem: 'crebb' },
    scrivere: { part: 'scritto', rem: 'scriss' },
    mettere: { part: 'messo', rem: 'mis' },
    chiedere: { part: 'chiesto', rem: 'chies' },
    fondere: { part: 'fuso', rem: 'fus' },
    correre: { part: 'corso', rem: 'cors' },
    muovere: { part: 'mosso', rem: 'moss' },
    rompere: { part: 'rotto', rem: 'rupp' },
    vincere: { part: 'vinto', rem: 'vins' },
    stringere: { part: 'stretto', rem: 'strins' },
    dirigere: { part: 'diretto', rem: 'diress' },
    discutere: { part: 'discusso', rem: 'discuss' },
    succedere: { part: 'successo', rem: 'success' },
    concedere: { part: 'concesso', rem: 'conces' },
    primere: { teil: true, part: 'presso', rem: 'press' },
    solvere: { teil: true, part: 'solto', rem: 'sols' },
    sumere: { teil: true, part: 'sunto', rem: 'suns' },
    aprire: { part: 'aperto' },
    coprire: { part: 'coperto' },
    ffrire: { teil: true, part: 'fferto' },
  };

  // Vorsilbe + Grundverb, das selbst zu kurz/zu häufig als Wortende ist (sonst wäre „andare“ ein „dare“)
  const FAMILIE = {
    rifare: 'fare', disfare: 'fare', soddisfare: 'fare', contraffare: 'fare', sopraffare: 'fare',
    ridire: 'dire', disdire: 'dire', contraddire: 'dire', predire: 'dire', benedire: 'dire', maledire: 'dire',
    prevedere: 'vedere', rivedere: 'vedere', intravedere: 'vedere',
    ridare: 'dare',
  };

  // Diese Grundverben dürfen auch mit beliebiger Vorsilbe stehen (ottenere, riprendere, tradurre …)
  const VORSILBE_OK = [
    'venire', 'tenere', 'rimanere', 'porre', 'durre', 'trarre', 'scegliere', 'cogliere', 'togliere', 'sciogliere',
    'salire', 'morire', 'parire', 'piacere', 'tacere', 'nascere', 'valere', 'sedere', 'cuocere', 'cucire', 'uscire',
    'cadere', 'vivere', 'conoscere', 'crescere', 'scrivere', 'mettere', 'chiedere', 'fondere', 'correre', 'muovere',
    'rompere', 'vincere', 'stringere', 'dirigere', 'spegnere', 'distinguere', 'primere', 'solvere', 'sumere', 'aprire', 'coprire', 'ffrire',
  ].sort((a, b) => b.length - a.length);

  // -ire mit -isc- (capisco) – die meisten. Ohne -isc- (dormo) nur die Verben in IRE_OHNE_ISC.
  const IRE_OHNE_ISC = [
    'dormire', 'partire', 'ripartire', 'sentire', 'acconsentire', 'consentire', 'risentire', 'seguire', 'inseguire',
    'conseguire', 'eseguire', 'proseguire', 'servire', 'vestire', 'rivestire', 'investire', 'fuggire', 'sfuggire',
    'bollire', 'mentire', 'divertire', 'avvertire', 'convertire', 'pentire', 'assorbire',
    'aprire', 'riaprire', 'coprire', 'scoprire', 'ricoprire', 'offrire', 'soffrire', 'cucire', 'scucire', 'udire',
  ];
  // Diese -ire-Verben kennen wir sicher als -isc- (sparire passt sonst zu apparire)
  const ISC = [
    'capire', 'finire', 'preferire', 'spedire', 'costruire', 'restituire', 'pulire', 'colpire', 'sparire', 'impedire',
    'obbedire', 'ubbidire', 'aggredire', 'ardire', 'fornire', 'garantire', 'guarire', 'dimagrire', 'impazzire',
    'stupire', 'suggerire', 'trasferire', 'riferire', 'inserire', 'gestire', 'condire', 'definire', 'diminuire',
    'distribuire', 'contribuire', 'istruire', 'punire', 'reagire', 'agire', 'sostituire', 'arrossire', 'favorire',
    'tradire', 'unire', 'riunire', 'zittire', 'chiarire', 'arricchire', 'impallidire', 'svanire', 'fiorire',
    'proibire', 'esaurire', 'esaudire', 'abolire', 'approfondire', 'interferire', 'gradire', 'infastidire', 'innervosire',
    'ribadire', 'farcire',
    'ammonire', 'custodire', 'rapire', 'sbalordire', 'scolpire', 'smarrire', 'stabilire',
    'starnutire', 'tossire', 'ingrandire', 'demolire', 'insaporire', 'arrostire', 'ferire', 'applaudire',
    'imbiondire', 'smentire', 'concepire', 'differire', 'percepire', 'attribuire',
  ];
  // Regelmäßige -ere-Verben, die wir kennen (sonst Hinweis: „kann Ausnahmen haben“)
  const ERE_REGEL = [
    'credere', 'vendere', 'rivendere', 'ricevere', 'ripetere', 'temere', 'battere', 'combattere', 'sbattere',
    'abbattere', 'cedere', 'accedere', 'procedere', 'precedere', 'godere', 'premere', 'spremere', 'riflettere', 'potere',
    'splendere', 'risplendere', 'esistere', 'insistere', 'resistere', 'assistere', 'consistere', 'persistere',
    'dipendere', 'appendere', 'sospendere', 'spendere', 'attendere', 'intendere', 'pretendere', 'stendere',
    'estendere', 'tendere', 'prendere', 'riprendere', 'sorprendere', 'comprendere', 'apprendere', 'rendere',
    'arrendere', 'scendere', 'discendere', 'accendere', 'offendere', 'difendere', 'chiudere', 'rinchiudere',
    'concludere', 'includere', 'escludere', 'deludere', 'illudere', 'ridere', 'sorridere', 'decidere', 'uccidere',
    'dividere', 'condividere', 'perdere', 'mordere', 'invadere', 'evadere', 'persuadere', 'radere', 'leggere',
    'eleggere', 'correggere', 'proteggere', 'distruggere', 'friggere', 'reggere', 'piangere', 'giungere',
    'aggiungere', 'raggiungere', 'spingere', 'fingere', 'dipingere', 'tingere', 'sorgere', 'porgere', 'accorgere',
    'piovere', 'emergere', 'immergere', 'spargere', 'rispondere', 'corrispondere', 'nascondere', 'confondere', 'diffondere',
  ];

  // Vergangenheit mit essere
  const MIT_ESSERE = [
    'essere', 'stare', 'andare', 'venire', 'arrivare', 'partire', 'ripartire', 'tornare', 'ritornare', 'uscire',
    'riuscire', 'entrare', 'rientrare', 'restare', 'rimanere', 'diventare', 'divenire', 'nascere', 'rinascere',
    'morire', 'cadere', 'accadere', 'succedere', 'capitare', 'piacere', 'dispiacere', 'sembrare', 'parere',
    'apparire', 'scomparire', 'sparire', 'comparire', 'costare', 'bastare', 'durare', 'mancare', 'crescere',
    'scendere', 'salire', 'fuggire', 'scappare', 'giungere', 'esistere', 'dipendere', 'avvenire', 'intervenire',
    'svenire', 'convenire', 'valere', 'emergere', 'evadere', 'sorgere', 'invecchiare', 'ingrassare', 'dimagrire',
    'guarire', 'impazzire', 'scoppiare', 'occorrere', 'bisognare', 'servire', 'arrossire', 'impallidire', 'svanire',
  ];
  // Geht mit beiden Hilfsverben – je nachdem, ob ein Objekt dabei ist
  const BEIDE = [
    'salire', 'scendere', 'crescere', 'guarire', 'servire', 'passare', 'cominciare', 'iniziare', 'finire',
    'cambiare', 'aumentare', 'diminuire', 'correre', 'vivere', 'migliorare', 'peggiorare', 'continuare',
  ];
  // Verben auf -iare mit betontem i: invii (nicht invi)
  const IARE_BETONT = ['inviare', 'sciare', 'avviare', 'spiare', 'deviare', 'rinviare'];

  // ---------- Grundform und Daten finden ----------

  // Welche Daten gelten für das Verb? { d, vorsilbe, basis, sicher }
  function datenFuer(inf) {
    if (TABELLE[inf] && !TABELLE[inf].teil) return { d: TABELLE[inf], vorsilbe: '', basis: inf, sicher: true };
    if (FAMILIE[inf]) {
      const b = FAMILIE[inf];
      return { d: TABELLE[b], vorsilbe: inf.slice(0, -b.length), basis: b, sicher: true };
    }
    if (ISC.includes(inf)) return { d: {}, vorsilbe: '', basis: inf, sicher: true };
    for (const b of VORSILBE_OK) {
      if (inf.endsWith(b) && inf.length > b.length) {
        return { d: TABELLE[b], vorsilbe: inf.slice(0, -b.length), basis: b, sicher: true };
      }
    }
    // Häufige Muster bei -ere: leggere → letto, lessi; prendere → preso, presi …
    const regel = ereMuster(inf);
    if (regel) return { d: regel, vorsilbe: '', basis: inf, sicher: true };
    const sicher = inf.endsWith('are') || ERE_REGEL.includes(inf) || ISC.includes(inf) || IRE_OHNE_ISC.includes(inf);
    return { d: {}, vorsilbe: '', basis: inf, sicher };
  }

  function ereMuster(inf) {
    if (!inf.endsWith('ere')) return null;
    if (['vendere', 'rivendere', 'splendere', 'risplendere'].includes(inf)) return null;
    let m;
    if ((m = inf.match(/^(.*)ggere$/))) return { part: m[1] + 'tto', rem: m[1] + 'ss' };      // leggere → letto, lessi
    if ((m = inf.match(/^(.*n)gere$/))) return { part: m[1] + 'to', rem: m[1] + 's' };        // piangere → pianto, piansi
    if ((m = inf.match(/^(.*)orgere$/))) return { part: m[1] + 'orto', rem: m[1] + 'ors' };  // accorgersi → accorto
    if ((m = inf.match(/^(.*[ae]r)gere$/))) return { part: m[1] + 'so', rem: m[1] + 's' };    // emergere → emerso
    if ((m = inf.match(/^(.*)ondere$/))) return { part: m[1] + 'osto', rem: m[1] + 'os' };   // rispondere → risposto
    if ((m = inf.match(/^(.*)ndere$/))) return { part: m[1] + 'so', rem: m[1] + 's' };       // prendere → preso, presi
    if ((m = inf.match(/^(.*)([uia])dere$/))) return { part: m[1] + m[2] + 'so', rem: m[1] + m[2] + 's' }; // chiudere → chiuso
    if ((m = inf.match(/^(.*r)dere$/))) return { part: m[1] + 'so', rem: m[1] + 's' };        // perdere → perso
    if ((m = inf.match(/^(.*ist)ere$/))) return { part: m[1] + 'ito' };                        // esistere → esistito
    return null;
  }

  // Endungen-Gruppe: 'are', 'ere' (auch -rre und fare/dire), 'ire', 'isc'
  function gruppe(inf, info) {
    if (inf.endsWith('are') && info.basis !== 'fare') return 'are';
    if (inf.endsWith('ire') && info.basis !== 'dire') {
      if (info.d.pres || IRE_OHNE_ISC.includes(inf) || info.basis !== inf) return 'ire';
      return 'isc';
    }
    return 'ere';
  }

  // ---------- Formen bilden ----------

  function mitVorsilbe(v, x) {
    if (!v || x == null) return x;
    if (Array.isArray(x)) return x.map((f) => mitVorsilbe(v, f));
    if (x === 'fa') return v + 'fà';       // rifà
    return v + x;
  }

  // Alle einfachen Formen eines (nicht reflexiven) Verbs
  function formen(inf) {
    const info = datenFuer(inf);
    const v = info.vorsilbe;
    const d = info.d || {};
    const g = gruppe(inf, info);
    const stamm = inf.slice(0, -3);
    const vs = (x) => mitVorsilbe(v, x);

    // Gegenwart
    let pres;
    if (d.pres) pres = vs(d.pres);
    else if (g === 'are') {
      const hart = /[cg]$/.test(stamm);                       // cercare → cerchi
      const i = stamm.endsWith('i') && !IARE_BETONT.includes(inf);   // mangiare → mangi
      pres = [
        stamm + 'o',
        i ? stamm : stamm + (hart ? 'hi' : 'i'),
        stamm + 'a',
        i ? stamm + 'amo' : stamm + (hart ? 'hiamo' : 'iamo'),
        stamm + 'ate',
        stamm + 'ano',
      ];
    } else if (g === 'isc') pres = ['isco', 'isci', 'isce', 'iamo', 'ite', 'iscono'].map((e) => stamm + e);
    else if (g === 'ire') pres = ['o', 'i', 'e', 'iamo', 'ite', 'ono'].map((e) => stamm + e);
    else pres = ['o', 'i', 'e', 'iamo', 'ete', 'ono'].map((e) => stamm + e);

    // imperfetto
    const impStamm = d.imp ? vs(d.imp) : inf.slice(0, -2);    // parla-, prende-, dormi-
    const imp = d.impAlle ? vs(d.impAlle) : ['vo', 'vi', 'va', 'vamo', 'vate', 'vano'].map((e) => impStamm + e);

    // Zukunft und „würde“
    let futStamm;
    if (d.fut) futStamm = vs(d.fut);
    else if (g === 'are') {
      if (/[cg]iare$/.test(inf)) futStamm = stamm.slice(0, -1) + 'er';     // mangiare → manger-
      else if (/[cg]are$/.test(inf)) futStamm = stamm + 'her';              // cercare → cercher-
      else futStamm = stamm + 'er';
    } else futStamm = inf.slice(0, -1);                                      // prendere → prender-
    const fut = ['ò', 'ai', 'à', 'emo', 'ete', 'anno'].map((e) => futStamm + e);
    const kond = ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'].map((e) => futStamm + e);

    // Partizip und gerundio
    const part = d.part ? vs(d.part)
      : stamm + { are: 'ato', ere: 'uto', ire: 'ito', isc: 'ito' }[g];
    const ger = d.ger ? vs(d.ger) : stamm + (g === 'are' ? 'ando' : 'endo');

    // passato remoto
    let rem;
    if (d.remAlle) rem = vs(d.remAlle);
    else if (d.rem) {
      const s = vs(d.rem);
      rem = [s + 'i', impStamm + 'sti', s + 'e', impStamm + 'mmo', impStamm + 'ste', s + 'ero'];
    } else if (g === 'are') rem = ['ai', 'asti', 'ò', 'ammo', 'aste', 'arono'].map((e) => stamm + e);
    else if (g === 'ere') rem = ['ei', 'esti', 'é', 'emmo', 'este', 'erono'].map((e) => impStamm.slice(0, -1) + e);
    else rem = ['ii', 'isti', 'ì', 'immo', 'iste', 'irono'].map((e) => stamm + e);

    // congiuntivo presente: Einzahl aus „io“ (vado → vada), bei -are aus „tu“ (parli)
    let congE;
    if (d.cong) congE = vs(d.cong);
    else if (g === 'are' && !d.pres) congE = pres[1];
    else congE = pres[0].replace(/o$/, 'a');
    const cong = [congE, congE, congE, pres[3], pres[3].replace(/iamo$/, 'iate'), congE + 'no'];

    // congiuntivo imperfetto
    const ciStamm = d.congImp ? vs(d.congImp) : impStamm;
    const congImp = ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero'].map((e) => ciStamm + e);

    // Befehlsform: tu, Lei, noi, voi
    let befehl = null;
    if (!d.keinBefehl) {
      let tu;
      if (d.tu && !v) tu = d.tu;
      else if (g === 'are' && !d.pres) tu = pres[2];             // parla
      else tu = pres[1];                                         // prendi, dormi, capisci, rifai
      befehl = [tu, congE, pres[3], d.voi && !v ? d.voi : pres[4]];
    }

    return { info, gruppe: g, pres, imp, fut, kond, part, ger, rem, cong, congImp, befehl };
  }

  // ---------- Hilfsverb ----------

  function hilfsverb(inf, reflexiv) {
    if (reflexiv) return 'essere';
    if (MIT_ESSERE.includes(inf)) return 'essere';
    // Vorsilbe + Grundverb mit essere (rivenire, riuscire, ricadere): nur bei ri-
    const info = datenFuer(inf);
    if (info.vorsilbe === 'ri' && MIT_ESSERE.includes(info.basis)) return 'essere';
    return 'avere';
  }

  // ---------- Alles zusammen ----------

  const ZEITEN = [
    { id: 'presente', name: 'Presente', de: 'Gegenwart: ich mache', kapitel: 'verben-are', oft: true },
    { id: 'passato', name: 'Passato prossimo', de: 'Vergangenheit: ich habe gemacht', kapitel: 'passato-avere', oft: true },
    { id: 'imperfetto', name: 'Imperfetto', de: 'früher, wie es war: ich machte (oft)', kapitel: 'imperfetto', oft: true },
    { id: 'futuro', name: 'Futuro', de: 'Zukunft: ich werde machen', kapitel: 'futuro', oft: true },
    { id: 'condizionale', name: 'Condizionale', de: '„würde“: ich würde machen', kapitel: 'condizionale', oft: true },
    { id: 'imperativo', name: 'Imperativo', de: 'Befehlsform: mach!', kapitel: 'imperativ', oft: true },
    { id: 'trapassato', name: 'Trapassato prossimo', de: 'war schon passiert: ich hatte gemacht', kapitel: 'trapassato' },
    { id: 'cond-passato', name: 'Condizionale passato', de: 'ich hätte gemacht', kapitel: 'condizionale-passato' },
    { id: 'congiuntivo', name: 'Congiuntivo presente', de: 'nach „ich glaube, dass …“: che io faccia', kapitel: 'congiuntivo' },
    { id: 'cong-passato', name: 'Congiuntivo passato', de: 'nach „ich glaube, dass …“: che io abbia fatto', kapitel: 'congiuntivo-passato' },
    { id: 'cong-imperfetto', name: 'Congiuntivo imperfetto', de: 'wenn ich … würde / wäre: se io facessi', kapitel: 'congiuntivo-imperfetto' },
    { id: 'cong-trapassato', name: 'Congiuntivo trapassato', de: 'wenn ich … gehabt hätte: se io avessi fatto', kapitel: 'periodo-irreale' },
    { id: 'remoto', name: 'Passato remoto', de: 'Erzählform in Büchern und Märchen: io feci', kapitel: 'passato-remoto' },
  ];

  // „andato“ → „andato/a“ (Einzahl) bzw. „andati/e“ (Mehrzahl) – nur bei essere
  function angepasst(part, p, essere) {
    if (!essere) return part;
    const s = part.slice(0, -1);
    return p < 3 ? `${s}o/a` : `${s}i/e`;
  }

  function verb(eingabe) {
    const roh = normal(eingabe);
    const zerlegt = zerlege(roh);
    if (!zerlegt) return { fehler: 'keinVerb' };
    const { inf, reflexiv } = zerlegt;
    const f = formen(inf);
    const hilf = hilfsverb(inf, reflexiv);
    const essere = hilf === 'essere';
    const H = formen(hilf);
    const pron = (p, form) => (reflexiv ? `${REFLEXIV[p]} ${form}` : form);
    const einfach = (liste, vor = '') => liste.map((form, p) => [vor + PERSONEN[p], pron(p, form)]);
    const zusammen = (hilfListe, vor = '') => hilfListe.map((h, p) => [vor + PERSONEN[p], pron(p, `${h} ${angepasst(f.part, p, essere)}`)]);

    const zeilen = {
      presente: einfach(f.pres),
      passato: zusammen(H.pres),
      imperfetto: einfach(f.imp),
      futuro: einfach(f.fut),
      condizionale: einfach(f.kond),
      imperativo: f.befehl ? befehlZeilen(f.befehl, reflexiv) : null,
      trapassato: zusammen(H.imp),
      'cond-passato': zusammen(H.kond),
      congiuntivo: einfach(f.cong, 'che '),
      'cong-passato': zusammen(H.cong, 'che '),
      'cong-imperfetto': einfach(f.congImp, 'se '),
      'cong-trapassato': zusammen(H.congImp, 'se '),
      remoto: einfach(f.rem),
    };
    const zeiten = ZEITEN
      .filter((z) => zeilen[z.id])
      .map((z) => ({ ...z, kapitel: z.id === 'passato' && essere ? 'passato-essere' : z.kapitel, zeilen: zeilen[z.id] }));

    const anzeige = reflexiv ? inf.replace(/rre$/, 'r').replace(/e$/, '') + 'si' : inf;
    return {
      inf, anzeige, reflexiv, hilfsverb: hilf,
      beide: !reflexiv && BEIDE.includes(inf),
      sicher: f.info.sicher,
      iscVermutet: f.gruppe === 'isc' && !ISC.includes(inf),
      keinBefehl: !f.befehl,
      gerundio: reflexiv ? f.ger + 'si' : f.ger,
      partizip: f.part,
      zeiten,
    };
  }

  function befehlZeilen(b, reflexiv) {
    const [tu, lei, noi, voi] = b;
    if (!reflexiv) return [['tu', tu], ['Lei', lei], ['noi', noi], ['voi', voi]];
    // fa' + ti → fatti; alza + ti → alzati
    const tuR = tu.endsWith("'") ? tu.slice(0, -1) + 'tti' : tu + 'ti';
    return [['tu', tuR], ['Lei', `si ${lei}`], ['noi', noi + 'ci'], ['voi', voi + 'vi']];
  }

  // ---------- Eingabe verstehen ----------

  function normal(t) {
    return String(t || '').trim().toLowerCase().replace(/’/g, "'").replace(/\s+/g, ' ');
  }

  const TRARRE = ['trarre', 'distrarre', 'attrarre', 'sottrarre', 'estrarre', 'ritrarre', 'contrarre'];

  // „alzarsi“ → { inf: 'alzare', reflexiv: true }; „porsi“ → porre; Nicht-Verben → null
  function zerlege(w) {
    if (!/^[a-zàèéìòù]+$/.test(w)) return null;
    let m;
    if ((m = w.match(/^(.+[aei])rsi$/))) {
      const inf = m[1] + 're';
      if (TRARRE.includes(m[1] + 'rre')) return { inf: m[1] + 'rre', reflexiv: true };    // distrarsi
      return { inf, reflexiv: true };
    }
    if ((m = w.match(/^(.+[ou])rsi$/))) return { inf: m[1] + 'rre', reflexiv: true };   // porsi, tradursi
    if (/(are|ere|ire|rre)$/.test(w) && w.length >= 4) {
      if (TABELLE[w] && TABELLE[w].teil) return null;
      return { inf: w, reflexiv: false };
    }
    return null;
  }

  // Sieht die Bedeutung wie ein deutsches Verb aus? („essen“, „sich freuen“ – nicht „das Meer“)
  function deutschVerb(de) {
    return String(de).split(/[;,]/).some((teil) => {
      const t = teil.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim();
      if (!/^[a-zäöüß]/.test(t) || /^(der|die|das|ein|eine|einen) /.test(t)) return false;
      return /(^| )[a-zäöüß-]+n$/.test(t);
    });
  }

  // Bedeutung aus dem Grundwortschatz oder dem Wörterbuch
  function bedeutung(inf, reflexiv) {
    const namen = reflexiv ? [inf.replace(/rre$/, 'r').replace(/e$/, '') + 'si', inf] : [inf];
    if (typeof WORTSCHATZ !== 'undefined') {
      for (const n of namen) {
        const w = WORTSCHATZ.find((x) => x.it === n);
        if (w) return w.de;
      }
    }
    if (typeof Woerterbuch !== 'undefined' && Woerterbuch.bereit()) {
      for (const n of namen) {
        const t = Woerterbuch.suche(n);
        if (t && !t.vermutlich) return t.bedeutung;
      }
    }
    return null;
  }

  // Verben, deren Formen wir erkennen (vado → andare)
  let index = null;
  function verbListe() {
    const liste = new Set(Object.keys(TABELLE).filter((v) => !TABELLE[v].teil));
    for (const v of Object.keys(FAMILIE)) liste.add(v);
    if (typeof WORTSCHATZ !== 'undefined') {
      for (const w of WORTSCHATZ) {
        if (/^[a-zàèéìòù]+(are|ere|ire|rre|rsi)$/.test(w.it) && deutschVerb(w.de)) liste.add(w.it);
      }
    }
    return [...liste];
  }
  function eintragen(m, form, treffer) {
    if (!m.has(form)) m.set(form, []);
    m.get(form).push(treffer);
  }
  function formenIndex(v) {
    const m = new Map();
    const k = verb(v);
    if (k.fehler) return m;
    for (const z of k.zeiten) {
      z.zeilen.forEach(([person, form]) => eintragen(m, form, { inf: k.anzeige, zeit: z.name, person }));
    }
    eintragen(m, k.partizip, { inf: k.anzeige, zeit: 'Partizip' });
    eintragen(m, k.gerundio, { inf: k.anzeige, zeit: 'Gerundio' });
    return m;
  }
  function baueIndex() {
    index = new Map();
    for (const v of verbListe()) {
      for (const [form, treffer] of formenIndex(v)) for (const t of treffer) eintragen(index, form, t);
    }
  }

  // Findet ein Verb zur Eingabe: Grundform oder eine Form davon.
  // Ergebnis: Konjugation (wie verb()) + bedeutung, istVerb, gefunden (wenn eine Form eingegeben wurde)
  // oder { fehler: 'leer' | 'keinVerb' | 'unbekannt' }
  function suche(eingabe) {
    const w = normal(eingabe).replace(/^(to |zu )/, '');
    if (!w) return { fehler: 'leer' };

    // Grundform eingegeben?
    const z = zerlege(w);
    if (z) {
      const k = verb(w);
      const de = bedeutung(z.inf, z.reflexiv);
      if (de && !deutschVerb(de)) return { fehler: 'keinVerb', bedeutung: de };
      return { ...k, bedeutung: de, bekannt: Boolean(de) || TABELLE[z.inf] !== undefined || Boolean(FAMILIE[z.inf]) };
    }

    // Eine Form? („vado“, „ho mangiato“, „mi alzo“)
    if (!index) baueIndex();
    const ohne = w.replace(/^(che|se) /, '').replace(/^(io|tu|lui|lei|noi|voi|loro) /, '');
    let treffer = index.get(ohne) || index.get(w);
    if (!treffer) {
      // Formen von Verben aus dem Wörterbuch (nach der Regel: parlavano → parlare)
      const letztes = ohne.split(' ').pop();
      const kand = typeof Woerterbuch !== 'undefined' ? Woerterbuch.kandidaten(letztes) : [];
      for (const inf of kand.filter((k) => /(are|ere|ire)$/.test(k))) {
        const de = bedeutung(inf, false);
        if (!de || !deutschVerb(de)) continue;
        const m = formenIndex(inf);
        const t = m.get(ohne) || m.get(letztes);
        if (t) { treffer = t; break; }
      }
    }
    if (!treffer) return { fehler: 'unbekannt' };
    const inf = treffer[0].inf;
    const k = verb(inf);
    const zz = zerlege(inf);
    return {
      ...k, bedeutung: bedeutung(zz.inf, zz.reflexiv), bekannt: true,
      gefunden: { form: w, stellen: treffer.filter((t) => t.inf === inf) },
    };
  }

  return { verb, suche, ZEITEN, deutschVerb, zerlege };
})();
