# Risposta nel tempo

`ctlc.time` · Grafici · [Grafici dei controlli](./index.it.md) · versione 1

L'**uscita di uno o più sistemi nel tempo**: la risposta al gradino, all'impulso, alle condizioni iniziali o a un ingresso qualsiasi. Per ogni risposta segna il **valore finale**, la **fascia di assestamento**, il **picco** con la sovraelongazione, il **tempo di salita** e il **tempo di assestamento**. Un sistema discreto si disegna a **gradini**. Come `step` di MATLAB insieme a `stepinfo`.

## Indice

- [Proprietà](#proprietà)
- [Porte del suo oggetto nello schema](#porte-del-suo-oggetto-nello-schema)
  - [Ingressi](#ingressi)
  - [Uscite](#uscite)
- [Cosa mandare al grafico](#cosa-mandare-al-grafico)
- [Come funziona](#come-funziona)
- [Come si legge](#come-si-legge)
- [Zoom, grafici collegati e cursori](#zoom-grafici-collegati-e-cursori)
- [Esempi](#esempi)
  - [1. Il gradino di un anello chiuso](#1-il-gradino-di-un-anello-chiuso)
  - [2. Due regolatori a confronto](#2-due-regolatori-a-confronto)
  - [3. Un sistema discreto](#3-un-sistema-discreto)
- [Accessibilità e tastiera](#accessibilità-e-tastiera)
- [Vedi anche](#vedi-anche)

## Proprietà

| Proprietà | Valori | Predefinito | Descrizione |
|---|---|---|---|
| **Titolo** (`label`) | testo (traducibile) | vuoto | Scritto sopra il grafico; dà anche il nome ai file PNG e CSV. |
| **Altezza (px)** (`height`) | da 60 a 2000 | 300 | L'altezza del disegno. |
| **Legenda** (`legend`) | booleano | sì | Mostra la legenda. |
| **Pulsanti vista tabella, PNG e CSV** (`tools`) | booleano | sì | I tre pulsanti in alto a destra. Nell'editor della finestra non si vedono. |
| **Griglia** (`grid`) | booleano | sì | Le linee leggere della griglia. |
| **Zoom con il mouse** (`zoom`) | booleano | sì | Rotella, trascinamento e doppio clic. Nell'editor della finestra è spento. |
| **Mostra salita, picco e assestamento** (`characteristics`) | booleano | sì | Segna le caratteristiche della risposta (vedi sotto). |
| **Fascia di assestamento (% del valore finale)** (`settle`) | da 0,1 a 50 | 2 | L'ampiezza della fascia attorno al valore finale. Attivo solo con le caratteristiche. |
| **Collega la x con (un nome comune ai grafici)** (`link`) | testo | vuoto | I grafici della stessa finestra con lo stesso nome condividono zoom, spostamento e cursore. Vuoto: non collegato. |
| **Cursori A e B (clic sul grafico)** (`cursors`) | booleano | no | Un clic mette il cursore A, il successivo il B. Vedi «Zoom, grafici collegati e cursori». |

## Porte del suo oggetto nello schema

### Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **risposte (Risposta al gradino…)** (`data`) | qualsiasi | Sostituisce tutte le risposte. |
| una porta per ogni **sistema** (ingressi aggiunti, fino a 8) | oggetto | La risposta di un sistema; il nome della porta è il nome nella legenda. |
| **pulisci** (`clear`) | impulso | Toglie tutti i dati. |
| **vista intera** (`whole`) | impulso | Toglie lo zoom. Nascosta di serie. |
| **abilitato** (`enabled`), **visibile** (`visible`) | booleano | `false` lo spegne o lo nasconde. |
| **vista x {min, max} (null: intera)** (`viewX`) | oggetto | Imposta la parte della x mostrata: `{min, max}` con numeri o date ISO; `null`: tutta. Nascosta nel blocco finché non è collegata. |

### Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **punto scelto** (`picked`) | oggetto | L'istante scelto con un clic o con le frecce e **Invio**: `t` (secondi). |
| **vista x {min, max}** (`viewX`) | oggetto | Quando chi guarda ingrandisce o sposta: `{min, max}` (le date come testo ISO); `null`: vista intera. Nascosta nel blocco finché non è collegata. |
| **cursore {cursor, x, values}** (`cursor`) | oggetto | A ogni clic con i cursori attivi: `{cursor: 'A' o 'B', x, values: {serie: valore}}`. Nascosta nel blocco finché non è collegata. |
| **differenza A–B {dx, dy}** (`difference`) | oggetto | Quando i due cursori ci sono: `{a, b, dx, dy: {serie: Δ}}`, con `dx` = B − A (in secondi su un asse del tempo) e `dy` la differenza di ogni serie. Nascosta nel blocco finché non è collegata. |

## Cosa mandare al grafico

Una risposta `{ t, y }`: gli istanti `t` in secondi e i valori `y` (due liste della stessa lunghezza), più, se serve, `Ts` (maggiore di 0: sistema discreto, disegnato a gradini) e `info` (caratteristiche già calcolate: `riseTime`, `peak`, `peakTime`, `overshoot`, `settlingTime`, `final`, che prendono il posto di quelle ricavate dal grafico). Dall'uscita **risposta** di [Risposta al gradino](../control/ctl.step.it.md), [Risposta all'impulso](../control/ctl.impulse.it.md), [Risposta alle condizioni iniziali](../control/ctl.initial.it.md) o [Risposta a un ingresso (lsim)](../control/ctl.simulate.it.md). Una risposta, una lista (anche `{ name, data }`) o un oggetto nome → risposta; vale anche un testo JSON.

## Come funziona

Le caratteristiche si calcolano dai punti della risposta (come fa [Caratteristiche della risposta al gradino](../control/ctl.stepinfo.it.md)) e valgono per una risposta che parte dal valore iniziale e si assesta:

- **Valore finale**: l'ultimo punto; una linea orizzontale sottile.
- **Fascia di assestamento**: una banda attorno al valore finale, larga la percentuale scelta dello scostamento tra valore iniziale e finale. Si vede solo per il **primo** sistema.
- **Picco**: il punto più alto (nel verso dell'escursione). Se supera il valore finale di più dello 0,05 % si segna con un cerchio; per il primo sistema c'è la scritta «picco … · +…%» con la sovraelongazione.
- **Tempo di salita**: da quando la risposta passa il 10 % a quando passa il 90 % dello scostamento; un tratto orizzontale al 90 %, con la scritta per il primo sistema.
- **Tempo di assestamento**: l'istante dopo il quale la risposta resta dentro la fascia; una guida verticale tratteggiata dal valore finale all'asse, con la scritta per il primo sistema.
- **Sistemi discreti** (`Ts` maggiore di 0): ogni valore è tenuto fino al campione dopo, quindi la linea è a gradini.
- **Riquadro.** Passando sul grafico: l'istante e, per ogni sistema, il valore al campione più vicino.
- **Zoom con il mouse.** Rotella, trascina, Maiusc + trascina, doppio clic, due dita; **+**, **−**, **0** da tastiera.

Con la risposta all'impulso o a un ingresso qualsiasi le caratteristiche non hanno senso: spegni **Mostra salita, picco e assestamento**.

## Come si legge

La risposta al gradino mostra come reagisce il sistema a un cambio improvviso del riferimento. Il **tempo di salita** dice quanto è veloce, la **sovraelongazione** quanto supera il valore finale (un anello poco smorzato oscilla e supera molto), il **tempo di assestamento** quanto ci mette a stare entro la fascia (2 % di solito). Il **valore finale** diverso dal gradino dato è l'errore a regime. Una risposta che cresce senza fermarsi o oscilla sempre di più è un sistema instabile. La risposta all'impulso è la risposta libera del sistema (i suoi modi); quella alle condizioni iniziali mostra come torna a riposo.

## Zoom, grafici collegati e cursori

**Collega la x con.** Scrivi lo stesso nome in più grafici della stessa finestra: condividono lo zoom e lo spostamento della x e il cursore al passaggio del mouse, e i loro riquadri di disegno sono allineati. Si collegano solo i grafici con la x dello stesso tipo (tempo con tempo, numeri con numeri). Lo si può fare tra Linee, Aree, Dispersione, Tempo reale, Gradini, Steli, Barre di errore, Spettrogramma, [Diagramma di Bode](./ctlc.bode.it.md) e [Risposta nel tempo](./ctlc.time.it.md).

**Cursori A e B.** Con **Cursori A e B** acceso, un clic sul grafico mette il cursore A, il clic dopo il B; un terzo clic ricomincia da A. **Esc** li toglie. Un riquadro mostra **Δx**, **1/Δx** e il **Δ** di ogni serie. Il cursore al passaggio del mouse mostra il campione più vicino.

**Porte nascoste.** Compaiono nel blocco solo quando le colleghi: l'ingresso **vista x** (cambia la parte di x mostrata) e le uscite **vista x** (quando chi guarda ingrandisce o sposta), **cursore** e **differenza** (vedi le tabelle delle porte).

> Serve **lilOS 1.68.0** (SDK 0.52.0). Un lilOS più vecchio ignora queste impostazioni.

## Esempi

### 1. Il gradino di un anello chiuso

```
[Funzione di trasferimento: 4 / (s^2 + 2 s + 4)] sistema ──▶ sistema [Risposta al gradino] risposta ──▶ dati [Risposta nel tempo]
```

Si vedono il picco con la sovraelongazione, il tempo di salita e quello di assestamento.

### 2. Due regolatori a confronto

Premi **Aggiungi ingresso** due volte («Kp 1» e «Kp 3»):

```
[Risposta al gradino (anello con Kp 1)] risposta ──▶ Kp 1 [Risposta nel tempo]
[Risposta al gradino (anello con Kp 3)] risposta ──▶ Kp 3 [Risposta nel tempo]
```

Le caratteristiche scritte sono quelle del primo sistema; le linee e i segni di tutti hanno il colore del loro sistema.

### 3. Un sistema discreto

```
[Funzione di trasferimento] sistema ──▶ sistema [Discretizza (c2d)] sistema ──▶ sistema [Risposta al gradino] risposta ──▶ dati [Risposta nel tempo]
```

La risposta porta `Ts` e il grafico la disegna a gradini.

## Accessibilità e tastiera

**Tab** per raggiungerlo; le frecce passano da un istante all'altro (compare il riquadro), **Invio** manda l'istante su **punto scelto**, **Esc** toglie la scelta; **+**, **−** e **0** per lo zoom. **Mostra come tabella**: sistema, tempo (s), uscita; PNG e CSV hanno gli stessi dati. Su un lilOS più vecchio il grafico dice «Serve lilOS 1.66.0 o successivo».

## Vedi anche

- [Risposta al gradino](../control/ctl.step.it.md), [Risposta all'impulso](../control/ctl.impulse.it.md), [Risposta a un ingresso (lsim)](../control/ctl.simulate.it.md)
- [Caratteristiche della risposta al gradino](../control/ctl.stepinfo.it.md): gli stessi numeri come uscite di un blocco
- [Mappa di poli e zeri](./ctlc.pzmap.it.md) e [Luogo delle radici](./ctlc.rlocus.it.md)
- [Grafici dei controlli](./index.it.md)
