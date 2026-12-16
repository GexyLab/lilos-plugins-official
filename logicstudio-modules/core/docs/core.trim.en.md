# Trim spaces (trim)

`core.trim` · Text · [Core blocks](./index.en.md) · version 1

Removes the spaces at the start and at the end of a text.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. Clean up a text field](#1-clean-up-a-text-field)
  - [2. A line read from a file](#2-a-line-read-from-a-file)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **text** (`text`) | text | The text to clean. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | text | The text without spaces at the sides. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## How it works

At every value that arrives, the block sends it on **result** without the spaces at the start and at the end.

The value that arrives is first written as text: a number with the dot (2.5 → `2.5`), Booleans as `true`/`false`, `null` as an empty text, objects and lists as JSON (the list `[1,2,3]` becomes the text `[1,2,3]`).

- It removes spaces, tabs, new lines and special spaces (like the non-breaking space), at the sides only.
- The spaces in the middle stay: `"  hello world  "` → `"hello world"`.
- A text made only of spaces becomes empty.

## Examples

### 1. Clean up a text field

```
[Text field: name] text ──▶ text [Trim spaces (trim)] result ──▶ text [Text length (length)]
```

`"  ab123 "` → `"ab123"` (5 letters, not 8).

### 2. A line read from a file

`"line one\n"` → `"line one"`.

## Errors

This block has no errors of its own.

## See also

- [Upper case (toUpperCase)](./core.upper.en.md) and [Lower case (toLowerCase)](./core.lower.en.md)
- [Text length (length)](./core.textLength.en.md) to count the letters
- [Template string](./core.format.en.md) and [Concat text](./core.concat.en.md) to build texts
- [String functions](./core.text.en.md), the old single block (obsolete)
- [How a block works](../../ide/blocks.en.md)
