# Redis · Esiste (EXISTS)

`redis.exists` · Database · [Blocchi Redis](./index.it.md) · versione 1

Dice se una **chiave** esiste. Con una lista di chiavi dice se esistono tutte, e quante.

## Indice

- [Ingressi](#ingressi)
- [Uscite](#uscite)
- [Porte aggiuntive](#porte-aggiuntive)
- [Impostazioni](#impostazioni)
- [Come funziona](#come-funziona)
- [Esempi](#esempi)
  - [1. Mostrare se un utente è collegato](#1-mostrare-se-un-utente-è-collegato)
  - [2. Controllare più chiavi insieme](#2-controllare-più-chiavi-insieme)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Ingressi

| Porta | Tipo | Descrizione |
|---|---|---|
| **esegui** (`run`) | impulso | Qualsiasi valore che arriva qui fa partire l'operazione. |
| **connessione** (`connection`) | oggetto | Il riferimento di un blocco [Redis · Connessione (connect)](./redis.connect.it.md). Non avvia il blocco. |
| **chiave o lista** (`key`) | qualsiasi | Una chiave (testo) o una lista di chiavi. Se ha un valore non vuoto, prende il posto della **Chiave** delle impostazioni. Non avvia il blocco. |

## Uscite

| Porta | Tipo | Descrizione |
|---|---|---|
| **esiste** (`exists`) | booleano | `true` se la chiave esiste (con una lista: se esistono tutte). |
| **quante** (`count`) | numero | Nascosta. Quante delle chiavi esistono. Una chiave ripetuta nella lista conta ogni volta. |
| **Exception** (`error`) | oggetto | Quando il controllo non riesce: connessione mancante o chiusa, chiave mancante, tempo scaduto… |

Le porte nascoste si mostrano con l'**occhio** nelle **Proprietà**.

## Porte aggiuntive

Questo blocco non ha porte aggiuntive.

## Impostazioni

| Impostazione | Valori | Predefinito | Cosa fa |
|---|---|---|---|
| **Chiave** (`key`) | testo | vuoto | La chiave, quando l'ingresso **chiave** non ha un valore. Al massimo 10000 caratteri. |

## Come funziona

Quando arriva un valore su **esegui**, il blocco chiede a Redis `EXISTS chiave [chiave …]`.

- Funziona con chiavi di qualsiasi tipo.
- Con una **lista**: **esiste** è vero solo se *tutte* le chiavi ci sono; **quante** dice quante ce ne sono (da 1 a 10000 chiavi).
- Una chiave con la scadenza passata non esiste più.

## Esempi

### 1. Mostrare se un utente è collegato

**Chiave** `online:anna`.

```
[Intervallo (setInterval): 10 s] impulso ──▶ esegui [Redis · Esiste (EXISTS)] esiste ──▶ valore [Spia]
```

Un altro programma scrive `online:anna` con una scadenza di 30 secondi ogni 10 secondi: la spia è accesa finché Anna è collegata.

### 2. Controllare più chiavi insieme

```
[Lista [ ]: "cfg:a", "cfg:b", "cfg:c"] lista ──▶ chiave o lista [Redis · Esiste (EXISTS)] quante ──▶ valore [Valore]
```

**quante** dice per esempio `2` se ne manca una; **esiste** sarebbe `false`.

## Errori

I messaggi sono in italiano, come li manda il blocco; i messaggi del server Redis sono nella lingua del server (inglese), su una riga. Gli errori di connessione, di rete e di quota più comuni (connessione mancante o chiusa, indirizzo non permesso, «Questo è il database di lilOS: i blocchi non possono usarlo», troppe operazioni…) sono elencati nella pagina [Blocchi Redis](./index.it.md). In più:

| Messaggio | Quando |
|---|---|
| Manca la chiave | **Chiave** è vuota e l'ingresso **chiave** non ha un valore. |
| Chiave troppo lunga | La chiave supera 10000 caratteri. |
| Servono da 1 a 10000 chiavi | La lista è vuota o ha più di 10000 chiavi. |
| Redis non ha risposto in 30 s | Il comando ha superato il tempo massimo di un'operazione. |
| ERR … / altri messaggi del server | Il server rifiuta il comando (per esempio `ERR value is not an integer or out of range`): il messaggio è del server, in inglese. |

## Vedi anche

- [Redis · Leggi (GET)](./redis.get.it.md), [Redis · Elimina (DEL)](./redis.del.it.md)
- [Redis · Scadenza (EXPIRE · TTL)](./redis.expire.it.md), per i secondi che mancano
- [Blocchi Redis](./index.it.md), per i valori, i limiti, le quote e le impostazioni del modulo
- [Limiti](../../../../developer/reference/engine/limits.it.md), [Come funziona un blocco](../../ide/blocks.it.md)
