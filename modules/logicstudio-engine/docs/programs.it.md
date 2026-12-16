# I programmi

`logicstudio-engine` · [Logic Studio Engine](./index.it.md)

Un **programma** è un progetto (o uno schema da solo) che il motore sta facendo girare. Questa pagina racconta la sua vita: come parte, in che stato è, cosa scrive, come risponde alle domande, come si ferma e cosa succede quando il kernel riparte.

## Indice

- [I tipi](#i-tipi)
- [Dalla riga di comando](#dalla-riga-di-comando)
- [La pausa](#la-pausa)
- [Come parte](#come-parte)
- [Gli stati](#gli-stati)
- [Perché un programma si ferma da solo](#perché-un-programma-si-ferma-da-solo)
- [Fermare e togliere](#fermare-e-togliere)
  - [Sostituire un programma attivo](#sostituire-un-programma-attivo)
- [Quando il kernel riparte](#quando-il-kernel-riparte)
- [Le console](#le-console)
  - [Le righe](#le-righe)
  - [Le domande](#le-domande)
  - [Le console fuori dall'IDE](#le-console-fuori-dallide)
  - [Una domanda quando non guardi](#una-domanda-quando-non-guardi)
- [Il registro](#il-registro)
- [I valori delle componenti](#i-valori-delle-componenti)
- [I valori sulle porte](#i-valori-sulle-porte)
- [Esempi](#esempi)
  - [1. Una prova che si ferma da sola](#1-una-prova-che-si-ferma-da-sola)
  - [2. Un ciclo di collegamenti](#2-un-ciclo-di-collegamenti)
  - [3. Una domanda a un programma attivo](#3-una-domanda-a-un-programma-attivo)
  - [4. Un programma attivo dopo un riavvio](#4-un-programma-attivo-dopo-un-riavvio)
- [Vedi anche](#vedi-anche)

## I tipi

| Tipo | Nelle Impostazioni | Da dove parte | Si salva? |
|---|---|---|---|
| Prova | **Prova** | **Prova** o **F5** nell'IDE | No |
| Programma attivo | **Attivo** | **Attiva** nell'IDE, o `lilos logic run --active` | Sì: riparte con il kernel |
| App | **App (non installata)** | Il file `.lsapp` di un'app fatta con **Crea app** | No |
| Riga di comando | **Riga di comando** | `lilos logic run` in un terminale (dal motore 1.6.0) | No |
| Test | **Test** | **Esegui test** o **Ctrl+F5** nell'IDE (dal motore 2.1.0), o `lilos logic test` (dal motore 2.2.0) | No: il report lo salva l'IDE, o il comando |

Un programma dalla riga di comando conta come un programma attivo per le quote e dura finché il comando lo aspetta: se il comando sparisce (il terminale chiuso, il computer spento) e per **un minuto** nessuno chiede del programma, il motore lo ferma.

## Dalla riga di comando

Il comando `lilos` (modulo del kernel `terminal-cli`, dalla 1.2.0: il comando `logic` lo registra il motore stesso) fa girare un programma da un terminale del computer, come uno script:

```
lilos logic run [-q] [--active] [--name NOME] FILE [ARGOMENTI…]
lilos logic test [-q] [--test NOME] [--scenario S] [--config C] [--report FILE] [--junit FILE] [--no-report] PROGETTO|TEST
lilos logic list [--all]
lilos logic stop ID
```

- **FILE** è un progetto (`.lsproj`), uno schema da solo (`.lsch`) o un'app fatta con **Crea app** (`.lsapp`), nei file di lilOS (relativo alla home, o alla cartella data con `--cwd`). Il comando legge il progetto, i suoi schemi e le sue finestre così come sono salvati.
- Tutto quello che viene dopo FILE sono gli **argomenti** del programma, passati così come sono: li leggono i blocchi [Argomenti (argv)](../../../user/reference/blocks/core/core.args.it.md) e [Opzione (-x · --nome)](../../../user/reference/blocks/core/core.option.it.md). Le opzioni di `logic run` (`-q`, `--active`, `--name`) vanno **prima** di FILE.
- Il comando **aspetta** il programma: le righe delle console arrivano nel terminale (avvisi ed errori sull'uscita degli errori; le console diverse dalla principale con il loro nome tra parentesi quadre), le domande dei blocchi [Input (readline)](../../../user/reference/blocks/core/core.consoleRead.it.md) si fanno lì e si risponde con la tastiera (o da una pipe), **Ctrl+C** ferma il programma.
- Quando un blocco [Exit](../../../user/reference/blocks/core/core.exit.it.md) chiude il programma, un **intero da 0 a 255** diventa il codice di uscita del comando; `true` e `null` danno 0, `false` 1; un testo viene scritto così com'è, ogni altro valore in JSON, e il codice è 0 (`-q`: non scrive niente). Un programma che va in errore dà 1 (il messaggio sull'uscita degli errori); uno fermato da un'altra parte (dalla Home, da un amministratore, perché è scaduto) dà 1 con «il programma è stato fermato».
- `--active` fa un **programma attivo** con quegli argomenti: parte, il comando scrive il suo id e torna subito; gli argomenti restano anche quando il programma riparte con il kernel.
- Un programma senza un blocco Exit gira finché non lo fermi (Ctrl+C).
- Gli argomenti sono al massimo 256, di al massimo 4096 caratteri ciascuno e 64 KB in tutto; il valore restituito al massimo 64 KB in JSON (oltre, viene tagliato e restituito come testo).

`logic test` (dal motore 2.2.0) fa girare i [test](../../../user/reference/blocks/test/tests.it.md) di un progetto (`.lsproj`: tutti quelli della sua cartella `test/`, o quello di `--test`) o un test solo (`.lstest`), con i dati di `test/dati/` e le finestre di `test/ui/`. Scrive l'esito di ogni scenario, salva il report in `test/report/` come l'IDE (non con `--no-report`), con `--report FILE` anche in FILE e con `--junit FILE` in JUnit XML per l'integrazione continua; `--scenario` e `--config` scelgono uno scenario e una configurazione (id o nome). Codice di uscita: 0 se ogni test è passato, 1 altrimenti, 2 per un uso sbagliato. Vedi [Test → Dalla riga di comando](../../../user/reference/blocks/test/tests.it.md).

Per esempio, con uno schema che legge `--name` e chiude con il valore di `--code`:

```
$ lilos logic run prove/ciao.lsch --name Eugenio --code=7
Ciao Eugenio
$ echo $?
7
```

Per chi usa l'API: `POST /programs` accetta `args` (una lista di testi) e `kind: 'cli'`; ogni programma ha `args` e `result` (`{ value, at }` quando un blocco l'ha chiuso, altrimenti `null`); `GET /programs/:id` tiene vivo un programma `cli`.

Un **test** (tipo `suite`, vedi [Test](../../../user/reference/blocks/test/tests.it.md)) conta come una prova per le quote e dura al massimo 30 minuti (`suiteMinutes`, un'impostazione del modulo Test, vedi [Limiti](./limits.it.md)); dal motore 3.0.0 il tipo `suite` è del modulo Test, un plugin (vedi [Plugin nel motore](./plugins.it.md)). Fa girare la versione di test degli schemi (con i blocchi `testOnly`) uno scenario dopo l'altro, ognuno in un programma da zero con il tempo e il seme del test, poi le righe della tabella dei casi; un test isolato con un blocco reale che tocca il mondo non parte, e l'errore elenca i blocchi. Per l'API: `POST /programs` con `kind: 'suite'` accetta anche `test` (il `.lstest`), `data` (`{ 'dati/x.csv': testo }`), `scenario` (un solo scenario) e, dal motore 2.2.0, `config` (l'id di una configurazione del test: i suoi blocchi veri girano davvero; senza allarmi di sicurezza e stato sicuro è `invalid`); con `watch` il programma parte solo quando qualcuno lo guarda (motore 2.2.1: così chi lo guarda ne vede ogni evento, dal primo) e manda gli eventi del test (`start`, `scenario`, `step`, `check`, `case`, `time` e, dal motore 2.2.0, `next`, `paused`, `speed`, `alarm`); `GET /programs/:id/report` dà il report (`lilos-lsrep/1`) quando il test è finito, prima 404. Dal motore 2.2.0 `POST /programs/:id/test` guida il test a mano (il pannello del test): `{ op: 'pause' | 'resume' | 'step' | 'speed' | 'set' | 'fault' | 'force' | 'unforce', … }` → `{ ok, message }`.

Un test si ferma, con la sua Pulizia e il suo **stato sicuro** (vedi [Test → Sicurezza](../../../user/reference/blocks/test/tests.it.md)), anche quando: lo fermi (**Ferma**, `lilos logic stop`, la Home), l'IDE si chiude, per 15 secondi nessuno guarda il test avviato con `watch` (la pagina dell'IDE sparita, o mai arrivata), il motore si ferma (fino a 3 secondi per i test in corso prima di chiudere i worker).

## La pausa

Un programma che l'IDE guarda (una prova, un test) può essere messo **in pausa** (motore 3.1.0, D117): il [Debugger](../../../user/reference/blocks/debugger/index.it.md) lo comanda con le operazioni `debugPause`, `debugResume` e `debugStep` di `POST /programs/:id/control` (il Pannello di un test con le sue `pause`, `resume`, `step`: la pausa è una sola). In pausa nessun blocco prende un valore né gira, i timer e i cicli aspettano, i gruppi in un thread a parte si fermano e il tempo del programma sta fermo. Il canale live manda `paused` con `{ paused, reason }`, e il programma ha `paused: true`.

- **Il tempo in pausa non conta** nella durata massima: né in `testMinutes` di una prova, né in `maxMinutes` di un tipo di plugin.
- Un programma in pausa che **nessuno guarda** si ferma da solo dopo **15 secondi**, come un test avviato con `watch` che nessuno guarda: nessuno potrebbe farlo ripartire.
- Quando una prova finisce, il motore la ferma come sempre. Il **Fermato** (i valori che restano sugli schemi, **Azzera**) è dell'IDE: il motore non tiene niente.

## Come parte

Quando premi **Prova** o **Attiva**, l'IDE manda al motore i documenti del progetto: il file `.lsproj`, gli schemi `.lsch` e le finestre `.lsui`. Per una prova sono quelli che hai negli editor (anche non salvati); per un programma attivo sono quelli salvati.

Il motore fa questi passi, in ordine. Se uno non va, il programma non parte e l'IDE mostra il messaggio nella scheda **Problemi**.

1. **Le tue quote.** Controlla che tu abbia posto per un'altra prova o per un altro programma attivo, e che lilOS non abbia già troppi programmi attivi in tutto. Vedi [Limiti e quote](./limits.it.md).
2. **I documenti.** Ricontrolla tutto il progetto: che ogni blocco venga da un modulo installato, che ogni collegamento vada da un'uscita che esiste a un ingresso che esiste, che ogni oggetto di componente punti a una componente della sua finestra, che i limiti (blocchi, collegamenti, schemi, finestre…) siano rispettati. Il messaggio dice dove sta il problema, per esempio «Il blocco b3 (esempio.media) non c'è: manca il suo modulo» (al posto di b3 c'è l'etichetta che hai dato al blocco, o il suo id).
3. **Il salvataggio.** Un programma attivo viene salvato nel motore, con una copia del progetto. Al massimo 2 MB di progetto: oltre, «Progetto troppo grande per un programma attivo (al massimo 2 MB)».
4. **Il worker.** Se non hai ancora un worker (il thread dove girano i tuoi programmi), il motore lo apre. Qui conta la memoria di tutti: se non basta, il programma si ferma subito con il messaggio «Logic Studio usa già … MB: al massimo … MB per tutti».
5. **L'avvio dei blocchi.** Nel worker il programma parte così:
   - per ogni blocco che ha qualcosa da fare all'avvio, lo fa (per esempio il blocco [Valore Numero](../../../user/reference/blocks/core/core.valueNumber.it.md), se a **invia** non è collegato niente, manda il suo valore);
   - quello che i blocchi mandano in questa fase arriva solo quando tutti hanno fatto la loro partenza: un blocco non lavora mai prima della sua (un [Incrementa (++)](../../../user/reference/blocks/core/core.increment.it.md) collegato ad [All'avvio (main)](../../../user/reference/blocks/core/core.onStart.it.md) parte comunque da **Parte da**, dalla versione 1.13.1 del motore);
   - poi ogni ingresso che ha un **valore iniziale** lo riceve;
   - poi partono i blocchi che girano da soli in un ciclo.

   I blocchi che stanno in un **gruppo** restano fermi: partono quando la porta **Run** del gruppo riceve un impulso, e ripartono da capo a ogni impulso (fermati, memoria azzerata, i valori arrivati agli ingressi restano). Se a Run non è collegato niente non partono mai. Vedi [Gruppi](../../../user/reference/ide/groups.it.md).
6. **I thread dei gruppi.** Un gruppo con **Esegui in un thread a parte** (e qualcosa collegato a Run) gira in un thread suo, aperto dal tuo worker: i valori che attraversano il bordo del gruppo passano da un thread all'altro, e azioni, console, finestre e valori dal vivo passano dal tuo worker come per gli altri blocchi. Se hai già tutti i thread che puoi avere (vedi [Limiti e quote](./limits.it.md)), il gruppo gira nel thread del programma e la console principale lo dice.

Da qui in avanti il programma va avanti da solo: ogni valore che arriva a un ingresso fa lavorare il blocco, e le sue uscite vanno lungo i collegamenti. Vedi [Come funziona un blocco](../../../user/reference/ide/blocks.it.md).

## Gli stati

| Stato | Cosa vuol dire |
|---|---|
| **Si avvia** | Il motore lo sta facendo partire |
| **In esecuzione** | Gira |
| **Fermo** | Si è fermato: l'hai fermato tu (o un amministratore), è finito il tempo di una prova, un blocco [Exit](../../../user/reference/blocks/core/core.exit.it.md) l'ha chiuso, o la riga di comando che l'aveva avviato non c'è più |
| **Fermo per un errore** | Si è fermato da solo per un problema; il messaggio è sotto il nome |
| **Aspetta un modulo** | Un programma attivo che non può ripartire perché manca un modulo: riparte da solo quando il modulo torna |

Vedi i tuoi programmi in due posti:

- nella **Home** di Logic Studio, sezione **I miei programmi**, con **Apri la finestra**, **Apri il progetto**, **Ferma** e **Togli**;
- in **Logic Studio → Impostazioni → Il mio uso**, con **Ferma** e **Togli**.

## Perché un programma si ferma da solo

| Messaggio | Cosa è successo |
|---|---|
| Fine della prova: è durata il tempo massimo | Una prova è arrivata alla durata massima (5 minuti, di serie). Lo stato è **Fermo**, non un errore |
| Troppe esecuzioni: più di 10000 in 10 secondi (un ciclo di collegamenti?) | I blocchi hanno lavorato troppe volte: di solito un collegamento che torna indietro e fa girare i blocchi senza fine |
| Memoria finita: i programmi hanno usato più della tua quota di memoria | Il tuo worker ha finito la memoria. Si fermano **tutti** i tuoi programmi, non solo quello che l'ha consumata |
| Il motore si è fermato: … | Il tuo worker si è chiuso per un altro motivo. Anche qui si fermano tutti i tuoi programmi |
| Il motore non risponde | Il worker non ha risposto in tempo mentre caricava i blocchi |
| Logic Studio usa già … MB: al massimo … MB per tutti | Non c'era memoria per aprire il tuo worker |
| Blocco sconosciuto: … | Il worker non conosce un blocco del progetto (un modulo arrivato a metà) |
| Gruppo 1: memoria finita nel thread del gruppo | Il thread a parte di un gruppo ha finito la sua memoria (metà della tua quota) |
| Gruppo 1: il thread del gruppo si è fermato (…) | Il thread a parte di un gruppo si è chiuso per un altro motivo |

Quando un **programma attivo** si ferma per un errore, ricevi una notifica di lilOS con il nome del programma e il messaggio (se in quel momento hai una pagina di lilOS aperta).

Un errore dentro un blocco **non** ferma il programma: esce dall'uscita **Exception** di quel blocco e, se non è collegata, va nella console principale come una riga rossa. Per esempio «Somma (+): Serve un numero».

## Fermare e togliere

- **Ferma** ferma il programma. Il motore ferma i timer, annulla le domande in console, dà a ogni blocco 2 secondi per chiudere quello che stava facendo (per esempio una richiesta web in corso viene interrotta) e aspetta al massimo 3 secondi.
- Un programma attivo fermato **resta nell'elenco** come **Fermo** e **non riparte** quando riparte il kernel. Per farlo ripartire aprilo nell'IDE e premi **Attiva**.
- **Togli** lo toglie dall'elenco (e un programma attivo anche dai programmi salvati). Nella Home e nelle Impostazioni di Logic Studio **Togli** compare solo per i programmi che non sono in esecuzione.
- Le prove e le app fermate spariscono da sole dall'elenco dopo un minuto.

Un amministratore può fermare i programmi di tutti dal **Pannello di controllo → Logic Studio → In esecuzione**. Il motivo che resta è «Fermato da un amministratore».

### Sostituire un programma attivo

Se premi **Attiva** su un progetto che ha già un programma attivo (anche fermo), l'IDE chiede «… è già attivo». **Sostituisci** toglie il programma vecchio e fa partire quello nuovo, con il progetto com'è adesso. Il programma nuovo riparte da capo.

> Se il programma nuovo non può partire (per esempio per un problema nel progetto), quello vecchio è già stato tolto: correggi il problema e premi di nuovo **Attiva**.

## Quando il kernel riparte

Il motore salva i programmi attivi. Pochi secondi dopo che il kernel è ripartito (e ogni volta che arriva un modulo nuovo):

- i programmi attivi che erano **in esecuzione** ripartono, con lo stesso nome;
- quelli **fermi** (anche quelli fermati da un errore) restano fermi;
- quelli a cui manca un modulo vanno in **Aspetta un modulo**, con il messaggio del problema, e riprovano ogni volta che si presenta un modulo.

Le quote non si ricontrollano quando un programma riparte; i limiti (blocchi, collegamenti…) invece sì: se un amministratore li ha abbassati e il progetto non ci sta più, il programma resta in attesa con il messaggio del limite.

Un programma che riparte comincia da capo: quello che i blocchi ricordavano, le righe delle console e gli ultimi valori delle finestre sono persi.

Le prove e le app non si salvano: con il kernel finiscono.

## Le console

Ogni programma ha le sue console: la **principale** (c'è sempre) e quelle che hai aggiunto nelle **Opzioni del progetto → Console**. Le console stanno nel motore, non nell'IDE: per questo un programma attivo può scrivere e chiedere anche quando l'IDE è chiuso. Vedi [Le console](../../../user/reference/ide/consoles.it.md).

### Le righe

- I blocchi scrivono righe con un livello: normale, informazione, avviso, errore. La domanda di un blocco e la risposta che dai sono righe anche loro.
- Una riga è tagliata a 1000 caratteri.
- Ogni console tiene le ultime righe (da 100 a 2000, 1000 di serie, si sceglie nelle opzioni) e al massimo 400000 caratteri: le righe più vecchie vanno via.
- Una console accetta al massimo 50 righe al secondo (di serie). Le altre non si vedono; alla prima riga scritta in un secondo successivo compare prima un avviso: «… 37 righe non mostrate (troppe al secondo)».
- Una riga scritta in una console che non esiste più nel progetto va nella principale.

### Le domande

Il blocco [Input (readline)](../../../user/reference/blocks/core/core.consoleRead.it.md) fa una domanda e aspetta la risposta.

- In ogni console c'è **una domanda alla volta**: se due blocchi chiedono insieme nella stessa console, il secondo aspetta in fila che il primo abbia la risposta.
- La risposta si scrive nella console dell'IDE, o nella finestra della console che apre lilOS. Se la stessa console è aperta in due posti, vale la prima risposta che arriva.
- La risposta deve essere del tipo che il blocco chiede:

| Tipo | Cosa va bene | Se non va bene |
|---|---|---|
| testo | Qualsiasi testo (al massimo 4000 caratteri) | — |
| numero | `12`, `-3`, `2,5`, `2.5`, `1e3` | «Serve un numero. Riprova.» |
| booleano | sì, si, s, yes, y, true, 1, vero, on · no, n, false, 0, falso, off (maiuscole o minuscole) | «Serve sì o no. Riprova.» |
| tasto | Il primo carattere di quello che scrivi | «Serve un tasto. Riprova.» |

- Se la risposta non va bene, la domanda si ripete. Se nel blocco hai tolto **Richiedi se il dato non va bene**, il blocco manda invece **annullato**.
- **Esc** annulla la domanda: il blocco manda **annullato**.
- Se il blocco ha un **Tempo massimo** e nessuno risponde in tempo, manda **annullato**.
- Quando il programma si ferma, le domande in attesa sono annullate.
- Una risposta nascosta (per le password) compare nella console come pallini.

> **Il tempo massimo di un blocco vale anche per le domande.** Oggi il motore interrompe un blocco che lavora più di 30 secondi (di serie, vedi [Limiti e quote](./limits.it.md)), e un blocco che aspetta una risposta conta come un blocco che lavora. Dopo 30 secondi senza risposta, **Leggi da console** manda su **Exception** «Input (readline) ha impiegato più di 30 s». La domanda resta nella console, ma la risposta che dai dopo non arriva più al blocco, e finché non rispondi il blocco ignora le nuove richieste **chiedi**. Se ti serve più tempo, un amministratore può alzare il limite.

### Le console fuori dall'IDE

Quando il programma gira senza l'IDE (un programma attivo con le sue finestre aperte, o un'app), le console si comportano come dice l'opzione **Fuori dall'IDE** del progetto:

| Scelta | Cosa succede |
|---|---|
| Mostrale tutte | Ogni console si apre in una finestra quando si apre la prima finestra del progetto |
| Solo quando chiedono un dato (di serie) | Una console si apre quando un blocco fa una domanda e si chiude dopo la risposta (se non hai tolto la spunta) |
| Non mostrarle | Le console non si vedono. Una domanda riceve subito il valore predefinito del blocco, o è annullata se non ce l'ha |
| Tutte nella console principale | Una finestra sola con le righe di tutte le console |

Nella **prova** le console sono sempre in basso nell'IDE, qualunque sia la scelta: anche con **Non mostrarle** le domande aspettano la tua risposta.

### Una domanda quando non guardi

Se un programma che non è una prova fa una domanda e nessuno lo sta guardando (nessuna finestra del progetto, nessun IDE collegato), il motore lo dice alle tue pagine di lilOS aperte: ricevi una notifica, e un clic apre la console. Al massimo una notifica ogni 30 secondi per console. Niente notifica se la scelta è **Non mostrarle** o se hai spento le notifiche nelle opzioni del progetto.

## Il registro

Per i programmi attivi e le app, il motore può copiare le righe delle console nel tuo **registro**, come dice l'opzione del progetto:

| Scelta | Cosa va nel registro |
|---|---|
| Niente | Nessuna riga |
| Solo avvisi ed errori (di serie) | Le righe di livello avviso ed errore, comprese le eccezioni non collegate |
| Tutte | Tutte le righe |

Le prove non scrivono mai nel registro. Il registro è uno per utente, per tutti i tuoi programmi; quando supera la tua quota (20 MB di serie) il motore butta la metà più vecchia. Quanto ne usi è in **Il mio uso** e nella Home dell'IDE (**Quello che uso**).

## I valori delle componenti

Un programma con finestre parla con le sue componenti attraverso i loro **oggetti** negli schemi. Vedi [Le componenti nello schema](../../../user/reference/ide/components.it.md).

- Quando uno schema manda un valore a un ingresso dell'oggetto di una componente (per esempio il testo di un'[Etichetta](../../../user/reference/blocks/ui/ui.label.it.md)), il motore lo manda a tutte le finestre aperte di quel progetto. Se la stessa componente ha il suo oggetto in più schemi, i valori arrivano tutti alla componente: vale l'ultimo che arriva.
- Quando qualcuno usa una componente (preme un [Pulsante](../../../user/reference/blocks/ui/ui.button.it.md), sposta un cursore), la finestra lo manda al motore, che lo fa uscire da ogni oggetto della componente, in ogni schema. Il motore accetta solo le porte che la componente manda davvero (le sue uscite), e al massimo 100 messaggi al secondo per programma.
- Un valore che arriva da una finestra è al massimo 256 KB.
- Con l'opzione **Una finestra riaperta mostra subito gli ultimi valori** (accesa di serie), il motore ricorda l'ultimo valore di ogni porta (fino a 2000 porte per programma) e lo dà alla finestra quando si apre.
- Quando una finestra si apre, nessun pulsante viene «ripremuto»: al programma arriva solo quello che fa chi usa la finestra.
- Se il programma si ferma, le sue finestre si chiudono.

I programmi attivi con finestre compaiono nel menu delle applicazioni, scheda **Progetti**: un clic apre la finestra main, senza aprire l'IDE.

## I valori sulle porte

Mentre guardi un programma nell'IDE, il motore manda all'IDE i valori che passano sulle porte: l'IDE li mostra accanto alle porte o sui collegamenti. Se nell'IDE i valori sono **nascosti** (Visualizza → Collegamenti, oppure Impostazioni di Logic Studio → Schemi), il motore smette di raccoglierli e di mandarli: il programma lavora meno. Stati dei blocchi, console e finestre continuano come prima. Quando li mostri di nuovo, arrivano subito i valori di adesso.

## Esempi

### 1. Una prova che si ferma da sola

```
[Intervallo (setInterval): 1 s] impulso ──▶ più [Incrementa (++)] conteggio ──▶ valore [Print (console.log)]
```

Premi **Prova**: nella console principale compaiono 1, 2, 3… una riga al secondo. Dopo 5 minuti (di serie) la prova si ferma con «Fine della prova: è durata il tempo massimo». Se premi **Attiva** invece, il conteggio va avanti finché non premi **Ferma** nella Home.

### 2. Un ciclo di collegamenti

```
[Valore Numero: 1] valore ──▶ a [Somma (+)] risultato ──▶ b [la stessa Somma (+)]
```

Il **risultato** del blocco [Somma (+)](../../../user/reference/blocks/core/core.add.it.md) torna al suo ingresso **b**: ogni risultato la fa lavorare di nuovo, e il blocco non si ferma mai (1, 2, 3, 4…). Dopo 10000 esecuzioni in 10 secondi il motore ferma il programma con «Troppe esecuzioni: più di 10000 in 10 secondi (un ciclo di collegamenti?)». Per contare davvero usa il blocco [Incrementa (++)](../../../user/reference/blocks/core/core.increment.it.md), o togli **lo avvia** dall'ingresso che chiude il giro.

### 3. Una domanda a un programma attivo

```
[All'avvio (main)] impulso ──▶ chiedi [Input (readline): «Quanti litri?», numero] valore ──▶ valore [Print (console.log)]
```

Attivi il progetto e chiudi l'IDE. Il blocco [All'avvio (main)](../../../user/reference/blocks/core/core.onStart.it.md) fa partire subito la domanda: se hai lilOS aperto, ricevi una notifica che dice che la console del progetto chiede qualcosa. Un clic apre la console; scrivi `12,5` e premi Invio: nella console compare 12.5 (come numero). Se scrivi `tanti`, la console risponde «Serve un numero. Riprova.» e la domanda resta.

### 4. Un programma attivo dopo un riavvio

Hai attivato «Serra» (in esecuzione) e il computer di lilOS si riavvia. Dopo qualche secondo «Serra» è di nuovo **In esecuzione**, ma il suo [Incrementa (++)](../../../user/reference/blocks/core/core.increment.it.md) riparte dal valore iniziale e la console è vuota. Se vuoi che un valore sopravviva ai riavvii, scrivilo in un file con [writeFile](../../../user/reference/blocks/lilos/lilos.fileWrite.it.md) e rileggilo all'avvio con [readFile](../../../user/reference/blocks/lilos/lilos.fileRead.it.md).

## Vedi anche

- [Provare e attivare](../../../user/reference/ide/run.it.md) e [Le console](../../../user/reference/ide/consoles.it.md) nella guida dell'IDE
- [Limiti e quote](./limits.it.md)
- [Permessi](./permissions.it.md)
