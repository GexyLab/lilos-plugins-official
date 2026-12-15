# Constant · Variable (Boolean)

`core.valueBool` · Values · [Core blocks](core) · version 1

Gives a **Boolean** (`true` or `false`) chosen in its settings. By default it is a **constant**: the value goes out at the start of the schema and does not change. If you link something to its **set** input it becomes a **variable**: the value that arrives, converted to Boolean, replaces the current one.

It is one of the four Constant · Variable blocks, one per kind of data: [number](core.valueNumber), [text](core.valueText), Boolean and [JSON](core.valueJson). They all work the same way; only the kind of the value changes. Since version 2.1.0 of Core blocks they take the place of the old single block [Constant · Variable](core.value), which had the setting **Kind**.

## Inputs

Both inputs are **hidden by default**: to link them, first show them with the **eye** next to the port in **Properties**.

| Port | Type | Description |
|---|---|---|
| **send** (`send`) | pulse | If linked, the value goes out **only** at each pulse that arrives here (no longer at the start). What arrives does not matter: even `false` or `0` start the sending. If not linked, the value goes out once at the start of the schema. |
| **set** (`set`) | Boolean | If linked, the block is a variable: the value that arrives, converted to Boolean, becomes the new value. It goes out at once if **send** is not linked, otherwise at the next pulse on **send**. If not linked, the block is a constant. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | Boolean | The current value: the one in the settings, or the last one that arrived on **set**. |
| **Exception** (`error`) | object | It sends none: every value can be converted to Boolean. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Yes** (`value`) | ticked or not | not ticked (`false`) | Ticked, the block sends `true`, otherwise `false`. For a variable it is the starting value. |

## How it works

### When it sends the value

| send | set | What it does |
|---|---|---|
| not linked | not linked | **Constant**: sends the value once, at the start of the schema. |
| linked | not linked | **Constant on demand**: sends the value at each pulse on **send**, never at the start. |
| not linked | linked | **Variable**: sends the starting value at the start, then each new value as soon as it arrives on **set**. |
| linked | linked | **Variable on demand**: **set** changes the value without sending it; it goes out only at each pulse on **send** (the value of that moment). |

The sending at the start happens before the inputs of the blocks receive their initial values. An **initial value** given to **set** in Properties counts as a value that arrived at the start, but it does not make the block a variable: for that, **set** must be linked.

### What arrives on set

The value that arrives becomes a Boolean as in [Cast to Boolean (Boolean())](core.toBool), with one more rule for texts: a text is **no** if, without the spaces at the sides and ignoring upper case, it is empty, `0`, `false`, `no` or `off`; any other text is **yes**. Note: the Italian word `falso` counts as **yes**. A number is no only when it is 0; `null` is no.

## Examples

### 1. Start and stop a lamp

```
[Button: Start] pressed ──▶ send [Constant · Variable (Boolean): ticked]     value ──▶ on [Lamp]
[Button: Stop]  pressed ──▶ send [Constant · Variable (Boolean): not ticked] value ──▶ on
```

Show **send** with its eye in both blocks and link the [Buttons](ui.button) to it: they send the value only when you press, not at the start. **Start** turns the [Lamp](ui.lamp) on, **Stop** turns it off.

## See also

- [Constant · Variable (number)](core.valueNumber), [Constant · Variable (text)](core.valueText) and [Constant · Variable (JSON)](core.valueJson) for the other kinds of data
- [NOT](core.not) to invert a Boolean
- [Store (set · get)](core.store) for a value to write and read at different moments
- [How a block works](ide/blocks)
