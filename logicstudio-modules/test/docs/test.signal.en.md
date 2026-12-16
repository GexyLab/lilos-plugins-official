# Test signal

`test.signal` · Test · [Test](./index.en.md) · version 1

Takes the place of a real input in a test and produces a **signal that changes over time**: sine, square wave, triangle, sawtooth, step, ramp, pulses or random numbers. It gives the program an input with a known shape.

Like every block in the module it is **for tests only**: it goes only in the test version of a schema, never in a real schema. The engine refuses it in Run and in active programs with "Il blocco … si usa solo nei test".

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A sine to try a filter](#1-a-sine-to-try-a-filter)
  - [2. A step](#2-a-step)
  - [3. A signal that starts on command](#3-a-signal-that-starts-on-command)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **on** (`on`) | boolean | `true` starts the signal (from zero), `false` stops it. |
| **amplitude** (`amplitude`) | number | Changes the amplitude. Hidden by default. |
| **offset** (`offset`) | number | Changes the offset (the value it swings around). Hidden by default. |
| **period (s)** (`period`) | number | Changes the period. Hidden by default. |
| **the real block's ports** | as the real block | A value on one of these inputs sends the signal's value at that moment at once (if the signal is on). |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | The value of the signal. It also goes to the real block's output chosen in the Settings (or the first). |
| **Exception** (`error`) | object | Not used by this block. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Shape** (`shape`) | Sine, Square, Triangle, Sawtooth, Step (after one period), Ramp, Pulses, Random | Sine | The shape of the signal. |
| **Amplitude** (`amplitude`) | number | 1 | How far the signal moves from the offset. |
| **Offset** (`offset`) | number | 0 | The value the signal swings around. |
| **Period (seconds)** (`period`) | 0.001 or more | 10 | The length of a cycle. |
| **Time on (%)** (`duty`) | 0 to 100 | 50 | For **Pulses**: the part of the period when the signal is high. Shown only with the Pulses shape. |
| **A value every (seconds)** (`every`) | 0.01 to 3600 | 0.5 | How often it sends a value. |
| **For (seconds, 0: always)** (`duration`) | 0 or more | 0 | After how long the signal stops. |
| **Starts on its own** (`atStart`) | Boolean | yes | Starts as soon as the test starts, without waiting for **on**. |
| **Output of the real block** (`port`) | text | empty (the first) | Which output of the real block gets the value. |

## How it works

- You use it in a **test version** of a schema: in the real block's menu choose **Replace in the test** and then **Test signal**. The block keeps the real block's place, links and ports; **Back to the real block** puts it back as it was.
- When it starts, the signal's time is zero and it sends a value at once, then one every **A value every** seconds. With **For** above 0 it stops after that time.
- The shapes, with `A` amplitude, `C` offset, `P` period: sine `C + A·sin(2πt/P)`; square `C + A` for half the period and `C − A` for the other half; triangle and sawtooth between `C − A` and `C + A`; **step** `C` up to one period and then `C + A`; **ramp** `C + A·t/P`; **pulses** `C + A` for the share of **Time on** and `C` for the rest; **random** a number between `C − A` and `C + A`.
- Time is **the test's** and the random numbers come from the test's **seed**: the same test gives the same values.

## Examples

### 1. A sine to try a filter

Shape Sine, amplitude 5, offset 20, period 60 s, a value every 1 s: the program gets a slow wave around 20.

```
[Test signal] value ──▶ value [Filter] ──▶ value [Probe]
```

### 2. A step

Shape Step, amplitude 10, period 30: the signal stays at 0 for 30 seconds and then goes to 10. You see how the program reacts.

### 3. A signal that starts on command

**Starts on its own** off. A [Test command](./test.command.en.md) with `true` on the **on** input starts it; with `false` it stops it.

```
[Test command] value ──▶ on [Test signal] value ──▶ [Program]
```

## Errors

| Message | When |
|---|---|
| ampiezza: serve un numero (or livello, periodo) ("amplitude: a number is needed") | A non-numeric value arrives on **amplitude**, **offset** or **period (s)**: the message carries the name of the port. |
| Il blocco … si usa solo nei test | The block is in a real schema, in Run or in an active program. |

## See also

- [Simulated sensor](./test.sensor.en.md), for readings with noise and faults
- [Stand-in](./test.stub.en.md), for fixed answers
- [Test command](./test.command.en.md), to start the signal on command
- [Probe](./test.probe.en.md), to record what the program does with the signal
- [Test](./index.en.md), all the blocks of the module
- [How a block works](../../ide/blocks.en.md)
