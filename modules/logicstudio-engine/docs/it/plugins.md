# Plugin nel motore

`logicstudio-engine` · [Logic Studio Engine](logicstudio-engine) · per chi scrive codice · dal motore 3.0.0 (D116)

Un **plugin** è un modulo di Logic Studio con `"kind": "plugin"` nel suo `lsmodule.json`. Oltre ai blocchi può aggiungere codice all'IDE (vedi [Plugin](ide/plugins)) e, qui, al motore: al kernel (`server.js`), ai programmi degli utenti (`worker.js`) e alla riga di comando (`cli.js`). Il suo codice gira con lo stesso isolamento e gli stessi permessi di quello del motore: installa solo plugin di cui ti fidi.

Il **sistema di test** è un plugin, il modulo **Test** (`test`): il suo `server.js` aggiunge il tipo di programma `suite`, il suo `worker.js` l'esecutore dei test, il suo `cli.js` il comando `lilos logic test`.

| Campo di `lsmodule.json` | Dove gira | Cosa esporta |
|---|---|---|
| `ide` | nell'IDE, nel browser | vedi [Plugin](ide/plugins) |
| `server` | nel kernel, una volta | `export default { init(ctx), stop() }`, come il `server.js` di una libreria; il ctx di un plugin ha anche `hooks`, `filters`, `programs` |
| `worker` | nel worker di ogni utente | `runners({ Program, Clock, seeded })` → `{ kind: Runner }` |
| `cli` | nel processo di `lilos logic` | `default (given) → { name, usage, summary, help, run(ctx, args) }` |

Un plugin installato **per me** vede solo le operazioni del suo utente, e i suoi tipi di programma sono solo di quell'utente. Uno installato **per tutti** vede quelle di tutti. Quando lo stesso plugin c'è in tutti e due i modi, le operazioni di un utente passano solo dalla copia che quell'utente vede nel Marketplace (la versione più nuova; a pari versione quella per me), così i suoi hook, filtri e tipi di programma contano una volta (motore 3.0.1).

Il motore porta il modulo Test in `seed/` e lo installa per tutti al primo avvio; un amministratore può rimuoverlo e non viene rimesso.

## Hook e filtri

Il `ctx` del `server.js` di un plugin ha:

- `ctx.hooks.on(name, { stage, position }, fn)` → `off()`. `stage: 'before'`: `fn(data, ctx)` può restituire i dati cambiati, oppure `{ stop: 'why' }`; anche un errore, o più di 10 secondi, ferma l'operazione, con il plugin nominato. `stage: 'after'` (predefinito): guarda soltanto; i gestori after girano in ordine inverso; un errore viene registrato.
- `ctx.hooks.run(name, data, ctx)`, `ctx.hooks.after(name, data, ctx)`: solo i suoi hook (`<plugin>:<name>`).
- `ctx.filters.add(name, fn, { position })` → `off()`. `fn(value, ctx)` restituisce il valore, ed è sincrona; una che lancia un errore viene saltata e registrata.
- `ctx.filters.apply(name, value, ctx)`: solo i suoi filtri.

Il secondo argomento di un gestore è `{ ...context, pipe: { prev, next, position, total } }`: `prev` e `next` sono i plugin prima e dopo di lui nella catena. Ordine: `position: 'first'` prima di `'last'`; poi i plugin da cui un plugin dipende (`dependencies`) prima di lui; poi nell'ordine in cui sono stati aggiunti. Un plugin si unisce ai nomi di Logic Studio, ai suoi, e a quelli che altri plugin dichiarano in `contributes.events` e `contributes.filters`.

| Hook | Dati | context | Before può |
|---|---|---|---|
| `program.start` | before: `{ kind, name, documents }`; after: `{ id, kind, name }` | `{ user }` | cambiare `documents`, fermare l'avvio |
| `program.stop` | `{ id, kind, name, status, reason }` | `{ user }` | (solo after) |
| `program.result` | `{ id, kind, name, report }` (un'esecuzione con un report) o `{ id, kind, name, value }` | `{ user }` | (solo after) |
| `module.change` | `{ name, version, scope, kind, change: 'loaded' \| 'updated' \| 'removed' }` | `{ user }` (`null` per tutti) | (solo after) |

| Filtro | Valore | context |
|---|---|---|
| `spec.build` | i documenti di un avvio, prima che il programma sia costruito | `{ kind, name, user }` |
| `spec.block` | `{ allowed, substitution }`: se un blocco può stare in questo programma, e se prende il posto di un altro | `{ kind, user, schema, block: { id, type, label }, def }` |

## Tipi di programma

Oltre ai quattro di Logic Studio (`test`, `active`, `app`, `cli`), un plugin ne aggiunge di suoi in `server.js`:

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

`prepare` riceve gli altri campi dell'avvio (`body`, come li ha ricevuti `POST /programs`) e può lanciare `{ message, details }`. `spec.allow(raw, def)` dice quali blocchi accetta solo un'esecuzione di questo tipo (vedi il filtro `spec.block`).

L'esecutore sta in `worker.js`:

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

`host.event(e)` manda all'IDE un messaggio dal vivo `{ t: 'event', ...e }`; `host.report(r)` chiude l'esecuzione con il suo report (l'hook `program.result` lo riceve).

## Riga di comando

`cli.js` aggiunge un sottocomando a `lilos logic` (nel processo del Terminale da riga di comando, non nel kernel): `GET /cli` dà i file dei plugin dell'utente. Vedi [I programmi](logicstudio-engine/programs).

```js
export default ({ ShellError, Interrupt, ApiError, fs, i18n, logic }) => ({
  name: 'hello', usage: 'logic hello NAME', summary: 'Says hello', help: '…',
  async run(ctx, args) { await ctx.out(`hello ${args[0]}\n`); },
});
```

`logic` ha gli strumenti del comando del motore: `api(ctx, method, path, json)`, `readJson`, `documentsOf`, `dirOf`, `join`, `writeFile`, `fail(message, code)`, `POLL_MS`.

## Rotte

| Rotta | Cosa dà |
|---|---|
| `GET /ide/:pack` | l'`ide.js` del plugin, per l'IDE |
| `GET /cli` | i file `cli.js` dei plugin dell'utente |
| `GET /catalog` | ogni pacchetto ha `kind` (`library` o `plugin`), `hasIde`, `contributes` e `dependencies` |

## Impostazioni

Le impostazioni di un plugin stanno nel suo `lsmodule.json` (`settings`), come quelle di una libreria, e un amministratore le cambia in **Pannello di controllo → Logic Studio → Moduli**. Con il motore 3.0.0 **Durata massima di un test** (`suiteMinutes`) è passata dalle impostazioni del motore a quelle del modulo Test: il valore impostato prima viene copiato una volta.

## Pagine collegate

- [Plugin](ide/plugins): il plugin nell'IDE, gli hook e i filtri dell'IDE.
- [Scrivere un modulo](logicstudio-engine/packages)
- [I programmi](logicstudio-engine/programs)
- [Limiti e quote](logicstudio-engine/limits)
