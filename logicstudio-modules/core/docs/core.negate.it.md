# Cambia segno (−x)

`core.negate` · Matematica · [Blocchi di base](./index.it.md) · versione 1

Manda il numero con il segno opposto.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Rendere negativo un numero](#1-rendere-negativo-un-numero)
  - [2. Tornare positivo](#2-tornare-positivo)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | numero | Il numero su cui lavorare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | numero | Il numero con il segno opposto. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Come funziona

A ogni valore che arriva, il blocco lo converte in numero, fa l'operazione e manda il risultato su **risultato**.

La conversione segue le regole del blocco [Somma (+)](./core.add.it.md): `"2,5"` vale 2,5; `true` vale 1 e `false` 0; un testo vuoto e `null` valgono 0. Un valore che non si può convertire (`"ciao"`, un oggetto) **non** dà errore: il risultato è `NaN` («non è un numero»).

- 5 → −5; −5 → 5.

## Esempi

### 1. Rendere negativo un numero

5 → −5.

### 2. Tornare positivo

−5 → 5.

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [Valore assoluto (Math.abs)](./core.abs.it.md) per togliere il segno
- [Sottrazione (−)](./core.subtract.it.md)
- [Funzioni Math](./core.math.it.md), il vecchio blocco unico (obsoleto)
- [Come funziona un blocco](../../ide/blocks.it.md)
