# Plugins in the engine

`logicstudio-engine` · [Logic Studio Engine](./index.en.md) · for people who write code · since engine 3.0.0 (D116)

A **plugin** is a Logic Studio module with `"kind": "plugin"` in its `lsmodule.json`. Besides blocks it may add code to the IDE (see [Plugins](../../../user/reference/ide/plugins.en.md)) and, here, to the engine: to the kernel (`server.js`), to the users' programs (`worker.js`) and to the command line (`cli.js`). Its code runs with the same isolation and the same permissions as the engine's own: install only plugins you trust.

The **test system** is a plugin, the module **Test** (`test`): its `server.js` adds the kind of program `suite`, its `worker.js` the runner of the tests, its `cli.js` the command `lilos logic test`.

| Field of `lsmodule.json` | Where it runs | What it exports |
|---|---|---|
| `ide` | in the IDE, in the browser | see [Plugins](../../../user/reference/ide/plugins.en.md) |
| `server` | in the kernel, once | `export default { init(ctx), stop() }`, as a library's `server.js`; a plugin's ctx also has `hooks`, `filters`, `programs` |
| `worker` | in each user's worker | `runners({ Program, Clock, seeded })` → `{ kind: Runner }` |
| `worker` (also) | in each user's worker | `debuggers({ Program, Clock, seeded })` → `{ create(ctx) → session }`: a debugger, see [The debugger](#the-debugger) |
| `cli` | in the process of `lilos logic` | `default (given) → { name, usage, summary, help, run(ctx, args) }` |

A plugin installed **for me** sees only the operations of its user, and its kinds of program are that user's only. One installed **for everybody** sees everybody's. When the same plugin is there both ways, a user's operations go only through the copy that user sees in the Marketplace (the newer version; at the same version the one for me), so its hooks, filters and kinds of program count once (engine 3.0.1).

The engine carries the modules Test and Debugger in `seed/` and installs them for everybody at their first start; an administrator can remove them and they are not put back.

## Contents

