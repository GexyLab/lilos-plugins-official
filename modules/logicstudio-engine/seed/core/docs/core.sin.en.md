# Sine (Math.sin)

`core.sin` · Math · [Core blocks](./index.en.md) · version 1

Calculates the sine of an angle **in radians**.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A wave](#1-a-wave)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | The number to work on. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | number | The sine, between −1 and 1. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## How it works

At every value that arrives, the block converts it to a number, does the operation and sends the result on **result**.

The conversion follows the rules of the [Add (+)](./core.add.en.md) block: `"2,5"` is 2.5; `true` is 1 and `false` is 0; an empty text and `null` are 0. A value that cannot be converted (`"ciao"`, an object) does **not** give an error: the result is `NaN` ("not a number").

- 0 → 0; π/2 (1.5707963267948966) → 1.
- Angles in degrees must first be converted to radians: multiply by 0.017453292519943295 (π ÷ 180) with the [Multiply (×)](./core.multiply.en.md) block.

## Examples

### 1. A wave

Link an [Increment (++)](./core.increment.en.md) block to **value**: at every step the result swings between −1 and 1 (with step 0.1 the counter sends 0.1, 0.2, 0.3… and the sine 0.0998…, 0.1986…, 0.2955…).

## Errors

This block has no errors of its own.

## See also

- [Cosine (Math.cos)](./core.cos.en.md)
- [Trigonometric functions (Math.sin, Math.cos…)](../trig/trig.fn.en.md) for sine, cosine, tangent and more with the angle in degrees (module [Trigonometry](../trig/index.en.md))
- [Angle](../units/unit.angle.en.md) to go from degrees to radians (module [Quantities and units](../units/index.en.md))
- [Multiply (×)](./core.multiply.en.md)
- [Math functions](./core.math.en.md), the old single block (obsolete)
- [How a block works](../../ide/blocks.en.md)
