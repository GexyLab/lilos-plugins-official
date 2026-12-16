# Concat liste

`coll.concat` · Liste · [Liste e matrici](./index.it.md) · versione 1

Mette in fila due o più liste e ne fa una sola.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Porte aggiuntive](#porte-aggiuntive)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Due liste](#1-due-liste)
  - [2. Tre liste con un ingresso aggiunto](#2-tre-liste-con-un-ingresso-aggiunto)
  - [3. Righe di due matrici una sotto l'altra](#3-righe-di-due-matrici-una-sotto-laltra)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **a** | lista | La prima lista. |
| **b** | lista | La seconda lista, messa dopo **a**. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | lista | Gli elementi di **a**, poi quelli di **b**, poi quelli degli ingressi aggiunti, nell'ordine. |
| **Exception** (`error`) | oggetto | Un ingresso non è una lista, o il risultato è troppo lungo. |

## Porte aggiuntive

Nelle **Proprietà**, sezione **Porte**, puoi aggiungere fino a 16 ingressi in più, di tipo lista, chiamati con le lettere che seguono (**c**, **d**, **e**…). Si vedono in corsivo sul blocco. Le loro liste vanno in fondo, nell'ordine degli ingressi nelle Proprietà. Vedi [Come funziona un blocco](../../ide/blocks.it.md).

## Come funziona

A ogni valore nuovo su un ingresso il blocco rifà l'unione con l'ultimo valore di ogni ingresso.

- **Nessun ingresso è obbligatorio**: gli ingressi che non hanno ancora ricevuto niente vengono saltati. Con solo **a** = `[1, 2]` il risultato è `[1, 2]`; con solo **b** = `[3]` è `[3]`.
- Ogni ingresso che ha un valore deve avere una lista: un testo, un numero o un oggetto danno «Serve una lista» e nessun risultato.
- Le liste vengono unite **di un livello**: `[[1]]` e `[[2]]` danno `[[1], [2]]`, non `[1, 2]`.
- Le liste vuote non aggiungono niente.
- Gli elementi doppi restano: per toglierli usa [Distinct](./coll.unique.it.md).
- Il risultato può avere al massimo 100000 elementi.

## Esempi

### 1. Due liste

```
[Valore JSON: [1,2]] valore ──▶ a  [Concat liste] risultato ──▶ valore [Print (console.log)]
[Valore JSON: [3]]   valore ──▶ b
```

All'avvio il blocco gira due volte: scrive `[1,2]` (c'è solo **a**) e poi `[1,2,3]`.

> Per avere solo il risultato finale togli «lo avvia» dall'ingresso **a**: il blocco gira quando arriva **b**.

### 2. Tre liste con un ingresso aggiunto

Aggiungi l'ingresso **c** nelle Proprietà:

```
[Valore JSON: ["lun","mar"]] valore ──▶ a  [Concat liste] risultato ──▶ voci [Elenco]
[Valore JSON: ["mer"]]       valore ──▶ b
[Valore JSON: ["gio","ven"]] valore ──▶ c
```

L'[Elenco](../ui/ui.list.it.md) mostra alla fine `lun, mar, mer, gio, ven`.

### 3. Righe di due matrici una sotto l'altra

Una [matrice](./index.it.md) è una lista di righe: unendo `[[1,2]]` e `[[3,4],[5,6]]` ottieni `[[1,2],[3,4],[5,6]]`, cioè le righe della seconda sotto quelle della prima. Il collegamento matrice → lista è segnalato dall'IDE, ma funziona. Le righe devono avere la stessa lunghezza perché il risultato sia ancora una matrice.

## Errori

| Messaggio | Quando |
|---|---|
| Serve una lista | Un ingresso ha un valore che non è una lista. |
| Lista troppo grande (massimo 100000 elementi) | L'unione avrebbe più di 100000 elementi. |

## Vedi anche

- [Push · Unshift](./coll.add.it.md), [Slice](./coll.slice.it.md), [Distinct](./coll.unique.it.md)
- [Concat testo](../core/core.concat.it.md) per unire testi
- [Lista [ ]](../core/core.list.it.md) per fare una lista da valori separati
- [Come funziona un blocco](../../ide/blocks.it.md)
