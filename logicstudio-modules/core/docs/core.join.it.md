# Attendi tutti (join)

`core.join` · Logica · [Blocchi di base](./index.it.md) · versione 1

Aspetta che arrivi qualcosa su **tutti** i suoi ingressi aggiunti, in qualsiasi ordine; quando sono arrivati tutti, manda un impulso su **pronto** e ricomincia ad aspettare.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Porte aggiuntive](#porte-aggiuntive)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Partire quando due letture sono finite](#1-partire-quando-due-letture-sono-finite)
  - [2. Un passo dopo l'altro, poi di nuovo](#2-un-passo-dopo-laltro-poi-di-nuovo)
  - [3. Annullare un'attesa](#3-annullare-unattesa)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **azzera** (`reset`) | impulso | Dimentica gli ingressi già arrivati: si ricomincia da capo. |
| (gli ingressi aggiunti) | impulso | Gli eventi da aspettare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **pronto** (`ready`) | impulso | Un impulso quando su ogni ingresso aggiunto è arrivato qualcosa. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Porte aggiuntive

Il blocco nasce con il solo **azzera**: aggiungi gli ingressi da aspettare nelle **Proprietà**, sezione **Porte**, con **Aggiungi ingresso**. Puoi averne fino a 16 (meno, se un amministratore ha abbassato il limite delle porte aggiunte), di tipo impulso, chiamati **a**, **b**, **c**… Si vedono in corsivo sul blocco. Vedi [Come funziona un blocco](../../ide/blocks.it.md).

## Come funziona

Il blocco tiene il conto di quali ingressi aggiunti hanno già ricevuto qualcosa da quando ha ricominciato ad aspettare.

1. Arriva qualcosa su un ingresso aggiunto: il blocco lo segna come arrivato. Se ora sono arrivati **tutti**, manda un impulso su **pronto** e dimentica tutto (ricomincia ad aspettare).
2. Arriva qualcosa su **azzera**: dimentica gli ingressi già arrivati, senza mandare niente.

Cose da sapere:

- Conta solo **che** arrivi qualcosa, non **cosa**: anche `false`, `0` o `null` contano come arrivati.
- Un ingresso che riceve due volte prima che arrivino gli altri conta **una volta sola**: non si accumula niente per il giro dopo.
- Senza ingressi aggiunti il blocco non manda mai **pronto**.
- Se togli «lo avvia» da un ingresso aggiunto, quell'ingresso non viene mai segnato come arrivato e **pronto** non parte più. Lasciali tutti con «lo avvia».
- I valori che arrivano non vengono rimandati: **pronto** è solo un impulso. Se ti servono i valori, prendili da un blocco [Memoria (set · get)](./core.store.it.md) o tienili negli ingressi (con «lo avvia» tolto) del blocco che parte con **pronto**.

## Esempi

### 1. Partire quando due letture sono finite

```
[readFile: a.txt] contenuto ──▶ a [Attendi tutti (join)] pronto ──▶ invia [Notify: Dati pronti]
[readFile: b.txt] contenuto ──▶ b
```

Le due letture finiscono in un ordine qualsiasi. Il blocco [Notify](../lilos/lilos.notify.it.md) parte solo quando sono finite tutte e due.

### 2. Un passo dopo l'altro, poi di nuovo

Ingressi **a**, **b**, **c**. Arrivano, in ordine: **a**, **a**, **b**, **c** → dopo **c** parte **pronto** (il secondo **a** non conta due volte). Poi arrivano **b** e **c** → niente. Poi **a** → parte **pronto** di nuovo.

### 3. Annullare un'attesa

```
[Pulsante: Annulla] premuto ──▶ azzera [Attendi tutti (join)]
```

Se **a** è arrivato ma **b** no, e l'utente preme **Annulla**, il blocco dimentica **a**: per far partire **pronto** devono arrivare di nuovo sia **a** sia **b**.

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [Merge (unisci flussi)](./core.merge.it.md) per far passare ogni valore senza aspettare
- [Sequenza (then)](./core.sequence.it.md) per far partire più cose in un ordine
- [AND](./core.and.it.md) per mandare sì solo quando più condizioni sono sì
- [Come funziona un blocco](../../ide/blocks.it.md)
