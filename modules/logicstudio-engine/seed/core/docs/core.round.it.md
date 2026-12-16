# Arrotonda (Math.round)

`core.round` · Matematica · [Blocchi di base](./index.it.md) · versione 1

Arrotonda un numero all'intero più vicino, o al numero di **Decimali** scelto.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Un prezzo con due decimali](#1-un-prezzo-con-due-decimali)
  - [2. Un numero intero](#2-un-numero-intero)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | numero | Il numero su cui lavorare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | numero | All'intero più vicino, o al numero di **Decimali** scelto. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Decimali** (`decimals`) | da 0 a 10 | 0 | Quanti decimali tenere. Vuoto vale 0. |

## Come funziona

A ogni valore che arriva, il blocco lo converte in numero, fa l'operazione e manda il risultato su **risultato**.

La conversione segue le regole del blocco [Somma (+)](./core.add.it.md): `"2,5"` vale 2,5; `true` vale 1 e `false` 0; un testo vuoto e `null` valgono 0. Un valore che non si può convertire (`"ciao"`, un oggetto) **non** dà errore: il risultato è `NaN` («non è un numero»).

- Un ,5 esatto va **verso l'alto** (verso +∞): 2,5 → 3, ma −2,5 → **−2**.
- Con **Decimali** il numero viene moltiplicato, arrotondato e diviso: per i numeri che il computer non sa scrivere esattamente il risultato può sorprendere. Per esempio 1,005 con 2 decimali dà **1**, non 1,01, perché per il computer 1,005 è in realtà 1,00499999…
- **Decimali** vale da 0 a 10 e vuoto vale 0. Un valore con la virgola (per esempio 1,5) viene arrotondato a un numero intero di decimali: 1,5 → 2 decimali.

## Esempi

### 1. Un prezzo con due decimali

```
[Divisione (÷ %)] risultato ──▶ valore [Arrotonda (Math.round): 2 decimali] risultato ──▶ valore [Valore: prezzo]
```

100 ÷ 3 = 33,333333333333336 → 33,33. 0,1 + 0,2 = 0,30000000000000004 → 0,3.

### 2. Un numero intero

Con 0 decimali: 2,4 → 2; 2,5 → 3; −2,5 → −2.

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [Arrotonda per difetto (Math.floor)](./core.floor.it.md) e [Arrotonda per eccesso (Math.ceil)](./core.ceil.it.md) per arrotondare sempre in un verso
- [Clamp (limita)](./core.clamp.it.md) per tenere un numero tra un minimo e un massimo
- [Template (formatta)](./core.format.it.md) per scrivere un numero dentro un testo
- [Moltiplicazione (×)](./core.multiply.it.md), [Divisione (÷ %)](./core.divide.it.md)
- [Funzioni Math](./core.math.it.md), il vecchio blocco unico (obsoleto)
- [Come funziona un blocco](../../ide/blocks.it.md)
