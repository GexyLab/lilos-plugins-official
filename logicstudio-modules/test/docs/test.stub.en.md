# Stand-in

`test.stub` · Test · [Test](./index.en.md) · version 1

Takes the place of a real block in a test and **answers with values you decide**, without doing what the real block would do (read a file, call a server, ask a device…). It keeps the real block's place, links and ports: the rest of the program does not notice the difference.

Like every block in the module it is **for tests only**: it goes only in the test version of a schema (a test, a `.lstest` file in the project's `test/` folder), never in a real schema. The engine refuses it in Run and in active programs with "Il blocco … si usa solo nei test".

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. A file that is not there](#1-a-file-that-is-not-there)
  - [2. An answer that changes during the test](#2-an-answer-that-changes-during-the-test)
  - [3. A slow server](#3-a-slow-server)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **set** (`set`) | any | Changes the values the stand-in gives. An object `{ "output": value }` with names of the real block's outputs changes all of them; any other value goes to the output chosen in the Settings (or to the real block's first one). Then it sends the values. |
| **the real block's ports** | as the real block | When the stand-in takes the place of a block, it also has its inputs. A value on one of them makes it answer (if **Answers every value that arrives** is on). |

## Outputs

| Port | Type | Description |
|---|---|---|
| **the real block's outputs** | as the real block | Each output of the real block gets the value you gave it. With no real block there are no outputs: replace a block with **Replace in the test**. |
| **Exception** (`error`) | object | Not used by this block. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **What it answers** (`values`) | JSON object `{ "output": value }` | `{}` | The values for each output. It can also be written as lines `output = value`. |
| **Output for a single value** (`port`) | text | empty (the first) | The output that gets a value arriving on **set** that is not an object of outputs. |
| **Sends its values at the start** (`atStart`) | Boolean | yes | Sends the values as soon as the test starts. |
| **Answers every value that arrives** (`reply`) | Boolean | yes | When a value arrives on an input of the real block, it sends the values. |
| **Answers after (seconds)** (`delay`) | 0 to 3600 | 0 | Waits this long (test time) before answering. |

## How it works

- You use it in a **test version** of a schema: in the real block's menu choose **Replace in the test** and then **Stand-in**. The block keeps place, links and added ports (`b.real`); **Back to the real block** puts it back as it was.
- At the start the stand-in sends the values of the Settings (if **Sends its values at the start** is on). Then it answers every value that arrives on an input of the real block, with the same values, at once or after the chosen time.
- A value on **set** changes the values for the next answers and sends them at once. This is how a test's **Set** step changes what "the world says" during the test.
- Time is **the test's** (speed 1, 10, 100 or Max): a delay of 5 seconds lasts 5 seconds of test time.
- The values are the ones you write: nothing is random.

## Examples

### 1. A file that is not there

A block that reads a configuration file, replaced with a fixed answer: `{ "text": "threshold=30" }`. The rest of the program works as if the file were there.

```
[Stand-in for "Read file"] text ──▶ text [Extract value] ──▶ …
```

### 2. An answer that changes during the test

A test step sends a value on **set**: first `{ "state": "ok" }`, after ten seconds `{ "state": "alarm" }`. The program sees the state change.

```
[Test command] value ──▶ set [Stand-in] state ──▶ state [Program]
```

### 3. A slow server

**Answers after (seconds)** at 3 and a value `{ "code": 200 }`: the program gets the answer after 3 seconds of test time, and a timeout in the program can really be tried.

## Errors

| Message | When |
|---|---|
| Il blocco … si usa solo nei test ("The block … is used only in tests") | The block is in a real schema, in Run or in an active program. |

## See also

- [Capture](./test.capture.en.md), which replaces a block and counts the calls
- [Simulated sensor](./test.sensor.en.md), for a sensor with noise and faults
- [Test signal](./test.signal.en.md), for a signal that changes over time
- [Test command](./test.command.en.md), to send values into the program
- [Test](./index.en.md), all the blocks of the module
- [How a block works](../../ide/blocks.en.md)
