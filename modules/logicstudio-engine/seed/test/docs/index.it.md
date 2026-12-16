# Test

`test` · richiede il motore di Logic Studio 2.1.0 o successivo ([logicstudio-engine](../../../../developer/reference/engine/index.it.md))

I blocchi per i **test** di un progetto: prendere il posto di blocchi reali (sostituti, sensori finti, segnali, catture), mettere intorno al programma il **mondo** che lo circonda (un modello dell'impianto, comandi) e **verificare** quello che succede (sonde, verifiche, fine del test). Per come si fa e si esegue un test, vedi la guida dell'IDE [Test](./tests.it.md).

## Indice

- [Come si installa](#come-si-installa)
- [Solo per i test](#solo-per-i-test)
- [Come funziona](#come-funziona)
- [I blocchi](#i-blocchi)
  - [Al posto dei blocchi reali](#al-posto-dei-blocchi-reali)
  - [Il mondo intorno](#il-mondo-intorno)
  - [Verifiche](#verifiche)
- [Un primo esempio](#un-primo-esempio)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Come si installa

Il modulo non arriva con l'IDE. Si installa dal **Marketplace** di Logic Studio: si chiama `test` («Blocchi dei test»). Se manca il motore, o è più vecchio della 2.1.0, il Marketplace lo dice. Dopo l'installazione i blocchi compaiono nella scheda **Blocchi** dell'IDE, nella categoria **Test**, divisi in tre sottocategorie: Al posto dei blocchi reali, Il mondo intorno, Verifiche. La categoria si vede **solo nella versione di test** di uno schema.

I blocchi girano nel motore e non toccano niente fuori dal programma: il modulo non chiede nessuna capacità (rete, file, notifiche…) e non ha azioni del kernel.

## Solo per i test

Tutti questi blocchi sono **«solo per i test»**: vanno solo nella **versione di test** di uno schema (un test, file `.lstest` nella cartella `test/` del progetto), **mai in uno schema vero**. Il motore li rifiuta in Prova e nei programmi attivi con «Il blocco … si usa solo nei test».

Un test non copia gli schemi: per ognuno tiene solo quello che cambia (i blocchi sostituiti, i blocchi che esistono solo nel test, i collegamenti aggiunti). Lo schema vero resta com'è.

## Come funziona

**Sostituire un blocco.** Sostituto, Sensore simulato, Segnale di test e Cattura possono prendere il posto di un blocco reale: nella versione di test di uno schema, dal menu del blocco scegli **Sostituisci nel test**. Il blocco nuovo tiene il **posto**, i **collegamenti** e le **porte** del blocco reale (lo sa dal blocco che sostituisce), e un valore su uno degli ingressi del blocco reale lo fa partire. **Torna al blocco reale** rimette tutto com'era. Un blocco che tocca il mondo (scrive un file, manda un'email…) e non è sostituito resta vero solo se lo dici tu con **Lascia vero**.

**Il tempo e il caso.** Il tempo di un test è il **tempo del test**: velocità 1, 10, 100 o Max. I numeri casuali (il rumore) vengono dal **seme** del test: lo stesso test dà gli stessi valori, ogni volta.

**Come finisce uno scenario.** Alla fine dei passi uno scenario finisce, a meno che il programma abbia un blocco [Fine del test](./test.end.it.md): allora aspetta un impulso su **superato** o **fallito**, fino al tempo massimo. Il verdetto tiene conto di tutte le [Verifica](./test.check.it.md) e dei passi.

**Il rapporto.** [Sonda](./test.probe.it.md), [Verifica](./test.check.it.md) e [Cattura](./test.capture.it.md) dicono al test quello che vedono: il report ha le serie delle sonde, il verdetto di ogni verifica e le chiamate catturate.

## I blocchi

### Al posto dei blocchi reali

| Blocco | Cosa fa |
|---|---|
| [Sostituto](./test.stub.it.md) | Risponde con valori decisi da te, al posto di un blocco reale |
| [Sensore simulato](./test.sensor.it.md) | Letture con rumore, deriva, risoluzione e guasti |
| [Segnale di test](./test.signal.it.md) | Un segnale nel tempo: sinusoide, onda quadra, gradino, rampa, impulsi, casuale |
| [Cattura](./test.capture.it.md) | Registra le chiamate a un blocco che tocca il mondo, e risponde |

### Il mondo intorno

| Blocco | Cosa fa |
|---|---|
| [Impianto](./test.plant.it.md) | Modello dell'impianto per i test ad anello chiuso (primo e secondo ordine, integratore, equazione) |
| [Comando di test](./test.command.it.md) | Un valore che i passi del test mandano dentro il programma |

### Verifiche

| Blocco | Cosa fa |
|---|---|
| [Sonda](./test.probe.it.md) | Registra un valore per il report e per i controlli dei passi |
| [Verifica](./test.check.it.md) | Controlla ogni valore che arriva; il verdetto va nel report |
| [Fine del test](./test.end.it.md) | Un impulso su superato o fallito chiude lo scenario |

## Un primo esempio

Un regolatore di temperatura provato senza forno: nella versione di test dello schema, un modello **Impianto** (primo ordine, K = 2, τ = 60 s) sta intorno al regolatore, una **Sonda** registra la temperatura e una **Verifica** controlla che arrivi tra 19 e 21 gradi.

```
[Regolatore] uscita ──▶ u [Impianto] y ──▶ misura [Regolatore]
                                  y ──▶ valore [Sonda «temperatura»]
                                  y ──▶ valore [Verifica «a regime»]
```

Un test fa partire il programma con il tempo del test a velocità 100: in pochi secondi reali provi dieci minuti di regolazione, con lo stesso risultato a ogni prova.

## Errori

Gli errori (ingresso non numerico, equazione non valida, guasto sconosciuto…) escono dalla porta **Exception** del blocco, o vanno nella console principale se non è collegata. I messaggi sono nella pagina di ogni blocco, in italiano.

## Vedi anche

- [Come si scrive e si esegue un test](./tests.it.md), la guida dell'IDE
- [Controlli automatici](../control/index.it.md), per i regolatori e i modelli lineari
- [Come funziona un blocco](../../ide/blocks.it.md)
