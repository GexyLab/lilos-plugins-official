# Plant model

`test.plant` · Test · [Test](./index.en.md) · version 1

The **model of the plant** for closed-loop tests: it sits around the program and imitates its response. The program sends it a command **u** (for example the power of a heater) and the model computes the output **y** (the temperature), which the program reads as if it were the real one. This way you can try a controller without the plant.

Like every block in the module it is **for tests only**: it goes only in the test version of a schema, never in a real schema. The engine refuses it in Run and in active programs with "Il blocco … si usa solo nei test".

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A first-order oven](#1-a-first-order-oven)
  - [2. With dead time and noise](#2-with-dead-time-and-noise)
  - [3. An equation](#3-an-equation)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **input u** (`u`) | number | The plant's command. The model uses it after the dead time. |
| **reset** (`reset`) | pulse | Takes the model back to its initial state. Hidden by default. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **output y** (`y`) | number | The model's output, with the measurement noise. It comes out at the start and at every step. |
| **Exception** (`error`) | object | Invalid equation, non-numeric input or a model that diverges. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Model** (`mode`) | First order (K, τ), Second order (K, ωn, ζ), Integrator (K), Equation dy/dt = f(y, u, t) | First order | The kind of model. |
| **Gain K** (`K`) | number | 1 | The gain. Shown with first order, second order and integrator. |
| **Time constant τ (s)** (`tau`) | 0.001 or more | 10 | With first order. |
| **Natural frequency ωn (rad/s)** (`wn`) | 0.0001 or more | 1 | With second order. |
| **Damping ζ** (`zeta`) | 0 or more | 0.7 | With second order. |
| **dy/dt =** (`expr`) | text | `-y + u` | With the equation: an expression in the variables `y`, `u` and `t`. |
| **Dead time (s)** (`dead`) | 0 to 3600 | 0 | The delay with which the model sees the command. |
| **Starting output y(0)** (`y0`) | number | 0 | The value of y at the start and after a reset. |
| **Measurement noise (standard deviation)** (`noise`) | 0 or more | 0 | Noise added to the output (it does not enter the model). |
| **Step (seconds)** (`step`) | 0.001 to 60 | 0.1 | How often the model advances and sends y. |

## How it works

- The models: **first order** `dy/dt = (K·u − y) / τ`; **second order** `y'' = ωn²·(K·u − y) − 2ζωn·y'`; **integrator** `dy/dt = K·u`; **equation** `dy/dt = f(y, u, t)` written as text, for example `-y + u` or `-0.5*y + 2*u*sin(t)`. A decimal comma is accepted.
- The model advances every **Step** with the **fourth-order Runge-Kutta** method (RK4), holding u constant over the step. After each step it sends y.
- **Dead time**: the command reaches the model after this time. Until then the model sees the last command older than the dead time (at the start, 0).
- The **measurement noise** is added to y as it comes out, with random numbers from the test's **seed**: the same test gives the same values. The noise does not enter the equation.
- Time is **the test's**: speed 1, 10, 100 or Max.
- It usually sits in a **model schema** of the test (a schema that exists only in the test), linked to the controller's output and to the program's sensor input.

## Examples

### 1. A first-order oven

K = 2, τ = 60 s, y(0) = 20. The program sends the power on **u** and reads the temperature on **y**: with `u` constant at 10, after about 4τ (4 minutes) the temperature settles at K·u = 20.

```
[Controller] output ──▶ u [Plant model] y ──▶ measurement [Controller]
```

### 2. With dead time and noise

First order, τ = 30, dead time 5 s, noise 0.2: the controller sees the response late and disturbed, as on the real plant.

### 3. An equation

`dy/dt =` `-0.1*y + 0.5*u - 0.02`: a tank that empties by itself. With `u` constant at 0, y falls to a negative value, and the model can diverge if the equation is unstable.

## Errors

| Message | When |
|---|---|
| Equazione dell'impianto: … ("Plant equation: …") | The written equation is not valid (the rest of the message says why). At the start. |
| L'ingresso u deve essere un numero ("The input u must be a number") | A non-numeric value arrives on **input u**. |
| L'uscita dell'impianto non è più un numero finito: il modello diverge ("The plant's output is no longer a finite number: the model diverges") | The computation is no longer a number (instability): the model starts again from the beginning. |
| Il blocco … si usa solo nei test | The block is in a real schema, in Run or in an active program. |

## See also

- [Simulated sensor](./test.sensor.en.md), for readings with noise and faults without a model
- [Probe](./test.probe.en.md), to record y in the report
- [Check](./test.check.en.md), to check that the program brings y to the wanted value
- [End of the test](./test.end.en.md), to end the scenario when y reaches the value
- [Test](./index.en.md), all the blocks of the module
- [How a block works](../../ide/blocks.en.md)
