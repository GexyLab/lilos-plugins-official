# Script (Logic Script)

`lang.script` · Code · [Languages](./index.en.md) · version 1

A block that does what its **script** says, written in **Logic Script**: a small language, made only for the blocks of Logic Studio. It works on data (numbers, texts, lists, objects) and talks only to the block's **ports**: no files, network, programs or other blocks. It suits a behaviour that would take long to draw with blocks: a state machine, a command protocol, a filter with memory, a simulator in a test.

The script says the block's ports and settings (lines `input`, `output`, `param`) and what to do when a value arrives, at the start, every so often or after a while (the **handlers**). It is written in the IDE's editor: double click on the block (see [Scripts and custom blocks](../../ide/scripts.en.md)).

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [The language](#the-language)
  - [Ports, settings, state](#ports-settings-state)
  - [Handlers](#handlers)
  - [Values](#values)
  - [Statements](#statements)
  - [Operators](#operators)
  - [Built-in functions](#built-in-functions)
- [Limits](#limits)
- [Examples](#examples)
  - [1. Thermostat with hysteresis](#1-thermostat-with-hysteresis)
  - [2. A simulated serial thermometer in a test](#2-a-simulated-serial-thermometer-in-a-test)
  - [3. Moving average of the last N values](#3-moving-average-of-the-last-n-values)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **the script's** | the one written in the `input` line | A line `input name type` gives the block an input. A value that arrives runs the handler `on in.name` (or `on any`). At most 32. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **the script's** | the one written in the `output` line | A line `output name type` gives the block an output; the script sends a value there with `out.name = value`. At most 32. |
| **Exception** (`error`) | object | The script does not compile, a handler fails (`fail`, an error, a limit passed): the message starts with the line, «riga 12: …» («line 12: …» in English). |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Script (Logic Script)** (`script`) | text, at most 200 KB and 5,000 lines | an example that doubles a number | The script. Changed in the IDE's editor. |
| **Values of the settings (param)** (`params`) | JSON object `{ "name": value }` | `{}` | The values of the script's `param` lines; the properties panel shows a row for each `param`. A `param` without a value here has the one written in the script. |
| **Most steps for each handler** (`maxSteps`) | from 1,000 to 10,000,000 | 100,000 | How many steps (statements, loop turns, calls) a handler may take before it is stopped. |

## How it works

- **At the start** the block compiles the script: if it is wrong, the error goes out of the **Exception** port with the line, and the block does nothing. Then the `state` variables take their first value and the handler `on start` runs.
- **A value on an input** runs `on in.name` (inside, `value` is the value and `in.name` the last one that arrived); without it, `on any` (with `port` and `value`).
- **Timers**: `every 1 { … }` runs every second, `after 0.5 { … }` once after half a second. The time is the engine's: in a test it is the **test's time** (×10, ×100, Max).
- **When the program stops** `on stop` runs and the timers are turned off.
- **Each handler runs alone, to its end, within the limits.** If it fails, it stops there: the `state` variables **go back to how they were before** the handler (what it already sent from the outputs stays sent) and the error goes out of the **Exception** port.
- The `state` variables start again from scratch at every start of the program and at every scenario of a test.
- A port of type `pulse` sends a pulse: `out.done = pulse`.

## The language

### Ports, settings, state

```
input  temp    number          # an input (types: number, text, bool, list, object, any, pulse)
output heater  bool            # an output
param  band    number = 0.5    # a setting of the block, with its default value
state  heating = false         # a variable kept between one handler and the next
fn     half(x) { return x / 2 } # a function of the script
```

These lines go at the top level (outside the handlers). The value of a `param` is written as in JSON (`0.5`, `"COM3"`, `true`, `[1, 2]`, `{"a": 1}`). A `param` is read and never changed. A name has letters, digits and `_` (at most 40 characters) and starts with a letter; `error` is not a name for an output.

### Handlers

| Handler | When it runs |
|---|---|
| `on start { … }` | Once, at the start of the program |
| `on stop { … }` | When the program stops |
| `on in.temp { … }` | A value reaches the input `temp`: inside, `value` is the value |
| `on any { … }` | A value reaches an input without a handler of its own: inside, `port` (the name) and `value` |
| `every 1 { … }` · `every 1 as tick { … }` | Every second (at least 0.01 s); with `as` it has a name to stop it |
| `after 0.05 { … }` · `after 2 as wait { … }` | Once, after those seconds |
| `cancel tick` | Stops the timer `tick` |

`every` and `after` can also be written inside a handler (for example an answer that comes after 50 ms).

### Values

| Written | What it is |
|---|---|
| `12`, `-0.5`, `1e3` | A number |
| `"text"` | A text; `"T={t} °C"` puts in the value of an expression between `{ }`; `\"`, `\\`, `\{`, `\n`, `\t`, `A` |
| `true`, `false` | True and false |
| `nothing` | Nothing (a missing value) |
| `[1, 2, 3]` | A list: `l[0]` is the first, `l[-1]` the last |
| `{ a: 1, "b c": 2 }` | An object: `o.a`, `o["b c"]` |
| `pulse` | A pulse, for the outputs of type `pulse` |

A list or an object that goes out of a port is a copy: changing it afterwards does not change what went out.

### Statements

| Statement | Example |
|---|---|
| Variable of the handler | `let x = 1` |
| Assign | `x = 2` · `x += 1` · `x -= 1` · `x *= 2` · `x /= 2` · `o.a = 1` · `l[0] = 5` |
| Send from an output | `out.rx = "OK"` · `out.done = pulse` |
| Condition | `if t < 20 { … } else if t > 25 { … } else { … }` |
| Loop over a list, a text, an object | `for x in list { … }` · `for i, x in list { … }` · `for k, v in object { … }` · `for ch in "abc" { … }` |
| Loop over numbers | `for i in 1..10 { … }` (both included; `10..1` goes backwards) |
| Loop with a condition | `while x < 10 { … }` |
| In loops | `break` · `continue` |
| In functions and handlers | `return` · `return value` |
| Console | `log "value {x}"` |
| Exception | `fail "message"`: goes out of the **Exception** port |

Statements are one per line; `;` separates several on the same line. `#` or `//` starts a comment up to the end of the line; `/* … */` is a comment that can sit in the middle of a line or span several lines (over several lines it counts as a line break). The comment at the end of an `input`, `output` or `param` line is the note of the port or setting.

```
// the switch-on threshold
param  band number = 0.5   /* hysteresis in °C */
/* this handler
   switches on and off */
on in.temp { out.heater = in.temp < 20 - band }   # end of line
```

### Operators

| Operators | |
|---|---|
| `+ - * / %` | Arithmetic (`+` joins texts too: `"n=" + 5`) |
| `**` or `^` | Power (from the right: `2 ** 3 ** 2` = `2 ** 9`) |
| `== != < <= > >=` | Comparisons (lists and objects are compared by content) |
| `and or not` (also `&& \|\| !`) | Logic |
| `a ? b : c` | `b` if `a` is true, else `c` |
| `a..b` | The numbers from `a` to `b` (in `for`) |

### Built-in functions

| Group | Functions |
|---|---|
| Numbers | `abs(x)` · `floor(x)` · `ceil(x)` · `round(x, digits?)` · `sqrt(x)` · `pow(x, y)` · `exp(x)` · `ln(x)` · `log10(x)` · `sin(x)` · `cos(x)` · `tan(x)` · `atan2(y, x)` · `min(a, b, … \| list)` · `max(a, b, … \| list)` · `clamp(x, low, high)` · `fixed(x, digits)` (the number as text) · `pi()` |
| Texts | `len(x)` · `upper(t)` · `lower(t)` · `trim(t)` · `split(t, separator?)` · `join(list, separator?)` · `contains(t, x)` · `startsWith(t, start)` · `endsWith(t, end)` · `replace(t, what, with)` · `indexOf(t, x)` · `slice(t, start, end?)` · `substr(t, start, length?)` · `pad(t, width, char?)` · `match(t, regex)` (a regular expression: `[all, group1, …]` or `nothing`) |
| Lists | `push(l, x, …)` · `pop(l)` · `insert(l, index, x)` · `remove(l, index)` · `sort(l)` · `reverse(l)` · `sum(l)` · `avg(l)` · `range(from, to, step?)` · `map(l, function)` · `filter(l, function)` · `contains(l, x)` · `indexOf(l, x)` · `slice(l, start, end?)` |
| Objects | `keys(o)` · `values(o)` · `has(o, field)` |
| Data | `number(x)` · `text(x)` · `bool(x)` · `type(x)` · `isNothing(x)` · `json(x)` · `parseJson(t)` · `hex(bytes \| number \| text)` · `bytes(t, "hex"?)` · `fromBytes(bytes)` |
| Time and chance | `now()` (milliseconds; in a test the test's time) · `random()` (from 0 to 1) · `random(from, to)` (in a test from the test's seed) |

`map` and `filter` want the **name** of a function of one value: a built-in one (`map(l, upper)`) or one of the script (`filter(l, even)` with `fn even(x) { return x % 2 == 0 }`).

## Limits

| Limit | Value | What happens |
|---|---|---|
| Steps per handler | 100,000 (setting **Most steps**, up to 10,000,000) | The handler stops: «too many steps», with the line |
| Time per handler | 1 real second | The handler stops |
| Memory | 8 MB of `state` variables; 64 MB created by one handler | The handler stops |
| A text · a list | 1,048,576 characters · 100,000 items | The handler stops |
| Timers | 100 alive together, the shortest 0.01 s | Exception at the timer too many |
| Calls one inside the other | 64 | «too many calls» |
| `match` | an expression of at most 200 characters, on at most 100,000 characters of text | Exception |
| Script | 200 KB, 5,000 lines, 32 ports and 32 settings | The script does not compile |

When a handler stops, the `state` variables go back to how they were before it.

## Examples

### 1. Thermostat with hysteresis

```
input  temp    number
input  target  number
output heater  bool
output alarm   text
param  band    number = 0.5
param  maxTemp number = 35

state heating = false

on in.temp {
  if in.temp < in.target - band { heating = true }
  else if in.temp > in.target + band { heating = false }
  out.heater = heating
  if in.temp > maxTemp { out.alarm = "Too hot: {fixed(in.temp, 1)} °C" }
}
```

### 2. A simulated serial thermometer in a test

In the test version, in the place of **SerialPort**: it answers the commands `H1` and `H0` and sends the temperature every second (of the test).

```
input  open   pulse
input  send   any
output data   any
output opened pulse
param  noise  number = 0.2

state t = 20
state heating = false
state isOpen = false

on in.open { isOpen = true; out.opened = pulse }

on in.send {
  let cmd = trim(value)
  if cmd == "H1" { heating = true }
  else if cmd == "H0" { heating = false }
  else { after 0.05 { out.data = "ERR {cmd}" }; return }
  after 0.05 { out.data = "OK" }
}

every 1 {
  if !isOpen { return }
  t = t + (heating ? 0.5 : -0.1) + random(-noise, noise)
  out.data = "T={fixed(t, 1)}"
}
```

### 3. Moving average of the last N values

```
input  x    number
output avg  number
param  n    number = 5
state  last = []

on in.x {
  push(last, value)
  if len(last) > n { remove(last, 0) }
  out.avg = avg(last)
}
```

## Errors

| Message | When |
|---|---|
| line N: … | The script does not compile (badly written, a name that does not exist, a wrong type) or a handler fails. It goes out of the **Exception** port. |
| line N: too many steps · too much time · too much memory | A handler passed a limit. |
| (the text of `fail`) | The script called `fail`. |
| The script declares ports the block does not have | The script was changed outside the IDE: open the block in the IDE so it adds the ports. |

## See also

- [Script (Lua)](./lang.lua.en.md), the same block in Lua
- [Languages](./index.en.md), the module
- [Scripts and custom blocks](../../ide/scripts.en.md), the editor and the blocks to reuse
- [Tests](../test/tests.en.md), a Script in the place of a real block
- [How a block works](../../ide/blocks.en.md)
