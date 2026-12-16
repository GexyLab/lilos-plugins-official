# Valore Numero

`core.valueNumber` · Valori · [Blocchi di base](./index.it.md) · versione 1

Dà un **numero** scritto nelle sue impostazioni. Di serie è una **costante**: il numero esce all'avvio dello schema e non cambia. Se colleghi qualcosa al suo ingresso **imposta** diventa una **variabile**: il numero che arriva prende il posto di quello attuale.

È uno dei quattro blocchi Valore, uno per ogni tipo di dato: Valore Numero, [Valore Stringa](./core.valueText.it.md), [Valore Booleano](./core.valueBool.it.md) e [Valore JSON](./core.valueJson.it.md). Funzionano tutti allo stesso modo; cambia solo il tipo del valore. Dalla versione 2.1.0 di Blocchi di base prendono il posto del vecchio blocco unico [Costante · Variabile](./core.value.it.md), che aveva l'impostazione **Tipo**.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
  - [Quando manda il valore](#quando-manda-il-valore)
  - [Cosa arriva su imposta](#cosa-arriva-su-imposta)
- [Esempi](#esempi)
  - [1. Due costanti da sommare](#1-due-costanti-da-sommare)
  - [2. Una variabile: la soglia scelta dall'utente](#2-una-variabile-la-soglia-scelta-dallutente)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

Tutti e due gli ingressi sono **nascosti di serie**: per collegarli, mostrali prima con l'**occhio** accanto alla porta nelle **Proprietà**.

| Porta | Tipo | Descrizione |
|---|---|---|
| **invia** (`send`) | impulso | Se è collegato, il numero esce **solo** a ogni impulso che arriva qui (non più all'avvio). Quello che arriva non conta: anche `false` o `0` fanno partire l'invio. Se non è collegato, il numero esce una volta all'avvio dello schema. |
| **imposta** (`set`) | numero | Se è collegato, il blocco è una variabile: il valore che arriva, convertito in numero, diventa il nuovo valore. Esce subito se **invia** non è collegato, altrimenti al prossimo impulso su **invia**. Se non è collegato, il blocco è una costante. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | numero | Il numero attuale: quello delle impostazioni, o l'ultimo arrivato su **imposta**. |
| **Exception** (`error`) | oggetto | Quando su **imposta** arriva un valore che non è un numero. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Valore** (`value`) | un numero | `0` | Il numero da mandare. Per una variabile è il valore di partenza. Un campo vuoto vale 0. |

## Come funziona

### Quando manda il valore

| invia | imposta | Cosa fa |
|---|---|---|
| non collegato | non collegato | **Costante**: manda il numero una volta, all'avvio dello schema. |
| collegato | non collegato | **Costante a comando**: manda il numero a ogni impulso su **invia**, mai all'avvio. |
| non collegato | collegato | **Variabile**: manda il numero di partenza all'avvio, poi ogni nuovo numero appena arriva su **imposta**. |
| collegato | collegato | **Variabile a comando**: **imposta** cambia il numero senza mandarlo; esce solo a ogni impulso su **invia** (il valore di quel momento). |

L'invio all'avvio succede prima che gli ingressi dei blocchi ricevano i loro valori iniziali. Un **valore iniziale** dato a **imposta** nelle Proprietà conta come un valore arrivato all'avvio, ma non lo rende una variabile: per esserlo, **imposta** deve essere collegato.

### Cosa arriva su imposta

Il valore che arriva diventa un numero come in [Cast in numero (Number())](./core.toNumber.it.md): il testo `"7"` diventa 7, `"3,5"` diventa 3,5 (la prima virgola vale come punto decimale), `true` diventa 1. Un testo che non è un numero (per esempio `abc`) va in **Exception** e il valore resta quello di prima.

Per una variabile da leggere in un momento diverso da quando la scrivi puoi usare anche [Memoria (set · get)](./core.store.it.md), che ha in più **svuota**. Per le regole generali (ingressi, «lo avvia», porte nascoste, Exception) vedi [Come funziona un blocco](../../ide/blocks.it.md).

## Esempi

### 1. Due costanti da sommare

```
[Valore Numero: 2] valore ──▶ a  [Somma (+)] risultato ──▶ valore [Print (console.log)]
[Valore Numero: 3] valore ──▶ b
```

Niente collegato agli ingressi nascosti. All'avvio la console mostra `2` e poi `5` (la [Somma (+)](./core.add.it.md) gira a ogni valore che arriva).

### 2. Una variabile: la soglia scelta dall'utente

```
[Cursore: Soglia] valore ──▶ imposta [Valore Numero: 30] valore ──▶ b [Confronto (== ≠ < >): a > b]
[Intervallo (setInterval): 5 s] impulso ──▶ … temperatura ──▶ a
```

Valore `30`. All'avvio il confronto riceve 30; ogni volta che l'utente sposta il [Cursore](../ui/ui.slider.it.md) la soglia cambia e il nuovo valore arriva subito al confronto.

## Errori

| Messaggio | Quando |
|---|---|
| Non è un numero | Su **imposta** arriva un valore che non è un numero. Il valore resta quello di prima. |

## Vedi anche

- [Valore Stringa](./core.valueText.it.md), [Valore Booleano](./core.valueBool.it.md) e [Valore JSON](./core.valueJson.it.md) per gli altri tipi di dato
- [Costanti](../constants/index.it.md) per π, la velocità della luce e le altre costanti già pronte
- [Memoria (set · get)](./core.store.it.md) per un valore da scrivere e leggere in momenti diversi, che si può anche svuotare
- [All'avvio (main)](./core.onStart.it.md) per un semplice impulso alla partenza
- [Come funziona un blocco](../../ide/blocks.it.md)
