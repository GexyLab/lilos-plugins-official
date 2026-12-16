# Script (Logic Script)

`lang.script` · Codice · [Linguaggi](./index.it.md) · versione 1

Un blocco che fa quello che dice il suo **script**, scritto in **Logic Script**: un linguaggio piccolo, fatto solo per i blocchi di Logic Studio. Lavora sui dati (numeri, testi, liste, oggetti) e parla solo con le **porte** del blocco: niente file, rete, programmi o altri blocchi. Va bene per un comportamento che con i blocchi sarebbe lungo da disegnare: una macchina a stati, un protocollo a comandi, un filtro con memoria, un simulatore in un test.

Lo script dice le porte e le impostazioni del blocco (righe `input`, `output`, `param`) e cosa fare quando arriva un valore, all'avvio, ogni tanto o dopo un po' (i **gestori**). Si scrive nell'editor dell'IDE: doppio clic sul blocco (vedi [Script e blocchi personalizzati](../../ide/scripts.it.md)).

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Il linguaggio](#il-linguaggio)
  - [Porte, impostazioni, stato](#porte-impostazioni-stato)
  - [Gestori](#gestori)
  - [Valori](#valori)
  - [Istruzioni](#istruzioni)
  - [Operatori](#operatori)
  - [Funzioni di serie](#funzioni-di-serie)
- [Limiti](#limiti)
- [Esempi](#esempi)
  - [1. Termostato con isteresi](#1-termostato-con-isteresi)
  - [2. Un termometro seriale simulato in un test](#2-un-termometro-seriale-simulato-in-un-test)
  - [3. Media mobile degli ultimi N valori](#3-media-mobile-degli-ultimi-n-valori)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **quelli dello script** | quello scritto nella riga `input` | Una riga `input nome tipo` dà al blocco un ingresso. Un valore che arriva fa girare il gestore `on in.nome` (o `on any`). Al massimo 32. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **quelle dello script** | quello scritto nella riga `output` | Una riga `output nome tipo` dà al blocco un'uscita; lo script ci manda un valore con `out.nome = valore`. Al massimo 32. |
| **Exception** (`error`) | oggetto | Lo script non si compila, un gestore fallisce (`fail`, un errore, un limite superato): il messaggio comincia con la riga, «riga 12: …». |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Script (Logic Script)** (`script`) | testo, al massimo 200 KB e 5 000 righe | un esempio che raddoppia un numero | Lo script. Si modifica nell'editor dell'IDE. |
| **Valori delle impostazioni (param)** (`params`) | oggetto JSON `{ "nome": valore }` | `{}` | I valori delle righe `param` dello script; il pannello delle proprietà mostra una riga per ogni `param`. Un `param` senza valore qui ha quello scritto nello script. |
| **Passi al massimo per ogni gestore** (`maxSteps`) | da 1 000 a 10 000 000 | 100 000 | Quanti passi (istruzioni, giri di ciclo, chiamate) può fare un gestore prima di essere fermato. |

## Come funziona

- **All'avvio** il blocco compila lo script: se non è giusto, l'errore esce dalla porta **Exception** con la riga, e il blocco non fa niente. Poi le variabili `state` prendono il loro primo valore e gira il gestore `on start`.
- **Un valore su un ingresso** fa girare `on in.nome` (dentro, `value` è il valore e `in.nome` l'ultimo arrivato); se manca, `on any` (con `port` e `value`).
- **I timer**: `every 1 { … }` gira ogni secondo, `after 0.5 { … }` una volta dopo mezzo secondo. Il tempo è quello del motore: in un test è il **tempo del test** (×10, ×100, Max).
- **Quando il programma si ferma** gira `on stop` e i timer si spengono.
- **Ogni gestore gira da solo, fino in fondo, dentro i limiti.** Se fallisce, si ferma lì: le variabili `state` **tornano come erano prima** del gestore (quello che ha già mandato dalle uscite resta mandato) e l'errore esce dalla porta **Exception**.
- Le variabili `state` ripartono da capo a ogni avvio del programma e a ogni scenario di un test.
- Una porta di tipo `pulse` manda un impulso: `out.fatto = pulse`.

## Il linguaggio

### Porte, impostazioni, stato

```
input  temp    number          # un ingresso (tipi: number, text, bool, list, object, any, pulse)
output heater  bool            # un'uscita
param  band    number = 0.5    # un'impostazione del blocco, con il suo valore di serie
state  heating = false         # una variabile che resta tra un gestore e l'altro
fn     half(x) { return x / 2 } # una funzione dello script
```

Queste righe vanno al primo livello (fuori dai gestori). Il valore di un `param` è scritto come in JSON (`0.5`, `"COM3"`, `true`, `[1, 2]`, `{"a": 1}`). Un `param` si legge e non si cambia. Un nome ha lettere, cifre e `_` (al massimo 40 caratteri) e comincia con una lettera; `error` non è un nome per un'uscita.

### Gestori

| Gestore | Quando gira |
|---|---|
| `on start { … }` | Una volta, all'avvio del programma |
| `on stop { … }` | Quando il programma si ferma |
| `on in.temp { … }` | Arriva un valore all'ingresso `temp`: dentro, `value` è il valore |
| `on any { … }` | Arriva un valore a un ingresso senza un gestore suo: dentro, `port` (il nome) e `value` |
| `every 1 { … }` · `every 1 as tick { … }` | Ogni secondo (al minimo 0,01 s); con `as` ha un nome per fermarlo |
| `after 0.05 { … }` · `after 2 as wait { … }` | Una volta, dopo quei secondi |
| `cancel tick` | Ferma il timer `tick` |

`every` e `after` si scrivono anche dentro un gestore (per esempio una risposta che arriva dopo 50 ms).

### Valori

| Scritto | Cosa è |
|---|---|
| `12`, `-0.5`, `1e3` | Un numero |
| `"testo"` | Un testo; `"T={t} °C"` mette dentro il valore di un'espressione tra `{ }`; `\"`, `\\`, `\{`, `\n`, `\t`, `A` |
| `true`, `false` | Vero e falso |
| `nothing` | Niente (un valore che manca) |
| `[1, 2, 3]` | Una lista: `l[0]` è il primo, `l[-1]` l'ultimo |
| `{ a: 1, "b c": 2 }` | Un oggetto: `o.a`, `o["b c"]` |
| `pulse` | Un impulso, per le uscite di tipo `pulse` |

Una lista o un oggetto che esce da una porta è una copia: cambiarli dopo non cambia quello che è uscito.

### Istruzioni

| Istruzione | Esempio |
|---|---|
| Variabile del gestore | `let x = 1` |
| Assegnare | `x = 2` · `x += 1` · `x -= 1` · `x *= 2` · `x /= 2` · `o.a = 1` · `l[0] = 5` |
| Mandare da un'uscita | `out.rx = "OK"` · `out.fatto = pulse` |
| Condizione | `if t < 20 { … } else if t > 25 { … } else { … }` |
| Ciclo su una lista, un testo, un oggetto | `for x in lista { … }` · `for i, x in lista { … }` · `for k, v in oggetto { … }` · `for ch in "abc" { … }` |
| Ciclo su numeri | `for i in 1..10 { … }` (compresi; `10..1` va all'indietro) |
| Ciclo con condizione | `while x < 10 { … }` |
| Nei cicli | `break` · `continue` |
| Nelle funzioni e nei gestori | `return` · `return valore` |
| Console | `log "valore {x}"` |
| Eccezione | `fail "messaggio"`: esce dalla porta **Exception** |

Le istruzioni sono una per riga; `;` ne separa più di una sulla stessa riga. `#` o `//` cominciano un commento fino a fine riga; `/* … */` è un commento che può stare in mezzo a una riga o andare su più righe (su più righe conta come un a capo). Il commento in fondo a una riga `input`, `output` o `param` è la nota della porta o dell'impostazione.

```
// la soglia di accensione
param  band number = 0.5   /* isteresi in °C */
/* questo gestore
   accende e spegne */
on in.temp { out.heater = in.temp < 20 - band }   # fine riga
```

### Operatori

| Operatori | |
|---|---|
| `+ - * / %` | Aritmetica (`+` unisce anche i testi: `"n=" + 5`) |
| `**` o `^` | Potenza (da destra: `2 ** 3 ** 2` = `2 ** 9`) |
| `== != < <= > >=` | Confronti (liste e oggetti si confrontano per contenuto) |
| `and or not` (anche `&& \|\| !`) | Logica |
| `a ? b : c` | `b` se `a` è vero, altrimenti `c` |
| `a..b` | I numeri da `a` a `b` (nei `for`) |

### Funzioni di serie

| Gruppo | Funzioni |
|---|---|
| Numeri | `abs(x)` · `floor(x)` · `ceil(x)` · `round(x, cifre?)` · `sqrt(x)` · `pow(x, y)` · `exp(x)` · `ln(x)` · `log10(x)` · `sin(x)` · `cos(x)` · `tan(x)` · `atan2(y, x)` · `min(a, b, … \| lista)` · `max(a, b, … \| lista)` · `clamp(x, basso, alto)` · `fixed(x, cifre)` (il numero come testo) · `pi()` |
| Testi | `len(x)` · `upper(t)` · `lower(t)` · `trim(t)` · `split(t, separatore?)` · `join(lista, separatore?)` · `contains(t, x)` · `startsWith(t, inizio)` · `endsWith(t, fine)` · `replace(t, cosa, con)` · `indexOf(t, x)` · `slice(t, inizio, fine?)` · `substr(t, inizio, lunghezza?)` · `pad(t, larghezza, carattere?)` · `match(t, regex)` (un'espressione regolare: `[tutto, gruppo1, …]` o `nothing`) |
| Liste | `push(l, x, …)` · `pop(l)` · `insert(l, posizione, x)` · `remove(l, posizione)` · `sort(l)` · `reverse(l)` · `sum(l)` · `avg(l)` · `range(da, a, passo?)` · `map(l, funzione)` · `filter(l, funzione)` · `contains(l, x)` · `indexOf(l, x)` · `slice(l, inizio, fine?)` |
| Oggetti | `keys(o)` · `values(o)` · `has(o, campo)` |
| Dati | `number(x)` · `text(x)` · `bool(x)` · `type(x)` · `isNothing(x)` · `json(x)` · `parseJson(t)` · `hex(byte \| numero \| testo)` · `bytes(t, "hex"?)` · `fromBytes(byte)` |
| Tempo e caso | `now()` (millisecondi; in un test il tempo del test) · `random()` (da 0 a 1) · `random(da, a)` (in un test dal seme del test) |

`map` e `filter` vogliono il **nome** di una funzione con un valore solo: una funzione di serie (`map(l, upper)`) o una dello script (`filter(l, pari)` con `fn pari(x) { return x % 2 == 0 }`).

## Limiti

| Limite | Valore | Cosa succede |
|---|---|---|
| Passi per gestore | 100 000 (impostazione **Passi al massimo**, fino a 10 000 000) | Il gestore si ferma: «troppi passi», con la riga |
| Tempo per gestore | 1 s reale | Il gestore si ferma |
| Memoria | 8 MB di variabili `state`; 64 MB creati da un gestore | Il gestore si ferma |
| Un testo · una lista | 1 048 576 caratteri · 100 000 elementi | Il gestore si ferma |
| Timer | 100 vivi insieme, il più breve 0,01 s | Eccezione al timer in più |
| Chiamate una dentro l'altra | 64 | «troppe chiamate» |
| `match` | espressione di 200 caratteri al massimo, su 100 000 caratteri di testo | Eccezione |
| Script | 200 KB, 5 000 righe, 32 porte e 32 impostazioni | Lo script non si compila |

Quando un gestore si ferma, le variabili `state` tornano come erano prima di lui.

## Esempi

### 1. Termostato con isteresi

```
input  temp    number
input  target  number
output heater  bool
output alarm   text
param  band    number = 0.5
param  maxTemp number = 35

state heating = false

on in.temp {
  if in.temp < in.target - band { heating = true }
  else if in.temp > in.target + band { heating = false }
  out.heater = heating
  if in.temp > maxTemp { out.alarm = "Troppo caldo: {fixed(in.temp, 1)} °C" }
}
```

### 2. Un termometro seriale simulato in un test

Nella versione di test, al posto di **SerialPort**: risponde ai comandi `H1` e `H0` e manda la temperatura ogni secondo (del test).

```
input  open   pulse
input  send   any
output data   any
output opened pulse
param  noise  number = 0.2

state t = 20
state heating = false
state isOpen = false

on in.open { isOpen = true; out.opened = pulse }

on in.send {
  let cmd = trim(value)
  if cmd == "H1" { heating = true }
  else if cmd == "H0" { heating = false }
  else { after 0.05 { out.data = "ERR {cmd}" }; return }
  after 0.05 { out.data = "OK" }
}

every 1 {
  if !isOpen { return }
  t = t + (heating ? 0.5 : -0.1) + random(-noise, noise)
  out.data = "T={fixed(t, 1)}"
}
```

### 3. Media mobile degli ultimi N valori

```
input  x    number
output avg  number
param  n    number = 5
state  last = []

on in.x {
  push(last, value)
  if len(last) > n { remove(last, 0) }
  out.avg = avg(last)
}
```

## Errori

| Messaggio | Quando |
|---|---|
| riga N: … | Lo script non si compila (scritto male, un nome che non c'è, un tipo sbagliato) o un gestore fallisce. Esce dalla porta **Exception**. |
| riga N: troppi passi · troppo tempo · troppa memoria | Un gestore ha superato un limite. |
| (il testo di `fail`) | Lo script ha chiamato `fail`. |
| Lo script dichiara porte che il blocco non ha | Lo script è stato cambiato fuori dall'IDE: apri il blocco nell'IDE perché aggiunga le porte. |

## Vedi anche

- [Script (Lua)](./lang.lua.it.md), lo stesso blocco in Lua
- [Linguaggi](./index.it.md), il modulo
- [Script e blocchi personalizzati](../../ide/scripts.it.md), l'editor e i blocchi da riusare
- [Test](../test/tests.it.md), uno Script al posto di un blocco reale
- [Come funziona un blocco](../../ide/blocks.it.md)
