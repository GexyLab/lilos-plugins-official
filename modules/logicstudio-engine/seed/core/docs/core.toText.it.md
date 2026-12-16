# Cast in testo (String())

`core.toText` · Valori · [Blocchi di base](./index.it.md) · versione 1

Trasforma un valore in testo.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Un numero dentro una frase](#1-un-numero-dentro-una-frase)
  - [2. Un oggetto da guardare](#2-un-oggetto-da-guardare)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore da convertire. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | testo | Il valore convertito. |
| **Exception** (`error`) | oggetto | Non esce mai errore: ogni valore si può convertire. |

## Come funziona

A ogni valore che arriva, il blocco lo converte e manda il risultato su **risultato**.

| Valore che arriva | Risultato |
|---|---|
| un testo | lo stesso testo |
| un numero | il numero scritto con il punto: 2,5 → `"2.5"`; 1000000 → `"1000000"` |
| booleano | `"true"` / `"false"` |
| `null` | `""` (testo vuoto) |
| un oggetto o una lista | il JSON compatto: `{"a":1}`, `[1,2]` |

## Esempi

### 1. Un numero dentro una frase

```
[Campo numerico: quantità] valore ──▶ valore [Cast in testo (String())] risultato ──▶ b [Concat testo]
```

Con la quantità 2,5 il blocco manda il testo `2.5` (con il punto), pronto da unire ad altri testi.

### 2. Un oggetto da guardare

```
[Oggetto { }] oggetto ──▶ valore [Cast in testo (String())] risultato ──▶ valore [Print (console.log)]
```

L'oggetto `{ nome: "Ada" }` diventa il testo `{"nome":"Ada"}`.

## Vedi anche

- [Template (formatta)](./core.format.it.md) e [Concat testo](./core.concat.it.md) per costruire testi
- [Maiuscolo (toUpperCase)](./core.upper.it.md), [Minuscolo (toLowerCase)](./core.lower.it.md), [Togli spazi ai lati (trim)](./core.trim.it.md), [Sostituisci (replaceAll)](./core.replace.it.md)
- [Cast in numero (Number())](./core.toNumber.it.md)
- [Cast in booleano (Boolean())](./core.toBool.it.md)
- [Cast in testo JSON (JSON.stringify)](./core.toJson.it.md)
- [Cast da testo JSON (JSON.parse)](./core.parseJson.it.md)
- [Come funziona un blocco](../../ide/blocks.it.md)
