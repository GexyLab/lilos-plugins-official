# Script (Lua)

`lang.lua` · Code · [Languages](./index.en.md) · version 1

A block that does what its **script in Lua 5.4** says. It is real Lua (with its tables, functions, strings and patterns), but **shut in**: the script works on data and talks only to the block's **ports**. No files, operating system, network, loading of other code or other blocks. It suits whoever already knows Lua or wants to reuse Lua code that only calculates.

The script says the block's ports and settings with comment lines (`-- @input`, `-- @output`, `-- @param`) and what to do when a value arrives with the functions of the table `on`. It is written in the IDE's editor: double click on the block (see [Scripts and custom blocks](../../ide/scripts.en.md)).

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [The API inside the script](#the-api-inside-the-script)
- [What is missing, on purpose](#what-is-missing-on-purpose)
- [Limits](#limits)
- [Examples](#examples)
  - [1. A simulated serial thermometer in a test](#1-a-simulated-serial-thermometer-in-a-test)
  - [2. Sum of the fields of an object](#2-sum-of-the-fields-of-an-object)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **the script's** | the one written in the `-- @input` line | A line `-- @input name type` gives the block an input. A value that arrives calls `on.name(value)` (or `on.any(name, value)`). At most 32. An input cannot be called `start`, `stop` or `any`. |

## Outputs

| Port | Type | Description |
|---|---|---|
| **the script's** | the one written in the `-- @output` line | A line `-- @output name type` gives the block an output; the script sends a value there with `output.name = value`. At most 32. |
| **Exception** (`error`) | object | The script does not start, a function fails (`fail`, a Lua error, a limit passed): the message starts with the line, «riga 12: …». |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **Script (Lua)** (`script`) | text, at most 200 KB | an example that doubles a number | The script. Changed in the IDE's editor. |
| **Values of the settings (@param)** (`params`) | JSON object `{ "name": value }` | `{}` | The values of the `-- @param` lines; the properties panel shows a row for each `@param`. A `@param` without a value here has the one written in the script. |

## How it works

- **At the start** the block makes a Lua machine all of its own and runs the script from the beginning: that is where the functions of `on`, the variables and the timers are defined. If the script is wrong, the error goes out of the **Exception** port with the line. Then it calls `on.start()`, if there is one.
- **A value on an input** calls `on.name(value)`; without it, `on.any(name, value)`. `input.name` is always the last value that reached that input.
- **Timers**: `every(1, function() … end)` every second, `after(0.5, function() … end)` once. The time is the engine's: in a test it is the **test's time**.
- **When the program stops** it calls `on.stop()`, turns the timers off and closes the Lua machine.
- Variables are Lua's: a global variable (or a `local` at the top level of the script) is kept between one call and the next, and starts again from scratch at every start of the program.
- **Unlike Logic Script, an error does not take the variables back**: they stay as the function that failed left them.

## The API inside the script

| Name | What it does |
|---|---|
| `-- @input name type` · `-- @output name type` · `-- @param name type = value` | Ports and settings (types: number, text, bool, list, object, any, pulse; the value of a param as in JSON) |
| `function on.start() … end` · `function on.stop() … end` | At the start and when the program stops |
| `function on.temp(value) … end` | A value reaches the input `temp` |
| `function on.any(port, value) … end` | A value reaches an input without a function of its own |
| `input.temp` | The last value that reached `temp` (read only) |
| `output.rx = value` · `output.done = pulse` | Sends a value, or a pulse, from an output (write only) |
| `param.band` | The value of a setting (read only) |
| `every(seconds, function)` · `after(seconds, function)` | A timer: gives its number (at most 100 alive, the shortest 0.01 s) |
| `cancel(number)` | Stops a timer |
| `log(…)` · `print(…)` | A line in the program's console |
| `fail(message)` | An exception from the **Exception** port |
| `now()` | Now, in milliseconds (in a test the test's time) |
| `random()` · `random(a, b)` · `math.random(m, n)` | Random numbers (in a test from the test's seed: the same test gives the same numbers) |
| `json.encode(value)` · `json.decode(text)` | From a value to JSON and from JSON to a value |

A table with the keys 1, 2, 3… goes out of a port as a **list**; the other tables as **objects**. A list that reaches an input is a table with keys from 1; `nothing` (null) becomes `nil`.

## What is missing, on purpose

The script runs inside the Logic Studio engine, on the computer where lilOS runs: that is why Lua is shut in.

- Only the libraries **base**, **math**, **string**, **table** and **utf8** are there.
- There are no `io`, `os`, `package`, `require`, `debug`, `coroutine`, `load`, `loadstring`, `dofile`, `loadfile`, `collectgarbage` and `math.randomseed`.
- `getmetatable("")` gives `false`: the strings' metatable cannot be changed.
- The values that reach the script are always copies of data (numbers, texts, booleans, tables): never objects of the engine.

## Limits

| Limit | Value | What happens |
|---|---|---|
| Time per call | 1 real second (also inside `pcall`) | The call stops: «lo script ha impiegato troppo tempo» (the script took too long) |
| Memory | 8 MB per block, libraries included | «lo script ha usato troppa memoria» (too much memory) |
| Timers | 100 alive together, the shortest 0.01 s | «troppi timer» (too many timers) |
| Patterns (`string.find`, `match`, `gmatch`, `gsub`) | the more repeats (`*`, `+`, `-`, `?`) a pattern has, the shorter the text must be: 0 → any, 1 → 8,192 characters, 2 → 512, 3 → 128, 4 → 64, more → never (a pattern that starts with `^` counts one repeat less) | Exception. `string.find(text, what, 1, true)` (plain search) has no limit |
| Script | 200 KB, 32 ports and 32 settings | The script does not start |

Patterns have a limit of their own because they run in C, where the time check does not reach: a pattern that goes back many times over a long text would hold the engine still. To split a long text use a plain search first, for example line by line.

## Examples

### 1. A simulated serial thermometer in a test

In the test version, in the place of **SerialPort**: it answers the commands `H1` and `H0` and sends the temperature every second (of the test).

```lua
-- @input  open   pulse
-- @input  send   any
-- @output data   any
-- @output opened pulse
-- @param  noise  number = 0.2

local t, heating, isOpen = 20, false, false

function on.open() isOpen = true; output.opened = pulse end

function on.send(value)
  local cmd = tostring(value):match("^%s*(.-)%s*$")
  if cmd == "H1" then heating = true
  elseif cmd == "H0" then heating = false
  else after(0.05, function() output.data = "ERR " .. cmd end) return end
  after(0.05, function() output.data = "OK" end)
end

every(1, function()
  if not isOpen then return end
  t = t + (heating and 0.5 or -0.1) + random(-param.noise, param.noise)
  output.data = string.format("T=%.1f", t)
end)
```

### 2. Sum of the fields of an object

```lua
-- @input  data  object
-- @output total number

function on.data(value)
  local s = 0
  for _, v in pairs(value) do
    if type(v) == "number" then s = s + v end
  end
  output.total = s
end
```

## Errors

| Message | When |
|---|---|
| riga N: … (line N) | The script does not start (badly written) or a function fails. It goes out of the **Exception** port. |
| the script took too long · used too much memory · too many timers | A call passed a limit. |
| the block has no output «…» | `output.name` with a name that is not in the `-- @output` lines. |
| input · param can only be read | The script tried to write in `input` or in `param`. |
| pattern too complex · text too long for a pattern | See the limits of patterns. |
| an input of a Lua script cannot be called «start» | `start`, `stop` and `any` are functions of `on` already. |
| The script declares ports the block does not have | The script was changed outside the IDE: open the block in the IDE so it adds the ports. |

The messages of the Lua runner are in Italian, like the engine's.

## See also

- [Script (Logic Script)](./lang.script.en.md), the same block in Logic Script (with the state that goes back after an error)
- [Languages](./index.en.md), the module
- [Scripts and custom blocks](../../ide/scripts.en.md), the editor and the blocks to reuse
- [Tests](../test/tests.en.md), a Script in the place of a real block
