# Script (Lua)

`lang.lua` · Codice · [Linguaggi](./index.it.md) · versione 1

Un blocco che fa quello che dice il suo **script in Lua 5.4**. È Lua vero (con le sue tabelle, le funzioni, le stringhe e i pattern), ma **chiuso**: lo script lavora sui dati e parla solo con le **porte** del blocco. Niente file, sistema operativo, rete, caricamento di altro codice o altri blocchi. Va bene per chi conosce già Lua o vuole riusare del codice Lua che fa solo calcoli.

Lo script dice le porte e le impostazioni del blocco con delle righe di commento (`-- @input`, `-- @output`, `-- @param`) e cosa fare quando arriva un valore con le funzioni della tabella `on`. Si scrive nell'editor dell'IDE: doppio clic sul blocco (vedi [Script e blocchi personalizzati](../../ide/scripts.it.md)).

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [L'API dentro lo script](#lapi-dentro-lo-script)
- [Cosa manca, di proposito](#cosa-manca-di-proposito)
- [Limiti](#limiti)
- [Esempi](#esempi)
  - [1. Un termometro seriale simulato in un test](#1-un-termometro-seriale-simulato-in-un-test)
  - [2. Somma dei campi di un oggetto](#2-somma-dei-campi-di-un-oggetto)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **quelli dello script** | quello scritto nella riga `-- @input` | Una riga `-- @input nome tipo` dà al blocco un ingresso. Un valore che arriva chiama `on.nome(valore)` (o `on.any(nome, valore)`). Al massimo 32. Un ingresso non si può chiamare `start`, `stop` o `any`. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **quelle dello script** | quello scritto nella riga `-- @output` | Una riga `-- @output nome tipo` dà al blocco un'uscita; lo script ci manda un valore con `output.nome = valore`. Al massimo 32. |
| **Exception** (`error`) | oggetto | Lo script non si avvia, una funzione fallisce (`fail`, un errore di Lua, un limite superato): il messaggio comincia con la riga, «riga 12: …». |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Script (Lua)** (`script`) | testo, al massimo 200 KB | un esempio che raddoppia un numero | Lo script. Si modifica nell'editor dell'IDE. |
| **Valori delle impostazioni (@param)** (`params`) | oggetto JSON `{ "nome": valore }` | `{}` | I valori delle righe `-- @param`; il pannello delle proprietà mostra una riga per ogni `@param`. Un `@param` senza valore qui ha quello scritto nello script. |

## Come funziona

- **All'avvio** il blocco crea una macchina Lua tutta sua e fa girare lo script dall'inizio: lì si definiscono le funzioni di `on`, le variabili e i timer. Se lo script non è giusto, l'errore esce dalla porta **Exception** con la riga. Poi chiama `on.start()`, se c'è.
- **Un valore su un ingresso** chiama `on.nome(valore)`; se manca, `on.any(nome, valore)`. `input.nome` è sempre l'ultimo valore arrivato a quell'ingresso.
- **I timer**: `every(1, function() … end)` ogni secondo, `after(0.5, function() … end)` una volta. Il tempo è quello del motore: in un test è il **tempo del test**.
- **Quando il programma si ferma** chiama `on.stop()`, spegne i timer e chiude la macchina Lua.
- Le variabili sono quelle di Lua: una variabile globale (o `local` al primo livello dello script) resta tra una chiamata e l'altra, e riparte da capo a ogni avvio del programma.
- **Diversamente da Logic Script, un errore non riporta indietro le variabili**: restano come le ha lasciate la funzione che è fallita.

## L'API dentro lo script

| Nome | Cosa fa |
|---|---|
| `-- @input nome tipo` · `-- @output nome tipo` · `-- @param nome tipo = valore` | Porte e impostazioni (tipi: number, text, bool, list, object, any, pulse; il valore di un param come in JSON) |
| `function on.start() … end` · `function on.stop() … end` | All'avvio e quando il programma si ferma |
| `function on.temp(value) … end` | Arriva un valore all'ingresso `temp` |
| `function on.any(port, value) … end` | Arriva un valore a un ingresso senza una funzione sua |
| `input.temp` | L'ultimo valore arrivato a `temp` (si legge soltanto) |
| `output.rx = valore` · `output.fatto = pulse` | Manda un valore, o un impulso, da un'uscita (si scrive soltanto) |
| `param.band` | Il valore di un'impostazione (si legge soltanto) |
| `every(secondi, funzione)` · `after(secondi, funzione)` | Un timer: dà il suo numero (al massimo 100 vivi, il più breve 0,01 s) |
| `cancel(numero)` | Ferma un timer |
| `log(…)` · `print(…)` | Una riga nella console del programma |
| `fail(messaggio)` | Un'eccezione dalla porta **Exception** |
| `now()` | Adesso, in millisecondi (in un test il tempo del test) |
| `random()` · `random(a, b)` · `math.random(m, n)` | Numeri a caso (in un test dal seme del test: lo stesso test dà gli stessi numeri) |
| `json.encode(valore)` · `json.decode(testo)` | Da un valore a JSON e da JSON a un valore |

Una tabella con le chiavi 1, 2, 3… esce da una porta come una **lista**; le altre tabelle come **oggetti**. Una lista che arriva a un ingresso è una tabella con le chiavi da 1; `nothing` (null) diventa `nil`.

## Cosa manca, di proposito

Lo script gira dentro il motore di Logic Studio, nel computer dove gira lilOS: per questo Lua è chiuso.

- Ci sono solo le librerie **base**, **math**, **string**, **table** e **utf8**.
- Non ci sono `io`, `os`, `package`, `require`, `debug`, `coroutine`, `load`, `loadstring`, `dofile`, `loadfile`, `collectgarbage` e `math.randomseed`.
- `getmetatable("")` dà `false`: la metatabella delle stringhe non si cambia.
- I valori che arrivano allo script sono sempre copie di dati (numeri, testi, booleani, tabelle): mai oggetti del motore.

## Limiti

| Limite | Valore | Cosa succede |
|---|---|---|
| Tempo per chiamata | 1 s reale (anche dentro `pcall`) | La chiamata si ferma: «lo script ha impiegato troppo tempo» |
| Memoria | 8 MB per blocco, librerie comprese | «lo script ha usato troppa memoria» |
| Timer | 100 vivi insieme, il più breve 0,01 s | «troppi timer» |
| Pattern (`string.find`, `match`, `gmatch`, `gsub`) | più ripetizioni (`*`, `+`, `-`, `?`) ha il pattern, più corto deve essere il testo: 0 → qualsiasi, 1 → 8 192 caratteri, 2 → 512, 3 → 128, 4 → 64, di più → mai (un pattern che comincia con `^` conta una ripetizione in meno) | Eccezione. `string.find(testo, cosa, 1, true)` (ricerca semplice) non ha limiti |
| Script | 200 KB, 32 porte e 32 impostazioni | Lo script non si avvia |

I pattern hanno un limite loro perché girano in C, dove il controllo del tempo non arriva: un pattern che torna indietro molte volte su un testo lungo terrebbe fermo il motore. Per dividere un testo lungo usa prima una ricerca semplice, per esempio riga per riga.

## Esempi

### 1. Un termometro seriale simulato in un test

Nella versione di test, al posto di **SerialPort**: risponde ai comandi `H1` e `H0` e manda la temperatura ogni secondo (del test).

```lua
-- @input  open   pulse
-- @input  send   any
-- @output data   any
-- @output opened pulse
-- @param  noise  number = 0.2

local t, heating, isOpen = 20, false, false

function on.open() isOpen = true; output.opened = pulse end

function on.send(value)
  local cmd = tostring(value):match("^%s*(.-)%s*$")
  if cmd == "H1" then heating = true
  elseif cmd == "H0" then heating = false
  else after(0.05, function() output.data = "ERR " .. cmd end) return end
  after(0.05, function() output.data = "OK" end)
end

every(1, function()
  if not isOpen then return end
  t = t + (heating and 0.5 or -0.1) + random(-param.noise, param.noise)
  output.data = string.format("T=%.1f", t)
end)
```

### 2. Somma dei campi di un oggetto

```lua
-- @input  data  object
-- @output total number

function on.data(value)
  local s = 0
  for _, v in pairs(value) do
    if type(v) == "number" then s = s + v end
  end
  output.total = s
end
```

## Errori

| Messaggio | Quando |
|---|---|
| riga N: … | Lo script non si avvia (scritto male) o una funzione fallisce. Esce dalla porta **Exception**. |
| lo script ha impiegato troppo tempo · ha usato troppa memoria · troppi timer | Una chiamata ha superato un limite. |
| il blocco non ha l'uscita «…» | `output.nome` con un nome che non è nelle righe `-- @output`. |
| input · param si può solo leggere | Lo script ha provato a scrivere in `input` o in `param`. |
| pattern troppo complesso · testo troppo lungo per un pattern | Vedi i limiti dei pattern. |
| un ingresso di uno script Lua non si può chiamare «start» | `start`, `stop` e `any` sono già funzioni di `on`. |
| Lo script dichiara porte che il blocco non ha | Lo script è stato cambiato fuori dall'IDE: apri il blocco nell'IDE perché aggiunga le porte. |

## Vedi anche

- [Script (Logic Script)](./lang.script.it.md), lo stesso blocco in Logic Script (con lo stato che torna indietro dopo un errore)
- [Linguaggi](./index.it.md), il modulo
- [Script e blocchi personalizzati](../../ide/scripts.it.md), l'editor e i blocchi da riusare
- [Test](../test/tests.it.md), uno Script al posto di un blocco reale
