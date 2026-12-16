# Languages

`languages` · needs the Logic Studio engine 2.3.0 or later ([logicstudio-engine](../../../../developer/reference/engine/index.en.md))

The **Script** blocks: a complicated behaviour (a device that answers commands, a protocol, a state machine, a calculation with many steps) written in a few lines instead of with many blocks. There are two blocks, one per language:

| Block | Language |
|---|---|
| [Script (Logic Script)](./lang.script.en.md) | **Logic Script**, the small language of Logic Studio: made only for blocks, with an interpreter of its own |
| [Script (Lua)](./lang.lua.en.md) | **Lua 5.4**, shut in: without files, system and loading of other code |

For how a script is written and changed in the IDE (the editor, the ports that appear by themselves, custom blocks), see the IDE guide [Scripts and custom blocks](../../ide/scripts.en.md).

## Contents

- [How to install it](#how-to-install-it)
- [What a script can do](#what-a-script-can-do)
- [The ports come from the script](#the-ports-come-from-the-script)
- [In tests](#in-tests)
- [Credits](#credits)

## How to install it

The module does not come with the IDE. Install it from the Logic Studio **Marketplace**: it is called `languages` («Languages»). If the engine is missing, or older than 2.3.0, the Marketplace says so. After the installation the two blocks appear in the IDE's **Blocks** tab, in the category **Code**.

## What a script can do

A script **works on data and talks only to the ports of its block**: it reads the values that reach the inputs, calculates, keeps a state between one value and the next, sends values from the outputs, waits (after a while, every so often) and writes in the console. It **cannot** read or write files, use the network, start programs, touch other blocks or the system. That is why the module asks for no capability, and in an isolated test the Script blocks do not have to be replaced: they do not touch the world.

A script runs within **limits** (time, steps, memory, timers): a wrong script, for example with a loop that never ends, is stopped with an exception and the other blocks go on. The limits of each language are on the page of its block.

## The ports come from the script

The Script blocks have no fixed ports: the **script declares them**. In Logic Script with the lines `input`, `output` and `param`; in Lua with the comment lines `-- @input`, `-- @output` and `-- @param`. The IDE reads them while you type and gives the block those ports and those settings. A `param` becomes a setting of the block: you change it from the properties panel, without touching the script.

## In tests

In the test version of a schema a Script block can **take the place of a real block** (right click → **Replace in the test** → **Script**): it takes the real block's ports and starts with a skeleton already written. So a device is simulated with a real behaviour (it answers commands, sends data every second) instead of with fixed values. The time is the **test's** and the random numbers come from the test's **seed**: the same test gives the same values. See the IDE guide [Tests](../test/tests.en.md).

## Credits

The block Script (Lua) uses [wasmoon](https://github.com/ceifa/wasmoon) (MIT license, © 2023 Gabriel Francisco), which brings Lua 5.4 with it (MIT license, © 1994–2024 Lua.org, PUC-Rio).
