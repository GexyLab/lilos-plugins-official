# Contiene (includes)

`core.contains` · Testo · [Blocchi di base](./index.it.md) · versione 1

Controlla se un testo contiene una parola o una frase: manda sì o no.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Controllare una parola](#1-controllare-una-parola)
  - [2. Un indirizzo email](#2-un-indirizzo-email)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **testo** (`text`) | testo | Il testo in cui cercare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | booleano | Sì se il testo contiene **Cerca**, no altrimenti. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Cerca** (`find`) | un testo | vuoto | Il testo da cercare. |

## Come funziona

A ogni valore che arriva, il blocco controlla se contiene **Cerca** e manda il booleano su **risultato**.

Il valore che arriva viene prima scritto come testo: un numero con il punto (2,5 → `2.5`), i booleani come `true`/`false`, `null` come testo vuoto, oggetti e liste come JSON (la lista `[1,2,3]` diventa il testo `[1,2,3]`).

- Cerca **esattamente** il testo di **Cerca**: le maiuscole contano (`Mondo` non trova `mondo`). Per non badarci, metti prima [Minuscolo (toLowerCase)](./core.lower.it.md) e scrivi **Cerca** in minuscolo.
- Con **Cerca** vuoto il risultato è sempre **sì**.
- **Cerca** non ha caratteri speciali né «jolly»: `.` cerca proprio un punto.
- **Cerca** si scrive in un campo di una riga: non puoi cercare un «a capo».

## Esempi

### 1. Controllare una parola

Cerca `errore`:

```
[readFile: registro.txt] contenuto ──▶ testo [Contiene (includes)] risultato ──▶ condizione [If · Else]
```

Se il file contiene `... errore di rete ...` il risultato è **sì**; se contiene `Errore` (con la maiuscola), è **no**.

### 2. Un indirizzo email

Cerca `@`: `mario@esempio.it` → **sì**; `mario` → **no**.

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [Sostituisci (replaceAll)](./core.replace.it.md) per cambiare quello che trovi
- [Minuscolo (toLowerCase)](./core.lower.it.md) per cercare senza badare alle maiuscole
- [Switch · Case](./core.switch.it.md) per riconoscere un testo tra molti
- [Split](../collections/coll.split.it.md) per spezzare un testo in una lista
- [Template (formatta)](./core.format.it.md) e [Concat testo](./core.concat.it.md) per costruire testi
- [Funzioni stringa](./core.text.it.md), il vecchio blocco unico (obsoleto)
- [Come funziona un blocco](../../ide/blocks.it.md)
