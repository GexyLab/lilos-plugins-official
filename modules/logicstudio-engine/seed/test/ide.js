import { Window as e, actionButton as t, chart as n, checkbox as r, fs as i, h as a, host as o, icon as s, messageBox as c, openMenu as l, selectField as u, slider as d, textField as f } from "/host/sdk.js";
import { openFile as p } from "/host/system.js";
var { t: m, i18n: h, logic: g, LogicDocument: _, LogicSchema: v, LogicWindow: y, LogicProject: b, LOGIC_FORMATS: ee, LOGIC_EXTENSIONS: te, portsOf: ne, substituteDef: re, linkKey: ie, LogicUI: ae, LogicConsoles: oe, LogicConsoleView: se, templates: ce, TEMPLATE_KINDS: le, saveAsTemplate: ue, startOptions: de, isScript: fe, scriptKind: pe, isTestBlock: me, substituteScript: he, writeScript: ge, headerOf: _e, customBlocks: ve, customSubstitutes: ye, prefs: be, childNamed: xe, kb: Se, CMD: Ce, plugins: we } = globalThis[Symbol.for("logicstudio.ide")], Te = {
	en: /* @__PURE__ */ JSON.parse("{\"strings\":{\"window.testObject\":\"A test window: the object of its components goes in the test version of a schema (open the test, then «Open the test version»), never in the project's schema.\",\"tpl.kind.test\":\"Test\",\"tpl.kinds.test\":\"Tests\",\"tpl.kind.testScenario\":\"Test scenario\",\"tpl.kinds.testScenario\":\"Test scenarios\",\"tpl.kind.testCases\":\"Table of cases\",\"tpl.kinds.testCases\":\"Tables of cases\",\"tpl.useHint.test\":\"Open a project to make a test from it (New test → Start from).\",\"tpl.useHint.testScenario\":\"Open a test to add the scenario to it.\",\"tpl.useHint.testCases\":\"Open a test to add the table of cases to it.\",\"tplt.category\":\"Test\",\"tplt.startEmpty\":\"An empty test\",\"tplt.builtin\":\"Built in\",\"tplt.fromTemplate\":\"From a template…\",\"tplt.addScenario\":\"Add a scenario from a template\",\"tplt.addCases\":\"Add columns and cases from a template\",\"tplt.noneOfKind\":\"No templates of this kind yet\",\"tplt.askTitle\":\"Use «{name}»\",\"tplt.askText\":\"Choose what each placeholder of the template is in this project.\",\"tplt.rules\":\"Replacements → rules\",\"tplt.rulesHint\":\"In another project the template does this to every block of that type.\",\"tplt.everyBlock\":\"Every block\",\"tplt.becomes\":\"becomes\",\"tplt.keepReal\":\"Stays real\",\"tplt.placeholders\":\"Placeholders\",\"tplt.placeholdersHint\":\"The blocks the steps point to: chosen when the template is used.\",\"tplt.values\":\"Values\",\"tplt.valuesHint\":\"Give a name to a value to choose it when the template is used; without a name it stays as it is.\",\"tplt.valueName\":\"Placeholder\",\"tplt.valueFixed\":\"fixed\",\"tplt.warn.conflicts\":\"Blocks of the same type are replaced in different ways ({list}): the rule takes the first one.\",\"tplt.warn.leftOut\":\"The blocks added in the test versions, the model schemas and the links between schemas do not go into the template.\",\"tplt.warn.probes\":\"Some steps check a probe: in the project where you use the template, add a probe with the same name.\",\"tplt.sum.rules\":{\"one\":\"1 rule\",\"other\":\"{n} rules\"},\"tplt.sum.placeholders\":{\"one\":\"1 placeholder\",\"other\":\"{n} placeholders\"},\"tplt.ph.sensor\":\"Simulated sensor\",\"tplt.ph.remote\":\"Value read from the network (simulated sensor)\",\"tplt.ph.output\":\"Output to watch\",\"tplt.ph.input\":\"Input of the cases\",\"tplt.ph.value\":\"True value of the sensor\",\"tplt.ph.expected\":\"Expected output\",\"tplt.ph.seconds\":\"Seconds of each fault\",\"tplt.ph.down\":\"Seconds without network\",\"tplt.ph.back\":\"Seconds to come back\",\"tplt.ph.mean\":\"Mean value of the day\",\"tplt.ph.swing\":\"Swing (±)\",\"tplt.b.noisy\":\"Noisy sensor\",\"tplt.b.noisy.text\":\"Noise and spikes on a simulated sensor: the output must stay as expected.\",\"tplt.b.noisy.s1\":\"Noise\",\"tplt.b.noisy.s2\":\"Spike\",\"tplt.b.network\":\"Network that drops and comes back\",\"tplt.b.network.text\":\"A value read from the network stops arriving for a while: when it is back, the output must move again.\",\"tplt.b.cases\":\"Table of cases\",\"tplt.b.cases.text\":\"A starting table: one input, one output, three cases to fill in.\",\"tplt.b.day\":\"Accelerated day\",\"tplt.b.day.text\":\"A day of a sensor (day and night) at ×100: at the end the output must be as expected.\",\"explorer.new.tests\":\"New test\",\"group.tests\":\"Tests\",\"cmd.runTest\":\"Run a test or stop it\",\"bar.guide.test\":\"Guide to tests\",\"bar.guide.report\":\"Guide to tests\",\"model.notTest\":\"This is not a Logic Studio test (.lstest)\",\"test.addCase\":\"Add case\",\"test.addCheck\":\"Add check\",\"test.addColumn\":\"Add column\",\"test.addColumnText\":\"An input given to the part, or an output read from it: block.port, or schema/block.port.\",\"test.addLink\":\"Add link\",\"test.addProbe\":\"Add probe\",\"test.addScenario\":\"Add scenario\",\"test.addStep\":\"Add step\",\"test.after\":\"After (s)\",\"test.amplitude\":\"Amplitude\",\"test.autoReplace\":\"Replace at once the real blocks that touch the world\",\"test.autoReplaceHint\":\"Readings become simulated sensors, calls out become captures; you can change them later.\",\"test.badColumn\":\"Column not valid\",\"test.badColumnText\":\"Write block.port (for example cmp.result) or schema/block.port.\",\"test.banner\":\"Test version of «{name}» in the test «{test}» (blocks replaced: {n}, added: {added}). Changes to real blocks stay in the test until you apply them.\",\"test.bannerModel\":\"Model «{name}» of the test «{test}»: it exists only in the test.\",\"test.block\":\"Block\",\"test.case\":\"Case\",\"test.caseN\":\"Case {n}\",\"test.caseName\":\"Name\",\"test.casePlaceholder\":\"expected\",\"test.cases\":\"Table of cases\",\"test.casesHint\":\"Each row gives values to the inputs and says what the outputs must be: a value, 1..5 (between), error, error: text, nothing. Each row runs alone, as fast as possible.\",\"test.changes\":\"{n} replaced · {added} added · {kept} kept real\",\"test.checkNamed\":\"Check «{name}»\",\"test.checks\":\"Checks\",\"test.col.check\":\"Check\",\"test.col.expected\":\"Expected\",\"test.col.message\":\"Message\",\"test.col.mode\":\"When\",\"test.col.passes\":\"Passed\",\"test.col.phase\":\"Phase\",\"test.col.step\":\"Step\",\"test.col.time\":\"Time\",\"test.col.values\":\"Values\",\"test.col.verdict\":\"Result\",\"test.column\":\"Column\",\"test.columnIn\":\"Input (given)\",\"test.columnKey\":\"Block and port\",\"test.columnLabel\":\"Title (optional)\",\"test.columnOut\":\"Output (checked)\",\"test.columnSide\":\"Kind\",\"test.component\":\"Component\",\"test.console\":\"Console\",\"test.consoleNamed\":\"Console {name}\",\"test.coverage\":\"Coverage\",\"test.coverageMissing\":\"Blocks that never ran: {list}\",\"test.coverageText\":\"{ran} of {total} blocks of the project ran ({pct}%).\",\"test.dataTooBig\":\"The data files of the tests (test/dati) are too big: at most 4 MB together\",\"test.defaultName\":\"Test\",\"test.do.check\":\"Check\",\"test.do.csv\":\"From a CSV file\",\"test.do.fault\":\"Fault\",\"test.do.note\":\"Note\",\"test.do.ramp\":\"Ramp\",\"test.do.repeat\":\"Repeat\",\"test.do.set\":\"Set\",\"test.do.ui\":\"Use a component\",\"test.do.wait\":\"Wait\",\"test.do.wave\":\"Wave\",\"test.docs\":\"Guide\",\"test.down\":\"Move down\",\"test.every\":\"Every (s)\",\"test.expected\":\"Expected\",\"test.expectedGot\":\"expected {expected}, got {got}\",\"test.fault\":\"Fault\",\"test.fault.dropout\":\"Silent (no readings)\",\"test.fault.noise\":\"Ten times the noise\",\"test.fault.none\":\"None\",\"test.fault.offline\":\"Unreachable (Exception)\",\"test.fault.spike\":\"One spike\",\"test.fault.stuck\":\"Stuck (always the same reading)\",\"test.file\":\"File\",\"test.forSeconds\":\"For (s)\",\"test.from\":\"From\",\"test.general\":\"General\",\"test.group\":\"Tests\",\"test.isolated\":\"Isolated test\",\"test.isolatedHint\":\"An isolated test does not run while a real block that touches the world (network, files, hardware…) is still there: replace it, or keep it real on purpose.\",\"test.keep\":\"Keep real\",\"tsx.cycle\":\"Expected cycle (ms)\",\"tsx.cycleHint\":\"The cycle the bench needs: the report says the cycle measured (average and longest delay). 0: not measured. Measured only at speed ×1, not while paused.\",\"tsx.stepMenu\":\"Step options\",\"tsx.badge.breakpoint\":\"stops here\",\"tsx.badge.skip\":\"skipped\",\"tsx.badge.pass\":\"forced passed\",\"tsx.badge.fail\":\"forced failed\",\"tsx.badge.until\":\"until it passes (max {n})\",\"tsx.badge.times\":\"×{n}\",\"tsx.mode.normal\":\"Normal\",\"tsx.mode.skip\":\"Skip\",\"tsx.mode.pass\":\"Force passed\",\"tsx.mode.fail\":\"Force failed\",\"tsx.repeat.times\":\"Repeat N times…\",\"tsx.repeat.until\":\"Repeat until it passes…\",\"tsx.repeat.once\":\"Run once\",\"tsx.repeat.timesText\":\"The step runs this many times: it fails if one time fails.\",\"tsx.repeat.untilText\":\"The step runs again until it passes, at most this many times.\",\"tsx.repeat.n\":\"Times\",\"tsx.repeat.max\":\"At most\",\"tsx.breakpoint\":\"Stop here\",\"tsx.during\":\"For (s)\",\"tsx.configs\":\"Configurations\",\"tsx.configsHint\":\"The same scenarios on another bench: in each configuration a replaced block stays simulated or is real, with the settings you change here (e.g. the port COM3). Choose the configuration when you run the test.\",\"tsx.addConfig\":\"New configuration\",\"tsx.configName\":\"Configuration {n}\",\"tsx.uses\":\"Really uses: {list}\",\"tsx.allSimulated\":\"Everything simulated\",\"tsx.simulated\":\"Simulated\",\"tsx.real\":\"Real\",\"tsx.noReplaced\":\"The test replaces no blocks: replace one in the test version of a schema to choose it here.\",\"tsx.noSettings\":\"No settings to change\",\"tsx.asProject\":\"As in the project ({value})\",\"tsx.yes\":\"Yes\",\"tsx.no\":\"No\",\"tsx.safety\":\"Safety\",\"tsx.safetyHint\":\"A configuration with real blocks needs at least one alarm and the safe state. When an alarm is true (for the seconds given) the scenario fails and the safe state is sent.\",\"tsx.unsafe\":\"{list}: real blocks without an alarm or without the safe state. The test does not start: at least one alarm and the safe state are needed.\",\"tsx.alarms\":\"Safety alarms\",\"tsx.noAlarms\":\"No alarms.\",\"tsx.addAlarm\":\"Add alarm\",\"tsx.alarmName\":\"Alarm {n}\",\"tsx.safe\":\"Safe state\",\"tsx.safeHint\":\"The values sent to the blocks when an alarm trips, at the end of every scenario, on Stop, on an error, when the IDE closes and when the engine stops.\",\"tsx.noSafe\":\"No safe state.\",\"tsx.addSafe\":\"Add value\",\"test.lastReport\":\"Last report\",\"rep.group\":\"Report\",\"rep.compare\":\"Compare with…\",\"rep.compareGo\":\"Compare\",\"rep.comparePick\":\"Report to compare with\",\"rep.compareNone\":\"There is no other report of this test yet.\",\"rep.compareOff\":\"Hide the comparison\",\"rep.compareTitle\":\"Compared with «{name}»\",\"rep.compareChanged\":{\"one\":\"1 verdict changed\",\"other\":\"{n} verdicts changed\"},\"rep.compareSame\":\"No verdict changed.\",\"rep.compareCoverage\":\"coverage {before} → {now}\",\"rep.compareDuration\":\"duration {before} → {now}\",\"rep.col.what\":\"What\",\"rep.col.before\":\"Before\",\"rep.col.now\":\"Now\",\"rep.col.change\":\"Change\",\"rep.change.newFail\":\"Fails now\",\"rep.change.newPass\":\"Passes now\",\"rep.change.changed\":\"Changed\",\"rep.change.same\":\"Same\",\"rep.change.added\":\"New\",\"rep.change.removed\":\"Gone\",\"rep.exportHtml\":\"Export HTML\",\"rep.exportCsv\":\"Data CSV\",\"rep.savedTitle\":\"Exported\",\"rep.saved\":\"Saved in {path}.\",\"rep.toComputer\":\"Save on the computer\",\"rep.exportFailed\":\"The export did not work\",\"rep.redo\":\"Run this scenario again\",\"rep.forcedShort\":\"forced\",\"rep.forcedActual\":\"Real verdict: {verdict}\",\"rep.manual\":\"By hand\",\"rep.tries\":{\"one\":\"(1 try)\",\"other\":\"({n} tries)\"},\"rep.config\":\"Configuration: {name}\",\"rep.configReal\":\"Real blocks: {list}\",\"rep.timing\":\"Cycle asked {cycle} ms · average {avg} ms · longest delay {max} ms\",\"rep.timingLate\":\"The cycle asked was not kept: the bench is too slow for it.\",\"rep.safety\":\"{message}, at {at}\",\"rep.safeState\":\"The safe state was applied.\",\"rep.coverageMissingTitle\":\"Blocks that never ran:\",\"rep.coverageHint\":\"Opens the schema on the block\",\"rep.more\":\"and {n} more\",\"rep.htmlFooter\":\"Made by Logic Studio from the report of the test.\",\"rep.csv.type\":\"type\",\"rep.csv.scenario\":\"scenario\",\"rep.csv.name\":\"name\",\"rep.csv.time\":\"time (s)\",\"rep.csv.value\":\"value\",\"rep.csv.expected\":\"expected\",\"rep.csv.got\":\"got\",\"rep.csv.verdict\":\"verdict\",\"rep.csv.kind.value\":\"value\",\"rep.csv.kind.step\":\"step\",\"rep.csv.kind.check\":\"check\",\"rep.csv.kind.case\":\"case\",\"tpan.title\":\"Test panel\",\"tpan.stepHint\":\"Runs the next step, then pauses again\",\"tpan.step\":\"Step\",\"tpan.speed\":\"Speed\",\"tpan.pause\":\"Pause\",\"tpan.resume\":\"Resume\",\"tpan.paused\":\"Paused\",\"tpan.atBreakpoint\":\"Stopped here (breakpoint)\",\"tpan.timeHint\":\"The test's time in this scenario\",\"tpan.between\":\"Between scenarios\",\"tpan.stepOf\":\"step {n} of {of} · next: {what}\",\"tpan.stepOfPhase\":\"{phase} · step {n} of {of} · next: {what}\",\"tpan.sources\":\"Simulated sources\",\"tpan.noSources\":\"No simulated sensors, commands or captures in the test version.\",\"tpan.trueValue\":\"True value\",\"tpan.fault\":\"Fault\",\"tpan.value\":\"Value\",\"tpan.valueHint\":\"A number, true/false, text or JSON\",\"tpan.reply\":\"Answer\",\"tpan.replyHint\":\"{ \\\"output\\\": value } or a value\",\"tpan.noNet\":\"No network (it fails)\",\"tpan.noNetError\":\"Network unreachable (simulated by the test panel)\",\"tpan.delay\":\"Answers after (s)\",\"tpan.stubSet\":\"Values of its outputs\",\"tpan.probes\":\"Probes and captures\",\"tpan.noProbes\":\"No probes or captures in the test version.\",\"tpan.calls\":\"{n} calls · last {last}\",\"tpan.forced\":\"Forced links\",\"tpan.noForced\":\"No link forced.\",\"tpan.forceLink\":\"Force a link…\",\"tpan.forceLinkMenu\":\"Force a value on this link…\",\"tpan.forceProbe\":\"Force the value that reaches the probe…\",\"tpan.force\":\"Force\",\"tpan.release\":\"Release\",\"tpan.link\":\"Link\",\"tpan.forceText\":\"Until you release it, the link carries this value instead of what its block sends. Only in tests: the report marks it.\",\"tpan.linkNotInRun\":\"This link is not in the test's run (the test version of the schema changed it).\",\"tpan.alarm\":\"Safety alarm «{name}»: {message}. The scenario stopped and the safe state was applied.\",\"tpan.byHand\":\"by hand\",\"tpan.forcedBadge\":\"forced\",\"tpan.forcedHint\":\"Verdict forced in the test; it would have been: {actual}\",\"tpan.tries\":\"{n} tries\",\"tpan.configBadge\":\"configuration «{name}»\",\"tpan.testWindow\":\"Test window\",\"test.windowClash\":\"The test window «{name}» has the name of a window of the project: rename one of them.\",\"test.config\":\"Configuration\",\"test.configText\":\"Which configuration? Simulated: every real block replaced as in the test version. A configuration may use some real blocks (a test bench).\",\"test.configNone\":\"Simulated (no configuration)\",\"test.realTitle\":\"«{name}» uses real blocks\",\"test.realText\":\"The configuration «{name}» really uses: {blocks}. The safety alarms watch the run; on an alarm, Stop, an error or the end of each scenario the engine applies the safe state.\",\"test.realGo\":\"Run with the real blocks\",\"test.realNoSafety\":\"«{name}» uses real blocks: the test needs at least one safety alarm and a value of the safe state first (Safety section of the test).\",\"test.newWindow\":\"New test window\",\"test.newWindowText\":\"A window drawn like the project's ones, which opens only while a test runs. Its components are reached by objects in the test versions of the schemas.\",\"test.lastRun\":\"Last run\",\"test.links\":\"Links between schemas\",\"test.linksHint\":\"Links the test adds from a schema's output to another schema's input, for example to close the loop with a model.\",\"test.maxSeconds\":\"Longest time (s)\",\"test.maxSecondsHint\":\"Test time after which a scenario stops as failed.\",\"test.measure\":\"Measure\",\"test.measure.count\":\"Calls\",\"test.measure.value\":\"Last value\",\"test.mode.each\":\"Every value\",\"test.mode.last\":\"The last value\",\"test.mode.never\":\"Never checked\",\"test.mode.once\":\"At least once\",\"test.model\":\"model\",\"test.modelBlocks\":\"{n} blocks\",\"test.modelGone\":\"The model «{name}» is no longer in the test\",\"test.modelHint\":\"A model schema exists only in the test: the plant, the world around the program.\",\"test.modelName\":\"Plant\",\"test.new\":\"New test\",\"test.newModel\":\"New model\",\"test.newText\":\"A test runs the project, or a part of it, with test blocks in the place of the real ones, through its scenarios and its cases.\",\"test.noData\":\"No files in test/dati\",\"test.noProbes\":\"No probe in the schemas\",\"test.noReports\":\"No reports yet: run the test.\",\"test.noRun\":\"No test run yet.\",\"test.noScenarios\":\"No scenario: add one.\",\"test.noSchemaPorts\":\"No schema has Schema output and Schema input blocks with a name.\",\"test.noSteps\":\"No steps.\",\"test.none\":\"No tests\",\"test.noneText\":\"The project has no tests yet. Make one?\",\"test.notReport\":\"This is not a report of a Logic Studio test (.lsrep)\",\"test.offset\":\"Offset\",\"test.op\":\"Comparison\",\"test.op.any\":\"arrives\",\"test.op.contains\":\"contains\",\"test.op.eq\":\"=\",\"test.op.ge\":\"≥\",\"test.op.gt\":\">\",\"test.op.le\":\"≤\",\"test.op.lt\":\"<\",\"test.op.matches\":\"matches (regular expression)\",\"test.op.ne\":\"≠\",\"test.op.none\":\"does not arrive\",\"test.op.range\":\"between\",\"test.op.type\":\"is of the type\",\"test.openReport\":\"Open the report\",\"test.openTest\":\"Open the test\",\"test.openView\":\"Open the test version\",\"test.partBlocks\":\"Blocks of the part: {list}\",\"test.partFromSelection\":\"Take the blocks selected in the schema\",\"test.partNoSelection\":\"Open the schema «{name}» and select the blocks of the part first.\",\"test.partSchema\":\"Schema\",\"test.period\":\"Period (s)\",\"test.phase.cleanup\":\"Cleanup\",\"test.phase.cleanup.hint\":\"always at the end, even after a failure\",\"test.phase.setup\":\"Setup\",\"test.phase.setup.hint\":\"before the steps\",\"test.phase.steps\":\"Steps\",\"test.phase.steps.hint\":\"what the scenario does and checks\",\"test.port\":\"Port\",\"test.portAuto\":\"automatic\",\"test.probe\":\"Probe\",\"test.problem.linkGone\":\"A link added by the test reaches a block that is no longer there\",\"test.problem.modelName\":\"The model {schema} has the name of a schema of the project\",\"test.problem.replacedGone\":\"The real block {block} replaced in the test is no longer in its schema\",\"test.problem.scopeGone\":\"The schema {schema} of the test is no longer in the project\",\"test.removeModel\":\"Remove the model «{name}»?\",\"test.removeScenario\":\"Remove the scenario «{name}»?\",\"test.repeatFrom\":\"From step\",\"test.replace\":\"Replace in the test\",\"test.replacedGone\":\"Replaced blocks no longer in the schema: {list}\",\"test.reportFailed\":\"The report of the test could not be saved: {error}\",\"test.reportGone\":\"The report is no longer there\",\"test.reportRun\":\"Speed {speed} · seed {seed}\",\"test.reportWhen\":\"Started {start} · lasted {seconds}\",\"test.reports\":\"Reports\",\"test.reportsHint\":\"Each run of the test saves a report in test/report (the last 20).\",\"test.restore\":\"Back to the real block\",\"test.run\":\"Run test\",\"test.runAgain\":\"Run again\",\"test.runScenario\":\"Run this scenario\",\"test.running\":\"Test {name}: {time}\",\"test.scenarioTime\":\"{simulated} of test time in {real}\",\"test.scenarios\":\"Scenarios\",\"test.scenariosHint\":\"Each scenario starts the program again: Setup, then Steps, then Cleanup (always, even after a failure).\",\"test.schemaGone\":\"The schema «{name}» is no longer in the project\",\"test.schemas\":\"Schemas and models\",\"test.schemasHint\":\"Open the test version of a schema to replace real blocks and add probes and checks.\",\"test.schemasPartHint\":\"A test of a part runs only the blocks chosen; its inputs and outputs are the columns of the table of cases.\",\"test.scope.hint.part\":\"Only some blocks of a schema run, like a unit test.\",\"test.scope.hint.project\":\"Every schema of the project runs, as in Run.\",\"test.scope.hint.schemas\":\"Only the schemas chosen run.\",\"test.scope.kind.part\":\"A part of a schema\",\"test.scope.kind.project\":\"The whole project\",\"test.scope.kind.schemas\":\"Some schemas\",\"test.scope.label\":\"What it tests\",\"test.scope.part\":{\"one\":\"The block selected in «{name}»\",\"other\":\"The {n} blocks selected in «{name}»\"},\"test.scope.project\":\"The whole project\",\"test.scope.schema\":\"The schema «{name}»\",\"test.seconds\":\"Seconds\",\"test.seed\":\"Seed\",\"test.seedHint\":\"The same seed gives the same random numbers: the same test, the same result.\",\"test.shape\":\"Shape\",\"test.shape.saw\":\"Sawtooth\",\"test.shape.sine\":\"Sine\",\"test.shape.square\":\"Square\",\"test.shape.triangle\":\"Triangle\",\"test.source\":\"From\",\"test.source.capture\":\"A capture\",\"test.source.console\":\"A console\",\"test.source.port\":\"A port\",\"test.source.probe\":\"A probe\",\"test.source.ui\":\"A component\",\"test.speed\":\"Speed\",\"test.speed.0\":\"As fast as possible\",\"test.speed.1\":\"Real time (×1)\",\"test.speed.10\":\"×10\",\"test.speed.100\":\"×100\",\"test.speedHint\":\"The test's time: at ×10 ten minutes pass in one; as fast as possible skips the waits.\",\"test.statusScenarios\":{\"one\":\"1 scenario\",\"other\":\"{n} scenarios\"},\"test.statusCases\":{\"one\":\"1 case\",\"other\":\"{n} cases\"},\"test.stop\":\"Stop\",\"test.tab\":\"Tests\",\"test.tabLabel\":\"{name} · test {test}\",\"test.target\":\"Block\",\"test.text\":\"Text\",\"test.timeColumn\":\"Time column\",\"test.times\":\"Times\",\"test.to\":\"To\",\"test.tolerance\":\"Tolerance\",\"test.touching\":\"{block} in {schema} touches the world ({effects})\",\"test.unkeep\":\"No longer keep real\",\"test.unknownEffects\":\"The modules of these blocks do not say what they touch, so the test could not check them: {list}\",\"test.up\":\"Move up\",\"test.value\":\"Value\",\"test.values\":\"Values\",\"test.verdict.empty\":\"Nothing to run\",\"test.verdict.ending\":\"Ending\",\"test.verdict.error\":\"Error\",\"test.verdict.failed\":\"Failed\",\"test.verdict.ok\":\"Done\",\"test.verdict.passed\":\"Passed\",\"test.verdict.running\":\"Running\",\"test.verdict.skipped\":\"Skipped\",\"test.verdict.stopped\":\"Stopped\",\"test.verdict.waiting\":\"Waiting\",\"test.when\":\"When\",\"test.when.during\":\"For (s)\",\"test.when.now\":\"Now\",\"test.when.within\":\"Within (s)\",\"test.which\":\"Test\",\"test.window\":\"Window\",\"chg.more\":{\"one\":\"1 more\",\"other\":\"{n} more\"},\"chg.label\":\"label: {before} → {after}\",\"chg.ports\":\"ports\",\"chg.other\":\"other details\",\"chg.changed\":\"«{name}» changed\",\"chg.removed\":\"«{name}» removed\",\"chg.added\":\"New block «{name}»\",\"chg.withLinks\":{\"zero\":\"without links\",\"one\":\"with 1 link\",\"other\":\"with {n} links\"},\"chg.linked\":\"New link\",\"chg.unlinked\":\"Link removed\",\"chg.groups\":\"Groups changed\",\"chg.conflictHint\":\"The real schema changed here after the change in the test: applied, the test's version wins\",\"chg.conflict\":\"in conflict\",\"chg.ok\":\"can be applied\",\"chg.all\":\"All\",\"chg.change\":\"Change\",\"chg.state\":\"State\",\"chg.hint\":\"The replaced blocks and the test blocks stay in the test: they never go into the real schema. Undo in the real schema takes the changes applied back.\",\"chg.title\":\"Changes of the test to «{name}»\",\"chg.text\":\"The test «{test}» tries these changes. Choose the ones to apply to the real schema, or to throw away.\",\"chg.discard\":\"Throw away\",\"chg.apply\":\"Apply\",\"chg.discardQ\":{\"one\":\"Throw away 1 change?\",\"other\":\"Throw away {n} changes?\"},\"chg.discardText\":\"The test goes back to the real schema there. This cannot be undone.\",\"chg.reason.gone\":\"no longer in the schema\",\"chg.reason.idTaken\":\"name taken in the schema\",\"chg.reason.no\":\"cannot be applied\",\"test.changesCount\":{\"one\":\"1 change to the real schema\",\"other\":\"{n} changes to the real schema\"},\"test.changesConflicts\":\"{n} in conflict\",\"test.reviewChanges\":\"Review and apply…\",\"rep.changes\":{\"one\":\"Tried with 1 change not applied to the real schemas: this report does not prove the real project\",\"other\":\"Tried with {n} changes not applied to the real schemas: this report does not prove the real project\"},\"test.problem.changeConflict\":\"A change of the test is in conflict with the real schema (it changed there after)\",\"test.problem.changedGone\":\"A block changed in the test is no longer in the real schema\",\"keys.kind.test\":\"tests\",\"keys.kind.report\":\"reports\",\"keys.templateTest\":\"Save the test as a template…\",\"tip.newTest\":\"Add a new test to the project, with its scenarios and cases\",\"tip.testLastReport\":\"Open the report of the last run of this test\",\"tip.templateTest\":\"Save this test as a template\",\"tip.openTest\":\"Open the test of this report\",\"tip.runAgain\":\"Run the test of this report again\",\"tip.compare\":\"Compare this report with another run of the same test\",\"tip.compareOff\":\"Stop comparing: only this report shows\",\"tip.exportHtml\":\"Save the report as an HTML page, to read or share\",\"tip.exportCsv\":\"Save the values of the report in a CSV file, for a spreadsheet\",\"tip.runTest\":\"Run a test of the project, with its scenarios and cases, and write its report\",\"tip.testLastRun\":\"Show the last run of a test in the consoles\"}}"),
	it: /* @__PURE__ */ JSON.parse("{\"strings\":{\"window.testObject\":\"Una finestra di test: l'oggetto delle sue componenti va nella versione di test di uno schema (apri il test, poi «Apri la versione di test»), mai nello schema del progetto.\",\"tpl.kind.test\":\"Test\",\"tpl.kinds.test\":\"Test\",\"tpl.kind.testScenario\":\"Scenario di test\",\"tpl.kinds.testScenario\":\"Scenari di test\",\"tpl.kind.testCases\":\"Tabella dei casi\",\"tpl.kinds.testCases\":\"Tabelle dei casi\",\"tpl.useHint.test\":\"Apri un progetto per farne un test (Nuovo test → Parti da).\",\"tpl.useHint.testScenario\":\"Apri un test per aggiungerci lo scenario.\",\"tpl.useHint.testCases\":\"Apri un test per aggiungerci la tabella dei casi.\",\"tplt.category\":\"Test\",\"tplt.startEmpty\":\"Un test vuoto\",\"tplt.builtin\":\"Di serie\",\"tplt.fromTemplate\":\"Da template…\",\"tplt.addScenario\":\"Aggiungi uno scenario da un template\",\"tplt.addCases\":\"Aggiungi colonne e casi da un template\",\"tplt.noneOfKind\":\"Nessun template di questo tipo per ora\",\"tplt.askTitle\":\"Usa «{name}»\",\"tplt.askText\":\"Scegli che cosa è in questo progetto ogni segnaposto del template.\",\"tplt.rules\":\"Sostituzioni → regole\",\"tplt.rulesHint\":\"In un altro progetto il template fa così con ogni blocco di quel tipo.\",\"tplt.everyBlock\":\"Ogni blocco\",\"tplt.becomes\":\"diventa\",\"tplt.keepReal\":\"Resta vero\",\"tplt.placeholders\":\"Segnaposti\",\"tplt.placeholdersHint\":\"I blocchi a cui puntano i passi: si scelgono quando il template si usa.\",\"tplt.values\":\"Valori\",\"tplt.valuesHint\":\"Dai un nome a un valore per sceglierlo quando il template si usa; senza nome resta così.\",\"tplt.valueName\":\"Segnaposto\",\"tplt.valueFixed\":\"fisso\",\"tplt.warn.conflicts\":\"Blocchi dello stesso tipo sono sostituiti in modi diversi ({list}): la regola prende il primo.\",\"tplt.warn.leftOut\":\"I blocchi aggiunti nelle versioni di test, gli schemi del modello e i collegamenti tra schemi non entrano nel template.\",\"tplt.warn.probes\":\"Alcuni passi verificano una sonda: nel progetto dove usi il template aggiungi una sonda con lo stesso nome.\",\"tplt.sum.rules\":{\"one\":\"1 regola\",\"other\":\"{n} regole\"},\"tplt.sum.placeholders\":{\"one\":\"1 segnaposto\",\"other\":\"{n} segnaposti\"},\"tplt.ph.sensor\":\"Sensore simulato\",\"tplt.ph.remote\":\"Valore letto dalla rete (sensore simulato)\",\"tplt.ph.output\":\"Uscita da tenere d'occhio\",\"tplt.ph.input\":\"Ingresso dei casi\",\"tplt.ph.value\":\"Valore vero del sensore\",\"tplt.ph.expected\":\"Uscita attesa\",\"tplt.ph.seconds\":\"Secondi di ogni guasto\",\"tplt.ph.down\":\"Secondi senza rete\",\"tplt.ph.back\":\"Secondi per tornare\",\"tplt.ph.mean\":\"Valore medio della giornata\",\"tplt.ph.swing\":\"Escursione (±)\",\"tplt.b.noisy\":\"Sensore rumoroso\",\"tplt.b.noisy.text\":\"Rumore e picchi su un sensore simulato: l'uscita deve restare come atteso.\",\"tplt.b.noisy.s1\":\"Rumore\",\"tplt.b.noisy.s2\":\"Picco\",\"tplt.b.network\":\"Rete che cade e torna\",\"tplt.b.network.text\":\"Un valore letto dalla rete smette di arrivare per un po': quando torna, l'uscita deve muoversi di nuovo.\",\"tplt.b.cases\":\"Tabella di casi\",\"tplt.b.cases.text\":\"Una tabella per partire: un ingresso, un'uscita, tre casi da completare.\",\"tplt.b.day\":\"Giornata accelerata\",\"tplt.b.day.text\":\"Una giornata di un sensore (giorno e notte) a ×100: alla fine l'uscita deve essere come atteso.\",\"explorer.new.tests\":\"Nuovo test\",\"group.tests\":\"Test\",\"cmd.runTest\":\"Esegui un test o fermalo\",\"bar.guide.test\":\"Guida ai test\",\"bar.guide.report\":\"Guida ai test\",\"model.notTest\":\"Questo non è un test di Logic Studio (.lstest)\",\"test.addCase\":\"Aggiungi caso\",\"test.addCheck\":\"Aggiungi verifica\",\"test.addColumn\":\"Aggiungi colonna\",\"test.addColumnText\":\"Un ingresso dato alla parte, o un'uscita letta da lei: blocco.porta, o schema/blocco.porta.\",\"test.addLink\":\"Aggiungi collegamento\",\"test.addProbe\":\"Aggiungi sonda\",\"test.addScenario\":\"Aggiungi scenario\",\"test.addStep\":\"Aggiungi passo\",\"test.after\":\"Dopo (s)\",\"test.amplitude\":\"Ampiezza\",\"test.autoReplace\":\"Sostituisci subito i blocchi reali che toccano il mondo\",\"test.autoReplaceHint\":\"Le letture diventano sensori simulati, le chiamate verso fuori catture; puoi cambiarli dopo.\",\"test.badColumn\":\"Colonna non valida\",\"test.badColumnText\":\"Scrivi blocco.porta (per esempio cmp.result) o schema/blocco.porta.\",\"test.banner\":\"Versione di test di «{name}» nel test «{test}» (blocchi sostituiti: {n}, aggiunti: {added}). Le modifiche ai blocchi reali restano nel test finché non le applichi.\",\"test.bannerModel\":\"Modello «{name}» del test «{test}»: esiste solo nel test.\",\"test.block\":\"Blocco\",\"test.case\":\"Caso\",\"test.caseN\":\"Caso {n}\",\"test.caseName\":\"Nome\",\"test.casePlaceholder\":\"atteso\",\"test.cases\":\"Tabella dei casi\",\"test.casesHint\":\"Ogni riga dà dei valori agli ingressi e dice come devono essere le uscite: un valore, 1..5 (tra), errore, errore: testo, niente. Ogni riga gira da sola, il più veloce possibile.\",\"test.changes\":\"{n} sostituiti · {added} aggiunti · {kept} lasciati veri\",\"test.checkNamed\":\"Verifica «{name}»\",\"test.checks\":\"Verifiche\",\"test.col.check\":\"Verifica\",\"test.col.expected\":\"Atteso\",\"test.col.message\":\"Messaggio\",\"test.col.mode\":\"Quando\",\"test.col.passes\":\"Passate\",\"test.col.phase\":\"Fase\",\"test.col.step\":\"Passo\",\"test.col.time\":\"Tempo\",\"test.col.values\":\"Valori\",\"test.col.verdict\":\"Esito\",\"test.column\":\"Colonna\",\"test.columnIn\":\"Ingresso (dato)\",\"test.columnKey\":\"Blocco e porta\",\"test.columnLabel\":\"Titolo (facoltativo)\",\"test.columnOut\":\"Uscita (verificata)\",\"test.columnSide\":\"Tipo\",\"test.component\":\"Componente\",\"test.console\":\"Console\",\"test.consoleNamed\":\"Console {name}\",\"test.coverage\":\"Copertura\",\"test.coverageMissing\":\"Blocchi che non hanno mai girato: {list}\",\"test.coverageText\":\"Hanno girato {ran} blocchi del progetto su {total} ({pct}%).\",\"test.dataTooBig\":\"I file di dati dei test (test/dati) sono troppo grandi: al massimo 4 MB in tutto\",\"test.defaultName\":\"Test\",\"test.do.check\":\"Verifica\",\"test.do.csv\":\"Da un file CSV\",\"test.do.fault\":\"Guasto\",\"test.do.note\":\"Nota\",\"test.do.ramp\":\"Rampa\",\"test.do.repeat\":\"Ripeti\",\"test.do.set\":\"Imposta\",\"test.do.ui\":\"Usa un componente\",\"test.do.wait\":\"Aspetta\",\"test.do.wave\":\"Onda\",\"test.docs\":\"Guida\",\"test.down\":\"Sposta giù\",\"test.every\":\"Ogni (s)\",\"test.expected\":\"Atteso\",\"test.expectedGot\":\"atteso {expected}, ottenuto {got}\",\"test.fault\":\"Guasto\",\"test.fault.dropout\":\"Muto (nessuna lettura)\",\"test.fault.noise\":\"Rumore dieci volte più forte\",\"test.fault.none\":\"Nessuno\",\"test.fault.offline\":\"Irraggiungibile (Exception)\",\"test.fault.spike\":\"Un picco\",\"test.fault.stuck\":\"Bloccato (sempre la stessa lettura)\",\"test.file\":\"File\",\"test.forSeconds\":\"Per (s)\",\"test.from\":\"Da\",\"test.general\":\"Generale\",\"test.group\":\"Test\",\"test.isolated\":\"Test isolato\",\"test.isolatedHint\":\"Un test isolato non parte finché resta un blocco reale che tocca il mondo (rete, file, hardware…): sostituiscilo, o lascialo vero di proposito.\",\"test.keep\":\"Lascia vero\",\"tsx.cycle\":\"Ciclo atteso (ms)\",\"tsx.cycleHint\":\"Il ciclo che serve al banco: il report dice il ciclo misurato (medio e ritardo massimo). 0: non misurato. Si misura solo a velocità ×1, non in pausa.\",\"tsx.stepMenu\":\"Opzioni del passo\",\"tsx.badge.breakpoint\":\"si ferma qui\",\"tsx.badge.skip\":\"saltato\",\"tsx.badge.pass\":\"forzato passato\",\"tsx.badge.fail\":\"forzato fallito\",\"tsx.badge.until\":\"finché passa (max {n})\",\"tsx.badge.times\":\"×{n}\",\"tsx.mode.normal\":\"Normale\",\"tsx.mode.skip\":\"Salta\",\"tsx.mode.pass\":\"Forza passato\",\"tsx.mode.fail\":\"Forza fallito\",\"tsx.repeat.times\":\"Ripeti N volte…\",\"tsx.repeat.until\":\"Ripeti finché passa…\",\"tsx.repeat.once\":\"Una volta sola\",\"tsx.repeat.timesText\":\"Il passo gira questo numero di volte: fallisce se una volta fallisce.\",\"tsx.repeat.untilText\":\"Il passo gira di nuovo finché passa, al massimo questo numero di volte.\",\"tsx.repeat.n\":\"Volte\",\"tsx.repeat.max\":\"Al massimo\",\"tsx.breakpoint\":\"Fermati qui\",\"tsx.during\":\"Per (s)\",\"tsx.configs\":\"Configurazioni\",\"tsx.configsHint\":\"Gli stessi scenari su un altro banco: in ogni configurazione un blocco sostituito resta simulato o è vero, con le impostazioni che cambi qui (per esempio la porta COM3). La configurazione si sceglie quando esegui il test.\",\"tsx.addConfig\":\"Nuova configurazione\",\"tsx.configName\":\"Configurazione {n}\",\"tsx.uses\":\"Usa davvero: {list}\",\"tsx.allSimulated\":\"Tutto simulato\",\"tsx.simulated\":\"Simulato\",\"tsx.real\":\"Vero\",\"tsx.noReplaced\":\"Il test non sostituisce blocchi: sostituiscine uno nella versione di test di uno schema per sceglierlo qui.\",\"tsx.noSettings\":\"Nessuna impostazione da cambiare\",\"tsx.asProject\":\"Come nel progetto ({value})\",\"tsx.yes\":\"Sì\",\"tsx.no\":\"No\",\"tsx.safety\":\"Sicurezza\",\"tsx.safetyHint\":\"Una configurazione con blocchi veri ha bisogno di almeno un allarme e dello stato sicuro. Quando un allarme è vero (per i secondi indicati) lo scenario fallisce e viene mandato lo stato sicuro.\",\"tsx.unsafe\":\"{list}: blocchi veri senza un allarme o senza lo stato sicuro. Il test non parte: servono almeno un allarme e lo stato sicuro.\",\"tsx.alarms\":\"Allarmi di sicurezza\",\"tsx.noAlarms\":\"Nessun allarme.\",\"tsx.addAlarm\":\"Aggiungi allarme\",\"tsx.alarmName\":\"Allarme {n}\",\"tsx.safe\":\"Stato sicuro\",\"tsx.safeHint\":\"I valori mandati ai blocchi quando scatta un allarme, alla fine di ogni scenario, con Ferma, in caso di errore, quando l'IDE si chiude e quando il motore si ferma.\",\"tsx.noSafe\":\"Nessuno stato sicuro.\",\"tsx.addSafe\":\"Aggiungi valore\",\"test.lastReport\":\"Ultimo report\",\"rep.group\":\"Report\",\"rep.compare\":\"Confronta con…\",\"rep.compareGo\":\"Confronta\",\"rep.comparePick\":\"Report con cui confrontare\",\"rep.compareNone\":\"Non c'è ancora un altro report di questo test.\",\"rep.compareOff\":\"Togli il confronto\",\"rep.compareTitle\":\"Confronto con «{name}»\",\"rep.compareChanged\":{\"one\":\"1 esito cambiato\",\"other\":\"{n} esiti cambiati\"},\"rep.compareSame\":\"Nessun esito è cambiato.\",\"rep.compareCoverage\":\"copertura {before} → {now}\",\"rep.compareDuration\":\"durata {before} → {now}\",\"rep.col.what\":\"Cosa\",\"rep.col.before\":\"Prima\",\"rep.col.now\":\"Adesso\",\"rep.col.change\":\"Cambio\",\"rep.change.newFail\":\"Ora fallisce\",\"rep.change.newPass\":\"Ora passa\",\"rep.change.changed\":\"Cambiato\",\"rep.change.same\":\"Uguale\",\"rep.change.added\":\"Nuovo\",\"rep.change.removed\":\"Non c'è più\",\"rep.exportHtml\":\"Esporta HTML\",\"rep.exportCsv\":\"Dati CSV\",\"rep.savedTitle\":\"Esportato\",\"rep.saved\":\"Salvato in {path}.\",\"rep.toComputer\":\"Salva sul computer\",\"rep.exportFailed\":\"L'esportazione non è riuscita\",\"rep.redo\":\"Rifai questo scenario\",\"rep.forcedShort\":\"forzato\",\"rep.forcedActual\":\"Esito vero: {verdict}\",\"rep.manual\":\"A mano\",\"rep.tries\":{\"one\":\"(1 tentativo)\",\"other\":\"({n} tentativi)\"},\"rep.config\":\"Configurazione: {name}\",\"rep.configReal\":\"Blocchi veri: {list}\",\"rep.timing\":\"Ciclo chiesto {cycle} ms · medio {avg} ms · ritardo massimo {max} ms\",\"rep.timingLate\":\"Il ciclo chiesto non è stato tenuto: il banco è troppo lento.\",\"rep.safety\":\"{message}, a {at}\",\"rep.safeState\":\"È stato applicato lo stato sicuro.\",\"rep.coverageMissingTitle\":\"Blocchi mai eseguiti:\",\"rep.coverageHint\":\"Apre lo schema sul blocco\",\"rep.more\":\"e altri {n}\",\"rep.htmlFooter\":\"Fatto da Logic Studio dal report del test.\",\"rep.csv.type\":\"tipo\",\"rep.csv.scenario\":\"scenario\",\"rep.csv.name\":\"nome\",\"rep.csv.time\":\"tempo (s)\",\"rep.csv.value\":\"valore\",\"rep.csv.expected\":\"atteso\",\"rep.csv.got\":\"ottenuto\",\"rep.csv.verdict\":\"esito\",\"rep.csv.kind.value\":\"valore\",\"rep.csv.kind.step\":\"passo\",\"rep.csv.kind.check\":\"verifica\",\"rep.csv.kind.case\":\"caso\",\"tpan.title\":\"Pannello del test\",\"tpan.stepHint\":\"Esegue il prossimo passo, poi si ferma di nuovo\",\"tpan.step\":\"Passo\",\"tpan.speed\":\"Velocità\",\"tpan.pause\":\"Pausa\",\"tpan.resume\":\"Riprendi\",\"tpan.paused\":\"In pausa\",\"tpan.atBreakpoint\":\"Fermo qui (punto di arresto)\",\"tpan.timeHint\":\"Il tempo del test in questo scenario\",\"tpan.between\":\"Tra uno scenario e l'altro\",\"tpan.stepOf\":\"passo {n} di {of} · prossimo: {what}\",\"tpan.stepOfPhase\":\"{phase} · passo {n} di {of} · prossimo: {what}\",\"tpan.sources\":\"Sorgenti simulate\",\"tpan.noSources\":\"Nessun sensore simulato, comando o cattura nella versione di test.\",\"tpan.trueValue\":\"Valore vero\",\"tpan.fault\":\"Guasto\",\"tpan.value\":\"Valore\",\"tpan.valueHint\":\"Un numero, true/false, un testo o JSON\",\"tpan.reply\":\"Risposta\",\"tpan.replyHint\":\"{ \\\"uscita\\\": valore } o un valore\",\"tpan.noNet\":\"Niente rete (fallisce)\",\"tpan.noNetError\":\"Rete non raggiungibile (simulato dal pannello del test)\",\"tpan.delay\":\"Risponde dopo (s)\",\"tpan.stubSet\":\"Valori delle sue uscite\",\"tpan.probes\":\"Sonde e catture\",\"tpan.noProbes\":\"Nessuna sonda o cattura nella versione di test.\",\"tpan.calls\":\"{n} chiamate · ultima {last}\",\"tpan.forced\":\"Collegamenti forzati\",\"tpan.noForced\":\"Nessun collegamento forzato.\",\"tpan.forceLink\":\"Forza un collegamento…\",\"tpan.forceLinkMenu\":\"Forza un valore su questo collegamento…\",\"tpan.forceProbe\":\"Forza il valore che arriva alla sonda…\",\"tpan.force\":\"Forza\",\"tpan.release\":\"Libera\",\"tpan.link\":\"Collegamento\",\"tpan.forceText\":\"Finché non lo liberi, il collegamento porta questo valore invece di quello che manda il suo blocco. Solo nei test: il report lo segna.\",\"tpan.linkNotInRun\":\"Questo collegamento non c'è nell'esecuzione del test (la versione di test dello schema l'ha cambiato).\",\"tpan.alarm\":\"Allarme di sicurezza «{name}»: {message}. Lo scenario si è fermato ed è stato applicato lo stato sicuro.\",\"tpan.byHand\":\"a mano\",\"tpan.forcedBadge\":\"forzato\",\"tpan.forcedHint\":\"Esito forzato nel test; sarebbe stato: {actual}\",\"tpan.tries\":\"{n} tentativi\",\"tpan.configBadge\":\"configurazione «{name}»\",\"tpan.testWindow\":\"Finestra di test\",\"test.windowClash\":\"La finestra di test «{name}» ha il nome di una finestra del progetto: rinominane una.\",\"test.config\":\"Configurazione\",\"test.configText\":\"Quale configurazione? Simulata: ogni blocco vero sostituito come nella versione di test. Una configurazione può usare dei blocchi veri (un banco di prova).\",\"test.configNone\":\"Simulata (nessuna configurazione)\",\"test.realTitle\":\"«{name}» usa blocchi veri\",\"test.realText\":\"La configurazione «{name}» usa davvero: {blocks}. Gli allarmi di sicurezza sorvegliano l'esecuzione; a un allarme, a Ferma, a un errore e alla fine di ogni scenario il motore applica lo stato sicuro.\",\"test.realGo\":\"Esegui con i blocchi veri\",\"test.realNoSafety\":\"«{name}» usa blocchi veri: prima servono almeno un allarme di sicurezza e un valore dello stato sicuro (sezione Sicurezza del test).\",\"test.newWindow\":\"Nuova finestra di test\",\"test.newWindowText\":\"Una finestra disegnata come quelle del progetto, che si apre solo mentre gira un test. I suoi componenti si raggiungono con gli oggetti nelle versioni di test degli schemi.\",\"test.lastRun\":\"Ultima esecuzione\",\"test.links\":\"Collegamenti tra schemi\",\"test.linksHint\":\"Collegamenti che il test aggiunge dall'uscita di uno schema all'ingresso di un altro, per esempio per chiudere l'anello con un modello.\",\"test.maxSeconds\":\"Tempo massimo (s)\",\"test.maxSecondsHint\":\"Tempo del test dopo il quale uno scenario si ferma come fallito.\",\"test.measure\":\"Misura\",\"test.measure.count\":\"Chiamate\",\"test.measure.value\":\"Ultimo valore\",\"test.mode.each\":\"Ogni valore\",\"test.mode.last\":\"L'ultimo valore\",\"test.mode.never\":\"Mai verificata\",\"test.mode.once\":\"Almeno una volta\",\"test.model\":\"modello\",\"test.modelBlocks\":\"{n} blocchi\",\"test.modelGone\":\"Il modello «{name}» non c'è più nel test\",\"test.modelHint\":\"Uno schema modello esiste solo nel test: l'impianto, il mondo intorno al programma.\",\"test.modelName\":\"Impianto\",\"test.new\":\"Nuovo test\",\"test.newModel\":\"Nuovo modello\",\"test.newText\":\"Un test fa girare il progetto, o una sua parte, con blocchi di test al posto di quelli reali, attraverso i suoi scenari e i suoi casi.\",\"test.noData\":\"Nessun file in test/dati\",\"test.noProbes\":\"Nessuna sonda negli schemi\",\"test.noReports\":\"Ancora nessun report: esegui il test.\",\"test.noRun\":\"Ancora nessun test eseguito.\",\"test.noScenarios\":\"Nessuno scenario: aggiungine uno.\",\"test.noSchemaPorts\":\"Nessuno schema ha blocchi Uscita di schema e Ingresso di schema con un nome.\",\"test.noSteps\":\"Nessun passo.\",\"test.none\":\"Nessun test\",\"test.noneText\":\"Il progetto non ha ancora test. Ne fai uno?\",\"test.notReport\":\"Questo non è un report di un test di Logic Studio (.lsrep)\",\"test.offset\":\"Scostamento\",\"test.op\":\"Confronto\",\"test.op.any\":\"arriva\",\"test.op.contains\":\"contiene\",\"test.op.eq\":\"=\",\"test.op.ge\":\"≥\",\"test.op.gt\":\">\",\"test.op.le\":\"≤\",\"test.op.lt\":\"<\",\"test.op.matches\":\"corrisponde (espressione regolare)\",\"test.op.ne\":\"≠\",\"test.op.none\":\"non arriva\",\"test.op.range\":\"tra\",\"test.op.type\":\"è del tipo\",\"test.openReport\":\"Apri il report\",\"test.openTest\":\"Apri il test\",\"test.openView\":\"Apri la versione di test\",\"test.partBlocks\":\"Blocchi della parte: {list}\",\"test.partFromSelection\":\"Prendi i blocchi selezionati nello schema\",\"test.partNoSelection\":\"Apri prima lo schema «{name}» e seleziona i blocchi della parte.\",\"test.partSchema\":\"Schema\",\"test.period\":\"Periodo (s)\",\"test.phase.cleanup\":\"Pulizia\",\"test.phase.cleanup.hint\":\"sempre alla fine, anche dopo un errore\",\"test.phase.setup\":\"Preparazione\",\"test.phase.setup.hint\":\"prima dei passi\",\"test.phase.steps\":\"Passi\",\"test.phase.steps.hint\":\"quello che lo scenario fa e verifica\",\"test.port\":\"Porta\",\"test.portAuto\":\"automatica\",\"test.probe\":\"Sonda\",\"test.problem.linkGone\":\"Un collegamento aggiunto dal test arriva a un blocco che non c'è più\",\"test.problem.modelName\":\"Il modello {schema} ha il nome di uno schema del progetto\",\"test.problem.replacedGone\":\"Il blocco reale {block} sostituito nel test non c'è più nel suo schema\",\"test.problem.scopeGone\":\"Lo schema {schema} del test non c'è più nel progetto\",\"test.removeModel\":\"Togliere il modello «{name}»?\",\"test.removeScenario\":\"Togliere lo scenario «{name}»?\",\"test.repeatFrom\":\"Dal passo\",\"test.replace\":\"Sostituisci nel test\",\"test.replacedGone\":\"Blocchi sostituiti che non ci sono più nello schema: {list}\",\"test.reportFailed\":\"Il report del test non si è potuto salvare: {error}\",\"test.reportGone\":\"Il report non c'è più\",\"test.reportRun\":\"Velocità {speed} · seme {seed}\",\"test.reportWhen\":\"Iniziato {start} · durato {seconds}\",\"test.reports\":\"Report\",\"test.reportsHint\":\"Ogni esecuzione del test salva un report in test/report (gli ultimi 20).\",\"test.restore\":\"Torna al blocco reale\",\"test.run\":\"Esegui test\",\"test.runAgain\":\"Esegui di nuovo\",\"test.runScenario\":\"Esegui questo scenario\",\"test.running\":\"Test {name}: {time}\",\"test.scenarioTime\":\"{simulated} di tempo del test in {real}\",\"test.scenarios\":\"Scenari\",\"test.scenariosHint\":\"Ogni scenario fa ripartire il programma: Preparazione, poi Passi, poi Pulizia (sempre, anche dopo un errore).\",\"test.schemaGone\":\"Lo schema «{name}» non c'è più nel progetto\",\"test.schemas\":\"Schemi e modelli\",\"test.schemasHint\":\"Apri la versione di test di uno schema per sostituire blocchi reali e aggiungere sonde e verifiche.\",\"test.schemasPartHint\":\"Un test di una parte fa girare solo i blocchi scelti; i suoi ingressi e le sue uscite sono le colonne della tabella dei casi.\",\"test.scope.hint.part\":\"Girano solo alcuni blocchi di uno schema, come uno unit test.\",\"test.scope.hint.project\":\"Girano tutti gli schemi del progetto, come in Prova.\",\"test.scope.hint.schemas\":\"Girano solo gli schemi scelti.\",\"test.scope.kind.part\":\"Una parte di uno schema\",\"test.scope.kind.project\":\"Tutto il progetto\",\"test.scope.kind.schemas\":\"Alcuni schemi\",\"test.scope.label\":\"Cosa prova\",\"test.scope.part\":{\"one\":\"Il blocco selezionato in «{name}»\",\"other\":\"I {n} blocchi selezionati in «{name}»\"},\"test.scope.project\":\"Tutto il progetto\",\"test.scope.schema\":\"Lo schema «{name}»\",\"test.seconds\":\"Secondi\",\"test.seed\":\"Seme\",\"test.seedHint\":\"Lo stesso seme dà gli stessi numeri a caso: stesso test, stesso risultato.\",\"test.shape\":\"Forma\",\"test.shape.saw\":\"Dente di sega\",\"test.shape.sine\":\"Seno\",\"test.shape.square\":\"Quadra\",\"test.shape.triangle\":\"Triangolo\",\"test.source\":\"Da\",\"test.source.capture\":\"Una cattura\",\"test.source.console\":\"Una console\",\"test.source.port\":\"Una porta\",\"test.source.probe\":\"Una sonda\",\"test.source.ui\":\"Un componente\",\"test.speed\":\"Velocità\",\"test.speed.0\":\"Il più veloce possibile\",\"test.speed.1\":\"Tempo reale (×1)\",\"test.speed.10\":\"×10\",\"test.speed.100\":\"×100\",\"test.speedHint\":\"Il tempo del test: a ×10 dieci minuti passano in uno; il più veloce possibile salta le attese.\",\"test.statusScenarios\":{\"one\":\"1 scenario\",\"other\":\"{n} scenari\"},\"test.statusCases\":{\"one\":\"1 caso\",\"other\":\"{n} casi\"},\"test.stop\":\"Ferma\",\"test.tab\":\"Test\",\"test.tabLabel\":\"{name} · test {test}\",\"test.target\":\"Blocco\",\"test.text\":\"Testo\",\"test.timeColumn\":\"Colonna del tempo\",\"test.times\":\"Volte\",\"test.to\":\"A\",\"test.tolerance\":\"Tolleranza\",\"test.touching\":\"{block} in {schema} tocca il mondo ({effects})\",\"test.unkeep\":\"Non lasciarlo più vero\",\"test.unknownEffects\":\"I moduli di questi blocchi non dicono cosa toccano, quindi il test non li ha potuti controllare: {list}\",\"test.up\":\"Sposta su\",\"test.value\":\"Valore\",\"test.values\":\"Valori\",\"test.verdict.empty\":\"Niente da eseguire\",\"test.verdict.ending\":\"In chiusura\",\"test.verdict.error\":\"Errore\",\"test.verdict.failed\":\"Fallito\",\"test.verdict.ok\":\"Fatto\",\"test.verdict.passed\":\"Passato\",\"test.verdict.running\":\"In corso\",\"test.verdict.skipped\":\"Saltato\",\"test.verdict.stopped\":\"Fermato\",\"test.verdict.waiting\":\"In attesa\",\"test.when\":\"Quando\",\"test.when.during\":\"Per tutto (s)\",\"test.when.now\":\"Adesso\",\"test.when.within\":\"Entro (s)\",\"test.which\":\"Test\",\"test.window\":\"Finestra\",\"chg.more\":{\"one\":\"altra 1\",\"other\":\"altre {n}\"},\"chg.label\":\"etichetta: {before} → {after}\",\"chg.ports\":\"porte\",\"chg.other\":\"altri dettagli\",\"chg.changed\":\"«{name}» cambiato\",\"chg.removed\":\"«{name}» tolto\",\"chg.added\":\"Blocco nuovo «{name}»\",\"chg.withLinks\":{\"zero\":\"senza collegamenti\",\"one\":\"con 1 collegamento\",\"other\":\"con {n} collegamenti\"},\"chg.linked\":\"Collegamento nuovo\",\"chg.unlinked\":\"Collegamento tolto\",\"chg.groups\":\"Gruppi cambiati\",\"chg.conflictHint\":\"Lo schema vero è cambiato qui dopo la modifica nel test: applicandola vince la versione del test\",\"chg.conflict\":\"in conflitto\",\"chg.ok\":\"si applica\",\"chg.all\":\"Tutte\",\"chg.change\":\"Modifica\",\"chg.state\":\"Stato\",\"chg.hint\":\"I blocchi sostituiti e i blocchi di test restano nel test: non vanno mai nello schema vero. Annulla nello schema vero toglie le modifiche applicate.\",\"chg.title\":\"Modifiche del test a «{name}»\",\"chg.text\":\"Il test «{test}» prova queste modifiche. Scegli quelle da applicare allo schema vero, o da scartare.\",\"chg.discard\":\"Scarta\",\"chg.apply\":\"Applica\",\"chg.discardQ\":{\"one\":\"Scartare 1 modifica?\",\"other\":\"Scartare {n} modifiche?\"},\"chg.discardText\":\"Lì il test torna allo schema vero. Non si può annullare.\",\"chg.reason.gone\":\"non c'è più nello schema\",\"chg.reason.idTaken\":\"nome già usato nello schema\",\"chg.reason.no\":\"non si applica\",\"test.changesCount\":{\"one\":\"1 modifica allo schema vero\",\"other\":\"{n} modifiche allo schema vero\"},\"test.changesConflicts\":\"{n} in conflitto\",\"test.reviewChanges\":\"Rivedi e applica…\",\"rep.changes\":{\"one\":\"Provato con 1 modifica non applicata agli schemi veri: questo report non prova il progetto vero\",\"other\":\"Provato con {n} modifiche non applicate agli schemi veri: questo report non prova il progetto vero\"},\"test.problem.changeConflict\":\"Una modifica del test è in conflitto con lo schema vero (lì è cambiato dopo)\",\"test.problem.changedGone\":\"Un blocco cambiato nel test non c'è più nello schema vero\",\"keys.kind.test\":\"test\",\"keys.kind.report\":\"report\",\"keys.templateTest\":\"Salva il test come template…\",\"tip.newTest\":\"Aggiunge al progetto un nuovo test, con i suoi scenari e casi\",\"tip.testLastReport\":\"Apre il report dell'ultima esecuzione di questo test\",\"tip.templateTest\":\"Salva questo test come template\",\"tip.openTest\":\"Apre il test di questo report\",\"tip.runAgain\":\"Esegue di nuovo il test di questo report\",\"tip.compare\":\"Confronta questo report con un'altra esecuzione dello stesso test\",\"tip.compareOff\":\"Smette di confrontare: si vede solo questo report\",\"tip.exportHtml\":\"Salva il report come pagina HTML, da leggere o condividere\",\"tip.exportCsv\":\"Salva i valori del report in un file CSV, per un foglio di calcolo\",\"tip.runTest\":\"Esegue un test del progetto, con i suoi scenari e casi, e ne scrive il report\",\"tip.testLastRun\":\"Mostra nelle console l'ultima esecuzione di un test\"}}")
}, Ee = ".ls-tplt-ed{gap:4px;max-height:320px;display:grid;overflow:auto}.ls-tplt-ed h4{margin:6px 0 0;font-size:12.5px}.ls-tplt-ed .ls-hint{margin:0}.ls-tplt-tab{width:100%}.ls-tplt-tab td{vertical-align:middle}.ls-tplt-ph{margin:0;padding-left:18px;font-size:12px}.ls-tplt-ph code{font-size:11.5px}.ls-ts{flex-direction:column}.ls-ts-body{flex:1;max-width:1100px;min-height:0;padding:14px 18px 30px;overflow:auto}.ls-ts-head{align-items:center;gap:10px;margin-bottom:10px;display:flex}.ls-ts-head h2{margin:0;font-size:17px}.ls-ts-head .sp,.ls-ts-row .sp,.ls-ts-live-h .sp{flex:1}.ls-ts-sec{border-top:1px solid var(--border);padding:10px 0 6px}.ls-ts-sec>h3,.ls-ts-sec>summary{margin:2px 0 8px;font-size:14px}.ls-ts-row{flex-wrap:wrap;align-items:flex-end;gap:10px;display:flex}.ls-ts-row>.ls-field{min-width:160px}.ls-ts-checks{flex-wrap:wrap;gap:4px 14px;margin:0 0 8px;display:flex}.ls-ts-chips{flex-wrap:wrap;gap:6px;margin:4px 0 10px;display:flex}.ls-ts-chip{border:1px solid var(--border);background:var(--side);color:var(--text);font:inherit;cursor:pointer;border-radius:14px;padding:3px 12px;font-size:12px}.ls-ts-chip.on{border-color:var(--accent);background:color-mix(in srgb, var(--accent) 14%, transparent);font-weight:600}.ls-ts-chip.add{font-weight:600}.ls-ts-phase{margin:6px 0 12px}.ls-ts-steps{gap:4px;margin:4px 0;display:grid}.ls-ts-step{border:1px solid var(--border);background:var(--side);border-radius:6px;flex-wrap:wrap;align-items:flex-end;gap:6px 8px;padding:6px 8px;display:flex}.ls-ts-n{color:var(--faint);align-self:center;min-width:16px;font-size:11px}.ls-ts-do{align-self:center;min-width:90px;font-size:12px}.ls-ts-f{color:var(--dim);gap:2px;font-size:11px;display:grid}.ls-ts-f input.num{width:70px}.ls-ts-f input.short{width:110px}.ls-ts-tools{align-self:center;gap:2px;margin-left:auto;display:flex}.ls-ts-desc{align-self:center;font-style:italic}.ls-ts-cases{overflow-x:auto}.ls-ts-cases th.in,.ls-ts-cases td.in{background:#3b82f60f}.ls-ts-cases th.out,.ls-ts-cases td.out{background:color-mix(in srgb, var(--lc-test,#2fa36b) 7%, transparent)}.ls-ts-banner{background:color-mix(in srgb, var(--lc-test,#2fa36b) 12%, var(--side));border-bottom:1px solid color-mix(in srgb, var(--lc-test,#2fa36b) 40%, var(--border));flex:none;align-items:center;gap:8px;padding:5px 12px;font-size:12px;display:flex}.ls-ts-banner .sp{flex:1}.ls-ts-banner .warn{color:var(--warning);font-weight:600}.ls-ts-banner.alert{background:color-mix(in srgb, var(--warning) 16%, var(--side))}.ls-ts-link{white-space:nowrap;color:var(--accent);font:inherit;cursor:pointer;background:0 0;border:0;flex:none;text-decoration:underline}.ls-ts-v{background:var(--hover);color:var(--dim);white-space:nowrap;border-radius:9px;padding:1px 8px;font-size:11px;font-weight:600;display:inline-block}.ls-ts-v.passed,.ls-ts-v.ok{color:#1d7a4e;background:#2fa36b2e}.ls-ts-v.failed,.ls-ts-v.error{background:color-mix(in srgb, var(--danger) 18%, transparent);color:var(--danger)}.ls-ts-v.running{background:color-mix(in srgb, var(--accent) 18%, transparent);color:var(--accent)}.ls-ts-v.stopped,.ls-ts-v.skipped{background:color-mix(in srgb, var(--warning) 18%, transparent);color:var(--warning)}.ls-ts-dot{background:var(--faint);border-radius:50%;width:8px;height:8px}.ls-ts-dot.passed{background:#2fa36b}.ls-ts-dot.failed,.ls-ts-dot.error{background:var(--danger)}.ls-ts-dot.running,.ls-ts-dot.ending{background:var(--accent)}.ls-ts-dot.stopped{background:var(--warning)}.ls-dpanel>.ls-ts-live{flex:1;min-height:0}.ls-ts-live{padding:6px 12px 12px;font-size:12px}.ls-ts-live-h{align-items:center;gap:8px;margin-bottom:6px;display:flex}.ls-ts-live-h em,.ls-ts-sc summary em{color:var(--danger);font-style:normal}.ls-ts-live-h .act{border:1px solid var(--border);background:var(--side);color:var(--text);font:inherit;cursor:pointer;border-radius:5px;align-items:center;gap:4px;padding:2px 8px;display:flex}.ls-ts-sc{margin:2px 0}.ls-ts-sc summary{cursor:pointer;align-items:center;gap:8px;display:flex}.ls-ts-sc summary .sp{flex:1}.ls-rep-forced{outline:1px dashed var(--warning);outline-offset:1px}.ls-ts-rtable tr.ls-rep-manual td{font-style:italic}.ls-rep-warn{color:var(--warning);align-items:center;gap:6px;margin:4px 0;font-size:12px;display:flex}.ls-ts-err .ico,.ls-rep-warn .ico{flex:none}.ls-rep-redo{border:1px solid var(--border);background:var(--side);color:var(--text);font:inherit;cursor:pointer;border-radius:5px;align-items:center;gap:4px;padding:1px 8px;font-size:12px;display:inline-flex}.ls-rep-redo:disabled{opacity:.5;cursor:default}.ls-rep-cmp{border:1px solid color-mix(in srgb, var(--accent) 40%, var(--border));background:color-mix(in srgb, var(--accent) 6%, transparent);border-radius:6px;margin-bottom:10px;padding:8px 10px}.ls-rep-cmp-head{align-items:center;gap:8px;display:flex}.ls-rep-cmp-head .sp{flex:1}.ls-rep-chg{white-space:nowrap;font-size:11px;font-weight:600}.ls-rep-chg.newFail{color:var(--danger)}.ls-rep-chg.newPass{color:#1d7a4e}.ls-rep-chg.changed{color:var(--warning)}.ls-rep-chg.added,.ls-rep-chg.removed{color:var(--dim)}.ls-rep-missing{flex-wrap:wrap;align-items:center;gap:4px 6px;font-size:12px;display:flex}.ls-rep-block{color:var(--accent);font:inherit;cursor:pointer;background:0 0;border:0;padding:0;text-decoration:underline}.ls-ts-steps-live{margin:2px 0 6px 18px;padding:0;list-style:none}.ls-ts-steps-live li{gap:10px;padding:1px 0;display:flex}.ls-ts-steps-live li .at{color:var(--faint);text-align:right;min-width:48px;font-family:var(--mono)}.ls-ts-steps-live li .msg{color:var(--dim)}.ls-ts-steps-live li.failed,.ls-ts-steps-live li.error{color:var(--danger)}.ls-ts-steps-live li.skipped{color:var(--faint)}.ls-ts-summary{flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px;display:flex}.ls-ts-err{color:var(--danger);margin:4px 0}.ls-ts-warn{margin:0 0 10px;padding:0;list-style:none}.ls-ts-warn li{color:var(--warning);align-items:center;gap:6px;font-size:12px;display:flex}.ls-ts-rtable td{vertical-align:top;padding:3px 6px;font-size:12px}.ls-ts-rtable tr.failed td,.ls-ts-rtable tr.error td{background:color-mix(in srgb, var(--danger) 7%, transparent)}.ls-ts-chart{min-height:220px;margin:4px 0 10px}.ls-ts-console{max-height:220px;font-family:var(--mono);background:var(--side);border:1px solid var(--border);border-radius:6px;margin:4px 0 10px;padding:6px 8px;font-size:11.5px;overflow:auto}.ls-ts-bar{background:var(--hover);border-radius:4px;max-width:420px;height:8px;overflow:hidden}.ls-ts-bar>i{background:#2fa36b;height:100%;display:block}.ls-tsx-badge{background:var(--hover);color:var(--muted);white-space:nowrap;border-radius:9px;padding:1px 7px;font-size:11px}.ls-tsx-badge.skip{background:color-mix(in srgb, var(--muted) 22%, transparent)}.ls-tsx-badge.pass{color:#2fa36b;background:#2fa36b38}.ls-tsx-badge.fail{color:#d64545;background:#d6454538}.ls-tsx-badge.breakpoint{color:#d64545;background:#d6454529}.ls-ts-step.ls-tsx-skip>:not(.ls-ts-tools):not(.ls-tsx-badge){opacity:.55}.ls-ts-n.ls-tsx-bp{color:#fff;text-align:center;background:#d64545;border-radius:8px;padding:0 4px}.ls-tsx-card{border:1px solid var(--border);border-radius:8px;margin:0 0 10px;padding:8px 10px}.ls-tsx-use{color:var(--muted);margin:2px 0 6px;font-size:12px;display:block}.ls-tsx-use.real{color:var(--warning,#c58a00);font-weight:600}.ls-tsx-rows{flex-direction:column;gap:6px;display:flex}.ls-tsx-row{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.ls-tsx-block{min-width:220px;font-size:12.5px}.ls-tsx-over{flex-wrap:wrap;align-items:flex-end;gap:6px;display:flex}.ls-tsx-warn{color:var(--warning,#c58a00);align-items:center;gap:6px;margin:4px 0 8px;font-size:12.5px;display:flex}.ls-ts .ls-insp-acts{flex-wrap:wrap;align-items:center;gap:8px;margin:6px 0;display:flex}.ls-ts .pill{background:color-mix(in srgb, var(--lc-test,#2fa36b) 16%, transparent);color:#1d7a4e;border-radius:8px;margin-left:6px;padding:0 6px;font-size:10px}.ls-ts td>.ico,.ls-ts h2+.ico{vertical-align:middle;margin-right:6px}.ls-tpan{box-sizing:border-box;height:100%;color:var(--text);background:var(--surface);flex-direction:column;gap:10px;padding:10px 12px;font-size:12.5px;display:flex;overflow:auto}.ls-tpan-bar{flex-wrap:wrap;align-items:center;gap:6px;display:flex}.ls-tpan-bar .sp{flex:1}.ls-tpan-btn{border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface);height:26px;color:var(--text);font:inherit;cursor:pointer;align-items:center;gap:5px;padding:0 9px;display:inline-flex}.ls-tpan-btn:hover:not(:disabled){background:var(--hover)}.ls-tpan-btn:disabled{opacity:.5;cursor:default}.ls-tpan-btn.danger{color:var(--danger)}.ls-tpan-sps{border:1px solid var(--border);border-radius:var(--radius-sm);display:inline-flex;overflow:hidden}.ls-tpan-sp{border:0;border-right:1px solid var(--border);height:24px;color:var(--dim);font:inherit;cursor:pointer;background:0 0;padding:0 8px}.ls-tpan-sp:last-child{border-right:0}.ls-tpan-sp.on{background:var(--accent);color:#fff}.ls-tpan-status{border-radius:var(--radius-sm);background:var(--hover);flex-wrap:wrap;align-items:baseline;gap:10px;padding:6px 8px;display:flex}.ls-tpan-time{font-family:var(--mono);font-size:15px;font-weight:600}.ls-tpan-sc{font-weight:600}.ls-tpan-next{color:var(--dim)}.ls-tpan-paused{color:var(--accent);font-weight:600}.ls-tpan-alarm{border-radius:var(--radius-sm);background:color-mix(in srgb, var(--danger) 14%, transparent);color:var(--danger);align-items:center;gap:6px;margin:4px 0;padding:6px 8px;font-weight:600;display:flex}.ls-tpan-alarm[hidden]{display:none}.ls-tpan-note{color:var(--danger);min-height:0;margin:0;font-size:11.5px}.ls-tpan-note:empty{display:none}.ls-tpan-sec h3{text-transform:uppercase;letter-spacing:.05em;color:var(--dim);margin:0 0 6px;font-size:10.5px;font-weight:700}.ls-tpan-list{flex-direction:column;gap:6px;display:flex}.ls-tpan-src{border:1px solid var(--border);border-radius:var(--radius-sm);flex-direction:column;gap:4px;padding:6px 8px;display:flex}.ls-tpan-f{grid-template-columns:110px 1fr;align-items:center;gap:6px;display:grid}.ls-tpan-f>span{color:var(--dim);font-size:11.5px}.ls-tpan-f .ctl-slider{align-items:center;gap:6px;display:flex}.ls-tpan-f .ctl-slider input{flex:1;min-width:0}.ls-tpan-probe{border-bottom:1px solid var(--border);align-items:center;gap:8px;padding:3px 0;display:flex}.ls-tpan-probe>span{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.ls-tpan-probe output{font-family:var(--mono)}.ls-tpan-mini{border:1px solid var(--border);border-radius:var(--radius-sm);height:20px;color:var(--accent);font:inherit;cursor:pointer;background:0 0;padding:0 6px;font-size:11px}.ls-tpan-mini:disabled{opacity:.5;cursor:default}.ls-tpan-badge{background:var(--hover);color:var(--dim);border-radius:8px;margin-left:6px;padding:0 5px;font-size:10.5px;font-weight:600;display:inline-block}.ls-ts-steps-live li.manual{font-style:italic}.ls-ts-banner.changes{border-bottom-color:color-mix(in srgb, #d97706 45%, var(--border))}.ls-ts-changes{color:#b45f06;align-items:center;gap:8px;font-weight:600;display:inline-flex}.ls-chg-table{border-collapse:collapse;width:100%;font-size:12px}.ls-chg-table th{text-align:left;color:var(--dim);border-bottom:1px solid var(--border);padding:4px 6px;font-size:11px}.ls-chg-table td{border-bottom:1px solid var(--border);vertical-align:top;padding:5px 6px}.ls-chg-table tr.off td{opacity:.6}.ls-chg-table .mono{font-family:var(--mono);font-size:11px}.ls-chg-tag{white-space:nowrap;border-radius:3px;margin-left:6px;padding:0 6px;font-size:10.5px;font-weight:700;display:inline-block}.ls-chg-tag.ok{background:color-mix(in srgb, var(--success,#2da44e) 15%, transparent);color:var(--success,#2da44e)}.ls-chg-tag.warn{color:#b45f06;background:#d9770629}.ls-chg-tag.ko{background:color-mix(in srgb, var(--danger,#e5484d) 14%, transparent);color:var(--danger,#e5484d)}.ls-rep-changes summary{color:#b45f06}.ls-rep-changes ul{margin:6px 0 0 18px;font-size:12px}", x = (e) => e, S = {
	lang: "en",
	date: (e) => String(e),
	number: (e) => String(e),
	t: (e) => e
};
function De(e) {
	x = e.t, S = e;
}
// modules/test/ide/host.js
var C = null;
function Oe(e) {
	C = e;
}
// modules/test/ide/model.js
var ke = Object.freeze({
	test: "lilos-lstest/1",
	report: "lilos-lsrep/1"
}), w = Object.freeze({
	test: "lstest",
	report: "lsrep"
}), Ae = (e) => !!e && typeof e == "object" && !Array.isArray(e), je = (e) => JSON.parse(JSON.stringify(e)), Me = class e extends _ {
	static create(t = "Test", n = { kind: "project" }) {
		return new e({
			format: ke.test,
			name: String(t),
			description: "",
			scope: je(n),
			isolated: !0,
			seed: 1,
			time: { speed: 1 },
			maxSeconds: 3600,
			schemas: {},
			models: {},
			links: [],
			scenarios: [{
				id: "s1",
				name: "Scenario 1",
				setup: [],
				steps: [],
				cleanup: []
			}],
			cases: {
				inputs: [],
				outputs: [],
				rows: []
			}
		});
	}
	static parse(t) {
		let n = typeof t == "string" ? JSON.parse(t) : t;
		if (!Ae(n) || n.format !== ke.test) throw Error(x("model.notTest"));
		return new e(je(n));
	}
}, Ne = "test", Pe = "report", Fe = "dati", Ie = 20, Le = 4 << 20, Re = (e) => e.includes(".") ? e.slice(0, e.lastIndexOf(".")) : e, ze = (e) => e.includes(".") ? e.slice(e.lastIndexOf(".") + 1).toLowerCase() : "";
function T(e, { make: t = !1 } = {}) {
	return e?.project ? xe(e.folder, "test")?.id ?? (t ? i.create(e.folder, {
		type: "folder",
		name: "test"
	}).id : null) : null;
}
var Be = (e, t) => {
	let n = T(e);
	return n ? xe(n, t)?.id ?? null : null;
};
function E(e) {
	let t = T(e);
	if (!t) return [];
	let n = [], r = (t, a) => {
		for (let o of i.children(t)) o.type === "folder" ? a === 0 && [
			"report",
			"dati",
			"ui"
		].includes(o.name.toLowerCase()) || r(o.id, a + 1) : ze(o.name) === w.test && n.push({
			name: Re(o.name),
			path: e.relative(o.id),
			node: o
		});
	};
	return r(t, 0), n.sort((e, t) => e.name.localeCompare(t.name));
}
async function Ve(e, t, n = { kind: "project" }, r = null, a = null) {
	let o = String(t).trim() || "Test";
	if (E(e).some((e) => e.name.toLowerCase() === o.toLowerCase())) throw Error(x("ws.nameTaken", { name: o }));
	let s = a ?? T(e, { make: !0 }), c = i.create(s, {
		type: "file",
		name: i.uniqueName(s, `${o}.${w.test}`)
	}), l = Me.create(o, n);
	return r && l.edit("init", r, { record: !1 }), await i.write(c.id, l.toText()), e.emit("change"), e.relative(c.id);
}
function He(e) {
	let t = Be(e, "ui");
	if (!t) return [];
	let n = [], r = (t) => {
		for (let a of i.children(t)) a.type === "folder" ? r(a.id) : ze(a.name) === te.window && n.push({
			name: Re(a.name),
			path: e.relative(a.id),
			node: a
		});
	};
	return r(t), n.sort((e, t) => e.name.localeCompare(t.name));
}
async function Ue(e) {
	let t = {};
	for (let n of He(e)) t[n.name] = (await e.doc(n.path)).toJSON();
	return t;
}
async function We(e, t) {
	let n = String(t).trim() || "finestra";
	if (e.windowNames({ extra: !0 }).some((e) => e.toLowerCase() === n.toLowerCase())) throw Error(x("ws.nameTaken", { name: n }));
	let r = T(e, { make: !0 }), a = xe(r, "ui")?.id ?? i.create(r, {
		type: "folder",
		name: "ui"
	}).id, o = i.create(a, {
		type: "file",
		name: i.uniqueName(a, `${n}.${te.window}`)
	});
	return await i.write(o.id, y.create(n).toText()), e.emit("change"), e.relative(o.id);
}
function Ge(e, t) {
	let n = Be(e, Pe);
	if (!n) return [];
	let r = `${t} `;
	return i.children(n).filter((e) => e.type === "file" && ze(e.name) === w.report && e.name.startsWith(r)).map((e) => ({
		id: e.id,
		name: e.name,
		time: e.modified ?? e.mtime ?? 0
	})).sort((e, t) => t.name.localeCompare(e.name));
}
async function Ke(e, t, n) {
	let r = T(e, { make: !0 }), a = xe(r, "report")?.id ?? i.create(r, {
		type: "folder",
		name: "report"
	}).id, o = new Date(n?.ended ?? Date.now()), s = (e) => String(e).padStart(2, "0"), c = `${o.getFullYear()}-${s(o.getMonth() + 1)}-${s(o.getDate())} ${s(o.getHours())}.${s(o.getMinutes())}.${s(o.getSeconds())}`, l = i.create(a, {
		type: "file",
		name: i.uniqueName(a, `${t} ${c}.${w.report}`)
	});
	await i.write(l.id, `${JSON.stringify(n)}\n`);
	let u = Ge(e, t).slice(Ie);
	return u.length && i.trash(u.map((e) => e.id)), e.emit("change"), l.id;
}
async function qe(e) {
	let t = Be(e, Fe);
	if (!t) return {};
	let n = {}, r = 0, a = async (e, t) => {
		for (let o of i.children(e)) {
			if (o.type === "folder") {
				await a(o.id, `${t}${o.name}/`);
				continue;
			}
			if (!/\.(csv|tsv|txt)$/i.test(o.name)) continue;
			let e = String(await i.read(o.id) ?? "");
			if (r += e.length, r > Le) throw Error(x("test.dataTooBig"));
			n[`${t}${o.name}`] = e;
		}
	};
	return await a(t, `${Fe}/`), n;
}
function Je(e) {
	let t = Be(e, Fe);
	if (!t) return [];
	let n = [], r = (e, t) => {
		for (let a of i.children(e)) a.type === "folder" ? r(a.id, `${t}${a.name}/`) : /\.(csv|tsv|txt)$/i.test(a.name) && n.push(`${t}${a.name}`);
	};
	return r(t, `${Fe}/`), n.sort();
}
function Ye(e, t) {
	let n = [];
	for (let r of Object.values(e.schemas ?? {})) {
		for (let e of Object.values(r.replace ?? {})) e.config?.custom?.id === t && n.push(e);
		for (let e of r.blocks ?? []) e.config?.custom?.id === t && n.push(e);
	}
	return n;
}
// modules/test/lib/shared/logic-test.js
var Xe = "lilos-lstest/1", D = (e) => !!e && typeof e == "object" && !Array.isArray(e), O = (e) => e === void 0 ? void 0 : JSON.parse(JSON.stringify(e)), k = (e) => `${e.from[0]}.${e.from[1]}>${e.to[0]}.${e.to[1]}`;
function A(e) {
	let t = D(e) ? O(e) : {}, n = D(t.scope) ? t.scope : {}, r = [
		"project",
		"schemas",
		"part"
	].includes(n.kind) ? n.kind : "project", i = {};
	for (let [e, n] of Object.entries(D(t.schemas) ? t.schemas : {})) D(n) && (i[e] = {
		replace: D(n.replace) ? Object.fromEntries(Object.entries(n.replace).filter(([, e]) => D(e) && typeof e.type == "string")) : {},
		blocks: Array.isArray(n.blocks) ? n.blocks.filter((e) => D(e) && typeof e.id == "string") : [],
		links: Array.isArray(n.links) ? n.links.filter(it) : [],
		keep: Array.isArray(n.keep) ? n.keep.filter((e) => typeof e == "string") : [],
		...et(n)
	});
	let a = Number(t.time?.speed);
	return {
		format: Xe,
		name: String(t.name ?? "Test").slice(0, 80),
		description: String(t.description ?? "").slice(0, 2e3),
		scope: r === "schemas" ? {
			kind: r,
			schemas: Array.isArray(n.schemas) ? n.schemas.map(String) : []
		} : r === "part" ? {
			kind: r,
			schema: String(n.schema ?? ""),
			blocks: Array.isArray(n.blocks) ? n.blocks.map(String) : []
		} : { kind: r },
		isolated: t.isolated !== !1,
		seed: Number.isInteger(t.seed) && t.seed > 0 ? t.seed : 1,
		time: { speed: [
			0,
			1,
			10,
			100
		].includes(a) ? a : 1 },
		maxSeconds: at(t.maxSeconds, 1, 2592e3, 3600),
		schemas: i,
		models: D(t.models) ? Object.fromEntries(Object.entries(t.models).filter(([, e]) => D(e))) : {},
		links: Array.isArray(t.links) ? t.links.filter((e) => D(e) && typeof e.from == "string" && typeof e.to == "string") : [],
		scenarios: Array.isArray(t.scenarios) ? t.scenarios.filter(D).map(ot) : [],
		cases: st(t.cases),
		configs: tt(t.configs),
		safety: nt(t.safety),
		cycleMs: at(t.cycleMs, 0, 6e4, 0)
	};
}
var Ze = 20, Qe = 20, $e = 100;
function et(e) {
	let t = {}, n = D(e.changed) ? Object.fromEntries(Object.entries(e.changed).filter(([, e]) => D(e) && D(e.block) && D(e.base))) : {};
	Object.keys(n).length && (t.changed = n);
	let r = D(e.removed) ? Object.fromEntries(Object.entries(e.removed).filter(([, e]) => D(e))) : {};
	Object.keys(r).length && (t.removed = r);
	let i = Array.isArray(e.unlinked) ? e.unlinked.filter(it) : [];
	return i.length && (t.unlinked = i), D(e.groups) && Array.isArray(e.groups.groups) && (t.groups = {
		base: Array.isArray(e.groups.base) ? e.groups.base : [],
		groups: e.groups.groups
	}), t;
}
function tt(e) {
	if (!Array.isArray(e)) return [];
	let t = [], n = /* @__PURE__ */ new Set();
	for (let [r, i] of e.filter(D).slice(0, Ze).entries()) {
		let e = typeof i.id == "string" && i.id && !n.has(i.id) ? i.id.slice(0, 40) : `c${r + 1}`;
		n.add(e);
		let a = {};
		for (let [e, t] of Object.entries(D(i.real) ? i.real : {})) /^[^/]+\/[^/]+$/.test(e) && (a[e] = D(t) ? t : {});
		t.push({
			id: e,
			name: String(i.name ?? e).slice(0, 80),
			real: a
		});
	}
	return t;
}
function nt(e) {
	let t = D(e) ? e : {};
	return {
		alarms: (Array.isArray(t.alarms) ? t.alarms : []).filter((e) => D(e) && D(e.source)).slice(0, Qe).map((e, t) => ({
			name: String(e.name ?? `Allarme ${t + 1}`).slice(0, 80),
			source: e.source,
			op: gt.includes(e.op) ? e.op : "gt",
			value: e.value,
			value2: e.value2,
			tolerance: Number(e.tolerance) || 0,
			during: Math.max(0, Number(e.during) || 0)
		})),
		safe: (Array.isArray(t.safe) ? t.safe : []).filter((e) => D(e) && D(e.target) && typeof e.target.block == "string").slice(0, $e).map((e) => ({
			target: {
				schema: String(e.target.schema ?? ""),
				block: e.target.block,
				port: String(e.target.port ?? "")
			},
			value: e.value
		}))
	};
}
var rt = (e, t) => t ? e?.configs?.find((e) => e.id === t) ?? null : null, it = (e) => D(e) && Array.isArray(e.from) && Array.isArray(e.to) && e.from.length === 2 && e.to.length === 2, at = (e, t, n, r) => Number.isFinite(Number(e)) ? Math.min(n, Math.max(t, Math.round(Number(e)))) : r;
function ot(e, t) {
	let n = (e) => Array.isArray(e) ? e.filter((e) => D(e) && typeof e.do == "string") : [];
	return {
		id: String(e.id ?? `s${t + 1}`),
		name: String(e.name ?? `Scenario ${t + 1}`).slice(0, 80),
		setup: n(e.setup),
		steps: n(e.steps),
		cleanup: n(e.cleanup)
	};
}
function st(e) {
	let t = (e) => Array.isArray(e) ? e.filter((e) => D(e) && typeof e.key == "string").map((e) => ({
		key: e.key,
		label: String(e.label ?? e.key),
		sequence: e.sequence === !0
	})) : [];
	return {
		inputs: t(e?.inputs),
		outputs: t(e?.outputs),
		rows: Array.isArray(e?.rows) ? e.rows.filter(D).map((e) => ({
			name: String(e.name ?? ""),
			in: D(e.in) ? e.in : {},
			out: D(e.out) ? e.out : {},
			tol: D(e.tol) ? e.tol : {}
		})) : []
	};
}
function ct(e, t) {
	let n = {
		...O(e),
		type: t.type,
		v: Number.isInteger(t.v) ? t.v : 1,
		config: D(t.config) ? O(t.config) : {},
		replaces: {
			type: e.type,
			v: e.v ?? 1,
			config: O(e.config ?? {})
		}
	};
	return typeof t.label == "string" && t.label && (n.label = t.label), n;
}
function j(e, t) {
	let n = O(e), r = t ?? {}, i = [];
	n.blocks = Array.isArray(n.blocks) ? n.blocks : [], n.links = Array.isArray(n.links) ? n.links : [];
	for (let [e, t] of Object.entries(r.removed ?? {})) {
		let r = n.blocks.find((t) => t.id === e);
		r && (M(r, t) || i.push({
			code: "changeConflict",
			block: e,
			kind: "removed"
		}), n.blocks = n.blocks.filter((t) => t.id !== e), n.links = n.links.filter((t) => t.from[0] !== e && t.to[0] !== e));
	}
	for (let [e, t] of Object.entries(r.changed ?? {})) {
		let r = n.blocks.findIndex((t) => t.id === e);
		r < 0 ? i.push({
			code: "changedGone",
			block: e
		}) : (M(n.blocks[r], t.base) || i.push({
			code: "changeConflict",
			block: e,
			kind: "changed"
		}), n.blocks[r] = {
			...O(t.block),
			id: e,
			x: n.blocks[r].x,
			y: n.blocks[r].y
		});
	}
	if (r.unlinked?.length) {
		let e = new Set(r.unlinked.map(k));
		n.links = n.links.filter((t) => !e.has(k(t)));
	}
	r.groups && (JSON.stringify(n.groups ?? []) !== JSON.stringify(r.groups.base ?? []) && i.push({
		code: "changeConflict",
		kind: "groups"
	}), n.groups = O(r.groups.groups));
	let a = new Set(n.blocks.map((e) => e.id));
	for (let [e, t] of Object.entries(r.replace ?? {})) {
		let r = n.blocks.findIndex((t) => t.id === e);
		r < 0 ? i.push({
			code: "replacedGone",
			block: e,
			type: t.type
		}) : n.blocks[r] = ct(n.blocks[r], t);
	}
	let o = {};
	for (let e of r.blocks ?? []) {
		let t = e.id;
		if (a.has(t)) {
			let n = 2;
			for (; a.has(`${e.id}_t${n}`);) n++;
			t = `${e.id}_t${n}`, o[e.id] = t;
		}
		a.add(t), n.blocks.push({
			...O(e),
			id: t
		});
	}
	let s = ([e, t]) => [o[e] ?? e, t], c = new Set(n.links.map(k));
	for (let e of r.links ?? []) {
		let t = {
			from: s(e.from),
			to: s(e.to)
		};
		!a.has(t.from[0]) || !a.has(t.to[0]) ? i.push({
			code: "linkGone",
			link: t
		}) : c.has(k(t)) || (n.links.push(t), c.add(k(t)));
	}
	return r.groups && Array.isArray(n.groups) && (n.groups = n.groups.map((e) => ({
		...e,
		blocks: (e.blocks ?? []).map((e) => o[e] ?? e).filter((e) => a.has(e))
	})).filter((e) => e.blocks.length)), {
		schema: n,
		problems: i,
		renamed: o
	};
}
function lt(e, t, n = [], r = null) {
	let i = new Map((t.blocks ?? []).map((e) => [e.id, e])), a = new Map((e.blocks ?? []).map((e) => [e.id, e])), o = {
		replace: {},
		blocks: [],
		links: [],
		keep: n.filter((e) => i.has(e))
	}, s = {}, c = {};
	for (let [e, t] of i) {
		let n = a.get(e);
		n ? n.replaces ? o.replace[e] = {
			type: n.type,
			v: n.v ?? 1,
			config: O(n.config ?? {}),
			...n.label && n.label !== t.label && { label: n.label }
		} : M(n, t) || (s[e] = {
			base: r?.changed?.[e]?.base ?? ut(t),
			block: ut(n)
		}) : c[e] = r?.removed?.[e] ?? ut(t);
	}
	for (let [e, t] of a) {
		if (i.has(e)) continue;
		let { replaces: n, ...r } = t;
		o.blocks.push(O(r));
	}
	let l = new Set((t.links ?? []).map(k)), u = new Set((e.links ?? []).map(k)), d = (t.links ?? []).filter((e) => !u.has(k(e)) && a.has(e.from[0]) && a.has(e.to[0])).map(O);
	for (let t of e.links ?? []) l.has(k(t)) || o.links.push(O(t));
	Object.keys(s).length && (o.changed = s), Object.keys(c).length && (o.removed = c), d.length && (o.unlinked = d);
	let f = (t.groups ?? []).map((e) => ({
		...e,
		blocks: (e.blocks ?? []).filter((e) => a.has(e))
	})).filter((e) => e.blocks.length);
	return JSON.stringify(e.groups ?? []) !== JSON.stringify(f) && (o.groups = {
		base: r?.groups?.base ?? O(t.groups ?? []),
		groups: O(e.groups ?? [])
	}), {
		overlay: o,
		violations: []
	};
}
var ut = (e) => {
	let { x: t, y: n, ...r } = O(e);
	return r;
};
function M(e, t) {
	let n = ({ x: e, y: t, ...n }) => n;
	return JSON.stringify(n(e)) === JSON.stringify(n(t));
}
var dt = (e) => !e || !Object.keys(e.replace ?? {}).length && !(e.blocks ?? []).length && !(e.links ?? []).length && !(e.keep ?? []).length && !Object.keys(e.changed ?? {}).length && !Object.keys(e.removed ?? {}).length && !(e.unlinked ?? []).length && !e.groups;
function N(e, t, n = () => !1) {
	let r = t ?? {}, i = [], a = new Map((e?.blocks ?? []).map((e) => [e.id, e])), o = new Set(Object.keys(r.replace ?? {}));
	for (let [e, t] of Object.entries(r.changed ?? {})) {
		let n = a.get(e);
		i.push({
			key: `changed:${e}`,
			kind: "changed",
			block: e,
			before: n ? ut(n) : t.base,
			after: t.block,
			conflict: !n || !M(n, t.base),
			applicable: !!n,
			...!n && { reason: "gone" }
		});
	}
	for (let [e, t] of Object.entries(r.removed ?? {})) {
		let n = a.get(e);
		n && i.push({
			key: `removed:${e}`,
			kind: "removed",
			block: e,
			before: t,
			conflict: !M(n, t),
			applicable: !0
		});
	}
	let s = new Set((r.blocks ?? []).filter((e) => !n(e)).map((e) => e.id)), c = (e) => a.has(e) && !o.has(e) && !r.removed?.[e] || s.has(e);
	for (let e of r.blocks ?? []) {
		if (!s.has(e.id)) continue;
		let t = (r.links ?? []).filter((t) => (t.from[0] === e.id || t.to[0] === e.id) && c(t.from[0]) && c(t.to[0]));
		i.push({
			key: `added:${e.id}`,
			kind: "added",
			block: e.id,
			after: e,
			links: t,
			conflict: a.has(e.id),
			applicable: !a.has(e.id),
			...a.has(e.id) && { reason: "idTaken" }
		});
	}
	for (let e of r.links ?? []) (s.has(e.from[0]) || s.has(e.to[0])) && c(e.from[0]) && c(e.to[0]) || c(e.from[0]) && c(e.to[0]) && i.push({
		key: `linked:${k(e)}`,
		kind: "linked",
		link: e,
		conflict: !1,
		applicable: !0
	});
	for (let t of r.unlinked ?? []) {
		let n = (e?.links ?? []).some((e) => k(e) === k(t));
		i.push({
			key: `unlinked:${k(t)}`,
			kind: "unlinked",
			link: t,
			conflict: !n,
			applicable: n,
			...!n && { reason: "gone" }
		});
	}
	return r.groups && i.push({
		key: "groups",
		kind: "groups",
		before: e?.groups ?? [],
		after: r.groups.groups,
		conflict: JSON.stringify(e?.groups ?? []) !== JSON.stringify(r.groups.base ?? []),
		applicable: !0
	}), i;
}
function ft(e, t, n, r = () => !1) {
	let i = new Set(n), a = N(e, t, r).filter((e) => i.has(e.key) && e.applicable), o = O(e);
	o.blocks = Array.isArray(o.blocks) ? o.blocks : [], o.links = Array.isArray(o.links) ? o.links : [];
	let s = O(t ?? {}), c = () => new Set(o.links.map(k));
	for (let e of a) if (e.kind === "changed") {
		let t = o.blocks.findIndex((t) => t.id === e.block);
		t >= 0 && (o.blocks[t] = {
			...O(e.after),
			id: e.block,
			x: o.blocks[t].x,
			y: o.blocks[t].y
		}), delete s.changed[e.block];
	} else if (e.kind === "removed") o.blocks = o.blocks.filter((t) => t.id !== e.block), o.links = o.links.filter((t) => t.from[0] !== e.block && t.to[0] !== e.block), o.groups = (o.groups ?? []).map((t) => ({
		...t,
		blocks: (t.blocks ?? []).filter((t) => t !== e.block)
	})).filter((e) => e.blocks.length), delete s.removed[e.block];
	else if (e.kind === "added") {
		o.blocks.push(O(e.after)), s.blocks = s.blocks.filter((t) => t.id !== e.block);
		let t = new Set(e.links.map(k)), n = c();
		for (let t of e.links) n.has(k(t)) || o.links.push(O(t));
		s.links = s.links.filter((e) => !t.has(k(e)));
	} else if (e.kind === "linked") c().has(k(e.link)) || o.links.push(O(e.link)), s.links = s.links.filter((t) => k(t) !== k(e.link));
	else if (e.kind === "unlinked") o.links = o.links.filter((t) => k(t) !== k(e.link)), s.unlinked = s.unlinked.filter((t) => k(t) !== k(e.link));
	else if (e.kind === "groups") {
		let t = new Set(o.blocks.map((e) => e.id));
		o.groups = O(e.after).map((e) => ({
			...e,
			blocks: (e.blocks ?? []).filter((e) => t.has(e))
		})).filter((e) => e.blocks.length), delete s.groups;
	}
	for (let e of ["changed", "removed"]) s[e] && !Object.keys(s[e]).length && delete s[e];
	return s.unlinked && !s.unlinked.length && delete s.unlinked, {
		schema: o,
		overlay: s
	};
}
function pt(e, t, n, r = () => !1) {
	let i = new Set(n), a = O(t ?? {});
	for (let n of N(e, t, r).filter((e) => i.has(e.key))) n.kind === "changed" ? delete a.changed?.[n.block] : n.kind === "removed" ? delete a.removed?.[n.block] : n.kind === "added" ? (a.blocks = (a.blocks ?? []).filter((e) => e.id !== n.block), a.links = (a.links ?? []).filter((e) => e.from[0] !== n.block && e.to[0] !== n.block)) : n.kind === "linked" ? a.links = (a.links ?? []).filter((e) => k(e) !== k(n.link)) : n.kind === "unlinked" ? a.unlinked = (a.unlinked ?? []).filter((e) => k(e) !== k(n.link)) : n.kind === "groups" && delete a.groups;
	for (let e of ["changed", "removed"]) a[e] && !Object.keys(a[e]).length && delete a[e];
	return a.unlinked && !a.unlinked.length && delete a.unlinked, a;
}
function mt(e, t, { config: n = null } = {}) {
	let r = A(t), i = [], a = rt(r, n);
	if (n && !a && i.push({
		code: "configGone",
		config: n
	}), a) for (let [t, n] of Object.entries(a.real)) {
		let [a, o] = t.split("/"), s = r.schemas[a] ?? (r.schemas[a] = {
			replace: {},
			blocks: [],
			links: [],
			keep: []
		});
		delete s.replace[o], s.links = s.links.filter((e) => e.from[0] !== o && e.to[0] !== o), s.keep.includes(o) || s.keep.push(o), e?.schemas?.[a]?.blocks?.find?.((e) => e.id === o) ? Object.keys(n).length && (e = {
			...e,
			schemas: {
				...e.schemas,
				[a]: {
					...e.schemas[a],
					blocks: e.schemas[a].blocks.map((e) => e.id === o ? {
						...e,
						config: {
							...e.config ?? {},
							...O(n)
						}
					} : e)
				}
			}
		}) : i.push({
			code: "configBlockGone",
			schema: a,
			block: o
		});
	}
	let o = e ?? {}, s = o.project ? O(o.project) : null, c = Object.keys(o.schemas ?? {});
	if (r.scope.kind === "schemas") {
		let e = new Set(r.scope.schemas);
		for (let t of e) c.includes(t) || i.push({
			code: "scopeGone",
			schema: t
		});
		c = c.filter((t) => e.has(t));
	} else r.scope.kind === "part" && (c = c.filter((e) => e === r.scope.schema), c.length || i.push({
		code: "scopeGone",
		schema: r.scope.schema
	}));
	let l = {};
	for (let e of c) {
		let { schema: t, problems: n } = j(o.schemas[e], r.schemas[e]);
		for (let t of n) i.push({
			...t,
			schema: e
		});
		l[e] = t;
	}
	let u = null;
	if (r.scope.kind === "part" && l[r.scope.schema]) {
		let e = ht(l[r.scope.schema], r.scope.blocks);
		l[r.scope.schema] = e.schema, u = {
			schema: r.scope.schema,
			inputs: e.inputs,
			outputs: e.outputs
		};
	}
	if (r.scope.kind !== "part") for (let [e, t] of Object.entries(r.models)) e in l || e in (o.schemas ?? {}) ? i.push({
		code: "modelName",
		schema: e
	}) : l[e] = {
		...O(t),
		name: e
	};
	let d = new Set(Object.keys(l)), f = (e) => typeof e == "string" && d.has(e.slice(0, e.indexOf(":")));
	return s && (s.links = [...Array.isArray(s.links) ? s.links : [], ...r.scope.kind === "part" ? [] : r.links].filter((e) => f(e.from) && f(e.to)), s.schemas = Object.fromEntries(Object.keys(l).map((e) => [e, s.schemas?.[e] ?? `test/${e}`]))), {
		documents: {
			project: s,
			schemas: l,
			windows: O(o.windows ?? {})
		},
		problems: i,
		part: u,
		test: r,
		config: a
	};
}
function ht(e, t) {
	let n = new Set(t);
	for (let t of e.groups ?? []) if (n.has(t.id)) for (let e of t.blocks ?? []) n.add(e);
	let r = (e.blocks ?? []).filter((e) => n.has(e.id)), i = new Set(r.map((e) => e.id)), a = [], o = [], s = [], c = /* @__PURE__ */ new Set();
	for (let t of e.links ?? []) {
		let e = i.has(t.from[0]), n = i.has(t.to[0]);
		if (e && n) a.push(t);
		else if (n) {
			let e = `in:${t.to[0]}.${t.to[1]}`;
			c.has(e) || (c.add(e), o.push({
				block: t.to[0],
				port: t.to[1]
			}));
		} else if (e) {
			let e = `out:${t.from[0]}.${t.from[1]}`;
			c.has(e) || (c.add(e), s.push({
				block: t.from[0],
				port: t.from[1]
			}));
		}
	}
	return {
		schema: {
			...e,
			blocks: r,
			links: a,
			groups: []
		},
		inputs: o,
		outputs: s
	};
}
var gt = Object.freeze([
	"eq",
	"ne",
	"lt",
	"le",
	"gt",
	"ge",
	"range",
	"contains",
	"matches",
	"type",
	"any",
	"none"
]), _t = (e) => typeof e == "number" && Number.isFinite(e), vt = (e) => _t(e) ? e : typeof e == "boolean" ? Number(e) : typeof e == "string" && e.trim() !== "" && Number.isFinite(Number(e.trim().replace(",", "."))) ? Number(e.trim().replace(",", ".")) : NaN;
function yt(e, t = "it") {
	let { op: n = "eq", value: r, value2: i, tolerance: a } = e ?? {}, o = P(r), s = t === "it", c = Number(a) ? ` ± ${a}` : "";
	switch (n) {
		case "eq": return `= ${o}${c}`;
		case "ne": return `≠ ${o}${c}`;
		case "lt": return `< ${o}`;
		case "le": return `≤ ${o}`;
		case "gt": return `> ${o}`;
		case "ge": return `≥ ${o}`;
		case "range": return s ? `tra ${o} e ${P(i)}` : `between ${o} and ${P(i)}`;
		case "contains": return s ? `contiene ${o}` : `contains ${o}`;
		case "matches": return s ? `corrisponde a /${r ?? ""}/` : `matches /${r ?? ""}/`;
		case "type": return s ? `è di tipo ${o}` : `is of type ${o}`;
		case "any": return s ? "arriva qualcosa" : "something arrives";
		case "none": return s ? "non arriva niente" : "nothing arrives";
		default: return n;
	}
}
function P(e, t = 80) {
	if (e === void 0) return "—";
	let n = typeof e == "string" ? `«${e}»` : JSON.stringify(e) ?? String(e);
	return n.length > t ? `${n.slice(0, t - 1)}…` : n;
}
function F(e) {
	if (typeof e != "string") return e;
	let t = e.trim();
	if (t === "") return "";
	try {
		return JSON.parse(t);
	} catch {}
	let n = vt(t);
	return Number.isFinite(n) && /^-?\d+(,\d+)?$/.test(t) ? n : t;
}
// modules/test/ide/testPanel.js
var bt = [
	1,
	10,
	100,
	0
], xt = [
	"none",
	"stuck",
	"dropout",
	"spike",
	"noise",
	"offline"
], St = [
	"test.sensor",
	"test.command",
	"test.capture",
	"test.stub"
], Ct = 250, wt = (e) => {
	let t = Math.max(0, Math.floor((Number(e) || 0) / 1e3)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
	return `${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}, I = (e) => {
	let t = String(e ?? "").trim().replace(",", "."), n = t === "" ? NaN : Number(t);
	return Number.isFinite(n) ? n : null;
}, Tt = class {
	win = null;
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = null;
	#r = 0;
	#i = null;
	constructor(e) {
		this.#e = e;
	}
	get #a() {
		return L(this.#e);
	}
	open() {
		let t = this.#a;
		if (!t.program || !t.testPath) return;
		if (this.win) {
			this.#e.openWindow(this.win, "test-panel");
			return;
		}
		let n = new e({
			title: x("tpan.title"),
			subtitle: t.testLog?.name ?? "",
			icon: "gauge",
			width: 400,
			height: 600,
			minWidth: 320,
			minHeight: 300
		});
		this.win = n, n.body.append(this.#s());
		let r = t.live;
		r?.values(!0);
		let i = ({ values: e }) => {
			for (let [t, n] of Object.entries(e ?? {})) this.#t.set(t, n);
			this.update();
		};
		r?.on("values", i), this.#n = () => r?.off("values", i), n.on("destroy", () => {
			this.#n?.(), this.#n = null, clearTimeout(this.#r), this.win = null, this.#i = null;
			let { display: e } = this.#e.linkDisplay;
			e.portValues || e.linkValues || r?.closed || r?.values(!1);
		}), this.#e.openWindow(n, "test-panel"), this.update();
	}
	close() {
		this.#t.clear(), this.win?.emit("close");
	}
	update() {
		!this.win || this.#r || (this.#r = setTimeout(() => {
			this.#r = 0, this.#l();
		}, Ct));
	}
	#o(e) {
		let t = this.#a.testRun?.schemas ?? {}, n = Object.keys(t).length > 1, r = [];
		for (let [i, a] of Object.entries(t)) for (let t of a?.blocks ?? []) {
			if (!e.includes(t.type)) continue;
			let a = t.label || this.#e.label(this.#e.blockDef(t.type)) || t.id;
			r.push({
				schema: i,
				id: t.id,
				type: t.type,
				config: t.config ?? {},
				label: n ? `${a} · ${i}` : a
			});
		}
		return r;
	}
	#s() {
		let e = {
			status: a("div", { class: "ls-tpan-status" }),
			note: a("p", {
				class: "ls-tpan-note",
				role: "status"
			})
		};
		e.pause = a("button", {
			type: "button",
			class: "ls-tpan-btn",
			onclick: () => this.#u({ op: this.#a.testLog?.paused ? "resume" : "pause" })
		}), e.step = a("button", {
			type: "button",
			class: "ls-tpan-btn",
			title: x("tpan.stepHint"),
			onclick: () => this.#u({ op: "step" })
		}, s("arrowRight"), x("tpan.step")), e.speeds = bt.map((e) => a("button", {
			type: "button",
			class: "ls-tpan-sp",
			"data-speed": String(e),
			onclick: () => this.#u({
				op: "speed",
				speed: e
			})
		}, x(`test.speed.${e}`)));
		let t = a("div", { class: "ls-tpan-bar" }, e.pause, e.step, a("span", {
			class: "ls-tpan-sps",
			role: "group",
			"aria-label": x("tpan.speed")
		}, ...e.speeds), a("span", { class: "sp" }), a("button", {
			type: "button",
			class: "ls-tpan-btn danger",
			onclick: () => this.#a.stop()
		}, s("stop"), x("test.stop")));
		e.alarm = a("div", {
			class: "ls-tpan-alarm",
			role: "alert"
		}), e.probes = a("div", { class: "ls-tpan-list" }), e.forced = a("div", { class: "ls-tpan-list" }), this.#i = e;
		let n = (e, ...t) => a("section", { class: "ls-tpan-sec" }, a("h3", {}, e), ...t), r = this.#c();
		return a("div", { class: "ls-tpan" }, t, e.status, e.alarm, e.note, n(x("tpan.sources"), r.length ? a("div", { class: "ls-tpan-list" }, ...r) : a("p", { class: "ls-hint" }, x("tpan.noSources"))), n(x("tpan.probes"), e.probes), n(x("tpan.forced"), e.forced, a("button", {
			type: "button",
			class: "ls-tpan-btn",
			onclick: () => this.forcePrompt()
		}, s("link"), x("tpan.forceLink"))));
	}
	#c() {
		let e = [], t = (e, ...t) => a("div", { class: "ls-tpan-src" }, a("b", {}, e.label), ...t), n = (e, t, n) => this.#u({
			op: "set",
			schema: e.schema,
			block: e.id,
			port: t,
			value: n
		});
		for (let i of this.#o(St)) if (i.type === "test.sensor") {
			let r = I(i.config.base) ?? 0, o = I(i.config.min) ?? Math.min(0, r - 50), s = I(i.config.max) ?? Math.max(100, r + 50), c = I(i.config.step) || (s - o > 20 ? 1 : .1), l = f({
				value: String(r),
				label: x("tpan.trueValue"),
				onChange: (e) => {
					let t = I(e);
					t !== null && n(i, "base", t);
				}
			});
			e.push(t(i, a("label", { class: "ls-tpan-f" }, a("span", {}, x("tpan.trueValue")), d({
				value: r,
				min: o,
				max: s,
				step: c,
				label: x("tpan.trueValue"),
				onChange: (e) => {
					l.value = String(e), n(i, "base", e);
				}
			}), l), a("label", { class: "ls-tpan-f" }, a("span", {}, x("tpan.fault")), u({
				value: String(i.config.fault ?? "none"),
				label: x("tpan.fault"),
				options: xt.map((e) => ({
					value: e,
					label: x(`test.fault.${e}`)
				})),
				onChange: (e) => this.#u({
					op: "fault",
					schema: i.schema,
					block: i.id,
					fault: e
				})
			}))));
		} else i.type === "test.command" ? e.push(t(i, a("label", { class: "ls-tpan-f" }, a("span", {}, x("tpan.value")), f({
			value: i.config.initial === void 0 ? "" : String(i.config.initial),
			label: x("tpan.value"),
			placeholder: x("tpan.valueHint"),
			onChange: (e) => n(i, "value", F(e))
		})))) : i.type === "test.capture" ? e.push(t(i, a("label", { class: "ls-tpan-f" }, a("span", {}, x("tpan.reply")), f({
			value: "",
			mono: !0,
			label: x("tpan.reply"),
			placeholder: x("tpan.replyHint"),
			onChange: (e) => {
				e.trim() && n(i, "reply", F(e));
			}
		})), r({
			value: !1,
			label: x("tpan.noNet"),
			onChange: (e) => n(i, "testFail", e ? x("tpan.noNetError") : "")
		}), a("label", { class: "ls-tpan-f" }, a("span", {}, x("tpan.delay")), f({
			value: String(I(i.config.delay) ?? 0),
			type: "number",
			min: 0,
			max: 3600,
			label: x("tpan.delay"),
			onChange: (e) => {
				let t = I(e);
				t !== null && n(i, "testDelay", t);
			}
		})))) : i.type === "test.stub" && e.push(t(i, a("label", { class: "ls-tpan-f" }, a("span", {}, x("tpan.stubSet")), f({
			value: "",
			mono: !0,
			label: x("tpan.stubSet"),
			placeholder: "{ \"valore\": 1 }",
			onChange: (e) => {
				e.trim() && n(i, "set", F(e));
			}
		}))));
		return e;
	}
	#l() {
		let e = this.#i, t = this.#a, n = t.testLog;
		if (!e || !n) return;
		let r = !!t.testPath, i = n.scenarios.find((e) => e.status === "running"), o = n.next && n.next.scenario === i?.id ? n.next : null;
		e.status.replaceChildren(...[
			a("span", {
				class: "ls-tpan-time",
				title: x("tpan.timeHint")
			}, wt(n.timeMs)),
			a("span", { class: "ls-tpan-sc" }, i ? i.name : x(r ? "tpan.between" : `test.verdict.${n.verdict}`)),
			o ? a("span", { class: "ls-tpan-next" }, x(o.phase === "steps" ? "tpan.stepOf" : "tpan.stepOfPhase", {
				n: o.index,
				of: o.of ?? "?",
				phase: x(`test.phase.${o.phase}`),
				what: o.label || x(`test.do.${o.do}`)
			})) : null,
			n.paused ? a("span", { class: "ls-tpan-paused" }, x(n.pauseReason === "breakpoint" ? "tpan.atBreakpoint" : "tpan.paused")) : null
		].filter(Boolean)), e.pause.replaceChildren(s(n.paused ? "play" : "pause"), x(n.paused ? "tpan.resume" : "tpan.pause")), e.pause.disabled = !r, e.step.disabled = !r || !n.paused;
		for (let t of e.speeds) t.classList.toggle("on", Number(t.dataset.speed) === (n.speed ?? 0));
		let c = n.alarm;
		e.alarm.hidden = !c, c && e.alarm.replaceChildren(s("warning"), a("span", {}, x("tpan.alarm", {
			name: c.alarm,
			message: c.message ?? ""
		})));
		let l = this.#o(["test.probe", "test.capture"]).map((e) => {
			let t = `${e.schema}/${e.id}`, n = e.type === "test.probe" ? this.#t.has(`${t}.value`) ? P(this.#t.get(`${t}.value`), 60) : "—" : x("tpan.calls", {
				n: this.#t.get(`${t}.count`) ?? 0,
				last: this.#t.has(`${t}.last`) ? P(this.#t.get(`${t}.last`), 40) : "—"
			}), i = e.type === "test.probe" && String(e.config.name ?? "").trim() || e.label;
			return a("div", { class: "ls-tpan-probe" }, a("span", {}, i), a("output", {}, n), e.type === "test.probe" ? a("button", {
				type: "button",
				class: "ls-tpan-mini",
				title: x("tpan.forceProbe"),
				disabled: !r,
				onclick: () => this.forceProbe(e.schema, e.id)
			}, x("tpan.force")) : null);
		});
		e.probes.replaceChildren(...l.length ? l : [a("p", { class: "ls-hint" }, x("tpan.noProbes"))]);
		let u = [...n.forced?.values() ?? []].map((e) => a("div", { class: "ls-tpan-probe" }, a("span", {}, `${e.schema} › ${e.link.from.join(".")} → ${e.link.to.join(".")}`), a("output", {}, P(e.value, 40)), a("button", {
			type: "button",
			class: "ls-tpan-mini",
			disabled: !r,
			onclick: () => this.#u({
				op: "unforce",
				schema: e.schema,
				link: e.link
			}).then((t) => {
				t && (n.forced.delete(kt(e.schema, e.link)), this.update());
			})
		}, x("tpan.release"))));
		e.forced.replaceChildren(...u.length ? u : [a("p", { class: "ls-hint" }, x("tpan.noForced"))]);
	}
	async #u(e) {
		let t = this.#a;
		if (!t.program || !t.testPath) return !1;
		let n;
		try {
			n = await g.control(t.program.id, e);
		} catch (e) {
			n = {
				ok: !1,
				message: e.message
			};
		}
		return this.#i && (this.#i.note.textContent = n?.ok === !1 ? n.message ?? "" : ""), n?.ok !== !1;
	}
	async forcePrompt(e = null, t = null) {
		let n = this.#a;
		if (!n.program || !n.testPath) return;
		typeof t == "string" && (t = Dt(t));
		let r = n.testRun?.schemas ?? {}, i = [];
		for (let [e, t] of Object.entries(r)) {
			let n = (e) => t.blocks?.find((t) => t.id === e)?.label || e;
			for (let r of t.links ?? []) i.push({
				value: `${i.length}`,
				schema: e,
				link: {
					from: r.from,
					to: r.to
				},
				label: `${e} › ${n(r.from[0])}.${r.from[1]} → ${n(r.to[0])}.${r.to[1]}`
			});
		}
		let a = t ? i.findIndex((n) => n.schema === e && Ot(n.link, t)) : 0;
		if (t && a < 0) {
			c(this.#e.win, {
				icon: "warning",
				title: x("tpan.forceLink"),
				text: x("tpan.linkNotInRun"),
				buttons: ["ok"]
			});
			return;
		}
		if (!i.length) return;
		let o = await c(this.win ?? this.#e.win, {
			icon: "link",
			title: x("tpan.forceLink"),
			text: x("tpan.forceText"),
			fields: [{
				name: "link",
				type: "select",
				label: x("tpan.link"),
				value: String(a),
				options: i.map((e) => ({
					value: e.value,
					label: e.label
				}))
			}, {
				name: "value",
				label: x("tpan.value"),
				value: "",
				placeholder: x("tpan.valueHint"),
				required: !0
			}],
			buttons: ["cancel", {
				value: "ok",
				label: x("tpan.force"),
				primary: !0
			}]
		});
		if (o?.button !== "ok") return;
		let s = i[Number(o.values.link)];
		if (!s) return;
		let l = F(o.values.value);
		await this.#u({
			op: "force",
			schema: s.schema,
			link: s.link,
			value: l
		}) && (n.testLog.forced ??= /* @__PURE__ */ new Map(), n.testLog.forced.set(kt(s.schema, s.link), {
			schema: s.schema,
			link: s.link,
			value: l
		}), this.update(), n.render());
	}
	forceProbe(e, t) {
		let n = (this.#a.testRun?.schemas?.[e])?.links?.find((e) => e.to[0] === t);
		return this.forcePrompt(e, n ? {
			from: n.from,
			to: n.to
		} : null);
	}
}, Et = (e) => {
	let t = e.lastIndexOf(".");
	return [e.slice(0, t), e.slice(t + 1)];
}, Dt = (e) => {
	let [t, n] = String(e).split(">");
	return t && n ? {
		from: Et(t),
		to: Et(n)
	} : null;
}, Ot = (e, t) => e.from[0] === t.from[0] && e.from[1] === t.from[1] && e.to[0] === t.to[0] && e.to[1] === t.to[1], kt = (e, t) => `${e}:${t.from.join(".")}>${t.to.join(".")}`;
function At(t, n) {
	let r = t.runner, i = [], o = t.ws?.project?.data.texts?.[S.lang] ?? {};
	for (let [s, c] of Object.entries(n ?? {})) {
		let n = c.size ?? {
			w: 480,
			h: 360
		}, l = new e({
			title: c.title || s,
			subtitle: x("tpan.testWindow"),
			icon: "window",
			width: n.w,
			height: n.h + 34,
			minWidth: Math.min(320, n.w),
			minHeight: Math.min(200, n.h),
			resizable: n.resizable !== !1,
			onTop: c.onTop === !0
		}), u = {
			chartPoints: t.limits?.chartPoints,
			consoleView: (e) => r.consoles ? new se(r.consoles, { console: e }).el : null,
			resourceUrl: async () => null
		}, d = new ae({
			window: c,
			components: t.components ?? /* @__PURE__ */ new Map(),
			lang: S.lang,
			texts: o,
			host: u,
			mode: "live"
		});
		d.attach(r.live, s), l.body.append(a("div", { class: "ls-wbody" }, d.el)), l.on("destroy", () => d.destroy()), t.openWindow(l, `test-window-${s}`), i.push(l);
	}
	return () => {
		for (let e of i.splice(0)) e.emit("close");
	};
}
// modules/test/ide/testChanges.js
var jt = 4;
function Mt(e, t, n) {
	return t && (t.label || t.config?.custom?.name || e.label(e.blockDef(t.type))) || n;
}
function Nt(e, t) {
	let n = e?.config ?? {}, r = t?.config ?? {}, i = [.../* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])].filter((e) => JSON.stringify(n[e]) !== JSON.stringify(r[e])), a = (e) => {
		let t = JSON.stringify(e) ?? "—";
		return t.length > 30 ? `${t.slice(0, 29)}…` : t;
	}, o = i.slice(0, jt).map((e) => `${e}: ${a(n[e])} → ${a(r[e])}`);
	return i.length > jt && o.push(x("chg.more", { n: i.length - jt })), (e?.label ?? "") !== (t?.label ?? "") && o.push(x("chg.label", {
		before: e?.label || "—",
		after: t?.label || "—"
	})), JSON.stringify(e?.added ?? null) !== JSON.stringify(t?.added ?? null) && o.push(x("chg.ports")), o.join(" · ") || x("chg.other");
}
function Pt(e, t, n, r) {
	let i = (e) => (n?.blocks ?? []).find((t) => t.id === e) ?? (r?.blocks ?? []).find((t) => t.id === e) ?? null, a = ([t, n]) => `${Mt(e, i(t), t)}.${n}`;
	switch (t.kind) {
		case "changed": return {
			what: x("chg.changed", { name: Mt(e, i(t.block), t.block) }),
			detail: Nt(t.before, t.after)
		};
		case "removed": return {
			what: x("chg.removed", { name: Mt(e, i(t.block), t.block) }),
			detail: ""
		};
		case "added": return {
			what: x("chg.added", { name: Mt(e, t.after, t.block) }),
			detail: x("chg.withLinks", { n: t.links.length })
		};
		case "linked": return {
			what: x("chg.linked"),
			detail: `${a(t.link.from)} → ${a(t.link.to)}`
		};
		case "unlinked": return {
			what: x("chg.unlinked"),
			detail: `${a(t.link.from)} → ${a(t.link.to)}`
		};
		case "groups": return {
			what: x("chg.groups"),
			detail: ""
		};
		default: return {
			what: t.kind,
			detail: ""
		};
	}
}
async function Ft(e, t) {
	let n = t.realDoc;
	if (!n) return;
	let r = (t) => me(e, t), i = n.toJSON(), o = t.overlay, s = N(i, o, r);
	if (!s.length) return;
	let l = /* @__PURE__ */ new Map(), u = s.map((t) => {
		let { what: n, detail: r } = Pt(e, t, i, o), s = a("input", {
			type: "checkbox",
			"aria-label": n,
			disabled: !t.applicable
		});
		s.checked = t.applicable && !t.conflict, l.set(t.key, s);
		let c = t.applicable ? t.conflict ? a("span", {
			class: "ls-chg-tag warn",
			title: x("chg.conflictHint")
		}, x("chg.conflict")) : a("span", { class: "ls-chg-tag ok" }, x("chg.ok")) : a("span", { class: "ls-chg-tag ko" }, x(`chg.reason.${t.reason ?? "no"}`));
		return a("tr", { class: t.applicable ? "" : "off" }, a("td", {}, s), a("td", {}, a("b", {}, n), r ? a("div", { class: "ls-hint mono" }, r) : null), a("td", {}, c));
	}), d = a("input", {
		type: "checkbox",
		"aria-label": x("chg.all")
	}), f = () => [...l.values()].filter((e) => !e.disabled), p = () => {
		let e = f().filter((e) => e.checked).length;
		d.checked = e > 0 && e === f().length, d.indeterminate = e > 0 && e < f().length;
	};
	d.addEventListener("change", () => {
		for (let e of f()) e.checked = d.checked;
		p();
	});
	for (let e of l.values()) e.addEventListener("change", p);
	d.disabled = !f().length, p();
	let m = a("div", { class: "ls-chg" }, a("table", { class: "ls-chg-table" }, a("tr", {}, a("th", {}, d), a("th", {}, x("chg.change")), a("th", {}, x("chg.state"))), ...u), a("p", { class: "ls-hint" }, x("chg.hint"))), h = await c(e.win, {
		icon: "check",
		title: x("chg.title", { name: t.schema }),
		text: x("chg.text", { test: t.test.data.name }),
		width: 720,
		content: m,
		buttons: [
			"cancel",
			{
				value: "discard",
				label: x("chg.discard"),
				danger: !0
			},
			{
				value: "apply",
				label: x("chg.apply"),
				primary: !0
			}
		]
	});
	if (h !== "apply" && h !== "discard") return;
	let g = [...l].filter(([, e]) => e.checked && !e.disabled).map(([e]) => e);
	if (!g.length) return;
	if (h === "discard") {
		if (await c(e.win, {
			icon: "warning",
			title: x("chg.discardQ", { n: g.length }),
			text: x("chg.discardText"),
			buttons: ["cancel", {
				value: "ok",
				label: x("chg.discard"),
				danger: !0
			}]
		}) !== "ok") return;
		It(t, pt(i, o, g, r)), t.rebuild();
		return;
	}
	let { schema: _, overlay: v } = ft(i, o, g, r);
	n.edit("applyTest", (e) => {
		e.blocks = _.blocks, e.links = _.links, _.groups?.length ? e.groups = _.groups : delete e.groups;
	}), It(t, v), t.rebuild();
}
function It(e, t) {
	e.test.edit("applyChanges", (n) => {
		n.schemas ??= {}, dt(t) ? delete n.schemas[e.schema] : n.schemas[e.schema] = t;
	});
}
function Lt(e, t, n) {
	let r = [];
	for (let [i, a] of Object.entries(t?.schemas ?? {})) {
		let t = n?.schemas?.[i];
		if (t) for (let n of N(t, a, (t) => me(e, t))) r.push({
			schema: i,
			kind: n.kind,
			conflict: n.conflict,
			...Pt(e, n, t, a)
		});
	}
	return r;
}
// modules/test/ide/run.js
var Rt = "test:run", zt = /* @__PURE__ */ new WeakMap();
function L(e) {
	let t = zt.get(e);
	return t || (t = new Wt(e), zt.set(e, t)), t;
}
var Bt = null;
function Vt(e) {
	Bt = e;
}
var Ht = null;
function Ut(e) {
	Ht = e;
}
var Wt = class {
	testPath = null;
	testLog = null;
	testRun = null;
	panel;
	#e;
	#t = null;
	#n = /* @__PURE__ */ new Set();
	#r = /* @__PURE__ */ new Set();
	constructor(e) {
		this.#e = e, this.panel = new Tt(e);
	}
	get program() {
		return this.#e.runner.program;
	}
	get live() {
		return this.#e.runner.live;
	}
	get consoles() {
		return this.#e.runner.consoles;
	}
	stop() {
		return this.#e.runner.stop();
	}
	addView(e) {
		return this.#r.add(e), () => this.#r.delete(e);
	}
	render() {
		for (let e of this.#r) try {
			e();
		} catch (e) {
			console.warn("[logicstudio] test tab:", e);
		}
		this.#e.panels?.render?.();
	}
	showTab() {
		this.#e.panels?.render?.(), this.#e.panels?.open?.(Rt);
	}
	testOfTab(e = this.#e.current) {
		return this.#e.ws?.project ? e?.kind === "test" ? e.path : e?.view?.variant?.isTestView ? e.view.variant.path : null : null;
	}
	async run(e = null, { scenario: t = null, config: n } = {}) {
		let r = this.#e, i = r.ws;
		if (!i?.project || r.runner.program || (e ??= await this.#a(), !e)) return;
		r.bottom.setProblems([]);
		let a, o, s, c;
		try {
			a = await i.doc(e), o = await i.documents(), s = await qe(i), c = await Ue(i);
		} catch (e) {
			r.bottom.setProblems([{ message: e.message }]);
			return;
		}
		let l = Object.keys(c).filter((e) => e in o.windows);
		if (l.length) {
			r.bottom.setProblems(l.map((e) => ({
				message: x("test.windowClash", { name: e }),
				where: { window: e }
			})));
			return;
		}
		if (o = {
			...o,
			windows: {
				...o.windows,
				...c
			}
		}, n === void 0 && (n = await this.#i(a.toJSON(), o), n === !1)) return;
		let u = r.runner.check(o);
		if (u.some((e) => e.level !== "warning")) {
			r.bottom.setProblems(u);
			return;
		}
		let d = a.data.name, f = a.toJSON();
		try {
			await r.runner.startProgram({
				kind: "suite",
				name: d,
				documents: o,
				fields: {
					test: f,
					data: s,
					scenario: t,
					config: n
				},
				owner: {
					plugin: "test",
					status: (e) => x("test.running", {
						name: this.testLog?.name ?? d,
						time: e
					}),
					onEnd: () => this.#l(),
					afterStop: (e) => this.#c(e, d)
				}
			});
		} catch (e) {
			let t = e.details?.where ?? null, n = (e.details?.blocks ?? []).map((e) => ({
				message: x("test.touching", {
					block: e.label,
					schema: e.schema,
					effects: e.effects.join(", ")
				}),
				where: {
					schema: e.schema,
					block: e.block
				}
			}));
			r.bottom.setProblems([
				...u,
				{
					message: e.message,
					where: t
				},
				...n
			]);
			return;
		}
		u.length && r.bottom.setProblems(u), this.testPath = e;
		let p = n ? rt(f, n) : null;
		this.testRun = {
			schemas: mt(o, f, { config: n }).documents.schemas,
			config: p
		}, this.testLog = {
			name: d,
			path: e,
			verdict: "running",
			scenarios: [],
			cases: [],
			report: null,
			error: null,
			config: p?.name ?? null,
			configId: p?.id ?? null,
			next: null,
			paused: !1,
			pauseReason: null,
			speed: f.time?.speed ?? 1,
			timeMs: 0,
			alarm: null,
			forced: /* @__PURE__ */ new Map(),
			changes: Lt(r, f, o)
		};
		let m = r.runner.live, h = r.runner.program.id;
		m.on("event", (e) => this.#o(e)), m.on("report", () => this.#s(h, d)), this.showTab(), C?.hooks.after("test:run.start", {
			path: e,
			name: d
		}, { studio: r }), this.#t = At(r, c), this.panel.open(), this.render();
	}
	async #i(e, t) {
		let n = e.configs ?? [];
		if (!n.length) return null;
		let r = this.#e, i = await c(r.win, {
			icon: "check",
			title: x("test.run"),
			text: x("test.configText"),
			fields: [{
				name: "config",
				type: "select",
				label: x("test.config"),
				value: "",
				options: [{
					value: "",
					label: x("test.configNone")
				}, ...n.map((e) => ({
					value: e.id,
					label: e.name
				}))]
			}],
			buttons: ["cancel", {
				value: "ok",
				label: x("test.run"),
				primary: !0
			}]
		});
		if (i?.button !== "ok") return !1;
		let a = n.find((e) => e.id === i.values.config);
		if (!a) return null;
		let o = Object.entries(a.real ?? {}).map(([e, n]) => {
			let [i, a] = e.split("/"), o = t.schemas?.[i]?.blocks?.find((e) => e.id === a), s = o?.label || r.label(r.blockDef(o?.type)) || a, c = Object.values(n ?? {}).filter((e) => e !== "" && e !== null && typeof e != "object").map(String);
			return c.length ? `${s} (${c.join(", ")})` : s;
		});
		return o.length ? !e.safety?.alarms?.length || !e.safety?.safe?.length ? (await c(r.win, {
			icon: "error",
			title: x("test.realTitle", { name: a.name }),
			text: x("test.realNoSafety", { name: a.name })
		}), !1) : await c(r.win, {
			icon: "warning",
			title: x("test.realTitle", { name: a.name }),
			text: x("test.realText", {
				name: a.name,
				blocks: o.join(", ")
			}),
			buttons: ["cancel", {
				value: "ok",
				label: x("test.realGo"),
				primary: !0
			}]
		}) === "ok" && a.id : a.id;
	}
	async #a() {
		let e = this.#e, t = this.testOfTab();
		if (t) return t;
		let n = E(e.ws);
		if (n.length === 1) return n[0].path;
		if (!n.length) return await c(e.win, {
			icon: "check",
			title: x("test.none"),
			text: x("test.noneText"),
			buttons: ["cancel", {
				value: "new",
				label: x("test.new"),
				primary: !0
			}]
		}) === "new" && await Ht?.(e), null;
		let r = await c(e.win, {
			icon: "check",
			title: x("test.run"),
			fields: [{
				name: "test",
				type: "select",
				label: x("test.which"),
				value: n[0].path,
				options: n.map((e) => ({
					value: e.path,
					label: e.name
				}))
			}],
			buttons: ["cancel", {
				value: "ok",
				label: x("test.run"),
				primary: !0
			}]
		});
		return r?.button === "ok" ? r.values.test : null;
	}
	#o(e) {
		let t = this.testLog;
		if (!t || !e?.event) return;
		let n = (e) => t.scenarios.find((t) => t.id === e);
		if (e.event === "start") t.scenarios = (e.scenarios ?? []).map((e) => ({
			id: e.id,
			name: e.name,
			status: "waiting",
			steps: [],
			checks: /* @__PURE__ */ new Map(),
			error: null
		}));
		else if (e.event === "scenario") {
			let r = n(e.id) ?? (t.scenarios.push({
				id: e.id,
				name: e.name,
				status: "waiting",
				steps: [],
				checks: /* @__PURE__ */ new Map(),
				error: null
			}), n(e.id));
			r.status = e.status, e.error && (r.error = e.error);
		} else if (e.event === "step") {
			let r = n(e.scenario);
			r && r.steps.push(e), C?.hooks.after("test:step", {
				path: t.path,
				scenario: e.scenario,
				step: e
			}, { studio: this.#e });
		} else if (e.event === "check") {
			let n = t.scenarios.find((e) => e.status === "running");
			n && n.checks.set(e.name, e);
		} else if (e.event === "case") t.cases.push(e);
		else if (e.event === "next") t.next = e;
		else if (e.event === "paused") t.paused = !!e.paused, t.pauseReason = e.paused ? e.reason ?? null : null, e.next && (t.next = {
			...e.next,
			scenario: e.scenario ?? e.next.scenario
		});
		else if (e.event === "speed") t.speed = e.speed;
		else if (e.event === "time") {
			t.timeMs = e.simulatedMs, this.panel.update();
			return;
		} else if (e.event === "alarm") {
			t.alarm = e;
			let r = n(e.scenario);
			r && (r.alarm = e);
		}
		e.event === "scenario" && e.status === "running" && (t.timeMs = 0, t.alarm = null, t.next = null, t.forced?.clear()), this.panel.update(), this.render();
	}
	async #s(e, t) {
		if (this.#n.has(e)) return;
		this.#n.add(e);
		let n = this.#e, r = this.testLog;
		try {
			let i = await g.report(e);
			r && (r.verdict = i.verdict), r?.changes?.length && (i.changes = r.changes);
			let a = n.ws;
			if (!a?.project) return;
			let o = await Ke(a, t, i);
			r && (r.report = o), C?.hooks.after("test:report", {
				path: r?.path ?? null,
				name: t,
				verdict: i.verdict,
				file: o
			}, { studio: n }), n.explorer.render(), n.editorOf?.("tests", r?.path)?.render(), await Bt?.(n, o);
		} catch (e) {
			r && (r.verdict = "error", r.error = e.message), n.bottom.setProblems([{ message: x("test.reportFailed", { error: e.message }) }]);
		}
		this.render();
	}
	async #c(e, t) {
		for (let n = 0; n < 10; n++) if (await new Promise((e) => setTimeout(e, 500)), await g.report(e).then(() => !0, () => !1)) {
			await this.#s(e, t);
			return;
		}
	}
	#l() {
		this.#t?.(), this.#t = null, this.panel.close(), this.testRun = null, this.testLog && (this.testLog.paused = !1, this.testLog.next = null), this.testLog?.verdict === "running" && (this.testLog.verdict = "ending"), this.testPath = null, this.render();
		for (let e of this.#e.tabs) e.kind === "test" && e.view.render();
	}
}, Gt = Object.freeze([
	"test",
	"testScenario",
	"testCases"
]), Kt = Object.freeze([
	"block",
	"port",
	"value"
]), qt = 200, Jt = 50, Yt = 20, Xt = 200, Zt = 500, Qt = /^[\p{L}\p{N}_-]{1,40}$/u, $t = /^[a-z0-9_-]+(\.[A-Za-z0-9_-]+)+$/, R = (e) => !!e && typeof e == "object" && !Array.isArray(e), z = (e) => e === void 0 ? void 0 : JSON.parse(JSON.stringify(e)), B = (e) => `{${e}}`, V = (e) => typeof e == "string" && /^\{[^{}]+\}$/.test(e) ? e.slice(1, -1) : null;
function en(e, t) {
	let n = R(t) ? t : {}, r = an(n.placeholders);
	if (e === "test") {
		let e = A({
			...R(n.test) ? n.test : {},
			name: "template"
		});
		return {
			test: {
				description: e.description,
				isolated: e.isolated,
				seed: e.seed,
				time: e.time,
				maxSeconds: e.maxSeconds,
				scope: { kind: e.scope.kind },
				scenarios: e.scenarios.slice(0, Yt).map(tn),
				cases: nn(e.cases)
			},
			rules: rn(n.rules),
			placeholders: r
		};
	}
	if (e === "testScenario") {
		let e = A({ scenarios: R(n.scenario) ? [n.scenario] : [] }).scenarios[0];
		if (!e) throw Error("scenario");
		let { id: t, ...i } = tn(e);
		return {
			scenario: i,
			placeholders: r
		};
	}
	if (e === "testCases") return {
		cases: nn(A({ cases: n.cases }).cases),
		placeholders: r
	};
	throw Error("kind");
}
var tn = (e) => ({
	...e,
	setup: e.setup.slice(0, Xt),
	steps: e.steps.slice(0, Xt),
	cleanup: e.cleanup.slice(0, Xt)
}), nn = (e) => ({
	inputs: e.inputs.slice(0, 50),
	outputs: e.outputs.slice(0, 50),
	rows: e.rows.slice(0, Zt)
});
function rn(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		if (t.length >= qt) break;
		R(n) && typeof n.from == "string" && $t.test(n.from) && !t.some((e) => e.from === n.from) && (n.keep === !0 ? t.push({
			from: n.from,
			keep: !0
		}) : R(n.to) && typeof n.to.type == "string" && $t.test(n.to.type) && t.push({
			from: n.from,
			to: {
				type: n.to.type,
				v: Number.isInteger(n.to.v) ? n.to.v : 1,
				config: R(n.to.config) ? z(n.to.config) : {},
				...typeof n.to.label == "string" && n.to.label && { label: n.to.label.slice(0, 80) }
			}
		}));
	}
	return t;
}
function an(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		if (!R(n) || typeof n.key != "string" || !Qt.test(n.key) || !Kt.includes(n.kind) || t.some((e) => e.key === n.key)) continue;
		let e = {
			key: n.key,
			kind: n.kind,
			label: String(n.label ?? n.key).slice(0, 80)
		};
		if (n.kind !== "value" && (e.types = Array.isArray(n.types) ? n.types.filter((e) => typeof e == "string" && $t.test(e)).slice(0, 20) : [], typeof n.real == "string" && $t.test(n.real) && (e.real = n.real)), n.kind === "port" && (e.side = n.side === "outputs" ? "outputs" : "inputs"), n.kind === "value" && n.value !== void 0 && JSON.stringify(n.value).length <= 2e3 && (e.value = z(n.value)), t.push(e), t.length >= Jt) break;
	}
	return t;
}
function on(e) {
	let t = [], n = (e) => {
		R(e) && typeof e.block == "string" && typeof e.schema == "string" && t.push(e);
	};
	return n(e.target), ["port", "capture"].includes(e.source?.kind) && n(e.source), ["port", "capture"].includes(e.when?.source?.kind) && n(e.when.source), t;
}
var sn = (e) => [
	...e.setup ?? [],
	...e.steps ?? [],
	...e.cleanup ?? []
];
function cn(e, t = null) {
	let n = e.indexOf("/"), r = n >= 0 ? e.slice(0, n) : t, i = n >= 0 ? e.slice(n + 1) : e, a = i.lastIndexOf(".");
	return !r || a <= 0 ? null : {
		schema: r,
		block: i.slice(0, a),
		port: i.slice(a + 1)
	};
}
function ln(e, t) {
	let n = String(e ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_+|_+$/g, "").slice(0, 30) || "blocco", r = n;
	for (let e = 2; t.has(r); e++) r = `${n}_${e}`;
	return t.add(r), r;
}
function un({ scenarios: e = [], cases: t = null }, n, r = null, i = /* @__PURE__ */ new Set()) {
	let a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let r = `${e}/${t}`;
		if (a.has(r)) return a.get(r);
		let o = n(e, t) ?? {}, s = {
			key: ln(o.label || t, i),
			kind: "block",
			label: o.label || t,
			types: o.type ? [o.type] : [],
			...o.real && { real: o.real }
		};
		return a.set(r, s), s;
	};
	for (let t of e) for (let e of sn(t)) for (let t of on(e)) {
		if (V(t.block)) continue;
		let e = o(t.schema, t.block);
		t.schema = B(e.key), t.block = B(e.key);
	}
	if (t) {
		let e = /* @__PURE__ */ new Map();
		for (let n of [...t.inputs, ...t.outputs]) {
			let t = cn(n.key, r);
			if (!t || V(t.block)) continue;
			let i = `${B(o(t.schema, t.block).key)}.${t.port}`;
			e.set(n.key, i), n.key = i;
		}
		for (let n of t.rows) for (let t of [
			"in",
			"out",
			"tol"
		]) n[t] = Object.fromEntries(Object.entries(n[t] ?? {}).map(([t, n]) => [e.get(t) ?? t, n]));
	}
	return { placeholders: [...a.values()] };
}
var dn = [
	"value",
	"value2",
	"from",
	"to",
	"amplitude",
	"offset",
	"period",
	"seconds",
	"within",
	"during"
];
function fn(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		if (typeof e != "boolean" && (typeof e != "number" || !Number.isFinite(e)) && (typeof e != "string" || !e.trim() || V(e) || e.length > 80)) return;
		let n = JSON.stringify(e);
		t.has(n) || t.set(n, e);
	};
	for (let t of e) for (let e of sn(t)) if (e.do !== "note" && e.do !== "repeat") {
		for (let t of dn) n(e[t]);
		e.when && (n(e.when.value), n(e.when.value2));
	}
	return [...t.values()];
}
function pn(e, t) {
	let n = [];
	for (let r of t) {
		let t = JSON.stringify(r.value), i = (e) => {
			for (let n of dn) e && e[n] !== void 0 && JSON.stringify(e[n]) === t && (e[n] = B(r.key));
		};
		for (let t of e) for (let e of sn(t)) e.do !== "note" && e.do !== "repeat" && (i(e), i(e.when));
		n.push({
			key: r.key,
			kind: "value",
			label: r.label || r.key,
			value: r.value
		});
	}
	return n;
}
function mn(e, t) {
	let n = [], r = /* @__PURE__ */ new Set();
	for (let [i, a] of Object.entries(e.schemas ?? {})) {
		let e = t[i];
		if (!e) continue;
		let o = (t) => (e.blocks ?? []).find((e) => e.id === t)?.type ?? null;
		for (let [e, t] of Object.entries(a.replace ?? {})) {
			let i = o(e);
			if (!i) continue;
			let a = {
				type: t.type,
				v: t.v ?? 1,
				config: z(t.config ?? {}),
				...t.label && { label: t.label }
			}, s = n.find((e) => e.from === i);
			s ? (s.keep || JSON.stringify(s.to) !== JSON.stringify(a)) && r.add(i) : n.push({
				from: i,
				to: a
			});
		}
		for (let e of a.keep ?? []) {
			let t = o(e);
			t && !n.some((e) => e.from === t) && n.push({
				from: t,
				keep: !0
			});
		}
	}
	return {
		rules: n,
		conflicts: [...r]
	};
}
function hn(e) {
	return {
		added: Object.values(e.schemas ?? {}).reduce((e, t) => e + (t.blocks?.length ?? 0), 0),
		models: Object.keys(e.models ?? {}).length,
		links: (e.links ?? []).length
	};
}
function gn(e, t, n = null) {
	let r = {};
	for (let [i, a] of Object.entries(t)) {
		let t = {}, o = [];
		for (let r of a.blocks ?? []) {
			if (n && !n.has(r.id)) continue;
			let i = e.find((e) => e.from === r.type);
			i && (i.keep ? o.push(r.id) : t[r.id] = z(i.to));
		}
		(Object.keys(t).length || o.length) && (r[i] = {
			replace: t,
			keep: o
		});
	}
	return r;
}
function _n(e, t) {
	let n = t.filter((t) => (e.types ?? []).includes(t.type) || e.real && (t.real === e.real || t.type === e.real));
	return n.length ? n : t;
}
function vn(e, t = {}) {
	let n = [];
	for (let [r, i] of Object.entries(e)) {
		let { schema: e } = j(i, t[r] ?? null);
		for (let t of e.blocks) n.push({
			schema: r,
			id: t.id,
			label: t.label ?? "",
			type: t.type,
			real: t.replaces?.type ?? null,
			config: t.config ?? {},
			added: t.added,
			ports: t.ports
		});
	}
	return n;
}
function yn(e, t, n) {
	let r = new Map(t.map((e) => [e.key, e.kind])), i = t.filter((e) => e.kind === "value").map((e) => e.key), a = (e) => {
		let t = V(e.block);
		if (!t || !R(n[t])) return;
		let i = n[t];
		e.schema = i.schema, e.block = i.block, r.get(t) === "port" && i.port && (e.port === void 0 || V(e.port) === t) && (e.port = i.port);
	}, o = (e) => {
		let t = V(e);
		return t && i.includes(t) && n[t] !== void 0 ? z(n[t]) : typeof e != "string" || !e.includes("{") ? e : i.reduce((e, t) => n[t] === void 0 ? e : e.split(B(t)).join(typeof n[t] == "string" ? n[t] : JSON.stringify(n[t])), e);
	}, s = (e) => {
		if (Array.isArray(e)) for (let t = 0; t < e.length; t++) typeof e[t] == "string" ? e[t] = o(e[t]) : s(e[t]);
		else if (R(e)) for (let [t, n] of Object.entries(e)) typeof n == "string" ? e[t] = o(n) : s(n);
	}, c = e.scenarios ?? (e.scenario ? [e.scenario] : []);
	for (let e of c) for (let t of sn(e)) for (let e of on(t)) a(e);
	let l = e.cases;
	if (l) {
		let e = (e) => {
			let t = V(e);
			if (t && r.get(t) === "port" && R(n[t])) {
				let e = n[t];
				return `${e.schema}/${e.block}.${e.port}`;
			}
			let i = e.lastIndexOf("."), a = i > 0 ? V(e.slice(0, i)) : null;
			return a && R(n[a]) ? `${n[a].schema}/${n[a].block}.${e.slice(i + 1)}` : e;
		}, t = /* @__PURE__ */ new Map();
		for (let r of [...l.inputs, ...l.outputs]) {
			let i = e(r.key);
			t.set(r.key, i);
			let a = V(r.label);
			a && R(n[a]) && n[a].label && (r.label = n[a].label), r.key = i;
		}
		for (let e of l.rows) for (let n of [
			"in",
			"out",
			"tol"
		]) e[n] = Object.fromEntries(Object.entries(e[n] ?? {}).map(([e, n]) => [t.get(e) ?? e, n]));
	}
	for (let e of c) s(e);
	if (l) for (let e of l.rows) s(e.in), s(e.out);
	return e;
}
function bn(e, t) {
	let n = JSON.stringify({
		s: e.scenarios ?? e.scenario ?? null,
		c: e.cases ?? null
	});
	return t.filter((e) => n.includes(B(e.key)));
}
// modules/test/ide/testTemplateUi.js
var H = (e) => JSON.parse(JSON.stringify(e)), xn = "builtin:", Sn = (e) => ({
	schema: `{${e}}`,
	block: `{${e}}`
}), Cn = (e) => ({
	kind: "port",
	schema: `{${e}}`,
	block: `{${e}}`,
	port: `{${e}}`
}), wn = () => ({
	key: "sensor",
	kind: "block",
	label: x("tplt.ph.sensor"),
	types: ["test.sensor"]
}), Tn = () => ({
	key: "output",
	kind: "port",
	side: "outputs",
	label: x("tplt.ph.output")
}), U = (e, t) => ({
	key: e,
	kind: "value",
	label: x(`tplt.ph.${e}`),
	value: t
}), En = (e, t, n, r = {
	inputs: [],
	outputs: [],
	rows: []
}) => ({
	description: "",
	isolated: !0,
	seed: 1,
	time: { speed: e },
	maxSeconds: t,
	scope: { kind: "project" },
	scenarios: n,
	cases: r
});
function Dn() {
	let e = (e, t, n) => ({
		format: ee.template,
		kind: t,
		id: `${xn}${e}`,
		builtin: !0,
		name: x(`tplt.b.${e}`),
		description: x(`tplt.b.${e}.text`),
		saved: null,
		uses: { test: "" },
		preview: null,
		content: en(t, n),
		consoles: [],
		resources: {},
		texts: {}
	}), t = (e, t) => ({
		id: e === "noise" ? "s1" : "s2",
		name: t,
		setup: [{
			do: "set",
			target: Sn("sensor"),
			value: "{value}"
		}],
		steps: [{
			do: "fault",
			target: Sn("sensor"),
			fault: e,
			seconds: "{seconds}"
		}, {
			do: "check",
			source: Cn("output"),
			op: "eq",
			value: "{expected}",
			during: "{seconds}"
		}],
		cleanup: []
	});
	return [
		e("noisy", "test", {
			test: En(10, 3600, [t("noise", x("tplt.b.noisy.s1")), t("spike", x("tplt.b.noisy.s2"))]),
			rules: [],
			placeholders: [
				wn(),
				Tn(),
				U("value", 20),
				U("expected", !1),
				U("seconds", 60)
			]
		}),
		e("network", "testScenario", {
			scenario: {
				name: x("tplt.b.network"),
				setup: [],
				steps: [
					{
						do: "fault",
						target: Sn("sensor"),
						fault: "offline",
						seconds: "{down}"
					},
					{
						do: "wait",
						seconds: "{down}"
					},
					{
						do: "check",
						source: Cn("output"),
						op: "any",
						within: "{back}"
					}
				],
				cleanup: []
			},
			placeholders: [
				{
					...wn(),
					label: x("tplt.ph.remote")
				},
				Tn(),
				U("down", 60),
				U("back", 30)
			]
		}),
		e("cases", "testCases", {
			cases: {
				inputs: [{
					key: "{input}",
					label: "{input}"
				}],
				outputs: [{
					key: "{output}",
					label: "{output}"
				}],
				rows: [
					0,
					1,
					10
				].map((e, t) => ({
					name: `${x("test.case")} ${t + 1}`,
					in: { "{input}": e },
					out: {}
				}))
			},
			placeholders: [{
				key: "input",
				kind: "port",
				side: "inputs",
				label: x("tplt.ph.input")
			}, Tn()]
		}),
		e("day", "test", {
			test: En(100, 172800, [{
				id: "s1",
				name: x("tplt.b.day"),
				setup: [],
				steps: [{
					do: "wave",
					target: Sn("sensor"),
					shape: "sine",
					amplitude: "{swing}",
					offset: "{mean}",
					period: 86400,
					seconds: 86400,
					every: 300
				}, {
					do: "check",
					source: Cn("output"),
					op: "eq",
					value: "{expected}"
				}],
				cleanup: []
			}]),
			rules: [],
			placeholders: [
				wn(),
				Tn(),
				U("mean", 20),
				U("swing", 4),
				U("expected", !1)
			]
		})
	];
}
function On(e) {
	let t = Dn().filter((t) => e.includes(t.kind)).map((e) => ({
		value: e.id,
		label: `${x("tplt.builtin")} › ${e.name}`
	})), n = ce.list(e).map((e) => ({
		value: e.id,
		label: e.category ? `${e.category} › ${e.name}` : e.name
	}));
	return [...t, ...n];
}
async function kn(e) {
	if (String(e).startsWith(xn)) {
		let t = Dn().find((t) => t.id === e);
		if (!t) throw Error(x("tpl.gone"));
		return t;
	}
	let t = await ce.read(e);
	if (!Gt.includes(t.kind)) throw Error(x("tpl.notTemplate"));
	return t;
}
async function An(e, t) {
	let n = {};
	for (let r of t) {
		let t = e.project.data.schemas[r];
		if (!t) continue;
		let i = await e.doc(t).catch(() => null);
		i && (n[r] = i.toJSON());
	}
	return n;
}
function jn(e, t) {
	let n = Object.keys(e.project?.data.schemas ?? {});
	return t?.kind === "schemas" ? n.filter((e) => t.schemas?.includes(e)) : t?.kind === "part" ? n.filter((e) => e === t.schema) : n;
}
var Mn = (e, t) => t.label || e.label(e.blockDef(t.real ?? t.type)) || t.id;
async function Nn(e, t) {
	let n = e.ws, i = A(t.doc.toJSON?.() ?? t.doc.data), o = jn(n, i.scope), s = await An(n, [.../* @__PURE__ */ new Set([...o, ...Object.keys(i.schemas)])]), c = new Map(vn(Object.fromEntries(o.filter((e) => s[e]).map((e) => [e, s[e]])), i.schemas).map((e) => [`${e.schema}/${e.id}`, e]));
	for (let [e, t] of Object.entries(i.models ?? {})) for (let n of t.blocks ?? []) c.set(`${e}/${n.id}`, {
		...n,
		schema: e,
		real: null
	});
	let l = (t, n) => {
		let r = c.get(`${t}/${n}`);
		return r ? {
			type: r.type,
			real: r.real,
			label: `${Mn(e, r)}`
		} : null;
	}, d = i.scope.kind === "part" ? i.scope.schema : null, p = [], m, h, g = /* @__PURE__ */ new Set();
	if (t.kind === "test") {
		m = {
			test: {
				description: i.description,
				isolated: i.isolated,
				seed: i.seed,
				time: i.time,
				maxSeconds: i.maxSeconds,
				scope: { kind: i.scope.kind },
				scenarios: H(i.scenarios),
				cases: H(i.cases)
			},
			rules: [],
			placeholders: []
		};
		let { rules: e, conflicts: t } = mn(i, s);
		m.rules = e, t.length && p.push(x("tplt.warn.conflicts", { list: t.join(", ") }));
		let n = hn(i);
		(n.added || n.models || n.links) && p.push(x("tplt.warn.leftOut")), h = i.name;
	} else if (t.kind === "testScenario") {
		let e = i.scenarios[t.index ?? 0];
		if (!e) return null;
		let { id: n, ...r } = H(e);
		m = {
			scenario: r,
			placeholders: []
		}, h = e.name;
	} else {
		if (!i.cases.inputs.length && !i.cases.outputs.length) return null;
		m = {
			cases: H(i.cases),
			placeholders: []
		}, h = `${i.name} · ${x("test.cases")}`;
	}
	let _ = m.test?.scenarios ?? (m.scenario ? [m.scenario] : []), { placeholders: v } = un({
		scenarios: _,
		cases: m.test?.cases ?? m.cases ?? null
	}, l, d, g);
	m.placeholders = v;
	let y = fn(_).slice(0, 30);
	_.some((e) => JSON.stringify(e).includes("\"kind\":\"probe\"")) && p.push(x("tplt.warn.probes"));
	let b = (m.rules ?? []).map((e) => ({
		on: !0,
		rule: e
	})), te = y.map((e) => ({
		value: e,
		key: ""
	})), ne = (e.catalog?.packages ?? []).flatMap((e) => e.blocks).filter((e) => e.substitute).map((e) => e.type), re = (t) => e.label(e.blockDef(t)) || t, ie = b.map((t) => {
		let n = t.rule, i = [{
			value: "!keep",
			label: x("tplt.keepReal")
		}, ...[.../* @__PURE__ */ new Set([...n.keep ? [] : [n.to.type], ...ne])].map((e) => ({
			value: e,
			label: re(e)
		}))];
		return a("tr", {}, a("td", {}, r({
			value: !0,
			label: re(n.from),
			onChange: (e) => {
				t.on = e;
			}
		})), a("td", {}, a("span", {}, re(n.from)), a("small", { class: "ls-hint" }, ` ${n.from}`)), a("td", {}, u({
			value: n.keep ? "!keep" : n.to.type,
			options: i,
			label: x("tplt.becomes"),
			onChange: (r) => {
				if (r === "!keep") {
					t.rule = {
						from: n.from,
						keep: !0
					};
					return;
				}
				let i = e.blockDef(r);
				t.rule = r === n.to?.type ? {
					from: n.from,
					to: n.to
				} : {
					from: n.from,
					to: {
						type: r,
						v: i?.version ?? 1,
						config: Object.fromEntries((i?.config ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default]))
					}
				};
			}
		})));
	}), ae = te.map((e) => a("tr", {}, a("td", {}, a("code", {}, typeof e.value == "string" ? e.value : JSON.stringify(e.value))), a("td", {}, f({
		value: "",
		placeholder: x("tplt.valueFixed"),
		maxLength: 40,
		label: x("tplt.valueName"),
		onChange: (t) => {
			e.key = t.trim();
		}
	})))), oe = a("div", { class: "ls-tplt-ed" }, b.length ? [
		a("h4", {}, x("tplt.rules")),
		a("p", { class: "ls-hint" }, x("tplt.rulesHint")),
		a("table", { class: "ls-opt-table ls-tplt-tab" }, a("tr", {}, a("th", {}, ""), a("th", {}, x("tplt.everyBlock")), a("th", {}, x("tplt.becomes"))), ...ie)
	] : null, v.length ? [
		a("h4", {}, x("tplt.placeholders")),
		a("p", { class: "ls-hint" }, x("tplt.placeholdersHint")),
		a("ul", { class: "ls-tplt-ph" }, ...v.map((e) => a("li", {}, a("code", {}, `{${e.key}}`), " = ", e.label)))
	] : null, ae.length ? [
		a("h4", {}, x("tplt.values")),
		a("p", { class: "ls-hint" }, x("tplt.valuesHint")),
		a("table", { class: "ls-opt-table ls-tplt-tab" }, a("tr", {}, a("th", {}, x("test.value")), a("th", {}, x("tplt.valueName"))), ...ae)
	] : null);
	return {
		tpl: {
			format: ee.template,
			kind: t.kind,
			name: h,
			description: "",
			saved: (/* @__PURE__ */ new Date()).toISOString(),
			uses: { test: "" },
			preview: null,
			content: m,
			consoles: [],
			resources: {},
			texts: {}
		},
		warnings: p,
		defaultName: h,
		content: oe,
		finish: (e) => {
			let t = H(e), n = t.content;
			n.rules &&= b.filter((e) => e.on).map((e) => e.rule);
			let r = n.test?.scenarios ?? (n.scenario ? [n.scenario] : []), i = new Set(n.placeholders.map((e) => e.key)), a = te.filter((e) => e.key).map((e) => ({
				key: ln(e.key, i),
				value: e.value,
				label: e.key
			}));
			return n.placeholders.push(...pn(r, a)), t.content = en(t.kind, n), t;
		}
	};
}
function Pn(e) {
	let t = e.content ?? {}, n = [], r = t.test?.scenarios?.length ?? +!!t.scenario, i = (t.test?.cases ?? t.cases)?.rows?.length ?? 0;
	return r && n.push(x("test.statusScenarios", { n: r })), (i || e.kind === "testCases") && n.push(x("test.statusCases", { n: i })), t.rules?.length && n.push(x("tplt.sum.rules", { n: t.rules.length })), t.placeholders?.length && n.push(x("tplt.sum.placeholders", { n: t.placeholders.length })), n;
}
async function Fn(e, t, n, r) {
	if (!t.length) return {};
	let i = [], a = /* @__PURE__ */ new Map();
	for (let r of t) {
		if (r.kind === "value") {
			i.push({
				name: r.key,
				label: `{${r.key}} · ${r.label}`,
				value: r.value === void 0 ? "" : typeof r.value == "string" ? r.value : JSON.stringify(r.value)
			});
			continue;
		}
		let t = _n(r, n), o;
		if (r.kind === "block") o = t.map((t) => ({
			value: `${t.schema}/${t.id}`,
			label: `${t.schema} › ${Mn(e, t)} (${t.id})`
		}));
		else {
			o = [];
			for (let n of t) {
				let t = e.blockDef(n.type) ?? e.blockDef(n.real);
				if (t) for (let i of ne(n, t, {
					lang: S.lang,
					errorLabel: x("port.error")
				})[r.side ?? "inputs"]) {
					let t = `${n.schema}/${n.id}.${i.name}`;
					a.set(t, {
						schema: n.schema,
						block: n.id,
						port: i.name,
						label: `${Mn(e, n)} · ${i.label}`
					}), o.push({
						value: t,
						label: `${n.schema} › ${Mn(e, n)} › ${i.label}`
					});
				}
			}
		}
		i.push({
			name: r.key,
			type: "select",
			label: `{${r.key}} · ${r.label}`,
			value: o[0]?.value ?? "",
			options: o.length ? o : [{
				value: "",
				label: "—"
			}],
			required: !0
		});
	}
	let o = await c(e.win, {
		icon: "template",
		title: r,
		text: x("tplt.askText"),
		fields: i,
		width: 560,
		buttons: ["cancel", {
			value: "ok",
			label: x("common.ok"),
			primary: !0
		}]
	});
	if (o?.button !== "ok") return null;
	let s = {};
	for (let e of t) {
		let t = o.values[e.key];
		if (e.kind === "value") s[e.key] = F(String(t ?? ""));
		else if (e.kind === "port") a.has(t) && (s[e.key] = a.get(t));
		else if (t) {
			let n = t.indexOf("/");
			s[e.key] = {
				schema: t.slice(0, n),
				block: t.slice(n + 1)
			};
		}
	}
	return s;
}
async function In(e, t, { names: n, inPart: r = null, base: i = {} }) {
	let a = await kn(t);
	if (a.kind !== "test") throw Error(x("tpl.notTemplate"));
	let o = await An(e.ws, n), s = gn(a.content.rules ?? [], o, r), c = {};
	for (let e of Object.keys(o)) {
		let t = s[e] ?? {
			replace: {},
			keep: []
		}, n = {
			...i[e] ?? {},
			...t.replace
		};
		for (let e of t.keep) delete n[e];
		c[e] = {
			replace: n,
			blocks: [],
			links: [],
			keep: t.keep
		};
	}
	let l = vn(o, c);
	r && (l = l.filter((e) => r.has(e.id)));
	let u = H(a.content.test), d = bn(u, a.content.placeholders ?? []), f = await Fn(e, d, l, x("tplt.askTitle", { name: a.name }));
	return f ? (yn(u, d, f), {
		overlays: s,
		fill(e) {
			u.description && !e.description && (e.description = u.description), e.seed = u.seed, e.time = u.time, e.maxSeconds = u.maxSeconds, e.scenarios = u.scenarios, e.cases = u.cases;
		}
	}) : null;
}
async function Ln(e, t) {
	let n = A(t.doc.toJSON?.() ?? t.doc.data), r = jn(e.ws, n.scope), i = vn(await An(e.ws, r), n.schemas);
	n.scope.kind === "part" && (i = i.filter((e) => n.scope.blocks.includes(e.id)));
	for (let [e, t] of Object.entries(n.models ?? {})) for (let n of t.blocks ?? []) i.push({
		schema: e,
		id: n.id,
		label: n.label ?? "",
		type: n.type,
		real: null,
		config: n.config ?? {},
		added: n.added,
		ports: n.ports
	});
	return i;
}
async function Rn(e, t, n) {
	let r;
	try {
		r = await kn(n);
	} catch (t) {
		await c(e.win, {
			icon: "error",
			title: x("tpl.openFailed"),
			text: t.message
		});
		return;
	}
	if (!["testScenario", "testCases"].includes(r.kind)) return;
	let i = H(r.content), a = bn(i, i.placeholders ?? []), o = await Fn(e, a, await Ln(e, t), x("tplt.askTitle", { name: r.name }));
	o && (yn(i, a, o), r.kind === "testScenario" ? t.addFromTemplate("scenario", (e) => {
		let t = new Set(e.scenarios.map((e) => e.id)), n = e.scenarios.length + 1;
		for (; t.has(`s${n}`);) n++;
		e.scenarios.push({
			...i.scenario,
			id: `s${n}`
		});
	}) : t.addFromTemplate("cases", (e) => {
		let t = e.cases ??= {
			inputs: [],
			outputs: [],
			rows: []
		};
		for (let e of ["inputs", "outputs"]) for (let n of i.cases[e]) t[e].some((e) => e.key === n.key) || t[e].push(n);
		t.rows.push(...i.cases.rows);
	}));
}
function zn(e, t, n, r) {
	let i = On([n]), a = i.length ? i.map((n) => ({
		label: n.label,
		icon: "template",
		action: () => Rn(e, t, n.value)
	})) : [{
		label: x("tplt.noneOfKind"),
		disabled: !0
	}], o = r.currentTarget?.getBoundingClientRect?.();
	l(o ? o.left : r.clientX, o ? o.bottom : r.clientY, a);
}
function Bn(e, t, n, r = !1) {
	return a("button", {
		type: "button",
		class: r ? "ls-ts-chip add" : "ctl-btn",
		title: x(n === "testScenario" ? "tplt.addScenario" : "tplt.addCases"),
		onclick: (r) => zn(e, t, n, r)
	}, s("template"), r ? null : x("tplt.fromTemplate"));
}
// modules/test/ide/tests.js
function Vn(e) {
	let t = (e.catalog?.packages ?? []).flatMap((e) => e.blocks).filter((e) => e.substitute);
	return [...t.filter((e) => e.testOnly), ...t.filter((e) => !e.testOnly)];
}
function Hn(e) {
	let t = (e?.outputs ?? []).filter((e) => e.type !== "pulse"), n = (e?.inputs ?? []).filter((e) => !e.hidden);
	return t.some((e) => e.type === "number") && !n.some((e) => e.type !== "pulse") ? "test.sensor" : n.length ? "test.capture" : "test.stub";
}
function Un(e, t) {
	return (t.blocks ?? []).map((t) => ({
		block: t,
		def: e.blockDef(t.type)
	})).filter((e) => e.def?.effects?.length && !e.def.testOnly);
}
var Wn = class {
	doc;
	test;
	path;
	schema;
	model;
	banner;
	#e;
	#t = null;
	#n = !1;
	#r = [];
	#i = null;
	constructor(e, t, n, r, { model: i = !1 } = {}) {
		this.#e = e, this.test = t, this.path = n, this.schema = r, this.model = i, this.banner = a("div", {
			class: "ls-ts-banner",
			role: "status"
		});
	}
	get testOnly() {
		return !0;
	}
	get isTestView() {
		return !0;
	}
	get testBlocks() {
		return !0;
	}
	get extraWindows() {
		return !0;
	}
	get key() {
		return `test:${this.path}:${this.model ? "model:" : ""}${this.schema}`;
	}
	get label() {
		return this.test.data.name;
	}
	async init() {
		let e = this.#e.ws;
		if (this.model) {
			let e = this.test.data.models?.[this.schema];
			if (!e) throw Error(x("test.modelGone", { name: this.schema }));
			this.doc = v.parse({
				...e,
				format: "lilos-lsch/1",
				name: this.schema
			});
		} else {
			let t = e.project?.data.schemas[this.schema];
			if (!t) throw Error(x("test.schemaGone", { name: this.schema }));
			this.#t = await e.doc(t), this.doc = v.parse(this.#a());
			let n = () => this.rebuild();
			this.#t.on("change", n), this.#r.push(() => this.#t.off("change", n));
		}
		let t = (e) => this.#s(e), n = () => this.#o();
		return this.doc.on("change", t), this.test.on("change", n), this.#r.push(() => this.doc.off("change", t), () => this.test.off("change", n)), this.#c(), this;
	}
	destroy() {
		for (let e of this.#r) e();
		clearTimeout(this.#i);
	}
	get overlay() {
		return this.test.data.schemas?.[this.schema] ?? null;
	}
	get real() {
		return this.#t?.toJSON() ?? null;
	}
	get realDoc() {
		return this.#t;
	}
	changes() {
		return this.model || !this.#t ? [] : N(this.#t.toJSON(), this.overlay, (e) => me(this.#e, e));
	}
	blockClass(e) {
		let t = this.overlay;
		if (!t || this.model) return "";
		if (t.changed?.[e]) return "test-changed";
		let n = (t.blocks ?? []).find((t) => t.id === e);
		return n && !me(this.#e, n) ? "test-added" : "";
	}
	get keep() {
		return this.overlay?.keep ?? [];
	}
	#a() {
		let { schema: e, problems: t } = j(this.#t.toJSON(), this.overlay);
		return this.problems = t, {
			...e,
			view: this.doc?.data.view ?? e.view
		};
	}
	rebuild() {
		if (!this.model && this.#t) {
			this.#n = !0;
			try {
				this.doc.replace(v.parse(this.#a()).data);
			} finally {
				this.#n = !1;
			}
			this.#c();
		}
	}
	#o() {
		if (this.#n) return;
		if (this.model) {
			let e = this.test.data.models?.[this.schema];
			if (e && JSON.stringify(Gn(e)) !== JSON.stringify(Gn(this.doc.toJSON()))) {
				this.#n = !0;
				try {
					this.doc.replace(v.parse({
						...e,
						format: "lilos-lsch/1",
						name: this.schema
					}).data);
				} finally {
					this.#n = !1;
				}
			}
			return;
		}
		let { overlay: e } = lt(this.doc.toJSON(), this.#t.toJSON(), this.keep, this.overlay);
		JSON.stringify(Kn(e)) === JSON.stringify(Kn(this.overlay)) ? this.#c() : this.rebuild();
	}
	#s(e) {
		if (this.#n || e?.what === "replace") return;
		if (this.model) {
			this.#n = !0;
			try {
				this.test.edit("model", (e) => {
					e.models[this.schema] = {
						...this.doc.toJSON(),
						name: this.schema
					};
				}, { record: !1 });
			} finally {
				this.#n = !1;
			}
			return;
		}
		let { overlay: t } = lt(this.doc.toJSON(), this.#t.toJSON(), this.keep, this.overlay);
		this.#n = !0;
		try {
			this.test.edit("schema", (e) => {
				e.schemas ??= {}, dt(t) ? delete e.schemas[this.schema] : e.schemas[this.schema] = t;
			}, { record: !1 });
		} finally {
			this.#n = !1;
		}
		this.#c();
	}
	#c(e = null) {
		let t = this.overlay, n = t ? Object.keys(t.replace ?? {}).length : 0, r = t ? (t.blocks ?? []).length : 0, i = (this.problems ?? []).filter((e) => e.code === "replacedGone").map((e) => e.block), o = this.changes(), c = o.filter((e) => e.conflict).length;
		this.banner.replaceChildren(...[
			s(this.model ? "function" : "check"),
			a("span", {}, this.model ? x("test.bannerModel", {
				name: this.schema,
				test: this.test.data.name
			}) : x("test.banner", {
				name: this.schema,
				test: this.test.data.name,
				n,
				added: r
			})),
			i.length ? a("span", { class: "warn" }, x("test.replacedGone", { list: i.join(", ") })) : null,
			e ? a("span", { class: "warn" }, e) : null,
			a("span", { class: "sp" }),
			o.length ? a("span", { class: "ls-ts-changes" }, x("test.changesCount", { n: o.length }), c ? a("span", { class: "warn" }, x("test.changesConflicts", { n: c })) : null) : null,
			o.length ? a("button", {
				type: "button",
				class: "ls-ts-link",
				onclick: () => Ft(this.#e, this)
			}, x("test.reviewChanges")) : null,
			a("button", {
				type: "button",
				class: "ls-ts-link",
				onclick: () => this.#e.openElement("tests", this.path)
			}, x("test.openTest"))
		].filter(Boolean)), this.banner.classList.toggle("alert", !!e), this.banner.classList.toggle("changes", o.length > 0);
	}
	isReal(e) {
		return !this.model && !!this.#t?.block(e) && !this.doc.block(e)?.replaces;
	}
	isReplaced(e) {
		return !!this.doc.block(e)?.replaces;
	}
	isKept(e) {
		return this.keep.includes(e);
	}
	replace(e, t) {
		let n = this.#e;
		this.doc.edit("substitute", (r) => {
			let i = r.blocks.find((t) => t.id === e);
			if (!i || i.replaces) return;
			let a = n.blockDef(i.type), o = qn(i);
			i.replaces = {
				type: i.type,
				v: i.v ?? 1,
				config: i.config ?? {}
			}, i.type = t.type, i.v = t.version ?? 1, i.config = Object.fromEntries((t.config ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default])), t.custom ? i.config = qn(t.custom.config) : fe(t.type) && ge(i, he(n, o, a, pe(t.type), S.lang));
		});
	}
	restore(e) {
		this.doc.edit("restore", (t) => {
			let n = t.blocks.find((t) => t.id === e);
			n?.replaces && (n.type = n.replaces.type, n.v = n.replaces.v ?? 1, n.config = n.replaces.config ?? {}, delete n.replaces);
		});
	}
	toggleKeep(e) {
		this.test.edit("keep", (t) => {
			t.schemas ??= {};
			let n = t.schemas[this.schema] ??= {
				replace: {},
				blocks: [],
				links: [],
				keep: []
			};
			n.keep = n.keep?.includes(e) ? n.keep.filter((t) => t !== e) : [...n.keep ?? [], e], dt(n) && delete t.schemas[this.schema];
		}), this.#c();
	}
	addOnLink(e, t) {
		let n = this.doc.data.links.find((t) => `${t.from[0]}.${t.from[1]}>${t.to[0]}.${t.to[1]}` === e), r = this.#e.blockDef(t), i = n && this.doc.block(n.from[0]);
		if (!n || !r || !i) return null;
		let a = new Set(this.doc.data.blocks.map((e) => e.id)), o = 1;
		for (; a.has(`${t === "test.probe" ? "probe" : "check"}${o}`);) o++;
		let s = `${t === "test.probe" ? "probe" : "check"}${o}`;
		return this.doc.edit("addTestBlock", (e) => {
			e.blocks.push({
				id: s,
				type: t,
				v: r.version ?? 1,
				x: (i.x ?? 0) + 60,
				y: (i.y ?? 0) + 120,
				ports: {},
				config: {
					...Object.fromEntries((r.config ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default])),
					...t === "test.probe" && { name: `${n.from[0]}.${n.from[1]}` }
				}
			}), e.links.push({
				from: [...n.from],
				to: [s, "value"]
			});
		}), s;
	}
}, Gn = (e) => {
	let { view: t, ...n } = e ?? {};
	return n;
}, Kn = (e) => dt(e) ? null : {
	replace: e.replace ?? {},
	blocks: e.blocks ?? [],
	links: e.links ?? [],
	keep: e.keep ?? [],
	changed: e.changed ?? {},
	removed: e.removed ?? {},
	unlinked: e.unlinked ?? [],
	groups: e.groups ?? null
}, qn = (e) => JSON.parse(JSON.stringify(e));
async function W(e, t = null, { template: n = "" } = {}) {
	let r = e.ws;
	if (!r?.project) return null;
	let i = e.current, a = i?.kind === "schema" && !i.view.variant ? i : null, o = a ? r.nameOf("schemas", a.path) : null, s = a ? a.view.selection.blocks : [], l = [{
		value: "project",
		label: x("test.scope.project")
	}];
	o && l.push({
		value: "schema",
		label: x("test.scope.schema", { name: o })
	}), o && s.length && l.push({
		value: "part",
		label: x("test.scope.part", {
			n: s.length,
			name: o
		})
	});
	let u = new Set(E(r).map((e) => e.name.toLowerCase())), d = x("test.defaultName");
	for (let e = 2; u.has(d.toLowerCase()); e++) d = `${x("test.defaultName")} ${e}`;
	await ce.refresh();
	let f = [{
		value: "",
		label: x("tplt.startEmpty")
	}, ...On(["test"])], p = await c(e.win, {
		icon: "check",
		title: x("test.new"),
		text: x("test.newText"),
		width: 520,
		fields: [
			{
				name: "from",
				type: "select",
				label: x("tpl.startFrom"),
				value: f.some((e) => e.value === n) ? n : "",
				options: f
			},
			{
				name: "name",
				label: x("explorer.name"),
				value: d,
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: x("explorer.badName")
			},
			{
				name: "scope",
				type: "select",
				label: x("test.scope.label"),
				value: s.length ? "part" : o ? "schema" : "project",
				options: l
			},
			{
				name: "isolated",
				type: "checkbox",
				label: x("test.isolated"),
				value: !0,
				hint: x("test.isolatedHint")
			},
			{
				name: "auto",
				type: "checkbox",
				label: x("test.autoReplace"),
				value: !0,
				hint: x("test.autoReplaceHint")
			}
		],
		buttons: ["cancel", {
			value: "ok",
			label: x("common.create"),
			primary: !0
		}],
		validate: (e) => !u.has(String(e.name).trim().toLowerCase()) || x("ws.nameTaken", { name: String(e.name).trim() })
	});
	if (p?.button !== "ok") return null;
	let { scope: m, isolated: h, auto: g } = p.values, _ = m === "part" ? {
		kind: "part",
		schema: o,
		blocks: [...s]
	} : m === "schema" ? {
		kind: "schemas",
		schemas: [o]
	} : { kind: "project" }, v = m === "project" ? Object.keys(r.project.data.schemas) : [o], y = {};
	if (g) for (let t of v) {
		let n = await r.doc(r.project.data.schemas[t]), i = m === "part" ? new Set(s) : null;
		for (let { block: r, def: a } of Un(e, n.toJSON())) {
			if (i && !i.has(r.id)) continue;
			let n = e.blockDef(Hn(a));
			n && ((y[t] ??= {})[r.id] = {
				type: n.type,
				v: n.version ?? 1,
				config: Object.fromEntries((n.config ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default]))
			});
		}
	}
	let b = null;
	if (p.values.from) {
		try {
			b = await In(e, p.values.from, {
				names: v,
				inPart: m === "part" ? new Set(s) : null,
				base: y
			});
		} catch (t) {
			return await c(e.win, {
				icon: "error",
				title: x("tpl.openFailed"),
				text: t.message
			}), null;
		}
		if (!b) return null;
	}
	try {
		let n = await Ve(r, String(p.values.name).trim(), _, (e) => {
			e.isolated = !!h;
			for (let [t, n] of Object.entries(y)) e.schemas[t] = {
				replace: n,
				blocks: [],
				links: [],
				keep: []
			};
			for (let [t, n] of Object.entries(b?.overlays ?? {})) {
				let r = e.schemas[t] ??= {
					replace: {},
					blocks: [],
					links: [],
					keep: []
				};
				for (let e of n.keep) delete r.replace[e];
				Object.assign(r.replace, n.replace), r.keep = n.keep;
			}
			b?.fill(e);
		}, t);
		return e.explorer.render(), await e.openElement("tests", n), n;
	} catch (t) {
		return await c(e.win, {
			icon: "error",
			title: x("explorer.failed"),
			text: t.message
		}), null;
	}
}
function Jn(e, { studio: t, editor: n, kind: r, block: i, def: a, link: o }) {
	let s = n?.variant?.isTestView ? n.variant : null, c = L(t), l = s?.schema ?? n?.name, u = [];
	if (r === "block" && i) {
		if (s && a?.role !== "drawing") {
			if (s.isReplaced(i.id)) u.push({
				label: x("test.restore"),
				icon: "undo",
				action: () => s.restore(i.id)
			});
			else if (s.isReal(i.id) && !a?.role) {
				let e = Vn(t), n = ye(t, i.type);
				u.push({
					label: x("test.replace"),
					icon: "sync",
					disabled: !e.length && !n.length,
					items: [
						...n.map((e) => ({
							label: e.label,
							icon: e.icon,
							action: () => s.replace(i.id, e)
						})),
						...n.length && e.length ? ["-"] : [],
						...e.map((e) => ({
							label: t.label(e),
							icon: e.icon,
							action: () => s.replace(i.id, e)
						}))
					]
				}), a?.effects?.length && u.push({
					label: x(s.isKept(i.id) ? "test.unkeep" : "test.keep"),
					icon: s.isKept(i.id) ? "lockOpen" : "lock",
					action: () => s.toggleKeep(i.id)
				});
			}
		}
		i.type === "test.probe" && c.testPath && u.push({
			label: x("tpan.forceProbe"),
			icon: "link",
			action: () => c.panel.forceProbe(l, i.id)
		});
	} else r === "link" && o && (c.testPath && u.push({
		label: x("tpan.forceLinkMenu"),
		icon: "link",
		action: () => c.panel.forcePrompt(l, o)
	}), s && (u.push({
		label: x("test.addProbe"),
		icon: "eye",
		action: () => s.addOnLink(o, "test.probe")
	}), u.push({
		label: x("test.addCheck"),
		icon: "check",
		action: () => s.addOnLink(o, "test.check")
	})));
	return u.length ? [
		...u,
		"-",
		...e
	] : e;
}
// modules/test/ide/testConfig.js
var Yn = 1e3, Xn = /* @__PURE__ */ new Set([
	"number",
	"text",
	"select",
	"checkbox"
]);
function Zn(e) {
	let t = new Set((e ?? []).map((e) => e.id)), n = (e ?? []).length + 1;
	for (; t.has(`c${n}`);) n++;
	return `c${n}`;
}
function Qn(e, t = (e) => e) {
	return Object.entries(e?.real ?? {}).map(([e, n]) => {
		let r = Object.values(n ?? {}).filter((e) => e !== "" && e != null).map((e) => typeof e == "string" ? e : JSON.stringify(e));
		return r.length ? r.join(" ") : t(e);
	});
}
function $n(e) {
	return (e?.safety?.alarms ?? []).length > 0 && (e?.safety?.safe ?? []).length > 0 ? [] : (e?.configs ?? []).filter((e) => Object.keys(e.real ?? {}).length > 0);
}
function er(e, t) {
	let n = String(t ?? "").trim();
	if (n !== "") {
		if (e?.type === "number") {
			let e = Number(n.replace(",", "."));
			return Number.isFinite(e) ? e : void 0;
		}
		return e?.type === "checkbox" ? n === "true" || n !== "false" && void 0 : n;
	}
}
function tr(e) {
	let t = [];
	return e?.breakpoint && t.push({ kind: "breakpoint" }), [
		"skip",
		"pass",
		"fail"
	].includes(e?.mode) && t.push({ kind: e.mode }), e?.repeat?.untilPass ? t.push({
		kind: "until",
		n: nr(e.repeat.max ?? 10)
	}) : e?.repeat?.times > 1 && t.push({
		kind: "times",
		n: nr(e.repeat.times)
	}), t;
}
var nr = (e) => Math.max(1, Math.min(Yn, Math.round(Number(e) || 1))), rr = [
	"set",
	"ramp",
	"wave",
	"csv",
	"wait",
	"check",
	"ui",
	"fault",
	"note",
	"repeat"
], ir = [
	1,
	10,
	100,
	0
], ar = () => {
	let e = C?.filters.apply("test:step.kinds", [...rr], {});
	return Array.isArray(e) ? e.filter((e) => rr.includes(e)) : rr;
}, or = [
	"sine",
	"square",
	"triangle",
	"saw"
], sr = [
	"none",
	"stuck",
	"dropout",
	"spike",
	"noise",
	"offline"
], cr = [
	"port",
	"probe",
	"capture",
	"console",
	"ui"
], lr = [
	"setup",
	"steps",
	"cleanup"
], ur = 200, dr = 20, fr = 500, G = (e, t, n = null) => a("label", { class: "ls-field" }, a("span", {}, e), t, n ? a("small", { class: "ls-hint" }, n) : null), K = (e, ...t) => a("div", { class: "ls-ts-sec" }, a("h3", {}, e), ...t), q = (e) => {
	let t = Number(String(e ?? "").replace(",", "."));
	return Number.isFinite(t) ? t : void 0;
}, J = (e, t) => a("label", { class: "ls-ts-f" }, a("span", {}, e), t), pr = class {
	el;
	doc;
	path;
	#e;
	#t;
	#n = 0;
	#r = [];
	#i = !1;
	#a;
	constructor(e, t, n) {
		this.#e = e, this.doc = t, this.path = n, this.#t = a("div", { class: "ls-ts-body" }), this.el = a("div", { class: "ls-editor ls-ts" }, this.#t);
		let r = () => {
			this.#i || this.render(), this.#c();
		};
		t.on("change", r), this.#a = () => t.off("change", r), this.render(), this.#c();
	}
	get name() {
		return this.doc.data.name;
	}
	destroy() {
		this.#a();
	}
	show() {}
	statusText() {
		return `${x("test.statusScenarios", { n: (this.doc.data.scenarios ?? []).length })} · ${x("test.statusCases", { n: this.doc.data.cases?.rows?.length ?? 0 })}`;
	}
	#o(e, t, { redraw: n = !1 } = {}) {
		this.#i = !n;
		try {
			this.doc.edit(e, t);
		} finally {
			this.#i = !1;
		}
	}
	addFromTemplate(e, t) {
		this.#o(e, t, { redraw: !0 }), e === "scenario" && (this.#n = this.doc.data.scenarios.length - 1), this.render();
	}
	insertTemplate(e) {
		return Rn(this.#e, this, e.id);
	}
	#s(e) {
		return ue(this.#e, {
			kind: e,
			doc: this.doc,
			index: this.#n
		});
	}
	async #c() {
		let e = this.#e.ws;
		if (!e?.project) return;
		let t = this.doc.data, n = this.#l(), r = [];
		for (let i of n) {
			let n = e.project.data.schemas[i];
			if (!n) continue;
			let a = await e.doc(n).catch(() => null);
			if (!a) continue;
			let { schema: o } = j(a.toJSON(), t.schemas?.[i]);
			t.scope?.kind === "part" && (o = ht(o, t.scope.blocks ?? []).schema);
			for (let e of o.blocks) r.push({
				schema: i,
				id: e.id,
				label: e.label,
				type: e.type,
				real: e.replaces?.type ?? null,
				realConfig: e.replaces?.config ?? null,
				config: e.config,
				added: e.added,
				ports: e.ports
			});
		}
		if (t.scope?.kind !== "part") for (let [e, n] of Object.entries(t.models ?? {})) for (let t of n.blocks ?? []) r.push({
			schema: e,
			id: t.id,
			label: t.label,
			type: t.type,
			config: t.config,
			added: t.added,
			ports: t.ports,
			model: !0
		});
		let i = JSON.stringify(r) !== JSON.stringify(this.#r);
		this.#r = r, i && this.render();
	}
	#l() {
		let e = this.doc.data, t = Object.keys(this.#e.ws?.project?.data.schemas ?? {});
		return e.scope?.kind === "schemas" ? t.filter((t) => e.scope.schemas?.includes(t)) : e.scope?.kind === "part" ? t.filter((t) => t === e.scope.schema) : t;
	}
	#u(e) {
		let t = this.#e.blockDef(e.real ?? e.type);
		return `${e.schema} › ${e.label || (e.config?.port && t?.role?.startsWith("schema") ? e.config.port : "") || this.#e.label(t) || e.id} (${e.id})`;
	}
	render() {
		let e = this.doc.data, t = this.#t.scrollTop;
		this.#t.replaceChildren(this.#d(e), this.#f(e), this.#m(e), this.#v(e), this.#F(e), this.#R(e), this.#V(e), this.#H(e)), this.#t.scrollTop = t;
	}
	#d(e) {
		let n = L(this.#e), r = !!n.program;
		return a("div", { class: "ls-ts-head" }, s("check"), a("h2", {}, e.name), a("span", { class: "sp" }), r && n.testPath === this.path ? t({
			label: x("test.stop"),
			icon: s("stop"),
			onClick: () => n.stop()
		}) : t({
			label: x("test.run"),
			icon: s("play"),
			primary: !0,
			disabled: r,
			onClick: () => n.run(this.path)
		}), t({
			label: x("test.docs"),
			icon: s("help"),
			onClick: () => this.#e.showDoc("test/tests")
		}));
	}
	#f(e) {
		let n = this.#e.ws, i = Object.keys(n?.project?.data.schemas ?? {}), o = e.scope ?? { kind: "project" }, c = [];
		return o.kind === "schemas" ? c.push(a("div", { class: "ls-ts-checks" }, ...i.map((e) => r({
			value: o.schemas?.includes(e),
			label: e,
			onChange: (t) => this.#o("scope", (n) => {
				let r = new Set(n.scope.schemas ?? []);
				t ? r.add(e) : r.delete(e), n.scope.schemas = i.filter((e) => r.has(e));
			}, { redraw: !0 })
		})))) : o.kind === "part" && (c.push(G(x("test.partSchema"), u({
			value: o.schema,
			options: i,
			onChange: (e) => this.#o("scope", (t) => {
				t.scope.schema = e, t.scope.blocks = [];
			}, { redraw: !0 })
		}))), c.push(a("p", { class: "ls-hint" }, x("test.partBlocks", { list: (o.blocks ?? []).join(", ") || "—" })), t({
			label: x("test.partFromSelection"),
			icon: s("lasso"),
			onClick: () => this.#p()
		}))), K(x("test.general"), G(x("options.description"), f({
			value: e.description ?? "",
			maxLength: 2e3,
			onChange: (e) => this.#o("description", (t) => {
				t.description = e;
			})
		})), G(x("test.scope.label"), u({
			value: o.kind,
			options: [
				"project",
				"schemas",
				"part"
			].map((e) => ({
				value: e,
				label: x(`test.scope.kind.${e}`)
			})),
			onChange: (e) => this.#o("scope", (t) => {
				t.scope = e === "schemas" ? {
					kind: e,
					schemas: i.slice(0, 1)
				} : e === "part" ? {
					kind: e,
					schema: i[0] ?? "",
					blocks: []
				} : { kind: e };
			}, { redraw: !0 })
		}), x(`test.scope.hint.${o.kind}`)), ...c, r({
			value: e.isolated !== !1,
			label: x("test.isolated"),
			onChange: (e) => this.#o("isolated", (t) => {
				t.isolated = e;
			})
		}), a("p", { class: "ls-hint ind" }, x("test.isolatedHint")), a("div", { class: "ls-ts-row" }, G(x("test.speed"), u({
			value: String(e.time?.speed ?? 1),
			options: ir.map((e) => ({
				value: String(e),
				label: x(`test.speed.${e}`)
			})),
			onChange: (e) => this.#o("speed", (t) => {
				t.time = {
					...t.time ?? {},
					speed: Number(e)
				};
			})
		}), x("test.speedHint")), G(x("test.seed"), f({
			type: "number",
			value: e.seed ?? 1,
			min: 1,
			step: 1,
			onChange: (e) => this.#o("seed", (t) => {
				t.seed = Math.max(1, Math.round(q(e) ?? 1));
			})
		}), x("test.seedHint")), G(x("test.maxSeconds"), f({
			type: "number",
			value: e.maxSeconds ?? 3600,
			min: 1,
			step: 1,
			onChange: (e) => this.#o("maxSeconds", (t) => {
				t.maxSeconds = Math.max(1, Math.round(q(e) ?? 3600));
			})
		}), x("test.maxSecondsHint")), G(x("tsx.cycle"), f({
			type: "number",
			value: e.cycleMs ?? 0,
			min: 0,
			max: 6e4,
			step: 1,
			onChange: (e) => this.#o("cycleMs", (t) => {
				t.cycleMs = Math.min(6e4, Math.max(0, Math.round(q(e) ?? 0)));
			})
		}), x("tsx.cycleHint"))));
	}
	#p() {
		let e = this.#e.tabs.find((e) => e.kind === "schema" && !e.view.variant && this.#e.ws.nameOf("schemas", e.path) === this.doc.data.scope.schema)?.view.selection.blocks ?? [];
		e.length ? this.#o("scope", (t) => {
			t.scope.blocks = [...e];
		}, { redraw: !0 }) : c(this.#e.win, {
			icon: "info",
			title: x("test.partFromSelection"),
			text: x("test.partNoSelection", { name: this.doc.data.scope.schema })
		});
	}
	#m(e) {
		let n = this.#e, r = this.#l().map((r) => {
			let i = e.schemas?.[r], o = Object.keys(i?.replace ?? {}).length, c = (i?.blocks ?? []).length, l = (i?.keep ?? []).length;
			return a("tr", {}, a("td", {}, s("blocks"), a("b", {}, r)), a("td", { class: "ls-hint" }, x("test.changes", {
				n: o,
				added: c,
				kept: l
			})), a("td", {}, t({
				label: x("test.openView"),
				icon: s("open"),
				onClick: () => Fr(n, this.path, r)
			})));
		}), i = Object.keys(e.models ?? {}).map((r) => a("tr", {}, a("td", {}, s("function"), a("b", {}, r), a("span", { class: "pill" }, x("test.model"))), a("td", { class: "ls-hint" }, x("test.modelBlocks", { n: (e.models[r].blocks ?? []).length })), a("td", {}, t({
			label: x("test.openView"),
			icon: s("open"),
			onClick: () => Fr(n, this.path, r, { model: !0 })
		}), a("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => this.#g(r)
		}, x("options.remove"))))), o = e.scope?.kind === "part";
		return K(x("test.schemas"), a("p", { class: "ls-hint" }, x(o ? "test.schemasPartHint" : "test.schemasHint")), a("table", { class: "ls-opt-table" }, ...r, ...o ? [] : i), o ? null : a("div", { class: "ls-insp-acts" }, t({
			label: x("test.newModel"),
			icon: s("plus"),
			onClick: () => this.#h()
		}), a("span", { class: "ls-hint" }, x("test.modelHint"))), o ? null : this.#_(e));
	}
	async #h() {
		let e = this.doc.data, t = /* @__PURE__ */ new Set([...Object.keys(e.models ?? {}), ...Object.keys(this.#e.ws.project.data.schemas)]), n = await c(this.#e.win, {
			icon: "function",
			title: x("test.newModel"),
			text: x("test.modelHint"),
			fields: [{
				name: "name",
				label: x("explorer.name"),
				value: x("test.modelName"),
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: x("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: x("common.create"),
				primary: !0
			}],
			validate: (e) => !t.has(String(e.name).trim()) || x("ws.nameTaken", { name: String(e.name).trim() })
		});
		if (n?.button !== "ok") return;
		let r = String(n.values.name).trim();
		this.#o("model", (e) => {
			e.models ??= {}, e.models[r] = {
				format: "lilos-lsch/1",
				name: r,
				blocks: [],
				links: [],
				notes: [],
				view: {
					x: 0,
					y: 0,
					zoom: 1
				}
			};
		}, { redraw: !0 }), Fr(this.#e, this.path, r, { model: !0 });
	}
	async #g(e) {
		if (await c(this.#e.win, {
			icon: "warning",
			title: x("test.removeModel", { name: e }),
			buttons: ["cancel", {
				value: "ok",
				label: x("options.remove"),
				danger: !0
			}]
		}) === "ok") {
			for (let t of [...this.#e.tabs]) t.view?.variant?.model && t.view.variant.path === this.path && t.view.variant.schema === e && this.#e.closeTab(t.key);
			this.#o("model", (t) => {
				delete t.models[e], t.links = (t.links ?? []).filter((t) => !t.from.startsWith(`${e}:`) && !t.to.startsWith(`${e}:`));
			}, { redraw: !0 });
		}
	}
	#_(e) {
		let n = (e) => this.#r.filter((t) => this.#e.blockDef(t.type)?.role === (e === "out" ? "schemaOut" : "schemaIn") && t.config?.port).map((e) => `${e.schema}:${e.config.port}`), r = [...new Set(n("out"))], i = [...new Set(n("in"))], o = (e.links ?? []).map((e, t) => a("tr", {}, a("td", {}, e.from), a("td", {}, "→"), a("td", {}, e.to), a("td", {}, a("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => this.#o("link", (e) => {
				e.links.splice(t, 1);
			}, { redraw: !0 })
		}, x("options.remove"))))), c = r[0] ?? "", l = i[0] ?? "";
		return a("div", { class: "ls-ts-links" }, a("h4", { class: "ls-opt-h" }, x("test.links")), a("p", { class: "ls-hint" }, x("test.linksHint")), o.length ? a("table", { class: "ls-opt-table" }, ...o) : null, r.length && i.length ? a("div", { class: "ls-ts-row" }, u({
			value: c,
			options: r,
			onChange: (e) => {
				c = e;
			}
		}), a("span", {}, "→"), u({
			value: l,
			options: i,
			onChange: (e) => {
				l = e;
			}
		}), t({
			label: x("test.addLink"),
			icon: s("link"),
			onClick: () => {
				c && l && c.split(":")[0] !== l.split(":")[0] && this.#o("link", (e) => {
					e.links ??= [], e.links.some((e) => e.from === c && e.to === l) || e.links.push({
						from: c,
						to: l
					});
				}, { redraw: !0 });
			}
		})) : a("p", { class: "ls-hint" }, x("test.noSchemaPorts")));
	}
	#v(e) {
		let n = e.scenarios ?? [];
		this.#n >= n.length && (this.#n = Math.max(0, n.length - 1));
		let r = n.map((e, t) => a("button", {
			type: "button",
			class: `ls-ts-chip${t === this.#n ? " on" : ""}`,
			onclick: () => {
				this.#n = t, this.render();
			}
		}, e.name)), i = a("button", {
			type: "button",
			class: "ls-ts-chip add",
			title: x("test.addScenario"),
			disabled: n.length >= dr,
			onclick: () => this.#y()
		}, "+"), o = n[this.#n], c = o ? [a("div", { class: "ls-ts-row" }, G(x("explorer.name"), f({
			value: o.name,
			maxLength: 80,
			onChange: (e) => e.trim() && this.#o("scenario", (t) => {
				t.scenarios[this.#n].name = e.trim();
			}, { redraw: !0 })
		})), a("span", { class: "sp" }), t({
			label: x("test.runScenario"),
			icon: s("play"),
			disabled: !!this.#e.runner.program,
			onClick: () => L(this.#e).run(this.path, { scenario: o.id })
		}), t({
			label: x("menu.duplicate"),
			icon: s("copy"),
			disabled: n.length >= dr,
			onClick: () => this.#y(o)
		}), t({
			label: x("tpl.saveAs"),
			icon: s("template"),
			onClick: () => this.#s("testScenario")
		}), t({
			label: x("options.remove"),
			icon: s("trash"),
			danger: !0,
			onClick: () => this.#b()
		})), ...lr.map((e) => this.#x(o, e))] : [a("p", { class: "ls-empty" }, x("test.noScenarios"))], l = Bn(this.#e, this, "testScenario", !0);
		return n.length >= dr && (l.disabled = !0), K(x("test.scenarios"), a("p", { class: "ls-hint" }, x("test.scenariosHint")), a("div", { class: "ls-ts-chips" }, ...r, i, l), ...c);
	}
	#y(e = null) {
		this.#o("scenario", (t) => {
			let n = new Set(t.scenarios.map((e) => e.id)), r = t.scenarios.length + 1;
			for (; n.has(`s${r}`);) r++;
			t.scenarios.push(e ? {
				...JSON.parse(JSON.stringify(e)),
				id: `s${r}`,
				name: `${e.name} (2)`
			} : {
				id: `s${r}`,
				name: `Scenario ${r}`,
				setup: [],
				steps: [],
				cleanup: []
			});
		}, { redraw: !0 }), this.#n = this.doc.data.scenarios.length - 1, this.render();
	}
	async #b() {
		let e = this.doc.data.scenarios[this.#n];
		await c(this.#e.win, {
			icon: "warning",
			title: x("test.removeScenario", { name: e.name }),
			buttons: ["cancel", {
				value: "ok",
				label: x("options.remove"),
				danger: !0
			}]
		}) === "ok" && this.#o("scenario", (e) => {
			e.scenarios.splice(this.#n, 1);
		}, { redraw: !0 });
	}
	#x(e, t) {
		let n = e[t] ?? [], r = n.map((e, r) => this.#w(e, t, r, n.length));
		return a("div", { class: "ls-ts-phase" }, a("h4", { class: "ls-opt-h" }, x(`test.phase.${t}`), a("span", { class: "ls-hint" }, ` — ${x(`test.phase.${t}.hint`)}`)), r.length ? a("div", { class: "ls-ts-steps" }, ...r) : a("p", { class: "ls-empty" }, x("test.noSteps")), a("button", {
			type: "button",
			class: "ls-link-btn",
			disabled: n.length >= ur,
			onclick: (e) => l(e.clientX, e.clientY, ar().map((e) => ({
				label: x(`test.do.${e}`),
				action: () => this.#S(t, e)
			})))
		}, s("plus"), x("test.addStep")));
	}
	#S(e, t) {
		let n = this.#r.find((e) => !this.#e.blockDef(e.type)?.role || this.#e.blockDef(e.type)?.role === "schemaIn"), r = n ? {
			schema: n.schema,
			block: n.id
		} : {
			schema: "",
			block: ""
		}, i = {
			set: {
				target: r,
				value: 0
			},
			ramp: {
				target: r,
				from: 0,
				to: 10,
				seconds: 10,
				every: 1
			},
			wave: {
				target: r,
				shape: "sine",
				amplitude: 1,
				offset: 0,
				period: 10,
				seconds: 30,
				every: .5
			},
			csv: {
				target: r,
				file: Je(this.#e.ws)[0] ?? "",
				column: "",
				timeColumn: "",
				every: 1
			},
			wait: { seconds: 1 },
			check: {
				source: {
					kind: "port",
					schema: r.schema,
					block: r.block,
					port: ""
				},
				op: "eq",
				value: 0
			},
			ui: {
				window: this.#e.ws.windowNames({ extra: !0 })[0] ?? "",
				component: "",
				port: "click",
				value: !0
			},
			fault: {
				target: this.#C() ?? r,
				fault: "stuck",
				seconds: 10
			},
			note: { text: "" },
			repeat: {
				from: 1,
				times: 1
			}
		}[t];
		this.#o("step", (n) => {
			n.scenarios[this.#n][e].push({
				do: t,
				after: 0,
				...i
			});
		}, { redraw: !0 });
	}
	#C() {
		let e = this.#r.find((e) => e.type === "test.sensor");
		return e ? {
			schema: e.schema,
			block: e.id
		} : null;
	}
	#w(e, t, n, r) {
		let i = (e, r = !1) => this.#o("step", (r) => {
			e(r.scenarios[this.#n][t][n]);
		}, { redraw: r }), o = this.#M(e, i), c = a("span", { class: "ls-ts-tools" }, a("button", {
			type: "button",
			class: "ls-icon-btn",
			title: x("test.up"),
			disabled: n === 0,
			onclick: () => this.#D(t, n, -1)
		}, s("arrowUp")), a("button", {
			type: "button",
			class: "ls-icon-btn",
			title: x("test.down"),
			disabled: n === r - 1,
			onclick: () => this.#D(t, n, 1)
		}, s("arrowDown")), a("button", {
			type: "button",
			class: "ls-icon-btn danger",
			title: x("options.remove"),
			onclick: () => this.#o("step", (e) => {
				e.scenarios[this.#n][t].splice(n, 1);
			}, { redraw: !0 })
		}, s("trash")), e.do === "repeat" ? null : a("button", {
			type: "button",
			class: "ls-icon-btn",
			title: x("tsx.stepMenu"),
			"aria-haspopup": "menu",
			onclick: (t) => this.#T(t, e, i)
		}, s("more"))), l = e.do === "repeat" ? [] : tr(e), u = [
			"skip",
			"pass",
			"fail"
		].includes(e.mode) && e.do !== "repeat" ? ` ls-tsx-${e.mode}` : "";
		return a("div", {
			class: `ls-ts-step${u}`,
			oncontextmenu: e.do === "repeat" ? null : (t) => this.#T(t, e, i)
		}, a("span", {
			class: `ls-ts-n${e.breakpoint && e.do !== "repeat" ? " ls-tsx-bp" : ""}`,
			title: e.breakpoint ? x("tsx.badge.breakpoint") : null
		}, String(n + 1)), a("b", { class: "ls-ts-do" }, x(`test.do.${e.do}`)), ...l.map((e) => a("span", { class: `ls-tsx-badge ${e.kind}` }, x(`tsx.badge.${e.kind}`, { n: e.n ?? "" }))), e.do === "note" || e.do === "repeat" ? null : J(x("test.after"), f({
			type: "number",
			value: e.after ?? 0,
			min: 0,
			step: .1,
			className: "num",
			onChange: (e) => i((t) => {
				t.after = Math.max(0, q(e) ?? 0);
			})
		})), ...o, c);
	}
	#T(e, t, n) {
		e.preventDefault(), e.stopPropagation();
		let r = [
			"skip",
			"pass",
			"fail"
		].includes(t.mode) ? t.mode : null, i = (e) => e ? "check" : void 0, a = (e) => n((t) => {
			e ? t.mode = e : delete t.mode;
		}, !0), o = e.currentTarget?.getBoundingClientRect?.(), s = e.clientX || o?.left || 0, c = e.clientY || o?.bottom || 0;
		l(s, c, [
			{
				label: x("tsx.mode.normal"),
				icon: i(!r),
				action: () => a(null)
			},
			{
				label: x("tsx.mode.skip"),
				icon: i(r === "skip"),
				action: () => a("skip")
			},
			{
				label: x("tsx.mode.pass"),
				icon: i(r === "pass"),
				action: () => a("pass")
			},
			{
				label: x("tsx.mode.fail"),
				icon: i(r === "fail"),
				action: () => a("fail")
			},
			"-",
			{
				label: x("tsx.repeat.times"),
				icon: i(t.repeat && !t.repeat.untilPass),
				action: () => this.#E(t, n, !1)
			},
			{
				label: x("tsx.repeat.until"),
				icon: i(!!t.repeat?.untilPass),
				action: () => this.#E(t, n, !0)
			},
			{
				label: x("tsx.repeat.once"),
				icon: i(!t.repeat),
				action: () => n((e) => {
					delete e.repeat;
				}, !0)
			},
			"-",
			{
				label: x("tsx.breakpoint"),
				icon: i(!!t.breakpoint),
				action: () => n((e) => {
					e.breakpoint ? delete e.breakpoint : e.breakpoint = !0;
				}, !0)
			}
		]);
	}
	async #E(e, t, n) {
		let r = n ? e.repeat?.max ?? 10 : e.repeat?.times ?? 2, i = await c(this.#e.win, {
			icon: "sync",
			title: x(n ? "tsx.repeat.until" : "tsx.repeat.times"),
			text: x(n ? "tsx.repeat.untilText" : "tsx.repeat.timesText"),
			fields: [{
				name: "n",
				type: "number",
				label: x(n ? "tsx.repeat.max" : "tsx.repeat.n"),
				value: r,
				min: 1,
				max: 1e3,
				required: !0
			}],
			buttons: ["cancel", {
				value: "ok",
				label: x("common.ok"),
				primary: !0
			}]
		});
		if (i?.button !== "ok") return;
		let a = nr(i.values.n);
		t((e) => {
			e.repeat = n ? {
				untilPass: !0,
				max: a
			} : { times: a }, !n && a === 1 && delete e.repeat;
		}, !0);
	}
	#D(e, t, n) {
		this.#o("step", (r) => {
			let i = r.scenarios[this.#n][e], [a] = i.splice(t, 1);
			i.splice(t + n, 0, a);
		}, { redraw: !0 });
	}
	#O(e, t, n = () => !0) {
		let r = this.#r.filter(n).map((e) => ({
			value: `${e.schema}/${e.id}`,
			label: this.#u(e)
		})), i = e ? `${e.schema}/${e.block}` : "";
		return i && !r.some((e) => e.value === i) && r.unshift({
			value: i,
			label: `${i} (?)`
		}), u({
			value: i,
			options: r.length ? r : [{
				value: "",
				label: "—"
			}],
			onChange: (e) => {
				let n = e.indexOf("/");
				t({
					schema: e.slice(0, n),
					block: e.slice(n + 1)
				});
			}
		});
	}
	#k(e, t, n, r, { auto: i = !1 } = {}) {
		let a = e && this.#r.find((t) => t.schema === e.schema && t.id === e.block), o = a && (this.#e.blockDef(a.type) ?? this.#e.blockDef(a.real));
		if (!o) return f({
			value: n ?? "",
			placeholder: i ? x("test.portAuto") : "",
			className: "short",
			onChange: (e) => r(e.trim())
		});
		let s = ne(a, o, {
			lang: S.lang,
			errorLabel: x("port.error")
		})[t].map((e) => ({
			value: e.name,
			label: e.label
		}));
		return s.unshift(i ? {
			value: "",
			label: x("test.portAuto")
		} : {
			value: "",
			label: "—"
		}), n && !s.some((e) => e.value === n) && s.splice(1, 0, {
			value: n,
			label: `${n} (?)`
		}), u({
			value: n ?? "",
			options: s,
			onChange: r
		});
	}
	#A(e, t, n = "") {
		return f({
			value: e === void 0 ? "" : typeof e == "string" ? e : JSON.stringify(e),
			placeholder: n,
			onChange: (e) => t(F(e))
		});
	}
	#j(e, t) {
		return f({
			type: "number",
			value: e ?? "",
			step: "any",
			className: "num",
			onChange: (e) => t(q(e))
		});
	}
	#M(e, t) {
		let n = () => J(x("test.target"), this.#O(e.target, (e) => t((t) => {
			t.target = { ...e };
		}, !0))), r = () => J(x("test.port"), this.#k(e.target, "inputs", e.target?.port, (e) => t((t) => {
			t.target = {
				...t.target,
				port: e || void 0
			};
		}), { auto: !0 })), i = (n, r) => J(r, this.#j(e[n], (e) => t((t) => {
			t[n] = e;
		})));
		switch (e.do) {
			case "set": return [
				n(),
				r(),
				J(x("test.value"), this.#A(e.value, (e) => t((t) => {
					t.value = e;
				})))
			];
			case "ramp": return [
				n(),
				r(),
				i("from", x("test.from")),
				i("to", x("test.to")),
				i("seconds", x("test.seconds")),
				i("every", x("test.every"))
			];
			case "wave": return [
				n(),
				r(),
				J(x("test.shape"), u({
					value: e.shape ?? "sine",
					options: or.map((e) => ({
						value: e,
						label: x(`test.shape.${e}`)
					})),
					onChange: (e) => t((t) => {
						t.shape = e;
					})
				})),
				i("amplitude", x("test.amplitude")),
				i("offset", x("test.offset")),
				i("period", x("test.period")),
				i("seconds", x("test.seconds")),
				i("every", x("test.every"))
			];
			case "csv": {
				let o = Je(this.#e.ws);
				return [
					n(),
					r(),
					J(x("test.file"), o.length ? u({
						value: e.file ?? "",
						options: o,
						onChange: (e) => t((t) => {
							t.file = e;
						})
					}) : a("span", { class: "ls-hint" }, x("test.noData"))),
					J(x("test.column"), f({
						value: e.column ?? "",
						className: "short",
						onChange: (e) => t((t) => {
							t.column = e.trim();
						})
					})),
					J(x("test.timeColumn"), f({
						value: e.timeColumn ?? "",
						className: "short",
						placeholder: x("test.none"),
						onChange: (e) => t((t) => {
							t.timeColumn = e.trim();
						})
					})),
					i("every", x("test.every"))
				];
			}
			case "wait": return [i("seconds", x("test.seconds"))];
			case "note": return [J(x("test.text"), f({
				value: e.text ?? "",
				maxLength: 500,
				onChange: (e) => t((t) => {
					t.text = e;
				})
			}))];
			case "repeat": return [i("from", x("test.repeatFrom")), i("times", x("test.times"))];
			case "ui": return [
				J(x("test.window"), u({
					value: e.window ?? "",
					options: this.#e.ws.windowNames({ extra: !0 }),
					onChange: (e) => t((t) => {
						t.window = e;
					})
				})),
				J(x("test.component"), f({
					value: e.component ?? "",
					className: "short",
					onChange: (e) => t((t) => {
						t.component = e.trim();
					})
				})),
				J(x("test.port"), f({
					value: e.port ?? "click",
					className: "short",
					onChange: (e) => t((t) => {
						t.port = e.trim() || "click";
					})
				})),
				J(x("test.value"), this.#A(e.value, (e) => t((t) => {
					t.value = e;
				})))
			];
			case "fault": return [
				J(x("test.target"), this.#O(e.target, (e) => t((t) => {
					t.target = e;
				}), (e) => e.type === "test.sensor")),
				J(x("test.fault"), u({
					value: e.fault ?? "stuck",
					options: sr.map((e) => ({
						value: e,
						label: x(`test.fault.${e}`)
					})),
					onChange: (e) => t((t) => {
						t.fault = e;
					})
				})),
				i("seconds", x("test.forSeconds"))
			];
			case "check": return this.#N(e, t);
			default: return [a("span", { class: "ls-hint" }, e.do)];
		}
	}
	#N(e, t, { alarm: n = !1 } = {}) {
		let r = e.source ?? { kind: "port" }, i = [J(x("test.source"), u({
			value: r.kind,
			options: cr.map((e) => ({
				value: e,
				label: x(`test.source.${e}`)
			})),
			onChange: (e) => t((t) => {
				t.source = { kind: e }, e === "probe" && (t.source.name = this.#P()[0] ?? ""), e === "console" && (t.source.console = "main");
			}, !0)
		}))];
		if (r.kind === "port") i.push(J(x("test.block"), this.#O(r.schema ? {
			schema: r.schema,
			block: r.block
		} : null, (e) => t((t) => {
			t.source = {
				...t.source,
				...e,
				port: ""
			};
		}, !0)))), i.push(J(x("test.port"), this.#k(r.schema ? {
			schema: r.schema,
			block: r.block
		} : null, "outputs", r.port, (e) => t((t) => {
			t.source.port = e;
		}))));
		else if (r.kind === "probe") {
			let e = this.#P();
			i.push(J(x("test.probe"), e.length ? u({
				value: r.name ?? "",
				options: e,
				onChange: (e) => t((t) => {
					t.source.name = e;
				})
			}) : a("span", { class: "ls-hint" }, x("test.noProbes"))));
		} else if (r.kind === "capture") i.push(J(x("test.block"), this.#O(r.schema ? {
			schema: r.schema,
			block: r.block
		} : null, (e) => t((t) => {
			t.source = {
				...t.source,
				...e
			};
		}), (e) => e.type === "test.capture"))), n || i.push(J(x("test.measure"), u({
			value: e.measure ?? "count",
			options: ["count", "value"].map((e) => ({
				value: e,
				label: x(`test.measure.${e}`)
			})),
			onChange: (e) => t((t) => {
				t.measure = e;
			})
		})));
		else if (r.kind === "console") {
			let e = this.#e.ws.project.data.consoles?.list ?? [{
				id: "main",
				name: x("console.main")
			}];
			i.push(J(x("test.console"), u({
				value: r.console ?? "main",
				options: e.map((e) => ({
					value: e.id,
					label: e.name || e.id
				})),
				onChange: (e) => t((t) => {
					t.source.console = e;
				})
			})));
		} else r.kind === "ui" && (i.push(J(x("test.window"), u({
			value: r.window ?? "",
			options: this.#e.ws.windowNames({ extra: !0 }),
			onChange: (e) => t((t) => {
				t.source.window = e;
			})
		}))), i.push(J(x("test.component"), f({
			value: r.component ?? "",
			className: "short",
			onChange: (e) => t((t) => {
				t.source.component = e.trim();
			})
		}))), i.push(J(x("test.port"), f({
			value: r.port ?? "",
			className: "short",
			onChange: (e) => t((t) => {
				t.source.port = e.trim();
			})
		}))));
		let o = e.op ?? "eq";
		if (i.push(J(x("test.op"), u({
			value: o,
			options: gt.map((e) => ({
				value: e,
				label: x(`test.op.${e}`)
			})),
			onChange: (e) => t((t) => {
				t.op = e;
			}, !0)
		}))), ["any", "none"].includes(o) || i.push(J(x(o === "range" ? "test.from" : "test.expected"), this.#A(e.value, (e) => t((t) => {
			t.value = e;
		})))), o === "range" && i.push(J(x("test.to"), this.#A(e.value2, (e) => t((t) => {
			t.value2 = e;
		})))), [
			"eq",
			"ne",
			"contains"
		].includes(o) && i.push(J(x("test.tolerance"), this.#j(e.tolerance, (e) => t((t) => {
			t.tolerance = e;
		})))), n) return i.push(J(x("tsx.during"), this.#j(e.during ?? 0, (e) => t((t) => {
			t.during = Math.max(0, e ?? 0);
		})))), i.push(a("span", { class: "ls-hint ls-ts-desc" }, yt({
			op: o,
			value: e.value,
			value2: e.value2,
			tolerance: e.tolerance
		}, S.lang === "it" ? "it" : "en"))), i;
		let s = e.within ? "within" : e.during ? "during" : "now";
		return i.push(J(x("test.when"), u({
			value: s,
			options: [
				"now",
				"within",
				"during"
			].map((e) => ({
				value: e,
				label: x(`test.when.${e}`)
			})),
			onChange: (e) => t((t) => {
				delete t.within, delete t.during, e !== "now" && (t[e] = 5);
			}, !0)
		}))), s !== "now" && i.push(J(x("test.seconds"), this.#j(e[s], (e) => t((t) => {
			t[s] = Math.max(0, e ?? 0);
		})))), i.push(a("span", { class: "ls-hint ls-ts-desc" }, yt({
			op: o,
			value: e.value,
			value2: e.value2,
			tolerance: e.tolerance
		}, S.lang === "it" ? "it" : "en"))), i;
	}
	#P() {
		return [...new Set(this.#r.filter((e) => e.type === "test.probe").map((e) => String(e.config?.name ?? "").trim() || e.id))];
	}
	#F(e) {
		let n = e.cases ?? {
			inputs: [],
			outputs: [],
			rows: []
		}, r = [...n.inputs.map((e) => ({
			...e,
			side: "in"
		})), ...n.outputs.map((e) => ({
			...e,
			side: "out"
		}))], i = a("tr", {}, a("th", {}, x("test.caseName")), ...r.map((e) => a("th", { class: e.side }, a("span", {}, e.side === "in" ? "▶ " : "◀ ", e.label), a("button", {
			type: "button",
			class: "ls-icon-btn danger",
			title: x("options.remove"),
			onclick: () => this.#o("cases", (t) => {
				let n = t.cases[e.side === "in" ? "inputs" : "outputs"];
				n.splice(n.findIndex((t) => t.key === e.key), 1);
				for (let n of t.cases.rows) delete n[e.side === "in" ? "in" : "out"][e.key];
			}, { redraw: !0 })
		}, s("x")))), a("th", {})), o = n.rows.map((e, t) => a("tr", {}, a("td", {}, f({
			value: e.name ?? "",
			className: "short",
			onChange: (e) => this.#o("cases", (n) => {
				n.cases.rows[t].name = e;
			})
		})), ...r.map((n) => {
			let r = n.side === "in" ? "in" : "out", i = e[r]?.[n.key];
			return a("td", { class: n.side }, f({
				value: i === void 0 ? "" : typeof i == "string" ? i : JSON.stringify(i),
				className: "short",
				placeholder: n.side === "out" ? x("test.casePlaceholder") : "",
				onChange: (e) => this.#o("cases", (i) => {
					let a = i.cases.rows[t];
					a[r] ??= {}, e.trim() === "" ? delete a[r][n.key] : a[r][n.key] = n.side === "in" ? F(e) : e.trim();
				})
			}));
		}), a("td", {}, a("button", {
			type: "button",
			class: "ls-icon-btn danger",
			title: x("options.remove"),
			onclick: () => this.#o("cases", (e) => {
				e.cases.rows.splice(t, 1);
			}, { redraw: !0 })
		}, s("trash")))));
		return K(x("test.cases"), a("p", { class: "ls-hint" }, x("test.casesHint")), r.length ? a("div", { class: "ls-ts-cases" }, a("table", { class: "ls-opt-table" }, i, ...o)) : null, a("div", { class: "ls-insp-acts" }, t({
			label: x("test.addColumn"),
			icon: s("cols"),
			onClick: () => this.#I()
		}), t({
			label: x("test.addCase"),
			icon: s("plus"),
			disabled: !r.length || n.rows.length >= fr,
			onClick: () => this.#o("cases", (e) => {
				e.cases.rows.push({
					name: `${x("test.case")} ${e.cases.rows.length + 1}`,
					in: {},
					out: {}
				});
			}, { redraw: !0 })
		}), Bn(this.#e, this, "testCases"), r.length ? t({
			label: x("tpl.saveAs"),
			icon: s("template"),
			onClick: () => this.#s("testCases")
		}) : null));
	}
	async #I() {
		let e = this.doc.data, t = [];
		if (e.scope?.kind === "part") {
			let n = this.#e.ws, r = await n.doc(n.project.data.schemas[e.scope.schema]).catch(() => null);
			if (r) {
				let n = ht(j(r.toJSON(), e.schemas?.[e.scope.schema]).schema, e.scope.blocks ?? []);
				t.push(...n.inputs.map((e) => ({
					side: "in",
					key: `${e.block}.${e.port}`
				})), ...n.outputs.map((e) => ({
					side: "out",
					key: `${e.block}.${e.port}`
				})));
			}
		}
		let n = await c(this.#e.win, {
			icon: "cols",
			title: x("test.addColumn"),
			text: x("test.addColumnText"),
			width: 480,
			fields: [
				{
					name: "side",
					type: "select",
					label: x("test.columnSide"),
					value: "in",
					options: [{
						value: "in",
						label: x("test.columnIn")
					}, {
						value: "out",
						label: x("test.columnOut")
					}]
				},
				{
					name: "key",
					label: x("test.columnKey"),
					value: t[0]?.key ?? "",
					required: !0,
					suggestions: [...new Set(t.map((e) => e.key))],
					placeholder: "blocco.porta"
				},
				{
					name: "label",
					label: x("test.columnLabel"),
					value: ""
				}
			],
			buttons: ["cancel", {
				value: "ok",
				label: x("common.create"),
				primary: !0
			}]
		});
		if (n?.button !== "ok") return;
		let r = String(n.values.key).trim();
		if (!/^([^/]+\/)?[\w-]+\.\$?[a-zA-Z][a-zA-Z0-9]*$/.test(r)) {
			c(this.#e.win, {
				icon: "warning",
				title: x("test.badColumn"),
				text: x("test.badColumnText")
			});
			return;
		}
		let i = n.values.side === "out" ? "outputs" : "inputs";
		this.#o("cases", (e) => {
			e.cases ??= {
				inputs: [],
				outputs: [],
				rows: []
			}, e.cases[i].some((e) => e.key === r) || e.cases[i].push({
				key: r,
				label: String(n.values.label ?? "").trim() || r
			});
		}, { redraw: !0 });
	}
	#L() {
		return this.#r.filter((e) => e.real && !e.model);
	}
	#R(e) {
		let n = e.configs ?? [], r = this.#L(), i = new Map(r.map((e) => [`${e.schema}/${e.id}`, e])), o = (e) => {
			let t = i.get(e);
			return t ? t.label || this.#e.label(this.#e.blockDef(t.real)) || t.id : e;
		}, c = n.map((e, c) => {
			let l = (e, t = !1) => this.#o("config", (t) => {
				e(t.configs[c]);
			}, { redraw: t }), d = a("span", { class: "ls-tsx-use" }), p = () => {
				let e = Qn(this.doc.data.configs[c], o);
				d.textContent = e.length ? x("tsx.uses", { list: e.join(", ") }) : x("tsx.allSimulated"), d.classList.toggle("real", e.length > 0);
			};
			p();
			let m = [...r.map((e) => `${e.schema}/${e.id}`), ...Object.keys(e.real ?? {}).filter((e) => !i.has(e))].map((t) => {
				let n = i.get(t) ?? null, r = Object.hasOwn(e.real ?? {}, t), o = u({
					value: r ? "real" : "sim",
					options: [{
						value: "sim",
						label: x("tsx.simulated")
					}, {
						value: "real",
						label: x("tsx.real")
					}],
					onChange: (e) => l((n) => {
						n.real ??= {}, e === "real" ? n.real[t] ??= {} : delete n.real[t];
					}, !0)
				});
				return a("div", { class: "ls-tsx-row" }, a("span", { class: "ls-tsx-block" }, n ? this.#u({ ...n }) : `${t} (?)`), o, r && n ? a("span", { class: "ls-tsx-over" }, ...this.#z(n, e.real[t] ?? {}, (e, n) => l((r) => {
					let i = r.real[t] ??= {};
					n === void 0 ? delete i[e] : i[e] = n;
				}), p)) : null);
			});
			return a("div", { class: "ls-tsx-card" }, a("div", { class: "ls-ts-row" }, G(x("explorer.name"), f({
				value: e.name,
				maxLength: 80,
				onChange: (e) => e.trim() && l((t) => {
					t.name = e.trim();
				})
			})), a("span", { class: "sp" }), t({
				label: x("menu.duplicate"),
				icon: s("copy"),
				disabled: n.length >= 20,
				onClick: () => this.#B(e)
			}), t({
				label: x("options.remove"),
				icon: s("trash"),
				danger: !0,
				onClick: () => this.#o("config", (e) => {
					e.configs.splice(c, 1);
				}, { redraw: !0 })
			})), d, m.length ? a("div", { class: "ls-tsx-rows" }, ...m) : a("p", { class: "ls-hint" }, x("tsx.noReplaced")));
		});
		return K(x("tsx.configs"), a("p", { class: "ls-hint" }, x("tsx.configsHint")), ...c, a("div", { class: "ls-insp-acts" }, t({
			label: x("tsx.addConfig"),
			icon: s("plus"),
			disabled: n.length >= 20,
			onClick: () => this.#B()
		})));
	}
	#z(e, t, n, r) {
		let i = this.#e, o = (i.blockDef(e.real)?.config ?? []).filter((e) => Xn.has(e.type));
		if (!o.length) return [a("span", { class: "ls-hint" }, x("tsx.noSettings"))];
		let s = (e) => e == null ? "" : String(e);
		return o.map((a) => {
			let o = e.realConfig?.[a.key] ?? a.default, c = (e) => {
				n(a.key, er(a, e)), r();
			}, l;
			if (a.type === "select" || a.type === "checkbox") {
				let e = a.type === "checkbox" ? [{
					value: "true",
					label: x("tsx.yes")
				}, {
					value: "false",
					label: x("tsx.no")
				}] : (a.options ?? []).map((e) => typeof e == "object" ? {
					value: String(e.value),
					label: i.label(e) || String(e.value)
				} : {
					value: String(e),
					label: String(e)
				});
				e.unshift({
					value: "",
					label: x("tsx.asProject", { value: s(o) || "—" })
				}), l = u({
					value: s(t[a.key]),
					options: e,
					onChange: c
				});
			} else l = f({
				type: a.type === "number" ? "number" : "text",
				value: s(t[a.key]),
				placeholder: s(o),
				step: "any",
				className: "short",
				onChange: c
			});
			return J(i.label(a) || a.key, l);
		});
	}
	#B(e = null) {
		this.#o("config", (t) => {
			t.configs ??= [];
			let n = Zn(t.configs);
			t.configs.push(e ? {
				...JSON.parse(JSON.stringify(e)),
				id: n,
				name: `${e.name} (2)`
			} : {
				id: n,
				name: x("tsx.configName", { n: t.configs.length + 1 }),
				real: {}
			});
		}, { redraw: !0 });
	}
	#V(e) {
		let t = e.safety ?? {
			alarms: [],
			safe: []
		}, n = $n(e), r = t.alarms.map((e, t) => {
			let n = (e, n = !1) => this.#o("safety", (n) => {
				e(n.safety.alarms[t]);
			}, { redraw: n });
			return a("div", { class: "ls-ts-step ls-tsx-alarm" }, a("span", { class: "ls-ts-n" }, String(t + 1)), J(x("explorer.name"), f({
				value: e.name ?? "",
				maxLength: 80,
				className: "short",
				onChange: (e) => n((t) => {
					t.name = e.trim() || t.name;
				})
			})), ...this.#N(e, n, { alarm: !0 }), a("span", { class: "ls-ts-tools" }, a("button", {
				type: "button",
				class: "ls-icon-btn danger",
				title: x("options.remove"),
				onclick: () => this.#o("safety", (e) => {
					e.safety.alarms.splice(t, 1);
				}, { redraw: !0 })
			}, s("trash"))));
		}), i = t.safe.map((e, t) => {
			let n = (e, n = !1) => this.#o("safety", (n) => {
				e(n.safety.safe[t]);
			}, { redraw: n });
			return a("div", { class: "ls-ts-step" }, a("span", { class: "ls-ts-n" }, String(t + 1)), J(x("test.target"), this.#O(e.target, (e) => n((t) => {
				t.target = {
					...e,
					port: ""
				};
			}, !0))), J(x("test.port"), this.#k(e.target, "inputs", e.target?.port, (e) => n((t) => {
				t.target = {
					...t.target,
					port: e || ""
				};
			}), { auto: !0 })), J(x("test.value"), this.#A(e.value, (e) => n((t) => {
				t.value = e;
			}))), a("span", { class: "ls-ts-tools" }, a("button", {
				type: "button",
				class: "ls-icon-btn danger",
				title: x("options.remove"),
				onclick: () => this.#o("safety", (e) => {
					e.safety.safe.splice(t, 1);
				}, { redraw: !0 })
			}, s("trash"))));
		}), o = () => this.#o("safety", (e) => {
			e.safety ??= {
				alarms: [],
				safe: []
			};
			let t = this.#P()[0];
			e.safety.alarms.push({
				name: x("tsx.alarmName", { n: e.safety.alarms.length + 1 }),
				source: t ? {
					kind: "probe",
					name: t
				} : { kind: "port" },
				op: "gt",
				value: 0,
				during: 0
			});
		}, { redraw: !0 }), c = () => this.#o("safety", (e) => {
			e.safety ??= {
				alarms: [],
				safe: []
			};
			let t = this.#L()[0] ?? this.#r[0];
			e.safety.safe.push({
				target: t ? {
					schema: t.schema,
					block: t.id,
					port: ""
				} : {
					schema: "",
					block: "",
					port: ""
				},
				value: 0
			});
		}, { redraw: !0 });
		return K(x("tsx.safety"), a("p", { class: "ls-hint" }, x("tsx.safetyHint")), n.length ? a("p", {
			class: "ls-tsx-warn",
			role: "status"
		}, s("warning"), x("tsx.unsafe", { list: n.map((e) => e.name).join(", ") })) : null, a("h4", { class: "ls-opt-h" }, x("tsx.alarms")), r.length ? a("div", { class: "ls-ts-steps" }, ...r) : a("p", { class: "ls-empty" }, x("tsx.noAlarms")), a("button", {
			type: "button",
			class: "ls-link-btn",
			disabled: t.alarms.length >= 20,
			onclick: o
		}, s("plus"), x("tsx.addAlarm")), a("h4", { class: "ls-opt-h" }, x("tsx.safe")), a("p", { class: "ls-hint" }, x("tsx.safeHint")), i.length ? a("div", { class: "ls-ts-steps" }, ...i) : a("p", { class: "ls-empty" }, x("tsx.noSafe")), a("button", {
			type: "button",
			class: "ls-link-btn",
			disabled: t.safe.length >= 100,
			onclick: c
		}, s("plus"), x("tsx.addSafe")));
	}
	#H(e) {
		let t = this.#e.ws, n = Ge(t, e.name), r = n.map((e) => a("tr", {}, a("td", {}, s("chart"), a("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => $(this.#e, e.id)
		}, e.name.replace(/\.lsrep$/i, "")))));
		return K(x("test.reports"), a("p", { class: "ls-hint" }, x("test.reportsHint")), n.length ? a("table", { class: "ls-opt-table" }, ...r) : a("p", { class: "ls-empty" }, x("test.noReports")));
	}
}, Y = (e) => Number.isFinite(e) ? `${(e / 1e3).toFixed(+(e < 1e4))} s` : "", mr = (e) => typeof e == "number" ? e : typeof e == "boolean" ? Number(e) : NaN, hr = (e) => e == null ? "" : typeof e == "string" ? e : JSON.stringify(e), gr = (e) => {
	let t = hr(e);
	return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
};
function _r(e, t) {
	let n = (e) => e ? t(`test.verdict.${e}`) : "", r = [[
		"type",
		"scenario",
		"name",
		"time",
		"value",
		"expected",
		"got",
		"verdict"
	].map((e) => t(`rep.csv.${e}`))];
	for (let i of e?.scenarios ?? []) {
		for (let [e, n] of Object.entries(i.series ?? {})) for (let [a, o] of n) r.push([
			t("rep.csv.kind.value"),
			i.name,
			e,
			(a / 1e3).toFixed(3),
			hr(o),
			"",
			"",
			""
		]);
		for (let e of i.steps ?? []) (e.do === "check" || e.verdict !== "ok" || e.forced || e.manual) && r.push([
			t("rep.csv.kind.step"),
			i.name,
			`${e.index}. ${t(`test.do.${e.do}`)}${e.label ? ` ${e.label}` : ""}`,
			Number.isFinite(e.at) ? (e.at / 1e3).toFixed(3) : "",
			e.message ?? "",
			e.expected ?? "",
			e.got ?? "",
			e.forced ? `${n(e.forced)} (${t("rep.forcedShort")})` : n(e.verdict)
		]);
		for (let e of i.checks ?? []) r.push([
			t("rep.csv.kind.check"),
			i.name,
			e.name,
			"",
			`${e.passes ?? 0}/${e.values ?? 0}`,
			e.expected ?? "",
			e.last ?? "",
			n(e.verdict)
		]);
	}
	for (let i of e?.cases?.rows ?? []) r.push([
		t("rep.csv.kind.case"),
		"",
		`${i.index}. ${i.name ?? ""}`.trim(),
		"",
		"",
		"",
		Object.entries(i.got ?? {}).map(([e, t]) => `${e}=${t}`).join("; "),
		n(i.verdict)
	]);
	return `${r.map((e) => e.map(gr).join(",")).join("\r\n")}\r\n`;
}
var vr = /* @__PURE__ */ new Set(["failed", "error"]), X = (e) => e?.forced ?? e?.verdict ?? null;
function yr(e, t) {
	if (!e) return "added";
	if (!t) return "removed";
	let n = X(e), r = X(t);
	return n === r ? (e.got ?? null) !== (t.got ?? null) || (e.expected ?? null) !== (t.expected ?? null) ? "changed" : "same" : vr.has(r) && !vr.has(n) ? "newFail" : !vr.has(r) && vr.has(n) && (r === "passed" || r === "ok") ? "newPass" : "changed";
}
function br(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e?.steps ?? []) (r.do === "check" || ["failed", "error"].includes(r.verdict) || r.forced) && n.set(`step:${r.phase}:${r.index}`, {
		name: `${r.index}. ${r.label || r.expected || (t ? t(`test.do.${r.do}`) : r.do)}`,
		verdict: r.verdict,
		forced: r.forced ?? null,
		expected: r.expected ?? null,
		got: r.got ?? null
	});
	for (let t of e?.checks ?? []) n.set(`block:${t.name}`, {
		name: t.name,
		verdict: t.verdict,
		expected: t.expected ?? null,
		got: t.last ?? null
	});
	return n;
}
function xr(e, t, n = null) {
	let r = {
		scenarios: [],
		checks: [],
		cases: [],
		coverage: {
			before: e?.coverage ?? null,
			now: t?.coverage ?? null
		},
		duration: {
			before: (e?.ended ?? 0) - (e?.started ?? 0),
			now: (t?.ended ?? 0) - (t?.started ?? 0)
		},
		changed: 0
	}, i = [...e?.scenarios ?? []], a = (e) => {
		let t = i.findIndex((t) => e.id && t.id === e.id || t.name === e.name);
		return t >= 0 ? i.splice(t, 1)[0] : null;
	}, o = (t?.scenarios ?? []).map((e) => [a(e), e]).concat(i.map((e) => [e, null]));
	for (let [e, t] of o) {
		let i = (t ?? e).name, a = yr(e, t);
		r.scenarios.push({
			name: i,
			before: e ? { verdict: e.verdict } : null,
			now: t ? { verdict: t.verdict } : null,
			change: a === "changed" && X(e) === X(t) ? "same" : a
		});
		let o = br(e, n), s = br(t, n);
		for (let e of /* @__PURE__ */ new Set([...s.keys(), ...o.keys()])) {
			let t = o.get(e) ?? null, n = s.get(e) ?? null;
			r.checks.push({
				scenario: i,
				name: (n ?? t).name,
				before: t,
				now: n,
				change: yr(t, n)
			});
		}
	}
	let s = new Map((e?.cases?.rows ?? []).map((e) => [e.index, e]));
	for (let e of t?.cases?.rows ?? []) {
		let t = s.get(e.index) ?? null;
		s.delete(e.index);
		let n = (e) => Object.entries(e?.got ?? {}).map(([e, t]) => `${e}=${t}`).join("; ");
		r.cases.push({
			name: `${e.index}. ${e.name ?? ""}`.trim(),
			before: t && {
				verdict: t.verdict,
				got: n(t)
			},
			now: {
				verdict: e.verdict,
				got: n(e)
			},
			change: yr(t && {
				verdict: t.verdict,
				got: n(t)
			}, {
				verdict: e.verdict,
				got: n(e)
			})
		});
	}
	for (let e of s.values()) r.cases.push({
		name: `${e.index}. ${e.name ?? ""}`.trim(),
		before: { verdict: e.verdict },
		now: null,
		change: "removed"
	});
	return r.changed = [
		...r.scenarios,
		...r.checks,
		...r.cases
	].filter((e) => e.change === "newFail" || e.change === "newPass" || e.change === "changed" && X(e.before) !== X(e.now)).length, r;
}
var Z = (e) => hr(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), Sr = [
	"#3b82f6",
	"#f97316",
	"#10b981",
	"#a855f7",
	"#ef4444",
	"#14b8a6",
	"#eab308",
	"#ec4899"
], Cr = 8;
function wr(e, t) {
	let n = e.flatMap((e) => e.data), r = Math.min(...n.map((e) => e.x)), i = Math.max(...n.map((e) => e.x)), a = Math.min(...n.map((e) => e.y)), o = Math.max(...n.map((e) => e.y));
	i - r < 1e-9 && (r -= .5, i += .5), o - a < 1e-9 && (--a, o += 1);
	let s = (o - a) * .05;
	a -= s, o += s;
	let c = (e) => 52 + (e - r) / (i - r) * 696, l = (e) => 10 + (1 - (e - a) / (o - a)) * 176, u = (e) => String(Number(e.toPrecision(4))), d = [];
	for (let e = 0; e <= 4; e++) {
		let t = a + (o - a) * e / 4, n = r + (i - r) * e / 4;
		d.push(`<line x1="52" x2="748" y1="${l(t).toFixed(1)}" y2="${l(t).toFixed(1)}" stroke="#e5e7eb"/><text x="46" y="${(l(t) + 4).toFixed(1)}" text-anchor="end">${u(t)}</text>`), d.push(`<text x="${c(n).toFixed(1)}" y="202" text-anchor="middle">${u(n)}</text>`);
	}
	let f = e.map((e, t) => {
		let n = e.data.map((e) => `${c(e.x).toFixed(1)},${l(e.y).toFixed(1)}`).join(" "), r = Sr[t % Sr.length];
		return e.data.length === 1 ? `<circle cx="${c(e.data[0].x).toFixed(1)}" cy="${l(e.data[0].y).toFixed(1)}" r="3" fill="${r}"/>` : `<polyline fill="none" stroke="${r}" stroke-width="1.5" points="${n}"/>`;
	}).join("");
	return `<div class="legend">${e.map((e, t) => `<span class="lg"><i style="background:${Sr[t % Sr.length]}"></i>${Z(e.name)}</span>`).join("")}</div><svg viewBox="0 0 760 220" width="100%" role="img" font-size="10" fill="#555">${d.join("")}<line x1="52" x2="52" y1="10" y2="186" stroke="#9ca3af"/><line x1="52" x2="748" y1="186" y2="186" stroke="#9ca3af"/>${f}<text x="400" y="216" text-anchor="middle">${Z(t)}</text></svg>`;
}
var Tr = "body{font:14px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:#1f2937;margin:24px auto;max-width:980px;padding:0 16px}\nh1{font-size:22px;margin:0 0 4px}h2{font-size:17px;margin:22px 0 6px}h3{font-size:14px;margin:14px 0 4px}\n.v{display:inline-block;font-size:11px;font-weight:600;border-radius:9px;padding:1px 8px;background:#e5e7eb;color:#374151;white-space:nowrap}\n.v.passed,.v.ok{background:#dcfce7;color:#166534}.v.failed{background:#fee2e2;color:#991b1b}.v.error{background:#fde68a;color:#92400e}.v.skipped,.v.stopped{background:#e0e7ff;color:#3730a3}\n.v.forced{outline:2px dashed #b45309;outline-offset:1px}\n.hint{color:#6b7280;font-size:12px}.err{color:#991b1b}.warn{color:#92400e}\ntable{border-collapse:collapse;width:100%;margin:4px 0 10px;font-size:12.5px}th,td{border-bottom:1px solid #e5e7eb;text-align:left;padding:3px 6px;vertical-align:top}th{color:#6b7280;font-weight:600}\ntr.failed td,tr.error td{background:#fef2f2}\npre{background:#f9fafb;border:1px solid #e5e7eb;padding:8px;font-size:11.5px;white-space:pre-wrap;max-height:none}\n.bar{height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden;max-width:420px}.bar i{display:block;height:100%;background:#16a34a}\n.legend{display:flex;flex-wrap:wrap;gap:12px;font-size:12px;margin:4px 0}.lg i{display:inline-block;width:10px;height:10px;margin-right:4px;vertical-align:-1px}\n.scn{border-top:2px solid #e5e7eb;margin-top:18px;padding-top:6px}\n@media print{body{margin:0;max-width:none}.scn{break-inside:auto}tr,svg{break-inside:avoid}}";
function Er(e, { t, lang: n = "it" } = {}) {
	let r = e ?? {}, i = (e, n = null, r = null) => `<span class="v ${Z(n ?? e)}${n ? " forced" : ""}"${n ? ` title="${Z(t("rep.forcedActual", { verdict: t(`test.verdict.${r ?? e}`) }))}"` : ""}>${Z(t(`test.verdict.${n ?? e}`))}${n ? ` · ${Z(t("rep.forcedShort"))}` : ""}</span>`, a = (e) => Number.isFinite(e) ? new Date(e).toLocaleString(n) : "", o = [];
	o.push(`<h1>${Z(r.test)} ${i(r.verdict)}</h1>`), o.push(`<p class="hint">${Z(t("test.reportWhen", {
		start: a(r.started),
		seconds: Y((r.ended ?? 0) - (r.started ?? 0))
	}))} · ${Z(t("test.reportRun", {
		speed: t(`test.speed.${r.speed ?? 1}`),
		seed: r.seed ?? 1
	}))}</p>`), o.push(...Or(r, t).map(([e, t]) => `<p class="${e}">${Z(t)}</p>`)), r.error && o.push(`<p class="err">${Z(r.error)}</p>`);
	let s = [...(r.problems ?? []).map((e) => t(`test.problem.${e.code}`, e)), ...r.unknownEffects?.length ? [t("test.unknownEffects", { list: r.unknownEffects.slice(0, 10).map((e) => `${e.schema} › ${e.block} (${e.type})`).join(", ") })] : []];
	s.length && o.push(`<ul class="warn">${s.map((e) => `<li>${Z(e)}</li>`).join("")}</ul>`);
	for (let e of r.scenarios ?? []) {
		o.push(`<div class="scn"><h2>${i(e.verdict)} ${Z(e.name)}</h2><p class="hint">${Z(t("test.scenarioTime", {
			simulated: Y(e.simulatedMs),
			real: Y(e.realMs)
		}))}</p>`);
		for (let [n, r] of kr(e, t)) o.push(`<p class="${n}">${Z(r)}</p>`);
		if (e.error && e.error !== e.safety?.message && o.push(`<p class="err">${Z(e.error)}</p>`), e.message && e.message !== e.safety?.message && o.push(`<p class="hint">${Z(e.message)}</p>`), e.steps?.length) {
			o.push(`<table><tr>${[
				"time",
				"phase",
				"step",
				"verdict",
				"message",
				"values"
			].map((e) => `<th>${Z(t(`test.col.${e}`))}</th>`).join("")}</tr>`);
			for (let n of e.steps) {
				let e = n.expected == null ? n.got ?? "" : t("test.expectedGot", {
					expected: n.expected,
					got: n.got ?? "—"
				});
				o.push(`<tr class="${Z(n.forced ?? n.verdict)}"><td>${Z(Y(n.at))}</td><td>${Z(Dr(n, t))}</td><td>${Z(`${n.index}. ${t(`test.do.${n.do}`)}`)}${n.tries > 1 ? ` <span class="hint">${Z(t("rep.tries", { n: n.tries }))}</span>` : ""}</td><td>${i(n.verdict, n.forced, n.actual)}</td><td>${Z(n.message ?? "")}</td><td class="hint">${Z(e)}</td></tr>`);
			}
			o.push("</table>");
		}
		if (e.checks?.length) {
			o.push(`<h3>${Z(t("test.checks"))}</h3><table><tr>${[
				"check",
				"mode",
				"expected",
				"passes",
				"verdict",
				"message"
			].map((e) => `<th>${Z(t(`test.col.${e}`))}</th>`).join("")}</tr>`);
			for (let n of e.checks) o.push(`<tr class="${Z(n.verdict)}"><td>${Z(n.name)}</td><td>${Z(t(`test.mode.${n.mode}`))}</td><td>${Z(n.expected ?? "")}</td><td>${n.passes ?? 0}/${n.values ?? 0}</td><td>${i(n.verdict)}</td><td>${Z(n.message ?? "")}</td></tr>`);
			o.push("</table>");
		}
		let n = Object.entries(e.series ?? {}).map(([e, t]) => ({
			name: e,
			data: t.map(([e, t]) => ({
				x: e / 1e3,
				y: mr(t)
			})).filter((e) => Number.isFinite(e.y))
		})).filter((e) => e.data.length);
		n.length && o.push(`<h3>${Z(t("test.values"))}</h3>${wr(n.slice(0, Cr), t("test.col.time"))}`);
		for (let [n, r] of Object.entries(e.consoles ?? {}).filter(([, e]) => e.length)) o.push(`<h3>${Z(t("test.consoleNamed", { name: n }))}</h3><pre>${Z(r.slice(-200).map((e) => `${Y(e.t).padStart(7)}  ${e.text}`).join("\n"))}</pre>`);
		o.push("</div>");
	}
	if (r.cases?.rows?.length) {
		let e = r.cases.outputs ?? [];
		o.push(`<h2>${Z(t("test.cases"))}</h2><table><tr><th>#</th><th>${Z(t("test.caseName"))}</th><th>${Z(t("test.col.verdict"))}</th>${e.map((e) => `<th>${Z(e.label)}</th>`).join("")}<th>${Z(t("test.col.message"))}</th></tr>`);
		for (let t of r.cases.rows) o.push(`<tr class="${Z(t.verdict)}"><td>${t.index}</td><td>${Z(t.name ?? "")}</td><td>${i(t.verdict)}</td>${e.map((e) => `<td>${Z(t.got?.[e.key] ?? "")}</td>`).join("")}<td>${Z((t.messages ?? []).join("; "))}</td></tr>`);
		o.push("</table>");
	}
	if (r.coverage) {
		let e = r.coverage, n = e.total ? Math.round(e.ran / e.total * 100) : 100;
		o.push(`<h2>${Z(t("test.coverage"))}</h2><div class="bar"><i style="width:${n}%"></i></div><p>${Z(t("test.coverageText", {
			ran: e.ran,
			total: e.total,
			pct: n
		}))}</p>`), e.missing?.length && o.push(`<p class="hint">${Z(t("test.coverageMissing", { list: e.missing.join(", ") }))}</p>`);
	}
	return `<!DOCTYPE html>\n<html lang="${Z(n)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${Z(`${r.test ?? ""} · ${a(r.started)}`)}</title><style>${Tr}</style></head><body>\n${o.join("\n")}\n<p class="hint">${Z(t("rep.htmlFooter"))}</p>\n</body></html>\n`;
}
function Dr(e, t) {
	return e.manual || e.phase === "manual" ? t("rep.manual") : e.phase && e.phase !== "steps" ? t(`test.phase.${e.phase}`) : "";
}
function Or(e, t) {
	let n = [];
	if (e.config && (n.push(["hint", t("rep.config", { name: e.config.name ?? e.config.id })]), e.config.real?.length && n.push(["warn", t("rep.configReal", { list: e.config.real.join(", ") })])), e.timing) {
		let r = (e) => Number.isFinite(e) ? String(Math.round(e * 10) / 10) : "—";
		n.push([e.timing.ok === !1 ? "warn" : "hint", t("rep.timing", {
			cycle: r(e.timing.cycleMs),
			avg: r(e.timing.avgMs),
			max: r(e.timing.maxDelayMs)
		})]), e.timing.ok === !1 && n.push(["warn", t("rep.timingLate")]);
	}
	return n;
}
function kr(e, t) {
	let n = [];
	return e.safety && n.push(["err", t("rep.safety", {
		alarm: e.safety.alarm ?? "",
		at: Y(e.safety.at),
		message: e.safety.message ?? ""
	})]), e.safeState && n.push(["warn", t("rep.safeState")]), n;
}
// modules/test/ide/testReport.js
var Ar = 8, jr = (e) => typeof e == "number" ? e : typeof e == "boolean" ? Number(e) : NaN, Q = (e) => Number.isFinite(e) ? `${(e / 1e3).toFixed(+(e < 1e4))} s` : "", Mr = class {
	el;
	title = "";
	report = null;
	#e;
	#t;
	#n = [];
	#r = null;
	constructor(e, t) {
		this.#e = e, this.#t = t, this.el = a("div", { class: "ls-editor ls-ts ls-ts-report" });
	}
	async load() {
		let e = i.get(this.#t);
		if (!e) throw Error(x("test.reportGone"));
		let t;
		try {
			t = JSON.parse(String(await i.read(this.#t) ?? ""));
		} catch {
			t = null;
		}
		if (t?.format !== ke.report) throw Error(x("test.notReport"));
		return this.report = t, this.title = e.name.replace(/\.[^.]+$/, ""), this.render(), this;
	}
	destroy() {
		for (let e of this.#n) e.destroy?.();
		this.#n = [];
	}
	show() {}
	statusText() {
		return this.report ? x(`test.verdict.${this.report.verdict}`) : "";
	}
	others() {
		return !this.report || !this.#e.ws ? [] : Ge(this.#e.ws, this.report.test).filter((e) => e.id !== this.#t);
	}
	get comparing() {
		return !!this.#r;
	}
	async compare() {
		let e = this.others();
		if (!e.length) {
			await c(this.#e.win, {
				icon: "info",
				title: x("rep.compare"),
				text: x("rep.compareNone")
			});
			return;
		}
		let t = await c(this.#e.win, {
			icon: "compare",
			title: x("rep.compare"),
			fields: [{
				name: "id",
				type: "select",
				label: x("rep.comparePick"),
				value: e[0].id,
				options: e.map((e) => ({
					value: e.id,
					label: e.name.replace(/\.[^.]+$/, "")
				}))
			}],
			buttons: ["cancel", {
				value: "ok",
				label: x("rep.compareGo"),
				primary: !0
			}]
		});
		if (t?.button !== "ok") return;
		let n;
		try {
			n = JSON.parse(String(await i.read(t.values.id) ?? ""));
		} catch {
			n = null;
		}
		n?.format === ke.report ? (this.#r = {
			name: i.get(t.values.id)?.name.replace(/\.[^.]+$/, "") ?? "",
			diff: xr(n, this.report, x)
		}, this.render(), this.#e.refreshBar?.()) : await c(this.#e.win, {
			icon: "error",
			title: x("rep.compare"),
			text: x("test.notReport")
		});
	}
	stopComparing() {
		this.#r = null, this.render(), this.#e.refreshBar?.();
	}
	async export(e) {
		let t = i.get(this.#t);
		if (t && this.report) try {
			let n = e === "html" ? Er(this.report, {
				t: x,
				lang: S.lang
			}) : _r(this.report, x), r = i.uniqueName(t.parent, `${t.name.replace(/\.[^.]+$/, "")}.${e}`), a = i.create(t.parent, {
				type: "file",
				name: r
			});
			await i.write(a.id, e === "csv" ? `\uFEFF${n}` : n);
			let s = o.native ? [{
				value: "computer",
				label: x("rep.toComputer"),
				icon: "download"
			}, {
				value: "ok",
				label: "OK",
				primary: !0
			}] : ["ok"], l = await c(this.#e.win, {
				icon: "info",
				title: x("rep.savedTitle"),
				text: x("rep.saved", { path: i.tildePath(a.id) }),
				buttons: s
			});
			(l?.button ?? l) === "computer" && await o.exportToComputer([a.id]);
		} catch (e) {
			await c(this.#e.win, {
				icon: "error",
				title: x("rep.exportFailed"),
				text: e?.message ?? String(e)
			});
		}
	}
	redo(e) {
		let t = this.testPath();
		t && !this.#e.runner.program && L(this.#e).run(t, { scenario: e });
	}
	async #i(e) {
		let t = e.indexOf("/"), n = e.slice(0, t), r = e.slice(t + 1), i = this.#e, a = i.ws?.project?.data.schemas[n] ?? (i.ws?.single ? [...i.tabs].find((e) => e.kind === "schema")?.path : null);
		if (!a) return;
		await i.openElement("schemas", a);
		let o = i.current?.view.canvas;
		o && (o.select([r]), o.fit([r]));
	}
	testPath() {
		let e = this.report?.test;
		return this.#e.ws ? E(this.#e.ws).find((t) => t.name === e)?.path ?? null : null;
	}
	render() {
		for (let e of this.#n) e.destroy?.();
		this.#n = [];
		let e = this.report, t = (e, t = null, n = null) => t ? a("span", {
			class: `ls-ts-v ${t} ls-rep-forced`,
			title: x("rep.forcedActual", { verdict: x(`test.verdict.${n ?? e}`) })
		}, `${x(`test.verdict.${t}`)} · ${x("rep.forcedShort")}`) : a("span", { class: `ls-ts-v ${e}` }, x(`test.verdict.${e}`)), n = (e) => Number.isFinite(e) ? new Date(e).toLocaleString(S.lang) : "", r = {};
		for (let t of e.scenarios ?? []) r[t.verdict] = (r[t.verdict] ?? 0) + 1;
		for (let t of e.cases?.rows ?? []) r[t.verdict] = (r[t.verdict] ?? 0) + 1;
		let i = [a("div", { class: "ls-ts-head" }, s("chart"), a("h2", {}, e.test), t(e.verdict), a("span", { class: "sp" }), a("span", { class: "ls-hint" }, x("test.reportWhen", {
			start: n(e.started),
			seconds: Q((e.ended ?? 0) - (e.started ?? 0))
		}))), a("div", { class: "ls-ts-summary" }, ...[
			"passed",
			"failed",
			"error",
			"skipped",
			"stopped"
		].filter((e) => r[e]).map((e) => a("span", { class: `ls-ts-v ${e}` }, `${r[e]} · ${x(`test.verdict.${e}`)}`)), a("span", { class: "ls-hint" }, x("test.reportRun", {
			speed: x(`test.speed.${e.speed ?? 1}`),
			seed: e.seed ?? 1
		})))];
		for (let [t, n] of Or(e, x)) i.push(a("p", { class: t === "warn" ? "ls-rep-warn" : "ls-hint" }, t === "warn" ? s("warning") : null, n));
		e.changes?.length && i.push(a("details", {
			class: "ls-ts-sec ls-rep-changes",
			open: !0
		}, a("summary", {}, s("warning"), a("b", {}, x("rep.changes", { n: e.changes.length }))), a("ul", {}, ...e.changes.map((e) => a("li", {}, a("span", { class: "ls-hint" }, `${e.schema} › `), e.what, e.detail ? a("span", { class: "ls-hint mono" }, ` · ${e.detail}`) : null, e.conflict ? a("span", { class: "ls-chg-tag warn" }, x("chg.conflict")) : null))))), this.#r && i.push(this.#c(this.#r, t)), e.error && i.push(a("p", { class: "ls-ts-err" }, e.error));
		let o = [...(e.problems ?? []).map((e) => x(`test.problem.${e.code}`, e)), ...e.unknownEffects?.length ? [x("test.unknownEffects", { list: e.unknownEffects.slice(0, 10).map((e) => `${e.schema} › ${e.block} (${e.type})`).join(", ") })] : []];
		o.length && i.push(a("ul", { class: "ls-ts-warn" }, ...o.map((e) => a("li", {}, s("warning"), e))));
		for (let n of e.scenarios ?? []) i.push(this.#a(n, t));
		e.cases?.rows?.length && i.push(this.#o(e.cases, t)), e.coverage && i.push(this.#s(e.coverage));
		let c = C?.filters.apply("test:report.sections", i, {
			studio: this.#e,
			report: e
		});
		this.el.replaceChildren(a("div", { class: "ls-ts-body" }, ...Array.isArray(c) ? c.filter((e) => e instanceof Node) : i));
	}
	#a(e, t) {
		let r = (e.steps ?? []).map((e) => a("tr", { class: `${e.forced ?? e.verdict}${e.manual ? " ls-rep-manual" : ""}` }, a("td", {}, Q(e.at)), a("td", {}, Dr(e, x)), a("td", {}, `${e.index}. ${x(`test.do.${e.do}`)}`, e.tries > 1 ? a("span", { class: "ls-hint" }, ` ${x("rep.tries", { n: e.tries })}`) : null), a("td", {}, t(e.verdict, e.forced, e.actual)), a("td", {}, e.message ?? ""), a("td", { class: "ls-hint" }, e.expected == null ? e.got ?? "" : x("test.expectedGot", {
			expected: e.expected,
			got: e.got ?? "—"
		})))), i = (e.checks ?? []).map((e) => a("tr", { class: e.verdict }, a("td", {}, e.name), a("td", {}, x(`test.mode.${e.mode}`)), a("td", {}, e.expected ?? ""), a("td", {}, `${e.passes ?? 0}/${e.values ?? 0}`), a("td", {}, t(e.verdict)), a("td", {}, e.message ?? ""))), o = a("details", {
			class: `ls-ts-sec ls-ts-sc ${e.verdict}`,
			open: e.verdict !== "passed" || (this.report.scenarios ?? []).length === 1
		}, a("summary", {}, t(e.verdict), a("b", {}, e.name), a("span", { class: "ls-hint" }, x("test.scenarioTime", {
			simulated: Q(e.simulatedMs),
			real: Q(e.realMs)
		})), a("span", { class: "sp" }), e.id && this.testPath() ? a("button", {
			type: "button",
			class: "ls-rep-redo",
			disabled: !!this.#e.runner.program,
			onclick: (t) => {
				t.preventDefault(), t.stopPropagation(), this.redo(e.id);
			}
		}, s("play"), x("rep.redo")) : null), ...kr(e, x).map(([e, t]) => a("p", { class: e === "err" ? "ls-ts-err" : "ls-rep-warn" }, s(e === "err" ? "shield" : "warning"), t)), e.error && e.error !== e.safety?.message ? a("p", { class: "ls-ts-err" }, e.error) : null, e.message && e.message !== e.safety?.message ? a("p", { class: "ls-hint" }, e.message) : null, r.length ? a("table", { class: "ls-opt-table ls-ts-rtable" }, a("tr", {}, ...[
			"time",
			"phase",
			"step",
			"verdict",
			"message",
			"values"
		].map((e) => a("th", {}, x(`test.col.${e}`)))), ...r) : null, i.length ? a("h4", { class: "ls-opt-h" }, x("test.checks")) : null, i.length ? a("table", { class: "ls-opt-table ls-ts-rtable" }, a("tr", {}, ...[
			"check",
			"mode",
			"expected",
			"passes",
			"verdict",
			"message"
		].map((e) => a("th", {}, x(`test.col.${e}`)))), ...i) : null), c = Object.entries(e.series ?? {}).map(([e, t]) => ({
			name: e,
			data: t.map(([e, t]) => ({
				x: e / 1e3,
				y: jr(t)
			})).filter((e) => Number.isFinite(e.y))
		})).filter((e) => e.data.length);
		if (c.length) {
			let e = a("div", { class: "ls-ts-chart" });
			o.append(a("h4", { class: "ls-opt-h" }, x("test.values")), e), queueMicrotask(() => this.#n.push(n(e, {
				kind: "line",
				series: c.slice(0, Ar),
				options: {
					xLabel: x("test.col.time"),
					height: 220,
					lang: S.lang
				}
			})));
		}
		let l = Object.entries(e.consoles ?? {}).filter(([, e]) => e.length);
		for (let [e, t] of l) o.append(a("h4", { class: "ls-opt-h" }, x("test.consoleNamed", { name: e })), a("pre", { class: "ls-ts-console" }, t.slice(-200).map((e) => `${Q(e.t).padStart(7)}  ${e.text}`).join("\n")));
		return o;
	}
	#o(e, t) {
		let n = e.outputs ?? [];
		return a("div", { class: "ls-ts-sec" }, a("h3", {}, x("test.cases")), a("table", { class: "ls-opt-table ls-ts-rtable" }, a("tr", {}, a("th", {}, "#"), a("th", {}, x("test.caseName")), a("th", {}, x("test.col.verdict")), ...n.map((e) => a("th", {}, e.label)), a("th", {}, x("test.col.message"))), ...e.rows.map((e) => a("tr", { class: e.verdict }, a("td", {}, String(e.index)), a("td", {}, e.name ?? ""), a("td", {}, t(e.verdict)), ...n.map((t) => a("td", {}, e.got?.[t.key] ?? "")), a("td", {}, (e.messages ?? []).join("; "))))));
	}
	#s(e) {
		let t = e.total ? Math.round(e.ran / e.total * 100) : 100;
		return a("div", { class: "ls-ts-sec" }, a("h3", {}, x("test.coverage")), a("div", { class: "ls-ts-bar" }, a("i", { style: `width:${t}%` })), a("p", {}, x("test.coverageText", {
			ran: e.ran,
			total: e.total,
			pct: t
		})), e.missing?.length ? a("div", { class: "ls-rep-missing" }, a("span", { class: "ls-hint" }, x("rep.coverageMissingTitle")), ...e.missing.slice(0, 80).map((e) => a("button", {
			type: "button",
			class: "ls-rep-block",
			title: x("rep.coverageHint"),
			onclick: () => this.#i(e)
		}, e.replace("/", " › "))), e.missing.length > 80 ? a("span", { class: "ls-hint" }, x("rep.more", { n: e.missing.length - 80 })) : null) : null);
	}
	#c(e, t) {
		let n = e.diff, r = (e) => e ? t(e.verdict, e.forced ?? null) : a("span", { class: "ls-hint" }, "—"), i = [
			...n.scenarios.map((e) => ({
				...e,
				what: e.name
			})),
			...n.checks.map((e) => ({
				...e,
				what: `${e.scenario} › ${e.name}`
			})),
			...n.cases.map((e) => ({
				...e,
				what: `${x("test.cases")} › ${e.name}`
			}))
		].filter((e) => e.change !== "same"), o = (e) => e ? `${e.ran}/${e.total}` : "—";
		return a("div", { class: "ls-ts-sec ls-rep-cmp" }, a("div", { class: "ls-rep-cmp-head" }, s("compare"), a("b", {}, x("rep.compareTitle", { name: e.name })), a("span", { class: "sp" }), a("button", {
			type: "button",
			class: "ls-rep-redo",
			onclick: () => this.stopComparing()
		}, s("x"), x("rep.compareOff"))), a("p", { class: "ls-hint" }, n.changed ? x("rep.compareChanged", { n: n.changed }) : x("rep.compareSame"), " · ", x("rep.compareCoverage", {
			before: o(n.coverage.before),
			now: o(n.coverage.now)
		}), " · ", x("rep.compareDuration", {
			before: Q(n.duration.before),
			now: Q(n.duration.now)
		})), i.length ? a("table", { class: "ls-opt-table ls-ts-rtable" }, a("tr", {}, a("th", {}, x("rep.col.what")), a("th", {}, x("rep.col.before")), a("th", {}, x("rep.col.now")), a("th", {}, x("rep.col.change")), a("th", {}, x("test.col.values"))), ...i.map((e) => a("tr", { class: `ls-rep-${e.change}` }, a("td", {}, e.what), a("td", {}, r(e.before)), a("td", {}, r(e.now)), a("td", {}, a("span", { class: `ls-rep-chg ${e.change}` }, x(`rep.change.${e.change}`))), a("td", { class: "ls-hint" }, Nr(e))))) : null);
	}
};
function Nr(e) {
	let t = (e) => e ? [e.expected == null ? e.got ?? "" : x("test.expectedGot", {
		expected: e.expected,
		got: e.got ?? "—"
	})].join("") : "—", n = t(e.before), r = t(e.now);
	return n === r ? r : `${n} → ${r}`;
}
// modules/test/ide/views.js
async function Pr(e, t) {
	let n = `tests:${t}`;
	if (e.tabs.some((e) => e.key === n)) e.show(n);
	else try {
		let r = await e.ws.doc(t);
		e.openTab({
			key: n,
			kind: "test",
			label: r.data.name,
			path: t,
			view: new pr(e, r, t),
			doc: r
		}), r.on("change", () => {
			let t = e.tabs.find((e) => e.key === n);
			t && (t.label = r.data.name), e.renderTabs();
		});
	} catch (t) {
		await c(e.win, {
			icon: "error",
			title: x("open.failed"),
			text: t.message
		});
	}
}
async function Fr(e, t, n, { model: r = !1 } = {}) {
	let i = `testschema:${t}:${r ? "model:" : ""}${n}`;
	if (e.tabs.some((e) => e.key === i)) e.show(i);
	else try {
		let a = await e.ws.doc(t), o = await new Wn(e, a, t, n, { model: r }).init();
		e.openSchemaVariant({
			key: i,
			label: x("test.tabLabel", {
				name: n,
				test: a.data.name
			}),
			path: t,
			schema: n,
			doc: o.doc,
			owner: a,
			variant: o
		});
	} catch (t) {
		await c(e.win, {
			icon: "error",
			title: x("open.failed"),
			text: t.message
		});
	}
}
async function $(e, t) {
	let n = `report:${t}`;
	if (e.tabs.some((e) => e.key === n)) e.show(n);
	else try {
		let r = await new Mr(e, t).load();
		e.openTab({
			key: n,
			kind: "report",
			label: r.title,
			view: r
		});
	} catch (t) {
		await c(e.win, {
			icon: "error",
			title: x("open.failed"),
			text: t.message
		});
	}
}
// modules/test/ide/testTab.js
function Ir(e) {
	return {
		id: "run",
		title: () => x("test.tab"),
		icon: "check",
		orientation: "horizontal",
		dock: "bottom",
		order: 50,
		available: (e) => !!L(e).testLog,
		decorate: (e) => {
			let t = L(e).testLog;
			return t ? [a("i", { class: `ls-ts-dot ${t.verdict}` })] : [];
		},
		mount(t, n) {
			let r = /* @__PURE__ */ new Map(), i = null, a = () => {
				let a = L(n.studio);
				(a.testLog?.path !== i || a.testLog?.verdict === "running" && !a.testLog.scenarios.length) && (r.clear(), i = a.testLog?.path ?? null), t.replaceChildren(Lr(n.studio, a, r, e));
			};
			return a(), L(n.studio).addView(a);
		}
	};
}
function Lr(e, t, n, r) {
	let i = t.testLog;
	if (!i) return a("p", { class: "ls-empty" }, x("test.noRun"));
	let o = !!t.testPath, c = (e) => a("span", { class: `ls-ts-v ${e}` }, x(`test.verdict.${e}`)), l = (e) => Number.isFinite(e) ? `${(e / 1e3).toFixed(+(e < 1e4))} s` : "", u = i.scenarios.map((e) => a("details", {
		class: `ls-ts-sc ${e.status}`,
		open: n.get(e.id) ?? [
			"running",
			"failed",
			"error"
		].includes(e.status),
		ontoggle: (t) => n.set(e.id, t.target.open)
	}, a("summary", {}, c(e.status), a("b", {}, e.name), e.error ? a("em", {}, e.error) : null), e.alarm ? a("p", {
		class: "ls-tpan-alarm",
		role: "alert"
	}, s("warning"), a("span", {}, x("tpan.alarm", {
		name: e.alarm.alarm,
		message: e.alarm.message ?? ""
	}))) : null, a("ul", { class: "ls-ts-steps-live" }, ...e.steps.map((e) => a("li", { class: `${e.verdict}${e.manual ? " manual" : ""}` }, a("span", { class: "at" }, l(e.at)), e.manual ? a("span", {}, x("tpan.byHand")) : a("span", {}, `${e.phase === "steps" ? "" : `${x(`test.phase.${e.phase}`)} · `}${e.index}. ${x(`test.do.${e.do}`)}`, e.forced ? a("b", {
		class: "ls-tpan-badge",
		title: x("tpan.forcedHint", { actual: x(`test.verdict.${e.actual ?? "ok"}`) })
	}, x("tpan.forcedBadge")) : null, e.tries > 1 ? a("b", { class: "ls-tpan-badge" }, x("tpan.tries", { n: e.tries })) : null), e.message ? a("span", { class: "msg" }, e.message) : null)), ...[...e.checks.values()].map((e) => a("li", { class: e.pass ? "passed" : "failed" }, a("span", { class: "at" }, "✓"), a("span", {}, x("test.checkNamed", { name: e.name })), a("span", { class: "msg" }, e.got ?? "")))))), d = i.cases.length ? a("ul", { class: "ls-ts-steps-live" }, ...i.cases.map((e) => a("li", { class: e.verdict }, a("span", { class: "at" }, `#${e.index}`), a("span", {}, x("test.caseN", { n: e.index })), e.message ? a("span", { class: "msg" }, e.message) : null))) : null;
	return a("div", { class: "ls-ts-live" }, a("div", { class: "ls-ts-live-h" }, c(i.verdict), a("b", {}, i.name), i.config ? a("span", { class: "ls-tpan-badge" }, x("tpan.configBadge", { name: i.config })) : null, i.paused && o ? a("span", { class: "ls-tpan-paused" }, x(i.pauseReason === "breakpoint" ? "tpan.atBreakpoint" : "tpan.paused")) : null, i.error ? a("em", {}, i.error) : null, a("span", { class: "sp" }), o ? a("button", {
		type: "button",
		class: "act",
		onclick: () => t.panel.open()
	}, s("gauge"), x("tpan.title")) : null, o ? a("button", {
		type: "button",
		class: "act",
		onclick: () => g.control(t.program.id, { op: i.paused ? "resume" : "pause" }).catch(() => {})
	}, s(i.paused ? "play" : "pause"), x(i.paused ? "tpan.resume" : "tpan.pause")) : null, o ? a("button", {
		type: "button",
		class: "act",
		onclick: () => t.stop()
	}, s("stop"), x("test.stop")) : null, i.report ? a("button", {
		type: "button",
		class: "act",
		onclick: () => r(e, i.report)
	}, s("chart"), x("test.openReport")) : null, o ? null : a("button", {
		type: "button",
		class: "act",
		onclick: () => t.run(i.path, { config: i.configId ?? null })
	}, s("play"), x("test.runAgain"))), ...u, d);
}
// modules/test/ide.js
var Rr = { activate(e) {
	De(e.i18n(Te)), Oe(e), Vt($), Ut(W), e.onDeactivate(() => Oe(null));
	let t = document.createElement("style");
	t.dataset.logicstudioPlugin = "test", t.textContent = Ee, document.head.append(t), e.onDeactivate(() => t.remove()), e.docKinds.register(w.test, {
		kind: "tests",
		parse: (e) => Me.parse(e),
		named: !0,
		names: (e) => E(e).map((e) => e.name)
	}), e.docKinds.register(w.report, {
		kind: "reports",
		parse: (e) => JSON.parse(e)
	}), e.fileTypes.register(w.test, { open: (e, t) => e.openElement("tests", e.ws.relative(t)) }), e.fileTypes.register(w.report, { open: (e, t) => $(e, t) }), e.groups.register({
		key: "tests",
		folder: Ne,
		ext: w.test,
		icon: "check",
		always: !0,
		docPage: "test/tests",
		label: () => x("group.tests"),
		newLabel: () => x("explorer.new.tests"),
		belongs: () => !0,
		counts: (e, t) => e.kindOf(t.name) === "tests",
		name: (e, t) => ["tests", "reports"].includes(e.kindOf(t.name)) ? t.name.replace(/\.[^.]+$/, "") : t.name,
		glyph: (e, t) => ({
			tests: "check",
			reports: "chart",
			windows: "window"
		})[e.kindOf(t.name)] ?? "file",
		activate(e, t, n) {
			let r = e.ws.kindOf(n.name);
			r === "tests" ? e.openElement("tests", t) : r === "reports" ? $(e, n.id) : r === "windows" ? e.openElement("windows", t) : p(n);
		},
		create: (e, t) => W(e, t),
		openElement: (e, t) => Pr(e, t),
		menu(e, { folder: t, node: n, path: r, top: i }) {
			let a = [];
			return (t || i) && a.push({
				label: x("test.newWindow"),
				icon: "window",
				action: () => Vr(e)
			}), n?.type === "file" && e.ws.kindOf(n.name) === "tests" && (a.push({
				label: x("test.run"),
				icon: "play",
				shortcut: "Ctrl+F5",
				disabled: !!e.runner.program,
				action: () => L(e).run(r)
			}), a.push({
				label: x("tpl.saveAs"),
				icon: "template",
				action: () => Br(e, r)
			})), a;
		}
	});
	let n = e.commands.register("runTest", {
		label: () => x("cmd.runTest"),
		keys: ["Ctrl+F5"],
		when: (e) => !!e.ws?.project,
		run: (e) => e.runner.program ? e.runner.stop() : L(e).run()
	});
	e.buttons.register([
		{
			id: "newTest",
			tip: () => x("tip.newTest"),
			label: () => x("explorer.new.tests"),
			tab: "file",
			panel: () => x("bar.new"),
			icon: "check",
			also: ["run"]
		},
		{
			id: "runTest",
			tip: () => x("tip.runTest"),
			label: () => x("test.run"),
			tab: "run",
			panel: () => x("test.group"),
			icon: "check",
			cmd: n,
			also: ["home"]
		},
		{
			id: "testLastRun",
			tip: () => x("tip.testLastRun"),
			label: () => x("test.lastRun"),
			tab: "run",
			panel: () => x("test.group"),
			icon: "list",
			also: ["home"]
		},
		{
			id: "testLastReport",
			tip: () => x("tip.testLastReport"),
			label: () => x("test.lastReport"),
			tab: "home",
			panel: () => x("test.group"),
			icon: "chart",
			kinds: ["test"]
		},
		{
			id: "templateTest",
			tip: () => x("tip.templateTest"),
			label: () => x("keys.templateTest"),
			tab: "home",
			panel: () => x("tpl.pack"),
			icon: "template",
			kinds: ["test"]
		},
		{
			id: "openTest",
			tip: () => x("tip.openTest"),
			label: () => x("test.openTest"),
			tab: "home",
			panel: () => x("test.group"),
			icon: "open",
			kinds: ["report"]
		},
		{
			id: "runAgain",
			tip: () => x("tip.runAgain"),
			label: () => x("test.runAgain"),
			tab: "home",
			panel: () => x("test.group"),
			icon: "play",
			kinds: ["report"]
		},
		{
			id: "compare",
			tip: () => x("tip.compare"),
			label: () => x("rep.compare"),
			tab: "home",
			panel: () => x("rep.group"),
			icon: "compare",
			kinds: ["report"]
		},
		{
			id: "compareOff",
			tip: () => x("tip.compareOff"),
			label: () => x("rep.compareOff"),
			tab: "home",
			panel: () => x("rep.group"),
			icon: "x",
			kinds: ["report"]
		},
		{
			id: "exportHtml",
			tip: () => x("tip.exportHtml"),
			label: () => x("rep.exportHtml"),
			tab: "home",
			panel: () => x("rep.group"),
			icon: "file",
			kinds: ["report"]
		},
		{
			id: "exportCsv",
			tip: () => x("tip.exportCsv"),
			label: () => x("rep.exportCsv"),
			tab: "home",
			panel: () => x("rep.group"),
			icon: "download",
			kinds: ["report"]
		}
	]);
	let r = (e) => Se(`test.${e}`);
	e.editors.register("test", {
		icon: "check",
		label: x("keys.kind.test"),
		help: () => "test/tests",
		guide: () => x("bar.guide.test"),
		home: (e, t) => {
			let i = t.view;
			return [{
				label: x("test.group"),
				icon: "check",
				items: [
					{
						...r("runTest"),
						label: x("test.run"),
						icon: "play",
						tone: "green",
						size: "large",
						command: n,
						enabled: () => !e.runner.program
					},
					{
						...r("testLastRun"),
						label: x("test.lastRun"),
						icon: "list",
						enabled: () => !!L(e).testLog,
						action: () => L(e).showTab()
					},
					{
						...r("testLastReport"),
						label: x("test.lastReport"),
						icon: "chart",
						tone: "blue",
						enabled: () => zr(e, i.name) != null,
						action: () => $(e, zr(e, i.name))
					}
				]
			}, {
				label: x("tpl.pack"),
				icon: "template",
				items: [{
					...r("templateTest"),
					label: x("tpl.saveAs"),
					icon: "template",
					tone: "purple",
					action: () => ue(e, {
						kind: "test",
						doc: i.doc
					})
				}]
			}];
		}
	}), e.editors.register("report", {
		icon: "chart",
		label: x("keys.kind.report"),
		help: () => "test/tests",
		guide: () => x("bar.guide.report"),
		home: (e, t) => {
			let n = t.view;
			return [{
				label: x("test.group"),
				icon: "check",
				items: [{
					...r("openTest"),
					label: x("test.openTest"),
					icon: "open",
					tone: "green",
					size: "large",
					enabled: () => !!n.testPath(),
					action: () => e.openElement("tests", n.testPath())
				}, {
					...r("runAgain"),
					label: x("test.runAgain"),
					icon: "play",
					enabled: () => !e.runner.program && !!n.testPath(),
					action: () => L(e).run(n.testPath())
				}]
			}, {
				label: x("rep.group"),
				icon: "chart",
				items: [
					{
						...r("compare"),
						label: x("rep.compare"),
						icon: "compare",
						tone: "purple",
						size: "large",
						enabled: () => n.others().length > 0,
						action: () => n.compare()
					},
					{
						...r("compareOff"),
						label: x("rep.compareOff"),
						icon: "x",
						enabled: () => n.comparing,
						action: () => n.stopComparing()
					},
					{
						...r("exportHtml"),
						label: x("rep.exportHtml"),
						icon: "file",
						tone: "blue",
						action: () => n.export("html")
					},
					{
						...r("exportCsv"),
						label: x("rep.exportCsv"),
						icon: "download",
						action: () => n.export("csv")
					}
				]
			}];
		}
	}), e.panels.register(Ir($)), e.filters.add("ribbon.groups", (e, { studio: t, ribbonTab: i }) => {
		let a = () => !!t.ws?.project, o = (e) => ({
			...r("newTest"),
			label: e,
			icon: "check",
			tone: "green",
			enabled: a,
			action: () => W(t)
		});
		if (i === "file") return e.map((e) => e.items?.some((e) => e.id === "newWindow") ? {
			...e,
			items: [...e.items, o(x("explorer.new.tests"))]
		} : e);
		if (i === "run") {
			let i = {
				label: x("test.group"),
				icon: "check",
				items: [
					{
						...r("runTest"),
						label: x("test.run"),
						icon: "check",
						tone: "green",
						size: "large",
						command: n,
						enabled: () => !t.runner.program && a()
					},
					{
						...r("newTest"),
						label: x("test.new"),
						icon: "plus",
						enabled: a,
						action: () => W(t)
					},
					{
						...r("testLastRun"),
						label: x("test.lastRun"),
						icon: "list",
						enabled: () => !!L(t).testLog,
						action: () => L(t).showTab()
					}
				]
			};
			return [
				...e.slice(0, 1),
				i,
				...e.slice(1)
			];
		}
		return e;
	}), e.filters.add("run.prova", (e, { studio: t, tab: n }) => {
		let r = L(t).testOfTab(n);
		if (!r) return e;
		let i = () => L(t).run(r);
		return i.label = x("test.run"), i;
	}), e.filters.add("schema.blockMenu", (e, t) => Jn(e, t)), e.filters.add("help.page", (e, { tab: t }) => t?.view?.variant?.isTestView && e === "ide/schemas" ? "test/tests" : e), e.filters.add("project.windows", (e, { ws: t }) => [...e, ...He(t).map((e) => ({
		...e,
		hint: x("window.testObject")
	}))]), e.filters.add("customBlocks.documents", (e, { ws: t }) => [...e, ...E(t).map((e) => ({
		path: e.path,
		blocks: Ye
	}))]), e.filters.add("templates.kinds", (e) => [...e, ...Gt.map((e) => ({
		kind: e,
		label: x(`tpl.kind.${e}`),
		plural: x(`tpl.kinds.${e}`),
		category: x("tplt.category"),
		useHint: x(`tpl.useHint.${e}`),
		check: (t) => en(e, t),
		draft: (e, t) => Nn(e, t),
		summary: (e) => Pn(e),
		canUse: (t) => e === "test" ? !!t.ws?.project : t.current?.kind === "test",
		use: (t, n) => e === "test" ? W(t, null, { template: n.id }) : Rn(t, t.current.view, n.id)
	}))]);
} }, zr = (e, t) => e.ws?.project ? Ge(e.ws, t)[0]?.id ?? null : null;
async function Br(e, t) {
	try {
		await ue(e, {
			kind: "test",
			doc: await e.ws.doc(t)
		});
	} catch (t) {
		c(e.win, {
			icon: "error",
			title: x("explorer.failed"),
			text: t.message
		});
	}
}
async function Vr(e) {
	let t = e.ws, n = await c(e.win, {
		icon: "window",
		title: x("test.newWindow"),
		text: x("test.newWindowText"),
		fields: [{
			name: "name",
			label: x("explorer.name"),
			value: "",
			required: !0,
			maxLength: 60,
			pattern: /^[^/\\:*?"<>|]+$/,
			invalid: x("explorer.badName")
		}],
		buttons: ["cancel", {
			value: "ok",
			label: x("common.create"),
			primary: !0
		}],
		validate: (e) => !t.windowNames({ extra: !0 }).some((t) => t.toLowerCase() === String(e.name).trim().toLowerCase()) || x("ws.nameTaken", { name: String(e.name).trim() })
	});
	if (n?.button === "ok") try {
		let r = await We(t, n.values.name);
		e.explorer.render(), await e.openElement("windows", r);
	} catch (t) {
		c(e.win, {
			icon: "error",
			title: x("explorer.failed"),
			text: t.message
		});
	}
}
export { Rr as default };
