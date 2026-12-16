# Cast in testo JSON (JSON.stringify)

`core.toJson` · Valori · [Blocchi di base](./index.it.md) · versione 1

Scrive un valore come testo JSON.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Salvare un oggetto come testo](#1-salvare-un-oggetto-come-testo)
  - [2. Un testo con le virgolette](#2-un-testo-con-le-virgolette)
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

Scrive il valore come testo JSON: `"ciao"` → `"\"ciao\""` (con le virgolette), 5 → `"5"`, `{ "a": 1 }` → `"{\"a\":1}"`, `null` → `"null"`. NaN e infinito diventano `"null"`.

## Esempi

### 1. Salvare un oggetto come testo

```
[Oggetto { }] oggetto ──▶ valore [Cast in testo JSON (JSON.stringify)] risultato ──▶ contenuto [writeFile]
```

L'oggetto `{ nome: "Ada", anni: 36 }` diventa il testo `{"nome":"Ada","anni":36}`.

### 2. Un testo con le virgolette

Il testo `ciao` diventa `"ciao"` (con le virgolette): è la forma JSON di un testo.

## Vedi anche

- [Template (formatta)](./core.format.it.md) per costruire testi
- [Cast in numero (Number())](./core.toNumber.it.md)
- [Cast in testo (String())](./core.toText.it.md)
- [Cast in booleano (Boolean())](./core.toBool.it.md)
- [Cast da testo JSON (JSON.parse)](./core.parseJson.it.md)
- [Come funziona un blocco](../../ide/blocks.it.md)
