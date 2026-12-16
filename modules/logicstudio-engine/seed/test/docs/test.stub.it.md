# Sostituto

`test.stub` · Test · [Test](./index.it.md) · versione 1

Prende il posto di un blocco reale in un test e **risponde con valori decisi da te**, senza fare quello che farebbe il blocco vero (leggere un file, chiamare un server, interrogare un dispositivo…). Tiene il posto, i collegamenti e le porte del blocco reale: il resto del programma non si accorge della differenza.

Come tutti i blocchi del modulo è **solo per i test**: va solo nella versione di test di uno schema (un test, file `.lstest` nella cartella `test/` del progetto), mai in uno schema vero. Il motore lo rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Un file che non c'è](#1-un-file-che-non-cè)
  - [2. Una risposta che cambia durante il test](#2-una-risposta-che-cambia-durante-il-test)
  - [3. Un server lento](#3-un-server-lento)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **imposta** (`set`) | qualsiasi | Cambia i valori che il sostituto dà. Un oggetto `{ "uscita": valore }` con nomi di uscite del blocco reale le cambia tutte; qualsiasi altro valore va sull'uscita scelta nelle Impostazioni (o sulla prima del blocco reale). Poi manda i valori. |
| **le porte del blocco reale** | come il blocco reale | Quando il sostituto prende il posto di un blocco, ha anche i suoi ingressi. Un valore su uno di questi lo fa rispondere (se **Risponde a ogni valore che arriva** è acceso). |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **le uscite del blocco reale** | come il blocco reale | Ogni uscita del blocco reale riceve il valore che le hai dato. Senza un blocco reale non ci sono uscite: collega un blocco con **Sostituisci nel test**. |
| **Exception** (`error`) | oggetto | Non usata da questo blocco. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Cosa risponde** (`values`) | oggetto JSON `{ "uscita": valore }` | `{}` | I valori per ogni uscita. Si può scrivere anche con righe `uscita = valore`. |
| **Uscita per un valore solo** (`port`) | testo | vuoto (la prima) | L'uscita che riceve un valore che arriva su **imposta** e non è un oggetto di uscite. |
| **Manda i suoi valori all'avvio** (`atStart`) | booleano | sì | Manda i valori appena parte il test. |
| **Risponde a ogni valore che arriva** (`reply`) | booleano | sì | Quando un valore arriva su un ingresso del blocco reale, manda i valori. |
| **Risponde dopo (secondi)** (`delay`) | da 0 a 3600 | 0 | Aspetta questo tempo (del test) prima di rispondere. |

## Come funziona

- Si usa in una **versione di test** di uno schema: nel menu di un blocco reale scegli **Sostituisci nel test** e poi **Sostituto**. Il blocco tiene posto, collegamenti e porte aggiunte (`b.real`); **Torna al blocco reale** lo rimette com'era.
- All'avvio il sostituto manda i valori delle Impostazioni (se **Manda i suoi valori all'avvio** è acceso). Poi risponde a ogni valore che arriva su un ingresso del blocco reale, con gli stessi valori, subito o dopo il tempo scelto.
- Un valore su **imposta** cambia i valori per le risposte successive e li manda subito. È il modo in cui un passo **Imposta** del test cambia quello che «dice il mondo» durante il test.
- Il tempo è quello **del test** (velocità 1, 10, 100 o Max): un ritardo di 5 secondi dura 5 secondi di test.
- I valori sono quelli che scrivi: niente è casuale.

## Esempi

### 1. Un file che non c'è

Un blocco che legge un file di configurazione, sostituito con una risposta fissa: `{ "testo": "soglia=30" }`. Il resto del programma lavora come se il file ci fosse.

```
[Sostituto di «Leggi file»] testo ──▶ testo [Estrai valore] ──▶ …
```

### 2. Una risposta che cambia durante il test

Un passo del test manda un valore su **imposta**: prima `{ "stato": "ok" }`, dopo dieci secondi `{ "stato": "allarme" }`. Il programma vede lo stato cambiare.

```
[Comando di test] valore ──▶ imposta [Sostituto] stato ──▶ stato [Programma]
```

### 3. Un server lento

**Risponde dopo (secondi)** a 3 e un valore `{ "codice": 200 }`: il programma riceve la risposta dopo 3 secondi di test, e un Timeout nel programma si può provare davvero.

## Errori

| Messaggio | Quando |
|---|---|
| Il blocco … si usa solo nei test | Il blocco è in uno schema vero, in Prova o in un programma attivo. |

## Vedi anche

- [Cattura](./test.capture.it.md), che sostituisce un blocco e conta le chiamate
- [Sensore simulato](./test.sensor.it.md), per un sensore con rumore e guasti
- [Segnale di test](./test.signal.it.md), per un segnale che cambia nel tempo
- [Comando di test](./test.command.it.md), per mandare valori al programma
- [Test](./index.it.md), tutti i blocchi del modulo
- [Come funziona un blocco](../../ide/blocks.it.md)
