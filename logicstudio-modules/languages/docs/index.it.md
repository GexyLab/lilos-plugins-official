# Linguaggi

`languages` · richiede il motore di Logic Studio 2.3.0 o successivo ([logicstudio-engine](../../../../developer/reference/engine/index.it.md))

I blocchi **Script**: un comportamento complicato (un dispositivo che risponde ai comandi, un protocollo, una macchina a stati, un calcolo con molti passi) scritto in poche righe invece che con tanti blocchi. Ci sono due blocchi, uno per linguaggio:

| Blocco | Linguaggio |
|---|---|
| [Script (Logic Script)](./lang.script.it.md) | **Logic Script**, il piccolo linguaggio di Logic Studio: fatto solo per i blocchi, con un interprete suo |
| [Script (Lua)](./lang.lua.it.md) | **Lua 5.4**, chiuso: senza file, sistema e caricamento di altro codice |

Per come si scrive e si modifica uno script nell'IDE (l'editor, le porte che compaiono da sole, i blocchi personalizzati), vedi la guida dell'IDE [Script e blocchi personalizzati](../../ide/scripts.it.md).

## Indice

- [Come si installa](#come-si-installa)
- [Cosa può fare uno script](#cosa-può-fare-uno-script)
- [Le porte vengono dallo script](#le-porte-vengono-dallo-script)
- [Nei test](#nei-test)
- [Riconoscimenti](#riconoscimenti)

## Come si installa

Il modulo non arriva con l'IDE. Si installa dal **Marketplace** di Logic Studio: si chiama `languages` («Linguaggi»). Se manca il motore, o è più vecchio della 2.3.0, il Marketplace lo dice. Dopo l'installazione i due blocchi compaiono nella scheda **Blocchi** dell'IDE, nella categoria **Codice**.

## Cosa può fare uno script

Uno script **lavora sui dati e parla solo con le porte del suo blocco**: legge i valori che arrivano agli ingressi, calcola, tiene uno stato tra un valore e l'altro, manda valori dalle uscite, aspetta (dopo un po', ogni tanto) e scrive nella console. **Non può** leggere o scrivere file, usare la rete, avviare programmi, toccare altri blocchi o il sistema. Per questo il modulo non chiede nessuna capacità, e in un test isolato i blocchi Script non vanno sostituiti: non toccano il mondo.

Uno script gira dentro dei **limiti** (tempo, passi, memoria, timer): uno script sbagliato, per esempio con un ciclo che non finisce, viene fermato con un'eccezione e gli altri blocchi vanno avanti. I limiti di ogni linguaggio sono nella pagina del suo blocco.

## Le porte vengono dallo script

I blocchi Script non hanno porte fisse: le **dichiara lo script**. In Logic Script con le righe `input`, `output` e `param`; in Lua con le righe di commento `-- @input`, `-- @output` e `-- @param`. L'IDE le legge mentre scrivi e dà al blocco quelle porte e quelle impostazioni. Un `param` diventa un'impostazione del blocco: si cambia dal pannello delle proprietà, senza toccare lo script.

## Nei test

Nella versione di test di uno schema un blocco Script può **prendere il posto di un blocco reale** (tasto destro → **Sostituisci nel test** → **Script**): prende le porte del blocco reale e parte con uno scheletro già scritto. Così si simula un dispositivo con un comportamento vero (risponde ai comandi, manda dati ogni secondo) invece che con valori fissi. Il tempo è quello **del test** e i numeri a caso vengono dal **seme** del test: lo stesso test dà gli stessi valori. Vedi la guida dell'IDE [Test](../test/tests.it.md).

## Riconoscimenti

Il blocco Script (Lua) usa [wasmoon](https://github.com/ceifa/wasmoon) (licenza MIT, © 2023 Gabriel Francisco), che porta con sé Lua 5.4 (licenza MIT, © 1994–2024 Lua.org, PUC-Rio).
