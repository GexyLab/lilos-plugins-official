# Capture

`test.capture` · Test · [Test](./index.en.md) · version 1

Takes the place of a real block that **does something outside the program** (sends an email, writes a file, drives an output, calls a service) and, instead of doing it, **records the call**: how many times it was called and with which value. The test can then check "one email was sent" or "the last value was 42". If you want, it answers like the real block (or with an error), so that the program goes on.

Like every block in the module it is **for tests only**: it goes only in the test version of a schema, never in a real schema. The engine refuses it in Run and in active programs with "Il blocco … si usa solo nei test".

## Contents

- [Inputs](#inputs)
- [Outputs](#outputs)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Examples](#examples)
  - [1. Only one email](#1-only-one-email)
  - [2. The service answers with an error](#2-the-service-answers-with-an-error)
  - [3. An answer after a while](#3-an-answer-after-a-while)
- [Errors](#errors)
- [See also](#see-also)

## Inputs

| Port | Type | Description |
|---|---|---|
| **the real block's ports** | as the real block | A value on one of these inputs is a **call**: it is counted, recorded and the block answers. |
| **answer** (`reply`) | any | Changes what it answers. An object `{ "output": value }` changes several outputs; other values go to the real block's first output. Hidden by default. |
| **fails with** (`testFail`) | text | From now on the block fails with this message, as with **Fails with**; an empty text makes it answer again. The [test panel](./tests.en.md) uses it with **No network**. Hidden by default (from module 2.2.0). |
| **answers after (s)** (`testDelay`) | number | From now on the block answers after these seconds (0 to 3600), instead of **Answers after**. Hidden by default (from module 2.2.0). |

## Outputs

| Port | Type | Description |
|---|---|---|
| **calls** (`count`) | number | How many calls there have been so far. |
| **last value** (`last`) | any | The value of the last call. |
| **the real block's outputs** | as the real block | The answer, with the values of the Settings. |
| **Exception** (`error`) | object | If **Fails with** has a text: the block answers with this error instead of the values. |

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| **What it answers** (`values`) | JSON object `{ "output": value }` | `{}` | The values the block sends on the real block's outputs after a call. It can also be written as lines `output = value`. |
| **Fails with** (`fail`) | text | empty (does not fail) | A message: the block answers with an error (from the **Exception** port) instead of giving the values. |
| **Answers after (seconds)** (`delay`) | 0 to 3600 | 0 | Waits this long (test time) before answering. |

## How it works

- You use it in a **test version** of a schema: in the real block's menu choose **Replace in the test** and then **Capture**. The block keeps the real block's place, links and ports; **Back to the real block** puts it back as it was.
- At each call the block counts, keeps the value and tells the test, which records it in the report. A **Check** step of the test can read it as the **capture** source (the value, or with the **count** measure the number of calls).
- Then it answers: with an error if **Fails with** has a text, otherwise with the values of the Settings (at once or after the chosen time).
- The real block **does not run**: nothing leaves the program.

## Examples

### 1. Only one email

The "Send email" block is replaced with a Capture. A check step of the test controls that **calls** is 1 after the program saw the alarm.

```
[Alarm] ──▶ [Capture of "Send email"] calls ──▶ value [Probe]
```

### 2. The service answers with an error

**Fails with**: `Service unavailable`. The block sends the error out of the **Exception** port: you try the program's error-handling branch.

### 3. An answer after a while

Values `{ "code": 200 }`, **Answers after** 2 seconds: the program gets the answer after 2 seconds of test time.

## Errors

| Message | When |
|---|---|
| (the text of **Fails with**) | Comes out of the **Exception** port at every call, if the field has a text. |
| Il blocco … si usa solo nei test | The block is in a real schema, in Run or in an active program. |

## See also

- [Stand-in](./test.stub.en.md), for answers without counting
- [Probe](./test.probe.en.md), to record a value in the report
- [Check](./test.check.en.md), to check the values that pass in the program
- [Test](./index.en.md), all the blocks of the module
- [How a block works](../../ide/blocks.en.md)
