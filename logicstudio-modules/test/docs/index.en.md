# Test

`test` · needs the Logic Studio engine 2.1.0 or later ([logicstudio-engine](../../../../developer/reference/engine/index.en.md))

The blocks for **testing** a project: take the place of real blocks (stand-ins, fake sensors, signals, captures), put the **world** around the program (a plant model, commands) and **check** what happens (probes, checks, end of the test). For how to make and run a test, see the IDE guide [Tests](./tests.en.md).

## Contents

- [How to install it](#how-to-install-it)
- [For tests only](#for-tests-only)
- [How it works](#how-it-works)
- [The blocks](#the-blocks)
  - [Stand-ins](#stand-ins)
  - [The world around](#the-world-around)
  - [Checks](#checks)
- [A first example](#a-first-example)
- [Errors](#errors)
- [See also](#see-also)

## How to install it

The module does not come with the IDE. It is installed from the Logic Studio **Marketplace**: it is called `test` ("Test blocks"). If the engine is missing, or older than 2.1.0, the Marketplace says so. After the installation the blocks appear in the **Blocks** tab of the IDE, in the **Test** category, split into three subcategories: Stand-ins, The world around, Checks. The category shows **only in the test version** of a schema.

The blocks run in the engine and touch nothing outside the program: the module asks for no capability (network, files, notifications…) and has no kernel actions.

## For tests only

All these blocks are **"for tests only"**: they go only in the **test version** of a schema (a test, a `.lstest` file in the project's `test/` folder), **never in a real schema**. The engine refuses them in Run and in active programs with "Il blocco … si usa solo nei test".

A test does not copy the schemas: for each one it keeps only what differs (the replaced blocks, the blocks that exist only in the test, the added links). The real schema stays as it is.

## How it works

**Replacing a block.** Stand-in, Simulated sensor, Test signal and Capture can take the place of a real block: in the test version of a schema, choose **Replace in the test** in the block's menu. The new block keeps the real block's **place**, **links** and **ports** (it learns them from the block it replaces), and a value on one of the real block's inputs starts it. **Back to the real block** puts everything back. A block that touches the world (writes a file, sends an email…) and is not replaced stays real only if you say so with **Keep real**.

**Time and chance.** The time of a test is the **test's time**: speed 1, 10, 100 or Max. Random numbers (the noise) come from the test's **seed**: the same test gives the same values, every time.

**How a scenario ends.** A scenario ends after its steps, unless the program has an [End of the test](./test.end.en.md) block: then it waits for a pulse on **passed** or **failed**, up to the longest time. The verdict takes into account all the [Checks](./test.check.en.md) and the steps.

**The report.** [Probe](./test.probe.en.md), [Check](./test.check.en.md) and [Capture](./test.capture.en.md) tell the test what they see: the report has the probes' series, the verdict of every check and the captured calls.

## The blocks

### Stand-ins

| Block | What it does |
|---|---|
| [Stand-in](./test.stub.en.md) | Answers with values you decide, in place of a real block |
| [Simulated sensor](./test.sensor.en.md) | Readings with noise, drift, resolution and faults |
| [Test signal](./test.signal.en.md) | A signal over time: sine, square, step, ramp, pulses, random |
| [Capture](./test.capture.en.md) | Records the calls to a block that touches the world, and answers |

### The world around

| Block | What it does |
|---|---|
| [Plant model](./test.plant.en.md) | Plant model for closed-loop tests (first and second order, integrator, equation) |
| [Test command](./test.command.en.md) | A value that the test's steps send into the program |

### Checks

| Block | What it does |
|---|---|
| [Probe](./test.probe.en.md) | Records a value for the report and for the steps' checks |
| [Check](./test.check.en.md) | Checks every value that arrives; the verdict goes in the report |
| [End of the test](./test.end.en.md) | A pulse on passed or failed ends the scenario |

## A first example

A temperature controller tried without the oven: in the test version of the schema, a **Plant model** (first order, K = 2, τ = 60 s) sits around the controller, a **Probe** records the temperature and a **Check** controls that it settles between 19 and 21 degrees.

```
[Controller] output ──▶ u [Plant model] y ──▶ measurement [Controller]
                                  y ──▶ value [Probe "temperature"]
                                  y ──▶ value [Check "settled"]
```

A test runs the program with the test's time at speed 100: in a few real seconds you try ten minutes of control, with the same result at every run.

## Errors

Errors (non-numeric input, invalid equation, unknown fault…) come out of the block's **Exception** port, or go to the main console if it is not linked. The messages are in the page of each block, in Italian.

## See also

- [How to write and run a test](./tests.en.md), the IDE guide
- [Automatic control](../control/index.en.md), for controllers and linear models
- [How a block works](../../ide/blocks.en.md)
