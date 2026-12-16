# Type cast

`core.convert` · Values · [Core blocks](./index.en.md) · version 1

**Obsolete block** since Core blocks 1.6.0. In schemas already saved it still works as before, but it no longer appears in the list of blocks. It has been replaced by one block for each conversion, one for each value of the **To** setting:

| Value of **To** | Block that replaces it |
|---|---|
| number | [Cast to number (Number())](./core.toNumber.en.md) |
| text | [Cast to text (String())](./core.toText.en.md) |
| Boolean | [Cast to Boolean (Boolean())](./core.toBool.en.md) |
| JSON text | [Cast to JSON text (JSON.stringify)](./core.toJson.en.md) |
| from JSON text | [Cast from JSON text (JSON.parse)](./core.parseJson.en.md) |

For the conversion rules, the examples and the errors see the pages of the new blocks.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The value to convert. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | any | The converted value. |
| **Exception** (`error`) | object | When the conversion is not possible (to **number** or **from JSON text**). |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **To** (`to`) | number, text, Boolean, JSON text, from JSON text | number | What to convert to. |

## See also

- [How a block works](../../ide/blocks.en.md)
