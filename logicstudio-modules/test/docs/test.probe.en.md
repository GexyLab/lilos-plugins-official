# Probe

`test.probe` · Test · [Test](./index.en.md) · version 1

Records a value passing at a point of the program, for the test's **report** (as a series over time) and for the **steps' checks** (with the source "probe" and its name). It does not change the value: it lets it through.

Like every block in the module it is **for tests only**: it goes only in the test version of a schema, never in a real schema. The engine refuses it in Run and in active programs with "Il blocco … si usa solo nei test".

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. The temperature in the report](#1-the-temperature-in-the-report)
  - [2. A check in a step](#2-a-check-in-a-step)
  - [3. An internal value](#3-an-internal-value)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The value to record. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The same value, unchanged. Hidden by default. |
| **Exception** (`error`) | object | Not used by this block. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Name** (`name`) | text | empty (the block's name) | The name it has in the report and in the test's steps. |

## How it works

- At every value that arrives, the block records it with the test's time and sends it on. The program does not change.
- In the **report** each probe is a **series** (values over time, at most 2000 points), which the IDE draws as a chart.
- In the test's **steps** a Probe is a **source**: "probe" with its **Name**. A **Check** step or a wait condition can look at its last value, or wait for a value that passes to arrive.
- If two probes have the same name, the last one that sent a value counts. Give them different names.
- Time is **the test's**.

## Examples

### 1. The temperature in the report

A Probe `temperature` on the sensor: the report has the temperature curve for the whole scenario.

```
[Sensor] value ──▶ value [Probe "temperature"] value ──▶ value [Controller]
```

### 2. A check in a step

A **Check** step with source probe `temperature`, "between 19 and 21" within 120 seconds: the test passes if the temperature settles in time.

### 3. An internal value

A Probe on the result of a calculation of the program, outside any window: you see it in the report without linking a window or a console.

## Errors

| Message | When |
|---|---|
| Il blocco … si usa solo nei test | The block is in a real schema, in Run or in an active program. |

## See also

- [Check](./test.check.en.md), which checks every value and gives the verdict
- [Capture](./test.capture.en.md), which records the calls to a replaced block
- [Plant model](./test.plant.en.md), to close the loop
- [Test](./index.en.md), all the blocks of the module
- [How a block works](../../ide/blocks.en.md)
