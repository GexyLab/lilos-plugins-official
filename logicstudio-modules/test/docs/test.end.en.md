# End of the test

`test.end` · Test · [Test](./index.en.md) · version 1

**Ends the scenario** with a verdict: a pulse on **passed** or on **failed** ends it at once, with the chosen message. Use it when the program (or the model around it) knows when the test is over: "the temperature reached 60", "the alarm went off", "too much time went by".

Like every block in the module it is **for tests only**: it goes only in the test version of a schema, never in a real schema. The engine refuses it in Run and in active programs with "Il blocco … si usa solo nei test".

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. Reached the value](#1-reached-the-value)
  - [2. The program gets it wrong](#2-the-program-gets-it-wrong)
  - [3. A time limit](#3-a-time-limit)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **passed** (`pass`) | pulse | The scenario ends with the verdict **passed**. |
| **failed** (`fail`) | pulse | The scenario ends with the verdict **failed**. |
| **message** (`message`) | text | The message for the report, in place of the one in the Settings. Hidden by default. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **Exception** (`error`) | object | Not used by this block. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Message (in the report)** (`message`) | text | empty | The text the report shows with the verdict (up to 500 characters). |

## How it works

- After its steps, a scenario that has an End block **waits** for a pulse to arrive (or for the test's longest time). Without an End block, the scenario ends when the steps end.
- A pulse on **passed** ends the scenario as **passed**, but only if there are no failed steps or Checks: a failed step still makes the scenario failed. A pulse on **failed** always ends it as **failed**.
- The **message** comes from the **message** input if it has a value, otherwise from the Settings. It appears in the report next to the verdict.
- If only the longest time (the test's **Longest time**) arrives, the scenario ends **failed** with "Tempo massimo dello scenario".
- After the end, the test's **cleanup** steps still run.
- Time is **the test's**.

## Examples

### 1. Reached the value

A block of the program (a "greater than or equal to 60" comparison, for example) gives a pulse when the temperature reaches the value; linked to **passed**, with the message "temperature reached", it ends the scenario.

```
[Comparison] pulse ──▶ passed [End of the test]
```

### 2. The program gets it wrong

A pulse of the alarm on **failed**, with the message "unexpected alarm": the scenario ends at once and the report says why.

### 3. A time limit

A delay block that after 300 seconds gives a pulse on **failed** with the message "did not settle in 5 minutes".

## Errors

| Message | When |
|---|---|
| Tempo massimo dello scenario (… s del test) ("Longest time of the scenario (… s of the test)") | In the report: no pulse arrived before the longest time. |
| Il blocco … si usa solo nei test | The block is in a real schema, in Run or in an active program. |

## See also

- [Check](./test.check.en.md), to give the verdict on values
- [Probe](./test.probe.en.md), to record what happens
- [Plant model](./test.plant.en.md), to close the loop
- [Test](./index.en.md), all the blocks of the module
- [How a block works](../../ide/blocks.en.md)
