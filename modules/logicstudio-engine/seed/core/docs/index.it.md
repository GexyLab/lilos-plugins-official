# Blocchi di base

`core` · richiede il motore [Logic Studio Engine](../../../../developer/reference/engine/index.it.md) e lilOS dalla 1.37.0 (i testi e le forme si vedono disegnati dalla 1.48.0)

I blocchi che servono in quasi ogni schema di Logic Studio: valori fissi e memorie, logica e confronti, calcoli, testo, oggetti, tempo (intervalli e attese), le console per scrivere righe e fare domande, le porte per collegare gli schemi di un progetto, l'oggetto che collega uno schema a una componente di una finestra, gli argomenti della riga di comando e la chiusura del programma con un valore, e testi e forme per disegnare sugli schemi e nelle finestre.

## Indice

- [Come si installa](#come-si-installa)
- [I blocchi](#i-blocchi)
  - [Valori](#valori)
  - [Logica](#logica)
  - [Matematica](#matematica)
  - [Testo](#testo)
  - [Oggetti](#oggetti)
  - [Tempo](#tempo)
  - [Console](#console)
  - [Eccezioni](#eccezioni)
  - [Porte di schema](#porte-di-schema)
  - [Componenti UI](#componenti-ui)
  - [Programma](#programma)
  - [Disegno](#disegno)
- [Le componenti UI](#le-componenti-ui)
- [Da sapere per tutti i blocchi](#da-sapere-per-tutti-i-blocchi)
  - [Come gira un blocco](#come-gira-un-blocco)
  - [Come vengono letti i valori](#come-vengono-letti-i-valori)
  - [L'Exception](#lexception)
  - [Le porte aggiunte](#le-porte-aggiunte)
  - [Il tempo e la partenza](#il-tempo-e-la-partenza)
- [Esempi](#esempi)
  - [1. Indovina il numero](#1-indovina-il-numero)
  - [2. Un registro dei giri con una finestra](#2-un-registro-dei-giri-con-una-finestra)
  - [3. Due schemi che si parlano](#3-due-schemi-che-si-parlano)
  - [4. Gli errori raccolti in una console](#4-gli-errori-raccolti-in-una-console)
- [Limiti noti](#limiti-noti)
- [Vedi anche](#vedi-anche)

## Come si installa

Il modulo si installa **da solo** insieme all'app **Logic Studio IDE**: il Marketplace lo porta con sé, insieme al motore, perché l'IDE ne ha bisogno. Se manca (per esempio perché è stato tolto), Si installa dal **Marketplace** di Logic Studio, cercando «core». Il modulo non chiede permessi: i suoi blocchi non toccano file, rete o notifiche.

Gli altri blocchi arrivano con altri moduli: [Liste e matrici](../collections/index.it.md), le [Costanti](../constants/index.it.md) (π, e, c, h, G…), [Grandezze e unità](../units/index.it.md) (conversioni tra unità di misura), [Geometria solida](../solid/index.it.md), [Geometria piana](../plane/index.it.md), [Trigonometria](../trig/index.it.md), [Funzioni e derivate](../functions/index.it.md) (espressioni come `3x^2 + sin(x)`, equazioni, derivate), [Integrali](../integrals/index.it.md) (anche equazioni differenziali), l'[Analisi numerica](../numeric/index.it.md), i [Segnali](../signals/index.it.md) (FFT, filtri, modulazione…), [Blocchi di lilOS](../lilos/index.it.md) (notifiche, file, eventi), [Blocchi di rete](../net/index.it.md), l'[Hardware](../hardware/index.it.md) (porte seriali, USB, webcam, audio…), le [Componenti UI standard](../ui/index.it.md) e i [Grafici](../charts/index.it.md).

## I blocchi

### Valori

| Blocco | Cosa fa |
|---|---|
| [Valore Numero](./core.valueNumber.it.md) | Manda un numero fisso: una volta all'avvio dello schema, oppure a ogni impulso se colleghi **invia**. Se colleghi **imposta**, il valore può cambiare e diventa una variabile. |
| [Valore Stringa](./core.valueText.it.md) | Lo stesso, con un testo. |
| [Valore Booleano](./core.valueBool.it.md) | Lo stesso, con un booleano. |
| [Valore JSON](./core.valueJson.it.md) | Lo stesso, con un valore JSON (oggetto, lista…). |
| [Memoria (set · get)](./core.store.it.md) | Tiene da parte un valore: lo scrivi con **imposta**, lo leggi con **leggi**, lo svuoti con **svuota**. |
| [Cast in numero (Number())](./core.toNumber.it.md) | Trasforma un valore in numero. |
| [Cast in testo (String())](./core.toText.it.md) | Trasforma un valore in testo. |
| [Cast in booleano (Boolean())](./core.toBool.it.md) | Trasforma un valore in booleano. |
| [Cast in testo JSON (JSON.stringify)](./core.toJson.it.md) | Scrive un valore come testo JSON. |
| [Cast da testo JSON (JSON.parse)](./core.parseJson.it.md) | Legge un testo JSON e manda l'oggetto, la lista o il valore che descrive. |

Il vecchio blocco unico [Cast (converti tipo)](./core.convert.it.md) è obsoleto: negli schemi salvati funziona ancora, ma non compare più nell'elenco. Dalla 2.1.0 lo è anche il vecchio blocco unico [Costante · Variabile](./core.value.it.md), con l'impostazione **Tipo**: è stato sostituito dai quattro blocchi Valore, uno per ogni tipo di dato: [Valore Numero](./core.valueNumber.it.md), [Valore Stringa](./core.valueText.it.md), [Valore Booleano](./core.valueBool.it.md) e [Valore JSON](./core.valueJson.it.md).

I vecchi blocchi unici [Contatore (++ −−)](./core.counter.it.md), [Funzioni stringa](./core.text.it.md) e [Funzioni Math](./core.math.it.md) (obsoleto dalla 1.10.0) sono obsoleti allo stesso modo: sono stati sostituiti da [Incrementa (++)](./core.increment.it.md) e [Decrementa (−−)](./core.decrement.it.md), da un blocco per ogni operazione sui testi e da un blocco per ogni funzione matematica.

### Logica

| Blocco | Cosa fa |
|---|---|
| [AND](./core.and.it.md) | Sì solo se tutti gli ingressi che hanno un valore sono sì. |
| [OR](./core.or.it.md) | Sì se almeno un ingresso è sì. |
| [XOR](./core.xor.it.md) | Sì se gli ingressi che valgono sì sono in numero dispari. |
| [NOT](./core.not.it.md) | Rovescia un booleano. |
| [Confronto (== ≠ < >)](./core.compare.it.md) | Confronta due valori (=, ≠, >, ≥, <, ≤): manda un booleano e un impulso su **se vero** o **se falso**. |
| [If · Else](./core.if.it.md) | Manda un valore su **allora** o su **altrimenti**, secondo una condizione. |
| [Switch · Case](./core.switch.it.md) | Manda un impulso sull'uscita del caso uguale al valore, o su **altrimenti**. |
| [Scegli per indice (MUX)](./core.select.it.md) | Fa passare uno solo dei suoi ingressi, quello indicato da **quale**. |
| [Instrada per indice (DEMUX)](./core.route.it.md) | Manda il valore su una delle sue uscite, quella indicata da **quale**. |
| [Merge (unisci flussi)](./core.merge.it.md) | Riunisce più ingressi in un'uscita: ogni valore che arriva passa. |
| [Attendi tutti (join)](./core.join.it.md) | Un impulso su **pronto** quando è arrivato qualcosa su tutti gli ingressi aggiunti. |
| [Sequenza (then)](./core.sequence.it.md) | A ogni impulso su **avvia**, un impulso su ogni uscita, dall'alto in basso. |
| [Al cambio (fronte ↑↓)](./core.edge.it.md) | Un impulso quando un booleano cambia: **diventa vero** o **diventa falso**. |

### Matematica

| Blocco | Cosa fa |
|---|---|
| [Somma (+)](./core.add.it.md) | Somma due o più numeri. |
| [Sottrazione (−)](./core.subtract.it.md) | a − b. |
| [Moltiplicazione (×)](./core.multiply.it.md) | Moltiplica due o più numeri. |
| [Divisione (÷ %)](./core.divide.it.md) | a ÷ b, con il resto. |
| [Min · Max · Avg](./core.stat.it.md) | Il più piccolo, il più grande o la media di due o più numeri. |
| [Arrotonda (Math.round)](./core.round.it.md) | Arrotonda al numero più vicino, con i decimali che scegli. |
| [Arrotonda per difetto (Math.floor)](./core.floor.it.md) | All'intero più piccolo o uguale. |
| [Arrotonda per eccesso (Math.ceil)](./core.ceil.it.md) | All'intero più grande o uguale. |
| [Valore assoluto (Math.abs)](./core.abs.it.md) | Toglie il segno. |
| [Radice quadrata (Math.sqrt)](./core.sqrt.it.md) | La radice quadrata. |
| [Cambia segno (−x)](./core.negate.it.md) | Il numero con il segno opposto. |
| [Seno (Math.sin)](./core.sin.it.md) | Il seno di un angolo in radianti. |
| [Coseno (Math.cos)](./core.cos.it.md) | Il coseno di un angolo in radianti. |
| [Logaritmo naturale (Math.log)](./core.ln.it.md) | Il logaritmo in base *e*. |
| [Esponenziale (Math.exp)](./core.exp.it.md) | *e* elevato al numero. |
| [Clamp (limita)](./core.clamp.it.md) | Tiene un numero tra un minimo e un massimo. |
| [Incrementa (++)](./core.increment.it.md) | Un numero che sale a ogni impulso; si azzera o si imposta. |
| [Decrementa (−−)](./core.decrement.it.md) | Un numero che scende a ogni impulso; si azzera o si imposta. |

### Testo

| Blocco | Cosa fa |
|---|---|
| [Template (formatta)](./core.format.it.md) | Un testo da un modello con segnaposto tra graffe, come `Ciao {nome}`. |
| [Concat testo](./core.concat.it.md) | Unisce due o più testi, con un separatore. |
| [Maiuscolo (toUpperCase)](./core.upper.it.md) | Mette un testo in maiuscolo. |
| [Minuscolo (toLowerCase)](./core.lower.it.md) | Mette un testo in minuscolo. |
| [Togli spazi ai lati (trim)](./core.trim.it.md) | Toglie gli spazi all'inizio e alla fine. |
| [Lunghezza testo (length)](./core.textLength.it.md) | Conta le lettere di un testo. |
| [Contiene (includes)](./core.contains.it.md) | Sì se il testo contiene una parola. |
| [Sostituisci (replaceAll)](./core.replace.it.md) | Cambia una parola con un'altra, ovunque compaia. |

### Oggetti

| Blocco | Cosa fa |
|---|---|
| [Get proprietà (obj.campo)](./core.get.it.md) | Prende un campo da un oggetto o un elemento da una lista, con un percorso come `a.b.0`. |
| [Oggetto { }](./core.compose.it.md) | Mette insieme più valori in un oggetto, un campo per ingresso. |
| [Destruttura oggetto](./core.decompose.it.md) | Divide un oggetto nei suoi campi, un'uscita per campo. |
| [Lista [ ]](./core.list.it.md) | Mette insieme più valori in una lista, nell'ordine degli ingressi. |

### Tempo

| Blocco | Cosa fa |
|---|---|
| [All'avvio (main)](./core.onStart.it.md) | Un impulso quando il programma parte. |
| [Intervallo (setInterval)](./core.every.it.md) | Un impulso a intervalli regolari; si accende e si spegne con **acceso**. |
| [Ritardo (setTimeout)](./core.delay.it.md) | Fa uscire ogni valore dopo un certo numero di secondi; nessun valore va perso. |
| [Debounce](./core.debounce.it.md) | Manda solo l'ultimo valore, quando smettono di arrivare per un po'. |
| [Throttle](./core.throttle.it.md) | Lascia passare al massimo un valore ogni tanti secondi; scarta gli altri. |
| [Now (data e ora)](./core.now.it.md) | La data e l'ora di adesso: ISO, millisecondi e parti (anno, mese, giorno…). |

### Console

| Blocco | Cosa fa |
|---|---|
| [Print (console.log)](./core.consoleWrite.it.md) | Scrive una riga in una console, con un livello (normale, informazione, avviso, errore), un testo prima e a capo o un testo alla fine; può pulirla. |
| [Input (readline)](./core.consoleRead.it.md) | Fa una domanda e manda la risposta come testo, numero, booleano o un tasto. |

### Eccezioni

| Blocco | Cosa fa |
|---|---|
| [Throw (lancia Exception)](./core.throw.it.md) | Lancia un'eccezione con un messaggio tuo, o rilancia quella che arriva. |
| [Catch (cattura)](./core.catch.it.md) | Riceve le eccezioni e separa quelle da gestire (per testo, espressione, blocco o tipo) dalle altre. |
| [Dati di Exception (e.message…)](./core.errorInfo.it.md) | Scompone un'eccezione: messaggio, blocco, tipo di blocco, schema, momento. |
| [Catch globale (onerror)](./core.onError.it.md) | Riceve le eccezioni che nessuno ha collegato, dello schema o di tutto il programma. |

### Porte di schema

| Blocco | Cosa fa |
|---|---|
| [Parametro (ingresso di schema)](./core.schemaIn.it.md) | Una porta d'ingresso dello schema: riceve i valori dagli altri schemi del progetto. |
| [Return (uscita di schema)](./core.schemaOut.it.md) | Una porta d'uscita dello schema: manda i valori agli altri schemi del progetto. |

### Componenti UI

| Blocco | Cosa fa |
|---|---|
| [Componente UI](./core.component.it.md) | L'oggetto di una componente di una finestra in uno schema: ha le porte della componente. Si crea dalla finestra, non dalla scheda Blocchi. |

### Programma

Gli argomenti con cui è partito il programma (`lilos logic run FILE ARGOMENTI…`, o il pulsante **Argomenti** dell'IDE per le prove) e la sua chiusura con un valore. Dal modulo 1.5.0, con il motore dalla 1.6.0.

| Blocco | Cosa fa |
|---|---|
| [Argomenti (argv)](./core.args.it.md) | Tutti gli argomenti, le opzioni con `-` e `--` lette in un oggetto, i posizionali. |
| [Opzione (-x · --nome)](./core.option.it.md) | Una sola opzione, con il suo nome corto e lungo: interruttore, con un valore o ripetibile; numero, testo o booleano; obbligatoria o con un valore di serie. |
| [Exit (chiudi il programma · return)](./core.exit.it.md) | Chiude tutto il programma con un valore: con `lilos logic run`, un intero da 0 a 255 è il codice di uscita. |

### Disegno

Testi e forme sul foglio dello schema. Non hanno porte e il programma non li esegue: servono a chi legge lo schema, come i commenti nel codice.

| Blocco | Cosa fa |
|---|---|
| [Testo · Commento (// nota)](./core.drawText.it.md) | Un testo sul foglio, con dimensione, colore, sfondo e stile; si scrive con un doppio clic. |
| [Forma](./core.drawShape.it.md) | Un rettangolo (anche arrotondato), un'ellisse, un rombo, un triangolo, una linea o una freccia, con linea, riempimento e un testo dentro. |

## Le componenti UI

Il modulo porta anche due componenti per le finestre, nella categoria **Disegno** della scheda **Componenti** (dal modulo 1.4.0):

| Componente | Cosa fa |
|---|---|
| [Testo formattato](./core.uiText.it.md) | Un testo con la dimensione, il colore, lo sfondo e lo stile che vuoi; uno schema ne cambia il testo e il colore. |
| [Forma](./core.uiShape.it.md) | Una forma per disegnare nella finestra (impianti, riquadri, frecce); uno schema ne cambia il riempimento, il colore della linea e il testo. |

## Da sapere per tutti i blocchi

### Come gira un blocco

Un valore che arriva su un ingresso resta come valore di quell'ingresso; se l'ingresso **lo avvia**, il blocco lavora con l'ultimo valore di ogni ingresso. Un blocco tratta i valori uno alla volta, nell'ordine in cui arrivano, e i blocchi vanno avanti indipendenti tra loro: uno che aspetta (una domanda, un'attesa) non ferma gli altri. Tutto questo è spiegato in [Come funziona un blocco](../../ide/blocks.it.md).

### Come vengono letti i valori

Molti blocchi convertono quello che ricevono. Le regole sono le stesse in tutto il modulo:

| Serve | Come viene letto |
|---|---|
| **un numero** | Un numero resta com'è; sì vale 1 e no 0. Un testo viene letto dopo aver cambiato la **prima** virgola in punto: `"2,5"` → 2,5, `" 42 "` → 42, `"1e3"` → 1000, `""` → 0. `"1.234,5"` e `"ciao"` non sono numeri. Un valore che manca vale 0. |
| **un booleano** | Un testo è **no** se, tolti gli spazi e senza badare alle maiuscole, è vuoto, `0`, `false`, `no` o `off`; ogni altro testo è **sì** (anche `falso`). Gli altri valori: 0, `null` e un valore che manca sono no; ogni oggetto e ogni lista, anche vuoti, sono sì. |
| **un testo** | Un testo resta com'è; un numero o un booleano diventa il suo testo (`21.5`, `true`); `null` diventa un testo vuoto; un oggetto o una lista diventano JSON su una riga (`{"a":1}`). |

### L'Exception

Ogni blocco (tranne le porte di schema e i disegni) ha l'uscita **Exception**. Quando un blocco non riesce a fare il suo lavoro, lì esce un oggetto:

```
{"message": "Il campo «sconto» non esiste", "block": "get1", "type": "core.get", "schema": "main", "at": 1794405901003}
```

`message` è il messaggio, `block` l'id del blocco, `type` il suo tipo (dal motore 1.3.0), `schema` lo schema, `at` il momento in millisecondi. Nello schema la porta **Exception** è rossa; è nascosta di serie (tranne in [Throw](./core.throw.it.md)) e si mostra con l'occhio nelle Proprietà. Se l'Exception non è collegata, l'oggetto va al [Catch globale (onerror)](./core.onError.it.md) dello schema (o del programma), se c'è; altrimenti la console principale scrive una riga rossa con il nome del blocco e il messaggio, per esempio `Get proprietà (obj.campo): Il campo «sconto» non esiste`. Per gestire le eccezioni ci sono i blocchi della categoria **Eccezioni**: [Catch (cattura)](./core.catch.it.md), [Throw](./core.throw.it.md), [Dati di Exception](./core.errorInfo.it.md) e [Catch globale](./core.onError.it.md).

### Le porte aggiunte

Alcuni blocchi permettono di aggiungere porte nelle **Proprietà** (mai sul blocco). I nomi delle porte nuove dipendono dal blocco:

| Nomi | Blocchi | Si rinominano? |
|---|---|---|
| lettere: **c**, **d**, **e**… (o **a**, **b**… se il blocco non ne ha) | AND, OR, XOR, Somma (+), Moltiplicazione (×), Min · Max · Avg, Concat testo, Merge (unisci flussi), Attendi tutti (join) | no |
| numeri: **1**, **2**, **3**… (in Scegli per indice partono da **2**: vedi la sua pagina) | Lista [ ], Instrada per indice (DEMUX), Sequenza (then), Scegli per indice (MUX) | no |
| un nome tuo (nasce come **campo 1**, **segnaposto 1**, **caso 1**, **ingresso 1**…) | Oggetto { }, Destruttura oggetto, Template (formatta), Switch · Case, Print (console.log) | sì, fino a 60 caratteri |

Un blocco può avere al massimo il numero di porte aggiunte che dice la sua pagina, e comunque non più del limite **Porte aggiunte per blocco** del motore (32 di serie).

### Il tempo e la partenza

- I blocchi All'avvio (main), Valore (se **invia** non è collegato) e Intervallo (setInterval) (con **Parte da solo**) partono quando parte il programma. All'avvio (main) e i blocchi Valore mandano **prima** che arrivino i **valori iniziali** degli ingressi: vedi [All'avvio (main)](./core.onStart.it.md).
- I tempi di Intervallo (setInterval), Ritardo (setTimeout), Debounce e Throttle contano dal computer su cui gira lilOS. Quando il programma si ferma, i valori che stavano aspettando vanno persi.
- Tutti i blocchi hanno un **tempo massimo** per fare il loro lavoro (30 secondi di serie): conta per [Input (readline)](./core.consoleRead.it.md), che aspetta una persona. Le attese di Ritardo (setTimeout) e Debounce invece non contano: il blocco ha già finito, è il valore che aspetta.
- Un programma che fa più di 10000 esecuzioni di blocchi in 10 secondi (di serie) viene fermato, perché sembra un ciclo senza fine. Vedi [Limiti](../../../../developer/reference/engine/limits.it.md).

## Esempi

### 1. Indovina il numero

Uno schema solo, che gioca in console.

```
[All'avvio (main)] impulso ──▶ chiedi [Input (readline): "Indovina un numero da 1 a 10", numero] valore    ──▶ a [Confronto (== ≠ < >): a = b]
                                                                                     annullato ──▶ invia [Valore Stringa: "Alla prossima!"] valore ──▶ valore [Print (console.log)]

[Confronto (== ≠ < >)] se vero  ──▶ invia [Valore Stringa: "Bravo, era 7!"]       valore ──▶ valore [Print (console.log): informazione]
[Confronto (== ≠ < >)] se falso ──▶ invia [Valore Stringa: "No, riprova"]         valore ──▶ valore [Print (console.log): avviso]
[Confronto (== ≠ < >)] se falso ──▶ chiedi [Input (readline)]
```

Impostazioni:

- [Confronto (== ≠ < >)](./core.compare.it.md): operazione **a = b**; su **b** il valore iniziale 7 e **lo avvia** tolto.
- I tre blocchi [Valore Stringa](./core.valueText.it.md): con **invia** collegato (in Proprietà mostralo con l'occhio); così mandano solo quando arriva l'impulso.
- [Input (readline)](./core.consoleRead.it.md): **Tempo massimo** 25 secondi.

Una partita:

| Nella console | Cosa succede |
|---|---|
| domanda «Indovina un numero da 1 a 10» | |
| scrivi `3` | «No, riprova» (avviso) e la domanda torna |
| scrivi `sette` | «Serve un numero. Riprova.» e la domanda torna |
| scrivi `7` | «Bravo, era 7!» e il gioco finisce |
| oppure non scrivi niente per 25 secondi | «Alla prossima!» |

Il collegamento da **se falso** a **chiedi** torna indietro: è un ciclo, ma ogni giro aspetta la risposta di una persona, quindi non corre. Il Tempo massimo di 25 secondi evita l'errore del tempo massimo di un blocco (30 secondi).

### 2. Un registro dei giri con una finestra

Un progetto con una finestra **main** che ha un [Pulsante](../ui/ui.button.it.md) **Azzera**; l'oggetto del pulsante sta nello schema.

```
[Intervallo (setInterval): 10 s] impulso ──▶ più [Incrementa (++)] conteggio ──▶ giri  [Oggetto { }] oggetto ──▶ valore [Print (console.log)]
                                         conteggio ──▶ leggi [Now (data e ora)] ISO ──▶ quando
[Pulsante: Azzera] premuto ──▶ azzera [Incrementa (++)]
```

Impostazioni:

- [Oggetto { }](./core.compose.it.md): due ingressi aggiunti, rinominati **quando** e **giri**; su **giri** togli **lo avvia**. Il conteggio arriva a **giri** e resta lì; poco dopo arriva l'ora su **quando**, che fa uscire l'oggetto completo.
- [Print (console.log)](./core.consoleWrite.it.md): **Formato** testo.

Ogni 10 secondi la console scrive una riga come:

```
{"quando":"2026-11-11T14:05:10.004Z","giri":1}
{"quando":"2026-11-11T14:05:20.006Z","giri":2}
```

Un clic su **Azzera** riporta il blocco [Incrementa (++)](./core.increment.it.md) a 0 e manda 0 su **conteggio**: esce subito una riga con `"giri":0`, e il giro dopo riparte da 1.

### 3. Due schemi che si parlano

Un progetto con due schemi, **interfaccia** e **testi**, e una finestra con un [Campo di testo](../ui/ui.text.it.md) **cerca** e un [Valore](../ui/ui.value.it.md) **anteprima**. Gli oggetti delle due componenti stanno nello schema **interfaccia**.

Schema **interfaccia**:

```
[Campo di testo: cerca] testo ──▶ valore [Debounce: 0,5 s] valore ──▶ valore [Return (uscita di schema): domanda, testo]
[Parametro (ingresso di schema): risposta, testo] valore ──▶ valore [Valore: anteprima]
```

Schema **testi**:

```
[Parametro (ingresso di schema): domanda, testo] valore ──▶ testo [Maiuscolo (toUpperCase)] risultato ──▶ valore [Return (uscita di schema): risposta, testo]
```

Nella **Mappa** collega **interfaccia › domanda** a **testi › domanda** e **testi › risposta** a **interfaccia › risposta**.

Mentre l'utente scrive «ciao mondo», il campo manda un valore a ogni tasto; l'[Debounce](./core.debounce.it.md) aspetta che si fermi per mezzo secondo e manda solo `ciao mondo`; lo schema **testi** lo trasforma e la finestra mostra `CIAO MONDO`.

### 4. Gli errori raccolti in una console

Aggiungi nel progetto una console **Errori**. In ogni schema, collega le uscite **Exception** dei blocchi che possono sbagliare a un solo blocco:

```
[Get proprietà (obj.campo): prezzo] Exception ──▶ oggetto [Get proprietà (obj.campo): message] valore ──▶ valore [Print (console.log): Errori, errore]
[Divisione (÷ %)]               Exception ──▶ oggetto
```

Quando un oggetto senza prezzo arriva a [Get proprietà (obj.campo)](./core.get.it.md), la console **Errori** scrive in rosso `Il campo «prezzo» non esiste`; con un divisore 0, `Divisione per zero`. Nei programmi attivi le righe di livello errore finiscono anche nel registro del progetto (di serie).

## Limiti noti

- [Input (readline)](./core.consoleRead.it.md) che aspetta una risposta più del **tempo massimo di un blocco** (30 secondi di serie) dà un'eccezione e la risposta data dopo va persa: imposta un **Tempo massimo** più breve.
- Il **Valore predefinito** di Input (readline) vale solo con le console nascoste; non riempie una risposta vuota e non sostituisce l'annullamento per tempo scaduto.
- [All'avvio (main)](./core.onStart.it.md) e i blocchi Valore (per esempio [Valore Numero](./core.valueNumber.it.md)) mandano prima dei valori iniziali degli ingressi.
- [Now (data e ora)](./core.now.it.md) usa l'ora del computer su cui gira lilOS, non quella del tuo browser.
- Due blocchi [Parametro (ingresso di schema)](./core.schemaIn.it.md) con lo stesso nome nello stesso schema: riceve solo uno dei due.
- Il **Tipo** delle porte di schema non viene controllato mentre il programma gira.
- Gli ingressi **abilitato** e **visibile** delle componenti reagiscono solo al valore no vero e proprio, non al testo `"no"`.
- [Get proprietà (obj.campo)](./core.get.it.md) e [Destruttura oggetto](./core.decompose.it.md) non sanno leggere un nome di campo che contiene un punto.

## Vedi anche

- [Panoramica dell'IDE](../../ide/index.it.md)
- [Come funziona un blocco](../../ide/blocks.it.md), [I collegamenti](../../ide/links.it.md), [Le console](../../ide/consoles.it.md)
- [Il motore](../../../../developer/reference/engine/index.it.md) e i suoi [Limiti](../../../../developer/reference/engine/limits.it.md)
