# JSON value

`core.valueJson` · Values · [Core blocks](./index.en.md) · version 1

Gives a **JSON** value written in its settings: an object, a list, but also a number, a text, a Boolean or `null`. By default it is a **constant**: the value goes out at the start of the schema and does not change. If you link something to its **set** input it becomes a **variable**: the value that arrives replaces the current one, as it is.

It is one of the four value blocks, one per kind of data: [Number value](./core.valueNumber.en.md), [String value](./core.valueText.en.md), [Boolean value](./core.valueBool.en.md) and JSON value. They all work the same way; only the kind of the value changes. Since version 2.1.0 of Core blocks they take the place of the old single block [Constant · Variable](./core.value.en.md), which had the setting **Kind**.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
  - [When it sends the value](#when-it-sends-the-value)
  - [How it reads the text](#how-it-reads-the-text)
- [Examples](#examples)
  - [1. An object of settings](#1-an-object-of-settings)
  - [2. A list to sort](#2-a-list-to-sort)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

Both inputs are **hidden by default**: to link them, first show them with the **eye** next to the port in **Properties**.

| Port | Type | Description |
|---|---|---|
| **send** (`send`) | pulse | If linked, the value goes out **only** at each pulse that arrives here (no longer at the start). What arrives does not matter: even `false` or `0` start the sending. If not linked, the value goes out once at the start of the schema. |
| **set** (`set`) | any | If linked, the block is a variable: the value that arrives becomes the new value, with no conversion. It goes out at once if **send** is not linked, otherwise at the next pulse on **send**. If not linked, the block is a constant. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The current value: the one in the settings, or the last one that arrived on **set**. |
| **Exception** (`error`) | object | When the text of the settings is not valid JSON. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Value in JSON** (`value`) | a JSON text, also on several lines | `null` | The value to send, written in JSON. For a variable it is the starting value. Empty counts as `null`. |

## How it works

### When it sends the value

| send | set | What it does |
|---|---|---|
| not linked | not linked | **Constant**: sends the value once, at the start of the schema. |
| linked | not linked | **Constant on demand**: sends the value at each pulse on **send**, never at the start. |
| not linked | linked | **Variable**: sends the starting value at the start, then each new value as soon as it arrives on **set**. |
| linked | linked | **Variable on demand**: **set** changes the value without sending it; it goes out only at each pulse on **send** (the value of that moment). |

The sending at the start happens before the inputs of the blocks receive their initial values. An **initial value** given to **set** in Properties counts as a value that arrived at the start, but it does not make the block a variable: for that, **set** must be linked.

### How it reads the text

The text is read as JSON: `{"name":"Ada"}` → an object; `[1,2,3]` → a list; `"hello"` → the text hello; `42` → the number 42; `null` → null (it reaches the linked blocks as an empty value). Field names and texts go between double quotes.

If the text is not valid JSON, the block sends nothing on **value** and sends the message of the JSON reader on **Exception** (see **Errors**).

## Examples

### 1. An object of settings

Value in JSON:

```
{"threshold": 30, "unit": "°C", "alarm": true}
```

At the start the block sends the object. With a [Get property](./core.get.en.md) block with Field `threshold` you get the number 30.

If by mistake you write `{threshold: 30}` (without quotes around the name), the value does not go out and the Exception receives a message like `Expected property name or '}' in JSON at position 1 (line 1 column 2)`.

### 2. A list to sort

Value in JSON `[3, 1, 2]`: at the start it sends the list, which you can pass to the [Lists and matrices](../collections/index.en.md) blocks.

## Errors

| Message | When |
|---|---|
| The message of the JSON reader: for example `Unexpected token 'a', "abc" is not valid JSON` | The text of the settings is not valid JSON. |

## See also

- [Number value](./core.valueNumber.en.md), [String value](./core.valueText.en.md) and [Boolean value](./core.valueBool.en.md) for the other kinds of data
- [Cast from JSON text (JSON.parse)](./core.parseJson.en.md) to read a JSON text that arrives
- [Object literal { }](./core.compose.en.md) and [Array literal [ ]](./core.list.en.md) to make an object or a list with values
- [How a block works](../../ide/blocks.en.md)
