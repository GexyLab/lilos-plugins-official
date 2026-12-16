# Integrali

`integrals` · richiede il motore di Logic Studio ([logicstudio-engine](../../../../developer/reference/engine/index.it.md))

I blocchi per gli **integrali**: l'integrale definito (anche con estremi infiniti), la primitiva simbolica, la funzione integrale, il valore medio, l'area tra due curve, i solidi di rotazione, la lunghezza d'arco, gli integrali doppi e tripli, l'integrale di dati e di segnali, e le equazioni differenziali.

## Indice

- [Come si installa](#come-si-installa)
- [I blocchi](#i-blocchi)
  - [Integrali di funzioni](#integrali-di-funzioni)
  - [Applicazioni geometriche](#applicazioni-geometriche)
  - [Dati e segnali](#dati-e-segnali)
  - [Equazioni differenziali](#equazioni-differenziali)
- [Le espressioni](#le-espressioni)
- [Gli estremi dell'intervallo](#gli-estremi-dellintervallo)
- [Quando i blocchi calcolano](#quando-i-blocchi-calcolano)
- [I limiti](#i-limiti)
- [Errori](#errori)
- [Vedi anche](#vedi-anche)

## Come si installa

Il modulo non arriva con l'IDE. Si installa dal **Marketplace** di Logic Studio: si chiama `integrals`. Se manca il motore, il Marketplace lo installa insieme. Dopo l'installazione i blocchi compaiono nella scheda **Blocchi** dell'IDE, nella categoria **Integrali**.

Un progetto che usa questi blocchi su un lilOS dove il modulo non c'è mostra i blocchi con **Manca il modulo**, e un programma attivo resta in attesa finché il modulo torna.

## I blocchi

### Integrali di funzioni

| Blocco | Cosa fa |
|---|---|
| [Integrale definito](./int.definite.it.md) | Calcola ∫ f(x) dx tra due estremi, con il metodo che scegli; gli estremi possono essere infiniti. |
| [Primitiva (integrale indefinito)](./int.primitive.it.md) | Trova la primitiva F(x) come testo, e controlla il risultato derivandolo. |
| [Funzione integrale](./int.function.it.md) | Calcola F(x) = ∫ₐˣ f(t) dt per un numero o per una lista di valori di x. |
| [Valore medio in [a, b]](./int.mean.it.md) | Il valore medio di f su un intervallo, e un punto c dove f vale proprio la media. |

### Applicazioni geometriche

| Blocco | Cosa fa |
|---|---|
| [Area tra due curve](./int.area.it.md) | L'area tra f e g (o tra f e l'asse x), e i punti dove le curve si incontrano. |
| [Solido di rotazione](./int.revolution.it.md) | Volume e superficie laterale di un solido che nasce ruotando una curva attorno all'asse x o y. |
| [Lunghezza d'arco](./int.arcLength.it.md) | La lunghezza di una curva tra due estremi. |
| [Integrale doppio e triplo](./int.multiple.it.md) | ∬ e ∭, anche con estremi che dipendono dalle variabili esterne. |

### Dati e segnali

| Blocco | Cosa fa |
|---|---|
| [Integrale di dati campionati](./int.data.it.md) | L'integrale di una lista di numeri o di punti `{x, y}`, con trapezi o Simpson, e l'integrale progressivo. |
| [Integratore di segnale](./int.signal.it.md) | Somma nel tempo un valore che arriva da un sensore, con azzeramento e limiti anti-windup. |

### Equazioni differenziali

| Blocco | Cosa fa |
|---|---|
| [Equazione differenziale](./int.ode.it.md) | Risolve y′ = f(x, y) o y″ = f(x, y, y′) con Runge-Kutta o Eulero. |

## Le espressioni

Le funzioni viaggiano come **testo**, con la stessa sintassi del modulo [Funzioni e derivate](../functions/index.it.md) (lì c'è la descrizione completa, e il blocco [Funzione f(x)](../functions/fn.define.it.md) per dare un nome a una funzione e ai suoi parametri):

- i numeri si scrivono con il **punto** (`2.5`, `1e-3`);
- gli operatori sono `+ - * / ^`; la potenza si scrive anche `**`, `²`, `³`;
- il prodotto può restare **implicito**: `3x`, `2(x+1)`, `x sin(x)`, `(x+1)(x-1)`;
- le funzioni: `sin cos tan cot sec csc`, `asin acos atan`, `sinh cosh tanh`, `asinh acosh atanh`, `exp`, `ln` (naturale), `log` (base 10, o `log(b, x)`), `log2`, `log10`, `sqrt`, `cbrt`, `root(n, x)`, `abs`, `sign`, `floor`, `ceil`, `round`, `min`, `max`, `atan2`, `pow`, `hypot`;
- le costanti sono `pi` (anche `π`) ed `e`;
- gli angoli sono sempre in **radianti**.

Ogni blocco prende la funzione dall'ingresso **f** o, se non è collegato, dall'impostazione **Funzione**. La variabile si chiama `x`; nelle Proprietà puoi darle un altro nome (**Variabile**), per esempio `t`. Un altro nome nell'espressione (per esempio `k` in `k*x`) è un **parametro senza valore**: dagli un valore con [Funzione f(x)](../functions/fn.define.it.md), oppure scrivi un numero.

## Gli estremi dell'intervallo

Gli estremi (**a**, **b**) possono arrivare da un ingresso o essere scritti nelle Proprietà. Si scrivono come:

- un **numero**: `2`, `-1.5`, anche con la virgola (`2,5`);
- un'**espressione senza variabili**: `pi/2`, `2*pi`, `sqrt(2)`, `e^2`;
- **`inf`** e **`-inf`** (anche `∞` e `-∞`), solo dove il blocco lo ammette: [Integrale definito](./int.definite.it.md) e [Funzione integrale](./int.function.it.md). Con gli estremi infiniti vale solo il metodo Gauss-Kronrod.

Nell'[Integrale definito](./int.definite.it.md), se a è più grande di b l'integrale cambia segno. Se a e b sono uguali, l'integrale vale 0.

## Quando i blocchi calcolano

I blocchi che hanno tutti gli ingressi anche come impostazioni ([Integrale definito](./int.definite.it.md), [Primitiva](./int.primitive.it.md), [Valore medio](./int.mean.it.md), [Area](./int.area.it.md), [Solido di rotazione](./int.revolution.it.md), [Lunghezza d'arco](./int.arcLength.it.md), [Integrale doppio e triplo](./int.multiple.it.md), [Equazione differenziale](./int.ode.it.md)) **calcolano una volta all'avvio dello schema** quando nessun ingresso è collegato: basta scrivere la funzione e gli estremi nelle Proprietà. Con un ingresso collegato calcolano a ogni valore che arriva, quando hanno ricevuto tutti i valori collegati.

## I limiti

Per non bloccare il motore con uno schema troppo pesante:

| Calcolo | Limite |
|---|---|
| Ogni integrale numerico | 100000 valutazioni della funzione |
| Integrale doppio e triplo | 2000000 valutazioni |
| Equazione differenziale | 1000000 valutazioni |
| Funzione integrale con una lista | 1000 valori di x |
| Lista di dati | 10000 elementi |
| Espressione | 2000 caratteri |

Oltre il limite il blocco manda un errore (per esempio «Troppe valutazioni della funzione (più di 100000)»). Vedi anche [Limiti e quote](../../../../developer/reference/engine/limits.it.md).

## Errori

Gli errori (un'espressione scritta male, un parametro senza valore, una funzione che non ha un valore finito, una primitiva che non si trova…) escono dalla porta **Exception** del blocco, o vanno nella console principale se non è collegata. Ogni pagina elenca i messaggi esatti.

## Vedi anche

- [Funzioni e derivate](../functions/index.it.md) per la sintassi completa, le derivate e la tabella dei valori ([Derivata](../functions/fn.derivative.it.md), [Tabella valori](../functions/fn.table.it.md))
- [Geometria solida](../solid/index.it.md) per volumi e superfici dei solidi più comuni (per esempio [Sfera](../solid/solid.sphere.it.md))
- [Valore Numero](../core/core.valueNumber.it.md) e [Print (console.log)](../core/core.consoleWrite.it.md) per dare un valore a un blocco e vederne il risultato
- [Come funziona un blocco](../../ide/blocks.it.md)
