# Elasticsearch · Indici (_cat/indices)

`es.indices` · Database · [Blocchi Elasticsearch](./index.it.md) · versione 1

Elenca gli **indici** del cluster, con quanti documenti hanno, il loro stato e la dimensione. Serve per riempire una selezione o per tenere d'occhio la crescita dei dati.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Porte aggiuntive](#porte-aggiuntive)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Riempire una selezione](#1-riempire-una-selezione)
  - [2. Una tabella di indici con la dimensione](#2-una-tabella-di-indici-con-la-dimensione)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **esegui** (`run`) | impulso | Qualsiasi valore che arriva qui fa partire la richiesta. |
| **connessione** (`connection`) | oggetto | Il riferimento dell'uscita **connessione** di [Elasticsearch · Connessione (connect)](./es.connect.it.md). Non avvia il blocco. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **nomi** (`names`) | lista | I nomi degli indici, in ordine alfabetico, per esempio `["eventi", "utenti"]`. |
| **indici** (`indices`) | lista | Nascosta. Gli indici per esteso: una lista di oggetti `{ "index": "eventi", "health": "green", "status": "open", "docs": 1250, "bytes": 482113 }`. `docs` è il numero di documenti, `bytes` la dimensione su disco; `health` e `status` o `docs` possono essere `null` (per esempio per un indice chiuso). |
| **Exception** (`error`) | oggetto | Quando la richiesta non riesce: connessione mancante, permesso negato, quota finita… |

Le porte nascoste si mostrano con l'**occhio** nelle **Proprietà**.

## Impostazioni

Questo blocco non ha impostazioni.

## Porte aggiuntive

Questo blocco non ha porte aggiuntive.

## Come funziona

Quando arriva un valore su **esegui**, il blocco chiede `GET /_cat/indices` in JSON e manda **nomi**, poi **indici**. Escono al massimo tanti indici quanti sono le righe massime del modulo (10000 di serie). Gli indici di sistema (quelli che cominciano con un punto) ci sono, se il cluster li mostra a quell'utente.

## Esempi

### 1. Riempire una selezione

```
[Elasticsearch · Connessione (connect)] connessione ──▶ connessione [Elasticsearch · Indici (_cat/indices)] nomi ──▶ opzioni [Selezione: indice]
[Intervallo (setInterval): 600 s] impulso ──▶ esegui
```

### 2. Una tabella di indici con la dimensione

```
[Pulsante: Aggiorna] premuto ──▶ esegui [Elasticsearch · Indici (_cat/indices)] indici ──▶ righe [Tabella]
```

La [Tabella](../ui/ui.table.it.md) mostra una riga per indice con `docs` e `bytes`.

## Errori

| Messaggio | Quando |
|---|---|
| Elasticsearch ha risposto 403 (permesso negato): … | L'utente non può leggere l'elenco degli indici. |
| Elasticsearch ha risposto 401 (utente, password o chiave API non validi): … | Le credenziali non sono più valide. |

Gli errori comuni (connessione, rete, quote) sono nella pagina [Blocchi Elasticsearch](./index.it.md).

## Vedi anche

- [Elasticsearch · Conta (_count)](./es.count.it.md), [Elasticsearch · Cerca (_search)](./es.search.it.md), [Elasticsearch · Connessione (connect)](./es.connect.it.md)
- [Limiti](../../../../developer/reference/engine/limits.it.md), [Come funziona un blocco](../../ide/blocks.it.md)
