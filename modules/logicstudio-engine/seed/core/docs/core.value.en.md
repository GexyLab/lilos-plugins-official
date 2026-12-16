# Constant · Variable

`core.value` · Values · [Core blocks](./index.en.md) · version 2

**Obsolete block** since version 2.1.0 of Core blocks. In schemas already saved it still works as before, but it no longer appears in the list of blocks. It has been replaced by one block per kind of data, one for each value of the setting **Kind**:

| Value of **Kind** | Block that replaces it |
|---|---|
| number | [Number value](./core.valueNumber.en.md) |
| text | [String value](./core.valueText.en.md) |
| Boolean | [Boolean value](./core.valueBool.en.md) |
| JSON | [JSON value](./core.valueJson.en.md) |

The new blocks work the same way (the hidden inputs **send** and **set**, the value that goes out at the start if **send** is not linked), but their output **value** has the type of the data (number, text or Boolean; any for JSON) and the setting **Value** is a field suited to the kind: a number, a text on several lines, a **Yes** box, a JSON text. For the rules, the examples and the errors see the pages of the new blocks.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **send** (`send`) | pulse | Hidden by default. If linked, the value goes out only at each pulse that arrives here; otherwise it goes out once at the start of the schema. |
| **set** (`set`) | any | Hidden by default. If linked, the block is a variable: the value that arrives, converted to the chosen **Kind**, becomes the new value. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The current value. |
| **Exception** (`error`) | object | When the kind is **JSON** and the text is not valid JSON, or when a value that is not a number arrives on **set** with the kind **number**. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Kind** (`kind`) | number, text, Boolean, JSON | number | How to read the text of **Value** and how to convert what arrives on **set**. |
| **Value** (`value`) | a text (up to 2000 characters) | `0` | The value to send, written as text. For a variable it is the starting value. |

## See also

- [How a block works](../../ide/blocks.en.md)