- [Hooks and filters](#hooks-and-filters)
- [Kinds of program](#kinds-of-program)
- [The debugger](#the-debugger)
- [Command line](#command-line)
- [Routes](#routes)
- [Settings](#settings)
- [Linked pages](#linked-pages)

## Hooks and filters

The `ctx` of a plugin's `server.js` has:

- `ctx.hooks.on(name, { stage, position }, fn)` → `off()`. `stage: 'before'`: `fn(data, ctx)` may return the data changed, or `{ stop: 'why' }`; an error, or more than 10 seconds, stops the operation too, with the plugin named. `stage: 'after'` (default): it only looks; the after handlers run in the reverse order; an error is logged.
- `ctx.hooks.run(name, data, ctx)`, `ctx.hooks.after(name, data, ctx)`: its own hooks only (`<plugin>:<name>`).
- `ctx.filters.add(name, fn, { position })` → `off()`. `fn(value, ctx)` returns the value, synchronous; one that throws is skipped and logged.
- `ctx.filters.apply(name, value, ctx)`: its own filters only.

The second argument of a handler is `{ ...context, pipe: { prev, next, position, total } }`: `prev` and `next` are the plugins before and after it in the chain. Order: `position: 'first'` before `'last'`; then the plugins a plugin depends on (`dependencies`) before it; then in the order they were added. A plugin joins the names of Logic Studio, its own, and those other plugins declare in `contributes.events` and `contributes.filters`.

| Hook | Data | context | Before may |
|---|---|---|---|
| `program.start` | before: `{ kind, name, documents }`; after: `{ id, kind, name }` | `{ user }` | change `documents`, stop the start |
| `program.stop` | `{ id, kind, name, status, reason }` | `{ user }` | (after only) |
| `program.result` | `{ id, kind, name, report }` (a run with a report) or `{ id, kind, name, value }` | `{ user }` | (after only) |
| `module.change` | `{ name, version, scope, kind, change: 'loaded' \| 'updated' \| 'removed' }` | `{ user }` (`null` for everybody) | (after only) |

| Filter | Value | context |
|---|---|---|
| `spec.build` | the documents of a start, before the program is built | `{ kind, name, user }` |
| `spec.block` | `{ allowed, substitution }`: whether a block may be in this program, and whether it takes the place of another | `{ kind, user, schema, block: { id, type, label }, def }` |

## Kinds of program

Besides the four of Logic Studio (`test`, `active`, `app`, `cli`), a plugin adds its own in `server.js`:

```js
export default {
  init(ctx) {
    ctx.programs.registerKind('suite', {
      quota: 'tests',                          // what it counts as: 'tests' (default) or 'active'
      maxMinutes: () => ctx.config.suiteMinutes ?? 30,
      watched: true,                           // the IDE watches it: it stops when nobody has for a while
      stopFirst: true,                         // when the engine stops, it stops before the others
      async prepare({ user, body, documents, registry, limits }) {
        return { documents, run: { test: body.test }, spec: { allow: (raw, def) => def.testOnly } };
      },
      check({ spec, run, registry }) {},       // after the spec is built; may throw
      controls: ['pause', 'resume'],           // what POST /programs/:id/control may ask its runner
      controlFields: ['schema'],               // text fields of a control command that are kept
    });
  },
  stop() {},
};
```

`prepare` gets the other fields of the start (`body`, as `POST /programs` got them) and may throw `{ message, details }`. `spec.allow(raw, def)` says which blocks only a run of this kind accepts (see the filter `spec.block`).

The runner is in `worker.js`:

```js
export function runners({ Program, Clock, seeded }) {
  class SuiteRunner {
    constructor({ spec, run, defs, host }) { /* host.event(e), host.report(r) */ }
    start() {}
    stop(reason) {}
    control(cmd) {}
  }
  return { suite: SuiteRunner };
}
```

`host.event(e)` sends the IDE a live message `{ t: 'event', ...e }`; `host.report(r)` ends the run with its report (the hook `program.result` gets it).

## The debugger

A plugin can bring a **debugger** too (engine 3.1.0, D117): the module **Debugger** (`debugger`) is made like this. Its `worker.js` exports `debuggers(engine)` → `{ create(ctx) → session }`; the worker uses the first plugin that has one. For each program the IDE watches (a test run, a test: never an active program) it makes a **session**, before the program starts when the field `debug` of `POST /programs` is there, or as soon as the IDE sends the operation `debug`.

```js
export function debuggers({ Program, Clock, seeded }) {
  return { create: ctx => new Session(ctx) };
}
```

The session has:

| Method | What it does |
|---|---|
| `configure(config)` | The IDE's configuration (op `debug`, `config: null` ends it): what it watches, the breakpoints, the rules. The engine does not look at it: it is the plugin's |
| `wants(key)` | `true` if it wants the events of the block `'schema/block'` |
| `wantsUi(window, component)` | `true` if it wants the events of that component |
| `interest()` | `{ keys, ui }`: what it wants, for groups in a thread of their own |
| `event(e)` | An event of a block it wants (format below). It may call `ctx.pause()` |
| `inspect()` | What the IDE asks with `debugInspect`: the state of the watched blocks (data, copyable) |
| `close()` | The program is over |

`ctx` has: `id`, `kind`, `lang`; `send(data)` (a live message `{ t: 'debug', ...data }` to the IDE); `pause(reason)`, `resume()`, `step()`, `paused()`; `input(schema, block, port, value)` and `component(window, component, port, value)` (a value to the program); `console(console, text, level)`; `stop(reason)`; `note(text)` (a line in a test's report, as a `debugger` step); `changed()` (the blocks it wants changed); `inspect(schema, block)` (what a block holds).

**The events.** The program tells the session, only for the blocks it wants, what happens: `e = { kind, schema, block, port?, value?, at }`, with `at` the milliseconds of the program's time since it started (paused time does not count).

| `kind` | When | More fields |
|---|---|---|
| `in` | a value reaches an input | `from`: `{ schema, block, port }` (a link), `{ outside: 'ide' }`, `{ start: true }`, `{ window, component }`, or `null` |
| `out` | a value leaves an output | `to`: `[{ schema, block, port }]`, `[{ exit: true }]` or `[]` (nothing linked) |
| `error` | an exception leaves the `error` output | `to`, as for `out` |
| `start` | the block starts a run | `trigger`: the input that started it (`null` for `start()` and loops) |
| `end` | the run is over | `ms`, `failed` |
| `ui` | a component | `dir`: `action` (the user acts) or `value` (a value for the component); `window`, `component` |
| `program` | the whole program | `what`: `pause` (with `reason`), `resume`, `step` |

A session may pause the program while it gets an event: the block waits before it runs (`in`, `start`), or the others wait (`out`, `end`, `error`, `ui`).

**The control operations.** `POST /programs/:id/control` also takes `debug` (with `config`), `debugPause`, `debugResume`, `debugStep` and `debugInspect` (it answers with `data`), for every program the IDE watches: a test run, a test. For a program the IDE does not watch it is `invalid`.

## Command line

`cli.js` adds a subcommand to `lilos logic` (in the process of the command-line Terminal, not in the kernel): `GET /cli` gives the files of the user's plugins. See [Programs](./programs.en.md).

```js
export default ({ ShellError, Interrupt, ApiError, fs, i18n, logic }) => ({
  name: 'hello', usage: 'logic hello NAME', summary: 'Says hello', help: '…',
  async run(ctx, args) { await ctx.out(`hello ${args[0]}\n`); },
});
```

`logic` has the helpers of the engine's command: `api(ctx, method, path, json)`, `readJson`, `documentsOf`, `dirOf`, `join`, `writeFile`, `fail(message, code)`, `POLL_MS`.

## Routes

| Route | What it gives |
|---|---|
| `GET /ide/:pack` | the plugin's `ide.js`, for the IDE |
| `GET /cli` | the `cli.js` files of the user's plugins |
| `GET /catalog` | each package has `kind` (`library` or `plugin`), `hasIde`, `contributes` and `dependencies` |

## Settings

A plugin's settings are in its `lsmodule.json` (`settings`), as a library's, and an administrator changes them in **Control Panel → Logic Studio → Modules**. With engine 3.0.0 **Length of a test run** (`suiteMinutes`) moved from the engine's settings to the module Test's: the value set before is copied once.

## Linked pages

- [Plugins](../../../user/reference/ide/plugins.en.md): the plugin in the IDE, the IDE's hooks and filters.
- [Writing a module](./packages.en.md)
- [Programs](./programs.en.md)
- [Limits and quotas](./limits.en.md)
