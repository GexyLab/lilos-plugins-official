# Cast (converti tipo)

`core.convert` · Valori · [Blocchi di base](./index.it.md) · versione 1

**Blocco obsoleto** dalla versione 1.6.0 di Blocchi di base. Negli schemi già salvati funziona ancora come prima, ma non compare più nell'elenco dei blocchi. È stato sostituito da un blocco per ogni conversione, uno per ogni valore dell'impostazione **In**:

| Valore di **In** | Blocco che lo sostituisce |
|---|---|
| numero | [Cast in numero (Number())](./core.toNumber.it.md) |
| testo | [Cast in testo (String())](./core.toText.it.md) |
| booleano | [Cast in booleano (Boolean())](./core.toBool.it.md) |
| testo JSON | [Cast in testo JSON (JSON.stringify)](./core.toJson.it.md) |
| da testo JSON | [Cast da testo JSON (JSON.parse)](./core.parseJson.it.md) |

Per le regole di conversione, gli esempi e gli errori vedi le pagine dei nuovi blocchi.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore da convertire. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | qualsiasi | Il valore convertito. |
| **Exception** (`error`) | oggetto | Quando la conversione non è possibile (in **numero** o **da testo JSON**). |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **In** (`to`) | numero, testo, booleano, testo JSON, da testo JSON | numero | In cosa convertire. |

## Vedi anche

- [Come funziona un blocco](../../ide/blocks.it.md)
