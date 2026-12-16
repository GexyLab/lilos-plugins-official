# Sonda

`test.probe` · Test · [Test](./index.it.md) · versione 1

Registra un valore che passa in un punto del programma, per il **report** del test (come una serie nel tempo) e per i **controlli dei passi** (con la fonte «sonda» e il suo nome). Non cambia il valore: lo lascia passare.

Come tutti i blocchi del modulo è **solo per i test**: va solo nella versione di test di uno schema, mai in uno schema vero. Il motore lo rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. La temperatura nel report](#1-la-temperatura-nel-report)
  - [2. Un controllo in un passo](#2-un-controllo-in-un-passo)
  - [3. Un valore interno](#3-un-valore-interno)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore da registrare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Lo stesso valore, senza cambiamenti. Nascosta di serie. |
| **Exception** (`error`) | oggetto | Non usata da questo blocco. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Nome** (`name`) | testo | vuoto (il nome del blocco) | Il nome con cui compare nel report e nei passi del test. |

## Come funziona

- A ogni valore che arriva, il blocco lo registra con il tempo del test e lo manda avanti. Il programma non cambia.
- Nel **report** ogni sonda è una **serie** (valori nel tempo, al massimo 2000 punti), che l'IDE disegna come grafico.
- Nei **passi** del test una Sonda è una **fonte**: «sonda» con il suo **Nome**. Un passo **Verifica** o una condizione di attesa possono controllarne l'ultimo valore, oppure aspettare che arrivi un valore che va bene.
- Se due sonde hanno lo stesso nome, vale l'ultima che ha mandato un valore. Dai nomi diversi.
- Il tempo è quello **del test**.

## Esempi

### 1. La temperatura nel report

Una Sonda `temperatura` sul sensore: il report ha la curva della temperatura per tutto lo scenario.

```
[Sensore] valore ──▶ valore [Sonda «temperatura»] valore ──▶ valore [Regolatore]
```

### 2. Un controllo in un passo

Un passo **Verifica** con fonte sonda `temperatura`, «tra 19 e 21» entro 120 secondi: il test passa se la temperatura arriva a regime in tempo.

### 3. Un valore interno

Una Sonda sul risultato di un calcolo del programma, fuori da ogni finestra: si vede nel report senza collegare una finestra o una console.

## Errori

| Messaggio | Quando |
|---|---|
| Il blocco … si usa solo nei test | Il blocco è in uno schema vero, in Prova o in un programma attivo. |

## Vedi anche

- [Verifica](./test.check.it.md), che controlla ogni valore e dà il verdetto
- [Cattura](./test.capture.it.md), che registra le chiamate a un blocco sostituito
- [Impianto](./test.plant.it.md), per chiudere l'anello
- [Test](./index.it.md), tutti i blocchi del modulo
- [Come funziona un blocco](../../ide/blocks.it.md)
