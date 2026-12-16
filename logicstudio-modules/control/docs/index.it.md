# Controlli automatici

`control` · richiede il motore di Logic Studio ([logicstudio-engine](../../../../developer/reference/engine/index.it.md))

I blocchi per i **controlli automatici**: descrivere un sistema lineare (funzione di trasferimento, zeri e poli, spazio degli stati, regolatore PID), collegarlo ad altri (serie, parallelo, retroazione, ritardo), discretizzarlo, studiarlo (risposta in frequenza, margini di stabilità, poli, luogo delle radici) e simularlo nel tempo (gradino, impulso, condizioni iniziali, ingresso qualsiasi). I sistemi sono **SISO** (un ingresso, un'uscita), **lineari e tempo-invarianti** (LTI), continui o discreti.

## Indice

- [Come si installa](#come-si-installa)
- [Come si usa](#come-si-usa)
  - [Come si scrivono i dati](#come-si-scrivono-i-dati)
  - [Che cos'è un oggetto «sistema»](#che-cosè-un-oggetto-sistema)
- [I blocchi](#i-blocchi)
  - [Modelli](#modelli)
  - [Connessioni](#connessioni)
  - [Analisi](#analisi)
  - [Risposte nel tempo](#risposte-nel-tempo)
- [Un primo esempio](#un-primo-esempio)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Come si installa

Il modulo non arriva con l'IDE. Si installa dal **Marketplace** di Logic Studio: si chiama `control` («Controlli automatici»). Se manca il motore, il Marketplace lo installa insieme. Dopo l'installazione i blocchi compaiono nella scheda **Blocchi** dell'IDE, nella categoria **Controlli automatici**, divisi in quattro sottocategorie: Modelli, Connessioni, Analisi, Risposte nel tempo.

I blocchi girano nel motore e non servono azioni del kernel. Per **disegnare** i risultati serve invece il modulo «Grafici dei controlli» (`controlcharts`), che vuole **lilOS 1.66.0 o successivo** e porta sei componenti: [Diagramma di Bode](../controlcharts/ctlc.bode.it.md), [Diagramma di Nyquist](../controlcharts/ctlc.nyquist.it.md), [Carta di Nichols](../controlcharts/ctlc.nichols.it.md), [Mappa di poli e zeri](../controlcharts/ctlc.pzmap.it.md), [Luogo delle radici](../controlcharts/ctlc.rlocus.it.md) e [Risposta nel tempo](../controlcharts/ctlc.time.it.md).

Un progetto che usa questi blocchi su un lilOS dove il modulo non c'è mostra i blocchi con **Manca il modulo**, e un programma attivo resta in attesa finché il modulo torna.

## Come si usa

Il filo conduttore è sempre lo stesso: **un blocco Modello produce un sistema, gli altri blocchi lo trasformano o lo studiano.**

1. Metti un blocco della sottocategoria **Modelli** ([Funzione di trasferimento](./ctl.tf.it.md), [Zeri, poli e guadagno](./ctl.zpk.it.md), [Spazio degli stati](./ctl.ss.it.md) o [Regolatore PID](./ctl.pid.it.md)) e scrivi il sistema nelle Proprietà.
2. Se serve, combinalo: [Serie](./ctl.series.it.md) (regolatore · impianto), [Parallelo](./ctl.parallel.it.md), [Retroazione](./ctl.feedback.it.md) per chiudere l'anello, [Ritardo](./ctl.delay.it.md), [Discretizza](./ctl.c2d.it.md).
3. Collega l'uscita **sistema** a un blocco di analisi o di risposta nel tempo, e il risultato a un componente di [Grafici dei controlli](../controlcharts/ctlc.bode.it.md).

**Quando mandano il sistema.** Un blocco Modello manda il suo sistema **una volta all'avvio del programma**, se nessuno dei suoi ingressi è collegato. Poi lo rimanda a ogni impulso sulla porta **invia** (nascosta di serie), o a ogni valore che arriva su un ingresso (numeratore, denominatore, zeri, poli, guadagno, matrici, guadagni del PID). Gli altri blocchi calcolano quando arriva il sistema sul loro ingresso.

**Le porte nascoste.** Molte porte (**invia**, i coefficienti dei modelli, **come testo**…) sono nascoste di serie: si mostrano con l'occhio nelle Proprietà del blocco. Di serie i parametri si scrivono nelle Proprietà.

### Come si scrivono i dati

**Polinomi** (numeratore e denominatore). Si scrivono in due modi:

- come **espressione** in `s` (o in `z` per un sistema discreto): `s^2 + 2*s + 5`, `(s+1)*(s+3)`. La virgola decimale è accettata (`0,5*s + 1`). Un `s (s+2)` è letto come **prodotto**, non come una funzione. Va bene anche `z` al posto di `s`, e viceversa;
- come **coefficienti in potenze decrescenti**: `1 2 5`, `1; 2; 5` o `[1, 2, 5]` valgono tutti `s² + 2s + 5`. Con la virgola decimale e gli spazi: `1,5 2` sono due numeri (1,5 e 2).

Un'espressione deve essere un polinomio: `1/s` o `sin(s)` danno errore.

**Numeri complessi** (zeri e poli). Si separano con `;` o con spazi: `-1; -2+3j; -2-3j`. Sono accettati `j` o `i`, e la forma `-1±2j` che vale **due** radici, `-1+2j` e `-1-2j`. Le radici complesse devono venire **in coppie coniugate**: un sistema reale non ne ha altre.

**Matrici** (spazio degli stati). Righe separate da `;`, numeri separati da spazi: `0 1; -2 -3`. Oppure JSON: `[[0, 1], [-2, -3]]`.

### Che cos'è un oggetto «sistema»

Tra i blocchi viaggia un oggetto così:

```
{ kind: 'lti', num: [30], den: [1, 6, 11, 6], Ts: 0, delay: 0 }
```

- `num` e `den` sono i coefficienti in **potenze decrescenti** di `s` (o di `z`); il denominatore è **monico** (il primo coefficiente è 1) e non ci sono zeri iniziali.
- `Ts` è il **tempo di campionamento** in secondi: 0 vuol dire sistema **continuo**, un numero maggiore di 0 un sistema **discreto**.
- `delay` è il **ritardo puro** in secondi (solo nei sistemi continui; in un sistema discreto diventa `z^−n`, con `n` campioni interi, e `delay` resta 0).
- `ss` (solo se il sistema viene dal blocco [Spazio degli stati](./ctl.ss.it.md)): le matrici `{ A, B, C, D }`, che servono alla [Risposta alle condizioni iniziali](./ctl.initial.it.md).

Il sistema esce dalla porta **sistema** insieme a **come testo** (nascosta), per esempio `30 / (s^3 + 6 s^2 + 11 s + 6)`. Dove un blocco vuole un sistema, un **numero** semplice vale come un guadagno statico.

Gli altri oggetti che viaggiano nel modulo: la **risposta in frequenza** `{ kind: 'response', w, f, mag, db, phase, re, im, margins }`, la **mappa di poli e zeri** `{ kind: 'roots', poles, zeros, Ts }`, il **luogo delle radici** `{ kind: 'locus', branches, gains, poles, zeros, Ts }` e la **risposta nel tempo** `{ kind: 'time', t, y }`. Si collegano ai componenti dei grafici.

## I blocchi

### Modelli

| Blocco | Cosa fa |
|---|---|
| [Funzione di trasferimento](./ctl.tf.it.md) | Numeratore e denominatore, in `s` o come coefficienti; Ts e ritardo |
| [Zeri, poli e guadagno](./ctl.zpk.it.md) | La forma `k·(s−z)/(s−p)`, con radici complesse in coppie |
| [Spazio degli stati](./ctl.ss.it.md) | Le matrici A, B, C, D di un sistema a un ingresso e un'uscita |
| [Regolatore PID](./ctl.pid.it.md) | `Kp + Ki/s + Kd·s/(Tf·s+1)`, anche discreto (Tustin) |

### Connessioni

| Blocco | Cosa fa |
|---|---|
| [Serie](./ctl.series.it.md) | Due sistemi uno dopo l'altro: il prodotto delle funzioni di trasferimento |
| [Parallelo](./ctl.parallel.it.md) | Due sistemi sullo stesso ingresso: somma o differenza |
| [Retroazione](./ctl.feedback.it.md) | Chiude l'anello: `G / (1 + G·H)` (o `1 − G·H`) |
| [Ritardo](./ctl.delay.it.md) | Aggiunge un ritardo puro `e^(−sτ)`, esatto o approssimato con Padé |
| [Discretizza (c2d)](./ctl.c2d.it.md) | Da continuo a discreto: ZOH, Tustin o poli e zeri corrispondenti |

### Analisi

| Blocco | Cosa fa |
|---|---|
| [Risposta in frequenza (Bode)](./ctl.response.it.md) | Modulo, fase, parte reale e immaginaria, margini |
| [Margini di stabilità](./ctl.margins.it.md) | Margine di guadagno e di fase, attraversamenti, stabilità dell'anello chiuso |
| [Poli e zeri](./ctl.poles.it.md) | Poli, zeri, smorzamento, guadagno statico, stabilità |
| [Luogo delle radici](./ctl.rlocus.it.md) | Come si muovono i poli dell'anello chiuso al crescere di k |

### Risposte nel tempo

| Blocco | Cosa fa |
|---|---|
| [Risposta al gradino](./ctl.step.it.md) | L'uscita a un ingresso a gradino unitario |
| [Risposta all'impulso](./ctl.impulse.it.md) | L'uscita a un impulso unitario |
| [Risposta alle condizioni iniziali](./ctl.initial.it.md) | L'evoluzione libera da uno stato iniziale (serve lo spazio degli stati) |
| [Risposta a un ingresso (lsim)](./ctl.simulate.it.md) | L'uscita a un ingresso qualsiasi: lista, segnale o `{ t, u }` |
| [Caratteristiche della risposta al gradino](./ctl.stepinfo.it.md) | Tempo di salita, sovraelongazione, tempo di assestamento, picco |

## Un primo esempio

Un impianto `30 / ((s+1)(s+2)(s+3))` con retroazione unitaria: il guadagno statico dell'anello chiuso è 0,8333.

```
[Funzione di trasferimento] sistema ──▶ sistema [Retroazione] sistema ──▶ sistema [Risposta al gradino] risposta ──▶ dati [Risposta nel tempo]
```

Nelle Proprietà della [Funzione di trasferimento](./ctl.tf.it.md): numeratore `30`, denominatore `(s+1)*(s+2)*(s+3)`. Il blocco [Retroazione](./ctl.feedback.it.md) con **ritorno non collegato** chiude l'anello con H = 1: il risultato è `30 / (s^3 + 6 s^2 + 11 s + 36)`.

## Errori

Gli errori (sistema non valido, tempi di campionamento diversi, matrici di forma sbagliata, radici senza coniugato…) escono dalla porta **Exception** del blocco, o vanno nella console principale se non è collegata. I messaggi sono nella pagina di ogni blocco, in italiano.

## Vedi anche

- [Grafici dei controlli](../controlcharts/ctlc.bode.it.md): [Bode](../controlcharts/ctlc.bode.it.md), [Nyquist](../controlcharts/ctlc.nyquist.it.md), [Nichols](../controlcharts/ctlc.nichols.it.md), [poli e zeri](../controlcharts/ctlc.pzmap.it.md), [luogo delle radici](../controlcharts/ctlc.rlocus.it.md), [risposta nel tempo](../controlcharts/ctlc.time.it.md)
- [Segnali](../signals/index.it.md), per i segnali e i filtri a tempo discreto
- [Grafici](../charts/index.it.md), per i grafici di uso generale
- [Liste e matrici](../collections/index.it.md), per preparare gli ingressi
- [Come funziona un blocco](../../ide/blocks.it.md)
