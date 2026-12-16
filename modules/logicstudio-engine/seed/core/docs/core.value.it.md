# Costante · Variabile

`core.value` · Valori · [Blocchi di base](./index.it.md) · versione 2

**Blocco obsoleto** dalla versione 2.1.0 di Blocchi di base. Negli schemi già salvati funziona ancora come prima, ma non compare più nell'elenco dei blocchi. È stato sostituito da un blocco per ogni tipo di dato, uno per ogni valore dell'impostazione **Tipo**:

| Valore di **Tipo** | Blocco che lo sostituisce |
|---|---|
| numero | [Valore Numero](./core.valueNumber.it.md) |
| testo | [Valore Stringa](./core.valueText.it.md) |
| booleano | [Valore Booleano](./core.valueBool.it.md) |
| JSON | [Valore JSON](./core.valueJson.it.md) |

I blocchi nuovi funzionano allo stesso modo (gli ingressi nascosti **invia** e **imposta**, il valore che esce all'avvio se **invia** non è collegato), ma la loro uscita **valore** ha il tipo del dato (numero, testo o booleano; qualsiasi per JSON) e l'impostazione **Valore** è un campo adatto al tipo: un numero, un testo su più righe, una casella **Sì**, un testo JSON. Per le regole, gli esempi e gli errori vedi le pagine dei nuovi blocchi.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **invia** (`send`) | impulso | Nascosto di serie. Se è collegato, il valore esce solo a ogni impulso che arriva qui; altrimenti esce una volta all'avvio dello schema. |
| **imposta** (`set`) | qualsiasi | Nascosto di serie. Se è collegato, il blocco è una variabile: il valore che arriva, convertito nel **Tipo** scelto, diventa il nuovo valore. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore attuale. |
| **Exception** (`error`) | oggetto | Quando il tipo è **JSON** e il testo non è JSON valido, o quando su **imposta** arriva un valore che non è un numero con il tipo **numero**. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Tipo** (`kind`) | numero, testo, booleano, JSON | numero | Come leggere il testo di **Valore** e come convertire quello che arriva su **imposta**. |
| **Valore** (`value`) | un testo (fino a 2000 caratteri) | `0` | Il valore da mandare, scritto come testo. Per una variabile è il valore di partenza. |

## Vedi anche

- [Come funziona un blocco](../../ide/blocks.it.md)
