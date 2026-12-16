# Impianto

`test.plant` · Test · [Test](./index.it.md) · versione 1

È il **modello dell'impianto** per i test ad anello chiuso: sta intorno al programma e ne imita la risposta. Il programma gli manda un comando **u** (per esempio la potenza di una resistenza) e il modello calcola l'uscita **y** (la temperatura), che il programma legge come se fosse quella vera. Così si prova un regolatore senza impianto.

Come tutti i blocchi del modulo è **solo per i test**: va solo nella versione di test di uno schema, mai in uno schema vero. Il motore lo rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Un forno di primo ordine](#1-un-forno-di-primo-ordine)
  - [2. Con tempo morto e rumore](#2-con-tempo-morto-e-rumore)
  - [3. Un'equazione](#3-unequazione)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **ingresso u** (`u`) | numero | Il comando dell'impianto. Il modello lo usa dopo il tempo morto. |
| **azzera** (`reset`) | impulso | Riporta il modello allo stato iniziale. Nascosta di serie. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **uscita y** (`y`) | numero | L'uscita del modello, con il rumore di misura. Esce all'avvio e a ogni passo. |
| **Exception** (`error`) | oggetto | Equazione non valida, ingresso non numerico o modello che diverge. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Modello** (`mode`) | Primo ordine (K, τ), Secondo ordine (K, ωn, ζ), Integratore (K), Equazione dy/dt = f(y, u, t) | Primo ordine | Il tipo di modello. |
| **Guadagno K** (`K`) | numero | 1 | Il guadagno. Si vede con primo ordine, secondo ordine e integratore. |
| **Costante di tempo τ (s)** (`tau`) | 0,001 o più | 10 | Con il primo ordine. |
| **Pulsazione naturale ωn (rad/s)** (`wn`) | 0,0001 o più | 1 | Con il secondo ordine. |
| **Smorzamento ζ** (`zeta`) | 0 o più | 0,7 | Con il secondo ordine. |
| **dy/dt =** (`expr`) | testo | `-y + u` | Con l'equazione: un'espressione nelle variabili `y`, `u` e `t`. |
| **Tempo morto (s)** (`dead`) | da 0 a 3600 | 0 | Il ritardo con cui il modello vede il comando. |
| **Uscita iniziale y(0)** (`y0`) | numero | 0 | Il valore di y all'inizio e dopo un azzeramento. |
| **Rumore di misura (deviazione standard)** (`noise`) | 0 o più | 0 | Rumore sommato all'uscita (non entra nel modello). |
| **Passo (secondi)** (`step`) | da 0,001 a 60 | 0,1 | Ogni quanto il modello avanza e manda y. |

## Come funziona

- I modelli: **primo ordine** `dy/dt = (K·u − y) / τ`; **secondo ordine** `y'' = ωn²·(K·u − y) − 2ζωn·y'`; **integratore** `dy/dt = K·u`; **equazione** `dy/dt = f(y, u, t)` scritta come testo, per esempio `-y + u` o `-0.5*y + 2*u*sin(t)`. La virgola decimale è accettata.
- Il modello avanza ogni **Passo** con il metodo di **Runge-Kutta del quarto ordine** (RK4), tenendo u costante nel passo. Dopo ogni passo manda y.
- **Tempo morto**: il comando arriva al modello dopo questo tempo. Fino ad allora il modello vede l'ultimo comando più vecchio del tempo morto (all'inizio, 0).
- Il **rumore di misura** viene sommato a y quando esce, con numeri casuali del **seme** del test: lo stesso test dà gli stessi valori. Il rumore non entra nell'equazione.
- Il tempo è quello **del test**: velocità 1, 10, 100 o Max.
- Di solito sta in uno **schema del modello** del test (uno schema che esiste solo nel test), collegato all'uscita del regolatore e all'ingresso del sensore del programma.

## Esempi

### 1. Un forno di primo ordine

K = 2, τ = 60 s, y(0) = 20. Il programma manda la potenza su **u** e legge la temperatura su **y**: con `u` costante a 10, dopo circa 4τ (4 minuti) la temperatura si ferma a K·u = 20.

```
[Regolatore] uscita ──▶ u [Impianto] y ──▶ misura [Regolatore]
```

### 2. Con tempo morto e rumore

Primo ordine, τ = 30, tempo morto 5 s, rumore 0,2: il regolatore vede la risposta in ritardo e disturbata, come sull'impianto vero.

### 3. Un'equazione

`dy/dt =` `-0.1*y + 0.5*u - 0.02`: un serbatoio che si svuota da solo. Con `u` costante a 0, y scende fino a un valore negativo, e il modello può divergere se l'equazione è instabile.

## Errori

| Messaggio | Quando |
|---|---|
| Equazione dell'impianto: … | L'equazione scritta non è valida (il resto del messaggio dice perché). All'avvio. |
| L'ingresso u deve essere un numero | Un valore non numerico arriva su **ingresso u**. |
| L'uscita dell'impianto non è più un numero finito: il modello diverge | Il calcolo non è più un numero (instabilità): il modello riparte dall'inizio. |
| Il blocco … si usa solo nei test | Il blocco è in uno schema vero, in Prova o in un programma attivo. |

## Vedi anche

- [Sensore simulato](./test.sensor.it.md), per letture con rumore e guasti senza modello
- [Sonda](./test.probe.it.md), per registrare y nel report
- [Verifica](./test.check.it.md), per controllare che il programma porti y al valore voluto
- [Fine del test](./test.end.it.md), per chiudere lo scenario quando y arriva al valore
- [Test](./index.it.md), tutti i blocchi del modulo
- [Come funziona un blocco](../../ide/blocks.it.md)
