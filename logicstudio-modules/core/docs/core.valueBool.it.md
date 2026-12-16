# Valore Booleano

`core.valueBool` · Valori · [Blocchi di base](./index.it.md) · versione 1

Dà un **booleano** (`true` o `false`) scelto nelle sue impostazioni. Di serie è una **costante**: il valore esce all'avvio dello schema e non cambia. Se colleghi qualcosa al suo ingresso **imposta** diventa una **variabile**: il valore che arriva, convertito in booleano, prende il posto di quello attuale.

È uno dei quattro blocchi Valore, uno per ogni tipo di dato: [Valore Numero](./core.valueNumber.it.md), [Valore Stringa](./core.valueText.it.md), Valore Booleano e [Valore JSON](./core.valueJson.it.md). Funzionano tutti allo stesso modo; cambia solo il tipo del valore. Dalla versione 2.1.0 di Blocchi di base prendono il posto del vecchio blocco unico [Costante · Variabile](./core.value.it.md), che aveva l'impostazione **Tipo**.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
  - [Quando manda il valore](#quando-manda-il-valore)
  - [Cosa arriva su imposta](#cosa-arriva-su-imposta)
- [Esempi](#esempi)
  - [1. Avvia e ferma una spia](#1-avvia-e-ferma-una-spia)
- [Vedi anche](#vedi-anche)

## Ingressi

Tutti e due gli ingressi sono **nascosti di serie**: per collegarli, mostrali prima con l'**occhio** accanto alla porta nelle **Proprietà**.

| Porta | Tipo | Descrizione |
|---|---|---|
| **invia** (`send`) | impulso | Se è collegato, il valore esce **solo** a ogni impulso che arriva qui (non più all'avvio). Quello che arriva non conta: anche `false` o `0` fanno partire l'invio. Se non è collegato, il valore esce una volta all'avvio dello schema. |
| **imposta** (`set`) | booleano | Se è collegato, il blocco è una variabile: il valore che arriva, convertito in booleano, diventa il nuovo valore. Esce subito se **invia** non è collegato, altrimenti al prossimo impulso su **invia**. Se non è collegato, il blocco è una costante. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | booleano | Il valore attuale: quello delle impostazioni, o l'ultimo arrivato su **imposta**. |
| **Exception** (`error`) | oggetto | Non ne manda: ogni valore si può convertire in booleano. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Sì** (`value`) | spuntato o no | non spuntato (`false`) | Spuntato il blocco manda `true`, altrimenti `false`. Per una variabile è il valore di partenza. |

## Come funziona

### Quando manda il valore

| invia | imposta | Cosa fa |
|---|---|---|
| non collegato | non collegato | **Costante**: manda il valore una volta, all'avvio dello schema. |
| collegato | non collegato | **Costante a comando**: manda il valore a ogni impulso su **invia**, mai all'avvio. |
| non collegato | collegato | **Variabile**: manda il valore di partenza all'avvio, poi ogni nuovo valore appena arriva su **imposta**. |
| collegato | collegato | **Variabile a comando**: **imposta** cambia il valore senza mandarlo; esce solo a ogni impulso su **invia** (il valore di quel momento). |

L'invio all'avvio succede prima che gli ingressi dei blocchi ricevano i loro valori iniziali. Un **valore iniziale** dato a **imposta** nelle Proprietà conta come un valore arrivato all'avvio, ma non lo rende una variabile: per esserlo, **imposta** deve essere collegato.

### Cosa arriva su imposta

Il valore che arriva diventa booleano come in [Cast in booleano (Boolean())](./core.toBool.it.md), con una regola in più per i testi: un testo è **no** se, tolti gli spazi e senza badare alle maiuscole, è vuoto, `0`, `false`, `no` oppure `off`; qualsiasi altro testo è **sì**. Attenzione: la parola italiana `falso` vale **sì**. Un numero è no solo se è 0; `null` è no.

## Esempi

### 1. Avvia e ferma una spia

```
[Pulsante: Avvia] premuto ──▶ invia [Valore Booleano: spuntato]     valore ──▶ acceso [Spia]
[Pulsante: Ferma] premuto ──▶ invia [Valore Booleano: non spuntato] valore ──▶ acceso
```

Mostra **invia** con il suo occhio in tutti e due i blocchi e collegaci i [Pulsanti](../ui/ui.button.it.md): mandano il valore solo quando premi, non all'avvio. **Avvia** accende la [Spia](../ui/ui.lamp.it.md), **Ferma** la spegne.

## Vedi anche

- [Valore Numero](./core.valueNumber.it.md), [Valore Stringa](./core.valueText.it.md) e [Valore JSON](./core.valueJson.it.md) per gli altri tipi di dato
- [NOT](./core.not.it.md) per invertire un booleano
- [Memoria (set · get)](./core.store.it.md) per un valore da scrivere e leggere in momenti diversi
- [Come funziona un blocco](../../ide/blocks.it.md)
