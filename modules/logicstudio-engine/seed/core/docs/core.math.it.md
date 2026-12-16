# Funzioni Math

`core.math` · Matematica · [Blocchi di base](./index.it.md) · versione 1

**Blocco obsoleto** dalla versione 1.10.0 di Blocchi di base. Negli schemi già salvati funziona ancora come prima, ma non compare più nell'elenco dei blocchi. È stato sostituito da un blocco per ogni operazione, uno per ogni valore dell'impostazione **Operazione**:

| Valore di **Operazione** | Blocco che lo sostituisce |
|---|---|
| arrotonda | [Arrotonda (Math.round)](./core.round.it.md) |
| arrotonda per difetto | [Arrotonda per difetto (Math.floor)](./core.floor.it.md) |
| arrotonda per eccesso | [Arrotonda per eccesso (Math.ceil)](./core.ceil.it.md) |
| valore assoluto | [Valore assoluto (Math.abs)](./core.abs.it.md) |
| radice quadrata | [Radice quadrata (Math.sqrt)](./core.sqrt.it.md) |
| cambia segno | [Cambia segno (−x)](./core.negate.it.md) |
| seno | [Seno (Math.sin)](./core.sin.it.md) |
| coseno | [Coseno (Math.cos)](./core.cos.it.md) |
| logaritmo naturale | [Logaritmo naturale (Math.log)](./core.ln.it.md) |
| esponenziale | [Esponenziale (Math.exp)](./core.exp.it.md) |

Per le regole di conversione, gli esempi e i casi particolari (come il `NaN`) vedi le pagine dei nuovi blocchi.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | numero | Il numero su cui lavorare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | numero | Il risultato dell'operazione. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Operazione** (`op`) | arrotonda, arrotonda per difetto, arrotonda per eccesso, valore assoluto, radice quadrata, cambia segno, seno, coseno, logaritmo naturale, esponenziale | arrotonda | L'operazione da fare. |
| **Decimali (arrotonda)** (`decimals`) | da 0 a 10 | 0 | Quanti decimali tenere. Si vede solo con **arrotonda**. Vuoto vale 0. |

## Vedi anche

- [Come funziona un blocco](../../ide/blocks.it.md)
