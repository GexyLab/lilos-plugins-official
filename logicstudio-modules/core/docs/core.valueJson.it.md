# Valore JSON

`core.valueJson` · Valori · [Blocchi di base](./index.it.md) · versione 1

Dà un valore **JSON** scritto nelle sue impostazioni: un oggetto, una lista, ma anche un numero, un testo, un booleano o `null`. Di serie è una **costante**: il valore esce all'avvio dello schema e non cambia. Se colleghi qualcosa al suo ingresso **imposta** diventa una **variabile**: il valore che arriva prende il posto di quello attuale, così com'è.

È uno dei quattro blocchi Valore, uno per ogni tipo di dato: [Valore Numero](./core.valueNumber.it.md), [Valore Stringa](./core.valueText.it.md), [Valore Booleano](./core.valueBool.it.md) e Valore JSON. Funzionano tutti allo stesso modo; cambia solo il tipo del valore. Dalla versione 2.1.0 di Blocchi di base prendono il posto del vecchio blocco unico [Costante · Variabile](./core.value.it.md), che aveva l'impostazione **Tipo**.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
  - [Quando manda il valore](#quando-manda-il-valore)
  - [Come legge il testo](#come-legge-il-testo)
- [Esempi](#esempi)
  - [1. Un oggetto di impostazioni](#1-un-oggetto-di-impostazioni)
  - [2. Una lista da ordinare](#2-una-lista-da-ordinare)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

Tutti e due gli ingressi sono **nascosti di serie**: per collegarli, mostrali prima con l'**occhio** accanto alla porta nelle **Proprietà**.

| Porta | Tipo | Descrizione |
|---|---|---|
| **invia** (`send`) | impulso | Se è collegato, il valore esce **solo** a ogni impulso che arriva qui (non più all'avvio). Quello che arriva non conta: anche `false` o `0` fanno partire l'invio. Se non è collegato, il valore esce una volta all'avvio dello schema. |
| **imposta** (`set`) | qualsiasi | Se è collegato, il blocco è una variabile: il valore che arriva diventa il nuovo valore, senza conversioni. Esce subito se **invia** non è collegato, altrimenti al prossimo impulso su **invia**. Se non è collegato, il blocco è una costante. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore attuale: quello delle impostazioni, o l'ultimo arrivato su **imposta**. |
| **Exception** (`error`) | oggetto | Quando il testo delle impostazioni non è JSON valido. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Valore in JSON** (`value`) | un testo JSON, anche su più righe | `null` | Il valore da mandare, scritto in JSON. Per una variabile è il valore di partenza. Vuoto vale `null`. |

## Come funziona

### Quando manda il valore

| invia | imposta | Cosa fa |
|---|---|---|
| non collegato | non collegato | **Costante**: manda il valore una volta, all'avvio dello schema. |
| collegato | non collegato | **Costante a comando**: manda il valore a ogni impulso su **invia**, mai all'avvio. |
| non collegato | collegato | **Variabile**: manda il valore di partenza all'avvio, poi ogni nuovo valore appena arriva su **imposta**. |
| collegato | collegato | **Variabile a comando**: **imposta** cambia il valore senza mandarlo; esce solo a ogni impulso su **invia** (il valore di quel momento). |

L'invio all'avvio succede prima che gli ingressi dei blocchi ricevano i loro valori iniziali. Un **valore iniziale** dato a **imposta** nelle Proprietà conta come un valore arrivato all'avvio, ma non lo rende una variabile: per esserlo, **imposta** deve essere collegato.

### Come legge il testo

Il testo è letto come JSON: `{"nome":"Ada"}` → un oggetto; `[1,2,3]` → una lista; `"ciao"` → il testo ciao; `42` → il numero 42; `null` → null (arriva ai blocchi collegati come valore vuoto). I nomi dei campi e i testi vanno tra virgolette doppie.

Se il testo non è JSON valido, il blocco non manda niente su **valore** e manda su **Exception** il messaggio del lettore JSON (vedi **Errori**).

## Esempi

### 1. Un oggetto di impostazioni

Valore in JSON:

```
{"soglia": 30, "unità": "°C", "allarme": true}
```

All'avvio il blocco manda l'oggetto. Con un blocco [Get proprietà (obj.campo)](./core.get.it.md) con Campo `soglia` ottieni il numero 30.

Se scrivi per sbaglio `{soglia: 30}` (senza virgolette intorno al nome), il valore non parte e l'Exception riceve un messaggio del tipo `Expected property name or '}' in JSON at position 1 (line 1 column 2)`.

### 2. Una lista da ordinare

Valore in JSON `[3, 1, 2]`: all'avvio manda la lista, che puoi passare ai blocchi di [Liste e matrici](../collections/index.it.md).

## Errori

| Messaggio | Quando |
|---|---|
| Il messaggio del lettore JSON, in inglese: per esempio `Unexpected token 'a', "abc" is not valid JSON` | Il testo delle impostazioni non è JSON valido. |

## Vedi anche

- [Valore Numero](./core.valueNumber.it.md), [Valore Stringa](./core.valueText.it.md) e [Valore Booleano](./core.valueBool.it.md) per gli altri tipi di dato
- [Cast da testo JSON (JSON.parse)](./core.parseJson.it.md) per leggere un testo JSON che arriva
- [Oggetto { }](./core.compose.it.md) e [Lista [ ]](./core.list.it.md) per fare un oggetto o una lista con dei valori
- [Come funziona un blocco](../../ide/blocks.it.md)
