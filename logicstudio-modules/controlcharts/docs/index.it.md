# Grafici dei controlli

`controlcharts` · richiede il motore (`logicstudio-engine`) e le [Componenti UI standard](../ui/index.it.md) (`ui`) · lilOS 1.66.0 o successivo

I grafici dei **controlli automatici** da mettere nelle finestre (`.lsui`) dei tuoi progetti: il diagramma di Bode, quello di Nyquist, la carta di Nichols, la mappa di poli e zeri, il luogo delle radici e la risposta nel tempo. Sono **Componenti UI**: stanno in una finestra, e uno schema parla con loro attraverso il loro **oggetto** (vedi [Componente UI](../core/core.component.it.md)).

| Componente | Tipo | A cosa serve |
|---|---|---|
| [Diagramma di Bode](./ctlc.bode.it.md) | `ctlc.bode` | Modulo e fase di uno o più sistemi, con la stessa scala di frequenza e i margini di stabilità. |
| [Diagramma di Nyquist](./ctlc.nyquist.it.md) | `ctlc.nyquist` | La risposta in frequenza sul piano complesso, con il ramo speculare, le frecce, il punto critico −1 e i cerchi M. |
| [Carta di Nichols](./ctlc.nichols.it.md) | `ctlc.nichols` | Guadagno contro fase, con la griglia M e N dell'anello chiuso. |
| [Mappa di poli e zeri](./ctlc.pzmap.it.md) | `ctlc.pzmap` | Poli (×) e zeri (○) sul piano s o z, con la griglia di smorzamento e frequenza naturale. |
| [Luogo delle radici](./ctlc.rlocus.it.md) | `ctlc.rlocus` | I poli ad anello chiuso al variare del guadagno k; un clic sceglie k. |
| [Risposta nel tempo](./ctlc.time.it.md) | `ctlc.time` | Risposta al gradino, all'impulso o a un ingresso, con tempo di salita, picco e assestamento. |

I dati arrivano dai blocchi del modulo [Controlli automatici](../control/index.it.md) (`control`): [Funzione di trasferimento](../control/ctl.tf.it.md), [Zeri, poli e guadagno](../control/ctl.zpk.it.md), [Spazio degli stati](../control/ctl.ss.it.md), [Regolatore PID](../control/ctl.pid.it.md), [Serie](../control/ctl.series.it.md), [Parallelo](../control/ctl.parallel.it.md), [Retroazione](../control/ctl.feedback.it.md), [Ritardo](../control/ctl.delay.it.md), [Discretizza](../control/ctl.c2d.it.md), [Risposta in frequenza](../control/ctl.response.it.md), [Margini di stabilità](../control/ctl.margins.it.md), [Poli e zeri](../control/ctl.poles.it.md), [Luogo delle radici](../control/ctl.rlocus.it.md), [Risposta al gradino](../control/ctl.step.it.md), [all'impulso](../control/ctl.impulse.it.md), [alle condizioni iniziali](../control/ctl.initial.it.md), [a un ingresso](../control/ctl.simulate.it.md) e [Caratteristiche della risposta al gradino](../control/ctl.stepinfo.it.md). Il diagramma di Bode, di Nyquist e la carta di Nichols accettano anche l'uscita **risposta** di [Risposta in frequenza (freqz, Bode)](../signals/sig.response.it.md) del modulo [Segnali](../signals/index.it.md).

Quale blocco va a quale grafico:

| Grafico | Blocco | Uscita |
|---|---|---|
| Bode, Nyquist, Nichols | [Risposta in frequenza (Bode)](../control/ctl.response.it.md) (o `sig.response`) | **risposta** (`response`) |
| Mappa di poli e zeri | [Poli e zeri](../control/ctl.poles.it.md) | **poli e zeri (mappa)** (`roots`) |
| Luogo delle radici | [Luogo delle radici](../control/ctl.rlocus.it.md) | **luogo** (`locus`) |
| Risposta nel tempo | [Risposta al gradino](../control/ctl.step.it.md), [all'impulso](../control/ctl.impulse.it.md), [alle condizioni iniziali](../control/ctl.initial.it.md), [a un ingresso](../control/ctl.simulate.it.md) | **risposta** (`response`) |

Il disegno lo fa la libreria dei grafici di lilOS (lilOS 1.66.0 o successivo, SDK 0.50.0): segue il tema chiaro o scuro e la lingua di chi guarda, ha il riquadro al passaggio del mouse, la vista tabella, i pulsanti PNG e CSV, lo zoom con il mouse e si usa anche da tastiera. Su un lilOS più vecchio il grafico dice «Serve lilOS 1.66.0 o successivo».

**Collegare e misurare** (da Grafici dei controlli 1.1.0, lilOS 1.68.0): Bode e Risposta nel tempo hanno **Collega la x con** (grafici con lo stesso nome nella finestra condividono zoom e cursore, anche con Linee e gli altri grafici nel tempo), **Cursori A e B** (clic sul grafico: Δx, 1/Δx e Δ di ogni sistema) e le porte nascoste **vista x**, **cursore** e **differenza**.

## Indice

- [Come si installa](#come-si-installa)
- [Come si usa](#come-si-usa)
- [Vedi anche](#vedi-anche)

## Come si installa

Il modulo **non** arriva con Logic Studio IDE: si installa dal **Marketplace di Logic Studio** («Grafici dei controlli»). Il Marketplace installa con lui anche le Componenti UI standard, se mancano. Per avere i dati da disegnare serve anche il modulo [Controlli automatici](../control/index.it.md) («Controlli automatici», sempre nelil Marketplace → Kernel). Dopo l'installazione i sei grafici compaiono nella scheda **Componenti** dell'editor delle finestre, nel gruppo **Grafici**.

## Come si usa

1. Apri una finestra del progetto in **Progetta**, scegli un grafico nella scheda **Componenti** e mettilo in un contenitore (per esempio una [Colonna](../ui/ui.column.it.md)).
2. Nelle **Proprietà** scegli le opzioni del grafico (unità, griglia, margini…).
3. Per mostrare **più sistemi** sullo stesso grafico (Bode, Nyquist, Nichols, mappa di poli e zeri, risposta nel tempo) premi, nella sezione **Porte**, **Aggiungi ingresso** una volta per sistema (fino a 8): il nome della porta è il nome del sistema nella legenda. Il luogo delle radici disegna un solo luogo e non ha porte da aggiungere.
4. Sezione **Oggetti negli schemi** → **Crea il suo oggetto**, e collega alle porte i dati da mostrare.

Un esempio completo, dal modello al diagramma:

```
[Funzione di trasferimento: 10 / (s^3 + 3 s^2 + 2 s)] sistema ──▶ sistema [Risposta in frequenza (Bode)]
[Risposta in frequenza (Bode)] risposta ──▶ dati [Diagramma di Bode]
```

Nell'editor della finestra il grafico mostra **dati inventati** (sistemi di esempio; per il luogo delle radici quello di k / (s (s + 2) (s + 4)); per il tempo due risposte del secondo ordine); in **Anteprima**, in una **Prova** e nella finestra vera parte vuoto e mostra solo quello che gli arriva.

## Vedi anche

- [Controlli automatici](../control/index.it.md): i blocchi che calcolano i dati
- [Segnali](../signals/index.it.md): `sig.response` per i filtri digitali
- [Grafici](../charts/index.it.md) e [Grafici cartesiani](../cartesian/index.it.md)
- [Componenti UI standard](../ui/index.it.md)
