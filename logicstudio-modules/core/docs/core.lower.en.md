# Lower case (toLowerCase)

`core.lower` · Text · [Core blocks](./index.en.md) · version 1

Puts a text all in lower case.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. Search ignoring upper case](#1-search-ignoring-upper-case)
  - [2. An email address](#2-an-email-address)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **text** (`text`) | text | The text to put in lower case. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | text | The text in lower case. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## How it works

At every value that arrives, the block sends it on **result** in lower case.

The value that arrives is first written as text: a number with the dot (2.5 → `2.5`), Booleans as `true`/`false`, `null` as an empty text, objects and lists as JSON (the list `[1,2,3]` becomes the text `[1,2,3]`).

- It also works for accented letters and for other alphabets: `CIAO È` → `ciao è`.
- Digits, spaces and symbols stay as they are.

To ignore upper case in [Contains (includes)](./core.contains.en.md) or in a [Compare (== != < >)](./core.compare.en.md), first put a **Lower case** block and write **Find** in lower case.

## Examples

### 1. Search ignoring upper case

```
[readFile: log.txt] content ──▶ text [Lower case (toLowerCase)] result ──▶ text [Contains (includes): Find "error"] result ──▶ condition [If · Else]
```

Both `Error: network` and `ERROR` find **error**.

### 2. An email address

`Mario.Rossi@Example.COM` → `mario.rossi@example.com`.

## Errors

This block has no errors of its own.

## See also

- [Upper case (toUpperCase)](./core.upper.en.md) for the opposite
- [Template string](./core.format.en.md) and [Concat text](./core.concat.en.md) to build texts
- [String functions](./core.text.en.md), the old single block (obsolete)
- [How a block works](../../ide/blocks.en.md)
