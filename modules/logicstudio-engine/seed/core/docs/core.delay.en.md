# Delay (setTimeout)

`core.delay` · Time · [Core blocks](./index.en.md) · version 1

Sends every value that arrives out after a number of seconds, without changing it.

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. Three values close together](#1-three-values-close-together)
  - [2. A lamp that turns off by itself](#2-a-lamp-that-turns-off-by-itself)
  - [3. Try again after an error](#3-try-again-after-an-error)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The value to make wait. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **value** (`value`) | any | The same value, after the wait. |
| **Exception** (`error`) | object | In practice it does not happen. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Seconds** (`seconds`) | from 0 to 86400 (24 hours), also with decimals | 1 | How long each value waits before coming out. |

## How it works

Every value that arrives **waits on its own** and then comes out, the same as it arrived.

- **If other values arrive while one is waiting**, none is lost and no wait starts again: each value comes out **Seconds** after *its* arrival. Since the wait is the same for all, they come out **in the same order** they arrived and with the same distances between them.
- The block **does not stop the program**: while the values wait, the other blocks (and the Delay block itself, for new values) go on working.
- With **Seconds** = 0 the value comes out right after the blocks have finished the work they were doing at that moment. It is useful to make a value arrive "after" the others: for example after the initial values (see [On start (main)](./core.onStart.en.md)).
- A negative number is 0. If the **Seconds** field is left **empty**, it is 0 (not 1).
- When the program stops, the values that were waiting are **lost**. This also applies to an active program that starts again with the computer: a long wait does not survive the restart.
- There is no limit to how many values can wait together: many values arriving with a long wait all stay in memory until they come out.

If you want a new value to **replace** the one that is waiting, use [Debounce](./core.debounce.en.md); if you want to **drop** values that are too close, use [Throttle](./core.throttle.en.md).

For the general rules see [How a block works](../../ide/blocks.en.md).

## Examples

### 1. Three values close together

**Seconds** = 0.3. The values 1 at time 0, 2 after 0.1 seconds and 3 after 0.2 seconds arrive:

| Arrives | Comes out |
|---|---|
| 1 at 0 s | 1 at 0.3 s |
| 2 at 0.1 s | 2 at 0.4 s |
| 3 at 0.2 s | 3 at 0.5 s |

### 2. A lamp that turns off by itself

Two links start from the same Button:

```
[Button: Call] pressed ──▶ on [Lamp]
               pressed ──▶ value [Delay (setTimeout): 5 s] value ──▶ send [String value: Boolean "no"] value ──▶ on [Lamp]
```

At the click the [Lamp](../ui/ui.lamp.en.md) turns on (pressed is yes) and 5 seconds later it turns off. With two clicks 2 seconds apart, the lamp turns off 5 seconds after the **first** click (at second 5) and then receives another "no" at second 7. If you want it to stay on for 5 seconds after the **last** click, use [Debounce](./core.debounce.en.md) instead of Delay.

### 3. Try again after an error

```
[HTTP request (fetch)] Exception ──▶ value [Delay (setTimeout): 10 s] value ──▶ send [HTTP request (fetch)]
```

If the [HTTP request (fetch)](../net/net.request.en.md) fails, it tries again by itself 10 seconds later. Watch out: if it never succeeds, it tries again forever every 10 seconds.

## See also

- [Debounce](./core.debounce.en.md) and [Throttle](./core.throttle.en.md)
- [Interval (setInterval)](./core.every.en.md)
- [How a block works](../../ide/blocks.en.md)
