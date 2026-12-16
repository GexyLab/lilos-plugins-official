# Cast da testo JSON (JSON.parse)

`core.parseJson` · Valori · [Blocchi di base](./index.it.md) · versione 1

Legge un testo JSON e manda il valore che descrive (oggetto, lista, numero, testo o booleano).

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Leggere il contenuto di un file JSON](#1-leggere-il-contenuto-di-un-file-json)
  - [2. Gestire un testo che non è JSON](#2-gestire-un-testo-che-non-è-json)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore da convertire. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | qualsiasi | Il valore convertito. |
| **Exception** (`error`) | oggetto | Quando il testo non è JSON valido. |

## Come funziona

A ogni valore che arriva, il blocco lo converte e manda il risultato su **risultato**.

Legge un testo JSON e manda il valore che descrive: `'{"x":[1,2]}'` → l'oggetto con la lista; `'[1,2,3]'` → la lista; `'42'` → il numero 42; `'true'` → sì.

- Se arriva un numero o un booleano, viene prima scritto come testo: 5 → 5.
- Se arriva un oggetto o una lista, il risultato è una copia uguale.
- Un testo vuoto o `null` danno errore (`Unexpected end of JSON input`).
- Un testo che non è JSON (`abc`, `{a:1}`, `{'a':1}`) dà errore, con il messaggio del lettore JSON in inglese.

Quando la conversione non riesce, il blocco non manda niente su **risultato** e manda il messaggio su **Exception**. Vedi [Come funziona un blocco](../../ide/blocks.it.md).

## Esempi

### 1. Leggere il contenuto di un file JSON

```
[readFile: dati.json] contenuto ──▶ valore [Cast da testo JSON (JSON.parse)] risultato ──▶ oggetto [Get proprietà (obj.campo): utenti.0.nome]
```

Se il file contiene `{"utenti":[{"nome":"Ada"}]}`, [Get proprietà (obj.campo)](./core.get.it.md) manda `Ada`.

### 2. Gestire un testo che non è JSON

```
[Campo di testo] testo ──▶ valore [Cast da testo JSON (JSON.parse)] risultato ──▶ valore [Print (console.log)]
                                                    Exception ──▶ valore [Print (console.log)]
```

Se l'utente scrive `{"a":1}` esce l'oggetto; se scrive `{a:1}` non esce niente su **risultato** e la console riceve il messaggio d'errore.

## Errori

| Messaggio | Quando |
|---|---|
| Unexpected end of JSON input | Il testo è vuoto (o `null`). |
| Altri messaggi del lettore JSON, in inglese (per esempio `Unexpected token 'a', "abc" is not valid JSON`) | Il testo non è JSON valido. |

## Vedi anche

- [Get proprietà (obj.campo)](./core.get.it.md)
- [Scomponi](./core.decompose.it.md)
- [Cast in numero (Number())](./core.toNumber.it.md)
- [Cast in testo (String())](./core.toText.it.md)
- [Cast in booleano (Boolean())](./core.toBool.it.md)
- [Cast in testo JSON (JSON.stringify)](./core.toJson.it.md)
- [Come funziona un blocco](../../ide/blocks.it.md)
