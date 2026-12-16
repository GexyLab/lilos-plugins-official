# Ritardo (setTimeout)

`core.delay` · Tempo · [Blocchi di base](./index.it.md) · versione 1

Fa uscire ogni valore che arriva dopo un certo numero di secondi, senza cambiarlo.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Tre valori ravvicinati](#1-tre-valori-ravvicinati)
  - [2. Una spia che si spegne da sola](#2-una-spia-che-si-spegne-da-sola)
  - [3. Ritentare dopo un errore](#3-ritentare-dopo-un-errore)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore da far aspettare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Lo stesso valore, dopo l'attesa. |
| **Exception** (`error`) | oggetto | In pratica non succede. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Secondi** (`seconds`) | da 0 a 86400 (24 ore), anche con i decimali | 1 | Quanto aspetta ogni valore prima di uscire. |

## Come funziona

Ogni valore che arriva **aspetta per conto suo** e poi esce, uguale a come è arrivato.

- **Se arrivano altri valori mentre uno aspetta**, nessuno va perso e nessuna attesa ricomincia: ogni valore esce **Secondi** dopo il *suo* arrivo. Siccome l'attesa è la stessa per tutti, escono **nello stesso ordine** in cui sono arrivati e con le stesse distanze tra loro.
- Il blocco **non ferma il programma**: mentre i valori aspettano, gli altri blocchi (e lo stesso blocco Ritardo, per i valori nuovi) continuano a lavorare.
- Con **Secondi** = 0 il valore esce subito dopo che i blocchi hanno finito il lavoro che stavano facendo in quel momento. È utile per far arrivare un valore «dopo» gli altri: per esempio dopo i valori iniziali (vedi [All'avvio (main)](./core.onStart.it.md)).
- Un numero negativo vale 0. Se il campo **Secondi** resta **vuoto**, vale 0 (non 1).
- Quando il programma si ferma, i valori che stavano aspettando **vanno persi**. Vale anche per un programma attivo che riparte con il computer: un'attesa lunga non sopravvive alla ripartenza.
- Non c'è un limite a quanti valori possono aspettare insieme: tanti valori in arrivo con un'attesa lunga restano tutti in memoria fino all'uscita.

Se vuoi che un valore nuovo **sostituisca** quello che aspetta, usa [Debounce](./core.debounce.it.md); se vuoi **scartare** i valori troppo vicini, usa [Throttle](./core.throttle.it.md).

Per le regole generali vedi [Come funziona un blocco](../../ide/blocks.it.md).

## Esempi

### 1. Tre valori ravvicinati

**Secondi** = 0,3. Arrivano 1 al tempo 0, 2 dopo 0,1 secondi e 3 dopo 0,2 secondi:

| Arriva | Esce |
|---|---|
| 1 a 0 s | 1 a 0,3 s |
| 2 a 0,1 s | 2 a 0,4 s |
| 3 a 0,2 s | 3 a 0,5 s |

### 2. Una spia che si spegne da sola

Due collegamenti partono dallo stesso Pulsante:

```
[Pulsante: Chiama] premuto ──▶ accesa [Spia]
                   premuto ──▶ valore [Ritardo (setTimeout): 5 s] valore ──▶ invia [Valore Stringa: booleano "no"] valore ──▶ accesa [Spia]
```

Al clic la [Spia](../ui/ui.lamp.it.md) si accende (premuto vale sì) e 5 secondi dopo si spegne. Con due clic a 2 secondi di distanza, la spia si spegne 5 secondi dopo il **primo** clic (al secondo 5) e poi riceve un altro «no» al secondo 7. Se vuoi che resti accesa 5 secondi dopo l'**ultimo** clic, usa [Debounce](./core.debounce.it.md) al posto di Ritardo.

### 3. Ritentare dopo un errore

```
[HTTP (fetch)] Exception ──▶ valore [Ritardo (setTimeout): 10 s] valore ──▶ invia [HTTP (fetch)]
```

Se la [HTTP (fetch)](../net/net.request.it.md) non riesce, riprova da sola 10 secondi dopo. Attenzione: se non riesce mai, riprova per sempre ogni 10 secondi.

## Vedi anche

- [Debounce](./core.debounce.it.md) e [Throttle](./core.throttle.it.md)
- [Intervallo (setInterval)](./core.every.it.md)
- [Come funziona un blocco](../../ide/blocks.it.md)
