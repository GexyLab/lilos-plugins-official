# Sensore simulato

`test.sensor` · Test · [Test](./index.it.md) · versione 1

Prende il posto di un sensore reale in un test e produce **letture finte ma realistiche**: un valore vero con rumore, deriva, risoluzione e limiti, e se vuoi con un **guasto** (bloccato, muto, un picco, più rumore, irraggiungibile). Serve a vedere come si comporta il programma con un sensore che non è perfetto, senza toccare il dispositivo.

Come tutti i blocchi del modulo è **solo per i test**: va solo nella versione di test di uno schema, mai in uno schema vero. Il motore lo rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Un termometro con rumore](#1-un-termometro-con-rumore)
  - [2. Il sensore si blocca](#2-il-sensore-si-blocca)
  - [3. Un picco](#3-un-picco)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **valore vero** (`base`) | numero | Cambia il valore vero da cui parte la lettura. |
| **guasto** (`fault`) | testo | Cambia il guasto: `none`, `stuck`, `dropout`, `spike`, `noise` o `offline`. |
| **leggi** (`read`) | impulso | Una lettura subito. Nascosta di serie. |
| **le porte del blocco reale** | come il blocco reale | Un valore su uno di questi ingressi (per esempio una richiesta di lettura) fa partire una lettura subito. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **lettura** (`value`) | numero | La lettura. Va anche sull'uscita del blocco reale scelta nelle Impostazioni (o sulla prima). |
| **Exception** (`error`) | oggetto | Il sensore è **irraggiungibile** (guasto `offline`): `Sensore non raggiungibile`. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Valore vero** (`base`) | numero | 20 | Il valore senza rumore né deriva. |
| **Rumore (deviazione standard)** (`noise`) | 0 o più | 0 | Il rumore: numeri casuali normali con questa deviazione. |
| **Deriva (al minuto)** (`drift`) | numero | 0 | Quanto la lettura si sposta ogni minuto di test. |
| **Risoluzione (0: nessuna)** (`step`) | 0 o più | 0 | Arrotonda la lettura a multipli di questo passo. |
| **Lettura minima** (`min`) | numero o vuoto | vuoto | La lettura non scende sotto questo valore. |
| **Lettura massima** (`max`) | numero o vuoto | vuoto | La lettura non sale sopra questo valore. |
| **Legge ogni (secondi, 0: solo quando glielo chiedono)** (`every`) | da 0 a 86400 | 1 | Ogni quanto fa una lettura da solo. |
| **Guasto all'avvio** (`fault`) | Nessuno, Bloccato, Muto, Un picco, Rumore dieci volte più forte, Irraggiungibile | Nessuno | Il guasto con cui parte. |
| **Ampiezza di un picco** (`spike`) | numero | 100 | Di quanto sale la lettura nel picco. |
| **Uscita del blocco reale** (`port`) | testo | vuoto (la prima) | Su quale uscita del blocco reale va la lettura. |

## Come funziona

- Si usa in una **versione di test** di uno schema: nel menu del blocco reale scegli **Sostituisci nel test** e poi **Sensore simulato**. Il blocco tiene posto, collegamenti e porte del blocco reale; **Torna al blocco reale** lo rimette com'era.
- All'avvio fa una lettura, poi una ogni **Legge ogni** secondi, e una a ogni impulso su **leggi** o a ogni valore su un ingresso del blocco reale.
- La lettura è: valore vero + deriva × minuti trascorsi + rumore; poi arrotondata alla risoluzione e tenuta tra minimo e massimo.
- **Guasti**: *Bloccato* ripete sempre l'ultima lettura; *Muto* non manda niente; *Un picco* somma l'ampiezza una volta sola e poi torna normale; *Rumore dieci volte più forte* moltiplica il rumore per 10; *Irraggiungibile* manda un errore dall'uscita **Exception** a ogni lettura. Un passo **Guasto** del test (o l'ingresso **guasto**) lo cambia durante il test, anche per un tempo limitato.
- Il tempo è quello **del test** e il rumore viene dal **seme** del test: lo stesso test dà gli stessi valori.

## Esempi

### 1. Un termometro con rumore

Valore vero 20, rumore 0,3, risoluzione 0,1, legge ogni 1 secondo. Il programma riceve 19,8, 20,2, 20,1… sempre gli stessi a ogni prova.

```
[Sensore simulato] lettura ──▶ valore [Media mobile] ──▶ valore [Sonda]
```

### 2. Il sensore si blocca

Un passo **Guasto** del test manda `stuck` dopo 30 secondi: il sensore ripete l'ultima lettura. Una [Verifica](./test.check.it.md) controlla che il programma se ne accorga.

```
[Comando di test] valore ──▶ guasto [Sensore simulato] lettura ──▶ [Programma]
```

### 3. Un picco

Il guasto `spike` con ampiezza 100: una sola lettura sballata, poi tutto normale. Utile per provare un filtro.

## Errori

| Messaggio | Quando |
|---|---|
| Il valore vero deve essere un numero | Il valore sull'ingresso **valore vero** non è un numero. |
| Guasto sconosciuto: … (none, stuck, dropout, spike, noise, offline) | L'ingresso **guasto** riceve un nome che non è uno di questi. |
| Sensore non raggiungibile | Esce dalla porta **Exception** a ogni lettura con il guasto `offline`. |
| Il blocco … si usa solo nei test | Il blocco è in uno schema vero, in Prova o in un programma attivo. |

## Vedi anche

- [Sostituto](./test.stub.it.md), per risposte fisse
- [Segnale di test](./test.signal.it.md), per un segnale che cambia nel tempo
- [Impianto](./test.plant.it.md), per chiudere l'anello con un modello
- [Verifica](./test.check.it.md), per controllare le reazioni del programma
- [Test](./index.it.md), tutti i blocchi del modulo
- [Come funziona un blocco](../../ide/blocks.it.md)
