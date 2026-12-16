# Simulated sensor

`test.sensor` · Test · [Test](./index.en.md) · version 1

Takes the place of a real sensor in a test and produces **fake but realistic readings**: a true value with noise, drift, resolution and limits, and if you want a **fault** (stuck, silent, a spike, more noise, unreachable). It shows how the program behaves with a sensor that is not perfect, without touching the device.

Like every block in the module it is **for tests only**: it goes only in the test version of a schema, never in a real schema. The engine refuses it in Run and in active programs with "Il blocco … si usa solo nei test".

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A noisy thermometer](#1-a-noisy-thermometer)
  - [2. The sensor gets stuck](#2-the-sensor-gets-stuck)
  - [3. A spike](#3-a-spike)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **true value** (`base`) | number | Changes the true value the reading starts from. |
| **fault** (`fault`) | text | Changes the fault: `none`, `stuck`, `dropout`, `spike`, `noise` or `offline`. |
| **read** (`read`) | pulse | A reading now. Hidden by default. |
| **the real block's ports** | as the real block | A value on one of these inputs (for example a read request) starts a reading now. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **reading** (`value`) | number | The reading. It also goes to the real block's output chosen in the Settings (or the first). |
| **Exception** (`error`) | object | The sensor is **unreachable** (fault `offline`): `Sensore non raggiungibile`. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **True value** (`base`) | number | 20 | The value without noise or drift. |
| **Noise (standard deviation)** (`noise`) | 0 or more | 0 | The noise: normal random numbers with this deviation. |
| **Drift (per minute)** (`drift`) | number | 0 | How much the reading moves each minute of test time. |
| **Resolution (0: none)** (`step`) | 0 or more | 0 | Rounds the reading to multiples of this step. |
| **Lowest reading** (`min`) | number or empty | empty | The reading does not go below this value. |
| **Highest reading** (`max`) | number or empty | empty | The reading does not go above this value. |
| **Reads every (seconds, 0: only when asked)** (`every`) | 0 to 86400 | 1 | How often it takes a reading on its own. |
| **Fault at the start** (`fault`) | None, Stuck, Silent, One spike, Ten times the noise, Unreachable | None | The fault it starts with. |
| **Size of a spike** (`spike`) | number | 100 | How much the reading rises in the spike. |
| **Output of the real block** (`port`) | text | empty (the first) | Which output of the real block gets the reading. |

## How it works

- You use it in a **test version** of a schema: in the real block's menu choose **Replace in the test** and then **Simulated sensor**. The block keeps the real block's place, links and ports; **Back to the real block** puts it back as it was.
- At the start it takes a reading, then one every **Reads every** seconds, and one at each pulse on **read** or at each value on an input of the real block.
- The reading is: true value + drift × minutes passed + noise; then rounded to the resolution and kept between minimum and maximum.
- **Faults**: *Stuck* repeats the last reading; *Silent* sends nothing; *One spike* adds the size once and then goes back to normal; *Ten times the noise* multiplies the noise by 10; *Unreachable* sends an error out of the **Exception** port at every reading. A **Fault** step of the test (or the **fault** input) changes it during the test, also for a limited time.
- Time is **the test's** and the noise comes from the test's **seed**: the same test gives the same values.

## Examples

### 1. A noisy thermometer

True value 20, noise 0.3, resolution 0.1, reads every 1 second. The program gets 19.8, 20.2, 20.1… always the same at every run.

```
[Simulated sensor] reading ──▶ value [Moving average] ──▶ value [Probe]
```

### 2. The sensor gets stuck

A **Fault** step of the test sends `stuck` after 30 seconds: the sensor repeats the last reading. A [Check](./test.check.en.md) controls that the program notices.

```
[Test command] value ──▶ fault [Simulated sensor] reading ──▶ [Program]
```

### 3. A spike

The `spike` fault with size 100: one wrong reading, then everything is normal. Useful to try a filter.

## Errors

| Message | When |
|---|---|
| Il valore vero deve essere un numero ("The true value must be a number") | The value on the **true value** input is not a number. |
| Guasto sconosciuto: … (none, stuck, dropout, spike, noise, offline) ("Unknown fault: …") | The **fault** input gets a name that is not one of these. |
| Sensore non raggiungibile ("Sensor unreachable") | Comes out of the **Exception** port at every reading with the `offline` fault. |
| Il blocco … si usa solo nei test | The block is in a real schema, in Run or in an active program. |

## See also

- [Stand-in](./test.stub.en.md), for fixed answers
- [Test signal](./test.signal.en.md), for a signal that changes over time
- [Plant model](./test.plant.en.md), to close the loop with a model
- [Check](./test.check.en.md), to check how the program reacts
- [Test](./index.en.md), all the blocks of the module
- [How a block works](../../ide/blocks.en.md)
