# Elettronvolt · eV

`const.eV` · Costanti fisiche · [Costanti](./index.it.md) · versione 1

Manda il valore di **Elettronvolt** (eV): `1.602176634e-19` J, esatta. Il valore è quello raccomandato **CODATA 2022** (pubblicato dal NIST nel 2024).

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Il valore all'avvio](#1-il-valore-allavvio)
  - [2. A ogni clic, con il simbolo e l'unità](#2-a-ogni-clic-con-il-simbolo-e-lunità)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **invia** (`send`) | impulso | Nascosto di serie: per collegarlo, mostralo con l'**occhio** accanto alla porta nelle **Proprietà**. Se è collegato, il valore esce **solo** a ogni impulso che arriva qui (quello che arriva non conta, anche `false` o `0`). Se non è collegato, il valore esce una volta all'avvio dello schema. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | numero | Il valore: `1.602176634e-19`. |
| **simbolo** (`symbol`) | testo | Nascosta di serie. Il simbolo: `eV`. |
| **unità** (`unit`) | testo | Nascosta di serie. L'unità SI del valore: `J`. |
| **incertezza** (`uncertainty`) | numero | Nascosta di serie. L'incertezza standard, nella stessa unità del valore: `0` (esatta). |
| **Exception** (`error`) | oggetto | Non ne manda: il valore è fisso e il blocco non ha impostazioni. |

## Come funziona

| invia | Cosa fa |
|---|---|
| non collegato | Manda il valore una volta, all'avvio dello schema, su tutte le uscite. |
| collegato | Manda il valore a ogni impulso su **invia**, mai all'avvio. |

Il blocco manda prima di tutto **valore**, poi le altre uscite. Le uscite nascoste mandano lo stesso il loro valore: mostrale con l'**occhio** nelle **Proprietà** per collegarle.

Il valore è un numero a doppia precisione, come tutti i numeri di Logic Studio e di JavaScript: ha 15-17 cifre significative, e un calcolo può dare un risultato leggermente diverso da quello esatto. Per mostrarlo arrotondato usa [Template (formatta)](../core/core.format.it.md) o [Arrotonda (Math.round)](../core/core.round.it.md).

**Nota.** È esatta perché si calcola solo dalle 7 costanti che definiscono il SI, con numeri e π: il blocco usa la stessa formula, quindi le ultime cifre possono venire dall'arrotondamento dei numeri a doppia precisione.

Per le regole generali (ingressi nascosti, Exception) vedi [Come funziona un blocco](../../ide/blocks.it.md).

## Esempi

### 1. Il valore all'avvio

```
[Elettronvolt · eV] valore ──▶ valore [Print (console.log)]
```

All'avvio dello schema l'ultima riga della console è `1.602176634e-19`.

### 2. A ogni clic, con il simbolo e l'unità

```
[Pulsante] premuto ──▶ invia [Elettronvolt · eV] valore  ──▶ v [Template (formatta): {s} = {v} {un}] testo ──▶ valore [Print (console.log)]
                                                 simbolo ──▶ s
                                                 unità   ──▶ un
```

Mostra con l'**occhio** l'ingresso **invia** e le uscite **simbolo** e **unità**, e aggiungi al [Template (formatta)](../core/core.format.it.md) gli ingressi `s`, `v` e `un`. All'avvio non esce niente; a ogni clic sul pulsante l'ultima riga della console è `eV = 1.602176634e-19 J`.

## Vedi anche

- Le altre costanti del gruppo «Atomiche e nucleari»: [Costante di struttura fine · α](./const.alpha.it.md), [Inverso della costante di struttura fine · 1/α](./const.alphaInv.it.md), [Costante di Rydberg · R∞](./const.Rinf.it.md), [Raggio di Bohr · a₀](./const.a0.it.md), [Energia di Hartree · Eh](./const.Eh.it.md), [Massa dell'elettrone · mₑ](./const.me.it.md), [Massa del protone · mₚ](./const.mp.it.md), [Massa del neutrone · mₙ](./const.mn.it.md), [Massa del muone · mμ](./const.mmu.it.md), [Rapporto tra massa del protone e dell'elettrone · mₚ/mₑ](./const.mpme.it.md), [Unità di massa atomica (dalton) · u](./const.u.it.md), [Raggio classico dell'elettrone · rₑ](./const.re.it.md), [Lunghezza d'onda Compton · λC](./const.lambdaC.it.md)
- [Costanti](./index.it.md): l'elenco di tutte le costanti, [Valore Numero](../core/core.valueNumber.it.md) per un numero qualsiasi
- [Come funziona un blocco](../../ide/blocks.it.md)
