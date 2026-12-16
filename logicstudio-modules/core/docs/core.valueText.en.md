# String value

`core.valueText` · Values · [Core blocks](./index.en.md) · version 1

Gives a **text** written in its settings. By default it is a **constant**: the text goes out at the start of the schema and does not change. If you link something to its **set** input it becomes a **variable**: the value that arrives, written as text, replaces the current one.

It is one of the four value blocks, one per kind of data: [Number value](./core.valueNumber.en.md), String value, [Boolean value](./core.valueBool.en.md) and [JSON value](./core.valueJson.en.md). They all work the same way; only the kind of the value changes. Since version 2.1.0 of Core blocks they take the place of the old single block [Constant · Variable](./core.value.en.md), which had the setting **Kind**.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
  - [When it sends the value](#when-it-sends-the-value)
  - [What arrives on set](#what-arrives-on-set)
- [Examples](#examples)
  - [1. A text sent when you press a button](#1-a-text-sent-when-you-press-a-button)
  - [2. A variable read on demand](#2-a-variable-read-on-demand)
- [See also](#see-also)

## Inputs

Both inputs are **hidden by default**: to link them, first show them with the **eye** next to the port in **Properties**.

| Port | Type | Description |
|---|---|---|
| **send** (`send`) | pulse | If linked, the text goes out **only** at each pulse that arrives here (no longer at the start). What arrives does not matter: even `false` or `0` start the sending. If not linked, the text goes out once at the start of the schema. |
| **set** (`set`) | text | If linked, the block is a variable: the value that arrives, written as text, becomes the new value. It goes out at once if **send** is not linked, otherwise at the next pulse on **send**. If not linked, the block is a constant. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | text | The current text: the one in the settings, or the last one that arrived on **set**. |
| **Exception** (`error`) | object | It sends none: every value can be written as text. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Value** (`value`) | a text, also on several lines | empty | The text to send, as it is (spaces included). For a variable it is the starting value. |

## How it works

### When it sends the value

| send | set | What it does |
|---|---|---|
| not linked | not linked | **Constant**: sends the text once, at the start of the schema. |
| linked | not linked | **Constant on demand**: sends the text at each pulse on **send**, never at the start. |
| not linked | linked | **Variable**: sends the starting text at the start, then each new value as soon as it arrives on **set**. |
| linked | linked | **Variable on demand**: **set** changes the text without sending it; it goes out only at each pulse on **send** (the value of that moment). |

The sending at the start happens before the inputs of the blocks receive their initial values. An **initial value** given to **set** in Properties counts as a value that arrived at the start, but it does not make the block a variable: for that, **set** must be linked.

### What arrives on set

The value that arrives becomes a text as in [Cast to text (String())](./core.toText.en.md): the number 42 becomes «42», `true` becomes «true», an object or a list becomes its JSON text (for example `{"a":1}`), an empty value (`null`) becomes an empty text.

Note: the text `42` written here stays a **text**, not the number 42. For a number use [Number value](./core.valueNumber.en.md).

## Examples

### 1. A text sent when you press a button

```
[Button: Greet] pressed ──▶ send [String value] value ──▶ value [Print (console.log)]
```

Value `Hello everyone!`. Show **send** with its eye and link the [Button](../ui/ui.button.en.md) to it: at each click the console writes `Hello everyone!`; at the start it writes nothing, because **send** is linked.

### 2. A variable read on demand

```
[Text field: Name] text    ──▶ set [String value] value ──▶ value [Print (console.log)]
[Button: Print]    pressed ──▶ send
```

Empty value, **send** and **set** shown and linked. Typing in the field only changes the value; the console writes the name only when you press **Print**.

## See also

- [Number value](./core.valueNumber.en.md), [Boolean value](./core.valueBool.en.md) and [JSON value](./core.valueJson.en.md) for the other kinds of data
- [Template string](./core.format.en.md) for a text made with values
- [Store (set · get)](./core.store.en.md) for a value to write and read at different moments
- [How a block works](../../ide/blocks.en.md)
