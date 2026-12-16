# Debugger

`debugger` · needs the Logic Studio engine 3.1.0 or later ([logicstudio-engine](../../../../developer/reference/engine/index.en.md))

The Logic Studio **debugger**: it **watches** blocks while the program runs (their data, events and actions, who they come from and who they go to), **pauses** the program and lets it go on **one event at a time**, stops the program at **breakpoints** and lets the rules of the **Trigger** act on any event. You use it in **Test** (the test run of the IDE) and in **tests**, never in active programs.

## Contents

- [How to install it](#how-to-install-it)
- [Only in a test run and in tests](#only-in-a-test-run-and-in-tests)
- [Watching blocks](#watching-blocks)
- [The Debugger panel](#the-debugger-panel)
  - [Events](#events)
  - [State](#state)
  - [Breakpoints](#breakpoints)
  - [Trigger](#trigger)
- [Pause and Step](#pause-and-step)
- [Breakpoints](#breakpoints-1)
  - [Where to set them](#where-to-set-them)
  - [The sign on ports](#the-sign-on-ports)
  - [The condition](#the-condition)
  - [How often](#how-often)
  - [Exceptions](#exceptions)
- [The Trigger](#the-trigger)
  - [Protections](#protections)
- [In tests](#in-tests)
- [When the run ends](#when-the-run-ends)
- [Where it is kept](#where-it-is-kept)
- [Keys](#keys)
- [See also](#see-also)

## How to install it

The debugger **comes installed for everyone**: the engine carries it and installs it once. An administrator can remove it from the **Marketplace**; it is not put back after that. If the engine is missing, or older than 3.1.0, the Marketplace says so.

As soon as it is installed, the **Debug** tab of the Ribbon, the **Debugger** panel and the entries in the blocks' menus appear. When you remove it, all of it goes away.

## Only in a test run and in tests

The debugger works only with programs the **IDE** starts and watches: the **Test** run and the **tests** (**Run test**). It never works with an **active** program, an app or the command line: **Activate** never reads its settings.

## Watching blocks

A **watched** block sends its events to the **Debugger** panel. To watch:

- **right click on a block → Watch in the Debugger** (again: **Stop watching in the Debugger**);
- the **Debug** tab of the Ribbon, **Blocks** group: **Watch** the selected blocks, **Stop watching** (nothing selected: all), **Watch the whole schema**;
- **right click on a group → Watch the group in the Debugger**: it watches all its blocks;
- **right click on the sheet → Watch the whole schema**.

Watching the **whole schema** asks you to confirm: a very busy program sends many events, and the panel shows at most **2,000 a second** (breakpoints and rules still see all of them). You can watch at most **500 blocks**.

A watched block has an **orange outline** in the schema. In the **Events** tab the watched blocks are **chips** at the top of the panel: a click on the name filters the events of that block (again: all), the **×** stops watching it.

What you watch is kept in the project (see [Where it is kept](#where-it-is-kept)). You can change it while the program runs: the new list reaches the program at once.

## The Debugger panel

The **Debugger** panel is at the bottom, beside the other tabs (open it with **Debugger panel** in the Ribbon, or by watching a block). At the top it has four tabs and the buttons **Pause** / **Continue**, **Step**, **Clear** and **Export**. A dot on the tab says the debugger watches something; it turns yellow when the program is paused. The block that stopped the program has a yellow glow in the schema. The status bar says "Debugger: 3 blocks · 120 events".

### Events

A table with a row for each event, from the oldest to the newest:

| Column | What it says |
|---|---|
| **Time** | The program's time (mm:ss.mmm) since it started; paused time does not count |
| **Event** | What happened: **in** (a value reached an input), **out** (a value left an output), **start** and **end** of a run, **exception**, **UI action** (the user acts on a component), **to the UI** (a value for a component), **trigger** (a rule fired), **program** (pause, resume, step) |
| **Block** | The block |
| **Port** | The input or output (for **start**: the input that started it) |
| **Value** | The value; for **end**, how long the run took (and **failed** if it ended in error) |
| **From** | Where it comes from: a block and its port, **the IDE**, a **start value**, a component of a window |
| **To** | Where it goes: the linked blocks and ports, **the end of the program (Exit)**, or **—** when nothing is linked |

Above the table:

- the **Event type** filter (values in, values out, run starts and ends, exceptions, UI events, rules fired, the program);
- the **Filter…** field: it searches the block, the port, the value, the rule's name, From and To;
- the chips of the watched blocks.

A **click on a row** selects the block in the schema and shows the **whole value** beside the table (an object as a JSON tree; **×** closes it). The panel keeps the last **10,000 events** (older ones are dropped and the panel says so) and draws at most 600, the newest that pass the filters. A long value is cut at **2 KB**, with **[...]** at the end, as in the consoles. An event caused by a breakpoint has a **●**.

**Clear** empties the table. **Export** saves the events as **JSON** (`lilos-lsdebug-events/1`) or **CSV** (for a spreadsheet) in the project's `debug/` folder (for a schema alone, beside the schema); the IDE says where it put them, and the desktop program also offers **Save to the computer**.

### State

A card for each watched block, refreshed every second while the program runs (and with **Refresh**):

- the **Inputs** and **Outputs**: their latest values;
- the **Settings changed by the inputs** (`$`): the ones the links changed from the saved ones;
- the active **timers** and the **values waiting** in the block's queue;
- the **counts**: events, runs, **average** time and **slowest** run;
- whether the block is in error, or runs in a group's **thread**.

The block's **memory** (**read only**) shows **only while the program is paused**. When the program is paused at a breakpoint, the event that stopped it is on top, with its value and where it comes from.

### Breakpoints

The list of breakpoints: each is switched on and off with its box, changed with the pencil and removed with the bin; a click on the name goes to the block. On top: **Pause at every unhandled exception**, **Switch all off** / **Switch all on**, **New breakpoint**.

### Trigger

The list of rules, with how many times each fired in this run. See [The Trigger](#the-trigger).

## Pause and Step

- **Pause** (**F6**): pauses the program. While the program is paused the button becomes **Continue** (**F6** again). The buttons are in the panel and in the **Debug** tab of the Ribbon, **Run** group.
- **Step** (**F7**), only while paused: lets **the next event** happen (a value taken by a block, or a timer) and pauses again.

The status bar says **Paused** (or **Paused at a breakpoint**) with the time.

**What a pause stops.** The whole program: no block takes a value or runs, timers and loops wait, groups that run in a **thread** of their own stop too, and **the program's time stands still**. Values sent meanwhile wait in the blocks' queues. Time spent paused **does not count** in the 5 minutes of a test run (nor in a test's longest time).

A paused program that **nobody watches** (for example you closed the IDE) **stops by itself after 15 seconds**: nobody could make it go on.

## Breakpoints

A breakpoint pauses the program when something happens. When the program is paused, the panel shows the event that stopped it.

### Where to set them

- **Right click on a block → Breakpoint**, with a submenu:
  - **When a value reaches…**: one of its inputs;
  - **When a value leaves…**: one of its outputs;
  - **The block starts a run**, **The block ends a run**, **The block throws an exception**;
  - on a **UI component object**: also **The user acts on the component** and **A value reaches the component**;
  - **Breakpoint with a condition…**: opens the full form.
  An entry with a **●** in front is already there: choose it again to remove it.
- **F9** on a **selected link**: a breakpoint on the **input** it reaches. On **one selected block**: opens the same submenu.
- The **Breakpoints** tab of the panel, **New breakpoint**; or **Breakpoint** in the **Debug** tab of the Ribbon.

### The sign on ports

A breakpoint on an input or an output shows a **red sign** beside the port:

| Sign | Meaning |
|---|---|
| **Full dot** | Pauses every time |
| **Ring** | Has a condition, or fires only now and then |
| **Diamond** | Only marks: does not pause |
| **Faded** | Off |

A click on the sign opens a small menu: **Change** (the form), **Switch off** / **Switch on**, **Remove**. Breakpoints on a block's start, end and exception show as a red dot at the block's corner.

### The condition

In the form, **If**:

| Condition | When it fires |
|---|---|
| **always** | Every time it happens |
| **the value…** | The value is **=** (equal), **≠** (different), **<**, **≤**, **>**, **≥** than what you write, **contains** what you write (a text, an element of a list, a key of an object), **empty**, or **changes** (differs from the value before) |
| **Logic Script expression** | An expression that gives true or false, with `value` (the value), `count` (how many times it happened), `block`, `port` and `previous` (the value before). For example `value > 30 and count > 3` |

What you write as a value is JSON if it reads as JSON (a number, `true`, `"text"`, `[1, 2]`), otherwise a text. An expression that does not work gives an error in **Problems**.

### How often

**Fires**: **every time**, **only the first time**, or **once every N** times the condition holds.

**Do not pause: only mark the event in the panel**: the program goes on and the event stays in the table, with the ●.

### Exceptions

**Pause at every unhandled exception** (**Breakpoints** tab, or the **Debug** tab of the Ribbon) pauses the program every time an exception leaves a block and **no link** takes it.

## The Trigger

A **rule** of the Trigger does something when something happens, **without stopping the program** (unless you ask). You make one with **New rule** (**Trigger** tab, the **Debug** tab of the Ribbon, or **New rule on this block…** in a block's menu) and it has a name, **When**, **If** and **Then**.

**When**: the same events as breakpoints, plus three about the program: **The program starts**, **The program ends**, **The program pauses**. **If** and **Fires** are as for breakpoints.

**Then**: up to **5 actions**, one after the other:

| Action | What it does |
|---|---|
| **Write in a console** | A line in a console (**Main** or another), normal, information, warning or error |
| **Show a message box** | A message window in the IDE, one at a time |
| **Pause** | Pauses the program |
| **Stop the program** | Stops the test run or the test |
| **Send a value to an input** | A value (as you would write it in the form: JSON or text) to a block's input |
| **Send a pulse to an input** | A pulse to an input |
| **Act on a component** | A value to a port of a component of a window |

In the texts (of the console and the message box) you can write **placeholders**, which become the event's values:

| Placeholder | Value |
|---|---|
| `{value}` · `{valore}` | The value |
| `{block}` · `{blocco}` | The block |
| `{port}` · `{porta}` | The port |
| `{from}` · `{da}` | Where it comes from |
| `{to}` · `{per}` | Where it goes |
| `{time}` · `{tempo}` | The program's time (mm:ss.mmm) |
| `{count}` · `{conteggio}` | How many times the rule fired |

For example: `Peak {value} at {time}`.

If a rule has a **message box** together with **Pause**, the window has the buttons **Stop** and **Continue**.

### Protections

A rule can make itself fire (a value to an input that makes it fire again). So the debugger **switches a rule off** that fires **more than 100 times a second**, or **10 times in a row less than 5 milliseconds** apart. It says so in **Problems** ("The rule … was switched off") and the rule stays off until the end of that run.

Rules run **in the engine, beside the program**: they fire even if the IDE is slow, and they do not miss events.

## In tests

In tests the debugger works as in a test run, with **one pause**: the **Test panel** and the debugger pause the same program, so **Pause** in one shows in the other. The debugger's **Step** is one event; the Test panel's **Step** is one step of the test.

Values sent by the Trigger's rules go into the test's **report** as **debugger** steps, so the report also says what the debugger did.

## When the run ends

When the program ends, the events stay in the panel (you can still filter and export them) and the values stay on the schemas in **Stopped**. **Reset** (F5) takes everything away, **the Debugger's events included**. See [Test and active programs](../../ide/run.en.md).

## Where it is kept

What you watch, the breakpoints, **Pause at every unhandled exception** and the rules are in a file of the project:

- in a project: `debug/debug.lsdebug`;
- for a schema alone: `<schema>.lsdebug`, beside the schema.

The format is `lilos-lsdebug/1` (JSON). **Activate** and apps never read it: an active program starts without the debugger. If the file cannot be read, the debugger starts empty and says so in **Problems**. Opening a `.lsdebug` file opens the **Breakpoints** tab of the panel.

## Keys

| Keys | What they do |
|---|---|
| **F6** | **Pause** / **Continue** |
| **F7** | **Step** (while paused) |
| **F9** | **Breakpoint** on the selected link or block |

They are changed like all the buttons' keys: see [Keyboard shortcuts](../../ide/shortcuts.en.md).

## See also

- [Test and active programs](../../ide/run.en.md)
- [Tests](../test/tests.en.md)
- [How a block works](../../ide/blocks.en.md)
- [Plugins](../../ide/plugins.en.md), for whoever writes a plugin
