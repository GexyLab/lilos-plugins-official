# Plugins in the engine

`logicstudio-engine` · [Logic Studio Engine](logicstudio-engine) · for people who write code · since engine 3.0.0 (D116)

A **plugin** is a Logic Studio module with `"kind": "plugin"` in its `lsmodule.json`. Besides blocks it may add code to the IDE (see [Plugins](ide/plugins)) and, here, to the engine: to the kernel (`server.js`), to the users' programs (`worker.js`) and to the command line (`cli.js`). Its code runs with the same isolation and the same permissions as the engine's own: install only plugins you trust.

The **test system** is a plugin, the module **Test** (`test`): its `server.js` adds the kind of program `suite`, its `worker.js` the runner of the tests, its `cli.js` the command `lilos logic test`.

| Field of `lsmodule.json` | Where it runs | What it exports |
|---|---|---|
| `ide` | in the IDE, in the browser | see [Plugins](ide/plugins) |
| `server` | in the kernel, once | `export default { init(ctx), stop() }`, as a library's `server.js`; a plugin's ctx also has `hooks`, `filters`, `programs` |
| `worker` | in each user's worker | `runners({ Program, Clock, seeded })` → `{ kind: Runner }` |
| `cli` | in the process of `lilos logic` | `default (given) → { name, usage, summary, help, run(ctx, args) }` |

A plugin installed **for me** sees only the operations of its user, and its kinds of program are that user's only. One installed **for everybody** sees everybody's. When the same plugin is there both ways, a user's operations go only through the copy that user sees in the Marketplace (the newer version; at the same version the one for me), so its hooks, filters and kinds of program count once (engine 3.0.1).

The engine carries the module Test in `seed/` and installs it for everybody at its first start; an administrator can remove it and it is not put back.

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

## Command line

`cli.js` adds a subcommand to `lilos logic` (in the process of the command-line Terminal, not in the kernel): `GET /cli` gives the files of the user's plugins. See [Programs](logicstudio-engine/programs).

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

- [Plugins](ide/plugins): the plugin in the IDE, the IDE's hooks and filters.
- [Writing a module](logicstudio-engine/packages)
- [Programs](logicstudio-engine/programs)
- [Limits and quotas](logicstudio-engine/limits)
