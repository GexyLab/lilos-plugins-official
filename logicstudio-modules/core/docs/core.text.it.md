# Funzioni stringa

`core.text` · Testo · [Blocchi di base](./index.it.md) · versione 1

**Blocco obsoleto** dalla versione 1.9.0 di Blocchi di base. Negli schemi già salvati funziona ancora come prima, ma non compare più nell'elenco dei blocchi. È stato sostituito da un blocco per ogni operazione, uno per ogni valore dell'impostazione **Operazione**:

| Valore di **Operazione** | Blocco che lo sostituisce |
|---|---|
| MAIUSCOLO | [Maiuscolo (toUpperCase)](./core.upper.it.md) |
| minuscolo | [Minuscolo (toLowerCase)](./core.lower.it.md) |
| togli gli spazi ai lati | [Togli spazi ai lati (trim)](./core.trim.it.md) |
| lunghezza | [Lunghezza testo (length)](./core.textLength.it.md) |
| contiene | [Contiene (includes)](./core.contains.it.md) |
| sostituisci | [Sostituisci (replaceAll)](./core.replace.it.md) |

Per le regole, gli esempi e gli errori vedi le pagine dei nuovi blocchi.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **testo** (`text`) | testo | Il testo su cui lavorare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | qualsiasi | Un testo, un numero (per **lunghezza**) o un booleano (per **contiene**). |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Operazione** (`op`) | MAIUSCOLO, minuscolo, togli gli spazi ai lati, lunghezza, contiene, sostituisci | MAIUSCOLO | L'operazione da fare. |
| **Cerca** (`find`) | un testo | vuoto | Il testo da cercare. Si vede solo con **contiene** e **sostituisci**. |
| **Sostituisci con** (`with`) | un testo | vuoto | Il testo da mettere al suo posto. Si vede solo con **sostituisci**. |

## Vedi anche

- [Come funziona un blocco](../../ide/blocks.it.md)
