# Numerical analysis

`numeric` · needs the Logic Studio engine ([logicstudio-engine](../../../../developer/reference/engine/index.en.md))

The blocks for the **numerical calculations** that the other math modules do not have: sampling a function, composing it, simplifying it, the gradient, maxima and minima; sequences, series and the real-time simulation of a differential equation; the derivative, interpolation (also on a grid and from scattered points) and regression of measured data; complex numbers.

## Contents

- [How to install](#how-to-install)
- [The blocks](#the-blocks)
  - [A function written as a formula](#a-function-written-as-a-formula)
  - [Sequences, series and differential equations](#sequences-series-and-differential-equations)
  - [Measured data, grids and complex numbers](#measured-data-grids-and-complex-numbers)
- [Formulas](#formulas)
- [Where the other blocks are](#where-the-other-blocks-are)
- [See also](#see-also)

## How to install

The module does not come with the IDE. It is installed from Logic Studio's **Marketplace**: it is called `numeric` («Logic Studio: the blocks for numerical analysis…»). If the engine is missing, the Marketplace installs it together. After the installation the blocks show in the **Blocks** tab of the IDE, in the category **Numerical analysis**.

A project that uses these blocks on a lilOS where the module is missing shows the blocks with **The module is missing**, and a running program waits until the module comes back.

## The blocks

### A function written as a formula

| Block | What it does |
|---|---|
| [Sample f](./num.sample.en.md) | Computes the function on many points between two ends: the x and y lists and the points for a chart. |
| [Compose f∘g](./num.compose.en.md) | Puts one function into another: `f(g(x))`. |
| [Simplify](./num.simplify.en.md) | Writes the function in a simpler way, or expands it as a polynomial. |
| [Gradient ∇f](./num.gradient.en.md) | The gradient of a function of several variables at a point. |
| [Maxima · Minima · Inflections](./num.extrema.en.md) | Maxima, minima and inflections in an interval, and the highest and lowest point. |

### Sequences, series and differential equations

| Block | What it does |
|---|---|
| [Sequence aₙ](./num.sequence.en.md) | The terms of a sequence, explicit or by recurrence (Fibonacci). |
| [Series Σ · Product Π](./num.series.en.md) | Sum Σ or product Π, also infinite, with a verdict on convergence. |
| [Simulate over time](./num.simulate.en.md) | A differential equation (or a system) running in time while the schema runs. |

### Measured data, grids and complex numbers

| Block | What it does |
|---|---|
| [Derivative of data](./num.dataDerivative.en.md) | The slope `dy/dx` of a list of data, also with irregular x. |
| [Interpolation](./num.interpolate.en.md) | The curve through the points (linear, Lagrange, spline, pchip, makima, steps) and its value in between. |
| [Interpolation on a grid (interp2)](./num.interpolate2.en.md) | The value in between a grid `{ x, y, z }` (bilinear, nearest, bicubic), or the finer grid. |
| [Scattered points to a grid (griddata)](./num.griddata.en.md) | Scattered points `(x, y, z)` → a regular grid (Delaunay triangles, nearest, biharmonic spline), for [3D surface](../plot3d/p3d.surface.en.md), [Contour plot](../cartesian/cart.contour.en.md) and [Colour map](../cartesian/cart.colormap.en.md). |
| [Regression (fit)](./num.fit.en.md) | The curve that best approximates the data (line, polynomial, exponential, logarithm, power), with R². |
| [Complex numbers](./num.complex.en.md) | Calculations with complex numbers, also in polar form. |

The blocks that start by themselves when the schema starts, when nothing is linked to their inputs, are the ones that compute with the settings: **Sample f**, **Compose f∘g**, **Simplify**, **Gradient ∇f**, **Maxima · Minima · Inflections**, **Sequence aₙ**, **Series Σ · Product Π** and **Complex numbers**. **Derivative of data**, **Interpolation**, **Interpolation on a grid**, **Scattered points to a grid** and **Regression** wait for the data; **Simulate over time** starts with the **start** pulse (or by itself, if chosen).

## Formulas

A function travels as **text**, with the same syntax as the blocks of [Functions and derivatives](../functions/index.en.md): an expression like `3x^2 + 2sin(x) - ln(x)`, with the implicit product (`3x`), the constants `pi` and `e`, angles in **radians** and the functions `sin`, `cos`, `exp`, `ln`, `log`, `sqrt`… The full syntax, the functions and the errors are explained in the page [Functions and derivatives](../functions/index.en.md), section «Expressions»: it holds here exactly as it is.

Every block with a function takes it from the **f** input or, if **f** is not linked, from the **Function** setting; the variable is `x` (or the name chosen in **Variable**). Any other name in the function is a **parameter** and needs a value, which is given with the block [Function f(x)](../functions/fn.define.en.md). The exceptions are [Compose f∘g](./num.compose.en.md) and [Simplify](./num.simplify.en.md), which work on the text and leave the parameters where they are, and [Gradient ∇f](./num.gradient.en.md), which has several variables (**Variables** setting).

All the loops are bounded (points, terms, steps and 8 seconds at most): a block never holds the program for long. Errors come out of the **Exception** port of the block.

## Where the other blocks are

This module has only what the others do not have. The rest of the math with formulas is in:

| What | Where |
|---|---|
| Value of a function, table of values, solving `f(x) = 0`, polynomials | [Function f(x)](../functions/fn.define.en.md), [Evaluate f(x)](../functions/fn.eval.en.md), [Table of values](../functions/fn.table.en.md), [Solve f(x) = 0](../functions/fn.solve.en.md), [Polynomial](../functions/fn.poly.en.md), [Operations on polynomials](../functions/fn.polyOps.en.md) |
| Derivative (symbolic and at a point), tangent line, limit, Taylor polynomial, study of a function, derivative of a signal | [Derivative (symbolic)](../functions/fn.derivative.en.md), [Derivative at a point](../functions/fn.derivativeAt.en.md), [Tangent line](../functions/fn.tangent.en.md), [Limit](../functions/fn.limit.en.md), [Taylor polynomial](../functions/fn.taylor.en.md), [Study of a function](../functions/fn.study.en.md), [Rate of change of a signal](../functions/fn.signalDerivative.en.md) |
| Definite and indefinite integral, integral of data and of a signal, differential equation solved in one go | [Definite integral](../integrals/int.definite.en.md), [Primitive](../integrals/int.primitive.en.md), [Integral of data](../integrals/int.data.en.md), [Integral of a signal](../integrals/int.signal.en.md), [Differential equation](../integrals/int.ode.en.md) |
| A grid `z = f(x, y)` from a formula and a vector field | [Grid z = f(x, y)](../functions/fn.grid.en.md), [Vector field (u, v)](../functions/fn.field.en.md) |
| Fourier transform and the rest of the signals | [FFT](../signals/sig.fft.en.md) and the other blocks of [Signals](../signals/index.en.md) |

## See also

- [Functions and derivatives](../functions/index.en.md)
- [Integrals](../integrals/index.en.md)
- [Signals](../signals/index.en.md)
- [How a block works](../../ide/blocks.en.md)
