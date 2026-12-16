# Segnale di test

`test.signal` · Test · [Test](./index.it.md) · versione 1

Prende il posto di un ingresso reale in un test e produce un **segnale che cambia nel tempo**: sinusoide, onda quadra, triangolare, dente di sega, gradino, rampa, impulsi o numeri casuali. Serve a dare al programma un ingresso con una forma nota.

Come tutti i blocchi del modulo è **solo per i test**: va solo nella versione di test di uno schema, mai in uno schema vero. Il motore lo rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Una sinusoide per provare un filtro](#1-una-sinusoide-per-provare-un-filtro)
  - [2. Un gradino](#2-un-gradino)
  - [3. Un segnale che si accende a comando](#3-un-segnale-che-si-accende-a-comando)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **acceso** (`on`) | booleano | `vero` fa partire il segnale (da zero), `falso` lo ferma. |
| **ampiezza** (`amplitude`) | numero | Cambia l'ampiezza. Nascosta di serie. |
| **livello** (`offset`) | numero | Cambia il livello (il valore intorno a cui oscilla). Nascosta di serie. |
| **periodo (s)** (`period`) | numero | Cambia il periodo. Nascosta di serie. |
| **le porte del blocco reale** | come il blocco reale | Un valore su uno di questi ingressi manda subito il valore del segnale in quel momento (se il segnale è acceso). |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | numero | Il valore del segnale. Va anche sull'uscita del blocco reale scelta nelle Impostazioni (o sulla prima). |
| **Exception** (`error`) | oggetto | Non usata da questo blocco. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Forma** (`shape`) | Sinusoide, Onda quadra, Triangolare, Dente di sega, Gradino (dopo un periodo), Rampa, Impulsi, Casuale | Sinusoide | La forma del segnale. |
| **Ampiezza** (`amplitude`) | numero | 1 | Quanto il segnale si allontana dal livello. |
| **Livello** (`offset`) | numero | 0 | Il valore intorno a cui il segnale oscilla. |
| **Periodo (secondi)** (`period`) | 0,001 o più | 10 | La durata di un ciclo. |
| **Tempo acceso (%)** (`duty`) | da 0 a 100 | 50 | Per gli **Impulsi**: la parte del periodo in cui il segnale è alto. Si vede solo con la forma Impulsi. |
| **Un valore ogni (secondi)** (`every`) | da 0,01 a 3600 | 0,5 | Ogni quanto manda un valore. |
| **Per (secondi, 0: sempre)** (`duration`) | 0 o più | 0 | Dopo quanto tempo il segnale si ferma. |
| **Parte da solo** (`atStart`) | booleano | sì | Parte appena parte il test, senza aspettare **acceso**. |
| **Uscita del blocco reale** (`port`) | testo | vuoto (la prima) | Su quale uscita del blocco reale va il valore. |

## Come funziona

- Si usa in una **versione di test** di uno schema: nel menu del blocco reale scegli **Sostituisci nel test** e poi **Segnale di test**. Il blocco tiene posto, collegamenti e porte del blocco reale; **Torna al blocco reale** lo rimette com'era.
- Quando parte, il tempo del segnale è zero e manda subito un valore, poi uno ogni **Un valore ogni** secondi. Con **Per** maggiore di 0, si ferma dopo quel tempo.
- Le forme, con `A` ampiezza, `C` livello, `P` periodo: sinusoide `C + A·sin(2πt/P)`; onda quadra `C + A` per metà periodo e `C − A` per l'altra metà; triangolare e dente di sega tra `C − A` e `C + A`; **gradino** `C` fino a un periodo e poi `C + A`; **rampa** `C + A·t/P`; **impulsi** `C + A` per la quota di **Tempo acceso** e `C` per il resto; **casuale** un numero tra `C − A` e `C + A`.
- Il tempo è quello **del test** e i numeri casuali vengono dal **seme** del test: lo stesso test dà gli stessi valori.

## Esempi

### 1. Una sinusoide per provare un filtro

Forma Sinusoide, ampiezza 5, livello 20, periodo 60 s, un valore ogni 1 s: il programma riceve un'onda lenta intorno a 20.

```
[Segnale di test] valore ──▶ valore [Filtro] ──▶ valore [Sonda]
```

### 2. Un gradino

Forma Gradino, ampiezza 10, periodo 30: il segnale resta a 0 per 30 secondi e poi va a 10. Si vede come reagisce il programma.

### 3. Un segnale che si accende a comando

**Parte da solo** spento. Un [Comando di test](./test.command.it.md) con `vero` sull'ingresso **acceso** lo fa partire; con `falso` lo ferma.

```
[Comando di test] valore ──▶ acceso [Segnale di test] valore ──▶ [Programma]
```

## Errori

| Messaggio | Quando |
|---|---|
| ampiezza: serve un numero (o livello, periodo) | Un valore non numerico arriva su **ampiezza**, **livello** o **periodo (s)**: il messaggio porta il nome della porta. |
| Il blocco … si usa solo nei test | Il blocco è in uno schema vero, in Prova o in un programma attivo. |

## Vedi anche

- [Sensore simulato](./test.sensor.it.md), per letture con rumore e guasti
- [Sostituto](./test.stub.it.md), per risposte fisse
- [Comando di test](./test.command.it.md), per accendere il segnale a comando
- [Sonda](./test.probe.it.md), per registrare quello che il programma fa del segnale
- [Test](./index.it.md), tutti i blocchi del modulo
- [Come funziona un blocco](../../ide/blocks.it.md)
