# Debugger

`debugger` · richiede il motore di Logic Studio 3.1.0 o successivo ([logicstudio-engine](../../../../developer/reference/engine/index.it.md))

Il **debugger** di Logic Studio: **osserva** i blocchi mentre il programma gira (i loro dati, eventi e azioni, da chi arrivano e a chi vanno), **mette in pausa** il programma e lo fa andare avanti **un evento alla volta**, ferma il programma sui **punti di interruzione** e fa agire le regole del **Trigger** su qualsiasi evento. Si usa in **Prova** e nei **test**, mai nei programmi attivi.

## Indice

- [Come si installa](#come-si-installa)
- [Solo in Prova e nei test](#solo-in-prova-e-nei-test)
- [Osservare i blocchi](#osservare-i-blocchi)
- [Il pannello Debugger](#il-pannello-debugger)
  - [Eventi](#eventi)
  - [Stato](#stato)
  - [Interruzioni](#interruzioni)
  - [Trigger](#trigger)
- [Pausa e Passo](#pausa-e-passo)
- [I punti di interruzione](#i-punti-di-interruzione)
  - [Dove si mettono](#dove-si-mettono)
  - [Il segno sulle porte](#il-segno-sulle-porte)
  - [La condizione](#la-condizione)
  - [Quante volte](#quante-volte)
  - [Le eccezioni](#le-eccezioni)
- [Il Trigger](#il-trigger)
  - [Le protezioni](#le-protezioni)
- [Nei test](#nei-test)
- [Quando la prova finisce](#quando-la-prova-finisce)
- [Dove si tiene](#dove-si-tiene)
- [Tasti](#tasti)
- [Vedi anche](#vedi-anche)

## Come si installa

Il debugger **arriva già installato per tutti**: lo porta il motore e lo installa una volta. Un amministratore può toglierlo dal **Marketplace**; dopo non viene rimesso. Se manca il motore, o è più vecchio della 3.1.0, il Marketplace lo dice.

Appena è installato compaiono la scheda **Debug** del Ribbon, il pannello **Debugger** e le voci nei menu dei blocchi. Quando lo togli, sparisce tutto.

## Solo in Prova e nei test

Il debugger lavora solo con i programmi che parte l'**IDE** e che l'IDE guarda: **Prova** e i **test** (**Esegui test**). Non lavora mai con un programma **attivo**, con un'app o con la riga di comando: **Attiva** non legge mai le sue impostazioni.

## Osservare i blocchi

Un blocco **osservato** manda i suoi eventi al pannello **Debugger**. Per osservare:

- **tasto destro su un blocco → Osserva nel Debugger** (di nuovo: **Non osservare più nel Debugger**);
- la scheda **Debug** del Ribbon, gruppo **Blocchi**: **Osserva** i blocchi selezionati, **Non osservare** (senza selezione: tutti), **Osserva tutto lo schema**;
- **tasto destro su un gruppo → Osserva il gruppo nel Debugger**: osserva tutti i suoi blocchi;
- **tasto destro sul foglio → Osserva tutto lo schema**.

Osservare **tutto lo schema** chiede conferma: un programma molto attivo manda molti eventi, e il pannello ne mostra al massimo **2.000 al secondo** (i punti di interruzione e le regole li vedono comunque tutti). Si osservano al massimo **500 blocchi**.

Un blocco osservato ha un **bordo arancione** nello schema. Nella scheda **Eventi** i blocchi osservati sono **chip** in cima al pannello: un clic sul nome filtra gli eventi di quel blocco (di nuovo: tutti), la **×** smette di osservarlo.

Quello che osservi resta nel progetto (vedi [Dove si tiene](#dove-si-tiene)). Si può cambiare anche mentre il programma gira: il nuovo elenco arriva subito al programma.

## Il pannello Debugger

Il pannello **Debugger** sta in basso, accanto alle altre schede (si apre con **Pannello Debugger** nel Ribbon, o osservando un blocco). In alto ha quattro schede e i pulsanti **Pausa** / **Continua**, **Passo**, **Pulisci** ed **Esporta**. Un pallino sulla scheda dice che il debugger osserva qualcosa; diventa giallo quando il programma è in pausa. Il blocco che ha fermato il programma ha un alone giallo nello schema. La barra di stato dice «Debugger: 3 blocchi · 120 eventi».

### Eventi

Una tabella con una riga per evento, dal più vecchio al più nuovo:

| Colonna | Cosa dice |
|---|---|
| **Tempo** | Il tempo del programma (mm:ss.mmm), dall'avvio; il tempo in pausa non conta |
| **Evento** | Cosa è successo: **entrato** (un valore a un ingresso), **uscito** (un valore da un'uscita), **inizio** e **fine** di un'esecuzione, **eccezione**, **azione UI** (l'utente agisce su un componente), **alla UI** (un valore per un componente), **trigger** (è scattata una regola), **programma** (pausa, ripresa, passo) |
| **Blocco** | Il blocco |
| **Porta** | L'ingresso o l'uscita (per **inizio**: l'ingresso che lo ha avviato) |
| **Valore** | Il valore; per **fine**, quanto è durata l'esecuzione (e **fallita** se è andata in errore) |
| **Da** | Da chi arriva: un blocco e la sua porta, **l'IDE**, un **valore di partenza**, un componente di una finestra |
| **Per** | A chi va: i blocchi e le porte collegati, **la fine del programma (Esci)**, o **—** se non c'è nessun collegamento |

Sopra la tabella:

- il filtro **Tipo di evento** (valori entrati, usciti, inizi e fini di esecuzione, eccezioni, eventi della UI, regole scattate, il programma);
- il campo **Filtra…**: cerca nel blocco, nella porta, nel valore, nel nome della regola, in Da e in Per;
- i chip dei blocchi osservati.

Un **clic su una riga** seleziona il blocco nello schema e mostra il **valore intero** accanto alla tabella (un oggetto come albero JSON; **×** chiude). Il pannello tiene gli ultimi **10.000 eventi** (i più vecchi si tolgono e il pannello lo dice) e ne disegna al massimo 600, i più nuovi che passano i filtri. Un valore lungo si taglia a **2 KB**, con **[...]** alla fine, come nelle console. Un evento causato da un punto di interruzione ha un **●**.

**Pulisci** svuota la tabella. **Esporta** salva gli eventi in **JSON** (`lilos-lsdebug-events/1`) o in **CSV** (per un foglio di calcolo) nella cartella `debug/` del progetto (per uno schema da solo, accanto allo schema); l'IDE dice dove li ha messi, e nella versione per computer propone anche **Salva sul computer**.

### Stato

Una scheda per ogni blocco osservato, aggiornata ogni secondo mentre il programma gira (e con **Aggiorna**):

- gli **Ingressi** e le **Uscite**: gli ultimi valori;
- le **Impostazioni cambiate dagli ingressi** (`$`): quelle che i collegamenti hanno cambiato rispetto a quelle salvate;
- i **timer** attivi e i **valori in attesa** nella coda del blocco;
- i **conteggi**: eventi, esecuzioni, durata **media** e esecuzione **più lenta**;
- se il blocco è in errore, o gira nel **thread** di un gruppo.

La **memoria** del blocco (**sola lettura**) si vede **solo mentre il programma è in pausa**. Quando il programma è in pausa a un punto di interruzione, in cima c'è l'evento che l'ha fermato, con il suo valore e da chi arriva.

### Interruzioni

L'elenco dei punti di interruzione: ognuno si accende e si spegne con la sua casella, si cambia con la matita e si toglie con il cestino; un clic sul nome porta al blocco. In cima: **Pausa a ogni eccezione non gestita**, **Disattiva tutti** / **Attiva tutti**, **Nuovo punto di interruzione**.

### Trigger

L'elenco delle regole, con quante volte è scattata ciascuna in questa esecuzione. Vedi [Il Trigger](#il-trigger).

## Pausa e Passo

- **Pausa** (**F6**): mette in pausa il programma. Con il programma in pausa il pulsante diventa **Continua** (di nuovo **F6**). I pulsanti sono nel pannello e nella scheda **Debug** del Ribbon, gruppo **Esecuzione**.
- **Passo** (**F7**), solo in pausa: lascia succedere **il prossimo evento** (un valore preso da un blocco, o un timer) e rimette in pausa.

La barra di stato dice **In pausa** (o **In pausa a un punto di interruzione**) con il tempo.

**Cosa ferma la pausa.** Tutto il programma: nessun blocco prende un valore né gira, i timer e i cicli aspettano, i gruppi che girano in un **thread** a parte si fermano anch'essi, e **il tempo del programma sta fermo**. I valori mandati intanto aspettano nelle code dei blocchi. Il tempo passato in pausa **non conta** nei 5 minuti di una prova (né nel tempo massimo di un test).

Un programma in pausa che **nessuno guarda** (per esempio hai chiuso l'IDE) **si ferma da solo dopo 15 secondi**: nessuno potrebbe farlo ripartire.

## I punti di interruzione

Un punto di interruzione mette in pausa il programma quando succede qualcosa. Se il programma è in pausa, vedi nel pannello l'evento che lo ha fermato.

### Dove si mettono

- **Tasto destro su un blocco → Punto di interruzione**, con un sottomenu:
  - **Quando arriva un valore a…**: un suo ingresso;
  - **Quando esce un valore da…**: una sua uscita;
  - **Il blocco inizia un'esecuzione**, **Il blocco finisce un'esecuzione**, **Il blocco lancia un'eccezione**;
  - su un **oggetto di una componente UI**: anche **L'utente agisce sul componente** e **Arriva un valore al componente**;
  - **Punto di interruzione con condizione…**: apre il modulo completo.
  Una voce con un **●** davanti c'è già: sceglila di nuovo per toglierla.
- **F9** su un **collegamento selezionato**: un punto di interruzione sull'**ingresso** a cui arriva. Su **un blocco selezionato**: apre lo stesso sottomenu.
- La scheda **Interruzioni** del pannello, **Nuovo punto di interruzione**; oppure **Punto di interruzione** nella scheda **Debug** del Ribbon.

### Il segno sulle porte

Un punto di interruzione su un ingresso o un'uscita mostra un **segno rosso** accanto alla porta:

| Segno | Significato |
|---|---|
| **Punto pieno** | Mette in pausa ogni volta |
| **Anello** | Ha una condizione, o scatta solo ogni tanto |
| **Rombo** | Solo segna: non mette in pausa |
| **Sbiadito** | Spento |

Un clic sul segno apre un piccolo menu: **Modifica** (il modulo), **Disattiva** / **Attiva**, **Togli**. I punti di interruzione sull'inizio, sulla fine e sull'eccezione di un blocco si vedono con un pallino rosso all'angolo del blocco.

### La condizione

Nel modulo, **Se**:

| Condizione | Quando scatta |
|---|---|
| **sempre** | Ogni volta che succede |
| **il valore…** | Il valore è **=** (uguale), **≠** (diverso), **<**, **≤**, **>**, **≥** di quello che scrivi, **contiene** quello che scrivi (un testo, un elemento di una lista, una chiave di un oggetto), **vuoto**, oppure **cambia** (è diverso dal valore di prima) |
| **espressione Logic Script** | Un'espressione che dà vero o falso, con `value` (il valore), `count` (quante volte è successo), `block`, `port` e `previous` (il valore di prima). Per esempio `value > 30 and count > 3` |

Quello che scrivi come valore è JSON se si legge come JSON (un numero, `true`, `"testo"`, `[1, 2]`), altrimenti un testo. Un'espressione che non va dà un errore nei **Problemi**.

### Quante volte

**Scatta**: **ogni volta**, **solo la prima volta**, o **una volta ogni N** volte che la condizione è vera.

**Non mettere in pausa: segna solo l'evento nel pannello**: il programma va avanti e l'evento resta nella tabella, con il ●.

### Le eccezioni

**Pausa a ogni eccezione non gestita** (scheda **Interruzioni**, o la scheda **Debug** del Ribbon) mette in pausa il programma ogni volta che un'eccezione esce da un blocco e **nessun collegamento** la prende.

## Il Trigger

Una **regola** del Trigger fa qualcosa quando succede qualcosa, **senza fermare il programma** (a meno che tu non lo chieda). Si crea con **Nuova regola** (scheda **Trigger**, scheda **Debug** del Ribbon, o **Nuova regola su questo blocco…** nel menu di un blocco) e ha un nome, **Quando**, **Se** e **Allora**.

**Quando**: gli stessi eventi dei punti di interruzione, e in più tre del programma: **Il programma parte**, **Il programma finisce**, **Il programma va in pausa**. **Se** e **Scatta** sono come per i punti di interruzione.

**Allora**: fino a **5 azioni**, una dopo l'altra:

| Azione | Cosa fa |
|---|---|
| **Scrivi in una console** | Una riga in una console (**Principale** o un'altra), normale, informazione, avviso o errore |
| **Mostra una messagebox** | Una finestra di messaggio nell'IDE, una alla volta |
| **Metti in pausa** | Mette in pausa il programma |
| **Ferma il programma** | Ferma la prova o il test |
| **Manda un valore a un ingresso** | Un valore (come lo scriveresti nel modulo: JSON o testo) a un ingresso di un blocco |
| **Manda un impulso a un ingresso** | Un impulso a un ingresso |
| **Agisci su un componente** | Un valore a una porta di un componente di una finestra |

Nei testi (della console e della messagebox) si possono scrivere dei **segnaposto**, che diventano i valori dell'evento:

| Segnaposto | Valore |
|---|---|
| `{valore}` · `{value}` | Il valore |
| `{blocco}` · `{block}` | Il blocco |
| `{porta}` · `{port}` | La porta |
| `{da}` · `{from}` | Da chi arriva |
| `{per}` · `{to}` | A chi va |
| `{tempo}` · `{time}` | Il tempo del programma (mm:ss.mmm) |
| `{conteggio}` · `{count}` | Quante volte è scattata la regola |

Per esempio: `Picco {valore} alle {tempo}`.

Se una regola ha una **messagebox** insieme a **Metti in pausa**, la finestra ha i pulsanti **Ferma** e **Continua**.

### Le protezioni

Una regola può far scattare se stessa (un valore a un ingresso che la fa scattare di nuovo). Per questo il debugger **spegne una regola** che scatta **più di 100 volte in un secondo**, o **10 volte di fila a meno di 5 millisecondi** una dall'altra. Lo dice nei **Problemi** («La regola … è stata spenta») e la regola resta spenta fino alla fine di quella prova.

Le regole girano **nel motore, accanto al programma**: scattano anche se l'IDE è lento, e non perdono eventi.

## Nei test

Nei test il debugger funziona come in Prova, con una **pausa sola**: il **Pannello del test** e il debugger mettono in pausa lo stesso programma, quindi **Pausa** in uno si vede nell'altro. **Passo** del debugger è un evento; **Passo** del Pannello del test è un passo del test.

I valori mandati dalle regole del Trigger finiscono nel **report** del test come passi **debugger**, così il report dice anche quello che il debugger ha fatto.

## Quando la prova finisce

Quando il programma finisce, gli eventi restano nel pannello (si possono ancora filtrare ed esportare) e i valori restano sugli schemi in **Fermato**. **Azzera** (F5) toglie tutto, **gli eventi del Debugger compresi**. Vedi [Prova e programmi attivi](../../ide/run.it.md).

## Dove si tiene

Quello che osservi, i punti di interruzione, **Pausa a ogni eccezione non gestita** e le regole stanno in un file del progetto:

- in un progetto: `debug/debug.lsdebug`;
- per uno schema da solo: `<schema>.lsdebug`, accanto allo schema.

Il formato è `lilos-lsdebug/1` (JSON). **Attiva** e le app non lo leggono mai: il programma attivo parte senza debugger. Se il file non si legge, il debugger parte vuoto e lo dice nei **Problemi**. Aprire un file `.lsdebug` apre la scheda **Interruzioni** del pannello.

## Tasti

| Tasti | Cosa fanno |
|---|---|
| **F6** | **Pausa** / **Continua** |
| **F7** | **Passo** (in pausa) |
| **F9** | **Punto di interruzione** sul collegamento o sul blocco selezionato |

Si cambiano come tutti i tasti dei pulsanti: vedi [Scorciatoie da tastiera](../../ide/shortcuts.it.md).

## Vedi anche

- [Prova e programmi attivi](../../ide/run.it.md)
- [Test](../test/tests.it.md)
- [Come funziona un blocco](../../ide/blocks.it.md)
- [Plugin](../../ide/plugins.it.md), per chi scrive un plugin
