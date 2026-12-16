# Length

`coll.length` · Lists · [Lists and matrices](./index.en.md) · version 1

Counts the items of a list and sends the number.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. How many names there are](#1-how-many-names-there-are)
  - [2. Empty list](#2-empty-list)
  - [3. Lines read from a text](#3-lines-read-from-a-text)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **list** (`list`) | list | The list to count. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **length** (`length`) | number | How many items the list has: 0 if it is empty. |
| **Exception** (`error`) | object | When the value that arrived is not a list. |

## How it works

Every time a list arrives on **list**, the block sends on **length** how many items it has.

- It counts only the first level: `[[1, 2], [3, 4, 5]]` has length 2 (two items, which are lists in turn).
- An empty list `[]` gives 0.
- `null` items count: `[null, null]` has length 2.
- A text is not a list: `"ciao"` does not give 4, but the error «Serve una lista» ("A list is needed"). For the length of a text use [Text length (length)](../core/core.textLength.en.md).
- An object (`{"a": 1}`) or `null` also give «Serve una lista».
- A [matrix](./index.en.md) is a list of rows: linked here it gives the number of **rows**. The IDE flags the matrix → list link, but it works. For rows and columns together use [Shape](./coll.matSize.en.md).

## Examples

### 1. How many names there are

```
[JSON value: ["Anna","Bruno","Carla"]] value ──▶ list [Length] length ──▶ value [Print (console.log)]
```

It writes `3`.

### 2. Empty list

```
[JSON value: []] value ──▶ list [Length] length ──▶ value [Print (console.log)]
```

It writes `0`. No error.

### 3. Lines read from a text

```
[Text field] text ──▶ text [Split: separator \n] result ──▶ list [Length] length ──▶ value [Value]
```

With the text `uno` new line `due` new line `tre` the [Value](../ui/ui.value.en.md) shows `3`. Careful: an empty field gives 1, not 0, because [Split](./coll.split.en.md) of an empty text gives `[""]` (a list with one empty text).

## Errors

| Message | When |
|---|---|
| Serve una lista (A list is needed) | The value on **list** is not a list (text, number, object, `null`…). |

## See also

- [Shape](./coll.matSize.en.md) for rows and columns of a matrix
- [Includes · IndexOf](./coll.contains.en.md), [Get list[i]](./coll.get.en.md)
- [How a block works](../../ide/blocks.en.md)
