# Euler–Mascheroni constant · γ

`const.gamma` · Math constants · [Constants](./index.en.md) · version 1

Sends the value of **Euler–Mascheroni constant** (γ): `0.5772156649015329`. The value is the double-precision number closest to the true value.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. The value at the start](#1-the-value-at-the-start)
  - [2. At each click, with the symbol](#2-at-each-click-with-the-symbol)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **send** (`send`) | pulse | Hidden by default: to link it, show it with the **eye** next to the port in **Properties**. If linked, the value goes out **only** at each pulse that arrives here (what arrives does not matter, even `false` or `0`). If not linked, the value goes out once at the start of the schema. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | The value: `0.5772156649015329`. |
| **symbol** (`symbol`) | text | Hidden by default. The symbol: `γ`. |
| **Exception** (`error`) | object | It sends none: the value is fixed and the block has no settings. |

## How it works

| send | What it does |
|---|---|
| not linked | Sends the value once, at the start of the schema, on all the outputs. |
| linked | Sends the value at each pulse on **send**, never at the start. |

The block sends **value** first, then the other outputs. Hidden outputs send their value anyway: show them with the **eye** in **Properties** to link them.

The value is a double-precision number, like all the numbers in Logic Studio and JavaScript: it has 15-17 significant digits, and a calculation can give a result slightly different from the exact one. To show it rounded use [Template string](../core/core.format.en.md) or [Round (Math.round)](../core/core.round.en.md).

For the general rules (hidden inputs, Exception) see [How a block works](../../ide/blocks.en.md).

## Examples

### 1. The value at the start

```
[Euler–Mascheroni constant · γ] value ──▶ value [Print (console.log)]
```

At the start of the schema the last line of the console is `0.5772156649015329`.

### 2. At each click, with the symbol

```
[Button] pressed ──▶ send [Euler–Mascheroni constant · γ] value  ──▶ v [Template string: {s} = {v}] text ──▶ value [Print (console.log)]
                                                          symbol ──▶ s
```

Show with the **eye** the input **send** and the output **symbol**, and add to the [Template string](../core/core.format.en.md) the inputs `s` and `v`. Nothing goes out at the start; at each click on the button the last line of the console is `γ = 0.5772156649015329`.

## See also

- The other constants of the group "Analysis and dynamical systems": [Catalan's constant · G](./const.catalan.en.md), [Apéry's constant · ζ(3)](./const.apery.en.md), [Omega constant · Ω](./const.omega.en.md), [Khinchin's constant · K₀](./const.khinchin.en.md), [Feigenbaum constant δ · δ](./const.feigenbaumDelta.en.md), [Feigenbaum constant α · α](./const.feigenbaumAlpha.en.md)
- [Constants](./index.en.md): the list of all the constants, [Number value](../core/core.valueNumber.en.md) for any number
- [How a block works](../../ide/blocks.en.md)
