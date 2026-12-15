# Constant · Variable (number)

`core.valueNumber` · Values · [Core blocks](core) · version 1

Gives a **number** written in its settings. By default it is a **constant**: the number goes out at the start of the schema and does not change. If you link something to its **set** input it becomes a **variable**: the number that arrives replaces the current one.

It is one of the four Constant · Variable blocks, one per kind of data: number, [text](core.valueText), [Boolean](core.valueBool) and [JSON](core.valueJson). They all work the same way; only the kind of the value changes. Since version 2.1.0 of Core blocks they take the place of the old single block [Constant · Variable](core.value), which had the setting **Kind**.

## Inputs

Both inputs are **hidden by default**: to link them, first show them with the **eye** next to the port in **Properties**.

| Port | Type | Description |
|---|---|---|
| **send** (`send`) | pulse | If linked, the number goes out **only** at each pulse that arrives here (no longer at the start). What arrives does not matter: even `false` or `0` start the sending. If not linked, the number goes out once at the start of the schema. |
| **set** (`set`) | number | If linked, the block is a variable: the value that arrives, converted to a number, becomes the new value. It goes out at once if **send** is not linked, otherwise at the next pulse on **send**. If not linked, the block is a constant. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | number | The current number: the one in the settings, or the last one that arrived on **set**. |
| **Exception** (`error`) | object | When a value that is not a number arrives on **set**. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Value** (`value`) | a number | `0` | The number to send. For a variable it is the starting value. An empty field counts as 0. |

## How it works

### When it sends the value

| send | set | What it does |
|---|---|---|
| not linked | not linked | **Constant**: sends the number once, at the start of the schema. |
| linked | not linked | **Constant on demand**: sends the number at each pulse on **send**, never at the start. |
| not linked | linked | **Variable**: sends the starting number at the start, then each new number as soon as it arrives on **set**. |
| linked | linked | **Variable on demand**: **set** changes the number without sending it; it goes out only at each pulse on **send** (the value of that moment). |

The sending at the start happens before the inputs of the blocks receive their initial values. An **initial value** given to **set** in Properties counts as a value that arrived at the start, but it does not make the block a variable: for that, **set** must be linked.

### What arrives on set

The value that arrives becomes a number as in [Cast to number (Number())](core.toNumber): the text `"7"` becomes 7, `"3,5"` becomes 3.5 (the first comma counts as the decimal point), `true` becomes 1. A text that is not a number (for example `abc`) goes to **Exception** and the value stays the previous one.

For a variable to read at a different moment from when you write it you can also use [Store (set · get)](core.store), which also has **clear**. For the general rules (inputs, «starts it», hidden ports, Exception) see [How a block works](ide/blocks).

## Examples

### 1. Two constants to add

```
[Constant · Variable (number): 2] value ──▶ a  [Add (+)] result ──▶ value [Print (console.log)]
[Constant · Variable (number): 3] value ──▶ b
```

Nothing linked to the hidden inputs. At the start the console shows `2` and then `5` ([Add (+)](core.add) runs at each value that arrives).

### 2. A variable: the threshold chosen by the user

```
[Slider: Threshold] value ──▶ set [Constant · Variable (number): 30] value ──▶ b [Compare (== != < >): a > b]
[Interval (setInterval): 5 s] pulse ──▶ … temperature ──▶ a
```

Value `30`. At the start the comparison receives 30; each time the user moves the [Slider](ui.slider) the threshold changes and the new value reaches the comparison at once.

## Errors

| Message | When |
|---|---|
| Non è un numero | A value that is not a number arrives on **set**. The value stays the previous one. |

## See also

- [Constant · Variable (text)](core.valueText), [Constant · Variable (Boolean)](core.valueBool) and [Constant · Variable (JSON)](core.valueJson) for the other kinds of data
- [Constants](constants) for π, the speed of light and the other ready-made constants
- [Store (set · get)](core.store) for a value to write and read at different moments, which can also be cleared
- [On start (main)](core.onStart) for a simple pulse at the start
- [How a block works](ide/blocks)
