# Test

Un **test** fa girare il progetto, o una sua parte, con dei **blocchi di test** al posto di quelli reali, attraverso degli **scenari** (passi nel tempo) e una **tabella dei casi** (ingressi e uscite attese), e alla fine scrive un **report**. Serve a provare un programma senza il mondo vero intorno: un regolatore senza forno, un allarme senza sensori, un invio di email senza mandare email.

Da Logic Studio IDE 2.1.0, con il motore 2.1.0. Dalla 3.0.0 di Logic Studio IDE tutto il sistema dei test è il modulo **Test** (`test`), un [plugin](../../ide/plugins.it.md) installato per tutti con il motore: senza, l'IDE non ha i test (un amministratore può toglierlo e installarlo di nuovo dal [Marketplace](../../ide/marketplace.it.md)). Porta anche i blocchi di test: vedi [Test](./index.it.md) per l'elenco.

## Indice

- [Le parole](#le-parole)
- [Fare un test](#fare-un-test)
- [L'editor del test](#leditor-del-test)
- [La versione di test di uno schema](#la-versione-di-test-di-uno-schema)
  - [Modifiche proposte e Applica allo schema](#modifiche-proposte-e-applica-allo-schema)
- [Test isolato](#test-isolato)
- [I modelli](#i-modelli)
- [I passi](#i-passi)
- [La tabella dei casi](#la-tabella-dei-casi)
- [Eseguire un test](#eseguire-un-test)
- [Il report](#il-report)
- [Configurazioni, sicurezza e passi](#configurazioni-sicurezza-e-passi)
  - [Configurazioni](#configurazioni)
  - [Sicurezza](#sicurezza)
  - [Il ciclo](#il-ciclo)
  - [I passi: salta, forza, ripeti, fermati qui](#i-passi-salta-forza-ripeti-fermati-qui)
- [Il pannello del test](#il-pannello-del-test)
  - [Forza](#forza)
- [Le finestre di test](#le-finestre-di-test)
- [Dalla riga di comando](#dalla-riga-di-comando)
- [I template di test](#i-template-di-test)
  - [Salvare: regole, segnaposti e valori](#salvare-regole-segnaposti-e-valori)
  - [Usare un template di test](#usare-un-template-di-test)
  - [I template di serie](#i-template-di-serie)
- [Dove stanno i file](#dove-stanno-i-file)
- [Vedi anche](#vedi-anche)

## Le parole

| Parola | Cosa vuol dire |
|---|---|
| Test | Un file `.lstest` nella cartella `test/` del progetto. Non copia gli schemi: tiene solo quello che cambia. |
| Versione di test di uno schema | Lo schema vero con le modifiche del test: blocchi sostituiti, blocchi aggiunti, collegamenti aggiunti. |
| Blocco «solo per i test» | Un blocco del modulo Test. Va solo nella versione di test di uno schema: Prova e Attiva lo rifiutano. |
| Modello | Uno schema che esiste solo nel test: l'impianto, il mondo intorno al programma. |
| Scenario | Una storia nel tempo: Preparazione, Passi, Pulizia. Ogni scenario fa ripartire il programma da zero. |
| Caso | Una riga della tabella dei casi: valori agli ingressi, come devono essere le uscite. |
| Tempo del test | Il tempo che vede il programma durante il test: a ×100 dieci minuti passano in sei secondi. |
| Seme | Il numero da cui vengono i numeri a caso del test: stesso seme, stessi numeri. |
| Report | Il risultato di un'esecuzione: un file `.lsrep` in `test/report/`. |

## Fare un test

1. Nella scheda **Progetto**, gruppo **Test**, premi **+** (o **File → Nuovo test**, o **Esegui → Nuovo test**). Il gruppo c'è anche quando il progetto non ha ancora test.
2. Scrivi il nome e scegli **Cosa prova**:
   - **Tutto il progetto**: girano tutti gli schemi, come in Prova;
   - **Alcuni schemi**: girano solo quelli che scegli;
   - **Una parte di uno schema**: girano solo alcuni blocchi, come uno unit test. Apri prima lo schema e seleziona i blocchi, poi premi **Prendi i blocchi selezionati nello schema**.
3. Lascia spuntato **Sostituisci subito i blocchi reali che toccano il mondo** se vuoi che l'IDE lo faccia per te: le letture diventano **Sensori simulati**, le chiamate verso fuori **Catture**. Puoi cambiarli dopo.
4. Premi **Crea**: l'IDE scrive `test/<nome>.lstest` e lo apre nell'**editor del test**.

Un test si apre anche con un doppio clic sul suo file nel File Manager: l'IDE cerca il progetto nelle cartelle sopra. Un `.lstest` fuori da un progetto non si apre.

## L'editor del test

L'editor ha sette parti.

**Generale.** Nome e descrizione; **Cosa prova**; **Test isolato** (vedi sotto); **Seme**; **Velocità** del tempo del test (**Tempo reale (×1)**, **×10**, **×100**, **Il più veloce possibile**, che salta le attese); **Tempo massimo (s)**: il tempo del test dopo il quale uno scenario si ferma come fallito (di serie 3600); **Ciclo atteso (ms)** (vedi [Il ciclo](#il-ciclo)).

**Schemi e modelli.** Un elenco degli schemi del test. **Apri la versione di test** apre lo schema in una scheda propria, con il titolo «main · test Riscaldamento». **Nuovo modello** aggiunge uno schema che esiste solo nel test (vedi [I modelli](#i-modelli)).

**Collegamenti tra schemi.** Collegamenti che il test aggiunge dall'uscita di uno schema (un blocco **Uscita di schema**) all'ingresso di un altro (**Ingresso di schema**), per esempio per chiudere l'anello con un modello.

**Scenari.** Ogni scenario ha tre fasi: **Preparazione** (prima dei passi), **Passi** (quello che lo scenario fa e verifica) e **Pulizia** (sempre alla fine, anche dopo un errore). Vedi [I passi](#i-passi). **Esegui questo scenario** fa girare solo quello.

**Tabella dei casi.** Vedi [La tabella dei casi](#la-tabella-dei-casi).

**Configurazioni** e **Sicurezza.** Su quale banco gira il test e come lo si mette in sicurezza: vedi [Configurazioni, sicurezza e passi](#configurazioni-sicurezza-e-passi).

In fondo, **Report** elenca le esecuzioni salvate: **Apri il report** su ognuna, **Ultimo report** per l'ultima.

## La versione di test di uno schema

La versione di test si modifica come uno schema. Una striscia in alto dice cosa contiene («Versione di test di «main» nel test «Riscaldamento» (blocchi sostituiti: 2, aggiunti: 3)»).

- **Aggiungere.** La palette mostra in più la categoria **Test** (solo qui). I blocchi aggiunti esistono solo nel test.
- **Sostituire.** Tasto destro su un blocco reale → **Sostituisci nel test**, poi scegli il blocco di test (Sostituto, Sensore simulato, Segnale di test, Cattura), uno **Script** o **Lua** (vedi [Script e blocchi personalizzati](../../ide/scripts.it.md)) o un tuo blocco personalizzato che può prenderne il posto. Il blocco nuovo tiene il **posto**, i **collegamenti** e le **porte** di quello reale; sul foglio porta la scritta «al posto di …». **Torna al blocco reale** rimette tutto com'era.
- **Lascia vero.** Un blocco reale che tocca il mondo (scrive un file, chiama la rete, manda una notifica…) e che vuoi far girare davvero nel test: tasto destro → **Lascia vero**. **Non lasciarlo più vero** lo toglie.
- **Cambiare lo schema.** Dalla 2.5.0 nella versione di test si fa tutto quello che si fa nello schema vero, anche con i blocchi normali: cambiare le impostazioni di un blocco reale, eliminarlo, collegare o scollegare blocchi reali, fare o sciogliere gruppi. Sono **modifiche proposte**: restano nel test e lo schema vero non cambia finché non le applichi.

### Modifiche proposte e Applica allo schema

Sul foglio un blocco reale cambiato ha il bordo **ambra**, un blocco normale aggiunto il bordo ambra tratteggiato. La striscia in alto le conta («3 modifiche allo schema vero») e ha il pulsante **Rivedi e applica…**, che apre l'elenco:

- una riga per modifica: blocco cambiato (con le impostazioni prima e dopo), blocco tolto, blocco nuovo con i suoi collegamenti, collegamento nuovo o tolto, gruppi cambiati;
- **Applica** porta le modifiche spuntate nello schema vero, in un solo passo che **Ctrl+Z** nello schema vero annulla; nel test restano quelle non spuntate;
- **Scarta** riporta il test allo schema vero per le modifiche spuntate (chiede conferma);
- i blocchi sostituiti e i blocchi di test non vanno mai nello schema vero, e nemmeno i collegamenti che li toccano.

Una modifica è **in conflitto** quando lo schema vero è cambiato lì dopo che l'hai fatta nel test (per esempio un'impostazione cambiata anche nello schema vero): è segnata, parte senza spunta, e applicandola vince la versione del test. Una modifica che non si può applicare (il blocco non c'è più, il nome è già usato) non si spunta. Il test segnala il conflitto anche nei **Problemi**.

Un report fatto con modifiche non applicate lo dice in alto: «Provato con 3 modifiche non applicate agli schemi veri», perché non prova il progetto vero.

Se lo schema vero cambia per conto suo (un blocco sostituito sparisce, uno schema viene tolto), l'editor del test e il report lo dicono: «Il blocco reale … sostituito nel test non c'è più nel suo schema».

## Test isolato

Di serie un test è **isolato**: non parte finché resta un blocco reale che tocca il mondo (rete, file, notifiche, eventi, hardware, processi) senza essere sostituito o lasciato vero. Nei **Problemi** c'è una riga per ognuno, per esempio «writeFile in main tocca il mondo (files)»; un clic porta al blocco. Togli la spunta da **Test isolato** per farlo partire lo stesso.

Cosa tocca un blocco lo dice il suo modulo (le sue capacità nel Marketplace). I blocchi di moduli vecchi, che non lo dicono, vanno nel report sotto «I moduli di questi blocchi non dicono cosa toccano, quindi il test non li ha potuti controllare».

## I modelli

Un **modello** è uno schema che esiste solo nel test: l'impianto intorno al programma. Si fa con **Nuovo modello**, si apre come uno schema e ci si mettono blocchi qualsiasi, di solito un [Impianto](./test.plant.it.md). Con dei blocchi **Uscita di schema** e **Ingresso di schema** e i **Collegamenti tra schemi** del test, il modello chiude l'anello: il programma comanda, il modello risponde con la misura.

## I passi

Ogni passo ha un **Quando**: **Adesso**, **Dopo (s)** (tempo del test dopo il passo prima) o una condizione da aspettare, con un tempo massimo. I tipi:

| Passo | Cosa fa |
|---|---|
| **Imposta** | Manda un valore a una porta: di solito un [Comando di test](./test.command.it.md) o un blocco sostituito. |
| **Rampa** | Da un valore a un altro in tanti secondi, un valore **Ogni (s)**. |
| **Onda** | Seno, quadra, triangolo o dente di sega, con ampiezza, scostamento e periodo. |
| **Da un file CSV** | I valori di una colonna di un file di `test/dati/`, con una colonna del tempo se c'è. |
| **Aspetta** | Lascia passare dei secondi del tempo del test. |
| **Verifica** | Controlla una **porta**, una **sonda**, una **console**, una **cattura** o un **componente** di una finestra: **=**, **≠**, **<**, **≤**, **>**, **≥**, **tra**, **contiene**, **corrisponde (espressione regolare)**, **è del tipo**, **arriva**, **non arriva**, con una tolleranza; **Adesso**, **Entro (s)** o **Per tutto (s)**. |
| **Usa un componente** | Come un clic o un valore su un componente di una finestra. |
| **Guasto** | Un guasto a un Sensore simulato: muto, bloccato, un picco, rumore più forte, irraggiungibile; anche solo per qualche secondo. |
| **Nota** | Una riga di testo nel report. |
| **Ripeti** | Torna a un passo prima, per un numero di volte. |

La **Porta** di un passo si sceglie dall'elenco delle porte del blocco: gli ingressi per Imposta, Rampa, Onda e Da un file CSV (con **automatica**, la porta solita di un blocco di test o di un Ingresso di schema; per gli altri blocchi va scelta), le uscite per Verifica.

Uno scenario finisce alla fine dei passi, a meno che il programma abbia un blocco [Fine del test](./test.end.it.md): allora aspetta un impulso su **superato** o **fallito**, fino al tempo massimo.

## La tabella dei casi

Per i test di una parte di uno schema (e non solo): ogni **colonna** è un **Ingresso (dato)** o un'**Uscita (verificata)**, scritta `blocco.porta` (per esempio `cmp.result`) o `schema/blocco.porta`. Ogni **riga** dà dei valori agli ingressi e dice come devono essere le uscite:

| Scritto nella cella | Vuol dire |
|---|---|
| `42`, `"ciao"`, `true` | Proprio quel valore (con la **Tolleranza** della riga, se è un numero). |
| `1..5` | Un numero tra 1 e 5. |
| `errore` (o `error`) | L'uscita **Exception** del blocco. |
| `errore: testo` | Un'eccezione con quel testo dentro. |
| `niente` (o `nothing`) | Non arriva niente. |

Ogni riga gira da sola, in un programma suo, il più veloce possibile. Al massimo 500 righe.

## Eseguire un test

- **Esegui → Esegui test**, o **Ctrl+F5**. Con la scheda di un test davanti esegue quel test; se il progetto ne ha uno solo, quello; altrimenti chiede quale. Se non ce n'è nessuno, propone di farne uno.
- **Esegui test** nell'editor del test o nel menu del test nella scheda **Progetto**.
- **Esegui test** (▶) o **F5** con davanti la scheda di un test o la versione di test di uno schema: lì il pulsante di Prova esegue quel test.
- **Ferma** (o di nuovo **Ctrl+F5**) ferma il test: la Pulizia dello scenario in corso gira lo stesso (al massimo 5 secondi), e il report dice **Fermato**.

Se il test ha delle [configurazioni](#configurazioni), prima di partire chiede quale usare: **Simulata (nessuna configurazione)** o una delle sue. Una configurazione con blocchi veri dice quali userà davvero, con le impostazioni cambiate («Banco HIL usa davvero: Porta seriale (COM3), Uscita digitale (17)»), e parte solo con **Esegui con i blocchi veri**. **Esegui di nuovo** riusa la configurazione dell'ultima volta.

Come in Prova, il test usa quello che c'è **negli editor adesso**, anche non salvato. Gira nel motore come un programma a parte (tipo `suite`): non tocca la Prova e i programmi attivi. Si ferma da solo dopo 30 minuti di tempo reale (impostazione `suiteMinutes` del motore, vedi [Limiti](../../../../developer/reference/engine/limits.it.md)).

Mentre gira, la scheda **Test** del pannello in basso mostra gli scenari, i passi e le verifiche con il loro esito (**In corso**, **Passato**, **Fallito**, **Errore**, **Saltato**…); il pallino della scheda prende il colore del verdetto. La barra di stato dice «Test Riscaldamento: 01:20». Con il test si apre anche il [pannello del test](#il-pannello-del-test), e le [finestre di test](#le-finestre-di-test) del progetto; si chiudono quando il test finisce. Nella scheda **Test**, **Pannello del test** lo riapre e **Pausa** / **Riprendi** fermano e fanno ripartire il tempo del test.

Nelle altre schede **Prova (F5)** non cambia: fa girare lo schema vero, e rifiuta i blocchi solo per i test con «… è un blocco dei test: va solo nella versione di test di uno schema».

## Il report

A ogni esecuzione l'IDE salva un report in `test/report/` («Regolazione 2026-12-15 10.30.00.lsrep»; restano gli ultimi 20 per test, i più vecchi vanno nel cestino) e lo apre. Il report mostra:

- il **verdetto** e un riassunto: quando è iniziato, quanto è durato, velocità e seme;
- gli **avvisi**: blocchi sostituiti che non ci sono più, moduli che non dicono cosa toccano;
- per ogni scenario: quanto tempo del test in quanto tempo reale, la tabella dei **passi** (fase, tempo, esito, messaggio, «atteso …, ottenuto …»), le **verifiche** (quando, valori, passate, esito), un **grafico** con le serie delle sonde e le righe delle console;
- la **tabella dei casi** con l'esito di ogni riga;
- la **copertura**: quanti blocchi del progetto hanno girato almeno una volta, e quali no. Un clic su un blocco mai eseguito apre il suo schema su quel blocco.

Quando ci sono, il report mostra anche la **configurazione** usata (e i blocchi veri), il **ciclo** misurato (chiesto, medio, ritardo massimo, con un avviso se non è stato tenuto), l'**allarme di sicurezza** che ha fermato uno scenario e lo **stato sicuro** applicato, i **passi a mano** (fase «A mano», in corsivo), i passi **ripetuti** («3 tentativi») e gli esiti **forzati**: un esito forzato ha la scritta «forzato» e un bordo tratteggiato, e passandoci sopra si legge l'esito vero.

Dalla scheda del report, nel gruppo **Report** della barra:

- **Confronta con…** sceglie un report precedente dello stesso test e mostra sopra il report cosa è cambiato: per ogni scenario, verifica e caso l'esito prima → adesso (**Ora fallisce**, **Ora passa**, **Cambiato**, **Nuovo**, **Non c'è più**) con atteso e ottenuto, più la copertura e la durata di prima e di adesso. **Togli il confronto** lo nasconde.
- **Esporta HTML** scrive accanto al report, in `test/report/`, una pagina HTML con tutto dentro (stile e grafici compresi, senza script): si legge, si stampa e si manda così com'è.
- **Dati CSV** scrive accanto al report un file CSV con i valori delle serie (tempo in secondi) e una riga per ogni passo che verifica, ogni Verifica e ogni caso, con atteso, ottenuto ed esito.

Nel programma lilOS, dopo l'esportazione **Salva sul computer** ne fa una copia sul computer.

Ogni scenario ha **Rifai questo scenario**: rifà il test con quello scenario soltanto, e salva un report nuovo.

Il tempo, il caso e il seme fanno sì che lo stesso test dia lo stesso report a ogni esecuzione.

## Configurazioni, sicurezza e passi

### Configurazioni

Gli stessi scenari possono girare su banchi diversi: tutto simulato sul tuo computer, o con alcuni blocchi veri collegati a un banco di prova (HIL). Nella sezione **Configurazioni** dell'editor del test, **Nuova configurazione** ne aggiunge una (al massimo 20). Per ogni blocco che la versione di test sostituisce scegli:

- **Simulato**: gira il blocco di test che lo sostituisce, come senza configurazione;
- **Vero**: gira il blocco reale del progetto. Accanto compaiono le sue impostazioni (numeri, testi, scelte, booleani): quelle che scrivi valgono solo in questa configurazione (per esempio la porta `COM3` invece di quella del progetto); quelle vuote restano **come nel progetto**. Le password, il codice e il JSON di un blocco non si cambiano qui.

Sotto il nome, la riga **Usa davvero: COM3, GPIO 17…** riassume cosa tocca davvero la configurazione: per ogni blocco vero le impostazioni cambiate, o il suo nome. La configurazione si sceglie quando esegui il test; senza, tutto resta simulato. I collegamenti che il test aggiunge a un blocco tornato vero vengono tolti, e il blocco non conta come «tocca il mondo» per un test isolato.

### Sicurezza

Una configurazione con blocchi veri **deve** avere almeno un **allarme di sicurezza** e lo **stato sicuro**: altrimenti il test non parte, e la sezione **Sicurezza** lo dice in giallo.

- Un **allarme** guarda una sorgente come una Verifica (porta, sonda, cattura, console, componente), con un confronto e una tolleranza. Quando è vero (subito, o per i secondi di **Per (s)**) lo scenario si ferma come **Fallito**, il report dice quale allarme e quando, e viene mandato lo stato sicuro. Al massimo 20 allarmi.
- Lo **stato sicuro** è un elenco di valori da mandare a un ingresso di un blocco (per esempio 0 al relè della pompa). Al massimo 100 valori.

Il motore manda lo stato sicuro quando scatta un allarme, alla fine di ogni scenario (dopo la Pulizia), con **Ferma**, quando il test va in errore, quando l'IDE si chiude e quando il motore si ferma. Il report dice se è stato applicato.

### Il ciclo

**Ciclo atteso (ms)**, in Generale, è il ciclo che serve al banco (0: non misurato, al massimo 60000). Il motore non è in tempo reale: misura il **ciclo medio** e il **ritardo massimo** e il report avvisa quando il ciclo non è stato tenuto. È tenuto quando il ciclo medio è al massimo 1,1 volte quello atteso e il ritardo massimo non supera il ciclo atteso. Si misura solo a velocità **×1** e non mentre il test è in pausa.

### I passi: salta, forza, ripeti, fermati qui

Il menu di un passo (tasto destro sul passo, o **⋯**) cambia come gira:

| Voce | Cosa fa |
|---|---|
| **Normale** | Il passo gira e ha il suo esito. |
| **Salta** | Il passo non gira; il report lo dice **Saltato**. |
| **Forza passato** / **Forza fallito** | Il passo gira, ma il suo esito è quello scelto. Il report lo segna come **forzato** e tiene l'esito vero. |
| **Ripeti N volte…** | Il passo gira N volte (al massimo 1000): fallisce se una volta fallisce. |
| **Ripeti finché passa…** | Il passo gira di nuovo finché passa, al massimo N volte. Il report dice quanti tentativi. |
| **Una volta sola** | Toglie la ripetizione. |
| **Fermati qui** | Il test si mette in pausa prima del passo. Da lì **Passo** fa girare un passo e si rimette in pausa, **Riprendi** va avanti. |

Sul passo compaiono le etichette dello stato (**saltato**, **forzato passato**, **×3**, **finché passa (max 10)**) e il numero diventa rosso quando si ferma lì.

## Il pannello del test

Il **Pannello del test** è una finestra che si apre da sola con **Esegui test** e serve a guidare il test a mano, come su un banco di prova. Tutto quello che fai da qui entra nel report come un passo **a mano** («a mano: Sensore DHT = 84,2 a 00:18:12»).

- **Pausa** / **Riprendi** fermano il tempo del test (i blocchi non ricevono più i tempi, i passi aspettano). La pausa è **una sola**, condivisa con il [Debugger](../debugger/index.it.md): **Pausa** nel Pannello si vede nel Debugger (**F6**) e viceversa; il **Passo** del Debugger è un evento, quello del Pannello un passo del test. I valori che le regole del Trigger mandano al programma entrano nel report come passi **debugger**. **Passo** fa girare il prossimo passo e si rimette in pausa. **×1**, **×10**, **×100** e **Max** cambiano la velocità mentre gira, senza salti nel tempo. **Ferma** ferma il test.
- Sotto, il **tempo del test** nello scenario, il nome dello scenario e il passo: «passo 3 di 6 · prossimo: Aspetta». Quando il test si ferma su un passo con **Fermati qui** lo dice.
- **Sorgenti simulate**: per ogni [Sensore simulato](./test.sensor.it.md) il **valore vero** (con il cursore o scrivendolo) e il **guasto** (bloccato, muto, un picco, rumore, irraggiungibile); per ogni [Comando di test](./test.command.it.md) un valore; per ogni [Cattura](./test.capture.it.md) la **risposta** (un valore o `{ "uscita": valore }`), **Niente rete** (da adesso fallisce con «Rete non raggiungibile») e **Risponde dopo (s)**; per ogni [Sostituto](./test.stub.it.md) i valori delle sue uscite.
- **Sonde e catture**: il valore di ogni [Sonda](./test.probe.it.md) e le chiamate di ogni Cattura, mentre arrivano.
- **Collegamenti forzati**: vedi sotto. Quando scatta un [allarme di sicurezza](#sicurezza) il pannello lo dice in rosso.

### Forza

**Forza** mette un valore su un collegamento al posto di quello che manda il suo blocco, finché non lo **liberi**: per provare cosa succede se un sensore dice 200 senza toccare il sensore. Si forza:

- dal pannello, con **Forza un collegamento…** (scegli il collegamento e scrivi il valore);
- dal tasto destro su un collegamento di uno schema, mentre il test gira: **Forza un valore su questo collegamento…**;
- dal tasto destro su una Sonda, o da **Forza** accanto alla sonda nel pannello: forza il collegamento che arriva alla sonda.

Il valore forzato passa subito e a ogni nuovo valore del blocco. Forza c'è solo nei test, vale per lo scenario in corso e il report lo segna come passo a mano («Forza main › sensore.valore → regola.t = 200», poi «Libera …»).

## Le finestre di test

Una **finestra di test** si disegna come le finestre del progetto, ma sta in `test/ui/` e si apre **solo mentre gira un test**: un quadro con i comandi e le letture del banco. Si crea dal menu del gruppo **Test** nella scheda Progetto, con **Nuova finestra di test** (il nome deve essere diverso da quello di ogni finestra del progetto), e si apre con un doppio clic nell'editor delle finestre.

I suoi componenti si collegano come quelli delle finestre del progetto, con un oggetto [Componente UI](../core/core.component.it.md) in uno schema: qui l'oggetto va nella **versione di test** dello schema, dove si collega ai blocchi di test e alle sonde. Nelle versioni di test, l'elenco delle finestre dell'oggetto ha anche quelle di test. Prova, Attiva e **Crea app…** non le vedono.

## Dalla riga di comando

Il comando `logic test` del [Terminale da riga di comando](../../../../developer/reference/engine/programs.it.md) fa girare i test senza l'IDE, per esempio ogni notte o in un sistema di integrazione continua:

```
lilos logic test Progetti/Riscaldamento/Riscaldamento.lsproj
lilos logic test --test Regolazione --config "Banco HIL" --junit risultati.xml Progetti/Riscaldamento/Riscaldamento.lsproj
lilos logic test Progetti/Riscaldamento/test/Regolazione.lstest
```

- Con un progetto (`.lsproj`) fa girare tutti i test della sua cartella `test/`, o quello che dice `--test NOME`; con un test (`.lstest`) solo quello.
- `--scenario S` fa solo lo scenario S (id o nome), `--config C` usa la configurazione C (id o nome; senza, tutto simulato).
- Scrive l'esito di ogni scenario e del test (i passi e le verifiche che non passano, sull'uscita degli errori) e salva il report in `test/report/` come l'IDE (`--no-report`: non lo salva). `--report FILE` lo scrive anche in FILE, `--junit FILE` lo scrive in **JUnit XML**, il formato che leggono i sistemi di integrazione continua. `--report`, `--junit`, `--scenario` e `--config` valgono per un test solo. `-q` scrive solo gli esiti.
- Il **codice di uscita** è 0 se ogni test è passato, 1 altrimenti (fallito, errore, fermato, vuoto), 2 per un uso sbagliato.
- Usa i progetti come sono salvati, i dati di `test/dati/` e le finestre di test.

Per farlo girare ogni notte, mettilo nello scheduler del computer (cron, Utilità di pianificazione di Windows) con il comando `lilos` del modulo terminal-cli e una sessione salvata o le variabili `LILOS_USER` e `LILOS_PASSWORD`. L'app **Pianificazione** di lilOS non esegue ancora i comandi dei moduli del kernel come `logic` (il suo «Comando del Terminale» usa la shell del Terminale di lilOS).

## I template di test

Un test, uno scenario o una tabella dei casi si possono salvare come **template** (vedi [Template](../../ide/templates.it.md)) e usare di nuovo in un altro test, anche di un altro progetto.

| Cosa | Dove si salva | Dove si usa |
|---|---|---|
| **Test** intero | Scheda **Test** → gruppo **Template** → **Salva come template…**, oppure tasto destro sul test nell'elenco **Progetto** | **Nuovo test** → **Parti da** |
| **Scenario** | Nell'editor del test, il pulsante **Salva come template…** accanto al nome dello scenario | Nell'editor del test, il pulsante con l'icona del template accanto alle schede degli scenari |
| **Tabella dei casi** | Nella tabella dei casi, **Salva come template…** (quando ci sono colonne) | Nella tabella dei casi, **Da template…** |

### Salvare: regole, segnaposti e valori

Un test parla dei blocchi del suo progetto, che un altro progetto non ha. Per questo, salvando, Logic Studio lo rende generale e lo mostra nella finestra di salvataggio, dove si può cambiare:

- **Sostituzioni → regole.** Le sostituzioni diventano **regole per tipo di blocco**: «ogni *Leggi un file* diventa una *Cattura*», «ogni *Sensore* resta vero». Ogni regola si può togliere o cambiare: **Resta vero**, oppure il blocco di test che prende il posto. Se blocchi dello stesso tipo sono sostituiti in modi diversi, la regola prende il primo e un avviso lo dice.
- **Segnaposti.** I blocchi a cui puntano i passi e le colonne dei casi diventano **segnaposti** (`{sensore}`), con un nome che si può cambiare. Un segnaposto di **porta** sceglie anche la porta (per esempio l'uscita da tenere d'occhio).
- **Valori.** I numeri e i testi dei passi (valori, durate, ampiezze, attese) restano **fissi**, oppure, dandogli un nome, diventano segnaposti di **valore** da scegliere quando il template si usa.

Il template tiene gli scenari, la tabella dei casi e le impostazioni (descrizione, test isolato, seme, velocità, tempo massimo, cosa prova). Non tiene i blocchi aggiunti nelle versioni di test, i modelli e i collegamenti tra schemi: un avviso lo dice. Se un passo verifica una **sonda**, nel progetto dove usi il template aggiungi una sonda con lo stesso nome.

### Usare un template di test

- **Nuovo test** → **Parti da** → un template di test: le **regole** si applicano ai blocchi di quello che il test prova (dopo **Sostituisci subito i blocchi reali che toccano il mondo**, le regole vincono), poi Logic Studio chiede i **segnaposti**: per ogni blocco l'elenco propone i blocchi del tipo giusto (o tutti, se non ce ne sono), per ogni porta le porte di quel blocco, per ogni valore il valore salvato.
- Uno **scenario** o una **tabella dei casi** si aggiungono al test aperto, chiedendo allo stesso modo i loro segnaposti. Le colonne dei casi che il test ha già non si ripetono.

Il test che ne viene fuori è un test come gli altri: si cambia nell'editor.

### I template di serie

Quattro template ci sono sempre, in **Parti da** e in **Da template…** (non in **I miei template**). Hanno solo segnaposti: funzionano in ogni progetto.

| Template | Tipo | Cosa fa |
|---|---|---|
| **Sensore rumoroso** | Test, ×10 | Due scenari, **Rumore** e **Picco**, su un **Sensore simulato**: il sensore vale il valore scelto, poi il guasto dura i secondi scelti e l'uscita scelta deve restare quella attesa per tutto quel tempo. |
| **Rete che cade e torna** | Scenario | Il sensore simulato che fa da valore letto dalla rete va **offline** per i secondi scelti; quando torna, l'uscita scelta deve cambiare entro i secondi scelti. |
| **Tabella di casi** | Tabella dei casi | Un ingresso, un'uscita e tre casi (0, 1, 10) con le uscite da completare. |
| **Giornata accelerata** | Test, ×100 | Una giornata intera (24 ore, un'onda tra giorno e notte intorno al valore medio scelto, più o meno l'escursione) in un quarto d'ora: alla fine l'uscita scelta deve essere quella attesa. |

## Dove stanno i file

```
Riscaldamento/
├── Riscaldamento.lsproj
├── schemi/ …
└── test/
    ├── Regolazione.lstest
    ├── Allarmi.lstest
    ├── dati/
    │   └── giornata.csv        letto dai passi «Da un file CSV» (.csv, .tsv, .txt; al massimo 4 MB in tutto)
    ├── ui/
    │   └── Banco.lsui          una finestra di test: si apre solo mentre gira un test
    └── report/
        └── Regolazione 2026-12-15 10.30.00.lsrep
```

La cartella `test/` non entra mai in quello che gira: Prova, Attiva e **Crea app…** la ignorano. I formati sono in [Formati dei file](../../ide/formats.it.md).

## Vedi anche

- [Test](./index.it.md), i blocchi dei test
- [Prova e programmi attivi](../../ide/run.it.md)
- [Formati dei file](../../ide/formats.it.md)
