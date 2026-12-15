# test

Il **sistema dei test** di Logic Studio (D111) come **plugin** (dalla 3.0.0, D116): tutto quello che serve ai test nell'IDE (`ide.js` e `ide/`: file `.lstest` e `.lsrep`, editor del test e del report, versione di test degli schemi, scheda Test e Pannello del test, Esegui test Ctrl+F5, template di test), nel motore (`server.js`: il tipo di programma `suite`, l'impostazione `suiteMinutes`), nei programmi (`worker.js`: il runner dei test) e nella riga di comando (`cli.js`: `lilos logic test`). Il motore lo porta nel suo `seed/` e lo installa per tutti una volta; un amministratore può toglierlo.

Hook e filtri suoi, per gli altri plugin (con una dipendenza da `test`): `test:run.start`, `test:step`, `test:report`, `test:step.kinds`, `test:report.sections` (vedi `ide/host.js` e la guida `ide/plugins`).

I **blocchi dei test**: vanno solo nella versione di test di uno schema, dentro un test (`.lstest` nella cartella `test/` del progetto), mai in uno schema vero. Il motore li rifiuta in Prova, nei programmi attivi, nelle app e dalla riga di comando.

- **Al posto dei blocchi reali** (`substitute`: prendono posto, collegamenti e porte del blocco reale): **Sostituto** (risponde con valori decisi da te), **Sensore simulato** (rumore, deriva, risoluzione, guasti), **Segnale di test** (seno, quadra, gradino, rampa, impulsi, casuale), **Cattura** (registra le chiamate a un blocco che tocca il mondo, e risponde).
- **Il mondo intorno**: **Impianto** (modello di primo e secondo ordine, integratore, equazione, per i test ad anello chiuso), **Comando di test** (un valore che i passi del test mandano dentro il programma).
- **Verifiche**: **Sonda** (un valore per il report e per i passi), **Verifica** (controlla ogni valore che arriva), **Fine del test** (chiude lo scenario, superato o fallito).

Il tempo è quello del test (`b.now`, i timer del motore) e i numeri a caso vengono dal suo seme (`b.random`): lo stesso test dà gli stessi valori. I blocchi parlano al test con `b.test` (`probe`, `capture`, `declare`, `observe`, `end`).

Nessuna capacità: i blocchi non toccano niente fuori dal programma. Codice comune con il motore e l'IDE in `lib/shared/logic-test.js` (copia di `shared/logic-test.js`, `npm run sync:modules`).

La **pausa** del programma è una sola (D117): quella del Pannello del test è quella del plugin `debugger` (il runner la manda con `pause { reason: 'debugger' }`, `debugged(text)` mette nel report i valori che il debugger manda, come passi `debugger`).

Richiede il motore `logicstudio-engine` 3.1.0 e Logic Studio IDE 3.1.0 o successivi.
