# Coseno (Math.cos)

`core.cos` · Matematica · [Blocchi di base](./index.it.md) · versione 1

Calcola il coseno di un angolo **in radianti**.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Un'onda sfasata](#1-unonda-sfasata)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | numero | Il numero su cui lavorare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | numero | Il coseno, tra −1 e 1. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Come funziona

A ogni valore che arriva, il blocco lo converte in numero, fa l'operazione e manda il risultato su **risultato**.

La conversione segue le regole del blocco [Somma (+)](./core.add.it.md): `"2,5"` vale 2,5; `true` vale 1 e `false` 0; un testo vuoto e `null` valgono 0. Un valore che non si può convertire (`"ciao"`, un oggetto) **non** dà errore: il risultato è `NaN` («non è un numero»).

- 0 → 1; π (3,141592653589793) → −1.
- Gli angoli in gradi vanno prima convertiti in radianti: moltiplica per 0,017453292519943295 (π ÷ 180) con il blocco [Moltiplicazione (×)](./core.multiply.it.md).

## Esempi

### 1. Un'onda sfasata

Come per il [Seno](./core.sin.it.md), ma l'onda parte da 1 invece che da 0: con valore 0 il coseno dà 1.

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [Seno (Math.sin)](./core.sin.it.md)
- [Funzioni trigonometriche (Math.sin, Math.cos…)](../trig/trig.fn.it.md) per seno, coseno, tangente e altro con l'angolo in gradi (modulo [Trigonometria](../trig/index.it.md))
- [Angolo](../units/unit.angle.it.md) per passare da gradi a radianti (modulo [Grandezze e unità](../units/index.it.md))
- [Moltiplicazione (×)](./core.multiply.it.md)
- [Funzioni Math](./core.math.it.md), il vecchio blocco unico (obsoleto)
- [Come funziona un blocco](../../ide/blocks.it.md)
