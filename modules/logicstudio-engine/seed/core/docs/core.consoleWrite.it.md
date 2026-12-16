# Print (console.log)

`core.consoleWrite` · Console · [Blocchi di base](./index.it.md) · versione 1

Scrive una riga in una console del progetto ogni volta che arriva un valore. Può anche pulire la console.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Porte aggiuntive](#porte-aggiuntive)
- [Come funziona](#come-funziona)
  - [La riga](#la-riga)
  - [Prima e dopo](#prima-e-dopo)
  - [Livello e registro](#livello-e-registro)
  - [La console](#la-console)
  - [Limiti](#limiti)
- [Esempi](#esempi)
  - [1. Una riga con dei valori accanto](#1-una-riga-con-dei-valori-accanto)
  - [2. Un'unità in fondo e una riga vuota tra i gruppi](#2-ununità-in-fondo-e-una-riga-vuota-tra-i-gruppi)
  - [3. JSON leggibile](#3-json-leggibile)
  - [4. Pulire e scrivere a ogni giro](#4-pulire-e-scrivere-a-ogni-giro)
  - [5. Gli errori in una console a parte](#5-gli-errori-in-una-console-a-parte)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore** (`value`) | qualsiasi | Il valore da scrivere. Ogni valore che arriva qui scrive una riga. |
| **pulisci** (`clear`) | impulso | Qualsiasi valore che arriva qui svuota la console. Quello che arriva non conta. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **scritto** (`written`) | impulso | Un impulso dopo ogni riga scritta. |
| **Exception** (`error`) | oggetto | In pratica non succede. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Console** (`console`) | le console del progetto (la principale ha la stella ★) | la principale | Dove scrivere. |
| **Livello** (`level`) | normale, informazione, avviso, errore | normale | Il tipo di riga: cambia il colore e decide se la riga finisce nel registro (vedi sotto). |
| **Formato** (`format`) | testo, JSON leggibile | testo | Come scrivere oggetti e liste. |
| **Testo prima** (`prefix`) | un testo qualsiasi | vuoto | Scritto all'inizio della riga, prima del valore. |
| **Alla fine** (`end`) | a capo, testo | a capo | Cosa mettere in fondo alla riga: dei ritorni a capo o un testo. |
| **Quanti a capo** (`newlines`) | da 1 a 10 | 1 | Con **Alla fine** a capo: 1 chiude la riga e basta, ogni a capo in più aggiunge una riga vuota sotto. |
| **Testo dopo** (`suffix`) | un testo qualsiasi | vuoto | Con **Alla fine** testo: scritto in fondo alla riga, dopo gli ingressi aggiunti. |

## Porte aggiuntive

Nelle **Proprietà**, sezione **Porte**, con **Aggiungi ingresso** aggiungi fino a 16 ingressi di tipo qualsiasi. Nascono con il nome **ingresso 1**, **ingresso 2**… e puoi rinominarli (fino a 60 caratteri): il nome compare nella riga. Le frecce ↑ ↓ cambiano l'ordine. Vedi [Come funziona un blocco](../../ide/blocks.it.md).

Gli ingressi aggiunti **non scrivono mai una riga da soli**, anche se hanno **lo avvia**: tengono il loro ultimo valore, che viene aggiunto in fondo alla riga quando arriva qualcosa su **valore**.

## Come funziona

### La riga

Quando arriva un valore su **valore**, il blocco scrive una riga fatta così:

- prima il valore di **valore**;
- poi, per ogni ingresso aggiunto che ha già ricevuto qualcosa, **due spazi** e `nome=valore`, nell'ordine delle porte. Gli ingressi aggiunti senza valore non compaiono.

Per esempio, con **valore** = `"Lettura"` e gli ingressi aggiunti **temp** = 21,5 e **ok** = sì, la riga è `Lettura  temp=21.5  ok=true`.

### Prima e dopo

- **Testo prima** va all'inizio della riga, così com'è (spazi compresi): con `> ` la riga diventa `> Lettura  temp=21.5  ok=true`.
- **Alla fine** decide la coda della riga:
  - **a capo** (di serie): con **Quanti a capo** 1 la riga finisce lì, come sempre; con 3 sotto la riga compaiono 2 righe vuote, utili per staccare un gruppo di righe dal successivo;
  - **testo**: **Testo dopo** va in fondo alla riga, così com'è, per esempio ` °C` o ` ;`.
- Ogni Print scrive comunque **una riga intera**: il Print successivo comincia sempre su una riga nuova, anche con **Alla fine** testo. Per mettere più valori sulla stessa riga usa gli ingressi aggiunti o [Template (formatta)](./core.format.it.md).
- Le righe vuote fanno parte della stessa riga: contano una sola volta nel limite delle righe al secondo e in quelle tenute dalla console.

Come vengono scritti i valori:

| Valore | Formato **testo** | Formato **JSON leggibile** |
|---|---|---|
| testo `ciao` | `ciao` | `ciao` |
| numero 21,5 | `21.5` (con il punto) | `21.5` |
| booleano | `true` / `false` | `true` / `false` |
| `null` | niente (la parte resta vuota) | niente |
| oggetto | su una riga: `{"a":1,"b":[1,2]}` | su più righe, rientrato di due spazi |
| lista | su una riga: `[1,2]` | su più righe, rientrato di due spazi |

I numeri sono scritti come li calcola il computer: `0.1 + 0.2` dà `0.30000000000000004`. Per un numero con pochi decimali usa prima [Arrotonda (Math.round)](./core.round.it.md).

### Livello e registro

| Livello | Come si vede | Nel registro del progetto |
|---|---|---|
| **normale** | riga semplice | no (di serie) |
| **informazione** | riga nel colore di risalto | no (di serie) |
| **avviso** | riga nel colore degli avvisi (giallo) | **sì** (di serie) |
| **errore** | riga nel colore degli errori (rosso) | **sì** (di serie) |

Le righe vanno nel **registro** solo per i programmi attivi e le app, mai in una Prova; cosa copiare si sceglie in **Opzioni del progetto → Console** (niente, solo avvisi ed errori, tutte). Vedi [Le console](../../ide/consoles.it.md).

### La console

- La **Console** è una di quelle del progetto. Se la console scelta viene tolta dal progetto, il blocco scrive nella **principale**.
- In uno schema aperto da solo (senza progetto) c'è solo la principale.
- **pulisci** svuota tutta la console, per tutti quelli che la stanno guardando. Non scrive niente e non manda **scritto**.

### Limiti

- Una riga lunga viene **tagliata a 1000 caratteri** e finisce con `[...]`, così si vede che manca il resto (per esempio un segnale di 1000 campioni scritto per intero). Per vederlo tutto scrivi una parte alla volta, o usa un grafico.
- Una console accetta al massimo **50 righe al secondo** (di serie: l'amministratore lo cambia con **Righe al secondo per console**). Le righe in più non vengono scritte; alla prima riga scritta in un secondo successivo compare l'avviso «… *N* righe non mostrate (troppe al secondo)». Il blocco manda **scritto** anche per le righe non mostrate.
- Una console tiene le ultime righe (1000 di serie, da 100 a 2000 in **Opzioni del progetto → Console**) e al massimo circa 400.000 caratteri: le più vecchie se ne vanno.

Per le regole generali vedi [Come funziona un blocco](../../ide/blocks.it.md).

## Esempi

### 1. Una riga con dei valori accanto

Aggiungi due ingressi e chiamali **temp** e **ok**. **Livello** avviso.

```
[…] ──▶ valore [Print (console.log): avviso]
[…] ──▶ temp
[…] ──▶ ok
```

Arrivano, in quest'ordine: **valore** = `"Lettura"`, **temp** = 21,5, **valore** = l'oggetto `{"a":1,"b":[1,2]}`, **ok** = sì, **valore** = `null`. La console scrive tre righe da avviso:

```
Lettura
{"a":1,"b":[1,2]}  temp=21.5
  temp=21.5  ok=true
```

(La terza comincia con due spazi perché `null` non scrive niente.) Gli arrivi su **temp** e **ok** non scrivono righe.

### 2. Un'unità in fondo e una riga vuota tra i gruppi

Due blocchi Print sulla stessa console. Il primo: **Testo prima** `Temperatura: `, **Alla fine** testo, **Testo dopo** ` °C`. Il secondo: **Testo prima** `Umidità: `, **Alla fine** a capo, **Quanti a capo** 2. Arrivano 21,5 al primo e 40 al secondo, due volte. La console scrive:

```
Temperatura: 21.5 °C
Umidità: 40

Temperatura: 21.5 °C
Umidità: 40

```

### 3. JSON leggibile

**Formato** JSON leggibile. Arriva l'oggetto `{"a":1,"b":[1,2]}`. La console scrive:

```
{
  "a": 1,
  "b": [
    1,
    2
  ]
}
```

### 4. Pulire e scrivere a ogni giro

```
[Intervallo (setInterval): 5 s] impulso ──▶ pulisci [Print (console.log)]
            impulso ──▶ leggi [Now (data e ora)] ISO ──▶ valore [Print (console.log)]
```

I due collegamenti vanno allo **stesso** blocco Print (console.log): ogni 5 secondi la console viene svuotata e poi mostra solo l'ora dell'ultima lettura.

### 5. Gli errori in una console a parte

Aggiungi nel progetto una console **Errori**. Collega le uscite **Exception** dei blocchi che ti interessano a un blocco Print (console.log) con **Console** = Errori e **Livello** errore: gli errori non finiscono più nella principale, e nei programmi attivi restano nel registro.

```
[HTTP (fetch)] Exception ──▶ valore [Print (console.log): Errori, errore]
```

La riga è l'oggetto dell'errore, per esempio `{"message":"…","block":"request1","schema":"main","at":1794405901003}`. Per scrivere solo il messaggio, mettici prima [Get proprietà (obj.campo)](./core.get.it.md) con Campo `message`.

## Vedi anche

- [Input (readline)](./core.consoleRead.it.md)
- [Le console](../../ide/consoles.it.md)
- [Template (formatta)](./core.format.it.md) per costruire righe più complesse
- [Come funziona un blocco](../../ide/blocks.it.md)
