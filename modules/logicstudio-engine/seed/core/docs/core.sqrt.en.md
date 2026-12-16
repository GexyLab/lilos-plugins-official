# Square root (Math.sqrt)

`core.sqrt` · Math · [Core blocks](./index.en.md) · version 1

Calculates the square root of a number.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. The side of a square](#1-the-side-of-a-square)
  - [2. A negative number](#2-a-negative-number)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | The number to work on. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | number | The square root. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## How it works

At every value that arrives, the block converts it to a number, does the operation and sends the result on **result**.

The conversion follows the rules of the [Add (+)](./core.add.en.md) block: `"2,5"` is 2.5; `true` is 1 and `false` is 0; an empty text and `null` are 0. A value that cannot be converted (`"ciao"`, an object) does **not** give an error: the result is `NaN` ("not a number").

- 16 → 4; 2 → 1.4142135623730951.
- The root of a negative number does not exist: −1 → `NaN` ("not a number"), with no error.

## Examples

### 1. The side of a square

A square of area 49 has side 7: 49 → 7.

### 2. A negative number

−1 → NaN.

## Errors

This block has no errors of its own.

## See also

- [Powers and roots (Math.pow, Math.sqrt)](../functions/fn.power.en.md) for other powers and roots (module [Functions and derivatives](../functions/index.en.md))
- [Multiply (×)](./core.multiply.en.md)
- [Math functions](./core.math.en.md), the old single block (obsolete)
- [How a block works](../../ide/blocks.en.md)
