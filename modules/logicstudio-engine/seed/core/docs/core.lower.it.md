# Minuscolo (toLowerCase)

`core.lower` · Testo · [Blocchi di base](./index.it.md) · versione 1

Mette un testo tutto in minuscolo.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Cercare senza badare alle maiuscole](#1-cercare-senza-badare-alle-maiuscole)
  - [2. Un indirizzo email](#2-un-indirizzo-email)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **testo** (`text`) | testo | Il testo da mettere in minuscolo. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | testo | Il testo in minuscolo. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Come funziona

A ogni valore che arriva, il blocco lo manda su **risultato** in minuscolo.

Il valore che arriva viene prima scritto come testo: un numero con il punto (2,5 → `2.5`), i booleani come `true`/`false`, `null` come testo vuoto, oggetti e liste come JSON (la lista `[1,2,3]` diventa il testo `[1,2,3]`).

- Vale anche per le lettere accentate e di altri alfabeti: `CIAO È` → `ciao è`.
- Cifre, spazi e simboli restano come sono.

Per non badare alle maiuscole in [Contiene (includes)](./core.contains.it.md) o in un blocco [Confronto (== ≠ < >)](./core.compare.it.md), metti prima un blocco **Minuscolo** e scrivi **Cerca** in minuscolo.

## Esempi

### 1. Cercare senza badare alle maiuscole

```
[readFile: registro.txt] contenuto ──▶ testo [Minuscolo (toLowerCase)] risultato ──▶ testo [Contiene (includes): Cerca «errore»] risultato ──▶ condizione [If · Else]
```

Sia `Errore di rete` sia `ERRORE` trovano **errore**.

### 2. Un indirizzo email

`Mario.Rossi@Esempio.IT` → `mario.rossi@esempio.it`.

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [Maiuscolo (toUpperCase)](./core.upper.it.md) per il contrario
- [Template (formatta)](./core.format.it.md) e [Concat testo](./core.concat.it.md) per costruire testi
- [Funzioni stringa](./core.text.it.md), il vecchio blocco unico (obsoleto)
- [Come funziona un blocco](../../ide/blocks.it.md)
