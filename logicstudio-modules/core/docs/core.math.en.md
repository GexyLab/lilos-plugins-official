# Math functions

`core.math` · Math · [Core blocks](./index.en.md) · version 1

**Obsolete block** since version 1.10.0 of Core blocks. In already saved schemas it still works as before, but it no longer appears in the list of blocks. It was replaced by one block for each operation, one for every value of the **Operation** setting:

| Value of **Operation** | Block that replaces it |
|---|---|
| round | [Round (Math.round)](./core.round.en.md) |
| round down | [Round down (Math.floor)](./core.floor.en.md) |
| round up | [Round up (Math.ceil)](./core.ceil.en.md) |
| absolute value | [Absolute value (Math.abs)](./core.abs.en.md) |
| square root | [Square root (Math.sqrt)](./core.sqrt.en.md) |
| change sign | [Negate (−x)](./core.negate.en.md) |
| sine | [Sine (Math.sin)](./core.sin.en.md) |
| cosine | [Cosine (Math.cos)](./core.cos.en.md) |
| natural log | [Natural logarithm (Math.log)](./core.ln.en.md) |
| exponential | [Exponential (Math.exp)](./core.exp.en.md) |

For the conversion rules, the examples and the special cases (such as `NaN`) see the pages of the new blocks.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | The number to work on. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | number | The result of the operation. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Operation** (`op`) | round, round down, round up, absolute value, square root, change sign, sine, cosine, natural log, exponential | round | The operation to do. |
| **Decimals (round)** (`decimals`) | from 0 to 10 | 0 | How many decimals to keep. It shows only with **round**. Empty is 0. |

## See also

- [How a block works](../../ide/blocks.en.md)
