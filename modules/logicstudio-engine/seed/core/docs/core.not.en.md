# NOT

`core.not` · Logic · [Core blocks](./index.en.md) · version 1

Flips a Boolean: it sends **no** when it receives yes, and **yes** when it receives no.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A button enabled only when the program is stopped](#1-a-button-enabled-only-when-the-program-is-stopped)
  - [2. "If not…"](#2-if-not)
  - [3. A text](#3-a-text)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | Boolean | The value to flip. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **result** (`result`) | Boolean | The opposite of the value. |
| **Exception** (`error`) | object | In practice this block never sends anything here. |

## How it works

At every value that arrives, the block reads it as Boolean and sends the opposite.

| Value that arrives | Read as | result |
|---|---|---|
| `true` (yes), a pulse | yes | no |
| `false` (no) | no | yes |
| `0` | no | yes |
| `5`, `-1` | yes | no |
| `""`, `"0"`, `"false"`, `"no"`, `"off"`, `" OFF "` | no | yes |
| `"sì"`, `"on"`, `"ciao"`, `"0.0"`, `"falso"` | yes | no |
| `null` | no | yes |
| `[]`, `{}` (even empty) | yes | no |

For texts: with spaces at the sides removed and ignoring case, only empty, `0`, `false`, `no` and `off` are **no**. The Italian word `falso` is **yes**.

## Examples

### 1. A button enabled only when the program is stopped

```
[Switch: running] value ──▶ value [NOT] result ──▶ enabled [Button: Configure]
```

When the [Switch](../ui/ui.toggle.en.md) is on, the **Configure** [Button](../ui/ui.button.en.md) is disabled; when it is off, it can be pressed.

### 2. "If not…"

```
[Compare (== != < >): level > 10] result ──▶ value [NOT] result ──▶ condition [If · Else]
```

The [If · Else](./core.if.en.md) block takes the **then** path when the level is **not** above 10. (You get the same result by choosing `a ≤ b` in [Compare (== != < >)](./core.compare.en.md).)

### 3. A text

`"no"` arrives → it sends **yes**. `"No grazie"` arrives → it sends **no** (it is a text different from `no`, so it counts as yes).

## Errors

This block has no errors of its own.

## See also

- [AND](./core.and.en.md), [OR](./core.or.en.md), [XOR](./core.xor.en.md)
- [Cast to Boolean (Boolean())](./core.toBool.en.md) to turn a value into a Boolean without flipping it
- [How a block works](../../ide/blocks.en.md)
