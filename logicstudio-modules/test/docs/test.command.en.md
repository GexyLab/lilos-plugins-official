# Test command

`test.command` · Test · [Test](./index.en.md) · version 1

A point where a test **sends a value into the program**. The test's steps (for example the **Set** step) or you, while trying it, write a value on the input and the block sends it out. Use it where the program waits for something from outside (a setpoint, a button, a command) and the schema has no block that gives it.

Like every block in the module it is **for tests only**: it goes only in the test version of a schema, never in a real schema. The engine refuses it in Run and in active programs with "Il blocco … si usa solo nei test".

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A controller's setpoint](#1-a-controllers-setpoint)
  - [2. A button](#2-a-button)
  - [3. A ramp](#3-a-ramp)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The value to send. A test's **Set** step writes it, or another block sends it. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The value that arrived, unchanged. |
| **Exception** (`error`) | object | Not used by this block. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Value at the start** (`initial`) | text | empty (none) | A value the block sends as soon as the test starts. Written as in a cell: `42`, `true`, `[1, 2]` (JSON) or a text. |

## How it works

- The block does not change the value: what enters **value** comes out of **value**.
- At the start it sends the **Value at the start**, if there is one. So the program starts with a known value, with no step.
- The test's steps reach it through its **value** port: a **Set** step on the block sends the value, a **Ramp**, **Wave** or **From CSV file** step sends a series over time.
- Time is **the test's**.

## Examples

### 1. A controller's setpoint

Value at the start `20`. A **Set** step at 60 seconds sends `25`: the controller changes its target halfway through the test.

```
[Test command] value ──▶ setpoint [Controller]
```

### 2. A button

A **Set** step sends `true` on the **value** input: the program sees a "button pressed" as if it came from a window.

### 3. A ramp

A **Ramp** step from 0 to 100 in 60 seconds on the block: the program gets growing values, one every second, to try how it reacts.

## Errors

| Message | When |
|---|---|
| Il blocco … si usa solo nei test | The block is in a real schema, in Run or in an active program. |

## See also

- [Test signal](./test.signal.en.md), for a signal that changes on its own
- [Stand-in](./test.stub.en.md), to replace a real block
- [Probe](./test.probe.en.md), to record what comes out of the program
- [Test](./index.en.md), all the blocks of the module
- [How a block works](../../ide/blocks.en.md)
