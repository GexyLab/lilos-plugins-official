# Reverse

`coll.reverse` · Lists · [Lists and matrices](./index.en.md) · version 1

Sends the list backwards: the last item becomes the first.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A list of numbers](#1-a-list-of-numbers)
  - [2. The most recent readings on top](#2-the-most-recent-readings-on-top)
  - [3. A word backwards](#3-a-word-backwards)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **list** (`list`) | list | The list to reverse. It is not changed: the block makes a copy. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | list | The same items in reverse order. |
| **Exception** (`error`) | object | When the value on **list** is not a list. |

## How it works

At every list that arrives, the block sends its copy backwards.

- It reverses only the first level: `[[1, 2], [3, 4]]` becomes `[[3, 4], [1, 2]]` (the inner lists stay as they are).
- An empty list gives `[]`, a one-item list gives the same list.
- It does not sort: to have the items from the biggest to the smallest use [Sort](./coll.sort.en.md) with **Order** descending.
- A text is not a list: `"ciao"` gives «Serve una lista» ("A list is needed"). To reverse the letters, split the text with [Split](./coll.split.en.md) with an empty separator, reverse, and join again with [Join](./coll.join.en.md) with an empty separator.

## Examples

### 1. A list of numbers

```
[JSON value: [1,2,3]] value ──▶ list [Reverse] result ──▶ value [Print (console.log)]
```

It writes `[3,2,1]`.

### 2. The most recent readings on top

```
[Accumulate (bounded push)] list ──▶ list [Reverse] result ──▶ rows [Table]
```

[Accumulate (bounded push)](./coll.accumulate.en.md) adds at the end; by reversing, the [Table](../ui/ui.table.en.md) shows the latest reading in the first row.

### 3. A word backwards

```
[String value: roma] value ──▶ text [Split (empty separator)] result ──▶ list [Reverse] result ──▶ list [Join (empty separator)] text ──▶ value [Print (console.log)]
```

It writes `amor`. In the separator of the two settings, delete the default text, leaving the box empty.

## Errors

| Message | When |
|---|---|
| Serve una lista (A list is needed) | The value on **list** is not a list. |

## See also

- [Sort](./coll.sort.en.md), [Slice](./coll.slice.en.md)
- [How a block works](../../ide/blocks.en.md)
