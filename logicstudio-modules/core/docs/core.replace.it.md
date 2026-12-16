# Sostituisci (replaceAll)

`core.replace` · Testo · [Blocchi di base](./index.it.md) · versione 1

Sostituisce ogni volta che compare una parola o una frase con un'altra.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Cambiare il formato di una data](#1-cambiare-il-formato-di-una-data)
  - [2. Un numero con la virgola](#2-un-numero-con-la-virgola)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **testo** (`text`) | testo | Il testo da cambiare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | testo | Il testo con le sostituzioni fatte. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Cerca** (`find`) | un testo | vuoto | Il testo da cercare. |
| **Sostituisci con** (`with`) | un testo | vuoto | Il testo da mettere al suo posto. |

## Come funziona

A ogni valore che arriva, il blocco sostituisce **tutte** le volte che **Cerca** compare con **Sostituisci con** e manda il testo su **risultato**.

Il valore che arriva viene prima scritto come testo: un numero con il punto (2,5 → `2.5`), i booleani come `true`/`false`, `null` come testo vuoto, oggetti e liste come JSON (la lista `[1,2,3]` diventa il testo `[1,2,3]`).

- Cerca **esattamente** com'è scritto: le maiuscole contano e non ci sono caratteri speciali o «jolly». Con Cerca `.` e Sostituisci con vuoto, `a.b.c` → `abc`.
- Con **Sostituisci con** vuoto, il testo trovato viene tolto.
- Con **Cerca** vuoto, **Sostituisci con** finisce tra ogni lettera: con Sostituisci con `-`, `abc` → `a-b-c`.
- Se **Cerca** non compare, il testo esce uguale.
- **Cerca** e **Sostituisci con** si scrivono in un campo di una riga: non puoi cercare un «a capo».

## Esempi

### 1. Cambiare il formato di una data

Cerca `-`, Sostituisci con `/`: `2026-11-11` → `2026/11/11`.

### 2. Un numero con la virgola

```
[Arrotonda (Math.round): 2 decimali] risultato ──▶ testo [Sostituisci (replaceAll)] risultato ──▶ testo [Etichetta: prezzo]
```

Cerca `.`, Sostituisci con `,`: il numero 12,75 arriva come `12.75` e diventa `12,75`.

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [Contiene (includes)](./core.contains.it.md) per sapere se una parola c'è
- [Cast in numero (Number())](./core.toNumber.it.md) per trasformare un testo in numero
- [Template (formatta)](./core.format.it.md) e [Concat testo](./core.concat.it.md) per costruire testi
- [Funzioni stringa](./core.text.it.md), il vecchio blocco unico (obsoleto)
- [Come funziona un blocco](../../ide/blocks.it.md)
