# Verifica

`test.check` · Test · [Test](./index.it.md) · versione 1

**Controlla ogni valore che arriva** con una condizione (uguale a, minore di, tra due valori, contiene, è di un tipo…) e dà il verdetto nel report del test. Il blocco manda anche, a ogni valore, `vero` o `falso` su **va bene**, per usarlo nel programma di prova.

Come tutti i blocchi del modulo è **solo per i test**: va solo nella versione di test di uno schema, mai in uno schema vero. Il motore lo rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. La temperatura resta nei limiti](#1-la-temperatura-resta-nei-limiti)
  - [2. Arriva almeno un allarme](#2-arriva-almeno-un-allarme)
  - [3. Non deve succedere](#3-non-deve-succedere)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore da controllare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **va bene** (`pass`) | booleano | `vero` se il valore passa il controllo, `falso` altrimenti. Esce a ogni valore. |
| **Exception** (`error`) | oggetto | Non usata da questo blocco. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Nome** (`name`) | testo | vuoto (il nome del blocco) | Il nome nel report. |
| **Il valore** (`op`) | è uguale a, è diverso da, è minore di, è al massimo, è maggiore di, è almeno, è tra, contiene, corrisponde a (espressione regolare), è del tipo, arriva (qualsiasi), non arriva mai | è uguale a | La condizione. |
| **Atteso** (`value`) | testo | vuoto | Il valore da confrontare (o il tipo: `number`, `text`, `bool`, `list`, `object`, `null`). Non c'è con **arriva** e **non arriva mai**. |
| **Fino a** (`value2`) | testo | vuoto | L'altro estremo, con **è tra**. |
| **Tolleranza** (`tolerance`) | 0 o più | 0 | Di quanto un numero può differire, con **è uguale a**, **è diverso da** e **contiene**. |
| **Va bene se** (`mode`) | ogni valore va bene, almeno un valore va bene, l'ultimo valore va bene, nessun valore va bene | ogni valore va bene | Come i risultati dei singoli valori fanno il verdetto. |

## Come funziona

- All'avvio la Verifica si dichiara al test: nel report compare con il suo **Nome** e la condizione scritta in parole, anche se non arriva mai nessun valore.
- Ad ogni valore, la condizione dà `vero` o `falso`: il valore esce dalla porta **va bene** e il test lo conta.
- Il **verdetto** nel report dipende da **Va bene se**: *ogni valore* (tutti passano, e ne è arrivato almeno uno); *almeno un valore* (uno basta); *l'ultimo valore* (l'ultimo passa); *nessun valore* (nessuno passa: serve per «non deve succedere»).
- **Atteso** e **Fino a** si scrivono come in una cella: `42`, `2,5`, `true`, un testo. I numeri si confrontano anche se sono scritti come testo; con la **Tolleranza** si accetta una differenza. Con **è tra** l'ordine dei due estremi non conta. **Contiene** cerca un testo (senza distinguere maiuscole) o un elemento in una lista. **Corrisponde a** usa un'espressione regolare.
- Uno scenario **passa** solo se non c'è nessun passo fallito e nessuna Verifica fallita. Con un blocco [Fine del test](./test.end.it.md) vale anche il suo verdetto.
- Il tempo è quello **del test**.

## Esempi

### 1. La temperatura resta nei limiti

Condizione **è tra** 18 e 25, **ogni valore va bene**: il test fallisce, e il report dice il primo valore fuori e quando, se la temperatura esce dai limiti.

```
[Sensore] valore ──▶ valore [Verifica «temperatura»]
```

### 2. Arriva almeno un allarme

Condizione **è uguale a** `true`, **almeno un valore va bene**, sull'uscita allarme del programma: passa se l'allarme scatta almeno una volta.

### 3. Non deve succedere

Condizione **è uguale a** `true`, **nessun valore va bene** su un'uscita «errore»: il test fallisce se l'errore si accende anche una volta. Il report dice quante volte è successo.

## Errori

| Messaggio | Quando |
|---|---|
| Non è arrivato nessun valore | Nel report: una Verifica non ha mai ricevuto un valore (tranne con **nessun valore va bene**). |
| Valore che non va: … a … s | Nel report, con **ogni valore va bene**: il primo valore fuori dalla condizione e il momento. |
| È successo … volte | Nel report, con **nessun valore va bene**: quanti valori passavano la condizione. |
| Il blocco … si usa solo nei test | Il blocco è in uno schema vero, in Prova o in un programma attivo. |

## Vedi anche

- [Sonda](./test.probe.it.md), per registrare un valore senza giudicarlo
- [Fine del test](./test.end.it.md), per chiudere lo scenario con un verdetto
- [Impianto](./test.plant.it.md), per chiudere l'anello
- [Test](./index.it.md), tutti i blocchi del modulo
- [Come funziona un blocco](../../ide/blocks.it.md)
