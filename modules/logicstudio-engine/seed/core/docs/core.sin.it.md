# Seno (Math.sin)

`core.sin` · Matematica · [Blocchi di base](./index.it.md) · versione 1

Calcola il seno di un angolo **in radianti**.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Un'onda](#1-unonda)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | numero | Il numero su cui lavorare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | numero | Il seno, tra −1 e 1. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Come funziona

A ogni valore che arriva, il blocco lo converte in numero, fa l'operazione e manda il risultato su **risultato**.

La conversione segue le regole del blocco [Somma (+)](./core.add.it.md): `"2,5"` vale 2,5; `true` vale 1 e `false` 0; un testo vuoto e `null` valgono 0. Un valore che non si può convertire (`"ciao"`, un oggetto) **non** dà errore: il risultato è `NaN` («non è un numero»).

- 0 → 0; π/2 (1,5707963267948966) → 1.
- Gli angoli in gradi vanno prima convertiti in radianti: moltiplica per 0,017453292519943295 (π ÷ 180) con il blocco [Moltiplicazione (×)](./core.multiply.it.md).

## Esempi

### 1. Un'onda

Collega un blocco [Incrementa (++)](./core.increment.it.md) a **valore**: a ogni passo il risultato oscilla tra −1 e 1 (con passo 0,1 il contatore manda 0,1, 0,2, 0,3… e il seno 0,0998…, 0,1986…, 0,2955…).

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [Coseno (Math.cos)](./core.cos.it.md)
- [Funzioni trigonometriche (Math.sin, Math.cos…)](../trig/trig.fn.it.md) per seno, coseno, tangente e altro con l'angolo in gradi (modulo [Trigonometria](../trig/index.it.md))
- [Angolo](../units/unit.angle.it.md) per passare da gradi a radianti (modulo [Grandezze e unità](../units/index.it.md))
- [Moltiplicazione (×)](./core.multiply.it.md)
- [Funzioni Math](./core.math.it.md), il vecchio blocco unico (obsoleto)
- [Come funziona un blocco](../../ide/blocks.it.md)
