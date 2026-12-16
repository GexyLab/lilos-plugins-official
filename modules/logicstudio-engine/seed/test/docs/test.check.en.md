# Check

`test.check` · Test · [Test](./index.en.md) · version 1

**Checks every value that arrives** against a condition (equal to, less than, between two values, contains, is of a type…) and gives the verdict in the test's report. At every value the block also sends `true` or `false` on **passes**, to use in the test program.

Like every block in the module it is **for tests only**: it goes only in the test version of a schema, never in a real schema. The engine refuses it in Run and in active programs with "Il blocco … si usa solo nei test".

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. The temperature stays within limits](#1-the-temperature-stays-within-limits)
  - [2. At least one alarm arrives](#2-at-least-one-alarm-arrives)
  - [3. It must not happen](#3-it-must-not-happen)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The value to check. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **passes** (`pass`) | boolean | `true` if the value passes the check, `false` otherwise. It comes out at every value. |
| **Exception** (`error`) | object | Not used by this block. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Name** (`name`) | text | empty (the block's name) | The name in the report. |
| **The value** (`op`) | is equal to, is not, is less than, is at most, is more than, is at least, is between, contains, matches (regular expression), is of the type, arrives (anything), never arrives | is equal to | The condition. |
| **Expected** (`value`) | text | empty | The value to compare with (or the type: `number`, `text`, `bool`, `list`, `object`, `null`). Not there with **arrives** and **never arrives**. |
| **Up to** (`value2`) | text | empty | The other end, with **is between**. |
| **Tolerance** (`tolerance`) | 0 or more | 0 | How much a number may differ, with **is equal to**, **is not** and **contains**. |
| **Passes when** (`mode`) | every value passes, at least one value passes, the last value passes, no value passes | every value passes | How the results of the single values make the verdict. |

## How it works

- At the start the Check declares itself to the test: it appears in the report with its **Name** and the condition written in words, even if no value ever arrives.
- At each value, the condition gives `true` or `false`: the result goes out of the **passes** port and the test counts it.
- The **verdict** in the report depends on **Passes when**: *every value* (all pass, and at least one arrived); *at least one value* (one is enough); *the last value* (the last one passes); *no value* (none passes: for "it must not happen").
- **Expected** and **Up to** are written as in a cell: `42`, `2,5`, `true`, a text. Numbers are compared even if written as text; with the **Tolerance** a difference is accepted. With **is between** the order of the two ends does not matter. **Contains** looks for a text (case does not matter) or an element in a list. **Matches** uses a regular expression.
- A scenario **passes** only if there is no failed step and no failed Check. With an [End of the test](./test.end.en.md) block its verdict counts too.
- Time is **the test's**.

## Examples

### 1. The temperature stays within limits

Condition **is between** 18 and 25, **every value passes**: if the temperature goes out of the limits the test fails, and the report gives the first value outside and when.

```
[Sensor] value ──▶ value [Check "temperature"]
```

### 2. At least one alarm arrives

Condition **is equal to** `true`, **at least one value passes**, on the program's alarm output: it passes if the alarm goes off at least once.

### 3. It must not happen

Condition **is equal to** `true`, **no value passes** on an "error" output: the test fails if the error turns on even once. The report says how many times it happened.

## Errors

| Message | When |
|---|---|
| Non è arrivato nessun valore ("No value arrived") | In the report: a Check never got a value (except with **no value passes**). |
| Valore che non va: … a … s ("A value that fails: … at … s") | In the report, with **every value passes**: the first value outside the condition and the moment. |
| È successo … volte ("It happened … times") | In the report, with **no value passes**: how many values passed the condition. |
| Il blocco … si usa solo nei test | The block is in a real schema, in Run or in an active program. |

## See also

- [Probe](./test.probe.en.md), to record a value without judging it
- [End of the test](./test.end.en.md), to end the scenario with a verdict
- [Plant model](./test.plant.en.md), to close the loop
- [Test](./index.en.md), all the blocks of the module
- [How a block works](../../ide/blocks.en.md)
