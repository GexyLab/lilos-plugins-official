# languages

I blocchi **Script** di Logic Studio (D112), modulo «Linguaggi»: un comportamento scritto in poche righe invece che con tanti blocchi.

- **Script (Logic Script)** (`lang.script`): il piccolo linguaggio di Logic Studio, letto ed eseguito da un interprete suo (`lib/shared/logic-script.js`, copia di `shared/logic-script.js`, `npm run sync:modules`). Non diventa mai JavaScript. Un gestore che fallisce riporta indietro le variabili `state`.
- **Script (Lua)** (`lang.lua`): Lua 5.4 in WebAssembly ([wasmoon](https://github.com/ceifa/wasmoon)), chiuso da `lib/lua.js`: solo le librerie base, math, string, table e utf8; niente `io`, `os`, `require`, `load`, `dofile`, `loadfile`, `debug`, `coroutine`; i valori passano come copie di dati, mai come oggetti di JavaScript; 8 MB di memoria; 1 s per chiamata con un hook sul thread principale (anche dentro `pcall`); limiti sui pattern, che girano in C.

Le porte non sono nella definizione dei blocchi: le dichiara lo script (`input`/`output`/`param`, in Lua `-- @input`/`-- @output`/`-- @param`) e l'IDE le scrive nel blocco come porte aggiunte (`{ id, name, type }`). In un test uno Script può prendere il posto di un blocco reale (`substitute`, senza `testOnly`): allora ha le porte del blocco reale (`b.real`).

Il tempo è quello del motore (`b.now`, `b.setTimeout`, `b.setInterval`) e i numeri a caso sono `b.random`: in un test, il tempo e il seme del test.

Nessuna capacità: i blocchi non toccano niente fuori dal programma (`effects: []`).

Prova: `npm run test:languages` (dopo `npm install` in questa cartella).

Richiede il motore `logicstudio-engine` 2.3.0 o successivo.
