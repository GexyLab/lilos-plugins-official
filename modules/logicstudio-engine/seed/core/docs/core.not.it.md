# NOT

`core.not` · Logica · [Blocchi di base](./index.it.md) · versione 1

Rovescia un booleano: manda **no** quando riceve sì, e **sì** quando riceve no.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Un pulsante abilitato solo quando il programma è fermo](#1-un-pulsante-abilitato-solo-quando-il-programma-è-fermo)
  - [2. «Se non…»](#2-se-non)
  - [3. Un testo](#3-un-testo)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | booleano | Il valore da rovesciare. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **risultato** (`result`) | booleano | Il contrario del valore. |
| **Exception** (`error`) | oggetto | In pratica questo blocco non manda mai niente qui. |

## Come funziona

A ogni valore che arriva, il blocco lo legge come booleano e manda il contrario.

| Valore che arriva | Letto come | risultato |
|---|---|---|
| `true` (sì), un impulso | sì | no |
| `false` (no) | no | sì |
| `0` | no | sì |
| `5`, `-1` | sì | no |
| `""`, `"0"`, `"false"`, `"no"`, `"off"`, `" OFF "` | no | sì |
| `"sì"`, `"on"`, `"ciao"`, `"0.0"`, `"falso"` | sì | no |
| `null` | no | sì |
| `[]`, `{}` (anche vuoti) | sì | no |

Per i testi: tolti gli spazi ai lati e senza badare alle maiuscole, solo vuoto, `0`, `false`, `no` e `off` sono **no**. La parola italiana `falso` è **sì**.

## Esempi

### 1. Un pulsante abilitato solo quando il programma è fermo

```
[Interruttore: in funzione] valore ──▶ valore [NOT] risultato ──▶ abilitato [Pulsante: Configura]
```

Quando l'[Interruttore](../ui/ui.toggle.it.md) è acceso, il [Pulsante](../ui/ui.button.it.md) **Configura** è disabilitato; quando è spento, si può premere.

### 2. «Se non…»

```
[Confronto (== ≠ < >): livello > 10] risultato ──▶ valore [NOT] risultato ──▶ condizione [If · Else]
```

Il blocco [If · Else](./core.if.it.md) prende la strada **allora** quando il livello **non** è sopra 10. (Lo stesso risultato si ottiene scegliendo `a ≤ b` nel blocco [Confronto (== ≠ < >)](./core.compare.it.md).)

### 3. Un testo

Arriva `"no"` → manda **sì**. Arriva `"No grazie"` → manda **no** (è un testo diverso da `no`, quindi vale sì).

## Errori

Questo blocco non ha errori suoi.

## Vedi anche

- [AND](./core.and.it.md), [OR](./core.or.it.md), [XOR](./core.xor.it.md)
- [Cast in booleano (Boolean())](./core.toBool.it.md) per trasformare un valore in booleano senza rovesciarlo
- [Come funziona un blocco](../../ide/blocks.it.md)
