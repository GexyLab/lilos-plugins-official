# Tests

A **test** runs the project, or a part of it, with **test blocks** in place of the real ones, through **scenarios** (steps in time) and a **table of cases** (inputs and expected outputs), and at the end writes a **report**. It tries a program without the real world around it: a controller without an oven, an alarm without sensors, an email sender without sending emails.

Since Logic Studio IDE 2.1.0, with the engine 2.1.0. Since Logic Studio IDE 3.0.0 the whole test system is the **Test** module (`test`), a [plugin](../../ide/plugins.en.md) installed for everybody with the engine: without it the IDE has no tests (an administrator can remove it and install it again from the [Marketplace](../../ide/marketplace.en.md)). It also brings the test blocks: see [Test](./index.en.md) for the list.

## Contents

- [The words](#the-words)
- [Making a test](#making-a-test)
- [The test editor](#the-test-editor)
- [The test version of a schema](#the-test-version-of-a-schema)
  - [Proposed changes and Apply to the schema](#proposed-changes-and-apply-to-the-schema)
- [Isolated test](#isolated-test)
- [Models](#models)
- [Steps](#steps)
- [The table of cases](#the-table-of-cases)
- [Running a test](#running-a-test)
- [The report](#the-report)
- [Configurations, safety and steps](#configurations-safety-and-steps)
  - [Configurations](#configurations)
  - [Safety](#safety)
  - [The cycle](#the-cycle)
  - [Steps: skip, force, repeat, stop here](#steps-skip-force-repeat-stop-here)
- [The test panel](#the-test-panel)
  - [Force](#force)
- [Test windows](#test-windows)
- [From the command line](#from-the-command-line)
- [Test templates](#test-templates)
  - [Saving: rules, placeholders and values](#saving-rules-placeholders-and-values)
  - [Using a test template](#using-a-test-template)
  - [Built-in templates](#built-in-templates)
- [Where the files are](#where-the-files-are)
- [See also](#see-also)

## The words

| Word | What it means |
|---|---|
| Test | A `.lstest` file in the project's `test/` folder. It does not copy the schemas: it keeps only what changes. |
| Test version of a schema | The real schema with the test's changes: replaced blocks, added blocks, added links. |
| "Tests only" block | A block of the Test module. It goes only in the test version of a schema: Test (F5) and Activate refuse it. |
| Model | A schema that exists only in the test: the plant, the world around the program. |
| Scenario | A story in time: Setup, Steps, Cleanup. Each scenario starts the program again from zero. |
| Case | A row of the table of cases: values on the inputs, what the outputs must be. |
| Test time | The time the program sees during the test: at ×100 ten minutes go by in six seconds. |
| Seed | The number the test's random numbers come from: same seed, same numbers. |
| Report | The result of a run: a `.lsrep` file in `test/report/`. |

## Making a test

1. In the **Project** tab, **Tests** group, press **+** (or **File → New test**, or **Run → New test**). The group is there also when the project has no tests yet.
2. Write the name and choose **What it tests**:
   - **The whole project**: every schema runs, as in Test (F5);
   - **Some schemas**: only the ones you choose run;
   - **A part of a schema**: only some blocks run, like a unit test. Open the schema first and select the blocks, then press **Take the blocks selected in the schema**.
3. Leave **Replace at once the real blocks that touch the world** ticked if you want the IDE to do it for you: readings become **Simulated sensors**, calls to the outside **Captures**. You can change them later.
4. Press **Create**: the IDE writes `test/<name>.lstest` and opens it in the **test editor**.

A test also opens with a double click on its file in the File Manager: the IDE looks for the project in the folders above. A `.lstest` outside a project does not open.

## The test editor

The editor has seven parts.

**General.** Name and description; **What it tests**; **Isolated test** (see below); **Seed**; **Speed** of the test time (**Real time (×1)**, **×10**, **×100**, **As fast as possible**, which skips the waits); **Longest time (s)**: the test time after which a scenario stops as failed (3600 by default); **Expected cycle (ms)** (see [The cycle](#the-cycle)).

**Schemas and models.** A list of the test's schemas. **Open the test version** opens the schema in a tab of its own, titled "main · test Heating". **New model** adds a schema that exists only in the test (see [Models](#models)).

**Links between schemas.** Links the test adds from the output of a schema (a **Schema output** block) to the input of another (**Schema input**), for example to close the loop with a model.

**Scenarios.** Each scenario has three phases: **Setup** (before the steps), **Steps** (what the scenario does and checks) and **Cleanup** (always at the end, also after an error). See [Steps](#steps). **Run this scenario** runs only that one.

**Table of cases.** See [The table of cases](#the-table-of-cases).

**Configurations** and **Safety.** On which bench the test runs and how it is made safe: see [Configurations, safety and steps](#configurations-safety-and-steps).

At the bottom, **Reports** lists the saved runs: **Open the report** on each, **Last report** for the newest.

## The test version of a schema

The test version is edited like a schema. A strip at the top says what it holds ("Test version of «main» in the test «Heating» (blocks replaced: 2, added: 3)").

- **Adding.** The palette shows the **Test** category too (only here). Added blocks exist only in the test.
- **Replacing.** Right click on a real block → **Replace in the test**, then choose the test block (Stub, Simulated sensor, Test signal, Capture), a **Script** or **Lua** block (see [Scripts and custom blocks](../../ide/scripts.en.md)), or a custom block of yours that can take its place. The new block keeps the **place**, the **links** and the **ports** of the real one; on the sheet it reads "instead of …". **Back to the real block** puts everything back.
- **Keep real.** A real block that touches the world (writes a file, calls the network, sends a notification…) and that you want to really run in the test: right click → **Keep real**. **No longer keep real** undoes it.
- **Changing the schema.** Since 2.5.0 the test version does everything the real schema does, with normal blocks too: change the settings of a real block, delete it, link or unlink real blocks, make or undo groups. These are **proposed changes**: they stay in the test, and the real schema does not change until you apply them.

### Proposed changes and Apply to the schema

On the sheet a changed real block has an **amber** border, an added normal block a dashed amber border. The strip at the top counts them ("3 changes to the real schema") and has the **Review and apply…** button, which opens the list:

- one row per change: block changed (with the settings before and after), block removed, new block with its links, link added or removed, groups changed;
- **Apply** takes the ticked changes into the real schema, in one step that **Ctrl+Z** in the real schema undoes; the unticked ones stay in the test;
- **Throw away** takes the test back to the real schema for the ticked changes (it asks first);
- replaced blocks and test blocks never go into the real schema, nor do the links that touch them.

A change is **in conflict** when the real schema changed there after you made it in the test (for example a setting changed in the real schema too): it is marked, starts unticked, and applied the test's version wins. A change that cannot be applied (the block is gone, the name is taken) cannot be ticked. The test shows the conflict in **Problems** too.

A report made with changes not applied says so at the top: "Tried with 3 changes not applied to the real schemas", because it does not prove the real project.

If the real schema changes on its own (a replaced block disappears, a schema is removed), the test editor and the report say so: "The real block … replaced in the test is no longer in its schema".

## Isolated test

By default a test is **isolated**: it does not start while a real block that touches the world (network, files, notifications, events, hardware, processes) is neither replaced nor kept real. The **Problems** have a row for each, for example "writeFile in main touches the world (files)"; a click goes to the block. Untick **Isolated test** to start it anyway.

What a block touches is said by its module (its capabilities in the Marketplace). Blocks of old modules, which do not say it, go in the report under "The modules of these blocks do not say what they touch, so the test could not check them".

## Models

A **model** is a schema that exists only in the test: the plant around the program. Make one with **New model**, open it like a schema and put any blocks in it, usually a [Plant](./test.plant.en.md). With **Schema output** and **Schema input** blocks and the test's **Links between schemas**, the model closes the loop: the program drives, the model answers with the measure.

## Steps

Each step has a **When**: **Now**, **After (s)** (test time after the step before) or a condition to wait for, with a longest time. The kinds:

| Step | What it does |
|---|---|
| **Set** | Sends a value to a port: usually a [Test command](./test.command.en.md) or a replaced block. |
| **Ramp** | From one value to another in a number of seconds, one value **Every (s)**. |
| **Wave** | Sine, square, triangle or saw, with amplitude, offset and period. |
| **From a CSV file** | The values of a column of a file in `test/dati/`, with a time column if there is one. |
| **Wait** | Lets seconds of test time go by. |
| **Check** | Checks a **port**, a **probe**, a **console**, a **capture** or a **component** of a window: **=**, **≠**, **<**, **≤**, **>**, **≥**, **between**, **contains**, **matches (regular expression)**, **is of the type**, **arrives**, **does not arrive**, with a tolerance; **Now**, **Within (s)** or **For (s)**. |
| **Use a component** | Like a click or a value on a component of a window. |
| **Fault** | A fault on a Simulated sensor: silent, stuck, one spike, ten times the noise, unreachable; also for a few seconds only. |
| **Note** | A line of text in the report. |
| **Repeat** | Goes back to an earlier step, a number of times. |

The **Port** of a step is chosen from the list of the block's ports: the inputs for Set, Ramp, Wave and From a CSV file (with **automatic**, the usual port of a test block or of a Schema input; other blocks need one chosen), the outputs for Check.

A scenario ends at the end of its steps, unless the program has an [End of test](./test.end.en.md) block: then it waits for a pulse on **passed** or **failed**, up to the longest time.

## The table of cases

For tests of a part of a schema (and not only): each **column** is an **Input (given)** or an **Output (checked)**, written `block.port` (for example `cmp.result`) or `schema/block.port`. Each **row** gives values to the inputs and says what the outputs must be:

| Written in the cell | Means |
|---|---|
| `42`, `"hello"`, `true` | Exactly that value (with the row's **Tolerance**, if it is a number). |
| `1..5` | A number between 1 and 5. |
| `error` (or `errore`) | The block's **Exception** output. |
| `error: text` | An exception with that text in it. |
| `nothing` (or `niente`) | Nothing arrives. |

Each row runs alone, in a program of its own, as fast as possible. At most 500 rows.

## Running a test

- **Run → Run test**, or **Ctrl+F5**. With a test's tab in front it runs that test; if the project has only one, that one; otherwise it asks which. If there is none, it offers to make one.
- **Run test** in the test editor or in the test's menu in the **Project** tab.
- **Run test** (▶) or **F5** with a test's tab or the test version of a schema in front: there the Test (F5) button runs that test.
- **Stop** (or **Ctrl+F5** again) stops the test: the Cleanup of the running scenario still runs (5 seconds at most), and the report says **Stopped**.

If the test has [configurations](#configurations), before starting it asks which one: **Simulated (no configuration)** or one of its own. A configuration with real blocks says which ones it will really use, with the settings changed ("Banco HIL uses for real: Serial port (COM3), Digital output (17)"), and starts only with **Run with the real blocks**. **Run again** uses the configuration of the last time.

Like Test (F5), a test uses what is **in the editors now**, also unsaved. It runs in the engine as a program apart (kind `suite`): it does not touch Test (F5) or the active programs. It stops by itself after 30 minutes of real time (engine setting `suiteMinutes`, see [Limits](../../../../developer/reference/engine/limits.en.md)).

While it runs, the **Tests** tab of the bottom panel shows the scenarios, the steps and the checks with their outcome (**Running**, **Passed**, **Failed**, **Error**, **Skipped**…); the tab's dot takes the colour of the verdict. The status bar says "Test Heating: 01:20". With the test the [test panel](#the-test-panel) opens too, and the project's [test windows](#test-windows); they close when the test ends. In the **Tests** tab, **Test panel** opens it again and **Pause** / **Resume** stop and restart the test's time.

In the other tabs **Test (F5)** does not change: it runs the real schema, and refuses the tests-only blocks with "… is a test block: it goes only in the test version of a schema".

## The report

At each run the IDE saves a report in `test/report/` ("Control 2026-12-15 10.30.00.lsrep"; the last 20 per test stay, the oldest go to the trash) and opens it. The report shows:

- the **verdict** and a summary: when it started, how long it lasted, speed and seed;
- the **warnings**: replaced blocks that are gone, modules that do not say what they touch;
- for each scenario: how much test time in how much real time, the table of **steps** (phase, time, outcome, message, "expected …, got …"), the **checks** (when, values, passes, outcome), a **chart** with the series of the probes, and the console lines;
- the **table of cases** with the outcome of each row;
- the **coverage**: how many blocks of the project ran at least once, and which did not. A click on a block that never ran opens its schema on that block.

When they are there, the report also shows the **configuration** used (and the real blocks), the **cycle** measured (asked, average, longest delay, with a warning when it was not kept), the **safety alarm** that stopped a scenario and the **safe state** applied, the steps done **by hand** (phase "By hand", in italics), the **repeated** steps ("3 tries") and the **forced** outcomes: a forced outcome says "forced" and has a dashed border, and hovering it shows the real outcome.

From the report's tab, in the **Report** group of the bar:

- **Compare with…** picks an earlier report of the same test and shows above the report what changed: for each scenario, check and case the outcome before → now (**Fails now**, **Passes now**, **Changed**, **New**, **Gone**) with expected and got, plus the coverage and the duration before and now. **Hide the comparison** hides it.
- **Export HTML** writes next to the report, in `test/report/`, an HTML page with everything inside (style and charts included, no scripts): it can be read, printed and sent as it is.
- **Data CSV** writes next to the report a CSV file with the values of the series (time in seconds) and a row for each step that checks, each Check block and each case, with expected, got and outcome.

In the lilOS program, after the export **Save on the computer** makes a copy on the computer.

Each scenario has **Run this scenario again**: it runs the test with that scenario only, and saves a new report.

The test time, the seed and the test blocks make the same test give the same report at every run.

## Configurations, safety and steps

### Configurations

The same scenarios can run on different benches: everything simulated on your computer, or with some real blocks wired to a test bench (HIL). In the **Configurations** section of the test editor, **New configuration** adds one (20 at most). For each block the test version replaces, choose:

- **Simulated**: the test block that replaces it runs, as without a configuration;
- **Real**: the project's real block runs. Its settings (numbers, texts, choices, Booleans) appear next to it: those you write count only in this configuration (for example the port `COM3` instead of the project's); the empty ones stay **as in the project**. A block's passwords, code and JSON are not changed here.

Under the name, the line **Really uses: COM3, GPIO 17…** sums up what the configuration really touches: for each real block the settings changed, or its name. You choose the configuration when you run the test; without one, everything stays simulated. The links the test adds to a block that is real again are dropped, and the block does not count as "touching the world" for an isolated test.

### Safety

A configuration with real blocks **must** have at least one **safety alarm** and the **safe state**: otherwise the test does not start, and the **Safety** section says so in yellow.

- An **alarm** watches a source as a Check does (port, probe, capture, console, component), with a comparison and a tolerance. When it is true (at once, or for the seconds in **For (s)**) the scenario stops as **Failed**, the report says which alarm and when, and the safe state is sent. 20 alarms at most.
- The **safe state** is a list of values to send to an input of a block (for example 0 to the pump's relay). 100 values at most.

The engine sends the safe state when an alarm trips, at the end of every scenario (after the Cleanup), on **Stop**, when the test fails with an error, when the IDE closes and when the engine stops. The report says whether it was applied.

### The cycle

**Expected cycle (ms)**, in General, is the cycle the bench needs (0: not measured, 60000 at most). The engine is not real-time: it measures the **average cycle** and the **longest delay**, and the report warns when the cycle was not held. It is held when the average cycle is at most 1.1 times the expected one and the longest delay is not more than the expected cycle. It is measured only at speed **×1** and not while the test is paused.

### Steps: skip, force, repeat, stop here

A step's menu (right click on the step, or **⋯**) changes how it runs:

| Item | What it does |
|---|---|
| **Normal** | The step runs and has its own outcome. |
| **Skip** | The step does not run; the report says **Skipped**. |
| **Force passed** / **Force failed** | The step runs, but its outcome is the one chosen. The report marks it as **forced** and keeps the real outcome. |
| **Repeat N times…** | The step runs N times (1000 at most): it fails if one time fails. |
| **Repeat until it passes…** | The step runs again until it passes, N times at most. The report says how many tries. |
| **Run once** | Removes the repetition. |
| **Stop here** | The test pauses before the step. From there **Step** runs one step and pauses again, **Resume** goes on. |

The step shows labels for its state (**skipped**, **forced passed**, **×3**, **until it passes (max 10)**) and its number turns red when the test stops there.

## The test panel

The **Test panel** is a window that opens by itself with **Run test** and drives the test by hand, as on a test bench. Everything you do from here goes into the report as a step **by hand** ("by hand: DHT sensor = 84.2 at 00:18:12").

- **Pause** / **Resume** stop the test's time (the blocks get no more times, the steps wait). There is **one pause**, shared with the [Debugger](../debugger/index.en.md): **Pause** in the Panel shows in the Debugger (**F6**) and the other way round; the Debugger's **Step** is one event, the Panel's one step of the test. The values the Trigger's rules send to the program go into the report as **debugger** steps. **Step** runs the next step and pauses again. **×1**, **×10**, **×100** and **Max** change the speed while it runs, with no jump in time. **Stop** stops the test.
- Below, the **test's time** in the scenario, the scenario's name and the step: "step 3 of 6 · next: Wait". When the test stops on a step with **Stop here** it says so.
- **Simulated sources**: for each [Simulated sensor](./test.sensor.en.md) the **true value** (with the slider or written) and the **fault** (stuck, silent, a spike, noise, unreachable); for each [Test command](./test.command.en.md) a value; for each [Capture](./test.capture.en.md) the **answer** (a value or `{ "output": value }`), **No network** (from now on it fails with "Network unreachable") and **Answers after (s)**; for each [Stand-in](./test.stub.en.md) the values of its outputs.
- **Probes and captures**: the value of each [Probe](./test.probe.en.md) and the calls of each Capture, as they come.
- **Forced links**: see below. When a [safety alarm](#safety) goes off the panel says so in red.

### Force

**Force** puts a value on a link in place of what its block sends, until you **release** it: to try what happens if a sensor says 200 without touching the sensor. You force:

- from the panel, with **Force a link…** (choose the link and write the value);
- from the right click on a link of a schema, while the test runs: **Force a value on this link…**;
- from the right click on a Probe, or from **Force** next to the probe in the panel: it forces the link that reaches the probe.

The forced value goes at once and at each new value of the block. Force exists only in tests, holds for the running scenario, and the report marks it as a step by hand ("Forza main › sensor.value → control.t = 200", then "Libera …").

## Test windows

A **test window** is drawn like the project's windows, but it lives in `test/ui/` and opens **only while a test runs**: a board with the bench's commands and readings. You make one from the menu of the **Tests** group in the Project tab, with **New test window** (its name must differ from every window of the project), and open it with a double click in the window editor.

Its components link like those of the project's windows, with a [UI component](../core/core.component.en.md) object in a schema: here the object goes in the **test version** of the schema, where it links to the test blocks and probes. In the test versions, the object's list of windows has the test windows too. Test (F5), Activate and **Make app…** do not see them.

## From the command line

The `logic test` command of the [command-line Terminal](../../../../developer/reference/engine/programs.en.md) runs the tests without the IDE, for example every night or in a continuous integration system:

```
lilos logic test Projects/Heating/Heating.lsproj
lilos logic test --test Control --config "Banco HIL" --junit results.xml Projects/Heating/Heating.lsproj
lilos logic test Projects/Heating/test/Control.lstest
```

- With a project (`.lsproj`) it runs every test of its `test/` folder, or the one `--test NAME` names; with a test (`.lstest`) only that one.
- `--scenario S` runs only scenario S (id or name), `--config C` uses configuration C (id or name; without it, everything is simulated).
- It writes the verdict of each scenario and of the test (the steps and checks that do not pass, on the error output) and saves the report in `test/report/` like the IDE (`--no-report`: it does not). `--report FILE` also writes it to FILE, `--junit FILE` writes it as **JUnit XML**, the format continuous integration systems read. `--report`, `--junit`, `--scenario` and `--config` are for one test only. `-q` writes only the verdicts.
- The **exit code** is 0 when every test passed, 1 otherwise (failed, error, stopped, empty), 2 for a wrong use.
- It uses the projects as they are saved, the data of `test/dati/` and the test windows.

To run it every night, put it in the computer's scheduler (cron, Windows Task Scheduler) with the `lilos` command of the terminal-cli module and a saved session or the `LILOS_USER` and `LILOS_PASSWORD` variables. The lilOS **Scheduler** app does not run the commands of kernel modules like `logic` yet (its "Terminal command" uses the shell of the lilOS Terminal).

## Test templates

A test, a scenario or a table of cases can be saved as a **template** (see [Templates](../../ide/templates.en.md)) and used again in another test, also of another project.

| What | Where it is saved | Where it is used |
|---|---|---|
| Whole **test** | **Test** tab → **Template** group → **Save as template…**, or right click on the test in the **Project** list | **New test** → **Start from** |
| **Scenario** | In the test editor, the **Save as template…** button beside the scenario's name | In the test editor, the button with the template icon beside the scenarios' tabs |
| **Table of cases** | In the table of cases, **Save as template…** (when there are columns) | In the table of cases, **From a template…** |

### Saving: rules, placeholders and values

A test talks about the blocks of its project, which another project does not have. So, when it saves, Logic Studio makes it general and shows this in the save window, where you can change it:

- **Replacements → rules.** The replacements become **rules per block type**: «every *Read a file* becomes a *Capture*», «every *Sensor* stays real». Every rule can be removed or changed: **Stays real**, or the test block that takes the place. If blocks of the same type are replaced in different ways, the rule takes the first one and a warning says so.
- **Placeholders.** The blocks the steps and the case columns point to become **placeholders** (`{sensor}`), with a name you can change. A **port** placeholder chooses the port too (for example the output to watch).
- **Values.** The numbers and texts of the steps (values, durations, amplitudes, waits) stay **fixed**, or, when you give them a name, become **value** placeholders to choose when the template is used.

The template keeps the scenarios, the table of cases and the settings (description, isolated test, seed, speed, maximum time, what it tests). It does not keep the blocks added in the test versions, the models and the links between schemas: a warning says so. If a step checks a **probe**, add a probe with the same name in the project where you use the template.

### Using a test template

- **New test** → **Start from** → a test template: the **rules** are applied to the blocks of what the test tests (after **Replace at once the real blocks that touch the world**, the rules win), then Logic Studio asks for the **placeholders**: for each block the list offers the blocks of the right type (or all of them, if there are none), for each port the ports of that block, for each value the saved value.
- A **scenario** or a **table of cases** is added to the open test, asking for its placeholders in the same way. The case columns the test already has are not repeated.

The test you get is a test like any other: you change it in the editor.

### Built-in templates

Four templates are always there, in **Start from** and in **From a template…** (not in **My templates**). They have only placeholders: they work in every project.

| Template | Kind | What it does |
|---|---|---|
| **Noisy sensor** | Test, ×10 | Two scenarios, **Noise** and **Spike**, on a **Simulated sensor**: the sensor is the chosen value, then the fault lasts the chosen seconds and the chosen output must stay as expected all that time. |
| **Network that drops and comes back** | Scenario | The simulated sensor standing for a value read from the network goes **offline** for the chosen seconds; when it is back, the chosen output must change within the chosen seconds. |
| **Table of cases** | Table of cases | One input, one output and three cases (0, 1, 10) with the outputs to fill in. |
| **Accelerated day** | Test, ×100 | A whole day (24 hours, a wave between day and night around the chosen mean, plus or minus the swing) in a quarter of an hour: at the end the chosen output must be as expected. |

## Where the files are

```
Heating/
├── Heating.lsproj
├── schemi/ …
└── test/
    ├── Control.lstest
    ├── Alarms.lstest
    ├── dati/
    │   └── day.csv             read by the "From a CSV file" steps (.csv, .tsv, .txt; 4 MB at most in all)
    ├── ui/
    │   └── Bench.lsui          a test window: it opens only while a test runs
    └── report/
        └── Control 2026-12-15 10.30.00.lsrep
```

The `test/` folder never goes into what runs: Test (F5), Activate and **Make app…** ignore it. The formats are in [File formats](../../ide/formats.en.md).

## See also

- [Test](./index.en.md), the test blocks
- [Test and active programs](../../ide/run.en.md)
- [File formats](../../ide/formats.en.md)
