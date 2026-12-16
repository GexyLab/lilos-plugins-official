# Sequence (then)

`core.sequence` · Logic · [Core blocks](./index.en.md) · version 1

At every pulse on **start**, it sends a pulse on each of its outputs, one after the other, from top to bottom.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Added ports](#added-ports)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. Prepare a window at start](#1-prepare-a-window-at-start)
  - [2. Clear the console and then write](#2-clear-the-console-and-then-write)
  - [3. Change the order](#3-change-the-order)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **start** (`start`) | pulse | Any value that arrives here starts the sequence. |

## Outputs

| Port | Type | Description |
|---|---|---|
| (the added outputs) | pulse | One pulse each, in order. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## Added ports

The block starts with no outputs: add them in the **Properties**, **Ports** section, with **Add output**. You can have up to 16 (fewer, if an administrator has lowered the limit of added ports), of type pulse, named **1**, **2**, **3**… They show in italics on the block. You can move them up and down: the order of the pulses is the one from the top, not the one of the names. See [How a block works](../../ide/blocks.en.md).

## How it works

When something arrives on **start** (any value, even `false`), the block sends a pulse on the first added output, then on the second, and so on up to the last.

What "one after the other" means:

- The pulses **start** in order, right one after the other: the block linked to **1** receives its pulse before the one linked to **2**.
- The Sequence (then) block **does not wait** for what you linked to **1** to finish: if **1** starts a long job (a web request, a wait, a question in the console), **2** goes off all the same right after. The blocks work independently.
- If you need step 2 to start only **after** step 1 has finished, link the end output of step 1 (for example **written** of [Print (console.log)](./core.consoleWrite.en.md)) to the start of step 2, instead of using the Sequence (then) block.

Without added outputs, the block does nothing.

## Examples

### 1. Prepare a window at start

```
[On start (main)] pulse ──▶ start [Sequence (then)] 1 ──▶ send [Number value: 0] value ──▶ value [Gauge: level]
                                      2 ──▶ send [String value: "Ready"] value ──▶ text [Label: status]
                                      3 ──▶ send [Boolean value: true] value ──▶ enabled [Button: Start]
```

At start the three blocks Number value, String value and Boolean value that have **send** linked to the Sequence (in the Properties show **send** with the eye) go off in this order: first the [Gauge](../ui/ui.gauge.en.md) goes back to 0, then the [Label](../ui/ui.label.en.md) shows `Ready`, then the [Button](../ui/ui.button.en.md) can be pressed.

### 2. Clear the console and then write

```
[Button: New round] pressed ──▶ start [Sequence (then)] 1 ──▶ clear [Print (console.log)]
                                                  2 ──▶ send [String value: "--- new round ---"] value ──▶ value [Print (console.log)]
```

At every click the pulse **1** clears the main console and the pulse **2** writes the starting line there. Clearing is a quick operation, so the line arrives after the clearing; with a slow step 1 (a web request, a wait) the order of the results would not be guaranteed.

### 3. Change the order

With the outputs **1**, **2**, **3**, move **3** to the top in the Properties: the order of the pulses becomes **3**, **1**, **2**.

## Errors

This block has no errors of its own.

## See also

- [Await all (join)](./core.join.en.md) to start when several things are finished
- [On start (main)](./core.onStart.en.md) and [Interval (setInterval)](./core.every.en.md) to start a sequence
- [Delay (setTimeout)](./core.delay.en.md) to put a pause between two steps
- [How a block works](../../ide/blocks.en.md)
