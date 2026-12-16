# Cast to Boolean (Boolean())

`core.toBool` · Values · [Core blocks](./index.en.md) · version 1

Turns a value into a Boolean.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A Boolean from a text](#1-a-boolean-from-a-text)
  - [2. Hide a component from a file](#2-hide-a-component-from-a-file)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The value to convert. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | Boolean | The converted value. |
| **Exception** (`error`) | object | No error ever comes out: every value can be converted. |

## How it works

At every value that arrives, the block converts it and sends the result on **result**.

| Value that arrives | Result |
|---|---|
| a text | **no** if, once spaces are removed and ignoring case, it is empty, `0`, `false`, `no` or `off`; **yes** in all other cases (even `"falso"` and `"0.0"`) |
| a number | **no** if it is 0 (or NaN), **yes** otherwise |
| `null` | **no** |
| an object or a list | **yes**, even if empty |

## Examples

### 1. A Boolean from a text

`"on"` → yes, `"OFF"` → no, `" no "` → no, `"1"` → yes, `"falso"` → **yes** (the Italian word is not recognized).

### 2. Hide a component from a file

```
[readFile: stato.txt] content ──▶ value [Cast to Boolean (Boolean())] result ──▶ visible [Component]
```

If the file contains `false`, the text becomes **no** and the component is hidden; without the cast the text `"false"` would not hide it.

## See also

- [NOT](./core.not.en.md) to flip a Boolean
- The value blocks, one per kind of data (for example [Number value](./core.valueNumber.en.md)) for a fixed value
- [Cast to number (Number())](./core.toNumber.en.md)
- [Cast to text (String())](./core.toText.en.md)
- [Cast to JSON text (JSON.stringify)](./core.toJson.en.md)
- [Cast from JSON text (JSON.parse)](./core.parseJson.en.md)
- [How a block works](../../ide/blocks.en.md)
