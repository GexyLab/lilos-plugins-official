# Sparkline

`charts.spark` · Charts · [Charts](./index.en.md) · version 1

A **small line**, without axes or grid, with the **last value** written next to it: it fits in a row of text, near a label. It is used to show the recent trend of a number (it rises, it falls, it is stable) without taking up space.

## Contents

- [Properties](#properties)
- [Ports of its object in the schema](#ports-of-its-object-in-the-schema)
  - [Inputs](#inputs)
  - [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. Temperature in a row](#1-temperature-in-a-row)
  - [2. The price of a service, with a fixed scale](#2-the-price-of-a-service-with-a-fixed-scale)
  - [3. Starting again every day](#3-starting-again-every-day)
- [Accessibility and keyboard](#accessibility-and-keyboard)
- [See also](#see-also)

## Properties

| Property | Values | Default | Description |
|---|---|---|---|
| **Automatic configuration** | Off, At the start, Continuous | Off | The chart reads the data that arrive and chooses by itself the minimum, maximum and decimals: in Properties these settings turn grey with the value chosen. From Charts 2.2.0 (lilOS 1.72.0); see «Automatic configuration» in [Charts](./index.en.md). |
| **Title** | text (translatable) | empty | Written **before** the line, like a label. |
| **Unit** | text | empty | After the written value, for example "21.4 °C". |
| **Decimals** | 0 to 10 | empty | The digits after the decimal point of the written value. Empty: up to 2, as many as needed. |
| **Minimum (empty: automatic)** | number | empty | The value at the bottom of the line. Empty: the lowest value among the kept ones. |
| **Maximum (empty: automatic)** | number | empty | The value at the top. Empty: the highest value among the kept ones. |
| **Colours** | `standard`, `blue` | `standard` | The colour of the line: the first of the standard colours, or the first blue. |
| **Values kept** | 2 to 1000 | 50 | How many values it draws: beyond it, the oldest goes away. |
| **Height (px)** | 12 to 200 | 28 | The height of the line. |

The Sparkline has no legend, tools (table, PNG, CSV) or administrator's points limit: only **Values kept** applies.

## Ports of its object in the schema

### Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | A new value: it is added at the end of the line and becomes the written value. |
| **clear** (`clear`) | pulse | Removes all the values; the written value goes back to "—". |
| **enabled** (`enabled`) | Boolean | `false` makes it lighter. |
| **visible** (`visible`) | Boolean | `false` hides it. |

### Outputs

| Port | Type | Description |
|---|---|---|
| **Exception** (`error`) | object | Like every block; nothing goes through it today. |
| **automatic configuration {min, max, window, period…}** (`config`) | object | With the automatic configuration on, its choices each time they change: `{mode, min, max, decimals, yScale, axes, window, maxPoints, bins…, period, rate}` (`period` in seconds and `rate` in points a second for Real time). Hidden in the block until it is linked. |

The Sparkline has no **picked point**: a click sends nothing.

## How it works

- At the start there is no line and the written value is **"—"**.
- Every number on **value** is added on the right; the line always spreads over the whole width, whatever the number of values (with a single value there is only the dot). The last value has a dot and is written to the right of the line, formatted in the language of the viewer: 21.456 without **Decimals** becomes "21.46", with **Decimals** 1 "21.5".
- Numbers written as text count (`"21,5"`). A value that is not a number (a text, `null`, an object) is **ignored**: the line and the written value stay as they are.
- **The scale**: without Minimum and Maximum the line goes from the lowest to the highest value among the kept ones, so even small changes are well seen. If all the values are equal, the line is flat at half height. With Minimum and Maximum the scale stays fixed.
- Under the line there is a light area of the same colour.
- When you move the mouse over it, the box with the value of the nearest point appears.
- **A closed window records nothing**: when you open it you see only the last value (if the project option **A window opened again shows the last values at once** is on), and the line starts again from there.
- In the window editor the Sparkline shows 30 made-up values.

## Examples

### 1. Temperature in a row

```
Window "Dashboard"
└ Column (root)
  └ Row
    ├ Sparkline  sp1  Title "Greenhouse" Unit "°C"  Decimals 1
    └ Sparkline  sp2  Title "Outside"    Unit "°C"  Decimals 1
```

```
[Interval (setInterval): 30 s] pulse ──▶ read [readFile: ~/greenhouse.txt] content ──▶ value [Sparkline: Greenhouse]
[Interval (setInterval): 30 s] pulse ──▶ read [readFile: ~/outside.txt]    content ──▶ value [Sparkline: Outside]
```

Two compact rows: "Greenhouse", the line of the last 50 readings (25 minutes) and "22.4 °C"; below it the same for the outside. With files that contain `22.4` or `22,4` the result is the same.

### 2. The price of a service, with a fixed scale

```
[Interval (setInterval): 300 s] pulse ──▶ send [HTTP request (fetch): https://example.com/price] response ──▶ object [Get property: eur] value ──▶ value [Sparkline: Price]
```

With **Minimum** 0 and **Maximum** 200 the line moves little if the price changes by a few euros; leaving them empty, even a change of 1 euro takes the whole height. Choose according to what you want to notice. [HTTP request (fetch)](../net/net.request.en.md) is from the [Network blocks](../net/index.en.md) module.

### 3. Starting again every day

```
[Button: New day] pressed ──▶ clear [Sparkline: Greenhouse]
```

The line disappears and the value goes back to "—" until the next number.

## Accessibility and keyboard

The title and the written value are text, read by screen readers. The line is reached with **Tab** and the arrows go from one value to the next showing the box.

## See also

- [Lines](./charts.line.en.md) and [Real time](./charts.live.en.md) for a chart with axes
- [Value](../ui/ui.value.en.md) for the number alone
- [Charts](./index.en.md): the data shapes, the limits, the keyboard
