# Cattura

`test.capture` · Test · [Test](./index.it.md) · versione 1

Prende il posto di un blocco reale che **fa qualcosa fuori dal programma** (manda un'email, scrive un file, comanda un'uscita, chiama un servizio) e, invece di farlo, **registra la chiamata**: quante volte è stato chiamato e con quale valore. Il test può poi verificare «è stata mandata una sola email» o «l'ultimo valore era 42». Se vuoi, risponde come il blocco vero (o con un errore), perché il programma vada avanti.

Come tutti i blocchi del modulo è **solo per i test**: va solo nella versione di test di uno schema, mai in uno schema vero. Il motore lo rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Una sola email](#1-una-sola-email)
  - [2. Il servizio risponde con un errore](#2-il-servizio-risponde-con-un-errore)
  - [3. Una risposta dopo un po'](#3-una-risposta-dopo-un-po)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **le porte del blocco reale** | come il blocco reale | Un valore su uno di questi ingressi è una **chiamata**: viene contata, registrata e il blocco risponde. |
| **risposta** (`reply`) | qualsiasi | Cambia quello che risponde. Un oggetto `{ "uscita": valore }` cambia più uscite; altri valori vanno sulla prima uscita del blocco reale. Nascosta di serie. |
| **fallisce con** (`testFail`) | testo | Da adesso il blocco fallisce con questo messaggio, come con **Fallisce con**; un testo vuoto lo fa tornare a rispondere. Lo usa il [pannello del test](./tests.it.md) con **Niente rete**. Nascosta di serie (dal modulo 2.2.0). |
| **risponde dopo (s)** (`testDelay`) | numero | Da adesso il blocco risponde dopo questi secondi (da 0 a 3600), al posto di **Risponde dopo**. Nascosta di serie (dal modulo 2.2.0). |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **chiamate** (`count`) | numero | Quante chiamate ci sono state finora. |
| **ultimo valore** (`last`) | qualsiasi | Il valore dell'ultima chiamata. |
| **le uscite del blocco reale** | come il blocco reale | La risposta, con i valori delle Impostazioni. |
| **Exception** (`error`) | oggetto | Se **Fallisce con** ha un testo: il blocco risponde con questo errore invece che con i valori. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Cosa risponde** (`values`) | oggetto JSON `{ "uscita": valore }` | `{}` | I valori che il blocco manda sulle uscite del blocco reale dopo una chiamata. Si può scrivere anche con righe `uscita = valore`. |
| **Fallisce con** (`fail`) | testo | vuoto (non fallisce) | Un messaggio: il blocco risponde con un errore (dalla porta **Exception**) invece di dare i valori. |
| **Risponde dopo (secondi)** (`delay`) | da 0 a 3600 | 0 | Aspetta questo tempo (del test) prima di rispondere. |

## Come funziona

- Si usa in una **versione di test** di uno schema: nel menu del blocco reale scegli **Sostituisci nel test** e poi **Cattura**. Il blocco tiene posto, collegamenti e porte del blocco reale; **Torna al blocco reale** lo rimette com'era.
- A ogni chiamata il blocco conta, tiene il valore e lo comunica al test, che lo registra nel report. Un passo **Verifica** del test può leggerlo come fonte **cattura** (il valore, o con la misura **conteggio** il numero di chiamate).
- Poi risponde: con un errore se **Fallisce con** ha un testo, altrimenti con i valori delle Impostazioni (subito o dopo il tempo scelto).
- Il blocco vero **non gira**: niente esce dal programma.

## Esempi

### 1. Una sola email

Il blocco «Manda email» è sostituito da una Cattura. Un passo di verifica del test controlla che le **chiamate** siano 1 dopo che il programma ha visto l'allarme.

```
[Allarme] ──▶ [Cattura di «Manda email»] chiamate ──▶ valore [Sonda]
```

### 2. Il servizio risponde con un errore

**Fallisce con**: `Servizio non disponibile`. Il blocco manda l'errore dalla porta **Exception**: si prova il ramo di gestione dell'errore del programma.

### 3. Una risposta dopo un po'

Valori `{ "codice": 200 }`, **Risponde dopo** 2 secondi: il programma riceve la risposta dopo 2 secondi di test.

## Errori

| Messaggio | Quando |
|---|---|
| (il testo di **Fallisce con**) | Esce dalla porta **Exception** a ogni chiamata, se il campo ha un testo. |
| Il blocco … si usa solo nei test | Il blocco è in uno schema vero, in Prova o in un programma attivo. |

## Vedi anche

- [Sostituto](./test.stub.it.md), per risposte senza conteggio
- [Sonda](./test.probe.it.md), per registrare un valore nel report
- [Verifica](./test.check.it.md), per controllare i valori che passano nel programma
- [Test](./index.it.md), tutti i blocchi del modulo
- [Come funziona un blocco](../../ide/blocks.it.md)
