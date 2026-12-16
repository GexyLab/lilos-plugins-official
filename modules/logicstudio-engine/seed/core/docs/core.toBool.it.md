# Cast in booleano (Boolean())

`core.toBool` · Valori · [Blocchi di base](./index.it.md) · versione 1

Trasforma un valore in booleano.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Un booleano da un testo](#1-un-booleano-da-un-testo)
  - [2. Nascondere una componente da un file](#2-nascondere-una-componente-da-un-file)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore da convertire. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | booleano | Il valore convertito. |
| **Exception** (`error`) | oggetto | Non esce mai errore: ogni valore si può convertire. |

## Come funziona

A ogni valore che arriva, il blocco lo converte e manda il risultato su **risultato**.

| Valore che arriva | Risultato |
|---|---|
| un testo | **no** se, tolti gli spazi e senza badare alle maiuscole, è vuoto, `0`, `false`, `no` o `off`; **sì** in tutti gli altri casi (anche `"falso"` e `"0.0"`) |
| un numero | **no** se è 0 (o NaN), **sì** altrimenti |
| `null` | **no** |
| un oggetto o una lista | **sì**, anche se vuoti |

## Esempi

### 1. Un booleano da un testo

`"on"` → sì, `"OFF"` → no, `" no "` → no, `"1"` → sì, `"falso"` → **sì** (la parola italiana non è riconosciuta).

### 2. Nascondere una componente da un file

```
[readFile: stato.txt] contenuto ──▶ valore [Cast in booleano (Boolean())] risultato ──▶ visibile [Componente]
```

Se il file contiene `false`, il testo diventa **no** e la componente si nasconde; senza il cast il testo `"false"` non la nasconderebbe.

## Vedi anche

- [NOT](./core.not.it.md) per rovesciare un booleano
- I blocchi Valore, uno per tipo di dato (per esempio [Valore Numero](./core.valueNumber.it.md)) per un valore fisso
- [Cast in numero (Number())](./core.toNumber.it.md)
- [Cast in testo (String())](./core.toText.it.md)
- [Cast in testo JSON (JSON.stringify)](./core.toJson.it.md)
- [Cast da testo JSON (JSON.parse)](./core.parseJson.it.md)
- [Come funziona un blocco](../../ide/blocks.it.md)
