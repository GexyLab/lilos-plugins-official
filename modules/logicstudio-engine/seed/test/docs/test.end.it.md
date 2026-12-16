# Fine del test

`test.end` · Test · [Test](./index.it.md) · versione 1

**Chiude lo scenario** con un verdetto: un impulso su **superato** o su **fallito** lo termina subito, con il messaggio scelto. Serve quando è il programma (o il modello intorno) a sapere quando il test è finito: «la temperatura è arrivata a 60», «è scattato l'allarme», «è passato troppo tempo».

Come tutti i blocchi del modulo è **solo per i test**: va solo nella versione di test di uno schema, mai in uno schema vero. Il motore lo rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Arrivato al valore](#1-arrivato-al-valore)
  - [2. Il programma sbaglia](#2-il-programma-sbaglia)
  - [3. Un tempo limite](#3-un-tempo-limite)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **superato** (`pass`) | impulso | Lo scenario finisce con il verdetto **superato**. |
| **fallito** (`fail`) | impulso | Lo scenario finisce con il verdetto **fallito**. |
| **messaggio** (`message`) | testo | Il messaggio per il report, al posto di quello delle Impostazioni. Nascosta di serie. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **Exception** (`error`) | oggetto | Non usata da questo blocco. |

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Messaggio (nel report)** (`message`) | testo | vuoto | Il testo che il report mostra con il verdetto (fino a 500 caratteri). |

## Come funziona

- Alla fine dei passi, uno scenario che ha un blocco Fine **aspetta** che arrivi un impulso (oppure il tempo massimo del test). Senza un blocco Fine, lo scenario finisce quando finiscono i passi.
- Un impulso su **superato** chiude lo scenario come **superato**, ma solo se non ci sono passi o Verifiche fallite: un passo fallito rende comunque lo scenario fallito. Un impulso su **fallito** lo chiude sempre come **fallito**.
- Il **messaggio** arriva dall'ingresso **messaggio** se ha un valore, altrimenti dalle Impostazioni. Compare nel report accanto al verdetto.
- Se arriva solo il tempo massimo (**Tempo massimo** del test), lo scenario finisce **fallito** con «Tempo massimo dello scenario».
- Dopo la fine, i passi di **pulizia** del test girano ancora.
- Il tempo è quello **del test**.

## Esempi

### 1. Arrivato al valore

Un blocco del programma (un confronto «maggiore o uguale a 60», per esempio) dà un impulso quando la temperatura arriva al valore; collegato a **superato**, con messaggio «temperatura raggiunta», chiude lo scenario.

```
[Confronto] impulso ──▶ superato [Fine del test]
```

### 2. Il programma sbaglia

Un impulso dell'allarme su **fallito**, con messaggio «allarme inatteso»: lo scenario finisce subito e il report dice perché.

### 3. Un tempo limite

Un blocco di ritardo che dopo 300 secondi dà un impulso su **fallito** con messaggio «non è arrivato a regime in 5 minuti».

## Errori

| Messaggio | Quando |
|---|---|
| Tempo massimo dello scenario (… s del test) | Nel report: nessun impulso è arrivato prima del tempo massimo. |
| Il blocco … si usa solo nei test | Il blocco è in uno schema vero, in Prova o in un programma attivo. |

## Vedi anche

- [Verifica](./test.check.it.md), per dare il verdetto sui valori
- [Sonda](./test.probe.it.md), per registrare quello che succede
- [Impianto](./test.plant.it.md), per chiudere l'anello
- [Test](./index.it.md), tutti i blocchi del modulo
- [Come funziona un blocco](../../ide/blocks.it.md)
