# Analisi numerica

`numeric` · richiede il motore di Logic Studio ([logicstudio-engine](../../../../developer/reference/engine/index.it.md))

I blocchi per i **calcoli numerici** che gli altri moduli di matematica non hanno: campionare una funzione, comporla, semplificarla, il gradiente, massimi e minimi; le successioni, le serie e la simulazione nel tempo di un'equazione differenziale; la derivata, l'interpolazione (anche su una griglia e da punti sparsi) e la regressione di dati misurati; i numeri complessi.

## Indice

- [Come si installa](#come-si-installa)
- [I blocchi](#i-blocchi)
  - [Una funzione scritta come formula](#una-funzione-scritta-come-formula)
  - [Successioni, serie ed equazioni differenziali](#successioni-serie-ed-equazioni-differenziali)
  - [Dati misurati, griglie e numeri complessi](#dati-misurati-griglie-e-numeri-complessi)
- [Le formule](#le-formule)
- [Dove sono gli altri blocchi](#dove-sono-gli-altri-blocchi)
- [Vedi anche](#vedi-anche)

## Come si installa

Il modulo non arriva con l'IDE. Si installa dal **Marketplace** di Logic Studio: si chiama `numeric` («Logic Studio: i blocchi per l'analisi numerica…»). Se manca il motore, il Marketplace lo installa insieme. Dopo l'installazione i blocchi compaiono nella scheda **Blocchi** dell'IDE, nella categoria **Analisi numerica**.

Un progetto che usa questi blocchi su un lilOS dove il modulo non c'è mostra i blocchi con **Manca il modulo**, e un programma attivo resta in attesa finché il modulo torna.

## I blocchi

### Una funzione scritta come formula

| Blocco | Cosa fa |
|---|---|
| [Campiona f](./num.sample.it.md) | Calcola la funzione su tanti punti tra due estremi: le liste x e y e i punti per un grafico. |
| [Componi f∘g](./num.compose.it.md) | Mette una funzione dentro un'altra: `f(g(x))`. |
| [Semplifica](./num.simplify.it.md) | Scrive la funzione in modo più semplice, o la sviluppa come polinomio. |
| [Gradiente ∇f](./num.gradient.it.md) | Il gradiente di una funzione di più variabili in un punto. |
| [Massimi · Minimi · Flessi](./num.extrema.it.md) | Massimi, minimi e flessi in un intervallo, e il punto più alto e più basso. |

### Successioni, serie ed equazioni differenziali

| Blocco | Cosa fa |
|---|---|
| [Successione aₙ](./num.sequence.it.md) | I termini di una successione, esplicita o per ricorrenza (Fibonacci). |
| [Serie Σ · Produttoria Π](./num.series.it.md) | Somma Σ o produttoria Π, anche infinita, con il giudizio sulla convergenza. |
| [Simula nel tempo](./num.simulate.it.md) | Un'equazione differenziale (o un sistema) che scorre nel tempo, mentre lo schema gira. |

### Dati misurati, griglie e numeri complessi

| Blocco | Cosa fa |
|---|---|
| [Derivata di dati](./num.dataDerivative.it.md) | La pendenza `dy/dx` di una lista di dati, anche con le x irregolari. |
| [Interpolazione](./num.interpolate.it.md) | La curva che passa per i punti (lineare, Lagrange, spline, pchip, makima, a gradini) e il suo valore in mezzo. |
| [Interpolazione su una griglia (interp2)](./num.interpolate2.it.md) | Il valore in mezzo a una griglia `{ x, y, z }` (bilineare, più vicino, bicubica), o la griglia più fitta. |
| [Da punti sparsi a una griglia (griddata)](./num.griddata.it.md) | Punti `(x, y, z)` sparsi → una griglia regolare (triangoli di Delaunay, più vicino, spline biarmonica), per [Superficie 3D](../plot3d/p3d.surface.it.md), [Curve di livello](../cartesian/cart.contour.it.md) e [Mappa di colori](../cartesian/cart.colormap.it.md). |
| [Regressione (fit)](./num.fit.it.md) | La curva che meglio approssima i dati (retta, polinomio, esponenziale, logaritmo, potenza), con R². |
| [Numeri complessi](./num.complex.it.md) | I conti con i numeri complessi, anche in forma polare. |

I blocchi che partono da soli all'avvio dello schema, quando niente è collegato ai loro ingressi, sono quelli che calcolano con le impostazioni: **Campiona f**, **Componi f∘g**, **Semplifica**, **Gradiente ∇f**, **Massimi · Minimi · Flessi**, **Successione aₙ**, **Serie Σ · Produttoria Π** e **Numeri complessi**. **Derivata di dati**, **Interpolazione**, **Interpolazione su una griglia**, **Da punti sparsi a una griglia** e **Regressione** aspettano i dati; **Simula nel tempo** parte con l'impulso **avvia** (o da sola, se lo si sceglie).

## Le formule

Una funzione viaggia come **testo**, con la stessa sintassi dei blocchi di [Funzioni e derivate](../functions/index.it.md): un'espressione come `3x^2 + 2sin(x) - ln(x)`, con il prodotto implicito (`3x`), le costanti `pi` ed `e`, gli angoli in **radianti** e le funzioni `sin`, `cos`, `exp`, `ln`, `log`, `sqrt`… La sintassi completa, le funzioni e gli errori sono spiegati nella pagina [Funzioni e derivate](../functions/index.it.md), sezione «Le espressioni»: vale tale e quale qui.

Ogni blocco con una funzione la prende dall'ingresso **f** o, se **f** non è collegato, dall'impostazione **Funzione**; la variabile è `x` (o il nome scelto in **Variabile**). Un altro nome nella funzione è un **parametro** e ha bisogno di un valore, che si dà con il blocco [Funzione f(x)](../functions/fn.define.it.md). Fanno eccezione [Componi f∘g](./num.compose.it.md) e [Semplifica](./num.simplify.it.md), che lavorano sul testo e lasciano i parametri dove sono, e [Gradiente ∇f](./num.gradient.it.md), che ha più variabili (impostazione **Variabili**).

Tutti i cicli di calcolo sono limitati (punti, termini, passi e al massimo 8 secondi): un blocco non occupa mai a lungo il programma. Gli errori escono dalla porta **Exception** del blocco.

## Dove sono gli altri blocchi

Questo modulo ha solo quello che gli altri non hanno. Il resto della matematica con le formule è in:

| Cosa | Dove |
|---|---|
| Valore di una funzione, tabella di valori, risolvere `f(x) = 0`, polinomi | [Funzione f(x)](../functions/fn.define.it.md), [Calcola f(x)](../functions/fn.eval.it.md), [Tabella valori](../functions/fn.table.it.md), [Risolvi f(x) = 0](../functions/fn.solve.it.md), [Polinomio](../functions/fn.poly.it.md), [Operazioni tra polinomi](../functions/fn.polyOps.it.md) |
| Derivata (simbolica e in un punto), retta tangente, limite, polinomio di Taylor, studio di funzione, derivata di un segnale | [Derivata (simbolica)](../functions/fn.derivative.it.md), [Derivata in un punto](../functions/fn.derivativeAt.it.md), [Retta tangente](../functions/fn.tangent.it.md), [Limite](../functions/fn.limit.it.md), [Polinomio di Taylor](../functions/fn.taylor.it.md), [Studio di funzione](../functions/fn.study.it.md), [Derivata di un segnale](../functions/fn.signalDerivative.it.md) |
| Integrale definito e indefinito, integrale di dati e di un segnale, equazione differenziale risolta in un colpo solo | [Integrale definito](../integrals/int.definite.it.md), [Primitiva](../integrals/int.primitive.it.md), [Integrale di dati](../integrals/int.data.it.md), [Integrale di un segnale](../integrals/int.signal.it.md), [Equazione differenziale](../integrals/int.ode.it.md) |
| Una griglia `z = f(x, y)` da una formula e un campo vettoriale | [Griglia z = f(x, y)](../functions/fn.grid.it.md), [Campo vettoriale (u, v)](../functions/fn.field.it.md) |
| Trasformata di Fourier e tutto il resto dei segnali | [FFT](../signals/sig.fft.it.md) e gli altri blocchi di [Segnali](../signals/index.it.md) |

## Vedi anche

- [Funzioni e derivate](../functions/index.it.md)
- [Integrali](../integrals/index.it.md)
- [Segnali](../signals/index.it.md)
- [Come funziona un blocco](../../ide/blocks.it.md)
