// Esercizi di tecnica. Ogni nota: corda (0 = Mi grave), tasto, dito della sinistra (0 = corda a vuoto).
// Mano destra: indice (i) e medio (m) alternati; "H" = nota legata con la sinistra, senza pizzicare.
(() => {
  const N = (s, f, finger = 0, extra = {}) => ({ s, f, finger, ...extra });
  const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  const cross = [0,1,2,3,2,1];                                        // Mi La Re Sol Re La
  const chroma = (order, strings = cross, base = 5) =>
    strings.flatMap(s => order.map(d => N(s, base + d - 1, d)));
  const upDown = [...chroma([1,2,3,4], [0,1,2,3]), ...chroma([4,3,2,1], [3,2,1,0])];
  const accentEvery = (notes, k) => notes.map((n, i) => ({ ...n, accent: i % k === 0 }));

  // Sol maggiore in posizione (tasti 2-5)
  const G = [[0,3,2],[0,5,4],[1,2,1],[1,3,2],[1,5,4],[2,2,1],[2,4,3],[2,5,4],[3,2,1],[3,4,3],[3,5,4]].map(a => N(...a));
  const pattern = (steps) => {
    const run = (notes) => notes.slice(0, notes.length - Math.max(...steps)).flatMap((_, i) => steps.map(k => notes[i + k]));
    return [...run(G), ...run([...G].reverse())];
  };

  const spider = [[0,1],[1,2],[2,3]].flatMap(([a, b]) => [N(a,5,1), N(b,6,2), N(a,7,3), N(b,8,4)]);
  const octave = [3,5,7,8,10,12,10,8,7,5].flatMap(f => [N(0,f,1), N(2,f+2,4)]);
  const climb = [1,2,3,4,5,4,3,2].flatMap((base, i) => [1,2,3,4].map(d => N(i % 2 ? 1 : 0, base + d - 1, d)));
  const legato = cross.flatMap(s => [2,3,4].flatMap(d => [N(s,5,1), N(s,5 + d - 1, d, { hammer: true })]));

  const DX = 'Mano destra', SX = 'Mano sinistra', LR = 'Due mani insieme';
  window.EXERCISES = [
    { g: DX, name: 'Alternanza a vuoto', tip: 'Otto note per corda, indice e medio. Stesso volume con le due dita.',
      notes: cross.flatMap(s => times(8, () => N(s, 0))) },
    { g: DX, name: 'Accento ogni tre', tip: 'Spingi di più sulle note con ">": l\'accento passa da un dito all\'altro.',
      notes: accentEvery(cross.flatMap(s => times(8, () => N(s, 0))), 3) },
    { g: DX, name: 'Due note per corda', tip: 'Cambi di corda rapidi. Il pollice segue e ferma le corde più gravi.',
      notes: cross.flatMap(s => [N(s,0), N(s,0)]) },
    { g: DX, name: 'Salti a vuoto', tip: 'Mi-Re, La-Sol: impara le distanze senza guardare la destra.',
      notes: [0,2,1,3,2,0,3,1].flatMap(s => [N(s,0), N(s,0)]) },

    { g: SX, name: 'Cromatico 1-2-3-4', tip: 'Un dito per tasto. Lascia le dita appoggiate finché non cambi corda.', notes: upDown },
    ...[[1,3,2,4],[1,4,2,3],[2,4,1,3],[4,2,3,1]].map(o =>
      ({ g: SX, name: 'Permutazione ' + o.join('-'), tip: 'Dita vicine alle corde, premi solo quanto basta.', notes: chroma(o) })),
    { g: SX, name: 'Ragno', tip: 'Due corde alla volta: ogni dito si muove da solo, gli altri restano fermi.', notes: spider },
    { g: SX, name: 'Legato (hammer-on)', tip: 'Pizzica solo la prima nota; la seconda suona battendo il dito sul tasto (H).', notes: legato },

    { g: LR, name: 'Salto di corda', tip: 'Mi, Re, La, Sol: le due mani cambiano corda nello stesso istante.',
      notes: [...chroma([1,2,3,4], [0,2,1,3]), ...chroma([4,3,2,1], [3,1,2,0])] },
    { g: LR, name: 'Terzine cromatiche', tip: 'Tre note per battito: l\'accento cade una volta sull\'indice e una sul medio.',
      perBeat: 3, notes: accentEvery(upDown.concat(upDown.slice(0, 16)), 3) },
    { g: LR, name: 'Cromatico che sale', tip: 'La mano si sposta di un tasto a ogni giro, senza fermare il ritmo.', notes: climb },
    { g: LR, name: 'Ottave', tip: 'Dito 1 sul Mi, dito 4 sul Re due tasti più su. Sposta la mano tenendo la forma.', notes: octave },
    { g: LR, name: 'Sol maggiore in terze', tip: 'Salti di terza nella scala: coordina cambi di dito e di corda.', notes: pattern([0,2]) },
    { g: LR, name: 'Gruppi di quattro', tip: 'Quattro note della scala di Sol, poi riparti dalla successiva.',
      perBeat: 2, notes: pattern([0,1,2,3]) },
  ];

  // mano destra: alternanza continua anche quando l'esercizio si ripete
  for (const e of window.EXERCISES) {
    if (e.notes.filter(n => !n.hammer).length % 2) e.notes = [...e.notes, ...e.notes];
    let k = 0;
    e.notes = e.notes.map(n => ({ ...n, rh: n.hammer ? 'H' : 'im'[k++ % 2] }));
  }
})();
