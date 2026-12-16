# Valore Stringa

`core.valueText` · Valori · [Blocchi di base](./index.it.md) · versione 1

Dà un **testo** scritto nelle sue impostazioni. Di serie è una **costante**: il testo esce all'avvio dello schema e non cambia. Se colleghi qualcosa al suo ingresso **imposta** diventa una **variabile**: il valore che arriva, scritto come testo, prende il posto di quello attuale.

È uno dei quattro blocchi Valore, uno per ogni tipo di dato: [Valore Numero](./core.valueNumber.it.md), Valore Stringa, [Valore Booleano](./core.valueBool.it.md) e [Valore JSON](./core.valueJson.it.md). Funzionano tutti allo stesso modo; cambia solo il tipo del valore. Dalla versione 2.1.0 di Blocchi di base prendono il posto del vecchio blocco unico [Costante · Variabile](./core.value.it.md), che aveva l'impostazione **Tipo**.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
  - [Quando manda il valore](#quando-manda-il-valore)
  - [Cosa arriva su imposta](#cosa-arriva-su-imposta)
- [Esempi](#esempi)
  - [1. Un testo mandato quando premi un pulsante](#1-un-testo-mandato-quando-premi-un-pulsante)
  - [2. Una variabile letta a comando](#2-una-variabile-letta-a-comando)
- [Vedi anche](#vedi-anche)

## Ingressi

Tutti e due gli ingressi sono **nascosti di serie**: per collegarli, mostrali prima con l'**occhio** accanto alla porta nelle **Proprietà**.

| Porta | Tipo | Descrizione |
|---|---|---|
| **invia** (`send`) | impulso | Se è collegato, il testo esce **solo** a ogni impulso che arriva qui (non più all'avvio). Quello che arriva non conta: anche `false` o `0` fanno partire l'invio. Se non è collegato, il testo esce una volta all'avvio dello schema. |
| **imposta** (`set`) | testo | Se è collegato, il blocco è una variabile: il valore che arriva, scritto come testo, diventa il nuovo valore. Esce subito se **invia** non è collegato, altrimenti al prossimo impulso su **invia**. Se non è collegato, il blocco è una costante. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | testo | Il testo attuale: quello delle impostazioni, o l'ultimo arrivato su **imposta**. |
| **Exception** (`error`) | oggetto | Non ne manda: ogni valore si può scrivere come testo. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Valore** (`value`) | un testo, anche su più righe | vuoto | Il testo da mandare, così com'è (spazi compresi). Per una variabile è il valore di partenza. |

## Come funziona

### Quando manda il valore

| invia | imposta | Cosa fa |
|---|---|---|
| non collegato | non collegato | **Costante**: manda il testo una volta, all'avvio dello schema. |
| collegato | non collegato | **Costante a comando**: manda il testo a ogni impulso su **invia**, mai all'avvio. |
| non collegato | collegato | **Variabile**: manda il testo di partenza all'avvio, poi ogni nuovo valore appena arriva su **imposta**. |
| collegato | collegato | **Variabile a comando**: **imposta** cambia il testo senza mandarlo; esce solo a ogni impulso su **invia** (il valore di quel momento). |

L'invio all'avvio succede prima che gli ingressi dei blocchi ricevano i loro valori iniziali. Un **valore iniziale** dato a **imposta** nelle Proprietà conta come un valore arrivato all'avvio, ma non lo rende una variabile: per esserlo, **imposta** deve essere collegato.

### Cosa arriva su imposta

Il valore che arriva diventa un testo come in [Cast in testo (String())](./core.toText.it.md): il numero 42 diventa «42», `true` diventa «true», un oggetto o una lista diventano il loro testo JSON (per esempio `{"a":1}`), un valore vuoto (`null`) diventa un testo vuoto.

Attenzione: il testo `42` scritto qui resta un **testo**, non il numero 42. Per un numero usa [Valore Numero](./core.valueNumber.it.md).

## Esempi

### 1. Un testo mandato quando premi un pulsante

```
[Pulsante: Saluta] premuto ──▶ invia [Valore Stringa] valore ──▶ valore [Print (console.log)]
```

Valore `Ciao a tutti!`. Mostra **invia** con il suo occhio e collegaci il [Pulsante](../ui/ui.button.it.md): a ogni clic la console scrive `Ciao a tutti!`; all'avvio non scrive niente, perché **invia** è collegato.

### 2. Una variabile letta a comando

```
[Campo di testo: Nome] testo   ──▶ imposta [Valore Stringa] valore ──▶ valore [Print (console.log)]
[Pulsante: Stampa]     premuto ──▶ invia
```

Valore vuoto, **invia** e **imposta** mostrati e collegati. Scrivere nel campo cambia solo il valore; la console scrive il nome solo quando premi **Stampa**.

## Vedi anche

- [Valore Numero](./core.valueNumber.it.md), [Valore Booleano](./core.valueBool.it.md) e [Valore JSON](./core.valueJson.it.md) per gli altri tipi di dato
- [Template (formatta)](./core.format.it.md) per un testo fatto con dei valori
- [Memoria (set · get)](./core.store.it.md) per un valore da scrivere e leggere in momenti diversi
- [Come funziona un blocco](../../ide/blocks.it.md)
