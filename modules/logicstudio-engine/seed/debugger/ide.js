import { Emitter as e, checkbox as t, fs as n, h as r, host as i, icon as a, messageBox as o, openMenu as s, selectField as c, textField as l } from "/host/sdk.js";
var { t: u, i18n: d, logic: f, LogicDocument: p, LogicSchema: m, LogicWindow: h, LogicProject: g, LOGIC_FORMATS: _, LOGIC_EXTENSIONS: v, portsOf: y, substituteDef: ee, linkKey: te, LogicUI: ne, LogicConsoles: re, LogicConsoleView: ie, templates: ae, TEMPLATE_KINDS: oe, saveAsTemplate: se, startOptions: ce, isScript: le, scriptKind: ue, isTestBlock: de, substituteScript: fe, writeScript: pe, headerOf: me, customBlocks: he, customSubstitutes: ge, prefs: _e, childNamed: b, kb: ve, CMD: ye, plugins: be } = globalThis[Symbol.for("logicstudio.ide")], xe = {
	en: { strings: {
		"ribbon.debug": "Debug",
		"cmd.pause": "Debugger: pause or continue",
		"cmd.step": "Debugger: step (the next event)",
		"cmd.breakpoint": "Debugger: breakpoint here",
		"cmd.watch": "Debugger: watch the selected blocks",
		"grp.run": "Run",
		"grp.blocks": "Blocks",
		"grp.breaks": "Breakpoints",
		"grp.rules": "Trigger",
		"tip.pause": "Pause the program, or let it continue (F6)",
		"tip.step": "While paused: the next event, then paused again (F7)",
		"tip.panel": "Open the Debugger panel",
		"tip.watch": "Watch the selected blocks: their events go to the Debugger panel",
		"tip.unwatch": "Stop watching the selected blocks (none selected: all of them)",
		"tip.watchSchema": "Watch every block of this schema",
		"tip.breakpoint": "A breakpoint on the selected block or link (F9)",
		"tip.allBreaks": "Switch every breakpoint off, or on again",
		"tip.unhandled": "Pause at every exception no link takes",
		"tip.newRule": "A new rule of the Trigger: when something happens, do something",
		"dbg.title": "Debugger",
		"dbg.pause": "Pause",
		"dbg.continue": "Continue",
		"dbg.step": "Step",
		"dbg.stop": "Stop",
		"dbg.clear": "Clear",
		"dbg.close": "Close",
		"dbg.export": "Export",
		"dbg.exportJson": "Events as JSON",
		"dbg.exportCsv": "Events as CSV (spreadsheet)",
		"dbg.exportName": "debugger-events",
		"dbg.exported": "Events exported",
		"dbg.exportedText": "Saved in {path}.",
		"dbg.exportFailed": "Export failed",
		"dbg.toComputer": "Save to the computer",
		"dbg.openPanel": "Debugger panel",
		"dbg.watch": "Watch",
		"dbg.unwatch": "Stop watching",
		"dbg.watchBlock": "Watch in the Debugger",
		"dbg.unwatchBlock": "Stop watching in the Debugger",
		"dbg.watchGroup": "Watch the group in the Debugger",
		"dbg.unwatchGroup": "Stop watching the group",
		"dbg.watchSchema": "Watch the whole schema",
		"dbg.watchSchemaText": "Watch all {n} blocks of this schema? A busy program sends many events: the panel shows at most 2,000 a second (breakpoints and rules still see them all).",
		"dbg.tooMany": "At most {max} blocks can be watched: the others are left out.",
		"dbg.breakpoint": "Breakpoint",
		"dbg.onInput": "When a value reaches…",
		"dbg.onOutput": "When a value leaves…",
		"dbg.newBreak": "New breakpoint",
		"dbg.editBreak": "Change the breakpoint",
		"dbg.newBreakMore": "Breakpoint with a condition…",
		"dbg.enable": "Switch on",
		"dbg.disable": "Switch off",
		"dbg.disableAll": "Switch all off",
		"dbg.enableAll": "Switch all on",
		"dbg.remove": "Remove",
		"dbg.edit": "Change",
		"dbg.pauseOnUnhandled": "Pause at every unhandled exception",
		"dbg.onlyMark": "only marks",
		"dbg.newRule": "New rule",
		"dbg.editRule": "Change the rule",
		"dbg.newRuleHere": "New rule on this block…",
		"dbg.ruleN": "Rule {n}",
		"dbg.ruleNamed": "rule «{name}»",
		"dbg.removeAction": "Remove the action",
		"dbg.addAction": "Action",
		"dbg.save": "Save",
		"dbg.pausedAt": "Paused · {what}",
		"dbg.pausedNow": "Paused",
		"dbg.watching": "Watching {n} blocks",
		"dbg.idle": "Nothing watched",
		"dbg.statusBlocks": "Debugger: {n} blocks",
		"dbg.statusEvents": "Debugger: {n} blocks · {events} events",
		"dbg.notice": "A rule of the Debugger.",
		"dbg.noticePaused": "A rule of the Debugger · the program is paused.",
		"dbg.ruleOff": "The rule «{name}» was switched off: {why}.",
		"dbg.why.rate": "it fired more than 100 times in a second",
		"dbg.why.bounce": "it kept firing itself",
		"dbg.ruleProblem": "The rule «{name}»: {message}",
		"dbg.badFile": "its file cannot be read ({message}): it starts empty",
		"dbg.saveFailed": "not saved: {message}",
		"dbg.tab.events": "Events",
		"dbg.tab.state": "State",
		"dbg.tab.breaks": "Breakpoints",
		"dbg.tab.rules": "Trigger",
		"dbg.filter": "Filter…",
		"dbg.filterKind": "Kind of event",
		"dbg.allKinds": "Every event",
		"dbg.filterBlock": "Only this block (again: all)",
		"dbg.noWatch": "No block watched.",
		"dbg.noEvents": "No event yet: start Prova or a test.",
		"dbg.howTo": "Right click on a block → Watch in the Debugger (or the Debug tab of the Ribbon): its events show here while Prova or a test runs.",
		"dbg.shownOf": "the last {shown} of {total} shown",
		"dbg.dropped": "{n} older events gone (the panel keeps the last {max})",
		"dbg.skipped": "{n} events not shown (more than 2,000 a second)",
		"dbg.byBreak": "A breakpoint",
		"dbg.fromIde": "the IDE",
		"dbg.fromStart": "start value",
		"dbg.toExit": "the program's end (Exit)",
		"dbg.fromWho": "from {who}",
		"dbg.startedBy": "started by {port}",
		"dbg.failed": "failed",
		"dbg.inError": "in error",
		"dbg.inThread": "in its thread",
		"dbg.inputs": "Inputs",
		"dbg.outputs": "Outputs",
		"dbg.settings": "Settings changed by its inputs",
		"dbg.timersQueue": "Timers: {timers} · values waiting: {queue}",
		"dbg.memory": "Memory (read only)",
		"dbg.memoryWhenPaused": "Paused: the memory of the blocks shows too.",
		"dbg.memoryOnlyPaused": "The memory of the blocks shows while the program is paused.",
		"dbg.refresh": "Refresh",
		"dbg.noState": "No state yet.",
		"dbg.stateWhenRunning": "The state shows while Prova or a test runs.",
		"dbg.stats": "{events} events · {runs} runs · average {avg} · slowest {max}",
		"dbg.noBreaks": "No breakpoint. Right click on a block → Breakpoint, or F9 on a block or a link.",
		"dbg.noRules": "No rule. A rule does something when an event happens: a value to an input, a message, a line in a console…",
		"dbg.rulesHint": "The rules run beside the program, in Prova and in the tests.",
		"dbg.firedTimes": "Times it fired in this run",
		"dbg.mainConsole": "Main",
		"dbg.what.pause": "program paused",
		"dbg.what.resume": "program goes on",
		"dbg.what.step": "step",
		"dbg.hit.always": "every time",
		"dbg.hit.first": "only the first time",
		"dbg.hit.every": "once every N times",
		"dbg.hit.everyN": "once every {n} times",
		"dbg.cond.always": "always",
		"dbg.cond.form": "the value…",
		"dbg.cond.script": "Logic Script expression",
		"dbg.kind.in": "A value reaches the input",
		"dbg.kind.out": "A value leaves the output",
		"dbg.kind.start": "The block starts a run",
		"dbg.kind.end": "The block ends a run",
		"dbg.kind.error": "The block throws an exception",
		"dbg.kind.uiAction": "The user acts on the component",
		"dbg.kind.uiValue": "A value reaches the component",
		"dbg.kind.programStart": "The program starts",
		"dbg.kind.programEnd": "The program ends",
		"dbg.kind.programPause": "The program pauses",
		"dbg.ev.in": "in",
		"dbg.ev.out": "out",
		"dbg.ev.start": "start",
		"dbg.ev.end": "end",
		"dbg.ev.error": "exception",
		"dbg.ev.uiAction": "UI action",
		"dbg.ev.uiValue": "to the UI",
		"dbg.ev.trigger": "trigger",
		"dbg.ev.program": "program",
		"dbg.evKind.in": "Values in",
		"dbg.evKind.out": "Values out",
		"dbg.evKind.start": "Run starts",
		"dbg.evKind.end": "Run ends",
		"dbg.evKind.error": "Exceptions",
		"dbg.evKind.ui": "UI events",
		"dbg.evKind.trigger": "Rules fired",
		"dbg.evKind.program": "The program",
		"dbg.col.time": "Time",
		"dbg.col.event": "Event",
		"dbg.col.block": "Block",
		"dbg.col.port": "Port",
		"dbg.col.value": "Value",
		"dbg.col.from": "From",
		"dbg.col.to": "To",
		"dbg.opName.eq": "equal to",
		"dbg.op.eq": "= {value}",
		"dbg.opName.ne": "not equal to",
		"dbg.op.ne": "≠ {value}",
		"dbg.opName.lt": "less than",
		"dbg.op.lt": "< {value}",
		"dbg.opName.le": "at most",
		"dbg.op.le": "≤ {value}",
		"dbg.opName.gt": "greater than",
		"dbg.op.gt": "> {value}",
		"dbg.opName.ge": "at least",
		"dbg.op.ge": "≥ {value}",
		"dbg.opName.contains": "contains",
		"dbg.op.contains": "contains {value}",
		"dbg.opName.empty": "is empty",
		"dbg.op.empty": "empty",
		"dbg.opName.changes": "changes",
		"dbg.op.changes": "changes",
		"dbg.do.console": "Write in a console",
		"dbg.do.message": "Show a message box",
		"dbg.do.pause": "Pause",
		"dbg.do.stop": "Stop the program",
		"dbg.do.input": "Send a value to an input",
		"dbg.do.pulse": "Send a pulse to an input",
		"dbg.do.ui": "Act on a component",
		"dbg.level.normal": "normal",
		"dbg.level.info": "information",
		"dbg.level.warning": "warning",
		"dbg.level.error": "error",
		"dbg.f.when": "When",
		"dbg.f.whenTitle": "When",
		"dbg.f.if": "If",
		"dbg.f.ifTitle": "If",
		"dbg.f.thenTitle": "Then",
		"dbg.f.schema": "Schema",
		"dbg.f.block": "Block",
		"dbg.f.port": "Port",
		"dbg.f.input": "Input",
		"dbg.f.window": "Window",
		"dbg.f.component": "Component",
		"dbg.f.uiPort": "Port",
		"dbg.f.anyPort": "any",
		"dbg.f.op": "Condition",
		"dbg.f.value": "Value",
		"dbg.f.valueHint": "a number, true, \"text\", [1, 2]…",
		"dbg.f.script": "Expression",
		"dbg.f.scriptHint": "value > 30 and count > 3",
		"dbg.f.hit": "Fires",
		"dbg.f.n": "N",
		"dbg.f.name": "Name",
		"dbg.f.namePh": "Peak",
		"dbg.f.text": "Text",
		"dbg.f.textHint": "Peak {value} at {time}",
		"dbg.f.console": "Console",
		"dbg.f.level": "Kind",
		"dbg.f.onlyMark": "Do not pause: only mark the event in the panel",
		"dbg.f.incomplete": "Choose what it waits for: a block and its port, or a window and its component.",
		"dbg.f.noActions": "A rule needs at least one action.",
		"dbg.f.noScript": "Write the expression.",
		"dbg.f.badScript": "The expression does not work: {error}",
		"dbg.f.placeholders": "In the texts: {value} {block} {port} {from} {to} {time} {count}."
	} },
	it: { strings: {
		"ribbon.debug": "Debug",
		"cmd.pause": "Debugger: pausa o continua",
		"cmd.step": "Debugger: passo (il prossimo evento)",
		"cmd.breakpoint": "Debugger: punto di interruzione qui",
		"cmd.watch": "Debugger: osserva i blocchi selezionati",
		"grp.run": "Esecuzione",
		"grp.blocks": "Blocchi",
		"grp.breaks": "Interruzioni",
		"grp.rules": "Trigger",
		"tip.pause": "Mette in pausa il programma, o lo fa continuare (F6)",
		"tip.step": "In pausa: il prossimo evento, poi di nuovo in pausa (F7)",
		"tip.panel": "Apre il pannello Debugger",
		"tip.watch": "Osserva i blocchi selezionati: i loro eventi vanno nel pannello Debugger",
		"tip.unwatch": "Smette di osservare i blocchi selezionati (nessuno selezionato: tutti)",
		"tip.watchSchema": "Osserva tutti i blocchi di questo schema",
		"tip.breakpoint": "Un punto di interruzione sul blocco o sul collegamento selezionato (F9)",
		"tip.allBreaks": "Disattiva tutti i punti di interruzione, o li riattiva",
		"tip.unhandled": "Pausa a ogni eccezione che nessun collegamento prende",
		"tip.newRule": "Una nuova regola del Trigger: quando succede qualcosa, fai qualcosa",
		"dbg.title": "Debugger",
		"dbg.pause": "Pausa",
		"dbg.continue": "Continua",
		"dbg.step": "Passo",
		"dbg.stop": "Ferma",
		"dbg.clear": "Pulisci",
		"dbg.close": "Chiudi",
		"dbg.export": "Esporta",
		"dbg.exportJson": "Eventi in JSON",
		"dbg.exportCsv": "Eventi in CSV (foglio di calcolo)",
		"dbg.exportName": "eventi-debugger",
		"dbg.exported": "Eventi esportati",
		"dbg.exportedText": "Salvati in {path}.",
		"dbg.exportFailed": "Esportazione non riuscita",
		"dbg.toComputer": "Salva sul computer",
		"dbg.openPanel": "Pannello Debugger",
		"dbg.watch": "Osserva",
		"dbg.unwatch": "Non osservare",
		"dbg.watchBlock": "Osserva nel Debugger",
		"dbg.unwatchBlock": "Non osservare più nel Debugger",
		"dbg.watchGroup": "Osserva il gruppo nel Debugger",
		"dbg.unwatchGroup": "Non osservare più il gruppo",
		"dbg.watchSchema": "Osserva tutto lo schema",
		"dbg.watchSchemaText": "Osservare tutti i {n} blocchi di questo schema? Un programma molto attivo manda molti eventi: il pannello ne mostra al massimo 2.000 al secondo (punti di interruzione e regole li vedono comunque tutti).",
		"dbg.tooMany": "Si possono osservare al massimo {max} blocchi: gli altri restano fuori.",
		"dbg.breakpoint": "Punto di interruzione",
		"dbg.onInput": "Quando arriva un valore a…",
		"dbg.onOutput": "Quando esce un valore da…",
		"dbg.newBreak": "Nuovo punto di interruzione",
		"dbg.editBreak": "Modifica il punto di interruzione",
		"dbg.newBreakMore": "Punto di interruzione con condizione…",
		"dbg.enable": "Attiva",
		"dbg.disable": "Disattiva",
		"dbg.disableAll": "Disattiva tutti",
		"dbg.enableAll": "Attiva tutti",
		"dbg.remove": "Togli",
		"dbg.edit": "Modifica",
		"dbg.pauseOnUnhandled": "Pausa a ogni eccezione non gestita",
		"dbg.onlyMark": "solo segna",
		"dbg.newRule": "Nuova regola",
		"dbg.editRule": "Modifica la regola",
		"dbg.newRuleHere": "Nuova regola su questo blocco…",
		"dbg.ruleN": "Regola {n}",
		"dbg.ruleNamed": "regola «{name}»",
		"dbg.removeAction": "Togli l'azione",
		"dbg.addAction": "Azione",
		"dbg.save": "Salva",
		"dbg.pausedAt": "In pausa · {what}",
		"dbg.pausedNow": "In pausa",
		"dbg.watching": "Osserva {n} blocchi",
		"dbg.idle": "Niente osservato",
		"dbg.statusBlocks": "Debugger: {n} blocchi",
		"dbg.statusEvents": "Debugger: {n} blocchi · {events} eventi",
		"dbg.notice": "Una regola del Debugger.",
		"dbg.noticePaused": "Una regola del Debugger · il programma è in pausa.",
		"dbg.ruleOff": "La regola «{name}» è stata spenta: {why}.",
		"dbg.why.rate": "è scattata più di 100 volte in un secondo",
		"dbg.why.bounce": "continuava a far scattare sé stessa",
		"dbg.ruleProblem": "La regola «{name}»: {message}",
		"dbg.badFile": "il suo file non si legge ({message}): parte vuoto",
		"dbg.saveFailed": "non salvato: {message}",
		"dbg.tab.events": "Eventi",
		"dbg.tab.state": "Stato",
		"dbg.tab.breaks": "Interruzioni",
		"dbg.tab.rules": "Trigger",
		"dbg.filter": "Filtra…",
		"dbg.filterKind": "Tipo di evento",
		"dbg.allKinds": "Tutti gli eventi",
		"dbg.filterBlock": "Solo questo blocco (di nuovo: tutti)",
		"dbg.noWatch": "Nessun blocco osservato.",
		"dbg.noEvents": "Ancora nessun evento: avvia Prova o un test.",
		"dbg.howTo": "Tasto destro su un blocco → Osserva nel Debugger (o la scheda Debug del Ribbon): i suoi eventi compaiono qui mentre gira Prova o un test.",
		"dbg.shownOf": "mostrati gli ultimi {shown} di {total}",
		"dbg.dropped": "{n} eventi più vecchi tolti (il pannello tiene gli ultimi {max})",
		"dbg.skipped": "{n} eventi non mostrati (più di 2.000 al secondo)",
		"dbg.byBreak": "Un punto di interruzione",
		"dbg.fromIde": "l'IDE",
		"dbg.fromStart": "valore di partenza",
		"dbg.toExit": "la fine del programma (Esci)",
		"dbg.fromWho": "da {who}",
		"dbg.startedBy": "avviato da {port}",
		"dbg.failed": "fallita",
		"dbg.inError": "in errore",
		"dbg.inThread": "nel suo thread",
		"dbg.inputs": "Ingressi",
		"dbg.outputs": "Uscite",
		"dbg.settings": "Impostazioni cambiate dagli ingressi",
		"dbg.timersQueue": "Timer: {timers} · valori in attesa: {queue}",
		"dbg.memory": "Memoria (sola lettura)",
		"dbg.memoryWhenPaused": "In pausa: si vede anche la memoria dei blocchi.",
		"dbg.memoryOnlyPaused": "La memoria dei blocchi si vede quando il programma è in pausa.",
		"dbg.refresh": "Aggiorna",
		"dbg.noState": "Ancora nessuno stato.",
		"dbg.stateWhenRunning": "Lo stato si vede mentre gira Prova o un test.",
		"dbg.stats": "{events} eventi · {runs} esecuzioni · media {avg} · più lenta {max}",
		"dbg.noBreaks": "Nessun punto di interruzione. Tasto destro su un blocco → Punto di interruzione, oppure F9 su un blocco o un collegamento.",
		"dbg.noRules": "Nessuna regola. Una regola fa qualcosa quando succede un evento: un valore a un ingresso, un messaggio, una riga in una console…",
		"dbg.rulesHint": "Le regole girano accanto al programma, in Prova e nei test.",
		"dbg.firedTimes": "Volte che è scattata in questa esecuzione",
		"dbg.mainConsole": "Principale",
		"dbg.what.pause": "programma in pausa",
		"dbg.what.resume": "il programma riprende",
		"dbg.what.step": "passo",
		"dbg.hit.always": "ogni volta",
		"dbg.hit.first": "solo la prima volta",
		"dbg.hit.every": "una volta ogni N",
		"dbg.hit.everyN": "una volta ogni {n}",
		"dbg.cond.always": "sempre",
		"dbg.cond.form": "il valore…",
		"dbg.cond.script": "espressione Logic Script",
		"dbg.kind.in": "Entra un valore nell'ingresso",
		"dbg.kind.out": "Esce un valore dall'uscita",
		"dbg.kind.start": "Il blocco inizia un'esecuzione",
		"dbg.kind.end": "Il blocco finisce un'esecuzione",
		"dbg.kind.error": "Il blocco lancia un'eccezione",
		"dbg.kind.uiAction": "L'utente agisce sul componente",
		"dbg.kind.uiValue": "Arriva un valore al componente",
		"dbg.kind.programStart": "Il programma parte",
		"dbg.kind.programEnd": "Il programma finisce",
		"dbg.kind.programPause": "Il programma va in pausa",
		"dbg.ev.in": "entrato",
		"dbg.ev.out": "uscito",
		"dbg.ev.start": "inizio",
		"dbg.ev.end": "fine",
		"dbg.ev.error": "eccezione",
		"dbg.ev.uiAction": "azione UI",
		"dbg.ev.uiValue": "alla UI",
		"dbg.ev.trigger": "trigger",
		"dbg.ev.program": "programma",
		"dbg.evKind.in": "Valori entrati",
		"dbg.evKind.out": "Valori usciti",
		"dbg.evKind.start": "Inizi esecuzione",
		"dbg.evKind.end": "Fini esecuzione",
		"dbg.evKind.error": "Eccezioni",
		"dbg.evKind.ui": "Eventi della UI",
		"dbg.evKind.trigger": "Regole scattate",
		"dbg.evKind.program": "Il programma",
		"dbg.col.time": "Tempo",
		"dbg.col.event": "Evento",
		"dbg.col.block": "Blocco",
		"dbg.col.port": "Porta",
		"dbg.col.value": "Valore",
		"dbg.col.from": "Da",
		"dbg.col.to": "Per",
		"dbg.opName.eq": "uguale a",
		"dbg.op.eq": "= {value}",
		"dbg.opName.ne": "diverso da",
		"dbg.op.ne": "≠ {value}",
		"dbg.opName.lt": "minore di",
		"dbg.op.lt": "< {value}",
		"dbg.opName.le": "minore o uguale a",
		"dbg.op.le": "≤ {value}",
		"dbg.opName.gt": "maggiore di",
		"dbg.op.gt": "> {value}",
		"dbg.opName.ge": "maggiore o uguale a",
		"dbg.op.ge": "≥ {value}",
		"dbg.opName.contains": "contiene",
		"dbg.op.contains": "contiene {value}",
		"dbg.opName.empty": "è vuoto",
		"dbg.op.empty": "vuoto",
		"dbg.opName.changes": "cambia",
		"dbg.op.changes": "cambia",
		"dbg.do.console": "Scrivi in una console",
		"dbg.do.message": "Mostra una messagebox",
		"dbg.do.pause": "Metti in pausa",
		"dbg.do.stop": "Ferma il programma",
		"dbg.do.input": "Manda un valore a un ingresso",
		"dbg.do.pulse": "Manda un impulso a un ingresso",
		"dbg.do.ui": "Agisci su un componente",
		"dbg.level.normal": "normale",
		"dbg.level.info": "informazione",
		"dbg.level.warning": "avviso",
		"dbg.level.error": "errore",
		"dbg.f.when": "Quando",
		"dbg.f.whenTitle": "Quando",
		"dbg.f.if": "Se",
		"dbg.f.ifTitle": "Se",
		"dbg.f.thenTitle": "Allora",
		"dbg.f.schema": "Schema",
		"dbg.f.block": "Blocco",
		"dbg.f.port": "Porta",
		"dbg.f.input": "Ingresso",
		"dbg.f.window": "Finestra",
		"dbg.f.component": "Componente",
		"dbg.f.uiPort": "Porta",
		"dbg.f.anyPort": "qualsiasi",
		"dbg.f.op": "Condizione",
		"dbg.f.value": "Valore",
		"dbg.f.valueHint": "un numero, true, \"testo\", [1, 2]…",
		"dbg.f.script": "Espressione",
		"dbg.f.scriptHint": "value > 30 and count > 3",
		"dbg.f.hit": "Scatta",
		"dbg.f.n": "N",
		"dbg.f.name": "Nome",
		"dbg.f.namePh": "Picco",
		"dbg.f.text": "Testo",
		"dbg.f.textHint": "Picco {valore} alle {tempo}",
		"dbg.f.console": "Console",
		"dbg.f.level": "Tipo",
		"dbg.f.onlyMark": "Non mettere in pausa: segna solo l'evento nel pannello",
		"dbg.f.incomplete": "Scegli cosa aspetta: un blocco e la sua porta, oppure una finestra e il suo componente.",
		"dbg.f.noActions": "Una regola ha bisogno di almeno un'azione.",
		"dbg.f.noScript": "Scrivi l'espressione.",
		"dbg.f.badScript": "L'espressione non va: {error}",
		"dbg.f.placeholders": "Nei testi: {valore} {blocco} {porta} {da} {per} {tempo} {conteggio}."
	} }
}, Se = ".lgc-block.ls-dbg-watch:before{content:\"\";pointer-events:none;border:2px solid #e8743b;border-radius:10px;position:absolute;inset:-6px}.lgc-block.ls-dbg-hit{box-shadow:0 0 0 3px #f5c518,0 0 18px 2px #f5c5188c}.lgc-block.ls-dbg-bpb:after{content:\"\";background:var(--lt-error,#e5484d);width:10px;height:10px;box-shadow:0 0 0 2px var(--canvas);pointer-events:none;border-radius:50%;position:absolute;top:-5px;left:-5px}.ls-dpanel>.ls-dbg{flex:1;min-height:0}.ls-dbg{flex-direction:column;font-size:12px;display:flex}.ls-dbg .sp{flex:1}.ls-dbg-head{border-bottom:1px solid var(--border);flex-wrap:wrap;flex:none;align-items:center;gap:6px;padding:4px 8px;display:flex}.ls-dbg-tabs{gap:2px;display:flex}.ls-dbg-tabs button{color:var(--dim);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:5px;align-items:center;gap:5px;padding:4px 10px;display:flex}.ls-dbg-tabs button:hover{background:var(--hover)}.ls-dbg-tabs button.on{background:color-mix(in srgb, var(--accent) 14%, transparent);color:var(--text);font-weight:600}.ls-dbg-tabs b{background:var(--hover);border-radius:8px;padding:0 6px;font-size:10.5px;font-weight:600}.ls-dbg-btn{border:1px solid var(--border);background:var(--side);color:var(--text);font:inherit;cursor:pointer;border-radius:5px;align-items:center;gap:4px;padding:2px 8px;display:flex}.ls-dbg-btn:disabled{opacity:.45;cursor:default}.ls-dbg-btn.primary{border-color:var(--accent)}.ls-dbg-x{color:var(--dim);cursor:pointer;background:0 0;border:0;border-radius:4px;padding:2px 4px;display:inline-flex}.ls-dbg-x:hover{background:var(--hover);color:var(--text)}.ls-dbg-link{font:inherit;color:var(--accent);cursor:pointer;text-align:start;background:0 0;border:0;padding:0}.ls-dbg-status{color:var(--dim);align-items:center;gap:4px;display:flex}.ls-dbg-status.paused{color:#b7791f;font-weight:600}.ls-dbg-dot{background:#e8743b;border-radius:50%;width:8px;height:8px}.ls-dbg-dot.paused{background:#f5c518}.ls-dbg-st{cursor:pointer;color:#e8743b}.ls-dbg-st.paused{color:#b7791f;font-weight:600}.ls-dbg-bar{flex-wrap:wrap;flex:none;align-items:center;gap:8px;padding:5px 8px;display:flex}.ls-dbg-note{color:var(--faint);flex:none;margin:0;padding:0 8px 4px;font-size:11px}.ls-dbg-chips{flex-wrap:wrap;align-items:center;gap:4px;display:flex}.ls-dbg-chip{border:1px solid color-mix(in srgb, #e8743b 55%, var(--border));background:color-mix(in srgb, #e8743b 8%, var(--side));border-radius:12px;align-items:center;display:inline-flex}.ls-dbg-chip.on{background:color-mix(in srgb, #e8743b 24%, var(--side))}.ls-dbg-chip button{color:var(--text);font:inherit;cursor:pointer;background:0 0;border:0;align-items:baseline;gap:5px;padding:1px 4px 1px 9px;display:inline-flex}.ls-dbg-chip button.x{color:var(--dim);padding:1px 6px 1px 2px}.ls-dbg-chip em{color:var(--faint);font-size:10.5px}.ls-dbg-filter{width:180px}.ls-dbg-events{flex-direction:column;flex:1;min-height:0;display:flex}.ls-dbg-split{flex:1;grid-template-columns:1fr;min-height:0;display:grid}.ls-dbg-split.with{grid-template-columns:1fr minmax(220px,34%)}.ls-dbg-scroll{min-height:0;overflow:auto}.ls-dbg-table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}.ls-dbg-table th{background:var(--side);text-align:start;color:var(--dim);border-bottom:1px solid var(--border);z-index:1;padding:3px 8px;font-weight:600;position:sticky;top:0}.ls-dbg-table td{border-bottom:1px solid color-mix(in srgb, var(--border) 50%, transparent);white-space:nowrap;text-overflow:ellipsis;max-width:320px;padding:2px 8px;overflow:hidden}.ls-dbg-table td.at{color:var(--faint)}.ls-dbg-table td.v{font-family:var(--mono,ui-monospace, monospace);font-size:11.5px}.ls-dbg-table tr{cursor:pointer}.ls-dbg-table tr:hover td{background:var(--hover)}.ls-dbg-table tr.sel td{background:color-mix(in srgb, var(--accent) 16%, transparent)}.ls-dbg-table tr.k-start td,.ls-dbg-table tr.k-end td{color:var(--dim)}.ls-dbg-table tr.k-error td,.ls-dbg-table tr.failed td{color:var(--danger)}.ls-dbg-table tr.k-trigger td{color:#8250df}.ls-dbg-table tr.k-program td{color:#b7791f;font-style:italic}.ls-dbg-table tr.bp td{background:#f5c5182e}.ls-dbg-bpmark{color:var(--lt-error,#e5484d);margin-inline-end:4px}.ls-dbg-detail{border-inline-start:1px solid var(--border);min-height:0;padding:4px 10px;overflow:auto}.ls-dbg-detail-h{align-items:center;gap:6px;display:flex}.ls-dbg-detail p{margin:3px 0}.ls-dbg-detail em{color:var(--faint);font-style:normal}.ls-dbg-detail pre{white-space:pre-wrap;word-break:break-word;margin:6px 0;font-size:11.5px}.ls-dbg-state{flex:1;min-height:0;padding-bottom:10px;overflow:auto}.ls-dbg-hitbar{background:color-mix(in srgb, #f5c518 22%, var(--side));border:1px solid color-mix(in srgb, #f5c518 60%, var(--border));border-radius:6px;align-items:center;gap:8px;margin:6px 8px;padding:6px 10px;display:flex}.ls-dbg-hitbar code{font-size:11.5px}.ls-dbg-hitbar em{color:var(--dim);font-style:normal}.ls-dbg-cards{grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px;padding:0 8px;display:grid}.ls-dbg-card{border:1px solid var(--border);background:var(--side);border-radius:6px;padding:6px 10px}.ls-dbg-card.hit{border-color:#f5c518;box-shadow:0 0 0 1px #f5c518}.ls-dbg-card header{align-items:baseline;gap:6px;font-weight:600;display:flex}.ls-dbg-card header em{color:var(--faint);font-size:11px;font-weight:400}.ls-dbg-card header b{background:var(--hover);border-radius:8px;padding:0 6px;font-size:10.5px}.ls-dbg-card header b.bad{background:color-mix(in srgb, var(--danger) 18%, transparent);color:var(--danger)}.ls-dbg-stats{color:var(--dim);margin:3px 0;font-size:11px}.ls-dbg-kv h5{color:var(--dim);margin:6px 0 2px;font-size:11px}.ls-dbg-kv div{gap:8px;display:flex}.ls-dbg-kv span{min-width:70px;color:var(--dim)}.ls-dbg-kv code{overflow-wrap:anywhere;font-size:11.5px}.ls-dbg-mem summary{cursor:pointer;color:var(--dim);margin-top:4px}.ls-dbg-mem pre{white-space:pre-wrap;max-height:220px;margin:4px 0;font-size:11px;overflow:auto}.ls-dbg-list{flex:1;min-height:0;overflow:auto}.ls-dbg-list ul{margin:0;padding:0 8px 10px;list-style:none}.ls-dbg-list li{border-bottom:1px solid color-mix(in srgb, var(--border) 50%, transparent);align-items:center;gap:8px;padding:3px 4px;display:flex}.ls-dbg-list li.off{opacity:.6}.ls-dbg-rule{color:var(--dim);text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.ls-dbg-count{color:var(--faint);font-variant-numeric:tabular-nums}.ls-dbg-sign{background:var(--lt-error,#e5484d);border-radius:50%;flex:none;width:10px;height:10px}.ls-dbg-sign.cond{border:2px solid var(--lt-error,#e5484d);background:0 0;width:6px;height:6px}.ls-dbg-sign.off{opacity:.35}.ls-dbg-sign.log{border-radius:2px;width:8px;height:8px;transform:rotate(45deg)}.ls-dbg-form{gap:6px;max-height:60vh;display:grid;overflow:auto}.ls-dbg-form h4{margin:6px 0 0;font-size:12.5px}.ls-dbg-target,.ls-dbg-cond{flex-wrap:wrap;align-items:flex-end;gap:6px 10px;display:flex}.ls-dbg-f{color:var(--dim);gap:2px;min-width:120px;font-size:11px;display:grid}.ls-dbg-f.wide{flex:260px}.ls-dbg-f select,.ls-dbg-f input{min-width:0}.ls-dbg-actions{gap:6px;display:grid}.ls-dbg-action{border:1px solid var(--border);background:var(--side);border-radius:6px;flex-wrap:wrap;align-items:flex-end;gap:6px 8px;padding:6px 8px;display:flex}.ls-dbg-action>select{align-self:center}.ls-dbg-action .ls-dbg-x{align-self:center;margin-inline-start:auto}.ls-dbg-add{border:1px dashed var(--border);color:var(--text);font:inherit;cursor:pointer;background:0 0;border-radius:5px;justify-self:start;align-items:center;gap:4px;padding:3px 10px;display:inline-flex}", x = (e) => e, S = {
	lang: "en",
	date: (e) => String(e),
	number: (e) => String(e),
	t: (e) => e
};
function Ce(e) {
	x = e.t, S = e;
}
// modules/debugger/lib/model.js
var we = "lilos-lsdebug/1", Te = "lsdebug", Ee = Object.freeze([
	"in",
	"out",
	"start",
	"end",
	"error",
	"uiAction",
	"uiValue"
]), De = Object.freeze([
	...Ee,
	"programStart",
	"programEnd",
	"programPause"
]), Oe = Object.freeze([
	"eq",
	"ne",
	"lt",
	"le",
	"gt",
	"ge",
	"contains",
	"empty",
	"changes"
]), ke = Object.freeze([
	"console",
	"message",
	"pause",
	"stop",
	"input",
	"pulse",
	"ui"
]), Ae = Object.freeze([
	"normal",
	"info",
	"warning",
	"error"
]), C = Object.freeze({
	watch: 500,
	breakpoints: 200,
	rules: 100,
	actions: 5,
	events: 1e4,
	perSecond: 2e3,
	valueChars: 2048,
	rulesPerSecond: 100,
	bounce: 10,
	bounceMs: 5,
	text: 2e3,
	script: 2e3,
	name: 80
}), w = (e, t = 200) => typeof e == "string" ? e.slice(0, t) : e == null ? "" : String(e).slice(0, t), je = (e) => /^[\w-]{1,40}$/.test(String(e ?? "")) ? String(e) : null, Me = 0, Ne = () => `${Date.now().toString(36)}${(++Me).toString(36)}${Math.random().toString(36).slice(2, 6)}`, T = () => ({
	format: we,
	watch: [],
	pauseOnUnhandled: !1,
	breakpoints: [],
	rules: []
}), Pe = (e) => !e || !e.watch?.length && !e.pauseOnUnhandled && !e.breakpoints?.some((e) => e.enabled) && !e.rules?.some((e) => e.enabled);
function Fe(e, t) {
	let n = t.includes(e?.kind) ? e.kind : null;
	if (!n) return null;
	if (n.startsWith("program")) return { kind: n };
	if (n === "uiAction" || n === "uiValue") {
		let t = w(e.window, 120), r = w(e.component, 120);
		return t && r ? {
			kind: n,
			window: t,
			component: r,
			port: w(e.port, 120)
		} : null;
	}
	let r = w(e.schema, 120), i = w(e.block, 120);
	if (!r || !i) return null;
	if (n === "in" || n === "out") {
		let t = w(e.port, 120);
		return t ? {
			kind: n,
			schema: r,
			block: i,
			port: t
		} : null;
	}
	return {
		kind: n,
		schema: r,
		block: i
	};
}
function Ie(e) {
	return e?.mode === "form" && Oe.includes(e.op) ? {
		mode: "form",
		op: e.op,
		value: w(e.value, C.text)
	} : e?.mode === "script" && w(e.script).trim() ? {
		mode: "script",
		script: w(e.script, C.script)
	} : { mode: "always" };
}
function Le(e) {
	return e?.mode === "first" ? { mode: "first" } : e?.mode === "every" ? {
		mode: "every",
		n: Math.max(1, Math.min(1e6, Math.round(Number(e.n) || 1)))
	} : { mode: "always" };
}
function Re(e) {
	if (!ke.includes(e?.do)) return null;
	switch (e.do) {
		case "pause":
		case "stop": return { do: e.do };
		case "message": return {
			do: "message",
			text: w(e.text, C.text)
		};
		case "console": return {
			do: "console",
			console: w(e.console, 60) || "main",
			level: Ae.includes(e.level) ? e.level : "normal",
			text: w(e.text, C.text)
		};
		case "input":
		case "pulse": {
			let t = w(e.schema, 120), n = w(e.block, 120), r = w(e.port, 120);
			return !t || !n || !r ? null : e.do === "pulse" ? {
				do: "pulse",
				schema: t,
				block: n,
				port: r
			} : {
				do: "input",
				schema: t,
				block: n,
				port: r,
				value: w(e.value, C.text)
			};
		}
		case "ui": {
			let t = w(e.window, 120), n = w(e.component, 120), r = w(e.port, 120);
			return t && n && r ? {
				do: "ui",
				window: t,
				component: n,
				port: r,
				value: w(e.value, C.text)
			} : null;
		}
		default: return null;
	}
}
function ze(e) {
	let t = e && typeof e == "object" ? e : {}, n = T();
	n.watch = [...new Set((Array.isArray(t.watch) ? t.watch : []).filter((e) => typeof e == "string" && /^[^/]{1,120}\/[^/]{1,120}$/.test(e)))].slice(0, C.watch), n.pauseOnUnhandled = t.pauseOnUnhandled === !0;
	for (let e of Array.isArray(t.breakpoints) ? t.breakpoints : []) {
		if (n.breakpoints.length >= C.breakpoints) break;
		let t = Fe(e?.on, Ee);
		t && n.breakpoints.push({
			id: je(e.id) ?? Ne(),
			enabled: e.enabled !== !1,
			on: t,
			cond: Ie(e.cond),
			hit: Le(e.hit),
			pause: e.pause !== !1
		});
	}
	for (let e of Array.isArray(t.rules) ? t.rules : []) {
		if (n.rules.length >= C.rules) break;
		let t = Fe(e?.on, De);
		if (!t) continue;
		let r = (Array.isArray(e.actions) ? e.actions : []).map(Re).filter(Boolean).slice(0, C.actions);
		n.rules.push({
			id: je(e.id) ?? Ne(),
			name: w(e.name, C.name) || "Regola",
			enabled: e.enabled !== !1,
			on: t,
			cond: Ie(e.cond),
			hit: Le(e.hit),
			actions: r
		});
	}
	return n;
}
function Be(e) {
	let t = Math.max(0, Math.round(Number(e) || 0)), n = Math.floor(t / 6e4), r = Math.floor(t % 6e4 / 1e3), i = t % 1e3;
	return `${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}.${String(i).padStart(3, "0")}`;
}
function Ve(e) {
	return [
		"input value any",
		"input count number",
		"input block text",
		"input port text",
		"input previous any",
		"output ok bool",
		"on in.value {",
		"  let count = in.count",
		"  let block = in.block",
		"  let port = in.port",
		"  let previous = in.previous",
		`  out.ok = bool(${String(e ?? "").replace(/[\r\n]+/g, " ")})`,
		"}"
	].join("\n");
}
// modules/debugger/lib/shared/logic-script.js
var He = Object.freeze([
	"number",
	"text",
	"bool",
	"list",
	"object",
	"any",
	"pulse"
]), Ue = /* @__PURE__ */ new Set([
	"number",
	"text",
	"bool",
	"list",
	"object",
	"any"
]), E = Object.freeze({
	steps: 1e5,
	maxSteps: 1e7,
	ms: 1e3,
	memory: 8388608,
	alloc: 67108864,
	text: 1048576,
	list: 1e5,
	timers: 100,
	minTimerMs: 10,
	depth: 64,
	sourceBytes: 204800,
	lines: 5e3,
	ports: 32,
	name: 40,
	regex: 200,
	regexText: 1e5,
	valueDepth: 1e3
}), We = Object.freeze(/* @__PURE__ */ "input.output.param.state.let.fn.on.every.after.as.cancel.if.else.for.in.while.break.continue.return.log.fail.and.or.not.true.false.nothing.pulse.out".split(".")), Ge = new Set(We), Ke = /^[A-Za-z_][A-Za-z0-9_]{0,39}$/, qe = {
	unexpected: ["non mi aspettavo {tok}", "unexpected {tok}"],
	expected: ["serve {what}, non {tok}", "expected {what} instead of {tok}"],
	unterminated: ["testo non chiuso: manca \"", "unterminated text: \" missing"],
	unterminatedComment: ["commento non chiuso: manca */", "unclosed comment: */ missing"],
	interp: ["{ nel testo non chiusa: manca }", "unclosed { in the text: } missing"],
	badEscape: ["sequenza \\{c} non valida", "invalid escape \\{c}"],
	badChar: ["carattere non valido «{c}»", "invalid character «{c}»"],
	topLevel: ["qui va una dichiarazione (input, output, param, state, fn, on, every, after): le istruzioni vanno dentro un gestore", "a declaration goes here (input, output, param, state, fn, on, every, after): statements go inside a handler"],
	notHere: ["«{kw}» va in cima allo script, fuori dai gestori", "«{kw}» goes at the top level, outside the handlers"],
	noEffect: ["questa espressione non fa niente", "this expression does nothing"],
	badTarget: ["qui si assegna solo a una variabile, a un elemento o a un campo", "only a variable, an item or a field can be assigned"],
	readOnlyIn: ["in.{name} si legge soltanto", "in.{name} can only be read"],
	outRead: ["out.{name} si scrive soltanto: out.{name} = valore", "out.{name} can only be written: out.{name} = value"],
	nesting: ["espressione annidata troppo in profondità", "expression nested too deep"],
	unknownName: ["«{name}» non c'è", "«{name}» does not exist"],
	didYouMean: [": forse «{s}»?", ": did you mean «{s}»?"],
	unknownInput: ["l'ingresso «{name}» non c'è", "there is no input «{name}»"],
	unknownOutput: ["l'uscita «{name}» non c'è", "there is no output «{name}»"],
	unknownFn: ["la funzione «{name}» non c'è", "there is no function «{name}»"],
	fnNotCalled: ["«{name}» è una funzione: chiamala con ( )", "«{name}» is a function: call it with ( )"],
	arity: ["«{name}» vuole {n} valori, ne hai dati {got}", "«{name}» takes {n} values, {got} given"],
	arityRange: ["«{name}» vuole da {min} a {max} valori, ne hai dati {got}", "«{name}» takes {min} to {max} values, {got} given"],
	arityMin: ["«{name}» vuole almeno {min} valori, ne hai dati {got}", "«{name}» takes at least {min} values, {got} given"],
	assignParam: ["«{name}» è un param: si cambia nelle impostazioni del blocco, non nello script", "«{name}» is a param: change it in the block's settings, not in the script"],
	assignFn: ["«{name}» è una funzione, non una variabile", "«{name}» is a function, not a variable"],
	needPulse: ["out.{name} è un pulse: scrivi out.{name} = pulse", "out.{name} is a pulse: write out.{name} = pulse"],
	notPulse: ["pulse va solo su un'uscita di tipo pulse", "pulse goes only to an output of type pulse"],
	pulseHere: ["pulse si usa solo così: out.x = pulse", "pulse is used only as out.x = pulse"],
	loopOnly: ["«{kw}» va solo dentro un ciclo", "«{kw}» goes only inside a loop"],
	dup: ["«{name}» c'è già", "«{name}» exists already"],
	dupHandler: ["c'è già un on {name}", "there is an on {name} already"],
	shadow: ["«{name}» è già {what}: usa un altro nome", "«{name}» is already {what}: use another name"],
	aState: ["uno state", "a state"],
	aParam: ["un param", "a param"],
	builtinName: ["«{name}» è una funzione di serie: usa un altro nome", "«{name}» is a builtin function: use another name"],
	unknownEvent: ["on {name}? Si scrive on start, on stop, on any oppure on in.<ingresso>", "on {name}? Write on start, on stop, on any or on in.<input>"],
	unknownTimer: ["nessun every o after si chiama «{name}»", "no every or after is called «{name}»"],
	fnRefOnly: ["qui serve il nome di una funzione con un solo valore", "the name of a function of one value goes here"],
	stateIn: ["in.{name} non si legge nel valore iniziale di uno state", "in.{name} cannot be read in the first value of a state"],
	stateLater: ["«{name}» è uno state dichiarato più avanti", "«{name}» is a state declared further down"],
	badName: ["nome non valido «{name}»: lettere, cifre e _, fino a 40 caratteri", "invalid name «{name}»: letters, digits and _, up to 40 characters"],
	keywordName: ["«{name}» è una parola chiave: usa un altro nome", "«{name}» is a keyword: use another name"],
	luaKeyword: ["«{name}» è una parola chiave di Lua: usa un altro nome", "«{name}» is a Lua keyword: use another name"],
	badType: ["tipo non valido «{type}»: number, text, bool, list, object, any o pulse", "invalid type «{type}»: number, text, bool, list, object, any or pulse"],
	paramPulse: ["un param non può essere pulse", "a param cannot be a pulse"],
	paramType: ["il valore di «{name}» non è un {type}", "the value of «{name}» is not a {type}"],
	literalOnly: ["qui va un valore scritto: numero, testo, true/false, nothing, lista o oggetto", "a written value goes here: number, text, true/false, nothing, list or object"],
	tooMany: ["troppi {what}: al massimo {max}", "too many {what}: at most {max}"],
	errorPort: ["«error» è la porta Exception: usa un altro nome", "«error» is the Exception port: use another name"],
	unknownDirective: ["@{name}? Si scrive -- @input, -- @output oppure -- @param", "@{name}? Write -- @input, -- @output or -- @param"],
	tooBig: ["script troppo grande: al massimo {kb} KB e {lines} righe", "script too big: at most {kb} KB and {lines} lines"],
	steps: ["troppi passi (più di {max}): forse un ciclo che non finisce", "too many steps (more than {max}): maybe a loop that never ends"],
	time: ["troppo tempo (più di {ms} ms)", "too much time (more than {ms} ms)"],
	memory: ["troppa memoria (più di {mb} MB)", "too much memory (more than {mb} MB)"],
	textLimit: ["testo troppo lungo (più di {max} caratteri)", "text too long (more than {max} characters)"],
	listLimit: ["lista troppo lunga (più di {max} elementi)", "list too long (more than {max} items)"],
	timers: ["troppi every e after attivi (al massimo {max})", "too many every and after alive (at most {max})"],
	timerShort: ["every e after vogliono almeno {min} secondi", "every and after need at least {min} seconds"],
	depth: ["troppe chiamate una dentro l'altra (più di {max})", "too many calls one inside the other (more than {max})"],
	valueDepth: ["liste e oggetti uno dentro l'altro troppo in profondità", "lists and objects nested too deep"],
	need: ["«{name}» vuole {what}, non {type}", "«{name}» wants {what}, not {type}"],
	needInt: ["«{name}» vuole un numero intero", "«{name}» wants a whole number"],
	badOp: ["{a} {op} {b} non si può fare", "{a} {op} {b} cannot be done"],
	cmp: ["{a} e {b} non si confrontano con {op}", "{a} and {b} cannot be compared with {op}"],
	noField: ["{type} non ha campi", "{type} has no fields"],
	noIndex: ["{type} non ha elementi", "{type} has no items"],
	outOfRange: ["l'indice {i} è fuori dalla lista (lunga {len})", "index {i} is out of the list (length {len})"],
	cycle: ["una lista o un oggetto non può stare dentro se stesso", "a list or object cannot go inside itself"],
	regex: ["espressione regolare non valida o troppo pesante", "invalid or too heavy regular expression"],
	badHex: ["testo esadecimale non valido", "invalid hex text"],
	outType: ["out.{name} vuole {type}, non {got}", "out.{name} wants {type}, not {got}"],
	stepZero: ["il passo non può essere 0", "the step cannot be 0"],
	notIterable: ["for … in non scorre {type}", "for … in cannot go through {type}"],
	internal: ["{msg}", "{msg}"],
	endOfLine: ["la fine della riga", "the end of the line"],
	endOfScript: ["la fine dello script", "the end of the script"],
	aName: ["un nome", "a name"],
	aValue: ["un valore", "a value"],
	ports: ["ingressi", "inputs"],
	outs: ["uscite", "outputs"],
	params: ["param", "params"]
}, Je = {
	it: {
		number: "un number",
		text: "un text",
		bool: "un bool",
		list: "una list",
		object: "un object",
		nothing: "nothing",
		function: "una funzione"
	},
	en: {
		number: "a number",
		text: "a text",
		bool: "a bool",
		list: "a list",
		object: "an object",
		nothing: "nothing",
		function: "a function"
	}
};
function D(e, t, n = {}) {
	return (qe[t] ?? [t, t])[e === "it" ? 0 : 1].replace(/\{(\w+)\}/g, (e, t) => n[t] === void 0 ? `{${t}}` : String(n[t]));
}
var Ye = (e, t) => `${e === "it" ? "riga" : "line"} ${t}: `, O = (e, t) => Je[e === "it" ? "it" : "en"][t] ?? t, Xe = class extends Error {
	constructor(e, { line: t = 0, col: n = 0, text: r = e, code: i = "error", fail: a = !1 } = {}) {
		super(e), this.name = "ScriptError", this.line = t, this.col = n, this.text = r, this.code = i, this.fail = a;
	}
}, Ze = class {
	constructor(e, t, n) {
		this.line = e?.line ?? 0, this.col = e?.col ?? 0, this.key = t, this.vars = n;
	}
};
function k(e, t, n, r, i) {
	let a = D(e, r, i);
	return {
		line: t,
		col: n,
		message: Ye(e, t) + a,
		text: a,
		code: r
	};
}
var Qe = /* @__PURE__ */ new Set([
	"**",
	"==",
	"!=",
	"<=",
	">=",
	"&&",
	"||",
	"+=",
	"-=",
	"*=",
	"/=",
	".."
]), $e = /* @__PURE__ */ new Set([..."+-*/%^<>=!?:.,()[]{};"]), A = (e) => e >= "0" && e <= "9", et = (e) => e >= "0" && e <= "9" || e >= "a" && e <= "f" || e >= "A" && e <= "F", tt = (e) => e >= "a" && e <= "z" || e >= "A" && e <= "Z" || e === "_", nt = (e) => tt(e) || A(e), rt = {
	n: "\n",
	t: "	",
	r: "\r",
	"\"": "\"",
	"\\": "\\",
	"{": "{",
	"}": "}",
	0: "\0"
};
function it(e, { from: t = 0, to: n = e.length, line: r = 1, col: i = 1, comments: a = !1 } = {}) {
	let o = [], s = [], c = /* @__PURE__ */ new Map(), l = t, u = t - (i - 1), d = (e, t, n, i) => {
		let a = {
			t: e,
			v: t,
			from: n,
			to: l,
			line: r,
			col: n - u + 1
		};
		return i && Object.assign(a, i), o.push(a), a;
	}, f = (e, t, n) => s.push({
		line: r,
		col: e - u + 1,
		key: t,
		vars: n
	});
	for (; l < n;) {
		let t = e[l];
		if (t === "\n") {
			l++, d("nl", "\n", l - 1), r++, u = l;
			continue;
		}
		if (t === " " || t === "	" || t === "\r" || t === "\f" || t === "\v" || t === "\xA0" || t === "﻿") {
			l++;
			continue;
		}
		let i = l;
		if (t === "#" || t === "/" && e[l + 1] === "/") {
			for (; l < n && e[l] !== "\n";) l++;
			let o = e.slice(i + (t === "#" ? 1 : 2), l).trim();
			c.set(r, o), a && d("comment", o, i);
			continue;
		}
		if (t === "/" && e[l + 1] === "*") {
			let t = e.indexOf("*/", l + 2), o = t >= 0 && t + 2 <= n;
			o || f(i, "unterminatedComment"), l = o ? t + 2 : n;
			let s = e.slice(i + 2, o ? l - 2 : l).trim();
			c.has(r) || c.set(r, s.replace(/\s*\n\s*/g, " ")), a && d("comment", s, i);
			let p = 0;
			for (let t = i; t < l; t++) e[t] === "\n" && (p++, u = t + 1);
			p && (d("nl", "\n", l), r += p);
			continue;
		}
		if (A(t)) {
			let r;
			if (t === "0" && (e[l + 1] === "x" || e[l + 1] === "X") && et(e[l + 2] ?? "")) {
				for (l += 2; l < n && et(e[l]);) l++;
				r = parseInt(e.slice(i + 2, l), 16);
			} else {
				for (; l < n && A(e[l]);) l++;
				if (e[l] === "." && A(e[l + 1] ?? "")) for (l++; l < n && A(e[l]);) l++;
				if ((e[l] === "e" || e[l] === "E") && (A(e[l + 1] ?? "") || (e[l + 1] === "+" || e[l + 1] === "-") && A(e[l + 2] ?? ""))) for (l += 2; l < n && A(e[l]);) l++;
				r = Number(e.slice(i, l));
			}
			d("num", r, i);
			continue;
		}
		if (t === "\"") {
			l++;
			let t = [], a = "";
			for (;;) {
				if (l >= n || e[l] === "\n") {
					f(i, "unterminated");
					break;
				}
				let o = e[l];
				if (o === "\"") {
					l++;
					break;
				}
				if (o === "\\") {
					let t = e[l + 1] ?? "";
					if (t in rt) {
						a += rt[t], l += 2;
						continue;
					}
					if (t === "u") {
						let t = /^u([0-9a-fA-F]{4})|^u\{([0-9a-fA-F]{1,6})\}/.exec(e.slice(l + 1, l + 11));
						if (t) {
							let e = parseInt(t[1] ?? t[2], 16);
							a += e <= 1114111 ? String.fromCodePoint(e) : "", l += 1 + t[0].length;
							continue;
						}
					}
					f(l, "badEscape", { c: t }), l += t && t !== "\n" ? 2 : 1;
				} else if (o === "{") {
					let i = l + 1, o = 1;
					for (; i < n && e[i] !== "\n";) {
						let t = e[i];
						if (t === "\"") {
							for (i++; i < n && e[i] !== "\"" && e[i] !== "\n";) e[i] === "\\" && i++, i++;
							i++;
						} else {
							if (t === "{") o++;
							else if (t === "}" && --o === 0) break;
							i++;
						}
					}
					if (o !== 0) {
						f(l, "interp"), l = i;
						continue;
					}
					a && t.push(a), a = "", t.push({
						from: l + 1,
						to: i,
						line: r,
						col: l + 1 - u + 1
					}), l = i + 1;
				} else a += o, l++;
			}
			(a || !t.length) && t.push(a);
			let o = t.some((e) => typeof e != "string");
			d("str", o ? null : t.join(""), i, o ? { parts: t } : null);
			continue;
		}
		if (tt(t)) {
			for (; l < n && nt(e[l]);) l++;
			let t = e.slice(i, l);
			if ((t === "in" || t === "out") && e[l] === "." && l + 1 < n && tt(e[l + 1])) {
				l++;
				let r = l;
				for (; l < n && nt(e[l]);) l++;
				d("port", e.slice(r, l), i, { dir: t });
				continue;
			}
			d(Ge.has(t) ? "kw" : "name", t, i);
			continue;
		}
		let o = e.slice(l, l + 2);
		Qe.has(o) ? (l += 2, d("op", o, i)) : $e.has(t) ? (l++, d("op", t, i)) : (f(i, "badChar", { c: t }), l++);
	}
	return o.push({
		t: "eof",
		v: null,
		from: l,
		to: l,
		line: r,
		col: l - u + 1
	}), {
		tokens: o,
		errors: s,
		notes: c
	};
}
function at(e, t) {
	let n = e[t];
	if (n.t === "num") return {
		v: n.v,
		j: t + 1
	};
	if (n.t === "op" && n.v === "-" && e[t + 1]?.t === "num") return {
		v: -e[t + 1].v,
		j: t + 2
	};
	if (n.t === "str" && !n.parts) return {
		v: n.v,
		j: t + 1
	};
	if (n.t === "kw" && n.v === "true") return {
		v: !0,
		j: t + 1
	};
	if (n.t === "kw" && n.v === "false") return {
		v: !1,
		j: t + 1
	};
	if (n.t === "kw" && n.v === "nothing") return {
		v: null,
		j: t + 1
	};
	if (n.t === "op" && n.v === "[") {
		let n = [];
		if (t++, e[t].t === "op" && e[t].v === "]") return {
			v: n,
			j: t + 1
		};
		for (;;) {
			let r = at(e, t);
			if (!r) return null;
			if (n.push(r.v), t = r.j, e[t].t === "op" && e[t].v === ",") t++;
			else return e[t].t === "op" && e[t].v === "]" ? {
				v: n,
				j: t + 1
			} : null;
		}
	}
	if (n.t === "op" && n.v === "{") {
		let n = {};
		if (t++, e[t].t === "op" && e[t].v === "}") return {
			v: n,
			j: t + 1
		};
		for (;;) {
			let r = e[t], i;
			if (r.t === "name" || r.t === "kw") i = r.v;
			else if (r.t === "str" && !r.parts) i = r.v;
			else if (r.t === "num") i = String(r.v);
			else return null;
			if (e[t + 1].t !== "op" || e[t + 1].v !== ":") return null;
			let a = at(e, t + 2);
			if (!a) return null;
			if (ft(n, i, a.v), t = a.j, e[t].t === "op" && e[t].v === ",") t++;
			else return e[t].t === "op" && e[t].v === "}" ? {
				v: n,
				j: t + 1
			} : null;
		}
	}
	return null;
}
var ot = {
	number: 0,
	text: "",
	bool: !1,
	list: [],
	object: {},
	any: null
};
function st(e, t) {
	return t === "any" || e === null || B(e) === t;
}
function ct(e, t) {
	let { tokens: n, notes: r } = e, i = {
		inputs: [],
		outputs: [],
		params: []
	}, a = [], o = {
		inputs: /* @__PURE__ */ new Set(),
		outputs: /* @__PURE__ */ new Set(),
		params: /* @__PURE__ */ new Set()
	}, s = 0;
	for (let e = 0; e < n.length; e++) {
		let c = n[e];
		if (c.t === "op") {
			c.v === "{" || c.v === "(" || c.v === "[" ? s++ : (c.v === "}" || c.v === ")" || c.v === "]") && (s = Math.max(0, s - 1));
			continue;
		}
		if (s !== 0 || c.t !== "kw" || ![
			"input",
			"output",
			"param"
		].includes(c.v) || e > 0 && n[e - 1].t !== "nl" && (n[e - 1].t !== "op" || n[e - 1].v !== ";")) continue;
		let l = (e, n, r) => a.push(k(t, e.line, e.col, n, r)), u = c.v === "input" ? "inputs" : c.v === "output" ? "outputs" : "params", d = n[e + 1], f = e + 2, p = () => {
			for (; n[f] && n[f].t !== "nl" && n[f].t !== "eof" && (n[f].t !== "op" || n[f].v !== ";");) f++;
			e = f - 1;
		};
		if (d.t !== "name") {
			d.t === "kw" ? l(d, "keywordName", { name: d.v }) : l(d, "expected", {
				what: D(t, "aName"),
				tok: j(t, d)
			}), p();
			continue;
		}
		if (!Ke.test(d.v)) {
			l(d, "badName", { name: d.v }), p();
			continue;
		}
		let m = null, h = n[f];
		if (h.t === "name" || h.t === "kw" && h.v === "pulse") {
			if (m = h.v, f++, !He.includes(m)) {
				l(h, "badType", { type: m }), p();
				continue;
			}
			if (u === "params" && !Ue.has(m)) {
				l(h, "paramPulse"), p();
				continue;
			}
		}
		let g, _ = !1;
		if (u === "params" && n[f].t === "op" && n[f].v === "=") {
			let e = at(n, f + 1);
			if (!e) {
				l(n[f + 1], "literalOnly"), p();
				continue;
			}
			g = e.v, _ = !0, f = e.j;
		}
		let v = n[f];
		if (v.t !== "nl" && v.t !== "eof" && (v.t !== "op" || v.v !== ";")) {
			l(v, "unexpected", { tok: j(t, v) }), p();
			continue;
		}
		if (e = f - 1, u === "outputs" && d.v === "error") {
			l(d, "errorPort");
			continue;
		}
		if (o[u].has(d.v)) {
			l(d, "dup", { name: d.v });
			continue;
		}
		if (i[u].length >= E.ports) {
			l(d, "tooMany", {
				what: D(t, u === "inputs" ? "ports" : u === "outputs" ? "outs" : "params"),
				max: E.ports
			});
			continue;
		}
		o[u].add(d.v);
		let y = r.get(c.line) ?? "";
		if (u === "params") {
			if (m ??= _ ? g === null ? "any" : B(g) : "any", Ue.has(m) || (m = "any"), _ || (g = H(ot[m])), !st(g, m)) {
				l(d, "paramType", {
					name: d.v,
					type: m
				});
				continue;
			}
			i.params.push({
				name: d.v,
				type: m,
				value: g,
				line: c.line,
				note: y
			});
		} else i[u].push({
			name: d.v,
			type: m ?? "any",
			line: c.line,
			...y && { note: y }
		});
	}
	return {
		header: i,
		errors: a
	};
}
function j(e, t) {
	return t ? t.t === "nl" ? D(e, "endOfLine") : t.t === "eof" ? D(e, "endOfScript") : t.t === "str" ? "«\"…\"»" : t.t === "port" ? `«${t.dir}.${t.v}»` : `«${t.v}»` : "";
}
var M = (e, t, n) => ({
	k: e,
	line: t.line,
	col: t.col,
	...n
}), lt = /* @__PURE__ */ new Set([
	"==",
	"!=",
	"<",
	"<=",
	">",
	">="
]), ut = /* @__PURE__ */ new Set([
	"=",
	"+=",
	"-=",
	"*=",
	"/="
]), dt = class e {
	constructor(e, t, n) {
		this.toks = e.tokens, this.src = t, this.lang = n, this.pos = 0, this.paren = 0, this.depth = 0, this.errors = [];
	}
	#e() {
		let e = this.pos;
		if (this.paren > 0) for (; this.toks[e].t === "nl";) e++;
		return e;
	}
	peek() {
		return this.toks[this.#e()];
	}
	next() {
		let e = this.#e();
		return this.pos = Math.min(e + 1, this.toks.length - 1), this.toks[e];
	}
	is(e, t) {
		let n = this.peek();
		return n.t === e && (t === void 0 || n.v === t);
	}
	isOp(e) {
		return this.is("op", e);
	}
	isKw(e) {
		return this.is("kw", e);
	}
	eat(e, t) {
		return this.is(e, t) ? this.next() : null;
	}
	fail(e, t, n) {
		throw new Ze(e, t, n);
	}
	expect(e, t, n) {
		if (this.is(e, t)) return this.next();
		let r = this.peek();
		return this.fail(r, "expected", {
			what: n ?? `«${t}»`,
			tok: j(this.lang, r)
		});
	}
	expectName() {
		let e = this.peek();
		return e.t === "name" ? this.next() : (e.t === "kw" && this.fail(e, "keywordName", { name: e.v }), this.fail(e, "expected", {
			what: D(this.lang, "aName"),
			tok: j(this.lang, e)
		}));
	}
	record(e) {
		this.errors.push(k(this.lang, e.line, e.col, e.key, e.vars));
	}
	atEnd() {
		let e = this.peek();
		return e.t === "nl" || e.t === "eof" || e.t === "op" && (e.v === "}" || e.v === ";");
	}
	endStmt() {
		let e = this.peek();
		this.toks[this.pos - 1]?.t === "op" && this.toks[this.pos - 1].v === "}" && this.pos > 0 ? e.t === "op" && e.v === ";" && this.next() : e.t === "nl" || e.t === "op" && e.v === ";" ? this.next() : e.t === "eof" || e.t === "op" && e.v === "}" || this.fail(e, "unexpected", { tok: j(this.lang, e) });
	}
	skipSeps() {
		for (; this.toks[this.pos].t === "nl" || this.toks[this.pos].t === "op" && this.toks[this.pos].v === ";";) this.pos++;
	}
	syncTop(e) {
		this.paren = 0;
		let t = 0;
		for (let n = e; n < this.toks.length; n++) {
			let r = this.toks[n];
			if (r.t === "eof") {
				this.pos = n;
				return;
			}
			if (r.t === "op" && (r.v === "{" || r.v === "(" || r.v === "[")) t++;
			else if (r.t === "op" && (r.v === "}" || r.v === ")" || r.v === "]")) t--;
			else if (r.t === "nl" && t <= 0 && n > e) {
				this.pos = n + 1;
				return;
			}
		}
	}
	syncStmt() {
		this.paren = 0;
		let e = 0;
		for (; this.toks[this.pos].t !== "eof";) {
			let t = this.toks[this.pos];
			if (t.t === "op" && (t.v === "{" || t.v === "(" || t.v === "[")) e++;
			else if (t.t === "op" && (t.v === "}" || t.v === ")" || t.v === "]")) {
				if (e === 0 && t.v === "}") return;
				e--;
			} else if (t.t === "nl" && e <= 0) {
				this.pos++;
				return;
			}
			this.pos++;
		}
	}
	program() {
		let e = {
			states: [],
			fns: [],
			handlers: [],
			timers: []
		};
		for (this.skipSeps(); !this.is("eof");) {
			let t = this.pos;
			try {
				this.top(e);
			} catch (e) {
				if (!(e instanceof Ze)) throw e;
				this.record(e), this.syncTop(t);
			}
			if (this.errors.length >= 50) break;
			this.skipSeps();
		}
		return e;
	}
	top(e) {
		let t = this.peek();
		if (t.t === "kw") switch (t.v) {
			case "input":
			case "output":
			case "param":
				for (; !["nl", "eof"].includes(this.toks[this.pos].t) && (this.toks[this.pos].t !== "op" || this.toks[this.pos].v !== ";");) this.pos++;
				return;
			case "state": {
				this.next();
				let t = this.expectName(), n = this.eat("op", "=") ? this.expr() : null;
				this.endStmt(), e.states.push({
					name: t.v,
					init: n,
					line: t.line,
					col: t.col
				});
				return;
			}
			case "fn": {
				this.next();
				let t = this.expectName();
				this.expect("op", "(", "«(»"), this.paren++;
				let n = [];
				if (!this.isOp(")")) for (;;) {
					let e = this.expectName();
					if (n.push({
						name: e.v,
						line: e.line,
						col: e.col
					}), !this.eat("op", ",")) break;
				}
				this.expect("op", ")", "«)»"), this.paren--;
				let r = this.block();
				this.endStmt(), e.fns.push({
					name: t.v,
					params: n,
					body: r,
					line: t.line,
					col: t.col
				});
				return;
			}
			case "on": {
				this.next();
				let t = this.peek(), n, r = null;
				t.t === "port" && t.dir === "in" ? (n = "input", r = t.v) : t.t === "name" && [
					"start",
					"stop",
					"any"
				].includes(t.v) ? n = t.v : this.fail(t, "unknownEvent", { name: t.t === "port" ? `${t.dir}.${t.v}` : t.v ?? "" }), this.next();
				let i = this.block();
				this.endStmt(), e.handlers.push({
					kind: n,
					name: r,
					body: i,
					line: t.line,
					col: t.col
				});
				return;
			}
			case "every":
			case "after":
				e.timers.push(this.timer());
				return;
			case "let":
			case "if":
			case "for":
			case "while":
			case "log":
			case "fail":
			case "return":
			case "cancel":
			case "break":
			case "continue": this.fail(t, "topLevel");
		}
		this.fail(t, "topLevel");
	}
	block() {
		let e = this.pos;
		for (; this.toks[e].t === "nl";) e++;
		this.toks[e].t === "op" && this.toks[e].v === "{" && (this.pos = e);
		let t = this.expect("op", "{", "«{»"), n = this.paren;
		this.paren = 0;
		let r = [];
		for (;;) {
			if (this.skipSeps(), this.isOp("}")) {
				this.next();
				break;
			}
			this.is("eof") && (this.paren = n, this.fail(this.peek(), "expected", {
				what: "«}»",
				tok: j(this.lang, this.peek())
			}));
			try {
				r.push(this.stmt());
			} catch (e) {
				if (!(e instanceof Ze) || (this.record(e), this.syncStmt(), this.errors.length >= 50)) throw e;
			}
		}
		return this.paren = n, {
			k: "block",
			body: r,
			line: t.line,
			col: t.col
		};
	}
	timer() {
		let e = this.next(), t = this.expr(), n = null;
		this.eat("kw", "as") && (n = this.expectName().v);
		let r = this.block();
		return this.endStmt(), M("timer", e, {
			every: e.v === "every",
			ms: t,
			name: n,
			body: r
		});
	}
	stmt() {
		let e = this.peek();
		if (e.t === "kw") switch (e.v) {
			case "let": {
				this.next();
				let e = this.expectName(), t = this.eat("op", "=") ? this.expr() : null;
				return this.endStmt(), M("let", e, {
					name: e.v,
					init: t
				});
			}
			case "if": {
				this.next();
				let t = [[this.expr(), this.block()]], n = null;
				for (;;) {
					let e = this.pos;
					for (; this.toks[e].t === "nl";) e++;
					if (this.toks[e].t === "kw" && this.toks[e].v === "else") {
						if (this.pos = e + 1, this.eat("kw", "if")) {
							t.push([this.expr(), this.block()]);
							continue;
						}
						n = this.block();
					}
					break;
				}
				return this.endStmt(), M("if", e, {
					branches: t,
					other: n
				});
			}
			case "for": {
				this.next();
				let t = this.expectName().v, n = this.eat("op", ",") ? this.expectName().v : null;
				this.expect("kw", "in", "«in»");
				let r = this.expr(), i = this.block();
				return this.endStmt(), M("for", e, {
					a: t,
					b: n,
					iter: r,
					body: i
				});
			}
			case "while": {
				this.next();
				let t = this.expr(), n = this.block();
				return this.endStmt(), M("while", e, {
					cond: t,
					body: n
				});
			}
			case "break":
			case "continue": return this.next(), this.endStmt(), M(e.v, e, {});
			case "return": {
				this.next();
				let t = this.atEnd() ? null : this.expr();
				return this.endStmt(), M("return", e, { value: t });
			}
			case "every":
			case "after": return this.timer();
			case "cancel": {
				this.next();
				let t = this.expectName();
				return this.endStmt(), M("cancel", e, { name: t.v });
			}
			case "log":
			case "fail": {
				this.next();
				let t = this.expr();
				return this.endStmt(), M(e.v, e, { e: t });
			}
			case "input":
			case "output":
			case "param":
			case "state":
			case "fn":
			case "on": this.fail(e, "notHere", { kw: e.v });
		}
		if (e.t === "port" && e.dir === "out") {
			this.next(), this.expect("op", "=", "«=»");
			let t = this.isKw("pulse") ? M("pulse", this.next(), {}) : this.expr();
			return this.endStmt(), M("out", e, {
				name: e.v,
				value: t
			});
		}
		let t = this.expr(), n = this.peek();
		if (n.t === "op" && ut.has(n.v)) {
			t.k === "in" && this.fail(t, "readOnlyIn", { name: t.name }), [
				"name",
				"idx",
				"fld"
			].includes(t.k) || this.fail(n, "badTarget"), this.next();
			let e = this.expr();
			return this.endStmt(), M("set", t, {
				target: t,
				op: n.v,
				value: e
			});
		}
		return t.k !== "call" && this.fail(e, "noEffect"), this.endStmt(), M("expr", t, { e: t });
	}
	nest(e) {
		++this.depth > 200 && (this.depth = 0, this.fail(this.peek(), "nesting"));
		try {
			return e();
		} finally {
			this.depth--;
		}
	}
	expr() {
		return this.nest(() => this.ternary());
	}
	ternary() {
		let e = this.or();
		if (this.isOp("?")) {
			let t = this.next(), n = this.nest(() => this.ternary());
			return this.expect("op", ":", "«:»"), M("cond", t, {
				c: e,
				a: n,
				b: this.nest(() => this.ternary())
			});
		}
		return e;
	}
	or() {
		let e = this.and();
		for (; this.isKw("or") || this.isOp("||");) e = M("or", this.next(), {
			a: e,
			b: this.and()
		});
		return e;
	}
	and() {
		let e = this.cmp();
		for (; this.isKw("and") || this.isOp("&&");) e = M("and", this.next(), {
			a: e,
			b: this.cmp()
		});
		return e;
	}
	cmp() {
		let e = this.range();
		for (; this.peek().t === "op" && lt.has(this.peek().v);) {
			let t = this.next();
			e = M("bin", t, {
				op: t.v,
				a: e,
				b: this.range()
			});
		}
		return e;
	}
	range() {
		let e = this.add();
		return this.isOp("..") ? M("range", this.next(), {
			a: e,
			b: this.add()
		}) : e;
	}
	add() {
		let e = this.mul();
		for (; this.isOp("+") || this.isOp("-");) {
			let t = this.next();
			e = M("bin", t, {
				op: t.v,
				a: e,
				b: this.mul()
			});
		}
		return e;
	}
	mul() {
		let e = this.unary();
		for (; this.isOp("*") || this.isOp("/") || this.isOp("%");) {
			let t = this.next();
			e = M("bin", t, {
				op: t.v,
				a: e,
				b: this.unary()
			});
		}
		return e;
	}
	unary() {
		return this.isOp("-") ? M("neg", this.next(), { a: this.nest(() => this.unary()) }) : this.isOp("!") || this.isKw("not") ? M("not", this.next(), { a: this.nest(() => this.unary()) }) : this.pow();
	}
	pow() {
		let e = this.postfix();
		return this.isOp("**") || this.isOp("^") ? M("bin", this.next(), {
			op: "**",
			a: e,
			b: this.nest(() => this.unary())
		}) : e;
	}
	postfix() {
		let e = this.primary();
		for (;;) if (this.isOp("[")) {
			let t = this.next();
			this.paren++;
			let n = this.expr();
			this.expect("op", "]", "«]»"), this.paren--, e = M("idx", t, {
				o: e,
				i: n
			});
		} else if (this.isOp(".")) {
			let t = this.next(), n = this.next();
			n.t !== "name" && n.t !== "kw" && this.fail(n, "expected", {
				what: D(this.lang, "aName"),
				tok: j(this.lang, n)
			}), e = M("fld", t, {
				o: e,
				name: n.v
			});
		} else return e;
	}
	primary() {
		let e = this.peek();
		switch (e.t) {
			case "num": return this.next(), M("num", e, { v: e.v });
			case "str": return this.next(), e.parts ? M("interp", e, { parts: e.parts.map((e) => typeof e == "string" ? e : this.sub(e)) }) : M("str", e, { v: e.v });
			case "port": return e.dir === "out" && this.fail(e, "outRead", { name: e.v }), this.next(), M("in", e, { name: e.v });
			case "kw":
				if (e.v === "true" || e.v === "false") return this.next(), M("bool", e, { v: e.v === "true" });
				if (e.v === "nothing") return this.next(), M("nothing", e, {});
				if (e.v === "pulse") return this.next(), M("pulse", e, {});
				break;
			case "name":
				if (this.next(), this.toks[this.pos].t === "op" && this.toks[this.pos].v === "(") {
					this.next(), this.paren++;
					let t = [];
					if (!this.isOp(")")) for (; t.push(this.expr()), this.eat("op", ","););
					return this.expect("op", ")", "«)»"), this.paren--, M("call", e, {
						name: e.v,
						args: t
					});
				}
				return M("name", e, { name: e.v });
			case "op":
				if (e.v === "(") {
					this.next(), this.paren++;
					let e = this.expr();
					return this.expect("op", ")", "«)»"), this.paren--, e;
				}
				if (e.v === "[") {
					this.next(), this.paren++;
					let t = [];
					if (!this.isOp("]")) for (; !(this.isOp("]") || (t.push(this.expr()), !this.eat("op", ","))););
					return this.expect("op", "]", "«]»"), this.paren--, M("list", e, { items: t });
				}
				if (e.v === "{") {
					this.next(), this.paren++;
					let t = [];
					for (; !this.isOp("}");) {
						let e = this.next(), n;
						if (e.t === "name" || e.t === "kw" || e.t === "str" && !e.parts ? n = e.v : e.t === "num" ? n = String(e.v) : this.fail(e, "expected", {
							what: D(this.lang, "aName"),
							tok: j(this.lang, e)
						}), this.expect("op", ":", "«:»"), t.push([n, this.expr()]), !this.eat("op", ",")) break;
					}
					return this.expect("op", "}", "«}»"), this.paren--, M("obj", e, { entries: t });
				}
		}
		let t = e.t === "nl" || e.t === "eof" || e.t === "op" && [
			")",
			"]",
			"}",
			";",
			","
		].includes(e.v);
		return this.fail(e, t ? "expected" : "unexpected", {
			what: D(this.lang, "aValue"),
			tok: j(this.lang, e)
		});
	}
	sub(t) {
		let n = it(this.src, {
			from: t.from,
			to: t.to,
			line: t.line,
			col: t.col
		});
		for (let e of n.errors) this.errors.push(k(this.lang, e.line, e.col, e.key, e.vars));
		let r = new e(n, this.src, this.lang);
		r.paren = 1, r.depth = this.depth;
		let i = r.expr();
		return r.is("eof") || r.fail(r.peek(), "unexpected", { tok: j(this.lang, r.peek()) }), this.errors.push(...r.errors), i;
	}
}, N = /* @__PURE__ */ new Map();
function P(e, t, n, r, i, a, o) {
	N.set(e, {
		name: e,
		args: t,
		min: n,
		max: r,
		it: i,
		en: a,
		fn: o
	});
}
var F = (e, t, n, r, i) => ((i === "number" ? typeof r == "number" : i === "text" ? typeof r == "string" : i === "list" ? Array.isArray(r) : i !== "object" || z(r)) || e.fail(t, "need", {
	name: n,
	what: O(e.lang, i),
	type: O(e.lang, B(r))
}), r), I = (e, t, n, r) => (F(e, t, n, r, "number"), Number.isInteger(r) || e.fail(t, "needInt", { name: n }), r), L = (e, t, n, r) => P(e, "x", 1, 1, t, n, ([t], n, i) => r(F(n, i, e, t, "number"))), R = (e, t, n, r) => {
	let i = r.length === 1 && Array.isArray(r[0]) ? r[0] : r;
	for (let r of i) F(e, t, n, r, "number");
	return i;
};
L("abs", "Valore assoluto", "Absolute value", Math.abs), L("floor", "Arrotonda per difetto", "Rounds down", Math.floor), L("ceil", "Arrotonda per eccesso", "Rounds up", Math.ceil), L("sqrt", "Radice quadrata", "Square root", Math.sqrt), L("exp", "e elevato a x", "e to the power of x", Math.exp), L("ln", "Logaritmo naturale", "Natural logarithm", Math.log), L("log10", "Logaritmo in base 10", "Base-10 logarithm", Math.log10), L("sin", "Seno (radianti)", "Sine (radians)", Math.sin), L("cos", "Coseno (radianti)", "Cosine (radians)", Math.cos), L("tan", "Tangente (radianti)", "Tangent (radians)", Math.tan), P("min", "a, b, … | list", 1, Infinity, "Il più piccolo", "The smallest", (e, t, n) => {
	let r = R(t, n, "min", e);
	return r.length ? Math.min(...r) : null;
}), P("max", "a, b, … | list", 1, Infinity, "Il più grande", "The largest", (e, t, n) => {
	let r = R(t, n, "max", e);
	return r.length ? Math.max(...r) : null;
}), P("round", "x, digits?", 1, 2, "Arrotonda (con digits cifre decimali)", "Rounds (to digits decimals)", ([e, t], n, r) => {
	if (F(n, r, "round", e, "number"), t == null) return Math.round(e);
	let i = 10 ** Math.max(0, Math.min(15, I(n, r, "round", t)));
	return Math.round(e * i) / i;
}), P("pow", "x, y", 2, 2, "x elevato a y", "x to the power of y", ([e, t], n, r) => F(n, r, "pow", e, "number") ** F(n, r, "pow", t, "number")), P("atan2", "y, x", 2, 2, "Angolo di (x, y) in radianti", "Angle of (x, y) in radians", ([e, t], n, r) => Math.atan2(F(n, r, "atan2", e, "number"), F(n, r, "atan2", t, "number"))), P("clamp", "x, low, high", 3, 3, "x tenuto tra low e high", "x kept between low and high", ([e, t, n], r, i) => Math.min(F(r, i, "clamp", n, "number"), Math.max(F(r, i, "clamp", t, "number"), F(r, i, "clamp", e, "number")))), P("fixed", "x, digits", 2, 2, "Il numero come testo con digits decimali", "The number as text with digits decimals", ([e, t], n, r) => F(n, r, "fixed", e, "number").toFixed(Math.max(0, Math.min(20, I(n, r, "fixed", t))))), P("pi", "", 0, 0, "Pi greco", "Pi", () => Math.PI), P("len", "x", 1, 1, "Lunghezza di un testo, una lista o un oggetto", "Length of a text, a list or an object", ([e], t, n) => typeof e == "string" || Array.isArray(e) ? e.length : z(e) ? Object.keys(e).length : e === null ? 0 : t.fail(n, "need", {
	name: "len",
	what: `${O(t.lang, "text")}, ${O(t.lang, "list")}, ${O(t.lang, "object")}`,
	type: O(t.lang, B(e))
})), P("upper", "text", 1, 1, "In maiuscolo", "In upper case", ([e], t, n) => F(t, n, "upper", e, "text").toUpperCase()), P("lower", "text", 1, 1, "In minuscolo", "In lower case", ([e], t, n) => F(t, n, "lower", e, "text").toLowerCase()), P("trim", "text", 1, 1, "Senza spazi all'inizio e alla fine", "Without spaces at both ends", ([e], t, n) => F(t, n, "trim", e, "text").trim()), P("split", "text, separator?", 1, 2, "Divide il testo in una lista", "Splits the text into a list", ([e, t], n, r) => {
	F(n, r, "split", e, "text");
	let i = t == null || t === "" ? Array.from(e) : e.split(F(n, r, "split", t, "text"));
	return n.list(i, r);
}), P("join", "list, separator?", 1, 2, "Unisce una lista in un testo", "Joins a list into a text", ([e, t], n, r) => n.text(F(n, r, "join", e, "list").map((e) => V(e)).join(t == null ? "" : F(n, r, "join", t, "text")), r)), P("contains", "text|list, x", 2, 2, "Se il testo o la lista contiene x", "Whether the text or the list contains x", ([e, t], n, r) => typeof e == "string" ? e.includes(V(t)) : Array.isArray(e) ? e.some((e) => U(e, t)) : n.fail(r, "need", {
	name: "contains",
	what: `${O(n.lang, "text")}, ${O(n.lang, "list")}`,
	type: O(n.lang, B(e))
})), P("startsWith", "text, start", 2, 2, "Se il testo comincia così", "Whether the text starts so", ([e, t], n, r) => F(n, r, "startsWith", e, "text").startsWith(V(t))), P("endsWith", "text, end", 2, 2, "Se il testo finisce così", "Whether the text ends so", ([e, t], n, r) => F(n, r, "endsWith", e, "text").endsWith(V(t))), P("replace", "text, what, with", 3, 3, "Sostituisce ogni what con with", "Replaces every what with with", ([e, t, n], r, i) => {
	F(r, i, "replace", e, "text");
	let a = V(t);
	return a === "" ? e : r.text(e.split(a).join(V(n)), i);
}), P("indexOf", "text|list, x", 2, 2, "Dove si trova x (-1 se non c'è)", "Where x is (-1 if absent)", ([e, t], n, r) => typeof e == "string" ? e.indexOf(V(t)) : Array.isArray(e) ? e.findIndex((e) => U(e, t)) : n.fail(r, "need", {
	name: "indexOf",
	what: `${O(n.lang, "text")}, ${O(n.lang, "list")}`,
	type: O(n.lang, B(e))
})), P("slice", "text|list, start, end?", 2, 3, "Una parte del testo o della lista (indici negativi dalla fine)", "Part of the text or list (negative indexes from the end)", ([e, t, n], r, i) => (I(r, i, "slice", t), n != null && I(r, i, "slice", n), typeof e == "string" || Array.isArray(e) ? e.slice(t, n ?? void 0) : r.fail(i, "need", {
	name: "slice",
	what: `${O(r.lang, "text")}, ${O(r.lang, "list")}`,
	type: O(r.lang, B(e))
}))), P("substr", "text, start, length?", 2, 3, "length caratteri da start", "length characters from start", ([e, t, n], r, i) => {
	F(r, i, "substr", e, "text"), I(r, i, "substr", t);
	let a = t < 0 ? Math.max(0, e.length + t) : t;
	return n == null ? e.slice(a) : e.slice(a, a + Math.max(0, I(r, i, "substr", n)));
}), P("pad", "text, width, char?", 2, 3, "Allunga il testo fino a width (a sinistra; width negativo: a destra)", "Pads the text to width (left; negative width: right)", ([e, t, n], r, i) => {
	let a = V(e);
	I(r, i, "pad", t), Math.abs(t) > E.text && r.fail(i, "textLimit", { max: E.text });
	let o = n == null || n === "" ? " " : V(n);
	return r.text(t >= 0 ? a.padStart(t, o) : a.padEnd(-t, o), i);
}), P("match", "text, regex", 2, 2, "Cerca l'espressione regolare: [tutto, gruppo1, …] o nothing", "Looks for the regular expression: [whole, group1, …] or nothing", ([e, t], n, r) => {
	F(n, r, "match", e, "text");
	let i = n.regex(F(n, r, "match", t, "text"), r);
	e.length > E.regexText && n.fail(r, "textLimit", { max: E.regexText }), i.lastIndex = 0;
	let a = i.exec(e);
	return a ? a.map((e) => e === void 0 ? null : e) : null;
}), P("push", "list, x, …", 2, Infinity, "Aggiunge in fondo alla lista (la cambia) e la dà", "Appends to the list (changes it) and gives it back", ([e, ...t], n, r) => {
	F(n, r, "push", e, "list");
	for (let i of t) n.noCycle(e, i, r);
	return e.length + t.length > E.list && n.fail(r, "listLimit", { max: E.list }), e.push(...t), n.note(8 * t.length, r), e;
}), P("pop", "list", 1, 1, "Toglie e dà l'ultimo elemento", "Removes and gives the last item", ([e], t, n) => (F(t, n, "pop", e, "list"), e.length ? e.pop() : null)), P("insert", "list, index, x", 3, 3, "Inserisce x alla posizione index (la cambia)", "Inserts x at index (changes it)", ([e, t, n], r, i) => {
	F(r, i, "insert", e, "list"), I(r, i, "insert", t);
	let a = t < 0 ? e.length + t : t;
	return (a < 0 || a > e.length) && r.fail(i, "outOfRange", {
		i: t,
		len: e.length
	}), r.noCycle(e, n, i), e.length + 1 > E.list && r.fail(i, "listLimit", { max: E.list }), e.splice(a, 0, n), e;
}), P("remove", "list, index", 2, 2, "Toglie e dà l'elemento in index", "Removes and gives the item at index", ([e, t], n, r) => {
	F(n, r, "remove", e, "list"), I(n, r, "remove", t);
	let i = t < 0 ? e.length + t : t;
	return i >= 0 && i < e.length ? e.splice(i, 1)[0] : null;
}), P("sort", "list", 1, 1, "Una copia ordinata (numeri o testi)", "A sorted copy (numbers or texts)", ([e], t, n) => {
	F(t, n, "sort", e, "list");
	let r = new Set(e.map((e) => typeof e));
	return (r.size > 1 || r.size === 1 && !r.has("number") && !r.has("string")) && t.fail(n, "cmp", {
		a: O(t.lang, B(e[0])),
		b: O(t.lang, B(e.find((t) => typeof t != typeof e[0]) ?? e[0])),
		op: "<"
	}), [...e].sort((e, t) => e < t ? -1 : +(e > t));
}), P("reverse", "list|text", 1, 1, "Una copia al contrario", "A reversed copy", ([e], t, n) => typeof e == "string" ? Array.from(e).reverse().join("") : [...F(t, n, "reverse", e, "list")].reverse()), P("sum", "list", 1, 1, "Somma dei numeri della lista", "Sum of the list's numbers", ([e], t, n) => R(t, n, "sum", [F(t, n, "sum", e, "list")]).reduce((e, t) => e + t, 0)), P("avg", "list", 1, 1, "Media dei numeri della lista (nothing se vuota)", "Mean of the list's numbers (nothing if empty)", ([e], t, n) => {
	let r = R(t, n, "avg", [F(t, n, "avg", e, "list")]);
	return r.length ? r.reduce((e, t) => e + t, 0) / r.length : null;
}), P("keys", "object", 1, 1, "I nomi dei campi", "The names of the fields", ([e], t, n) => t.list(Object.keys(F(t, n, "keys", e, "object")), n)), P("values", "object", 1, 1, "I valori dei campi", "The values of the fields", ([e], t, n) => t.list(Object.keys(F(t, n, "values", e, "object")).map((t) => e[t]), n)), P("has", "object|list, x", 2, 2, "Se l'oggetto ha il campo x, o la lista l'elemento x", "Whether the object has field x, or the list item x", ([e, t], n, r) => z(e) ? Object.prototype.hasOwnProperty.call(e, V(t)) : Array.isArray(e) ? e.some((e) => U(e, t)) : n.fail(r, "need", {
	name: "has",
	what: `${O(n.lang, "object")}, ${O(n.lang, "list")}`,
	type: O(n.lang, B(e))
})), P("range", "from, to, step?", 2, 3, "I numeri da from a to compresi", "The numbers from from to to, both included", ([e, t, n], r, i) => {
	F(r, i, "range", e, "number"), F(r, i, "range", t, "number");
	let a = n == null ? t >= e ? 1 : -1 : F(r, i, "range", n, "number");
	a !== 0 && Number.isFinite(a) || r.fail(i, "stepZero");
	let o = Math.floor((t - e) / a) + 1;
	o > E.list && r.fail(i, "listLimit", { max: E.list });
	let s = [];
	for (let t = 0; t < o; t++) s.push(e + t * a);
	return r.list(s, i);
}), P("map", "list, function", 2, 2, "La lista con la funzione applicata a ogni elemento", "The list with the function applied to each item", ([e, t], n, r) => n.list(F(n, r, "map", e, "list").map((e) => n.callRef(t, e, r)), r)), P("filter", "list, function", 2, 2, "Gli elementi per cui la funzione dà vero", "The items for which the function gives true", ([e, t], n, r) => F(n, r, "filter", e, "list").filter((e) => pt(n.callRef(t, e, r)))), P("number", "x", 1, 1, "Il numero scritto nel testo (nothing se non lo è)", "The number written in the text (nothing if not one)", ([e]) => {
	if (typeof e == "number") return e;
	if (typeof e == "boolean") return +!!e;
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e.trim());
		return Number.isNaN(t) ? null : t;
	}
	return null;
}), P("text", "x", 1, 1, "Il valore come testo", "The value as text", ([e], t, n) => t.text(V(e), n)), P("bool", "x", 1, 1, "Vero o falso (0, \"\", nothing e false sono falsi)", "True or false (0, \"\", nothing and false are false)", ([e]) => pt(e)), P("type", "x", 1, 1, "Il tipo: number, text, bool, list, object o nothing", "The type: number, text, bool, list, object or nothing", ([e]) => B(e)), P("json", "x", 1, 1, "Il valore in JSON", "The value as JSON", ([e], t, n) => t.text(JSON.stringify(e) ?? "null", n)), P("parseJson", "text", 1, 1, "Il valore scritto in JSON (nothing se non è valido)", "The value written as JSON (nothing if invalid)", ([e], t, n) => {
	F(t, n, "parseJson", e, "text");
	try {
		return H(JSON.parse(e));
	} catch {
		return null;
	}
}), P("hex", "bytes|number|text", 1, 1, "In esadecimale: una lista di byte, un numero o un testo (UTF-8)", "As hex: a list of bytes, a number or a text (UTF-8)", ([e], t, n) => {
	if (typeof e == "number") return Math.trunc(e).toString(16);
	let r = typeof e == "string" ? Array.from(new TextEncoder().encode(e)) : F(t, n, "hex", e, "list");
	return t.text(r.map((e) => ((!Number.isInteger(e) || e < 0 || e > 255) && t.fail(n, "needInt", { name: "hex" }), e.toString(16).padStart(2, "0"))).join(""), n);
}), P("bytes", "text, from?", 1, 2, "I byte del testo (UTF-8), o di un testo esadecimale con from = \"hex\"", "The bytes of the text (UTF-8), or of a hex text with from = \"hex\"", ([e, t], n, r) => {
	if (F(n, r, "bytes", e, "text"), t === "hex") {
		let t = e.replace(/[\s:]/g, "");
		(t.length % 2 || /[^0-9a-fA-F]/.test(t)) && n.fail(r, "badHex");
		let i = [];
		for (let e = 0; e < t.length; e += 2) i.push(parseInt(t.slice(e, e + 2), 16));
		return n.list(i, r);
	}
	return n.list(Array.from(new TextEncoder().encode(e)), r);
}), P("fromBytes", "bytes", 1, 1, "Il testo (UTF-8) di una lista di byte", "The text (UTF-8) of a list of bytes", ([e], t, n) => {
	F(t, n, "fromBytes", e, "list");
	for (let r of e) (!Number.isInteger(r) || r < 0 || r > 255) && t.fail(n, "needInt", { name: "fromBytes" });
	return t.text(new TextDecoder().decode(new Uint8Array(e)), n);
}), P("now", "", 0, 0, "Adesso, in millisecondi (nei test il tempo del test)", "Now, in milliseconds (in tests the test's time)", (e, t) => t.host.now()), P("random", "from?, to?", 0, 2, "Un numero a caso da 0 a 1, o da from a to (nei test dal seme)", "A random number from 0 to 1, or from from to to (in tests from the seed)", ([e, t], n, r) => {
	let i = n.host.random();
	if (e === void 0) return i;
	let a = t === void 0 ? 0 : F(n, r, "random", e, "number");
	return a + i * (F(n, r, "random", t === void 0 ? e : t, "number") - a);
}), P("isNothing", "x", 1, 1, "Se x è nothing", "Whether x is nothing", ([e]) => e == null), Object.freeze([...N.values()].map(({ name: e, args: t, it: n, en: r }) => Object.freeze({
	name: e,
	args: t,
	it: n,
	en: r
})));
function z(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function B(e) {
	return e == null ? "nothing" : typeof e == "number" ? "number" : typeof e == "string" ? "text" : typeof e == "boolean" ? "bool" : Array.isArray(e) ? "list" : e && e.fnRef ? "function" : "object";
}
function ft(e, t, n) {
	t === "__proto__" ? Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n;
}
function pt(e) {
	return !(e === !1 || e == null || e === 0 || e === "" || Number.isNaN(e));
}
function V(e) {
	return e == null ? "" : typeof e == "string" ? e : typeof e == "number" ? Object.is(e, -0) ? "0" : String(e) : typeof e == "boolean" ? e ? "true" : "false" : JSON.stringify(e) ?? "";
}
function H(e, t = 0) {
	if (e == null) return null;
	let n = typeof e;
	if (n === "number" || n === "string" || n === "boolean") return e;
	if (n !== "object") return null;
	if (t > E.valueDepth) throw new Xe("valueDepth", { code: "valueDepth" });
	if (Array.isArray(e)) return e.map((e) => H(e, t + 1));
	if (!z(e)) return null;
	let r = {};
	for (let n of Object.keys(e)) ft(r, n, H(e[n], t + 1));
	return r;
}
function U(e, t, n = 0) {
	if (e === t) return !0;
	if (e === void 0 && (e = null), t === void 0 && (t = null), e === null || t === null) return e === t;
	if (typeof e == "number" && typeof t == "number") return Number.isNaN(e) && Number.isNaN(t);
	if (typeof e != "object" || typeof t != "object" || n > E.valueDepth || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e)) return e.length === t.length && e.every((e, r) => U(e, t[r], n + 1));
	let r = Object.keys(e), i = Object.keys(t);
	return r.length === i.length && r.every((r) => Object.prototype.hasOwnProperty.call(t, r) && U(e[r], t[r], n + 1));
}
var W = class {
	constructor(e, t) {
		this.parent = e, this.vars = /* @__PURE__ */ new Set(), this.ctx = t ?? e?.ctx;
	}
	has(e) {
		for (let t = this; t; t = t.parent) if (t.vars.has(e)) return !0;
		return !1;
	}
	all() {
		let e = [];
		for (let t = this; t; t = t.parent) e.push(...t.vars);
		return e;
	}
};
function mt(e, t) {
	if (Math.abs(e.length - t.length) > 2) return 3;
	let n = Array.from({ length: e.length + 1 }, (e, n) => [n, ...Array(t.length).fill(0)]);
	for (let e = 1; e <= t.length; e++) n[0][e] = e;
	for (let r = 1; r <= e.length; r++) for (let i = 1; i <= t.length; i++) n[r][i] = Math.min(n[r - 1][i] + 1, n[r][i - 1] + 1, n[r - 1][i - 1] + (e[r - 1] === t[i - 1] ? 0 : 1)), r > 1 && i > 1 && e[r - 1] === t[i - 2] && e[r - 2] === t[i - 1] && (n[r][i] = Math.min(n[r][i], n[r - 2][i - 2] + 1));
	return n[e.length][t.length];
}
function ht(e, t) {
	let n = null, r = 3;
	for (let i of new Set(t)) {
		if (i === e) continue;
		let t = mt(e, i);
		t < r && (r = t, n = i);
	}
	return r <= 2 ? n : null;
}
var gt = class {
	constructor(e, t, n) {
		this.prog = e, this.lang = n, this.errors = [], this.inputs = new Map(t.inputs.map((e) => [e.name, e.type])), this.outputs = new Map(t.outputs.map((e) => [e.name, e.type])), this.params = new Set(t.params.map((e) => e.name)), this.fns = /* @__PURE__ */ new Map(), this.states = /* @__PURE__ */ new Set(), this.timerNames = /* @__PURE__ */ new Set();
	}
	err(e, t, n) {
		this.errors.push(k(this.lang, e.line, e.col, t, n));
	}
	unknown(e, t, n, r) {
		let i = ht(n, r), a = k(this.lang, e.line, e.col, t, { name: n });
		i && (a.text += D(this.lang, "didYouMean", { s: i }), a.message = Ye(this.lang, e.line) + a.text), this.errors.push(a);
	}
	run() {
		let e = this.prog;
		for (let t of e.fns) N.has(t.name) ? this.err(t, "builtinName", { name: t.name }) : this.fns.has(t.name) ? this.err(t, "dup", { name: t.name }) : this.fns.set(t.name, t);
		let t = (e) => {
			if (e && typeof e == "object") {
				e.k === "timer" && e.name && this.timerNames.add(e.name);
				for (let n of Object.values(e)) Array.isArray(n) ? n.forEach((e) => Array.isArray(e) ? e.forEach(t) : t(e)) : n && typeof n == "object" && n.k && t(n);
			}
		};
		[
			...e.timers,
			...e.fns.map((e) => e.body),
			...e.handlers.map((e) => e.body)
		].forEach(t);
		for (let t of e.states) this.states.has(t.name) ? this.err(t, "dup", { name: t.name }) : this.params.has(t.name) ? this.err(t, "shadow", {
			name: t.name,
			what: D(this.lang, "aParam")
		}) : this.fns.has(t.name) && this.err(t, "shadow", {
			name: t.name,
			what: "fn"
		}), this.states.add(t.name);
		e.states.forEach((t, n) => {
			t.init && this.expr(t.init, new W(null, {
				loop: 0,
				kind: "state",
				later: e.states.slice(n).map((e) => e.name)
			}));
		});
		for (let t of e.fns) {
			let e = new W(null, {
				loop: 0,
				kind: "fn"
			});
			for (let n of t.params) e.vars.has(n.name) ? this.err(n, "dup", { name: n.name }) : this.declare(e, n.name, n);
			this.block(t.body, e, !1);
		}
		let n = /* @__PURE__ */ new Set();
		for (let t of e.handlers) {
			let e = t.kind === "input" ? `in.${t.name}` : t.kind;
			n.has(e) && this.err(t, "dupHandler", { name: e }), n.add(e);
			let r = new W(null, {
				loop: 0,
				kind: "handler"
			});
			t.kind === "input" && (this.inputs.has(t.name) || this.unknown(t, "unknownInput", t.name, [...this.inputs.keys()]), r.vars.add("value")), t.kind === "any" && (r.vars.add("port"), r.vars.add("value")), this.block(t.body, r, !1);
		}
		for (let t of e.timers) this.stmt(t, new W(null, {
			loop: 0,
			kind: "handler"
		}));
		return this.errors;
	}
	declare(e, t, n) {
		this.states.has(t) ? this.err(n, "shadow", {
			name: t,
			what: D(this.lang, "aState")
		}) : this.params.has(t) && this.err(n, "shadow", {
			name: t,
			what: D(this.lang, "aParam")
		}), e.vars.add(t);
	}
	block(e, t, n = !0) {
		let r = n ? new W(t) : t;
		for (let t of e.body) this.stmt(t, r);
	}
	stmt(e, t) {
		switch (e.k) {
			case "let":
				e.init && this.expr(e.init, t), t.vars.has(e.name) ? this.err(e, "dup", { name: e.name }) : this.declare(t, e.name, e);
				return;
			case "set": {
				let n = e.target;
				n.k === "name" ? t.has(n.name) || this.states.has(n.name) || (this.params.has(n.name) ? this.err(n, "assignParam", { name: n.name }) : this.fns.has(n.name) || N.has(n.name) ? this.err(n, "assignFn", { name: n.name }) : this.unknown(n, "unknownName", n.name, [...t.all(), ...this.states])) : this.expr(n, t), this.expr(e.value, t);
				return;
			}
			case "out": {
				let n = this.outputs.get(e.name);
				n || this.unknown(e, "unknownOutput", e.name, [...this.outputs.keys()]), e.value.k === "pulse" ? n && n !== "pulse" && this.err(e.value, "notPulse") : (n === "pulse" && this.err(e, "needPulse", { name: e.name }), this.expr(e.value, t));
				return;
			}
			case "expr":
				this.expr(e.e, t);
				return;
			case "if":
				for (let [n, r] of e.branches) this.expr(n, t), this.block(r, t);
				e.other && this.block(e.other, t);
				return;
			case "for": {
				this.expr(e.iter, t);
				let n = new W(t, {
					...t.ctx,
					loop: t.ctx.loop + 1
				});
				this.declare(n, e.a, e), e.b && this.declare(n, e.b, e), this.block(e.body, n);
				return;
			}
			case "while":
				this.expr(e.cond, t), this.block(e.body, new W(t, {
					...t.ctx,
					loop: t.ctx.loop + 1
				}));
				return;
			case "break":
			case "continue":
				t.ctx.loop || this.err(e, "loopOnly", { kw: e.k });
				return;
			case "return":
				e.value && this.expr(e.value, t);
				return;
			case "timer":
				this.expr(e.ms, t), this.block(e.body, new W(t, {
					...t.ctx,
					loop: 0,
					kind: "timer"
				}));
				return;
			case "cancel":
				this.timerNames.has(e.name) || this.unknown(e, "unknownTimer", e.name, [...this.timerNames]);
				return;
			case "log":
			case "fail":
				this.expr(e.e, t);
				return;
		}
	}
	expr(e, t) {
		switch (e.k) {
			case "num":
			case "str":
			case "bool":
			case "nothing": return;
			case "pulse":
				this.err(e, "pulseHere");
				return;
			case "interp":
				for (let n of e.parts) typeof n != "string" && this.expr(n, t);
				return;
			case "name":
				if (t.has(e.name) || this.params.has(e.name)) return;
				if (this.states.has(e.name)) {
					t.ctx.kind === "state" && t.ctx.later.includes(e.name) && this.err(e, "stateLater", { name: e.name });
					return;
				}
				if (this.fns.has(e.name) || N.has(e.name)) {
					this.err(e, "fnNotCalled", { name: e.name });
					return;
				}
				this.unknown(e, "unknownName", e.name, [
					...t.all(),
					...this.states,
					...this.params
				]);
				return;
			case "in":
				t.ctx.kind === "state" ? this.err(e, "stateIn", { name: e.name }) : this.inputs.has(e.name) || this.unknown(e, "unknownInput", e.name, [...this.inputs.keys()]);
				return;
			case "list":
				e.items.forEach((e) => this.expr(e, t));
				return;
			case "obj":
				e.entries.forEach(([, e]) => this.expr(e, t));
				return;
			case "neg":
			case "not":
				this.expr(e.a, t);
				return;
			case "bin":
			case "and":
			case "or":
			case "range":
				this.expr(e.a, t), this.expr(e.b, t);
				return;
			case "cond":
				this.expr(e.c, t), this.expr(e.a, t), this.expr(e.b, t);
				return;
			case "idx":
				this.expr(e.o, t), this.expr(e.i, t);
				return;
			case "fld":
				this.expr(e.o, t);
				return;
			case "call": {
				let n = this.fns.get(e.name), r = n ? null : N.get(e.name);
				if (n) e.args.length !== n.params.length && this.err(e, "arity", {
					name: e.name,
					n: n.params.length,
					got: e.args.length
				});
				else if (r) {
					let t = e.args.length;
					(t < r.min || t > r.max) && (r.min === r.max ? this.err(e, "arity", {
						name: e.name,
						n: r.min,
						got: t
					}) : r.max === Infinity ? this.err(e, "arityMin", {
						name: e.name,
						min: r.min,
						got: t
					}) : this.err(e, "arityRange", {
						name: e.name,
						min: r.min,
						max: r.max,
						got: t
					}));
				} else this.unknown(e, "unknownFn", e.name, [...this.fns.keys(), ...N.keys()]);
				e.args.forEach((r, i) => {
					(e.name === "map" || e.name === "filter") && !n && i === 1 ? r.k === "name" && !t.has(r.name) && !this.states.has(r.name) && !this.params.has(r.name) && (this.fns.has(r.name) && this.fns.get(r.name).params.length === 1 || N.has(r.name) && N.get(r.name).min <= 1 && N.get(r.name).max >= 1) ? r.fnRef = !0 : this.err(r, "fnRefOnly") : this.expr(r, t);
				});
			}
		}
	}
};
function _t(e, t) {
	let n = e.split("\n").length;
	return e.length > E.sourceBytes || n > E.lines ? [k(t, 1, 1, "tooBig", {
		kb: Math.round(E.sourceBytes / 1024),
		lines: E.lines
	})] : null;
}
function vt(e, { lang: t = "it" } = {}) {
	let n = String(e ?? ""), r = _t(n, t), i = it(n), { header: a, errors: o } = ct(i, t);
	if (r) return {
		ok: !1,
		header: a,
		errors: r,
		program: null
	};
	let s = i.errors.map((e) => k(t, e.line, e.col, e.key, e.vars));
	s.push(...o);
	let c = new dt(i, n, t), l;
	try {
		l = c.program();
	} catch (e) {
		if (!(e instanceof Ze)) throw e;
		c.record(e), l = {
			states: [],
			fns: [],
			handlers: [],
			timers: []
		};
	}
	s.push(...c.errors), c.errors.length || s.push(...new gt(l, a, t).run()), s.sort((e, t) => e.line - t.line || e.col - t.col);
	let u = s.length === 0;
	return {
		ok: u,
		header: a,
		errors: s,
		program: u ? {
			kind: "logic-script",
			header: a,
			...l
		} : null
	};
}
// modules/debugger/ide/forms.js
async function yt(e) {
	let t = e.ws, n = [];
	if (t?.project) for (let [e, r] of Object.entries(t.project.data.schemas ?? {})) {
		let i = await t.doc(r).catch(() => null);
		i && n.push({
			name: e,
			doc: i
		});
	}
	else if (t?.single) {
		let t = e.tabs.find((e) => e.kind === "schema");
		t && n.push({
			name: t.view.name,
			doc: t.doc ?? t.view.doc
		});
	}
	for (let t of e.tabs) {
		if (t.kind !== "schema" || !t.view?.variant) continue;
		let e = t.view.variant.schema ?? t.view.name, r = n.find((t) => t.name === e);
		r ? r.extra = t.view.doc : n.push({
			name: e,
			doc: t.view.doc
		});
	}
	let r = [];
	for (let e of t?.windowNames?.({ extra: !0 }) ?? []) {
		let n = t.windowPath(e), i = n ? await t.doc(n).catch(() => null) : null;
		i && r.push({
			name: e,
			doc: i
		});
	}
	let i = t?.project?.data.consoles?.list?.map((e) => ({
		value: e.id,
		label: e.name
	})) ?? [{
		value: "main",
		label: x("dbg.mainConsole")
	}], a = d.lang, o = (t) => {
		if (t.label) return t.label;
		let n = t.config?.component ? s(t) : null;
		return n?.def ? `${e.label(n.def) || t.type} · ${t.config.component}` : e.label(e.blockDef(t.type)) || t.id;
	}, s = (t) => {
		let n = r.find((e) => e.name === t.config?.window)?.doc.find(t.config?.component)?.node;
		return n ? {
			def: e.componentDef(n.type),
			added: n.added ?? {
				inputs: [],
				outputs: []
			}
		} : null;
	}, c = (t) => {
		let r = n.find((e) => e.name === t);
		if (!r) return [];
		let i = /* @__PURE__ */ new Set(), a = [];
		for (let t of [r.doc, r.extra].filter(Boolean)) for (let n of t.data.blocks ?? []) {
			if (i.has(n.id)) continue;
			i.add(n.id);
			let t = e.blockDef(n.type);
			t?.role !== "drawing" && a.push({
				value: n.id,
				label: o(n),
				block: n,
				def: t
			});
		}
		let s = /* @__PURE__ */ new Map();
		for (let e of a) s.set(e.label, (s.get(e.label) ?? 0) + 1);
		for (let e of a) s.get(e.label) > 1 && (e.label = `${e.label} (${e.value})`);
		return a;
	}, l = (e, t, n) => {
		let r = c(e).find((e) => e.value === t);
		if (!r) return [];
		let i = r.def?.role === "component" ? s(r.block) : null, o = y(r.block, r.def, {
			lang: a,
			component: i
		});
		return (n === "in" ? o.inputs : o.outputs).map((e) => ({
			value: e.name,
			label: e.label === e.name ? e.name : `${e.label} (${e.name})`
		}));
	}, u = (t) => {
		let n = r.find((e) => e.name === t);
		return n ? n.doc.components((t) => e.componentDef(t)).map((t) => ({
			value: t.id,
			label: `${e.label(e.componentDef(t.type)) || t.type} · ${t.props?.label ?? t.props?.text ?? t.id}`,
			node: t
		})) : [];
	};
	return {
		schemas: n.map((e) => ({
			value: e.name,
			label: e.name
		})),
		windows: r.map((e) => ({
			value: e.name,
			label: e.name
		})),
		consoles: i,
		blocksOf: c,
		portsOfBlock: l,
		componentsOf: u,
		componentPorts: (t, n) => {
			let r = u(t).find((e) => e.value === n)?.node;
			if (!r) return [];
			let i = e.componentDef(r.type), a = [
				...i?.inputs ?? [],
				...i?.outputs ?? [],
				...(r.added?.inputs ?? []).map((e) => ({ name: e.id })),
				...(r.added?.outputs ?? []).map((e) => ({ name: e.id }))
			];
			return [...new Set(a.map((e) => e.name))].map((e) => ({
				value: e,
				label: e
			}));
		},
		names: () => {
			let e = /* @__PURE__ */ new Map();
			for (let t of n) for (let n of c(t.name)) {
				let r = n.def?.role === "component" ? s(n.block) : null, i = n.def ? y(n.block, n.def, {
					lang: a,
					component: r
				}) : {
					inputs: [],
					outputs: []
				};
				e.set(`${t.name}/${n.value}`, {
					label: n.label,
					ports: new Map([...i.inputs, ...i.outputs].map((e) => [e.name, e.label || e.name]))
				});
			}
			return e;
		}
	};
}
var G = (e, t, n = "") => r("label", { class: `ls-dbg-f ${n}`.trim() }, r("span", {}, e), t), bt = (e, t = null) => t ? [{
	value: "",
	label: t
}, ...e] : e;
function K(e, t, n) {
	let r = c({
		value: t,
		options: e.length ? e : [{
			value: "",
			label: "—"
		}],
		onChange: n
	});
	return e.some((e) => e.value === t) || (r.value = e[0]?.value ?? ""), r;
}
function xt(e, t, n) {
	let i = {
		kind: t?.kind ?? n[0],
		schema: t?.schema ?? e.schemas[0]?.value ?? "",
		block: t?.block ?? "",
		port: t?.port ?? "",
		window: t?.window ?? e.windows[0]?.value ?? "",
		component: t?.component ?? ""
	}, a = r("div", { class: "ls-dbg-target" }), o = () => {
		let t = [G(x("dbg.f.when"), K(n.map((e) => ({
			value: e,
			label: x(`dbg.kind.${e}`)
		})), i.kind, (e) => {
			i.kind = e, o();
		}))];
		if ([
			"in",
			"out",
			"start",
			"end",
			"error"
		].includes(i.kind)) {
			t.push(G(x("dbg.f.schema"), K(e.schemas, i.schema, (e) => {
				i.schema = e, i.block = "", o();
			})));
			let n = e.blocksOf(i.schema);
			if (n.some((e) => e.value === i.block) || (i.block = n[0]?.value ?? ""), t.push(G(x("dbg.f.block"), K(n, i.block, (e) => {
				i.block = e, i.port = "", o();
			}))), i.kind === "in" || i.kind === "out") {
				let n = e.portsOfBlock(i.schema, i.block, i.kind);
				n.some((e) => e.value === i.port) || (i.port = n[0]?.value ?? ""), t.push(G(x("dbg.f.port"), K(n, i.port, (e) => {
					i.port = e;
				})));
			}
		} else if (i.kind === "uiAction" || i.kind === "uiValue") {
			t.push(G(x("dbg.f.window"), K(e.windows, i.window, (e) => {
				i.window = e, i.component = "", o();
			})));
			let n = e.componentsOf(i.window);
			n.some((e) => e.value === i.component) || (i.component = n[0]?.value ?? ""), t.push(G(x("dbg.f.component"), K(n, i.component, (e) => {
				i.component = e, i.port = "", o();
			}))), t.push(G(x("dbg.f.uiPort"), K(bt(e.componentPorts(i.window, i.component), x("dbg.f.anyPort")), i.port, (e) => {
				i.port = e;
			})));
		}
		a.replaceChildren(...t);
	};
	return o(), {
		el: a,
		read: () => {
			let e = i.kind;
			return e.startsWith("program") ? { kind: e } : e === "uiAction" || e === "uiValue" ? i.window && i.component ? {
				kind: e,
				window: i.window,
				component: i.component,
				port: i.port
			} : null : !i.schema || !i.block ? null : e === "in" || e === "out" ? i.port ? {
				kind: e,
				schema: i.schema,
				block: i.block,
				port: i.port
			} : null : {
				kind: e,
				schema: i.schema,
				block: i.block
			};
		}
	};
}
function St(e, t) {
	let n = {
		mode: e?.mode ?? "always",
		op: e?.op ?? "eq",
		value: e?.value ?? "",
		script: e?.script ?? "",
		hit: t?.mode ?? "always",
		n: t?.n ?? 2
	}, i = r("div", { class: "ls-dbg-cond" }), a = () => {
		let e = [G(x("dbg.f.if"), K([
			"always",
			"form",
			"script"
		].map((e) => ({
			value: e,
			label: x(`dbg.cond.${e}`)
		})), n.mode, (e) => {
			n.mode = e, a();
		}))];
		n.mode === "form" ? (e.push(G(x("dbg.f.op"), K(Oe.map((e) => ({
			value: e,
			label: x(`dbg.opName.${e}`)
		})), n.op, (e) => {
			n.op = e, a();
		}))), n.op !== "empty" && n.op !== "changes" && e.push(G(x("dbg.f.value"), l({
			value: n.value,
			maxLength: C.text,
			onInput: (e) => {
				n.value = e;
			}
		})))) : n.mode === "script" && e.push(G(x("dbg.f.script"), l({
			value: n.script,
			mono: !0,
			maxLength: C.script,
			placeholder: x("dbg.f.scriptHint"),
			onInput: (e) => {
				n.script = e;
			}
		}), "wide")), e.push(G(x("dbg.f.hit"), K([
			"always",
			"first",
			"every"
		].map((e) => ({
			value: e,
			label: x(`dbg.hit.${e}`)
		})), n.hit, (e) => {
			n.hit = e, a();
		}))), n.hit === "every" && e.push(G(x("dbg.f.n"), l({
			type: "number",
			value: String(n.n),
			min: 1,
			onInput: (e) => {
				n.n = Number(e) || 1;
			}
		}))), i.replaceChildren(...e);
	};
	return a(), {
		el: i,
		read: () => ({
			cond: n.mode === "form" ? {
				mode: "form",
				op: n.op,
				value: n.value
			} : n.mode === "script" ? {
				mode: "script",
				script: n.script
			} : { mode: "always" },
			hit: n.hit === "every" ? {
				mode: "every",
				n: n.n
			} : { mode: n.hit }
		}),
		script: () => n.mode === "script" ? n.script : null
	};
}
function Ct(e, t) {
	let n = (t?.length ? t : [{
		do: "console",
		console: e.consoles[0]?.value ?? "main",
		level: "normal",
		text: ""
	}]).map((e) => ({ ...e })), i = r("div", { class: "ls-dbg-actions" }), o = () => {
		i.replaceChildren(...n.map((t, i) => {
			let s = [K(ke.map((e) => ({
				value: e,
				label: x(`dbg.do.${e}`)
			})), t.do, (e) => {
				n[i] = { do: e }, o();
			})];
			if (t.do === "input" || t.do === "pulse") {
				e.schemas.some((e) => e.value === t.schema) || (t.schema = e.schemas[0]?.value ?? "");
				let n = e.blocksOf(t.schema);
				n.some((e) => e.value === t.block) || (t.block = n[0]?.value ?? "");
				let r = e.portsOfBlock(t.schema, t.block, "in");
				r.some((e) => e.value === t.port) || (t.port = r[0]?.value ?? ""), s.push(G(x("dbg.f.schema"), K(e.schemas, t.schema, (e) => {
					t.schema = e, t.block = "", o();
				})), G(x("dbg.f.block"), K(n, t.block, (e) => {
					t.block = e, t.port = "", o();
				})), G(x("dbg.f.input"), K(r, t.port, (e) => {
					t.port = e;
				}))), t.do === "input" && s.push(G(x("dbg.f.value"), l({
					value: t.value ?? "",
					maxLength: C.text,
					placeholder: x("dbg.f.valueHint"),
					onInput: (e) => {
						t.value = e;
					}
				})));
			} else if (t.do === "ui") {
				e.windows.some((e) => e.value === t.window) || (t.window = e.windows[0]?.value ?? "");
				let n = e.componentsOf(t.window);
				n.some((e) => e.value === t.component) || (t.component = n[0]?.value ?? "");
				let r = e.componentPorts(t.window, t.component);
				r.some((e) => e.value === t.port) || (t.port = r[0]?.value ?? ""), s.push(G(x("dbg.f.window"), K(e.windows, t.window, (e) => {
					t.window = e, t.component = "", o();
				})), G(x("dbg.f.component"), K(n, t.component, (e) => {
					t.component = e, t.port = "", o();
				})), G(x("dbg.f.uiPort"), K(r, t.port, (e) => {
					t.port = e;
				})), G(x("dbg.f.value"), l({
					value: t.value ?? "",
					maxLength: C.text,
					onInput: (e) => {
						t.value = e;
					}
				})));
			} else t.do === "message" ? s.push(G(x("dbg.f.text"), l({
				value: t.text ?? "",
				maxLength: C.text,
				placeholder: x("dbg.f.textHint"),
				onInput: (e) => {
					t.text = e;
				}
			}), "wide")) : t.do === "console" && (e.consoles.some((e) => e.value === t.console) || (t.console = e.consoles[0]?.value ?? "main"), s.push(G(x("dbg.f.console"), K(e.consoles, t.console, (e) => {
				t.console = e;
			})), G(x("dbg.f.level"), K(Ae.map((e) => ({
				value: e,
				label: x(`dbg.level.${e}`)
			})), t.level ?? "normal", (e) => {
				t.level = e;
			})), G(x("dbg.f.text"), l({
				value: t.text ?? "",
				maxLength: C.text,
				placeholder: x("dbg.f.textHint"),
				onInput: (e) => {
					t.text = e;
				}
			}), "wide")));
			let c = r("button", {
				type: "button",
				class: "ls-dbg-x",
				title: x("dbg.removeAction"),
				"aria-label": x("dbg.removeAction"),
				onclick: () => {
					n.splice(i, 1), o();
				}
			}, a("x"));
			return r("div", { class: "ls-dbg-action" }, ...s, c);
		}), n.length < C.actions ? r("button", {
			type: "button",
			class: "ls-dbg-add",
			onclick: () => {
				n.push({
					do: "console",
					console: e.consoles[0]?.value ?? "main",
					level: "normal",
					text: ""
				}), o();
			}
		}, a("plus"), x("dbg.addAction")) : null);
	};
	return o(), {
		el: i,
		read: () => n.map((e) => ({ ...e }))
	};
}
async function q(e, n, i = {}) {
	let a = xt(await yt(e), n?.on ?? i.on, Ee), s = St(n?.cond, n?.hit), c = !n || n.pause !== !1, l = r("div", { class: "ls-dbg-form" }, r("h4", {}, x("dbg.f.whenTitle")), a.el, r("h4", {}, x("dbg.f.ifTitle")), s.el, t({
		value: !c,
		label: x("dbg.f.onlyMark"),
		onChange: (e) => {
			c = !e;
		}
	})), u = await o(e.win, {
		icon: "info",
		title: x(n ? "dbg.editBreak" : "dbg.newBreak"),
		content: l,
		width: 620,
		buttons: ["cancel", {
			value: "ok",
			label: x("dbg.save"),
			primary: !0
		}],
		validate: () => a.read() ? Tt(s.script()) : x("dbg.f.incomplete")
	});
	return (u?.button ?? u) === "ok" ? {
		...n ?? {},
		enabled: n?.enabled ?? !0,
		on: a.read(),
		...s.read(),
		pause: c
	} : null;
}
async function wt(e, t, n = {}, i = 0) {
	let a = await yt(e), s = t?.name ?? "", c = xt(a, t?.on ?? n.on, De), u = St(t?.cond, t?.hit), d = Ct(a, t?.actions), f = r("div", { class: "ls-dbg-form" }, G(x("dbg.f.name"), l({
		value: s,
		maxLength: C.name,
		placeholder: x("dbg.f.namePh"),
		onInput: (e) => {
			s = e;
		}
	}), "wide"), r("h4", {}, x("dbg.f.whenTitle")), c.el, r("h4", {}, x("dbg.f.ifTitle")), u.el, r("h4", {}, x("dbg.f.thenTitle")), d.el, r("p", { class: "ls-hint" }, x("dbg.f.placeholders"))), p = await o(e.win, {
		icon: "info",
		title: x(t ? "dbg.editRule" : "dbg.newRule"),
		content: f,
		width: 720,
		buttons: ["cancel", {
			value: "ok",
			label: x("dbg.save"),
			primary: !0
		}],
		validate: () => c.read() ? d.read().length ? Tt(u.script()) : x("dbg.f.noActions") : x("dbg.f.incomplete")
	});
	return (p?.button ?? p) === "ok" ? {
		...t ?? {},
		name: s.trim() || x("dbg.ruleN", { n: i + 1 }),
		enabled: t?.enabled ?? !0,
		on: c.read(),
		...u.read(),
		actions: d.read()
	} : null;
}
function Tt(e) {
	if (e === null) return !0;
	if (!e.trim()) return x("dbg.f.noScript");
	let t = vt(Ve(e), { lang: d.lang === "it" ? "it" : "en" });
	return t.ok ? !0 : x("dbg.f.badScript", { error: t.errors[0]?.text ?? t.errors[0]?.message ?? "" });
}
// modules/debugger/ide/store.js
var Et = "debug", J = "debugger:main", Dt = 400, Ot = 120, kt = /* @__PURE__ */ new WeakMap();
function Y(e) {
	let t = kt.get(e);
	return t || (t = new jt(e), kt.set(e, t)), t;
}
var X = (e, t) => `${e}/${t}`, At = (e) => {
	let t = e.indexOf("/");
	return {
		schema: e.slice(0, t),
		block: e.slice(t + 1)
	};
}, Z = (e) => e?.variant?.schema ?? e?.name ?? null, jt = class extends e {
	studio;
	ws;
	config = T();
	events = [];
	dropped = 0;
	skipped = 0;
	stats = /* @__PURE__ */ new Map();
	rules = /* @__PURE__ */ new Map();
	hit = null;
	state = null;
	view = "events";
	names = /* @__PURE__ */ new Map();
	#e = null;
	#t = null;
	#n = null;
	#r = null;
	#i = null;
	#a = Promise.resolve();
	#o = 0;
	constructor(e) {
		super(), this.studio = e;
	}
	get program() {
		return this.studio.runner.program;
	}
	get paused() {
		return this.studio.runner.paused;
	}
	get active() {
		return !Pe(this.config);
	}
	nameOf(e, t) {
		return this.names.get(X(e, t))?.label ?? t;
	}
	portName(e, t, n) {
		return this.names.get(X(e, t))?.ports.get(n) ?? n;
	}
	async loadNames() {
		await Promise.resolve();
		try {
			this.names = (await yt(this.studio)).names();
		} catch {}
		this.emit("state");
	}
	#s() {
		let e = this.studio.ws;
		if (e?.project) return {
			parent: e.folder,
			folder: Et,
			name: `debug.${Te}`
		};
		let t = e?.single ? n.get(e.single) : null;
		return t ? {
			parent: t.parent,
			folder: null,
			name: `${t.name.replace(/\.[^.]+$/, "")}.${Te}`
		} : null;
	}
	#c() {
		let e = this.#s();
		if (!e) return null;
		let t = e.folder ? b(e.parent, e.folder)?.id : e.parent;
		return t ? b(t, e.name)?.id ?? null : null;
	}
	async load() {
		if (await Promise.resolve(), this.config = T(), this.#e = this.#c(), this.#e) try {
			this.config = ze(JSON.parse(await n.read(this.#e)));
		} catch (e) {
			this.#g(x("dbg.badFile", { message: e?.message ?? String(e) }));
		}
		this.clearRun(), this.#v();
	}
	unload() {
		this.#u(), this.config = T(), this.#e = null, this.clearRun(), this.#v();
	}
	#l() {
		clearTimeout(this.#t), this.#t = setTimeout(() => this.#u(), Dt);
	}
	#u() {
		this.#t && (clearTimeout(this.#t), this.#t = null, this.#d().catch((e) => this.#g(x("dbg.saveFailed", { message: e?.message ?? String(e) }))));
	}
	async #d() {
		let e = this.#s();
		if (e) {
			if (!this.#e || !n.get(this.#e)) {
				if (!this.active && !this.config.breakpoints.length && !this.config.rules.length) return;
				let t = e.folder ? b(e.parent, e.folder)?.id ?? n.create(e.parent, {
					type: "folder",
					name: e.folder
				}).id : e.parent;
				this.#e = b(t, e.name)?.id ?? n.create(t, {
					type: "file",
					name: e.name
				}).id;
			}
			await n.write(this.#e, `${JSON.stringify(this.config, null, 2)}\n`);
		}
	}
	edit(e) {
		let t = structuredClone(this.config);
		e(t), this.config = ze(t), this.#l(), this.#f(), this.#v();
	}
	isWatched(e, t) {
		return this.config.watch.includes(X(e, t));
	}
	watch(e, t, n, r = !0) {
		let i = /* @__PURE__ */ new Set();
		for (let e of n) {
			let n = t?.group?.(e);
			n ? n.blocks.forEach((e) => i.add(e)) : i.add(e);
		}
		let a = [...i].map((t) => X(e, t));
		r && this.config.watch.length + a.length > C.watch && o(this.studio.win, {
			icon: "warning",
			title: x("dbg.title"),
			text: x("dbg.tooMany", { max: C.watch })
		}), this.edit((e) => {
			let t = new Set(e.watch);
			for (let e of a) r ? t.add(e) : t.delete(e);
			e.watch = [...t];
		});
	}
	async watchSchema(e, t) {
		let n = (t?.data?.blocks ?? []).map((e) => e.id);
		n.length && await o(this.studio.win, {
			icon: "warning",
			title: x("dbg.watchSchema"),
			text: x("dbg.watchSchemaText", { n: n.length }),
			buttons: ["cancel", {
				value: "ok",
				label: x("dbg.watch"),
				primary: !0
			}]
		}) === "ok" && this.watch(e, t, n, !0);
	}
	unwatchAll() {
		this.edit((e) => {
			e.watch = [];
		});
	}
	breakpointsOn(e) {
		return this.config.breakpoints.filter((t) => Object.entries(e).every(([e, n]) => t.on[e] === n));
	}
	addBreakpoint(e, t = {}) {
		let n = Ne();
		return this.edit((r) => {
			r.breakpoints.push({
				id: n,
				enabled: !0,
				on: e,
				cond: { mode: "always" },
				hit: { mode: "always" },
				pause: !0,
				...t
			});
		}), n;
	}
	setBreakpoint(e, t) {
		this.edit((n) => {
			let r = n.breakpoints.find((t) => t.id === e);
			r && Object.assign(r, t);
		});
	}
	removeBreakpoint(e) {
		this.edit((t) => {
			t.breakpoints = t.breakpoints.filter((t) => t.id !== e);
		});
	}
	toggleBreakpoint(e) {
		let t = this.config.breakpoints.find((t) => JSON.stringify(t.on) === JSON.stringify(e));
		t ? this.removeBreakpoint(t.id) : this.addBreakpoint(e);
	}
	setAllBreakpoints(e) {
		this.edit((t) => {
			t.breakpoints.forEach((t) => {
				t.enabled = e;
			});
		});
	}
	setPauseOnUnhandled(e) {
		this.edit((t) => {
			t.pauseOnUnhandled = !!e;
		});
	}
	saveRule(e) {
		this.edit((t) => {
			let n = t.rules.findIndex((t) => t.id === e.id);
			n >= 0 ? t.rules[n] = e : t.rules.push({
				...e,
				id: e.id ?? Ne()
			});
		});
	}
	setRule(e, t) {
		this.edit((n) => {
			let r = n.rules.find((t) => t.id === e);
			r && Object.assign(r, t);
		});
	}
	removeRule(e) {
		this.edit((t) => {
			t.rules = t.rules.filter((t) => t.id !== e);
		});
	}
	marksFor(e) {
		let t = {};
		for (let n of this.config.breakpoints) {
			if (n.on.schema !== e || n.on.kind !== "in" && n.on.kind !== "out") continue;
			let r = n.enabled ? n.pause ? n.cond.mode !== "always" || n.hit.mode !== "always" ? "cond" : "on" : "log" : "off";
			t[`${n.on.block}:${n.on.kind}:${n.on.port}`] = {
				cls: r,
				title: Mt(n, this)
			};
		}
		return t;
	}
	fields(e) {
		return this.active ? {
			...e,
			debug: this.config
		} : e;
	}
	attach(e) {
		this.detachLive(), this.clearRun(), this.#i = e, this.loadNames();
		let t = this.studio.runner.live;
		if (t) {
			let e = (e) => this.#m(e);
			t.on("debug", e), this.#r = () => t.off("debug", e);
		}
		this.emit("state");
	}
	detachLive() {
		this.#r?.(), this.#r = null, this.#i = null, clearTimeout(this.#n), this.#n = null, this.emit("state");
	}
	clearRun() {
		this.events = [], this.dropped = 0, this.skipped = 0, this.stats.clear(), this.rules.clear(), this.hit = null, this.state = null, this.#_(), this.studio.renderStatus?.(), this.emit("events"), this.emit("state");
	}
	#f() {
		this.#i && (clearTimeout(this.#n), this.#n = setTimeout(() => {
			this.#n = null;
			let e = this.#i;
			e && f.control(e, {
				op: "debug",
				config: this.active ? this.config : null
			}).then((e) => {
				e && e.ok === !1 && e.message && this.#g(e.message);
			}).catch((e) => this.#g(e?.message ?? String(e)));
		}, Ot));
	}
	async #p(e) {
		let t = this.#i;
		if (!t) return null;
		try {
			let n = await f.control(t, { op: e });
			return n && n.ok === !1 && n.message && this.#g(n.message), n;
		} catch (e) {
			return this.#g(e?.message ?? String(e)), null;
		}
	}
	pause() {
		return this.#p("debugPause");
	}
	resume() {
		return this.hit = null, this.#_(), this.#p("debugResume");
	}
	step() {
		return this.hit = null, this.#_(), this.#p("debugStep");
	}
	togglePause() {
		return this.paused ? this.resume() : this.pause();
	}
	async inspect() {
		if (!this.#i || !this.config.watch.length) return;
		let e = await this.#p("debugInspect");
		e?.ok && (this.state = e.data ?? null, this.emit("state"));
	}
	pausedChanged(e) {
		e || (this.hit = null, this.#_()), this.emit("state"), e && this.inspect();
	}
	#m(e) {
		let t = Array.isArray(e?.events) ? e.events : [];
		this.skipped += Number(e?.skipped) || 0;
		let n = null;
		for (let e of t) if (e.k === "notice") this.#h(e);
		else if (e.k === "problem") this.#g(e.off ? x("dbg.ruleOff", {
			name: e.name ?? e.id,
			why: x(`dbg.why.${e.message}`)
		}) : x("dbg.ruleProblem", {
			name: e.name ?? e.id,
			message: e.message
		}));
		else {
			if (e.k === "trigger" && this.rules.set(e.rule, (this.rules.get(e.rule) ?? 0) + 1), e.schema && e.block && e.k !== "trigger") {
				let t = X(e.schema, e.block), n = this.stats.get(t) ?? {
					events: 0,
					runs: 0,
					total: 0,
					max: 0
				};
				n.events++, e.k === "end" && (n.runs++, n.total += e.ms ?? 0, n.max = Math.max(n.max, e.ms ?? 0)), this.stats.set(t, n);
			}
			e.bp && (n = e), this.events.push(e);
		}
		if (this.events.length > C.events) {
			let e = this.events.length - C.events;
			this.events.splice(0, e), this.dropped += e;
		}
		n && (this.hit = n, this.view = "state", this.studio.panels.open(J), this.#_(), this.reveal(n.schema, n.block)), this.emit("events");
	}
	#h(e) {
		this.#o >= 5 || (this.#o++, this.#a = this.#a.then(async () => {
			let t = e.paused ? [{
				value: "stop",
				label: x("dbg.stop"),
				danger: !0
			}, {
				value: "go",
				label: x("dbg.continue"),
				primary: !0
			}] : ["ok"], n = await o(this.studio.win, {
				icon: "info",
				title: `⚡ ${e.title ?? ""}`,
				text: `${e.text ?? ""}\n\n${x(e.paused ? "dbg.noticePaused" : "dbg.notice")}`,
				buttons: t
			});
			n === "stop" ? await this.studio.runner.stop() : n === "go" && this.paused && await this.resume();
		}).catch(() => {}).finally(() => {
			this.#o--;
		}));
	}
	#g(e) {
		this.studio.bottom?.addProblem?.({
			message: `${x("dbg.title")}: ${e}`,
			level: "warning"
		});
	}
	#_() {
		for (let e of this.studio.tabs ?? []) {
			if (e.kind !== "schema") continue;
			let t = e.view?.canvas;
			t && (t.setMarks?.(this.marksFor(Z(e.view))), t.refresh?.());
		}
	}
	refresh() {
		this.#_();
	}
	#v() {
		this.loadNames(), this.#_(), this.studio.refreshBar?.(), this.studio.renderStatus?.(), this.emit("change");
	}
	async reveal(e, t) {
		let n = this.studio;
		if (!n.ws || !e) return;
		let r = n.tabs.find((t) => t.kind === "schema" && Z(t.view) === e);
		if (r) n.current !== r && n.show(r.key);
		else {
			let t = n.ws.project?.data.schemas?.[e] ?? null;
			if (!t) return;
			await n.openElement("schemas", t), r = n.current;
		}
		t && r?.view?.canvas && r.view.canvas.reveal(t);
	}
	async export(e) {
		let t = this.#s();
		if (t && this.events.length) try {
			let r = t.folder ? b(t.parent, t.folder)?.id ?? n.create(t.parent, {
				type: "folder",
				name: t.folder
			}).id : t.parent, a = (/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:T]/g, "-"), s = n.uniqueName(r, `${x("dbg.exportName")}-${a}.${e}`), c = n.create(r, {
				type: "file",
				name: s
			}), l = e === "csv" ? `﻿${Pt(this.events)}` : `${JSON.stringify({
				format: "lilos-lsdebug-events/1",
				skipped: this.skipped,
				dropped: this.dropped,
				events: this.events
			}, null, 2)}\n`;
			await n.write(c.id, l);
			let u = i.native ? [{
				value: "computer",
				label: x("dbg.toComputer"),
				icon: "download"
			}, {
				value: "ok",
				label: "OK",
				primary: !0
			}] : ["ok"], d = await o(this.studio.win, {
				icon: "info",
				title: x("dbg.exported"),
				text: x("dbg.exportedText", { path: n.tildePath(c.id) }),
				buttons: u
			});
			(d?.button ?? d) === "computer" && await i.exportToComputer([c.id]);
		} catch (e) {
			await o(this.studio.win, {
				icon: "error",
				title: x("dbg.exportFailed"),
				text: e?.message ?? String(e)
			});
		}
	}
};
function Mt(e, t = null) {
	let n = e.on, r = t ? t.nameOf(n.schema, n.block) : n.block, i = n.port && t ? t.portName(n.schema, n.block, n.port) : n.port, a = n.window ? `${n.window} › ${n.component}${n.port ? ` · ${n.port}` : ""}` : `${r}${i ? ` · ${i}` : ""}`, o = [x(`dbg.kind.${n.kind}`), a];
	return e.cond.mode === "form" ? o.push(x(`dbg.op.${e.cond.op}`, { value: e.cond.value })) : e.cond.mode === "script" && o.push(`(${e.cond.script})`), e.hit.mode === "first" ? o.push(x("dbg.hit.first")) : e.hit.mode === "every" && o.push(x("dbg.hit.everyN", { n: e.hit.n })), e.pause || o.push(x("dbg.onlyMark")), o.join(" · ");
}
var Nt = [
	"n",
	"at",
	"k",
	"schema",
	"block",
	"port",
	"text",
	"from",
	"to",
	"ms",
	"failed",
	"bp",
	"rule"
];
function Pt(e) {
	let t = (e) => {
		let t = e == null ? "" : typeof e == "object" ? JSON.stringify(e) : String(e);
		return /[;"\n\r]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
	}, n = e.map((e) => Nt.map((n) => n === "at" ? Be(e.at) : t(e[n])).join(";"));
	return [Nt.join(";"), ...n].join("\r\n");
}
// modules/debugger/ide/panel.js
var Ft = 600, It = [
	"in",
	"out",
	"start",
	"end",
	"error",
	"ui",
	"trigger",
	"program"
];
function Lt() {
	return {
		id: "main",
		title: () => x("dbg.title"),
		icon: "eye",
		orientation: "horizontal",
		dock: "bottom",
		order: 60,
		decorate: (e) => {
			let t = Y(e);
			return t.paused ? [r("i", { class: "ls-dbg-dot paused" })] : t.active ? [r("i", { class: "ls-dbg-dot" })] : [];
		},
		mount(e, t) {
			let n = t.studio, r = Y(n), i = {
				filterText: "",
				filterKind: "",
				filterBlock: "",
				selected: null,
				follow: !0
			}, a = 0, o = () => {
				a = 0, e.replaceChildren(Ut(n, r, i, o));
			}, s = () => {
				a ||= requestAnimationFrame(o);
			};
			o();
			let c = [
				r.on("events", s),
				r.on("change", s),
				r.on("state", s)
			], l = setInterval(() => {
				t.visible && r.view === "state" && r.program && !r.paused && r.inspect();
			}, 1e3);
			return () => {
				c.forEach((e) => e?.()), clearInterval(l), a && cancelAnimationFrame(a);
			};
		}
	};
}
var Rt = (e) => e.k === "ui" ? x(e.dir === "action" ? "dbg.ev.uiAction" : "dbg.ev.uiValue") : x(`dbg.ev.${e.k}`), zt = (e, t, n, r) => `${e.nameOf(t, n)}${r ? ` · ${e.portName(t, n, r)}` : ""}`, Bt = (e, t) => t ? t.outside ? x("dbg.fromIde") : t.start ? x("dbg.fromStart") : t.window ? `${t.window} › ${t.component}` : zt(e, t.schema, t.block, t.port) : "", Vt = (e, t) => Array.isArray(t) ? t.length ? t.map((t) => t.exit ? x("dbg.toExit") : zt(e, t.schema, t.block, t.port)).join(", ") : "—" : "", Ht = (e, t) => zt(e, t.schema, t.block, t.port);
function Ut(e, t, n, i) {
	let a = [
		[
			"events",
			x("dbg.tab.events"),
			t.events.length
		],
		[
			"state",
			x("dbg.tab.state"),
			t.config.watch.length
		],
		[
			"breaks",
			x("dbg.tab.breaks"),
			t.config.breakpoints.length
		],
		[
			"rules",
			x("dbg.tab.rules"),
			t.config.rules.length
		]
	], o = r("div", { class: "ls-dbg-head" }, r("div", {
		class: "ls-dbg-tabs",
		role: "tablist"
	}, ...a.map(([e, n, a]) => r("button", {
		type: "button",
		role: "tab",
		class: t.view === e ? "on" : "",
		"aria-selected": String(t.view === e),
		onclick: () => {
			t.view = e, e === "state" && t.inspect(), i();
		}
	}, n, a ? r("b", {}, S.number(a)) : null))), r("span", { class: "sp" }), Wt(t), ...Gt(e, t, i)), s;
	return s = t.view === "state" ? Yt(e, t) : t.view === "breaks" ? Xt(e, t) : t.view === "rules" ? Zt(e, t) : Kt(e, t, n, i), r("div", { class: "ls-dbg" }, o, s);
}
function Wt(e) {
	if (e.paused) {
		let t = e.hit;
		return r("span", {
			class: "ls-dbg-status paused",
			role: "status"
		}, a("pause"), t ? x("dbg.pausedAt", { what: `${Rt(t)} · ${Ht(e, t)}${t.text === void 0 ? "" : ` = ${String(t.text).slice(0, 40)}`}` }) : x("dbg.pausedNow"));
	}
	return e.program ? r("span", { class: "ls-dbg-status" }, e.active ? x("dbg.watching", { n: e.config.watch.length }) : x("dbg.idle")) : null;
}
function Gt(e, t, n) {
	let i = (e, t, n, { enabled: i = !0, tone: o = "" } = {}) => r("button", {
		type: "button",
		class: `ls-dbg-btn ${o}`,
		disabled: !i,
		title: e,
		onclick: n
	}, a(t), r("span", {}, e)), o = !!t.program;
	return [
		i(t.paused ? x("dbg.continue") : x("dbg.pause"), t.paused ? "play" : "pause", () => t.togglePause(), { enabled: o }),
		i(x("dbg.step"), "arrowRight", () => t.step(), { enabled: o && !!t.paused }),
		i(x("dbg.clear"), "trash", () => {
			t.events = [], t.dropped = 0, t.skipped = 0, t.stats.clear(), n();
		}, { enabled: t.events.length > 0 }),
		i(x("dbg.export"), "download", (e) => {
			let n = e.currentTarget.getBoundingClientRect();
			s(n.left, n.bottom, [{
				label: x("dbg.exportJson"),
				icon: "braces",
				action: () => t.export("json")
			}, {
				label: x("dbg.exportCsv"),
				icon: "file",
				action: () => t.export("csv")
			}]);
		}, { enabled: t.events.length > 0 })
	];
}
function Kt(e, t, n, i) {
	let o = t.config.watch.map((e) => At(e)), s = r("div", { class: "ls-dbg-chips" }, ...o.map((e) => r("span", { class: `ls-dbg-chip${n.filterBlock === X(e.schema, e.block) ? " on" : ""}` }, r("button", {
		type: "button",
		class: "name",
		title: x("dbg.filterBlock"),
		onclick: () => {
			n.filterBlock = n.filterBlock === X(e.schema, e.block) ? "" : X(e.schema, e.block), i();
		}
	}, t.nameOf(e.schema, e.block), r("em", {}, e.schema)), r("button", {
		type: "button",
		class: "x",
		title: x("dbg.unwatch"),
		"aria-label": x("dbg.unwatch"),
		onclick: () => t.edit((t) => {
			t.watch = t.watch.filter((t) => t !== X(e.schema, e.block));
		})
	}, a("x")))), o.length ? null : r("span", { class: "ls-hint" }, x("dbg.noWatch"))), c = r("input", {
		type: "search",
		class: "ctl-text ls-dbg-filter",
		placeholder: x("dbg.filter"),
		value: n.filterText,
		"aria-label": x("dbg.filter")
	});
	c.addEventListener("input", () => {
		n.filterText = c.value, n.refocus = !0, i();
	}), n.refocus && (n.refocus = !1, requestAnimationFrame(() => {
		c.focus(), c.setSelectionRange(c.value.length, c.value.length);
	}));
	let l = r("select", {
		class: "ctl-select",
		"aria-label": x("dbg.filterKind"),
		onchange: (e) => {
			n.filterKind = e.target.value, i();
		}
	}, r("option", { value: "" }, x("dbg.allKinds")), ...It.map((e) => r("option", {
		value: e,
		selected: n.filterKind === e
	}, x(`dbg.evKind.${e}`)))), u = n.filterText.trim().toLowerCase(), d = (e) => (!n.filterKind || e.k === n.filterKind) && (!n.filterBlock || X(e.schema, e.block) === n.filterBlock) && (!u || [
		e.block,
		e.port,
		e.block && t.nameOf(e.schema, e.block),
		e.port && t.portName(e.schema, e.block, e.port),
		e.text,
		e.name,
		Bt(t, e.from),
		Vt(t, e.to)
	].some((e) => String(e ?? "").toLowerCase().includes(u))), f = [], p = 0;
	for (let e = t.events.length - 1; e >= 0; e--) {
		let n = t.events[e];
		d(n) && (p++, f.length < Ft && f.push(n));
	}
	f.reverse();
	let m = r("table", { class: "ls-dbg-table" }, r("thead", {}, r("tr", {}, ...[
		"time",
		"event",
		"block",
		"port",
		"value",
		"from",
		"to"
	].map((e) => r("th", {}, x(`dbg.col.${e}`))))), r("tbody", {}, ...f.map((e) => r("tr", {
		class: `k-${e.k}${e.bp ? " bp" : ""}${e.failed ? " failed" : ""}${n.selected === e.n ? " sel" : ""}`,
		tabIndex: 0,
		onclick: () => {
			n.selected = e.n, i(), e.schema && e.block && t.reveal(e.schema, e.block);
		},
		onkeydown: (t) => {
			t.key === "Enter" && (n.selected = e.n, i());
		}
	}, r("td", { class: "at" }, Number.isFinite(e.at) ? Be(e.at) : ""), r("td", {}, e.bp ? r("b", {
		class: "ls-dbg-bpmark",
		title: x("dbg.byBreak")
	}, "●") : null, Rt(e)), r("td", {}, e.k === "trigger" ? x("dbg.ruleNamed", { name: e.name ?? "" }) : e.block ? t.nameOf(e.schema, e.block) : e.what ? x(`dbg.what.${e.what}`) : ""), r("td", {}, e.k === "start" && e.trigger ? x("dbg.startedBy", { port: t.portName(e.schema, e.block, e.trigger) }) : e.port ? t.portName(e.schema, e.block, e.port) : e.window ? `${e.window} › ${e.component}` : ""), r("td", { class: "v" }, e.k === "end" ? `${qt(e.ms)}${e.failed ? ` · ${x("dbg.failed")}` : ""}` : Q(e.text), e.cut ? r("em", {}, " [...]") : null), r("td", {}, Bt(t, e.from)), r("td", {}, Vt(t, e.to)))))), h = r("div", { class: "ls-dbg-scroll" }, m);
	h.addEventListener("scroll", () => {
		n.follow = h.scrollTop + h.clientHeight >= h.scrollHeight - 8;
	}, { passive: !0 }), n.follow && requestAnimationFrame(() => {
		h.scrollTop = h.scrollHeight;
	});
	let g = n.selected == null ? null : t.events.find((e) => e.n === n.selected), _ = [];
	return p > f.length && _.push(x("dbg.shownOf", {
		shown: f.length,
		total: p
	})), t.dropped && _.push(x("dbg.dropped", {
		n: t.dropped,
		max: C.events
	})), t.skipped && _.push(x("dbg.skipped", { n: t.skipped })), r("div", { class: "ls-dbg-events" }, r("div", { class: "ls-dbg-bar" }, s, r("span", { class: "sp" }), l, c), _.length ? r("p", { class: "ls-dbg-note" }, _.join(" · ")) : null, t.events.length ? r("div", { class: `ls-dbg-split${g ? " with" : ""}` }, h, g ? Jt(t, g, () => {
		n.selected = null, i();
	}) : null) : r("p", { class: "ls-empty" }, t.config.watch.length ? x("dbg.noEvents") : x("dbg.howTo")));
}
var Q = (e) => {
	let t = String(e ?? "");
	return t.length > 120 ? `${t.slice(0, 119)}…` : t;
}, qt = (e) => Number.isFinite(e) ? `${e < 10 ? e.toFixed(2) : e.toFixed(+(e < 100))} ms` : "";
function Jt(e, t, n) {
	let i = t.text ?? "";
	try {
		i = JSON.stringify(JSON.parse(t.text), null, 2);
	} catch {}
	return r("div", { class: "ls-dbg-detail" }, r("div", { class: "ls-dbg-detail-h" }, r("b", {}, `${Rt(t)} · ${t.block ? Ht(e, t) : ""}`), r("span", { class: "sp" }), r("button", {
		type: "button",
		class: "ls-dbg-x",
		title: x("dbg.close"),
		"aria-label": x("dbg.close"),
		onclick: n
	}, a("x"))), t.from ? r("p", {}, r("em", {}, x("dbg.col.from")), " ", Bt(e, t.from)) : null, t.to ? r("p", {}, r("em", {}, x("dbg.col.to")), " ", Vt(e, t.to)) : null, r("pre", {}, i, t.cut ? "\n[...]" : ""));
}
function Yt(e, t) {
	if (!t.config.watch.length) return r("p", { class: "ls-empty" }, x("dbg.howTo"));
	let n = t.state?.blocks ?? [], i = new Map(n.map((e) => [e.key, e])), o = t.paused && t.hit ? r("div", {
		class: "ls-dbg-hitbar",
		role: "alert"
	}, a("pause"), r("span", {}, x("dbg.pausedAt", { what: `${Rt(t.hit)} · ${Ht(t, t.hit)}` })), t.hit.text === void 0 ? null : r("code", {}, Q(t.hit.text)), t.hit.from ? r("em", {}, x("dbg.fromWho", { who: Bt(t, t.hit.from) })) : null) : null, s = t.config.watch.map((e) => {
		let { schema: n, block: a } = At(e), o = i.get(e), s = t.stats.get(e), c = (e, t) => t && Object.keys(t).length ? r("div", { class: "ls-dbg-kv" }, r("h5", {}, e), ...Object.entries(t).map(([e, t]) => r("div", {}, r("span", {}, e), r("code", {}, Q(t))))) : null;
		return r("section", { class: `ls-dbg-card${t.hit && X(t.hit.schema, t.hit.block) === e && t.paused ? " hit" : ""}` }, r("header", {}, r("button", {
			type: "button",
			class: "ls-dbg-link",
			onclick: () => t.reveal(n, a)
		}, t.nameOf(n, a)), r("em", {}, n), o?.failed ? r("b", { class: "bad" }, x("dbg.inError")) : null, o?.remote ? r("b", {}, x("dbg.inThread")) : null), s ? r("p", { class: "ls-dbg-stats" }, x("dbg.stats", {
			events: S.number(s.events),
			runs: S.number(s.runs),
			avg: s.runs ? qt(s.total / s.runs) : "—",
			max: s.runs ? qt(s.max) : "—"
		})) : null, o ? r("div", { class: "ls-dbg-kvs" }, c(x("dbg.inputs"), o.inputs), c(x("dbg.outputs"), o.outputs), c(x("dbg.settings"), o.settings), r("p", { class: "ls-hint" }, x("dbg.timersQueue", {
			timers: o.timers,
			queue: o.queue
		}))) : r("p", { class: "ls-hint" }, t.program ? x("dbg.noState") : x("dbg.stateWhenRunning")), o?.memory == null ? null : r("details", { class: "ls-dbg-mem" }, r("summary", {}, x("dbg.memory")), r("pre", {}, typeof o.memory == "string" ? o.memory : JSON.stringify(o.memory, null, 2))));
	});
	return r("div", { class: "ls-dbg-state" }, o, r("div", { class: "ls-dbg-bar" }, r("span", { class: "ls-hint" }, t.paused ? x("dbg.memoryWhenPaused") : x("dbg.memoryOnlyPaused")), r("span", { class: "sp" }), r("button", {
		type: "button",
		class: "ls-dbg-btn",
		disabled: !t.program,
		onclick: () => t.inspect()
	}, a("sync"), r("span", {}, x("dbg.refresh")))), r("div", { class: "ls-dbg-cards" }, ...s));
}
function Xt(e, n) {
	let i = n.config.breakpoints;
	return r("div", { class: "ls-dbg-list" }, r("div", { class: "ls-dbg-bar" }, t({
		value: n.config.pauseOnUnhandled,
		label: x("dbg.pauseOnUnhandled"),
		onChange: (e) => n.setPauseOnUnhandled(e)
	}), r("span", { class: "sp" }), r("button", {
		type: "button",
		class: "ls-dbg-btn",
		disabled: !i.length,
		onclick: () => n.setAllBreakpoints(!i.some((e) => e.enabled))
	}, a("eyeOff"), r("span", {}, i.some((e) => e.enabled) ? x("dbg.disableAll") : x("dbg.enableAll"))), r("button", {
		type: "button",
		class: "ls-dbg-btn primary",
		onclick: async () => {
			let t = await q(e, null);
			t && n.edit((e) => {
				e.breakpoints.push(t);
			});
		}
	}, a("plus"), r("span", {}, x("dbg.newBreak")))), i.length ? r("ul", {}, ...i.map((i) => r("li", { class: i.enabled ? "" : "off" }, t({
		value: i.enabled,
		label: "",
		onChange: (e) => n.setBreakpoint(i.id, { enabled: e })
	}), r("i", { class: `ls-dbg-sign ${i.enabled ? i.pause ? i.cond.mode !== "always" || i.hit.mode !== "always" ? "cond" : "on" : "log" : "off"}` }), r("button", {
		type: "button",
		class: "ls-dbg-link",
		onclick: () => i.on.schema ? n.reveal(i.on.schema, i.on.block) : null
	}, Mt(i, n)), r("span", { class: "sp" }), r("button", {
		type: "button",
		class: "ls-dbg-x",
		title: x("dbg.edit"),
		"aria-label": x("dbg.edit"),
		onclick: async () => {
			let t = await q(e, i);
			t && n.edit((e) => {
				let n = e.breakpoints.findIndex((e) => e.id === i.id);
				n >= 0 && (e.breakpoints[n] = t);
			});
		}
	}, a("pencil")), r("button", {
		type: "button",
		class: "ls-dbg-x",
		title: x("dbg.remove"),
		"aria-label": x("dbg.remove"),
		onclick: () => n.removeBreakpoint(i.id)
	}, a("trash"))))) : r("p", { class: "ls-empty" }, x("dbg.noBreaks")));
}
function Zt(e, n) {
	let i = n.config.rules;
	return r("div", { class: "ls-dbg-list" }, r("div", { class: "ls-dbg-bar" }, r("span", { class: "ls-hint" }, x("dbg.rulesHint")), r("span", { class: "sp" }), r("button", {
		type: "button",
		class: "ls-dbg-btn primary",
		onclick: async () => {
			let t = await wt(e, null, {}, i.length);
			t && n.saveRule(t);
		}
	}, a("bolt"), r("span", {}, x("dbg.newRule")))), i.length ? r("ul", {}, ...i.map((i) => r("li", { class: i.enabled ? "" : "off" }, t({
		value: i.enabled,
		label: "",
		onChange: (e) => n.setRule(i.id, { enabled: e })
	}), r("b", {}, i.name), r("span", { class: "ls-dbg-rule" }, Qt(i, n)), r("span", { class: "sp" }), r("span", {
		class: "ls-dbg-count",
		title: x("dbg.firedTimes")
	}, n.rules.has(i.id) ? `${S.number(n.rules.get(i.id))}×` : "—"), r("button", {
		type: "button",
		class: "ls-dbg-x",
		title: x("dbg.edit"),
		"aria-label": x("dbg.edit"),
		onclick: async () => {
			let t = await wt(e, i);
			t && n.saveRule(t);
		}
	}, a("pencil")), r("button", {
		type: "button",
		class: "ls-dbg-x",
		title: x("dbg.remove"),
		"aria-label": x("dbg.remove"),
		onclick: () => n.removeRule(i.id)
	}, a("trash"))))) : r("p", { class: "ls-empty" }, x("dbg.noRules")));
}
function Qt(e, t = null) {
	let n = Mt({
		...e,
		pause: !0
	}, t), r = (e) => t ? zt(t, e.schema, e.block, e.port) : `${e.block} · ${e.port}`;
	return `${n} → ${e.actions.map((e) => e.do === "input" ? `${x("dbg.do.input")} ${r(e)} = ${e.value}` : e.do === "pulse" ? `${x("dbg.do.pulse")} ${r(e)}` : e.do === "ui" ? `${x("dbg.do.ui")} ${e.window} › ${e.component} · ${e.port}` : e.do === "message" ? `${x("dbg.do.message")} «${Q(e.text)}»` : e.do === "console" ? `${x("dbg.do.console")} ${e.console}: «${Q(e.text)}»` : x(`dbg.do.${e.do}`)).join(" + ")}`;
}
// modules/debugger/ide.js
var $t = { activate(e) {
	Ce(e.i18n(xe));
	let t = document.createElement("style");
	t.dataset.logicstudioPlugin = "debugger", t.textContent = Se, document.head.append(t), e.onDeactivate(() => t.remove()), e.panels.register(Lt()), e.fileTypes.register(Te, { open: (e) => {
		let t = $(e);
		t.view = "breaks", t.emit("state"), e.panels.open(J);
	} });
	let n = e.commands.register("pause", {
		label: () => x("cmd.pause"),
		keys: ["F6"],
		when: (e) => !!e.runner.program,
		run: (e) => $(e).togglePause()
	}), i = e.commands.register("step", {
		label: () => x("cmd.step"),
		keys: ["F7"],
		when: (e) => !!e.runner.program && !!e.runner.paused,
		run: (e) => $(e).step()
	}), a = e.commands.register("breakpoint", {
		label: () => x("cmd.breakpoint"),
		keys: ["F9"],
		when: (e) => e.current?.kind === "schema",
		run: (e) => cn(e)
	}), o = e.commands.register("watch", {
		label: () => x("cmd.watch"),
		keys: [],
		when: (e) => e.current?.kind === "schema",
		run: (e) => on(e, !0)
	}), s = (e, t, n, r = null) => ({
		id: e,
		tip: () => x(`tip.${e}`),
		label: () => x(t),
		tab: "debug",
		panel: () => x(`grp.${c[e]}`),
		icon: n,
		cmd: r
	}), c = {
		pause: "run",
		step: "run",
		panel: "run",
		watch: "blocks",
		unwatch: "blocks",
		watchSchema: "blocks",
		breakpoint: "breaks",
		allBreaks: "breaks",
		unhandled: "breaks",
		newRule: "rules"
	};
	e.buttons.register([
		s("pause", "dbg.pause", "pause", n),
		s("step", "dbg.step", "arrowRight", i),
		s("panel", "dbg.openPanel", "eye"),
		s("watch", "dbg.watch", "eye", o),
		s("unwatch", "dbg.unwatch", "eyeOff"),
		s("watchSchema", "dbg.watchSchema", "blocks"),
		s("breakpoint", "dbg.breakpoint", "record", a),
		s("allBreaks", "dbg.disableAll", "eyeOff"),
		s("unhandled", "dbg.pauseOnUnhandled", "warning"),
		s("newRule", "dbg.newRule", "bolt")
	]);
	let l = (e) => ve(`debugger.${e}`);
	e.filters.add("ribbon.tabs", (e, { studio: t }) => {
		let r = $(t), s = () => t.current?.kind === "schema", c = () => s() && t.current.view.canvas.selection.blocks.length + t.current.view.canvas.selection.groups.length > 0, u = {
			id: "debug",
			label: x("ribbon.debug"),
			groups: [
				{
					label: x("grp.run"),
					icon: "play",
					items: [
						{
							...l("pause"),
							get label() {
								return r.paused ? x("dbg.continue") : x("dbg.pause");
							},
							get icon() {
								return r.paused ? "play" : "pause";
							},
							get tone() {
								return r.paused ? "green" : "blue";
							},
							size: "large",
							command: n,
							enabled: () => !!t.runner.program
						},
						{
							...l("step"),
							label: x("dbg.step"),
							icon: "arrowRight",
							command: i,
							enabled: () => !!t.runner.program && !!t.runner.paused
						},
						{
							...l("panel"),
							label: x("dbg.openPanel"),
							icon: "eye",
							action: () => t.panels.open(J)
						}
					]
				},
				{
					label: x("grp.blocks"),
					icon: "eye",
					items: [
						{
							...l("watch"),
							label: x("dbg.watch"),
							icon: "eye",
							tone: "orange",
							size: "large",
							command: o,
							enabled: c
						},
						{
							...l("unwatch"),
							label: x("dbg.unwatch"),
							icon: "eyeOff",
							enabled: () => c() || r.config.watch.length > 0,
							action: () => c() ? on(t, !1) : r.unwatchAll()
						},
						{
							...l("watchSchema"),
							label: x("dbg.watchSchema"),
							icon: "blocks",
							enabled: s,
							action: () => r.watchSchema(Z(t.current.view), t.current.view.doc)
						}
					]
				},
				{
					label: x("grp.breaks"),
					icon: "record",
					items: [
						{
							...l("breakpoint"),
							label: x("dbg.breakpoint"),
							icon: "record",
							tone: "red",
							size: "large",
							command: a,
							enabled: s
						},
						{
							...l("allBreaks"),
							get label() {
								return r.config.breakpoints.some((e) => e.enabled) ? x("dbg.disableAll") : x("dbg.enableAll");
							},
							icon: "eyeOff",
							enabled: () => r.config.breakpoints.length > 0,
							action: () => r.setAllBreakpoints(!r.config.breakpoints.some((e) => e.enabled))
						},
						{
							...l("unhandled"),
							label: x("dbg.pauseOnUnhandled"),
							icon: "warning",
							checked: () => r.config.pauseOnUnhandled,
							action: () => r.setPauseOnUnhandled(!r.config.pauseOnUnhandled)
						}
					]
				},
				{
					label: x("grp.rules"),
					icon: "bolt",
					items: [{
						...l("newRule"),
						label: x("dbg.newRule"),
						icon: "bolt",
						tone: "purple",
						size: "large",
						enabled: () => !!t.ws,
						action: () => an(t)
					}]
				}
			]
		}, d = e.findIndex((e) => e.id === "run");
		return d < 0 ? [...e, u] : [
			...e.slice(0, d + 1),
			u,
			...e.slice(d + 1)
		];
	}), e.filters.add("schema.blockClass", (e, { studio: t, editor: n, block: r }) => {
		let i = $(t), a = Z(n), o = [];
		return i.isWatched(a, r.id) && o.push("ls-dbg-watch"), i.paused && i.hit && i.hit.schema === a && i.hit.block === r.id && o.push("ls-dbg-hit"), i.config.breakpoints.some((e) => e.enabled && e.on.schema === a && e.on.block === r.id && [
			"start",
			"end",
			"error"
		].includes(e.on.kind)) && o.push("ls-dbg-bpb"), o.length ? `${e ?? ""} ${o.join(" ")}`.trim() : e;
	}), e.filters.add("schema.blockMenu", (e, t) => ln(e, t)), e.filters.add("statusbar.items", (e, { studio: t }) => {
		let n = $(t);
		if (!n.active && !n.events.length) return e;
		let i = n.events.length ? x("dbg.statusEvents", {
			n: n.config.watch.length,
			events: d.number(n.events.length + n.dropped)
		}) : x("dbg.statusBlocks", { n: n.config.watch.length }), a = r("span", {
			class: `ls-dbg-st${n.paused ? " paused" : ""}`,
			title: x("dbg.openPanel"),
			onclick: () => t.panels.open(J)
		}, i), o = e.findIndex((e) => e.classList?.contains("sp"));
		return o < 0 ? [...e, a] : [
			...e.slice(0, o),
			a,
			...e.slice(o)
		];
	}), e.filters.add("run.fields", (e, { studio: t }) => $(t).fields(e)), e.hooks.on("run.start", ({ id: e }, { studio: t }) => $(t).attach(e)), e.hooks.on("run.freeze", (e, { studio: t }) => $(t).detachLive()), e.hooks.on("run.reset", (e, { studio: t }) => $(t).clearRun()), e.hooks.on("run.pause", ({ paused: e }, { studio: t }) => {
		$(t).pausedChanged(e), t.panels?.render?.();
	}), e.hooks.on("project.open", (e, { studio: t }) => {
		let n = Y(t);
		n.ws = t.ws, n.load();
	}), e.hooks.on("project.close", (e, { studio: t }) => {
		let n = Y(t);
		n.ws = null, n.unload();
	}), e.hooks.on("tab.change", (e, { studio: t }) => tn(t)), e.hooks.on("document.open", (e, { studio: t }) => tn(t));
} };
function $(e) {
	let t = Y(e);
	return t.ws !== e.ws && (t.ws = e.ws, e.ws && t.load()), t;
}
var en = /* @__PURE__ */ new WeakSet();
function tn(e) {
	let t = $(e);
	for (let t of e.tabs ?? []) {
		let n = t.kind === "schema" ? t.view?.canvas : null;
		n && !en.has(n) && (en.add(n), n.on("mark", (n) => nn(e, t.view, n)));
	}
	t.refresh();
}
function nn(e, t, { block: n, side: r, port: i }) {
	let a = $(e), o = Z(t), c = a.config.breakpoints.find((e) => e.on.schema === o && e.on.block === n && e.on.kind === r && e.on.port === i);
	if (!c) return;
	let l = [...t.canvas.el.querySelectorAll(".lgc-mark")].find((e) => e.dataset.block === n && e.dataset.side === r && e.dataset.port === i)?.getBoundingClientRect() ?? t.canvas.el.getBoundingClientRect();
	s(l.left, l.bottom, [
		{
			label: Mt(c, a),
			disabled: !0
		},
		"-",
		{
			label: x("dbg.editBreak"),
			icon: "pencil",
			action: () => rn(e, c)
		},
		{
			label: c.enabled ? x("dbg.disable") : x("dbg.enable"),
			icon: c.enabled ? "eyeOff" : "eye",
			action: () => a.setBreakpoint(c.id, { enabled: !c.enabled })
		},
		{
			label: x("dbg.remove"),
			icon: "trash",
			danger: !0,
			action: () => a.removeBreakpoint(c.id)
		}
	]);
}
async function rn(e, t) {
	let n = await q(e, t);
	n && $(e).edit((e) => {
		let r = e.breakpoints.findIndex((e) => e.id === t.id);
		r >= 0 && (e.breakpoints[r] = n);
	});
}
async function an(e, t = null) {
	let n = $(e), r = await wt(e, null, { on: t }, n.config.rules.length);
	r && (n.saveRule(r), n.view = "rules", e.panels.open(J), n.emit("state"));
}
function on(e, t) {
	let n = e.current?.kind === "schema" ? e.current.view : null;
	if (!n) return;
	let r = n.canvas.selection, i = [...r.blocks, ...r.groups];
	i.length && ($(e).watch(Z(n), n.doc, i, t), t && e.panels.open(J));
}
function sn(e, t, n) {
	let r = $(e), i = Z(t), a = e.blockDef(n.type), o = a?.role === "component" ? t.componentOf(n) : null, s = y(n, a, {
		lang: d.lang,
		component: o
	}), c = (e) => r.config.breakpoints.some((t) => JSON.stringify(t.on) === JSON.stringify(e)), l = (e) => c(e) ? "● " : "", u = (e) => ({
		label: "",
		action: () => r.toggleBreakpoint(e)
	}), f = [], p = (e, t) => {
		let r = {
			kind: e,
			schema: i,
			block: n.id,
			port: t.name
		};
		return {
			...u(r),
			label: `${l(r)}${t.label}${t.label === t.name ? "" : ` (${t.name})`}`
		};
	};
	s.inputs.length && f.push({
		label: x("dbg.onInput"),
		icon: "portIn",
		items: s.inputs.map((e) => p("in", e))
	}), s.outputs.length && f.push({
		label: x("dbg.onOutput"),
		icon: "portOut",
		items: s.outputs.map((e) => p("out", e))
	});
	for (let e of [
		"start",
		"end",
		"error"
	]) {
		let t = {
			kind: e,
			schema: i,
			block: n.id
		};
		f.push({
			...u(t),
			label: `${l(t)}${x(`dbg.kind.${e}`)}`
		});
	}
	if (a?.role === "component" && n.config?.window && n.config?.component) {
		f.push("-");
		for (let e of ["uiAction", "uiValue"]) {
			let t = {
				kind: e,
				window: n.config.window,
				component: n.config.component,
				port: ""
			};
			f.push({
				...u(t),
				label: `${l(t)}${x(`dbg.kind.${e}`)}`
			});
		}
	}
	return f.push("-", {
		label: x("dbg.newBreakMore"),
		icon: "pencil",
		action: async () => {
			let t = await q(e, null, { on: {
				kind: s.outputs.length ? "out" : "start",
				schema: i,
				block: n.id,
				port: s.outputs[0]?.name ?? ""
			} });
			t && r.edit((e) => {
				e.breakpoints.push(t);
			});
		}
	}), f;
}
function cn(e) {
	let t = e.current?.kind === "schema" ? e.current.view : null;
	if (!t) return;
	let n = $(e), r = Z(t), i = t.canvas.selection;
	if (i.links.length === 1 && !i.blocks.length) {
		let e = (t.doc.data.links ?? []).find((e) => `${e.from[0]}.${e.from[1]}>${e.to[0]}.${e.to[1]}` === i.links[0]);
		e && n.toggleBreakpoint({
			kind: "in",
			schema: r,
			block: e.to[0],
			port: e.to[1]
		});
		return;
	}
	let a = i.blocks.length === 1 ? t.doc.block(i.blocks[0]) : null;
	if (!a || e.blockDef(a.type)?.role === "drawing") return;
	let o = ([...t.canvas.el.querySelectorAll(".lgc-block")].find((e) => e.classList.contains("sel")) ?? t.canvas.el).getBoundingClientRect();
	s(o.left, o.bottom, sn(e, t, a), { focusFirst: !0 });
}
function ln(e, { studio: t, editor: n, kind: r, block: i, def: a, group: o }) {
	if (!n || !t.ws) return e;
	let s = $(t), c = Z(n), l = [];
	if (r === "block" && i && a?.role !== "drawing") {
		let e = n.canvas.selection, r = e.blocks.includes(i.id) ? [...e.blocks, ...e.groups] : [i.id], a = s.isWatched(c, i.id);
		l.push({
			label: x(a ? "dbg.unwatchBlock" : "dbg.watchBlock"),
			icon: a ? "eyeOff" : "eye",
			action: () => {
				s.watch(c, n.doc, r, !a), a || t.panels.open(J);
			}
		}), l.push({
			label: x("dbg.breakpoint"),
			icon: "record",
			shortcut: "F9",
			items: sn(t, n, i)
		}), l.push({
			label: x("dbg.newRuleHere"),
			icon: "bolt",
			action: () => an(t, {
				kind: "end",
				schema: c,
				block: i.id
			})
		});
	} else if (r === "group" && o) {
		let e = n.doc.group(o), r = e?.blocks.length && e.blocks.every((e) => s.isWatched(c, e));
		l.push({
			label: x(r ? "dbg.unwatchGroup" : "dbg.watchGroup"),
			icon: r ? "eyeOff" : "eye",
			action: () => {
				s.watch(c, n.doc, [o], !r), r || t.panels.open(J);
			}
		});
	} else r === "canvas" && l.push({
		label: x("dbg.watchSchema"),
		icon: "eye",
		action: () => s.watchSchema(c, n.doc)
	});
	if (!l.length) return e;
	let u = e.lastIndexOf("-");
	return u < 0 ? [
		...e,
		"-",
		...l
	] : [
		...e.slice(0, u),
		"-",
		...l,
		...e.slice(u)
	];
}
export { $t as default };
