# Earth mass · M⊕

`const.Mearth` · Astronomical constants · [Constants](./index.en.md) · version 1

Sends the value of **Earth mass** (M⊕): `5.97217e+24` kg, with standard uncertainty `130000000000000000000`. The value comes from the **IAU** definitions and nominal values (2012 and 2015), the WGS 84 and GRS 80 models for the Earth and the CGPM (1901) for standard gravity.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. The value at the start](#1-the-value-at-the-start)
  - [2. At each click, with the symbol and the unit](#2-at-each-click-with-the-symbol-and-the-unit)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **send** (`send`) | pulse | Hidden by default: to link it, show it with the **eye** next to the port in **Properties**. If linked, the value goes out **only** at each pulse that arrives here (what arrives does not matter, even `false` or `0`). If not linked, the value goes out once at the start of the schema. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | The value: `5.97217e+24`. |
| **symbol** (`symbol`) | text | Hidden by default. The symbol: `M⊕`. |
| **unit** (`unit`) | text | Hidden by default. The SI unit of the value: `kg`. |
| **uncertainty** (`uncertainty`) | number | Hidden by default. The standard uncertainty, in the same unit as the value: `130000000000000000000`. |
| **Exception** (`error`) | object | It sends none: the value is fixed and the block has no settings. |

## How it works

| send | What it does |
|---|---|
| not linked | Sends the value once, at the start of the schema, on all the outputs. |
| linked | Sends the value at each pulse on **send**, never at the start. |

The block sends **value** first, then the other outputs. Hidden outputs send their value anyway: show them with the **eye** in **Properties** to link them.

The value is a double-precision number, like all the numbers in Logic Studio and JavaScript: it has 15-17 significant digits, and a calculation can give a result slightly different from the exact one. To show it rounded use [Template string](../core/core.format.en.md) or [Round (Math.round)](../core/core.round.en.md).

**Note.** It comes from GM divided by G: its uncertainty comes from that of G, much larger than that of GM. For orbit calculations use the **gravitational parameter**, which is more precise.

For the general rules (hidden inputs, Exception) see [How a block works](../../ide/blocks.en.md).

## Examples

### 1. The value at the start

```
[Earth mass · M⊕] value ──▶ value [Print (console.log)]
```

At the start of the schema the last line of the console is `5.97217e+24`.

### 2. At each click, with the symbol and the unit

```
[Button] pressed ──▶ send [Earth mass · M⊕] value  ──▶ v [Template string: {s} = {v} {un}] text ──▶ value [Print (console.log)]
                                            symbol ──▶ s
                                            unit   ──▶ un
```

Show with the **eye** the input **send** and the outputs **symbol** and **unit**, and add to the [Template string](../core/core.format.en.md) the inputs `s`, `v` and `un`. Nothing goes out at the start; at each click on the button the last line of the console is `M⊕ = 5.97217e+24 kg`.

## See also

- The other constants of the group "The Earth": [Earth mass parameter · GM⊕](./const.GMearth.en.md), [Earth equatorial radius · Rₑ⊕](./const.ReEarth.en.md), [Earth polar radius · Rₚ⊕](./const.RpEarth.en.md), [Earth mean radius · R⊕](./const.RmEarth.en.md), [Earth rotation rate · ω⊕](./const.omegaEarth.en.md), [Standard acceleration of gravity · gₙ](./const.gn.en.md)
- [Constants](./index.en.md): the list of all the constants, [Number value](../core/core.valueNumber.en.md) for any number
- [How a block works](../../ide/blocks.en.md)
