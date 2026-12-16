# Round down (Math.floor)

`core.floor` · Math · [Core blocks](./index.en.md) · version 1

Rounds a number to the largest whole number less than or equal.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. The whole-number quotient](#1-the-whole-number-quotient)
  - [2. More examples](#2-more-examples)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | The number to work on. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | number | The whole number rounded down. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## How it works

At every value that arrives, the block converts it to a number, does the operation and sends the result on **result**.

The conversion follows the rules of the [Add (+)](./core.add.en.md) block: `"2,5"` is 2.5; `true` is 1 and `false` is 0; an empty text and `null` are 0. A value that cannot be converted (`"ciao"`, an object) does **not** give an error: the result is `NaN` ("not a number").

- For negative numbers "down" means lower: −2.1 → −3.

## Examples

### 1. The whole-number quotient

[Divide (÷ %)] gives 23 ÷ 10 = 2.3; with this block it becomes 2 (for positive numbers).

### 2. More examples

2.9 → 2; −2.1 → −3.

## Errors

This block has no errors of its own.

## See also

- [Round (Math.round)](./core.round.en.md) for the nearest whole number or to keep some decimals
- [Round up (Math.ceil)](./core.ceil.en.md) for the larger whole number
- [Divide (÷ %)](./core.divide.en.md) for the remainder of a division
- [Math functions](./core.math.en.md), the old single block (obsolete)
- [How a block works](../../ide/blocks.en.md)
