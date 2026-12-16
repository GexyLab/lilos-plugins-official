# Contains (includes)

`core.contains` · Text · [Core blocks](./index.en.md) · version 1

Checks if a text contains a word or a phrase: sends yes or no.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. Check for a word](#1-check-for-a-word)
  - [2. An email address](#2-an-email-address)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **text** (`text`) | text | The text to look in. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | Boolean | Yes if the text contains **Find**, no otherwise. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Find** (`find`) | a text | empty | The text to look for. |

## How it works

At every value that arrives, the block checks if it contains **Find** and sends the Boolean on **result**.

The value that arrives is first written as text: a number with the dot (2.5 → `2.5`), Booleans as `true`/`false`, `null` as an empty text, objects and lists as JSON (the list `[1,2,3]` becomes the text `[1,2,3]`).

- It looks for **exactly** the text in **Find**: upper case counts (`World` does not find `world`). To ignore it, first put [Lower case (toLowerCase)](./core.lower.en.md) and write **Find** in lower case.
- With **Find** empty the result is always **yes**.
- **Find** has no special characters or "wildcards": `.` looks for a real dot.
- **Find** is written in a one-line field: you cannot look for a new line.

## Examples

### 1. Check for a word

Find `error`:

```
[readFile: log.txt] content ──▶ text [Contains (includes)] result ──▶ condition [If · Else]
```

If the file contains `... network error ...` the result is **yes**; if it contains `Error` (with the capital), it is **no**.

### 2. An email address

Find `@`: `mary@example.com` → **yes**; `mary` → **no**.

## Errors

This block has no errors of its own.

## See also

- [Replace (replaceAll)](./core.replace.en.md) to change what you find
- [Lower case (toLowerCase)](./core.lower.en.md) to search ignoring upper case
- [Switch · Case](./core.switch.en.md) to recognize a text among many
- [Split](../collections/coll.split.en.md) to break a text into a list
- [Template string](./core.format.en.md) and [Concat text](./core.concat.en.md) to build texts
- [String functions](./core.text.en.md), the old single block (obsolete)
- [How a block works](../../ide/blocks.en.md)
