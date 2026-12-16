# Logaritmo naturale (Math.log)

`core.ln` · Matematica · [Blocchi di base](./index.it.md) · versione 1

Calcola il logaritmo naturale (in base *e*) di un numero.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Il contrario dell'esponenziale](#1-il-contrario-dellesponenziale)
  - [2. Esempi](#2-esempi)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | numero | Il numero su cui lavorare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | numero | Il logaritmo naturale. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Come funziona

A ogni valore che arriva, il blocco lo converte in numero, fa l'operazione e manda il risultato su **risultato**.

La conversione segue le regole del blocco [Somma (+)](./core.add.it.md): `"2,5"` vale 2,5; `true` vale 1 e `false` 0; un testo vuoto e `null` valgono 0. Un valore che non si può convertire (`"ciao"`, un oggetto) **non** dà errore: il risultato è `NaN` («non è un numero»).

- *e* (2,718281828459045) → 1; 1 → 0.
- Lo zero dà −∞ e un numero negativo dà `NaN` («non è un numero»): −1 → NaN. Nessun errore.

## Esempi

### 1. Il contrario dell'esponenziale

Il logaritmo di *e* elevato a 3 è 3: [Esponenziale (Math.exp)](./core.exp.it.md) e questo blocco si annullano a vicenda.

### 2. Esempi

1 → 0; 0 → −∞.

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [Esponenziale (Math.exp)](./core.exp.it.md), il contrario
- [Logaritmi (Math.log)](../functions/fn.log.it.md) per altre basi (modulo [Funzioni e derivate](../functions/index.it.md))
- [Funzioni Math](./core.math.it.md), il vecchio blocco unico (obsoleto)
- [Come funziona un blocco](../../ide/blocks.it.md)
