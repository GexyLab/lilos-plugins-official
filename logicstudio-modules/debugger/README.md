# debugger

Il **debugger** di Logic Studio (D117) come **plugin**: osserva i blocchi mentre il programma gira, lo mette in pausa e lo fa andare avanti un evento alla volta, lo ferma sui punti di interruzione e fa agire le regole del Trigger su qualsiasi evento. Lavora solo con i programmi che parte l'IDE e che l'IDE guarda (Prova e i test), mai con i programmi attivi. Il motore lo porta nel suo `seed/` e lo installa per tutti una volta; un amministratore può toglierlo.

Guida per l'utente: `doc/user/reference/blocks/debugger/index.it.md` e `index.en.md` nella radice del repository (pagina `debugger/index`), copiate nel pacchetto in `docs/`.

## Le parti

- **`ide.js` e `ide/`** (nell'IDE): `ide/store.js` (il debugger di una finestra: configurazione, eventi, stato, file `.lsdebug`, esportazione), `ide/panel.js` (il pannello con le schede Eventi, Stato, Interruzioni, Trigger), `ide/forms.js` (i moduli dei punti di interruzione e delle regole), `ide/i18n.js`, `ide/ide.css`.
- **`worker.js`**: esporta `debuggers(engine)` → `{ create(ctx) → Session }`, nel worker dell'utente, accanto al programma.
- **`lib/session.js`**: la sessione di un programma. Riceve gli eventi del programma, manda all'IDE quelli dei blocchi osservati (ogni 100 ms, al massimo 2.000 al secondo, il resto contato in `skipped`), mette in pausa ai punti di interruzione, esegue le regole del Trigger (con le protezioni: più di 100 scatti al secondo, o 10 di fila a meno di 5 ms, la spengono) e dice all'IDE i problemi.
- **`lib/model.js`**: il formato `lilos-lsdebug/1`, la pulizia (`clean`), i limiti (`LIMITS`), le condizioni (`formCheck`), i segnaposto dei testi (`fill`). Codice puro, comune all'IDE e al worker.
- **`lib/shared/logic-script.js`**: copia di `shared/logic-script.js` (`npm run sync:modules`), per le condizioni scritte in Logic Script.

Nessuna capacità, nessuna azione del kernel, nessun blocco. `contributes.fileTypes`: `lsdebug`.

## Cosa aggiunge all'IDE

- Il **pannello Debugger** (`debugger:main`, in basso), la scheda **Debug** del Ribbon (gruppi Esecuzione, Blocchi, Interruzioni, Trigger), il pallino sulla scheda e una parte della barra di stato.
- I **comandi** `logicstudio.debugger.pause` (F6), `logicstudio.debugger.step` (F7), `logicstudio.debugger.breakpoint` (F9) e `logicstudio.debugger.watch`, e i pulsanti del Ribbon (`ide.buttons`, quindi nei Tasti rapidi).
- Il file `lsdebug`: `debug/debug.lsdebug` nel progetto, `<schema>.lsdebug` accanto a uno schema da solo. Attiva non lo legge.
- **Filtri** che usa: `ribbon.tabs` (la scheda Debug), `schema.blockMenu` (Osserva, Punto di interruzione, Nuova regola), `schema.blockClass` (bordo dei blocchi osservati, alone del blocco che ha fermato il programma), `statusbar.items`, `run.fields` (aggiunge `debug` alla richiesta di avvio).
- **Hook** che usa: `run.start` (collega il canale live), `run.freeze`, `run.reset` (Azzera toglie anche gli eventi), `run.pause`, `project.open`, `project.close`, `tab.change`, `document.open`.
- La tela degli schemi: `canvas.setMarks()` per i segni rossi accanto alle porte e l'evento `mark` per il clic sul segno (Modifica, Disattiva, Togli).

## Il contratto della sessione con il motore

Il worker del motore (`engine/worker.js`) prende `debuggers(engine)` dal primo plugin che lo esporta. Per ogni programma avviato con `watch` fa una sessione con `create(ctx)`, prima che il programma parta se `POST /programs` ha il campo `debug`, altrimenti quando arriva l'operazione di controllo `debug` `{ config }` (`config: null` chiude la sessione).

- La sessione ha `configure(config)`, `wants(key)`, `wantsUi(window, component)`, `interest()` → `{ keys, ui }`, `event(e)`, `inspect()` e `close()`.
- `ctx` ha `id`, `kind`, `lang`, `send(data)` (messaggio dal vivo `{ t: 'debug', ...data }`), `pause(reason)`, `resume()`, `step()`, `paused()`, `input(...)`, `component(...)`, `console(...)`, `stop(reason)`, `note(text)`, `changed()`, `inspect(schema, block)`.
- Gli eventi (`runtime.js`, sonde del debugger): `kind` `in`, `out`, `error`, `start`, `end`, `ui`, `program`, con `at` in millisecondi del tempo del programma.
- Le operazioni di `POST /programs/:id/control`: `debug`, `debugPause`, `debugResume`, `debugStep`, `debugInspect`, per ogni programma guardato dall'IDE.
- Nei test il runner (`modules/test/lib/runner.js`) dà la sua sonda al programma di ogni scenario (`host.debug`) e la pausa è una sola.

Vedi `doc/developer/reference/engine/plugins.it.md` (sezione «Il debugger») e `doc/developer/reference/engine-api.it.md`.

Richiede il motore `logicstudio-engine` 3.1.0 e Logic Studio IDE 3.1.0 o successivi.
