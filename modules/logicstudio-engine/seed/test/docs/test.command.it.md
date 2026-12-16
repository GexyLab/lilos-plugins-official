# Comando di test

`test.command` · Test · [Test](./index.it.md) · versione 1

È un punto da cui un test **manda un valore dentro il programma**. I passi del test (per esempio il passo **Imposta**) o tu, mentre provi, scrivi un valore sull'ingresso e il blocco lo manda sull'uscita. Serve dove il programma aspetta qualcosa da fuori (un setpoint, un pulsante, un comando) e nello schema non c'è un blocco che lo dà.

Come tutti i blocchi del modulo è **solo per i test**: va solo nella versione di test di uno schema, mai in uno schema vero. Il motore lo rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Il setpoint di un regolatore](#1-il-setpoint-di-un-regolatore)
  - [2. Un pulsante](#2-un-pulsante)
  - [3. Una rampa](#3-una-rampa)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore da mandare. Lo scrive il passo **Imposta** di un test o lo manda un altro blocco. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore che è arrivato, uguale. |
| **Exception** (`error`) | oggetto | Non usata da questo blocco. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Valore all'avvio** (`initial`) | testo | vuoto (nessuno) | Un valore che il blocco manda appena parte il test. Si scrive come in una cella: `42`, `true`, `[1, 2]` (JSON) oppure un testo. |

## Come funziona

- Il blocco non cambia il valore: quello che entra su **valore** esce da **valore**.
- All'avvio manda il **Valore all'avvio**, se c'è. Così il programma parte con un valore noto, senza un passo.
- I passi del test lo raggiungono con la sua porta **valore**: un passo **Imposta** sul blocco manda il valore, un passo **Rampa**, **Onda** o **Da file CSV** ne manda una serie nel tempo.
- Il tempo è quello **del test**.

## Esempi

### 1. Il setpoint di un regolatore

Valore all'avvio `20`. Un passo **Imposta** a 60 secondi manda `25`: il regolatore cambia il suo obiettivo a metà test.

```
[Comando di test] valore ──▶ setpoint [Regolatore]
```

### 2. Un pulsante

Un passo **Imposta** manda `true` sull'ingresso **valore**: il programma vede un «pulsante premuto» come se fosse arrivato da una finestra.

### 3. Una rampa

Un passo **Rampa** da 0 a 100 in 60 secondi sul blocco: il programma riceve valori crescenti, uno ogni secondo, per provare come reagisce.

## Errori

| Messaggio | Quando |
|---|---|
| Il blocco … si usa solo nei test | Il blocco è in uno schema vero, in Prova o in un programma attivo. |

## Vedi anche

- [Segnale di test](./test.signal.it.md), per un segnale che cambia da solo
- [Sostituto](./test.stub.it.md), per sostituire un blocco reale
- [Sonda](./test.probe.it.md), per registrare quello che esce dal programma
- [Test](./index.it.md), tutti i blocchi del modulo
- [Come funziona un blocco](../../ide/blocks.it.md)
