# Exponential (Math.exp)

`core.exp` · Math · [Core blocks](./index.en.md) · version 1

Calculates *e* raised to the number.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A growth](#1-a-growth)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | The number to work on. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | number | *e* raised to the number. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## How it works

At every value that arrives, the block converts it to a number, does the operation and sends the result on **result**.

The conversion follows the rules of the [Add (+)](./core.add.en.md) block: `"2,5"` is 2.5; `true` is 1 and `false` is 0; an empty text and `null` are 0. A value that cannot be converted (`"ciao"`, an object) does **not** give an error: the result is `NaN` ("not a number").

- 0 → 1; 1 → 2.718281828459045.

## Examples

### 1. A growth

*e* raised to 1 is 2.718281828459045; raised to 0 is 1.

## Errors

This block has no errors of its own.

## See also

- [Natural logarithm (Math.log)](./core.ln.en.md), the opposite
- [Exponentials (Math.exp)](../functions/fn.exp.en.md) for other bases (module [Functions and derivatives](../functions/index.en.md))
- [Math functions](./core.math.en.md), the old single block (obsolete)
- [How a block works](../../ide/blocks.en.md)
