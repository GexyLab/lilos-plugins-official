import * as e from "/host/sdk.js";
import { Emitter as t, Ribbon as n, SettingsWindow as r, UndoStack as i, Window as a, actionButton as o, appIcon as s, busyButton as c, chart as l, checkbox as u, fs as d, h as f, host as p, icon as m, kernel as h, kernelModules as g, locale as _, markdown as v, messageBox as y, notifications as ee, openMenu as b, radios as te, resizeHandle as ne, segmented as re, selectField as x, selectionGesture as ie, shortcutField as ae, shortcuts as oe, slider as se, storage as S, swatches as ce, textField as C, toggle as le, trackDrag as ue } from "/host/sdk.js";
import { launch as de, openFile as fe, pickFile as pe } from "/host/system.js";
// app/lib/engine.js
var me = "logicstudio-engine", he = class extends t {
	#e;
	#t = !1;
	#n = {};
	constructor(e) {
		super(), this.#e = e, e.onmessage = (e) => {
			let t;
			try {
				t = JSON.parse(e.data);
			} catch {
				return;
			}
			if (t.t === "gone") {
				this.#t = !0, this.emit("gone", t);
				return;
			}
			if (t.t.startsWith("console.")) {
				let { t: e, ...n } = t;
				this.emit("console", {
					event: e.slice(8),
					...n
				});
				return;
			}
			let { t: n, ...r } = t;
			n === "hello" && r.ui && typeof r.ui == "object" && (this.#n = {
				...r.ui,
				...this.#n
			}), n === "ui" && (this.#n[`${r.window}:${r.component}.${r.port}`] = r.value), this.emit(n, r);
		};
	}
	get closed() {
		return this.#t;
	}
	get ui() {
		return this.#n;
	}
	#r(e) {
		this.#t || this.#e.postMessage(JSON.stringify(e));
	}
	values(e) {
		this.#r({
			t: "values",
			on: !!e
		});
	}
	input(e, t, n, r) {
		this.#r({
			t: "input",
			schema: e,
			block: t,
			port: n,
			value: r
		});
	}
	component(e, t, n, r) {
		this.#r({
			t: "component",
			window: e,
			component: t,
			port: n,
			value: r
		});
	}
	answer(e, t, n) {
		this.#r({
			t: "answer",
			console: e,
			ask: t,
			value: n
		});
	}
	cancel(e, t) {
		this.#r({
			t: "cancel",
			console: e,
			ask: t
		});
	}
	close() {
		this.#t || (this.#t = !0, this.#e.detach?.(), this.#e.close?.());
	}
}, w = new class extends t {
	#e = null;
	#t = /* @__PURE__ */ new Map();
	#n = null;
	get available() {
		return h.connected;
	}
	get #r() {
		return this.#n ??= h.module(me);
	}
	#i(e, t, n) {
		let r = new URLSearchParams(Object.entries(n).filter(([, e]) => e != null && e !== "")).toString();
		return r ? h.request(e, `/modules/${me}${t}?${r}`) : this.#r.request(e, t);
	}
	async installed() {
		try {
			return await this.status(), !0;
		} catch {
			return !1;
		}
	}
	async catalog({ fresh: e = !1 } = {}) {
		return (!this.#e || e) && (this.#e = await this.#r.request("GET", "/catalog")), this.#e;
	}
	status() {
		return this.#r.request("GET", "/status");
	}
	async seal(e) {
		return (await this.#r.request("POST", "/seal", { value: String(e ?? "") })).sealed;
	}
	programs({ all: e = !1 } = {}) {
		return this.#i("GET", "/programs", { all: e ? "1" : null });
	}
	start(e) {
		return this.#r.request("POST", "/programs", e);
	}
	program(e) {
		return this.#r.request("GET", `/programs/${encodeURIComponent(e)}`);
	}
	report(e) {
		return this.#r.request("GET", `/programs/${encodeURIComponent(e)}/report`);
	}
	testControl(e, t) {
		return this.#r.request("POST", `/programs/${encodeURIComponent(e)}/test`, t);
	}
	stop(e) {
		return this.#r.request("DELETE", `/programs/${encodeURIComponent(e)}`);
	}
	restart(e) {
		return this.#r.request("POST", `/programs/${encodeURIComponent(e)}/restart`, {});
	}
	forget(e) {
		return this.#i("DELETE", `/programs/${encodeURIComponent(e)}`, { forget: "1" });
	}
	ui(e) {
		return this.#r.request("GET", `/programs/${encodeURIComponent(e)}/ui`);
	}
	windows(e) {
		return this.#r.request("GET", `/programs/${encodeURIComponent(e)}/windows`);
	}
	consoles(e) {
		return this.#r.request("GET", `/programs/${encodeURIComponent(e)}/consoles`);
	}
	logs({ program: e } = {}) {
		return this.#i("GET", "/logs", { program: e });
	}
	async docIndex(e = "en") {
		try {
			return /^[\w-]{1,16}$/.test(String(e)) ? await this.#r.request("GET", `/docs/${e}`) : [];
		} catch (e) {
			if (e?.status === 404) return [];
			throw e;
		}
	}
	async doc(e, t = "index", n = "en") {
		let [r, i, a] = [
			e,
			t,
			n
		].map(String);
		if (!/^[a-z][a-z0-9-]{0,40}$/.test(r) || !/^[a-z][\w-]{0,40}(\.[a-zA-Z]\w{0,40})?$/.test(i) || !/^[\w-]{1,16}$/.test(a)) return null;
		try {
			return await this.#r.request("GET", `/docs/${r}/${i.replace(".", ":")}/${a}`);
		} catch (e) {
			if (e?.status === 404) return null;
			throw e;
		}
	}
	live(e) {
		return new he(this.#r.channel(`/live/${e}`));
	}
	admin = Object.freeze({
		users: () => this.#r.request("GET", "/admin/users"),
		setQuota: (e, t) => this.#r.request("PUT", `/admin/quotas/${encodeURIComponent(e)}`, t),
		modules: () => this.#r.request("GET", "/admin/modules"),
		moduleSettings: () => this.#r.request("GET", "/admin/module-settings"),
		setModuleSettings: (e, t) => this.#r.request("PUT", `/admin/module-settings/${encodeURIComponent(e)}`, t)
	});
	#a(e) {
		return this.#e = null, this.#t.clear(), this.emit("modules", e), e;
	}
	market = Object.freeze({
		list: ({ fresh: e = !1 } = {}) => this.#i("GET", "/market", { fresh: e ? "1" : null }),
		updates: ({ fresh: e = !1, lang: t = null } = {}) => this.#i("GET", "/market/updates", {
			fresh: e ? "1" : null,
			lang: t
		}),
		plan: (e, t, n = null) => this.#i("GET", "/market/plan", {
			name: e,
			scope: t,
			source: n
		}),
		install: (e, t, { source: n = null, config: r = null } = {}) => this.#r.request("POST", "/market/install", {
			name: e,
			scope: t,
			source: n,
			config: r
		}).then((e) => this.#a(e)),
		update: (e, t) => this.#r.request("POST", "/market/update", {
			name: e,
			scope: t
		}).then((e) => this.#a(e)),
		remove: (e, t) => this.#r.request("POST", "/market/remove", {
			name: e,
			scope: t
		}).then((e) => this.#a(e)),
		request: (e, t = null) => this.#r.request("POST", "/market/request", {
			name: e,
			lang: t
		}),
		screenshotUrl: (e, t = 0, n = "") => `/api/modules/${me}/market/screenshot?${new URLSearchParams({
			name: e,
			i: String(t),
			v: n ?? ""
		})}`,
		addSource: ({ name: e, url: t, path: n }) => this.#r.request("POST", "/market/sources", {
			name: e,
			url: t,
			path: n
		}),
		changeSource: (e, t) => this.#r.request("PUT", `/market/sources/${encodeURIComponent(e)}`, t),
		removeSource: (e) => this.#r.request("DELETE", `/market/sources/${encodeURIComponent(e)}`)
	});
	module(e, t, n, r) {
		return this.#r.request(t, `/m/${encodeURIComponent(e)}${n}`, r);
	}
	async components(e) {
		let t = (await this.catalog()).packages.find((t) => t.name === e);
		if (!t?.hasComponents) return [];
		let n = `${t.name}@${t.version}`;
		if (!this.#t.has(n)) {
			let e = `/api/modules/${me}/components/${encodeURIComponent(t.name)}?v=${encodeURIComponent(t.version)}`;
			this.#t.set(n, import(
				/* @vite-ignore */
				e
).then((e) => (typeof e.styles == "string" && !document.querySelector(`style[data-logic-pack="${t.name}"]`) && document.head.append(Object.assign(document.createElement("style"), {
				textContent: e.styles,
				dataset: { logicPack: t.name }
			})), Array.isArray(e.components) ? e.components : [])).catch((e) => {
				throw this.#t.delete(n), e;
			}));
		}
		return this.#t.get(n);
	}
	async allComponents() {
		let e = await this.catalog(), t = /* @__PURE__ */ new Map();
		for (let n of e.packages.filter((e) => e.hasComponents)) for (let e of await this.components(n.name).catch(() => [])) t.set(e.type, e);
		return t;
	}
}();
// shared/i18n.js
function ge(t, n) {
	if (e.locale) return e.locale.forApp(t).i18n;
	let r = {
		...n.en.strings,
		...n.it?.strings
	}, i = (e, t) => !!e && Object.hasOwn(e, t), a = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => i(t, n) ? String(t[n]) : e), o = new Intl.PluralRules("it");
	return {
		t: (e, t) => {
			let n = i(r, e) ? r[e] : void 0;
			if (n === void 0) return String(e);
			if (typeof n == "string") return a(n, t);
			let s = Number(i(t, "n") ? t.n : 0);
			return a(s === 0 && n.zero ? n.zero : n[o.select(s)] ?? n.other, t);
		},
		lang: "it",
		date: (e, t) => new Intl.DateTimeFormat("it-IT", t).format(e instanceof Date ? e : new Date(e)),
		number: (e, t) => new Intl.NumberFormat("it-IT", t).format(e)
	};
}
// app/i18n.js
var T = ge("logicstudio", {
	en: /* @__PURE__ */ JSON.parse("{\"strings\":{\"@name\":\"Logic Studio IDE\",\"@description\":\"Logic blocks linked together, as in OpenBack: schemas, projects with windows made of UI components, consoles. The engine runs them in lilOS, also with lilOS closed; the Marketplace installs the modules of blocks.\",\"app.name\":\"Logic Studio IDE\",\"tabs.label\":\"Open editors\",\"tabs.home\":\"Home\",\"tabs.map\":\"{name} · Map\",\"left.project\":\"Project\",\"left.blocks\":\"Blocks\",\"left.components\":\"Components\",\"left.resize\":\"Resize the panel\",\"side.collapse\":\"Fold the sidebar\",\"side.expand\":\"Unfold the sidebar\",\"block.obsolete\":\"Obsolete block: it still works, but it is no longer in the list of blocks.\",\"common.save\":\"Save\",\"common.create\":\"Create\",\"common.ok\":\"OK\",\"tb.undo\":\"Undo\",\"tb.redo\":\"Redo\",\"tb.test\":\"Test\",\"tb.stop\":\"Stop\",\"tb.activate\":\"Activate\",\"tb.map\":\"Map\",\"tb.home\":\"Home\",\"empty.text\":\"No open tabs.\",\"tb.options\":\"Project options\",\"tb.fit\":\"Fit\",\"tb.zoomIn\":\"Zoom in\",\"tb.zoomOut\":\"Zoom out\",\"tb.zoomReset\":\"Actual size\",\"tb.align\":\"Align\",\"align.left\":\"Left edges\",\"align.center\":\"Centres (horizontally)\",\"align.right\":\"Right edges\",\"align.spreadX\":\"Spread horizontally\",\"align.top\":\"Top edges\",\"align.middle\":\"Middles (vertically)\",\"align.bottom\":\"Bottom edges\",\"align.spreadY\":\"Spread vertically\",\"status.engine\":\"Logic Studio Engine · {n} modules\",\"status.noEngine\":\"The engine does not answer\",\"status.project\":\"Project {name}\",\"status.single\":\"A schema alone\",\"status.schema\":\"Blocks {blocks} / {maxBlocks} · links {links} / {maxLinks} · {zoom}%\",\"status.map\":\"{schemas} schemas · {windows} windows · {links} links between schemas\",\"open.uiAlone\":\"This window is not in a project\",\"open.uiAloneText\":\"A window (.lsui) opens with its project: no .lsproj was found in its folder or above.\",\"open.failed\":\"It could not be opened\",\"open.pick\":\"Open a project or a schema\",\"new.title\":\"New project\",\"new.text\":\"The project is a folder in «{folder}», with the folders schemi, ui and risorse.\",\"new.folder\":\"Logic Studio\",\"new.name\":\"Name\",\"new.default\":\"My project\",\"new.create\":\"Create\",\"close.unsaved\":\"«{name}» has changes not saved\",\"close.unsavedText\":\"If you do not save them, they are lost.\",\"close.discard\":\"Do not save\",\"close.project\":\"The project «{name}» has changes not saved\",\"close.saveAll\":\"Save all\",\"save.failed\":\"Saving failed\",\"ws.gone\":\"The file is not there any more\",\"ws.notLogic\":\"It is not a project (.lsproj) or a schema (.lsch) of Logic Studio\",\"ws.noName\":\"The project needs a name\",\"ws.missingFile\":\"The file {path} is missing\",\"ws.nameTaken\":\"The project already has an element called «{name}»\",\"ws.newFolder\":\"New folder\",\"explorer.none\":\"Open or create a project from Home.\",\"group.schemas\":\"Schemas\",\"group.windows\":\"Windows\",\"group.resources\":\"Resources\",\"explorer.new.schemas\":\"New schema\",\"explorer.new.windows\":\"New window\",\"explorer.new.resources\":\"Add a resource\",\"explorer.newFolder\":\"New folder\",\"explorer.open\":\"Open\",\"explorer.rename\":\"Rename\",\"explorer.remove\":\"Remove\",\"explorer.makeMain\":\"Make it the main window\",\"explorer.main\":\"Main window: opens from the apps menu\",\"explorer.unsaved\":\"Not saved\",\"explorer.name\":\"Name\",\"explorer.badName\":\"A name without / \\\\ : * ? \\\" < > |\",\"explorer.failed\":\"It could not be done\",\"explorer.removeItem\":\"Remove «{name}»?\",\"explorer.removeItemText\":\"It goes to the trash. Its links in the project are removed.\",\"explorer.removeFolder\":\"Remove the folder «{name}»?\",\"explorer.removeFolderText\":\"It goes to the trash with everything inside.\",\"entry.none\":\"Opens only from other windows of the app\",\"entry.file\":\"Opens a type of file\",\"entry.action\":\"Item in the menu of files\",\"entry.call\":\"Called by other apps\",\"entry.login\":\"When the user signs in\",\"entry.main\":\"Apps menu (main window)\",\"entry.extPlaceholder\":\"Extensions: csv, txt\",\"entry.label\":\"Label\",\"cat.blocks.value\":\"Values\",\"cat.blocks.constMath\":\"Math constants\",\"cat.blocks.constPhysics\":\"Physical constants\",\"cat.blocks.constAstro\":\"Astronomical constants\",\"cat.blocks.logic\":\"Logic\",\"cat.blocks.math\":\"Math\",\"cat.blocks.text\":\"Text\",\"cat.blocks.object\":\"Objects\",\"cat.blocks.list\":\"Lists\",\"cat.blocks.matrix\":\"Matrices\",\"cat.blocks.units\":\"Unit conversions\",\"cat.blocks.signal\":\"Signals\",\"cat.blocks.control\":\"Automatic control\",\"cat.blocks.geometry\":\"Geometry\",\"cat.blocks.trig\":\"Trigonometry\",\"cat.blocks.functions\":\"Functions\",\"cat.blocks.integrals\":\"Integrals\",\"cat.blocks.analysis\":\"Numerical analysis\",\"cat.blocks.hardware\":\"Hardware\",\"cat.blocks.time\":\"Time\",\"cat.blocks.console\":\"Console\",\"cat.blocks.schema\":\"Schema ports\",\"cat.blocks.ui\":\"UI components\",\"cat.blocks.lilos\":\"lilOS\",\"cat.blocks.net\":\"Network\",\"cat.blocks.db\":\"Databases\",\"cat.blocks.exception\":\"Exceptions\",\"cat.blocks.other\":\"Other\",\"cat.components.text\":\"Text\",\"cat.components.values\":\"Text and values\",\"cat.components.commands\":\"Commands\",\"cat.components.containers\":\"Containers\",\"cat.components.charts\":\"Charts\",\"cat.components.other\":\"Other\",\"cat.blocks.draw\":\"Drawing\",\"cat.components.draw\":\"Drawing\",\"menu.editText\":\"Write the text\",\"inspector.drawingHint\":\"A drawing on the schema: it has no ports and the program does not run it. Drag its corner to resize it; double click on it to write its text.\",\"field.themeColor\":\"theme colour\",\"field.pickColor\":\"Choose a colour\",\"palette.search\":\"Search…\",\"palette.empty\":\"No module installed\",\"palette.noMatch\":\"Nothing found\",\"palette.noEngine\":\"The engine of Logic Studio does not answer\",\"palette.collapse\":\"Collapse\",\"palette.expand\":\"Expand\",\"palette.collapseAll\":\"Collapse all\",\"palette.expandAll\":\"Expand all\",\"palette.collapseSubs\":\"Collapse the groups of this category\",\"palette.expandSubs\":\"Expand the groups of this category\",\"palette.otherSub\":\"Others\",\"port.error\":\"Exception\",\"block.missing\":\"The module is missing\",\"block.missingText\":\"This block ({type}) comes from a module that is not installed. Install it from the Marketplace, or remove the block.\",\"limit.blocks\":\"At most {n} blocks per schema\",\"menu.duplicate\":\"Duplicate\",\"menu.mirror\":\"Mirror\",\"menu.label\":\"Label…\",\"menu.labelText\":\"A name for this block, shown on it instead of its kind.\",\"menu.openWindow\":\"Open its window\",\"menu.removeBlock\":\"Remove the block\",\"menu.removeBlocks\":{\"one\":\"Remove the block\",\"other\":\"Remove {n} blocks\"},\"menu.removeLink\":\"Remove the link\",\"menu.addHere\":\"Add a block here\",\"menu.selectAll\":\"Select all\",\"inspector.title\":\"Properties\",\"inspector.nothing\":\"Nothing selected\",\"inspector.many\":{\"one\":\"1 block selected\",\"other\":\"{n} blocks selected\"},\"inspector.links\":{\"one\":\"1 link selected\",\"other\":\"{n} links selected\"},\"inspector.schema\":\"Schema\",\"inspector.name\":\"Name\",\"inspector.blocks\":\"Blocks\",\"inspector.schemaPorts\":\"Schema ports\",\"inspector.noSchemaPorts\":\"No ports: add a Parameter (schema input) or Return (schema output) block to link this schema to the others of the project.\",\"inspector.schemaHint\":\"Schemas of a project are linked only through their schema ports, in the map.\",\"inspector.label\":\"Label\",\"inspector.settings\":\"Settings\",\"inspector.ports\":\"Ports\",\"inspector.block\":\"Block\",\"inspector.inputs\":\"Inputs\",\"inspector.outputs\":\"Outputs\",\"inspector.addInput\":\"Add input\",\"inspector.addOutput\":\"Add output\",\"inspector.addedCount\":\"Added: {n} of {max}\",\"inspector.basePort\":\"Base port: it cannot be removed\",\"inspector.ofComponent\":\"of the component\",\"inspector.up\":\"Move up\",\"inspector.down\":\"Move down\",\"inspector.removePort\":\"Remove\",\"inspector.portSettings\":\"Settings of this port\",\"inspector.portSettingsClose\":\"Close the settings of this port\",\"inspector.hidePort\":\"Hide on the drawing\",\"inspector.showPort\":\"Show on the drawing\",\"inspector.linkedPort\":\"Linked: it cannot be hidden\",\"inspector.starts\":\"starts it\",\"inspector.startValue\":\"at start\",\"inspector.removeQ\":\"Remove the port «{name}»?\",\"inspector.removeLinks\":{\"one\":\"It has 1 link, which is removed too. Ctrl+Z puts them back.\",\"other\":\"It has {n} links, which are removed too. Ctrl+Z puts them back.\"},\"inspector.componentRemoveLinks\":{\"one\":\"It has 1 link in the schemas, which is removed too.\",\"other\":\"It has {n} links in the schemas, which are removed too.\"},\"inspector.componentPortsHint\":\"The added ports belong to the component in its window: every object of it in the schemas has them.\",\"inspector.aloneHint\":\"In a project, this port can be linked to other schemas in the map.\",\"inspector.projectLinks\":\"Links in the project\",\"inspector.noProjectLinks\":\"Not linked yet: link it in the map.\",\"inspector.unlink\":\"Unlink\",\"inspector.linkSetting\":\"Link: it becomes an input of the block\",\"inspector.unlinkSetting\":\"Unlink: a fixed setting again\",\"inspector.notLinkable\":\"This setting cannot be linked (a password, code, a console, a setting read only at the start, or the block does not allow it)\",\"inspector.settingLinked\":\"The value written here is the one at the start: while the program runs, the input «{name}» changes it\",\"inspector.settingInput\":\"The block's input «{name}» sets it while the program runs\",\"inspector.unlinkSettingQ\":\"Unlink «{name}»?\",\"inspector.unlinkShort\":\"Unlink\",\"inspector.secretSaved\":\"Saved, encrypted: type to change it\",\"inspector.secretEmpty\":\"Not set\",\"inspector.secretClear\":\"Clear\",\"inspector.secretFailed\":\"The password was not saved: {message}\",\"inspector.errEmpty\":\"Write a name: it cannot be empty\",\"inspector.errNumber\":\"Not a number: not saved\",\"inspector.errMin\":\"At least {min}: not saved\",\"inspector.errMax\":\"At most {max}: not saved\",\"inspector.errPortTaken\":\"There is already a port «{name}» in this schema\",\"inspector.inMap\":\"In the map\",\"inspector.component\":\"UI component\",\"inspector.componentAlone\":\"A schema alone has no windows.\",\"inspector.window\":\"Window\",\"inspector.componentName\":\"Component\",\"type.number\":\"number\",\"opt.type.number\":\"number\",\"type.bool\":\"Boolean\",\"opt.type.bool\":\"Boolean\",\"type.text\":\"text\",\"opt.type.text\":\"text\",\"type.object\":\"object\",\"opt.type.object\":\"object\",\"type.list\":\"list\",\"opt.type.list\":\"list\",\"type.matrix\":\"matrix\",\"opt.type.matrix\":\"matrix\",\"type.any\":\"any\",\"opt.type.any\":\"any\",\"type.pulse\":\"pulse\",\"opt.type.pulse\":\"pulse\",\"opt.op.eq\":\"a = b\",\"opt.op.ne\":\"a ≠ b\",\"opt.op.gt\":\"a > b\",\"opt.op.ge\":\"a ≥ b\",\"opt.op.lt\":\"a < b\",\"opt.op.le\":\"a ≤ b\",\"opt.op.min\":\"minimum\",\"opt.op.max\":\"maximum\",\"opt.op.avg\":\"average\",\"opt.op.abs\":\"absolute value\",\"opt.op.round\":\"round\",\"opt.op.floor\":\"round down\",\"opt.op.ceil\":\"round up\",\"opt.op.sqrt\":\"square root\",\"opt.op.neg\":\"change sign\",\"opt.op.sin\":\"sine\",\"opt.op.cos\":\"cosine\",\"opt.op.log\":\"natural log\",\"opt.op.exp\":\"exponential\",\"opt.op.upper\":\"UPPER CASE\",\"opt.op.lower\":\"lower case\",\"opt.op.trim\":\"trim spaces\",\"opt.op.length\":\"length\",\"opt.op.contains\":\"contains\",\"opt.op.replace\":\"replace\",\"opt.op.sum\":\"sum\",\"opt.level.normal\":\"normal\",\"opt.level.info\":\"information\",\"opt.level.warning\":\"warning\",\"opt.level.error\":\"error\",\"opt.format.text\":\"text\",\"opt.format.json\":\"readable JSON\",\"opt.kind.number\":\"number\",\"opt.kind.text\":\"text\",\"opt.kind.bool\":\"Boolean\",\"opt.kind.json\":\"JSON\",\"opt.kind.key\":\"a key\",\"opt.to.number\":\"number\",\"opt.to.text\":\"text\",\"opt.to.bool\":\"Boolean\",\"opt.to.json\":\"JSON text\",\"opt.to.parse\":\"from JSON text\",\"opt.order.asc\":\"ascending\",\"opt.order.desc\":\"descending\",\"opt.where.append\":\"at the end\",\"opt.where.prepend\":\"at the start\",\"kind.text\":\"text\",\"kind.number\":\"number\",\"kind.bool\":\"Boolean\",\"kind.key\":\"a key\",\"kind.test\":\"Test\",\"kind.active\":\"Active\",\"state.starting\":\"Starting\",\"state.running\":\"Running\",\"state.stopped\":\"Stopped\",\"state.failed\":\"Stopped by an error\",\"state.waiting\":\"Waiting for a module\",\"console.main\":\"Main\",\"console.mainHint\":\"The main console: it is always there and gets the exceptions no block handles\",\"console.asking\":\"Waiting for an answer\",\"console.add\":\"New console\",\"console.idle\":\"Test the project to see its consoles here.\",\"dock.detach\":\"Detach into a window\",\"dock.redock\":\"Dock again\",\"dock.redockHint\":\"Put this tab back in its sidebar\",\"dock.close\":\"Close tab\",\"dock.closeOthers\":\"Close the other tabs of this sidebar\",\"dock.toLeft\":\"Move to the left sidebar\",\"dock.toRight\":\"Move to the right sidebar\",\"dock.before\":\"Move before\",\"dock.after\":\"Move after\",\"dock.closedTabs\":\"Closed tabs\",\"dock.closed\":\"closed\",\"dock.news\":\"news\",\"dock.tabs\":\"Tabs\",\"dock.side.left\":\"Left sidebar\",\"dock.side.right\":\"Right sidebar\",\"dock.side.bottom\":\"Bottom sidebar\",\"dock.side.window\":\"In a window\",\"dock.reset\":\"Restore the default layout\",\"dock.refuseVertical\":\"Vertical tabs only\",\"dock.refuseHorizontal\":\"Horizontal tabs only\",\"dock.newWindow\":\"in a new window\",\"dock.deleteKey\":\"Delete\",\"console.remove\":\"Remove the console\",\"settings.panels.layout\":\"Layout of the tabs\",\"settings.panels.resetHint\":\"Every tab open again, each one in its sidebar of default (Blocks in its window), with the default widths.\",\"settings.panels.resetButton\":\"Restore\",\"console.hint\":\"Enter sends · Esc cancels\",\"problems.title\":\"Problems\",\"problems.none\":\"No problems\",\"problems.missingBlock\":\"The block {block} ({type}) comes from a module that is not installed\",\"problems.noWindow\":\"The block {block} stands for a component of the window «{window}», which is not there\",\"problems.noComponent\":\"The block {block} stands for the component «{component}», which is not there\",\"problems.noPortName\":\"A schema port has no name\",\"problems.noMain\":\"The project has windows but no main window\",\"run.testing\":\"Testing {time}\",\"run.saveFirst\":\"Save before activating?\",\"run.saveFirstText\":\"An active program runs the saved project.\",\"run.alreadyActive\":\"«{name}» is already active\",\"run.alreadyActiveText\":\"The active program stops and starts again with the project as it is now.\",\"run.replace\":\"Replace\",\"run.activated\":\"«{name}» is active\",\"run.activatedText\":\"It runs in lilOS also with this window and lilOS closed, until you stop it from Home.\",\"cat.blocks.program\":\"Program\",\"tb.args\":\"Arguments\",\"args.title\":\"Arguments of the tests\",\"args.text\":\"As if the program were run with lilos logic run FILE followed by these. Spaces separate them; put one with spaces between quotes.\",\"args.label\":\"Arguments\",\"args.placeholder\":\"e.g. report.csv --verbose --port=8080 -o \\\"My file.txt\\\"\",\"args.save\":\"Keep\",\"run.closed\":\"Closed by the program with the value {value}\",\"home.intro\":\"Logic blocks linked together: data go along the links and each block does something with them. A project groups schemas and windows; the engine runs it in lilOS.\",\"home.new\":\"New project\",\"home.open\":\"Open…\",\"home.recent\":\"Recent\",\"home.noRecent\":\"No project opened yet\",\"home.programs\":\"My programs\",\"home.noPrograms\":\"Nothing running: test a project, or activate it\",\"home.noEngine\":\"The engine of Logic Studio (module logicstudio-engine) is not installed or does not answer.\",\"home.appstore\":\"Open the AppStore\",\"home.colName\":\"Program\",\"home.colKind\":\"Kind\",\"home.colState\":\"State\",\"home.colSince\":\"Since\",\"home.openProject\":\"Open the project\",\"home.stop\":\"Stop\",\"home.forget\":\"Remove\",\"home.stopQ\":\"Stop «{name}»?\",\"home.stopText\":\"It does not start again with lilOS until you activate it again.\",\"home.usage\":\"What I use\",\"usage.active\":\"Active programs\",\"usage.tests\":\"Tests\",\"usage.net\":\"Network requests this minute\",\"usage.log\":\"Log\",\"usage.cpuMem\":\"At most {cpu}% of the CPU and {mem} MB of memory for all my programs.\",\"map.objectsIn\":\"{n} components · objects in {list}\",\"map.noObjects\":\"{n} components · no object in the schemas\",\"map.project\":\"Project\",\"map.main\":\"Main window\",\"map.links\":\"Links between schemas\",\"map.noLinks\":\"No links yet\",\"map.hint\":\"Drag from an output of a schema to an input of another to link them. Windows are reached through the objects of their components in the schemas.\",\"options.title\":\"Project options\",\"options.general\":\"General\",\"options.windows\":\"Windows\",\"options.consoles\":\"Consoles\",\"options.app\":\"The app and its windows\",\"options.name\":\"Name\",\"options.version\":\"Version\",\"options.versionHint\":\"Three numbers: 1.0.0\",\"options.description\":\"Description\",\"options.windowsHint\":\"lilOS opens the windows of the project. The main window is required: it opens from the apps menu.\",\"options.noWindows\":\"The project has no windows yet.\",\"options.main\":\"Main window\",\"options.mainHint\":\"It can be changed, never removed.\",\"options.window\":\"Window\",\"options.opensFrom\":\"Opens from\",\"options.unlinkedHint\":\"A window with no entry point opens only from another window of the app (a button with «Open a window»).\",\"options.consoleList\":\"Consoles of the project\",\"options.consoleName\":\"Name\",\"options.color\":\"Color\",\"options.keep\":\"Lines kept\",\"options.mainConsole\":\"fixed: renamed, never removed\",\"options.remove\":\"Remove\",\"options.removeHint\":\"Removing a console, its blocks write to the main one.\",\"options.newConsole\":\"Console {n}\",\"options.removeConsoleQ\":\"Remove the console «{name}»?\",\"options.outside\":\"Outside the IDE\",\"outside.all\":\"Show them all\",\"outside.all.hint\":\"each console opens in a window when the project starts\",\"outside.onInput\":\"Only when they ask for something\",\"outside.onInput.hint\":\"a console opens when an Input (readline) block waits\",\"outside.hidden\":\"Do not show them\",\"outside.hidden.hint\":\"nothing on screen: lines go to the log as «Copy to the log» says, questions get their default value\",\"outside.main\":\"All in the main console\",\"outside.main.hint\":\"one window, each line with the name of its console\",\"options.details\":\"Details\",\"options.closeAfter\":\"Close the console after the answer\",\"options.notify\":\"A notification when a console asks for something and the project has no windows open\",\"options.copyToLog\":\"Copy to the log of the project\",\"log.none\":\"nothing\",\"log.warnings\":\"warnings and errors\",\"log.all\":\"every line\",\"options.mainOpens\":\"With «All in the main console», the main one opens\",\"mainOpens.start\":\"when the project starts\",\"mainOpens.onInput\":\"when it asks for something\",\"options.consoleQuota\":\"Lines kept in memory count in your memory quota; lines copied to the log count in your log quota.\",\"options.appHint\":\"What the windows of the project share while it runs: also in the app made from it.\",\"options.keepValues\":\"A window opened again shows the last values at once\",\"options.keepValuesHint\":\"The engine keeps the last value sent to each component.\",\"options.syncCopies\":\"Copies of the same window stay in step\",\"options.syncCopiesHint\":\"The same window open on two devices shows the same values; a change on one shows on the other.\",\"options.commandsHint\":\"Buttons, switches and sliders send something only when someone uses them in an open window: nothing is pressed again when a window opens.\",\"status.window\":\"{n} components / {max} · {w} × {h}\",\"window.design\":\"Design\",\"window.preview\":\"Preview\",\"window.previewOf\":\"Preview\",\"window.window\":\"Window\",\"window.title\":\"Title\",\"window.width\":\"Width (px)\",\"window.height\":\"Height (px)\",\"window.resizable\":\"The user can resize it\",\"window.resize\":\"Drag to resize the window\",\"window.resizeHint\":\"Or drag the right edge, the bottom edge or the corner of the window. The size is that of its content, without the title bar.\",\"window.opening\":\"When it opens\",\"window.state\":\"State\",\"window.state.normal\":\"Normal\",\"window.state.maximized\":\"Maximized\",\"window.modal\":\"Dialog\",\"window.modalHint\":\"While it is open, the other windows of the app opened before it cannot be used: a click on them brings this one forward.\",\"window.onTop\":\"Always on top\",\"window.flag.modal\":\"Dialog\",\"window.flag.onTop\":\"On top\",\"window.opens\":\"Opens from\",\"window.hint\":\"Add components from the palette on the left: a click puts it into the container selected, dragging puts it where the blue line shows.\",\"window.missing\":\"This component ({type}) comes from a module that is not installed.\",\"window.portsHint\":\"← what a schema sets, → what the user does. The schemas reach the component through its object.\",\"window.object\":\"Objects in the schemas\",\"window.openObject\":\"Open it in the schema\",\"window.noObject\":\"No schema has its object yet: without it the component shows and does nothing.\",\"window.testObject\":\"A test window: the object of its components goes in the test version of a schema (open the test, then «Open the test version»), never in the project's schema.\",\"window.inSchema\":\"In the schema\",\"window.makeObject\":\"Make its object\",\"window.inOtherSchema\":\"Also in the schema\",\"window.makeObjectToo\":\"Put it in this schema too\",\"window.askTitle\":\"Where does the logic block of «{name}» go?\",\"window.askText\":\"Every UI component has its object in a schema: the other blocks of that schema link to it. You can also make it later in Properties.\",\"window.newSchema\":\"New schema…\",\"window.later\":\"Later\",\"window.remove\":\"Remove the component\",\"window.removeQ\":\"Remove the component?\",\"window.removeLinked\":\"Its objects in the schemas go too, and they are linked to other blocks: {list}. Those links will be removed.\",\"window.linkedOne\":\"«{schema}» (1 link)\",\"window.linkedMany\":\"«{schema}» ({n} links)\",\"limit.components\":\"At most {n} components per window\",\"action.none\":\"Nothing\",\"action.open\":\"Open a window\",\"action.close\":\"Close this window\",\"action.hint\":\"It also sends «pressed» to its object in the schema.\",\"opt.size.small\":\"small\",\"opt.size.normal\":\"normal\",\"opt.size.title\":\"title\",\"opt.align.start\":\"start\",\"opt.align.center\":\"center\",\"opt.align.end\":\"end\",\"opt.align.stretch\":\"stretch\",\"opt.variant.primary\":\"primary\",\"opt.variant.normal\":\"normal\",\"opt.variant.danger\":\"danger\",\"opt.color.green\":\"green\",\"opt.color.red\":\"red\",\"opt.color.yellow\":\"yellow\",\"opt.color.blue\":\"blue\",\"opt.fit.contain\":\"whole image\",\"opt.fit.cover\":\"fill the space\",\"opt.kind.date\":\"date\",\"opt.kind.time\":\"time\",\"opt.kind.datetime-local\":\"date and time\",\"opt.kind.file\":\"a file\",\"opt.kind.folder\":\"a folder\",\"opt.kind.line\":\"line\",\"opt.kind.space\":\"space\",\"home.openWindow\":\"Open its window\",\"tb.createApp\":\"Make app…\",\"app.title\":\"Make an app from «{name}»\",\"app.text\":\"The app has the windows of the project and uses the engine of this lilOS. For now it is not installed: it runs from its folder, only for you, while its windows are open.\",\"app.where\":\"The package goes into {folder}<id>: open its .lsapp file to run it again.\",\"app.folder\":\"Apps made\",\"app.id\":\"Id\",\"app.badId\":\"Lower-case letters, digits and -, starting with a letter\",\"app.version\":\"Version\",\"app.description\":\"Description\",\"app.icon\":\"Icon\",\"app.color\":\"Color\",\"app.color.green\":\"green\",\"app.color.blue\":\"blue\",\"app.color.violet\":\"violet\",\"app.color.teal\":\"teal\",\"app.color.orange\":\"orange\",\"app.color.red\":\"red\",\"app.create\":\"Make\",\"app.createRun\":\"Make and run\",\"app.done\":\"«{name}» is ready\",\"app.doneText\":\"The package is in {path}. Open its .lsapp file to run it.\",\"app.failed\":\"The app could not be made\",\"app.appName\":\"Name of the app\",\"kind.app\":\"App (not installed)\",\"kind.cli\":\"Command line\",\"kind.suite\":\"Tests\",\"tb.docs\":\"Documentation\",\"menu.docs\":\"Documentation\",\"menu.docsSchema\":\"Documentation of the schema editor\",\"menu.docsWindow\":\"Documentation of the window editor\",\"menu.openObject\":\"Show its object in the schema\",\"palette.add\":\"Add\",\"docs.title\":\"Logic Studio documentation\",\"docs.back\":\"Back (Alt+←)\",\"docs.forward\":\"Forward (Alt+→)\",\"docs.home\":\"Start page\",\"docs.search\":\"Search the documentation\",\"docs.contents\":\"Contents\",\"docs.loading\":\"Loading…\",\"docs.failed\":\"The page could not be read: {error}\",\"docs.missingTitle\":\"Page not found\",\"docs.missingType\":\"«{name}» ({type}) has no documentation page yet.\",\"docs.missing\":\"There is no page at «{address}».\",\"docs.packIndex\":\"Go to the module's page\",\"docs.ide\":\"Guide to the IDE\",\"docs.overview\":\"Overview\",\"docs.noResults\":\"Nothing found.\",\"group.run\":\"Run\",\"group.name\":\"Group\",\"group.blocks\":\"{n} blocks\",\"group.thread\":\"Thread\",\"group.collapse\":\"Collapse\",\"group.expand\":\"Expand\",\"group.runOff\":\"Nothing is linked to Run: the blocks of the group do not start\",\"group.runOn\":\"Run is linked ({n}): at every pulse the group starts again, from its blocks that go by themselves (such as Value)\",\"group.runInside\":\"Inside the group, Run sends its pulse to {n} ports\",\"group.make\":\"Group\",\"group.addTo\":\"Add to group\",\"group.takeOut\":\"Take out of the group\",\"group.rename\":\"Rename group\",\"group.threadToggle\":\"Run in a thread of its own\",\"group.ungroup\":\"Ungroup\",\"group.remove\":\"Remove the group and its blocks\",\"group.manySel\":\"{blocks} blocks and {groups} groups selected\",\"group.collapsedField\":\"Collapsed into one block\",\"group.threadField\":\"Run in a thread of its own\",\"group.threadHint\":\"The blocks of the group run apart from the rest of the program: a slow block does not slow down the others. Each thread has half of your memory quota.\",\"group.threadNo\":\"Schema inputs and outputs and UI objects cannot be in a group with a thread of its own: the engine refuses the schema.\",\"group.exposed\":\"Exposed ports\",\"group.noExposed\":\"No port exposed: nothing outside the group reaches its blocks.\",\"group.exposeHint\":\"To expose a port, link it from outside the group, or use the button beside its eye in the properties of the block.\",\"group.expose\":\"Expose outside the group\",\"group.unexpose\":\"Do not expose\",\"group.unexposeQ\":\"Stop exposing «{name}»?\",\"group.inGroup\":\"In the group «{name}»\",\"group.show\":\"Show the group\",\"settings.loading\":\"Reading…\",\"settings.noEngine\":\"The engine of Logic Studio (module logicstudio-engine) is not installed or does not answer.\",\"settings.mine.label\":\"My use\",\"settings.mine.usage\":\"What my programs use\",\"settings.mine.programs\":\"My programs\",\"settings.admin.title\":\"Administration\",\"settings.admin.where\":\"Limits, quotas, everybody's programs and hardware\",\"settings.admin.whereHint\":\"What administrators decide for every user of Logic Studio is in Control Panel → Logic Studio.\",\"settings.admin.open\":\"Open Control Panel\",\"settings.active\":\"Active programs\",\"settings.activeHint\":\"They run also with lilOS closed.\",\"settings.tests\":\"Tests running\",\"settings.testsHint\":\"A test stops by itself after {min} minutes.\",\"settings.net\":\"Network requests this minute\",\"settings.log\":\"Log\",\"settings.cpuMem\":\"CPU and memory\",\"settings.cpuMemValue\":\"at most {cpu}% · {mem} MB\",\"settings.noPrograms\":\"No programs\",\"settings.program\":\"Program\",\"settings.kind\":\"Kind\",\"settings.state\":\"State\",\"settings.since\":\"Since\",\"settings.kind.test\":\"Test\",\"settings.kind.active\":\"Active\",\"settings.state.starting\":\"Starting\",\"settings.state.running\":\"Running\",\"settings.state.stopped\":\"Stopped\",\"settings.state.failed\":\"Stopped by an error\",\"settings.state.waiting\":\"Waiting for a module\",\"settings.stop\":\"Stop\",\"settings.stopConfirm\":\"Stop it\",\"settings.forget\":\"Remove\",\"settings.packages.label\":\"Modules\",\"settings.packages.title\":\"Modules of blocks and components\",\"settings.packages.counts\":\"{blocks} blocks · {components} components\",\"settings.packages.more\":\"More modules\",\"settings.packages.moreHint\":\"New blocks and components come with Logic Studio modules: install them from the Marketplace.\",\"settings.kind.app\":\"App (not installed)\",\"settings.kind.cli\":\"Command line\",\"settings.kind.suite\":\"Tests\",\"settings.title\":\"Logic Studio settings\",\"settings.mine.description\":\"What your programs use of your quota, and your programs.\",\"settings.packages.description\":\"The modules of blocks and components you see: yours and those installed for everybody.\",\"home.settings\":\"Settings\",\"pw.foot\":\"Click: add · Drag into the editor · F1: help\",\"pw.searchIn\":\"Search in {group}…\",\"pw.searchAllBlocks\":\"Search all blocks…\",\"pw.searchAllComponents\":\"Search all components…\",\"pw.scopeGroup\":\"Searches only in {group}\",\"pw.scopeAll\":\"Searches everywhere\",\"pw.groups\":\"Groups\",\"pw.count\":\"{groups} groups · {items}\",\"pw.open\":\"Open ›\",\"pw.noMatch\":\"Nothing matches «{q}»\",\"pw.noMatchIn\":\"Nothing matches «{q}» in {group}\",\"pw.alsoElsewhere\":\"Also in other groups: {n}\",\"pw.searchEverywhere\":\"Search everywhere\",\"settings.palette.label\":\"Blocks and components\",\"settings.palette.description\":\"Where you pick the blocks of schemas and the components of windows, and how you see them.\",\"settings.palette.where\":\"Where they are\",\"settings.palette.show\":\"Show blocks and components\",\"settings.palette.panel\":\"In a sidebar, as a list\",\"settings.palette.window\":\"In a window, as icons\",\"settings.palette.panelHint\":\"A list by category, a tab of the sidebars: drag it where you like.\",\"settings.palette.windowHint\":\"Groups and icons in a window of their own: the Blocks tab detached. «Dock again» in the window puts it back in its sidebar. Ctrl+B opens and closes it.\",\"settings.palette.windowTitle\":\"The window\",\"settings.palette.iconSize\":\"Icon size\",\"settings.palette.size.s\":\"Small\",\"settings.palette.size.m\":\"Medium\",\"settings.palette.size.l\":\"Large\",\"settings.palette.names\":\"Name under the icon\",\"settings.palette.namesHint\":\"Many blocks share an icon: without the name they look alike\",\"settings.palette.onTop\":\"Always on top\",\"settings.palette.onTopHint\":\"The window does not go behind the editor\",\"settings.palette.autoOpen\":\"Open by itself\",\"settings.palette.autoOpenHint\":\"When you open a schema or a window of the project\",\"settings.panels.label\":\"Panels\",\"settings.panels.description\":\"When the sidebars open by themselves, and the layout of their tabs.\",\"settings.panels.title\":\"Sidebars that open by themselves\",\"settings.panels.auto\":\"Open the sidebars when needed\",\"settings.panels.autoHint\":\"Properties and the consoles start folded: a folded sidebar opens when you select a block, a link, a component or an element of the map (Properties) or when a line arrives (a console). Questions and problems always open it; a closed tab stays closed, except a console asking a question. Off, the sidebars stay as you leave them.\",\"settings.schemas.label\":\"Schemas\",\"settings.schemas.description\":\"How the schemas show values, links and the colours of the types.\",\"settings.schemas.values\":\"Values during a test\",\"settings.schemas.portValues\":\"Values on the ports\",\"settings.schemas.portValuesHint\":\"The last value that reached an input, next to its name.\",\"settings.schemas.linkValues\":\"Values on the links\",\"settings.schemas.linkValuesHint\":\"A label halfway along each link with the last value that passed. With values on the ports or on the links, the pointer over a link shows its value too.\",\"settings.schemas.hidden\":\"Values hidden\",\"settings.schemas.hiddenHint\":\"With both off, the values are not shown anywhere, not even with the pointer over a link: the engine does not even send them, so the test does less work.\",\"settings.schemas.links\":\"Links\",\"settings.schemas.arrows\":\"Direction of the links\",\"settings.schemas.arrowsHint\":\"Small arrows show which way the value goes: 20 px from the blocks in view, 50 px from the edge of the view on the side of a block out of view.\",\"settings.schemas.flow\":\"Animated links\",\"settings.schemas.flowHint\":\"During a test, the dashes of the links a value has gone through run in the direction of the value. Off: the dashes stand still.\",\"settings.schemas.colors\":\"Colours of the types\",\"settings.schemas.type.number\":\"Number\",\"settings.schemas.type.bool\":\"Boolean\",\"settings.schemas.type.text\":\"Text\",\"settings.schemas.type.object\":\"Object\",\"settings.schemas.type.list\":\"List\",\"settings.schemas.type.matrix\":\"Matrix\",\"settings.schemas.type.any\":\"Any\",\"settings.schemas.type.pulse\":\"Pulse\",\"settings.schemas.type.error\":\"Error\",\"settings.schemas.reset\":\"Default colours\",\"settings.schemas.resetHint\":\"The colours of all the types go back to the starting ones.\",\"settings.schemas.resetButton\":\"Reset the colours\",\"settings.palette.openNow\":\"The window of blocks\",\"settings.palette.openButton\":\"Open\",\"cmd.save\":\"Save all\",\"cmd.test\":\"Test or stop\",\"cmd.docs\":\"Documentation\",\"cmd.palette\":\"Show or hide Blocks\",\"bar.file\":\"File\",\"bar.home\":\"Home\",\"bar.undo\":\"Undo\",\"bar.run\":\"Run\",\"bar.view\":\"View\",\"bar.help\":\"Help\",\"bar.new\":\"New\",\"bar.open\":\"Open\",\"bar.save\":\"Save\",\"bar.tab\":\"Tab\",\"bar.newProject\":\"New project…\",\"bar.openProject\":\"Open project…\",\"bar.recent\":\"Open recent\",\"bar.saveAll\":\"Save all\",\"bar.closeTab\":\"Close tab\",\"bar.test\":\"Test\",\"bar.service\":\"Service\",\"bar.zoom\":\"Zoom\",\"bar.leftPanel\":\"Left sidebar\",\"bar.rightPanel\":\"Right sidebar\",\"bar.consoles\":\"Bottom sidebar\",\"bar.panels\":\"Panels\",\"bar.links\":\"Links\",\"bar.portValues\":\"Values on the ports\",\"bar.linkValues\":\"Values on the links\",\"bar.linkArrows\":\"Direction\",\"bar.linkFlow\":\"Animation\",\"bar.goTo\":\"Go to\",\"bar.guide.schema\":\"Guide to schemas\",\"bar.guide.window\":\"Guide to windows\",\"bar.guide.map\":\"Guide to projects\",\"bar.guideIde\":\"Logic Studio guide\",\"bar.shortcuts\":\"Keyboard shortcuts\",\"bar.selection\":\"Selection\",\"bar.remove\":\"Delete\",\"bar.blocks\":\"Blocks\",\"bar.addBlock\":\"Add block\",\"bar.components\":\"Components\",\"bar.addComponent\":\"Add component\",\"bar.arrange\":\"Arrange\",\"bar.mode\":\"Mode\",\"bar.project\":\"Project\",\"bar.ctx.block\":\"Block\",\"bar.ctx.link\":\"Link\",\"bar.ctx.component\":\"Component\",\"bar.ctx.element\":\"Element\",\"bar.group\":\"Group\",\"bar.blockDocs\":\"Block documentation\",\"bar.removeBlocks\":\"Delete\",\"bar.groupCollapsed\":\"Collapsed\",\"bar.groupDocs\":\"Group documentation\",\"bar.linkDocs\":\"Link documentation\",\"bar.componentDocs\":\"Component documentation\",\"clip.group\":\"Clipboard\",\"clip.cut\":\"Cut\",\"clip.copy\":\"Copy\",\"clip.paste\":\"Paste\",\"clip.pasteHere\":\"Paste here\",\"cat.blocks.templates\":\"Templates\",\"cat.components.templates\":\"Templates\",\"tpl.group\":\"Templates\",\"tpl.pack\":\"Template\",\"tpl.saveAs\":\"Save as template…\",\"tpl.saveWindow\":\"Save the window as template…\",\"tpl.saveSelection\":\"Save the selection as template…\",\"tpl.saveSelectionShort\":\"Save as template\",\"tpl.saveProject\":\"Save the project as template…\",\"tpl.manager\":\"My templates\",\"tpl.saveTitle\":\"Save as template\",\"tpl.name\":\"Name\",\"tpl.description\":\"Description\",\"tpl.category\":\"Category\",\"tpl.noCategory\":\"— none —\",\"tpl.replaceQ\":\"Replace the template «{name}»?\",\"tpl.replaceText\":\"There is already a template with this name in this category: it is replaced by the new one.\",\"tpl.replace\":\"Replace\",\"tpl.saved\":\"Template «{name}» saved.\",\"tpl.saveFailed\":\"The template could not be saved\",\"tpl.useFailed\":\"The template could not be used\",\"tpl.openFailed\":\"The template could not be opened\",\"tpl.notTemplate\":\"This is not a Logic Studio template (.lstpl)\",\"tpl.gone\":\"The template file is no longer there\",\"tpl.tooBig\":\"The template file is too big\",\"tpl.warn.secrets\":{\"one\":\"The password of 1 block is not saved: it is asked again where the template is used.\",\"other\":\"The passwords of {n} blocks are not saved: they are asked again where the template is used.\"},\"tpl.warn.linkOne\":\"1 link to blocks outside the selection is not saved.\",\"tpl.warn.links\":\"{n} links to blocks outside the selection are not saved.\",\"tpl.warn.objects\":\"The objects of UI components get their window and component chosen again where they do not fit.\",\"tpl.warn.resources\":\"Too big to go into the template (more than 10 MB together), left out: {list}\",\"tpl.warn.opens\":\"Buttons that open another window do nothing where the project has no window with that name.\",\"tpl.note.components\":{\"one\":\"1 object of a UI component needs its component chosen again (Properties).\",\"other\":\"{n} objects of UI components need their component chosen again (Properties).\"},\"tpl.note.consoles\":\"Consoles missing in this project, the main one is used instead: {list}.\",\"tpl.note.missing\":\"Modules not installed (their blocks are dashed): {list}.\",\"tpl.note.actions\":{\"one\":\"1 button opened a window this project does not have: now it does nothing.\",\"other\":\"{n} buttons opened a window this project does not have: now they do nothing.\"},\"tpl.note.noResources\":\"A schema alone has no risorse/ folder: the images of the template were not copied.\",\"tpl.sum.blocks\":{\"one\":\"1 block\",\"other\":\"{n} blocks\"},\"tpl.sum.groups\":{\"one\":\"1 group\",\"other\":\"{n} groups\"},\"tpl.sum.links\":{\"one\":\"1 link\",\"other\":\"{n} links\"},\"tpl.sum.components\":{\"one\":\"1 component\",\"other\":\"{n} components\"},\"tpl.sum.schemas\":{\"one\":\"1 schema\",\"other\":\"{n} schemas\"},\"tpl.sum.windows\":{\"one\":\"1 window\",\"other\":\"{n} windows\"},\"tpl.sum.files\":{\"one\":\"1 file of risorse/\",\"other\":\"{n} files of risorse/\"},\"tpl.addQ\":\"Add the template «{name}» to yours?\",\"tpl.add\":\"Add\",\"tpl.filters\":\"Show\",\"tpl.import\":\"Import…\",\"tpl.showFolder\":\"Open the folder\",\"tpl.all\":\"All\",\"tpl.categories\":\"Categories\",\"tpl.none\":\"No templates yet. Save one with «Save as template…» from a schema, a window or the project.\",\"tpl.kind.test\":\"Test\",\"tpl.kinds.test\":\"Tests\",\"tpl.kind.testScenario\":\"Test scenario\",\"tpl.kinds.testScenario\":\"Test scenarios\",\"tpl.kind.testCases\":\"Table of cases\",\"tpl.kinds.testCases\":\"Tables of cases\",\"tpl.useHint.test\":\"Open a project to make a test from it (New test → Start from).\",\"tpl.useHint.testScenario\":\"Open a test to add the scenario to it.\",\"tpl.useHint.testCases\":\"Open a test to add the table of cases to it.\",\"tplt.category\":\"Test\",\"tplt.startEmpty\":\"An empty test\",\"tplt.builtin\":\"Built in\",\"tplt.fromTemplate\":\"From a template…\",\"tplt.addScenario\":\"Add a scenario from a template\",\"tplt.addCases\":\"Add columns and cases from a template\",\"tplt.noneOfKind\":\"No templates of this kind yet\",\"tplt.askTitle\":\"Use «{name}»\",\"tplt.askText\":\"Choose what each placeholder of the template is in this project.\",\"tplt.rules\":\"Replacements → rules\",\"tplt.rulesHint\":\"In another project the template does this to every block of that type.\",\"tplt.everyBlock\":\"Every block\",\"tplt.becomes\":\"becomes\",\"tplt.keepReal\":\"Stays real\",\"tplt.placeholders\":\"Placeholders\",\"tplt.placeholdersHint\":\"The blocks the steps point to: chosen when the template is used.\",\"tplt.values\":\"Values\",\"tplt.valuesHint\":\"Give a name to a value to choose it when the template is used; without a name it stays as it is.\",\"tplt.valueName\":\"Placeholder\",\"tplt.valueFixed\":\"fixed\",\"tplt.warn.conflicts\":\"Blocks of the same type are replaced in different ways ({list}): the rule takes the first one.\",\"tplt.warn.leftOut\":\"The blocks added in the test versions, the model schemas and the links between schemas do not go into the template.\",\"tplt.warn.probes\":\"Some steps check a probe: in the project where you use the template, add a probe with the same name.\",\"tplt.sum.rules\":{\"one\":\"1 rule\",\"other\":\"{n} rules\"},\"tplt.sum.placeholders\":{\"one\":\"1 placeholder\",\"other\":\"{n} placeholders\"},\"tplt.ph.sensor\":\"Simulated sensor\",\"tplt.ph.remote\":\"Value read from the network (simulated sensor)\",\"tplt.ph.output\":\"Output to watch\",\"tplt.ph.input\":\"Input of the cases\",\"tplt.ph.value\":\"True value of the sensor\",\"tplt.ph.expected\":\"Expected output\",\"tplt.ph.seconds\":\"Seconds of each fault\",\"tplt.ph.down\":\"Seconds without network\",\"tplt.ph.back\":\"Seconds to come back\",\"tplt.ph.mean\":\"Mean value of the day\",\"tplt.ph.swing\":\"Swing (±)\",\"tplt.b.noisy\":\"Noisy sensor\",\"tplt.b.noisy.text\":\"Noise and spikes on a simulated sensor: the output must stay as expected.\",\"tplt.b.noisy.s1\":\"Noise\",\"tplt.b.noisy.s2\":\"Spike\",\"tplt.b.network\":\"Network that drops and comes back\",\"tplt.b.network.text\":\"A value read from the network stops arriving for a while: when it is back, the output must move again.\",\"tplt.b.cases\":\"Table of cases\",\"tplt.b.cases.text\":\"A starting table: one input, one output, three cases to fill in.\",\"tplt.b.day\":\"Accelerated day\",\"tplt.b.day.text\":\"A day of a sensor (day and night) at ×100: at the end the output must be as expected.\",\"tpl.noneHere\":\"None here.\",\"tpl.broken\":\"Unreadable file\",\"tpl.use\":\"Use\",\"tpl.editDescription\":\"Description…\",\"tpl.moveTo\":\"Category…\",\"tpl.showFile\":\"Show in File Manager\",\"tpl.pick\":\"Choose a template.\",\"tpl.kindLabel\":\"Kind\",\"tpl.uses\":\"Uses\",\"tpl.savedAt\":\"Saved\",\"tpl.file\":\"File\",\"tpl.useHint.fragment\":\"Open a schema to put it there.\",\"tpl.useHint.schema\":\"Open a schema to put it there, or choose it in New schema.\",\"tpl.useHint.window\":\"Open a window in Design to put its components there, or choose it in New window.\",\"tpl.useHint.windowPart\":\"Open a window in Design to put it there.\",\"tpl.nameTaken\":\"There is already a template with this name in this category\",\"tpl.removeQ\":\"Remove the template «{name}»?\",\"tpl.removeText\":\"Its file goes to the trash.\",\"tpl.startFrom\":\"Start from\",\"ptype.label\":\"Project type\",\"ptype.choose\":\"Type of project or project template\",\"ptype.types\":\"Types of project\",\"ptype.templates\":\"Project templates\",\"ptype.open\":\"App with windows\",\"ptype.open.hint\":\"Its windows open from the applications menu; «Make app…» makes a lilOS app of it.\",\"ptype.service\":\"Service\",\"ptype.service.hint\":\"No windows: «Activate» runs it in the kernel, also with lilOS closed in the browser, and it starts again with lilOS.\",\"ptype.cli\":\"Command-line program\",\"ptype.cli.hint\":\"Gets arguments and gives back a value (Exit): run it from a terminal with lilos logic run.\",\"ptype.service.appTitle\":\"«{name}» is a service\",\"ptype.service.appText\":\"A service has no app to open: «Activate» runs it in the kernel, also with lilOS closed. You can make the app all the same, if the project has windows.\",\"ptype.cli.appTitle\":\"«{name}» is a command-line program\",\"ptype.cli.appText\":\"Run it from a terminal:\\n\\n{command} ARGUMENTS…\\n\\nYou can make the app all the same, if the project has windows.\",\"ptype.appAnyway\":\"Make the app anyway\",\"tpl.startEmptySchema\":\"Empty schema\",\"tpl.startEmptyWindow\":\"Empty window\",\"tpl.kind.fragment\":\"Part of a schema\",\"tpl.kinds.fragment\":\"Parts of schemas\",\"tpl.kind.schema\":\"Schema\",\"tpl.kinds.schema\":\"Schemas\",\"tpl.kind.window\":\"Window\",\"tpl.kinds.window\":\"Windows\",\"tpl.kind.windowPart\":\"Part of a window\",\"tpl.kinds.windowPart\":\"Parts of windows\",\"tpl.kind.project\":\"Project\",\"tpl.kinds.project\":\"Projects\",\"model.noGrow\":\"This one does not allow adding ports\",\"model.maxAdded\":\"At most {n} added ports\",\"model.unknownBlock\":\"Unknown block\",\"model.onlyAdded\":\"Only added ports can be removed\",\"model.notSchema\":\"This is not a Logic Studio schema (.lsch)\",\"model.notWindow\":\"This is not a Logic Studio window (.lsui)\",\"model.notProject\":\"This is not a Logic Studio project (.lsproj)\",\"model.intoContainer\":\"Components go only inside a container\",\"model.unknownComponent\":\"Unknown component\",\"model.mainConsole\":\"The main console cannot be removed\",\"model.error\":\"Exception\",\"model.missing\":\"The module is missing\",\"liveConsole.hint\":\"Enter sends · Esc cancels\",\"liveConsole.answer\":\"Answer\",\"liveConsole.text\":\"text\",\"liveConsole.number\":\"number\",\"liveConsole.bool\":\"Boolean\",\"liveConsole.key\":\"a key\",\"host.consoleTitle\":\"Console {name}\",\"host.consoleAll\":\"Console\",\"host.noWindows\":\"{name} has no windows\",\"host.notRunning\":\"{name} is not running: activate it in Logic Studio\",\"host.gone\":\"The program is not there any more\",\"host.badApp\":\"This is not an app made by Logic Studio, or its files are missing\",\"host.consentTitle\":\"Run «{name}»?\",\"host.consentText\":\"This app was made with Logic Studio and runs as you. It can:\",\"host.consentFrom\":\"From {path}. Run it only if you trust who made it.\",\"host.capFiles\":\"read and change your files\",\"host.capNet\":\"make requests on the internet\",\"host.capNotify\":\"send you notifications\",\"host.capEvents\":\"send events to your lilOS\",\"host.capHardware\":\"use the hardware of the computer that runs lilOS (serial ports, USB, webcam, audio…)\",\"host.run\":\"Run\",\"host.cancel\":\"Cancel\",\"host.appFailed\":\"{name} did not start: {error}\",\"cp.label\":\"Logic Studio\",\"cp.description\":\"For administrators: limits, quotas, programs and hardware of every user of Logic Studio.\",\"cp.loading\":\"Reading…\",\"cp.noEngine\":\"The engine of Logic Studio (module logicstudio-engine) is not installed or does not answer.\",\"cp.noSettings\":\"Only an administrator sees the settings of the engine.\",\"cp.noPrograms\":\"No programs\",\"cp.program\":\"Program\",\"cp.user\":\"User\",\"cp.kind\":\"Kind\",\"cp.state\":\"State\",\"cp.since\":\"Since\",\"cp.kind.test\":\"Test\",\"cp.kind.active\":\"Active\",\"cp.state.starting\":\"Starting\",\"cp.state.running\":\"Running\",\"cp.state.stopped\":\"Stopped\",\"cp.state.failed\":\"Stopped by an error\",\"cp.state.waiting\":\"Waiting for a module\",\"cp.stop\":\"Stop\",\"cp.stopConfirm\":\"Stop it\",\"cp.forget\":\"Remove\",\"cp.limits.label\":\"Limits\",\"cp.limits.all\":\"For all users\",\"cp.limits.schemas\":\"Schemas\",\"cp.limits.projects\":\"Projects\",\"cp.limits.when\":\"When they count\",\"cp.limits.whenHint\":\"For the programs that start from now: the running ones keep the limits they started with.\",\"cp.quota.label\":\"Quotas\",\"cp.quota.defaults\":\"Quotas of every user\",\"cp.quota.users\":\"A user's own quotas\",\"cp.quota.usersHint\":\"Empty: the quota of every user (shown in grey). A number: that user's own.\",\"cp.quota.maxActive\":\"Active\",\"cp.quota.maxTests\":\"Tests\",\"cp.quota.cpuPercent\":\"CPU %\",\"cp.quota.memoryMb\":\"Memory MB\",\"cp.quota.netPerMinute\":\"Requests/min\",\"cp.quota.logMb\":\"Log MB\",\"cp.reset\":\"Default\",\"cp.running.label\":\"Running\",\"cp.running.title\":\"Programs of every user\",\"cp.hw.label\":\"Hardware\",\"cp.hw.missing\":\"The Hardware module is not installed\",\"cp.hw.missingHint\":\"Install the module Hardware from the Marketplace of Logic Studio, for everybody, to let the blocks use serial ports, USB, webcams, audio and the other devices of this computer.\",\"cp.hw.error\":\"The Hardware module does not answer\",\"cp.hw.everybody\":\"Allowed to everybody\",\"cp.hw.admins\":\"Administrators\",\"cp.hw.adminsHint\":\"Administrators may always use every device. The others only what is turned on here or allowed to them below.\",\"cp.hw.perUser\":\"Allowed to a user\",\"cp.hw.perUserHint\":\"«As everybody» follows the switches above; «Yes» and «No» decide for that user alone.\",\"cp.hw.noUsers\":\"There are no users other than administrators.\",\"cp.hw.asAll\":\"As everybody\",\"cp.hw.yes\":\"Yes\",\"cp.hw.no\":\"No\",\"cp.hw.tools\":\"Found on this computer\",\"cp.hw.found\":\"Found\",\"cp.hw.notFound\":\"Not found\",\"cp.hw.library\":\"Library of the module\",\"cp.hw.tool\":\"Program of the system\",\"cp.hw.refresh\":\"Look again\",\"cp.hw.refreshHint\":\"After installing a program (for example ffmpeg) or plugging in a device.\",\"cp.hw.refreshButton\":\"Look again\",\"cp.hw.class.serial\":\"Serial ports\",\"cp.hw.class.usb\":\"USB\",\"cp.hw.class.hid\":\"HID devices\",\"cp.hw.class.camera\":\"Webcams\",\"cp.hw.class.audio\":\"Audio\",\"cp.hw.class.midi\":\"MIDI\",\"cp.hw.class.system\":\"System information\",\"cp.hw.class.gpio\":\"GPIO and I²C\",\"cp.hw.classHint.serial\":\"COM ports and USB-serial adapters: reading, writing, DTR and RTS.\",\"cp.hw.classHint.usb\":\"List of USB devices, plugged/unplugged events, raw transfers.\",\"cp.hw.classHint.hid\":\"Gamepads, badge readers, custom boards: reading and writing reports.\",\"cp.hw.classHint.camera\":\"Photos, frames and videos from the webcams (needs ffmpeg).\",\"cp.hw.classHint.audio\":\"Playing sounds and tones, speech, recording, microphone level, system volume.\",\"cp.hw.classHint.midi\":\"MIDI messages in and out.\",\"cp.hw.classHint.system\":\"CPU, memory, temperatures, battery, disks, network interfaces, printers.\",\"cp.hw.classHint.gpio\":\"Pins, I²C buses (Linux only, for example a Raspberry Pi).\",\"cp.kind.app\":\"App (not installed)\",\"cp.kind.cli\":\"Command line\",\"cp.kind.suite\":\"Tests\",\"cp.group.mine\":\"General\",\"cp.group.admin\":\"Administration\",\"cp.limits.description\":\"The limits of the engine, the same for all users.\",\"cp.quota.description\":\"What each user may use: the quotas of every user, and a user's own.\",\"cp.running.description\":\"The programs of every user, to stop them.\",\"cp.hw.description\":\"Who may use which devices of this computer through the Hardware blocks.\",\"cp.mods.label\":\"Modules\",\"cp.mods.all\":\"For everybody\",\"cp.mods.allHint\":\"The Logic Studio modules installed for every user. Administrators install them from the Marketplace of Logic Studio.\",\"cp.mods.module\":\"Module\",\"cp.mods.version\":\"Version\",\"cp.mods.state\":\"State\",\"cp.mods.running\":\"Running\",\"cp.mods.failed\":\"Did not start\",\"cp.mods.stopped\":\"Stopped\",\"cp.mods.newer\":\"{version} available\",\"cp.mods.update\":\"Update\",\"cp.mods.remove\":\"Remove\",\"cp.mods.removeConfirm\":\"Remove it for everybody?\",\"cp.mods.none\":\"No module installed for everybody\",\"cp.mods.market\":\"Open the Marketplace\",\"cp.mods.users\":\"Installed by users for themselves\",\"cp.mods.usersHint\":\"Each user may install modules only for themselves, from the sources the administrators turned on.\",\"cp.mods.noneUsers\":\"No user installed modules for themselves\",\"cp.mods.settingsOf\":\"Settings of {module}\",\"cp.mods.legacy\":\"Old packages to replace\",\"cp.mods.legacyHint\":\"Blocks that were kernel modules of lilOS: each one is now a Logic Studio module. Replace it, then remove the old package.\",\"cp.mods.legacyBy\":\"Replaced by the module {module}\",\"cp.mods.legacyDone\":\"The module {module} replaces it: you can remove it\",\"cp.mods.legacyNone\":\"No source offers a module that replaces it\",\"cp.mods.legacyReplace\":\"Replace\",\"cp.mods.legacyRemove\":\"Remove the old package\",\"cp.mods.legacyRemoveConfirm\":\"Remove the old package? lilOS removes it at its next restart.\",\"cp.mods.busy\":\"Working on {module}…\",\"cp.mods.error\":\"Something did not work\",\"cp.credits.label\":\"Credits\",\"cp.credits.title\":\"Libraries of the modules\",\"cp.credits.hint\":\"The external libraries of the Logic Studio modules installed, with their licenses.\",\"cp.credits.none\":\"The modules installed use no external libraries\",\"cp.credits.library\":\"Library\",\"cp.credits.license\":\"License\",\"cp.credits.usedBy\":\"Used by\",\"mk.title\":\"Marketplace\",\"mk.search\":\"Search modules\",\"mk.category\":\"Category\",\"mk.allCategories\":\"All categories\",\"mk.show\":\"Show\",\"mk.show.all\":\"All the modules\",\"mk.show.installed\":\"Installed\",\"mk.show.updates\":\"With updates\",\"mk.check\":\"Check again\",\"mk.updateAll\":\"Update all\",\"mk.sources\":\"Sources\",\"mk.reading\":\"Reading the sources…\",\"mk.oldEngine\":\"The engine of Logic Studio has no Marketplace: update it (logicstudio-engine 2.0.0 or later)\",\"mk.sourceError\":\"The source {source} cannot be read: {error}\",\"mk.checked\":\"Sources read {when}\",\"mk.none\":\"No module here\",\"mk.forMe\":\"Mine {version}\",\"mk.forAll\":\"For everybody {version}\",\"mk.failed\":\"Did not start\",\"mk.notOffered\":\"No source offers it any more\",\"mk.installMe\":\"Install for me\",\"mk.installAll\":\"Install for everybody\",\"mk.ask\":\"Ask for everybody\",\"mk.updateMe\":\"Update to {version}\",\"mk.updateAllOne\":\"Update for everybody to {version}\",\"mk.blocks\":{\"one\":\"{n} block\",\"other\":\"{n} blocks\"},\"mk.components\":{\"one\":\"{n} component\",\"other\":\"{n} components\"},\"mk.from\":\"from {source}\",\"mk.capsLine\":\"It may: {caps}\",\"mk.cannot\":\"{module} cannot be installed\",\"mk.confirmAll\":\"Install {module} for everybody?\",\"mk.confirmAllText\":\"Every user of this lilOS will see its blocks and components.\",\"mk.withIt\":\"It also installs:\",\"mk.mayDo\":\"Its blocks may:\",\"mk.install\":\"Install\",\"mk.removeMeQ\":\"Uninstall {module}?\",\"mk.removeAllQ\":\"Uninstall {module} for everybody?\",\"mk.removeText\":\"Programs that use its blocks stop working until it is installed again. Active programs keep the version they started with until they start again.\",\"mk.asked\":\"Request sent\",\"mk.askedText\":{\"one\":\"An administrator got a notification.\",\"other\":\"{n} administrators got a notification.\"},\"mk.askFailed\":\"The request was not sent\",\"mk.working\":\"Working on {module}…\",\"mk.failedTitle\":\"Something did not work\",\"mk.updating\":{\"one\":\"Updating a module…\",\"other\":\"Updating {n} modules…\"},\"mk.updated\":\"Updated\",\"mk.updatedText\":\"Active programs take the new versions when they start again (Riavvia ora in My programs).\",\"mk.sourcesText\":\"Git repositories with a folder of Logic Studio modules and its catalog.json. Every user may install from the sources turned on.\",\"mk.srcOn\":\"Turn on\",\"mk.srcOff\":\"Turn off\",\"mk.srcRemove\":\"Remove\",\"mk.srcRemoveConfirm\":\"Remove the source?\",\"mk.srcName\":\"Name\",\"mk.srcUrl\":\"Repository address\",\"mk.srcPath\":\"Folder of the modules\",\"mk.srcAdd\":\"Add the source\",\"mk.srcFailed\":\"The source did not change\",\"mk.close\":\"Close\",\"mk.cat.base\":\"Base\",\"mk.cat.math\":\"Math\",\"mk.cat.signals\":\"Signals\",\"mk.cat.ui\":\"UI components\",\"mk.cat.charts\":\"Charts\",\"mk.cat.data\":\"Data\",\"mk.cat.net\":\"Network\",\"mk.cat.lilos\":\"lilOS\",\"mk.cat.hardware\":\"Hardware\",\"mk.cat.other\":\"Other\",\"mk.cap.net\":\"make requests on the network\",\"mk.capShort.net\":\"network\",\"mk.cap.files\":\"read and change the files of whoever runs the program\",\"mk.capShort.files\":\"files\",\"mk.cap.notifications\":\"send notifications\",\"mk.capShort.notifications\":\"notifications\",\"mk.cap.events\":\"send events to lilOS\",\"mk.capShort.events\":\"events\",\"mk.cap.hardware\":\"use the hardware of the computer that runs lilOS\",\"mk.capShort.hardware\":\"hardware\",\"mk.cap.processes\":\"start programs of the computer that runs lilOS\",\"mk.capShort.processes\":\"programs\",\"home.restart\":\"Restart now\",\"home.restartHint\":\"Starts it again with the modules as they are now\",\"home.restartFailed\":\"It did not start again\",\"mk.missingTitle\":\"Modules missing for this project\",\"mk.missingText\":\"{n} kinds of blocks or components of this project are in no module installed for you. These modules of the Marketplace have them:\",\"mk.missingNone\":\"{n} kinds of blocks or components of this project are in no module installed for you, and no source of the Marketplace has them.\",\"mk.missingOld\":\"installed, a newer version has them\",\"mk.missingUnknown\":\"No module has these:\",\"mk.updateAllN\":\"Update all ({n})\",\"mk.nothingToUpdate\":\"Nothing to update\",\"mk.updateTag\":\"Update {version}\",\"mk.uninstall\":\"Uninstall\",\"mk.coreStays\":\"The base blocks stay installed for everybody\",\"mk.onlyAdminRemoves\":\"Installed for everybody: only an administrator can uninstall it\",\"mk.openPage\":\"Open the module's page\",\"mk.by\":\"by {author}\",\"mk.alsoAll\":\"Install for everybody too\",\"mk.shotAlt\":\"Example of {module}\",\"mk.shotN\":\"Screenshot {n}\",\"mk.noShot\":\"No screenshot\",\"mk.back\":\"All modules\",\"mk.author\":\"Author\",\"mk.unknown\":\"Not stated\",\"mk.publishedBy\":\"published by {publisher}\",\"mk.contains\":\"Contains\",\"mk.installedAs\":\"Installed\",\"mk.notInstalled\":\"Not installed\",\"mk.needs\":\"Needs\",\"mk.mayDoTitle\":\"What it may do\",\"mk.mayNothing\":\"Nothing beyond its blocks and components\",\"mk.docs\":\"Documentation\",\"mk.openDocs\":\"Open the module's documentation\",\"mk.credits\":\"Credits\",\"mk.noCredits\":\"No external libraries\",\"mk.installQ\":\"Install {module}?\",\"mk.whoText\":\"For me: only you see it in your projects. For everybody: every user of this lilOS.\",\"mk.whoTextUser\":\"For me: only you see it in your projects. For everybody: the administrators get your request to install it for every user.\",\"mk.onlyForAll\":\"only for everybody\",\"mk.forMeBtn\":\"For me\",\"mk.forAllBtn\":\"For everybody\",\"mk.uninstallQ\":\"Uninstall {module}?\",\"palette.more\":\"More modules\",\"@entrypoints.panel.label\":\"Logic Studio\",\"explorer.new.tests\":\"New test\",\"group.tests\":\"Tests\",\"cmd.runTest\":\"Run a test or stop it\",\"bar.guide.test\":\"Guide to tests\",\"bar.guide.report\":\"Guide to tests\",\"cat.blocks.test\":\"Test\",\"problems.testOnly\":\"{block} is a test block: it goes only in the test version of a schema\",\"model.notTest\":\"This is not a Logic Studio test (.lstest)\",\"model.insteadOf\":\"instead of {name}\",\"test.addCase\":\"Add case\",\"test.addCheck\":\"Add check\",\"test.addColumn\":\"Add column\",\"test.addColumnText\":\"An input given to the part, or an output read from it: block.port, or schema/block.port.\",\"test.addLink\":\"Add link\",\"test.addProbe\":\"Add probe\",\"test.addScenario\":\"Add scenario\",\"test.addStep\":\"Add step\",\"test.after\":\"After (s)\",\"test.amplitude\":\"Amplitude\",\"test.autoReplace\":\"Replace at once the real blocks that touch the world\",\"test.autoReplaceHint\":\"Readings become simulated sensors, calls out become captures; you can change them later.\",\"test.badColumn\":\"Column not valid\",\"test.badColumnText\":\"Write block.port (for example cmp.result) or schema/block.port.\",\"test.banner\":\"Test version of «{name}» in the test «{test}» (blocks replaced: {n}, added: {added}). Changes to real blocks stay in the test until you apply them.\",\"test.bannerModel\":\"Model «{name}» of the test «{test}»: it exists only in the test.\",\"test.block\":\"Block\",\"test.case\":\"Case\",\"test.caseN\":\"Case {n}\",\"test.caseName\":\"Name\",\"test.casePlaceholder\":\"expected\",\"test.cases\":\"Table of cases\",\"test.casesHint\":\"Each row gives values to the inputs and says what the outputs must be: a value, 1..5 (between), error, error: text, nothing. Each row runs alone, as fast as possible.\",\"test.changes\":\"{n} replaced · {added} added · {kept} kept real\",\"test.checkNamed\":\"Check «{name}»\",\"test.checks\":\"Checks\",\"test.col.check\":\"Check\",\"test.col.expected\":\"Expected\",\"test.col.message\":\"Message\",\"test.col.mode\":\"When\",\"test.col.passes\":\"Passed\",\"test.col.phase\":\"Phase\",\"test.col.step\":\"Step\",\"test.col.time\":\"Time\",\"test.col.values\":\"Values\",\"test.col.verdict\":\"Result\",\"test.column\":\"Column\",\"test.columnIn\":\"Input (given)\",\"test.columnKey\":\"Block and port\",\"test.columnLabel\":\"Title (optional)\",\"test.columnOut\":\"Output (checked)\",\"test.columnSide\":\"Kind\",\"test.component\":\"Component\",\"test.console\":\"Console\",\"test.consoleNamed\":\"Console {name}\",\"test.coverage\":\"Coverage\",\"test.coverageMissing\":\"Blocks that never ran: {list}\",\"test.coverageText\":\"{ran} of {total} blocks of the project ran ({pct}%).\",\"test.dataTooBig\":\"The data files of the tests (test/dati) are too big: at most 4 MB together\",\"test.defaultName\":\"Test\",\"test.do.check\":\"Check\",\"test.do.csv\":\"From a CSV file\",\"test.do.fault\":\"Fault\",\"test.do.note\":\"Note\",\"test.do.ramp\":\"Ramp\",\"test.do.repeat\":\"Repeat\",\"test.do.set\":\"Set\",\"test.do.ui\":\"Use a component\",\"test.do.wait\":\"Wait\",\"test.do.wave\":\"Wave\",\"test.docs\":\"Guide\",\"test.down\":\"Move down\",\"test.every\":\"Every (s)\",\"test.expected\":\"Expected\",\"test.expectedGot\":\"expected {expected}, got {got}\",\"test.fault\":\"Fault\",\"test.fault.dropout\":\"Silent (no readings)\",\"test.fault.noise\":\"Ten times the noise\",\"test.fault.none\":\"None\",\"test.fault.offline\":\"Unreachable (Exception)\",\"test.fault.spike\":\"One spike\",\"test.fault.stuck\":\"Stuck (always the same reading)\",\"test.file\":\"File\",\"test.forSeconds\":\"For (s)\",\"test.from\":\"From\",\"test.general\":\"General\",\"test.group\":\"Tests\",\"test.instead\":\"instead of {name}\",\"test.isolated\":\"Isolated test\",\"test.isolatedHint\":\"An isolated test does not run while a real block that touches the world (network, files, hardware…) is still there: replace it, or keep it real on purpose.\",\"test.keep\":\"Keep real\",\"tsx.cycle\":\"Expected cycle (ms)\",\"tsx.cycleHint\":\"The cycle the bench needs: the report says the cycle measured (average and longest delay). 0: not measured. Measured only at speed ×1, not while paused.\",\"tsx.stepMenu\":\"Step options\",\"tsx.badge.breakpoint\":\"stops here\",\"tsx.badge.skip\":\"skipped\",\"tsx.badge.pass\":\"forced passed\",\"tsx.badge.fail\":\"forced failed\",\"tsx.badge.until\":\"until it passes (max {n})\",\"tsx.badge.times\":\"×{n}\",\"tsx.mode.normal\":\"Normal\",\"tsx.mode.skip\":\"Skip\",\"tsx.mode.pass\":\"Force passed\",\"tsx.mode.fail\":\"Force failed\",\"tsx.repeat.times\":\"Repeat N times…\",\"tsx.repeat.until\":\"Repeat until it passes…\",\"tsx.repeat.once\":\"Run once\",\"tsx.repeat.timesText\":\"The step runs this many times: it fails if one time fails.\",\"tsx.repeat.untilText\":\"The step runs again until it passes, at most this many times.\",\"tsx.repeat.n\":\"Times\",\"tsx.repeat.max\":\"At most\",\"tsx.breakpoint\":\"Stop here\",\"tsx.during\":\"For (s)\",\"tsx.configs\":\"Configurations\",\"tsx.configsHint\":\"The same scenarios on another bench: in each configuration a replaced block stays simulated or is real, with the settings you change here (e.g. the port COM3). Choose the configuration when you run the test.\",\"tsx.addConfig\":\"New configuration\",\"tsx.configName\":\"Configuration {n}\",\"tsx.uses\":\"Really uses: {list}\",\"tsx.allSimulated\":\"Everything simulated\",\"tsx.simulated\":\"Simulated\",\"tsx.real\":\"Real\",\"tsx.noReplaced\":\"The test replaces no blocks: replace one in the test version of a schema to choose it here.\",\"tsx.noSettings\":\"No settings to change\",\"tsx.asProject\":\"As in the project ({value})\",\"tsx.yes\":\"Yes\",\"tsx.no\":\"No\",\"tsx.safety\":\"Safety\",\"tsx.safetyHint\":\"A configuration with real blocks needs at least one alarm and the safe state. When an alarm is true (for the seconds given) the scenario fails and the safe state is sent.\",\"tsx.unsafe\":\"{list}: real blocks without an alarm or without the safe state. The test does not start: at least one alarm and the safe state are needed.\",\"tsx.alarms\":\"Safety alarms\",\"tsx.noAlarms\":\"No alarms.\",\"tsx.addAlarm\":\"Add alarm\",\"tsx.alarmName\":\"Alarm {n}\",\"tsx.safe\":\"Safe state\",\"tsx.safeHint\":\"The values sent to the blocks when an alarm trips, at the end of every scenario, on Stop, on an error, when the IDE closes and when the engine stops.\",\"tsx.noSafe\":\"No safe state.\",\"tsx.addSafe\":\"Add value\",\"test.lastReport\":\"Last report\",\"rep.group\":\"Report\",\"rep.compare\":\"Compare with…\",\"rep.compareGo\":\"Compare\",\"rep.comparePick\":\"Report to compare with\",\"rep.compareNone\":\"There is no other report of this test yet.\",\"rep.compareOff\":\"Hide the comparison\",\"rep.compareTitle\":\"Compared with «{name}»\",\"rep.compareChanged\":{\"one\":\"1 verdict changed\",\"other\":\"{n} verdicts changed\"},\"rep.compareSame\":\"No verdict changed.\",\"rep.compareCoverage\":\"coverage {before} → {now}\",\"rep.compareDuration\":\"duration {before} → {now}\",\"rep.col.what\":\"What\",\"rep.col.before\":\"Before\",\"rep.col.now\":\"Now\",\"rep.col.change\":\"Change\",\"rep.change.newFail\":\"Fails now\",\"rep.change.newPass\":\"Passes now\",\"rep.change.changed\":\"Changed\",\"rep.change.same\":\"Same\",\"rep.change.added\":\"New\",\"rep.change.removed\":\"Gone\",\"rep.exportHtml\":\"Export HTML\",\"rep.exportCsv\":\"Data CSV\",\"rep.savedTitle\":\"Exported\",\"rep.saved\":\"Saved in {path}.\",\"rep.toComputer\":\"Save on the computer\",\"rep.exportFailed\":\"The export did not work\",\"rep.redo\":\"Run this scenario again\",\"rep.forcedShort\":\"forced\",\"rep.forcedActual\":\"Real verdict: {verdict}\",\"rep.manual\":\"By hand\",\"rep.tries\":{\"one\":\"(1 try)\",\"other\":\"({n} tries)\"},\"rep.config\":\"Configuration: {name}\",\"rep.configReal\":\"Real blocks: {list}\",\"rep.timing\":\"Cycle asked {cycle} ms · average {avg} ms · longest delay {max} ms\",\"rep.timingLate\":\"The cycle asked was not kept: the bench is too slow for it.\",\"rep.safety\":\"{message}, at {at}\",\"rep.safeState\":\"The safe state was applied.\",\"rep.coverageMissingTitle\":\"Blocks that never ran:\",\"rep.coverageHint\":\"Opens the schema on the block\",\"rep.more\":\"and {n} more\",\"rep.htmlFooter\":\"Made by Logic Studio from the report of the test.\",\"rep.csv.type\":\"type\",\"rep.csv.scenario\":\"scenario\",\"rep.csv.name\":\"name\",\"rep.csv.time\":\"time (s)\",\"rep.csv.value\":\"value\",\"rep.csv.expected\":\"expected\",\"rep.csv.got\":\"got\",\"rep.csv.verdict\":\"verdict\",\"rep.csv.kind.value\":\"value\",\"rep.csv.kind.step\":\"step\",\"rep.csv.kind.check\":\"check\",\"rep.csv.kind.case\":\"case\",\"tpan.title\":\"Test panel\",\"tpan.stepHint\":\"Runs the next step, then pauses again\",\"tpan.step\":\"Step\",\"tpan.speed\":\"Speed\",\"tpan.pause\":\"Pause\",\"tpan.resume\":\"Resume\",\"tpan.paused\":\"Paused\",\"tpan.atBreakpoint\":\"Stopped here (breakpoint)\",\"tpan.timeHint\":\"The test's time in this scenario\",\"tpan.between\":\"Between scenarios\",\"tpan.stepOf\":\"step {n} of {of} · next: {what}\",\"tpan.stepOfPhase\":\"{phase} · step {n} of {of} · next: {what}\",\"tpan.sources\":\"Simulated sources\",\"tpan.noSources\":\"No simulated sensors, commands or captures in the test version.\",\"tpan.trueValue\":\"True value\",\"tpan.fault\":\"Fault\",\"tpan.value\":\"Value\",\"tpan.valueHint\":\"A number, true/false, text or JSON\",\"tpan.reply\":\"Answer\",\"tpan.replyHint\":\"{ \\\"output\\\": value } or a value\",\"tpan.noNet\":\"No network (it fails)\",\"tpan.noNetError\":\"Network unreachable (simulated by the test panel)\",\"tpan.delay\":\"Answers after (s)\",\"tpan.stubSet\":\"Values of its outputs\",\"tpan.probes\":\"Probes and captures\",\"tpan.noProbes\":\"No probes or captures in the test version.\",\"tpan.calls\":\"{n} calls · last {last}\",\"tpan.forced\":\"Forced links\",\"tpan.noForced\":\"No link forced.\",\"tpan.forceLink\":\"Force a link…\",\"tpan.forceLinkMenu\":\"Force a value on this link…\",\"tpan.forceProbe\":\"Force the value that reaches the probe…\",\"tpan.force\":\"Force\",\"tpan.release\":\"Release\",\"tpan.link\":\"Link\",\"tpan.forceText\":\"Until you release it, the link carries this value instead of what its block sends. Only in tests: the report marks it.\",\"tpan.linkNotInRun\":\"This link is not in the test's run (the test version of the schema changed it).\",\"tpan.alarm\":\"Safety alarm «{name}»: {message}. The scenario stopped and the safe state was applied.\",\"tpan.byHand\":\"by hand\",\"tpan.forcedBadge\":\"forced\",\"tpan.forcedHint\":\"Verdict forced in the test; it would have been: {actual}\",\"tpan.tries\":\"{n} tries\",\"tpan.configBadge\":\"configuration «{name}»\",\"tpan.testWindow\":\"Test window\",\"test.windowClash\":\"The test window «{name}» has the name of a window of the project: rename one of them.\",\"test.config\":\"Configuration\",\"test.configText\":\"Which configuration? Simulated: every real block replaced as in the test version. A configuration may use some real blocks (a test bench).\",\"test.configNone\":\"Simulated (no configuration)\",\"test.realTitle\":\"«{name}» uses real blocks\",\"test.realText\":\"The configuration «{name}» really uses: {blocks}. The safety alarms watch the run; on an alarm, Stop, an error or the end of each scenario the engine applies the safe state.\",\"test.realGo\":\"Run with the real blocks\",\"test.realNoSafety\":\"«{name}» uses real blocks: the test needs at least one safety alarm and a value of the safe state first (Safety section of the test).\",\"test.newWindow\":\"New test window\",\"test.newWindowText\":\"A window drawn like the project's ones, which opens only while a test runs. Its components are reached by objects in the test versions of the schemas.\",\"test.lastRun\":\"Last run\",\"test.links\":\"Links between schemas\",\"test.linksHint\":\"Links the test adds from a schema's output to another schema's input, for example to close the loop with a model.\",\"test.maxSeconds\":\"Longest time (s)\",\"test.maxSecondsHint\":\"Test time after which a scenario stops as failed.\",\"test.measure\":\"Measure\",\"test.measure.count\":\"Calls\",\"test.measure.value\":\"Last value\",\"test.mode.each\":\"Every value\",\"test.mode.last\":\"The last value\",\"test.mode.never\":\"Never checked\",\"test.mode.once\":\"At least once\",\"test.model\":\"model\",\"test.modelBlocks\":\"{n} blocks\",\"test.modelGone\":\"The model «{name}» is no longer in the test\",\"test.modelHint\":\"A model schema exists only in the test: the plant, the world around the program.\",\"test.modelName\":\"Plant\",\"test.new\":\"New test\",\"test.newModel\":\"New model\",\"test.newText\":\"A test runs the project, or a part of it, with test blocks in the place of the real ones, through its scenarios and its cases.\",\"test.noData\":\"No files in test/dati\",\"test.noProbes\":\"No probe in the schemas\",\"test.noReports\":\"No reports yet: run the test.\",\"test.noRun\":\"No test run yet.\",\"test.noScenarios\":\"No scenario: add one.\",\"test.noSchemaPorts\":\"No schema has Schema output and Schema input blocks with a name.\",\"test.noSteps\":\"No steps.\",\"test.none\":\"No tests\",\"test.noneText\":\"The project has no tests yet. Make one?\",\"test.notReport\":\"This is not a report of a Logic Studio test (.lsrep)\",\"test.offset\":\"Offset\",\"test.op\":\"Comparison\",\"test.op.any\":\"arrives\",\"test.op.contains\":\"contains\",\"test.op.eq\":\"=\",\"test.op.ge\":\"≥\",\"test.op.gt\":\">\",\"test.op.le\":\"≤\",\"test.op.lt\":\"<\",\"test.op.matches\":\"matches (regular expression)\",\"test.op.ne\":\"≠\",\"test.op.none\":\"does not arrive\",\"test.op.range\":\"between\",\"test.op.type\":\"is of the type\",\"test.openReport\":\"Open the report\",\"test.openTest\":\"Open the test\",\"test.openView\":\"Open the test version\",\"test.partBlocks\":\"Blocks of the part: {list}\",\"test.partFromSelection\":\"Take the blocks selected in the schema\",\"test.partNoSelection\":\"Open the schema «{name}» and select the blocks of the part first.\",\"test.partSchema\":\"Schema\",\"test.period\":\"Period (s)\",\"test.phase.cleanup\":\"Cleanup\",\"test.phase.cleanup.hint\":\"always at the end, even after a failure\",\"test.phase.setup\":\"Setup\",\"test.phase.setup.hint\":\"before the steps\",\"test.phase.steps\":\"Steps\",\"test.phase.steps.hint\":\"what the scenario does and checks\",\"test.port\":\"Port\",\"test.portAuto\":\"automatic\",\"test.probe\":\"Probe\",\"test.problem.linkGone\":\"A link added by the test reaches a block that is no longer there\",\"test.problem.modelName\":\"The model {schema} has the name of a schema of the project\",\"test.problem.replacedGone\":\"The real block {block} replaced in the test is no longer in its schema\",\"test.problem.scopeGone\":\"The schema {schema} of the test is no longer in the project\",\"test.removeModel\":\"Remove the model «{name}»?\",\"test.removeScenario\":\"Remove the scenario «{name}»?\",\"test.repeatFrom\":\"From step\",\"test.replace\":\"Replace in the test\",\"test.replacedGone\":\"Replaced blocks no longer in the schema: {list}\",\"test.reportFailed\":\"The report of the test could not be saved: {error}\",\"test.reportGone\":\"The report is no longer there\",\"test.reportRun\":\"Speed {speed} · seed {seed}\",\"test.reportWhen\":\"Started {start} · lasted {seconds}\",\"test.reports\":\"Reports\",\"test.reportsHint\":\"Each run of the test saves a report in test/report (the last 20).\",\"test.restore\":\"Back to the real block\",\"test.run\":\"Run test\",\"test.runAgain\":\"Run again\",\"test.runScenario\":\"Run this scenario\",\"test.running\":\"Test {name}: {time}\",\"test.scenarioTime\":\"{simulated} of test time in {real}\",\"test.scenarios\":\"Scenarios\",\"test.scenariosHint\":\"Each scenario starts the program again: Setup, then Steps, then Cleanup (always, even after a failure).\",\"test.schemaGone\":\"The schema «{name}» is no longer in the project\",\"test.schemas\":\"Schemas and models\",\"test.schemasHint\":\"Open the test version of a schema to replace real blocks and add probes and checks.\",\"test.schemasPartHint\":\"A test of a part runs only the blocks chosen; its inputs and outputs are the columns of the table of cases.\",\"test.scope.hint.part\":\"Only some blocks of a schema run, like a unit test.\",\"test.scope.hint.project\":\"Every schema of the project runs, as in Run.\",\"test.scope.hint.schemas\":\"Only the schemas chosen run.\",\"test.scope.kind.part\":\"A part of a schema\",\"test.scope.kind.project\":\"The whole project\",\"test.scope.kind.schemas\":\"Some schemas\",\"test.scope.label\":\"What it tests\",\"test.scope.part\":{\"one\":\"The block selected in «{name}»\",\"other\":\"The {n} blocks selected in «{name}»\"},\"test.scope.project\":\"The whole project\",\"test.scope.schema\":\"The schema «{name}»\",\"test.seconds\":\"Seconds\",\"test.seed\":\"Seed\",\"test.seedHint\":\"The same seed gives the same random numbers: the same test, the same result.\",\"test.shape\":\"Shape\",\"test.shape.saw\":\"Sawtooth\",\"test.shape.sine\":\"Sine\",\"test.shape.square\":\"Square\",\"test.shape.triangle\":\"Triangle\",\"test.source\":\"From\",\"test.source.capture\":\"A capture\",\"test.source.console\":\"A console\",\"test.source.port\":\"A port\",\"test.source.probe\":\"A probe\",\"test.source.ui\":\"A component\",\"test.speed\":\"Speed\",\"test.speed.0\":\"As fast as possible\",\"test.speed.1\":\"Real time (×1)\",\"test.speed.10\":\"×10\",\"test.speed.100\":\"×100\",\"test.speedHint\":\"The test's time: at ×10 ten minutes pass in one; as fast as possible skips the waits.\",\"test.statusScenarios\":{\"one\":\"1 scenario\",\"other\":\"{n} scenarios\"},\"test.statusCases\":{\"one\":\"1 case\",\"other\":\"{n} cases\"},\"test.stop\":\"Stop\",\"test.tab\":\"Tests\",\"test.tabLabel\":\"{name} · test {test}\",\"test.target\":\"Block\",\"test.text\":\"Text\",\"test.timeColumn\":\"Time column\",\"test.times\":\"Times\",\"test.to\":\"To\",\"test.tolerance\":\"Tolerance\",\"test.touching\":\"{block} in {schema} touches the world ({effects})\",\"test.unkeep\":\"No longer keep real\",\"test.unknownEffects\":\"The modules of these blocks do not say what they touch, so the test could not check them: {list}\",\"test.up\":\"Move up\",\"test.value\":\"Value\",\"test.values\":\"Values\",\"test.verdict.empty\":\"Nothing to run\",\"test.verdict.ending\":\"Ending\",\"test.verdict.error\":\"Error\",\"test.verdict.failed\":\"Failed\",\"test.verdict.ok\":\"Done\",\"test.verdict.passed\":\"Passed\",\"test.verdict.running\":\"Running\",\"test.verdict.skipped\":\"Skipped\",\"test.verdict.stopped\":\"Stopped\",\"test.verdict.waiting\":\"Waiting\",\"test.when\":\"When\",\"test.when.during\":\"For (s)\",\"test.when.now\":\"Now\",\"test.when.within\":\"Within (s)\",\"test.which\":\"Test\",\"test.window\":\"Window\",\"open.testAlone\":\"This test is not in a project\",\"open.testAloneText\":\"A test (.lstest) or a report (.lsrep) opens with its project: no .lsproj was found in its folder or above.\",\"script.editor\":\"Script of the block\",\"script.tab\":\"Script: {name}\",\"script.line\":\"Line {line}\",\"script.ok\":\"No problems: the script reads well.\",\"script.okLua\":\"The declarations read well. The Lua code is read when the program starts.\",\"script.pos\":\"Line {line}, col {col}\",\"script.problems\":{\"one\":\"1 problem\",\"other\":\"{n} problems\"},\"script.noProblems\":\"No problems\",\"script.kind.input\":\"input · {type}\",\"script.kind.output\":\"output · {type}\",\"script.kind.param\":\"setting · {type}\",\"script.kind.state\":\"state variable\",\"script.kind.local\":\"variable\",\"script.kind.keyword\":\"keyword\",\"script.edit\":\"Edit the script\",\"script.headerErrors\":{\"one\":\"The script's declarations have 1 problem: the ports stay as they were until it is fixed.\",\"other\":\"The script's declarations have {n} problems: the ports stay as they were until they are fixed.\"},\"script.params\":\"Settings of the script\",\"script.badParam\":\"«{name}» wants a value of type {type} (JSON: 12, \\\"text\\\", [1, 2], {\\\"a\\\": 1})\",\"script.portFromScript\":\"A port declared by the script: change it there\",\"script.group\":\"Script\",\"script.addInput\":\"Add input\",\"script.addOutput\":\"Add output\",\"script.addParam\":\"Add setting\",\"script.back\":\"Schema\",\"script.backTo\":\"Back to the schema\",\"script.lang\":\"Language\",\"script.langDocs\":\"Guide of the script language\",\"script.langLs\":\"Logic Script guide\",\"script.langLua\":\"Lua guide\",\"chg.more\":{\"one\":\"1 more\",\"other\":\"{n} more\"},\"chg.label\":\"label: {before} → {after}\",\"chg.ports\":\"ports\",\"chg.other\":\"other details\",\"chg.changed\":\"«{name}» changed\",\"chg.removed\":\"«{name}» removed\",\"chg.added\":\"New block «{name}»\",\"chg.withLinks\":{\"zero\":\"without links\",\"one\":\"with 1 link\",\"other\":\"with {n} links\"},\"chg.linked\":\"New link\",\"chg.unlinked\":\"Link removed\",\"chg.groups\":\"Groups changed\",\"chg.conflictHint\":\"The real schema changed here after the change in the test: applied, the test's version wins\",\"chg.conflict\":\"in conflict\",\"chg.ok\":\"can be applied\",\"chg.all\":\"All\",\"chg.change\":\"Change\",\"chg.state\":\"State\",\"chg.hint\":\"The replaced blocks and the test blocks stay in the test: they never go into the real schema. Undo in the real schema takes the changes applied back.\",\"chg.title\":\"Changes of the test to «{name}»\",\"chg.text\":\"The test «{test}» tries these changes. Choose the ones to apply to the real schema, or to throw away.\",\"chg.discard\":\"Throw away\",\"chg.apply\":\"Apply\",\"chg.discardQ\":{\"one\":\"Throw away 1 change?\",\"other\":\"Throw away {n} changes?\"},\"chg.discardText\":\"The test goes back to the real schema there. This cannot be undone.\",\"chg.reason.gone\":\"no longer in the schema\",\"chg.reason.idTaken\":\"name taken in the schema\",\"chg.reason.no\":\"cannot be applied\",\"custom.notBlock\":\"This is not a custom block of Logic Studio\",\"custom.unnamed\":\"Block\",\"custom.pack\":\"My blocks\",\"custom.inLibrary\":\"in the library\",\"custom.badScript\":\"Fix the script's declarations first\",\"custom.saveTitle\":\"Save as a block\",\"custom.updateTitle\":\"New version of «{name}»\",\"custom.text\":\"The block takes its ports and settings from the script: {inputs} inputs, {outputs} outputs, {params} settings. It goes into your library (My blocks, in every project) and into this project.\",\"custom.name\":\"Name\",\"custom.description\":\"Description\",\"custom.category\":\"Category (optional)\",\"custom.icon\":\"Icon\",\"custom.color\":\"Colour (optional)\",\"custom.badColor\":\"A colour like #1a9c94, or empty\",\"custom.where\":\"Where it is used\",\"custom.anywhere\":\"Anywhere: in schemas and in tests\",\"custom.onlyTests\":\"Only in the tests\",\"custom.replaces\":\"It can take the place of\",\"custom.replacesHint\":\"Types of blocks (hw.serial, net.httpRequest…): Replace in the test offers it for them\",\"custom.saveFailed\":\"The block was not saved\",\"custom.updateOthers\":{\"one\":\"Update the other block «{name}» of the project?\",\"other\":\"Update the other {n} blocks «{name}» of the project?\"},\"custom.updateOthersText\":\"They get version {version} of the script; their settings stay. Blocks whose ports change lose the links of the ports that are gone.\",\"custom.update\":\"Update\",\"custom.updated\":{\"one\":\"«{name}» v{version}: 1 block of the project updated\",\"other\":\"«{name}» v{version}: {n} blocks of the project updated\"},\"custom.saveAs\":\"Save as a block…\",\"custom.group\":\"Custom block\",\"custom.instance\":\"Custom block «{name}», version {version}\",\"custom.updateFromLibrary\":\"Update in the project\",\"custom.newerHint\":\"The library has a newer version: right click → Update in the project\",\"test.changesCount\":{\"one\":\"1 change to the real schema\",\"other\":\"{n} changes to the real schema\"},\"test.changesConflicts\":\"{n} in conflict\",\"test.reviewChanges\":\"Review and apply…\",\"rep.changes\":{\"one\":\"Tried with 1 change not applied to the real schemas: this report does not prove the real project\",\"other\":\"Tried with {n} changes not applied to the real schemas: this report does not prove the real project\"},\"test.problem.changeConflict\":\"A change of the test is in conflict with the real schema (it changed there after)\",\"test.problem.changedGone\":\"A block changed in the test is no longer in the real schema\",\"cat.blocks.custom\":\"My blocks\",\"cat.blocks.code\":\"Code\",\"bar.guide.script\":\"Guide to scripts\",\"keys.label\":\"Keyboard shortcuts\",\"keys.description\":\"Keys for the buttons of the bar\",\"keys.title\":\"Keyboard shortcuts of the bar\",\"keys.how\":\"How they work\",\"keys.howHint\":\"A shortcut works while the Logic Studio window is in front: it does what its button does in the tab that is open. Where the button is not there, or is off, it does nothing. To see the keys on the bar, press Ctrl twice and keep it down.\",\"keys.filter\":\"Show\",\"keys.filterAll\":\"All the buttons\",\"keys.filterSet\":\"With keys\",\"keys.resetAll\":\"Original keys\",\"keys.resetAllHint\":\"Takes away the keys you gave to the buttons and puts back F5, Ctrl+S and the other original keys.\",\"keys.resetAllButton\":\"Restore all\",\"keys.resetAllConfirm\":\"Restore the original keys of all the buttons?\",\"keys.fixedHint\":\"Keys of the editor: they cannot be changed or given to another button\",\"keys.assign\":\"Keyboard shortcut…\",\"keys.all\":\"All the keyboard shortcuts…\",\"keys.dialogTitle\":\"Keyboard shortcut · {name}\",\"keys.fixedOf\":\"It also has {keys}, which cannot be changed.\",\"keys.close\":\"Close\",\"keys.kind.schema\":\"schemas\",\"keys.kind.window\":\"windows\",\"keys.kind.map\":\"map\",\"keys.kind.test\":\"tests\",\"keys.kind.report\":\"reports\",\"keys.kind.script\":\"scripts\",\"keys.guideTab\":\"Guide to this tab\",\"keys.templateTest\":\"Save the test as a template…\",\"keys.templateComponent\":\"Save the component as a template…\",\"keys.templateElement\":\"Save the element as a template…\",\"tip.newProject\":\"Start a new project: its schemas, windows and tests in one folder\",\"tip.newSchema\":\"Add a new schema to the project: blocks linked together that make its logic\",\"tip.newWindow\":\"Add a new window to the project, to design with UI components\",\"tip.newTest\":\"Add a new test to the project, with its scenarios and cases\",\"tip.openProject\":\"Choose a project to open among your files\",\"tip.recent\":\"The files opened lately: one click opens it again\",\"tip.save\":\"Save every changed schema, window and test of the project\",\"tip.templateSave\":\"The schema or window shown (on the map, the whole project) as a template, to use it again\",\"tip.templateProject\":\"Save the whole project as a template, to start new projects from it\",\"tip.templateManager\":\"See, rename and delete your templates\",\"tip.options\":\"Name, description, main window and the other options of the project\",\"tip.createApp\":\"Make a lilOS app from the project, and run it\",\"tip.settings\":\"The options of Logic Studio: how schemas and links look, keyboard shortcuts…\",\"tip.market\":\"Modules of blocks and components to install, for you or for everybody\",\"tip.closeTab\":\"Close the tab shown\",\"tip.undo\":\"Undo the last change of this tab\",\"tip.redo\":\"Make again the change just undone\",\"tip.paste\":\"Put here the blocks or components you copied or cut\",\"tip.cut\":\"Take the selection away and keep it, to paste it somewhere else\",\"tip.copy\":\"Keep a copy of the selection, to paste it here or in another tab\",\"tip.selectAll\":\"Select every block, link and group of the schema\",\"tip.duplicate\":\"Make a copy of the selected blocks next to them\",\"tip.remove\":\"Delete what is selected\",\"tip.templateSelection\":\"Save the selected blocks as a template, to add them again to any schema\",\"tip.addBlock\":\"Open the palette of the blocks, to choose one and put it in the schema\",\"tip.label\":\"Give what is selected a label, shown in the schema\",\"tip.mirror\":\"Turn the selected blocks round: inputs on the right, outputs on the left; again to turn them back\",\"tip.align\":\"Line up the selected blocks, horizontally or vertically (select at least 2)\",\"tip.group\":\"Put the selected blocks in a group, which can be collapsed and run apart\",\"tip.ungroup\":\"Undo the selected groups: their blocks stay in the schema\",\"tip.addComponent\":\"Open the palette of the components, to choose one and put it in the window\",\"tip.design\":\"Edit the window: select, move and add components\",\"tip.preview\":\"See the window as it will be in the app, and try its components\",\"tip.testLastReport\":\"Open the report of the last run of this test\",\"tip.templateTest\":\"Save this test as a template\",\"tip.openTest\":\"Open the test of this report\",\"tip.runAgain\":\"Run the test of this report again\",\"tip.compare\":\"Compare this report with another run of the same test\",\"tip.compareOff\":\"Stop comparing: only this report shows\",\"tip.exportHtml\":\"Save the report as an HTML page, to read or share\",\"tip.exportCsv\":\"Save the values of the report in a CSV file, for a spreadsheet\",\"tip.scriptAddInput\":\"Add an input to the block of this script\",\"tip.scriptAddOutput\":\"Add an output to the block of this script\",\"tip.scriptAddParam\":\"Add a parameter to the block of this script: a value set in its properties\",\"tip.customSaveAs\":\"The script becomes a block of your own, in the palette of every project (My blocks)\",\"tip.scriptLangDocs\":\"Open the documentation of the language of this script (Logic Script or Lua): syntax, statements, built-in functions, examples\",\"tip.scriptBack\":\"Go back to the schema of this Script block\",\"tip.run\":\"Run the project as a test, with the values live; in a test's tab, run that test\",\"tip.stop\":\"Stop the test that is running\",\"tip.args\":\"The command line of the tests (read by the blocks Arguments and Option)\",\"tip.runTest\":\"Run a test of the project, with its scenarios and cases, and write its report\",\"tip.testLastRun\":\"Show the last run of a test in the consoles\",\"tip.activate\":\"Run the saved project as an active program: it goes on with lilOS closed\",\"tip.fit\":\"Zoom so that everything shows\",\"tip.zoomIn\":\"Make the schema bigger\",\"tip.zoomOut\":\"Make the schema smaller\",\"tip.zoomReset\":\"Back to zoom 100%\",\"tip.portValues\":\"During a test, the last value of each input next to its name\",\"tip.linkValues\":\"During a test, the last value on each link. Both values off: hidden, the engine does not send them\",\"tip.linkArrows\":\"Small arrows with the direction of the links\",\"tip.linkFlow\":\"During a test, the dashes of the links with a value run along them\",\"tip.leftPanel\":\"Open or fold the sidebar on the left: by default the project and the blocks\",\"tip.rightPanel\":\"Open or fold the sidebar on the right: by default the properties\",\"tip.consoles\":\"Open or fold the sidebar at the bottom: by default the consoles, the test and the problems\",\"tip.palette\":\"Show or close the Blocks tab (Components with a window open), wherever it is\",\"tip.panelTabs\":\"Every tab of the sidebars, where it is: open a closed tab, move it, detach it into a window\",\"tip.map\":\"Open the map of the project: its schemas and windows, and how they are linked\",\"tip.home\":\"Go to the Home of Logic Studio\",\"tip.docs\":\"Open the documentation of what is selected; with nothing selected, of the editor shown\",\"tip.guideTab\":\"Open the guide of this kind of tab\",\"tip.guideIde\":\"Open the guide of Logic Studio\",\"tip.shortcutsDoc\":\"The list of the keyboard shortcuts of Logic Studio\",\"tip.editText\":\"Write the text of the selected drawing\",\"tip.openWindow\":\"Open the window of the selected component's object\",\"tip.blockDocs\":\"Open the documentation page of the selected block\",\"tip.addToGroup\":\"Put the selected blocks in a group that is already there\",\"tip.takeOut\":\"Take the selected blocks out of their group\",\"tip.groupCollapsed\":\"Show the group as one block, or open it again\",\"tip.groupRename\":\"Give the group another name\",\"tip.groupThread\":\"Run the blocks of the group in a thread of their own, apart from the rest\",\"tip.groupDocs\":\"How groups work\",\"tip.linkDocs\":\"How links and port types work\",\"tip.openObject\":\"Show the object of this component in its schema, where its events and values are used\",\"tip.templateComponent\":\"Save the selected component, with what it contains, as a template\",\"tip.componentDocs\":\"Open the documentation page of the selected component\",\"tip.openElement\":\"Open the selected schema or window\",\"tip.makeMain\":\"Make the selected window the main one, the first that opens in the app\",\"tip.templateElement\":\"Save the selected schema or window as a template\",\"tip.elementDocs\":\"How schemas and windows work\"}}"),
	it: /* @__PURE__ */ JSON.parse("{\"strings\":{\"@name\":\"Logic Studio IDE\",\"@description\":\"Blocchi logici collegati tra loro, come in OpenBack: schemi, progetti con finestre fatte di componenti UI, console. Il motore li fa girare in lilOS, anche a lilOS chiuso; il Marketplace installa i moduli di blocchi.\",\"app.name\":\"Logic Studio IDE\",\"tabs.label\":\"Editor aperti\",\"tabs.home\":\"Home\",\"tabs.map\":\"{name} · Mappa\",\"left.project\":\"Progetto\",\"left.blocks\":\"Blocchi\",\"left.components\":\"Componenti\",\"left.resize\":\"Ridimensiona il pannello\",\"side.collapse\":\"Riduci la sidebar\",\"side.expand\":\"Apri la sidebar\",\"block.obsolete\":\"Blocco obsoleto: funziona ancora, ma non è più nell'elenco dei blocchi.\",\"common.save\":\"Salva\",\"common.create\":\"Crea\",\"common.ok\":\"OK\",\"tb.undo\":\"Annulla\",\"tb.redo\":\"Ripeti\",\"tb.test\":\"Prova\",\"tb.stop\":\"Ferma\",\"tb.activate\":\"Attiva\",\"tb.map\":\"Mappa\",\"tb.home\":\"Home\",\"empty.text\":\"Nessuna scheda aperta.\",\"tb.options\":\"Opzioni del progetto\",\"tb.fit\":\"Adatta\",\"tb.zoomIn\":\"Ingrandisci\",\"tb.zoomOut\":\"Rimpicciolisci\",\"tb.zoomReset\":\"Dimensione reale\",\"tb.align\":\"Allinea\",\"align.left\":\"Bordi a sinistra\",\"align.center\":\"Centri (in orizzontale)\",\"align.right\":\"Bordi a destra\",\"align.spreadX\":\"Distribuisci in orizzontale\",\"align.top\":\"Bordi in alto\",\"align.middle\":\"Centri (in verticale)\",\"align.bottom\":\"Bordi in basso\",\"align.spreadY\":\"Distribuisci in verticale\",\"status.engine\":\"Logic Studio Engine · {n} moduli\",\"status.noEngine\":\"Il motore non risponde\",\"status.project\":\"Progetto {name}\",\"status.single\":\"Uno schema da solo\",\"status.schema\":\"Blocchi {blocks} / {maxBlocks} · collegamenti {links} / {maxLinks} · {zoom}%\",\"status.map\":\"{schemas} schemi · {windows} finestre · {links} collegamenti tra schemi\",\"open.uiAlone\":\"Questa finestra non è in un progetto\",\"open.uiAloneText\":\"Una finestra (.lsui) si apre con il suo progetto: nella sua cartella e in quelle sopra non c'è un .lsproj.\",\"open.failed\":\"Non si è potuto aprire\",\"open.pick\":\"Apri un progetto o uno schema\",\"new.title\":\"Nuovo progetto\",\"new.text\":\"Il progetto è una cartella in «{folder}», con le cartelle schemi, ui e risorse.\",\"new.folder\":\"Logic Studio\",\"new.name\":\"Nome\",\"new.default\":\"Il mio progetto\",\"new.create\":\"Crea\",\"close.unsaved\":\"«{name}» ha modifiche non salvate\",\"close.unsavedText\":\"Se non le salvi, si perdono.\",\"close.discard\":\"Non salvare\",\"close.project\":\"Il progetto «{name}» ha modifiche non salvate\",\"close.saveAll\":\"Salva tutto\",\"save.failed\":\"Salvataggio non riuscito\",\"ws.gone\":\"Il file non c'è più\",\"ws.notLogic\":\"Non è un progetto (.lsproj) o uno schema (.lsch) di Logic Studio\",\"ws.noName\":\"Il progetto ha bisogno di un nome\",\"ws.missingFile\":\"Manca il file {path}\",\"ws.nameTaken\":\"Il progetto ha già un elemento che si chiama «{name}»\",\"ws.newFolder\":\"Nuova cartella\",\"explorer.none\":\"Apri o crea un progetto dalla Home.\",\"group.schemas\":\"Schemi\",\"group.windows\":\"Finestre\",\"group.resources\":\"Risorse\",\"explorer.new.schemas\":\"Nuovo schema\",\"explorer.new.windows\":\"Nuova finestra\",\"explorer.new.resources\":\"Aggiungi una risorsa\",\"explorer.newFolder\":\"Nuova cartella\",\"explorer.open\":\"Apri\",\"explorer.rename\":\"Rinomina\",\"explorer.remove\":\"Elimina\",\"explorer.makeMain\":\"Rendila la finestra main\",\"explorer.main\":\"Finestra main: si apre dal menu applicazioni\",\"explorer.unsaved\":\"Non salvato\",\"explorer.name\":\"Nome\",\"explorer.badName\":\"Un nome senza / \\\\ : * ? \\\" < > |\",\"explorer.failed\":\"Non si è potuto fare\",\"explorer.removeItem\":\"Eliminare «{name}»?\",\"explorer.removeItemText\":\"Va nel cestino. I suoi collegamenti nel progetto vengono tolti.\",\"explorer.removeFolder\":\"Eliminare la cartella «{name}»?\",\"explorer.removeFolderText\":\"Va nel cestino con tutto quello che contiene.\",\"entry.none\":\"Si apre solo da altre finestre dell'app\",\"entry.file\":\"Apre un tipo di file\",\"entry.action\":\"Voce nel menu dei file\",\"entry.call\":\"Chiamata da altre app\",\"entry.login\":\"All'ingresso dell'utente\",\"entry.main\":\"Menu applicazioni (finestra main)\",\"entry.extPlaceholder\":\"Estensioni: csv, txt\",\"entry.label\":\"Etichetta\",\"cat.blocks.value\":\"Valori\",\"cat.blocks.constMath\":\"Costanti matematiche\",\"cat.blocks.constPhysics\":\"Costanti fisiche\",\"cat.blocks.constAstro\":\"Costanti astronomiche\",\"cat.blocks.logic\":\"Logica\",\"cat.blocks.math\":\"Matematica\",\"cat.blocks.text\":\"Testo\",\"cat.blocks.object\":\"Oggetti\",\"cat.blocks.list\":\"Liste\",\"cat.blocks.matrix\":\"Matrici\",\"cat.blocks.units\":\"Conversioni unità di misura\",\"cat.blocks.signal\":\"Segnali\",\"cat.blocks.control\":\"Controlli automatici\",\"cat.blocks.geometry\":\"Geometria\",\"cat.blocks.trig\":\"Trigonometria\",\"cat.blocks.functions\":\"Funzioni\",\"cat.blocks.integrals\":\"Integrali\",\"cat.blocks.analysis\":\"Analisi numerica\",\"cat.blocks.hardware\":\"Hardware\",\"cat.blocks.time\":\"Tempo\",\"cat.blocks.console\":\"Console\",\"cat.blocks.schema\":\"Porte di schema\",\"cat.blocks.ui\":\"Componenti UI\",\"cat.blocks.lilos\":\"lilOS\",\"cat.blocks.net\":\"Rete\",\"cat.blocks.db\":\"Database\",\"cat.blocks.exception\":\"Eccezioni\",\"cat.blocks.other\":\"Altro\",\"cat.components.text\":\"Testo\",\"cat.components.values\":\"Testo e valori\",\"cat.components.commands\":\"Comandi\",\"cat.components.containers\":\"Contenitori\",\"cat.components.charts\":\"Grafici\",\"cat.components.other\":\"Altro\",\"cat.blocks.draw\":\"Disegno\",\"cat.components.draw\":\"Disegno\",\"menu.editText\":\"Scrivi il testo\",\"inspector.drawingHint\":\"Un disegno sullo schema: non ha porte e il programma non lo esegue. Trascina il suo angolo per ridimensionarlo; doppio clic per scriverne il testo.\",\"field.themeColor\":\"colore del tema\",\"field.pickColor\":\"Scegli un colore\",\"palette.search\":\"Cerca…\",\"palette.empty\":\"Nessun modulo installato\",\"palette.noMatch\":\"Non c'è niente\",\"palette.noEngine\":\"Il motore di Logic Studio non risponde\",\"palette.collapse\":\"Comprimi\",\"palette.expand\":\"Espandi\",\"palette.collapseAll\":\"Comprimi tutte\",\"palette.expandAll\":\"Espandi tutte\",\"palette.collapseSubs\":\"Comprimi i gruppi di questa categoria\",\"palette.expandSubs\":\"Espandi i gruppi di questa categoria\",\"palette.otherSub\":\"Altri\",\"port.error\":\"Exception\",\"block.missing\":\"Manca il modulo\",\"block.missingText\":\"Questo blocco ({type}) viene da un modulo che non è installato. Installalo dal Marketplace, o togli il blocco.\",\"limit.blocks\":\"Al massimo {n} blocchi per schema\",\"menu.duplicate\":\"Duplica\",\"menu.mirror\":\"Specchia\",\"menu.label\":\"Etichetta…\",\"menu.labelText\":\"Un nome per questo blocco, che si vede al posto del suo tipo.\",\"menu.openWindow\":\"Apri la sua finestra\",\"menu.removeBlock\":\"Elimina il blocco\",\"menu.removeBlocks\":{\"one\":\"Elimina il blocco\",\"other\":\"Elimina {n} blocchi\"},\"menu.removeLink\":\"Elimina il collegamento\",\"menu.addHere\":\"Aggiungi un blocco qui\",\"menu.selectAll\":\"Seleziona tutto\",\"inspector.title\":\"Proprietà\",\"inspector.nothing\":\"Niente di selezionato\",\"inspector.many\":{\"one\":\"1 blocco selezionato\",\"other\":\"{n} blocchi selezionati\"},\"inspector.links\":{\"one\":\"1 collegamento selezionato\",\"other\":\"{n} collegamenti selezionati\"},\"inspector.schema\":\"Schema\",\"inspector.name\":\"Nome\",\"inspector.blocks\":\"Blocchi\",\"inspector.schemaPorts\":\"Porte di schema\",\"inspector.noSchemaPorts\":\"Nessuna porta: aggiungi un blocco Parametro (ingresso di schema) o Return (uscita di schema) per collegare questo schema agli altri del progetto.\",\"inspector.schemaHint\":\"Gli schemi di un progetto si collegano solo con le loro porte di schema, nella mappa.\",\"inspector.label\":\"Etichetta\",\"inspector.settings\":\"Impostazioni\",\"inspector.ports\":\"Porte\",\"inspector.block\":\"Blocco\",\"inspector.inputs\":\"Ingressi\",\"inspector.outputs\":\"Uscite\",\"inspector.addInput\":\"Aggiungi ingresso\",\"inspector.addOutput\":\"Aggiungi uscita\",\"inspector.addedCount\":\"Aggiunte: {n} di {max}\",\"inspector.basePort\":\"Porta di base: non si toglie\",\"inspector.ofComponent\":\"della componente\",\"inspector.up\":\"Sposta su\",\"inspector.down\":\"Sposta giù\",\"inspector.removePort\":\"Togli\",\"inspector.portSettings\":\"Impostazioni di questa porta\",\"inspector.portSettingsClose\":\"Chiudi le impostazioni di questa porta\",\"inspector.hidePort\":\"Nascondi nel disegno\",\"inspector.showPort\":\"Mostra nel disegno\",\"inspector.linkedPort\":\"Collegata: non si può nascondere\",\"inspector.starts\":\"lo avvia\",\"inspector.startValue\":\"iniziale\",\"inspector.removeQ\":\"Togliere la porta «{name}»?\",\"inspector.removeLinks\":{\"one\":\"Ha 1 collegamento, che viene tolto. Ctrl+Z li rimette.\",\"other\":\"Ha {n} collegamenti, che vengono tolti. Ctrl+Z li rimette.\"},\"inspector.componentRemoveLinks\":{\"one\":\"Ha 1 collegamento negli schemi, che viene tolto.\",\"other\":\"Ha {n} collegamenti negli schemi, che vengono tolti.\"},\"inspector.componentPortsHint\":\"Le porte aggiunte sono della componente nella sua finestra: le ha ogni suo oggetto negli schemi.\",\"inspector.aloneHint\":\"In un progetto, questa porta si collega agli altri schemi nella mappa.\",\"inspector.projectLinks\":\"Collegamenti nel progetto\",\"inspector.noProjectLinks\":\"Non ancora collegata: collegala nella mappa.\",\"inspector.unlink\":\"Scollega\",\"inspector.linkSetting\":\"Collega: diventa un ingresso del blocco\",\"inspector.unlinkSetting\":\"Scollega: torna un'impostazione fissa\",\"inspector.notLinkable\":\"Questa impostazione non si collega (una password, del codice, una console, un'impostazione letta solo all'avvio, o il blocco non lo permette)\",\"inspector.settingLinked\":\"Il valore scritto qui è quello di partenza: mentre il programma gira lo cambia l'ingresso «{name}»\",\"inspector.settingInput\":\"Mentre il programma gira la imposta l'ingresso «{name}» del blocco\",\"inspector.unlinkSettingQ\":\"Scollegare «{name}»?\",\"inspector.unlinkShort\":\"Scollega\",\"inspector.secretSaved\":\"Salvata, cifrata: scrivi per cambiarla\",\"inspector.secretEmpty\":\"Non impostata\",\"inspector.secretClear\":\"Cancella\",\"inspector.secretFailed\":\"La password non è stata salvata: {message}\",\"inspector.errEmpty\":\"Scrivi un nome: non può essere vuoto\",\"inspector.errNumber\":\"Non è un numero: non salvato\",\"inspector.errMin\":\"Almeno {min}: non salvato\",\"inspector.errMax\":\"Al massimo {max}: non salvato\",\"inspector.errPortTaken\":\"C'è già una porta «{name}» in questo schema\",\"inspector.inMap\":\"Nella mappa\",\"inspector.component\":\"Componente UI\",\"inspector.componentAlone\":\"Uno schema da solo non ha finestre.\",\"inspector.window\":\"Finestra\",\"inspector.componentName\":\"Componente\",\"type.number\":\"numero\",\"opt.type.number\":\"numero\",\"type.bool\":\"booleano\",\"opt.type.bool\":\"booleano\",\"type.text\":\"testo\",\"opt.type.text\":\"testo\",\"type.object\":\"oggetto\",\"opt.type.object\":\"oggetto\",\"type.list\":\"lista\",\"opt.type.list\":\"lista\",\"type.matrix\":\"matrice\",\"opt.type.matrix\":\"matrice\",\"type.any\":\"qualsiasi\",\"opt.type.any\":\"qualsiasi\",\"type.pulse\":\"impulso\",\"opt.type.pulse\":\"impulso\",\"opt.op.eq\":\"a = b\",\"opt.op.ne\":\"a ≠ b\",\"opt.op.gt\":\"a > b\",\"opt.op.ge\":\"a ≥ b\",\"opt.op.lt\":\"a < b\",\"opt.op.le\":\"a ≤ b\",\"opt.op.min\":\"minimo\",\"opt.op.max\":\"massimo\",\"opt.op.avg\":\"media\",\"opt.op.abs\":\"valore assoluto\",\"opt.op.round\":\"arrotonda\",\"opt.op.floor\":\"arrotonda per difetto\",\"opt.op.ceil\":\"arrotonda per eccesso\",\"opt.op.sqrt\":\"radice quadrata\",\"opt.op.neg\":\"cambia segno\",\"opt.op.sin\":\"seno\",\"opt.op.cos\":\"coseno\",\"opt.op.log\":\"logaritmo naturale\",\"opt.op.exp\":\"esponenziale\",\"opt.op.upper\":\"MAIUSCOLO\",\"opt.op.lower\":\"minuscolo\",\"opt.op.trim\":\"togli gli spazi ai lati\",\"opt.op.length\":\"lunghezza\",\"opt.op.contains\":\"contiene\",\"opt.op.replace\":\"sostituisci\",\"opt.op.sum\":\"somma\",\"opt.level.normal\":\"normale\",\"opt.level.info\":\"informazione\",\"opt.level.warning\":\"avviso\",\"opt.level.error\":\"errore\",\"opt.format.text\":\"testo\",\"opt.format.json\":\"JSON leggibile\",\"opt.kind.number\":\"numero\",\"opt.kind.text\":\"testo\",\"opt.kind.bool\":\"booleano\",\"opt.kind.json\":\"JSON\",\"opt.kind.key\":\"un tasto\",\"opt.to.number\":\"numero\",\"opt.to.text\":\"testo\",\"opt.to.bool\":\"booleano\",\"opt.to.json\":\"testo JSON\",\"opt.to.parse\":\"da testo JSON\",\"opt.order.asc\":\"crescente\",\"opt.order.desc\":\"decrescente\",\"opt.where.append\":\"in fondo\",\"opt.where.prepend\":\"all'inizio\",\"kind.text\":\"testo\",\"kind.number\":\"numero\",\"kind.bool\":\"booleano\",\"kind.key\":\"un tasto\",\"kind.test\":\"Prova\",\"kind.active\":\"Attivo\",\"state.starting\":\"Si avvia\",\"state.running\":\"In esecuzione\",\"state.stopped\":\"Fermo\",\"state.failed\":\"Fermo per un errore\",\"state.waiting\":\"Aspetta un modulo\",\"console.main\":\"Principale\",\"console.mainHint\":\"La console principale: c'è sempre e riceve le eccezioni che nessun blocco gestisce\",\"console.asking\":\"Aspetta una risposta\",\"console.add\":\"Nuova console\",\"console.idle\":\"Prova il progetto per vedere qui le sue console.\",\"dock.detach\":\"Stacca in una finestra\",\"dock.redock\":\"Riaggancia\",\"dock.redockHint\":\"Rimetti questa scheda nella sua sidebar\",\"dock.close\":\"Chiudi scheda\",\"dock.closeOthers\":\"Chiudi le altre schede di questa sidebar\",\"dock.toLeft\":\"Sposta nella sidebar sinistra\",\"dock.toRight\":\"Sposta nella sidebar destra\",\"dock.before\":\"Sposta prima\",\"dock.after\":\"Sposta dopo\",\"dock.closedTabs\":\"Schede chiuse\",\"dock.closed\":\"chiusa\",\"dock.news\":\"novità\",\"dock.tabs\":\"Schede\",\"dock.side.left\":\"Sidebar sinistra\",\"dock.side.right\":\"Sidebar destra\",\"dock.side.bottom\":\"Sidebar in basso\",\"dock.side.window\":\"In una finestra\",\"dock.reset\":\"Ripristina la disposizione di serie\",\"dock.refuseVertical\":\"Solo schede verticali\",\"dock.refuseHorizontal\":\"Solo schede orizzontali\",\"dock.newWindow\":\"in una finestra nuova\",\"dock.deleteKey\":\"Canc\",\"console.remove\":\"Togli la console\",\"settings.panels.layout\":\"Disposizione delle schede\",\"settings.panels.resetHint\":\"Tutte le schede di nuovo aperte, ognuna nella sua sidebar di serie (Blocchi nella sua finestra), con le larghezze di serie.\",\"settings.panels.resetButton\":\"Ripristina\",\"console.hint\":\"Invio manda · Esc annulla\",\"problems.title\":\"Problemi\",\"problems.none\":\"Nessun problema\",\"problems.missingBlock\":\"Il blocco {block} ({type}) viene da un modulo che non è installato\",\"problems.noWindow\":\"Il blocco {block} rappresenta una componente della finestra «{window}», che non c'è\",\"problems.noComponent\":\"Il blocco {block} rappresenta la componente «{component}», che non c'è\",\"problems.noPortName\":\"Una porta di schema non ha nome\",\"problems.noMain\":\"Il progetto ha finestre ma nessuna finestra main\",\"run.testing\":\"Prova in corso {time}\",\"run.saveFirst\":\"Salvare prima di attivare?\",\"run.saveFirstText\":\"Un programma attivo fa girare il progetto salvato.\",\"run.alreadyActive\":\"«{name}» è già attivo\",\"run.alreadyActiveText\":\"Il programma attivo si ferma e riparte con il progetto com'è adesso.\",\"run.replace\":\"Sostituisci\",\"run.activated\":\"«{name}» è attivo\",\"run.activatedText\":\"Gira in lilOS anche con questa finestra e lilOS chiusi, finché non lo fermi dalla Home.\",\"cat.blocks.program\":\"Programma\",\"tb.args\":\"Argomenti\",\"args.title\":\"Argomenti delle prove\",\"args.text\":\"Come se il programma partisse con lilos logic run FILE seguito da questi. Gli spazi li separano; uno con degli spazi va tra virgolette.\",\"args.label\":\"Argomenti\",\"args.placeholder\":\"per esempio report.csv --verbose --port=8080 -o \\\"Il mio file.txt\\\"\",\"args.save\":\"Tieni\",\"run.closed\":\"Chiuso dal programma con il valore {value}\",\"home.intro\":\"Blocchi logici collegati tra loro: i dati passano sui collegamenti e ogni blocco ci fa qualcosa. Un progetto riunisce schemi e finestre; il motore lo fa girare in lilOS.\",\"home.new\":\"Nuovo progetto\",\"home.open\":\"Apri…\",\"home.recent\":\"Recenti\",\"home.noRecent\":\"Nessun progetto aperto finora\",\"home.programs\":\"I miei programmi\",\"home.noPrograms\":\"Niente in esecuzione: prova un progetto, o attivalo\",\"home.noEngine\":\"Il motore di Logic Studio (modulo logicstudio-engine) non è installato o non risponde.\",\"home.appstore\":\"Apri l'AppStore\",\"home.colName\":\"Programma\",\"home.colKind\":\"Tipo\",\"home.colState\":\"Stato\",\"home.colSince\":\"Da\",\"home.openProject\":\"Apri il progetto\",\"home.stop\":\"Ferma\",\"home.forget\":\"Togli\",\"home.stopQ\":\"Fermare «{name}»?\",\"home.stopText\":\"Non riparte con lilOS finché non lo attivi di nuovo.\",\"home.usage\":\"Quello che uso\",\"usage.active\":\"Programmi attivi\",\"usage.tests\":\"Prove\",\"usage.net\":\"Richieste di rete in questo minuto\",\"usage.log\":\"Registro\",\"usage.cpuMem\":\"Al massimo il {cpu}% della CPU e {mem} MB di memoria per tutti i miei programmi.\",\"map.objectsIn\":\"{n} componenti · oggetti in {list}\",\"map.noObjects\":\"{n} componenti · nessun oggetto negli schemi\",\"map.project\":\"Progetto\",\"map.main\":\"Finestra main\",\"map.links\":\"Collegamenti tra schemi\",\"map.noLinks\":\"Nessun collegamento\",\"map.hint\":\"Trascina da un'uscita di uno schema a un ingresso di un altro per collegarli. Le finestre si raggiungono con gli oggetti delle loro componenti negli schemi.\",\"options.title\":\"Opzioni del progetto\",\"options.general\":\"Generale\",\"options.windows\":\"Finestre\",\"options.consoles\":\"Console\",\"options.app\":\"L'app e le sue finestre\",\"options.name\":\"Nome\",\"options.version\":\"Versione\",\"options.versionHint\":\"Tre numeri: 1.0.0\",\"options.description\":\"Descrizione\",\"options.windowsHint\":\"Le finestre del progetto le apre lilOS. La finestra main è obbligatoria: si apre dal menu applicazioni.\",\"options.noWindows\":\"Il progetto non ha ancora finestre.\",\"options.main\":\"Finestra main\",\"options.mainHint\":\"Si cambia, non si toglie.\",\"options.window\":\"Finestra\",\"options.opensFrom\":\"Si apre da\",\"options.unlinkedHint\":\"Una finestra senza punto d'ingresso si apre solo da un'altra finestra dell'app (un pulsante con «Apri una finestra»).\",\"options.consoleList\":\"Console del progetto\",\"options.consoleName\":\"Nome\",\"options.color\":\"Colore\",\"options.keep\":\"Righe tenute\",\"options.mainConsole\":\"fissa: si rinomina, non si toglie\",\"options.remove\":\"Togli\",\"options.removeHint\":\"Togliendo una console, i suoi blocchi passano alla principale.\",\"options.newConsole\":\"Console {n}\",\"options.removeConsoleQ\":\"Togliere la console «{name}»?\",\"options.outside\":\"Fuori dall'IDE\",\"outside.all\":\"Mostrale tutte\",\"outside.all.hint\":\"ogni console si apre in una finestra quando parte il progetto\",\"outside.onInput\":\"Solo quando chiedono un dato\",\"outside.onInput.hint\":\"una console si apre quando un blocco Input (readline) aspetta\",\"outside.hidden\":\"Non mostrarle\",\"outside.hidden.hint\":\"niente sullo schermo: le righe vanno nel registro come dice «Copia nel registro», le domande prendono il valore predefinito\",\"outside.main\":\"Tutte nella console principale\",\"outside.main.hint\":\"una finestra, ogni riga con il nome della sua console\",\"options.details\":\"Dettagli\",\"options.closeAfter\":\"Chiudi la console dopo la risposta\",\"options.notify\":\"Una notifica quando una console chiede un dato e il progetto non ha finestre aperte\",\"options.copyToLog\":\"Copia nel registro del progetto\",\"log.none\":\"niente\",\"log.warnings\":\"avvisi ed errori\",\"log.all\":\"tutte le righe\",\"options.mainOpens\":\"Con «Tutte nella principale», la principale si apre\",\"mainOpens.start\":\"all'avvio\",\"mainOpens.onInput\":\"quando chiede un dato\",\"options.consoleQuota\":\"Le righe tenute in memoria contano nella tua quota di memoria; quelle copiate nel registro nella quota del registro.\",\"options.appHint\":\"Cosa condividono le finestre del progetto mentre gira: anche nell'app fatta da questo progetto.\",\"options.keepValues\":\"Una finestra riaperta mostra subito gli ultimi valori\",\"options.keepValuesHint\":\"Il motore tiene l'ultimo valore mandato a ogni componente.\",\"options.syncCopies\":\"Le copie della stessa finestra restano allineate\",\"options.syncCopiesHint\":\"La stessa finestra aperta su due dispositivi mostra gli stessi valori; un cambiamento su una si vede sull'altra.\",\"options.commandsHint\":\"Pulsanti, interruttori e cursori mandano qualcosa solo quando qualcuno li usa in una finestra aperta: quando una finestra si apre non viene «ripremuto» niente.\",\"status.window\":\"{n} componenti / {max} · {w} × {h}\",\"window.design\":\"Progetta\",\"window.preview\":\"Anteprima\",\"window.previewOf\":\"Anteprima\",\"window.window\":\"Finestra\",\"window.title\":\"Titolo\",\"window.width\":\"Larghezza (px)\",\"window.height\":\"Altezza (px)\",\"window.resizable\":\"L'utente può ridimensionarla\",\"window.resize\":\"Trascina per ridimensionare la finestra\",\"window.resizeHint\":\"Oppure trascina il bordo destro, il bordo in basso o l'angolo della finestra. La dimensione è quella del contenuto, senza la barra del titolo.\",\"window.opening\":\"All'apertura\",\"window.state\":\"Stato\",\"window.state.normal\":\"Normale\",\"window.state.maximized\":\"Estesa\",\"window.modal\":\"Finestra di dialogo\",\"window.modalHint\":\"Finché è aperta, le altre finestre dell'app aperte prima non si possono usare: un clic su di loro porta avanti questa.\",\"window.onTop\":\"Sempre in primo piano\",\"window.flag.modal\":\"Dialogo\",\"window.flag.onTop\":\"In primo piano\",\"window.opens\":\"Si apre da\",\"window.hint\":\"Aggiungi le componenti dalla tavolozza a sinistra: un clic la mette nel contenitore selezionato, trascinandola va dove mostra la linea blu.\",\"window.missing\":\"Questa componente ({type}) viene da un modulo che non è installato.\",\"window.portsHint\":\"← quello che imposta uno schema, → quello che fa l'utente. Gli schemi raggiungono la componente con il suo oggetto.\",\"window.object\":\"Oggetti negli schemi\",\"window.openObject\":\"Aprilo nello schema\",\"window.noObject\":\"Nessuno schema ha ancora il suo oggetto: senza, la componente si vede ma non fa niente.\",\"window.testObject\":\"Una finestra di test: l'oggetto delle sue componenti va nella versione di test di uno schema (apri il test, poi «Apri la versione di test»), mai nello schema del progetto.\",\"window.inSchema\":\"Nello schema\",\"window.makeObject\":\"Crea il suo oggetto\",\"window.inOtherSchema\":\"Anche nello schema\",\"window.makeObjectToo\":\"Mettilo anche in questo schema\",\"window.askTitle\":\"In quale schema va il blocco logico di «{name}»?\",\"window.askText\":\"Ogni componente UI ha il suo oggetto in uno schema: gli altri blocchi di quello schema si collegano a lui. Puoi crearlo anche dopo, in Proprietà.\",\"window.newSchema\":\"Nuovo schema…\",\"window.later\":\"Dopo\",\"window.remove\":\"Elimina la componente\",\"window.removeQ\":\"Eliminare la componente?\",\"window.removeLinked\":\"Si eliminano anche i suoi oggetti negli schemi, e sono collegati ad altri blocchi: {list}. Quei collegamenti verranno tolti.\",\"window.linkedOne\":\"«{schema}» (1 collegamento)\",\"window.linkedMany\":\"«{schema}» ({n} collegamenti)\",\"limit.components\":\"Al massimo {n} componenti per finestra\",\"action.none\":\"Niente\",\"action.open\":\"Apri una finestra\",\"action.close\":\"Chiudi questa finestra\",\"action.hint\":\"Manda anche «premuto» al suo oggetto nello schema.\",\"opt.size.small\":\"piccolo\",\"opt.size.normal\":\"normale\",\"opt.size.title\":\"titolo\",\"opt.align.start\":\"inizio\",\"opt.align.center\":\"centro\",\"opt.align.end\":\"fine\",\"opt.align.stretch\":\"tutta la larghezza\",\"opt.variant.primary\":\"principale\",\"opt.variant.normal\":\"normale\",\"opt.variant.danger\":\"pericolo\",\"opt.color.green\":\"verde\",\"opt.color.red\":\"rosso\",\"opt.color.yellow\":\"giallo\",\"opt.color.blue\":\"blu\",\"opt.fit.contain\":\"tutta l'immagine\",\"opt.fit.cover\":\"riempi lo spazio\",\"opt.kind.date\":\"data\",\"opt.kind.time\":\"ora\",\"opt.kind.datetime-local\":\"data e ora\",\"opt.kind.file\":\"un file\",\"opt.kind.folder\":\"una cartella\",\"opt.kind.line\":\"linea\",\"opt.kind.space\":\"spazio\",\"home.openWindow\":\"Apri la finestra\",\"tb.createApp\":\"Crea app…\",\"app.title\":\"Crea un'app da «{name}»\",\"app.text\":\"L'app ha le finestre del progetto e usa il motore di questo lilOS. Per ora non si installa: gira dalla sua cartella, solo per te, mentre le sue finestre sono aperte.\",\"app.where\":\"Il pacchetto va in {folder}<id>: apri il suo file .lsapp per eseguirla di nuovo.\",\"app.folder\":\"App create\",\"app.id\":\"Id\",\"app.badId\":\"Lettere minuscole, cifre e -, iniziando con una lettera\",\"app.version\":\"Versione\",\"app.description\":\"Descrizione\",\"app.icon\":\"Icona\",\"app.color\":\"Colore\",\"app.color.green\":\"verde\",\"app.color.blue\":\"blu\",\"app.color.violet\":\"viola\",\"app.color.teal\":\"verde acqua\",\"app.color.orange\":\"arancione\",\"app.color.red\":\"rosso\",\"app.create\":\"Crea\",\"app.createRun\":\"Crea ed esegui\",\"app.done\":\"«{name}» è pronta\",\"app.doneText\":\"Il pacchetto è in {path}. Apri il suo file .lsapp per eseguirla.\",\"app.failed\":\"Non si è potuta creare l'app\",\"app.appName\":\"Nome dell'app\",\"kind.app\":\"App (non installata)\",\"kind.cli\":\"Riga di comando\",\"kind.suite\":\"Test\",\"tb.docs\":\"Documentazione\",\"menu.docs\":\"Documentazione\",\"menu.docsSchema\":\"Documentazione dell'editor degli schemi\",\"menu.docsWindow\":\"Documentazione dell'editor delle finestre\",\"menu.openObject\":\"Mostra il suo oggetto nello schema\",\"palette.add\":\"Aggiungi\",\"docs.title\":\"Documentazione di Logic Studio\",\"docs.back\":\"Indietro (Alt+←)\",\"docs.forward\":\"Avanti (Alt+→)\",\"docs.home\":\"Pagina iniziale\",\"docs.search\":\"Cerca nella documentazione\",\"docs.contents\":\"Indice\",\"docs.loading\":\"Caricamento…\",\"docs.failed\":\"Non è stato possibile leggere la pagina: {error}\",\"docs.missingTitle\":\"Pagina non trovata\",\"docs.missingType\":\"«{name}» ({type}) non ha ancora una pagina di documentazione.\",\"docs.missing\":\"Non c'è nessuna pagina all'indirizzo «{address}».\",\"docs.packIndex\":\"Vai alla pagina del modulo\",\"docs.ide\":\"Guida dell'IDE\",\"docs.overview\":\"Panoramica\",\"docs.noResults\":\"Nessun risultato.\",\"group.run\":\"Run\",\"group.name\":\"Gruppo\",\"group.blocks\":\"{n} blocchi\",\"group.thread\":\"Thread\",\"group.collapse\":\"Comprimi\",\"group.expand\":\"Espandi\",\"group.runOff\":\"Run non è collegata: i blocchi del gruppo non partono\",\"group.runOn\":\"Run è collegata ({n}): a ogni impulso il gruppo riparte, dai blocchi che partono da soli (come Valore)\",\"group.runInside\":\"Dentro il gruppo, Run manda il suo impulso a {n} porte\",\"group.make\":\"Raggruppa\",\"group.addTo\":\"Aggiungi al gruppo\",\"group.takeOut\":\"Togli dal gruppo\",\"group.rename\":\"Rinomina il gruppo\",\"group.threadToggle\":\"Esegui in un thread a parte\",\"group.ungroup\":\"Sciogli il gruppo\",\"group.remove\":\"Elimina il gruppo e i suoi blocchi\",\"group.manySel\":\"{blocks} blocchi e {groups} gruppi selezionati\",\"group.collapsedField\":\"Compresso in un blocco\",\"group.threadField\":\"Esegui in un thread a parte\",\"group.threadHint\":\"I blocchi del gruppo girano a parte dal resto del programma: un blocco lento non rallenta gli altri. Ogni thread ha metà della tua quota di memoria.\",\"group.threadNo\":\"Ingressi e Uscite di schema e oggetti della UI non possono stare in un gruppo con un thread a parte: il motore rifiuta lo schema.\",\"group.exposed\":\"Porte esposte\",\"group.noExposed\":\"Nessuna porta esposta: niente fuori dal gruppo raggiunge i suoi blocchi.\",\"group.exposeHint\":\"Per esporre una porta collegala da fuori del gruppo, oppure usa il pulsante accanto al suo occhio nelle proprietà del blocco.\",\"group.expose\":\"Esponi fuori dal gruppo\",\"group.unexpose\":\"Non esporre\",\"group.unexposeQ\":\"Non esporre più «{name}»?\",\"group.inGroup\":\"Nel gruppo «{name}»\",\"group.show\":\"Mostra il gruppo\",\"settings.loading\":\"Lettura…\",\"settings.noEngine\":\"Il motore di Logic Studio (modulo logicstudio-engine) non è installato o non risponde.\",\"settings.mine.label\":\"Il mio uso\",\"settings.mine.usage\":\"Quello che usano i miei programmi\",\"settings.mine.programs\":\"I miei programmi\",\"settings.admin.title\":\"Amministrazione\",\"settings.admin.where\":\"Limiti, quote, programmi di tutti e hardware\",\"settings.admin.whereHint\":\"Quello che gli amministratori decidono per tutti gli utenti di Logic Studio è in Pannello di controllo → Logic Studio.\",\"settings.admin.open\":\"Apri il Pannello di controllo\",\"settings.active\":\"Programmi attivi\",\"settings.activeHint\":\"Girano anche a lilOS chiuso.\",\"settings.tests\":\"Prove in corso\",\"settings.testsHint\":\"Una prova si ferma da sola dopo {min} minuti.\",\"settings.net\":\"Richieste di rete in questo minuto\",\"settings.log\":\"Registro\",\"settings.cpuMem\":\"CPU e memoria\",\"settings.cpuMemValue\":\"al massimo {cpu}% · {mem} MB\",\"settings.noPrograms\":\"Nessun programma\",\"settings.program\":\"Programma\",\"settings.kind\":\"Tipo\",\"settings.state\":\"Stato\",\"settings.since\":\"Da\",\"settings.kind.test\":\"Prova\",\"settings.kind.active\":\"Attivo\",\"settings.state.starting\":\"Si avvia\",\"settings.state.running\":\"In esecuzione\",\"settings.state.stopped\":\"Fermo\",\"settings.state.failed\":\"Fermo per un errore\",\"settings.state.waiting\":\"Aspetta un modulo\",\"settings.stop\":\"Ferma\",\"settings.stopConfirm\":\"Fermalo\",\"settings.forget\":\"Togli\",\"settings.packages.label\":\"Moduli\",\"settings.packages.title\":\"Moduli di blocchi e componenti\",\"settings.packages.counts\":\"{blocks} blocchi · {components} componenti\",\"settings.packages.more\":\"Altri moduli\",\"settings.packages.moreHint\":\"Blocchi e componenti nuovi arrivano con i moduli di Logic Studio: installali dal Marketplace.\",\"settings.kind.app\":\"App (non installata)\",\"settings.kind.cli\":\"Riga di comando\",\"settings.kind.suite\":\"Test\",\"settings.title\":\"Impostazioni di Logic Studio\",\"settings.mine.description\":\"Quanto usano i tuoi programmi della tua quota, e i tuoi programmi.\",\"settings.packages.description\":\"I moduli di blocchi e componenti che vedi: i tuoi e quelli installati per tutti.\",\"home.settings\":\"Impostazioni\",\"pw.foot\":\"Clic: aggiungi · Trascina nell'editor · F1: guida\",\"pw.searchIn\":\"Cerca in {group}…\",\"pw.searchAllBlocks\":\"Cerca in tutti i blocchi…\",\"pw.searchAllComponents\":\"Cerca in tutti i componenti…\",\"pw.scopeGroup\":\"Cerca solo in {group}\",\"pw.scopeAll\":\"Cerca ovunque\",\"pw.groups\":\"Gruppi\",\"pw.count\":\"{groups} gruppi · {items}\",\"pw.open\":\"Apri ›\",\"pw.noMatch\":\"Nessun risultato per «{q}»\",\"pw.noMatchIn\":\"Nessun risultato per «{q}» in {group}\",\"pw.alsoElsewhere\":\"Anche in altri gruppi: {n}\",\"pw.searchEverywhere\":\"Cerca ovunque\",\"settings.palette.label\":\"Blocchi e componenti\",\"settings.palette.description\":\"Dove scegli i blocchi degli schemi e i componenti delle finestre, e come li vedi.\",\"settings.palette.where\":\"Dove sono\",\"settings.palette.show\":\"Mostra blocchi e componenti\",\"settings.palette.panel\":\"In una sidebar, come elenco\",\"settings.palette.window\":\"In una finestra, come icone\",\"settings.palette.panelHint\":\"Un elenco per categorie, una scheda delle sidebar: trascinala dove preferisci.\",\"settings.palette.windowHint\":\"Gruppi e icone in una finestra a parte: la scheda Blocchi staccata. «Riaggancia» nella finestra la rimette nella sua sidebar. Ctrl+B la apre e la chiude.\",\"settings.palette.windowTitle\":\"La finestra\",\"settings.palette.iconSize\":\"Dimensione delle icone\",\"settings.palette.size.s\":\"Piccole\",\"settings.palette.size.m\":\"Medie\",\"settings.palette.size.l\":\"Grandi\",\"settings.palette.names\":\"Nome sotto l'icona\",\"settings.palette.namesHint\":\"Molti blocchi hanno la stessa icona: senza il nome si confondono\",\"settings.palette.onTop\":\"Sempre in primo piano\",\"settings.palette.onTopHint\":\"La finestra non finisce dietro l'editor\",\"settings.palette.autoOpen\":\"Apri da sola\",\"settings.palette.autoOpenHint\":\"Quando apri uno schema o una finestra del progetto\",\"settings.panels.label\":\"Pannelli\",\"settings.panels.description\":\"Quando le sidebar si aprono da sole, e la disposizione delle loro schede.\",\"settings.panels.title\":\"Sidebar che si aprono da sole\",\"settings.panels.auto\":\"Apri le sidebar quando servono\",\"settings.panels.autoHint\":\"Proprietà e le console partono ridotte: una sidebar ridotta si apre quando selezioni un blocco, un collegamento, una componente o un elemento della mappa (Proprietà) o quando arriva una riga (una console). Domande e problemi la aprono sempre; una scheda chiusa resta chiusa, tranne una console che fa una domanda. Se lo spegni, le sidebar restano come le lasci.\",\"settings.schemas.label\":\"Schemi\",\"settings.schemas.description\":\"Come gli schemi mostrano i valori, i collegamenti e i colori dei tipi.\",\"settings.schemas.values\":\"Valori durante la prova\",\"settings.schemas.portValues\":\"Valori sulle porte\",\"settings.schemas.portValuesHint\":\"L'ultimo valore arrivato a un ingresso, accanto al suo nome.\",\"settings.schemas.linkValues\":\"Valori sui collegamenti\",\"settings.schemas.linkValuesHint\":\"Un'etichetta a metà di ogni collegamento con l'ultimo valore passato. Con i valori sulle porte o sui collegamenti, il valore compare anche passando il mouse su un collegamento.\",\"settings.schemas.hidden\":\"Valori nascosti\",\"settings.schemas.hiddenHint\":\"Con tutti e due spenti i valori non si vedono da nessuna parte, nemmeno passando il mouse su un collegamento: il motore non li manda nemmeno, e la prova lavora meno.\",\"settings.schemas.links\":\"Collegamenti\",\"settings.schemas.arrows\":\"Direzione dei collegamenti\",\"settings.schemas.arrowsHint\":\"Piccole frecce indicano in che verso passa il valore: a 20 px dai blocchi visibili, a 50 px dal bordo della vista dal lato di un blocco fuori vista.\",\"settings.schemas.flow\":\"Collegamenti animati\",\"settings.schemas.flowHint\":\"Durante la prova, il tratteggio dei collegamenti su cui è passato un valore scorre nel verso del valore. Spento: il tratteggio sta fermo.\",\"settings.schemas.colors\":\"Colori dei tipi\",\"settings.schemas.type.number\":\"Numero\",\"settings.schemas.type.bool\":\"Booleano\",\"settings.schemas.type.text\":\"Testo\",\"settings.schemas.type.object\":\"Oggetto\",\"settings.schemas.type.list\":\"Lista\",\"settings.schemas.type.matrix\":\"Matrice\",\"settings.schemas.type.any\":\"Qualsiasi\",\"settings.schemas.type.pulse\":\"Impulso\",\"settings.schemas.type.error\":\"Errore\",\"settings.schemas.reset\":\"Colori di partenza\",\"settings.schemas.resetHint\":\"I colori di tutti i tipi tornano quelli di partenza.\",\"settings.schemas.resetButton\":\"Ripristina i colori\",\"settings.palette.openNow\":\"La finestra dei blocchi\",\"settings.palette.openButton\":\"Apri\",\"cmd.save\":\"Salva tutto\",\"cmd.test\":\"Prova o ferma\",\"cmd.docs\":\"Documentazione\",\"cmd.palette\":\"Mostra o nascondi Blocchi\",\"bar.file\":\"File\",\"bar.home\":\"Home\",\"bar.undo\":\"Annulla\",\"bar.run\":\"Esegui\",\"bar.view\":\"Visualizza\",\"bar.help\":\"Aiuto\",\"bar.new\":\"Nuovo\",\"bar.open\":\"Apri\",\"bar.save\":\"Salva\",\"bar.tab\":\"Scheda\",\"bar.newProject\":\"Nuovo progetto…\",\"bar.openProject\":\"Apri progetto…\",\"bar.recent\":\"Apri recenti\",\"bar.saveAll\":\"Salva tutto\",\"bar.closeTab\":\"Chiudi scheda\",\"bar.test\":\"Prova\",\"bar.service\":\"Servizio\",\"bar.zoom\":\"Zoom\",\"bar.leftPanel\":\"Sidebar sinistra\",\"bar.rightPanel\":\"Sidebar destra\",\"bar.consoles\":\"Sidebar in basso\",\"bar.panels\":\"Pannelli\",\"bar.links\":\"Collegamenti\",\"bar.portValues\":\"Valori sulle porte\",\"bar.linkValues\":\"Valori sui collegamenti\",\"bar.linkArrows\":\"Direzione\",\"bar.linkFlow\":\"Animazione\",\"bar.goTo\":\"Vai a\",\"bar.guide.schema\":\"Guida degli schemi\",\"bar.guide.window\":\"Guida delle finestre\",\"bar.guide.map\":\"Guida dei progetti\",\"bar.guideIde\":\"Guida di Logic Studio\",\"bar.shortcuts\":\"Scorciatoie da tastiera\",\"bar.selection\":\"Selezione\",\"bar.remove\":\"Elimina\",\"bar.blocks\":\"Blocchi\",\"bar.addBlock\":\"Aggiungi blocco\",\"bar.components\":\"Componenti\",\"bar.addComponent\":\"Aggiungi componente\",\"bar.arrange\":\"Disponi\",\"bar.mode\":\"Modalità\",\"bar.project\":\"Progetto\",\"bar.ctx.block\":\"Blocco\",\"bar.ctx.link\":\"Collegamento\",\"bar.ctx.component\":\"Componente\",\"bar.ctx.element\":\"Elemento\",\"bar.group\":\"Gruppo\",\"bar.blockDocs\":\"Documentazione del blocco\",\"bar.removeBlocks\":\"Elimina\",\"bar.groupCollapsed\":\"Ridotto\",\"bar.groupDocs\":\"Documentazione dei gruppi\",\"bar.linkDocs\":\"Documentazione dei collegamenti\",\"bar.componentDocs\":\"Documentazione del componente\",\"clip.group\":\"Appunti\",\"clip.cut\":\"Taglia\",\"clip.copy\":\"Copia\",\"clip.paste\":\"Incolla\",\"clip.pasteHere\":\"Incolla qui\",\"cat.blocks.templates\":\"Template\",\"cat.components.templates\":\"Template\",\"tpl.group\":\"Template\",\"tpl.pack\":\"Template\",\"tpl.saveAs\":\"Salva come template…\",\"tpl.saveWindow\":\"Salva la finestra come template…\",\"tpl.saveSelection\":\"Salva la selezione come template…\",\"tpl.saveSelectionShort\":\"Salva come template\",\"tpl.saveProject\":\"Salva il progetto come template…\",\"tpl.manager\":\"I miei template\",\"tpl.saveTitle\":\"Salva come template\",\"tpl.name\":\"Nome\",\"tpl.description\":\"Descrizione\",\"tpl.category\":\"Categoria\",\"tpl.noCategory\":\"— nessuna —\",\"tpl.replaceQ\":\"Sostituire il template «{name}»?\",\"tpl.replaceText\":\"In questa categoria c'è già un template con questo nome: viene sostituito da quello nuovo.\",\"tpl.replace\":\"Sostituisci\",\"tpl.saved\":\"Template «{name}» salvato.\",\"tpl.saveFailed\":\"Non si è potuto salvare il template\",\"tpl.useFailed\":\"Non si è potuto usare il template\",\"tpl.openFailed\":\"Non si è potuto aprire il template\",\"tpl.notTemplate\":\"Non è un template di Logic Studio (.lstpl)\",\"tpl.gone\":\"Il file del template non c'è più\",\"tpl.tooBig\":\"Il file del template è troppo grande\",\"tpl.warn.secrets\":{\"one\":\"La password di 1 blocco non viene salvata: la si scrive di nuovo dove si usa il template.\",\"other\":\"Le password di {n} blocchi non vengono salvate: le si scrive di nuovo dove si usa il template.\"},\"tpl.warn.linkOne\":\"1 collegamento verso blocchi fuori dalla selezione non viene salvato.\",\"tpl.warn.links\":\"{n} collegamenti verso blocchi fuori dalla selezione non vengono salvati.\",\"tpl.warn.objects\":\"Gli oggetti delle componenti UI, dove non vanno bene, avranno Finestra e Componente da scegliere di nuovo.\",\"tpl.warn.resources\":\"Troppo grandi per il template (oltre 10 MB in tutto), lasciati fuori: {list}\",\"tpl.warn.opens\":\"I pulsanti che aprono un'altra finestra non fanno niente dove il progetto non ha una finestra con quel nome.\",\"tpl.note.components\":{\"one\":\"1 oggetto di una componente UI ha la componente da scegliere di nuovo (Proprietà).\",\"other\":\"{n} oggetti di componenti UI hanno la componente da scegliere di nuovo (Proprietà).\"},\"tpl.note.consoles\":\"Console che questo progetto non ha, al loro posto c'è la principale: {list}.\",\"tpl.note.missing\":\"Moduli non installati (i loro blocchi sono tratteggiati): {list}.\",\"tpl.note.actions\":{\"one\":\"1 pulsante apriva una finestra che questo progetto non ha: ora non fa niente.\",\"other\":\"{n} pulsanti aprivano una finestra che questo progetto non ha: ora non fanno niente.\"},\"tpl.note.noResources\":\"Uno schema da solo non ha la cartella risorse/: le immagini del template non sono state copiate.\",\"tpl.sum.blocks\":{\"one\":\"1 blocco\",\"other\":\"{n} blocchi\"},\"tpl.sum.groups\":{\"one\":\"1 gruppo\",\"other\":\"{n} gruppi\"},\"tpl.sum.links\":{\"one\":\"1 collegamento\",\"other\":\"{n} collegamenti\"},\"tpl.sum.components\":{\"one\":\"1 componente\",\"other\":\"{n} componenti\"},\"tpl.sum.schemas\":{\"one\":\"1 schema\",\"other\":\"{n} schemi\"},\"tpl.sum.windows\":{\"one\":\"1 finestra\",\"other\":\"{n} finestre\"},\"tpl.sum.files\":{\"one\":\"1 file di risorse/\",\"other\":\"{n} file di risorse/\"},\"tpl.addQ\":\"Aggiungere il template «{name}» ai tuoi?\",\"tpl.add\":\"Aggiungi\",\"tpl.filters\":\"Mostra\",\"tpl.import\":\"Importa…\",\"tpl.showFolder\":\"Apri la cartella\",\"tpl.all\":\"Tutti\",\"tpl.categories\":\"Categorie\",\"tpl.none\":\"Nessun template per ora. Salvane uno con «Salva come template…» da uno schema, una finestra o il progetto.\",\"tpl.kind.test\":\"Test\",\"tpl.kinds.test\":\"Test\",\"tpl.kind.testScenario\":\"Scenario di test\",\"tpl.kinds.testScenario\":\"Scenari di test\",\"tpl.kind.testCases\":\"Tabella dei casi\",\"tpl.kinds.testCases\":\"Tabelle dei casi\",\"tpl.useHint.test\":\"Apri un progetto per farne un test (Nuovo test → Parti da).\",\"tpl.useHint.testScenario\":\"Apri un test per aggiungerci lo scenario.\",\"tpl.useHint.testCases\":\"Apri un test per aggiungerci la tabella dei casi.\",\"tplt.category\":\"Test\",\"tplt.startEmpty\":\"Un test vuoto\",\"tplt.builtin\":\"Di serie\",\"tplt.fromTemplate\":\"Da template…\",\"tplt.addScenario\":\"Aggiungi uno scenario da un template\",\"tplt.addCases\":\"Aggiungi colonne e casi da un template\",\"tplt.noneOfKind\":\"Nessun template di questo tipo per ora\",\"tplt.askTitle\":\"Usa «{name}»\",\"tplt.askText\":\"Scegli che cosa è in questo progetto ogni segnaposto del template.\",\"tplt.rules\":\"Sostituzioni → regole\",\"tplt.rulesHint\":\"In un altro progetto il template fa così con ogni blocco di quel tipo.\",\"tplt.everyBlock\":\"Ogni blocco\",\"tplt.becomes\":\"diventa\",\"tplt.keepReal\":\"Resta vero\",\"tplt.placeholders\":\"Segnaposti\",\"tplt.placeholdersHint\":\"I blocchi a cui puntano i passi: si scelgono quando il template si usa.\",\"tplt.values\":\"Valori\",\"tplt.valuesHint\":\"Dai un nome a un valore per sceglierlo quando il template si usa; senza nome resta così.\",\"tplt.valueName\":\"Segnaposto\",\"tplt.valueFixed\":\"fisso\",\"tplt.warn.conflicts\":\"Blocchi dello stesso tipo sono sostituiti in modi diversi ({list}): la regola prende il primo.\",\"tplt.warn.leftOut\":\"I blocchi aggiunti nelle versioni di test, gli schemi del modello e i collegamenti tra schemi non entrano nel template.\",\"tplt.warn.probes\":\"Alcuni passi verificano una sonda: nel progetto dove usi il template aggiungi una sonda con lo stesso nome.\",\"tplt.sum.rules\":{\"one\":\"1 regola\",\"other\":\"{n} regole\"},\"tplt.sum.placeholders\":{\"one\":\"1 segnaposto\",\"other\":\"{n} segnaposti\"},\"tplt.ph.sensor\":\"Sensore simulato\",\"tplt.ph.remote\":\"Valore letto dalla rete (sensore simulato)\",\"tplt.ph.output\":\"Uscita da tenere d'occhio\",\"tplt.ph.input\":\"Ingresso dei casi\",\"tplt.ph.value\":\"Valore vero del sensore\",\"tplt.ph.expected\":\"Uscita attesa\",\"tplt.ph.seconds\":\"Secondi di ogni guasto\",\"tplt.ph.down\":\"Secondi senza rete\",\"tplt.ph.back\":\"Secondi per tornare\",\"tplt.ph.mean\":\"Valore medio della giornata\",\"tplt.ph.swing\":\"Escursione (±)\",\"tplt.b.noisy\":\"Sensore rumoroso\",\"tplt.b.noisy.text\":\"Rumore e picchi su un sensore simulato: l'uscita deve restare come atteso.\",\"tplt.b.noisy.s1\":\"Rumore\",\"tplt.b.noisy.s2\":\"Picco\",\"tplt.b.network\":\"Rete che cade e torna\",\"tplt.b.network.text\":\"Un valore letto dalla rete smette di arrivare per un po': quando torna, l'uscita deve muoversi di nuovo.\",\"tplt.b.cases\":\"Tabella di casi\",\"tplt.b.cases.text\":\"Una tabella per partire: un ingresso, un'uscita, tre casi da completare.\",\"tplt.b.day\":\"Giornata accelerata\",\"tplt.b.day.text\":\"Una giornata di un sensore (giorno e notte) a ×100: alla fine l'uscita deve essere come atteso.\",\"tpl.noneHere\":\"Nessuno qui.\",\"tpl.broken\":\"File non leggibile\",\"tpl.use\":\"Usa\",\"tpl.editDescription\":\"Descrizione…\",\"tpl.moveTo\":\"Categoria…\",\"tpl.showFile\":\"Mostra nel File Manager\",\"tpl.pick\":\"Scegli un template.\",\"tpl.kindLabel\":\"Tipo\",\"tpl.uses\":\"Usa\",\"tpl.savedAt\":\"Salvato\",\"tpl.file\":\"File\",\"tpl.useHint.fragment\":\"Apri uno schema per metterlo lì.\",\"tpl.useHint.schema\":\"Apri uno schema per metterlo lì, o sceglilo in Nuovo schema.\",\"tpl.useHint.window\":\"Apri una finestra in Progetta per metterci le sue componenti, o sceglilo in Nuova finestra.\",\"tpl.useHint.windowPart\":\"Apri una finestra in Progetta per metterlo lì.\",\"tpl.nameTaken\":\"In questa categoria c'è già un template con questo nome\",\"tpl.removeQ\":\"Eliminare il template «{name}»?\",\"tpl.removeText\":\"Il suo file va nel cestino.\",\"tpl.startFrom\":\"Parti da\",\"ptype.label\":\"Tipo di progetto\",\"ptype.choose\":\"Tipo di progetto o template di progetto\",\"ptype.types\":\"Tipi di progetto\",\"ptype.templates\":\"Template di progetto\",\"ptype.open\":\"App con finestre\",\"ptype.open.hint\":\"Le sue finestre si aprono dal menu applicazioni; «Crea app…» ne fa un'app di lilOS.\",\"ptype.service\":\"Servizio\",\"ptype.service.hint\":\"Senza finestre: «Attiva» lo fa girare nel kernel, anche con lilOS chiuso nel browser, e riparte con lilOS.\",\"ptype.cli\":\"Programma da riga di comando\",\"ptype.cli.hint\":\"Riceve argomenti e restituisce un valore (Exit): si esegue da un terminale con lilos logic run.\",\"ptype.service.appTitle\":\"«{name}» è un servizio\",\"ptype.service.appText\":\"Un servizio non ha un'app da aprire: «Attiva» lo fa girare nel kernel, anche con lilOS chiuso. Puoi fare l'app lo stesso, se il progetto ha delle finestre.\",\"ptype.cli.appTitle\":\"«{name}» è un programma da riga di comando\",\"ptype.cli.appText\":\"Eseguilo da un terminale:\\n\\n{command} ARGOMENTI…\\n\\nPuoi fare l'app lo stesso, se il progetto ha delle finestre.\",\"ptype.appAnyway\":\"Crea l'app lo stesso\",\"tpl.startEmptySchema\":\"Schema vuoto\",\"tpl.startEmptyWindow\":\"Finestra vuota\",\"tpl.kind.fragment\":\"Parte di schema\",\"tpl.kinds.fragment\":\"Parti di schema\",\"tpl.kind.schema\":\"Schema\",\"tpl.kinds.schema\":\"Schemi\",\"tpl.kind.window\":\"Finestra\",\"tpl.kinds.window\":\"Finestre\",\"tpl.kind.windowPart\":\"Parte di finestra\",\"tpl.kinds.windowPart\":\"Parti di finestra\",\"tpl.kind.project\":\"Progetto\",\"tpl.kinds.project\":\"Progetti\",\"model.noGrow\":\"Questo non permette di aggiungere porte\",\"model.maxAdded\":\"Al massimo {n} porte aggiunte\",\"model.unknownBlock\":\"Blocco sconosciuto\",\"model.onlyAdded\":\"Si possono togliere solo le porte aggiunte\",\"model.notSchema\":\"Questo non è uno schema di Logic Studio (.lsch)\",\"model.notWindow\":\"Questa non è una finestra di Logic Studio (.lsui)\",\"model.notProject\":\"Questo non è un progetto di Logic Studio (.lsproj)\",\"model.intoContainer\":\"I componenti vanno solo dentro un contenitore\",\"model.unknownComponent\":\"Componente sconosciuto\",\"model.mainConsole\":\"La console principale non si può togliere\",\"model.error\":\"Exception\",\"model.missing\":\"Il modulo non c'è\",\"liveConsole.hint\":\"Invio manda · Esc annulla\",\"liveConsole.answer\":\"Risposta\",\"liveConsole.text\":\"testo\",\"liveConsole.number\":\"numero\",\"liveConsole.bool\":\"booleano\",\"liveConsole.key\":\"un tasto\",\"host.consoleTitle\":\"Console {name}\",\"host.consoleAll\":\"Console\",\"host.noWindows\":\"{name} non ha finestre\",\"host.notRunning\":\"{name} non è in esecuzione: attivalo in Logic Studio\",\"host.gone\":\"Il programma non c'è più\",\"host.badApp\":\"Questa non è un'app creata da Logic Studio, oppure mancano i suoi file\",\"host.consentTitle\":\"Eseguire «{name}»?\",\"host.consentText\":\"Questa app è stata fatta con Logic Studio e gira a tuo nome. Può:\",\"host.consentFrom\":\"Da {path}. Eseguila solo se ti fidi di chi l'ha fatta.\",\"host.capFiles\":\"leggere e cambiare i tuoi file\",\"host.capNet\":\"fare richieste su internet\",\"host.capNotify\":\"mandarti notifiche\",\"host.capEvents\":\"mandare eventi al tuo lilOS\",\"host.capHardware\":\"usare l’hardware del computer su cui gira lilOS (porte seriali, USB, webcam, audio…)\",\"host.run\":\"Esegui\",\"host.cancel\":\"Annulla\",\"host.appFailed\":\"{name} non è partito: {error}\",\"cp.label\":\"Logic Studio\",\"cp.description\":\"Per gli amministratori: limiti, quote, programmi e hardware di tutti gli utenti di Logic Studio.\",\"cp.loading\":\"Lettura…\",\"cp.noEngine\":\"Il motore di Logic Studio (modulo logicstudio-engine) non è installato o non risponde.\",\"cp.noSettings\":\"Solo un amministratore vede le impostazioni del motore.\",\"cp.noPrograms\":\"Nessun programma\",\"cp.program\":\"Programma\",\"cp.user\":\"Utente\",\"cp.kind\":\"Tipo\",\"cp.state\":\"Stato\",\"cp.since\":\"Da\",\"cp.kind.test\":\"Prova\",\"cp.kind.active\":\"Attivo\",\"cp.state.starting\":\"Si avvia\",\"cp.state.running\":\"In esecuzione\",\"cp.state.stopped\":\"Fermo\",\"cp.state.failed\":\"Fermo per un errore\",\"cp.state.waiting\":\"Aspetta un modulo\",\"cp.stop\":\"Ferma\",\"cp.stopConfirm\":\"Fermalo\",\"cp.forget\":\"Togli\",\"cp.limits.label\":\"Limiti\",\"cp.limits.all\":\"Per tutti gli utenti\",\"cp.limits.schemas\":\"Schemi\",\"cp.limits.projects\":\"Progetti\",\"cp.limits.when\":\"Quando contano\",\"cp.limits.whenHint\":\"Per i programmi che partono da ora: quelli in esecuzione tengono i limiti con cui sono partiti.\",\"cp.quota.label\":\"Quote\",\"cp.quota.defaults\":\"Quote di ogni utente\",\"cp.quota.users\":\"Le quote di un utente\",\"cp.quota.usersHint\":\"Vuoto: la quota di ogni utente (in grigio). Un numero: quella sua.\",\"cp.quota.maxActive\":\"Attivi\",\"cp.quota.maxTests\":\"Prove\",\"cp.quota.cpuPercent\":\"CPU %\",\"cp.quota.memoryMb\":\"Memoria MB\",\"cp.quota.netPerMinute\":\"Richieste/min\",\"cp.quota.logMb\":\"Registro MB\",\"cp.reset\":\"Predefinita\",\"cp.running.label\":\"In esecuzione\",\"cp.running.title\":\"Programmi di tutti gli utenti\",\"cp.hw.label\":\"Hardware\",\"cp.hw.missing\":\"Il modulo Hardware non è installato\",\"cp.hw.missingHint\":\"Installa il modulo Hardware dal Marketplace di Logic Studio, per tutti, per far usare ai blocchi porte seriali, USB, webcam, audio e gli altri dispositivi di questo computer.\",\"cp.hw.error\":\"Il modulo Hardware non risponde\",\"cp.hw.everybody\":\"Permesso a tutti\",\"cp.hw.admins\":\"Amministratori\",\"cp.hw.adminsHint\":\"Gli amministratori possono sempre usare ogni dispositivo. Gli altri solo quello che è acceso qui o permesso a loro qui sotto.\",\"cp.hw.perUser\":\"Permesso a un utente\",\"cp.hw.perUserHint\":\"«Come tutti» segue gli interruttori qui sopra; «Sì» e «No» decidono solo per quell'utente.\",\"cp.hw.noUsers\":\"Non ci sono utenti oltre agli amministratori.\",\"cp.hw.asAll\":\"Come tutti\",\"cp.hw.yes\":\"Sì\",\"cp.hw.no\":\"No\",\"cp.hw.tools\":\"Trovati su questo computer\",\"cp.hw.found\":\"Trovato\",\"cp.hw.notFound\":\"Non trovato\",\"cp.hw.library\":\"Libreria del modulo\",\"cp.hw.tool\":\"Programma del sistema\",\"cp.hw.refresh\":\"Cerca di nuovo\",\"cp.hw.refreshHint\":\"Dopo aver installato un programma (per esempio ffmpeg) o collegato un dispositivo.\",\"cp.hw.refreshButton\":\"Cerca di nuovo\",\"cp.hw.class.serial\":\"Porte seriali\",\"cp.hw.class.usb\":\"USB\",\"cp.hw.class.hid\":\"Dispositivi HID\",\"cp.hw.class.camera\":\"Webcam\",\"cp.hw.class.audio\":\"Audio\",\"cp.hw.class.midi\":\"MIDI\",\"cp.hw.class.system\":\"Informazioni di sistema\",\"cp.hw.class.gpio\":\"GPIO e I²C\",\"cp.hw.classHint.serial\":\"Porte COM e adattatori USB-seriale: leggere, scrivere, DTR e RTS.\",\"cp.hw.classHint.usb\":\"Elenco dei dispositivi USB, eventi di collegamento e scollegamento, trasferimenti diretti.\",\"cp.hw.classHint.hid\":\"Gamepad, lettori di badge, schede su misura: leggere e scrivere report.\",\"cp.hw.classHint.camera\":\"Foto, fotogrammi e video dalle webcam (serve ffmpeg).\",\"cp.hw.classHint.audio\":\"Suoni e toni, sintesi vocale, registrazione, livello del microfono, volume di sistema.\",\"cp.hw.classHint.midi\":\"Messaggi MIDI in ingresso e in uscita.\",\"cp.hw.classHint.system\":\"CPU, memoria, temperature, batteria, dischi, interfacce di rete, stampanti.\",\"cp.hw.classHint.gpio\":\"Piedini e bus I²C (solo Linux, per esempio un Raspberry Pi).\",\"cp.kind.app\":\"App (non installata)\",\"cp.kind.cli\":\"Riga di comando\",\"cp.kind.suite\":\"Test\",\"cp.group.mine\":\"Generale\",\"cp.group.admin\":\"Amministrazione\",\"cp.limits.description\":\"I limiti del motore, uguali per tutti gli utenti.\",\"cp.quota.description\":\"Quanto può usare ogni utente: le quote di tutti e quelle di un singolo utente.\",\"cp.running.description\":\"I programmi di tutti gli utenti, da fermare.\",\"cp.hw.description\":\"Chi può usare quali dispositivi di questo computer con i blocchi Hardware.\",\"cp.mods.label\":\"Moduli\",\"cp.mods.all\":\"Per tutti\",\"cp.mods.allHint\":\"I moduli di Logic Studio installati per ogni utente. Gli amministratori li installano dal Marketplace di Logic Studio.\",\"cp.mods.module\":\"Modulo\",\"cp.mods.version\":\"Versione\",\"cp.mods.state\":\"Stato\",\"cp.mods.running\":\"Attivo\",\"cp.mods.failed\":\"Non partito\",\"cp.mods.stopped\":\"Fermo\",\"cp.mods.newer\":\"{version} disponibile\",\"cp.mods.update\":\"Aggiorna\",\"cp.mods.remove\":\"Rimuovi\",\"cp.mods.removeConfirm\":\"Rimuoverlo per tutti?\",\"cp.mods.none\":\"Nessun modulo installato per tutti\",\"cp.mods.market\":\"Apri il Marketplace\",\"cp.mods.users\":\"Installati dagli utenti per sé\",\"cp.mods.usersHint\":\"Ogni utente può installare moduli solo per sé, dalle fonti accese dagli amministratori.\",\"cp.mods.noneUsers\":\"Nessun utente ha installato moduli per sé\",\"cp.mods.settingsOf\":\"Impostazioni di {module}\",\"cp.mods.legacy\":\"Vecchi pacchetti da sostituire\",\"cp.mods.legacyHint\":\"Blocchi che erano moduli del kernel di lilOS: ora ognuno è un modulo di Logic Studio. Sostituiscilo, poi togli il vecchio pacchetto.\",\"cp.mods.legacyBy\":\"Lo sostituisce il modulo {module}\",\"cp.mods.legacyDone\":\"Il modulo {module} lo sostituisce: puoi toglierlo\",\"cp.mods.legacyNone\":\"Nessuna fonte offre un modulo che lo sostituisce\",\"cp.mods.legacyReplace\":\"Sostituisci\",\"cp.mods.legacyRemove\":\"Togli il vecchio pacchetto\",\"cp.mods.legacyRemoveConfirm\":\"Togliere il vecchio pacchetto? lilOS lo toglie al prossimo riavvio.\",\"cp.mods.busy\":\"Lavoro su {module}…\",\"cp.mods.error\":\"Qualcosa non ha funzionato\",\"cp.credits.label\":\"Riconoscimenti\",\"cp.credits.title\":\"Librerie dei moduli\",\"cp.credits.hint\":\"Le librerie esterne dei moduli di Logic Studio installati, con le loro licenze.\",\"cp.credits.none\":\"I moduli installati non usano librerie esterne\",\"cp.credits.library\":\"Libreria\",\"cp.credits.license\":\"Licenza\",\"cp.credits.usedBy\":\"Usata da\",\"mk.title\":\"Marketplace\",\"mk.search\":\"Cerca moduli\",\"mk.category\":\"Categoria\",\"mk.allCategories\":\"Tutte le categorie\",\"mk.show\":\"Mostra\",\"mk.show.all\":\"Tutti i moduli\",\"mk.show.installed\":\"Installati\",\"mk.show.updates\":\"Con aggiornamenti\",\"mk.check\":\"Controlla di nuovo\",\"mk.updateAll\":\"Aggiorna tutto\",\"mk.sources\":\"Fonti\",\"mk.reading\":\"Leggo le fonti…\",\"mk.oldEngine\":\"Il motore di Logic Studio non ha il Marketplace: aggiornalo (logicstudio-engine 2.0.0 o successivo)\",\"mk.sourceError\":\"La fonte {source} non si legge: {error}\",\"mk.checked\":\"Fonti lette {when}\",\"mk.none\":\"Nessun modulo qui\",\"mk.forMe\":\"Per me {version}\",\"mk.forAll\":\"Per tutti {version}\",\"mk.failed\":\"Non partito\",\"mk.notOffered\":\"Nessuna fonte lo offre più\",\"mk.installMe\":\"Installa per me\",\"mk.installAll\":\"Installa per tutti\",\"mk.ask\":\"Chiedi per tutti\",\"mk.updateMe\":\"Aggiorna a {version}\",\"mk.updateAllOne\":\"Aggiorna per tutti a {version}\",\"mk.blocks\":{\"one\":\"{n} blocco\",\"other\":\"{n} blocchi\"},\"mk.components\":{\"one\":\"{n} componente\",\"other\":\"{n} componenti\"},\"mk.from\":\"da {source}\",\"mk.capsLine\":\"Può: {caps}\",\"mk.cannot\":\"{module} non si può installare\",\"mk.confirmAll\":\"Installare {module} per tutti?\",\"mk.confirmAllText\":\"Ogni utente di questo lilOS vedrà i suoi blocchi e componenti.\",\"mk.withIt\":\"Installa anche:\",\"mk.mayDo\":\"I suoi blocchi possono:\",\"mk.install\":\"Installa\",\"mk.removeMeQ\":\"Disinstallare {module}?\",\"mk.removeAllQ\":\"Disinstallare {module} per tutti?\",\"mk.removeText\":\"I programmi che usano i suoi blocchi non funzionano finché non lo installi di nuovo. I programmi attivi tengono la versione con cui sono partiti finché non ripartono.\",\"mk.asked\":\"Richiesta inviata\",\"mk.askedText\":{\"one\":\"Un amministratore ha ricevuto una notifica.\",\"other\":\"{n} amministratori hanno ricevuto una notifica.\"},\"mk.askFailed\":\"La richiesta non è partita\",\"mk.working\":\"Lavoro su {module}…\",\"mk.failedTitle\":\"Qualcosa non ha funzionato\",\"mk.updating\":{\"one\":\"Aggiorno un modulo…\",\"other\":\"Aggiorno {n} moduli…\"},\"mk.updated\":\"Aggiornato\",\"mk.updatedText\":\"I programmi attivi prendono le versioni nuove quando ripartono (Riavvia ora in I miei programmi).\",\"mk.sourcesText\":\"Repository git con una cartella di moduli di Logic Studio e il suo catalog.json. Ogni utente può installare dalle fonti accese.\",\"mk.srcOn\":\"Accendi\",\"mk.srcOff\":\"Spegni\",\"mk.srcRemove\":\"Rimuovi\",\"mk.srcRemoveConfirm\":\"Rimuovere la fonte?\",\"mk.srcName\":\"Nome\",\"mk.srcUrl\":\"Indirizzo del repository\",\"mk.srcPath\":\"Cartella dei moduli\",\"mk.srcAdd\":\"Aggiungi la fonte\",\"mk.srcFailed\":\"La fonte non è cambiata\",\"mk.close\":\"Chiudi\",\"mk.cat.base\":\"Base\",\"mk.cat.math\":\"Matematica\",\"mk.cat.signals\":\"Segnali\",\"mk.cat.ui\":\"Componenti UI\",\"mk.cat.charts\":\"Grafici\",\"mk.cat.data\":\"Dati\",\"mk.cat.net\":\"Rete\",\"mk.cat.lilos\":\"lilOS\",\"mk.cat.hardware\":\"Hardware\",\"mk.cat.other\":\"Altro\",\"mk.cap.net\":\"fare richieste in rete\",\"mk.capShort.net\":\"rete\",\"mk.cap.files\":\"leggere e cambiare i file di chi esegue il programma\",\"mk.capShort.files\":\"file\",\"mk.cap.notifications\":\"mandare notifiche\",\"mk.capShort.notifications\":\"notifiche\",\"mk.cap.events\":\"mandare eventi a lilOS\",\"mk.capShort.events\":\"eventi\",\"mk.cap.hardware\":\"usare l'hardware del computer su cui gira lilOS\",\"mk.capShort.hardware\":\"hardware\",\"mk.cap.processes\":\"avviare programmi del computer su cui gira lilOS\",\"mk.capShort.processes\":\"programmi\",\"home.restart\":\"Riavvia ora\",\"home.restartHint\":\"Lo fa ripartire con i moduli come sono ora\",\"home.restartFailed\":\"Non è ripartito\",\"mk.missingTitle\":\"Moduli mancanti per questo progetto\",\"mk.missingText\":\"{n} tipi di blocchi o componenti di questo progetto non sono in nessun modulo installato per te. Questi moduli del Marketplace li hanno:\",\"mk.missingNone\":\"{n} tipi di blocchi o componenti di questo progetto non sono in nessun modulo installato per te, e nessuna fonte del Marketplace li ha.\",\"mk.missingOld\":\"installato, una versione più nuova li ha\",\"mk.missingUnknown\":\"Nessun modulo ha questi:\",\"mk.updateAllN\":\"Aggiorna tutto ({n})\",\"mk.nothingToUpdate\":\"Niente da aggiornare\",\"mk.updateTag\":\"Aggiornamento {version}\",\"mk.uninstall\":\"Disinstalla\",\"mk.coreStays\":\"I blocchi di base restano installati per tutti\",\"mk.onlyAdminRemoves\":\"Installato per tutti: solo un amministratore può disinstallarlo\",\"mk.openPage\":\"Apri la pagina del modulo\",\"mk.by\":\"di {author}\",\"mk.alsoAll\":\"Installa anche per tutti\",\"mk.shotAlt\":\"Esempio di {module}\",\"mk.shotN\":\"Screenshot {n}\",\"mk.noShot\":\"Nessuno screenshot\",\"mk.back\":\"Tutti i moduli\",\"mk.author\":\"Autore\",\"mk.unknown\":\"Non indicato\",\"mk.publishedBy\":\"pubblicato da {publisher}\",\"mk.contains\":\"Contiene\",\"mk.installedAs\":\"Installato\",\"mk.notInstalled\":\"Non installato\",\"mk.needs\":\"Richiede\",\"mk.mayDoTitle\":\"Cosa può fare\",\"mk.mayNothing\":\"Niente oltre ai suoi blocchi e componenti\",\"mk.docs\":\"Documentazione\",\"mk.openDocs\":\"Apri la documentazione del modulo\",\"mk.credits\":\"Riconoscimenti\",\"mk.noCredits\":\"Nessuna libreria esterna\",\"mk.installQ\":\"Installare {module}?\",\"mk.whoText\":\"Per me: solo tu lo vedi nei tuoi progetti. Per tutti: ogni utente di questo lilOS.\",\"mk.whoTextUser\":\"Per me: solo tu lo vedi nei tuoi progetti. Per tutti: gli amministratori ricevono la tua richiesta di installarlo per ogni utente.\",\"mk.onlyForAll\":\"solo per tutti\",\"mk.forMeBtn\":\"Per me\",\"mk.forAllBtn\":\"Per tutti\",\"mk.uninstallQ\":\"Disinstallare {module}?\",\"palette.more\":\"Altri moduli\",\"@entrypoints.panel.label\":\"Logic Studio\",\"explorer.new.tests\":\"Nuovo test\",\"group.tests\":\"Test\",\"cmd.runTest\":\"Esegui un test o fermalo\",\"bar.guide.test\":\"Guida ai test\",\"bar.guide.report\":\"Guida ai test\",\"cat.blocks.test\":\"Test\",\"problems.testOnly\":\"{block} è un blocco dei test: va solo nella versione di test di uno schema\",\"model.notTest\":\"Questo non è un test di Logic Studio (.lstest)\",\"model.insteadOf\":\"al posto di {name}\",\"test.addCase\":\"Aggiungi caso\",\"test.addCheck\":\"Aggiungi verifica\",\"test.addColumn\":\"Aggiungi colonna\",\"test.addColumnText\":\"Un ingresso dato alla parte, o un'uscita letta da lei: blocco.porta, o schema/blocco.porta.\",\"test.addLink\":\"Aggiungi collegamento\",\"test.addProbe\":\"Aggiungi sonda\",\"test.addScenario\":\"Aggiungi scenario\",\"test.addStep\":\"Aggiungi passo\",\"test.after\":\"Dopo (s)\",\"test.amplitude\":\"Ampiezza\",\"test.autoReplace\":\"Sostituisci subito i blocchi reali che toccano il mondo\",\"test.autoReplaceHint\":\"Le letture diventano sensori simulati, le chiamate verso fuori catture; puoi cambiarli dopo.\",\"test.badColumn\":\"Colonna non valida\",\"test.badColumnText\":\"Scrivi blocco.porta (per esempio cmp.result) o schema/blocco.porta.\",\"test.banner\":\"Versione di test di «{name}» nel test «{test}» (blocchi sostituiti: {n}, aggiunti: {added}). Le modifiche ai blocchi reali restano nel test finché non le applichi.\",\"test.bannerModel\":\"Modello «{name}» del test «{test}»: esiste solo nel test.\",\"test.block\":\"Blocco\",\"test.case\":\"Caso\",\"test.caseN\":\"Caso {n}\",\"test.caseName\":\"Nome\",\"test.casePlaceholder\":\"atteso\",\"test.cases\":\"Tabella dei casi\",\"test.casesHint\":\"Ogni riga dà dei valori agli ingressi e dice come devono essere le uscite: un valore, 1..5 (tra), errore, errore: testo, niente. Ogni riga gira da sola, il più veloce possibile.\",\"test.changes\":\"{n} sostituiti · {added} aggiunti · {kept} lasciati veri\",\"test.checkNamed\":\"Verifica «{name}»\",\"test.checks\":\"Verifiche\",\"test.col.check\":\"Verifica\",\"test.col.expected\":\"Atteso\",\"test.col.message\":\"Messaggio\",\"test.col.mode\":\"Quando\",\"test.col.passes\":\"Passate\",\"test.col.phase\":\"Fase\",\"test.col.step\":\"Passo\",\"test.col.time\":\"Tempo\",\"test.col.values\":\"Valori\",\"test.col.verdict\":\"Esito\",\"test.column\":\"Colonna\",\"test.columnIn\":\"Ingresso (dato)\",\"test.columnKey\":\"Blocco e porta\",\"test.columnLabel\":\"Titolo (facoltativo)\",\"test.columnOut\":\"Uscita (verificata)\",\"test.columnSide\":\"Tipo\",\"test.component\":\"Componente\",\"test.console\":\"Console\",\"test.consoleNamed\":\"Console {name}\",\"test.coverage\":\"Copertura\",\"test.coverageMissing\":\"Blocchi che non hanno mai girato: {list}\",\"test.coverageText\":\"Hanno girato {ran} blocchi del progetto su {total} ({pct}%).\",\"test.dataTooBig\":\"I file di dati dei test (test/dati) sono troppo grandi: al massimo 4 MB in tutto\",\"test.defaultName\":\"Test\",\"test.do.check\":\"Verifica\",\"test.do.csv\":\"Da un file CSV\",\"test.do.fault\":\"Guasto\",\"test.do.note\":\"Nota\",\"test.do.ramp\":\"Rampa\",\"test.do.repeat\":\"Ripeti\",\"test.do.set\":\"Imposta\",\"test.do.ui\":\"Usa un componente\",\"test.do.wait\":\"Aspetta\",\"test.do.wave\":\"Onda\",\"test.docs\":\"Guida\",\"test.down\":\"Sposta giù\",\"test.every\":\"Ogni (s)\",\"test.expected\":\"Atteso\",\"test.expectedGot\":\"atteso {expected}, ottenuto {got}\",\"test.fault\":\"Guasto\",\"test.fault.dropout\":\"Muto (nessuna lettura)\",\"test.fault.noise\":\"Rumore dieci volte più forte\",\"test.fault.none\":\"Nessuno\",\"test.fault.offline\":\"Irraggiungibile (Exception)\",\"test.fault.spike\":\"Un picco\",\"test.fault.stuck\":\"Bloccato (sempre la stessa lettura)\",\"test.file\":\"File\",\"test.forSeconds\":\"Per (s)\",\"test.from\":\"Da\",\"test.general\":\"Generale\",\"test.group\":\"Test\",\"test.instead\":\"al posto di {name}\",\"test.isolated\":\"Test isolato\",\"test.isolatedHint\":\"Un test isolato non parte finché resta un blocco reale che tocca il mondo (rete, file, hardware…): sostituiscilo, o lascialo vero di proposito.\",\"test.keep\":\"Lascia vero\",\"tsx.cycle\":\"Ciclo atteso (ms)\",\"tsx.cycleHint\":\"Il ciclo che serve al banco: il report dice il ciclo misurato (medio e ritardo massimo). 0: non misurato. Si misura solo a velocità ×1, non in pausa.\",\"tsx.stepMenu\":\"Opzioni del passo\",\"tsx.badge.breakpoint\":\"si ferma qui\",\"tsx.badge.skip\":\"saltato\",\"tsx.badge.pass\":\"forzato passato\",\"tsx.badge.fail\":\"forzato fallito\",\"tsx.badge.until\":\"finché passa (max {n})\",\"tsx.badge.times\":\"×{n}\",\"tsx.mode.normal\":\"Normale\",\"tsx.mode.skip\":\"Salta\",\"tsx.mode.pass\":\"Forza passato\",\"tsx.mode.fail\":\"Forza fallito\",\"tsx.repeat.times\":\"Ripeti N volte…\",\"tsx.repeat.until\":\"Ripeti finché passa…\",\"tsx.repeat.once\":\"Una volta sola\",\"tsx.repeat.timesText\":\"Il passo gira questo numero di volte: fallisce se una volta fallisce.\",\"tsx.repeat.untilText\":\"Il passo gira di nuovo finché passa, al massimo questo numero di volte.\",\"tsx.repeat.n\":\"Volte\",\"tsx.repeat.max\":\"Al massimo\",\"tsx.breakpoint\":\"Fermati qui\",\"tsx.during\":\"Per (s)\",\"tsx.configs\":\"Configurazioni\",\"tsx.configsHint\":\"Gli stessi scenari su un altro banco: in ogni configurazione un blocco sostituito resta simulato o è vero, con le impostazioni che cambi qui (per esempio la porta COM3). La configurazione si sceglie quando esegui il test.\",\"tsx.addConfig\":\"Nuova configurazione\",\"tsx.configName\":\"Configurazione {n}\",\"tsx.uses\":\"Usa davvero: {list}\",\"tsx.allSimulated\":\"Tutto simulato\",\"tsx.simulated\":\"Simulato\",\"tsx.real\":\"Vero\",\"tsx.noReplaced\":\"Il test non sostituisce blocchi: sostituiscine uno nella versione di test di uno schema per sceglierlo qui.\",\"tsx.noSettings\":\"Nessuna impostazione da cambiare\",\"tsx.asProject\":\"Come nel progetto ({value})\",\"tsx.yes\":\"Sì\",\"tsx.no\":\"No\",\"tsx.safety\":\"Sicurezza\",\"tsx.safetyHint\":\"Una configurazione con blocchi veri ha bisogno di almeno un allarme e dello stato sicuro. Quando un allarme è vero (per i secondi indicati) lo scenario fallisce e viene mandato lo stato sicuro.\",\"tsx.unsafe\":\"{list}: blocchi veri senza un allarme o senza lo stato sicuro. Il test non parte: servono almeno un allarme e lo stato sicuro.\",\"tsx.alarms\":\"Allarmi di sicurezza\",\"tsx.noAlarms\":\"Nessun allarme.\",\"tsx.addAlarm\":\"Aggiungi allarme\",\"tsx.alarmName\":\"Allarme {n}\",\"tsx.safe\":\"Stato sicuro\",\"tsx.safeHint\":\"I valori mandati ai blocchi quando scatta un allarme, alla fine di ogni scenario, con Ferma, in caso di errore, quando l'IDE si chiude e quando il motore si ferma.\",\"tsx.noSafe\":\"Nessuno stato sicuro.\",\"tsx.addSafe\":\"Aggiungi valore\",\"test.lastReport\":\"Ultimo report\",\"rep.group\":\"Report\",\"rep.compare\":\"Confronta con…\",\"rep.compareGo\":\"Confronta\",\"rep.comparePick\":\"Report con cui confrontare\",\"rep.compareNone\":\"Non c'è ancora un altro report di questo test.\",\"rep.compareOff\":\"Togli il confronto\",\"rep.compareTitle\":\"Confronto con «{name}»\",\"rep.compareChanged\":{\"one\":\"1 esito cambiato\",\"other\":\"{n} esiti cambiati\"},\"rep.compareSame\":\"Nessun esito è cambiato.\",\"rep.compareCoverage\":\"copertura {before} → {now}\",\"rep.compareDuration\":\"durata {before} → {now}\",\"rep.col.what\":\"Cosa\",\"rep.col.before\":\"Prima\",\"rep.col.now\":\"Adesso\",\"rep.col.change\":\"Cambio\",\"rep.change.newFail\":\"Ora fallisce\",\"rep.change.newPass\":\"Ora passa\",\"rep.change.changed\":\"Cambiato\",\"rep.change.same\":\"Uguale\",\"rep.change.added\":\"Nuovo\",\"rep.change.removed\":\"Non c'è più\",\"rep.exportHtml\":\"Esporta HTML\",\"rep.exportCsv\":\"Dati CSV\",\"rep.savedTitle\":\"Esportato\",\"rep.saved\":\"Salvato in {path}.\",\"rep.toComputer\":\"Salva sul computer\",\"rep.exportFailed\":\"L'esportazione non è riuscita\",\"rep.redo\":\"Rifai questo scenario\",\"rep.forcedShort\":\"forzato\",\"rep.forcedActual\":\"Esito vero: {verdict}\",\"rep.manual\":\"A mano\",\"rep.tries\":{\"one\":\"(1 tentativo)\",\"other\":\"({n} tentativi)\"},\"rep.config\":\"Configurazione: {name}\",\"rep.configReal\":\"Blocchi veri: {list}\",\"rep.timing\":\"Ciclo chiesto {cycle} ms · medio {avg} ms · ritardo massimo {max} ms\",\"rep.timingLate\":\"Il ciclo chiesto non è stato tenuto: il banco è troppo lento.\",\"rep.safety\":\"{message}, a {at}\",\"rep.safeState\":\"È stato applicato lo stato sicuro.\",\"rep.coverageMissingTitle\":\"Blocchi mai eseguiti:\",\"rep.coverageHint\":\"Apre lo schema sul blocco\",\"rep.more\":\"e altri {n}\",\"rep.htmlFooter\":\"Fatto da Logic Studio dal report del test.\",\"rep.csv.type\":\"tipo\",\"rep.csv.scenario\":\"scenario\",\"rep.csv.name\":\"nome\",\"rep.csv.time\":\"tempo (s)\",\"rep.csv.value\":\"valore\",\"rep.csv.expected\":\"atteso\",\"rep.csv.got\":\"ottenuto\",\"rep.csv.verdict\":\"esito\",\"rep.csv.kind.value\":\"valore\",\"rep.csv.kind.step\":\"passo\",\"rep.csv.kind.check\":\"verifica\",\"rep.csv.kind.case\":\"caso\",\"tpan.title\":\"Pannello del test\",\"tpan.stepHint\":\"Esegue il prossimo passo, poi si ferma di nuovo\",\"tpan.step\":\"Passo\",\"tpan.speed\":\"Velocità\",\"tpan.pause\":\"Pausa\",\"tpan.resume\":\"Riprendi\",\"tpan.paused\":\"In pausa\",\"tpan.atBreakpoint\":\"Fermo qui (punto di arresto)\",\"tpan.timeHint\":\"Il tempo del test in questo scenario\",\"tpan.between\":\"Tra uno scenario e l'altro\",\"tpan.stepOf\":\"passo {n} di {of} · prossimo: {what}\",\"tpan.stepOfPhase\":\"{phase} · passo {n} di {of} · prossimo: {what}\",\"tpan.sources\":\"Sorgenti simulate\",\"tpan.noSources\":\"Nessun sensore simulato, comando o cattura nella versione di test.\",\"tpan.trueValue\":\"Valore vero\",\"tpan.fault\":\"Guasto\",\"tpan.value\":\"Valore\",\"tpan.valueHint\":\"Un numero, true/false, un testo o JSON\",\"tpan.reply\":\"Risposta\",\"tpan.replyHint\":\"{ \\\"uscita\\\": valore } o un valore\",\"tpan.noNet\":\"Niente rete (fallisce)\",\"tpan.noNetError\":\"Rete non raggiungibile (simulato dal pannello del test)\",\"tpan.delay\":\"Risponde dopo (s)\",\"tpan.stubSet\":\"Valori delle sue uscite\",\"tpan.probes\":\"Sonde e catture\",\"tpan.noProbes\":\"Nessuna sonda o cattura nella versione di test.\",\"tpan.calls\":\"{n} chiamate · ultima {last}\",\"tpan.forced\":\"Collegamenti forzati\",\"tpan.noForced\":\"Nessun collegamento forzato.\",\"tpan.forceLink\":\"Forza un collegamento…\",\"tpan.forceLinkMenu\":\"Forza un valore su questo collegamento…\",\"tpan.forceProbe\":\"Forza il valore che arriva alla sonda…\",\"tpan.force\":\"Forza\",\"tpan.release\":\"Libera\",\"tpan.link\":\"Collegamento\",\"tpan.forceText\":\"Finché non lo liberi, il collegamento porta questo valore invece di quello che manda il suo blocco. Solo nei test: il report lo segna.\",\"tpan.linkNotInRun\":\"Questo collegamento non c'è nell'esecuzione del test (la versione di test dello schema l'ha cambiato).\",\"tpan.alarm\":\"Allarme di sicurezza «{name}»: {message}. Lo scenario si è fermato ed è stato applicato lo stato sicuro.\",\"tpan.byHand\":\"a mano\",\"tpan.forcedBadge\":\"forzato\",\"tpan.forcedHint\":\"Esito forzato nel test; sarebbe stato: {actual}\",\"tpan.tries\":\"{n} tentativi\",\"tpan.configBadge\":\"configurazione «{name}»\",\"tpan.testWindow\":\"Finestra di test\",\"test.windowClash\":\"La finestra di test «{name}» ha il nome di una finestra del progetto: rinominane una.\",\"test.config\":\"Configurazione\",\"test.configText\":\"Quale configurazione? Simulata: ogni blocco vero sostituito come nella versione di test. Una configurazione può usare dei blocchi veri (un banco di prova).\",\"test.configNone\":\"Simulata (nessuna configurazione)\",\"test.realTitle\":\"«{name}» usa blocchi veri\",\"test.realText\":\"La configurazione «{name}» usa davvero: {blocks}. Gli allarmi di sicurezza sorvegliano l'esecuzione; a un allarme, a Ferma, a un errore e alla fine di ogni scenario il motore applica lo stato sicuro.\",\"test.realGo\":\"Esegui con i blocchi veri\",\"test.realNoSafety\":\"«{name}» usa blocchi veri: prima servono almeno un allarme di sicurezza e un valore dello stato sicuro (sezione Sicurezza del test).\",\"test.newWindow\":\"Nuova finestra di test\",\"test.newWindowText\":\"Una finestra disegnata come quelle del progetto, che si apre solo mentre gira un test. I suoi componenti si raggiungono con gli oggetti nelle versioni di test degli schemi.\",\"test.lastRun\":\"Ultima esecuzione\",\"test.links\":\"Collegamenti tra schemi\",\"test.linksHint\":\"Collegamenti che il test aggiunge dall'uscita di uno schema all'ingresso di un altro, per esempio per chiudere l'anello con un modello.\",\"test.maxSeconds\":\"Tempo massimo (s)\",\"test.maxSecondsHint\":\"Tempo del test dopo il quale uno scenario si ferma come fallito.\",\"test.measure\":\"Misura\",\"test.measure.count\":\"Chiamate\",\"test.measure.value\":\"Ultimo valore\",\"test.mode.each\":\"Ogni valore\",\"test.mode.last\":\"L'ultimo valore\",\"test.mode.never\":\"Mai verificata\",\"test.mode.once\":\"Almeno una volta\",\"test.model\":\"modello\",\"test.modelBlocks\":\"{n} blocchi\",\"test.modelGone\":\"Il modello «{name}» non c'è più nel test\",\"test.modelHint\":\"Uno schema modello esiste solo nel test: l'impianto, il mondo intorno al programma.\",\"test.modelName\":\"Impianto\",\"test.new\":\"Nuovo test\",\"test.newModel\":\"Nuovo modello\",\"test.newText\":\"Un test fa girare il progetto, o una sua parte, con blocchi di test al posto di quelli reali, attraverso i suoi scenari e i suoi casi.\",\"test.noData\":\"Nessun file in test/dati\",\"test.noProbes\":\"Nessuna sonda negli schemi\",\"test.noReports\":\"Ancora nessun report: esegui il test.\",\"test.noRun\":\"Ancora nessun test eseguito.\",\"test.noScenarios\":\"Nessuno scenario: aggiungine uno.\",\"test.noSchemaPorts\":\"Nessuno schema ha blocchi Uscita di schema e Ingresso di schema con un nome.\",\"test.noSteps\":\"Nessun passo.\",\"test.none\":\"Nessun test\",\"test.noneText\":\"Il progetto non ha ancora test. Ne fai uno?\",\"test.notReport\":\"Questo non è un report di un test di Logic Studio (.lsrep)\",\"test.offset\":\"Scostamento\",\"test.op\":\"Confronto\",\"test.op.any\":\"arriva\",\"test.op.contains\":\"contiene\",\"test.op.eq\":\"=\",\"test.op.ge\":\"≥\",\"test.op.gt\":\">\",\"test.op.le\":\"≤\",\"test.op.lt\":\"<\",\"test.op.matches\":\"corrisponde (espressione regolare)\",\"test.op.ne\":\"≠\",\"test.op.none\":\"non arriva\",\"test.op.range\":\"tra\",\"test.op.type\":\"è del tipo\",\"test.openReport\":\"Apri il report\",\"test.openTest\":\"Apri il test\",\"test.openView\":\"Apri la versione di test\",\"test.partBlocks\":\"Blocchi della parte: {list}\",\"test.partFromSelection\":\"Prendi i blocchi selezionati nello schema\",\"test.partNoSelection\":\"Apri prima lo schema «{name}» e seleziona i blocchi della parte.\",\"test.partSchema\":\"Schema\",\"test.period\":\"Periodo (s)\",\"test.phase.cleanup\":\"Pulizia\",\"test.phase.cleanup.hint\":\"sempre alla fine, anche dopo un errore\",\"test.phase.setup\":\"Preparazione\",\"test.phase.setup.hint\":\"prima dei passi\",\"test.phase.steps\":\"Passi\",\"test.phase.steps.hint\":\"quello che lo scenario fa e verifica\",\"test.port\":\"Porta\",\"test.portAuto\":\"automatica\",\"test.probe\":\"Sonda\",\"test.problem.linkGone\":\"Un collegamento aggiunto dal test arriva a un blocco che non c'è più\",\"test.problem.modelName\":\"Il modello {schema} ha il nome di uno schema del progetto\",\"test.problem.replacedGone\":\"Il blocco reale {block} sostituito nel test non c'è più nel suo schema\",\"test.problem.scopeGone\":\"Lo schema {schema} del test non c'è più nel progetto\",\"test.removeModel\":\"Togliere il modello «{name}»?\",\"test.removeScenario\":\"Togliere lo scenario «{name}»?\",\"test.repeatFrom\":\"Dal passo\",\"test.replace\":\"Sostituisci nel test\",\"test.replacedGone\":\"Blocchi sostituiti che non ci sono più nello schema: {list}\",\"test.reportFailed\":\"Il report del test non si è potuto salvare: {error}\",\"test.reportGone\":\"Il report non c'è più\",\"test.reportRun\":\"Velocità {speed} · seme {seed}\",\"test.reportWhen\":\"Iniziato {start} · durato {seconds}\",\"test.reports\":\"Report\",\"test.reportsHint\":\"Ogni esecuzione del test salva un report in test/report (gli ultimi 20).\",\"test.restore\":\"Torna al blocco reale\",\"test.run\":\"Esegui test\",\"test.runAgain\":\"Esegui di nuovo\",\"test.runScenario\":\"Esegui questo scenario\",\"test.running\":\"Test {name}: {time}\",\"test.scenarioTime\":\"{simulated} di tempo del test in {real}\",\"test.scenarios\":\"Scenari\",\"test.scenariosHint\":\"Ogni scenario fa ripartire il programma: Preparazione, poi Passi, poi Pulizia (sempre, anche dopo un errore).\",\"test.schemaGone\":\"Lo schema «{name}» non c'è più nel progetto\",\"test.schemas\":\"Schemi e modelli\",\"test.schemasHint\":\"Apri la versione di test di uno schema per sostituire blocchi reali e aggiungere sonde e verifiche.\",\"test.schemasPartHint\":\"Un test di una parte fa girare solo i blocchi scelti; i suoi ingressi e le sue uscite sono le colonne della tabella dei casi.\",\"test.scope.hint.part\":\"Girano solo alcuni blocchi di uno schema, come uno unit test.\",\"test.scope.hint.project\":\"Girano tutti gli schemi del progetto, come in Prova.\",\"test.scope.hint.schemas\":\"Girano solo gli schemi scelti.\",\"test.scope.kind.part\":\"Una parte di uno schema\",\"test.scope.kind.project\":\"Tutto il progetto\",\"test.scope.kind.schemas\":\"Alcuni schemi\",\"test.scope.label\":\"Cosa prova\",\"test.scope.part\":{\"one\":\"Il blocco selezionato in «{name}»\",\"other\":\"I {n} blocchi selezionati in «{name}»\"},\"test.scope.project\":\"Tutto il progetto\",\"test.scope.schema\":\"Lo schema «{name}»\",\"test.seconds\":\"Secondi\",\"test.seed\":\"Seme\",\"test.seedHint\":\"Lo stesso seme dà gli stessi numeri a caso: stesso test, stesso risultato.\",\"test.shape\":\"Forma\",\"test.shape.saw\":\"Dente di sega\",\"test.shape.sine\":\"Seno\",\"test.shape.square\":\"Quadra\",\"test.shape.triangle\":\"Triangolo\",\"test.source\":\"Da\",\"test.source.capture\":\"Una cattura\",\"test.source.console\":\"Una console\",\"test.source.port\":\"Una porta\",\"test.source.probe\":\"Una sonda\",\"test.source.ui\":\"Un componente\",\"test.speed\":\"Velocità\",\"test.speed.0\":\"Il più veloce possibile\",\"test.speed.1\":\"Tempo reale (×1)\",\"test.speed.10\":\"×10\",\"test.speed.100\":\"×100\",\"test.speedHint\":\"Il tempo del test: a ×10 dieci minuti passano in uno; il più veloce possibile salta le attese.\",\"test.statusScenarios\":{\"one\":\"1 scenario\",\"other\":\"{n} scenari\"},\"test.statusCases\":{\"one\":\"1 caso\",\"other\":\"{n} casi\"},\"test.stop\":\"Ferma\",\"test.tab\":\"Test\",\"test.tabLabel\":\"{name} · test {test}\",\"test.target\":\"Blocco\",\"test.text\":\"Testo\",\"test.timeColumn\":\"Colonna del tempo\",\"test.times\":\"Volte\",\"test.to\":\"A\",\"test.tolerance\":\"Tolleranza\",\"test.touching\":\"{block} in {schema} tocca il mondo ({effects})\",\"test.unkeep\":\"Non lasciarlo più vero\",\"test.unknownEffects\":\"I moduli di questi blocchi non dicono cosa toccano, quindi il test non li ha potuti controllare: {list}\",\"test.up\":\"Sposta su\",\"test.value\":\"Valore\",\"test.values\":\"Valori\",\"test.verdict.empty\":\"Niente da eseguire\",\"test.verdict.ending\":\"In chiusura\",\"test.verdict.error\":\"Errore\",\"test.verdict.failed\":\"Fallito\",\"test.verdict.ok\":\"Fatto\",\"test.verdict.passed\":\"Passato\",\"test.verdict.running\":\"In corso\",\"test.verdict.skipped\":\"Saltato\",\"test.verdict.stopped\":\"Fermato\",\"test.verdict.waiting\":\"In attesa\",\"test.when\":\"Quando\",\"test.when.during\":\"Per tutto (s)\",\"test.when.now\":\"Adesso\",\"test.when.within\":\"Entro (s)\",\"test.which\":\"Test\",\"test.window\":\"Finestra\",\"open.testAlone\":\"Questo test non è in un progetto\",\"open.testAloneText\":\"Un test (.lstest) o un report (.lsrep) si apre con il suo progetto: nella sua cartella e in quelle sopra non c'è un .lsproj.\",\"script.editor\":\"Script del blocco\",\"script.tab\":\"Script: {name}\",\"script.line\":\"Riga {line}\",\"script.ok\":\"Nessun problema: lo script si legge bene.\",\"script.okLua\":\"Le dichiarazioni si leggono bene. Il codice Lua si legge quando il programma parte.\",\"script.pos\":\"Riga {line}, col {col}\",\"script.problems\":{\"one\":\"1 problema\",\"other\":\"{n} problemi\"},\"script.noProblems\":\"Nessun problema\",\"script.kind.input\":\"ingresso · {type}\",\"script.kind.output\":\"uscita · {type}\",\"script.kind.param\":\"impostazione · {type}\",\"script.kind.state\":\"variabile di stato\",\"script.kind.local\":\"variabile\",\"script.kind.keyword\":\"parola chiave\",\"script.edit\":\"Modifica lo script\",\"script.headerErrors\":{\"one\":\"Le dichiarazioni dello script hanno un problema: le porte restano com'erano finché non lo correggi.\",\"other\":\"Le dichiarazioni dello script hanno {n} problemi: le porte restano com'erano finché non li correggi.\"},\"script.params\":\"Impostazioni dello script\",\"script.badParam\":\"«{name}» vuole un valore di tipo {type} (JSON: 12, \\\"testo\\\", [1, 2], {\\\"a\\\": 1})\",\"script.portFromScript\":\"Una porta dichiarata dallo script: si cambia lì\",\"script.group\":\"Script\",\"script.addInput\":\"Aggiungi ingresso\",\"script.addOutput\":\"Aggiungi uscita\",\"script.addParam\":\"Aggiungi impostazione\",\"script.back\":\"Schema\",\"script.backTo\":\"Torna allo schema\",\"script.lang\":\"Linguaggio\",\"script.langDocs\":\"Guida del linguaggio dello script\",\"script.langLs\":\"Guida di Logic Script\",\"script.langLua\":\"Guida di Lua\",\"chg.more\":{\"one\":\"altra 1\",\"other\":\"altre {n}\"},\"chg.label\":\"etichetta: {before} → {after}\",\"chg.ports\":\"porte\",\"chg.other\":\"altri dettagli\",\"chg.changed\":\"«{name}» cambiato\",\"chg.removed\":\"«{name}» tolto\",\"chg.added\":\"Blocco nuovo «{name}»\",\"chg.withLinks\":{\"zero\":\"senza collegamenti\",\"one\":\"con 1 collegamento\",\"other\":\"con {n} collegamenti\"},\"chg.linked\":\"Collegamento nuovo\",\"chg.unlinked\":\"Collegamento tolto\",\"chg.groups\":\"Gruppi cambiati\",\"chg.conflictHint\":\"Lo schema vero è cambiato qui dopo la modifica nel test: applicandola vince la versione del test\",\"chg.conflict\":\"in conflitto\",\"chg.ok\":\"si applica\",\"chg.all\":\"Tutte\",\"chg.change\":\"Modifica\",\"chg.state\":\"Stato\",\"chg.hint\":\"I blocchi sostituiti e i blocchi di test restano nel test: non vanno mai nello schema vero. Annulla nello schema vero toglie le modifiche applicate.\",\"chg.title\":\"Modifiche del test a «{name}»\",\"chg.text\":\"Il test «{test}» prova queste modifiche. Scegli quelle da applicare allo schema vero, o da scartare.\",\"chg.discard\":\"Scarta\",\"chg.apply\":\"Applica\",\"chg.discardQ\":{\"one\":\"Scartare 1 modifica?\",\"other\":\"Scartare {n} modifiche?\"},\"chg.discardText\":\"Lì il test torna allo schema vero. Non si può annullare.\",\"chg.reason.gone\":\"non c'è più nello schema\",\"chg.reason.idTaken\":\"nome già usato nello schema\",\"chg.reason.no\":\"non si applica\",\"custom.notBlock\":\"Non è un blocco personalizzato di Logic Studio\",\"custom.unnamed\":\"Blocco\",\"custom.pack\":\"I miei blocchi\",\"custom.inLibrary\":\"nella libreria\",\"custom.badScript\":\"Correggi prima le dichiarazioni dello script\",\"custom.saveTitle\":\"Salva come blocco\",\"custom.updateTitle\":\"Versione nuova di «{name}»\",\"custom.text\":\"Il blocco prende porte e impostazioni dallo script: {inputs} ingressi, {outputs} uscite, {params} impostazioni. Va nella tua libreria (I miei blocchi, in ogni progetto) e in questo progetto.\",\"custom.name\":\"Nome\",\"custom.description\":\"Descrizione\",\"custom.category\":\"Categoria (facoltativa)\",\"custom.icon\":\"Icona\",\"custom.color\":\"Colore (facoltativo)\",\"custom.badColor\":\"Un colore come #1a9c94, o vuoto\",\"custom.where\":\"Dove si usa\",\"custom.anywhere\":\"Ovunque: negli schemi e nei test\",\"custom.onlyTests\":\"Solo nei test\",\"custom.replaces\":\"Può prendere il posto di\",\"custom.replacesHint\":\"Tipi di blocco (hw.serial, net.httpRequest…): Sostituisci nel test lo propone per quelli\",\"custom.saveFailed\":\"Il blocco non è stato salvato\",\"custom.updateOthers\":{\"one\":\"Aggiornare l'altro blocco «{name}» del progetto?\",\"other\":\"Aggiornare gli altri {n} blocchi «{name}» del progetto?\"},\"custom.updateOthersText\":\"Prendono la versione {version} dello script; le loro impostazioni restano. I blocchi le cui porte cambiano perdono i collegamenti delle porte che non ci sono più.\",\"custom.update\":\"Aggiorna\",\"custom.updated\":{\"one\":\"«{name}» v{version}: 1 blocco del progetto aggiornato\",\"other\":\"«{name}» v{version}: {n} blocchi del progetto aggiornati\"},\"custom.saveAs\":\"Salva come blocco…\",\"custom.group\":\"Blocco personalizzato\",\"custom.instance\":\"Blocco personalizzato «{name}», versione {version}\",\"custom.updateFromLibrary\":\"Aggiorna nel progetto\",\"custom.newerHint\":\"La libreria ha una versione più nuova: tasto destro → Aggiorna nel progetto\",\"test.changesCount\":{\"one\":\"1 modifica allo schema vero\",\"other\":\"{n} modifiche allo schema vero\"},\"test.changesConflicts\":\"{n} in conflitto\",\"test.reviewChanges\":\"Rivedi e applica…\",\"rep.changes\":{\"one\":\"Provato con 1 modifica non applicata agli schemi veri: questo report non prova il progetto vero\",\"other\":\"Provato con {n} modifiche non applicate agli schemi veri: questo report non prova il progetto vero\"},\"test.problem.changeConflict\":\"Una modifica del test è in conflitto con lo schema vero (lì è cambiato dopo)\",\"test.problem.changedGone\":\"Un blocco cambiato nel test non c'è più nello schema vero\",\"cat.blocks.custom\":\"I miei blocchi\",\"cat.blocks.code\":\"Codice\",\"bar.guide.script\":\"Guida agli script\",\"keys.label\":\"Tasti rapidi\",\"keys.description\":\"I tasti dei pulsanti della barra\",\"keys.title\":\"Tasti rapidi della barra\",\"keys.how\":\"Come funzionano\",\"keys.howHint\":\"Un tasto rapido funziona quando la finestra di Logic Studio è davanti: fa quello che fa il suo pulsante nella scheda aperta. Se il pulsante non c'è, o è spento, non fa nulla. Per vedere i tasti sulla barra premi Ctrl due volte e tienilo giù.\",\"keys.filter\":\"Mostra\",\"keys.filterAll\":\"Tutti i pulsanti\",\"keys.filterSet\":\"Con un tasto\",\"keys.resetAll\":\"Tasti di partenza\",\"keys.resetAllHint\":\"Toglie i tasti che hai dato ai pulsanti e rimette F5, Ctrl+S e gli altri tasti di partenza.\",\"keys.resetAllButton\":\"Ripristina tutti\",\"keys.resetAllConfirm\":\"Rimettere i tasti di partenza di tutti i pulsanti?\",\"keys.fixedHint\":\"Tasti dell'editor: non si cambiano e non si danno a un altro pulsante\",\"keys.assign\":\"Tasto rapido…\",\"keys.all\":\"Tutti i tasti rapidi…\",\"keys.dialogTitle\":\"Tasto rapido · {name}\",\"keys.fixedOf\":\"Ha anche {keys}, che non si cambia.\",\"keys.close\":\"Chiudi\",\"keys.kind.schema\":\"schemi\",\"keys.kind.window\":\"finestre\",\"keys.kind.map\":\"mappa\",\"keys.kind.test\":\"test\",\"keys.kind.report\":\"report\",\"keys.kind.script\":\"script\",\"keys.guideTab\":\"Guida della scheda\",\"keys.templateTest\":\"Salva il test come template…\",\"keys.templateComponent\":\"Salva la componente come template…\",\"keys.templateElement\":\"Salva l'elemento come template…\",\"tip.newProject\":\"Crea un nuovo progetto: i suoi schemi, finestre e test in una cartella\",\"tip.newSchema\":\"Aggiunge al progetto un nuovo schema: blocchi collegati che fanno la sua logica\",\"tip.newWindow\":\"Aggiunge al progetto una nuova finestra, da progettare con le componenti\",\"tip.newTest\":\"Aggiunge al progetto un nuovo test, con i suoi scenari e casi\",\"tip.openProject\":\"Sceglie tra i tuoi file un progetto da aprire\",\"tip.recent\":\"I file aperti di recente: un clic lo riapre\",\"tip.save\":\"Salva tutti gli schemi, le finestre e i test modificati del progetto\",\"tip.templateSave\":\"Lo schema o la finestra mostrati (nella mappa, tutto il progetto) come template, da usare di nuovo\",\"tip.templateProject\":\"Salva tutto il progetto come template, per crearne di nuovi da lì\",\"tip.templateManager\":\"Vedi, rinomina ed elimina i tuoi template\",\"tip.options\":\"Nome, descrizione, finestra main e le altre opzioni del progetto\",\"tip.createApp\":\"Fa un'app di lilOS dal progetto, e la esegue\",\"tip.settings\":\"Le opzioni di Logic Studio: come si vedono schemi e collegamenti, tasti rapidi…\",\"tip.market\":\"Moduli di blocchi e componenti da installare, per te o per tutti\",\"tip.closeTab\":\"Chiude la scheda mostrata\",\"tip.undo\":\"Annulla l'ultima modifica di questa scheda\",\"tip.redo\":\"Rifà la modifica appena annullata\",\"tip.paste\":\"Mette qui i blocchi o le componenti che hai copiato o tagliato\",\"tip.cut\":\"Toglie la selezione e la tiene, da incollare altrove\",\"tip.copy\":\"Tiene una copia della selezione, da incollare qui o in un'altra scheda\",\"tip.selectAll\":\"Seleziona tutti i blocchi, i collegamenti e i gruppi dello schema\",\"tip.duplicate\":\"Fa una copia dei blocchi selezionati accanto a loro\",\"tip.remove\":\"Elimina quello che è selezionato\",\"tip.templateSelection\":\"Salva i blocchi selezionati come template, da aggiungere di nuovo in qualunque schema\",\"tip.addBlock\":\"Apre la palette dei blocchi, per sceglierne uno e metterlo nello schema\",\"tip.label\":\"Dà un'etichetta a quello che è selezionato, visibile nello schema\",\"tip.mirror\":\"Gira i blocchi selezionati: ingressi a destra, uscite a sinistra; di nuovo per rimetterli com'erano\",\"tip.align\":\"Mette in fila i blocchi selezionati, in orizzontale o in verticale (selezionane almeno 2)\",\"tip.group\":\"Mette i blocchi selezionati in un gruppo, che si può ridurre e far girare a parte\",\"tip.ungroup\":\"Scioglie i gruppi selezionati: i loro blocchi restano nello schema\",\"tip.addComponent\":\"Apre la palette delle componenti, per sceglierne una e metterla nella finestra\",\"tip.design\":\"Modifica la finestra: seleziona, sposta e aggiungi le componenti\",\"tip.preview\":\"Mostra la finestra come sarà nell'app, e prova le sue componenti\",\"tip.testLastReport\":\"Apre il report dell'ultima esecuzione di questo test\",\"tip.templateTest\":\"Salva questo test come template\",\"tip.openTest\":\"Apre il test di questo report\",\"tip.runAgain\":\"Esegue di nuovo il test di questo report\",\"tip.compare\":\"Confronta questo report con un'altra esecuzione dello stesso test\",\"tip.compareOff\":\"Smette di confrontare: si vede solo questo report\",\"tip.exportHtml\":\"Salva il report come pagina HTML, da leggere o condividere\",\"tip.exportCsv\":\"Salva i valori del report in un file CSV, per un foglio di calcolo\",\"tip.scriptAddInput\":\"Aggiunge un ingresso al blocco di questo script\",\"tip.scriptAddOutput\":\"Aggiunge un'uscita al blocco di questo script\",\"tip.scriptAddParam\":\"Aggiunge un parametro al blocco di questo script: un valore da impostare nelle sue proprietà\",\"tip.customSaveAs\":\"Lo script diventa un blocco tuo, nella palette di ogni progetto (I miei blocchi)\",\"tip.scriptLangDocs\":\"Apre la documentazione del linguaggio di questo script (Logic Script o Lua): sintassi, istruzioni, funzioni di serie, esempi\",\"tip.scriptBack\":\"Torna allo schema di questo blocco Script\",\"tip.run\":\"Avvia il progetto in prova, con i valori dal vivo; nella scheda di un test esegue quel test\",\"tip.stop\":\"Ferma la prova in corso\",\"tip.args\":\"La riga di comando delle prove (la leggono i blocchi Argomenti e Opzione)\",\"tip.runTest\":\"Esegue un test del progetto, con i suoi scenari e casi, e ne scrive il report\",\"tip.testLastRun\":\"Mostra nelle console l'ultima esecuzione di un test\",\"tip.activate\":\"Fa girare il progetto salvato come programma attivo: va avanti anche a lilOS chiuso\",\"tip.fit\":\"Cambia lo zoom per vedere tutto\",\"tip.zoomIn\":\"Ingrandisce lo schema\",\"tip.zoomOut\":\"Rimpicciolisce lo schema\",\"tip.zoomReset\":\"Torna allo zoom 100%\",\"tip.portValues\":\"Durante la prova, l'ultimo valore di ogni ingresso accanto al suo nome\",\"tip.linkValues\":\"Durante la prova, l'ultimo valore su ogni collegamento. Tutti e due spenti: nascosti, il motore non li manda\",\"tip.linkArrows\":\"Piccole frecce con la direzione dei collegamenti\",\"tip.linkFlow\":\"Durante la prova, il tratteggio dei collegamenti con un valore scorre\",\"tip.leftPanel\":\"Apre o riduce la sidebar a sinistra: di serie il progetto e i blocchi\",\"tip.rightPanel\":\"Apre o riduce la sidebar a destra: di serie le proprietà\",\"tip.consoles\":\"Apre o riduce la sidebar in basso: di serie le console, il test e i problemi\",\"tip.palette\":\"Mostra o chiude la scheda Blocchi (Componenti con una finestra aperta), dovunque sia\",\"tip.panelTabs\":\"Tutte le schede delle sidebar, dove sono: riapri una scheda chiusa, spostala, staccala in una finestra\",\"tip.map\":\"Apre la mappa del progetto: i suoi schemi e finestre, e come sono collegati\",\"tip.home\":\"Va alla Home di Logic Studio\",\"tip.docs\":\"Apre la documentazione di quello che è selezionato; senza selezione, quella dell'editor mostrato\",\"tip.guideTab\":\"Apre la guida di questo tipo di scheda\",\"tip.guideIde\":\"Apre la guida di Logic Studio\",\"tip.shortcutsDoc\":\"L'elenco dei tasti rapidi di Logic Studio\",\"tip.editText\":\"Scrive il testo del disegno selezionato\",\"tip.openWindow\":\"Apre la finestra dell'oggetto di componente selezionato\",\"tip.blockDocs\":\"Apre la pagina della documentazione del blocco selezionato\",\"tip.addToGroup\":\"Mette i blocchi selezionati in un gruppo che c'è già\",\"tip.takeOut\":\"Toglie i blocchi selezionati dal loro gruppo\",\"tip.groupCollapsed\":\"Mostra il gruppo come un solo blocco, o lo riapre\",\"tip.groupRename\":\"Dà un altro nome al gruppo\",\"tip.groupThread\":\"Fa girare i blocchi del gruppo in un thread a parte dal resto\",\"tip.groupDocs\":\"Come funzionano i gruppi\",\"tip.linkDocs\":\"Come funzionano i collegamenti e i tipi delle porte\",\"tip.openObject\":\"Mostra l'oggetto di questa componente nel suo schema, dove si usano i suoi eventi e valori\",\"tip.templateComponent\":\"Salva la componente selezionata, con quello che contiene, come template\",\"tip.componentDocs\":\"Apre la pagina della documentazione della componente selezionata\",\"tip.openElement\":\"Apre lo schema o la finestra selezionati\",\"tip.makeMain\":\"Fa della finestra selezionata la finestra main, la prima che si apre nell'app\",\"tip.templateElement\":\"Salva lo schema o la finestra selezionati come template\",\"tip.elementDocs\":\"Come funzionano gli schemi e le finestre\"}}")
}), { t: E } = T, _e = E, D = Object.freeze({
	project: "lilos-lsproj/1",
	schema: "lilos-lsch/1",
	window: "lilos-lsui/1",
	template: "lilos-lstpl/1",
	clipboard: "lilos-lsclip/1",
	test: "lilos-lstest/1",
	report: "lilos-lsrep/1"
}), O = Object.freeze({
	project: "lsproj",
	schema: "lsch",
	window: "lsui",
	template: "lstpl",
	test: "lstest",
	report: "lsrep"
});
Object.freeze([
	"number",
	"bool",
	"text",
	"object",
	"list",
	"matrix",
	"any",
	"pulse"
]);
var k = (e) => !!e && typeof e == "object" && !Array.isArray(e), A = (e) => e === void 0 ? void 0 : JSON.parse(JSON.stringify(e)), ve = /^[\w-]{1,40}$/, ye = (e, t) => e && typeof e == "object" ? e[t] ?? e.en ?? "" : String(e ?? ""), be = class extends t {
	data;
	history = new i({ limit: 200 });
	#e;
	constructor(e) {
		super(), this.data = e, this.#e = JSON.stringify(e);
	}
	get dirty() {
		return JSON.stringify(this.data) !== this.#e;
	}
	markSaved() {
		this.#e = JSON.stringify(this.data), this.emit("saved");
	}
	toJSON() {
		return A(this.data);
	}
	toText() {
		return `${JSON.stringify(this.data, null, 2)}\n`;
	}
	edit(e, t, { record: n = !0 } = {}) {
		let r = JSON.stringify(this.data), i = JSON.parse(r), a = t(i), o = JSON.stringify(i);
		return o === r || (this.data = i, n && this.history.push({
			label: e,
			undo: () => {
				this.data = JSON.parse(r), this.emit("change", {
					what: e,
					undo: !0
				});
			},
			redo: () => {
				this.data = JSON.parse(o), this.emit("change", {
					what: e,
					redo: !0
				});
			}
		}), this.emit("change", { what: e })), a;
	}
	replace(e) {
		this.data = e, this.history.clear(), this.markSaved(), this.emit("change", { what: "replace" });
	}
};
function xe(e, t) {
	for (let n = 1;; n++) if (!t.has(`${e}${n}`)) return `${e}${n}`;
}
function Se(e, t, { lang: n = "en", component: r = null, errorLabel: i = E("model.error") } = {}) {
	let a = r?.def ?? t, o = r ? r.added : e?.added, s = (e) => (a?.[e] ?? []).map((e) => ({
		name: e.name,
		label: ye(e.label, n) || e.name,
		type: e.type ?? "any",
		added: !1,
		trigger: e.trigger !== !1,
		hiddenByDefault: e.hidden === !0
	})), c = (e) => (o?.[e] ?? []).map((t) => ({
		name: t.id,
		label: t.name,
		type: t.type ?? a?.grow?.[e]?.type ?? "any",
		added: !0,
		trigger: !0
	})), l = [...s("inputs"), ...c("inputs")], u = [...s("outputs"), ...c("outputs")];
	if (!r) for (let r of Te(e, t)) {
		let t = "$" + r.key;
		l.push({
			name: t,
			label: Ee(r.field, n),
			type: Ce[r.field.type] ?? "any",
			added: !1,
			setting: r.key,
			trigger: e?.ports?.[t]?.trigger === !0,
			hiddenByDefault: !1
		});
	}
	t?.role === "schemaIn" && u[0] && (u[0].type = e?.config?.type ?? "any"), t?.role === "schemaOut" && l[0] && (l[0].type = e?.config?.type ?? "any"), t && !t.role && !r && u.push({
		name: "error",
		label: i,
		type: "any",
		added: !1,
		error: !0,
		hiddenByDefault: t.showError !== !0
	}), r && u.push({
		name: "error",
		label: i,
		type: "any",
		added: !1,
		error: !0,
		hiddenByDefault: !0
	});
	for (let t of l) t.hidden = De(e, "inputs", t.name, t.hiddenByDefault);
	for (let t of u) t.hidden = De(e, "outputs", t.name, t.hiddenByDefault);
	return {
		inputs: l,
		outputs: u
	};
}
var Ce = {
	number: "number",
	checkbox: "bool",
	bool: "bool",
	select: "text",
	text: "text",
	textarea: "text",
	color: "text",
	json: "any"
};
function we(e) {
	return !e || e.role ? [] : (e.config ?? []).filter((e) => e?.key && e.link).map((e) => ({
		key: e.key,
		field: e,
		link: e.link
	}));
}
function Te(e, t) {
	let n = new Set(Array.isArray(e?.settings) ? e.settings : []);
	return we(t).filter((e) => e.link === "port" && n.has(e.key));
}
function Ee(e, t = "en") {
	let n = ye(e?.portLabel, t);
	if (n) return n;
	let r = ye(e?.label, t) || String(e?.key ?? "");
	return r.replace(/\s*\([^)]*\)\s*$/, "").trim() || r;
}
function De(e, t, n, r = null) {
	let i = e?.hide?.[t]?.[n];
	return typeof i == "boolean" ? i : typeof r == "boolean" ? r : t === "outputs" && n === "error";
}
function Oe(e) {
	if (!Array.isArray(e)) return null;
	let t = [...new Set(e.filter((e) => typeof e == "string" && /^[a-zA-Z][a-zA-Z0-9]{0,30}$/.test(e)))].slice(0, 200);
	return t.length ? t : null;
}
function ke(e) {
	if (!k(e)) return null;
	let t = (t) => Object.fromEntries(Object.entries(k(e[t]) ? e[t] : {}).filter(([e, t]) => e && typeof t == "boolean").slice(0, 200)), n = {
		inputs: t("inputs"),
		outputs: t("outputs")
	};
	return Object.keys(n.inputs).length || Object.keys(n.outputs).length ? n : null;
}
function Ae(e, t) {
	return !e || !t || e === "any" || t === "any" || e === t || t === "pulse" || e === "pulse" && t === "bool" || t === "text" && e !== "pulse";
}
function je(e, t) {
	if (!e || !t) return e ?? null;
	let n = (e, t) => {
		let n = new Set(e.map((e) => e.name));
		return [...e, ...t.filter((e) => !n.has(e.name)).map((e) => ({
			...e,
			real: !0
		}))];
	};
	return {
		...e,
		inputs: n(e.inputs ?? [], t.inputs ?? []),
		outputs: n(e.outputs ?? [], t.outputs ?? []),
		grow: t.grow ?? null,
		realType: t.type,
		realLabel: t.label ?? null
	};
}
function Me(e) {
	if (!Array.isArray(e.groups)) {
		delete e.groups;
		return;
	}
	let t = new Set(e.blocks.map((e) => e.id)), n = /* @__PURE__ */ new Set();
	e.groups = e.groups.filter((e) => k(e) && ve.test(String(e.id ?? "")) && !t.has(e.id)).map((e) => ({
		id: e.id,
		name: String(e.name ?? e.id).slice(0, 80),
		blocks: (Array.isArray(e.blocks) ? e.blocks : []).filter((e) => t.has(e) && !n.has(e) && n.add(e)),
		collapsed: e.collapsed === !0,
		thread: e.thread === !0,
		expose: (Array.isArray(e.expose) ? e.expose : []).filter((e) => k(e) && (e.side === "in" || e.side === "out") && typeof e.port == "string").map((e) => ({
			block: e.block,
			side: e.side,
			port: e.port,
			...typeof e.name == "string" && e.name.trim() && { name: e.name.trim().slice(0, 60) }
		}))
	})).filter((e) => e.blocks.length);
	let r = new Set(e.groups.map((e) => e.id)), i = new Map(e.groups.flatMap((e) => e.blocks.map((t) => [t, e.id])));
	e.links = e.links.filter((e) => {
		let n = r.has(e.from[0]), a = r.has(e.to[0]);
		return !(!t.has(e.from[0]) && !n || !t.has(e.to[0]) && !a || n && (e.from[1] !== "run" || i.get(e.to[0]) !== e.from[0]) || a && (e.to[1] !== "run" || e.from[0] === e.to[0] || i.get(e.from[0]) === e.to[0]));
	});
	for (let t of e.groups) {
		let e = /* @__PURE__ */ new Set();
		t.expose = t.expose.filter((n) => i.get(n.block) === t.id && !e.has(`${n.side}:${n.block}.${n.port}`) && e.add(`${n.side}:${n.block}.${n.port}`));
	}
	let a = (t, n, r, i) => {
		let a = e.groups.find((e) => e.id === t);
		a.expose.some((e) => e.block === n && e.side === r && e.port === i) || a.expose.push({
			block: n,
			side: r,
			port: i
		});
	};
	for (let t of e.links) {
		let e = r.has(t.from[0]) ? t.from[0] : i.get(t.from[0]) ?? null, n = r.has(t.to[0]) ? null : i.get(t.to[0]) ?? null;
		e !== n && (e && !r.has(t.from[0]) && a(e, t.from[0], "out", t.from[1]), n && a(n, t.to[0], "in", t.to[1]));
	}
	e.groups.length || delete e.groups;
}
function Ne(e, t, n, r, i) {
	let a = e?.[t], o = /* @__PURE__ */ new Set([...(r?.[t] ?? []).map((e) => e.name), ...n.map((e) => e.name)]);
	if (a?.name === "letter") {
		for (let e = 97; e <= 122; e++) if (!o.has(String.fromCharCode(e))) return String.fromCharCode(e);
	}
	let s = n.length + 1;
	if (a?.name === "number") return String((r?.[t] ?? []).length + s);
	let c = ye(a?.label, i) || (t === "inputs" ? "ingresso" : "uscita");
	for (let e = s;; e++) if (!o.has(`${c} ${e}`)) return `${c} ${e}`;
}
function Pe(e, t, n, { limit: r = 32, lang: i = "en", name: a = null } = {}) {
	let o = t?.grow?.[n];
	if (!o) throw Error(E("model.noGrow"));
	e.added ??= {
		inputs: [],
		outputs: []
	}, e.added.inputs ??= [], e.added.outputs ??= [];
	let s = e.added[n];
	if (s.length >= Math.min(r, o.max)) throw Error(E("model.maxAdded", { n: Math.min(r, o.max) }));
	let c = {
		id: xe("x", new Set([...e.added.inputs, ...e.added.outputs].map((e) => e.id))),
		name: a ?? Ne(t.grow, n, s, t, i)
	};
	return s.push(c), c;
}
var Fe = class e extends be {
	static create(t = "schema") {
		return new e({
			format: D.schema,
			name: String(t),
			blocks: [],
			links: [],
			notes: [],
			view: {
				x: 0,
				y: 0,
				zoom: 1
			}
		});
	}
	static parse(t) {
		let n = typeof t == "string" ? JSON.parse(t) : t;
		if (!k(n) || n.format !== D.schema) throw Error(E("model.notSchema"));
		let r = /* @__PURE__ */ new Set(), i = (Array.isArray(n.blocks) ? n.blocks : []).filter((e) => k(e) && ve.test(String(e.id ?? "")) && typeof e.type == "string" && !r.has(e.id) && r.add(e.id)).map((e) => ({
			id: e.id,
			type: e.type,
			v: Number.isInteger(e.v) ? e.v : 1,
			x: Number(e.x) || 0,
			y: Number(e.y) || 0,
			...typeof e.label == "string" && e.label && { label: e.label.slice(0, 80) },
			config: k(e.config) ? e.config : {},
			ports: k(e.ports) ? e.ports : {},
			...k(e.added) && { added: {
				inputs: Array.isArray(e.added.inputs) ? e.added.inputs : [],
				outputs: Array.isArray(e.added.outputs) ? e.added.outputs : []
			} },
			...ke(e.hide) && { hide: ke(e.hide) },
			...e.mirror === !0 && { mirror: !0 },
			...Oe(e.settings) && { settings: Oe(e.settings) },
			...k(e.replaces) && typeof e.replaces.type == "string" && { replaces: {
				type: e.replaces.type,
				v: Number.isInteger(e.replaces.v) ? e.replaces.v : 1,
				config: k(e.replaces.config) ? e.replaces.config : {}
			} }
		})), a = new Set((Array.isArray(n.groups) ? n.groups : []).map((e) => e?.id).filter((e) => typeof e == "string" && !r.has(e))), o = (e) => r.has(e) || a.has(e), s = (Array.isArray(n.links) ? n.links : []).filter((e) => Array.isArray(e?.from) && Array.isArray(e?.to) && o(e.from[0]) && o(e.to[0])).map((e) => ({
			from: [e.from[0], String(e.from[1])],
			to: [e.to[0], String(e.to[1])]
		})), c = {
			format: D.schema,
			name: String(n.name ?? "schema"),
			blocks: i,
			links: s,
			...Array.isArray(n.groups) && { groups: n.groups },
			notes: Array.isArray(n.notes) ? n.notes.filter(k) : [],
			view: k(n.view) ? {
				x: Number(n.view.x) || 0,
				y: Number(n.view.y) || 0,
				zoom: Number(n.view.zoom) || 1
			} : {
				x: 0,
				y: 0,
				zoom: 1
			},
			...k(n.consoles) && { consoles: n.consoles }
		};
		return Me(c), new e(c);
	}
	block(e) {
		return this.data.blocks.find((t) => t.id === e) ?? null;
	}
	get groups() {
		return this.data.groups ?? [];
	}
	group(e) {
		return this.groups.find((t) => t.id === e) ?? null;
	}
	groupOf(e) {
		return this.groups.find((t) => t.blocks.includes(e)) ?? null;
	}
	addGroup(e, { name: t = null } = {}) {
		return this.edit("group", (n) => {
			let r = new Set((n.groups ?? []).flatMap((e) => e.blocks)), i = e.filter((e) => n.blocks.some((t) => t.id === e) && !r.has(e));
			if (!i.length) return null;
			let a = xe("grp", /* @__PURE__ */ new Set([...n.blocks.map((e) => e.id), ...(n.groups ?? []).map((e) => e.id)]));
			return n.groups ??= [], n.groups.push({
				id: a,
				name: String(t ?? a).slice(0, 80),
				blocks: i,
				collapsed: !1,
				thread: !1,
				expose: []
			}), Me(n), a;
		});
	}
	ungroup(e) {
		let t = new Set(e);
		this.edit("ungroup", (e) => {
			e.groups = (e.groups ?? []).filter((e) => !t.has(e.id)), e.links = e.links.filter((e) => !t.has(e.from[0]) && !t.has(e.to[0])), Me(e);
		});
	}
	removeGroups(e, { blocks: t = [] } = {}) {
		let n = new Set(e);
		this.edit("removeGroup", (e) => {
			let r = /* @__PURE__ */ new Set([...t, ...(e.groups ?? []).filter((e) => n.has(e.id)).flatMap((e) => [e.id, ...e.blocks])]);
			e.groups = (e.groups ?? []).filter((e) => !n.has(e.id)), e.blocks = e.blocks.filter((e) => !r.has(e.id)), e.links = e.links.filter((e) => !r.has(e.from[0]) && !r.has(e.to[0])), Me(e);
		});
	}
	setGroup(e, t) {
		this.edit("groupSet", (n) => {
			let r = (n.groups ?? []).find((t) => t.id === e);
			r && (typeof t.name == "string" && (r.name = t.name.trim().slice(0, 80) || r.name), t.collapsed !== void 0 && (r.collapsed = !!t.collapsed), t.thread !== void 0 && (r.thread = !!t.thread));
		});
	}
	addToGroup(e, t) {
		this.edit("groupAdd", (n) => {
			let r = (n.groups ?? []).find((t) => t.id === e);
			if (r) {
				for (let e of n.groups) e.blocks = e.blocks.filter((n) => !t.includes(n) || e === r);
				for (let e of t) n.blocks.some((t) => t.id === e) && !r.blocks.includes(e) && r.blocks.push(e);
				Me(n);
			}
		});
	}
	removeFromGroup(e) {
		this.edit("groupRemove", (t) => {
			for (let n of t.groups ?? []) n.blocks = n.blocks.filter((t) => !e.includes(t));
			Me(t);
		});
	}
	setExposed(e, t, n, r, i) {
		this.edit("expose", (a) => {
			let o = (a.groups ?? []).find((t) => t.id === e);
			if (!o || !o.blocks.includes(t)) return;
			let s = (e) => e.block === t && e.side === n && e.port === r;
			if (i) {
				o.expose.some(s) || o.expose.push({
					block: t,
					side: n,
					port: r
				});
				return;
			}
			o.expose = o.expose.filter((e) => !s(e));
			let c = (e) => o.blocks.includes(e) || e === o.id;
			a.links = a.links.filter((e) => !(n === "out" ? e.from[0] === t && e.from[1] === r && !c(e.to[0]) : e.to[0] === t && e.to[1] === r && !c(e.from[0]) && e.from[0] !== o.id)), Me(a);
		});
	}
	renameExposed(e, t, n, r, i) {
		this.edit("exposeName", (a) => {
			let o = (a.groups ?? []).find((t) => t.id === e)?.expose.find((e) => e.block === t && e.side === n && e.port === r);
			o && (String(i ?? "").trim() ? o.name = String(i).trim().slice(0, 60) : delete o.name);
		});
	}
	moveExposed(e, t, n) {
		this.edit("exposeMove", (r) => {
			let i = (r.groups ?? []).find((t) => t.id === e)?.expose;
			if (!i || t < 0 || t >= i.length) return;
			let [a] = i.splice(t, 1);
			i.splice(Math.max(0, Math.min(i.length, n)), 0, a);
		});
	}
	canLink(e, t) {
		let n = (e) => this.group(e);
		return !(e[0] === t[0] || n(e[0]) && (e[1] !== "run" || this.groupOf(t[0])?.id !== e[0]) || n(t[0]) && (t[1] !== "run" || this.groupOf(e[0])?.id === t[0]));
	}
	duplicateGroups(e, { dx: t = 24, dy: n = 24 } = {}) {
		let r = this.extract([], e);
		return this.insert(r, {
			x: r.origin[0] + t,
			y: r.origin[1] + n,
			what: "duplicate"
		}).groups;
	}
	extract(e = [], t = []) {
		let n = this.groups.filter((e) => t.includes(e.id)), r = /* @__PURE__ */ new Set([...e, ...n.flatMap((e) => e.blocks)]), i = this.data.blocks.filter((e) => r.has(e.id)), a = /* @__PURE__ */ new Set([...i.map((e) => e.id), ...n.map((e) => e.id)]);
		return A({
			blocks: i,
			links: this.data.links.filter((e) => a.has(e.from[0]) && a.has(e.to[0])),
			groups: n,
			origin: i.length ? [Math.min(...i.map((e) => e.x)), Math.min(...i.map((e) => e.y))] : [0, 0]
		});
	}
	static fragment(t) {
		let n = k(t) ? t : {}, { data: r } = e.parse({
			format: D.schema,
			name: "fragment",
			blocks: n.blocks,
			links: n.links,
			groups: n.groups
		}), i = Array.isArray(n.origin) && n.origin.length === 2 && n.origin.every(Number.isFinite) ? n.origin.map(Number) : r.blocks.length ? [Math.min(...r.blocks.map((e) => e.x)), Math.min(...r.blocks.map((e) => e.y))] : [0, 0];
		return {
			blocks: r.blocks,
			links: r.links,
			groups: r.groups ?? [],
			origin: i
		};
	}
	insert(t, { x: n = null, y: r = null, group: i = null, what: a = "insert" } = {}) {
		let o = e.fragment(t);
		return this.edit(a, (e) => {
			let t = /* @__PURE__ */ new Set([...e.blocks.map((e) => e.id), ...(e.groups ?? []).map((e) => e.id)]), a = /* @__PURE__ */ new Map(), s = Number.isFinite(n) ? Math.round(n - o.origin[0]) : 0, c = Number.isFinite(r) ? Math.round(r - o.origin[1]) : 0;
			for (let n of o.blocks) {
				let r = xe(n.id.replace(/\d+$/, "") || "b", t);
				t.add(r), a.set(n.id, r), e.blocks.push({
					...n,
					id: r,
					x: n.x + s,
					y: n.y + c
				});
			}
			let l = [];
			for (let n of o.groups) {
				let r = xe("grp", t);
				t.add(r), a.set(n.id, r), l.push(r), e.groups ??= [], e.groups.push({
					...n,
					id: r,
					blocks: n.blocks.map((e) => a.get(e)),
					expose: n.expose.map((e) => ({
						...e,
						block: a.get(e.block)
					}))
				});
			}
			for (let t of o.links) e.links.push({
				from: [a.get(t.from[0]), t.from[1]],
				to: [a.get(t.to[0]), t.to[1]]
			});
			let u = i ? (e.groups ?? []).find((e) => e.id === i && !l.includes(e.id)) : null;
			if (u) {
				let e = new Set(o.groups.flatMap((e) => e.blocks));
				u.blocks.push(...o.blocks.filter((t) => !e.has(t.id)).map((e) => a.get(e.id)));
			}
			return Me(e), {
				blocks: o.blocks.map((e) => a.get(e.id)),
				groups: l
			};
		});
	}
	addBlock(e, { x: t = 0, y: n = 0, config: r = {}, group: i = null, added: a = null } = {}) {
		return this.edit("add", (o) => {
			let s = xe((e.type.split(".").pop().replace(/[^a-zA-Z]/g, "").slice(0, 12) || "b").toLowerCase(), /* @__PURE__ */ new Set([...o.blocks.map((e) => e.id), ...(o.groups ?? []).map((e) => e.id)]));
			o.groups?.find((e) => e.id === i)?.blocks.push(s);
			let c = Object.fromEntries((e.config ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default]));
			return o.blocks.push({
				id: s,
				type: e.type,
				v: e.version,
				x: Math.round(t),
				y: Math.round(n),
				config: {
					...c,
					...r
				},
				ports: {},
				...a && { added: JSON.parse(JSON.stringify(a)) }
			}), s;
		});
	}
	removeBlocks(e) {
		let t = new Set(e);
		this.edit("remove", (e) => {
			e.blocks = e.blocks.filter((e) => !t.has(e.id)), e.links = e.links.filter((e) => !t.has(e.from[0]) && !t.has(e.to[0])), Me(e);
		});
	}
	duplicate(e, { dx: t = 24, dy: n = 24 } = {}) {
		let r = this.extract(e), i = new Set(e.map((e) => this.groupOf(e)?.id ?? null)), a = i.size === 1 ? [...i][0] : null;
		return this.insert(r, {
			x: r.origin[0] + t,
			y: r.origin[1] + n,
			group: a,
			what: "duplicate"
		}).blocks;
	}
	place(e) {
		this.edit("move", (t) => {
			for (let n of t.blocks) e[n.id] && ([n.x, n.y] = e[n.id].map(Math.round));
		});
	}
	setConfig(e, t, n) {
		this.edit("config", (r) => {
			let i = r.blocks.find((t) => t.id === e);
			i && (i.config[t] = A(n));
		});
	}
	setMirror(e, t = null) {
		let n = new Set(e);
		this.edit("mirror", (e) => {
			for (let r of e.blocks) n.has(r.id) && ((t === null ? !r.mirror : t) ? r.mirror = !0 : delete r.mirror);
		});
	}
	setLabel(e, t) {
		this.edit("label", (n) => {
			let r = n.blocks.find((t) => t.id === e);
			r && (t ? r.label = String(t).slice(0, 80) : delete r.label);
		});
	}
	setPort(e, t, { start: n, trigger: r } = {}) {
		this.edit("port", (i) => {
			let a = i.blocks.find((t) => t.id === e);
			if (!a) return;
			let o = { ...a.ports[t] ?? {} };
			n !== void 0 && (n === null || n === "" ? delete o.start : o.start = A(n)), r !== void 0 && (String(t).startsWith("$") ? r ? o.trigger = !0 : delete o.trigger : r ? delete o.trigger : o.trigger = !1), Object.keys(o).length ? a.ports[t] = o : delete a.ports[t];
		});
	}
	setSettingLinked(e, t, n) {
		this.edit("setting", (r) => {
			let i = r.blocks.find((t) => t.id === e);
			if (!i || typeof t != "string" || !/^[a-zA-Z][a-zA-Z0-9]{0,30}$/.test(t)) return;
			let a = (i.settings ?? []).filter((e) => e !== t);
			if (n && a.push(t), a.length ? i.settings = a : delete i.settings, n) return;
			let o = "$" + t;
			delete i.ports[o], i.hide?.inputs && (delete i.hide.inputs[o], ke(i.hide) || delete i.hide), r.links = r.links.filter((t) => t.to[0] !== e || t.to[1] !== o);
			for (let t of r.groups ?? []) t.expose = t.expose.filter((t) => t.block !== e || t.side !== "in" || t.port !== o);
			Me(r);
		});
	}
	setPortHidden(e, t, n, r, i = null) {
		return r && this.linksOf(e, n, t).length ? !1 : (this.edit("portHidden", (a) => {
			let o = a.blocks.find((t) => t.id === e);
			o && (o.hide ??= {
				inputs: {},
				outputs: {}
			}, o.hide[t] ??= {}, !!r === De(null, t, n, i) ? delete o.hide[t][n] : o.hide[t][n] = !!r, ke(o.hide) || delete o.hide);
		}), !0);
	}
	addPort(e, t, n, r) {
		return this.edit("addPort", (i) => {
			let a = i.blocks.find((t) => t.id === e);
			if (!a) throw Error(E("model.unknownBlock"));
			return Pe(a, t, n, r);
		});
	}
	removePort(e, t, n) {
		this.edit("removePort", (r) => {
			let i = r.blocks.find((t) => t.id === e), a = i?.added?.[t];
			if (!a || !a.some((e) => e.id === n)) throw Error(E("model.onlyAdded"));
			i.added[t] = a.filter((e) => e.id !== n), delete i.ports[n], i.hide?.[t] && (delete i.hide[t][n], ke(i.hide) || delete i.hide), r.links = r.links.filter((r) => !(t === "inputs" ? r.to[0] === e && r.to[1] === n : r.from[0] === e && r.from[1] === n));
			for (let i of r.groups ?? []) i.expose = i.expose.filter((r) => r.block !== e || r.port !== n || r.side !== (t === "inputs" ? "in" : "out"));
			Me(r);
		});
	}
	renamePort(e, t, n, r) {
		this.edit("renamePort", (i) => {
			let a = i.blocks.find((t) => t.id === e)?.added?.[t]?.find((e) => e.id === n);
			a && (a.name = String(r).trim().slice(0, 60) || a.name);
		});
	}
	movePort(e, t, n, r) {
		this.edit("movePort", (i) => {
			let a = i.blocks.find((t) => t.id === e)?.added?.[t];
			if (!a || n < 0 || n >= a.length) return;
			let [o] = a.splice(n, 1);
			a.splice(Math.max(0, Math.min(a.length, r)), 0, o);
		});
	}
	linksOf(e, t, n) {
		return this.data.links.filter((r) => n === "inputs" ? r.to[0] === e && r.to[1] === t : r.from[0] === e && r.from[1] === t);
	}
	connect(e, t) {
		return !this.canLink(e, t) || this.data.links.some((n) => n.from[0] === e[0] && n.from[1] === e[1] && n.to[0] === t[0] && n.to[1] === t[1]) ? !1 : (this.edit("link", (n) => {
			n.links.push({
				from: [...e],
				to: [...t]
			}), Me(n);
		}), !0);
	}
	connectMany(e) {
		let t = [];
		for (let [n, r] of e) {
			if (!this.canLink(n, r)) continue;
			let e = (e) => e.from[0] === n[0] && e.from[1] === n[1] && e.to[0] === r[0] && e.to[1] === r[1];
			this.data.links.some(e) || t.some(e) || t.push({
				from: [...n],
				to: [...r]
			});
		}
		return t.length && this.edit("link", (e) => {
			e.links.push(...t), Me(e);
		}), t.length;
	}
	relink(e, t) {
		return this.canLink(e.from, t) ? (this.edit("relink", (n) => {
			n.links = n.links.filter((t) => Ie(t) !== Ie(e)), n.links.some((n) => Ie(n) === Ie({
				from: e.from,
				to: t
			})) || n.links.push({
				from: [...e.from],
				to: [...t]
			}), Me(n);
		}), !0) : !1;
	}
	disconnect(e) {
		let t = new Set(e.map(Ie));
		this.edit("unlink", (e) => {
			e.links = e.links.filter((e) => !t.has(Ie(e)));
		});
	}
	setView(e) {
		this.edit("view", (t) => {
			t.view = {
				x: Math.round(e.x),
				y: Math.round(e.y),
				zoom: Math.round(e.zoom * 1e3) / 1e3
			};
		}, { record: !1 });
	}
	rename(e) {
		this.edit("rename", (t) => {
			t.name = String(e).slice(0, 80);
		});
	}
	schemaPorts(e) {
		let t = [], n = [];
		for (let r of this.data.blocks) {
			let i = e(r.type)?.role;
			i === "schemaIn" && t.push({
				name: String(r.config.port ?? ""),
				type: r.config.type ?? "any",
				block: r.id,
				description: r.config.description ?? ""
			}), i === "schemaOut" && n.push({
				name: String(r.config.port ?? ""),
				type: r.config.type ?? "any",
				block: r.id,
				description: r.config.description ?? ""
			});
		}
		return {
			inputs: t,
			outputs: n
		};
	}
	componentObjects(e) {
		return this.data.blocks.filter((t) => e(t.type)?.role === "component").map((e) => ({
			block: e.id,
			window: e.config.window,
			component: e.config.component
		}));
	}
}, Ie = (e) => `${e.from[0]}.${e.from[1]}>${e.to[0]}.${e.to[1]}`;
function Le(e, t, n) {
	if (!k(e) || t > 32 || typeof e.type != "string") return null;
	let r = ve.test(String(e.id ?? "")) && !n.has(e.id) ? e.id : null;
	r ||= xe((e.type.split(".").pop() || "c").replace(/[^a-zA-Z]/g, "").toLowerCase() || "c", n), n.add(r);
	let i = {
		id: r,
		type: e.type,
		v: Number.isInteger(e.v) ? e.v : 1,
		props: k(e.props) ? e.props : {}
	};
	return k(e.added) && (i.added = {
		inputs: Array.isArray(e.added.inputs) ? e.added.inputs : [],
		outputs: Array.isArray(e.added.outputs) ? e.added.outputs : []
	}), k(e.layout) && (i.layout = e.layout), Array.isArray(e.children) && (i.children = e.children.map((e) => Le(e, t + 1, n)).filter(Boolean)), i;
}
var Re = Object.freeze(["normal", "maximized"]), ze = class e extends be {
	static create(t = "Finestra") {
		return new e({
			format: D.window,
			title: String(t),
			size: {
				w: 480,
				h: 360,
				resizable: !0
			},
			state: "normal",
			modal: !1,
			onTop: !1,
			root: {
				id: "root",
				type: "ui.column",
				props: {
					gap: 10,
					padding: 14
				},
				children: []
			}
		});
	}
	static parse(t) {
		let n = typeof t == "string" ? JSON.parse(t) : t;
		if (!k(n) || n.format !== D.window) throw Error(E("model.notWindow"));
		let r = Le(n.root, 0, /* @__PURE__ */ new Set()) ?? {
			id: "root",
			type: "ui.column",
			props: {},
			children: []
		}, i = k(n.size) ? {
			w: Math.max(160, Number(n.size.w) || 480),
			h: Math.max(120, Number(n.size.h) || 360),
			resizable: n.size.resizable !== !1
		} : {
			w: 480,
			h: 360,
			resizable: !0
		};
		return new e({
			format: D.window,
			title: String(n.title ?? "Finestra"),
			size: i,
			state: Re.includes(n.state) ? n.state : "normal",
			modal: n.modal === !0,
			onTop: n.onTop === !0,
			root: r
		});
	}
	nodes() {
		let e = [], t = (n, r, i, a) => {
			e.push({
				node: n,
				parent: r,
				index: i,
				depth: a
			}), (n.children ?? []).forEach((e, r) => t(e, n, r, a + 1));
		};
		return t(this.data.root, null, 0, 0), e;
	}
	find(e) {
		return this.nodes().find((t) => t.node.id === e) ?? null;
	}
	add(e, t = "root", n = Infinity, r = {}) {
		return this.edit("add", (i) => {
			let a = [], o = (e) => {
				a.push(e), (e.children ?? []).forEach(o);
			};
			o(i.root);
			let s = a.find((e) => e.id === t);
			if (!s || !Array.isArray(s.children)) throw Error(E("model.intoContainer"));
			let c = xe((e.type.split(".").pop() || "c").replace(/[^a-zA-Z]/g, "").toLowerCase() || "c", new Set(a.map((e) => e.id))), l = Object.fromEntries((e.props ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default])), u = {
				id: c,
				type: e.type,
				v: e.version,
				props: {
					...l,
					...r
				}
			};
			return e.container && (u.children = []), s.children.splice(Math.min(n, s.children.length), 0, u), c;
		});
	}
	remove(e) {
		let t = new Set(e);
		this.edit("remove", (e) => {
			let n = (e) => {
				e.children && (e.children = e.children.filter((e) => !t.has(e.id)), e.children.forEach(n));
			};
			n(e.root);
		});
	}
	extractNode(e) {
		let t = e === "root" ? null : this.find(e);
		return t ? A(t.node) : null;
	}
	insertNode(e, t = "root", n = Infinity) {
		return this.edit("insert", (r) => {
			let i = [], a = (e, t) => {
				i.push({
					n: e,
					depth: t
				}), (e.children ?? []).forEach((e) => a(e, t + 1));
			};
			a(r.root, 0);
			let o = i.find((e) => e.n.id === t);
			if (!o || !Array.isArray(o.n.children)) throw Error(E("model.intoContainer"));
			let s = Le(A(e), o.depth + 1, new Set(i.map((e) => e.n.id)));
			return s ? (o.n.children.splice(Math.max(0, Math.min(n, o.n.children.length)), 0, s), s.id) : null;
		});
	}
	move(e, t, n) {
		this.edit("move", (r) => {
			let i = [], a = (e, t) => {
				i.push({
					n: e,
					p: t
				}), (e.children ?? []).forEach((t) => a(t, e));
			};
			a(r.root, null);
			let o = i.find((t) => t.n.id === e), s = i.find((e) => e.n.id === t)?.n;
			if (!o?.p || !s?.children) return;
			for (let n = i.find((e) => e.n.id === t); n; n = i.find((e) => e.n === n.p)) if (n.n.id === e) return;
			let c = o.p.children.indexOf(o.n);
			o.p.children.splice(c, 1);
			let l = o.p === s && c < n ? n - 1 : n;
			s.children.splice(Math.max(0, Math.min(s.children.length, l)), 0, o.n);
		});
	}
	setProp(e, t, n) {
		this.edit("prop", (r) => {
			let i = (r) => r.id === e ? (n === void 0 ? delete r.props[t] : r.props[t] = A(n), !0) : (r.children ?? []).some(i);
			i(r.root);
		});
	}
	setLayout(e, t) {
		this.edit("layout", (n) => {
			let r = (n) => n.id === e ? (n.layout = {
				...n.layout ?? {},
				...t
			}, !0) : (n.children ?? []).some(r);
			r(n.root);
		});
	}
	addPort(e, t, n, r) {
		return this.edit("addPort", (i) => {
			let a = null, o = (t) => {
				t.id === e ? a = t : (t.children ?? []).forEach(o);
			};
			if (o(i.root), !a) throw Error(E("model.unknownComponent"));
			return Pe(a, t, n, r);
		});
	}
	removePort(e, t, n) {
		this.edit("removePort", (r) => {
			let i = (r) => {
				r.id === e && r.added?.[t] && (r.added[t] = r.added[t].filter((e) => e.id !== n)), (r.children ?? []).forEach(i);
			};
			i(r.root);
		});
	}
	renamePort(e, t, n, r) {
		this.edit("renamePort", (i) => {
			let a = (i) => {
				let o = i.id === e ? i.added?.[t]?.find((e) => e.id === n) : null;
				o && (o.name = String(r).trim().slice(0, 60) || o.name), (i.children ?? []).forEach(a);
			};
			a(i.root);
		});
	}
	setPortProp(e, t, n, r, i) {
		typeof r == "string" && r && ![
			"__proto__",
			"constructor",
			"prototype"
		].includes(r) && this.edit("portProp", (a) => {
			let o = (a) => {
				let s = a.id === e ? a.added?.[t]?.find((e) => e.id === n) : null;
				if (s) {
					let e = k(s.props) ? s.props : {};
					i === void 0 ? delete e[r] : e[r] = A(i), Object.keys(e).length ? s.props = e : delete s.props;
				}
				(a.children ?? []).forEach(o);
			};
			o(a.root);
		});
	}
	setTitle(e) {
		this.edit("title", (t) => {
			t.title = String(e).slice(0, 120);
		});
	}
	setSize(e) {
		this.edit("size", (t) => {
			t.size = {
				...t.size,
				...e
			};
		});
	}
	setOptions({ state: e, modal: t, onTop: n } = {}) {
		this.edit("options", (r) => {
			Re.includes(e) && (r.state = e), t !== void 0 && (r.modal = !!t), n !== void 0 && (r.onTop = !!n);
		});
	}
	components(e) {
		return this.nodes().map((e) => e.node).filter((t) => t.id !== "root" && !e(t.type)?.container);
	}
}, Be = class e extends be {
	static create(t = "Progetto") {
		return new e({
			format: D.project,
			name: String(t),
			version: "1.0.0",
			description: "",
			schemas: {},
			windows: {},
			main: null,
			links: [],
			consoles: {
				list: [{
					id: "main",
					name: "Principale"
				}],
				outside: "onInput",
				closeAfterAnswer: !0,
				notify: !0,
				copyToLog: "warnings",
				mainOpens: "start"
			},
			options: {
				keepValues: !0,
				syncCopies: !0
			},
			entrypoints: {},
			uses: {},
			texts: {},
			app: {
				id: null,
				glyph: null,
				color: null,
				runs: "open"
			}
		});
	}
	static parse(t) {
		let n = typeof t == "string" ? JSON.parse(t) : t;
		if (!k(n) || n.format !== D.project) throw Error(E("model.notProject"));
		let r = e.create(n.name).data, i = (e) => Object.fromEntries(Object.entries(k(e) ? e : {}).filter(([e, t]) => typeof t == "string" && e && t));
		return new e({
			...r,
			...n,
			schemas: i(n.schemas),
			windows: i(n.windows),
			links: (Array.isArray(n.links) ? n.links : []).filter((e) => typeof e?.from == "string" && typeof e?.to == "string"),
			consoles: {
				...r.consoles,
				...k(n.consoles) ? n.consoles : {}
			},
			options: {
				...r.options,
				...k(n.options) ? n.options : {}
			},
			entrypoints: k(n.entrypoints) ? n.entrypoints : {},
			app: {
				...r.app,
				...k(n.app) ? n.app : {}
			},
			format: D.project
		});
	}
	setElement(e, t, n) {
		this.edit("element", (r) => {
			r[e][t] = n, e === "windows" && !r.main && (r.main = t);
		});
	}
	removeElement(e, t) {
		this.edit("removeElement", (n) => {
			delete n[e][t], e === "schemas" && (n.links = n.links.filter((e) => !e.from.startsWith(`${t}:`) && !e.to.startsWith(`${t}:`))), e === "windows" && (delete n.entrypoints[t], n.main === t && (n.main = Object.keys(n.windows)[0] ?? null));
		});
	}
	renameElement(e, t, n, r) {
		this.edit("renameElement", (i) => {
			if (!(!(t in i[e]) || n in i[e])) {
				if (i[e] = Object.fromEntries(Object.entries(i[e]).map(([e, i]) => e === t ? [n, r ?? i] : [e, i])), e === "schemas") {
					let e = (e) => e.startsWith(`${t}:`) ? `${n}:${e.slice(t.length + 1)}` : e;
					i.links = i.links.map((t) => ({
						from: e(t.from),
						to: e(t.to)
					}));
				}
				e === "windows" && (i.main === t && (i.main = n), i.entrypoints[t] && (i.entrypoints[n] = i.entrypoints[t], delete i.entrypoints[t]));
			}
		});
	}
	setMain(e) {
		this.edit("main", (t) => {
			e in t.windows && (t.main = e);
		});
	}
	link(e, t) {
		return !this.data.links.some((n) => n.from === e && n.to === t) && (this.edit("link", (n) => {
			n.links.push({
				from: e,
				to: t
			});
		}), !0);
	}
	unlink(e, t) {
		this.edit("unlink", (n) => {
			n.links = n.links.filter((n) => n.from !== e || n.to !== t);
		});
	}
	renamePortRef(e, t, n) {
		this.edit("renamePort", (r) => {
			let i = (r) => r === `${e}:${t}` ? `${e}:${n}` : r;
			r.links = r.links.map((e) => ({
				from: i(e.from),
				to: i(e.to)
			}));
		});
	}
	setConsoles(e) {
		this.edit("consoles", (t) => {
			t.consoles = {
				...t.consoles,
				...A(e)
			};
		});
	}
	addConsole(e) {
		return this.edit("addConsole", (t) => {
			let n = xe("c", new Set(t.consoles.list.map((e) => e.id)));
			return t.consoles.list.push({
				id: n,
				name: String(e).slice(0, 60) || n
			}), n;
		});
	}
	removeConsole(e) {
		if (e === "main") throw Error(E("model.mainConsole"));
		this.edit("removeConsole", (t) => {
			t.consoles.list = t.consoles.list.filter((t) => t.id !== e);
		});
	}
	updateConsole(e, t) {
		this.edit("console", (n) => {
			let r = n.consoles.list.find((t) => t.id === e);
			r && Object.assign(r, A(t), { id: e });
		});
	}
	setOptions(e) {
		this.edit("options", (t) => {
			t.options = {
				...t.options,
				...A(e)
			};
		});
	}
	setEntrypoint(e, t) {
		this.edit("entrypoint", (n) => {
			t ? n.entrypoints[e] = A(t) : delete n.entrypoints[e];
		});
	}
	setInfo(e) {
		this.edit("info", (t) => {
			for (let n of [
				"name",
				"version",
				"description",
				"icon"
			]) e[n] !== void 0 && (t[n] = e[n]);
		});
	}
	setApp(e) {
		this.edit("app", (t) => {
			t.app = {
				...t.app,
				...A(e)
			};
		});
	}
	setTexts(e) {
		this.edit("texts", (t) => {
			t.texts = A(e);
		});
	}
}, Ve = class e extends be {
	static create(t = "Test", n = { kind: "project" }) {
		return new e({
			format: D.test,
			name: String(t),
			description: "",
			scope: A(n),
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
		if (!k(n) || n.format !== D.test) throw Error(E("model.notTest"));
		return new e(A(n));
	}
};
// app/lib/ui/format.js
function He(e, t = "en", n = 18) {
	let r;
	return r = e === null ? "∅" : typeof e == "number" ? Number.isFinite(e) ? new Intl.NumberFormat(t, { maximumFractionDigits: 3 }).format(e) : String(e) : typeof e == "boolean" ? e ? t.startsWith("it") ? "sì" : "yes" : "no" : typeof e == "string" ? e : Array.isArray(e) ? `[${e.length}]` : typeof e == "object" && typeof e.message == "string" && "at" in e ? `⚠ ${e.message}` : typeof e == "object" ? `{${Object.keys(e).slice(0, 2).join(", ")}${Object.keys(e).length > 2 ? "…" : ""}}` : String(e), r.length > n ? `${r.slice(0, n - 1)}…` : r;
}
// app/lib/ui/shapes.js
var Ue = "http://www.w3.org/2000/svg", We = [
	"rect",
	"rounded",
	"ellipse",
	"diamond",
	"triangle"
], Ge = (e, t) => {
	let n = typeof e == "number" ? e : Number(String(e ?? "").replace(",", "."));
	return Number.isFinite(n) ? n : t;
}, Ke = (e, t, n, r) => Math.min(n, Math.max(t, Ge(e, r)));
function qe(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return /^#[0-9a-fA-F]{3,8}$/.test(t) || /^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/.test(t) || /^[a-zA-Z]{3,24}$/.test(t) ? t : null;
}
function Je(e, t = null) {
	return [
		`font-size:${Ke(e.size, 8, 96, 14)}px`,
		e.bold ? "font-weight:700" : "",
		e.italic ? "font-style:italic" : "",
		e.underline ? "text-decoration:underline" : "",
		t ? `color:${t}` : ""
	].filter(Boolean).join(";");
}
function Ye(e) {
	let t = (e, t) => {
		let n = document.createElementNS(Ue, e);
		for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
		return n;
	}, n = Ke(e.w, 4, 4e3, 200), r = Ke(e.h, 4, 4e3, 120), i = Ke(e.strokeWidth, 0, 40, 2), a = t("svg", {
		width: n,
		height: r,
		viewBox: `0 0 ${n} ${r}`,
		overflow: "visible",
		"aria-hidden": "true"
	}), o = qe(e.stroke) ?? "currentColor", s = {
		stroke: i ? o : "none",
		"stroke-width": i,
		"stroke-linejoin": "round",
		"stroke-linecap": e.dash === "dotted" ? "round" : "butt"
	};
	i && e.dash === "dashed" && (s["stroke-dasharray"] = `${i * 4} ${i * 2.5}`), i && e.dash === "dotted" && (s["stroke-dasharray"] = `0 ${i * 2.2}`);
	let c = We.includes(e.shape) ? qe(e.fill) ?? "none" : "none", l = i / 2;
	switch (e.shape) {
		case "line": {
			let [c, l, u, d] = {
				horizontal: [
					0,
					r / 2,
					n,
					r / 2
				],
				vertical: [
					n / 2,
					0,
					n / 2,
					r
				],
				down: [
					0,
					0,
					n,
					r
				],
				up: [
					0,
					r,
					n,
					0
				]
			}[e.direction] ?? [
				0,
				r / 2,
				n,
				r / 2
			], f = Math.hypot(u - c, d - l) || 1, p = (u - c) / f, m = (d - l) / f, h = Math.max(8, i * 3.5), g = e.arrows === "end" || e.arrows === "both", _ = e.arrows === "start" || e.arrows === "both", v = (e, n, r, i) => t("path", {
				d: `M${e} ${n} L${e - r * h - i * h * .45} ${n - i * h + r * h * .45} L${e - r * h + i * h * .45} ${n - i * h - r * h * .45}Z`,
				fill: o,
				stroke: "none",
				class: "head"
			}), y = [];
			g && (y.push(v(u, d, p, m)), u -= p * h * .8, d -= m * h * .8), _ && (y.push(v(c, l, -p, -m)), c += p * h * .8, l += m * h * .8), a.append(t("line", {
				x1: c,
				y1: l,
				x2: u,
				y2: d,
				...s,
				fill: "none"
			}), ...y);
			break;
		}
		case "ellipse":
			a.append(t("ellipse", {
				cx: n / 2,
				cy: r / 2,
				rx: Math.max(.5, n / 2 - l),
				ry: Math.max(.5, r / 2 - l),
				fill: c,
				...s
			}));
			break;
		case "diamond":
			a.append(t("polygon", {
				points: `${n / 2},${l} ${n - l},${r / 2} ${n / 2},${r - l} ${l},${r / 2}`,
				fill: c,
				...s
			}));
			break;
		case "triangle":
			a.append(t("polygon", {
				points: `${n / 2},${l} ${n - l},${r - l} ${l},${r - l}`,
				fill: c,
				...s
			}));
			break;
		default: {
			let o = e.shape === "rounded" ? Math.min(Ke(e.radius, 0, 400, 12), n / 2, r / 2) : 0;
			a.append(t("rect", {
				x: l,
				y: l,
				width: Math.max(.5, n - i),
				height: Math.max(.5, r - i),
				rx: o,
				ry: o,
				fill: c,
				...s
			}));
		}
	}
	return a;
}
// app/lib/ui/LogicCanvas.js
var Xe = .2, Ze = 2.5, Qe = 20, $e = 20, et = 50, tt = 12, nt = 200, rt = 30, it = Object.freeze({
	number: "#58a6ff",
	bool: "#f0b429",
	text: "#3fb950",
	object: "#bc8cff",
	list: "#39c5bb",
	matrix: "#2fb7a5",
	any: "#9aa1ad",
	pulse: "#f778ba",
	error: "#ff2b2b"
}), at = /^#[0-9a-f]{6}$/i;
function ot(e, t = {}) {
	for (let n of Object.keys(it)) {
		let r = t?.[n];
		typeof r == "string" && at.test(r) ? e.style.setProperty(`--lt-${n}`, r) : e.style.removeProperty(`--lt-${n}`);
	}
}
var st = 600, ct = (e) => at.test(String(e.config?.custom?.color ?? "")) ? e.config.custom.color : null;
function lt(e) {
	return typeof e == "number" ? "number" : typeof e == "boolean" ? "bool" : typeof e == "string" ? "text" : Array.isArray(e) ? e.length && e.every((e) => Array.isArray(e)) ? "matrix" : "list" : e && typeof e == "object" ? "object" : null;
}
var ut = 16, dt = 28, ft = null, pt = Object.freeze({
	write: (e) => {
		ft = JSON.parse(JSON.stringify(e));
	},
	read: () => ft ? JSON.parse(JSON.stringify(ft)) : null,
	has: () => !!ft?.blocks?.length
}), mt = class extends t {
	el;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l = /* @__PURE__ */ new Map();
	#u = /* @__PURE__ */ new Map();
	#d = {
		x: 0,
		y: 0,
		zoom: 1
	};
	#f = /* @__PURE__ */ new Map();
	#p = /* @__PURE__ */ new Map();
	#m = /* @__PURE__ */ new Set();
	#h = /* @__PURE__ */ new Set();
	#g = /* @__PURE__ */ new Set();
	#_ = null;
	#v = [];
	#y = /* @__PURE__ */ new Map();
	#b = /* @__PURE__ */ new Map();
	#x = "";
	#S = !1;
	#C = null;
	#w = null;
	#T;
	#E = [];
	#D = {
		portValues: !0,
		linkValues: !0,
		arrows: !0,
		flow: !0
	};
	#O = pt;
	#k = null;
	#A = null;
	#j = !1;
	#M = !1;
	#N = [];
	constructor({ schema: e, catalog: t, lang: n = "en", componentOf: r = () => null, labels: i = {}, readOnly: a = !1, display: o = {}, typeColors: s = null, clipboard: c = pt, blockClass: l = null } = {}) {
		if (super(), this.#c = typeof l == "function" ? l : () => "", this.#O = c || null, this.#r = e, this.#i = n, this.#a = r, this.#o = {
			error: _e("model.error"),
			missing: _e("model.missing"),
			run: "Run",
			group: "Group",
			blocks: "{n} blocks",
			thread: "Thread",
			collapse: "Collapse",
			runOff: "Nothing is linked to Run: the group does not start",
			...i
		}, this.#s = a, this.setCatalog(t), this.#t = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.#t.setAttribute("class", "lgc-links"), this.#e = f("div", { class: "lgc-world" }, this.#t), this.#T = f("div", { class: "lgc-edges" }), this.#n = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.#n.setAttribute("class", "lgc-arrows"), this.#n.setAttribute("aria-hidden", "true"), this.el = f("div", {
			class: "lgc",
			tabIndex: 0,
			dataset: {
				wheel: "native",
				pan: "native"
			}
		}, this.#e, this.#n, this.#T), this.#F(o), s && ot(this.el, s), this.#d = { ...e.data.view ?? {
			x: 0,
			y: 0,
			zoom: 1
		} }, this.#ae(), typeof ResizeObserver == "function") {
			let e = new ResizeObserver(() => {
				this.#M && this.el.getClientRects().length ? (this.#K(), this.#X()) : this.#Z();
			});
			e.observe(this.el), this.#N.push(() => e.disconnect());
		}
		let u = () => this.refresh();
		e.on("change", u), this.#N.push(() => e.off("change", u)), this.refresh();
	}
	get view() {
		return { ...this.#d };
	}
	get selection() {
		return {
			blocks: [...this.#m],
			links: [...this.#h],
			groups: [...this.#g]
		};
	}
	get readOnly() {
		return this.#s;
	}
	setCatalog(e) {
		this.#l = new Map((e?.packages ?? []).flatMap((e) => e.blocks.map((e) => [e.type, e]))), this.#u.clear(), this.#e && this.refresh(!0);
	}
	def(e) {
		return this.#l.get(e) ?? null;
	}
	#P(e) {
		let t = this.#l.get(e.type) ?? null;
		if (!t || !e.replaces?.type) return t;
		let n = `${e.type}|${e.replaces.type}`;
		return this.#u.has(n) || this.#u.set(n, je(t, this.#l.get(e.replaces.type) ?? null)), this.#u.get(n);
	}
	setReadOnly(e) {
		this.#s = !!e, this.el.classList.toggle("lgc-ro", this.#s);
	}
	get display() {
		return { ...this.#D };
	}
	setDisplay(e = {}) {
		let t = this.#I;
		this.#F(e), this.#_ && t !== this.#I && (this.#I ? this.#ne() : this.#re()), this.#ie(), this.#X();
	}
	#F(e) {
		for (let t of [
			"portValues",
			"linkValues",
			"arrows",
			"flow"
		]) typeof e?.[t] == "boolean" && (this.#D[t] = e[t]);
		this.el.classList.toggle("lgc-noportv", !this.#D.portValues), this.el.classList.toggle("lgc-noflow", !this.#D.flow);
	}
	get #I() {
		return this.#D.portValues || this.#D.linkValues;
	}
	setTypeColors(e = {}) {
		ot(this.el, e);
	}
	destroy() {
		this.#ge(!1), this.detach(), this.#N.forEach((e) => e()), this.el.remove();
	}
	refresh(e = !1) {
		let t = this.#r.data, n = this.#r.groups, r = /* @__PURE__ */ new Map();
		for (let e of n) if (e.collapsed) for (let t of e.blocks) r.set(t, e);
		let i = /* @__PURE__ */ new Map();
		for (let e of n) if (!e.collapsed) for (let t of e.expose) (i.get(t.block) ?? i.set(t.block, /* @__PURE__ */ new Set()).get(t.block)).add(`${t.side}:${t.port}`);
		let a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = (e, t) => {
			o.has(e) || o.set(e, /* @__PURE__ */ new Set()), o.get(e).add(t);
		};
		for (let e of t.links) s(e.from[0], `out:${e.from[1]}`), s(e.to[0], `in:${e.to[1]}`);
		for (let n of t.blocks) {
			if (r.has(n.id)) continue;
			a.add(n.id);
			let t = this.#P(n), s = t?.role === "component" ? this.#a(n) : null, c = o.get(n.id) ?? /* @__PURE__ */ new Set(), l = i.get(n.id) ?? /* @__PURE__ */ new Set(), u = JSON.stringify([
				n,
				!!t,
				s?.def?.type,
				s?.added,
				this.#i,
				[...c].sort(),
				[...l].sort(),
				this.#c(n)
			]), d = this.#f.get(n.id);
			if (d?.editing) continue;
			if (!d || d.sig !== u || e) {
				let e = t?.role === "drawing" ? this.#R(n, t) : this.#L(n, t, s, c, l);
				d ? d.el.replaceWith(e.el) : this.#e.append(e.el), d = {
					...e,
					sig: u
				}, this.#f.set(n.id, d);
			} else d.el.style.left = `${n.x}px`, d.el.style.top = `${n.y}px`;
			d.el.classList.toggle("sel", this.#m.has(n.id));
			let f = this.#b.get(n.id);
			d.el.classList.toggle("run", f === "run"), d.el.classList.toggle("err", f === "error");
		}
		for (let [e, t] of this.#f) a.has(e) || (t.el.remove(), this.#f.delete(e), this.#m.delete(e));
		let c = /* @__PURE__ */ new Set();
		for (let r of n) {
			c.add(r.id);
			let n = t.links.some((e) => e.to[0] === r.id), i = t.links.some((e) => e.from[0] === r.id), a = JSON.stringify([
				r,
				n,
				i,
				this.#i,
				r.collapsed ? this.#H(r, o) : null
			]), s = this.#p.get(r.id);
			if (!s || s.sig !== a || e) {
				let e = r.collapsed ? this.#U(r, o, n) : this.#W(r, n, i);
				s ? s.el.replaceWith(e.el) : this.#e.prepend(e.el), s = {
					...e,
					sig: a,
					collapsed: r.collapsed
				}, this.#p.set(r.id, s);
			}
			this.#G(r, s), s.el.classList.toggle("sel", this.#g.has(r.id)), s.el.classList.toggle("run", this.#b.get(r.id) === "run");
		}
		for (let [e, t] of this.#p) c.has(e) || (t.el.remove(), this.#p.delete(e), this.#g.delete(e));
		this.#e.prepend(...[...this.#p.values()].filter((e) => !e.collapsed).map((e) => e.el)), this.#e.prepend(this.#t);
		let l = new Set(t.links.map(Ie));
		for (let e of this.#h) l.has(e) || this.#h.delete(e);
		this.#ee(), this.#X();
	}
	#L(e, t, n, r, i = /* @__PURE__ */ new Set()) {
		let a = this.#i, o = t ? Se(e, t, {
			lang: a,
			component: n,
			errorLabel: this.#o.error
		}) : {
			inputs: [],
			outputs: []
		}, s = new Set([...r].filter((e) => e.startsWith("in:")).map((e) => e.slice(3))), c = new Set([...r].filter((e) => e.startsWith("out:")).map((e) => e.slice(4))), l = {
			inputs: o.inputs.filter((e) => !e.hidden || s.has(e.name)),
			outputs: o.outputs.filter((e) => !e.hidden || c.has(e.name))
		}, { title: u, kind: d, sub: p } = this.#B(e, t, n), h = /* @__PURE__ */ new Map(), g = (t, n) => {
			let r = ht(t, n, e.id, t.name, (n === "in" ? s : c).has(t.name));
			return n === "in" && (t.setting ? !t.trigger : e.ports?.[t.name]?.trigger === !1) && r.classList.add("notrigger"), t.setting && r.classList.add("setting", ...t === l.inputs.find((e) => e.setting) ? ["first"] : []), i.has(`${n}:${t.name}`) && r.classList.add("exposed"), h.set(`${n}:${t.name}`, r), r;
		};
		return {
			el: f("div", {
				class: `lgc-block cat-${t?.category ?? "missing"}${t ? "" : " ghost"}${t?.role ? ` role-${t.role}` : ""}${e.mirror ? " mirror" : ""}${e.replaces ? " test-sub" : ""}${t?.testOnly || e.config?.custom?.testOnly ? " test-only" : ""}${e.config?.custom ? " custom" : ""} ${this.#c(e) ?? ""}`.trim(),
				dataset: { id: e.id },
				style: `left:${e.x}px;top:${e.y}px`
			}, f("div", {
				class: "lgc-h",
				...ct(e) && { style: `--lgc-custom:${ct(e)}` }
			}, m(e.config?.custom?.icon || t?.icon || "warning"), f("span", { class: "lgc-t" }, u), d ? f("span", { class: "lgc-k" }, d) : null), p ? f("div", { class: "lgc-sub" }, p) : null, f("div", { class: "lgc-ports" }, ...l.inputs.map((e) => g(e, "in")), ...l.outputs.map((e) => g(e, "out")))),
			ports: h
		};
	}
	#R(e, t) {
		let n = e.config ?? {}, r = (t.config ?? []).some((e) => e.key === "shape"), i = f("i", {
			class: "lgc-rs",
			dataset: { rs: e.id }
		}), a = `left:${e.x}px;top:${e.y}px`;
		if (!r) {
			let r = qe(n.background), o = [
				"start",
				"center",
				"end"
			].includes(n.align) ? n.align : "start", s = Number(n.w) > 0 ? Math.min(4e3, Math.max(20, Number(n.w))) : 0, c = String(n.text ?? ""), l = f("div", {
				class: `lgc-dt${c ? "" : " empty"}${r ? " bg" : ""}`,
				style: `${Je(n, qe(n.color))};text-align:${o};${r ? `background:${r};` : ""}${s ? `width:${s}px;` : ""}`
			}, c || (t.label?.[this.#i] ?? t.label?.en ?? ""));
			return {
				el: f("div", {
					class: "lgc-block lgc-draw lgc-draw-text",
					dataset: {
						id: e.id,
						draw: "text"
					},
					style: a
				}, l, i),
				ports: /* @__PURE__ */ new Map()
			};
		}
		let o = Ye(n), s = Math.max(10, Math.min(40, Number(n.strokeWidth) || 0) + 8);
		for (let e of [...o.children]) {
			if (e.classList.contains("head")) continue;
			let t = e.cloneNode();
			for (let [e, n] of Object.entries({
				stroke: "transparent",
				"stroke-width": s,
				fill: "none",
				class: "lgc-dhit"
			})) t.setAttribute(e, String(n));
			t.removeAttribute("stroke-dasharray"), o.append(t);
		}
		let c = String(n.text ?? ""), l = n.shape !== "line" && !!qe(n.fill), u = f("div", {
			class: `lgc-dt${c ? "" : " empty"}`,
			style: Je({ size: n.textSize }),
			hidden: !c
		}, c);
		return {
			el: f("div", {
				class: `lgc-block lgc-draw lgc-draw-shape${l ? " filled" : ""}`,
				dataset: {
					id: e.id,
					draw: "shape"
				},
				style: `${a};width:${o.getAttribute("width")}px;height:${o.getAttribute("height")}px`
			}, o, u, i),
			ports: /* @__PURE__ */ new Map()
		};
	}
	editText(e) {
		let t = this.#f.get(e), n = this.#r.block(e);
		if (this.#s || !t || !n || this.#P(n)?.role !== "drawing" || t.editing) return;
		let r = t.el.querySelector(".lgc-dt");
		if (!r) return;
		let i = String(n.config?.text ?? "");
		t.editing = !0, t.el.classList.add("editing"), r.hidden = !1, r.classList.remove("empty"), r.textContent = i, r.contentEditable = "plaintext-only", r.contentEditable !== "plaintext-only" && (r.contentEditable = "true"), r.spellcheck = !1, r.focus({ preventScroll: !0 }), getSelection()?.selectAllChildren(r);
		let a = (n) => {
			r.removeEventListener("blur", o), r.removeEventListener("keydown", s), r.contentEditable = "false", t.editing = !1, t.el.classList.remove("editing");
			let a = r.innerText.replace(/\n$/, "").slice(0, 2e3);
			t.sig = "", n && a !== i ? this.#r.setConfig(e, "text", a) : this.refresh(), this.el.focus({ preventScroll: !0 });
		}, o = () => a(!0), s = (e) => {
			e.stopPropagation(), e.key === "Escape" ? (e.preventDefault(), a(!1)) : e.key === "Enter" && (e.ctrlKey || e.metaKey) && (e.preventDefault(), a(!0));
		};
		r.addEventListener("blur", o), r.addEventListener("keydown", s);
	}
	#z(e, t) {
		let n = this.#r.block(t), r = this.#f.get(t), i = n && this.#P(n);
		if (this.#s || !n || !r || i?.role !== "drawing") return;
		e.preventDefault(), e.stopPropagation();
		let a = r.el.dataset.draw === "shape", o = a ? Number(n.config.w) || 200 : Number(n.config.w) || r.el.offsetWidth, s = Number(n.config.h) || 120, c = e.clientX, l = e.clientY, u = null, d = (e) => {
			let t = e.altKey ? (e) => Math.round(e) : gt, d = Math.min(4e3, Math.max(a ? 4 : 20, t(o + (e.clientX - c) / this.#d.zoom))), f = Math.min(4e3, Math.max(4, t(s + (e.clientY - l) / this.#d.zoom)));
			u = {
				w: d,
				h: f
			};
			let p = this.#R({
				...n,
				config: {
					...n.config,
					w: d,
					...a && { h: f }
				}
			}, i);
			r.el.style.cssText = p.el.style.cssText, r.el.replaceChildren(...p.el.childNodes), this.#K();
		}, f = () => {
			removeEventListener("pointermove", d), removeEventListener("pointerup", f), u && (r.sig = "", this.#r.edit("resize", (e) => {
				let n = e.blocks.find((e) => e.id === t);
				n && (n.config.w = u.w, a && (n.config.h = u.h));
			}), this.refresh());
		};
		addEventListener("pointermove", d), addEventListener("pointerup", f);
	}
	#B(e, t, n) {
		let r = this.#i, i = e.config?.custom?.name, a = i ? String(i) : t ? t.label?.[r] ?? t.label?.en ?? t.type : e.type, o = e.label || a, s = "", c = t ? yt(e, t, r) : this.#o.missing;
		if ((t?.role === "schemaIn" || t?.role === "schemaOut") && (o = e.config.port || a, s = a, c = ""), t?.role === "component" && (o = `UI > ${e.label || n?.def?.label?.[r] || n?.def?.label?.en || a}`, c = `${e.config.window ?? ""} › ${e.config.component ?? ""}`), e.replaces) {
			let n = t?.realLabel ? t.realLabel[r] ?? t.realLabel.en : e.replaces.type;
			o = e.label || n, s = a, c = (this.#o.instead ?? _e("model.insteadOf")).replace("{name}", n);
		}
		return {
			title: o,
			kind: s,
			sub: c
		};
	}
	#V(e) {
		let t = [];
		for (let n of e.expose) {
			let e = this.#r.block(n.block), r = e && this.#P(e);
			if (!r) continue;
			let i = r.role === "component" ? this.#a(e) : null, a = Se(e, r, {
				lang: this.#i,
				component: i,
				errorLabel: this.#o.error
			})[n.side === "in" ? "inputs" : "outputs"].find((e) => e.name === n.port);
			a && t.push({
				block: n.block,
				side: n.side,
				port: n.port,
				label: n.name || a.label,
				type: a.type,
				title: this.#B(e, r, i).title,
				added: a.added,
				error: a.error
			});
		}
		for (let n of t) !e.expose.find((e) => e.block === n.block && e.side === n.side && e.port === n.port)?.name && t.some((e) => e !== n && e.side === n.side && e.label === n.label) && (n.label = `${n.title} · ${n.label}`);
		return t;
	}
	#H(e, t) {
		return this.#V(e).map((e) => [
			e.block,
			e.side,
			e.port,
			e.label,
			e.type,
			t.get(e.block)?.has(`${e.side}:${e.port}`)
		]);
	}
	#U(e, t, n) {
		let r = /* @__PURE__ */ new Map(), i = ht({
			name: "run",
			label: this.#o.run,
			type: "pulse"
		}, "in", e.id, "run", n);
		i.classList.add("lgc-run"), n || (i.title = this.#o.runOff ?? ""), r.set("in:run", i);
		let a = [i], o = this.#V(e);
		for (let e of ["in", "out"]) for (let n of o.filter((t) => t.side === e)) {
			let i = ht(n, e, n.block, n.port, !!t.get(n.block)?.has(`${e}:${n.port}`));
			i.title = `${n.title} › ${n.port}`, r.set(`${e}:${n.block}.${n.port}`, i), a.push(i);
		}
		return {
			el: f("div", {
				class: `lgc-block lgc-grp-c${e.thread ? " thread" : ""}${n ? "" : " off"}`,
				dataset: { group: e.id }
			}, f("div", { class: "lgc-h" }, m("group"), f("span", { class: "lgc-t" }, e.name), e.thread ? f("span", {
				class: "lgc-k",
				title: this.#o.thread
			}, m("chip")) : null), f("div", { class: "lgc-sub" }, this.#o.blocks.replace("{n}", String(e.blocks.length))), f("div", { class: "lgc-ports" }, ...a)),
			ports: r
		};
	}
	#W(e, t, n) {
		let r = /* @__PURE__ */ new Map(), i = ht({
			name: "run",
			label: this.#o.run,
			type: "pulse"
		}, "in", e.id, "run", t);
		i.classList.add("lgc-run");
		let a = ht({
			name: "run",
			label: "",
			type: "pulse"
		}, "out", e.id, "run", n);
		a.classList.add("lgc-run", "inner"), r.set("in:run", i), r.set("out:run", a);
		let o = f("div", {
			class: "lgc-gh",
			dataset: { group: e.id }
		}, i, a, m("group"), f("span", { class: "lgc-t" }, e.name), e.thread ? f("span", {
			class: "lgc-k",
			title: this.#o.thread
		}, m("chip"), this.#o.thread) : null, f("button", {
			type: "button",
			class: "lgc-gx",
			dataset: { collapse: e.id },
			title: this.#o.collapse ?? "",
			"aria-label": this.#o.collapse ?? ""
		}, m("minus")));
		return {
			el: f("div", {
				class: `lgc-grp${e.thread ? " thread" : ""}${t ? "" : " off"}`,
				dataset: { frame: e.id }
			}, o),
			ports: r
		};
	}
	#G(e, t) {
		let n = e.blocks.map((e) => this.#r.block(e)).filter(Boolean);
		if (!n.length) return;
		if (e.collapsed) {
			t.x = Math.min(...n.map((e) => e.x)), t.y = Math.min(...n.map((e) => e.y)), t.el.style.left = `${t.x}px`, t.el.style.top = `${t.y}px`;
			return;
		}
		let r = Infinity, i = Infinity, a = -Infinity, o = -Infinity;
		for (let e of n) {
			let t = this.#f.get(e.id)?.el;
			r = Math.min(r, e.x), i = Math.min(i, e.y), a = Math.max(a, e.x + (t?.offsetWidth || 140)), o = Math.max(o, e.y + (t?.offsetHeight || 60));
		}
		t.x = r - ut, t.y = i - ut - dt;
		let s = t.el.firstElementChild, c = (e) => e.offsetWidth ?? e.getBoundingClientRect().width / this.#d.zoom, l = s ? [...s.children].reduce((e, t) => e + c(t), 0) + 6 * s.children.length + 10 : 0;
		Object.assign(t.el.style, {
			left: `${t.x}px`,
			top: `${t.y}px`,
			width: `${Math.max(a - r + 32, l)}px`,
			height: `${o - i + 32 + dt}px`
		});
	}
	#K() {
		for (let e of this.#r.groups) {
			let t = this.#p.get(e.id);
			t && this.#G(e, t);
		}
	}
	groupAt(e) {
		for (let t of this.#r.groups) {
			let n = this.#p.get(t.id);
			if (!n || t.collapsed) continue;
			let r = n.el.offsetWidth, i = n.el.offsetHeight;
			if (e.x >= n.x && e.x <= n.x + r && e.y >= n.y && e.y <= n.y + i) return t.id;
		}
		return null;
	}
	#q(e, t, n) {
		if (this.#r.group(e)) return this.#p.get(e)?.ports.get(`${t}:${n}`) ?? null;
		let r = this.#r.groupOf(e);
		return r?.collapsed ? this.#p.get(r.id)?.ports.get(`${t}:${e}.${n}`) ?? null : this.#f.get(e)?.ports.get(`${t}:${n}`) ?? null;
	}
	#J(e, t, n) {
		let r = this.#q(e, t, n);
		if (!r) return null;
		let i = this.#r.group(e), a = i ? null : this.#r.groupOf(e);
		if (i || a?.collapsed) {
			let e = this.#p.get(i?.id ?? a.id);
			return i && !i.collapsed ? {
				x: e.x + (t === "in" ? 0 : r.offsetLeft + r.offsetWidth),
				y: e.y + r.offsetTop + r.offsetHeight / 2,
				dir: t === "in" ? -1 : 1
			} : {
				x: e.x + (t === "in" ? 0 : e.el.offsetWidth),
				y: e.y + r.offsetTop + r.offsetHeight / 2,
				dir: t === "in" ? -1 : 1
			};
		}
		let o = this.#f.get(e), s = this.#r.block(e), c = t === "out" != !!s.mirror;
		return {
			x: s.x + (c ? o.el.offsetWidth : 0),
			y: s.y + r.offsetTop + r.offsetHeight / 2,
			dir: c ? 1 : -1
		};
	}
	#Y(e) {
		let t = (e, t) => this.#r.group(e[0]) ? t ? e[0] : null : this.#r.groupOf(e[0])?.id ?? null, n = t(e.from, !0), r = t(e.to, !1);
		return !!n && n === r && !!this.#r.group(n)?.collapsed;
	}
	#X() {
		let e = "http://www.w3.org/2000/svg";
		this.#M = !this.el.getClientRects().length, this.#t.replaceChildren();
		for (let e of this.#e.querySelectorAll(".lgc-val")) e.remove();
		this.#E = [];
		for (let t of this.#r.data.links) {
			if (this.#Y(t)) continue;
			let n = this.#J(t.from[0], "out", t.from[1]), r = this.#J(t.to[0], "in", t.to[1]);
			if (!n || !r) continue;
			let i = Ie(t), a = this.#q(t.from[0], "out", t.from[1])?.dataset.type ?? "any", o = this.#q(t.to[0], "in", t.to[1])?.dataset.type ?? "any", s = this.#y.get(`${t.from[0]}.${t.from[1]}`), c = a === "any" ? o === "any" ? lt(s) ?? "any" : o : a, l = _t(n, r), u = document.createElementNS(e, "path");
			u.setAttribute("d", l), u.setAttribute("class", "lgc-hit"), u.dataset.link = i;
			let d = document.createElementNS(e, "path");
			if (d.setAttribute("d", l), d.setAttribute("class", `lgc-link t-${c}${this.#h.has(i) ? " sel" : ""}${t.from[1] === "error" ? " error" : ""}${Ae(a, o) ? "" : " mismatch"}`), d.dataset.link = i, this.#t.append(u, d), this.#E.push({
				a: n,
				b: r,
				type: t.from[1] === "error" ? "error" : c,
				from: [t.from[0], t.from[1]],
				to: [t.to[0], t.to[1]]
			}), s !== void 0) {
				d.classList.add("live"), d.style.animationDelay = `-${Math.round(performance.now() % st)}ms`;
				let i = document.createElementNS(e, "title");
				if (i.textContent = He(s, this.#i), u.append(i), this.#D.linkValues) {
					let e = f("span", {
						class: `lgc-val${t.from[1] === "error" ? " error" : ""}`,
						style: `left:${(n.x + r.x) / 2}px;top:${(n.y + r.y) / 2}px`
					}, He(s, this.#i));
					this.#e.append(e);
				}
			}
		}
		this.#C && this.#t.append(this.#C), this.#he(), this.#Z();
	}
	#Z() {
		let e = this.#T;
		if (!e) return;
		e.replaceChildren(), this.#n.replaceChildren();
		let t = this.el.clientWidth, n = this.el.clientHeight;
		if (!t || !n || !this.#E.length) return;
		let { x: r, y: i, zoom: a } = this.#d, o = (e) => ({
			x: r + e.x * a,
			y: i + e.y * a
		}), s = (e) => e.x >= 6 && e.x <= t - 6 && e.y >= 6 && e.y <= n - 6, c = /* @__PURE__ */ new Map();
		for (let e of this.#E) {
			let n = s(o(e.a));
			if (n === s(o(e.b))) continue;
			let r = (t) => o(vt(e.a, e.b, n ? t : 1 - t)), i = 0, a = 1;
			for (let e = 1; e <= 24; e++) {
				if (!s(r(e / 24))) {
					a = e / 24;
					break;
				}
				i = e / 24;
			}
			for (let e = 0; e < 12; e++) {
				let e = (i + a) / 2;
				s(r(e)) ? i = e : a = e;
			}
			let l = r(i), u = l.x <= 7 ? "l" : l.x >= t - 6 - 1 ? "r" : l.y <= 7 ? "t" : "b", d = n ? e.from : e.to, f = this.#$(n ? e.to[0] : e.from[0]), p = `${n ? "out" : "in"}:${d[0]}.${d[1]}|${u}`, m = u === "l" || u === "r" ? "ys" : "xs", h = m === "ys" ? l.y : l.x, g = c.get(p) ?? c.set(p, []).get(p), _ = g.find((e) => Math.abs(e[m].reduce((e, t) => e + t, 0) / e[m].length - h) < 32);
			_ || g.push(_ = {
				side: u,
				xs: [],
				ys: [],
				type: e.type,
				names: /* @__PURE__ */ new Map()
			}), _.xs.push(l.x), _.ys.push(l.y), _.names.set(f.id, f.name);
		}
		let l = [];
		for (let { side: r, xs: i, ys: a, type: o, names: s } of [...c.values()].flat()) {
			let c = [...s], u = c.slice(0, 3), d = f("div", {
				class: `lgc-edge ${r}`,
				style: `--pc: var(--lt-${o}, var(--lt-any))`
			}, f("span", {
				class: "lgc-edge-a",
				"aria-hidden": "true"
			}, {
				l: "←",
				r: "→",
				t: "↑",
				b: "↓"
			}[r]), ...u.map(([e, t]) => f("button", {
				type: "button",
				class: "lgc-edge-n",
				dataset: { id: e },
				title: t
			}, t)), c.length > u.length ? f("span", {
				class: "lgc-edge-more",
				title: c.slice(3).map(([, e]) => e).join(", ")
			}, `+${c.length - u.length}`) : null);
			e.append(d);
			let p = d.offsetWidth, m = d.offsetHeight, h = i.reduce((e, t) => e + t, 0) / i.length, g = a.reduce((e, t) => e + t, 0) / a.length, _ = r === "l" ? 6 : r === "r" ? t - 6 - p : h - p / 2, v = r === "t" ? 6 : r === "b" ? n - 6 - m : g - m / 2;
			_ = Math.min(Math.max(6, _), Math.max(6, t - 6 - p)), v = Math.min(Math.max(6, v), Math.max(6, n - 6 - m)), l.push({
				el: d,
				side: r,
				x: _,
				y: v,
				w: p,
				h: m
			});
		}
		for (let e of [
			"l",
			"r",
			"t",
			"b"
		]) {
			let t = e === "l" || e === "r" ? "y" : "x", n = t === "y" ? "h" : "w", r = -Infinity;
			for (let i of l.filter((t) => t.side === e).sort((e, n) => e[t] - n[t])) i[t] = Math.max(i[t], r + 3), r = i[t] + i[n];
		}
		for (let e of l) Object.assign(e.el.style, {
			left: `${e.x}px`,
			top: `${e.y}px`
		});
		this.#D.arrows && this.#Q(t, n, 6, o, s, l);
	}
	#Q(e, t, n, r, i, a) {
		let o = (n, r) => r === "l" ? n.x : r === "r" ? e - n.x : r === "t" ? n.y : t - n.y, s = (n, r) => {
			let i = et;
			for (let o of a) {
				if (o.side !== n || !(n === "l" || n === "r" ? r.y >= o.y - 3 && r.y <= o.y + o.h + 3 : r.x >= o.x - 3 && r.x <= o.x + o.w + 3)) continue;
				let a = n === "l" ? o.x + o.w : n === "r" ? e - o.x : n === "t" ? o.y + o.h : t - o.y;
				i = Math.max(i, a + tt);
			}
			return i;
		}, c = [];
		for (let t of this.#E) {
			let a = r(t.a), l = r(t.b), u = i(a), d = i(l), f = Math.min(400, Math.max(24, Math.ceil(Math.hypot(l.x - a.x, l.y - a.y) / 4))), p = [], m = 0;
			for (let e = 0; e <= f; e++) {
				let n = r(vt(t.a, t.b, e / f));
				e && (m += Math.hypot(n.x - p[e - 1].x, n.y - p[e - 1].y)), p.push({
					x: n.x,
					y: n.y,
					s: m
				});
			}
			let h = (e) => {
				let t = p.findIndex((t) => t.s >= e);
				return t < 0 ? f : t;
			}, g = (e) => c.push({
				i: e,
				pts: p,
				type: t.type
			}), _ = m < nt;
			if (u && d) _ || g(h($e)), m >= rt && g(h(m - $e));
			else if (_ && (u || d)) g(h(u ? $e : m - $e));
			else {
				u && g(h($e)), d && g(h(m - $e));
				for (let [t, r] of [[!u && !_, [...p.keys()]], [!d, [...p.keys()].reverse()]]) {
					if (!t) continue;
					let a = r.findIndex((e) => i(p[e]));
					if (a <= 0) continue;
					let c = p[r[a - 1]], l = c.x < n ? "l" : c.x > e - n ? "r" : c.y < n ? "t" : "b", u = s(l, p[r[a]]), d = r.slice(a).find((e) => i(p[e]) && o(p[e], l) >= u);
					d !== void 0 && g(d);
				}
			}
		}
		for (let { i: e, pts: t, type: n } of c) {
			let r = t[e], i = t[Math.min(t.length - 1, e + 1)], a = t[Math.max(0, e - 1)], o = Math.atan2(i.y - a.y, i.x - a.x) * 180 / Math.PI, s = document.createElementNS("http://www.w3.org/2000/svg", "path");
			s.setAttribute("d", "M4 0L-4 -4L-2.3 0L-4 4Z"), s.setAttribute("class", `lgc-arrow t-${n}`), s.setAttribute("transform", `translate(${r.x.toFixed(1)} ${r.y.toFixed(1)}) rotate(${o.toFixed(1)})`), this.#n.append(s);
		}
	}
	#$(e) {
		let t = this.#r.groupOf(e), n = this.#r.group(e) ?? (t?.collapsed ? t : null);
		if (n) return {
			id: n.id,
			name: n.name
		};
		let r = this.#r.block(e), i = r && this.#P(r), a = i?.role === "component" ? this.#a(r) : null;
		return {
			id: e,
			name: r ? this.#B(r, i, a).title : e
		};
	}
	reveal(e) {
		let t = this.#r.group(e), n = t ? this.#p.get(e) : this.#f.get(e), r = t ? null : this.#r.block(e);
		if (!n || !t && !r) return;
		let i = (t ? n.x : r.x) + n.el.offsetWidth / 2, a = (t ? n.y : r.y) + n.el.offsetHeight / 2, { zoom: o } = this.#d;
		this.setView({
			x: this.el.clientWidth / 2 - i * o,
			y: this.el.clientHeight / 2 - a * o,
			zoom: o
		}), t ? this.select([], [], { groups: [e] }) : this.select([e]);
	}
	#ee() {
		let { x: e, y: t, zoom: n } = this.#d;
		this.#e.style.transform = `translate(${e}px, ${t}px) scale(${n})`, this.el.style.backgroundPosition = `${e}px ${t}px`, this.el.style.backgroundSize = `${Qe * n}px ${Qe * n}px`, this.#Z();
	}
	toWorld(e, t) {
		let n = this.el.getBoundingClientRect();
		return {
			x: (e - n.left - this.#d.x) / this.#d.zoom,
			y: (t - n.top - this.#d.y) / this.#d.zoom
		};
	}
	center() {
		let e = this.el.getBoundingClientRect();
		return this.toWorld(e.left + e.width / 2, e.top + e.height / 2);
	}
	setView(e, { save: t = !0 } = {}) {
		this.#d = {
			x: e.x,
			y: e.y,
			zoom: Math.min(Ze, Math.max(Xe, e.zoom))
		}, this.#ee(), this.emit("view", this.view), t && !this.#s && (clearTimeout(this._viewTimer), this._viewTimer = setTimeout(() => this.#r.setView(this.#d), 400));
	}
	zoomAt(e, t, n) {
		let r = this.el.getBoundingClientRect(), i = t ?? r.left + r.width / 2, a = n ?? r.top + r.height / 2, o = Math.min(Ze, Math.max(Xe, this.#d.zoom * e)), s = o / this.#d.zoom;
		this.setView({
			x: i - r.left - (i - r.left - this.#d.x) * s,
			y: a - r.top - (a - r.top - this.#d.y) * s,
			zoom: o
		});
	}
	fit(e = null) {
		let t = [];
		for (let n of this.#r.data.blocks) {
			if (e && !e.includes(n.id)) continue;
			let r = this.#f.get(n.id)?.el;
			r && t.push([
				n.x,
				n.y,
				n.x + r.offsetWidth,
				n.y + r.offsetHeight
			]);
		}
		for (let [n, r] of this.#p) (!e || this.#r.group(n)?.blocks.some((t) => e.includes(t))) && t.push([
			r.x,
			r.y,
			r.x + r.el.offsetWidth,
			r.y + r.el.offsetHeight
		]);
		let n = this.el.getBoundingClientRect();
		if (!t.length || !n.width) {
			this.setView({
				x: n.width / 2 || 0,
				y: n.height / 2 || 0,
				zoom: 1
			});
			return;
		}
		let r = Math.min(...t.map((e) => e[0])), i = Math.min(...t.map((e) => e[1])), a = Math.max(...t.map((e) => e[2] || e[0] + 160)), o = Math.max(...t.map((e) => e[3] || e[1] + 80)), s = Math.min(1.2, Math.max(Xe, Math.min((n.width - 96) / Math.max(1, a - r), (n.height - 96) / Math.max(1, o - i))));
		this.setView({
			x: n.width / 2 - (r + a) / 2 * s,
			y: n.height / 2 - (i + o) / 2 * s,
			zoom: s
		});
	}
	select(e = [], t = [], { add: n = !1, groups: r = [] } = {}) {
		n || (this.#m.clear(), this.#h.clear(), this.#g.clear()), e.forEach((e) => this.#m.add(e)), t.forEach((e) => this.#h.add(e)), r.forEach((e) => this.#g.add(e)), this.#te();
	}
	#te() {
		for (let [e, t] of this.#f) t.el.classList.toggle("sel", this.#m.has(e));
		for (let [e, t] of this.#p) t.el.classList.toggle("sel", this.#g.has(e));
		this.#X(), this.emit("select", this.selection);
	}
	removeSelection() {
		if (this.#s) return;
		let e = this.#r.data.links.filter((e) => this.#h.has(Ie(e)));
		this.#g.size ? this.#r.removeGroups([...this.#g], { blocks: [...this.#m] }) : this.#m.size ? this.#r.removeBlocks([...this.#m]) : e.length && this.#r.disconnect(e), this.#m.clear(), this.#h.clear(), this.#g.clear(), this.emit("select", this.selection);
	}
	groupSelection() {
		if (this.#s || !this.#m.size) return null;
		let e = new Set(this.#r.groups.map((e) => e.name)), t = this.#r.groups.length + 1;
		for (; e.has(`${this.#o.group} ${t}`);) t++;
		let n = this.#r.addGroup([...this.#m], { name: `${this.#o.group} ${t}` });
		return n && this.select([], [], { groups: [n] }), n;
	}
	ungroupSelection() {
		if (this.#s || !this.#g.size) return;
		let e = [...this.#g].flatMap((e) => this.#r.group(e)?.blocks ?? []);
		this.#r.ungroup([...this.#g]), this.select(e);
	}
	duplicateSelection() {
		if (this.#s || !this.#m.size && !this.#g.size) return;
		let e = this.#r.extract([...this.#m], [...this.#g]), t = new Set([...this.#m].map((e) => this.#r.groupOf(e)?.id ?? null)), n = !this.#g.size && t.size === 1 ? [...t][0] : null, { blocks: r, groups: i } = this.#r.insert(e, {
			x: e.origin[0] + 24,
			y: e.origin[1] + 24,
			group: n,
			what: "duplicate"
		});
		this.select(r.filter((e) => !i.includes(this.#r.groupOf(e)?.id)), [], { groups: i });
	}
	selectionFragment() {
		return !this.#m.size && !this.#g.size ? null : this.#r.extract([...this.#m], [...this.#g]);
	}
	copySelection() {
		let e = this.selectionFragment();
		return e && this.#O && this.#O.write(e, this.#r), e;
	}
	cutSelection() {
		if (this.#s) return null;
		let e = this.copySelection();
		return e && this.removeSelection(), e;
	}
	paste(e = null, t = null) {
		if (this.#s) return null;
		let n = e ?? this.#O?.read(this.#r);
		if (!n?.blocks?.length) return null;
		let r = t ?? this.#k ?? this.center(), i = gt(r.x), a = gt(r.y);
		if (!t) for (; this.#r.data.blocks.some((e) => Math.abs(e.x - i) < 16 && Math.abs(e.y - a) < 16);) i += 30, a += 30;
		let o = this.#r.insert(n, {
			x: i,
			y: a,
			group: this.groupAt({
				x: i,
				y: a
			}),
			what: "paste"
		});
		return this.select(o.blocks.filter((e) => !o.groups.includes(this.#r.groupOf(e)?.id)), [], { groups: o.groups }), this.el.focus({ preventScroll: !0 }), o;
	}
	get canPaste() {
		return !this.#s && !!this.#O?.has?.(this.#r);
	}
	place(e, t = null, { config: n = {}, added: r = null } = {}) {
		if (this.#s) return null;
		let i = t ?? this.center(), a = gt(i.x - 70), o = gt(i.y - 20);
		if (!t) for (; this.#r.data.blocks.some((e) => Math.abs(e.x - a) < 16 && Math.abs(e.y - o) < 16);) a += 30, o += 30;
		let s = this.#r.addBlock(e, {
			x: a,
			y: o,
			group: t ? this.groupAt(t) : null,
			config: n,
			added: r
		});
		return this.select([s]), this.el.focus({ preventScroll: !0 }), s;
	}
	attach(e, t) {
		this.detach(), this.#_ = e, this.#x = t;
		let n = `${t}/`;
		this.#A = ({ values: e }) => {
			for (let [t, r] of Object.entries(e)) t.startsWith(n) && this.#y.set(t.slice(n.length), r);
			this.#ie();
		}, this.#I && this.#ne();
		let r = ({ states: e }) => {
			for (let [t, r] of Object.entries(e)) t.startsWith(n) && this.#b.set(t.slice(n.length), r);
			for (let [e, t] of this.#f) {
				let n = this.#b.get(e);
				t.el.classList.toggle("run", n === "run"), t.el.classList.toggle("err", n === "error");
			}
			for (let [e, t] of this.#p) t.el.classList.toggle("run", this.#b.get(e) === "run");
		};
		e.on("states", r), this.#v = [() => this.#re(), () => e.off("states", r)], this.el.classList.add("lgc-live");
	}
	#ne() {
		this.#j || !this.#_ || !this.#A || (this.#_.on("values", this.#A), this.#j = !0);
	}
	#re() {
		this.#j && this.#_?.off("values", this.#A), this.#j = !1, this.#y.clear();
		for (let e of [...this.#f.values(), ...this.#p.values()]) for (let t of e.ports.values()) {
			let e = t.querySelector(".lgc-v");
			e && (e.textContent = "");
		}
	}
	detach() {
		this.#v.forEach((e) => e()), this.#v = [], this.#_ = null, this.#A = null, this.#y.clear(), this.#b.clear(), this.el.classList.remove("lgc-live");
		for (let e of [...this.#f.values(), ...this.#p.values()]) {
			e.el.classList.remove("run", "err");
			for (let t of e.ports.values()) {
				let e = t.querySelector(".lgc-v");
				e && (e.textContent = "");
			}
		}
		this.#X();
	}
	#ie() {
		this._valuesFrame ||= requestAnimationFrame(() => {
			this._valuesFrame = 0;
			let e = this.#D.portValues;
			for (let t of [...this.#f.values(), ...this.#p.values()]) for (let [n, r] of t.ports) {
				if (!n.startsWith("in:")) continue;
				let t = e ? this.#y.get(r.dataset.vkey) : void 0, i = r.querySelector(".lgc-v");
				i && (i.textContent = t === void 0 ? "" : He(t, this.#i, 12));
			}
			this.#X();
		});
	}
	#ae() {
		let e = this.el;
		e.addEventListener("wheel", (e) => {
			e.preventDefault(), e.ctrlKey || e.metaKey || !e.shiftKey ? this.zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0015)), e.clientX, e.clientY) : this.setView({
				...this.#d,
				x: this.#d.x - e.deltaY
			});
		}, { passive: !1 }), e.addEventListener("pointerdown", (t) => {
			if (t.target.closest?.(".lgc-dt[contenteditable=\"true\"], .lgc-dt[contenteditable=\"plaintext-only\"]")) return;
			let n = t.button === 0 ? t.target.closest?.(".lgc-edge-n") : null;
			if (n) {
				t.preventDefault(), this.reveal(n.dataset.id), e.focus({ preventScroll: !0 });
				return;
			}
			if (t.target.closest?.(".lgc-edge")) {
				t.preventDefault();
				return;
			}
			if (e.focus({ preventScroll: !0 }), t.button === 1 || t.button === 0 && this.#S) {
				t.preventDefault(), this.#se(t);
				return;
			}
			if (t.button !== 0) return;
			let r = t.target.closest(".lgc-dot"), i = t.target.closest(".lgc-block"), a = t.target.closest(".lgc-gh"), o = t.target.closest("[data-link]"), s = t.target.closest("[data-collapse]");
			if (s) {
				t.preventDefault(), this.#s || this.#r.setGroup(s.dataset.collapse, { collapsed: !0 });
				return;
			}
			let c = t.target.closest(".lgc-p");
			if ((t.ctrlKey || t.metaKey) && c?.dataset.bid && !this.#s) {
				t.preventDefault(), this.#pe(c, t);
				return;
			}
			if (r && !this.#s) {
				t.preventDefault(), this.#_e(t, r.parentElement);
				return;
			}
			let l = t.target.closest(".lgc-rs");
			l && !this.#s ? this.#z(t, l.dataset.rs) : i?.dataset.group ? this.#fe(t, i.dataset.group) : a ? this.#fe(t, a.dataset.group) : i ? this.#ue(t, i.dataset.id) : o ? this.select([], [o.dataset.link], { add: t.shiftKey }) : this.#ce(t);
		}), e.addEventListener("pointermove", (e) => {
			this.#k = this.toWorld(e.clientX, e.clientY);
		}), e.addEventListener("pointerleave", () => {
			this.#k = null;
		}), e.addEventListener("dblclick", (e) => {
			if (e.target.closest(".lgc-edges > *") || e.target.closest(".lgc-dot, [data-collapse]")) return;
			let t = e.target.closest(".lgc-block"), n = e.target.closest(".lgc-gh");
			t?.dataset.group ? this.#s || this.#r.setGroup(t.dataset.group, { collapsed: !1 }) : n ? this.#s || this.#r.setGroup(n.dataset.group, { collapsed: !0 }) : t?.dataset.draw ? this.editText(t.dataset.id) : t && this.emit("open", { id: t.dataset.id });
		}), e.addEventListener("contextmenu", (e) => {
			if (e.preventDefault(), e.target.closest(".lgc-edges > *")) return;
			let t = e.target.closest(".lgc-block"), n = e.target.closest(".lgc-gh"), r = e.target.closest("[data-link]"), i = this.toWorld(e.clientX, e.clientY), a = t?.dataset.group ?? n?.dataset.group;
			a ? (this.#g.has(a) || this.select([], [], { groups: [a] }), this.emit("contextmenu", {
				kind: "group",
				id: a,
				clientX: e.clientX,
				clientY: e.clientY,
				world: i
			})) : t ? (this.#m.has(t.dataset.id) || this.select([t.dataset.id]), this.emit("contextmenu", {
				kind: "block",
				id: t.dataset.id,
				clientX: e.clientX,
				clientY: e.clientY,
				world: i
			})) : r ? (this.select([], [r.dataset.link]), this.emit("contextmenu", {
				kind: "link",
				link: r.dataset.link,
				clientX: e.clientX,
				clientY: e.clientY,
				world: i
			})) : this.emit("contextmenu", {
				kind: "canvas",
				clientX: e.clientX,
				clientY: e.clientY,
				world: i
			});
		}), e.addEventListener("keydown", (t) => {
			if (t.target !== e) return;
			let n = t.ctrlKey || t.metaKey;
			if (t.key === " ") this.#S = !0, e.classList.add("lgc-pan"), t.preventDefault();
			else if (t.key === "Delete" || t.key === "Backspace") this.removeSelection(), t.preventDefault();
			else if (n && t.key.toLowerCase() === "a") this.selectAll(), t.preventDefault();
			else if (n && t.key.toLowerCase() === "d" && (this.#m.size || this.#g.size) && !this.#s) this.duplicateSelection(), t.preventDefault();
			else if (n && !t.shiftKey && !t.altKey && t.key.toLowerCase() === "c" && this.#O && (this.#m.size || this.#g.size)) this.copySelection(), t.preventDefault();
			else if (n && !t.shiftKey && !t.altKey && t.key.toLowerCase() === "x" && this.#O && (this.#m.size || this.#g.size) && !this.#s) this.cutSelection(), t.preventDefault();
			else if (n && !t.shiftKey && !t.altKey && t.key.toLowerCase() === "v" && this.#O && !this.#s) this.paste(), t.preventDefault();
			else if (n && t.key.toLowerCase() === "g" && !this.#s) t.shiftKey ? this.ungroupSelection() : this.groupSelection(), t.preventDefault();
			else if (t.key === "Escape") this.#w ? this.#ge(!1) : this.select([]);
			else if (t.key.startsWith("Arrow") && (this.#m.size || this.#g.size) && !this.#s) {
				let e = t.shiftKey ? Qe : 1, [n, r] = {
					ArrowLeft: [-e, 0],
					ArrowRight: [e, 0],
					ArrowUp: [0, -e],
					ArrowDown: [0, e]
				}[t.key], i = {};
				for (let e of this.#oe()) {
					let t = this.#r.block(e);
					t && (i[e] = [t.x + n, t.y + r]);
				}
				this.#r.place(i), t.preventDefault();
			}
		}), e.addEventListener("keyup", (t) => {
			t.key === " " && (this.#S = !1, e.classList.remove("lgc-pan"));
		}), e.addEventListener("blur", () => {
			this.#S = !1, e.classList.remove("lgc-pan");
		});
	}
	#oe() {
		let e = new Set(this.#m);
		for (let t of this.#g) for (let n of this.#r.group(t)?.blocks ?? []) e.add(n);
		return [...e];
	}
	selectAll() {
		let e = this.#r.groups.filter((e) => e.collapsed), t = new Set(e.flatMap((e) => e.blocks));
		this.select(this.#r.data.blocks.filter((e) => !t.has(e.id)).map((e) => e.id), [], { groups: e.map((e) => e.id) });
	}
	#se(e) {
		let t = { ...this.#d }, n = e.clientX, r = e.clientY;
		this.el.classList.add("lgc-panning");
		let i = (e) => this.setView({
			...t,
			x: t.x + e.clientX - n,
			y: t.y + e.clientY - r
		}), a = () => {
			removeEventListener("pointermove", i), removeEventListener("pointerup", a), this.el.classList.remove("lgc-panning");
		};
		addEventListener("pointermove", i), addEventListener("pointerup", a);
	}
	#ce(e) {
		let t = e.shiftKey, n = t ? [...this.#m] : [], r = t ? [...this.#g] : [], i = () => [...this.#p].filter(([e]) => this.#r.group(e)?.collapsed);
		ie(e, {
			container: this.el,
			onUpdate: (e) => {
				let t = [...this.#f].filter(([, t]) => e(t.el.getBoundingClientRect())).map(([e]) => e);
				for (let [e, r] of this.#f) r.el.classList.toggle("sel", n.includes(e) || t.includes(e));
				for (let [t, n] of i()) n.el.classList.toggle("sel", r.includes(t) || e(n.el.getBoundingClientRect()));
			},
			onEnd: (e) => {
				if (!e) {
					this.select([]);
					return;
				}
				let t = [...this.#f].filter(([, t]) => e(t.el.getBoundingClientRect())).map(([e]) => e), a = i().filter(([, t]) => e(t.el.getBoundingClientRect())).map(([e]) => e);
				this.select([.../* @__PURE__ */ new Set([...n, ...t])], [], { groups: [.../* @__PURE__ */ new Set([...r, ...a])] });
			}
		});
	}
	#le(e, t, n = null) {
		if (this.#s) return;
		let r = e.clientX, i = e.clientY, a = new Map(t.map((e) => [e, { ...this.#r.block(e) }]).filter(([, e]) => e.id)), o = !1, s = (e) => {
			let t = (e.clientX - r) / this.#d.zoom, n = (e.clientY - i) / this.#d.zoom;
			if (!(!o && Math.hypot(t, n) < 3)) {
				o = !0;
				for (let [r, i] of a) {
					let a = this.#r.block(r);
					if (!a) continue;
					a.x = e.altKey ? i.x + t : gt(i.x + t), a.y = e.altKey ? i.y + n : gt(i.y + n);
					let o = this.#f.get(r);
					o && (o.el.style.left = `${a.x}px`, o.el.style.top = `${a.y}px`);
				}
				this.#K(), this.#X();
			}
		}, c = (e) => {
			if (removeEventListener("pointermove", s), removeEventListener("pointerup", c), !o) return;
			let t = {};
			for (let [e, n] of a) {
				let r = this.#r.block(e);
				r && (t[e] = [r.x, r.y], r.x = n.x, r.y = n.y);
			}
			this.#r.place(t), n?.(e);
		};
		addEventListener("pointermove", s), addEventListener("pointerup", c);
	}
	#ue(e, t) {
		e.shiftKey ? (this.#m.has(t) ? this.#m.delete(t) : this.#m.add(t), this.#te()) : (this.#m.has(t) || this.select([t]), this.#le(e, this.#oe(), (e) => {
			let t = [...this.#m].filter((e) => !this.#r.groupOf(e));
			if (!t.length) return;
			let n = this.#de(e, t);
			n && this.#r.addToGroup(n, t);
		}));
	}
	#de(e) {
		let t = this.toWorld(e.clientX, e.clientY);
		return this.groupAt(t);
	}
	#fe(e, t) {
		e.shiftKey ? (this.#g.has(t) ? this.#g.delete(t) : this.#g.add(t), this.#te()) : (this.#g.has(t) || this.select([], [], { groups: [t] }), this.#le(e, this.#oe()));
	}
	#pe(e, t) {
		let n = {
			bid: e.dataset.bid,
			side: e.dataset.side,
			port: e.dataset.port
		}, r = (e, t) => e.bid === t.bid && e.side === t.side && e.port === t.port, i = this.#w;
		if (!i) {
			let r = document.createElementNS("http://www.w3.org/2000/svg", "path");
			r.setAttribute("class", `lgc-link temp t-${e.dataset.type ?? "any"}`);
			let i = (e) => {
				let t = this.#J(n.bid, n.side, n.port);
				if (!t) return;
				let i = this.toWorld(e.clientX, e.clientY);
				r.setAttribute("d", n.side === "out" ? _t(t, i) : _t({
					...i,
					dir: 1
				}, t));
			}, a = (e) => {
				(e.key === "Control" || e.key === "Meta") && this.#ge(!0);
			}, o = () => this.#ge(!1);
			addEventListener("pointermove", i), addEventListener("keyup", a, !0), addEventListener("blur", o), this.#w = {
				first: n,
				picked: [],
				rubber: r,
				off: () => {
					removeEventListener("pointermove", i), removeEventListener("keyup", a, !0), removeEventListener("blur", o);
				}
			}, this.el.classList.add("lgc-picking"), i(t), this.#X();
			return;
		}
		if (r(i.first, n)) {
			this.#ge(!1);
			return;
		}
		let a = i.picked.findIndex((e) => r(e, n));
		a >= 0 ? i.picked.splice(a, 1) : n.side !== i.first.side && this.#r.canLink(...this.#me(i.first, n)) && i.picked.push(n), this.#X();
	}
	#me(e, t) {
		let n = [e.bid, e.port], r = [t.bid, t.port];
		return e.side === "out" ? [n, r] : [r, n];
	}
	#he() {
		for (let e of this.el.querySelectorAll(".lgc-p.picked")) e.classList.remove("picked", "first");
		let e = this.#w;
		if (e) {
			this.#q(e.first.bid, e.first.side, e.first.port)?.classList.add("picked", "first");
			for (let t of e.picked) {
				this.#q(t.bid, t.side, t.port)?.classList.add("picked");
				let [n, r] = this.#me(e.first, t), i = this.#J(n[0], "out", n[1]), a = this.#J(r[0], "in", r[1]);
				if (!i || !a) continue;
				let o = document.createElementNS("http://www.w3.org/2000/svg", "path");
				o.setAttribute("d", _t(i, a)), o.setAttribute("class", `lgc-link temp t-${this.#q(n[0], "out", n[1])?.dataset.type ?? "any"}`), this.#t.append(o);
			}
			this.#t.append(e.rubber);
		}
	}
	#ge(e) {
		let t = this.#w;
		t && (t.off(), t.rubber.remove(), this.#w = null, this.el.classList.remove("lgc-picking"), e && t.picked.length && this.#r.connectMany(t.picked.map((e) => this.#me(t.first, e))), this.#X());
	}
	#_e(e, t) {
		let n = t.dataset.side, r = t.dataset.bid, i, a = null;
		if (n === "out") i = [r, t.dataset.port];
		else {
			let e = this.#r.data.links.filter((e) => e.to[0] === r && e.to[1] === t.dataset.port);
			if (!e.length) return;
			a = e.at(-1), i = a.from;
		}
		let o = this.#J(i[0], "out", i[1]);
		if (!o) return;
		let s = document.createElementNS("http://www.w3.org/2000/svg", "path");
		s.setAttribute("class", `lgc-link temp t-${this.#q(i[0], "out", i[1])?.dataset.type ?? "any"}`), s.setAttribute("d", _t(o, this.toWorld(e.clientX, e.clientY))), this.#C = s, this.#t.append(s), a && (this.#r.data.links = this.#r.data.links.filter((e) => e !== a), this.#X()), this.el.classList.add("lgc-linking");
		let c = (e) => {
			let t = document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".lgc-p.in");
			return t && this.el.contains(t) ? t : null;
		}, l = (e) => {
			let t = this.toWorld(e.clientX, e.clientY);
			s.setAttribute("d", _t(o, t));
			for (let e of this.el.querySelectorAll(".lgc-p.target")) e.classList.remove("target");
			let n = c(e);
			n && this.#r.canLink(i, [n.dataset.bid, n.dataset.port]) && n.classList.add("target");
		}, u = (e) => {
			removeEventListener("pointermove", l), removeEventListener("pointerup", u), this.#C = null, s.remove(), this.el.classList.remove("lgc-linking");
			for (let e of this.el.querySelectorAll(".lgc-p.target")) e.classList.remove("target");
			let t = c(e), n = t ? [t.dataset.bid, t.dataset.port] : null;
			a ? (this.#r.data.links.push(a), n && (n[0] !== a.to[0] || n[1] !== a.to[1]) ? this.#r.relink(a, n) || this.#X() : n ? this.#X() : this.#r.disconnect([a])) : (n && n[0] ? this.#r.connect(i, n) : this.emit("linkDrop", {
				from: i,
				world: this.toWorld(e.clientX, e.clientY),
				clientX: e.clientX,
				clientY: e.clientY
			}), this.#X());
		};
		addEventListener("pointermove", l), addEventListener("pointerup", u);
	}
};
function ht(e, t, n, r, i) {
	return f("div", {
		class: `lgc-p ${t} t-${e.type}${e.added ? " added" : ""}${e.error ? " error" : ""}${i ? " on" : ""}${e.error && !i ? " dim" : ""}`,
		dataset: {
			port: r,
			side: t,
			type: e.type,
			bid: n,
			vkey: `${n}.${r}`
		}
	}, f("i", { class: "lgc-dot" }), e.label ? f("span", {}, e.label) : null, f("em", { class: "lgc-v" }));
}
var gt = (e) => Math.round(e / (Qe / 2)) * (Qe / 2);
function _t(e, t) {
	let n = Math.max(40, Math.abs(t.x - e.x) / 2), r = e.dir ?? 1, i = t.dir ?? -1;
	return `M${e.x} ${e.y} C${e.x + n * r} ${e.y}, ${t.x + n * i} ${t.y}, ${t.x} ${t.y}`;
}
function vt(e, t, n) {
	let r = Math.max(40, Math.abs(t.x - e.x) / 2), i = {
		x: e.x + r * (e.dir ?? 1),
		y: e.y
	}, a = {
		x: t.x + r * (t.dir ?? -1),
		y: t.y
	}, o = 1 - n;
	return {
		x: o * o * o * e.x + 3 * o * o * n * i.x + 3 * o * n * n * a.x + n * n * n * t.x,
		y: o * o * o * e.y + 3 * o * o * n * i.y + 3 * o * n * n * a.y + n * n * n * t.y
	};
}
function yt(e, t, n) {
	let r = [];
	for (let n of t.config ?? []) {
		if (r.length >= 2) break;
		let t = e.config?.[n.key];
		t !== void 0 && t !== "" && n.type !== "checkbox" && (n.when && Object.entries(n.when).some(([t, n]) => Array.isArray(n) ? !n.includes(e.config?.[t]) : e.config?.[t] !== n) || r.push(typeof t == "object" ? JSON.stringify(t) : String(t)));
	}
	let i = r.join(" · ");
	return i.length > 34 ? `${i.slice(0, 33)}…` : i;
}
// shared/TabBar.js
var bt = class extends t {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = [];
	#i = null;
	#a = null;
	#o;
	#s;
	constructor({ t: e, signal: t, label: n = "", newLabel: r = null, newButton: i = !0, reorder: a = !0, dragStart: o = null, className: s = "" } = {}) {
		super(), this.#e = e, this.#o = a, this.#s = o, this.list = f("div", {
			class: "sh-tabs",
			role: "tablist",
			"aria-label": n || null
		}), this.start = f("div", { class: "sh-tabbar-slot" }), this.end = f("div", { class: "sh-tabbar-slot end" });
		let c = r ?? e("shared.tabs.new");
		this.newButton = i ? f("button", {
			class: "sh-tabbar-btn sh-tab-new",
			type: "button",
			title: c,
			"aria-label": c,
			onclick: () => this.emit("new")
		}, m("plus")) : null, this.el = f("div", { class: ["sh-tabbar", s].filter(Boolean).join(" ") }, this.start, this.list, this.newButton, this.end), this.start.hidden = this.end.hidden = !0, this.list.addEventListener("pointerdown", (e) => this.#f(e), { signal: t }), this.list.addEventListener("auxclick", (e) => {
			let t = e.target.closest(".sh-tab");
			e.button === 1 && t && (e.preventDefault(), this.emit("close", t.dataset.key));
		}, { signal: t }), this.list.addEventListener("mousedown", (e) => {
			e.button === 1 && e.preventDefault();
		}, { signal: t }), this.el.addEventListener("dblclick", (e) => {
			(e.target === this.list || e.target === this.el) && this.emit("new");
		}, { signal: t }), this.list.addEventListener("contextmenu", (e) => {
			let t = e.target.closest(".sh-tab");
			t && (e.preventDefault(), this.emit("menu", {
				key: t.dataset.key,
				x: e.clientX,
				y: e.clientY
			}));
		}, { signal: t }), this.list.addEventListener("wheel", (e) => {
			!e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) || (e.preventDefault(), this.list.scrollLeft += e.deltaY);
		}, {
			signal: t,
			passive: !1
		}), this.list.addEventListener("keydown", (e) => this.#d(e), { signal: t });
		let l = new ResizeObserver(() => this.#c());
		l.observe(this.list), t?.addEventListener("abort", () => l.disconnect());
	}
	render(e, t) {
		let n = e.map((e) => e.key);
		for (let [e, t] of this.#t) n.includes(e) || (t.remove(), this.#t.delete(e), this.#n.delete(e));
		for (let n of e) {
			let e = this.#t.get(n.key);
			e || (e = this.#l(n.key), this.#t.set(n.key, e)), this.#u(e, n, this.#n.get(n.key), n.key === t), this.#n.set(n.key, n);
		}
		n.join("\n") !== this.#r.join("\n") && (this.list.append(...n.map((e) => this.#t.get(e))), this.#r = n), t !== this.#i && (this.#i = t, this.#c());
	}
	setSlots({ start: e, end: t } = {}) {
		e !== void 0 && (this.start.replaceChildren(...[e ?? []].flat().filter(Boolean)), this.start.hidden = !this.start.childElementCount), t !== void 0 && (this.end.replaceChildren(...[t ?? []].flat().filter(Boolean)), this.end.hidden = !this.end.childElementCount);
	}
	focus() {
		this.#t.get(this.#i)?.focus({ preventScroll: !0 });
	}
	tabElement(e) {
		return this.#t.get(e) ?? null;
	}
	#c() {
		let e = this.#t.get(this.#i);
		if (!e) return;
		let { offsetLeft: t, offsetWidth: n } = e;
		t < this.list.scrollLeft ? this.list.scrollLeft = t : t + n > this.list.scrollLeft + this.list.clientWidth && (this.list.scrollLeft = t + n - this.list.clientWidth);
	}
	#l(e) {
		let t = f("button", {
			class: "sh-tab-close",
			type: "button",
			tabindex: "-1"
		}, m("x"));
		return t.addEventListener("click", (t) => {
			t.stopPropagation(), this.emit("close", e);
		}), t.addEventListener("pointerdown", (e) => e.stopPropagation()), f("div", {
			class: "sh-tab",
			role: "tab",
			dataset: { key: e }
		}, f("span", {
			class: "sh-tab-icon",
			hidden: !0
		}), f("span", { class: "sh-tab-name" }), f("span", {
			class: "sh-tab-detail",
			hidden: !0
		}), f("span", {
			class: "sh-tab-act",
			hidden: !0
		}), t);
	}
	#u(e, t, n, r) {
		e.className = [
			"sh-tab",
			r && "on",
			t.dirty && "dirty",
			t.class,
			e.classList.contains("dragging") && "dragging"
		].filter(Boolean).join(" "), e.setAttribute("aria-selected", String(r)), e.tabIndex = r ? 0 : -1, e.title = t.title ?? t.label;
		let [i, a, o, s, c] = e.children;
		t.icon !== n?.icon && (i.replaceChildren(...t.icon == null ? [] : [typeof t.icon == "string" ? m(t.icon) : t.icon]), i.hidden = t.icon == null), a.textContent !== t.label && (a.textContent = t.label), o.textContent = t.detail ?? "", o.hidden = !t.detail, s.hidden = !t.activity, s.title = typeof t.activity == "string" ? t.activity : "";
		let l = t.closeLabel ?? this.#e("shared.tabs.close", { name: t.label }), u = t.closeTitle ?? l;
		c.getAttribute("aria-label") !== l && c.setAttribute("aria-label", l), c.title !== u && (c.title = u);
	}
	#d(e) {
		let t = e.target.closest?.(".sh-tab");
		if (!t) return;
		let n = this.#r.indexOf(t.dataset.key), r = {
			ArrowLeft: n - 1,
			ArrowRight: n + 1,
			Home: 0,
			End: this.#r.length - 1
		}[e.key];
		if (r !== void 0) {
			e.preventDefault();
			let t = this.#r[Math.max(0, Math.min(this.#r.length - 1, r))];
			this.emit("select", t), this.#t.get(t)?.focus({ preventScroll: !0 });
		} else if (e.key === "Delete") e.preventDefault(), this.emit("close", t.dataset.key);
		else if (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey) {
			e.preventDefault();
			let n = t.getBoundingClientRect();
			this.emit("menu", {
				key: t.dataset.key,
				x: n.left,
				y: n.bottom + 2
			});
		} else (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this.emit("select", t.dataset.key));
	}
	#f(e) {
		let t = e.target.closest(".sh-tab");
		if (!t || e.button !== 0) return;
		let n = t.dataset.key;
		if (this.emit("select", n), this.#s) return this.#s(e, n);
		if (!this.#o) return;
		this.#a = {
			key: n,
			el: t,
			startX: e.clientX,
			moved: !1,
			index: this.#r.indexOf(n)
		};
		let r = (t) => {
			t.pointerId === e.pointerId && this.#p(t);
		}, i = (t) => {
			t.pointerId === e.pointerId && (removeEventListener("pointermove", r), removeEventListener("pointerup", i), removeEventListener("pointercancel", i), this.#m());
		};
		addEventListener("pointermove", r), addEventListener("pointerup", i), addEventListener("pointercancel", i);
	}
	#p(e) {
		let t = this.#a;
		if (!t || !t.moved && Math.abs(e.clientX - t.startX) < 5) return;
		t.moved = !0, t.el.classList.add("dragging");
		let n = this.#r.filter((e) => e !== t.key).map((e) => this.#t.get(e)), r = n.findIndex((t) => {
			let n = t.getBoundingClientRect();
			return e.clientX < n.left + n.width / 2;
		});
		r === -1 && (r = n.length), r !== t.index && (t.index = r, this.list.insertBefore(t.el, n[r] ?? null));
		let i = this.list.getBoundingClientRect();
		e.clientX < i.left + 16 ? this.list.scrollLeft -= 8 : e.clientX > i.right - 16 && (this.list.scrollLeft += 8);
	}
	#m() {
		let e = this.#a;
		this.#a = null, e?.moved && (e.el.classList.remove("dragging"), this.list.append(...this.#r.map((e) => this.#t.get(e))), e.index !== this.#r.indexOf(e.key) && this.emit("move", {
			key: e.key,
			index: e.index
		}));
	}
}, xt = Object.freeze([
	"open",
	"service",
	"cli"
]), St = Object.freeze({
	open: "window",
	service: "power",
	cli: "terminal"
}), Ct = (e) => xt.includes(e?.app?.runs) ? e.app.runs : "open", wt = Object.freeze([
	{
		key: "schemas",
		folder: "schemi",
		ext: O.schema
	},
	{
		key: "windows",
		folder: "ui",
		ext: O.window
	},
	{
		key: "resources",
		folder: "risorse",
		ext: null
	},
	{
		key: "tests",
		folder: "test",
		ext: O.test
	}
]), Tt = "dati", Et = 20, Dt = 4 << 20, Ot = {
	format: D.schema,
	name: "main",
	blocks: [{
		id: "args",
		type: "core.args",
		v: 1,
		x: 80,
		y: 80,
		config: {
			flags: "",
			numbers: !0
		},
		ports: {}
	}, {
		id: "exit",
		type: "core.exit",
		v: 1,
		x: 400,
		y: 100,
		config: {
			kind: "number",
			value: "0"
		},
		ports: {}
	}],
	links: [{
		from: ["args", "positional"],
		to: ["exit", "value"]
	}],
	notes: [],
	view: {
		x: 0,
		y: 0,
		zoom: 1
	}
}, kt = (e) => e.includes(".") ? e.slice(e.lastIndexOf(".") + 1).toLowerCase() : "", At = (e) => e.includes(".") ? e.slice(0, e.lastIndexOf(".")) : e, jt = class e extends t {
	project = null;
	projectFile = null;
	folder = null;
	single = null;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	static async open(t) {
		let n = d.get(t);
		if (!n) throw Error(E("ws.gone"));
		let r = new e(), i = kt(n.name);
		if (i === O.project) r.project = Be.parse(await d.read(t)), r.projectFile = t, r.folder = n.parent, r.#n(r.project, t), await r.#r();
		else if (i === O.schema) {
			r.single = t, r.folder = n.parent;
			let e = Fe.parse(await d.read(t));
			r.#e.set(n.name, e), r.#n(e, t);
		} else throw Error(E("ws.notLogic"));
		return r;
	}
	static async create(e, t, n = "open") {
		let r = d.cleanName(String(t ?? ""));
		if (!r) throw Error(E("ws.noName"));
		let i = xt.includes(n) ? n : "open", a = d.uniqueName(e, r), o = d.create(e, {
			type: "folder",
			name: a
		});
		for (let e of wt.filter((e) => e.key !== "tests")) d.create(o.id, {
			type: "folder",
			name: e.folder
		});
		let s = Be.create(a), c = i === "cli" ? Fe.parse(Ot) : Fe.create("main"), l = d.create(Mt(o.id, "schemi").id, {
			type: "file",
			name: "main.lsch"
		});
		if (await d.write(l.id, c.toText()), i === "open") {
			let e = d.create(Mt(o.id, "ui").id, {
				type: "file",
				name: "Principale.lsui"
			});
			await d.write(e.id, ze.create(a).toText());
		}
		s.edit("init", (e) => {
			e.schemas = { main: "schemi/main.lsch" }, e.windows = i === "open" ? { Principale: "ui/Principale.lsui" } : {}, e.main = i === "open" ? "Principale" : null, e.app = {
				...e.app,
				runs: i
			};
		}, { record: !1 });
		let u = d.create(o.id, {
			type: "file",
			name: `${a}.lsproj`
		});
		return await d.write(u.id, s.toText()), u.id;
	}
	get name() {
		return this.project?.data.name ?? At(d.get(this.single)?.name ?? "");
	}
	get groups() {
		return wt.map((e) => ({
			...e,
			folder: this.project ? Mt(this.folder, e.folder)?.id ?? null : null
		}));
	}
	get dirty() {
		return !!this.project?.dirty || [...this.#e.values()].some((e) => e.dirty);
	}
	relative(e) {
		let t = d.ancestors(e), n = t.findIndex((e) => e.id === this.folder);
		return n < 0 ? null : t.slice(n + 1).map((e) => e.name).join("/");
	}
	nodeAt(e) {
		let t = this.folder;
		for (let n of String(e).split("/").filter(Boolean)) if (t = Mt(t, n)?.id, !t) return null;
		return d.get(t);
	}
	kindOf(e) {
		let t = kt(e);
		return {
			[O.schema]: "schemas",
			[O.window]: "windows",
			[O.test]: "tests",
			[O.report]: "reports"
		}[t] ?? null;
	}
	nameOf(e, t) {
		return Object.entries(this.project?.data[e] ?? {}).find(([, e]) => e === t)?.[0] ?? null;
	}
	async doc(e) {
		if (this.#e.has(e)) return this.#e.get(e);
		let t = this.single ? d.get(this.single) : this.nodeAt(e);
		if (!t) throw Error(E("ws.missingFile", { path: e }));
		let n = await d.read(t.id), r = this.kindOf(t.name), i = r === "windows" ? ze.parse(n) : r === "tests" ? Ve.parse(n) : Fe.parse(n);
		return this.#e.set(e, i), this.#n(i, t.id), i;
	}
	loaded(e) {
		return this.#e.get(e) ?? null;
	}
	fileOf(e) {
		return this.#t.get(e) ?? null;
	}
	#n(e, t) {
		this.#t.set(e, t), e.on("change", () => this.emit("dirty", { doc: e })), e.on("saved", () => this.emit("dirty", { doc: e }));
	}
	async save(e) {
		let t = this.#t.get(e);
		if (!t || !d.exists(t)) throw Error(E("ws.gone"));
		await d.write(t, e.toText()), e.markSaved();
	}
	async saveAll() {
		for (let e of this.#e.values()) e.dirty && await this.save(e);
		this.project?.dirty && await this.save(this.project);
	}
	async documents() {
		if (this.single) {
			let e = this.#e.values().next().value;
			return {
				project: null,
				schemas: { [e.data.name || "schema"]: e.toJSON() },
				windows: {}
			};
		}
		let e = {}, t = {};
		for (let [t, n] of Object.entries(this.project.data.schemas)) e[t] = (await this.doc(n)).toJSON();
		for (let [e, n] of Object.entries(this.project.data.windows)) t[e] = (await this.doc(n)).toJSON();
		return {
			project: this.project.toJSON(),
			schemas: e,
			windows: t
		};
	}
	async #r() {
		if (!this.project) return;
		let e = {
			schemas: /* @__PURE__ */ new Map(),
			windows: /* @__PURE__ */ new Map()
		}, t = (n) => {
			for (let r of d.children(n)) if (r.type === "folder") t(r.id);
			else {
				let t = this.kindOf(r.name);
				e[t] && e[t].set(this.relative(r.id), r);
			}
		};
		for (let e of this.groups) e.folder && e.key !== "tests" && t(e.folder);
		this.project.edit("sync", (t) => {
			for (let n of ["schemas", "windows"]) {
				let r = new Set(e[n].keys());
				for (let [e, i] of Object.entries(t[n])) r.has(i) || delete t[n][e];
				let i = new Set(Object.values(t[n]));
				for (let [r, a] of e[n]) {
					if (i.has(r)) continue;
					let e = At(a.name);
					for (let r = 2; e in t[n]; r++) e = `${At(a.name)} ${r}`;
					t[n][e] = r;
				}
			}
			t.main && !(t.main in t.windows) && (t.main = Object.keys(t.windows)[0] ?? null), t.main ||= Object.keys(t.windows)[0] ?? null;
		}, { record: !1 });
	}
	async createElement(e, t, n) {
		let r = wt.find((t) => t.key === e), i = String(n).trim() || (e === "schemas" ? "schema" : "finestra");
		if (i in this.project.data[e]) throw Error(E("ws.nameTaken", { name: i }));
		let a = d.uniqueName(t, `${i}.${r.ext}`), o = d.create(t, {
			type: "file",
			name: a
		}), s = e === "schemas" ? Fe.create(i) : ze.create(i);
		await d.write(o.id, s.toText());
		let c = this.relative(o.id);
		return this.project.setElement(e, i, c), await this.save(this.project), this.emit("change"), c;
	}
	testFolder({ make: e = !1 } = {}) {
		return this.project ? Mt(this.folder, "test")?.id ?? (e ? d.create(this.folder, {
			type: "folder",
			name: "test"
		}).id : null) : null;
	}
	tests() {
		let e = this.testFolder();
		if (!e) return [];
		let t = [], n = (e, r) => {
			for (let i of d.children(e)) i.type === "folder" ? r === 0 && [
				"report",
				"dati",
				"ui"
			].includes(i.name.toLowerCase()) || n(i.id, r + 1) : this.kindOf(i.name) === "tests" && t.push({
				name: At(i.name),
				path: this.relative(i.id),
				node: i
			});
		};
		return n(e, 0), t.sort((e, t) => e.name.localeCompare(t.name));
	}
	async createTest(e, t = { kind: "project" }, n = null, r = null) {
		let i = String(e).trim() || "Test";
		if (this.tests().some((e) => e.name.toLowerCase() === i.toLowerCase())) throw Error(E("ws.nameTaken", { name: i }));
		let a = r ?? this.testFolder({ make: !0 }), o = d.create(a, {
			type: "file",
			name: d.uniqueName(a, `${i}.${O.test}`)
		}), s = Ve.create(i, t);
		return n && s.edit("init", n, { record: !1 }), await d.write(o.id, s.toText()), this.emit("change"), this.relative(o.id);
	}
	testWindows() {
		let e = this.testFolder() && Mt(this.testFolder(), "ui")?.id;
		if (!e) return [];
		let t = [], n = (e) => {
			for (let r of d.children(e)) r.type === "folder" ? n(r.id) : this.kindOf(r.name) === "windows" && t.push({
				name: At(r.name),
				path: this.relative(r.id),
				node: r
			});
		};
		return n(e), t.sort((e, t) => e.name.localeCompare(t.name));
	}
	async testWindowDocs() {
		let e = {};
		for (let t of this.testWindows()) e[t.name] = (await this.doc(t.path)).toJSON();
		return e;
	}
	async createTestWindow(e) {
		let t = String(e).trim() || "finestra";
		if (this.windowNames({ tests: !0 }).some((e) => e.toLowerCase() === t.toLowerCase())) throw Error(E("ws.nameTaken", { name: t }));
		let n = this.testFolder({ make: !0 }), r = Mt(n, "ui")?.id ?? d.create(n, {
			type: "folder",
			name: "ui"
		}).id, i = d.create(r, {
			type: "file",
			name: d.uniqueName(r, `${t}.${O.window}`)
		});
		return await d.write(i.id, ze.create(t).toText()), this.emit("change"), this.relative(i.id);
	}
	windowPath(e) {
		return this.project?.data.windows[e] ?? this.testWindows().find((t) => t.name === e)?.path ?? null;
	}
	windowNames({ tests: e = !1 } = {}) {
		let t = Object.keys(this.project?.data.windows ?? {});
		return e ? [...t, ...this.testWindows().map((e) => e.name).filter((e) => !t.includes(e))] : t;
	}
	reports(e) {
		let t = this.testFolder() && Mt(this.testFolder(), "report")?.id;
		if (!t) return [];
		let n = `${e} `;
		return d.children(t).filter((e) => e.type === "file" && this.kindOf(e.name) === "reports" && e.name.startsWith(n)).map((e) => ({
			id: e.id,
			name: e.name,
			time: e.modified ?? e.mtime ?? 0
		})).sort((e, t) => t.name.localeCompare(e.name));
	}
	async saveReport(e, t) {
		let n = this.testFolder({ make: !0 }), r = Mt(n, "report")?.id ?? d.create(n, {
			type: "folder",
			name: "report"
		}).id, i = new Date(t?.ended ?? Date.now()), a = (e) => String(e).padStart(2, "0"), o = `${i.getFullYear()}-${a(i.getMonth() + 1)}-${a(i.getDate())} ${a(i.getHours())}.${a(i.getMinutes())}.${a(i.getSeconds())}`, s = d.create(r, {
			type: "file",
			name: d.uniqueName(r, `${e} ${o}.${O.report}`)
		});
		await d.write(s.id, `${JSON.stringify(t)}\n`);
		let c = this.reports(e).slice(Et);
		return c.length && d.trash(c.map((e) => e.id)), this.emit("change"), s.id;
	}
	async testData() {
		let e = this.testFolder() && Mt(this.testFolder(), "dati")?.id;
		if (!e) return {};
		let t = {}, n = 0, r = async (e, i) => {
			for (let a of d.children(e)) {
				if (a.type === "folder") {
					await r(a.id, `${i}${a.name}/`);
					continue;
				}
				if (!/\.(csv|tsv|txt)$/i.test(a.name)) continue;
				let e = String(await d.read(a.id) ?? "");
				if (n += e.length, n > Dt) throw Error(E("test.dataTooBig"));
				t[`${i}${a.name}`] = e;
			}
		};
		return await r(e, `${Tt}/`), t;
	}
	testDataFiles() {
		let e = this.testFolder() && Mt(this.testFolder(), "dati")?.id;
		if (!e) return [];
		let t = [], n = (e, r) => {
			for (let i of d.children(e)) i.type === "folder" ? n(i.id, `${r}${i.name}/`) : /\.(csv|tsv|txt)$/i.test(i.name) && t.push(`${r}${i.name}`);
		};
		return n(e, `${Tt}/`), t.sort();
	}
	createFolder(e, t) {
		let n = d.create(e, {
			type: "folder",
			name: d.uniqueName(e, String(t).trim() || E("ws.newFolder"))
		});
		return this.emit("change"), n.id;
	}
	async rename(e, t) {
		let n = d.get(e);
		if (n) {
			if (n.type === "folder") {
				let n = this.relative(e);
				d.rename(e, String(t).trim()), await this.#i(n, this.relative(e));
			} else {
				let r = this.kindOf(n.name), i = this.relative(e), a = String(t).trim();
				if (r === "tests") {
					if (a.toLowerCase() !== At(n.name).toLowerCase() && this.tests().some((e) => e.name.toLowerCase() === a.toLowerCase())) throw Error(E("ws.nameTaken", { name: a }));
					d.rename(e, `${a}.${kt(n.name)}`);
					let t = this.#e.get(i);
					t && (this.#e.delete(i), this.#e.set(this.relative(e), t), t.edit("rename", (e) => {
						e.name = a;
					}, { record: !1 }), await this.save(t));
				} else if (r === "schemas" || r === "windows") {
					let t = this.nameOf(r, i);
					if (a !== t && a in this.project.data[r]) throw Error(E("ws.nameTaken", { name: a }));
					d.rename(e, `${a}.${kt(n.name)}`);
					let o = this.#e.get(i);
					o && (this.#e.delete(i), this.#e.set(this.relative(e), o)), this.project.renameElement(r, t, a, this.relative(e)), await this.save(this.project);
				} else d.rename(e, a);
			}
			this.emit("change");
		}
	}
	async move(e, t) {
		let n = this.relative(e);
		d.move(e, t), await this.#i(n, this.relative(e)), this.emit("change");
	}
	async #i(e, t) {
		if (!this.project || e === t) return;
		let n = (n) => n === e ? t : n.startsWith(`${e}/`) ? `${t}${n.slice(e.length)}` : n;
		for (let [e, t] of [...this.#e]) {
			let r = n(e);
			r !== e && (this.#e.delete(e), this.#e.set(r, t));
		}
		this.project.edit("move", (e) => {
			for (let t of ["schemas", "windows"]) for (let r of Object.keys(e[t])) e[t][r] = n(e[t][r]);
		}), await this.save(this.project);
	}
	async remove(e) {
		if (!d.get(e)) return;
		let t = this.relative(e);
		d.trash([e]);
		for (let e of [...this.#e.keys()]) (e === t || e.startsWith(`${t}/`)) && this.#e.delete(e);
		await this.#r(), await this.save(this.project), this.emit("change");
	}
};
function Mt(e, t) {
	return d.children(e).find((e) => e.name.toLowerCase() === String(t).toLowerCase()) ?? null;
}
// shared/logic-test.js
var Nt = "lilos-lstest/1", j = (e) => !!e && typeof e == "object" && !Array.isArray(e), M = (e) => e === void 0 ? void 0 : JSON.parse(JSON.stringify(e)), N = (e) => `${e.from[0]}.${e.from[1]}>${e.to[0]}.${e.to[1]}`;
function Pt(e) {
	let t = j(e) ? M(e) : {}, n = j(t.scope) ? t.scope : {}, r = [
		"project",
		"schemas",
		"part"
	].includes(n.kind) ? n.kind : "project", i = {};
	for (let [e, n] of Object.entries(j(t.schemas) ? t.schemas : {})) j(n) && (i[e] = {
		replace: j(n.replace) ? Object.fromEntries(Object.entries(n.replace).filter(([, e]) => j(e) && typeof e.type == "string")) : {},
		blocks: Array.isArray(n.blocks) ? n.blocks.filter((e) => j(e) && typeof e.id == "string") : [],
		links: Array.isArray(n.links) ? n.links.filter(Ht) : [],
		keep: Array.isArray(n.keep) ? n.keep.filter((e) => typeof e == "string") : [],
		...Rt(n)
	});
	let a = Number(t.time?.speed);
	return {
		format: Nt,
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
		maxSeconds: Ut(t.maxSeconds, 1, 2592e3, 3600),
		schemas: i,
		models: j(t.models) ? Object.fromEntries(Object.entries(t.models).filter(([, e]) => j(e))) : {},
		links: Array.isArray(t.links) ? t.links.filter((e) => j(e) && typeof e.from == "string" && typeof e.to == "string") : [],
		scenarios: Array.isArray(t.scenarios) ? t.scenarios.filter(j).map(Wt) : [],
		cases: Gt(t.cases),
		configs: zt(t.configs),
		safety: Bt(t.safety),
		cycleMs: Ut(t.cycleMs, 0, 6e4, 0)
	};
}
var Ft = 20, It = 20, Lt = 100;
function Rt(e) {
	let t = {}, n = j(e.changed) ? Object.fromEntries(Object.entries(e.changed).filter(([, e]) => j(e) && j(e.block) && j(e.base))) : {};
	Object.keys(n).length && (t.changed = n);
	let r = j(e.removed) ? Object.fromEntries(Object.entries(e.removed).filter(([, e]) => j(e))) : {};
	Object.keys(r).length && (t.removed = r);
	let i = Array.isArray(e.unlinked) ? e.unlinked.filter(Ht) : [];
	return i.length && (t.unlinked = i), j(e.groups) && Array.isArray(e.groups.groups) && (t.groups = {
		base: Array.isArray(e.groups.base) ? e.groups.base : [],
		groups: e.groups.groups
	}), t;
}
function zt(e) {
	if (!Array.isArray(e)) return [];
	let t = [], n = /* @__PURE__ */ new Set();
	for (let [r, i] of e.filter(j).slice(0, Ft).entries()) {
		let e = typeof i.id == "string" && i.id && !n.has(i.id) ? i.id.slice(0, 40) : `c${r + 1}`;
		n.add(e);
		let a = {};
		for (let [e, t] of Object.entries(j(i.real) ? i.real : {})) /^[^/]+\/[^/]+$/.test(e) && (a[e] = j(t) ? t : {});
		t.push({
			id: e,
			name: String(i.name ?? e).slice(0, 80),
			real: a
		});
	}
	return t;
}
function Bt(e) {
	let t = j(e) ? e : {};
	return {
		alarms: (Array.isArray(t.alarms) ? t.alarms : []).filter((e) => j(e) && j(e.source)).slice(0, It).map((e, t) => ({
			name: String(e.name ?? `Allarme ${t + 1}`).slice(0, 80),
			source: e.source,
			op: rn.includes(e.op) ? e.op : "gt",
			value: e.value,
			value2: e.value2,
			tolerance: Number(e.tolerance) || 0,
			during: Math.max(0, Number(e.during) || 0)
		})),
		safe: (Array.isArray(t.safe) ? t.safe : []).filter((e) => j(e) && j(e.target) && typeof e.target.block == "string").slice(0, Lt).map((e) => ({
			target: {
				schema: String(e.target.schema ?? ""),
				block: e.target.block,
				port: String(e.target.port ?? "")
			},
			value: e.value
		}))
	};
}
var Vt = (e, t) => t ? e?.configs?.find((e) => e.id === t) ?? null : null, Ht = (e) => j(e) && Array.isArray(e.from) && Array.isArray(e.to) && e.from.length === 2 && e.to.length === 2, Ut = (e, t, n, r) => Number.isFinite(Number(e)) ? Math.min(n, Math.max(t, Math.round(Number(e)))) : r;
function Wt(e, t) {
	let n = (e) => Array.isArray(e) ? e.filter((e) => j(e) && typeof e.do == "string") : [];
	return {
		id: String(e.id ?? `s${t + 1}`),
		name: String(e.name ?? `Scenario ${t + 1}`).slice(0, 80),
		setup: n(e.setup),
		steps: n(e.steps),
		cleanup: n(e.cleanup)
	};
}
function Gt(e) {
	let t = (e) => Array.isArray(e) ? e.filter((e) => j(e) && typeof e.key == "string").map((e) => ({
		key: e.key,
		label: String(e.label ?? e.key),
		sequence: e.sequence === !0
	})) : [];
	return {
		inputs: t(e?.inputs),
		outputs: t(e?.outputs),
		rows: Array.isArray(e?.rows) ? e.rows.filter(j).map((e) => ({
			name: String(e.name ?? ""),
			in: j(e.in) ? e.in : {},
			out: j(e.out) ? e.out : {},
			tol: j(e.tol) ? e.tol : {}
		})) : []
	};
}
function Kt(e, t) {
	let n = {
		...M(e),
		type: t.type,
		v: Number.isInteger(t.v) ? t.v : 1,
		config: j(t.config) ? M(t.config) : {},
		replaces: {
			type: e.type,
			v: e.v ?? 1,
			config: M(e.config ?? {})
		}
	};
	return typeof t.label == "string" && t.label && (n.label = t.label), n;
}
function qt(e, t) {
	let n = M(e), r = t ?? {}, i = [];
	n.blocks = Array.isArray(n.blocks) ? n.blocks : [], n.links = Array.isArray(n.links) ? n.links : [];
	for (let [e, t] of Object.entries(r.removed ?? {})) {
		let r = n.blocks.find((t) => t.id === e);
		r && (Xt(r, t) || i.push({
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
		}) : (Xt(n.blocks[r], t.base) || i.push({
			code: "changeConflict",
			block: e,
			kind: "changed"
		}), n.blocks[r] = {
			...M(t.block),
			id: e,
			x: n.blocks[r].x,
			y: n.blocks[r].y
		});
	}
	if (r.unlinked?.length) {
		let e = new Set(r.unlinked.map(N));
		n.links = n.links.filter((t) => !e.has(N(t)));
	}
	r.groups && (JSON.stringify(n.groups ?? []) !== JSON.stringify(r.groups.base ?? []) && i.push({
		code: "changeConflict",
		kind: "groups"
	}), n.groups = M(r.groups.groups));
	let a = new Set(n.blocks.map((e) => e.id));
	for (let [e, t] of Object.entries(r.replace ?? {})) {
		let r = n.blocks.findIndex((t) => t.id === e);
		r < 0 ? i.push({
			code: "replacedGone",
			block: e,
			type: t.type
		}) : n.blocks[r] = Kt(n.blocks[r], t);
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
			...M(e),
			id: t
		});
	}
	let s = ([e, t]) => [o[e] ?? e, t], c = new Set(n.links.map(N));
	for (let e of r.links ?? []) {
		let t = {
			from: s(e.from),
			to: s(e.to)
		};
		!a.has(t.from[0]) || !a.has(t.to[0]) ? i.push({
			code: "linkGone",
			link: t
		}) : c.has(N(t)) || (n.links.push(t), c.add(N(t)));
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
function Jt(e, t, n = [], r = null) {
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
			config: M(n.config ?? {}),
			...n.label && n.label !== t.label && { label: n.label }
		} : Xt(n, t) || (s[e] = {
			base: r?.changed?.[e]?.base ?? Yt(t),
			block: Yt(n)
		}) : c[e] = r?.removed?.[e] ?? Yt(t);
	}
	for (let [e, t] of a) {
		if (i.has(e)) continue;
		let { replaces: n, ...r } = t;
		o.blocks.push(M(r));
	}
	let l = new Set((t.links ?? []).map(N)), u = new Set((e.links ?? []).map(N)), d = (t.links ?? []).filter((e) => !u.has(N(e)) && a.has(e.from[0]) && a.has(e.to[0])).map(M);
	for (let t of e.links ?? []) l.has(N(t)) || o.links.push(M(t));
	Object.keys(s).length && (o.changed = s), Object.keys(c).length && (o.removed = c), d.length && (o.unlinked = d);
	let f = (t.groups ?? []).map((e) => ({
		...e,
		blocks: (e.blocks ?? []).filter((e) => a.has(e))
	})).filter((e) => e.blocks.length);
	return JSON.stringify(e.groups ?? []) !== JSON.stringify(f) && (o.groups = {
		base: r?.groups?.base ?? M(t.groups ?? []),
		groups: M(e.groups ?? [])
	}), {
		overlay: o,
		violations: []
	};
}
var Yt = (e) => {
	let { x: t, y: n, ...r } = M(e);
	return r;
};
function Xt(e, t) {
	let n = ({ x: e, y: t, ...n }) => n;
	return JSON.stringify(n(e)) === JSON.stringify(n(t));
}
var Zt = (e) => !e || !Object.keys(e.replace ?? {}).length && !(e.blocks ?? []).length && !(e.links ?? []).length && !(e.keep ?? []).length && !Object.keys(e.changed ?? {}).length && !Object.keys(e.removed ?? {}).length && !(e.unlinked ?? []).length && !e.groups;
function Qt(e, t, n = () => !1) {
	let r = t ?? {}, i = [], a = new Map((e?.blocks ?? []).map((e) => [e.id, e])), o = new Set(Object.keys(r.replace ?? {}));
	for (let [e, t] of Object.entries(r.changed ?? {})) {
		let n = a.get(e);
		i.push({
			key: `changed:${e}`,
			kind: "changed",
			block: e,
			before: n ? Yt(n) : t.base,
			after: t.block,
			conflict: !n || !Xt(n, t.base),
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
			conflict: !Xt(n, t),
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
		key: `linked:${N(e)}`,
		kind: "linked",
		link: e,
		conflict: !1,
		applicable: !0
	});
	for (let t of r.unlinked ?? []) {
		let n = (e?.links ?? []).some((e) => N(e) === N(t));
		i.push({
			key: `unlinked:${N(t)}`,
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
function $t(e, t, n, r = () => !1) {
	let i = new Set(n), a = Qt(e, t, r).filter((e) => i.has(e.key) && e.applicable), o = M(e);
	o.blocks = Array.isArray(o.blocks) ? o.blocks : [], o.links = Array.isArray(o.links) ? o.links : [];
	let s = M(t ?? {}), c = () => new Set(o.links.map(N));
	for (let e of a) if (e.kind === "changed") {
		let t = o.blocks.findIndex((t) => t.id === e.block);
		t >= 0 && (o.blocks[t] = {
			...M(e.after),
			id: e.block,
			x: o.blocks[t].x,
			y: o.blocks[t].y
		}), delete s.changed[e.block];
	} else if (e.kind === "removed") o.blocks = o.blocks.filter((t) => t.id !== e.block), o.links = o.links.filter((t) => t.from[0] !== e.block && t.to[0] !== e.block), o.groups = (o.groups ?? []).map((t) => ({
		...t,
		blocks: (t.blocks ?? []).filter((t) => t !== e.block)
	})).filter((e) => e.blocks.length), delete s.removed[e.block];
	else if (e.kind === "added") {
		o.blocks.push(M(e.after)), s.blocks = s.blocks.filter((t) => t.id !== e.block);
		let t = new Set(e.links.map(N)), n = c();
		for (let t of e.links) n.has(N(t)) || o.links.push(M(t));
		s.links = s.links.filter((e) => !t.has(N(e)));
	} else if (e.kind === "linked") c().has(N(e.link)) || o.links.push(M(e.link)), s.links = s.links.filter((t) => N(t) !== N(e.link));
	else if (e.kind === "unlinked") o.links = o.links.filter((t) => N(t) !== N(e.link)), s.unlinked = s.unlinked.filter((t) => N(t) !== N(e.link));
	else if (e.kind === "groups") {
		let t = new Set(o.blocks.map((e) => e.id));
		o.groups = M(e.after).map((e) => ({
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
function en(e, t, n, r = () => !1) {
	let i = new Set(n), a = M(t ?? {});
	for (let n of Qt(e, t, r).filter((e) => i.has(e.key))) n.kind === "changed" ? delete a.changed?.[n.block] : n.kind === "removed" ? delete a.removed?.[n.block] : n.kind === "added" ? (a.blocks = (a.blocks ?? []).filter((e) => e.id !== n.block), a.links = (a.links ?? []).filter((e) => e.from[0] !== n.block && e.to[0] !== n.block)) : n.kind === "linked" ? a.links = (a.links ?? []).filter((e) => N(e) !== N(n.link)) : n.kind === "unlinked" ? a.unlinked = (a.unlinked ?? []).filter((e) => N(e) !== N(n.link)) : n.kind === "groups" && delete a.groups;
	for (let e of ["changed", "removed"]) a[e] && !Object.keys(a[e]).length && delete a[e];
	return a.unlinked && !a.unlinked.length && delete a.unlinked, a;
}
function tn(e, t, { config: n = null } = {}) {
	let r = Pt(t), i = [], a = Vt(r, n);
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
							...M(n)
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
	let o = e ?? {}, s = o.project ? M(o.project) : null, c = Object.keys(o.schemas ?? {});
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
		let { schema: t, problems: n } = qt(o.schemas[e], r.schemas[e]);
		for (let t of n) i.push({
			...t,
			schema: e
		});
		l[e] = t;
	}
	let u = null;
	if (r.scope.kind === "part" && l[r.scope.schema]) {
		let e = nn(l[r.scope.schema], r.scope.blocks);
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
		...M(t),
		name: e
	};
	let d = new Set(Object.keys(l)), f = (e) => typeof e == "string" && d.has(e.slice(0, e.indexOf(":")));
	return s && (s.links = [...Array.isArray(s.links) ? s.links : [], ...r.scope.kind === "part" ? [] : r.links].filter((e) => f(e.from) && f(e.to)), s.schemas = Object.fromEntries(Object.keys(l).map((e) => [e, s.schemas?.[e] ?? `test/${e}`]))), {
		documents: {
			project: s,
			schemas: l,
			windows: M(o.windows ?? {})
		},
		problems: i,
		part: u,
		test: r,
		config: a
	};
}
function nn(e, t) {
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
var rn = Object.freeze([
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
]), an = (e) => typeof e == "number" && Number.isFinite(e), on = (e) => an(e) ? e : typeof e == "boolean" ? Number(e) : typeof e == "string" && e.trim() !== "" && Number.isFinite(Number(e.trim().replace(",", "."))) ? Number(e.trim().replace(",", ".")) : NaN;
function sn(e, t = "it") {
	let { op: n = "eq", value: r, value2: i, tolerance: a } = e ?? {}, o = cn(r), s = t === "it", c = Number(a) ? ` ± ${a}` : "";
	switch (n) {
		case "eq": return `= ${o}${c}`;
		case "ne": return `≠ ${o}${c}`;
		case "lt": return `< ${o}`;
		case "le": return `≤ ${o}`;
		case "gt": return `> ${o}`;
		case "ge": return `≥ ${o}`;
		case "range": return s ? `tra ${o} e ${cn(i)}` : `between ${o} and ${cn(i)}`;
		case "contains": return s ? `contiene ${o}` : `contains ${o}`;
		case "matches": return s ? `corrisponde a /${r ?? ""}/` : `matches /${r ?? ""}/`;
		case "type": return s ? `è di tipo ${o}` : `is of type ${o}`;
		case "any": return s ? "arriva qualcosa" : "something arrives";
		case "none": return s ? "non arriva niente" : "nothing arrives";
		default: return n;
	}
}
function cn(e, t = 80) {
	if (e === void 0) return "—";
	let n = typeof e == "string" ? `«${e}»` : JSON.stringify(e) ?? String(e);
	return n.length > t ? `${n.slice(0, t - 1)}…` : n;
}
function ln(e) {
	if (typeof e != "string") return e;
	let t = e.trim();
	if (t === "") return "";
	try {
		return JSON.parse(t);
	} catch {}
	let n = on(t);
	return Number.isFinite(n) && /^-?\d+(,\d+)?$/.test(t) ? n : t;
}
// app/lib/testTemplate.js
var un = Object.freeze([
	"test",
	"testScenario",
	"testCases"
]), dn = Object.freeze([
	"block",
	"port",
	"value"
]), fn = 200, pn = 50, mn = 20, hn = 200, gn = 500, _n = /^[\p{L}\p{N}_-]{1,40}$/u, vn = /^[a-z0-9_-]+(\.[A-Za-z0-9_-]+)+$/, yn = (e) => !!e && typeof e == "object" && !Array.isArray(e), bn = (e) => e === void 0 ? void 0 : JSON.parse(JSON.stringify(e)), xn = (e) => `{${e}}`, Sn = (e) => typeof e == "string" && /^\{[^{}]+\}$/.test(e) ? e.slice(1, -1) : null;
function Cn(e, t) {
	let n = yn(t) ? t : {}, r = Dn(n.placeholders);
	if (e === "test") {
		let e = Pt({
			...yn(n.test) ? n.test : {},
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
				scenarios: e.scenarios.slice(0, mn).map(wn),
				cases: Tn(e.cases)
			},
			rules: En(n.rules),
			placeholders: r
		};
	}
	if (e === "testScenario") {
		let e = Pt({ scenarios: yn(n.scenario) ? [n.scenario] : [] }).scenarios[0];
		if (!e) throw Error("scenario");
		let { id: t, ...i } = wn(e);
		return {
			scenario: i,
			placeholders: r
		};
	}
	if (e === "testCases") return {
		cases: Tn(Pt({ cases: n.cases }).cases),
		placeholders: r
	};
	throw Error("kind");
}
var wn = (e) => ({
	...e,
	setup: e.setup.slice(0, hn),
	steps: e.steps.slice(0, hn),
	cleanup: e.cleanup.slice(0, hn)
}), Tn = (e) => ({
	inputs: e.inputs.slice(0, 50),
	outputs: e.outputs.slice(0, 50),
	rows: e.rows.slice(0, gn)
});
function En(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		if (t.length >= fn) break;
		yn(n) && typeof n.from == "string" && vn.test(n.from) && !t.some((e) => e.from === n.from) && (n.keep === !0 ? t.push({
			from: n.from,
			keep: !0
		}) : yn(n.to) && typeof n.to.type == "string" && vn.test(n.to.type) && t.push({
			from: n.from,
			to: {
				type: n.to.type,
				v: Number.isInteger(n.to.v) ? n.to.v : 1,
				config: yn(n.to.config) ? bn(n.to.config) : {},
				...typeof n.to.label == "string" && n.to.label && { label: n.to.label.slice(0, 80) }
			}
		}));
	}
	return t;
}
function Dn(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		if (!yn(n) || typeof n.key != "string" || !_n.test(n.key) || !dn.includes(n.kind) || t.some((e) => e.key === n.key)) continue;
		let e = {
			key: n.key,
			kind: n.kind,
			label: String(n.label ?? n.key).slice(0, 80)
		};
		if (n.kind !== "value" && (e.types = Array.isArray(n.types) ? n.types.filter((e) => typeof e == "string" && vn.test(e)).slice(0, 20) : [], typeof n.real == "string" && vn.test(n.real) && (e.real = n.real)), n.kind === "port" && (e.side = n.side === "outputs" ? "outputs" : "inputs"), n.kind === "value" && n.value !== void 0 && JSON.stringify(n.value).length <= 2e3 && (e.value = bn(n.value)), t.push(e), t.length >= pn) break;
	}
	return t;
}
function On(e) {
	let t = [], n = (e) => {
		yn(e) && typeof e.block == "string" && typeof e.schema == "string" && t.push(e);
	};
	return n(e.target), ["port", "capture"].includes(e.source?.kind) && n(e.source), ["port", "capture"].includes(e.when?.source?.kind) && n(e.when.source), t;
}
var kn = (e) => [
	...e.setup ?? [],
	...e.steps ?? [],
	...e.cleanup ?? []
];
function An(e, t = null) {
	let n = e.indexOf("/"), r = n >= 0 ? e.slice(0, n) : t, i = n >= 0 ? e.slice(n + 1) : e, a = i.lastIndexOf(".");
	return !r || a <= 0 ? null : {
		schema: r,
		block: i.slice(0, a),
		port: i.slice(a + 1)
	};
}
function jn(e, t) {
	let n = String(e ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_+|_+$/g, "").slice(0, 30) || "blocco", r = n;
	for (let e = 2; t.has(r); e++) r = `${n}_${e}`;
	return t.add(r), r;
}
function Mn({ scenarios: e = [], cases: t = null }, n, r = null, i = /* @__PURE__ */ new Set()) {
	let a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let r = `${e}/${t}`;
		if (a.has(r)) return a.get(r);
		let o = n(e, t) ?? {}, s = {
			key: jn(o.label || t, i),
			kind: "block",
			label: o.label || t,
			types: o.type ? [o.type] : [],
			...o.real && { real: o.real }
		};
		return a.set(r, s), s;
	};
	for (let t of e) for (let e of kn(t)) for (let t of On(e)) {
		if (Sn(t.block)) continue;
		let e = o(t.schema, t.block);
		t.schema = xn(e.key), t.block = xn(e.key);
	}
	if (t) {
		let e = /* @__PURE__ */ new Map();
		for (let n of [...t.inputs, ...t.outputs]) {
			let t = An(n.key, r);
			if (!t || Sn(t.block)) continue;
			let i = `${xn(o(t.schema, t.block).key)}.${t.port}`;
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
var Nn = [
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
function Pn(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		if (typeof e != "boolean" && (typeof e != "number" || !Number.isFinite(e)) && (typeof e != "string" || !e.trim() || Sn(e) || e.length > 80)) return;
		let n = JSON.stringify(e);
		t.has(n) || t.set(n, e);
	};
	for (let t of e) for (let e of kn(t)) if (e.do !== "note" && e.do !== "repeat") {
		for (let t of Nn) n(e[t]);
		e.when && (n(e.when.value), n(e.when.value2));
	}
	return [...t.values()];
}
function Fn(e, t) {
	let n = [];
	for (let r of t) {
		let t = JSON.stringify(r.value), i = (e) => {
			for (let n of Nn) e && e[n] !== void 0 && JSON.stringify(e[n]) === t && (e[n] = xn(r.key));
		};
		for (let t of e) for (let e of kn(t)) e.do !== "note" && e.do !== "repeat" && (i(e), i(e.when));
		n.push({
			key: r.key,
			kind: "value",
			label: r.label || r.key,
			value: r.value
		});
	}
	return n;
}
function In(e, t) {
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
				config: bn(t.config ?? {}),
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
function Ln(e) {
	return {
		added: Object.values(e.schemas ?? {}).reduce((e, t) => e + (t.blocks?.length ?? 0), 0),
		models: Object.keys(e.models ?? {}).length,
		links: (e.links ?? []).length
	};
}
function Rn(e, t, n = null) {
	let r = {};
	for (let [i, a] of Object.entries(t)) {
		let t = {}, o = [];
		for (let r of a.blocks ?? []) {
			if (n && !n.has(r.id)) continue;
			let i = e.find((e) => e.from === r.type);
			i && (i.keep ? o.push(r.id) : t[r.id] = bn(i.to));
		}
		(Object.keys(t).length || o.length) && (r[i] = {
			replace: t,
			keep: o
		});
	}
	return r;
}
function zn(e, t) {
	let n = t.filter((t) => (e.types ?? []).includes(t.type) || e.real && (t.real === e.real || t.type === e.real));
	return n.length ? n : t;
}
function Bn(e, t = {}) {
	let n = [];
	for (let [r, i] of Object.entries(e)) {
		let { schema: e } = qt(i, t[r] ?? null);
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
function Vn(e, t, n) {
	let r = new Map(t.map((e) => [e.key, e.kind])), i = t.filter((e) => e.kind === "value").map((e) => e.key), a = (e) => {
		let t = Sn(e.block);
		if (!t || !yn(n[t])) return;
		let i = n[t];
		e.schema = i.schema, e.block = i.block, r.get(t) === "port" && i.port && (e.port === void 0 || Sn(e.port) === t) && (e.port = i.port);
	}, o = (e) => {
		let t = Sn(e);
		return t && i.includes(t) && n[t] !== void 0 ? bn(n[t]) : typeof e != "string" || !e.includes("{") ? e : i.reduce((e, t) => n[t] === void 0 ? e : e.split(xn(t)).join(typeof n[t] == "string" ? n[t] : JSON.stringify(n[t])), e);
	}, s = (e) => {
		if (Array.isArray(e)) for (let t = 0; t < e.length; t++) typeof e[t] == "string" ? e[t] = o(e[t]) : s(e[t]);
		else if (yn(e)) for (let [t, n] of Object.entries(e)) typeof n == "string" ? e[t] = o(n) : s(n);
	}, c = e.scenarios ?? (e.scenario ? [e.scenario] : []);
	for (let e of c) for (let t of kn(e)) for (let e of On(t)) a(e);
	let l = e.cases;
	if (l) {
		let e = (e) => {
			let t = Sn(e);
			if (t && r.get(t) === "port" && yn(n[t])) {
				let e = n[t];
				return `${e.schema}/${e.block}.${e.port}`;
			}
			let i = e.lastIndexOf("."), a = i > 0 ? Sn(e.slice(0, i)) : null;
			return a && yn(n[a]) ? `${n[a].schema}/${n[a].block}.${e.slice(i + 1)}` : e;
		}, t = /* @__PURE__ */ new Map();
		for (let r of [...l.inputs, ...l.outputs]) {
			let i = e(r.key);
			t.set(r.key, i);
			let a = Sn(r.label);
			a && yn(n[a]) && n[a].label && (r.label = n[a].label), r.key = i;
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
function Hn(e, t) {
	let n = JSON.stringify({
		s: e.scenarios ?? e.scenario ?? null,
		c: e.cases ?? null
	});
	return t.filter((e) => n.includes(xn(e.key)));
}
var Un = Object.freeze([
	"fragment",
	"schema",
	"window",
	"windowPart",
	"project",
	...un
]), Wn = 10485760, Gn = 67108864, Kn = (e) => !!e && typeof e == "object" && !Array.isArray(e), qn = (e) => JSON.parse(JSON.stringify(e)), Jn = /^[^/\\:*?"<>|\u0000-\u001f]{1,120}$/, Yn = Math.ceil(Wn / 3) * 4, Xn = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]), Zn = (e) => typeof e == "string" && !Xn.has(e), Qn = (e, t) => Object.fromEntries(Object.entries(e).filter(([e, n]) => Zn(e) && t(e, n))), $n = /^ls\d+:/;
function er(e) {
	let t = typeof e == "string" ? JSON.parse(e) : e;
	if (!Kn(t) || t.format !== D.template || !Un.includes(t.kind)) throw Error(E("tpl.notTemplate"));
	let n = String(t.name ?? "").trim().slice(0, 80);
	if (!n) throw Error(E("tpl.notTemplate"));
	let r = {
		format: D.template,
		kind: t.kind,
		name: n,
		description: typeof t.description == "string" ? t.description.slice(0, 500) : "",
		saved: typeof t.saved == "string" ? t.saved : null,
		uses: Kn(t.uses) ? Qn(t.uses, (e, t) => typeof t == "string") : {},
		preview: typeof t.preview == "string" && t.preview.startsWith("data:image/svg+xml") ? t.preview : null,
		content: un.includes(t.kind) ? tr(t.kind, t.content) : Kn(t.content) ? t.content : {},
		consoles: Array.isArray(t.consoles) ? t.consoles.filter((e) => Kn(e) && typeof e.id == "string").map((e) => ({
			id: e.id,
			name: String(e.name ?? e.id).slice(0, 60),
			...typeof e.color == "string" && { color: e.color }
		})) : [],
		resources: Kn(t.resources) ? Qn(t.resources, (e, t) => nr(e) && typeof t == "string") : {},
		texts: Kn(t.texts) ? Qn(t.texts, (e, t) => Kn(t)) : {}
	};
	for (let [e, t] of Object.entries(r.texts)) r.texts[e] = Qn(t, (e, t) => typeof t == "string");
	if (Object.values(r.resources).reduce((e, t) => e + t.length, 0) > Yn) throw Error(E("tpl.tooBig"));
	return r;
}
function tr(e, t) {
	try {
		return Cn(e, t);
	} catch {
		throw Error(E("tpl.notTemplate"));
	}
}
function nr(e) {
	let t = String(e).split("/");
	return t.length >= 2 && t[0] === "risorse" && t.slice(1).every((e) => e !== "." && e !== ".." && Jn.test(e));
}
function rr(e, t) {
	let [n, r] = t === "schemas" ? ["schemi", O.schema] : ["ui", O.window], i = String(e).split("/");
	return i.length >= 2 && i[0] === n && i.slice(1).every((e) => e !== "." && e !== ".." && Jn.test(e)) && i.at(-1).toLowerCase().endsWith(`.${r}`);
}
var ir = (e) => `${JSON.stringify(e, null, 2)}\n`;
async function ar(e) {
	let t = d.get(e);
	if (!t) throw Error(E("tpl.gone"));
	if ((t.size ?? 0) > Gn) throw Error(E("tpl.tooBig"));
	return er(await d.read(e));
}
var P = new class extends t {
	#e = [];
	#t = /* @__PURE__ */ new Map();
	#n = null;
	#r = null;
	#i = !1;
	get items() {
		return this.#e;
	}
	folder(e = !1) {
		let t = or(d.root, E("new.folder")) ?? (e ? d.create(d.root, {
			type: "folder",
			name: E("new.folder")
		}) : null);
		return t ? (or(t.id, "Template") ?? (e ? d.create(t.id, {
			type: "folder",
			name: "Template"
		}) : null))?.id ?? null : null;
	}
	categories() {
		let e = this.folder();
		return e ? d.children(e).filter((e) => e.type === "folder").map((e) => e.name).sort((e, t) => e.localeCompare(t)) : [];
	}
	refresh() {
		return this.#s(), this.#n ??= this.#a().finally(() => {
			this.#n = null;
		}), this.#n;
	}
	async #a() {
		let e = this.folder(), t = [], n = (e, r) => {
			for (let i of d.children(e)) i.type === "folder" && !r ? n(i.id, i.name) : i.type === "file" && i.name.toLowerCase().endsWith(`.${O.template}`) && t.push({
				node: i,
				category: r
			});
		};
		e && n(e, null);
		let r = [];
		for (let { node: e, category: n } of t) {
			let t = `${e.modified ?? ""}:${e.size ?? ""}`, i = this.#t.get(e.id)?.stamp === t ? this.#t.get(e.id).meta : null;
			if (!i) {
				try {
					if ((e.size ?? 0) > Gn) throw Error("too big");
					let t = er(await d.read(e.id));
					i = {
						kind: t.kind,
						name: t.name,
						description: t.description,
						saved: t.saved,
						uses: t.uses,
						preview: t.preview,
						runs: t.kind === "project" ? Ct(t.content.project) : null
					};
				} catch {
					i = {
						broken: !0,
						kind: null,
						name: e.name.replace(/\.lstpl$/i, ""),
						description: "",
						saved: null,
						uses: {},
						preview: null,
						runs: null
					};
				}
				this.#t.set(e.id, {
					stamp: t,
					meta: i
				});
			}
			r.push({
				id: e.id,
				category: n,
				file: e.name,
				...i
			});
		}
		return r.sort((e, t) => e.name.localeCompare(t.name)), this.#e = r, this.emit("change"), r;
	}
	list(e = Un) {
		return this.#e.filter((t) => !t.broken && e.includes(t.kind));
	}
	get(e) {
		return this.#e.find((t) => t.id === e) ?? null;
	}
	async read(e) {
		return ar(e);
	}
	find(e, t = null) {
		let n = String(e).trim().toLowerCase();
		return this.#e.find((e) => (e.category ?? "") === (t ?? "") && e.name.toLowerCase() === n) ?? null;
	}
	async save(e, t = null, { replace: n = null } = {}) {
		let r = this.#o(t, !0), i = n && d.get(n) ? n : null;
		return i && d.get(i).parent !== r && (d.trash([i]), i = null), i ? d.get(i).name !== `${sr(e.name)}.${O.template}` && d.rename(i, d.uniqueName(r, `${sr(e.name)}.${O.template}`, i)) : i = d.create(r, {
			type: "file",
			name: d.uniqueName(r, `${sr(e.name)}.${O.template}`)
		}).id, await d.write(i, ir(e)), await this.refresh(), i;
	}
	async update(e, { name: t, description: n }) {
		let r = await this.read(e);
		typeof t == "string" && t.trim() && (r.name = t.trim().slice(0, 80)), typeof n == "string" && (r.description = n.slice(0, 500));
		let i = d.get(e), a = `${sr(r.name)}.${O.template}`;
		i.name !== a && d.rename(e, d.uniqueName(i.parent, a, e)), await d.write(e, ir(r)), await this.refresh();
	}
	async move(e, t) {
		let n = this.#o(t, !0), r = d.get(e);
		if (!r || r.parent === n) return;
		let i = d.uniqueName(n, r.name);
		d.move(e, n), d.get(e).name !== i && d.rename(e, i), await this.refresh();
	}
	async remove(e) {
		d.trash([e]), await this.refresh();
	}
	async import(e) {
		let t = await ar(e);
		return this.save(t, null);
	}
	isInside(e) {
		let t = this.folder();
		return !!t && d.isInside(e, t);
	}
	#o(e, t) {
		let n = this.folder(t), r = d.cleanName(String(e ?? "").trim()).slice(0, 60);
		return r ? (or(n, r) ?? (t ? d.create(n, {
			type: "folder",
			name: r
		}) : null))?.id ?? n : n;
	}
	#s() {
		this.#i || (this.#i = !0, d.on("change", (e) => {
			let t = this.folder(), n = e?.node?.id ?? null;
			(t ? n && (n === t || d.isInside(n, t) || this.#e.some((e) => e.id === n)) || e?.parent && (e.parent === t || d.isInside(e.parent, t)) : e?.node?.name === "Template") && (clearTimeout(this.#r), this.#r = setTimeout(() => this.refresh(), 250));
		}));
	}
}();
function or(e, t) {
	return e ? d.children(e).find((e) => e.name.toLowerCase() === String(t).toLowerCase()) ?? null : null;
}
var sr = (e) => d.cleanName(String(e)).slice(0, 80) || "template";
function cr(e, t) {
	let n = {};
	for (let r of new Set(t)) {
		let t = (e.catalog?.packages ?? []).find((e) => e.blocks.some((e) => e.type === r) || e.components.some((e) => e.type === r));
		t ? n[t.name] = t.version : n[r.split(".")[0]] = "";
	}
	return n;
}
var lr = (e, t, n) => (e.blockDef(t.type)?.config ?? []).filter((e) => e.type === n), ur = (e, t, n) => (e.componentDef(t.type)?.props ?? []).filter((e) => e.type === n);
function dr(e, t) {
	let n = new Set(lr(e, t, "secret").filter((e) => t.config?.[e.key]).map((e) => e.key));
	for (let [e, r] of Object.entries(t.config ?? {})) typeof r == "string" && $n.test(r) && n.add(e);
	return [...n];
}
function fr(e, t) {
	let n = 0;
	for (let r of t ?? []) {
		let t = dr(e, r);
		for (let e of t) delete r.config[e];
		t.length && n++;
	}
	return n;
}
function pr(e, t = null) {
	return e.ws?.project?.data.consoles.list ?? t?.data.consoles?.list ?? [{
		id: "main",
		name: E("console.main")
	}];
}
function mr(e, t = [], n = [], r = null) {
	let i = /* @__PURE__ */ new Set();
	for (let n of t) for (let t of lr(e, n, "console")) i.add(n.config?.[t.key] ?? t.default ?? "main");
	for (let t of n) for (let n of ur(e, t, "console")) i.add(t.props?.[n.key] ?? n.default ?? "main");
	let a = pr(e, r);
	return [...i].filter(Boolean).map((e) => a.find((t) => t.id === e) ?? {
		id: e,
		name: e
	});
}
var hr = (e, t) => {
	t(e), (e.children ?? []).forEach((e) => hr(e, t));
}, gr = (e) => {
	let t = [];
	return hr(e, (e) => t.push(e)), t;
};
async function _r(e, t) {
	let n = e.ws, r = /* @__PURE__ */ new Set();
	for (let n of t) for (let t of ur(e, n, "resource")) {
		let e = n.props?.[t.key];
		typeof e == "string" && e && r.add(e.replace(/^\/+/, ""));
	}
	return vr(n, [...r]);
}
async function vr(e, t) {
	let n = {}, r = [], i = 0;
	for (let a of t) {
		let t = e?.nodeAt?.(a);
		if (!t || t.type !== "file" || !nr(a)) continue;
		let o = await d.readBlob(t.id);
		i + o.size > Wn ? r.push(a) : (i += o.size, n[a] = await Ir(o));
	}
	return {
		resources: n,
		left: r
	};
}
function yr(e, t) {
	let n = e.ws?.project?.data.texts ?? {}, r = /* @__PURE__ */ new Set();
	for (let e of t) for (let t of Object.values(e.props ?? {})) typeof t == "string" && t && r.add(t);
	let i = {};
	for (let [e, t] of Object.entries(n)) {
		let n = Object.fromEntries(Object.entries(t ?? {}).filter(([e]) => r.has(e)));
		Object.keys(n).length && (i[e] = n);
	}
	return i;
}
function br(e, t, n, r, i = {}) {
	return {
		format: D.template,
		kind: e,
		name: String(t).trim().slice(0, 80),
		description: String(n ?? "").slice(0, 500),
		saved: (/* @__PURE__ */ new Date()).toISOString(),
		uses: {},
		preview: null,
		content: r,
		consoles: [],
		resources: {},
		texts: {},
		...i
	};
}
function xr(e, t, { kind: n = "fragment", name: r = "", description: i = "", schemaDoc: a = null, secrets: o = !1 } = {}) {
	let s = qn(t), c = o ? 0 : fr(e, s.blocks);
	return {
		tpl: br(n, r, i, s, {
			uses: cr(e, s.blocks.map((e) => e.type)),
			consoles: mr(e, s.blocks, [], a),
			preview: Tr(s)
		}),
		removed: c
	};
}
async function Sr(e, t, { kind: n = "windowPart", name: r = "", description: i = "" } = {}) {
	let a = qn(t), o = gr(n === "window" ? a.root : a), { resources: s, left: c } = await _r(e, o);
	return {
		tpl: br(n, r, i, a, {
			uses: cr(e, o.map((e) => e.type)),
			consoles: mr(e, [], o),
			resources: s,
			texts: yr(e, o),
			preview: Er(n === "window" ? a.root : a)
		}),
		left: c
	};
}
async function Cr(e, { name: t = "", description: n = "" } = {}) {
	let r = e.ws, i = r.project.toJSON();
	i.app = {
		id: null,
		glyph: null,
		color: null,
		runs: Ct(i)
	};
	let a = {}, o = {}, s = [], c = 0;
	for (let t of Object.values(i.schemas)) {
		let n = (await r.doc(t)).toJSON();
		c += fr(e, n.blocks), s.push(...n.blocks.map((e) => e.type)), a[t] = n;
	}
	let l = [];
	for (let e of Object.values(i.windows)) {
		let t = (await r.doc(e)).toJSON();
		l.push(...gr(t.root)), o[e] = t;
	}
	s.push(...l.map((e) => e.type));
	let u = r.groups.find((e) => e.key === "resources")?.folder, f = [], p = (e) => {
		for (let t of d.children(e)) t.type === "folder" ? p(t.id) : f.push(r.relative(t.id));
	};
	u && p(u);
	let { resources: m, left: h } = await vr(r, f);
	return {
		tpl: br("project", t, n, {
			project: i,
			schemas: a,
			windows: o
		}, {
			uses: cr(e, s),
			resources: m,
			preview: Dr(i)
		}),
		removed: c,
		left: h
	};
}
var wr = (e) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100">${e}</svg>`)}`;
function Tr(e) {
	let t = e?.blocks ?? [];
	if (!t.length) return wr("");
	let n = Math.min(...t.map((e) => e.x)), r = Math.min(...t.map((e) => e.y)), i = Math.max(...t.map((e) => e.x + 150)), a = Math.max(...t.map((e) => e.y + 60)), o = Math.min(150 / Math.max(1, i - n), 90 / Math.max(1, a - r), .5), s = (160 - (i - n) * o) / 2, c = (100 - (a - r) * o) / 2, l = new Map(t.map((e) => [e.id, [s + (e.x - n) * o, c + (e.y - r) * o]])), u = 130 * o, d = 40 * o, f = (e.links ?? []).filter((e) => l.has(e.from[0]) && l.has(e.to[0])).map((e) => {
		let [t, n] = l.get(e.from[0]), [r, i] = l.get(e.to[0]);
		return `<path d="M${(t + u).toFixed(1)} ${(n + d / 2).toFixed(1)}L${r.toFixed(1)} ${(i + d / 2).toFixed(1)}" stroke="#7aa2f7" stroke-width="1"/>`;
	}), p = t.map((e) => {
		let [t, n] = l.get(e.id);
		return `<rect x="${t.toFixed(1)}" y="${n.toFixed(1)}" width="${u.toFixed(1)}" height="${d.toFixed(1)}" rx="2" fill="#fff" stroke="#9aa1ad"/>`;
	});
	return wr(f.join("") + p.join(""));
}
function Er(e) {
	let t = [], n = (e, r, i, a, o, s) => {
		let c = e.children ?? [], l = Array.isArray(e.children);
		if (t.push(`<rect x="${r.toFixed(1)}" y="${i.toFixed(1)}" width="${a.toFixed(1)}" height="${o.toFixed(1)}" rx="2" fill="${l ? "none" : e.type === "ui.button" ? "#3b6ef5" : "#fff"}" stroke="${l ? "#c3cad4" : "#9aa1ad"}"${l ? " stroke-dasharray=\"2 1.5\"" : ""}/>`), !c.length || s > 6) return;
		let u = e.type === "ui.row", d = c.length, f = u ? (a - 3 * (d + 1)) / d : a - 6, p = u ? o - 6 : Math.min(18, (o - 3 * (d + 1)) / d);
		c.forEach((e, t) => n(e, u ? r + 3 + t * (f + 3) : r + 3, u ? i + 3 : i + 3 + t * (p + 3), Math.max(2, f), Math.max(2, p), s + 1));
	};
	return n(e, 4, 4, 152, 92, 0), wr(t.join(""));
}
function Dr(e) {
	let t = Object.keys(e.schemas ?? {}).slice(0, 6), n = Object.keys(e.windows ?? {}).slice(0, 6), r = (e, t, n, r) => {
		let i = Math.min(40, (150 - 6 * (t - 1)) / Math.max(1, t));
		return `<rect x="${(5 + e * (i + 6)).toFixed(1)}" y="${n}" width="${i.toFixed(1)}" height="30" rx="3" fill="${r}" stroke="#9aa1ad"/>`;
	};
	return wr([...t.map((e, n) => r(n, t.length, 14, "#fff")), ...n.map((e, t) => r(t, n.length, 56, "#e8eefe"))].join(""));
}
function Or(e, t, n, r = []) {
	let i = [], a = e.ws, o = a?.project?.data ?? null, s = /* @__PURE__ */ new Set();
	for (let n of t?.data.blocks ?? []) e.blockDef(n.type)?.role === "component" && n.config?.component && s.add(`${n.config.window}\u0000${n.config.component}`);
	let c = 0;
	for (let t of n.blocks) {
		if (e.blockDef(t.type)?.role !== "component") continue;
		t.config ??= {};
		let n = t.config.window, r = o && Zn(n) && Object.hasOwn(o.windows, n) ? o.windows[n] : null, i = r ? a.loaded(r) : null, l = `${n}\u0000${t.config.component}`;
		r ? t.config.component && (s.has(l) || i && !i.find(t.config.component)) ? (t.config.component = "", c++) : t.config.component && s.add(l) : ((n || t.config.component) && c++, t.config.window = "", t.config.component = "");
	}
	c && i.push(E("tpl.note.components", { n: c }));
	let l = kr(e, n.blocks, r, t, (e, t) => e.config?.[t.key] ?? t.default, (e, t, n) => {
		(e.config ??= {})[t.key] = n;
	}, lr);
	l.length && i.push(E("tpl.note.consoles", { list: l.join(", ") }));
	let u = [...new Set(n.blocks.filter((t) => !e.blockDef(t.type)).map((e) => e.type.split(".")[0]))];
	return u.length && i.push(E("tpl.note.missing", { list: u.join(", ") })), i;
}
function kr(e, t, n, r, i, a, o) {
	let s = pr(e, r), c = /* @__PURE__ */ new Set();
	for (let r of t) for (let t of o(e, r, "console")) {
		let e = i(r, t);
		if (!e || s.some((t) => t.id === e && t.name === (n.find((t) => t.id === e)?.name ?? t.name))) continue;
		let o = n.find((t) => t.id === e)?.name ?? e, l = s.find((e) => e.name === o);
		a(r, t, l?.id ?? "main"), l || c.add(o);
	}
	return [...c];
}
async function Ar(e, t, n, { windowName: r = null } = {}) {
	let i = [], a = e.ws, o = gr(t), s = a?.project?.data.windows ?? {}, c = 0;
	for (let t of o) for (let n of ur(e, t, "action")) {
		let e = t.props?.[n.key];
		e?.kind !== "open" || Zn(e.window) && Object.hasOwn(s, e.window) && e.window !== r || (t.props[n.key] = { kind: "none" }, c++);
	}
	c && i.push(E("tpl.note.actions", { n: c }));
	let l = kr(e, o, n.consoles ?? [], null, (e, t) => e.props?.[t.key] ?? t.default, (e, t, n) => {
		(e.props ??= {})[t.key] = n;
	}, ur);
	l.length && i.push(E("tpl.note.consoles", { list: l.join(", ") }));
	let u = await jr(a, n.resources ?? {});
	for (let t of o) for (let n of ur(e, t, "resource")) {
		let e = t.props?.[n.key];
		typeof e == "string" && u.has(e.replace(/^\/+/, "")) && (t.props[n.key] = u.get(e.replace(/^\/+/, "")));
	}
	!a?.project && Object.keys(n.resources ?? {}).length && i.push(E("tpl.note.noResources")), Mr(a, n.texts);
	let d = [...new Set(o.filter((t) => t.id !== "root" && !e.componentDef(t.type)).map((e) => e.type.split(".")[0]))];
	return d.length && i.push(E("tpl.note.missing", { list: d.join(", ") })), i;
}
async function jr(e, t) {
	let n = /* @__PURE__ */ new Map();
	if (!e?.project) return n;
	for (let [r, i] of Object.entries(t)) {
		if (!nr(r)) continue;
		let t = Lr(i), a = r.split("/"), o = e.folder;
		for (let e of a.slice(0, -1)) o = (or(o, e) ?? d.create(o, {
			type: "folder",
			name: e
		})).id;
		let s = a.at(-1), c = or(o, s);
		if (c?.type === "file" && await d.readBlob(c.id).then((e) => e.arrayBuffer()).then((e) => Rr(new Uint8Array(e), t)).catch(() => !1)) continue;
		let l = c ? d.uniqueName(o, s) : s, u = d.create(o, {
			type: "file",
			name: l
		});
		await d.write(u.id, t), l !== s && n.set(r, [...a.slice(0, -1), l].join("/"));
	}
	return n;
}
function Mr(e, t) {
	let n = e?.project;
	if (!n || !Kn(t) || !Object.keys(t).length) return;
	let r = qn(n.data.texts ?? {}), i = !1;
	for (let [e, n] of Object.entries(t)) if (Zn(e) && Kn(n)) {
		Object.hasOwn(r, e) && Kn(r[e]) || (r[e] = {});
		for (let [t, a] of Object.entries(n)) Zn(t) && typeof a == "string" && !Object.hasOwn(r[e], t) && (r[e][t] = a, i = !0);
	}
	i && (n.setTexts(r), e.save(n).catch(() => {}));
}
function Nr(e, t = "warning") {
	let n = (e ?? []).filter(Boolean);
	n.length && ee.send({
		app: "logicstudio",
		text: n.join(" "),
		level: t
	}).catch(() => {});
}
async function Pr(e, t, n) {
	let r = d.cleanName(String(t ?? ""));
	if (!r) throw Error(E("ws.noName"));
	let i = d.uniqueName(e, r), a = d.create(e, {
		type: "folder",
		name: i
	});
	for (let e of [
		"schemi",
		"ui",
		"risorse"
	]) d.create(a.id, {
		type: "folder",
		name: e
	});
	let o = n.content ?? {}, s = Be.parse({
		...Kn(o.project) ? o.project : {},
		format: D.project
	}), c = async (e, t) => {
		let n = e.split("/"), r = a.id;
		for (let e of n.slice(0, -1)) r = (or(r, e) ?? d.create(r, {
			type: "folder",
			name: e
		})).id;
		let i = d.create(r, {
			type: "file",
			name: n.at(-1)
		});
		await d.write(i.id, t);
	}, l = {
		schemas: {},
		windows: {}
	};
	for (let [e, t] of [["schemas", "schemas"], ["windows", "windows"]]) {
		let n = Kn(o[t]) ? o[t] : {};
		for (let [t, r] of Object.entries(s.data[e])) rr(r, e) && Kn(n[r]) && (await c(r, `${JSON.stringify(n[r], null, 2)}\n`), l[e][t] = r);
	}
	for (let [e, t] of Object.entries(n.resources ?? {})) nr(e) && await c(e, Lr(t));
	s.edit("init", (e) => {
		e.name = i, e.schemas = l.schemas, e.windows = l.windows, e.main in e.windows || (e.main = Object.keys(e.windows)[0] ?? null), e.app = {
			id: null,
			glyph: null,
			color: null,
			runs: Ct(e)
		};
	}, { record: !1 });
	let u = d.create(a.id, {
		type: "file",
		name: `${i}.${O.project}`
	});
	return await d.write(u.id, s.toText()), u.id;
}
var Fr = (e) => Fe.fragment(e.content);
async function Ir(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "";
	for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
	return btoa(n);
}
function Lr(e) {
	try {
		let t = atob(String(e)), n = new Uint8Array(t.length);
		for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
		return n;
	} catch {
		return /* @__PURE__ */ new Uint8Array();
	}
}
function Rr(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
// app/testTemplateUi.js
var zr = (e) => JSON.parse(JSON.stringify(e)), Br = "builtin:", Vr = (e) => ({
	schema: `{${e}}`,
	block: `{${e}}`
}), Hr = (e) => ({
	kind: "port",
	schema: `{${e}}`,
	block: `{${e}}`,
	port: `{${e}}`
}), Ur = () => ({
	key: "sensor",
	kind: "block",
	label: E("tplt.ph.sensor"),
	types: ["test.sensor"]
}), Wr = () => ({
	key: "output",
	kind: "port",
	side: "outputs",
	label: E("tplt.ph.output")
}), Gr = (e, t) => ({
	key: e,
	kind: "value",
	label: E(`tplt.ph.${e}`),
	value: t
}), Kr = (e, t, n, r = {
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
function qr() {
	let e = (e, t, n) => ({
		format: D.template,
		kind: t,
		id: `${Br}${e}`,
		builtin: !0,
		name: E(`tplt.b.${e}`),
		description: E(`tplt.b.${e}.text`),
		saved: null,
		uses: { test: "" },
		preview: null,
		content: Cn(t, n),
		consoles: [],
		resources: {},
		texts: {}
	}), t = (e, t) => ({
		id: e === "noise" ? "s1" : "s2",
		name: t,
		setup: [{
			do: "set",
			target: Vr("sensor"),
			value: "{value}"
		}],
		steps: [{
			do: "fault",
			target: Vr("sensor"),
			fault: e,
			seconds: "{seconds}"
		}, {
			do: "check",
			source: Hr("output"),
			op: "eq",
			value: "{expected}",
			during: "{seconds}"
		}],
		cleanup: []
	});
	return [
		e("noisy", "test", {
			test: Kr(10, 3600, [t("noise", E("tplt.b.noisy.s1")), t("spike", E("tplt.b.noisy.s2"))]),
			rules: [],
			placeholders: [
				Ur(),
				Wr(),
				Gr("value", 20),
				Gr("expected", !1),
				Gr("seconds", 60)
			]
		}),
		e("network", "testScenario", {
			scenario: {
				name: E("tplt.b.network"),
				setup: [],
				steps: [
					{
						do: "fault",
						target: Vr("sensor"),
						fault: "offline",
						seconds: "{down}"
					},
					{
						do: "wait",
						seconds: "{down}"
					},
					{
						do: "check",
						source: Hr("output"),
						op: "any",
						within: "{back}"
					}
				],
				cleanup: []
			},
			placeholders: [
				{
					...Ur(),
					label: E("tplt.ph.remote")
				},
				Wr(),
				Gr("down", 60),
				Gr("back", 30)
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
					name: `${E("test.case")} ${t + 1}`,
					in: { "{input}": e },
					out: {}
				}))
			},
			placeholders: [{
				key: "input",
				kind: "port",
				side: "inputs",
				label: E("tplt.ph.input")
			}, Wr()]
		}),
		e("day", "test", {
			test: Kr(100, 172800, [{
				id: "s1",
				name: E("tplt.b.day"),
				setup: [],
				steps: [{
					do: "wave",
					target: Vr("sensor"),
					shape: "sine",
					amplitude: "{swing}",
					offset: "{mean}",
					period: 86400,
					seconds: 86400,
					every: 300
				}, {
					do: "check",
					source: Hr("output"),
					op: "eq",
					value: "{expected}"
				}],
				cleanup: []
			}]),
			rules: [],
			placeholders: [
				Ur(),
				Wr(),
				Gr("mean", 20),
				Gr("swing", 4),
				Gr("expected", !1)
			]
		})
	];
}
function Jr(e) {
	let t = qr().filter((t) => e.includes(t.kind)).map((e) => ({
		value: e.id,
		label: `${E("tplt.builtin")} › ${e.name}`
	})), n = P.list(e).map((e) => ({
		value: e.id,
		label: e.category ? `${e.category} › ${e.name}` : e.name
	}));
	return [...t, ...n];
}
async function Yr(e) {
	if (String(e).startsWith(Br)) {
		let t = qr().find((t) => t.id === e);
		if (!t) throw Error(E("tpl.gone"));
		return t;
	}
	let t = await P.read(e);
	if (!un.includes(t.kind)) throw Error(E("tpl.notTemplate"));
	return t;
}
async function Xr(e, t) {
	let n = {};
	for (let r of t) {
		let t = e.project.data.schemas[r];
		if (!t) continue;
		let i = await e.doc(t).catch(() => null);
		i && (n[r] = i.toJSON());
	}
	return n;
}
function Zr(e, t) {
	let n = Object.keys(e.project?.data.schemas ?? {});
	return t?.kind === "schemas" ? n.filter((e) => t.schemas?.includes(e)) : t?.kind === "part" ? n.filter((e) => e === t.schema) : n;
}
var Qr = (e, t) => t.label || e.label(e.blockDef(t.real ?? t.type)) || t.id;
async function $r(e, t) {
	let n = e.ws, r = Pt(t.doc.toJSON?.() ?? t.doc.data), i = Zr(n, r.scope), a = await Xr(n, [.../* @__PURE__ */ new Set([...i, ...Object.keys(r.schemas)])]), o = new Map(Bn(Object.fromEntries(i.filter((e) => a[e]).map((e) => [e, a[e]])), r.schemas).map((e) => [`${e.schema}/${e.id}`, e]));
	for (let [e, t] of Object.entries(r.models ?? {})) for (let n of t.blocks ?? []) o.set(`${e}/${n.id}`, {
		...n,
		schema: e,
		real: null
	});
	let s = (t, n) => {
		let r = o.get(`${t}/${n}`);
		return r ? {
			type: r.type,
			real: r.real,
			label: `${Qr(e, r)}`
		} : null;
	}, c = r.scope.kind === "part" ? r.scope.schema : null, l = [], d, p, m = /* @__PURE__ */ new Set();
	if (t.kind === "test") {
		d = {
			test: {
				description: r.description,
				isolated: r.isolated,
				seed: r.seed,
				time: r.time,
				maxSeconds: r.maxSeconds,
				scope: { kind: r.scope.kind },
				scenarios: zr(r.scenarios),
				cases: zr(r.cases)
			},
			rules: [],
			placeholders: []
		};
		let { rules: e, conflicts: t } = In(r, a);
		d.rules = e, t.length && l.push(E("tplt.warn.conflicts", { list: t.join(", ") }));
		let n = Ln(r);
		(n.added || n.models || n.links) && l.push(E("tplt.warn.leftOut")), p = r.name;
	} else if (t.kind === "testScenario") {
		let e = r.scenarios[t.index ?? 0];
		if (!e) return null;
		let { id: n, ...i } = zr(e);
		d = {
			scenario: i,
			placeholders: []
		}, p = e.name;
	} else {
		if (!r.cases.inputs.length && !r.cases.outputs.length) return null;
		d = {
			cases: zr(r.cases),
			placeholders: []
		}, p = `${r.name} · ${E("test.cases")}`;
	}
	let h = d.test?.scenarios ?? (d.scenario ? [d.scenario] : []), { placeholders: g } = Mn({
		scenarios: h,
		cases: d.test?.cases ?? d.cases ?? null
	}, s, c, m);
	d.placeholders = g;
	let _ = Pn(h).slice(0, 30);
	h.some((e) => JSON.stringify(e).includes("\"kind\":\"probe\"")) && l.push(E("tplt.warn.probes"));
	let v = (d.rules ?? []).map((e) => ({
		on: !0,
		rule: e
	})), y = _.map((e) => ({
		value: e,
		key: ""
	})), ee = (e.catalog?.packages ?? []).flatMap((e) => e.blocks).filter((e) => e.substitute).map((e) => e.type), b = (t) => e.label(e.blockDef(t)) || t, te = v.map((t) => {
		let n = t.rule, r = [{
			value: "!keep",
			label: E("tplt.keepReal")
		}, ...[.../* @__PURE__ */ new Set([...n.keep ? [] : [n.to.type], ...ee])].map((e) => ({
			value: e,
			label: b(e)
		}))];
		return f("tr", {}, f("td", {}, u({
			value: !0,
			label: b(n.from),
			onChange: (e) => {
				t.on = e;
			}
		})), f("td", {}, f("span", {}, b(n.from)), f("small", { class: "ls-hint" }, ` ${n.from}`)), f("td", {}, x({
			value: n.keep ? "!keep" : n.to.type,
			options: r,
			label: E("tplt.becomes"),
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
	}), ne = y.map((e) => f("tr", {}, f("td", {}, f("code", {}, typeof e.value == "string" ? e.value : JSON.stringify(e.value))), f("td", {}, C({
		value: "",
		placeholder: E("tplt.valueFixed"),
		maxLength: 40,
		label: E("tplt.valueName"),
		onChange: (t) => {
			e.key = t.trim();
		}
	})))), re = f("div", { class: "ls-tplt-ed" }, v.length ? [
		f("h4", {}, E("tplt.rules")),
		f("p", { class: "ls-hint" }, E("tplt.rulesHint")),
		f("table", { class: "ls-opt-table ls-tplt-tab" }, f("tr", {}, f("th", {}, ""), f("th", {}, E("tplt.everyBlock")), f("th", {}, E("tplt.becomes"))), ...te)
	] : null, g.length ? [
		f("h4", {}, E("tplt.placeholders")),
		f("p", { class: "ls-hint" }, E("tplt.placeholdersHint")),
		f("ul", { class: "ls-tplt-ph" }, ...g.map((e) => f("li", {}, f("code", {}, `{${e.key}}`), " = ", e.label)))
	] : null, ne.length ? [
		f("h4", {}, E("tplt.values")),
		f("p", { class: "ls-hint" }, E("tplt.valuesHint")),
		f("table", { class: "ls-opt-table ls-tplt-tab" }, f("tr", {}, f("th", {}, E("test.value")), f("th", {}, E("tplt.valueName"))), ...ne)
	] : null);
	return {
		tpl: {
			format: D.template,
			kind: t.kind,
			name: p,
			description: "",
			saved: (/* @__PURE__ */ new Date()).toISOString(),
			uses: { test: "" },
			preview: null,
			content: d,
			consoles: [],
			resources: {},
			texts: {}
		},
		warnings: l,
		defaultName: p,
		content: re,
		finish: (e) => {
			let t = zr(e), n = t.content;
			n.rules &&= v.filter((e) => e.on).map((e) => e.rule);
			let r = n.test?.scenarios ?? (n.scenario ? [n.scenario] : []), i = new Set(n.placeholders.map((e) => e.key)), a = y.filter((e) => e.key).map((e) => ({
				key: jn(e.key, i),
				value: e.value,
				label: e.key
			}));
			return n.placeholders.push(...Fn(r, a)), t.content = Cn(t.kind, n), t;
		}
	};
}
function ei(e) {
	let t = e.content ?? {}, n = [], r = t.test?.scenarios?.length ?? +!!t.scenario, i = (t.test?.cases ?? t.cases)?.rows?.length ?? 0;
	return r && n.push(E("test.statusScenarios", { n: r })), (i || e.kind === "testCases") && n.push(E("test.statusCases", { n: i })), t.rules?.length && n.push(E("tplt.sum.rules", { n: t.rules.length })), t.placeholders?.length && n.push(E("tplt.sum.placeholders", { n: t.placeholders.length })), n;
}
async function ti(e, t, n, r) {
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
		let t = zn(r, n), o;
		if (r.kind === "block") o = t.map((t) => ({
			value: `${t.schema}/${t.id}`,
			label: `${t.schema} › ${Qr(e, t)} (${t.id})`
		}));
		else {
			o = [];
			for (let n of t) {
				let t = e.blockDef(n.type) ?? e.blockDef(n.real);
				if (t) for (let i of Se(n, t, {
					lang: T.lang,
					errorLabel: E("port.error")
				})[r.side ?? "inputs"]) {
					let t = `${n.schema}/${n.id}.${i.name}`;
					a.set(t, {
						schema: n.schema,
						block: n.id,
						port: i.name,
						label: `${Qr(e, n)} · ${i.label}`
					}), o.push({
						value: t,
						label: `${n.schema} › ${Qr(e, n)} › ${i.label}`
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
	let o = await y(e.win, {
		icon: "template",
		title: r,
		text: E("tplt.askText"),
		fields: i,
		width: 560,
		buttons: ["cancel", {
			value: "ok",
			label: E("common.ok"),
			primary: !0
		}]
	});
	if (o?.button !== "ok") return null;
	let s = {};
	for (let e of t) {
		let t = o.values[e.key];
		if (e.kind === "value") s[e.key] = ln(String(t ?? ""));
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
async function ni(e, t, { names: n, inPart: r = null, base: i = {} }) {
	let a = await Yr(t);
	if (a.kind !== "test") throw Error(E("tpl.notTemplate"));
	let o = await Xr(e.ws, n), s = Rn(a.content.rules ?? [], o, r), c = {};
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
	let l = Bn(o, c);
	r && (l = l.filter((e) => r.has(e.id)));
	let u = zr(a.content.test), d = Hn(u, a.content.placeholders ?? []), f = await ti(e, d, l, E("tplt.askTitle", { name: a.name }));
	return f ? (Vn(u, d, f), {
		overlays: s,
		fill(e) {
			u.description && !e.description && (e.description = u.description), e.seed = u.seed, e.time = u.time, e.maxSeconds = u.maxSeconds, e.scenarios = u.scenarios, e.cases = u.cases;
		}
	}) : null;
}
async function ri(e, t) {
	let n = Pt(t.doc.toJSON?.() ?? t.doc.data), r = Zr(e.ws, n.scope), i = Bn(await Xr(e.ws, r), n.schemas);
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
async function ii(e, t, n) {
	let r;
	try {
		r = await Yr(n);
	} catch (t) {
		await y(e.win, {
			icon: "error",
			title: E("tpl.openFailed"),
			text: t.message
		});
		return;
	}
	if (!["testScenario", "testCases"].includes(r.kind)) return;
	let i = zr(r.content), a = Hn(i, i.placeholders ?? []), o = await ti(e, a, await ri(e, t), E("tplt.askTitle", { name: r.name }));
	o && (Vn(i, a, o), r.kind === "testScenario" ? t.addFromTemplate("scenario", (e) => {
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
function ai(e, t, n, r) {
	let i = Jr([n]), a = i.length ? i.map((n) => ({
		label: n.label,
		icon: "template",
		action: () => ii(e, t, n.value)
	})) : [{
		label: E("tplt.noneOfKind"),
		disabled: !0
	}], o = r.currentTarget?.getBoundingClientRect?.();
	b(o ? o.left : r.clientX, o ? o.bottom : r.clientY, a);
}
function oi(e, t, n, r = !1) {
	return f("button", {
		type: "button",
		class: r ? "ls-ts-chip add" : "ctl-btn",
		title: E(n === "testScenario" ? "tplt.addScenario" : "tplt.addCases"),
		onclick: (r) => ai(e, t, n, r)
	}, m("template"), r ? null : E("tplt.fromTemplate"));
}
// shared/logic-script.js
var si = Object.freeze([
	"number",
	"text",
	"bool",
	"list",
	"object",
	"any",
	"pulse"
]), ci = /* @__PURE__ */ new Set([
	"number",
	"text",
	"bool",
	"list",
	"object",
	"any"
]), F = Object.freeze({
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
}), li = Object.freeze(/* @__PURE__ */ "input.output.param.state.let.fn.on.every.after.as.cancel.if.else.for.in.while.break.continue.return.log.fail.and.or.not.true.false.nothing.pulse.out".split(".")), ui = new Set(li), di = /* @__PURE__ */ new Set([
	"and",
	"break",
	"do",
	"else",
	"elseif",
	"end",
	"false",
	"for",
	"function",
	"goto",
	"if",
	"in",
	"local",
	"nil",
	"not",
	"or",
	"repeat",
	"return",
	"then",
	"true",
	"until",
	"while"
]), fi = /^[A-Za-z_][A-Za-z0-9_]{0,39}$/, pi = {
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
}, mi = {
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
function I(e, t, n = {}) {
	return (pi[t] ?? [t, t])[e === "it" ? 0 : 1].replace(/\{(\w+)\}/g, (e, t) => n[t] === void 0 ? `{${t}}` : String(n[t]));
}
var hi = (e, t) => `${e === "it" ? "riga" : "line"} ${t}: `, L = (e, t) => mi[e === "it" ? "it" : "en"][t] ?? t, gi = class extends Error {
	constructor(e, { line: t = 0, col: n = 0, text: r = e, code: i = "error", fail: a = !1 } = {}) {
		super(e), this.name = "ScriptError", this.line = t, this.col = n, this.text = r, this.code = i, this.fail = a;
	}
}, _i = class {
	constructor(e, t, n) {
		this.line = e?.line ?? 0, this.col = e?.col ?? 0, this.key = t, this.vars = n;
	}
};
function vi(e, t, n, r, i) {
	let a = I(e, r, i);
	return {
		line: t,
		col: n,
		message: hi(e, t) + a,
		text: a,
		code: r
	};
}
var yi = /* @__PURE__ */ new Set([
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
]), bi = /* @__PURE__ */ new Set([..."+-*/%^<>=!?:.,()[]{};"]), xi = (e) => e >= "0" && e <= "9", Si = (e) => e >= "0" && e <= "9" || e >= "a" && e <= "f" || e >= "A" && e <= "F", Ci = (e) => e >= "a" && e <= "z" || e >= "A" && e <= "Z" || e === "_", wi = (e) => Ci(e) || xi(e), Ti = {
	n: "\n",
	t: "	",
	r: "\r",
	"\"": "\"",
	"\\": "\\",
	"{": "{",
	"}": "}",
	0: "\0"
};
function Ei(e, { from: t = 0, to: n = e.length, line: r = 1, col: i = 1, comments: a = !1 } = {}) {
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
		if (xi(t)) {
			let r;
			if (t === "0" && (e[l + 1] === "x" || e[l + 1] === "X") && Si(e[l + 2] ?? "")) {
				for (l += 2; l < n && Si(e[l]);) l++;
				r = parseInt(e.slice(i + 2, l), 16);
			} else {
				for (; l < n && xi(e[l]);) l++;
				if (e[l] === "." && xi(e[l + 1] ?? "")) for (l++; l < n && xi(e[l]);) l++;
				if ((e[l] === "e" || e[l] === "E") && (xi(e[l + 1] ?? "") || (e[l + 1] === "+" || e[l + 1] === "-") && xi(e[l + 2] ?? ""))) for (l += 2; l < n && xi(e[l]);) l++;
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
					if (t in Ti) {
						a += Ti[t], l += 2;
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
		if (Ci(t)) {
			for (; l < n && wi(e[l]);) l++;
			let t = e.slice(i, l);
			if ((t === "in" || t === "out") && e[l] === "." && l + 1 < n && Ci(e[l + 1])) {
				l++;
				let r = l;
				for (; l < n && wi(e[l]);) l++;
				d("port", e.slice(r, l), i, { dir: t });
				continue;
			}
			d(ui.has(t) ? "kw" : "name", t, i);
			continue;
		}
		let o = e.slice(l, l + 2);
		yi.has(o) ? (l += 2, d("op", o, i)) : bi.has(t) ? (l++, d("op", t, i)) : (f(i, "badChar", { c: t }), l++);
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
function Di(e, t) {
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
			let r = Di(e, t);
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
			let a = Di(e, t + 2);
			if (!a) return null;
			if (Wi(n, i, a.v), t = a.j, e[t].t === "op" && e[t].v === ",") t++;
			else return e[t].t === "op" && e[t].v === "}" ? {
				v: n,
				j: t + 1
			} : null;
		}
	}
	return null;
}
var Oi = {
	number: 0,
	text: "",
	bool: !1,
	list: [],
	object: {},
	any: null
};
function ki(e, t) {
	return t === "any" || e === null || Ui(e) === t;
}
function Ai(e, t) {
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
		let l = (e, n, r) => a.push(vi(t, e.line, e.col, n, r)), u = c.v === "input" ? "inputs" : c.v === "output" ? "outputs" : "params", d = n[e + 1], f = e + 2, p = () => {
			for (; n[f] && n[f].t !== "nl" && n[f].t !== "eof" && (n[f].t !== "op" || n[f].v !== ";");) f++;
			e = f - 1;
		};
		if (d.t !== "name") {
			d.t === "kw" ? l(d, "keywordName", { name: d.v }) : l(d, "expected", {
				what: I(t, "aName"),
				tok: Ni(t, d)
			}), p();
			continue;
		}
		if (!fi.test(d.v)) {
			l(d, "badName", { name: d.v }), p();
			continue;
		}
		let m = null, h = n[f];
		if (h.t === "name" || h.t === "kw" && h.v === "pulse") {
			if (m = h.v, f++, !si.includes(m)) {
				l(h, "badType", { type: m }), p();
				continue;
			}
			if (u === "params" && !ci.has(m)) {
				l(h, "paramPulse"), p();
				continue;
			}
		}
		let g, _ = !1;
		if (u === "params" && n[f].t === "op" && n[f].v === "=") {
			let e = Di(n, f + 1);
			if (!e) {
				l(n[f + 1], "literalOnly"), p();
				continue;
			}
			g = e.v, _ = !0, f = e.j;
		}
		let v = n[f];
		if (v.t !== "nl" && v.t !== "eof" && (v.t !== "op" || v.v !== ";")) {
			l(v, "unexpected", { tok: Ni(t, v) }), p();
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
		if (i[u].length >= F.ports) {
			l(d, "tooMany", {
				what: I(t, u === "inputs" ? "ports" : u === "outputs" ? "outs" : "params"),
				max: F.ports
			});
			continue;
		}
		o[u].add(d.v);
		let y = r.get(c.line) ?? "";
		if (u === "params") {
			if (m ??= _ ? g === null ? "any" : Ui(g) : "any", ci.has(m) || (m = "any"), _ || (g = qi(Oi[m])), !ki(g, m)) {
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
function ji(e, t) {
	let n = {
		inputs: [],
		outputs: [],
		params: []
	}, r = [], i = {
		inputs: /* @__PURE__ */ new Set(),
		outputs: /* @__PURE__ */ new Set(),
		params: /* @__PURE__ */ new Set()
	};
	return String(e).split("\n").forEach((e, a) => {
		let o = a + 1, s = e.replace(/\r$/, ""), c = /^--\s*@(\w*)(.*)$/.exec(s);
		if (!c) return;
		let l = (e, n, i) => r.push(vi(t, o, e, n, i)), u = c[1];
		if (![
			"input",
			"output",
			"param"
		].includes(u)) {
			l(1, "unknownDirective", { name: u });
			return;
		}
		let d = u === "input" ? "inputs" : u === "output" ? "outputs" : "params", f = c[2], p = "", m = /\s(--|#)\s?(.*)$/.exec(f);
		m && f.slice(0, m.index).split("\"").length % 2 == 1 && (p = m[2].trim(), f = f.slice(0, m.index));
		let h = /^\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+([A-Za-z_]+))?\s*(?:=\s*(.+?))?\s*$/.exec(f);
		if (!h) {
			l(1, "expected", {
				what: I(t, "aName"),
				tok: `«${f.trim() || "…"}»`
			});
			return;
		}
		let [, g, _, v] = h;
		if (g.length > F.name) {
			l(1, "badName", { name: g });
			return;
		}
		if (di.has(g)) {
			l(1, "luaKeyword", { name: g });
			return;
		}
		let y = _ ?? null;
		if (y && !si.includes(y)) l(1, "badType", { type: y });
		else if (d === "params" && y === "pulse") l(1, "paramPulse");
		else if (d !== "params" && v !== void 0) l(1, "unexpected", { tok: "«=»" });
		else if (d === "outputs" && g === "error") l(1, "errorPort");
		else if (i[d].has(g)) l(1, "dup", { name: g });
		else if (n[d].length >= F.ports) l(1, "tooMany", {
			what: I(t, d === "inputs" ? "ports" : d === "outputs" ? "outs" : "params"),
			max: F.ports
		});
		else if (i[d].add(g), d === "params") {
			let e, t = !1;
			if (v !== void 0) {
				let n = v.trim();
				if (n === "nil" || n === "nothing") e = null;
				else try {
					e = qi(JSON.parse(n));
				} catch {
					l(1, "literalOnly"), i[d].delete(g);
					return;
				}
				t = !0;
			}
			if (y ??= t ? e === null ? "any" : Ui(e) : "any", t || (e = qi(Oi[y])), !ki(e, y)) {
				l(1, "paramType", {
					name: g,
					type: y
				}), i[d].delete(g);
				return;
			}
			n.params.push({
				name: g,
				type: y,
				value: e,
				line: o,
				note: p
			});
		} else n[d].push({
			name: g,
			type: y ?? "any",
			line: o,
			...p && { note: p }
		});
	}), {
		header: n,
		errors: r
	};
}
function Mi(e, { lang: t = "ls", messages: n = "it" } = {}) {
	let r = String(e ?? "");
	if (t === "lua") {
		let { header: e, errors: t } = ji(r, n);
		return {
			...e,
			errors: t
		};
	}
	let { header: i, errors: a } = Ai(Ei(r), n);
	return {
		...i,
		errors: a
	};
}
function Ni(e, t) {
	return t ? t.t === "nl" ? I(e, "endOfLine") : t.t === "eof" ? I(e, "endOfScript") : t.t === "str" ? "«\"…\"»" : t.t === "port" ? `«${t.dir}.${t.v}»` : `«${t.v}»` : "";
}
var R = (e, t, n) => ({
	k: e,
	line: t.line,
	col: t.col,
	...n
}), Pi = /* @__PURE__ */ new Set([
	"==",
	"!=",
	"<",
	"<=",
	">",
	">="
]), Fi = /* @__PURE__ */ new Set([
	"=",
	"+=",
	"-=",
	"*=",
	"/="
]), Ii = class e {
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
		throw new _i(e, t, n);
	}
	expect(e, t, n) {
		if (this.is(e, t)) return this.next();
		let r = this.peek();
		return this.fail(r, "expected", {
			what: n ?? `«${t}»`,
			tok: Ni(this.lang, r)
		});
	}
	expectName() {
		let e = this.peek();
		return e.t === "name" ? this.next() : (e.t === "kw" && this.fail(e, "keywordName", { name: e.v }), this.fail(e, "expected", {
			what: I(this.lang, "aName"),
			tok: Ni(this.lang, e)
		}));
	}
	record(e) {
		this.errors.push(vi(this.lang, e.line, e.col, e.key, e.vars));
	}
	atEnd() {
		let e = this.peek();
		return e.t === "nl" || e.t === "eof" || e.t === "op" && (e.v === "}" || e.v === ";");
	}
	endStmt() {
		let e = this.peek();
		this.toks[this.pos - 1]?.t === "op" && this.toks[this.pos - 1].v === "}" && this.pos > 0 ? e.t === "op" && e.v === ";" && this.next() : e.t === "nl" || e.t === "op" && e.v === ";" ? this.next() : e.t === "eof" || e.t === "op" && e.v === "}" || this.fail(e, "unexpected", { tok: Ni(this.lang, e) });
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
				if (!(e instanceof _i)) throw e;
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
				tok: Ni(this.lang, this.peek())
			}));
			try {
				r.push(this.stmt());
			} catch (e) {
				if (!(e instanceof _i) || (this.record(e), this.syncStmt(), this.errors.length >= 50)) throw e;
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
		return this.endStmt(), R("timer", e, {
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
				return this.endStmt(), R("let", e, {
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
				return this.endStmt(), R("if", e, {
					branches: t,
					other: n
				});
			}
			case "for": {
				this.next();
				let t = this.expectName().v, n = this.eat("op", ",") ? this.expectName().v : null;
				this.expect("kw", "in", "«in»");
				let r = this.expr(), i = this.block();
				return this.endStmt(), R("for", e, {
					a: t,
					b: n,
					iter: r,
					body: i
				});
			}
			case "while": {
				this.next();
				let t = this.expr(), n = this.block();
				return this.endStmt(), R("while", e, {
					cond: t,
					body: n
				});
			}
			case "break":
			case "continue": return this.next(), this.endStmt(), R(e.v, e, {});
			case "return": {
				this.next();
				let t = this.atEnd() ? null : this.expr();
				return this.endStmt(), R("return", e, { value: t });
			}
			case "every":
			case "after": return this.timer();
			case "cancel": {
				this.next();
				let t = this.expectName();
				return this.endStmt(), R("cancel", e, { name: t.v });
			}
			case "log":
			case "fail": {
				this.next();
				let t = this.expr();
				return this.endStmt(), R(e.v, e, { e: t });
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
			let t = this.isKw("pulse") ? R("pulse", this.next(), {}) : this.expr();
			return this.endStmt(), R("out", e, {
				name: e.v,
				value: t
			});
		}
		let t = this.expr(), n = this.peek();
		if (n.t === "op" && Fi.has(n.v)) {
			t.k === "in" && this.fail(t, "readOnlyIn", { name: t.name }), [
				"name",
				"idx",
				"fld"
			].includes(t.k) || this.fail(n, "badTarget"), this.next();
			let e = this.expr();
			return this.endStmt(), R("set", t, {
				target: t,
				op: n.v,
				value: e
			});
		}
		return t.k !== "call" && this.fail(e, "noEffect"), this.endStmt(), R("expr", t, { e: t });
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
			return this.expect("op", ":", "«:»"), R("cond", t, {
				c: e,
				a: n,
				b: this.nest(() => this.ternary())
			});
		}
		return e;
	}
	or() {
		let e = this.and();
		for (; this.isKw("or") || this.isOp("||");) e = R("or", this.next(), {
			a: e,
			b: this.and()
		});
		return e;
	}
	and() {
		let e = this.cmp();
		for (; this.isKw("and") || this.isOp("&&");) e = R("and", this.next(), {
			a: e,
			b: this.cmp()
		});
		return e;
	}
	cmp() {
		let e = this.range();
		for (; this.peek().t === "op" && Pi.has(this.peek().v);) {
			let t = this.next();
			e = R("bin", t, {
				op: t.v,
				a: e,
				b: this.range()
			});
		}
		return e;
	}
	range() {
		let e = this.add();
		return this.isOp("..") ? R("range", this.next(), {
			a: e,
			b: this.add()
		}) : e;
	}
	add() {
		let e = this.mul();
		for (; this.isOp("+") || this.isOp("-");) {
			let t = this.next();
			e = R("bin", t, {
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
			e = R("bin", t, {
				op: t.v,
				a: e,
				b: this.unary()
			});
		}
		return e;
	}
	unary() {
		return this.isOp("-") ? R("neg", this.next(), { a: this.nest(() => this.unary()) }) : this.isOp("!") || this.isKw("not") ? R("not", this.next(), { a: this.nest(() => this.unary()) }) : this.pow();
	}
	pow() {
		let e = this.postfix();
		return this.isOp("**") || this.isOp("^") ? R("bin", this.next(), {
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
			this.expect("op", "]", "«]»"), this.paren--, e = R("idx", t, {
				o: e,
				i: n
			});
		} else if (this.isOp(".")) {
			let t = this.next(), n = this.next();
			n.t !== "name" && n.t !== "kw" && this.fail(n, "expected", {
				what: I(this.lang, "aName"),
				tok: Ni(this.lang, n)
			}), e = R("fld", t, {
				o: e,
				name: n.v
			});
		} else return e;
	}
	primary() {
		let e = this.peek();
		switch (e.t) {
			case "num": return this.next(), R("num", e, { v: e.v });
			case "str": return this.next(), e.parts ? R("interp", e, { parts: e.parts.map((e) => typeof e == "string" ? e : this.sub(e)) }) : R("str", e, { v: e.v });
			case "port": return e.dir === "out" && this.fail(e, "outRead", { name: e.v }), this.next(), R("in", e, { name: e.v });
			case "kw":
				if (e.v === "true" || e.v === "false") return this.next(), R("bool", e, { v: e.v === "true" });
				if (e.v === "nothing") return this.next(), R("nothing", e, {});
				if (e.v === "pulse") return this.next(), R("pulse", e, {});
				break;
			case "name":
				if (this.next(), this.toks[this.pos].t === "op" && this.toks[this.pos].v === "(") {
					this.next(), this.paren++;
					let t = [];
					if (!this.isOp(")")) for (; t.push(this.expr()), this.eat("op", ","););
					return this.expect("op", ")", "«)»"), this.paren--, R("call", e, {
						name: e.v,
						args: t
					});
				}
				return R("name", e, { name: e.v });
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
					return this.expect("op", "]", "«]»"), this.paren--, R("list", e, { items: t });
				}
				if (e.v === "{") {
					this.next(), this.paren++;
					let t = [];
					for (; !this.isOp("}");) {
						let e = this.next(), n;
						if (e.t === "name" || e.t === "kw" || e.t === "str" && !e.parts ? n = e.v : e.t === "num" ? n = String(e.v) : this.fail(e, "expected", {
							what: I(this.lang, "aName"),
							tok: Ni(this.lang, e)
						}), this.expect("op", ":", "«:»"), t.push([n, this.expr()]), !this.eat("op", ",")) break;
					}
					return this.expect("op", "}", "«}»"), this.paren--, R("obj", e, { entries: t });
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
			what: I(this.lang, "aValue"),
			tok: Ni(this.lang, e)
		});
	}
	sub(t) {
		let n = Ei(this.src, {
			from: t.from,
			to: t.to,
			line: t.line,
			col: t.col
		});
		for (let e of n.errors) this.errors.push(vi(this.lang, e.line, e.col, e.key, e.vars));
		let r = new e(n, this.src, this.lang);
		r.paren = 1, r.depth = this.depth;
		let i = r.expr();
		return r.is("eof") || r.fail(r.peek(), "unexpected", { tok: Ni(this.lang, r.peek()) }), this.errors.push(...r.errors), i;
	}
}, Li = /* @__PURE__ */ new Map();
function z(e, t, n, r, i, a, o) {
	Li.set(e, {
		name: e,
		args: t,
		min: n,
		max: r,
		it: i,
		en: a,
		fn: o
	});
}
var B = (e, t, n, r, i) => ((i === "number" ? typeof r == "number" : i === "text" ? typeof r == "string" : i === "list" ? Array.isArray(r) : i !== "object" || Hi(r)) || e.fail(t, "need", {
	name: n,
	what: L(e.lang, i),
	type: L(e.lang, Ui(r))
}), r), Ri = (e, t, n, r) => (B(e, t, n, r, "number"), Number.isInteger(r) || e.fail(t, "needInt", { name: n }), r), zi = (e, t, n, r) => z(e, "x", 1, 1, t, n, ([t], n, i) => r(B(n, i, e, t, "number"))), Bi = (e, t, n, r) => {
	let i = r.length === 1 && Array.isArray(r[0]) ? r[0] : r;
	for (let r of i) B(e, t, n, r, "number");
	return i;
};
zi("abs", "Valore assoluto", "Absolute value", Math.abs), zi("floor", "Arrotonda per difetto", "Rounds down", Math.floor), zi("ceil", "Arrotonda per eccesso", "Rounds up", Math.ceil), zi("sqrt", "Radice quadrata", "Square root", Math.sqrt), zi("exp", "e elevato a x", "e to the power of x", Math.exp), zi("ln", "Logaritmo naturale", "Natural logarithm", Math.log), zi("log10", "Logaritmo in base 10", "Base-10 logarithm", Math.log10), zi("sin", "Seno (radianti)", "Sine (radians)", Math.sin), zi("cos", "Coseno (radianti)", "Cosine (radians)", Math.cos), zi("tan", "Tangente (radianti)", "Tangent (radians)", Math.tan), z("min", "a, b, … | list", 1, Infinity, "Il più piccolo", "The smallest", (e, t, n) => {
	let r = Bi(t, n, "min", e);
	return r.length ? Math.min(...r) : null;
}), z("max", "a, b, … | list", 1, Infinity, "Il più grande", "The largest", (e, t, n) => {
	let r = Bi(t, n, "max", e);
	return r.length ? Math.max(...r) : null;
}), z("round", "x, digits?", 1, 2, "Arrotonda (con digits cifre decimali)", "Rounds (to digits decimals)", ([e, t], n, r) => {
	if (B(n, r, "round", e, "number"), t == null) return Math.round(e);
	let i = 10 ** Math.max(0, Math.min(15, Ri(n, r, "round", t)));
	return Math.round(e * i) / i;
}), z("pow", "x, y", 2, 2, "x elevato a y", "x to the power of y", ([e, t], n, r) => B(n, r, "pow", e, "number") ** B(n, r, "pow", t, "number")), z("atan2", "y, x", 2, 2, "Angolo di (x, y) in radianti", "Angle of (x, y) in radians", ([e, t], n, r) => Math.atan2(B(n, r, "atan2", e, "number"), B(n, r, "atan2", t, "number"))), z("clamp", "x, low, high", 3, 3, "x tenuto tra low e high", "x kept between low and high", ([e, t, n], r, i) => Math.min(B(r, i, "clamp", n, "number"), Math.max(B(r, i, "clamp", t, "number"), B(r, i, "clamp", e, "number")))), z("fixed", "x, digits", 2, 2, "Il numero come testo con digits decimali", "The number as text with digits decimals", ([e, t], n, r) => B(n, r, "fixed", e, "number").toFixed(Math.max(0, Math.min(20, Ri(n, r, "fixed", t))))), z("pi", "", 0, 0, "Pi greco", "Pi", () => Math.PI), z("len", "x", 1, 1, "Lunghezza di un testo, una lista o un oggetto", "Length of a text, a list or an object", ([e], t, n) => typeof e == "string" || Array.isArray(e) ? e.length : Hi(e) ? Object.keys(e).length : e === null ? 0 : t.fail(n, "need", {
	name: "len",
	what: `${L(t.lang, "text")}, ${L(t.lang, "list")}, ${L(t.lang, "object")}`,
	type: L(t.lang, Ui(e))
})), z("upper", "text", 1, 1, "In maiuscolo", "In upper case", ([e], t, n) => B(t, n, "upper", e, "text").toUpperCase()), z("lower", "text", 1, 1, "In minuscolo", "In lower case", ([e], t, n) => B(t, n, "lower", e, "text").toLowerCase()), z("trim", "text", 1, 1, "Senza spazi all'inizio e alla fine", "Without spaces at both ends", ([e], t, n) => B(t, n, "trim", e, "text").trim()), z("split", "text, separator?", 1, 2, "Divide il testo in una lista", "Splits the text into a list", ([e, t], n, r) => {
	B(n, r, "split", e, "text");
	let i = t == null || t === "" ? Array.from(e) : e.split(B(n, r, "split", t, "text"));
	return n.list(i, r);
}), z("join", "list, separator?", 1, 2, "Unisce una lista in un testo", "Joins a list into a text", ([e, t], n, r) => n.text(B(n, r, "join", e, "list").map((e) => Ki(e)).join(t == null ? "" : B(n, r, "join", t, "text")), r)), z("contains", "text|list, x", 2, 2, "Se il testo o la lista contiene x", "Whether the text or the list contains x", ([e, t], n, r) => typeof e == "string" ? e.includes(Ki(t)) : Array.isArray(e) ? e.some((e) => Ji(e, t)) : n.fail(r, "need", {
	name: "contains",
	what: `${L(n.lang, "text")}, ${L(n.lang, "list")}`,
	type: L(n.lang, Ui(e))
})), z("startsWith", "text, start", 2, 2, "Se il testo comincia così", "Whether the text starts so", ([e, t], n, r) => B(n, r, "startsWith", e, "text").startsWith(Ki(t))), z("endsWith", "text, end", 2, 2, "Se il testo finisce così", "Whether the text ends so", ([e, t], n, r) => B(n, r, "endsWith", e, "text").endsWith(Ki(t))), z("replace", "text, what, with", 3, 3, "Sostituisce ogni what con with", "Replaces every what with with", ([e, t, n], r, i) => {
	B(r, i, "replace", e, "text");
	let a = Ki(t);
	return a === "" ? e : r.text(e.split(a).join(Ki(n)), i);
}), z("indexOf", "text|list, x", 2, 2, "Dove si trova x (-1 se non c'è)", "Where x is (-1 if absent)", ([e, t], n, r) => typeof e == "string" ? e.indexOf(Ki(t)) : Array.isArray(e) ? e.findIndex((e) => Ji(e, t)) : n.fail(r, "need", {
	name: "indexOf",
	what: `${L(n.lang, "text")}, ${L(n.lang, "list")}`,
	type: L(n.lang, Ui(e))
})), z("slice", "text|list, start, end?", 2, 3, "Una parte del testo o della lista (indici negativi dalla fine)", "Part of the text or list (negative indexes from the end)", ([e, t, n], r, i) => (Ri(r, i, "slice", t), n != null && Ri(r, i, "slice", n), typeof e == "string" || Array.isArray(e) ? e.slice(t, n ?? void 0) : r.fail(i, "need", {
	name: "slice",
	what: `${L(r.lang, "text")}, ${L(r.lang, "list")}`,
	type: L(r.lang, Ui(e))
}))), z("substr", "text, start, length?", 2, 3, "length caratteri da start", "length characters from start", ([e, t, n], r, i) => {
	B(r, i, "substr", e, "text"), Ri(r, i, "substr", t);
	let a = t < 0 ? Math.max(0, e.length + t) : t;
	return n == null ? e.slice(a) : e.slice(a, a + Math.max(0, Ri(r, i, "substr", n)));
}), z("pad", "text, width, char?", 2, 3, "Allunga il testo fino a width (a sinistra; width negativo: a destra)", "Pads the text to width (left; negative width: right)", ([e, t, n], r, i) => {
	let a = Ki(e);
	Ri(r, i, "pad", t), Math.abs(t) > F.text && r.fail(i, "textLimit", { max: F.text });
	let o = n == null || n === "" ? " " : Ki(n);
	return r.text(t >= 0 ? a.padStart(t, o) : a.padEnd(-t, o), i);
}), z("match", "text, regex", 2, 2, "Cerca l'espressione regolare: [tutto, gruppo1, …] o nothing", "Looks for the regular expression: [whole, group1, …] or nothing", ([e, t], n, r) => {
	B(n, r, "match", e, "text");
	let i = n.regex(B(n, r, "match", t, "text"), r);
	e.length > F.regexText && n.fail(r, "textLimit", { max: F.regexText }), i.lastIndex = 0;
	let a = i.exec(e);
	return a ? a.map((e) => e === void 0 ? null : e) : null;
}), z("push", "list, x, …", 2, Infinity, "Aggiunge in fondo alla lista (la cambia) e la dà", "Appends to the list (changes it) and gives it back", ([e, ...t], n, r) => {
	B(n, r, "push", e, "list");
	for (let i of t) n.noCycle(e, i, r);
	return e.length + t.length > F.list && n.fail(r, "listLimit", { max: F.list }), e.push(...t), n.note(8 * t.length, r), e;
}), z("pop", "list", 1, 1, "Toglie e dà l'ultimo elemento", "Removes and gives the last item", ([e], t, n) => (B(t, n, "pop", e, "list"), e.length ? e.pop() : null)), z("insert", "list, index, x", 3, 3, "Inserisce x alla posizione index (la cambia)", "Inserts x at index (changes it)", ([e, t, n], r, i) => {
	B(r, i, "insert", e, "list"), Ri(r, i, "insert", t);
	let a = t < 0 ? e.length + t : t;
	return (a < 0 || a > e.length) && r.fail(i, "outOfRange", {
		i: t,
		len: e.length
	}), r.noCycle(e, n, i), e.length + 1 > F.list && r.fail(i, "listLimit", { max: F.list }), e.splice(a, 0, n), e;
}), z("remove", "list, index", 2, 2, "Toglie e dà l'elemento in index", "Removes and gives the item at index", ([e, t], n, r) => {
	B(n, r, "remove", e, "list"), Ri(n, r, "remove", t);
	let i = t < 0 ? e.length + t : t;
	return i >= 0 && i < e.length ? e.splice(i, 1)[0] : null;
}), z("sort", "list", 1, 1, "Una copia ordinata (numeri o testi)", "A sorted copy (numbers or texts)", ([e], t, n) => {
	B(t, n, "sort", e, "list");
	let r = new Set(e.map((e) => typeof e));
	return (r.size > 1 || r.size === 1 && !r.has("number") && !r.has("string")) && t.fail(n, "cmp", {
		a: L(t.lang, Ui(e[0])),
		b: L(t.lang, Ui(e.find((t) => typeof t != typeof e[0]) ?? e[0])),
		op: "<"
	}), [...e].sort((e, t) => e < t ? -1 : +(e > t));
}), z("reverse", "list|text", 1, 1, "Una copia al contrario", "A reversed copy", ([e], t, n) => typeof e == "string" ? Array.from(e).reverse().join("") : [...B(t, n, "reverse", e, "list")].reverse()), z("sum", "list", 1, 1, "Somma dei numeri della lista", "Sum of the list's numbers", ([e], t, n) => Bi(t, n, "sum", [B(t, n, "sum", e, "list")]).reduce((e, t) => e + t, 0)), z("avg", "list", 1, 1, "Media dei numeri della lista (nothing se vuota)", "Mean of the list's numbers (nothing if empty)", ([e], t, n) => {
	let r = Bi(t, n, "avg", [B(t, n, "avg", e, "list")]);
	return r.length ? r.reduce((e, t) => e + t, 0) / r.length : null;
}), z("keys", "object", 1, 1, "I nomi dei campi", "The names of the fields", ([e], t, n) => t.list(Object.keys(B(t, n, "keys", e, "object")), n)), z("values", "object", 1, 1, "I valori dei campi", "The values of the fields", ([e], t, n) => t.list(Object.keys(B(t, n, "values", e, "object")).map((t) => e[t]), n)), z("has", "object|list, x", 2, 2, "Se l'oggetto ha il campo x, o la lista l'elemento x", "Whether the object has field x, or the list item x", ([e, t], n, r) => Hi(e) ? Object.prototype.hasOwnProperty.call(e, Ki(t)) : Array.isArray(e) ? e.some((e) => Ji(e, t)) : n.fail(r, "need", {
	name: "has",
	what: `${L(n.lang, "object")}, ${L(n.lang, "list")}`,
	type: L(n.lang, Ui(e))
})), z("range", "from, to, step?", 2, 3, "I numeri da from a to compresi", "The numbers from from to to, both included", ([e, t, n], r, i) => {
	B(r, i, "range", e, "number"), B(r, i, "range", t, "number");
	let a = n == null ? t >= e ? 1 : -1 : B(r, i, "range", n, "number");
	a !== 0 && Number.isFinite(a) || r.fail(i, "stepZero");
	let o = Math.floor((t - e) / a) + 1;
	o > F.list && r.fail(i, "listLimit", { max: F.list });
	let s = [];
	for (let t = 0; t < o; t++) s.push(e + t * a);
	return r.list(s, i);
}), z("map", "list, function", 2, 2, "La lista con la funzione applicata a ogni elemento", "The list with the function applied to each item", ([e, t], n, r) => n.list(B(n, r, "map", e, "list").map((e) => n.callRef(t, e, r)), r)), z("filter", "list, function", 2, 2, "Gli elementi per cui la funzione dà vero", "The items for which the function gives true", ([e, t], n, r) => B(n, r, "filter", e, "list").filter((e) => Gi(n.callRef(t, e, r)))), z("number", "x", 1, 1, "Il numero scritto nel testo (nothing se non lo è)", "The number written in the text (nothing if not one)", ([e]) => {
	if (typeof e == "number") return e;
	if (typeof e == "boolean") return +!!e;
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e.trim());
		return Number.isNaN(t) ? null : t;
	}
	return null;
}), z("text", "x", 1, 1, "Il valore come testo", "The value as text", ([e], t, n) => t.text(Ki(e), n)), z("bool", "x", 1, 1, "Vero o falso (0, \"\", nothing e false sono falsi)", "True or false (0, \"\", nothing and false are false)", ([e]) => Gi(e)), z("type", "x", 1, 1, "Il tipo: number, text, bool, list, object o nothing", "The type: number, text, bool, list, object or nothing", ([e]) => Ui(e)), z("json", "x", 1, 1, "Il valore in JSON", "The value as JSON", ([e], t, n) => t.text(JSON.stringify(e) ?? "null", n)), z("parseJson", "text", 1, 1, "Il valore scritto in JSON (nothing se non è valido)", "The value written as JSON (nothing if invalid)", ([e], t, n) => {
	B(t, n, "parseJson", e, "text");
	try {
		return qi(JSON.parse(e));
	} catch {
		return null;
	}
}), z("hex", "bytes|number|text", 1, 1, "In esadecimale: una lista di byte, un numero o un testo (UTF-8)", "As hex: a list of bytes, a number or a text (UTF-8)", ([e], t, n) => {
	if (typeof e == "number") return Math.trunc(e).toString(16);
	let r = typeof e == "string" ? Array.from(new TextEncoder().encode(e)) : B(t, n, "hex", e, "list");
	return t.text(r.map((e) => ((!Number.isInteger(e) || e < 0 || e > 255) && t.fail(n, "needInt", { name: "hex" }), e.toString(16).padStart(2, "0"))).join(""), n);
}), z("bytes", "text, from?", 1, 2, "I byte del testo (UTF-8), o di un testo esadecimale con from = \"hex\"", "The bytes of the text (UTF-8), or of a hex text with from = \"hex\"", ([e, t], n, r) => {
	if (B(n, r, "bytes", e, "text"), t === "hex") {
		let t = e.replace(/[\s:]/g, "");
		(t.length % 2 || /[^0-9a-fA-F]/.test(t)) && n.fail(r, "badHex");
		let i = [];
		for (let e = 0; e < t.length; e += 2) i.push(parseInt(t.slice(e, e + 2), 16));
		return n.list(i, r);
	}
	return n.list(Array.from(new TextEncoder().encode(e)), r);
}), z("fromBytes", "bytes", 1, 1, "Il testo (UTF-8) di una lista di byte", "The text (UTF-8) of a list of bytes", ([e], t, n) => {
	B(t, n, "fromBytes", e, "list");
	for (let r of e) (!Number.isInteger(r) || r < 0 || r > 255) && t.fail(n, "needInt", { name: "fromBytes" });
	return t.text(new TextDecoder().decode(new Uint8Array(e)), n);
}), z("now", "", 0, 0, "Adesso, in millisecondi (nei test il tempo del test)", "Now, in milliseconds (in tests the test's time)", (e, t) => t.host.now()), z("random", "from?, to?", 0, 2, "Un numero a caso da 0 a 1, o da from a to (nei test dal seme)", "A random number from 0 to 1, or from from to to (in tests from the seed)", ([e, t], n, r) => {
	let i = n.host.random();
	if (e === void 0) return i;
	let a = t === void 0 ? 0 : B(n, r, "random", e, "number");
	return a + i * (B(n, r, "random", t === void 0 ? e : t, "number") - a);
}), z("isNothing", "x", 1, 1, "Se x è nothing", "Whether x is nothing", ([e]) => e == null);
var Vi = Object.freeze([...Li.values()].map(({ name: e, args: t, it: n, en: r }) => Object.freeze({
	name: e,
	args: t,
	it: n,
	en: r
})));
function Hi(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function Ui(e) {
	return e == null ? "nothing" : typeof e == "number" ? "number" : typeof e == "string" ? "text" : typeof e == "boolean" ? "bool" : Array.isArray(e) ? "list" : e && e.fnRef ? "function" : "object";
}
function Wi(e, t, n) {
	t === "__proto__" ? Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n;
}
function Gi(e) {
	return !(e === !1 || e == null || e === 0 || e === "" || Number.isNaN(e));
}
function Ki(e) {
	return e == null ? "" : typeof e == "string" ? e : typeof e == "number" ? Object.is(e, -0) ? "0" : String(e) : typeof e == "boolean" ? e ? "true" : "false" : JSON.stringify(e) ?? "";
}
function qi(e, t = 0) {
	if (e == null) return null;
	let n = typeof e;
	if (n === "number" || n === "string" || n === "boolean") return e;
	if (n !== "object") return null;
	if (t > F.valueDepth) throw new gi("valueDepth", { code: "valueDepth" });
	if (Array.isArray(e)) return e.map((e) => qi(e, t + 1));
	if (!Hi(e)) return null;
	let r = {};
	for (let n of Object.keys(e)) Wi(r, n, qi(e[n], t + 1));
	return r;
}
function Ji(e, t, n = 0) {
	if (e === t) return !0;
	if (e === void 0 && (e = null), t === void 0 && (t = null), e === null || t === null) return e === t;
	if (typeof e == "number" && typeof t == "number") return Number.isNaN(e) && Number.isNaN(t);
	if (typeof e != "object" || typeof t != "object" || n > F.valueDepth || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e)) return e.length === t.length && e.every((e, r) => Ji(e, t[r], n + 1));
	let r = Object.keys(e), i = Object.keys(t);
	return r.length === i.length && r.every((r) => Object.prototype.hasOwnProperty.call(t, r) && Ji(e[r], t[r], n + 1));
}
var Yi = class {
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
function Xi(e, t) {
	if (Math.abs(e.length - t.length) > 2) return 3;
	let n = Array.from({ length: e.length + 1 }, (e, n) => [n, ...Array(t.length).fill(0)]);
	for (let e = 1; e <= t.length; e++) n[0][e] = e;
	for (let r = 1; r <= e.length; r++) for (let i = 1; i <= t.length; i++) n[r][i] = Math.min(n[r - 1][i] + 1, n[r][i - 1] + 1, n[r - 1][i - 1] + (e[r - 1] === t[i - 1] ? 0 : 1)), r > 1 && i > 1 && e[r - 1] === t[i - 2] && e[r - 2] === t[i - 1] && (n[r][i] = Math.min(n[r][i], n[r - 2][i - 2] + 1));
	return n[e.length][t.length];
}
function Zi(e, t) {
	let n = null, r = 3;
	for (let i of new Set(t)) {
		if (i === e) continue;
		let t = Xi(e, i);
		t < r && (r = t, n = i);
	}
	return r <= 2 ? n : null;
}
var Qi = class {
	constructor(e, t, n) {
		this.prog = e, this.lang = n, this.errors = [], this.inputs = new Map(t.inputs.map((e) => [e.name, e.type])), this.outputs = new Map(t.outputs.map((e) => [e.name, e.type])), this.params = new Set(t.params.map((e) => e.name)), this.fns = /* @__PURE__ */ new Map(), this.states = /* @__PURE__ */ new Set(), this.timerNames = /* @__PURE__ */ new Set();
	}
	err(e, t, n) {
		this.errors.push(vi(this.lang, e.line, e.col, t, n));
	}
	unknown(e, t, n, r) {
		let i = Zi(n, r), a = vi(this.lang, e.line, e.col, t, { name: n });
		i && (a.text += I(this.lang, "didYouMean", { s: i }), a.message = hi(this.lang, e.line) + a.text), this.errors.push(a);
	}
	run() {
		let e = this.prog;
		for (let t of e.fns) Li.has(t.name) ? this.err(t, "builtinName", { name: t.name }) : this.fns.has(t.name) ? this.err(t, "dup", { name: t.name }) : this.fns.set(t.name, t);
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
			what: I(this.lang, "aParam")
		}) : this.fns.has(t.name) && this.err(t, "shadow", {
			name: t.name,
			what: "fn"
		}), this.states.add(t.name);
		e.states.forEach((t, n) => {
			t.init && this.expr(t.init, new Yi(null, {
				loop: 0,
				kind: "state",
				later: e.states.slice(n).map((e) => e.name)
			}));
		});
		for (let t of e.fns) {
			let e = new Yi(null, {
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
			let r = new Yi(null, {
				loop: 0,
				kind: "handler"
			});
			t.kind === "input" && (this.inputs.has(t.name) || this.unknown(t, "unknownInput", t.name, [...this.inputs.keys()]), r.vars.add("value")), t.kind === "any" && (r.vars.add("port"), r.vars.add("value")), this.block(t.body, r, !1);
		}
		for (let t of e.timers) this.stmt(t, new Yi(null, {
			loop: 0,
			kind: "handler"
		}));
		return this.errors;
	}
	declare(e, t, n) {
		this.states.has(t) ? this.err(n, "shadow", {
			name: t,
			what: I(this.lang, "aState")
		}) : this.params.has(t) && this.err(n, "shadow", {
			name: t,
			what: I(this.lang, "aParam")
		}), e.vars.add(t);
	}
	block(e, t, n = !0) {
		let r = n ? new Yi(t) : t;
		for (let t of e.body) this.stmt(t, r);
	}
	stmt(e, t) {
		switch (e.k) {
			case "let":
				e.init && this.expr(e.init, t), t.vars.has(e.name) ? this.err(e, "dup", { name: e.name }) : this.declare(t, e.name, e);
				return;
			case "set": {
				let n = e.target;
				n.k === "name" ? t.has(n.name) || this.states.has(n.name) || (this.params.has(n.name) ? this.err(n, "assignParam", { name: n.name }) : this.fns.has(n.name) || Li.has(n.name) ? this.err(n, "assignFn", { name: n.name }) : this.unknown(n, "unknownName", n.name, [...t.all(), ...this.states])) : this.expr(n, t), this.expr(e.value, t);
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
				let n = new Yi(t, {
					...t.ctx,
					loop: t.ctx.loop + 1
				});
				this.declare(n, e.a, e), e.b && this.declare(n, e.b, e), this.block(e.body, n);
				return;
			}
			case "while":
				this.expr(e.cond, t), this.block(e.body, new Yi(t, {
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
				this.expr(e.ms, t), this.block(e.body, new Yi(t, {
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
				if (this.fns.has(e.name) || Li.has(e.name)) {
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
				let n = this.fns.get(e.name), r = n ? null : Li.get(e.name);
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
				} else this.unknown(e, "unknownFn", e.name, [...this.fns.keys(), ...Li.keys()]);
				e.args.forEach((r, i) => {
					(e.name === "map" || e.name === "filter") && !n && i === 1 ? r.k === "name" && !t.has(r.name) && !this.states.has(r.name) && !this.params.has(r.name) && (this.fns.has(r.name) && this.fns.get(r.name).params.length === 1 || Li.has(r.name) && Li.get(r.name).min <= 1 && Li.get(r.name).max >= 1) ? r.fnRef = !0 : this.err(r, "fnRefOnly") : this.expr(r, t);
				});
			}
		}
	}
};
function $i(e, t) {
	let n = e.split("\n").length;
	return e.length > F.sourceBytes || n > F.lines ? [vi(t, 1, 1, "tooBig", {
		kb: Math.round(F.sourceBytes / 1024),
		lines: F.lines
	})] : null;
}
function ea(e, { lang: t = "it" } = {}) {
	let n = String(e ?? ""), r = $i(n, t), i = Ei(n), { header: a, errors: o } = Ai(i, t);
	if (r) return {
		ok: !1,
		header: a,
		errors: r,
		program: null
	};
	let s = i.errors.map((e) => vi(t, e.line, e.col, e.key, e.vars));
	s.push(...o);
	let c = new Ii(i, n, t), l;
	try {
		l = c.program();
	} catch (e) {
		if (!(e instanceof _i)) throw e;
		c.record(e), l = {
			states: [],
			fns: [],
			handlers: [],
			timers: []
		};
	}
	s.push(...c.errors), c.errors.length || s.push(...new Qi(l, a, t).run()), s.sort((e, t) => e.line - t.line || e.col - t.col);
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
function ta(e) {
	let { tokens: t } = Ei(String(e ?? "")), n = Ai({
		tokens: t,
		notes: /* @__PURE__ */ new Map()
	}, "en").header, r = [], i = [], a = [], o = 0;
	for (let e = 0; e < t.length; e++) {
		let n = t[e];
		if (n.t === "op" && (n.v === "{" || n.v === "(" || n.v === "[") ? o++ : n.t === "op" && (n.v === "}" || n.v === ")" || n.v === "]") && (o = Math.max(0, o - 1)), n.t !== "kw") continue;
		let s = t[e + 1];
		if (n.v === "state" && s?.t === "name" && o === 0) r.push(s.v);
		else if (n.v === "fn" && s?.t === "name") {
			let n = [];
			if (t[e + 2]?.t === "op" && t[e + 2].v === "(") for (let r = e + 3; r < t.length && (t[r].t !== "op" || t[r].v !== ")") && t[r].t !== "nl" && t[r].t !== "eof"; r++) t[r].t === "name" && n.push(t[r].v);
			i.push({
				name: s.v,
				args: n
			}), a.push(...n);
		} else n.v === "let" && s?.t === "name" ? a.push(s.v) : n.v === "for" && s?.t === "name" && (a.push(s.v), t[e + 2]?.t === "op" && t[e + 2].v === "," && t[e + 3]?.t === "name" && a.push(t[e + 3].v));
	}
	let s = (e) => [...new Set(e)];
	return {
		inputs: n.inputs.map((e) => e.name),
		outputs: n.outputs.map((e) => e.name),
		params: n.params.map((e) => e.name),
		states: s(r),
		functions: i.filter((e, t) => i.findIndex((t) => t.name === e.name) === t),
		locals: s(a)
	};
}
function na(e) {
	if (e == null) return "nothing";
	if (typeof e == "string") return `"${e.replace(/[\\"{}]/g, (e) => `\\${e}`).replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/\r/g, "\\r")}"`;
	if (typeof e == "number") return Number.isFinite(e) ? String(e) : "0";
	if (typeof e == "boolean") return String(e);
	if (Array.isArray(e)) return `[${e.map(na).join(", ")}]`;
	if (Hi(e)) {
		let t = Object.keys(e);
		return t.length ? `{ ${t.map((t) => `${fi.test(t) && !ui.has(t) ? t : na(t)}: ${na(e[t])}`).join(", ")} }` : "{}";
	}
	return "nothing";
}
function ra(e) {
	return e == null ? "nil" : typeof e == "number" ? Number.isFinite(e) ? String(e) : "0" : JSON.stringify(e);
}
var ia = {
	it: {
		ports: "Porte e impostazioni",
		handlers: "Cosa fare quando arriva un valore",
		skipped: "porta «{name}» saltata: nome non valido"
	},
	en: {
		ports: "Ports and settings",
		handlers: "What to do when a value arrives",
		skipped: "port «{name}» skipped: invalid name"
	}
};
function aa({ inputs: e = [], outputs: t = [], params: n = [], title: r = "" } = {}, { lang: i = "it", kind: a = "ls" } = {}) {
	let o = ia[i === "it" ? "it" : "en"], s = a === "lua", c = s ? "--" : "#", l = [], u = (e) => fi.test(String(e ?? "")) && !(s ? di : ui).has(e) && e !== "error", d = (e) => `${c} ${o.skipped.replace("{name}", e)}`;
	r && l.push(`${c} ${String(r).replace(/\n/g, " ")}`), l.push(`${c} ${o.ports}`);
	let f = Math.max(4, ...[...e, ...t].map((e) => String(e.name ?? "").length)), p = (e, t) => {
		if (!u(t.name) || e === "output" && t.name === "error") return d(t.name);
		let n = si.includes(t.type) ? t.type : "any";
		return (s ? `-- @${e} ${t.name.padEnd(f)} ${n}` : `${e.padEnd(6)} ${t.name.padEnd(f)} ${n}`) + (t.label && t.label !== t.name ? `${" ".repeat(Math.max(1, 8 - n.length))}${c} ${String(t.label).replace(/\n/g, " ")}` : "");
	};
	for (let t of e) l.push(p("input", t));
	for (let e of t) l.push(p("output", e));
	for (let e of n) {
		if (!u(e.name)) {
			l.push(d(e.name));
			continue;
		}
		let t = ci.has(e.type) ? e.type : "any", n = e.value === void 0 ? Oi[t] : e.value, r = e.label && e.label !== e.name ? `  ${c} ${String(e.label).replace(/\n/g, " ")}` : "";
		l.push(s ? `-- @param ${e.name} ${t} = ${ra(n)}${r}` : `param  ${e.name} ${t} = ${na(n)}${r}`);
	}
	let m = e.filter((e) => u(e.name));
	if (m.length) {
		l.push("", `${c} ${o.handlers}`);
		for (let e of m) s ? l.push(`function on.${e.name}(value)`, "end", "") : l.push(`on in.${e.name} {`, "}", "");
		l.pop();
	}
	return `${l.join("\n")}\n`;
}
var oa = /* @__PURE__ */ new Set([
	"(",
	")",
	"[",
	"]",
	"{",
	"}",
	",",
	";",
	"."
]);
function sa(e, { lang: t = "ls" } = {}) {
	let n = String(e ?? "");
	if (t === "lua") return la(n);
	let { tokens: r } = Ei(n, { comments: !0 }), i = [];
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		switch (t.t) {
			case "nl":
			case "eof": continue;
			case "comment":
				i.push({
					from: t.from,
					to: t.to,
					kind: "comment"
				});
				break;
			case "str":
				i.push({
					from: t.from,
					to: t.to,
					kind: "string"
				});
				break;
			case "num":
				i.push({
					from: t.from,
					to: t.to,
					kind: "number"
				});
				break;
			case "kw":
				i.push({
					from: t.from,
					to: t.to,
					kind: "keyword"
				});
				break;
			case "port":
				i.push({
					from: t.from,
					to: t.to,
					kind: "port"
				});
				break;
			case "name": {
				let n = r[e + 1], a = n && n.t === "op" && n.v === "(", o = r[e - 1], s = o && o.t === "kw" && o.v === "fn";
				i.push({
					from: t.from,
					to: t.to,
					kind: a ? Li.has(t.v) && !s ? "builtin" : "function" : "name"
				});
				break;
			}
			case "op": i.push({
				from: t.from,
				to: t.to,
				kind: oa.has(t.v) ? "punct" : "operator"
			});
		}
	}
	return i;
}
var ca = /* @__PURE__ */ new Set(/* @__PURE__ */ "input.output.on.every.after.cancel.log.fail.now.random.param.json.PULSE.print.pairs.ipairs.tostring.tonumber.type.select.error.pcall.assert.next.setmetatable.getmetatable.rawget.rawset.rawequal.rawlen.unpack.math.string.table.utf8".split("."));
function la(e) {
	let t = [], n = 0, r = e.length, i = (t, n) => {
		let i = `]${"=".repeat(n)}]`, a = e.indexOf(i, t);
		return a < 0 ? r : a + i.length;
	}, a = (t) => {
		let n = /^\[(=*)\[/.exec(e.slice(t, t + 260));
		return n ? n[1].length : -1;
	};
	for (; n < r;) {
		let o = e[n], s = n;
		if (o === "\n" || o === " " || o === "	" || o === "\r") {
			n++;
			continue;
		}
		if (o === "-" && e[n + 1] === "-") {
			let o = e[n + 2] === "[" ? a(n + 2) : -1;
			if (o >= 0) n = i(n + 4 + o, o);
			else for (; n < r && e[n] !== "\n";) n++;
			t.push({
				from: s,
				to: n,
				kind: "comment"
			});
			continue;
		}
		if (o === "\"" || o === "'") {
			for (n++; n < r && e[n] !== o && e[n] !== "\n";) e[n] === "\\" && n++, n++;
			e[n] === o && n++, t.push({
				from: s,
				to: n,
				kind: "string"
			});
			continue;
		}
		if (o === "[") {
			let e = a(n);
			if (e >= 0) {
				n = i(n + 2 + e, e), t.push({
					from: s,
					to: n,
					kind: "string"
				});
				continue;
			}
		}
		if (xi(o) || o === "." && xi(e[n + 1] ?? "")) {
			if (o === "0" && (e[n + 1] === "x" || e[n + 1] === "X")) for (n += 2; n < r && /[0-9a-fA-F.pP]/.test(e[n]);) n++;
			else {
				for (; n < r && /[0-9.]/.test(e[n]);) n++;
				if (e[n] === "e" || e[n] === "E") for (n++, (e[n] === "+" || e[n] === "-") && n++; n < r && xi(e[n]);) n++;
			}
			t.push({
				from: s,
				to: n,
				kind: "number"
			});
			continue;
		}
		if (Ci(o)) {
			for (; n < r && wi(e[n]);) n++;
			let i = e.slice(s, n), a = t[t.length - 1], o = a && a.kind === "punct" && e[a.from] === "." && a.to === s, c = o ? t[t.length - 2] : null;
			if (o && c && [
				"input",
				"output",
				"on"
			].includes(e.slice(c.from, c.to))) {
				t.splice(t.length - 2, 2, {
					from: c.from,
					to: n,
					kind: "port"
				});
				continue;
			}
			let l = n;
			for (; e[l] === " " || e[l] === "	";) l++;
			let u = e[l] === "(" || e[l] === "\"" || e[l] === "{", d = di.has(i) ? "keyword" : o ? u ? "function" : "name" : ca.has(i) ? "builtin" : u ? "function" : "name";
			t.push({
				from: s,
				to: n,
				kind: d
			});
			continue;
		}
		let c = e.slice(n, n + 3), l = e.slice(n, n + 2);
		c === "..." ? (n += 3, t.push({
			from: s,
			to: n,
			kind: "operator"
		})) : [
			"==",
			"~=",
			"<=",
			">=",
			"//",
			"..",
			"::",
			"<<",
			">>"
		].includes(l) ? (n += 2, t.push({
			from: s,
			to: n,
			kind: "operator"
		})) : (n++, t.push({
			from: s,
			to: n,
			kind: "()[]{},;.:".includes(o) ? "punct" : "operator"
		}));
	}
	return t;
}
// app/scriptBlocks.js
var ua = {
	"lang.script": "ls",
	"lang.lua": "lua"
}, da = (e) => Object.hasOwn(ua, e ?? ""), fa = (e) => ua[e] ?? null;
function pa(e, t) {
	return !!(e.blockDef(t?.type)?.testOnly || t?.config?.custom?.testOnly === !0);
}
function ma(e) {
	let t = fa(e?.type);
	return t ? Mi(String(e.config?.script ?? ""), { lang: t }) : {
		inputs: [],
		outputs: [],
		params: [],
		errors: []
	};
}
function ha(e, t, { limit: n = 32 } = {}) {
	e.config ??= {}, e.config.script = t;
	let r = Mi(t, { lang: fa(e.type) ?? "ls" }), i = new Set(r.params.map((e) => e.name)), a = e.config.params && typeof e.config.params == "object" ? e.config.params : {};
	if (e.config.params = Object.fromEntries(Object.entries(a).filter(([e]) => i.has(e))), e.replaces || r.errors.length) return r;
	e.added ??= {
		inputs: [],
		outputs: []
	};
	let o = /* @__PURE__ */ new Set(), s = () => {
		let e = 1;
		for (; o.has(`x${e}`);) e++;
		return o.add(`x${e}`), `x${e}`;
	}, c = {
		inputs: e.added.inputs ?? [],
		outputs: e.added.outputs ?? []
	};
	for (let e of ["inputs", "outputs"]) for (let t of c[e]) r[e].some((e) => e.name === t.name) && o.add(t.id);
	for (let t of ["inputs", "outputs"]) e.added[t] = r[t].slice(0, n).map((e) => ({
		id: c[t].find((t) => t.name === e.name)?.id ?? s(),
		name: e.name,
		type: e.type
	}));
	return r;
}
function ga(e, t) {
	let n = [];
	for (let r of ["inputs", "outputs"]) {
		let i = new Set((t?.[r] ?? []).map((e) => e.id));
		for (let t of e?.[r] ?? []) i.has(t.id) || n.push({
			side: r,
			id: t.id,
			name: t.name
		});
	}
	return n;
}
var _a = {
	number: "number",
	checkbox: "bool",
	bool: "bool",
	select: "text",
	text: "text",
	textarea: "text",
	color: "text",
	json: "any"
};
function va(e, t, n, r, i) {
	let a = (t) => e.label({ label: t.label }) || t.name, o = (e) => (n?.[e] ?? []).map((e) => ({
		name: e.name,
		type: e.type ?? "any",
		label: a(e)
	})), s = (n?.config ?? []).filter((e) => e?.key && _a[e.type] && e.type !== "password" && !e.secret && /^[A-Za-z_][A-Za-z0-9_]{0,39}$/.test(e.key)).map((n) => ({
		name: n.key,
		type: _a[n.type],
		value: t?.config?.[n.key] ?? n.default ?? null,
		label: e.label(n)
	})), c = e.label(n) || t?.type || "";
	return aa({
		inputs: o("inputs"),
		outputs: o("outputs"),
		params: s,
		title: c
	}, {
		lang: i,
		kind: r
	});
}
// app/testChanges.js
var ya = 4;
function ba(e, t, n) {
	return t && (t.label || t.config?.custom?.name || e.label(e.blockDef(t.type))) || n;
}
function xa(e, t) {
	let n = e?.config ?? {}, r = t?.config ?? {}, i = [.../* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])].filter((e) => JSON.stringify(n[e]) !== JSON.stringify(r[e])), a = (e) => {
		let t = JSON.stringify(e) ?? "—";
		return t.length > 30 ? `${t.slice(0, 29)}…` : t;
	}, o = i.slice(0, ya).map((e) => `${e}: ${a(n[e])} → ${a(r[e])}`);
	return i.length > ya && o.push(E("chg.more", { n: i.length - ya })), (e?.label ?? "") !== (t?.label ?? "") && o.push(E("chg.label", {
		before: e?.label || "—",
		after: t?.label || "—"
	})), JSON.stringify(e?.added ?? null) !== JSON.stringify(t?.added ?? null) && o.push(E("chg.ports")), o.join(" · ") || E("chg.other");
}
function Sa(e, t, n, r) {
	let i = (e) => (n?.blocks ?? []).find((t) => t.id === e) ?? (r?.blocks ?? []).find((t) => t.id === e) ?? null, a = ([t, n]) => `${ba(e, i(t), t)}.${n}`;
	switch (t.kind) {
		case "changed": return {
			what: E("chg.changed", { name: ba(e, i(t.block), t.block) }),
			detail: xa(t.before, t.after)
		};
		case "removed": return {
			what: E("chg.removed", { name: ba(e, i(t.block), t.block) }),
			detail: ""
		};
		case "added": return {
			what: E("chg.added", { name: ba(e, t.after, t.block) }),
			detail: E("chg.withLinks", { n: t.links.length })
		};
		case "linked": return {
			what: E("chg.linked"),
			detail: `${a(t.link.from)} → ${a(t.link.to)}`
		};
		case "unlinked": return {
			what: E("chg.unlinked"),
			detail: `${a(t.link.from)} → ${a(t.link.to)}`
		};
		case "groups": return {
			what: E("chg.groups"),
			detail: ""
		};
		default: return {
			what: t.kind,
			detail: ""
		};
	}
}
async function Ca(e, t) {
	let n = t.realDoc;
	if (!n) return;
	let r = (t) => pa(e, t), i = n.toJSON(), a = t.overlay, o = Qt(i, a, r);
	if (!o.length) return;
	let s = /* @__PURE__ */ new Map(), c = o.map((t) => {
		let { what: n, detail: r } = Sa(e, t, i, a), o = f("input", {
			type: "checkbox",
			"aria-label": n,
			disabled: !t.applicable
		});
		o.checked = t.applicable && !t.conflict, s.set(t.key, o);
		let c = t.applicable ? t.conflict ? f("span", {
			class: "ls-chg-tag warn",
			title: E("chg.conflictHint")
		}, E("chg.conflict")) : f("span", { class: "ls-chg-tag ok" }, E("chg.ok")) : f("span", { class: "ls-chg-tag ko" }, E(`chg.reason.${t.reason ?? "no"}`));
		return f("tr", { class: t.applicable ? "" : "off" }, f("td", {}, o), f("td", {}, f("b", {}, n), r ? f("div", { class: "ls-hint mono" }, r) : null), f("td", {}, c));
	}), l = f("input", {
		type: "checkbox",
		"aria-label": E("chg.all")
	}), u = () => [...s.values()].filter((e) => !e.disabled), d = () => {
		let e = u().filter((e) => e.checked).length;
		l.checked = e > 0 && e === u().length, l.indeterminate = e > 0 && e < u().length;
	};
	l.addEventListener("change", () => {
		for (let e of u()) e.checked = l.checked;
		d();
	});
	for (let e of s.values()) e.addEventListener("change", d);
	l.disabled = !u().length, d();
	let p = f("div", { class: "ls-chg" }, f("table", { class: "ls-chg-table" }, f("tr", {}, f("th", {}, l), f("th", {}, E("chg.change")), f("th", {}, E("chg.state"))), ...c), f("p", { class: "ls-hint" }, E("chg.hint"))), m = await y(e.win, {
		icon: "check",
		title: E("chg.title", { name: t.schema }),
		text: E("chg.text", { test: t.test.data.name }),
		width: 720,
		content: p,
		buttons: [
			"cancel",
			{
				value: "discard",
				label: E("chg.discard"),
				danger: !0
			},
			{
				value: "apply",
				label: E("chg.apply"),
				primary: !0
			}
		]
	});
	if (m !== "apply" && m !== "discard") return;
	let h = [...s].filter(([, e]) => e.checked && !e.disabled).map(([e]) => e);
	if (!h.length) return;
	if (m === "discard") {
		if (await y(e.win, {
			icon: "warning",
			title: E("chg.discardQ", { n: h.length }),
			text: E("chg.discardText"),
			buttons: ["cancel", {
				value: "ok",
				label: E("chg.discard"),
				danger: !0
			}]
		}) !== "ok") return;
		wa(t, en(i, a, h, r)), t.rebuild();
		return;
	}
	let { schema: g, overlay: _ } = $t(i, a, h, r);
	n.edit("applyTest", (e) => {
		e.blocks = g.blocks, e.links = g.links, g.groups?.length ? e.groups = g.groups : delete e.groups;
	}), wa(t, _), t.rebuild();
}
function wa(e, t) {
	e.test.edit("applyChanges", (n) => {
		n.schemas ??= {}, Zt(t) ? delete n.schemas[e.schema] : n.schemas[e.schema] = t;
	});
}
function Ta(e, t, n) {
	let r = [];
	for (let [i, a] of Object.entries(t?.schemas ?? {})) {
		let t = n?.schemas?.[i];
		if (t) for (let n of Qt(t, a, (t) => pa(e, t))) r.push({
			schema: i,
			kind: n.kind,
			conflict: n.conflict,
			...Sa(e, n, t, a)
		});
	}
	return r;
}
// app/tests.js
function Ea(e) {
	let t = (e.catalog?.packages ?? []).flatMap((e) => e.blocks).filter((e) => e.substitute);
	return [...t.filter((e) => e.testOnly), ...t.filter((e) => !e.testOnly)];
}
function Da(e) {
	let t = (e?.outputs ?? []).filter((e) => e.type !== "pulse"), n = (e?.inputs ?? []).filter((e) => !e.hidden);
	return t.some((e) => e.type === "number") && !n.some((e) => e.type !== "pulse") ? "test.sensor" : n.length ? "test.capture" : "test.stub";
}
function Oa(e, t) {
	return (t.blocks ?? []).map((t) => ({
		block: t,
		def: e.blockDef(t.type)
	})).filter((e) => e.def?.effects?.length && !e.def.testOnly);
}
var ka = class {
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
		this.#e = e, this.test = t, this.path = n, this.schema = r, this.model = i, this.banner = f("div", {
			class: "ls-ts-banner",
			role: "status"
		});
	}
	get testOnly() {
		return !0;
	}
	async init() {
		let e = this.#e.ws;
		if (this.model) {
			let e = this.test.data.models?.[this.schema];
			if (!e) throw Error(E("test.modelGone", { name: this.schema }));
			this.doc = Fe.parse({
				...e,
				format: "lilos-lsch/1",
				name: this.schema
			});
		} else {
			let t = e.project?.data.schemas[this.schema];
			if (!t) throw Error(E("test.schemaGone", { name: this.schema }));
			this.#t = await e.doc(t), this.doc = Fe.parse(this.#a());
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
		return this.model || !this.#t ? [] : Qt(this.#t.toJSON(), this.overlay, (e) => pa(this.#e, e));
	}
	blockClass(e) {
		let t = this.overlay;
		if (!t || this.model) return "";
		if (t.changed?.[e]) return "test-changed";
		let n = (t.blocks ?? []).find((t) => t.id === e);
		return n && !pa(this.#e, n) ? "test-added" : "";
	}
	get keep() {
		return this.overlay?.keep ?? [];
	}
	#a() {
		let { schema: e, problems: t } = qt(this.#t.toJSON(), this.overlay);
		return this.problems = t, {
			...e,
			view: this.doc?.data.view ?? e.view
		};
	}
	rebuild() {
		if (!this.model && this.#t) {
			this.#n = !0;
			try {
				this.doc.replace(Fe.parse(this.#a()).data);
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
			if (e && JSON.stringify(Aa(e)) !== JSON.stringify(Aa(this.doc.toJSON()))) {
				this.#n = !0;
				try {
					this.doc.replace(Fe.parse({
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
		let { overlay: e } = Jt(this.doc.toJSON(), this.#t.toJSON(), this.keep, this.overlay);
		JSON.stringify(ja(e)) === JSON.stringify(ja(this.overlay)) ? this.#c() : this.rebuild();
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
		let { overlay: t } = Jt(this.doc.toJSON(), this.#t.toJSON(), this.keep, this.overlay);
		this.#n = !0;
		try {
			this.test.edit("schema", (e) => {
				e.schemas ??= {}, Zt(t) ? delete e.schemas[this.schema] : e.schemas[this.schema] = t;
			}, { record: !1 });
		} finally {
			this.#n = !1;
		}
		this.#c();
	}
	#c(e = null) {
		let t = this.overlay, n = t ? Object.keys(t.replace ?? {}).length : 0, r = t ? (t.blocks ?? []).length : 0, i = (this.problems ?? []).filter((e) => e.code === "replacedGone").map((e) => e.block), a = this.changes(), o = a.filter((e) => e.conflict).length;
		this.banner.replaceChildren(...[
			m(this.model ? "function" : "check"),
			f("span", {}, this.model ? E("test.bannerModel", {
				name: this.schema,
				test: this.test.data.name
			}) : E("test.banner", {
				name: this.schema,
				test: this.test.data.name,
				n,
				added: r
			})),
			i.length ? f("span", { class: "warn" }, E("test.replacedGone", { list: i.join(", ") })) : null,
			e ? f("span", { class: "warn" }, e) : null,
			f("span", { class: "sp" }),
			a.length ? f("span", { class: "ls-ts-changes" }, E("test.changesCount", { n: a.length }), o ? f("span", { class: "warn" }, E("test.changesConflicts", { n: o })) : null) : null,
			a.length ? f("button", {
				type: "button",
				class: "ls-ts-link",
				onclick: () => Ca(this.#e, this)
			}, E("test.reviewChanges")) : null,
			f("button", {
				type: "button",
				class: "ls-ts-link",
				onclick: () => this.#e.openElement("tests", this.path)
			}, E("test.openTest"))
		].filter(Boolean)), this.banner.classList.toggle("alert", !!e), this.banner.classList.toggle("changes", a.length > 0);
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
			let a = n.blockDef(i.type), o = Ma(i);
			i.replaces = {
				type: i.type,
				v: i.v ?? 1,
				config: i.config ?? {}
			}, i.type = t.type, i.v = t.version ?? 1, i.config = Object.fromEntries((t.config ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default])), t.custom ? i.config = Ma(t.custom.config) : da(t.type) && ha(i, va(n, o, a, fa(t.type), T.lang));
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
			n.keep = n.keep?.includes(e) ? n.keep.filter((t) => t !== e) : [...n.keep ?? [], e], Zt(n) && delete t.schemas[this.schema];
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
}, Aa = (e) => {
	let { view: t, ...n } = e ?? {};
	return n;
}, ja = (e) => Zt(e) ? null : {
	replace: e.replace ?? {},
	blocks: e.blocks ?? [],
	links: e.links ?? [],
	keep: e.keep ?? [],
	changed: e.changed ?? {},
	removed: e.removed ?? {},
	unlinked: e.unlinked ?? [],
	groups: e.groups ?? null
}, Ma = (e) => JSON.parse(JSON.stringify(e));
async function Na(e, t = null, { template: n = "" } = {}) {
	let r = e.ws;
	if (!r?.project) return null;
	let i = e.current, a = i?.kind === "schema" && !i.view.test ? i : null, o = a ? r.nameOf("schemas", a.path) : null, s = a ? a.view.selection.blocks : [], c = [{
		value: "project",
		label: E("test.scope.project")
	}];
	o && c.push({
		value: "schema",
		label: E("test.scope.schema", { name: o })
	}), o && s.length && c.push({
		value: "part",
		label: E("test.scope.part", {
			n: s.length,
			name: o
		})
	});
	let l = new Set(r.tests().map((e) => e.name.toLowerCase())), u = E("test.defaultName");
	for (let e = 2; l.has(u.toLowerCase()); e++) u = `${E("test.defaultName")} ${e}`;
	await P.refresh();
	let d = [{
		value: "",
		label: E("tplt.startEmpty")
	}, ...Jr(["test"])], f = await y(e.win, {
		icon: "check",
		title: E("test.new"),
		text: E("test.newText"),
		width: 520,
		fields: [
			{
				name: "from",
				type: "select",
				label: E("tpl.startFrom"),
				value: d.some((e) => e.value === n) ? n : "",
				options: d
			},
			{
				name: "name",
				label: E("explorer.name"),
				value: u,
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: E("explorer.badName")
			},
			{
				name: "scope",
				type: "select",
				label: E("test.scope.label"),
				value: s.length ? "part" : o ? "schema" : "project",
				options: c
			},
			{
				name: "isolated",
				type: "checkbox",
				label: E("test.isolated"),
				value: !0,
				hint: E("test.isolatedHint")
			},
			{
				name: "auto",
				type: "checkbox",
				label: E("test.autoReplace"),
				value: !0,
				hint: E("test.autoReplaceHint")
			}
		],
		buttons: ["cancel", {
			value: "ok",
			label: E("common.create"),
			primary: !0
		}],
		validate: (e) => !l.has(String(e.name).trim().toLowerCase()) || E("ws.nameTaken", { name: String(e.name).trim() })
	});
	if (f?.button !== "ok") return null;
	let { scope: p, isolated: m, auto: h } = f.values, g = p === "part" ? {
		kind: "part",
		schema: o,
		blocks: [...s]
	} : p === "schema" ? {
		kind: "schemas",
		schemas: [o]
	} : { kind: "project" }, _ = p === "project" ? Object.keys(r.project.data.schemas) : [o], v = {};
	if (h) for (let t of _) {
		let n = await r.doc(r.project.data.schemas[t]), i = p === "part" ? new Set(s) : null;
		for (let { block: r, def: a } of Oa(e, n.toJSON())) {
			if (i && !i.has(r.id)) continue;
			let n = e.blockDef(Da(a));
			n && ((v[t] ??= {})[r.id] = {
				type: n.type,
				v: n.version ?? 1,
				config: Object.fromEntries((n.config ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default]))
			});
		}
	}
	let ee = null;
	if (f.values.from) {
		try {
			ee = await ni(e, f.values.from, {
				names: _,
				inPart: p === "part" ? new Set(s) : null,
				base: v
			});
		} catch (t) {
			return await y(e.win, {
				icon: "error",
				title: E("tpl.openFailed"),
				text: t.message
			}), null;
		}
		if (!ee) return null;
	}
	try {
		let n = await r.createTest(String(f.values.name).trim(), g, (e) => {
			e.isolated = !!m;
			for (let [t, n] of Object.entries(v)) e.schemas[t] = {
				replace: n,
				blocks: [],
				links: [],
				keep: []
			};
			for (let [t, n] of Object.entries(ee?.overlays ?? {})) {
				let r = e.schemas[t] ??= {
					replace: {},
					blocks: [],
					links: [],
					keep: []
				};
				for (let e of n.keep) delete r.replace[e];
				Object.assign(r.replace, n.replace), r.keep = n.keep;
			}
			ee?.fill(e);
		}, t);
		return e.explorer.render(), await e.openElement("tests", n), n;
	} catch (t) {
		return await y(e.win, {
			icon: "error",
			title: E("explorer.failed"),
			text: t.message
		}), null;
	}
}
// app/templateUi.js
var Pa = Object.freeze({
	blocks: ["fragment", "schema"],
	components: ["windowPart", "window"]
});
function Fa(e) {
	return {
		type: `tpl:${e.id}`,
		category: "templates",
		icon: "template",
		version: 1,
		label: {
			en: e.name,
			[T.lang]: e.name
		},
		...e.category && { subcategory: {
			id: `c-${e.category}`,
			label: {
				en: e.category,
				[T.lang]: e.category
			},
			order: 0
		} },
		template: e
	};
}
var Ia = (e) => ({
	name: E("tpl.pack"),
	version: E(`tpl.kind.${e.kind}`)
});
function La(e, t) {
	let n = P.list(e);
	return [{
		value: "",
		label: t
	}, ...n.map((e) => ({
		value: e.id,
		label: e.category ? `${e.category} › ${e.name}` : e.name
	}))];
}
async function Ra(e, t) {
	let n, r = [], i = "", a = null, o = null;
	try {
		if (t.kind === "fragment") {
			let i = t.editor.canvas.selectionFragment();
			if (!i?.blocks.length) return;
			({tpl: n} = xr(e, i, { schemaDoc: t.editor.doc }));
			let a = za(e, i.blocks);
			a && r.push(E("tpl.warn.secrets", { n: a }));
			let o = /* @__PURE__ */ new Set([...i.blocks.map((e) => e.id), ...i.groups.map((e) => e.id)]), s = t.editor.doc.data.links.filter((e) => o.has(e.from[0]) !== o.has(e.to[0])).length;
			s && r.push(E(s === 1 ? "tpl.warn.linkOne" : "tpl.warn.links", { n: s })), i.blocks.some((t) => e.blockDef(t.type)?.role === "component") && r.push(E("tpl.warn.objects"));
		} else if (t.kind === "schema") {
			let a = t.doc, o = a.extract(a.data.blocks.map((e) => e.id), a.groups.map((e) => e.id));
			({tpl: n} = xr(e, o, {
				kind: "schema",
				schemaDoc: a
			}));
			let s = za(e, o.blocks);
			s && r.push(E("tpl.warn.secrets", { n: s })), o.blocks.some((t) => e.blockDef(t.type)?.role === "component") && r.push(E("tpl.warn.objects")), i = t.name;
		} else if (t.kind === "window" || t.kind === "windowPart") {
			let a = t.kind === "window" ? t.doc.toJSON() : t.doc.extractNode(t.id);
			if (!a) return;
			let o = await Sr(e, a, { kind: t.kind });
			n = o.tpl, o.left.length && r.push(E("tpl.warn.resources", { list: o.left.join(", ") })), Ba(e, t.kind === "window" ? a.root : a) && r.push(E("tpl.warn.opens")), i = t.kind === "window" ? t.name : e.label(e.componentDef(a.type)) || a.id;
		} else if (un.includes(t.kind)) {
			let s = await $r(e, t);
			if (!s) return;
			({tpl: n, warnings: r, defaultName: i, content: a, finish: o} = s);
		} else if (t.kind === "project") {
			if (!e.ws?.project) return;
			let t = await Cr(e);
			n = t.tpl, t.removed && r.push(E("tpl.warn.secrets", { n: t.removed })), t.left.length && r.push(E("tpl.warn.resources", { list: t.left.join(", ") })), i = e.ws.name;
		} else return;
	} catch (t) {
		await y(e.win, {
			icon: "error",
			title: E("tpl.saveFailed"),
			text: t.message
		});
		return;
	}
	await P.refresh();
	let s = {
		name: i,
		description: "",
		category: un.includes(n.kind) ? E("tplt.category") : ""
	};
	for (;;) {
		let t = await y(e.win, {
			icon: "template",
			title: E("tpl.saveTitle"),
			text: Va(n),
			content: f("div", { class: "ls-tpl-save" }, n.preview ? f("img", {
				class: "ls-tpl-prev",
				src: n.preview,
				alt: ""
			}) : null, ...r.map((e) => f("p", { class: "ls-notice small" }, m("warning"), f("span", {}, e))), a),
			fields: [
				{
					name: "name",
					label: E("tpl.name"),
					value: s.name,
					required: !0,
					maxLength: 80
				},
				{
					name: "description",
					type: "textarea",
					label: E("tpl.description"),
					value: s.description,
					maxLength: 500,
					rows: 3
				},
				{
					name: "category",
					label: E("tpl.category"),
					value: s.category,
					maxLength: 60,
					placeholder: E("tpl.noCategory"),
					suggestions: P.categories(),
					pattern: /^[^/\\:*?"<>|]*$/,
					invalid: E("explorer.badName")
				}
			],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.save"),
				primary: !0
			}],
			width: a ? 600 : 440
		});
		if (t?.button !== "ok") return;
		s = t.values;
		let i = String(s.name).trim(), c = String(s.category ?? "").trim() || null, l = P.find(i, c);
		if (!(l && await y(e.win, {
			icon: "warning",
			title: E("tpl.replaceQ", { name: i }),
			text: E("tpl.replaceText"),
			buttons: ["cancel", {
				value: "replace",
				label: E("tpl.replace"),
				danger: !0
			}]
		}) !== "replace")) {
			try {
				let e = o ? o(n) : n;
				await P.save({
					...e,
					name: i,
					description: String(s.description ?? "")
				}, c, { replace: l?.id ?? null }), Nr([E("tpl.saved", { name: i })], "success");
			} catch (t) {
				await y(e.win, {
					icon: "error",
					title: E("tpl.saveFailed"),
					text: t.message
				});
			}
			return;
		}
	}
}
function za(e, t) {
	return t.filter((t) => dr(e, t).length).length;
}
function Ba(e, t) {
	let n = 0, r = (t) => {
		for (let r of e.componentDef(t.type)?.props ?? []) r.type === "action" && t.props?.[r.key]?.kind === "open" && n++;
		(t.children ?? []).forEach(r);
	};
	return r(t), n;
}
function Va(e) {
	let t = e.content ?? {}, n = [E(`tpl.kind.${e.kind}`)];
	if (e.kind === "fragment" || e.kind === "schema") n.push(E("tpl.sum.blocks", { n: t.blocks?.length ?? 0 })), t.groups?.length && n.push(E("tpl.sum.groups", { n: t.groups.length })), t.links?.length && n.push(E("tpl.sum.links", { n: t.links.length }));
	else if (e.kind === "window" || e.kind === "windowPart") {
		let r = 0, i = (e) => {
			r++, (e.children ?? []).forEach(i);
		};
		e.kind === "window" && t.root ? (t.root.children ?? []).forEach(i) : t.type && i(t), n.push(E("tpl.sum.components", { n: r }));
	} else e.kind === "project" ? n.push(E(`ptype.${Ct(t.project)}`), E("tpl.sum.schemas", { n: Object.keys(t.schemas ?? {}).length }), E("tpl.sum.windows", { n: Object.keys(t.windows ?? {}).length })) : un.includes(e.kind) && n.push(...ei(e));
	let r = Object.keys(e.resources ?? {}).length;
	return r && n.push(E("tpl.sum.files", { n: r })), n.join(" · ");
}
async function Ha(e, t) {
	if (await P.refresh(), P.isInside(t)) {
		Wa(e, t);
		return;
	}
	let n;
	try {
		n = await ar(t);
	} catch (t) {
		await y(e.win, {
			icon: "error",
			title: E("tpl.openFailed"),
			text: t.message
		});
		return;
	}
	if (await y(e.win, {
		icon: "template",
		title: E("tpl.addQ", { name: n.name }),
		text: `${Va(n)}${n.description ? `\n\n${n.description}` : ""}`,
		content: n.preview ? f("div", { class: "ls-tpl-save" }, f("img", {
			class: "ls-tpl-prev",
			src: n.preview,
			alt: ""
		})) : null,
		buttons: ["cancel", {
			value: "ok",
			label: E("tpl.add"),
			primary: !0
		}]
	}) === "ok") try {
		Wa(e, await P.import(t));
	} catch (t) {
		await y(e.win, {
			icon: "error",
			title: E("tpl.openFailed"),
			text: t.message
		});
	}
}
var Ua = null;
function Wa(e, t = null) {
	return Ua && Ua.win.el.isConnected ? (t && Ua.select(t), e.openWindow(Ua.win, "logicstudio-templates"), Ua) : (Ua = new Ga(e, t), e.openWindow(Ua.win, "logicstudio-templates"), Ua);
}
var Ga = class {
	win;
	#e;
	#t;
	#n;
	#r;
	#i = "all";
	#a = null;
	#o;
	constructor(e, t) {
		this.#e = e, this.#a = t, this.win = new a({
			title: E("tpl.manager"),
			subtitle: E("app.name"),
			icon: "template",
			width: 860,
			height: 480,
			minWidth: 560,
			minHeight: 320
		}), this.#t = f("div", {
			class: "ls-tm-side",
			role: "listbox",
			"aria-label": E("tpl.filters")
		}), this.#n = f("div", { class: "ls-tm-list" }), this.#r = f("div", { class: "ls-tm-det" });
		let n = f("div", { class: "ls-tm-top" }, o({
			label: E("tpl.import"),
			icon: m("download"),
			onClick: () => this.#g()
		}), o({
			label: E("tpl.showFolder"),
			icon: m("folderOpen"),
			onClick: () => de("files", { folder: P.folder(!0) })
		}), f("span", { class: "sp" }), o({
			label: E("menu.docs"),
			icon: m("help"),
			onClick: () => e.showDoc("ide/templates")
		}));
		this.win.body.append(f("div", { class: "ls ls-tm" }, n, f("div", { class: "ls-tm-main" }, this.#t, this.#n, this.#r)));
		let r = () => this.render();
		P.on("change", r), this.#o = () => P.off("change", r), this.win.on("destroy", () => {
			this.#o(), Ua === this && (Ua = null);
		}), this.win.el.addEventListener("keydown", (e) => {
			e.key === "Delete" && this.#a && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && (e.preventDefault(), this.#h(P.get(this.#a)));
		}), this.render(), P.refresh();
	}
	select(e) {
		this.#a = e, this.#i = "all", this.render();
	}
	render() {
		let e = P.items, t = (t) => e.filter((e) => e.kind === t).length, n = P.categories(), r = (e, t, n) => f("button", {
			type: "button",
			role: "option",
			class: this.#i === e ? "on" : "",
			"aria-selected": String(this.#i === e),
			onclick: () => {
				this.#i = e, this.render();
			}
		}, f("span", {}, t), f("small", {}, String(n)));
		this.#t.replaceChildren(...[
			r("all", E("tpl.all"), e.length),
			...Un.filter((e) => t(e)).map((e) => r(e, E(`tpl.kinds.${e}`), t(e))),
			n.length ? f("div", { class: "ls-tm-h" }, E("tpl.categories")) : null,
			...n.map((t) => r(`cat:${t}`, t, e.filter((e) => e.category === t).length))
		].filter(Boolean));
		let i = e.filter((e) => this.#i === "all" || e.kind === this.#i || this.#i === `cat:${e.category}`);
		i.some((e) => e.id === this.#a) || (this.#a = i[0]?.id ?? null), this.#n.replaceChildren(...i.length ? i.map((e) => this.#s(e)) : [f("p", { class: "ls-empty" }, e.length ? E("tpl.noneHere") : E("tpl.none"))]), this.#l(P.get(this.#a));
	}
	#s(e) {
		let t = f("button", {
			type: "button",
			class: `ls-tm-card${e.id === this.#a ? " on" : ""}${e.broken ? " broken" : ""}`,
			onclick: () => {
				this.#a = e.id, this.render();
			},
			ondblclick: () => this.#d(e)
		}, e.preview ? f("img", {
			class: "ls-tpl-prev",
			src: e.preview,
			alt: ""
		}) : f("span", { class: "ls-tpl-prev none" }, m("template")), f("b", {}, e.name), f("small", {}, e.broken ? E("tpl.broken") : [
			E(`tpl.kind.${e.kind}`),
			e.runs ? E(`ptype.${e.runs}`) : null,
			e.category
		].filter(Boolean).join(" · ")));
		return t.addEventListener("contextmenu", (t) => {
			t.preventDefault(), this.#a = e.id, this.render(), b(t.clientX, t.clientY, this.#c(e));
		}), t;
	}
	#c(e) {
		return [
			{
				label: E("tpl.use"),
				icon: "plus",
				disabled: e.broken || !this.#u(e),
				action: () => this.#d(e)
			},
			"-",
			{
				label: E("explorer.rename"),
				icon: "pencil",
				disabled: e.broken,
				action: () => this.#f(e)
			},
			{
				label: E("tpl.editDescription"),
				icon: "note",
				disabled: e.broken,
				action: () => this.#p(e)
			},
			{
				label: E("tpl.moveTo"),
				icon: "folder",
				action: () => this.#m(e)
			},
			{
				label: E("tpl.showFile"),
				icon: "folderOpen",
				action: () => de("files", { folder: d.get(e.id)?.parent })
			},
			"-",
			{
				label: E("explorer.remove"),
				icon: "trash",
				danger: !0,
				shortcut: "Canc",
				action: () => this.#h(e)
			}
		];
	}
	#l(e) {
		if (!e) {
			this.#r.replaceChildren(f("p", { class: "ls-empty" }, E("tpl.pick")));
			return;
		}
		let t = this.#e, n = (e) => {
			let n = (t.catalog?.packages ?? []).find((t) => t.name === e);
			return n && t.label(n) || e;
		}, r = Object.entries(e.uses ?? {}).map(([e, t]) => `${n(e)}${t ? ` ${t}` : ""}`).join(", "), i = (e, t) => [f("span", {}, e), f("span", {}, t)];
		this.#r.replaceChildren(...[
			e.preview ? f("img", {
				class: "ls-tpl-prev big",
				src: e.preview,
				alt: ""
			}) : null,
			f("h4", {}, e.name),
			e.description ? f("p", { class: "ls-hint" }, e.description) : null,
			f("div", { class: "ls-tm-kv" }, ...i(E("tpl.kindLabel"), e.broken ? E("tpl.broken") : E(`tpl.kind.${e.kind}`)), ...e.runs ? i(E("ptype.label"), E(`ptype.${e.runs}`)) : [], ...i(E("tpl.category"), e.category ?? E("tpl.noCategory")), ...r ? i(E("tpl.uses"), r) : [], ...e.saved ? i(E("tpl.savedAt"), T.date(e.saved, {
				dateStyle: "short",
				timeStyle: "short"
			})) : [], ...i(E("tpl.file"), d.tildePath?.(e.id) ?? d.path(e.id))),
			f("div", { class: "ls-tm-acts" }, o({
				label: E("tpl.use"),
				icon: m("plus"),
				primary: !0,
				disabled: e.broken || !this.#u(e),
				onClick: () => this.#d(e)
			}), o({
				label: E("explorer.rename"),
				icon: m("pencil"),
				disabled: e.broken,
				onClick: () => this.#f(e)
			}), o({
				label: E("tpl.editDescription"),
				icon: m("note"),
				disabled: e.broken,
				onClick: () => this.#p(e)
			}), o({
				label: E("tpl.moveTo"),
				icon: m("folder"),
				onClick: () => this.#m(e)
			}), o({
				label: E("explorer.remove"),
				icon: m("trash"),
				danger: !0,
				onClick: () => this.#h(e)
			})),
			!this.#u(e) && !e.broken ? f("p", { class: "ls-hint" }, E(`tpl.useHint.${e.kind}`)) : null
		].filter(Boolean));
	}
	#u(e) {
		let t = this.#e.current?.kind;
		return e.kind === "project" ? !0 : e.kind === "test" ? !!this.#e.ws?.project : e.kind === "testScenario" || e.kind === "testCases" ? t === "test" : e.kind === "fragment" || e.kind === "schema" ? t === "schema" : t === "window" && this.#e.current?.view?.mode === "design";
	}
	async #d(e) {
		if (!e || e.broken) return;
		let t = this.#e;
		if (e.kind === "project") {
			await t.newProject(e.id);
			return;
		}
		if (e.kind === "test") {
			t.ws?.project && await Na(t, null, { template: e.id });
			return;
		}
		if ((e.kind === "testScenario" || e.kind === "testCases") && t.current?.kind === "test") {
			await ii(t, t.current.view, e.id);
			return;
		}
		let n = t.current?.view;
		this.#u(e) && n?.insertTemplate && await n.insertTemplate(e);
	}
	async #f(e) {
		let t = await y(this.win, {
			icon: "pencil",
			title: E("explorer.rename"),
			fields: [{
				name: "name",
				label: E("tpl.name"),
				value: e.name,
				required: !0,
				maxLength: 80
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("explorer.rename"),
				primary: !0
			}],
			validate: (t) => {
				let n = P.find(String(t.name).trim(), e.category);
				return n && n.id !== e.id ? E("tpl.nameTaken") : !0;
			}
		});
		t?.button === "ok" && await this.#_(() => P.update(e.id, { name: String(t.values.name) }));
	}
	async #p(e) {
		let t = await y(this.win, {
			icon: "note",
			title: E("tpl.editDescription"),
			fields: [{
				name: "description",
				type: "textarea",
				label: E("tpl.description"),
				value: e.description ?? "",
				maxLength: 500,
				rows: 4
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.save"),
				primary: !0
			}]
		});
		t?.button === "ok" && await this.#_(() => P.update(e.id, { description: String(t.values.description ?? "") }));
	}
	async #m(e) {
		let t = await y(this.win, {
			icon: "folder",
			title: E("tpl.moveTo"),
			fields: [{
				name: "category",
				label: E("tpl.category"),
				value: e.category ?? "",
				maxLength: 60,
				placeholder: E("tpl.noCategory"),
				suggestions: P.categories(),
				pattern: /^[^/\\:*?"<>|]*$/,
				invalid: E("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.ok"),
				primary: !0
			}]
		});
		t?.button === "ok" && await this.#_(() => P.move(e.id, String(t.values.category ?? "").trim() || null));
	}
	async #h(e) {
		e && await y(this.win, {
			icon: "warning",
			title: E("tpl.removeQ", { name: e.name }),
			text: E("tpl.removeText"),
			buttons: ["cancel", {
				value: "ok",
				label: E("explorer.remove"),
				danger: !0
			}]
		}) === "ok" && await this.#_(() => P.remove(e.id));
	}
	async #g() {
		let e = await pe(this.#e.openWindow, {
			title: E("tpl.import"),
			exts: ["lstpl"]
		});
		e && await this.#_(async () => {
			this.#a = await P.import(e.id ?? e);
		});
	}
	async #_(e) {
		try {
			await e();
		} catch (e) {
			await y(this.win, {
				icon: "error",
				title: E("explorer.failed"),
				text: e.message
			});
		}
		this.render();
	}
}, Ka = class {
	el;
	#e;
	#t = /* @__PURE__ */ new Set();
	#n = null;
	constructor(e) {
		this.#e = e, this.el = f("div", {
			class: "ls-tree",
			role: "tree",
			"aria-label": E("left.project")
		}), this.el.addEventListener("contextmenu", (e) => e.preventDefault());
	}
	render() {
		let e = this.#e.ws;
		if (!e) {
			this.el.replaceChildren(f("p", { class: "ls-empty" }, E("explorer.none")));
			return;
		}
		let t = f("div", { class: "ls-tree-h" }, f("span", { class: "ls-fico" }, m("blocks")), f("b", {}, e.name), e.project ? f("button", {
			type: "button",
			class: "ls-icon-btn",
			title: E("tb.map"),
			onclick: () => this.#e.openMap()
		}, m("grid")) : null);
		if (!e.project) {
			let n = d.get(e.single);
			this.el.replaceChildren(t, this.#o(n, "schemas", 0));
			return;
		}
		let n = [t];
		for (let t of e.groups) {
			if (!t.folder && t.key !== "tests") continue;
			let e = t.folder ? this.#r(t.folder, t.key) : 0;
			n.push(f("div", {
				class: "ls-grp",
				role: "treeitem",
				tabIndex: 0,
				dataset: {
					id: t.folder,
					group: t.key
				},
				oncontextmenu: (e) => this.#l(e, {
					group: t.key,
					folder: t.folder,
					top: !0
				}),
				onkeydown: (e) => {
					if (e.key === "ContextMenu" || e.shiftKey && e.key === "F10") {
						let n = e.target.getBoundingClientRect();
						this.#l({
							clientX: n.left + 20,
							clientY: n.bottom,
							preventDefault() {}
						}, {
							group: t.key,
							folder: t.folder,
							top: !0
						});
					}
				}
			}, f("span", {}, E(`group.${t.key}`)), f("span", { class: "n" }, String(e)), f("button", {
				type: "button",
				class: "ls-icon-btn",
				title: E(`explorer.new.${t.key}`),
				onclick: () => this.create(t.key, t.folder)
			}, m("plus")))), t.folder && (this.#g(n.at(-1), t.folder, t.key), n.push(...this.#a(t.folder, t.key, 1)));
		}
		this.el.replaceChildren(...n);
	}
	#r(e, t) {
		let n = 0;
		for (let r of d.children(e)) n += r.type === "folder" ? this.#r(r.id, t) : (t === "tests" ? this.#e.ws.kindOf(r.name) === "tests" : this.#i(r, t)) ? 1 : 0;
		return n;
	}
	#i(e, t) {
		let n = this.#e.ws.kindOf(e.name);
		return t === "tests" ? !0 : t === "resources" ? !n : n === t;
	}
	#a(e, t, n) {
		let r = [], i = d.children(e).sort((e, t) => e.type === t.type ? e.name.localeCompare(t.name) : e.type === "folder" ? -1 : 1);
		for (let e of i) if (e.type === "folder") {
			let i = this.#t.has(e.id), a = f("div", {
				class: `ls-ti folder${this.#n === e.id ? " on" : ""}`,
				role: "treeitem",
				"aria-expanded": String(i),
				tabIndex: 0,
				draggable: !0,
				style: `padding-left:${8 + n * 14}px`,
				dataset: { id: e.id },
				onclick: () => {
					i ? this.#t.delete(e.id) : this.#t.add(e.id), this.#n = e.id, this.render();
				},
				oncontextmenu: (n) => this.#l(n, {
					group: t,
					folder: e.id,
					node: e
				}),
				onkeydown: (n) => this.#c(n, {
					group: t,
					folder: e.id,
					node: e
				})
			}, f("span", { class: "chev" }, i ? "▾" : "▸"), m(i ? "folderOpen" : "folder"), f("span", { class: "nm" }, e.name));
			this.#h(a, e), this.#g(a, e.id, t), r.push(a), i && r.push(...this.#a(e.id, t, n + 1));
		} else this.#i(e, t) && r.push(this.#o(e, t, n));
		return r;
	}
	#o(e, t, n) {
		let r = this.#e.ws, i = r.single ? e.name : r.relative(e.id), a = r.kindOf(e.name), o = t === "tests" ? a === "tests" || a === "reports" ? e.name.replace(/\.[^.]+$/, "") : e.name : r.project && t !== "resources" ? r.nameOf(t, i) ?? e.name : e.name, s = t === "windows" && r.project?.data.main === o, c = t === "windows" && r.project?.data.entrypoints?.[o], l = r.loaded(i), u = t === "schemas" ? "blocks" : t === "windows" ? "window" : a === "tests" ? "check" : a === "reports" ? "chart" : "file", d = f("div", {
			class: `ls-ti${this.#n === e.id ? " on" : ""}`,
			role: "treeitem",
			tabIndex: 0,
			draggable: !r.single,
			style: `padding-left:${8 + n * 14 + 12}px`,
			dataset: { id: e.id },
			title: i,
			onclick: () => {
				this.#n = e.id, this.#s(t, i, e), this.render();
			},
			oncontextmenu: (n) => this.#l(n, {
				group: t,
				node: e,
				path: i,
				name: o
			}),
			onkeydown: (n) => this.#c(n, {
				group: t,
				node: e,
				path: i,
				name: o
			})
		}, m(u), f("span", { class: "nm" }, o), l?.dirty ? f("span", {
			class: "dot",
			title: E("explorer.unsaved")
		}) : null, s ? f("span", {
			class: "star",
			title: E("explorer.main")
		}, "★") : null, c ? f("span", {
			class: "ep",
			title: E(`entry.${c.kind}`)
		}, m("link")) : null);
		return r.single || this.#h(d, e), d;
	}
	#s(e, t, n) {
		let r = this.#e.ws.kindOf(n.name);
		e === "tests" ? r === "tests" ? this.#e.openElement("tests", t) : r === "reports" ? this.#e.openReport(n.id) : r === "windows" ? this.#e.openElement("windows", t) : fe(n) : e === "resources" ? fe(n) : this.#e.openElement(e, t);
	}
	#c(e, t) {
		if (e.key === "Enter") e.preventDefault(), t.node.type === "folder" ? e.target.click() : this.#s(t.group, t.path, t.node);
		else if (e.key === "F2") e.preventDefault(), this.#p(t.node, t.name);
		else if (e.key === "Delete") e.preventDefault(), this.#m(t.node, t.name);
		else if (e.key === "ContextMenu" || e.shiftKey && e.key === "F10") {
			e.preventDefault();
			let n = e.target.getBoundingClientRect();
			this.#l({
				clientX: n.left + 24,
				clientY: n.bottom,
				preventDefault() {}
			}, t);
		} else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
			e.preventDefault();
			let t = [...this.el.querySelectorAll("[role=treeitem]")];
			t[t.indexOf(e.target) + (e.key === "ArrowDown" ? 1 : -1)]?.focus();
		}
	}
	#l(e, { group: t, folder: n = null, node: r = null, path: i = null, name: a = null, top: o = !1 }) {
		e.preventDefault();
		let s = this.#e.ws;
		if (!s?.project) return;
		let c = [], l = n ?? (r ? r.parent : null);
		(n || o) && (t !== "resources" && c.push({
			label: E(`explorer.new.${t}`),
			icon: {
				schemas: "blocks",
				windows: "window",
				tests: "check"
			}[t],
			action: () => this.create(t, l)
		}), t === "tests" && c.push({
			label: E("test.newWindow"),
			icon: "window",
			action: () => this.#u()
		}), l && c.push({
			label: E("explorer.newFolder"),
			icon: "folderPlus",
			action: () => this.#f(l)
		})), r?.type === "file" && (c.push({
			label: E("explorer.open"),
			icon: "open",
			action: () => this.#s(t, i, r)
		}), t === "tests" && s.kindOf(r.name) === "tests" && c.push({
			label: E("test.run"),
			icon: "play",
			shortcut: "Ctrl+F5",
			disabled: !!this.#e.runner.program,
			action: () => this.#e.runner.runTest(i)
		}), t === "windows" && s.project.data.main !== a && c.push({
			label: E("explorer.makeMain"),
			icon: "star",
			action: () => {
				s.project.setMain(a), s.save(s.project), this.render();
			}
		}), (t === "schemas" || t === "windows") && c.push({
			label: E("tpl.saveAs"),
			icon: "template",
			action: () => this.saveAsTemplate(t, i, a)
		}), t === "tests" && s.kindOf(r.name) === "tests" && c.push({
			label: E("tpl.saveAs"),
			icon: "template",
			action: () => this.saveAsTemplate(t, i, a)
		})), r && !o && (c.length && c.push("-"), c.push({
			label: E("explorer.rename"),
			icon: "pencil",
			shortcut: "F2",
			action: () => this.#p(r, a)
		}), c.push({
			label: E("explorer.remove"),
			icon: "trash",
			danger: !0,
			shortcut: "Canc",
			action: () => this.#m(r, a)
		})), c.length && c.push("-"), c.push({
			label: E("menu.docs"),
			icon: "help",
			action: () => this.#e.showDoc({
				schemas: "ide/schemas",
				windows: "ide/windows",
				tests: "ide/tests"
			}[t] ?? "ide/projects")
		}), b(e.clientX, e.clientY, c);
	}
	async #u() {
		let e = this.#e.ws, t = await y(this.#e.win, {
			icon: "window",
			title: E("test.newWindow"),
			text: E("test.newWindowText"),
			fields: [{
				name: "name",
				label: E("explorer.name"),
				value: "",
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: E("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.create"),
				primary: !0
			}],
			validate: (t) => !e.windowNames({ tests: !0 }).some((e) => e.toLowerCase() === String(t.name).trim().toLowerCase()) || E("ws.nameTaken", { name: String(t.name).trim() })
		});
		if (t?.button === "ok") try {
			let n = await e.createTestWindow(t.values.name);
			this.render(), await this.#e.openElement("windows", n);
		} catch (e) {
			y(this.#e.win, {
				icon: "error",
				title: E("explorer.failed"),
				text: e.message
			});
		}
	}
	async saveAsTemplate(e, t, n) {
		try {
			let r = await this.#e.ws.doc(t);
			await Ra(this.#e, e === "tests" ? {
				kind: "test",
				doc: r
			} : {
				kind: e === "schemas" ? "schema" : "window",
				doc: r,
				name: n
			});
		} catch (e) {
			y(this.#e.win, {
				icon: "error",
				title: E("explorer.failed"),
				text: e.message
			});
		}
	}
	async create(e, t = null) {
		if (e === "tests") {
			await Na(this.#e, t);
			return;
		}
		t ??= this.#e.ws?.groups.find((t) => t.key === e)?.folder ?? null;
		let n = this.#e.ws;
		await P.refresh();
		let r = La(e === "schemas" ? ["schema", "fragment"] : ["window"], E(e === "schemas" ? "tpl.startEmptySchema" : "tpl.startEmptyWindow")), i = [{
			name: "name",
			label: E("explorer.name"),
			value: "",
			required: !0,
			maxLength: 60,
			pattern: /^[^/\\:*?"<>|]+$/,
			invalid: E("explorer.badName")
		}];
		r.length > 1 && i.push({
			name: "from",
			type: "select",
			label: E("tpl.startFrom"),
			value: "",
			options: r
		});
		let a = await y(this.#e.win, {
			icon: e === "schemas" ? "blocks" : "window",
			title: E(`explorer.new.${e}`),
			fields: i,
			buttons: ["cancel", {
				value: "ok",
				label: E("common.create"),
				primary: !0
			}],
			validate: (t) => String(t.name).trim() in n.project.data[e] ? E("ws.nameTaken", { name: String(t.name).trim() }) : !0
		});
		if (a?.button === "ok") try {
			let r = await n.createElement(e, t, a.values.name);
			a.values.from && await this.#d(e, r, String(a.values.name).trim(), a.values.from), this.#t.add(t), this.render(), this.#e.openElement(e, r);
		} catch (e) {
			y(this.#e.win, {
				icon: "error",
				title: E("explorer.failed"),
				text: e.message
			});
		}
	}
	async #d(e, t, n, r) {
		let i = this.#e, a = i.ws, o = await P.read(r), s = await a.doc(t), c = [];
		if (e === "schemas") {
			for (let e of Object.values(a.project.data.windows)) await a.doc(e).catch(() => null);
			let e = Fr(o), t = i.limits?.maxBlocks ?? 200;
			if (e.blocks.length > t) throw Error(E("limit.blocks", { n: t }));
			c = Or(i, s, e, o.consoles), s.insert(e);
		} else {
			let e = ze.parse({
				...o.content ?? {},
				format: s.data.format
			}), t = i.limits?.maxComponents ?? 200;
			if (e.nodes().length > t + 1) throw Error(E("limit.components", { n: t }));
			c = await Ar(i, e.data.root, o, { windowName: n }), s.replace({
				...e.data,
				title: n
			});
		}
		s.history.clear(), await a.save(s), Nr(c);
	}
	async #f(e) {
		let t = await y(this.#e.win, {
			icon: "folderPlus",
			title: E("explorer.newFolder"),
			fields: [{
				name: "name",
				label: E("explorer.name"),
				value: E("ws.newFolder"),
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: E("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.create"),
				primary: !0
			}]
		});
		if (t?.button !== "ok") return;
		let n = this.#e.ws.createFolder(e, t.values.name);
		this.#t.add(e), this.#n = n, this.render();
	}
	async #p(e, t) {
		let n = await y(this.#e.win, {
			icon: "pencil",
			title: E("explorer.rename"),
			fields: [{
				name: "name",
				label: E("explorer.name"),
				value: t ?? e.name,
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: E("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("explorer.rename"),
				primary: !0
			}]
		});
		if (n?.button === "ok") try {
			await this.#e.ws.rename(e.id, n.values.name);
			for (let e of this.#e.tabs) e.doc && (e.path = this.#e.ws.relative(this.#e.ws.fileOf(e.doc)) ?? e.path);
			this.#e.renderTabs();
		} catch (e) {
			y(this.#e.win, {
				icon: "error",
				title: E("explorer.failed"),
				text: e.message
			});
		}
	}
	async #m(e, t) {
		if (await y(this.#e.win, {
			icon: "warning",
			title: E(e.type === "folder" ? "explorer.removeFolder" : "explorer.removeItem", { name: t ?? e.name }),
			text: E(e.type === "folder" ? "explorer.removeFolderText" : "explorer.removeItemText"),
			buttons: ["cancel", {
				value: "ok",
				label: E("explorer.remove"),
				danger: !0
			}]
		}) !== "ok") return;
		let n = this.#e.ws.relative(e.id);
		for (let e of [...this.#e.tabs]) e.path && (e.path === n || e.path.startsWith(`${n}/`)) && (e.view.destroy?.(), this.#e.tabs.splice(this.#e.tabs.indexOf(e), 1));
		await this.#e.ws.remove(e.id), this.#e.tabs.some((e) => e.key === this.#e.active) || this.#e.show("home"), this.#e.renderTabs();
	}
	#h(e, t) {
		e.addEventListener("dragstart", (e) => {
			e.dataTransfer.setData("application/x-logicstudio-node", t.id), e.dataTransfer.effectAllowed = "move";
		});
	}
	#g(e, t, n) {
		e.addEventListener("dragover", (t) => {
			t.dataTransfer.types.includes("application/x-logicstudio-node") && (t.preventDefault(), e.classList.add("drop"));
		}), e.addEventListener("dragleave", () => e.classList.remove("drop")), e.addEventListener("drop", async (r) => {
			e.classList.remove("drop");
			let i = r.dataTransfer.getData("application/x-logicstudio-node");
			if (!i || i === t) return;
			r.preventDefault();
			let a = d.get(i), o = this.#e.ws;
			if (!a || a.type === "file" && !this.#i(a, n) || d.isInside(t, i)) return;
			let s = o.groups.find((e) => e.key === n)?.folder;
			if (d.isInside(i, s)) try {
				await o.move(i, t), this.#t.add(t);
				for (let e of this.#e.tabs) e.doc && (e.path = o.relative(o.fileOf(e.doc)) ?? e.path);
				this.render();
			} catch (e) {
				y(this.#e.win, {
					icon: "error",
					title: E("explorer.failed"),
					text: e.message
				});
			}
		});
	}
}, qa = "lilos-lsblock/1", Ja = "lsblock", Ya = 524288, Xa = [
	"code",
	"blocks",
	"chip",
	"gauge",
	"wave",
	"transfer",
	"calculator",
	"logic",
	"function",
	"database",
	"bolt",
	"clock",
	"sync",
	"check"
], Za = /^#[0-9a-f]{6}$/i, Qa = (e) => !!e && typeof e == "object" && !Array.isArray(e), $a = (e) => JSON.parse(JSON.stringify(e)), eo = (e) => String(e).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "blocco";
function to(e) {
	let t = typeof e == "string" ? JSON.parse(e) : e;
	if (!Qa(t) || t.format !== qa || !da(t.type) || !Qa(t.config) || typeof t.config.script != "string") throw Error(E("custom.notBlock"));
	return {
		format: qa,
		id: eo(t.id ?? t.name),
		name: String(t.name ?? "").trim().slice(0, 60) || E("custom.unnamed"),
		description: typeof t.description == "string" ? t.description.slice(0, 500) : "",
		version: Number.isInteger(t.version) && t.version > 0 ? t.version : 1,
		type: t.type,
		icon: Xa.includes(t.icon) ? t.icon : "code",
		color: Za.test(String(t.color ?? "")) ? t.color : null,
		category: typeof t.category == "string" ? t.category.trim().slice(0, 40) : "",
		testOnly: t.testOnly === !0,
		replaces: Array.isArray(t.replaces) ? t.replaces.filter((e) => typeof e == "string" && /^[a-z0-9_-]+\.[A-Za-z0-9_]+$/.test(e)).slice(0, 20) : [],
		config: {
			script: t.config.script.slice(0, 204800),
			params: Qa(t.config.params) ? t.config.params : {},
			...Number.isInteger(t.config.maxSteps) && { maxSteps: t.config.maxSteps }
		},
		saved: typeof t.saved == "string" ? t.saved : null
	};
}
var no = (e) => `${JSON.stringify(e, null, 2)}\n`, ro = (e) => ({
	id: e.id,
	name: e.name,
	version: e.version,
	icon: e.icon,
	color: e.color,
	testOnly: e.testOnly,
	replaces: e.replaces
}), io = (e) => ({
	...$a(e.config),
	custom: ro(e)
}), V = new class extends t {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = null;
	libraryFolder(e = !1) {
		let t = Mt(d.root, E("new.folder")) ?? (e ? d.create(d.root, {
			type: "folder",
			name: E("new.folder")
		}) : null);
		return t ? (Mt(t.id, "Blocchi") ?? (e ? d.create(t.id, {
			type: "folder",
			name: "Blocchi"
		}) : null))?.id ?? null : null;
	}
	projectFolder(e, t = !1) {
		return !e?.project || !e.folder ? null : (Mt(e.folder, "blocks") ?? (t ? d.create(e.folder, {
			type: "folder",
			name: "blocks"
		}) : null))?.id ?? null;
	}
	refresh(e) {
		return this.#n ??= this.#r(e).finally(() => {
			this.#n = null;
		}), this.#n;
	}
	async #r(e) {
		let t = async (e) => {
			let t = /* @__PURE__ */ new Map();
			for (let n of e ? d.children(e) : []) if (!(n.type !== "file" || !n.name.toLowerCase().endsWith(`.${Ja}`) || (n.size ?? 0) > Ya)) try {
				let e = to(await d.read(n.id));
				t.has(e.id) || t.set(e.id, {
					block: e,
					node: n.id
				});
			} catch {}
			return t;
		};
		this.#e = await t(this.libraryFolder()), this.#t = await t(this.projectFolder(e)), this.emit("change");
	}
	list() {
		return [.../* @__PURE__ */ new Set([...this.#e.keys(), ...this.#t.keys()])].map((e) => {
			let t = this.#e.get(e)?.block ?? null, n = this.#t.get(e)?.block ?? null;
			return {
				id: e,
				block: n ?? t,
				library: t,
				project: n,
				newer: !!(t && n && t.version > n.version)
			};
		}).sort((e, t) => e.block.name.localeCompare(t.block.name));
	}
	get(e) {
		return this.list().find((t) => t.id === e) ?? null;
	}
	async #i(e, t, n) {
		let r = t.get(n.id)?.node, i = r && d.get(r) ? r : d.create(e, {
			type: "file",
			name: d.uniqueName(e, `${n.id}.${Ja}`)
		}).id;
		await d.write(i, no(n)), t.set(n.id, {
			block: n,
			node: i
		});
	}
	async saveLibrary(e) {
		await this.#i(this.libraryFolder(!0), this.#e, e), this.emit("change");
	}
	async saveProject(e, t) {
		let n = this.projectFolder(e, !0);
		n && (await this.#i(n, this.#t, t), this.emit("change"));
	}
	async ensureInProject(e, t) {
		let n = this.get(t);
		n && !n.project && n.library && await this.saveProject(e, n.library);
	}
}();
function ao(e, t) {
	let n = t.block, r = e.blockDef(n.type);
	return {
		type: `custom:${n.id}`,
		category: "custom",
		icon: n.icon,
		version: r?.version ?? 1,
		label: {
			en: n.name,
			[T.lang]: n.name
		},
		description: n.description ? {
			en: n.description,
			[T.lang]: n.description
		} : null,
		...n.category && { subcategory: {
			id: `c-${n.category}`,
			label: {
				en: n.category,
				[T.lang]: n.category
			},
			order: 0
		} },
		testOnly: n.testOnly,
		custom: {
			...n,
			config: io(n)
		},
		newer: t.newer
	};
}
function oo(e) {
	return V.list().filter((t) => e.blockDef(t.block.type)).map((t) => ({
		def: ao(e, t),
		pack: {
			name: E("custom.pack"),
			version: `v${t.block.version}${t.project ? "" : ` · ${E("custom.inLibrary")}`}`
		}
	}));
}
function so(e, t) {
	return V.list().filter((n) => n.block.replaces.includes(t) && e.blockDef(n.block.type)).map((t) => {
		let n = ao(e, t);
		return {
			...n,
			type: t.block.type,
			label: t.block.name,
			custom: n.custom
		};
	});
}
async function co(e, t, n) {
	let r = t.block(n);
	if (!r || !da(r.type)) return;
	await V.refresh(e.ws);
	let i = r.config?.custom ? V.get(r.config.custom.id) : null, a = ma(r);
	if (a.errors.length) {
		await y(e.win, {
			icon: "warning",
			title: E("custom.badScript"),
			text: a.errors.slice(0, 3).map((e) => `${E("script.line", { line: e.line })} ${e.message}`).join("\n")
		});
		return;
	}
	let o = [...new Set((e.catalog?.packages ?? []).flatMap((e) => e.blocks).filter((e) => !e.role && !e.testOnly).map((e) => e.type))].sort(), s = i?.block ?? null, c = await y(e.win, {
		icon: "save",
		title: E(s ? "custom.updateTitle" : "custom.saveTitle", { name: s?.name ?? "" }),
		width: 520,
		text: E("custom.text", {
			inputs: a.inputs.length,
			outputs: a.outputs.length,
			params: a.params.length
		}),
		fields: [
			{
				name: "name",
				label: E("custom.name"),
				value: s?.name ?? r.label ?? "",
				required: !0,
				maxLength: 60
			},
			{
				name: "description",
				label: E("custom.description"),
				value: s?.description ?? "",
				maxLength: 500
			},
			{
				name: "category",
				label: E("custom.category"),
				value: s?.category ?? "",
				maxLength: 40,
				suggestions: [...new Set(V.list().map((e) => e.block.category).filter(Boolean))]
			},
			{
				name: "icon",
				type: "select",
				label: E("custom.icon"),
				value: s?.icon ?? "code",
				options: Xa
			},
			{
				name: "color",
				label: E("custom.color"),
				value: s?.color ?? "",
				placeholder: "#1a9c94",
				pattern: /^(#[0-9a-fA-F]{6})?$/,
				invalid: E("custom.badColor")
			},
			{
				name: "where",
				type: "select",
				label: E("custom.where"),
				value: s?.testOnly ?? !!r.replaces ? "tests" : "anywhere",
				options: [{
					value: "anywhere",
					label: E("custom.anywhere")
				}, {
					value: "tests",
					label: E("custom.onlyTests")
				}]
			},
			{
				name: "replaces",
				label: E("custom.replaces"),
				value: (s?.replaces ?? (r.replaces?.type ? [r.replaces.type] : [])).join(", "),
				hint: E("custom.replacesHint"),
				suggestions: o
			}
		],
		buttons: ["cancel", {
			value: "ok",
			label: E("common.save"),
			primary: !0
		}]
	});
	if (c?.button !== "ok") return;
	let l = c.values, u = String(l.name).trim(), d = s?.id ?? eo(u);
	if (!s) {
		let e = new Set(V.list().map((e) => e.id));
		for (let t = 2; e.has(d); t++) d = `${eo(u)}-${t}`;
	}
	let f = to({
		format: qa,
		id: d,
		name: u,
		description: l.description,
		category: l.category,
		icon: l.icon,
		color: l.color || null,
		version: s ? Math.max(i.library?.version ?? 0, i.project?.version ?? 0) + 1 : 1,
		type: r.type,
		testOnly: l.where === "tests",
		replaces: String(l.replaces ?? "").split(/[,\s]+/).filter(Boolean),
		config: {
			script: r.config.script ?? "",
			params: r.config.params ?? {},
			...Number.isInteger(r.config.maxSteps) && { maxSteps: r.config.maxSteps }
		},
		saved: (/* @__PURE__ */ new Date()).toISOString()
	});
	try {
		await V.saveLibrary(f), e.ws?.project && await V.saveProject(e.ws, f);
	} catch (t) {
		await y(e.win, {
			icon: "error",
			title: E("custom.saveFailed"),
			text: t.message
		});
		return;
	}
	if (t.edit("customBlock", (e) => {
		let t = e.blocks.find((e) => e.id === n);
		t && (t.config.custom = ro(f));
	}), s && e.ws?.project) {
		let r = await fo(e, f.id, { except: {
			doc: t,
			blockId: n
		} });
		r && await y(e.win, {
			icon: "sync",
			title: E("custom.updateOthers", {
				n: r,
				name: f.name
			}),
			text: E("custom.updateOthersText", { version: f.version }),
			buttons: ["cancel", {
				value: "ok",
				label: E("custom.update"),
				primary: !0
			}]
		}) === "ok" && await po(e, f);
	}
}
async function lo(e) {
	let t = e.ws, n = [];
	for (let e of Object.values(t.project?.data.schemas ?? {})) n.push({
		kind: "schema",
		doc: await t.doc(e).catch(() => null)
	});
	for (let e of t.tests?.() ?? []) n.push({
		kind: "test",
		doc: await t.doc(e.path).catch(() => null)
	});
	return n.filter((e) => e.doc);
}
function uo(e, t) {
	let n = [];
	for (let r of Object.values(e.schemas ?? {})) {
		for (let e of Object.values(r.replace ?? {})) e.config?.custom?.id === t && n.push(e);
		for (let e of r.blocks ?? []) e.config?.custom?.id === t && n.push(e);
	}
	return n;
}
async function fo(e, t, { except: n = null } = {}) {
	let r = 0;
	for (let { kind: i, doc: a } of await lo(e)) r += i === "schema" ? a.data.blocks.filter((e) => e.config?.custom?.id === t && !(n && a === n.doc && e.id === n.blockId)).length : uo(a.data, t).length;
	return r;
}
async function po(e, t) {
	let n = e.ws;
	if (!n?.project) return 0;
	await V.saveProject(n, t);
	let r = (e) => {
		let n = e.config?.params ?? {};
		e.config = {
			...io(t),
			params: {
				...t.config.params,
				...n
			}
		}, e.replaces && (e.config.script = t.config.script), ha(e, t.config.script);
	}, i = 0;
	for (let { kind: n, doc: a } of await lo(e)) if (n === "schema") {
		if (!a.data.blocks.some((e) => e.config?.custom?.id === t.id)) continue;
		a.edit("customUpdate", (e) => {
			for (let n of e.blocks) n.config?.custom?.id === t.id && (r(n), i++);
		});
	} else uo(a.data, t.id).length && a.edit("customUpdate", (e) => {
		for (let n of uo(e, t.id)) r(n), i++;
	});
	return i;
}
async function mo(e, t) {
	let n = V.get(t);
	if (!n?.library) return;
	let r = await po(e, n.library);
	await y(e.win, {
		icon: "check",
		title: E("custom.updated", {
			name: n.library.name,
			version: n.library.version,
			n: r
		})
	});
}
// app/paletteItems.js
var ho = /* @__PURE__ */ "templates.custom.value.constMath.constPhysics.constAstro.logic.math.text.object.list.matrix.units.signal.control.geometry.trig.functions.integrals.analysis.time.console.schema.ui.lilos.net.hardware.db.exception.program.code.draw.test.other".split("."), go = [
	"templates",
	"text",
	"values",
	"commands",
	"containers",
	"charts",
	"draw",
	"other"
], _o = "application/x-logicstudio-item", vo = {
	blocks: {
		templates: "template",
		custom: "blocks",
		code: "code",
		value: "hash",
		constMath: "calculator",
		constPhysics: "bolt",
		constAstro: "globe",
		logic: "logic",
		math: "calculator",
		text: "text",
		object: "braces",
		list: "list",
		matrix: "matrix",
		units: "gauge",
		signal: "wave",
		control: "sync",
		geometry: "shapes",
		trig: "triangle",
		functions: "function",
		integrals: "integral",
		analysis: "chart",
		time: "clock",
		console: "terminal",
		schema: "portIn",
		ui: "window",
		lilos: "monitor",
		net: "transfer",
		hardware: "chip",
		db: "database",
		exception: "warning",
		program: "play",
		draw: "pencil",
		test: "check",
		other: "more"
	},
	components: {
		templates: "template",
		text: "text",
		values: "slider",
		commands: "press",
		containers: "group",
		charts: "chart",
		draw: "pencil",
		other: "more"
	}
};
function yo(e, t) {
	let n = [];
	for (let r of e.catalog?.packages ?? []) for (let i of t === "blocks" ? r.blocks : r.components) i.role === "component" || i.testOnly && !e.current?.view?.test || i.obsolete || n.push({
		def: i,
		pack: r
	});
	for (let e of P.list(Pa[t])) n.push({
		def: Fa(e),
		pack: Ia(e)
	});
	if (t === "blocks") for (let t of oo(e)) (!t.def.testOnly || e.current?.view?.test) && n.push(t);
	return n;
}
function bo(e, t, n) {
	return !n || e.label(t).toLowerCase().includes(n) || t.type.toLowerCase().includes(n) || (t.glyph ?? "").toLowerCase() === n || (t.template?.description ?? "").toLowerCase().includes(n);
}
var xo = (e, t) => (t === "blocks" ? ho : go).includes(e.category) ? e.category : "other";
function So(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = xo(r.def, t);
		(n.get(e) ?? n.set(e, []).get(e)).push(r);
	}
	return (t === "blocks" ? ho : go).filter((e) => n.has(e)).map((e) => ({
		cat: e,
		items: n.get(e)
	}));
}
function Co(e, t) {
	if (!t.some((e) => e.def.subcategory)) return null;
	let n = /* @__PURE__ */ new Map();
	return t.forEach((t, r) => {
		let i = t.def.subcategory, a = i?.id ?? "~other";
		n.has(a) || n.set(a, {
			id: a,
			label: i ? e.label(i) : E("palette.otherSub"),
			order: i ? i.order ?? Infinity : Infinity,
			first: i ? r : Infinity,
			items: []
		}), n.get(a).items.push(t);
	}), [...n.values()].sort((e, t) => e.order - t.order || e.first - t.first);
}
var wo = (e) => (t, n) => e.label(t.def).localeCompare(e.label(n.def)), To = (e, t) => E(`cat.${e}.${t}`);
function Eo(e, t, n) {
	let r = () => e.current?.view;
	t.addEventListener("click", () => r()?.place?.(n)), t.addEventListener("dragstart", (e) => {
		e.dataTransfer.setData(_o, n.type), e.dataTransfer.effectAllowed = "copy";
	});
	let i = () => n.template ? "ide/templates" : n.custom ? "ide/scripts" : n.type;
	return t.addEventListener("contextmenu", (a) => {
		a.preventDefault();
		let o = t.getBoundingClientRect();
		b(a.clientX || o.left + 24, a.clientY || o.bottom, [
			{
				label: E("palette.add"),
				icon: "plus",
				disabled: !r()?.place,
				action: () => r()?.place?.(n)
			},
			n.template ? {
				label: E("tpl.manager"),
				icon: "template",
				action: () => Wa(e, n.template.id)
			} : null,
			n.newer ? {
				label: E("custom.updateFromLibrary"),
				icon: "sync",
				action: () => mo(e, n.custom.id)
			} : null,
			{
				label: E("menu.docs"),
				icon: "help",
				shortcut: "F1",
				action: () => e.showDoc(i())
			}
		].filter(Boolean));
	}), t.addEventListener("keydown", (t) => {
		t.key === "F1" && (t.preventDefault(), t.stopPropagation(), e.showDoc(i()));
	}), n.template?.description && (t.title = `${t.title}\n${n.template.description}`), n.custom?.description && (t.title = `${t.title}\n${n.custom.description}`), n.newer && (t.title = `${t.title}\n${E("custom.newerHint")}`), t;
}
// app/lib/ui/hoverHint.js
var Do = 1e3, Oo = [
	"pointerdown",
	"wheel",
	"keydown",
	"contextmenu",
	"dragstart",
	"blur",
	"scroll"
];
function ko(e, { find: t, describe: n, layer: r = () => e }) {
	let i = null, a = () => {
		i &&= (clearTimeout(i.timer), i.el?.remove(), null);
	}, o = async (t) => {
		let a = null;
		try {
			a = await n(t.key);
		} catch {
			a = null;
		}
		if (i !== t) return;
		typeof a == "string" && (a = a.trim());
		let o = r() ?? e;
		if (!a || !o.isConnected) return;
		let s = o.getBoundingClientRect(), c = o.offsetWidth ? s.width / o.offsetWidth : 1, l = f("div", {
			class: "lgc-hint",
			role: "tooltip"
		}, a);
		o.append(l);
		let u = l.offsetWidth, d = l.offsetHeight, p = o.clientWidth, m = o.clientHeight, h = (t.x - s.left) / c, g = (t.y - s.top) / c, _ = Math.max(4, Math.min(h + 14, p - 4 - u)), v = g + 14;
		v + d > m - 4 && (v = g - 14 - d >= 4 ? g - 14 - d : Math.max(4, m - 4 - d)), l.style.left = `${Math.round(_)}px`, l.style.top = `${Math.round(v)}px`, t.el = l;
	}, s = (e) => {
		if (e.pointerType === "touch" || i && Math.hypot(e.clientX - i.x, e.clientY - i.y) <= 4 || (a(), e.buttons)) return;
		let n = t(e);
		if (n == null) return;
		let r = {
			el: null,
			key: n,
			x: e.clientX,
			y: e.clientY,
			timer: 0
		};
		r.timer = setTimeout(() => o(r), Do), i = r;
	};
	e.addEventListener("pointermove", s), e.addEventListener("pointerleave", a);
	for (let t of Oo) e.addEventListener(t, a, {
		capture: !0,
		passive: !0
	});
	return {
		hide: a,
		destroy() {
			a(), e.removeEventListener("pointermove", s), e.removeEventListener("pointerleave", a);
			for (let t of Oo) e.removeEventListener(t, a, { capture: !0 });
		}
	};
}
// app/prefs.js
var Ao = "logicstudio.prefs", jo = {
	palette: "window",
	iconSize: "m",
	names: !0,
	onTop: !0,
	autoOpen: !0,
	autoPanels: !0,
	portValues: !0,
	linkValues: !0,
	linkArrows: !0,
	linkFlow: !0,
	typeColors: {}
}, Mo = {
	palette: (e) => e === "panel" || e === "window",
	iconSize: (e) => e === "s" || e === "m" || e === "l",
	names: (e) => typeof e == "boolean",
	onTop: (e) => typeof e == "boolean",
	autoOpen: (e) => typeof e == "boolean",
	autoPanels: (e) => typeof e == "boolean",
	portValues: (e) => typeof e == "boolean",
	linkValues: (e) => typeof e == "boolean",
	linkArrows: (e) => typeof e == "boolean",
	linkFlow: (e) => typeof e == "boolean",
	typeColors: (e) => !!e && typeof e == "object" && !Array.isArray(e) && Object.entries(e).every(([e, t]) => e in it && typeof t == "string" && /^#[0-9a-f]{6}$/i.test(t))
}, H = {
	get() {
		let e = S.get(Ao, {}) ?? {}, t = { ...jo };
		for (let [n, r] of Object.entries(Mo)) r(e[n]) && (t[n] = e[n]);
		return t;
	},
	set(e) {
		let t = { ...this.get() };
		for (let [n, r] of Object.entries(e)) Mo[n]?.(r) && (t[n] = r);
		try {
			S.set(Ao, t);
		} catch {}
		return t;
	}
}, No = [
	"index",
	"projects",
	"schemas",
	"blocks",
	"linked-settings",
	"links",
	"groups",
	"windows",
	"components",
	"consoles",
	"run",
	"tests",
	"scripts",
	"marketplace",
	"create-app",
	"templates",
	"formats",
	"shortcuts",
	"docs"
], Po = /* @__PURE__ */ "core.collections.constants.units.signals.control.solid.plane.trig.functions.integrals.numeric.lilos.net.hardware.db.mongodb.redis.influxdb.elasticsearch.ui.charts.cartesian.controlcharts.plot3d.logicstudio-engine".split("."), Fo = (e) => e.startsWith("logicstudio-") && e !== "logicstudio-engine" ? e.slice(12) : e, Io = /^[a-z][a-z0-9]*\.[a-zA-Z][a-zA-Z0-9]{0,40}$/, Lo = /^[a-z][a-z0-9-]{0,40}$/, Ro = /^[a-z][a-z0-9-]{0,40}$/, zo = /* #__PURE__ */ Object.assign({
	"./docs/en/blocks.md": () => import("./blocks-4G770Te-.js").then((e) => e.default),
	"./docs/en/components.md": () => import("./components-CxBl6JDR.js").then((e) => e.default),
	"./docs/en/consoles.md": () => import("./consoles-B-i3tQpB.js").then((e) => e.default),
	"./docs/en/create-app.md": () => import("./create-app-4z6CnfHu.js").then((e) => e.default),
	"./docs/en/docs.md": () => import("./docs-Bh_D-zye.js").then((e) => e.default),
	"./docs/en/formats.md": () => import("./formats-Cqeds2n5.js").then((e) => e.default),
	"./docs/en/groups.md": () => import("./groups-EFmCVWAg.js").then((e) => e.default),
	"./docs/en/index.md": () => import("./en-DW-sG3S-.js").then((e) => e.default),
	"./docs/en/linked-settings.md": () => import("./linked-settings-BHkgqrz1.js").then((e) => e.default),
	"./docs/en/links.md": () => import("./links-CsVAXahd.js").then((e) => e.default),
	"./docs/en/marketplace.md": () => import("./marketplace-CcMWa3Dm.js").then((e) => e.default),
	"./docs/en/projects.md": () => import("./projects-BayER7Oe.js").then((e) => e.default),
	"./docs/en/run.md": () => import("./run-zTzu63u1.js").then((e) => e.default),
	"./docs/en/schemas.md": () => import("./schemas-BS0mhA09.js").then((e) => e.default),
	"./docs/en/scripts.md": () => import("./scripts-Dp6RCfJd.js").then((e) => e.default),
	"./docs/en/shortcuts.md": () => import("./shortcuts-HmUN-q8q.js").then((e) => e.default),
	"./docs/en/templates.md": () => import("./templates-Deb2Xkye.js").then((e) => e.default),
	"./docs/en/tests.md": () => import("./tests-DloNxyBz.js").then((e) => e.default),
	"./docs/en/windows.md": () => import("./windows-CRLewT3e.js").then((e) => e.default),
	"./docs/it/blocks.md": () => import("./blocks-BnMpWdtE.js").then((e) => e.default),
	"./docs/it/components.md": () => import("./components-CSPHp-k_.js").then((e) => e.default),
	"./docs/it/consoles.md": () => import("./consoles-Cz1Wj_cU.js").then((e) => e.default),
	"./docs/it/create-app.md": () => import("./create-app-5a7VFaBX.js").then((e) => e.default),
	"./docs/it/docs.md": () => import("./docs-DZgg044k.js").then((e) => e.default),
	"./docs/it/formats.md": () => import("./formats-DyVwKj_4.js").then((e) => e.default),
	"./docs/it/groups.md": () => import("./groups-BtnQlXww.js").then((e) => e.default),
	"./docs/it/index.md": () => import("./it-BkuEYsO1.js").then((e) => e.default),
	"./docs/it/linked-settings.md": () => import("./linked-settings-j_4D72HS.js").then((e) => e.default),
	"./docs/it/links.md": () => import("./links-BYjR9i6Z.js").then((e) => e.default),
	"./docs/it/marketplace.md": () => import("./marketplace-B33PBxHu.js").then((e) => e.default),
	"./docs/it/projects.md": () => import("./projects-DIIMNPIB.js").then((e) => e.default),
	"./docs/it/run.md": () => import("./run-AnSQ36AP.js").then((e) => e.default),
	"./docs/it/schemas.md": () => import("./schemas-BONw3HFH.js").then((e) => e.default),
	"./docs/it/scripts.md": () => import("./scripts-DhdQvcz-.js").then((e) => e.default),
	"./docs/it/shortcuts.md": () => import("./shortcuts-sL0LOvP3.js").then((e) => e.default),
	"./docs/it/templates.md": () => import("./templates-DCeMmInt.js").then((e) => e.default),
	"./docs/it/tests.md": () => import("./tests-Dq1kgS8N.js").then((e) => e.default),
	"./docs/it/windows.md": () => import("./windows-D7QXIXd4.js").then((e) => e.default)
}), Bo = /* @__PURE__ */ new Map(), Vo = null;
function Ho() {
	return Vo ??= Promise.all(No.map(async (e) => {
		for (let t of [
			T.lang,
			"en",
			"it"
		]) {
			let n = zo[`./docs/${t}/${e}.md`];
			if (n) try {
				Bo.set(e, await n());
				return;
			} catch {}
		}
	})).catch(() => {
		Vo = null;
	}), Vo;
}
var Uo = (e) => Bo.get(e) ?? null, Wo = (e) => /^#\s+(.+)$/m.exec(e ?? "")?.[1]?.trim() ?? null, Go = class {
	win;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o = null;
	#s = [];
	#c = -1;
	#l = "";
	#u = null;
	constructor(e) {
		this.#e = e, this.win = new a({
			title: E("docs.title"),
			icon: "help",
			width: 980,
			height: 680,
			minWidth: 560,
			minHeight: 360
		}), this.#i = f("button", {
			type: "button",
			class: "ls-doc-nav",
			title: E("docs.back"),
			"aria-label": E("docs.back"),
			onclick: () => this.#g(-1)
		}, m("arrowLeft")), this.#a = f("button", {
			type: "button",
			class: "ls-doc-nav",
			title: E("docs.forward"),
			"aria-label": E("docs.forward"),
			onclick: () => this.#g(1)
		}, m("arrowRight"));
		let t = f("button", {
			type: "button",
			class: "ls-doc-nav",
			title: E("docs.home"),
			"aria-label": E("docs.home"),
			onclick: () => this.go("ide/index")
		}, m("home"));
		this.#r = f("input", {
			type: "search",
			class: "ls-search",
			placeholder: E("docs.search"),
			"aria-label": E("docs.search")
		}), this.#r.addEventListener("input", () => {
			this.#l = this.#r.value.trim().toLowerCase(), this.#_();
		}), this.#r.addEventListener("keydown", (e) => {
			e.key === "Enter" && this.#t.querySelector("button.ls-doc-it")?.click();
		}), this.#t = f("nav", {
			class: "ls-doc-tree",
			"aria-label": E("docs.contents")
		}), this.#n = f("article", {
			class: "ls-doc-page lilos-md",
			tabIndex: 0
		}), this.win.body.append(f("div", { class: "ls ls-doc" }, f("div", { class: "ls-doc-side" }, f("div", { class: "ls-doc-bar" }, this.#i, this.#a, t), this.#r, this.#t), f("div", { class: "ls-doc-main" }, this.#n))), this.win.el.addEventListener("keydown", (e) => {
			e.altKey && e.key === "ArrowLeft" ? (e.preventDefault(), this.#g(-1)) : e.altKey && e.key === "ArrowRight" ? (e.preventDefault(), this.#g(1)) : (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" && (e.preventDefault(), this.#r.focus(), this.#r.select());
		}), this.#d();
	}
	get closed() {
		return !this.win.el.isConnected;
	}
	go(e, { push: t = !0 } = {}) {
		let n = this.#f(e);
		t && (this.#s.splice(this.#c + 1), this.#s.push(e), this.#c = this.#s.length - 1), this.#m(n, e);
	}
	async #d() {
		await Ho();
		try {
			this.#o = await w.docIndex(T.lang);
		} catch {
			this.#o = [];
		}
		this.#_();
	}
	#f(e) {
		let t = String(e ?? "").trim();
		if (t.startsWith("ide/")) return Lo.test(t.slice(4)) ? {
			pack: "ide",
			page: t.slice(4)
		} : null;
		if (Io.test(t)) {
			let e = (this.#e.catalog?.packages ?? []).find((e) => e.blocks.some((e) => e.type === t) || e.components.some((e) => e.type === t));
			return e ? {
				pack: e.name,
				page: t
			} : {
				pack: null,
				page: t
			};
		}
		let [n, r = "index", i] = t.split("/");
		return i !== void 0 || !Ro.test(n) || !(r === "index" || Lo.test(r) || Io.test(r)) ? null : {
			pack: ((e) => (this.#o ?? []).some((t) => t.pack === e))(n) ? n : Fo(n),
			page: r
		};
	}
	#p = (e) => this.#f(e) ? () => this.go(e) : null;
	async #m(e, t) {
		this.#u = e, this.#i.disabled = this.#c <= 0, this.#a.disabled = this.#c >= this.#s.length - 1, this.#_();
		let n = null;
		if (e?.pack === "ide") {
			if (await Ho(), this.#u !== e) return;
			n = Uo(e.page);
		} else if (e?.pack) {
			this.#n.replaceChildren(f("p", { class: "ls-hint" }, E("docs.loading")));
			try {
				n = (await w.doc(e.pack, e.page, T.lang))?.markdown ?? null;
			} catch (t) {
				if (this.#u !== e) return;
				this.#n.replaceChildren(f("h1", {}, E("docs.title")), f("p", {}, E("docs.failed", { error: t.message })));
				return;
			}
		}
		this.#u === e && (n ? this.#n.replaceChildren(...v(n, { link: this.#p })) : this.#n.replaceChildren(...this.#h(e, t)), this.#n.parentElement.scrollTop = 0, this.win.setTitle(E("docs.title"), Wo(n) ?? t), this.#t.querySelector(".on")?.scrollIntoView?.({ block: "nearest" }));
	}
	#h(e, t) {
		let n = [f("h1", {}, E("docs.missingTitle"))], r = e?.page && (this.#e.blockDef(e.page) ?? this.#e.componentDef(e.page));
		return r ? (n.push(f("p", {}, E("docs.missingType", {
			name: this.#e.label(r),
			type: r.type
		}))), r.description && n.push(f("p", {}, this.#e.label({ label: r.description })))) : n.push(f("p", {}, E("docs.missing", { address: t }))), e?.pack && e.pack !== "ide" && e.page !== "index" && n.push(f("p", {}, f("a", {
			href: "#",
			onclick: (t) => {
				t.preventDefault(), this.go(e.pack);
			}
		}, E("docs.packIndex")))), n;
	}
	#g(e) {
		let t = this.#c + e;
		t < 0 || t >= this.#s.length || (this.#c = t, this.go(this.#s[t], { push: !1 }));
	}
	#_() {
		let e = this.#l, t = (...t) => !e || t.some((t) => String(t ?? "").toLowerCase().includes(e)), n = [], r = No.filter((e) => Uo(e)).map((e) => ({
			address: `ide/${e}`,
			title: Wo(Uo(e)) ?? e,
			pack: "ide",
			page: e
		}));
		n.push({
			label: E("docs.ide"),
			items: r.filter((e) => t(e.title, e.page))
		});
		let i = [...this.#o ?? []].sort((e, t) => Ko(e.pack) - Ko(t.pack) || e.pack.localeCompare(t.pack));
		for (let e of i) {
			let r = [];
			e.pages.find((e) => e.page === "index") && r.push({
				address: e.pack,
				title: E("docs.overview"),
				pack: e.pack,
				page: "index",
				strong: !0
			});
			let i = e.pages.filter((e) => e.page !== "index" && !Io.test(e.page)).sort((e, t) => e.title.localeCompare(t.title));
			for (let t of i) r.push({
				address: `${e.pack}/${t.page}`,
				title: t.title,
				pack: e.pack,
				page: t.page
			});
			let a = e.pages.filter((e) => Io.test(e.page)).map((e) => ({
				...e,
				def: this.#e.blockDef(e.page) ?? this.#e.componentDef(e.page)
			})), o = /* @__PURE__ */ new Map();
			for (let e of a) {
				let t = e.def?.category ?? "other";
				(o.get(t) ?? o.set(t, []).get(t)).push(e);
			}
			let s = (e, t) => e.title.localeCompare(t.title), c = (t) => ({
				address: t.page,
				title: t.title,
				pack: e.pack,
				page: t.page,
				type: t.page
			});
			for (let [e, t] of o) {
				let n = t[0].def && this.#e.componentDef(t[0].page) ? "components" : "blocks";
				if (r.push({
					heading: E(`cat.${n}.${e}`) ?? e,
					level: 1
				}), !t.some((e) => e.def?.subcategory)) {
					for (let e of t.sort(s)) r.push(c(e));
					continue;
				}
				let i = /* @__PURE__ */ new Map();
				t.forEach((e, t) => {
					let n = e.def?.subcategory, r = n?.id ?? "~other";
					i.has(r) || i.set(r, {
						label: n ? this.#e.label(n) : E("palette.otherSub"),
						order: n?.order ?? Infinity,
						first: n ? t : Infinity,
						list: []
					}), i.get(r).list.push(e);
				});
				for (let e of [...i.values()].sort((e, t) => e.order - t.order || e.first - t.first)) {
					r.push({
						heading: e.label,
						level: 2
					});
					for (let t of e.list.sort(s)) r.push(c(t));
				}
			}
			let l = [], u = [];
			for (let n of r) n.heading ? u = [...u.filter((e) => e.level < n.level), n] : t(n.title, n.type, e.pack) && (l.push(...u), u = [], l.push(n));
			n.push({
				label: this.#e.label(e) || e.pack,
				items: l
			});
		}
		let a = this.#u, o = [];
		for (let e of n) if (e.items.some((e) => !e.heading)) {
			o.push(f("div", { class: "ls-doc-group" }, e.label));
			for (let t of e.items) {
				if (t.heading) {
					o.push(f("div", { class: t.level === 2 ? "ls-doc-cat sub" : "ls-doc-cat" }, t.heading));
					continue;
				}
				let e = a && a.pack === t.pack && a.page === t.page;
				o.push(f("button", {
					type: "button",
					class: `ls-doc-it${e ? " on" : ""}${t.strong ? " strong" : ""}`,
					title: t.type ?? "",
					"aria-current": e ? "page" : null,
					onclick: () => this.go(t.address)
				}, t.title));
			}
		}
		this.#o === null ? o.push(f("p", { class: "ls-hint" }, E("docs.loading"))) : o.length || o.push(f("p", { class: "ls-hint" }, E("docs.noResults"))), this.#t.replaceChildren(...o);
	}
}, Ko = (e) => {
	let t = Po.indexOf(Fo(e));
	return t < 0 ? Po.length : t;
};
function qo(e, t = "ide/index") {
	let n = e.docsViewer;
	return (!n || n.closed) && (n = e.docsViewer = new Go(e), n.win.on("destroy", () => {
		e.docsViewer === n && (e.docsViewer = null);
	})), n.go(t), e.openWindow(n.win, "docs"), n;
}
function Jo(e, t, n) {
	return e.blockDef(t?.type)?.role === "component" ? (n?.(t))?.def?.type ?? t.type : t?.type ?? "ide/blocks";
}
var Yo = /* @__PURE__ */ new Map(), Xo = 280;
function Zo(e) {
	let t = String(e ?? "").replace(/\r/g, "").split("\n"), n = [];
	for (let e of t) {
		let t = e.trim();
		if (!t) {
			if (n.length) break;
		} else if (n.length || !/^(#|`[^`]+`\s·|\||>|[-*+]\s|```|<)/.test(t)) {
			if (/^#/.test(t)) break;
			n.push(t);
		}
	}
	let r = n.join(" ").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/(\*\*|__)(.+?)\1/g, "$2").replace(/(\*|_)(\S(?:.*?\S)?)\1/g, "$2").replace(/`([^`]*)`/g, "$1").replace(/\s+/g, " ").trim();
	return r ? Qo(r) : null;
}
function Qo(e) {
	if (e.length <= Xo) return e;
	let t = "";
	for (let n of e.split(/(?<=[.!?…:;])\s+/)) {
		if ((t ? t.length + 1 : 0) + n.length > Xo) break;
		t = t ? `${t} ${n}` : n;
	}
	return t || `${e.slice(0, 279).replace(/\s+\S*$/, "")}…`;
}
function $o(e, t) {
	if (!t) return null;
	if (t.template) return t.template.description ? Qo(String(t.template.description).trim()) : null;
	let n = t.description && e.label({ label: t.description });
	if (n) return Qo(n);
	if (t.custom || !t.pack || !Io.test(t.type ?? "")) return null;
	let r = `${T.lang}:${t.type}`;
	return Yo.has(r) || Yo.set(r, w.doc(t.pack, t.type, T.lang).then((e) => Zo(e?.markdown)).catch(() => (Yo.delete(r), null))), Yo.get(r);
}
function es(e, t) {
	return f("button", {
		type: "button",
		class: "ls-doc-q",
		title: `${E("menu.docs")} (F1)`,
		"aria-label": E("menu.docs"),
		onclick: () => e.showDoc(t)
	}, m("help"));
}
// app/paletteWindow.js
var ts = "logicstudio.paletteWindow", ns = /^[a-zA-Z]{1,40}$/;
function rs() {
	let e = S.get(ts, {}) ?? {}, t = (e, t, n) => Number.isFinite(e) && e >= t && e <= n ? e : null;
	return {
		x: t(e.x, -1e4, 1e5),
		y: t(e.y, -1e4, 1e5),
		w: t(e.w, 240, 2e3),
		h: t(e.h, 260, 2e3),
		page: {
			blocks: ns.test(e.page?.blocks ?? "") ? e.page.blocks : null,
			components: ns.test(e.page?.components ?? "") ? e.page.components : null
		}
	};
}
var is = (e) => {
	let t = [...e].length;
	return t > 3 ? "gl long" : t === 1 ? "gl one" : "gl";
}, as = class {
	win;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s = "";
	#c = "blocks";
	#l = /* @__PURE__ */ new WeakMap();
	constructor(e, { redock: t = null } = {}) {
		this.#e = e;
		let n = rs();
		this.#o = n.page, this.saved = n, this.win = new a({
			title: E("left.blocks"),
			subtitle: E("app.name"),
			icon: "blocks",
			width: n.w ?? 340,
			height: n.h ?? 560,
			minWidth: 240,
			minHeight: 260,
			maximizable: !1,
			onTop: H.get().onTop
		}), this.#n = f("input", {
			type: "search",
			class: "ls-pw-q",
			"aria-label": E("palette.search")
		}), this.#n.addEventListener("input", () => {
			this.#s = this.#n.value, this.#p();
		}), this.#n.addEventListener("keydown", (e) => this.#d(e)), this.#r = f("div", {
			class: "ls-pw-scope",
			"aria-live": "polite"
		}), this.#i = f("div", { class: "ls-pw-nav" }), this.#a = f("div", { class: "ls-pw-body" }), this.#a.addEventListener("keydown", (e) => this.#f(e)), this.#t = f("div", { class: "ls lgc-scope ls-pw" }, f("label", { class: "ls-pw-search" }, m("search"), this.#n), this.#r, this.#i, this.#a, f("div", { class: "ls-pw-foot" }, f("span", {}, E("pw.foot")), t ? f("button", {
			type: "button",
			class: "ls-dredock",
			title: E("dock.redockHint"),
			onclick: () => t()
		}, m("sidebar"), f("span", {}, E("dock.redock"))) : null)), this.win.body.append(this.#t);
		let r = ko(this.#t, {
			find: (e) => e.target.closest?.(".ls-pw-tile") ?? null,
			describe: (t) => os(e, this.#l.get(t))
		});
		this.win.on("destroy", () => r.destroy()), this.win.el.addEventListener("keydown", (e) => {
			e.altKey && e.key === "ArrowLeft" && this.#o[this.#c] ? (e.preventDefault(), this.#u(null)) : (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" ? (e.preventDefault(), this.#n.focus(), this.#n.select()) : (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b" && (e.preventDefault(), this.win.emit("close"));
		}), this.win.on("dismiss", () => this.remember()), this.applyPrefs(), this.render();
	}
	get closed() {
		return !this.win.el.isConnected;
	}
	get at() {
		let { x: e, y: t } = this.saved;
		return e === null || t === null || e > innerWidth - 60 || t > innerHeight - 40 || e < -200 || t < 0 ? null : {
			x: e,
			y: t
		};
	}
	remember() {
		if (!this.win.el.isConnected) return;
		let e = this.win.el.getBoundingClientRect(), t = {
			x: Math.round(e.left),
			y: Math.round(e.top),
			w: this.win.el.offsetWidth,
			h: this.win.el.offsetHeight,
			page: this.#o
		};
		this.saved = {
			...this.saved,
			...t
		};
		try {
			S.set(ts, t);
		} catch {}
	}
	applyPrefs() {
		let e = H.get();
		ot(this.#t, e.typeColors), this.#t.classList.remove("s", "m", "l"), this.#t.classList.add(e.iconSize), this.#t.classList.toggle("no-names", !e.names), this.win.onTop = e.onTop;
	}
	render() {
		let e = this.#e.current?.kind === "window" ? "components" : "blocks";
		e !== this.#c && (this.#c = e, this.#s = ""), this.win.setTitle(E(e === "blocks" ? "left.blocks" : "left.components"), E("app.name")), this.#p();
	}
	#u(e, t = !1) {
		this.#o[this.#c] = e, t || (this.#s = ""), this.#p(), this.#n.focus({ preventScroll: !0 });
		try {
			S.set(ts, {
				...S.get(ts, {}),
				page: this.#o
			});
		} catch {}
	}
	#d(e) {
		if (e.key === "Escape") this.#s ? (e.preventDefault(), e.stopPropagation(), this.#s = "", this.#p()) : this.#o[this.#c] && (e.preventDefault(), e.stopPropagation(), this.#u(null));
		else if (e.key === "Backspace" && !this.#n.value && this.#o[this.#c]) e.preventDefault(), this.#u(null);
		else if (e.key === "ArrowDown") {
			let t = this.#a.querySelector(".ls-pw-tile:not(:disabled), .ls-pw-grp");
			t && (e.preventDefault(), t.focus());
		} else if (e.key === "Enter") {
			let t = this.#a.querySelector(".ls-pw-tile:not(:disabled), .ls-pw-grp");
			t && (e.preventDefault(), t.click());
		}
	}
	#f(e) {
		if (![
			"ArrowLeft",
			"ArrowRight",
			"ArrowUp",
			"ArrowDown"
		].includes(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
		let t = [...this.#a.querySelectorAll(".ls-pw-tile, .ls-pw-grp")], n = t.indexOf(document.activeElement);
		if (n < 0) return;
		e.preventDefault();
		let r = getComputedStyle(this.#a).direction === "rtl";
		if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
			let i = e.key === "ArrowRight" === r ? -1 : 1;
			t[Math.max(0, Math.min(t.length - 1, n + i))].focus();
			return;
		}
		let i = t[n].getBoundingClientRect(), a = e.key === "ArrowDown", o = null, s = Infinity;
		for (let e of t) {
			let t = e.getBoundingClientRect(), n = a ? t.top - i.bottom : i.top - t.bottom;
			if (n < -2) continue;
			let r = n * 4 + Math.abs(t.left + t.width / 2 - (i.left + i.width / 2));
			r < s && (o = e, s = r);
		}
		o ? o.focus() : a || this.#n.focus();
	}
	#p() {
		let e = this.#e, t = this.#c, n = yo(e, t), r = So(n, t), i = this.#o[t];
		i && !r.some((e) => e.cat === i) && (i = null);
		let a = i ? r.find((e) => e.cat === i) : null, o = this.#s.trim().toLowerCase(), s = a ? To(t, a.cat) : "";
		this.#n.value !== this.#s && (this.#n.value = this.#s), this.#n.placeholder = a ? E("pw.searchIn", { group: s }) : E(t === "blocks" ? "pw.searchAllBlocks" : "pw.searchAllComponents"), this.#r.replaceChildren(a ? E("pw.scopeGroup", { group: s }) : E("pw.scopeAll")), a ? this.#i.replaceChildren(f("button", {
			type: "button",
			class: "ls-pw-back",
			title: `${E("pw.groups")} (Alt+←)`,
			onclick: () => this.#u(null)
		}, m("arrowLeft"), f("span", {}, E("pw.groups"))), f("span", {
			class: "ls-pw-crumb",
			"aria-hidden": "true"
		}, "/"), f("i", { class: `ls-pw-sw cat-${a.cat}` }), f("b", {}, s), f("span", { class: "n" }, String(a.items.length))) : this.#i.replaceChildren(f("b", {}, E(t === "blocks" ? "left.blocks" : "left.components")), f("span", { class: "n" }, E("pw.count", {
			groups: r.length,
			items: n.length
		})));
		let c = [], l = wo(e), u = (e) => f("div", { class: "ls-pw-tiles" }, ...e.sort(l).map(({ def: e, pack: t }) => this.#m(e, t)));
		if (!n.length) c.push(f("p", { class: "ls-empty" }, e.engineError ? E("palette.noEngine") : E("palette.empty")));
		else if (!a && !o) c.push(f("div", { class: "ls-pw-groups" }, ...r.map(({ cat: e, items: n }) => f("button", {
			type: "button",
			class: `ls-pw-grp cat-${e}`,
			onclick: () => this.#u(e)
		}, f("span", { class: "gi" }, m(vo[t][e] ?? "more")), f("span", { class: "nm" }, To(t, e)), f("span", { class: "n" }, String(n.length))))));
		else if (a) {
			let t = a.items.filter(({ def: t }) => bo(e, t, o)), n = Co(e, t);
			if (n) for (let e of n) c.push(f("div", { class: "ls-pw-sec sub" }, f("span", { class: "nm" }, e.label), f("span", { class: "n" }, String(e.items.length)))), c.push(u(e.items));
			else t.length && c.push(u(t));
			if (o && !t.length && c.push(f("p", { class: "ls-empty" }, E("pw.noMatchIn", {
				q: this.#s.trim(),
				group: s
			}))), o) {
				let t = r.filter((e) => e !== a).reduce((t, n) => t + n.items.filter(({ def: t }) => bo(e, t, o)).length, 0);
				t && c.push(f("div", { class: "ls-pw-more" }, f("span", {}, E("pw.alsoElsewhere", { n: t })), f("button", {
					type: "button",
					onclick: () => this.#u(null, !0)
				}, m("search"), E("pw.searchEverywhere"))));
			}
		} else {
			for (let { cat: n, items: i } of r) {
				let r = i.filter(({ def: t }) => bo(e, t, o));
				r.length && (c.push(f("div", { class: `ls-pw-sec cat-${n}` }, f("i", { class: "ls-pw-sw" }), f("span", { class: "nm" }, To(t, n)), f("span", { class: "n" }, String(r.length)), f("button", {
					type: "button",
					class: "ls-pw-open",
					onclick: () => this.#u(n, !0)
				}, E("pw.open")))), c.push(u(r)));
			}
			c.length || c.push(f("p", { class: "ls-empty" }, E("pw.noMatch", { q: this.#s.trim() })));
		}
		!e.engineError && !a && c.push(f("button", {
			type: "button",
			class: "ls-pal-more",
			onclick: () => e.openMarket()
		}, m("plus"), E("palette.more"))), this.#a.replaceChildren(...c);
	}
	#m(e, t) {
		let n = this.#e, r = n.label(e), i = f("button", {
			type: "button",
			class: `ls-pw-tile cat-${e.category}`,
			draggable: !0,
			"aria-label": r,
			disabled: !n.current?.view?.place
		}, f("span", {
			class: "ic",
			"aria-hidden": "true"
		}, e.glyph ? f("span", { class: is(e.glyph) }, e.glyph) : m(e.icon ?? "blocks")), f("span", {
			class: "nm",
			"aria-hidden": "true"
		}, r));
		return this.#l.set(i, {
			def: e,
			pack: t,
			label: r
		}), Eo(n, i, e);
	}
};
async function os(e, t) {
	if (!t) return null;
	let { def: n, pack: r, label: i } = t, a = null;
	try {
		a = await $o(e, n);
	} catch {
		a = null;
	}
	let o = n.template || n.custom ? `${r.name} · ${r.version}` : `${n.type} · ${r.name} ${r.version}`;
	return f("div", {}, f("div", { class: "lgc-hint-t" }, i), a ? f("div", {}, a) : null, f("div", { class: "lgc-hint-m" }, o));
}
// app/palette.js
var ss = "logicstudio.palette", cs = class {
	el;
	#e;
	#t;
	#n;
	#r = "";
	#i = {
		blocks: /* @__PURE__ */ new Set(),
		components: /* @__PURE__ */ new Set()
	};
	#a = /* @__PURE__ */ new Set();
	#o = /* @__PURE__ */ new WeakMap();
	constructor(e) {
		this.#n = e, this.#t = f("input", {
			type: "search",
			class: "ls-search",
			placeholder: E("palette.search"),
			"aria-label": E("palette.search")
		}), this.#t.addEventListener("input", () => {
			this.#r = this.#t.value.trim().toLowerCase(), this.#a.clear(), this.render();
		});
		let t = S.get(ss, {}) ?? {};
		for (let e of ["blocks", "components"]) Array.isArray(t[e]) && t[e].filter((e) => typeof e == "string").forEach((t) => this.#i[e].add(t));
		this.#e = f("div", { class: "ls-pal-list" }), this.el = f("div", { class: "ls-pal" }, this.#t, this.#e), ko(this.el, {
			find: (e) => e.target.closest?.(".ls-pal-it") ?? null,
			describe: (t) => os(e, this.#o.get(t)),
			layer: () => e.root
		});
	}
	get kind() {
		return this.#n.current?.kind === "window" ? "components" : "blocks";
	}
	#s() {
		return this.#r ? this.#a : this.#i[this.kind];
	}
	#c(e, t) {
		let n = this.#s();
		for (let r of e) t ? n.add(r) : n.delete(r);
		if (!this.#r) try {
			S.set(ss, {
				blocks: [...this.#i.blocks],
				components: [...this.#i.components]
			});
		} catch {}
		this.render();
	}
	#l(e, t, n) {
		let r = this.#n, i = f("button", {
			type: "button",
			class: `ls-pal-it cat-${e.category}${n ? " nested" : ""}`,
			draggable: !0,
			disabled: !r.current?.view?.place
		}, m(e.icon ?? "blocks"), f("span", {}, r.label(e)));
		return this.#o.set(i, {
			def: e,
			pack: t,
			label: r.label(e)
		}), Eo(r, i, e);
	}
	render() {
		let e = this.#n, t = this.kind, n = this.#r, r = So(yo(e, t).filter(({ def: t }) => bo(e, t, n)), t), i = [], a = this.#s(), o = r.map((e) => e.cat), s = wo(e);
		for (let { cat: n, items: c } of r) {
			let r = a.has(n), l = f("button", {
				type: "button",
				class: `ls-pal-cat cat-${n}${r ? " folded" : ""}`,
				"aria-expanded": String(!r),
				title: E(r ? "palette.expand" : "palette.collapse"),
				onclick: () => this.#c([n], !r)
			}, f("span", {
				class: "tw",
				"aria-hidden": "true"
			}, r ? "▸" : "▾"), f("i", { class: "sw" }), f("span", { class: "nm" }, To(t, n)), f("span", { class: "n" }, String(c.length)));
			if (l.addEventListener("contextmenu", (e) => {
				e.preventDefault();
				let t = l.getBoundingClientRect();
				b(e.clientX || t.left + 24, e.clientY || t.bottom, [
					{
						label: E(r ? "palette.expand" : "palette.collapse"),
						icon: r ? "plus" : "minus",
						action: () => this.#c([n], !r)
					},
					{
						label: E("palette.collapseAll"),
						disabled: o.every((e) => a.has(e)),
						action: () => this.#c(o, !0)
					},
					{
						label: E("palette.expandAll"),
						disabled: !o.some((e) => a.has(e)),
						action: () => this.#c(o, !1)
					}
				]);
			}), i.push(l), r) continue;
			let u = Co(e, c);
			if (!u) {
				for (let { def: e, pack: t } of c.sort(s)) i.push(this.#l(e, t, !1));
				continue;
			}
			let d = u.map((e) => `${n}/${e.id}`);
			for (let e of u) {
				let t = `${n}/${e.id}`, r = a.has(t), o = f("button", {
					type: "button",
					class: `ls-pal-sub cat-${n}${r ? " folded" : ""}`,
					"aria-expanded": String(!r),
					title: E(r ? "palette.expand" : "palette.collapse"),
					onclick: () => this.#c([t], !r)
				}, f("span", {
					class: "tw",
					"aria-hidden": "true"
				}, r ? "▸" : "▾"), f("span", { class: "nm" }, e.label), f("span", { class: "n" }, String(e.items.length)));
				if (o.addEventListener("contextmenu", (e) => {
					e.preventDefault();
					let n = o.getBoundingClientRect();
					b(e.clientX || n.left + 24, e.clientY || n.bottom, [
						{
							label: E(r ? "palette.expand" : "palette.collapse"),
							icon: r ? "plus" : "minus",
							action: () => this.#c([t], !r)
						},
						{
							label: E("palette.collapseSubs"),
							disabled: d.every((e) => a.has(e)),
							action: () => this.#c(d, !0)
						},
						{
							label: E("palette.expandSubs"),
							disabled: !d.some((e) => a.has(e)),
							action: () => this.#c(d, !1)
						}
					]);
				}), i.push(o), !r) for (let { def: t, pack: n } of e.items.sort(s)) i.push(this.#l(t, n, !0));
			}
		}
		i.length || i.push(f("p", { class: "ls-empty" }, e.engineError ? E("palette.noEngine") : E(n ? "palette.noMatch" : "palette.empty"))), e.engineError || i.push(f("button", {
			type: "button",
			class: "ls-pal-more",
			onclick: () => e.openMarket()
		}, m("plus"), E("palette.more"))), this.#e.replaceChildren(...i);
	}
}, ls = 10485760, us = null, ds = new class extends t {
	get kind() {
		return us?.kind ?? null;
	}
	get() {
		return us ? JSON.parse(JSON.stringify(us)) : null;
	}
	set(e, t = e) {
		us = JSON.parse(JSON.stringify(e)), this.emit("change");
		try {
			let { kind: e, content: n, uses: r, consoles: i, resources: a, texts: o } = t, s = `${JSON.stringify({
				format: D.clipboard,
				kind: e,
				content: n,
				uses: r,
				consoles: i,
				resources: a,
				texts: o
			}, null, 2)}\n`;
			s.length <= ls && navigator.clipboard?.writeText(s).catch(() => {});
		} catch {}
	}
}(), fs = class {
	el;
	canvas;
	doc;
	name;
	test = null;
	#e;
	#t = {
		maxBlocks: 200,
		maxLinks: 600
	};
	#n = null;
	constructor(e, t, n, { test: r = null } = {}) {
		this.#e = e, this.doc = t, this.name = n, this.test = r, this.#n = Promise.all(this.#i().map((t) => e.ws.doc(t).catch(() => null))).catch(() => null), this.canvas = new mt({
			schema: t,
			catalog: e.catalog,
			lang: T.lang,
			componentOf: (e) => this.componentOf(e),
			labels: {
				error: E("port.error"),
				missing: E("block.missing"),
				run: E("group.run"),
				group: E("group.name"),
				blocks: E("group.blocks"),
				thread: E("group.thread"),
				collapse: E("group.collapse"),
				runOff: E("group.runOff"),
				instead: E("test.instead")
			},
			...e.linkDisplay,
			blockClass: r ? (e) => r.blockClass(e.id) : null,
			clipboard: {
				write: (e) => this.#a(e),
				read: () => this.#o(),
				has: () => ds.kind === "fragment"
			}
		}), this.el = f("div", { class: `ls-editor ls-schema${r ? " ls-ts-view" : ""}` }, r ? r.banner : null, this.canvas.el), this.canvas.on("select", () => {
			let t = this.canvas.selection;
			t.blocks.length + t.links.length + t.groups.length && e.reveal("right"), e.inspector.render(), e.refreshBar();
		}), this.canvas.on("open", ({ id: e }) => this.open(e)), this.canvas.on("contextmenu", (e) => this.#u(e)), this.canvas.on("linkDrop", (e) => this.#p(e)), this.canvas.on("view", () => e.renderStatus()), t.on("change", () => {
			e.inspector.render(), e.renderStatus();
		}), this.el.addEventListener("dragover", (e) => {
			e.dataTransfer.types.includes("application/x-logicstudio-item") && (e.preventDefault(), e.dataTransfer.dropEffect = "copy");
		}), this.el.addEventListener("drop", (t) => {
			let n = t.dataTransfer.getData(_o), r = n && e.itemDef(n, "blocks");
			r && (t.preventDefault(), this.place(r, this.canvas.toWorld(t.clientX, t.clientY)));
		}), this.#r(), requestAnimationFrame(() => {
			t.data.blocks.length && t.data.view?.zoom || this.canvas.fit();
		});
	}
	get selection() {
		return this.canvas.selection;
	}
	async #r() {
		let e = this.#e.ws;
		if (e?.project) {
			for (let t of this.#i()) await e.doc(t).catch(() => null);
			this.canvas.refresh(!0);
		}
	}
	#i() {
		let e = this.#e.ws;
		return e?.project ? e.windowNames({ tests: !!this.test }).map((t) => e.windowPath(t)).filter(Boolean) : [];
	}
	componentOf(e) {
		let t = this.#e.ws, n = t?.project ? t.windowPath(e.config.window) : null, r = (n ? t.loaded(n) : null)?.find(e.config.component)?.node;
		return r ? {
			def: this.#e.componentDef(r.type),
			added: r.added ?? {
				inputs: [],
				outputs: []
			}
		} : null;
	}
	setCatalog(e) {
		this.canvas.setCatalog(e);
	}
	show() {
		this.canvas.el.focus({ preventScroll: !0 });
	}
	destroy() {
		this.canvas.destroy(), this.test?.destroy();
	}
	place(e, t = null) {
		if (e?.template) return this.insertTemplate(e.template, t), null;
		if (this.doc.data.blocks.length >= this.#t.maxBlocks) return y(this.#e.win, {
			icon: "warning",
			title: E("limit.blocks", { n: this.#t.maxBlocks })
		}), null;
		let n = e?.custom ? this.#e.blockDef(e.custom.type) : e;
		if (!n) return null;
		if (e?.custom && this.#e.ws?.project && V.ensureInProject(this.#e.ws, e.custom.id).catch(() => {}), da(n.type)) {
			let r = {
				type: n.type,
				config: e.custom ? JSON.parse(JSON.stringify(e.custom.config)) : Object.fromEntries((n.config ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default]))
			};
			return ha(r, String(r.config.script ?? "")), this.canvas.place(n, t, {
				config: r.config,
				added: r.added
			});
		}
		return this.canvas.place(e, t);
	}
	setLimits(e) {
		this.#t = {
			...this.#t,
			...e
		};
	}
	#a(e) {
		let t = this.#e, { tpl: n } = xr(t, e, {
			schemaDoc: this.doc,
			secrets: !0
		}), { tpl: r } = xr(t, e, { schemaDoc: this.doc });
		ds.set(n, r);
	}
	#o() {
		let e = ds.kind === "fragment" ? ds.get() : null;
		return e ? this.#s(Fr(e), e.consoles) : null;
	}
	#s(e, t = []) {
		return this.doc.data.blocks.length + e.blocks.length > this.#t.maxBlocks ? (y(this.#e.win, {
			icon: "warning",
			title: E("limit.blocks", { n: this.#t.maxBlocks })
		}), null) : (Nr(Or(this.#e, this.doc, e, t)), e);
	}
	async insertTemplate(e, t = null) {
		if (!this.canvas.readOnly) try {
			let n = await P.read(e.id);
			if (n.kind !== "fragment" && n.kind !== "schema") return;
			await this.#n;
			let r = this.#s(Fr(n), n.consoles);
			r && this.canvas.paste(r, t);
		} catch (e) {
			y(this.#e.win, {
				icon: "error",
				title: E("tpl.useFailed"),
				text: e.message
			});
		}
	}
	get hasSelection() {
		let e = this.canvas.selection;
		return e.blocks.length + e.groups.length > 0;
	}
	copy() {
		this.canvas.copySelection(), this.#e.refreshBar();
	}
	cut() {
		this.canvas.cutSelection(), this.#e.refreshBar();
	}
	paste(e = null) {
		this.canvas.paste(null, e);
	}
	saveSelectionAsTemplate() {
		this.hasSelection && Ra(this.#e, {
			kind: "fragment",
			editor: this
		});
	}
	saveAsTemplate() {
		Ra(this.#e, {
			kind: "schema",
			doc: this.doc,
			name: this.name
		});
	}
	#c(e = null) {
		let t = this.canvas.readOnly, n = this.hasSelection;
		return [
			{
				label: E("clip.cut"),
				icon: "cut",
				shortcut: "Ctrl+X",
				disabled: t || !n,
				action: () => this.cut()
			},
			{
				label: E("clip.copy"),
				icon: "copy",
				shortcut: "Ctrl+C",
				disabled: !n,
				action: () => this.copy()
			},
			{
				label: E("clip.paste"),
				icon: "paste",
				shortcut: "Ctrl+V",
				disabled: !this.canvas.canPaste,
				action: () => this.paste(e)
			}
		];
	}
	statusText() {
		return E("status.schema", {
			blocks: this.doc.data.blocks.length,
			maxBlocks: this.#t.maxBlocks,
			links: this.doc.data.links.length,
			maxLinks: this.#t.maxLinks,
			zoom: Math.round(this.canvas.view.zoom * 100)
		});
	}
	mirrorable() {
		return this.canvas.selection.blocks.filter((e) => {
			let t = this.doc.block(e);
			return t && this.#e.blockDef(t.type)?.role !== "drawing";
		});
	}
	mirror() {
		let e = this.mirrorable();
		e.length && !this.canvas.readOnly && this.doc.setMirror(e);
	}
	alignItems() {
		let e = this.canvas.selection.blocks.length, t = (e, t = !1) => ({
			label: E(`align.${e}`),
			disabled: t,
			action: () => this.align(e)
		});
		return [
			t("left"),
			t("center"),
			t("right"),
			t("spreadX", e < 3),
			"-",
			t("top"),
			t("middle"),
			t("bottom"),
			t("spreadY", e < 3)
		];
	}
	align(e) {
		let t = this.canvas.selection.blocks.map((e) => {
			let t = this.doc.block(e), n = this.canvas.el.querySelector(`.lgc-block[data-id="${CSS.escape(e)}"]`);
			return t && {
				id: e,
				x: t.x,
				y: t.y,
				w: n?.offsetWidth ?? 160,
				h: n?.offsetHeight ?? 80
			};
		}).filter(Boolean);
		if (t.length < 2 || this.canvas.readOnly) return;
		let n = Math.min(...t.map((e) => e.x)), r = Math.max(...t.map((e) => e.x + e.w)), i = Math.min(...t.map((e) => e.y)), a = Math.max(...t.map((e) => e.y + e.h)), o = Object.fromEntries(t.map((e) => [e.id, [e.x, e.y]])), s = (e, n, r, i) => {
			if (t.length < 3) return;
			let a = [...t].sort((t, n) => t[e] - n[e]), s = (i - r - a.reduce((e, t) => e + t[n], 0)) / (a.length - 1), c = r;
			for (let t of a) o[t.id][e === "x" ? 0 : 1] = c, c += t[n] + s;
		};
		for (let s of t) {
			let t = o[s.id];
			e === "left" ? t[0] = n : e === "center" ? t[0] = (n + r - s.w) / 2 : e === "right" ? t[0] = r - s.w : e === "top" ? t[1] = i : e === "middle" ? t[1] = (i + a - s.h) / 2 : e === "bottom" && (t[1] = a - s.h);
		}
		e === "spreadX" && s("x", "w", n, r), e === "spreadY" && s("y", "h", i, a);
		let c = t.filter((e) => Math.round(o[e.id][0]) !== e.x || Math.round(o[e.id][1]) !== e.y);
		c.length && this.doc.place(Object.fromEntries(c.map((e) => [e.id, o[e.id]])));
	}
	open(e) {
		let t = this.doc.block(e), n = t && this.#e.blockDef(t.type);
		if (da(t?.type)) this.#e.openScript(this, e);
		else if (n?.role === "component") {
			let e = this.#e.ws?.project ? this.#e.ws.windowPath(t.config.window) : null;
			e && this.#e.openElement("windows", e);
		}
	}
	#l(e, t) {
		let n = this.test;
		if (!n || !e || t?.role === "drawing") return [];
		let r = [];
		if (n.isReplaced(e.id)) r.push({
			label: E("test.restore"),
			icon: "undo",
			action: () => n.restore(e.id)
		});
		else if (n.isReal(e.id) && !t?.role) {
			let i = Ea(this.#e), a = so(this.#e, e.type);
			r.push({
				label: E("test.replace"),
				icon: "sync",
				disabled: !i.length && !a.length,
				items: [
					...a.map((t) => ({
						label: t.label,
						icon: t.icon,
						action: () => n.replace(e.id, t)
					})),
					...a.length && i.length ? ["-"] : [],
					...i.map((t) => ({
						label: this.#e.label(t),
						icon: t.icon,
						action: () => n.replace(e.id, t)
					}))
				]
			}), t?.effects?.length && r.push({
				label: E(n.isKept(e.id) ? "test.unkeep" : "test.keep"),
				icon: n.isKept(e.id) ? "lockOpen" : "lock",
				action: () => n.toggleKeep(e.id)
			});
		}
		return r.length && r.push("-"), r;
	}
	#u(e) {
		let t = [], n = this.canvas.selection;
		if (e.kind === "block") {
			let r = this.doc.block(e.id), i = this.#e.blockDef(r?.type);
			t.push(...this.#l(r, i)), r?.type === "test.probe" && this.#e.runner.testPath && t.push({
				label: E("tpan.forceProbe"),
				icon: "link",
				action: () => this.#e.runner.panel.forceProbe(this.test?.schema ?? this.name, r.id)
			}, "-"), t.push(...this.#c()), t.push({
				label: E("menu.duplicate"),
				icon: "copy",
				shortcut: "Ctrl+D",
				action: () => this.canvas.duplicateSelection()
			}), i?.role === "drawing" ? t.push({
				label: E("menu.editText"),
				icon: "pencil",
				disabled: this.canvas.readOnly,
				action: () => this.canvas.editText(e.id)
			}) : t.push({
				label: E("menu.label"),
				icon: "pencil",
				action: () => this.rename(e.id)
			}), i?.role !== "drawing" && t.push({
				label: E("menu.mirror"),
				icon: "mirror",
				disabled: this.canvas.readOnly,
				action: () => this.mirror()
			}), t.push(...this.#d(n.blocks)), n.blocks.length > 1 && !this.canvas.readOnly && t.push({
				label: E("tb.align"),
				icon: "cols",
				items: this.alignItems()
			}), i?.role === "component" && t.push({
				label: E("menu.openWindow"),
				icon: "window",
				action: () => this.open(e.id)
			}), da(r?.type) && (t.push({
				label: E("script.edit"),
				icon: "code",
				action: () => this.open(e.id)
			}), t.push({
				label: E("custom.saveAs"),
				icon: "save",
				action: () => co(this.#e, this.doc, e.id)
			})), t.push({
				label: E("tpl.saveSelection"),
				icon: "template",
				action: () => this.saveSelectionAsTemplate()
			}), t.push({
				label: E("menu.docs"),
				icon: "help",
				shortcut: "F1",
				action: () => this.#e.showDoc(Jo(this.#e, r, (e) => this.componentOf(e)))
			}), t.push("-"), t.push({
				label: E(n.blocks.length > 1 ? "menu.removeBlocks" : "menu.removeBlock", { n: n.blocks.length }),
				icon: "trash",
				danger: !0,
				shortcut: "Canc",
				action: () => this.canvas.removeSelection()
			});
		} else e.kind === "group" ? (t.push(...this.#c()), t.push("-"), t.push(...this.#f(e.id))) : e.kind === "link" ? (this.#e.runner.testPath && t.push({
			label: E("tpan.forceLinkMenu"),
			icon: "link",
			action: () => this.#e.runner.panel.forcePrompt(this.test?.schema ?? this.name, e.link)
		}, "-"), this.test && (t.push({
			label: E("test.addProbe"),
			icon: "eye",
			action: () => this.test.addOnLink(e.link, "test.probe")
		}), t.push({
			label: E("test.addCheck"),
			icon: "check",
			action: () => this.test.addOnLink(e.link, "test.check")
		}), t.push("-")), t.push({
			label: E("menu.docs"),
			icon: "help",
			action: () => this.#e.showDoc("ide/links")
		}), t.push("-"), t.push({
			label: E("menu.removeLink"),
			icon: "trash",
			danger: !0,
			shortcut: "Canc",
			action: () => this.canvas.removeSelection()
		})) : (t.push({
			label: E("menu.addHere"),
			icon: "plus",
			action: () => this.#p({
				world: e.world,
				clientX: e.clientX,
				clientY: e.clientY
			})
		}), t.push({
			label: E("clip.pasteHere"),
			icon: "paste",
			shortcut: "Ctrl+V",
			disabled: !this.canvas.canPaste,
			action: () => this.paste(e.world)
		}), t.push({
			label: E("menu.selectAll"),
			shortcut: "Ctrl+A",
			action: () => this.canvas.selectAll()
		}), t.push({
			label: E("tb.fit"),
			icon: "fit",
			action: () => this.canvas.fit()
		}), t.push("-"), t.push({
			label: E("menu.docsSchema"),
			icon: "help",
			shortcut: "F1",
			action: () => this.#e.showDoc("ide/schemas")
		}));
		b(e.clientX, e.clientY, t);
	}
	labelTarget() {
		let e = this.canvas.selection.blocks, t = e.length === 1 ? this.doc.block(e[0]) : null;
		return t && this.#e.blockDef(t.type)?.role !== "drawing" ? t.id : null;
	}
	freeSelected() {
		return this.canvas.selection.blocks.filter((e) => !this.doc.groupOf(e));
	}
	#d(e) {
		if (this.canvas.readOnly) return [];
		let t = e.filter((e) => !this.doc.groupOf(e)), n = [];
		if (t.length) {
			n.push({
				label: E("group.make"),
				icon: "group",
				shortcut: "Ctrl+G",
				action: () => this.canvas.groupSelection()
			});
			let e = this.doc.groups;
			e.length && n.push({
				label: E("group.addTo"),
				icon: "group",
				items: e.map((e) => ({
					label: e.name,
					action: () => this.doc.addToGroup(e.id, t)
				}))
			});
		}
		return t.length < e.length && n.push({
			label: E("group.takeOut"),
			icon: "arrowLeft",
			action: () => this.doc.removeFromGroup(e)
		}), n;
	}
	#f(e) {
		let t = this.doc.group(e);
		if (!t) return [];
		let n = this.canvas.readOnly;
		return [
			{
				label: E(t.collapsed ? "group.expand" : "group.collapse"),
				icon: t.collapsed ? "plus" : "minus",
				disabled: n,
				action: () => this.doc.setGroup(e, { collapsed: !t.collapsed })
			},
			{
				label: E("group.rename"),
				icon: "pencil",
				disabled: n,
				action: () => this.renameGroup(e)
			},
			{
				label: E("group.threadToggle"),
				icon: t.thread ? "check" : "chip",
				disabled: n,
				action: () => this.doc.setGroup(e, { thread: !t.thread })
			},
			{
				label: E("menu.duplicate"),
				icon: "copy",
				shortcut: "Ctrl+D",
				disabled: n,
				action: () => this.canvas.duplicateSelection()
			},
			{
				label: E("group.ungroup"),
				icon: "group",
				shortcut: "Ctrl+Shift+G",
				disabled: n,
				action: () => this.canvas.ungroupSelection()
			},
			{
				label: E("tpl.saveSelection"),
				icon: "template",
				action: () => this.saveSelectionAsTemplate()
			},
			{
				label: E("menu.docs"),
				icon: "help",
				shortcut: "F1",
				action: () => this.#e.showDoc("ide/groups")
			},
			"-",
			{
				label: E("group.remove"),
				icon: "trash",
				danger: !0,
				shortcut: "Canc",
				disabled: n,
				action: () => this.canvas.removeSelection()
			}
		];
	}
	async renameGroup(e) {
		let t = this.doc.group(e), n = await y(this.#e.win, {
			icon: "pencil",
			title: E("group.rename"),
			fields: [{
				name: "name",
				label: E("inspector.name"),
				value: t?.name ?? "",
				maxLength: 80
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.ok"),
				primary: !0
			}]
		});
		n?.button === "ok" && String(n.values.name ?? "").trim() && this.doc.setGroup(e, { name: String(n.values.name) });
	}
	async rename(e) {
		let t = this.doc.block(e), n = await y(this.#e.win, {
			icon: "pencil",
			title: E("menu.label"),
			text: E("menu.labelText"),
			fields: [{
				name: "label",
				label: E("inspector.label"),
				value: t?.label ?? "",
				maxLength: 80
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.ok"),
				primary: !0
			}]
		});
		n?.button === "ok" && this.doc.setLabel(e, String(n.values.label ?? "").trim());
	}
	#p({ from: e = null, world: t, clientX: n, clientY: r }) {
		let i = this.#e, a = null;
		if (e) {
			let t = this.doc.block(e[0]), n = i.blockDef(t?.type);
			a = n ? Se(t, n).outputs.find((t) => t.name === e[1])?.type ?? "any" : "any";
		}
		let o = this.#m(t, e && {
			from: e,
			fromType: a
		});
		o.length && b(n, r, o);
	}
	#m(e, t) {
		let n = this.#e, { from: r = null, fromType: i = null } = t ?? {}, a = (n.catalog?.packages ?? []).flatMap((e) => e.blocks).filter((e) => (!e.role || e.role === "schemaOut") && (!e.testOnly || this.test)).filter((e) => !r || e.inputs.some((e) => Ae(i, e.type ?? "any"))), o = /* @__PURE__ */ new Map();
		for (let e of a) (o.get(e.category) ?? o.set(e.category, []).get(e.category)).push(e);
		return [...o].map(([t, a]) => ({
			label: E(`cat.blocks.${t}`) ?? t,
			items: a.sort((e, t) => n.label(e).localeCompare(n.label(t))).map((t) => ({
				label: n.label(t),
				icon: t.icon,
				action: () => {
					let n = this.place(t, e);
					if (!n || !r) return;
					let a = t.inputs.find((e) => Ae(i, e.type ?? "any"));
					a && this.doc.connect(r, [n, a.name]);
				}
			}))
		}));
	}
	linksOf(e) {
		let t = new Set(e);
		return this.doc.data.links.filter((e) => t.has(e.from[0]) || t.has(e.to[0])).map(Ie);
	}
}, ps = 400, ms = "  ", hs = class {
	el;
	doc;
	blockId;
	schemaView;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s = null;
	#c = [];
	#l = null;
	#u = null;
	constructor(e, t, n) {
		this.#e = e, this.schemaView = t, this.doc = t.doc, this.blockId = n, this.#t = f("textarea", {
			class: "ls-code-ta",
			spellcheck: "false",
			autocomplete: "off",
			autocapitalize: "off",
			wrap: "off",
			"aria-label": E("script.editor")
		}), this.#n = f("pre", {
			class: "ls-code-hl",
			"aria-hidden": "true"
		}), this.#r = f("div", {
			class: "ls-code-gutter",
			"aria-hidden": "true"
		}), this.#a = f("div", {
			class: "ls-code-pop",
			role: "listbox",
			hidden: !0
		}), this.#i = f("div", {
			class: "ls-code-problems",
			role: "status"
		}), this.#o = f("div", { class: "ls-code-status" });
		let r = f("div", { class: "ls-code-wrap" }, this.#n, this.#t, this.#a);
		this.el = f("div", { class: "ls-editor ls-script" }, f("div", { class: "ls-code" }, this.#r, r), this.#i, this.#o), this.#t.value = this.block?.config?.script ?? "", this.#u = this.#t.value, this.#t.addEventListener("input", () => {
			this.#m(), this.#f(), this.#S(!1);
		}), this.#t.addEventListener("scroll", () => this.#h()), this.#t.addEventListener("keydown", (e) => this.#v(e)), this.#t.addEventListener("click", () => {
			this.#T(), this.#_();
		}), this.#t.addEventListener("keyup", () => this.#_()), this.#t.addEventListener("blur", () => {
			setTimeout(() => this.#T(), 150), this.#p();
		});
		let i = () => this.#d();
		this.doc.on("change", i), this.#c.push(() => this.doc.off("change", i)), this.#m(), this.#g();
	}
	get block() {
		return this.doc.block(this.blockId);
	}
	get kind() {
		return fa(this.block?.type) ?? "ls";
	}
	get title() {
		let e = this.block;
		return e?.label || e?.config?.custom?.name || this.#e.label(this.#e.blockDef(e?.type)) || this.blockId;
	}
	destroy() {
		this.#p();
		for (let e of this.#c) e();
		clearTimeout(this.#s);
	}
	hide() {
		this.#p(), this.#T();
	}
	focus() {
		this.#t.focus();
	}
	#d() {
		let e = this.block;
		if (!e) {
			this.#e.closeTab?.(this.#e.tabs.find((e) => e.view === this)?.key);
			return;
		}
		let t = e.config?.script ?? "";
		if (this.#s || t === this.#t.value) return;
		let n = this.#t.selectionStart;
		this.#t.value = t, this.#u = t, this.#t.selectionStart = this.#t.selectionEnd = Math.min(n, t.length), this.#m(), this.#g();
	}
	#f() {
		clearTimeout(this.#s), this.#s = setTimeout(() => this.#p(), ps);
	}
	#p() {
		clearTimeout(this.#s), this.#s = null;
		let e = this.#t.value;
		if (e === this.#u || !this.block) {
			this.#g();
			return;
		}
		this.#u = e;
		let t = Math.min(32, this.#e.limits?.maxAddedPorts ?? 32);
		this.doc.edit("script", (n) => {
			let r = n.blocks.find((e) => e.id === this.blockId);
			if (!r) return;
			let i = JSON.parse(JSON.stringify(r.added ?? {
				inputs: [],
				outputs: []
			}));
			ha(r, e, { limit: t });
			let a = ga(i, r.added);
			if (a.length) {
				let e = new Set(a.filter((e) => e.side === "inputs").map((e) => e.id)), t = new Set(a.filter((e) => e.side === "outputs").map((e) => e.id));
				n.links = n.links.filter((n) => !(n.to[0] === this.blockId && e.has(n.to[1])) && !(n.from[0] === this.blockId && t.has(n.from[1])));
			}
		}), this.#g();
	}
	#m() {
		let e = this.#t.value, t = [], n = 0;
		for (let r of sa(e, { lang: this.kind })) r.from > n && t.push(document.createTextNode(e.slice(n, r.from))), t.push(f("span", { class: `tk-${r.kind}` }, e.slice(r.from, r.to))), n = r.to;
		n < e.length && t.push(document.createTextNode(e.slice(n))), t.push(document.createTextNode("\n")), this.#n.replaceChildren(...t);
		let r = e.split("\n").length;
		this.#r.childElementCount !== r && this.#r.replaceChildren(...Array.from({ length: r }, (e, t) => f("div", {}, String(t + 1)))), this.#h(), this.#_();
	}
	#h() {
		this.#n.scrollTop = this.#t.scrollTop, this.#n.scrollLeft = this.#t.scrollLeft, this.#r.scrollTop = this.#t.scrollTop;
	}
	#g() {
		let e = this.#t.value, t = this.kind === "ls" ? ea(e, { lang: T.lang }).errors : Mi(e, {
			lang: "lua",
			messages: T.lang
		}).errors;
		this.errors = t;
		let n = new Set(t.map((e) => e.line));
		[...this.#r.children].forEach((e, t) => e.classList.toggle("err", n.has(t + 1))), this.#i.replaceChildren(...t.length ? t.slice(0, 20).map((e) => f("button", {
			type: "button",
			class: "ls-code-err",
			onclick: () => this.goTo(e.line, e.col)
		}, m("warning"), f("span", {}, E("script.line", { line: e.line })), f("span", {}, e.text ?? e.message))) : [f("span", { class: "ls-hint" }, m("check"), this.kind === "ls" ? E("script.ok") : E("script.okLua"))]), this.#_(), this.#e.renderStatus?.();
	}
	#_() {
		let e = this.#t.value.slice(0, this.#t.selectionStart), t = e.split("\n").length, n = e.length - e.lastIndexOf("\n"), r = this.errors?.length ?? 0;
		this.#o.replaceChildren(f("span", {}, E("script.pos", {
			line: t,
			col: n
		})), f("span", {}, this.kind === "ls" ? "Logic Script" : "Lua 5.4"), f("span", { class: r ? "err" : "" }, r ? E("script.problems", { n: r }) : E("script.noProblems")));
	}
	goTo(e, t = 1) {
		let n = this.#t.value.split("\n").slice(0, Math.max(0, e - 1)).reduce((e, t) => e + t.length + 1, 0) + Math.max(0, t - 1);
		this.#t.focus(), this.#t.selectionStart = this.#t.selectionEnd = Math.min(n, this.#t.value.length);
		let r = parseFloat(getComputedStyle(this.#t).lineHeight) || 18;
		this.#t.scrollTop = Math.max(0, (e - 4) * r), this.#h(), this.#_();
	}
	addDeclaration(e) {
		let t = this.#t.value, n = t.split("\n"), r = this.kind === "lua", i = r ? /^--\s*@(input|output|param)\b/ : /^(input|output|param)\b/, a = -1;
		n.forEach((e, t) => {
			i.test(e) && (a = t);
		});
		let o = Mi(t, { lang: this.kind }), s = new Set([
			...o.inputs,
			...o.outputs,
			...o.params
		].map((e) => e.name)), c = {
			input: "value",
			output: "result",
			param: "setting"
		}[e], l = c;
		for (let e = 2; s.has(l); e++) l = `${c}${e}`;
		let u = e === "param" ? `${r ? "-- @" : ""}param ${l} number = 0` : `${r ? "-- @" : ""}${e} ${l} any`;
		n.splice(a + 1, 0, u), this.#t.value = n.join("\n"), this.#m(), this.#p(), this.goTo(a + 2, u.indexOf(l) + 1), this.#t.setSelectionRange(this.#t.selectionStart, this.#t.selectionStart + l.length);
	}
	#v(e) {
		if (!this.#a.hidden) {
			let t = [...this.#a.children], n = t.findIndex((e) => e.classList.contains("on"));
			if (e.key === "ArrowDown" || e.key === "ArrowUp") {
				e.preventDefault();
				let r = (n + (e.key === "ArrowDown" ? 1 : -1) + t.length) % t.length;
				t.forEach((e, t) => e.classList.toggle("on", t === r)), t[r]?.scrollIntoView({ block: "nearest" });
				return;
			}
			if (e.key === "Enter" || e.key === "Tab") {
				e.preventDefault(), this.#w(t[Math.max(0, n)]?.dataset.value);
				return;
			}
			if (e.key === "Escape") {
				e.preventDefault(), e.stopPropagation(), this.#T();
				return;
			}
		}
		if ((e.ctrlKey || e.metaKey) && e.key === " ") e.preventDefault(), this.#S(!0);
		else if (e.key === "Tab" && !e.ctrlKey && !e.altKey) e.preventDefault(), this.#y(ms);
		else if (e.key === "Enter" && !e.ctrlKey && !e.altKey) {
			e.preventDefault();
			let t = this.#t.value.slice(0, this.#t.selectionStart), n = t.slice(t.lastIndexOf("\n") + 1), r = n.match(/^\s*/)[0], i = /\{\s*$/.test(n) || this.kind === "lua" && /\b(then|do|function\b.*\))\s*$/.test(n);
			this.#y(`\n${r}${i ? ms : ""}`);
		}
	}
	#y(e) {
		let t = this.#t, { selectionStart: n, selectionEnd: r } = t;
		t.setRangeText(e, n, r, "end"), this.#m(), this.#f();
	}
	#b() {
		let e = this.#t.value.slice(0, this.#t.selectionStart).match(/((?:in|out|input|output|param|on)\.)?([A-Za-z_][A-Za-z0-9_]*)?$/);
		return {
			prefix: e?.[1] ?? "",
			word: e?.[2] ?? "",
			from: this.#t.selectionStart - (e?.[0]?.length ?? 0)
		};
	}
	#x({ prefix: e, word: t }) {
		let n = this.kind === "lua", r = {
			...n ? {} : ta(this.#t.value),
			...Mi(this.#t.value, { lang: this.kind })
		}, i = [], a = (e, t) => i.push({
			value: e,
			note: t
		});
		e === "in." || e === "input." || n && e === "on." ? r.inputs.forEach((t) => a(`${e}${t.name}`, E("script.kind.input", { type: t.type }))) : e === "out." || e === "output." ? r.outputs.forEach((t) => a(`${e}${t.name}`, E("script.kind.output", { type: t.type }))) : e === "param." ? r.params.forEach((e) => a(`param.${e.name}`, E("script.kind.param", { type: e.type }))) : (n || (r.inputs.forEach((e) => a(`in.${e.name}`, E("script.kind.input", { type: e.type }))), r.outputs.forEach((e) => a(`out.${e.name}`, E("script.kind.output", { type: e.type }))), r.params.forEach((e) => a(e.name, E("script.kind.param", { type: e.type })))), (r.states ?? []).forEach((e) => a(typeof e == "string" ? e : e.name, E("script.kind.state"))), (r.locals ?? []).forEach((e) => a(typeof e == "string" ? e : e.name, E("script.kind.local"))), (r.functions ?? []).forEach((e) => a(e.name, `fn(${[].concat(e.args ?? []).join(", ")})`)), n || (Vi.forEach((e) => a(e.name, `${e.name}(${e.args ?? ""}) — ${e[T.lang] ?? e.en ?? ""}`)), li.forEach((e) => a(e, E("script.kind.keyword")))));
		let o = `${e}${t}`.toLowerCase(), s = /* @__PURE__ */ new Set();
		return i.filter((e) => e.value.toLowerCase().startsWith(o) && e.value.toLowerCase() !== o && !s.has(e.value) && s.add(e.value)).slice(0, 40);
	}
	#S(e) {
		let t = this.#b();
		if (!e && !t.prefix && t.word.length < 2) {
			this.#T();
			return;
		}
		let n = this.#x(t);
		if (!n.length) {
			this.#T();
			return;
		}
		this.#l = t, this.#a.replaceChildren(...n.map((e, t) => f("div", {
			class: `ls-code-opt${t === 0 ? " on" : ""}`,
			role: "option",
			dataset: { value: e.value },
			onmousedown: (t) => {
				t.preventDefault(), this.#w(e.value);
			}
		}, f("span", { class: "v" }, e.value), f("small", {}, e.note))));
		let r = this.#t.value.slice(0, this.#t.selectionStart), i = r.split("\n").length - 1, a = r.length - r.lastIndexOf("\n") - 1, o = getComputedStyle(this.#t), s = parseFloat(o.lineHeight) || 18, c = this.#C(o);
		this.#a.style.left = `${Math.max(0, parseFloat(o.paddingLeft) + a * c - this.#t.scrollLeft)}px`, this.#a.style.top = `${parseFloat(o.paddingTop) + (i + 1) * s - this.#t.scrollTop + 2}px`, this.#a.hidden = !1;
	}
	#C(e) {
		if (this._cw) return this._cw;
		let t = f("span", { style: `font:${e.font};position:absolute;visibility:hidden;white-space:pre` }, "x".repeat(40));
		return document.body.append(t), this._cw = t.getBoundingClientRect().width / 40 || 7.2, t.remove(), this._cw;
	}
	#w(e) {
		let t = this.#l;
		this.#T(), e && t && (this.#t.setRangeText(e, t.from, this.#t.selectionStart, "end"), this.#m(), this.#f());
	}
	#T() {
		this.#a.hidden = !0, this.#l = null;
	}
}, gs = Object.freeze({
	toggle: le,
	checkbox: u,
	selectField: x,
	segmented: re,
	radios: te,
	swatches: ce,
	slider: se,
	textField: C,
	actionButton: o,
	busyButton: c
}), _s = class extends t {
	el;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o = /* @__PURE__ */ new Map();
	#s = null;
	#c = [];
	#l = "";
	constructor({ window: e, components: t, lang: n = "en", texts: r = {}, host: i = {}, mode: a = "live" } = {}) {
		super(), this.#e = e, this.#t = t instanceof Map ? t : new Map(Object.entries(t ?? {})), this.#n = n, this.#r = r ?? {}, this.#i = i ?? {}, this.#a = a, this.el = f("div", { class: `lui lui-${a}` }), this.render();
	}
	get mode() {
		return this.#a;
	}
	render(e = this.#e) {
		this.#e = e;
		let t = new Map([...this.#o].map(([e, t]) => [e, t.last]));
		this.#o.clear(), this.el.replaceChildren(this.#d(e.root, t));
	}
	elementOf(e) {
		return this.#o.get(e)?.el ?? null;
	}
	#u(e) {
		return typeof e == "string" && Object.hasOwn(this.#r, e) ? this.#r[e] : e;
	}
	#d(e, t) {
		let n = this.#t.get(e.type), r = String(e.type).split(".").pop().replace(/[^a-zA-Z0-9-]/g, "") || "c", i = f("div", {
			class: `lui-c lui-${r}`,
			dataset: {
				id: e.id,
				type: e.type
			}
		});
		if (e.layout && typeof e.layout == "object") {
			let t = (e, t = null) => Number.isFinite(Number(e)) ? Math.max(0, Math.min(1e4, Math.round(Number(e)))) : t, n = t(e.layout.x, 0), r = t(e.layout.y, 0), a = t(e.layout.w), o = t(e.layout.h);
			i.style.cssText = `left:${n}px;top:${r}px;${a ? `width:${a}px;` : ""}${o ? `height:${o}px;` : ""}`;
		}
		if (!n) return i.classList.add("lui-missing"), i.append(f("span", {}, m("warning"), e.type)), i;
		let a = {
			node: e,
			def: n,
			el: i,
			listeners: /* @__PURE__ */ new Map(),
			last: t?.get(e.id) ?? /* @__PURE__ */ new Map()
		};
		this.#o.set(e.id, a);
		let o = this, s = Object.freeze(ys(n, e.props)), c = Object.freeze({
			id: e.id,
			props: s,
			lang: this.#n,
			design: this.#a === "design",
			mode: this.#a,
			t: (e) => this.#u(e),
			h: f,
			icon: m,
			controls: gs,
			charts: { chart: l },
			host: this.#i,
			added: e.added ?? {
				inputs: [],
				outputs: []
			},
			send(t, r) {
				o.#a !== "design" && (o.emit("send", {
					component: e.id,
					port: t,
					value: r
				}), o.#s?.component(o.#l, e.id, t, r), t === n.actionPort && s.action && s.action.kind && s.action.kind !== "none" && o.emit("action", {
					component: e.id,
					action: s.action,
					values: {}
				}));
			},
			on(e, t) {
				let n = a.listeners.get(e) ?? a.listeners.set(e, /* @__PURE__ */ new Set()).get(e);
				return n.add(t), a.last.has(e) && t(a.last.get(e)), () => n.delete(t);
			},
			children(n = null) {
				let r = (e.children ?? []).map((e) => o.#d(e, t));
				return n && n.append(...r), r;
			}
		});
		try {
			n.render(i, c);
		} catch (t) {
			i.classList.add("lui-missing"), i.append(f("span", {}, m("error"), `${e.type}: ${t.message}`));
		}
		let u = (e) => {
			i.classList.toggle("lui-off", e === !1), i.inert = e === !1 && this.#a !== "design";
		}, d = (e) => {
			i.hidden = e === !1 && this.#a !== "design", i.classList.toggle("lui-hidden", e === !1);
		};
		return c.on("enabled", u), c.on("visible", d), s.enabled === !1 && u(!1), s.visible === !1 && d(!1), i;
	}
	deliver(e, t, n) {
		let r = this.#o.get(e);
		if (r) {
			r.last.set(t, n);
			for (let e of r.listeners.get(t) ?? []) try {
				e(n);
			} catch {}
		}
	}
	attach(e, t) {
		this.detach(), this.#s = e, this.#l = t;
		let n = `${t}:`, r = (e) => {
			for (let [t, r] of Object.entries(e ?? {})) {
				if (!t.startsWith(n)) continue;
				let e = t.slice(n.length), i = e.lastIndexOf(".");
				this.deliver(e.slice(0, i), e.slice(i + 1), r);
			}
		}, i = ({ ui: e }) => r(e), a = ({ window: e, component: n, port: r, value: i }) => {
			e === t && this.deliver(n, r, i);
		};
		e.on("hello", i), e.on("ui", a), this.#c = [() => e.off("hello", i), () => e.off("ui", a)], this.el.classList.add("lui-attached");
	}
	restore(e) {
		let t = `${this.#l}:`;
		for (let [n, r] of Object.entries(e ?? {})) {
			if (!n.startsWith(t)) continue;
			let e = n.slice(t.length), i = e.lastIndexOf(".");
			this.deliver(e.slice(0, i), e.slice(i + 1), r);
		}
	}
	detach() {
		this.#c.forEach((e) => e()), this.#c = [], this.#s = null, this.el.classList.remove("lui-attached");
	}
	destroy() {
		this.detach(), this.el.remove();
	}
};
function vs(e) {
	let t = {};
	for (let n of e.props ?? []) n.default !== void 0 && (t[n.key] = n.default);
	return t;
}
function ys(e, t) {
	let n = vs(e), r = t && typeof t == "object" ? t : {};
	for (let t of e.props ?? []) {
		if (!Object.hasOwn(r, t.key)) continue;
		let e = r[t.key];
		switch (t.type) {
			case "number": {
				let r = Number(e);
				if (e === null || e === "" || !Number.isFinite(r)) break;
				n[t.key] = Math.min(t.max ?? 1e9, Math.max(t.min ?? -1e9, r));
				break;
			}
			case "select":
				(t.options ?? []).map((e) => e && typeof e == "object" ? e.value : e).includes(e) && (n[t.key] = e);
				break;
			case "checkbox":
				n[t.key] = e === !0;
				break;
			case "action":
				e && typeof e == "object" && (n[t.key] = {
					kind: [
						"none",
						"open",
						"close"
					].includes(e.kind) ? e.kind : "none",
					...typeof e.window == "string" && { window: e.window.slice(0, 80) }
				});
				break;
			case "icon":
				typeof e == "string" && /^[a-zA-Z]{0,30}$/.test(e) && (n[t.key] = e);
				break;
			default: (typeof e == "string" || typeof e == "number") && (n[t.key] = String(e).slice(0, 4e3));
		}
	}
	return n;
}
Object.freeze([{
	name: "enabled",
	type: "bool",
	label: {
		en: "enabled",
		it: "abilitato"
	}
}, {
	name: "visible",
	type: "bool",
	label: {
		en: "visible",
		it: "visibile"
	}
}]);
// app/lib/ui/LogicConsole.js
var bs = class extends t {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = [];
	constructor(e) {
		super(), this.#e = e;
		let t = ({ consoles: e }) => {
			this.#t.clear();
			for (let t of e ?? []) this.#t.set(t.id, {
				...t,
				lines: t.lines ?? [],
				ask: t.ask ?? null
			});
			this.emit("change", { console: null });
			for (let e of this.#t.values()) e.ask && this.emit("ask", {
				console: e.id,
				ask: e.ask
			});
		}, n = (e) => {
			let t = this.#t.get(e.console);
			t && (e.event === "line" ? (t.lines.push(e.line), t.lines.length > 2e3 && t.lines.splice(0, t.lines.length - 2e3)) : e.event === "clear" ? t.lines = [] : e.event === "ask" ? (t.ask = e.ask, this.emit("ask", {
				console: t.id,
				ask: e.ask
			})) : e.event === "done" && (t.ask?.id === e.id && (t.ask = null), this.emit("done", { console: t.id })), this.emit("change", { console: t.id }));
		};
		e.on("hello", t), e.on("console", n), this.#n = [() => e.off("hello", t), () => e.off("console", n)];
	}
	list() {
		return [...this.#t.values()];
	}
	get(e) {
		return this.#t.get(e) ?? null;
	}
	asking() {
		return this.list().filter((e) => e.ask);
	}
	answer(e, t) {
		let n = this.#t.get(e);
		n?.ask && this.#e.answer(e, n.ask.id, String(t));
	}
	cancel(e) {
		let t = this.#t.get(e);
		t?.ask && this.#e.cancel(e, t.ask.id);
	}
	destroy() {
		this.#n.forEach((e) => e()), this.#n = [];
	}
}, xs = new Intl.DateTimeFormat(void 0, {
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit"
}), Ss = class {
	el;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l = !0;
	constructor(e, { console: t = "main", labels: n = {} } = {}) {
		this.#a = e, this.#o = t, this.#s = {
			hint: E("liveConsole.hint"),
			kinds: {
				text: E("liveConsole.text"),
				number: E("liveConsole.number"),
				bool: E("liveConsole.bool"),
				key: E("liveConsole.key")
			},
			...n
		}, this.#e = f("div", {
			class: "lgcon-lines",
			role: "log",
			"aria-live": "polite"
		}), this.#n = f("input", {
			type: "text",
			autocomplete: "off",
			spellcheck: !1,
			"aria-label": E("liveConsole.answer")
		}), this.#r = f("span", { class: "q" }), this.#i = f("span", { class: "h" }), this.#t = f("div", {
			class: "lgcon-in",
			hidden: !0
		}, this.#r, this.#n, this.#i), this.el = f("div", { class: "lgcon lgc-scope" }, this.#e, this.#t), this.#e.addEventListener("scroll", () => {
			this.#e.isConnected && this.#e.clientHeight && (this.#l = this.#u());
		});
		let r = typeof ResizeObserver == "function" ? new ResizeObserver(() => {
			this.#l && this.#d();
		}) : null;
		r?.observe(this.#e), this.#n.addEventListener("keydown", (t) => {
			let n = this.#f();
			n && (t.key === "Enter" ? (e.answer(n.id, this.#n.value), this.#n.value = "", t.preventDefault()) : t.key === "Escape" ? (e.cancel(n.id), this.#n.value = "", t.preventDefault()) : n.ask.kind === "key" && t.key.length === 1 && (e.answer(n.id, t.key), t.preventDefault()));
		});
		let i = ({ console: e }) => {
			(e === null || this.#o === null || e === this.#o) && this.render();
		};
		e.on("change", i), e.on("ask", i), e.on("done", i), this.#c = () => {
			e.off("change", i), e.off("ask", i), e.off("done", i), r?.disconnect();
		}, this.render();
	}
	show(e) {
		this.#o = e, this.render();
	}
	focus() {
		this.#t.hidden || this.#n.focus();
	}
	destroy() {
		this.#c(), this.el.remove();
	}
	#u() {
		return this.#e.scrollHeight - this.#e.scrollTop - this.#e.clientHeight <= 4;
	}
	#d() {
		this.#e.scrollTop = this.#e.scrollHeight;
	}
	#f() {
		if (this.#o !== null) {
			let e = this.#a.get(this.#o);
			return e?.ask ? e : null;
		}
		return this.#a.asking()[0] ?? null;
	}
	render() {
		let e = this.#o === null, t = e ? this.#a.list() : [this.#a.get(this.#o)].filter(Boolean), n = e ? t.flatMap((e) => e.lines.map((t) => ({
			l: t,
			c: e
		}))).sort((e, t) => e.l.at - t.l.at) : (t[0]?.lines ?? []).map((e) => ({
			l: e,
			c: t[0]
		}));
		this.#e.replaceChildren(...n.slice(-1e3).map(({ l: t, c: n }) => f("div", { class: `lgcon-line ${t.level}` }, f("span", { class: "t" }, xs.format(t.at)), e && !n.main ? f("span", {
			class: "src",
			style: `background:${n.color || "#6b7280"}`
		}, n.name) : null, t.text))), this.#l && this.#d();
		let r = this.#f();
		this.#t.hidden = !r, r && (this.#r.textContent = `${e && !r.main ? `[${r.name}] ` : ""}${r.ask.prompt || ""} ›`, this.#n.type = r.ask.secret ? "password" : "text", this.#n.placeholder = r.ask.fallback !== null && r.ask.fallback !== void 0 ? String(r.ask.fallback) : "", this.#i.textContent = `${this.#s.hint} · ${this.#s.kinds[r.ask.kind] ?? r.ask.kind}`);
	}
};
// app/fields.js
function Cs({ value: e = "", onChange: t, rows: n = 3, maxLength: r = 2e3, mono: i = !1, className: a = "", label: o } = {}) {
	let s = f("textarea", {
		class: [
			"ctl-text",
			i && "mono",
			a
		].filter(Boolean).join(" "),
		rows: n,
		spellcheck: "false",
		maxlength: r,
		"aria-label": o
	});
	return s.value = String(e ?? ""), s.addEventListener("change", () => t?.(s.value)), s;
}
function ws({ value: e = "", onChange: t } = {}) {
	let n = String(e ?? ""), r = /^#[0-9a-f]{6}$/i.test(n) ? n : /^#[0-9a-f]{3}$/i.test(n) ? `#${[...n.slice(1)].map((e) => e + e).join("")}` : "#808080", i = f("input", {
		type: "color",
		class: "ls-color-pick",
		title: E("field.pickColor"),
		"aria-label": E("field.pickColor")
	});
	i.value = r;
	let a = C({
		value: n,
		placeholder: E("field.themeColor"),
		maxLength: 60,
		onChange: (e) => t?.(e.trim())
	});
	return i.addEventListener("change", () => {
		a.value = i.value, t?.(i.value);
	}), f("div", { class: "ls-color" }, i, a);
}
// app/componentPorts.js
function Ts(e, t, n) {
	return Math.min(t?.grow?.[n]?.max ?? 0, e.limits?.maxAddedPorts ?? 32);
}
function Es(e, t) {
	let n = e.ws, r = n?.project ? n.windowPath(t) : null;
	return r ? n.loaded(r) : null;
}
function Ds(e) {
	for (let t of e.tabs ?? []) t.kind === "schema" && t.view?.canvas?.refresh(!0);
	e.inspector.render();
}
function Os(e, t, n, r, { disabled: i = !1 } = {}) {
	let a = [];
	for (let s of ["inputs", "outputs"]) {
		if (!r?.grow?.[s]) continue;
		let c = n.added?.[s]?.length ?? 0, l = Ts(e, r, s);
		a.push(o({
			label: E(s === "inputs" ? "inspector.addInput" : "inspector.addOutput"),
			icon: m("plus"),
			primary: !0,
			disabled: i || c >= l,
			onClick: () => {
				try {
					t.addPort(n.id, r, s, {
						limit: l,
						lang: T.lang
					});
				} catch (t) {
					y(e.win, {
						icon: "warning",
						title: t.message
					});
					return;
				}
				Ds(e);
			}
		})), a.push(f("span", { class: "ls-hint" }, E("inspector.addedCount", {
			n: c,
			max: l
		})));
	}
	return a.length ? [f("div", { class: "ls-insp-acts col" }, ...a), f("p", { class: "ls-hint" }, E("inspector.componentPortsHint"))] : [];
}
function ks(e, t, n, r, i, a, { disabled: o = !1 } = {}) {
	return r?.grow?.[i]?.name === "user" ? C({
		value: a.label,
		maxLength: 60,
		className: "ls-port-name",
		disabled: o,
		onChange: (r) => {
			t.renamePort(n.id, i, a.name, r), Ds(e);
		}
	}) : f("span", { class: "added" }, a.label);
}
function As(e, t, n, r, i, a, { disabled: o = !1 } = {}) {
	return f("button", {
		type: "button",
		class: "ls-link-btn danger",
		disabled: o,
		onclick: () => js(e, t, n, r, i, a)
	}, E("inspector.removePort"));
}
async function js(e, t, n, r, i, a) {
	let o = e.ws, s = [];
	if (o?.project) {
		for (let e of Object.values(o.project.data.schemas)) o.loaded(e) || await o.doc(e).catch(() => null);
		for (let t of Object.values(o.project.data.schemas)) {
			let c = o.loaded(t);
			for (let t of c?.data.blocks ?? []) e.blockDef(t.type)?.role === "component" && t.config.window === n && t.config.component === r.id && s.push({
				doc: c,
				block: t.id,
				links: c.linksOf(t.id, a.name, i)
			});
		}
	}
	let c = s.reduce((e, t) => e + t.links.length, 0);
	if (c && await y(e.win, {
		icon: "warning",
		title: E("inspector.removeQ", { name: a.label }),
		text: E("inspector.componentRemoveLinks", { n: c }),
		buttons: ["cancel", {
			value: "ok",
			label: E("inspector.removePort"),
			danger: !0
		}]
	}) !== "ok") return;
	let l = i === "inputs" ? "in" : "out";
	for (let { doc: e, block: t, links: n } of s) {
		n.length && e.disconnect(n);
		let r = e.groupOf?.(t);
		r?.expose.some((e) => e.block === t && e.side === l && e.port === a.name) && e.setExposed(r.id, t, l, a.name, !1);
	}
	t.removePort(r.id, i, a.name), Ds(e);
}
function Ms(e, t) {
	return !e || typeof e != "object" || Object.entries(e).every(([e, n]) => {
		let r = t(e);
		return Array.isArray(n) ? n.includes(r) : r === n;
	});
}
function Ns(e) {
	return e.classList.add("ls-off"), e.inert = !0, e;
}
function Ps(e, t, n, r) {
	let i = e.label(t), a = (e) => f("label", { class: "ls-field" }, f("span", {}, i), e);
	switch (t.type) {
		case "checkbox": return f("div", { class: "ls-field" }, u({
			value: !!n,
			label: i,
			onChange: r
		}));
		case "number": return a(C({
			type: "number",
			value: n ?? "",
			min: t.min,
			max: t.max,
			step: t.step ?? "any",
			onChange: (e) => r(e === "" ? void 0 : Number(e))
		}));
		case "select": return a(x({
			value: n,
			options: (t.options ?? []).map((t) => t && typeof t == "object" ? {
				value: t.value,
				label: e.label(t)
			} : {
				value: t,
				label: String(t)
			}),
			onChange: r
		}));
		case "color": return a(ws({
			value: n ?? "",
			onChange: (e) => r(e === "" ? void 0 : e)
		}));
		default: return a(C({
			value: n ?? "",
			maxLength: 2e3,
			onChange: r
		}));
	}
}
var Fs = (e, t) => (e?.grow?.[t]?.props ?? []).length > 0;
function Is(e, t, n, r, i, a) {
	let o = r?.grow?.[i]?.props ?? [], s = n.added?.[i]?.find((e) => e.id === a);
	if (!o.length || !s) return [];
	let c = (e) => s.props?.[e] ?? o.find((t) => t.key === e)?.default;
	return o.filter((e) => Ms(e.when, c)).map((r) => {
		let o = Ps(e, r, c(r.key), (e) => t.setPortProp(n.id, i, a, r.key, e));
		return Ms(r.enabledWhen, c) ? o : Ns(o);
	});
}
function Ls(e, t) {
	let n = E(e ? "inspector.portSettingsClose" : "inspector.portSettings");
	return f("button", {
		type: "button",
		class: `ls-port-gear${e ? " on" : ""}`,
		title: n,
		"aria-label": n,
		"aria-expanded": String(e),
		onclick: t
	}, m("gear"));
}
// app/windowEditor.js
var Rs = 30, zs = {
	w: 160,
	h: 120
}, Bs = 4e3, Vs = [
	"e",
	"s",
	"se"
], Hs = [
	"",
	"drop",
	"play",
	"stop",
	"power",
	"gear",
	"bell",
	"check",
	"x",
	"plus",
	"minus",
	"refresh",
	"save",
	"trash",
	"warning",
	"info",
	"home",
	"window",
	"link"
], Us = class {
	el;
	doc;
	name;
	#e;
	#t;
	#n;
	#r = null;
	#i = "design";
	#a = null;
	#o = null;
	#s = !1;
	#c = null;
	#l = [];
	#u = null;
	#d = /* @__PURE__ */ new Set();
	constructor(e, t, n) {
		this.#e = e, this.doc = t, this.name = n, this.#n = f("div", { class: "ls-wframe" }), this.#t = f("div", {
			class: "ls-wsurface",
			tabIndex: 0
		}, this.#n), this.el = f("div", { class: "ls-editor ls-window" }, this.#t), t.on("change", () => {
			this.render(), e.inspector.render(), e.renderStatus();
		}), this.#y(), this.render(), this.#w();
	}
	get selected() {
		return this.#a;
	}
	setCatalog() {
		this.render();
	}
	get #f() {
		let e = this.#e.ws;
		return !!e?.project && !(this.name in e.project.data.windows) && e.testWindows().some((e) => e.name === this.name);
	}
	destroy() {
		this.#r?.destroy();
	}
	show() {
		this.#t.focus({ preventScroll: !0 });
	}
	statusText() {
		let e = this.doc.components((e) => this.#e.componentDef(e)).length;
		return E("status.window", {
			n: e,
			max: this.#e.limits?.maxComponents ?? 200,
			w: this.doc.data.size.w,
			h: this.doc.data.size.h
		});
	}
	get mode() {
		return this.#i;
	}
	setMode(e) {
		this.#i = e, this.#s = !1, this.render(), this.#e.refreshBar();
	}
	attach(e) {
		this.#o = e, this.#i === "design" && (this.#i = "preview", this.#s = !0, this.#e.refreshBar()), this.render();
	}
	detach() {
		this.#o = null, this.#s && (this.#i = "design", this.#s = !1, this.#e.refreshBar()), this.render();
	}
	#p(e, t) {
		e.attach(this.#o, t), this.#e.ws?.project?.data.options?.keepValues !== !1 && e.restore(this.#o.ui);
	}
	#m() {
		return (this.#e.ws?.project?.data.texts ?? {})[T.lang] ?? {};
	}
	render() {
		let e = this.#e, t = this.doc.data, n = this.#i === "design" ? "design" : this.#o ? "live" : "preview";
		this.#r?.destroy(), this.#l.splice(0).forEach((e) => URL.revokeObjectURL(e)), this.#r = new _s({
			window: t,
			components: e.components ?? /* @__PURE__ */ new Map(),
			lang: T.lang,
			texts: this.#m(),
			host: this.#h(),
			mode: n
		}), n === "live" && this.#p(this.#r, this.name), this.#r.on("action", ({ action: e }) => this.#g(e)), this.#n.style.width = `${t.size.w}px`, this.#n.style.height = `${t.size.h + Rs}px`;
		let r = [
			t.state === "maximized" && f("span", {
				class: "ls-wflag",
				title: E("window.state")
			}, m("max"), E("window.state.maximized")),
			t.modal && f("span", {
				class: "ls-wflag",
				title: E("window.modalHint")
			}, m("lock"), E("window.flag.modal")),
			t.onTop && f("span", {
				class: "ls-wflag",
				title: E("window.onTop")
			}, m("star"), E("window.flag.onTop"))
		].filter(Boolean);
		this.#n.replaceChildren(f("div", { class: "ls-wtitle" }, m("window"), f("span", {}, t.title || this.name), ...r, f("span", { class: "sp" }), f("i"), f("i"), f("i")), f("div", { class: "ls-wbody" }, this.#r.el), ...Vs.map((e) => f("div", {
			class: `ls-wresize ${e}`,
			dataset: { edge: e },
			title: E("window.resize")
		}))), this.#a && this.#r.elementOf(this.#a)?.classList.add("lui-sel");
	}
	#h() {
		let e = this.#e;
		return {
			chartPoints: e.limits?.chartPoints,
			consoleView: (t) => e.runner.consoles ? new Ss(e.runner.consoles, { console: t }).el : null,
			resourceUrl: async (t) => {
				let n = e.ws?.nodeAt?.(String(t).replace(/^\/+/, ""));
				if (!n || n.type !== "file") return null;
				let r = URL.createObjectURL(await d.readBlob(n.id));
				return this.#l.push(r), r;
			},
			pickFile: async ({ kind: t, exts: n }) => {
				let r = await pe(e.openWindow, {
					kind: t,
					exts: n
				});
				return r ? d.path(r.id ?? r) : null;
			},
			openWindow: (e) => this.#g({
				kind: "open",
				window: e
			})
		};
	}
	async #g(e) {
		let t = this.#e;
		if (e.kind !== "open" || !e.window) return;
		let n = t.ws?.project?.data.windows[e.window];
		if (!n) return;
		let r = await t.ws.doc(n), i = r.data, o = new a({
			title: i.title || e.window,
			subtitle: E("window.previewOf"),
			icon: "window",
			width: i.size.w,
			height: i.size.h + Rs,
			minWidth: Math.min(320, i.size.w),
			minHeight: Math.min(200, i.size.h + Rs),
			resizable: i.size.resizable !== !1,
			modal: i.modal === !0,
			onTop: i.onTop === !0
		}), s = new _s({
			window: r.data,
			components: t.components,
			lang: T.lang,
			texts: this.#m(),
			host: this.#h(),
			mode: this.#o ? "live" : "preview"
		});
		this.#o && this.#p(s, e.window), o.body.append(f("div", { class: "ls-wbody" }, s.el)), o.on("destroy", () => s.destroy()), t.openWindow(o, `preview-${e.window}`), i.state === "maximized" && !o.el.classList.contains("max") && o.emit("maximize");
	}
	select(e) {
		this.#a = e;
		for (let e of this.#n.querySelectorAll(".lui-sel")) e.classList.remove("lui-sel");
		e && this.#r?.elementOf(e)?.classList.add("lui-sel"), e && this.#e.reveal("right"), this.#e.inspector.render(), this.#e.refreshBar();
	}
	#_(e) {
		return !!this.#e.componentDef(e)?.container;
	}
	#v() {
		let e = "root", t = Infinity;
		if (this.#a) {
			let n = this.doc.find(this.#a);
			n && this.#_(n.node.type) && n.node.children ? e = n.node.id : n?.parent && (e = n.parent.id, t = n.index + 1);
		}
		return {
			parent: e,
			index: t
		};
	}
	place(e, t = null) {
		if (e?.template) return this.insertTemplate(e.template, t), null;
		this.#i !== "design" && this.setMode("design");
		let n = this.#e.limits?.maxComponents ?? 200;
		if (this.doc.nodes().length > n) return y(this.#e.win, {
			icon: "warning",
			title: E("limit.components", { n })
		}), null;
		let { parent: r, index: i } = t ?? this.#v(), a = (e.type, {});
		try {
			let n = this.doc.add(e, r, i, a);
			return t?.layout && this.doc.setLayout(n, t.layout), this.select(n), e.container || this.#E(n, e), n;
		} catch (e) {
			return y(this.#e.win, {
				icon: "warning",
				title: e.message
			}), null;
		}
	}
	#y() {
		let e = this.#t;
		e.addEventListener("pointerdown", (e) => {
			let t = e.button === 0 && e.target.closest?.(".ls-wresize")?.dataset.edge;
			t && this.#b(e, t);
		}, !0), e.addEventListener("click", (e) => {
			if (this.#i !== "design" || e.target.closest(".ls-wresize")) return;
			let t = e.target.closest(".lui-c");
			this.select(t && t.dataset.id !== "root" ? t.dataset.id : null);
		}), e.addEventListener("dblclick", (e) => {
			let t = e.target.closest(".lui-c");
			t && this.#i === "design" && this.openObject(t.dataset.id);
		}), e.addEventListener("contextmenu", (t) => {
			if (this.#i !== "design") return;
			t.preventDefault();
			let n = t.target.closest(".lui-c"), r = n && n.dataset.id !== "root" ? n.dataset.id : null;
			this.select(r);
			let i = r ? this.doc.find(r)?.node : null, a = [];
			if (i) {
				let e = this.objectsOf(r);
				e.length === 1 ? a.push({
					label: E("menu.openObject"),
					icon: "blocks",
					action: () => this.openObject(r)
				}) : e.length && a.push({
					label: E("menu.openObject"),
					icon: "blocks",
					items: e.map((e) => ({
						label: e.schema,
						action: () => this.openObject(r, e.schema)
					}))
				}), a.push("-"), a.push({
					label: E("clip.cut"),
					icon: "cut",
					shortcut: "Ctrl+X",
					action: () => this.cut()
				}), a.push({
					label: E("clip.copy"),
					icon: "copy",
					shortcut: "Ctrl+C",
					action: () => this.copy()
				}), a.push({
					label: E("clip.paste"),
					icon: "paste",
					shortcut: "Ctrl+V",
					disabled: !this.canPaste,
					action: () => this.paste()
				}), a.push("-"), a.push({
					label: E("tpl.saveAs"),
					icon: "template",
					action: () => this.saveComponentAsTemplate(r)
				}), a.push({
					label: E("menu.docs"),
					icon: "help",
					shortcut: "F1",
					action: () => this.#e.showDoc(i.type)
				}), a.push("-"), a.push({
					label: E("window.remove"),
					icon: "trash",
					danger: !0,
					shortcut: "Canc",
					action: () => this.remove(r)
				});
			} else a.push({
				label: E("clip.paste"),
				icon: "paste",
				shortcut: "Ctrl+V",
				disabled: !this.canPaste,
				action: () => this.paste()
			}), a.push({
				label: E("tpl.saveWindow"),
				icon: "template",
				action: () => this.saveAsTemplate()
			}), a.push("-"), a.push({
				label: E("menu.docsWindow"),
				icon: "help",
				shortcut: "F1",
				action: () => this.#e.showDoc("ide/windows")
			});
			let o = (n ?? e).getBoundingClientRect();
			b(t.clientX || o.left + 20, t.clientY || o.top + 20, a);
		}), e.addEventListener("keydown", (e) => {
			if (this.#i !== "design" || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
			let t = (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey, n = e.key.toLowerCase(), r = (e) => e.catch((e) => y(this.#e.win, {
				icon: "error",
				title: E("tpl.useFailed"),
				text: e.message
			}));
			t && n === "v" ? (e.preventDefault(), r(this.paste())) : this.#a && (t && n === "c" ? (e.preventDefault(), r(this.copy())) : t && n === "x" ? (e.preventDefault(), r(this.cut())) : e.key === "Delete" || e.key === "Backspace" ? (e.preventDefault(), this.remove(this.#a)) : e.key === "Escape" && this.select(null));
		}), e.addEventListener("dragover", (e) => {
			e.dataTransfer.types.includes("application/x-logicstudio-item") && this.#i === "design" && (e.preventDefault(), e.dataTransfer.dropEffect = "copy", this.#x(e.clientX, e.clientY, null));
		}), e.addEventListener("dragleave", (t) => {
			e.contains(t.relatedTarget) || this.#S();
		}), e.addEventListener("drop", (e) => {
			let t = e.dataTransfer.getData(_o), n = t && this.#e.itemDef(t, "components"), r = this.#c;
			this.#S(), n && r && (e.preventDefault(), this.place(n, r));
		}), e.addEventListener("pointerdown", (e) => {
			if (this.#i !== "design" || e.button !== 0) return;
			let t = e.target.closest(".lui-c");
			if (!t || t.dataset.id === "root") return;
			let n = t.dataset.id, r = e.clientX, i = e.clientY, a = !1, o = (e) => {
				!a && Math.hypot(e.clientX - r, e.clientY - i) < 5 || (a = !0, t.classList.add("lui-moving"), this.#x(e.clientX, e.clientY, n));
			}, s = () => {
				removeEventListener("pointermove", o), removeEventListener("pointerup", s), t.classList.remove("lui-moving");
				let e = this.#c;
				this.#S(), a && e && (e.layout ? (e.parent === this.doc.find(n)?.parent?.id || this.doc.move(n, e.parent, e.index), this.doc.setLayout(n, e.layout)) : this.doc.move(n, e.parent, e.index), this.select(n));
			};
			addEventListener("pointermove", o), addEventListener("pointerup", s);
		});
	}
	#b(e, t) {
		e.preventDefault(), e.stopPropagation();
		let n = this.#n, r = n.getBoundingClientRect().width / n.offsetWidth || 1, { w: i, h: a } = this.doc.data.size, o = e.clientX, s = e.clientY, c = i, l = a, u = e.target.closest(".ls-wresize"), d = f("div", { class: "ls-wsize" }, `${i} × ${a}`);
		n.append(d), n.classList.add("resizing"), u.classList.add("on");
		let p = (e, t) => Math.max(t, Math.min(Bs, Math.round(e))), m = (e) => {
			t.includes("e") && (c = p(i + (e.clientX - o) / r, zs.w)), t.includes("s") && (l = p(a + (e.clientY - s) / r, zs.h)), n.style.width = `${c}px`, n.style.height = `${l + Rs}px`, d.textContent = `${c} × ${l}`;
		}, h = () => {
			removeEventListener("pointermove", m), removeEventListener("pointerup", h), removeEventListener("pointercancel", h), d.remove(), n.classList.remove("resizing"), u.classList.remove("on"), (c !== i || l !== a) && this.doc.setSize({
				w: c,
				h: l
			});
		};
		addEventListener("pointermove", m), addEventListener("pointerup", h), addEventListener("pointercancel", h);
	}
	#x(e, t, n) {
		this.#S(!1);
		let r = document.elementFromPoint(e, t)?.closest(".lui-c");
		for (; r && n && (r.dataset.id === n || r.closest(`[data-id="${n}"]`));) r = r.parentElement?.closest(".lui-c");
		let i = r;
		for (; i && !this.#_(i.dataset.type);) i = i.parentElement?.closest(".lui-c");
		if (!i) return;
		let a = i.dataset.id, o = this.doc.find(a)?.node;
		if (!o) return;
		if (o.type === "ui.free") {
			let n = i.getBoundingClientRect();
			this.#c = {
				parent: a,
				index: Infinity,
				layout: {
					x: Math.round(Math.max(0, e - n.left - 10)),
					y: Math.round(Math.max(0, t - n.top - 10))
				}
			}, i.classList.add("lui-drop-in");
			return;
		}
		let s = (o.children ?? []).map((e) => this.#r.elementOf(e.id)).filter(Boolean), c = o.type === "ui.row", l = s.length;
		for (let [n, r] of s.entries()) {
			let i = r.getBoundingClientRect();
			if (c ? e < i.left + i.width / 2 : t < i.top + i.height / 2) {
				l = n;
				break;
			}
		}
		this.#c = {
			parent: a,
			index: l
		};
		let u = this.#n.getBoundingClientRect(), d = s[l] ?? s[l - 1], p = i.getBoundingClientRect(), m;
		if (!d) m = {
			left: p.left + 6,
			top: p.top + 6,
			width: p.width - 12,
			height: 3
		};
		else {
			let e = d.getBoundingClientRect(), t = !s[l];
			m = c ? {
				left: (t ? e.right : e.left) - 2,
				top: e.top,
				width: 3,
				height: e.height
			} : {
				left: e.left,
				top: (t ? e.bottom : e.top) - 2,
				width: e.width,
				height: 3
			};
		}
		let h = f("div", {
			class: "lui-drop-line",
			style: `left:${m.left - u.left}px;top:${m.top - u.top}px;width:${m.width}px;height:${m.height}px`
		});
		this.#n.append(h), i.classList.add("lui-drop-in");
	}
	#S(e = !0) {
		for (let e of this.#n.querySelectorAll(".lui-drop-line")) e.remove();
		for (let e of this.#n.querySelectorAll(".lui-drop-in")) e.classList.remove("lui-drop-in");
		e && (this.#c = null);
	}
	async remove(e) {
		let t = this.doc.find(e);
		if (!t) return;
		await this.#w();
		let n = [], r = (e) => {
			n.push(e.id), (e.children ?? []).forEach(r);
		};
		r(t.node);
		let i = n.flatMap((e) => this.objectsOf(e)), a = i.filter((e) => e.links);
		if (a.length && (await y(this.#e.win, {
			icon: "warning",
			title: E("window.removeQ"),
			text: E("window.removeLinked", { list: a.map((e) => E(e.links === 1 ? "window.linkedOne" : "window.linkedMany", {
				schema: e.schema,
				n: e.links
			})).join(", ") }),
			buttons: ["cancel", {
				value: "ok",
				label: E("explorer.remove"),
				danger: !0
			}]
		}) !== "ok" || !this.doc.find(e))) return;
		let o = /* @__PURE__ */ new Map();
		for (let e of i) (o.get(e.doc) ?? o.set(e.doc, []).get(e.doc)).push(e.block);
		for (let [e, t] of o) e.removeBlocks(t);
		this.doc.remove([e]), this.select(null);
	}
	async copy() {
		let e = this.#a ? this.doc.extractNode(this.#a) : null;
		if (!e || this.#i !== "design") return null;
		let { tpl: t } = await Sr(this.#e, e, { kind: "windowPart" });
		return t.from = {
			window: this.name,
			project: this.#e.ws?.folder ?? null
		}, ds.set(t), this.#e.refreshBar(), t;
	}
	async cut() {
		let e = this.#a;
		await this.copy() && (this.doc.remove([e]), this.select(null));
	}
	get canPaste() {
		return this.#i === "design" && ds.kind === "windowPart";
	}
	async paste(e = null) {
		this.canPaste && await this.#C(ds.get(), e ?? this.#v());
	}
	async insertTemplate(e, t = null) {
		this.#i !== "design" && this.setMode("design");
		try {
			let n = await P.read(e.id);
			if (n.kind !== "window" && n.kind !== "windowPart") return;
			await this.#C(n, t ?? this.#v());
		} catch (e) {
			y(this.#e.win, {
				icon: "error",
				title: E("tpl.useFailed"),
				text: e.message
			});
		}
	}
	async #C(e, t) {
		let n = this.#e, r = e.kind === "window" ? e.content?.root : e.content;
		if (!r || typeof r != "object") return;
		let i = 0, a = (e) => {
			i++, (e.children ?? []).forEach(a);
		};
		a(r);
		let o = n.limits?.maxComponents ?? 200;
		if (this.doc.nodes().length + i > o + 1) {
			y(n.win, {
				icon: "warning",
				title: E("limit.components", { n: o })
			});
			return;
		}
		if (!ze.parse({
			format: this.doc.data.format,
			root: {
				id: "root",
				type: "ui.column",
				children: [r]
			}
		}).data.root.children?.length) return;
		let s = await Ar(n, r, e, { windowName: this.name }), c = this.doc.find(t.parent)?.node;
		if (c?.type === "ui.free") {
			if (t.layout) r.layout = {
				...r.layout ?? {},
				...t.layout
			};
			else {
				let e = {
					x: r.layout?.x ?? 20,
					y: r.layout?.y ?? 20
				};
				for (; (c.children ?? []).some((t) => Math.abs((t.layout?.x ?? 0) - e.x) < 8 && Math.abs((t.layout?.y ?? 0) - e.y) < 8);) e.x += 20, e.y += 20;
				r.layout = {
					...r.layout ?? {},
					...e
				};
			}
		}
		try {
			let e = this.doc.insertNode(r, t.parent, t.index);
			e && this.select(e);
		} catch (e) {
			y(n.win, {
				icon: "warning",
				title: e.message
			});
			return;
		}
		Nr(s);
	}
	saveAsTemplate() {
		Ra(this.#e, {
			kind: "window",
			doc: this.doc,
			name: this.name
		});
	}
	saveComponentAsTemplate(e = this.#a) {
		e && Ra(this.#e, {
			kind: "windowPart",
			doc: this.doc,
			id: e
		});
	}
	async #w() {
		let e = this.#e.ws;
		if (!e?.project) return;
		let t = Object.values(e.project.data.schemas).filter((t) => !e.loaded(t));
		if (t.length) {
			for (let n of t) await e.doc(n).catch(() => null);
			this.#e.current?.view === this && this.#e.inspector.render();
		}
	}
	objectsOf(e) {
		let t = this.#e.ws;
		if (!t?.project) return [];
		let n = [];
		for (let [r, i] of Object.entries(t.project.data.schemas)) {
			let a = t.loaded(i);
			for (let t of a?.data.blocks ?? []) this.#e.blockDef(t.type)?.role === "component" && t.config.window === this.name && t.config.component === e && n.push({
				schema: r,
				path: i,
				doc: a,
				block: t.id,
				links: a.data.links.filter((e) => e.from[0] === t.id || e.to[0] === t.id).length
			});
		}
		return n;
	}
	async openObject(e, t = null) {
		let n = this.objectsOf(e), r = n.find((e) => e.schema === t) ?? n[0];
		if (!r) return;
		await this.#e.openElement("schemas", r.path);
		let i = this.#e.current?.view;
		i?.canvas.select([r.block]), i?.canvas.fit([r.block]);
	}
	async #T(e, t, { show: n = !0 } = {}) {
		let r = this.#e.ws, i = r.project.data.schemas[t], a = (this.#e.catalog?.packages ?? []).flatMap((e) => e.blocks).find((e) => e.role === "component");
		if (!i || !a) return;
		let o = await r.doc(i);
		if (this.objectsOf(e).some((e) => e.schema === t)) {
			n && await this.openObject(e, t);
			return;
		}
		let s = this.doc.find(e)?.node, c = o.data.view ?? {
			x: 0,
			y: 0,
			zoom: 1
		}, l = o.data.blocks.filter((e) => this.#e.blockDef(e.type)?.role === "component").length % 8 * 24, u = o.addBlock(a, {
			x: Math.round((-c.x + 300) / (c.zoom || 1)) + l,
			y: Math.round((-c.y + 160) / (c.zoom || 1)) + l,
			config: {
				window: this.name,
				component: e
			}
		});
		(s?.props?.label || s?.props?.text) && o.setLabel(u, String(s.props.label || s.props.text).slice(0, 80)), n ? await this.openObject(e, t) : (this.#e.inspector.render(), this.#e.refreshBar());
	}
	async #E(e, t) {
		let n = this.#e, r = n.ws, i = (n.catalog?.packages ?? []).some((e) => e.blocks.some((e) => e.role === "component"));
		if (!r?.project || !i || this.#f) return;
		let a = Object.keys(r.project.data.schemas), o = "/new", s = await y(n.win, {
			icon: "blocks",
			title: E("window.askTitle", { name: n.label(t) }),
			text: E("window.askText"),
			fields: [{
				name: "schema",
				type: "select",
				label: E("window.inSchema"),
				value: a.includes(this.#u) ? this.#u : a[0] ?? o,
				options: [...a, {
					value: o,
					label: E("window.newSchema")
				}]
			}],
			buttons: [{
				value: "cancel",
				label: E("window.later")
			}, {
				value: "ok",
				label: E("window.makeObject"),
				primary: !0
			}]
		});
		if (s?.button !== "ok" || !this.doc.find(e)) return;
		let c = s.values.schema;
		if (!(c === o && (c = await this.#D(), !c))) {
			this.#u = c;
			try {
				await this.#T(e, c, { show: !1 });
			} catch (e) {
				y(n.win, {
					icon: "error",
					title: E("explorer.failed"),
					text: e.message
				});
			}
		}
	}
	async #D() {
		let e = this.#e, t = e.ws, n = t.groups.find((e) => e.key === "schemas")?.folder, r = await y(e.win, {
			icon: "blocks",
			title: E("explorer.new.schemas"),
			fields: [{
				name: "name",
				label: E("explorer.name"),
				value: this.name,
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: E("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.create"),
				primary: !0
			}],
			validate: (e) => String(e.name).trim() in t.project.data.schemas ? E("ws.nameTaken", { name: String(e.name).trim() }) : !0
		});
		if (r?.button !== "ok" || !n) return null;
		try {
			let e = await t.createElement("schemas", n, r.values.name);
			return t.nameOf("schemas", e);
		} catch (t) {
			return y(e.win, {
				icon: "error",
				title: E("explorer.failed"),
				text: t.message
			}), null;
		}
	}
	inspector() {
		let e = this.#e, t = (e) => f("h5", { class: "ls-sec" }, e), n = (e, t) => f("label", { class: "ls-field" }, f("span", {}, e), t);
		if (!this.#a) {
			let e = this.doc.data;
			return [
				t(E("window.window")),
				n(E("window.title"), C({
					value: e.title,
					maxLength: 120,
					onChange: (e) => this.doc.setTitle(e)
				})),
				n(E("window.width"), C({
					type: "number",
					value: e.size.w,
					min: zs.w,
					max: Bs,
					onChange: (e) => this.doc.setSize({ w: Math.min(Bs, Math.max(zs.w, Number(e) || 480)) })
				})),
				n(E("window.height"), C({
					type: "number",
					value: e.size.h,
					min: zs.h,
					max: Bs,
					onChange: (e) => this.doc.setSize({ h: Math.min(Bs, Math.max(zs.h, Number(e) || 360)) })
				})),
				f("p", { class: "ls-hint" }, E("window.resizeHint")),
				f("div", { class: "ls-field" }, u({
					value: e.size.resizable !== !1,
					label: E("window.resizable"),
					onChange: (e) => this.doc.setSize({ resizable: e })
				})),
				t(E("window.opening")),
				n(E("window.state"), x({
					value: e.state ?? "normal",
					options: ["normal", "maximized"].map((e) => ({
						value: e,
						label: E(`window.state.${e}`)
					})),
					onChange: (e) => this.doc.setOptions({ state: e })
				})),
				f("div", { class: "ls-field" }, u({
					value: e.modal === !0,
					label: E("window.modal"),
					onChange: (e) => this.doc.setOptions({ modal: e })
				})),
				f("p", { class: "ls-hint" }, E("window.modalHint")),
				f("div", { class: "ls-field" }, u({
					value: e.onTop === !0,
					label: E("window.onTop"),
					onChange: (e) => this.doc.setOptions({ onTop: e })
				})),
				t(E("window.opens")),
				f("p", { class: "ls-hint" }, this.#O()),
				f("p", { class: "ls-hint" }, E("window.hint"))
			];
		}
		let r = this.doc.find(this.#a);
		if (!r) return [];
		let i = r.node, a = e.componentDef(i.type);
		if (!a) return [f("p", { class: "ls-insp-note warn" }, E("window.missing", { type: i.type }))];
		let s = [f("div", { class: "ls-insp-h cat-ui" }, m(a.icon ?? "window"), f("b", {}, e.label(a)), f("span", {
			class: "ls-hint mono",
			style: "margin-left:auto"
		}, i.id), es(e, a.type))];
		(a.props ?? []).length && s.push(t(E("inspector.settings")));
		let c = (e) => i.props?.[e] ?? a.props.find((t) => t.key === e)?.default;
		for (let e of a.props ?? []) {
			if (!Ms(e.when, c)) continue;
			let t = this.#k(i, e);
			s.push(Ms(e.enabledWhen, c) ? t : Ns(t));
		}
		if (!a.container) {
			let r = Se(i, a, {
				lang: T.lang,
				component: {
					def: a,
					added: i.added ?? {
						inputs: [],
						outputs: []
					}
				}
			});
			s.push(t(E("inspector.ports")));
			let c = (t, n) => {
				let r = `${i.id}/${t}/${n.name}`, o = n.added && Fs(a, t), s = o && this.#d.has(r), c = f("tr", {}, f("td", { class: "nm" }, f("i", { class: `ls-dotc t-${n.type}` }), n.added ? ks(e, this.doc, i, a, t, n) : n.label), f("td", { class: "ty" }, `${t === "inputs" ? "←" : "→"} ${E(`type.${n.type}`)}`), f("td", { class: "acts" }, o ? Ls(s, () => {
					s ? this.#d.delete(r) : this.#d.add(r), e.inspector.render();
				}) : null, n.added ? As(e, this.doc, this.name, i, t, n) : null));
				return s ? [c, f("tr", { class: "ls-port-settings" }, f("td", { colspan: "3" }, f("div", { class: "ls-port-panel" }, ...Is(e, this.doc, i, a, t, n.name))))] : [c];
			};
			s.push(f("table", { class: "ls-ports" }, ...r.inputs.flatMap((e) => c("inputs", e)), ...r.outputs.filter((e) => !e.error).flatMap((e) => c("outputs", e)))), s.push(...Os(e, this.doc, i, a)), s.push(f("p", { class: "ls-hint" }, E("window.portsHint"))), s.push(t(E("window.object")));
			let l = this.objectsOf(i.id), u = e.ws;
			for (let e of l) s.push(f("div", { class: "ls-port-line" }, m("blocks"), f("span", {}, `${e.schema} › ${e.block}`), f("button", {
				type: "button",
				class: "ls-obj-open",
				title: E("window.openObject"),
				"aria-label": E("window.openObject"),
				onclick: () => this.openObject(i.id, e.schema)
			}, m("open"))));
			if (u?.project && this.#f) s.push(f("p", { class: "ls-hint" }, E("window.testObject")));
			else if (u?.project) {
				let e = Object.keys(u.project.data.schemas).filter((e) => !l.some((t) => t.schema === e));
				if (l.length || s.push(f("p", { class: "ls-hint" }, E("window.noObject"))), e.length) {
					let t = e.includes(this.#u) ? this.#u : e[0];
					s.push(n(E(l.length ? "window.inOtherSchema" : "window.inSchema"), x({
						value: t,
						options: e,
						onChange: (e) => {
							t = e;
						}
					}))), s.push(f("div", { class: "ls-insp-acts" }, o({
						label: E(l.length ? "window.makeObjectToo" : "window.makeObject"),
						icon: m("plus"),
						primary: !l.length,
						onClick: () => {
							this.#u = t, this.#T(i.id, t);
						}
					})));
				}
			}
		}
		return s.push(f("div", { class: "ls-insp-acts" }, o({
			label: E("window.remove"),
			icon: m("trash"),
			danger: !0,
			onClick: () => this.remove(i.id)
		}))), s;
	}
	#O() {
		let e = this.#e.ws?.project?.data;
		if (!e) return "";
		if (e.main === this.name) return E("entry.main");
		let t = e.entrypoints?.[this.name];
		return E(t ? `entry.${t.kind}` : "entry.none");
	}
	#k(e, t) {
		let n = this.#e, r = e.props?.[t.key] ?? t.default, i = (n) => this.doc.setProp(e.id, t.key, n), a = n.label(t), o = (e) => f("label", { class: "ls-field" }, f("span", {}, a), e);
		switch (t.type) {
			case "checkbox": return f("div", { class: "ls-field" }, u({
				value: !!r,
				label: a,
				onChange: i
			}));
			case "number": return o(C({
				type: "number",
				value: r ?? "",
				min: t.min,
				max: t.max,
				step: t.step ?? "any",
				onChange: (e) => i(e === "" ? void 0 : Number(e))
			}));
			case "select": return o(x({
				value: r,
				options: (t.options ?? []).map((e) => e && typeof e == "object" ? {
					value: e.value,
					label: n.label(e)
				} : {
					value: e,
					label: Ws(t.key, e)
				}),
				onChange: i
			}));
			case "textarea": return o(Cs({
				value: r ?? "",
				onChange: i
			}));
			case "color": return o(ws({
				value: r ?? "",
				onChange: i
			}));
			case "icon": return o(x({
				value: r ?? "",
				options: Hs.map((e) => ({
					value: e,
					label: e || "—"
				})),
				onChange: i
			}));
			case "console": {
				let e = n.ws?.project?.data.consoles.list ?? [{
					id: "main",
					name: E("console.main")
				}];
				return o(x({
					value: r ?? "main",
					options: e.map((e) => ({
						value: e.id,
						label: e.name
					})),
					onChange: i
				}));
			}
			case "resource": {
				let e = this.#A();
				return o(x({
					value: r ?? "",
					options: [{
						value: "",
						label: "—"
					}, ...e.map((e) => ({
						value: e,
						label: e
					}))],
					onChange: i
				}));
			}
			case "action": {
				let e = r && typeof r == "object" ? r : { kind: "none" }, t = Object.keys(n.ws?.project?.data.windows ?? {}).filter((e) => e !== this.name);
				return f("div", { class: "ls-field" }, f("span", {}, a), x({
					value: e.kind,
					options: [
						"none",
						"open",
						"close"
					].map((e) => ({
						value: e,
						label: E(`action.${e}`)
					})),
					onChange: (e) => i(e === "open" ? {
						kind: e,
						window: t[0] ?? ""
					} : { kind: e })
				}), e.kind === "open" ? x({
					value: e.window,
					options: t,
					onChange: (t) => i({
						...e,
						window: t
					})
				}) : null, f("small", { class: "ls-hint" }, E("action.hint")));
			}
			default: return o(C({
				value: r ?? "",
				maxLength: 2e3,
				onChange: i
			}));
		}
	}
	#A() {
		let e = this.#e.ws, t = e?.groups.find((e) => e.key === "resources")?.folder, n = [], r = (t) => {
			for (let i of d.children(t)) i.type === "folder" ? r(i.id) : n.push(e.relative(i.id));
		};
		return t && r(t), n;
	}
};
function Ws(e, t) {
	let n = `opt.${e}.${t}`, r = E(n);
	return r === n ? String(t) : r;
}
// app/projectMap.js
var Gs = class extends Fe {
	constructor(e) {
		super({
			format: D.schema,
			name: "map",
			blocks: [],
			links: [],
			notes: [],
			view: {
				x: 0,
				y: 0,
				zoom: 1
			}
		}), this.map = e;
	}
	connect(e, t) {
		let n = this.map.portOf(e), r = this.map.portOf(t);
		return !n || !r || n.schema === r.schema ? !1 : this.map.project.link(`${n.schema}:${n.port}`, `${r.schema}:${r.port}`);
	}
	disconnect(e) {
		for (let t of e) {
			let e = this.map.portOf(t.from), n = this.map.portOf(t.to);
			e && n && this.map.project.unlink(`${e.schema}:${e.port}`, `${n.schema}:${n.port}`);
		}
	}
	place(e) {
		this.map.project.edit("mapMove", (t) => {
			t.map ??= {};
			for (let [n, [r, i]] of Object.entries(e)) t.map[this.map.keyOf(n)] = [Math.round(r), Math.round(i)];
		});
	}
	removeBlocks() {}
	duplicate() {
		return [];
	}
	duplicateGroups() {
		return [];
	}
	insert() {
		return {
			blocks: [],
			groups: []
		};
	}
	setView(e) {
		this.map.view = e;
	}
	addBlock() {
		return null;
	}
}, Ks = class {
	el;
	canvas;
	view = null;
	#e;
	#t;
	#n = [];
	#r = /* @__PURE__ */ new Map();
	constructor(e) {
		this.#e = e, this.#t = new Gs(this), this.canvas = new mt({
			schema: this.#t,
			catalog: { packages: [] },
			lang: T.lang,
			labels: { error: E("port.error") },
			...e.linkDisplay,
			clipboard: !1
		}), this.el = f("div", { class: "ls-editor ls-map" }, this.canvas.el), this.canvas.on("select", () => {
			this.selectedElement() && e.reveal("right"), e.inspector.render(), e.refreshBar();
		}), this.canvas.on("open", ({ id: t }) => {
			let [n, ...r] = t.split("__"), i = this.#i(t), a = e.ws.project.data[n === "s" ? "schemas" : "windows"][i];
			a && r && e.openElement(n === "s" ? "schemas" : "windows", a);
		}), this.project.on("change", () => this.rebuild()), e.ws.on("change", () => this.rebuild()), this.rebuild().then(() => requestAnimationFrame(() => this.canvas.fit()));
	}
	get project() {
		return this.#e.ws.project;
	}
	portOf([e, t]) {
		return this.#r.get(`${e}.${t}`) ?? null;
	}
	keyOf(e) {
		return `${e.startsWith("s__") ? "schema" : "window"}:${this.#a.get(e)}`;
	}
	#i(e) {
		return this.#a.get(e);
	}
	#a = /* @__PURE__ */ new Map();
	async rebuild() {
		let e = this.#e.ws, t = this.project.data, n = [], r = [], i = [];
		this.#r.clear(), this.#a.clear();
		let a = t.map ?? {}, o = 0, s = {};
		for (let [r, c] of Object.entries(t.schemas)) {
			let t = await e.doc(c).catch(() => null), l = t ? t.schemaPorts((e) => this.#e.blockDef(e)) : {
				inputs: [],
				outputs: []
			};
			s[r] = l;
			let u = `s__${o++}`;
			this.#a.set(u, r);
			let d = `map.s${o}`;
			i.push({
				type: d,
				version: 1,
				category: "schema",
				icon: "blocks",
				label: { en: r },
				inputs: l.inputs.map((e, t) => ({
					name: `i${t}`,
					label: e.name,
					type: e.type
				})),
				outputs: l.outputs.map((e, t) => ({
					name: `o${t}`,
					label: e.name,
					type: e.type
				}))
			}), l.inputs.forEach((e, t) => this.#r.set(`${u}.i${t}`, {
				schema: r,
				port: e.name
			})), l.outputs.forEach((e, t) => this.#r.set(`${u}.o${t}`, {
				schema: r,
				port: e.name
			}));
			let [f, p] = a[`schema:${r}`] ?? [40 + (o - 1) % 3 * 280, 40 + Math.floor((o - 1) / 3) * 220];
			n.push({
				id: u,
				type: d,
				v: 1,
				x: f,
				y: p,
				config: {},
				ports: {}
			});
		}
		for (let [r, s] of Object.entries(t.windows)) {
			let c = await e.doc(s).catch(() => null), l = `w__${o++}`;
			this.#a.set(l, r);
			let u = /* @__PURE__ */ new Set();
			for (let [n, i] of Object.entries(t.schemas)) e.loaded(i)?.componentObjects((e) => this.#e.blockDef(e)).some((e) => e.window === r) && u.add(n);
			let d = `map.w${o}`;
			i.push({
				type: d,
				version: 1,
				category: "ui",
				icon: "window",
				label: { en: `${r}${t.main === r ? " ★" : ""}` },
				inputs: [],
				outputs: [],
				config: [{
					key: "info",
					type: "text"
				}]
			});
			let [f, p] = a[`window:${r}`] ?? [40 + (o - 1) % 3 * 280, 300 + Math.floor((o - 1) / 3) * 160], m = c ? c.components((e) => this.#e.componentDef(e)).length : 0;
			n.push({
				id: l,
				type: d,
				v: 1,
				x: f,
				y: p,
				config: { info: u.size ? E("map.objectsIn", {
					list: [...u].join(", "),
					n: m
				}) : E("map.noObjects", { n: m }) },
				ports: {}
			});
		}
		let c = (e, t, n) => {
			for (let [r, i] of this.#r) if (i.schema === e && i.port === t && r.split(".")[1][0] === n) return r.split(".");
			return null;
		};
		for (let e of t.links) {
			let [t, n] = e.from.split(/:(.*)/s), [i, a] = e.to.split(/:(.*)/s), o = c(t, n, "o"), s = c(i, a, "i");
			o && s && r.push({
				from: o,
				to: s
			});
		}
		this.#n = i, this.canvas.setCatalog({ packages: [{
			name: "map",
			blocks: i
		}] }), this.#t.data = {
			...this.#t.data,
			blocks: n,
			links: r
		}, this.canvas.refresh(!0), this.#e.inspector.render();
	}
	setCatalog() {
		this.rebuild();
	}
	destroy() {
		this.canvas.destroy();
	}
	statusText() {
		return E("status.map", {
			schemas: Object.keys(this.project.data.schemas).length,
			windows: Object.keys(this.project.data.windows).length,
			links: this.project.data.links.length
		});
	}
	selectedElement() {
		let e = this.canvas.selection.blocks;
		if (e.length !== 1 || !this.#e.ws?.project) return null;
		let t = e[0].startsWith("s__") ? "schemas" : "windows", n = this.#i(e[0]), r = this.project.data[t][n];
		return r ? {
			kind: t,
			name: n,
			path: r
		} : null;
	}
	inspector() {
		let e = this.project.data, t = this.canvas.selection.blocks, n = [];
		if (t.length === 1) {
			let r = this.#i(t[0]), i = t[0].startsWith("s__") ? "schemas" : "windows";
			return n.push(f("div", { class: "ls-insp-h" }, m(i === "schemas" ? "blocks" : "window"), f("b", {}, r))), n.push(f("p", { class: "ls-hint" }, e[i][r])), n.push(f("div", { class: "ls-insp-acts" }, o({
				label: E("explorer.open"),
				icon: m("open"),
				onClick: () => this.#e.openElement(i, e[i][r])
			}))), n;
		}
		n.push(f("h5", { class: "ls-sec" }, E("map.project"))), n.push(f("div", { class: "ls-field ro" }, f("span", {}, E("inspector.name")), f("b", {}, e.name))), n.push(f("div", { class: "ls-field ro" }, f("span", {}, E("ptype.label")), f("b", {}, E(`ptype.${Ct(e)}`)))), n.push(f("div", { class: "ls-field ro" }, f("span", {}, E("map.main")), f("b", {}, e.main ?? "—"))), n.push(f("h5", { class: "ls-sec" }, E("map.links"))), e.links.length || n.push(f("p", { class: "ls-hint" }, E("map.noLinks")));
		for (let t of e.links) n.push(f("div", { class: "ls-port-line" }, f("span", {}, `${t.from.replace(":", " › ")}  →  ${t.to.replace(":", " › ")}`), f("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => this.project.unlink(t.from, t.to)
		}, E("inspector.unlink"))));
		return n.push(f("p", { class: "ls-hint" }, E("map.hint"))), n;
	}
}, qs = /* @__PURE__ */ new Set([
	"script",
	"params",
	"custom"
]), Js = class {
	el;
	#e;
	constructor(e) {
		this.#e = e, this.el = f("div", { class: "ls-insp" });
	}
	panel = null;
	#t = null;
	#n = null;
	#r = /* @__PURE__ */ new Map();
	#i = !1;
	#a = 0;
	render() {
		if (this.#i) {
			this.#o();
			return;
		}
		clearTimeout(this.#a), this.#a = 0;
		let e = this.#e.current;
		if (this.panel && !this.panel.visible) return;
		let t = this.#s(e), n = t === this.#t;
		n || (this.#t = t, this.#r.clear(), this.#n = null);
		let r = this.el.querySelector(".ls-insp-body"), i = this.el.contains(document.activeElement) ? document.activeElement : null, a = i?.closest("[data-fkey]")?.dataset.fkey ?? null, o;
		o = e?.kind === "schema" ? this.#m(e.view) : e?.kind === "window" || e?.kind === "map" ? e.view.inspector?.() ?? [] : [f("p", { class: "ls-empty" }, E("inspector.nothing"))];
		let s = f("div", { class: "ls-insp-body" }, ...[o].flat());
		if (this.el.replaceChildren(s), this.#p(s), n && r && (s.scrollTop = r.scrollTop, a)) {
			let e = this.#c(s.querySelector(`[data-fkey="${CSS.escape(a)}"]`));
			if (e) {
				e.focus({ preventScroll: !0 });
				try {
					typeof i.selectionStart == "number" && e.setSelectionRange(i.selectionStart, i.selectionEnd);
				} catch {}
			}
		}
	}
	#o() {
		this.#a ||= setTimeout(() => {
			this.#a = 0, this.render();
		});
	}
	#s(e) {
		if (!e) return "";
		let t = e.view, n = e.kind === "schema" ? [
			t.selection?.blocks,
			t.selection?.groups,
			t.selection?.links?.length
		] : e.kind === "window" ? t.selected : e.kind === "map" ? t.canvas?.selection?.blocks : null;
		return JSON.stringify([e.key, n ?? null]);
	}
	#c(e) {
		return e ? e.matches("input, select, textarea") ? e : e.querySelector("input:not([type=color]), select, textarea") : null;
	}
	#l(e, t) {
		return e && (e.dataset.fkey = t), e;
	}
	#u(e, t) {
		return (n) => this.#d(e, typeof n == "string" ? n : void 0, () => t(n));
	}
	#d(e, t, n) {
		this.#r.delete(e), this.#n = e, this.#i = !0;
		let r;
		try {
			r = n();
		} catch (e) {
			r = e?.message || String(e);
		} finally {
			this.#i = !1;
		}
		typeof r == "string" && r && (this.#n = null, this.#r.set(e, {
			message: r,
			text: t
		})), this.#o();
	}
	#f(e, t, n) {
		this.#n = null, this.#r.set(e, {
			message: n,
			text: t
		}), this.#o();
	}
	#p(e) {
		let t = 0;
		for (let [n, r] of this.#r) {
			let i = e.querySelector(`[data-fkey="${CSS.escape(n)}"]`);
			if (!i) continue;
			let a = this.#c(i);
			i.classList.add("ls-bad"), a && a.type !== "checkbox" && a.type !== "password" && r.text !== void 0 && (a.value = r.text);
			let o = `ls-insp-err-${++t}`;
			a?.setAttribute("aria-invalid", "true"), a?.setAttribute("aria-describedby", o), i.after(f("div", {
				class: "ls-field-err",
				id: o,
				role: "alert"
			}, r.message));
		}
		this.#n &&= (e.querySelector(`[data-fkey="${CSS.escape(this.#n)}"]`)?.classList.add("ls-saved"), null);
	}
	#m(e) {
		let { blocks: t, links: n, groups: r = [] } = e.selection, i = e.doc;
		if (r.length === 1 && !t.length) return this.#h(e, i.group(r[0]));
		if (t.length === 1 && !r.length) return this.#v(e, i.block(t[0]));
		if (t.length || r.length) {
			let n = t.filter((e) => !i.groupOf(e)).length;
			return [f("p", { class: "ls-insp-note" }, r.length ? E("group.manySel", {
				blocks: t.length,
				groups: r.length
			}) : E("inspector.many", { n: t.length })), f("div", { class: "ls-insp-acts col" }, n && !e.canvas.readOnly ? o({
				label: E("group.make"),
				icon: m("group"),
				primary: !0,
				onClick: () => e.canvas.groupSelection()
			}) : null, o({
				label: E("menu.removeBlocks", { n: t.length + r.length }),
				danger: !0,
				icon: m("trash"),
				onClick: () => e.canvas.removeSelection()
			}))];
		}
		if (n.length) return [f("p", { class: "ls-insp-note" }, E("inspector.links", { n: n.length })), f("div", { class: "ls-insp-acts" }, o({
			label: E("menu.removeLink"),
			danger: !0,
			icon: m("trash"),
			onClick: () => e.canvas.removeSelection()
		}))];
		let a = i.schemaPorts((e) => this.#e.blockDef(e)), s = [this.#P(E("inspector.schema"))];
		s.push(this.#F(E("inspector.name"), f("span", { class: "ls-ro" }, e.name))), s.push(this.#F(E("inspector.blocks"), f("span", { class: "ls-ro" }, String(i.data.blocks.length)))), s.push(this.#P(E("inspector.schemaPorts"))), !a.inputs.length && !a.outputs.length && s.push(f("p", { class: "ls-hint" }, E("inspector.noSchemaPorts")));
		for (let e of a.inputs) s.push(f("div", { class: "ls-port-line" }, m("portIn"), f("span", {}, e.name), f("em", {}, E(`type.${e.type}`))));
		for (let e of a.outputs) s.push(f("div", { class: "ls-port-line" }, m("portOut"), f("span", {}, e.name), f("em", {}, E(`type.${e.type}`))));
		return s.push(f("p", { class: "ls-hint" }, E("inspector.schemaHint"))), s;
	}
	#h(e, t) {
		if (!t) return [];
		let n = this.#e, r = e.doc, i = e.canvas.readOnly, a = [];
		a.push(f("div", { class: "ls-insp-h cat-group" }, m("group"), f("b", {}, t.name), es(n, "ide/groups"))), a.push(this.#F(E("inspector.name"), this.#l(C({
			value: t.name,
			maxLength: 80,
			disabled: i,
			onChange: this.#u("group.name", (e) => e.trim() ? r.setGroup(t.id, { name: e }) : E("inspector.errEmpty"))
		}), "group.name"))), a.push(f("div", { class: "ls-field" }, this.#l(u({
			value: t.collapsed,
			label: E("group.collapsedField"),
			disabled: i,
			onChange: this.#u("group.collapsed", (e) => r.setGroup(t.id, { collapsed: e }))
		}), "group.collapsed"))), a.push(f("div", { class: "ls-field" }, this.#l(u({
			value: t.thread,
			label: E("group.threadField"),
			disabled: i,
			onChange: this.#u("group.thread", (e) => r.setGroup(t.id, { thread: e }))
		}), "group.thread"))), a.push(f("p", { class: "ls-hint" }, E("group.threadHint"))), t.thread && t.blocks.some((e) => [
			"schemaIn",
			"schemaOut",
			"component"
		].includes(n.blockDef(r.block(e)?.type)?.role)) && a.push(f("p", { class: "ls-insp-note warn" }, E("group.threadNo"))), a.push(this.#P(E("group.run")));
		let s = r.data.links.filter((e) => e.to[0] === t.id), c = r.data.links.filter((e) => e.from[0] === t.id);
		if (a.push(f("p", { class: `ls-insp-note${s.length ? "" : " warn"}` }, s.length ? E("group.runOn", { n: s.length }) : E("group.runOff"))), a.push(f("p", { class: "ls-hint" }, E("group.runInside", { n: c.length }))), a.push(this.#P(E("group.exposed"))), !t.expose.length) a.push(f("p", { class: "ls-hint" }, E("group.noExposed")));
		else {
			let o = [];
			t.expose.forEach((a, s) => {
				let c = r.block(a.block), l = c && n.blockDef(c.type), u = l?.role === "component" ? e.componentOf(c) : null, d = l && Se(c, l, {
					lang: T.lang,
					component: u,
					errorLabel: E("port.error")
				})[a.side === "in" ? "inputs" : "outputs"].find((e) => e.name === a.port);
				if (!d) return;
				let p = `${c.label || n.label(l)} › ${d.label}`;
				o.push(f("tr", {}, f("td", { class: "vis" }, f("span", { title: E(a.side === "in" ? "inspector.inputs" : "inspector.outputs") }, m(a.side === "in" ? "portIn" : "portOut"))), f("td", { class: "nm" }, f("i", { class: `ls-dotc t-${d.type}` }), this.#l(C({
					value: a.name ?? "",
					placeholder: d.label,
					maxLength: 60,
					className: "ls-port-name",
					disabled: i,
					onChange: this.#u(`expose:${a.block}:${a.side}:${a.port}`, (e) => {
						r.renameExposed(t.id, a.block, a.side, a.port, e);
					})
				}), `expose:${a.block}:${a.side}:${a.port}`)), f("td", { class: "acts" }, f("span", { class: "ls-port-acts" }, f("button", {
					type: "button",
					class: "ls-icon-btn",
					title: E("inspector.up"),
					disabled: i || s === 0,
					onclick: () => r.moveExposed(t.id, s, s - 1)
				}, m("arrowUp")), f("button", {
					type: "button",
					class: "ls-icon-btn",
					title: E("inspector.down"),
					disabled: i || s === t.expose.length - 1,
					onclick: () => r.moveExposed(t.id, s, s + 1)
				}, m("arrowDown")), f("button", {
					type: "button",
					class: "ls-link-btn danger",
					disabled: i,
					onclick: () => this.#g(e, t, a, d.label)
				}, E("inspector.removePort")))))), o.push(f("tr", { class: "opts" }, f("td", { colspan: 3 }, f("span", { class: "ls-hint" }, p))));
			}), a.push(f("table", { class: "ls-ports" }, ...o));
		}
		return a.push(f("p", { class: "ls-hint" }, E("group.exposeHint"))), a.push(this.#P(E("inspector.blocks"))), a.push(f("p", { class: "ls-hint" }, E("group.blocks", { n: t.blocks.length }))), a.push(f("div", { class: "ls-insp-acts col" }, o({
			label: E("group.ungroup"),
			icon: m("group"),
			disabled: i,
			onClick: () => e.canvas.ungroupSelection()
		}), o({
			label: E("group.remove"),
			icon: m("trash"),
			danger: !0,
			disabled: i,
			onClick: () => e.canvas.removeSelection()
		}))), a;
	}
	async #g(e, t, n, r) {
		let i = e.doc, a = (e) => t.blocks.includes(e) || e === t.id, o = i.data.links.filter((e) => n.side === "out" ? e.from[0] === n.block && e.from[1] === n.port && !a(e.to[0]) : e.to[0] === n.block && e.to[1] === n.port && !a(e.from[0]));
		o.length && await y(this.#e.win, {
			icon: "warning",
			title: E("group.unexposeQ", { name: r }),
			text: E("inspector.removeLinks", { n: o.length }),
			buttons: ["cancel", {
				value: "ok",
				label: E("group.unexpose"),
				danger: !0
			}]
		}) !== "ok" || i.setExposed(t.id, n.block, n.side, n.port, !1);
	}
	#_(e, t, n, r) {
		let i = e.doc.groupOf(t.id);
		if (!i) return null;
		let a = n === "inputs" ? "in" : "out", o = i.expose.some((e) => e.block === t.id && e.side === a && e.port === r.name), s = E(o ? "group.unexpose" : "group.expose");
		return f("button", {
			type: "button",
			class: `ls-icon-btn ls-expose${o ? " on" : ""}`,
			title: s,
			"aria-label": `${s}: ${r.label}`,
			"aria-pressed": o ? "true" : "false",
			disabled: e.canvas?.readOnly,
			onclick: () => o ? this.#g(e, i, {
				block: t.id,
				side: a,
				port: r.name
			}, r.label) : e.doc.setExposed(i.id, t.id, a, r.name, !0)
		}, m(n === "inputs" ? "portIn" : "portOut"));
	}
	#v(e, t) {
		if (!t) return [];
		let n = this.#e, r = e.doc, i = n.blockDef(t.type), a = [];
		if (!i) return [f("p", { class: "ls-insp-note warn" }, E("block.missingText", { type: t.type })), f("div", { class: "ls-insp-acts" }, o({
			label: E("menu.removeBlock"),
			danger: !0,
			icon: m("trash"),
			onClick: () => e.canvas.removeSelection()
		}))];
		a.push(f("div", { class: `ls-insp-h cat-${i.category}` }, m(i.icon ?? "blocks"), f("b", {}, n.label(i)), es(n, Jo(n, t, (t) => e.componentOf(t))))), i.description && a.push(f("p", { class: "ls-hint" }, n.label({ label: i.description }))), i.obsolete && a.push(f("p", { class: "ls-insp-note warn" }, [E("block.obsolete"), n.label({ label: i.obsolete })].filter(Boolean).join(" "))), i.role || a.push(this.#F(E("inspector.label"), this.#l(C({
			value: t.label ?? "",
			placeholder: n.label(i),
			maxLength: 80,
			onChange: this.#u("label", (e) => {
				r.setLabel(t.id, e.trim());
			})
		}), "label")));
		let s = r.groupOf(t.id);
		s && a.push(f("div", { class: "ls-port-line" }, m("group"), f("span", {}, E("group.inGroup", { name: s.name })), f("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => e.canvas.select([], [], { groups: [s.id] })
		}, E("group.show")))), i.role === "component" && a.push(...this.#M(e, t)), da(i.type) && a.push(...this.#y(e, t));
		let c = (i.config ?? []).filter((e) => i.role !== "component" && !(da(i.type) && qs.has(e.key)));
		if (c.length) {
			a.push(this.#P(E("inspector.settings")));
			let o = new Set(c.filter((e) => this.#S(r, t, i, e)).map((e) => e.key));
			for (let r of c) {
				if (r.when && !Object.entries(r.when).every(([e, n]) => o.has(e) || (Array.isArray(n) ? n.includes(t.config[e]) : t.config[e] === n))) continue;
				let s = r.type === "checkbox" ? f("div", { class: "ls-field" }, this.#l(u({
					value: !!t.config[r.key],
					label: n.label(r),
					onChange: this.#u(`cfg:${r.key}`, (n) => {
						e.doc.setConfig(t.id, r.key, n);
					})
				}), `cfg:${r.key}`)) : this.#F(n.label(r), this.#O(e, t, i, r));
				if (a.push(f("div", { class: `ls-set${o.has(r.key) ? " linked" : ""}` }, s, this.#C(e, t, i, r, o.has(r.key)))), o.has(r.key)) {
					let e = r.link === "port" ? Ee(r, T.lang) : Se(t, i, { lang: T.lang }).inputs.find((e) => e.name === r.link)?.label ?? r.link;
					a.push(f("p", { class: "ls-hint ls-set-hint" }, E(r.link === "port" ? "inspector.settingLinked" : "inspector.settingInput", { name: e })));
				}
			}
			(i.role === "schemaIn" || i.role === "schemaOut") && a.push(...this.#j(e, t, i));
		}
		if (i.role === "drawing") return a.push(f("p", { class: "ls-hint" }, E("inspector.drawingHint"))), a.push(this.#P(E("inspector.block"))), a.push(f("p", { class: "ls-hint mono" }, `${i.type} v${i.version}`)), a;
		let l = i.role === "component" ? e.canvas && this.#N(e, t) : null, d = Se(t, i, {
			lang: T.lang,
			component: l,
			errorLabel: E("port.error")
		});
		a.push(this.#P(E("inspector.ports"))), a.push(this.#b(e, t, i, d, l));
		let p = l?.def?.grow ? Es(n, t.config.window) : null;
		if (p && a.push(...Os(n, p, p.find(t.config.component).node, l.def, { disabled: e.canvas?.readOnly })), i.grow && !l && !da(i.type)) {
			let e = [];
			for (let a of ["inputs", "outputs"]) {
				let s = i.grow[a];
				if (!s) continue;
				let c = t.added?.[a]?.length ?? 0, l = Math.min(s.max, n.limits?.maxAddedPorts ?? 32);
				e.push(o({
					label: E(a === "inputs" ? "inspector.addInput" : "inspector.addOutput"),
					icon: m("plus"),
					primary: !0,
					onClick: () => {
						try {
							r.addPort(t.id, i, a, {
								limit: l,
								lang: T.lang
							});
						} catch (e) {
							y(n.win, {
								icon: "warning",
								title: e.message
							});
						}
					}
				})), c >= l && (e.at(-1).disabled = !0), e.push(f("span", { class: "ls-hint" }, E("inspector.addedCount", {
					n: c,
					max: l
				})));
			}
			a.push(f("div", { class: "ls-insp-acts col" }, ...e));
		}
		a.push(this.#P(E("inspector.block")));
		let h = (n.catalog?.packages ?? []).find((e) => e.blocks.some((e) => e.type === i.type));
		return a.push(f("p", { class: "ls-hint mono" }, `${i.type} v${i.version}${h ? ` · ${h.name} ${h.version}` : ""}`)), a;
	}
	#y(e, t) {
		let n = this.#e, r = e.doc, i = [], a = ma(t), s = t.config?.custom;
		if (s && i.push(f("p", { class: "ls-hint" }, m(s.icon || "blocks"), " ", E("custom.instance", {
			name: s.name,
			version: s.version
		}), s.testOnly ? ` · ${E("custom.onlyTests")}` : "")), i.push(f("div", { class: "ls-insp-acts col" }, o({
			label: E("script.edit"),
			icon: m("code"),
			primary: !0,
			onClick: () => n.openScript(e, t.id)
		}), o({
			label: E("custom.saveAs"),
			icon: m("save"),
			onClick: () => co(n, r, t.id)
		}))), a.errors.length && i.push(f("p", { class: "ls-insp-note warn" }, E("script.headerErrors", { n: a.errors.length }))), a.params.length) {
			i.push(this.#P(E("script.params")));
			let e = t.config?.params ?? {}, n = (e, n) => r.edit("param", (r) => {
				let i = r.blocks.find((e) => e.id === t.id);
				i && (i.config.params ??= {}, n === void 0 ? delete i.config.params[e] : i.config.params[e] = n);
			});
			for (let t of a.params) {
				let r = Object.hasOwn(e, t.name) ? e[t.name] : t.value, a = t.note ? `${t.name} — ${t.note}` : t.name, o = `param:${t.name}`;
				if (t.type === "bool") {
					i.push(f("div", { class: "ls-field" }, this.#l(u({
						value: !!r,
						label: a,
						onChange: this.#u(o, (e) => {
							n(t.name, e);
						})
					}), o)));
					continue;
				}
				let s = t.type === "text" ? String(r ?? "") : JSON.stringify(r ?? null);
				i.push(this.#F(a, this.#l(C({
					value: s,
					placeholder: t.type === "text" ? String(t.value ?? "") : JSON.stringify(t.value ?? null),
					maxLength: 4e3,
					onChange: this.#u(o, (e) => {
						if (e.trim() === "") {
							n(t.name, void 0);
							return;
						}
						if (t.type === "text") {
							n(t.name, e);
							return;
						}
						let r;
						try {
							r = JSON.parse(e);
						} catch {
							return E("script.badParam", {
								name: t.name,
								type: t.type
							});
						}
						if (t.type === "number" && typeof r != "number") return E("script.badParam", {
							name: t.name,
							type: t.type
						});
						n(t.name, r);
					})
				}), o)));
			}
		}
		return i;
	}
	#b(e, t, n, r, i) {
		let a = e.doc, o = [], s = i ? Es(this.#e, t.config.window) : null, c = s?.find(t.config.component)?.node, l = !!e.canvas?.readOnly;
		for (let u of ["inputs", "outputs"]) {
			let d = r[u];
			if (!d.length) continue;
			o.push(f("tr", { class: "side" }, f("th", { colspan: 4 }, E(u === "inputs" ? "inspector.inputs" : "inspector.outputs"))));
			let p = d.filter((e) => e.added);
			for (let r of d) {
				let d = r.added && i && c ? ks(this.#e, s, c, i.def, u, r, { disabled: l }) : r.added && n.grow?.[u]?.name === "user" && !i ? this.#l(C({
					value: r.label,
					maxLength: 60,
					className: "ls-port-name",
					onChange: this.#u(`port:${u}:${r.name}`, (e) => e.trim() ? void a.renamePort(t.id, u, r.name, e) : E("inspector.errEmpty"))
				}), `port:${u}:${r.name}`) : f("span", { class: r.added ? "added" : "" }, r.label), h;
				if (r.setting) {
					let i = (n.config ?? []).find((e) => e.key === r.setting);
					h = f("button", {
						type: "button",
						class: "ls-link-btn danger",
						disabled: e.canvas?.readOnly,
						onclick: () => i && this.#w(e, t, n, i, !1)
					}, E("inspector.unlinkShort"));
				} else if (!r.added) h = f("span", {
					class: "ls-lock",
					title: E("inspector.basePort")
				}, m("lock"));
				else if (da(n.type)) h = f("span", {
					class: "ls-lock",
					title: E("script.portFromScript")
				}, m("code"));
				else if (i && c) h = As(this.#e, s, t.config.window, c, u, r, { disabled: l });
				else if (i) h = f("span", { class: "ls-hint" }, E("inspector.ofComponent"));
				else {
					let n = p.indexOf(r);
					h = f("span", { class: "ls-port-acts" }, f("button", {
						type: "button",
						class: "ls-icon-btn",
						title: E("inspector.up"),
						disabled: n === 0,
						onclick: () => a.movePort(t.id, u, n, n - 1)
					}, m("arrowUp")), f("button", {
						type: "button",
						class: "ls-icon-btn",
						title: E("inspector.down"),
						disabled: n === p.length - 1,
						onclick: () => a.movePort(t.id, u, n, n + 1)
					}, m("arrowDown")), f("button", {
						type: "button",
						class: "ls-link-btn danger",
						onclick: () => this.#D(e, t, u, r)
					}, E("inspector.removePort")));
				}
				o.push(f("tr", { class: `${r.error ? "err" : ""}${r.hidden && !this.#x(a, t, u, r) ? " hid" : ""}` }, f("td", { class: `vis${a.groupOf(t.id) ? " two" : ""}` }, this.#T(e, t, u, r), this.#_(e, t, u, r)), f("td", { class: "nm" }, f("i", { class: `ls-dotc t-${r.type}` }), d), f("td", { class: "ty" }, E(`type.${r.type}`)), f("td", { class: "acts" }, h))), u === "inputs" && !r.error && !i && o.push(f("tr", { class: "opts" }, f("td", { colspan: 4 }, this.#E(a, t, r))));
			}
		}
		return f("table", { class: "ls-ports" }, ...o);
	}
	#x(e, t, n, r) {
		return e.linksOf(t.id, r.name, n).length > 0;
	}
	#S(e, t, n, r) {
		if (!r.link) return !1;
		if (r.link === "port") return (t.settings ?? []).includes(r.key);
		let i = Se(t, n, { lang: T.lang }).inputs.find((e) => e.name === r.link);
		return !!i && (!i.hidden || e.linksOf(t.id, i.name, "inputs").length > 0);
	}
	#C(e, t, n, r, i) {
		let a = !!r.link, o = E(a ? i ? "inspector.unlinkSetting" : "inspector.linkSetting" : "inspector.notLinkable");
		return f("button", {
			type: "button",
			class: `ls-icon-btn ls-set-link${i ? " on" : ""}`,
			title: o,
			"aria-label": `${o}: ${this.#e.label(r)}`,
			"aria-pressed": a ? i ? "true" : "false" : null,
			"aria-disabled": a ? null : "true",
			disabled: e.canvas?.readOnly,
			onclick: () => {
				a && this.#w(e, t, n, r, !i);
			}
		}, m("link"));
	}
	async #w(e, t, n, r, i) {
		let a = e.doc, o = r.link === "port" ? "$" + r.key : r.link, s = i ? [] : a.linksOf(t.id, o, "inputs");
		if (s.length && await y(this.#e.win, {
			icon: "warning",
			title: E("inspector.unlinkSettingQ", { name: this.#e.label(r) }),
			text: E("inspector.removeLinks", { n: s.length }),
			buttons: ["cancel", {
				value: "ok",
				label: E("inspector.unlinkShort"),
				danger: !0
			}]
		}) !== "ok") return;
		if (r.link === "port") {
			a.setSettingLinked(t.id, r.key, i);
			return;
		}
		let c = Se(t, n, { lang: T.lang }).inputs.find((e) => e.name === o);
		s.length && a.disconnect(s), a.setPortHidden(t.id, "inputs", o, !i, c?.hiddenByDefault ?? null);
	}
	#T(e, t, n, r) {
		let i = this.#x(e.doc, t, n, r), a = r.hidden && !i, o = `${n}:${r.name}`;
		return f("button", {
			type: "button",
			class: `ls-icon-btn ls-eye${a ? " off" : ""}`,
			title: E(i ? "inspector.linkedPort" : a ? "inspector.showPort" : "inspector.hidePort"),
			"aria-label": `${E(i ? "inspector.linkedPort" : a ? "inspector.showPort" : "inspector.hidePort")}: ${r.label}`,
			"aria-disabled": i ? "true" : null,
			disabled: e.canvas?.readOnly,
			dataset: { eye: o },
			onclick: () => {
				i || (e.doc.setPortHidden(t.id, n, r.name, !a, r.hiddenByDefault), [...this.el.querySelectorAll("[data-eye]")].find((e) => e.dataset.eye === o)?.focus());
			}
		}, m(a ? "eyeOff" : "eye"));
	}
	#E(e, t, n) {
		let r = t.ports?.[n.name] ?? {};
		return f("span", { class: "ls-in-opts" }, this.#l(u({
			value: n.setting ? r.trigger === !0 : r.trigger !== !1,
			label: E("inspector.starts"),
			onChange: this.#u(`trigger:${n.name}`, (r) => {
				e.setPort(t.id, n.name, { trigger: r });
			})
		}), `trigger:${n.name}`), n.type === "pulse" ? null : this.#l(C({
			value: r.start === void 0 ? "" : JSON.stringify(r.start),
			placeholder: E("inspector.startValue"),
			className: "ls-start",
			mono: !0,
			onChange: this.#u(`start:${n.name}`, (r) => {
				let i = r.trim();
				if (i === "") i = null;
				else try {
					i = JSON.parse(i);
				} catch {}
				e.setPort(t.id, n.name, { start: i });
			})
		}), `start:${n.name}`));
	}
	async #D(e, t, n, r) {
		let i = e.doc, a = i.linksOf(t.id, r.name, n);
		a.length && await y(this.#e.win, {
			icon: "warning",
			title: E("inspector.removeQ", { name: r.label }),
			text: E("inspector.removeLinks", { n: a.length }),
			buttons: ["cancel", {
				value: "ok",
				label: E("inspector.removePort"),
				danger: !0
			}]
		}) !== "ok" || i.removePort(t.id, n, r.name);
	}
	#O(e, t, n, r) {
		let i = e.doc, a = this.#e, o = t.config[r.key], s = `cfg:${r.key}`, c = (n.role === "schemaIn" || n.role === "schemaOut") && r.key === "port", l = (s) => {
			if (c) {
				let r = String(s ?? "").trim();
				if (!r) return E("inspector.errEmpty");
				if (i.data.blocks.some((e) => e.id !== t.id && a.blockDef(e.type)?.role === n.role && String(e.config.port ?? "") === r)) return E("inspector.errPortTaken", { name: r });
				a.ws?.project && a.ws.project.renamePortRef(e.name, String(o ?? ""), String(s));
			}
			i.setConfig(t.id, r.key, s);
		}, d = this.#u(s, l), f;
		switch (r.type) {
			case "checkbox":
				f = u({
					value: !!o,
					onChange: d
				});
				break;
			case "select":
				f = x({
					value: o,
					options: (r.options ?? []).map((e) => typeof e == "object" ? {
						value: e.value,
						label: a.label(e)
					} : {
						value: e,
						label: Ys(r.key, e)
					}),
					onChange: d
				});
				break;
			case "number": {
				let e = C({
					type: "number",
					value: o ?? "",
					min: r.min,
					max: r.max,
					step: r.step ?? "any",
					onChange: this.#u(s, (t) => {
						if (e.validity.badInput) return E("inspector.errNumber");
						if (t === "") return l(null);
						let n = Number(t);
						return Number.isFinite(n) ? r.min != null && n < r.min ? E("inspector.errMin", { min: r.min }) : r.max != null && n > r.max ? E("inspector.errMax", { max: r.max }) : l(n) : E("inspector.errNumber");
					})
				});
				f = e;
				break;
			}
			case "console":
				f = x({
					value: o ?? "main",
					options: this.#A().map((e) => ({
						value: e.id,
						label: e.name
					})),
					onChange: d
				});
				break;
			case "secret":
				f = this.#k(o, l, s);
				break;
			case "code":
				f = Cs({
					value: o ?? "",
					onChange: d,
					rows: 6,
					maxLength: r.maxLength ?? 2e4,
					mono: !0,
					className: "ls-code",
					label: a.label(r)
				});
				break;
			case "json":
				f = C({
					value: o === void 0 ? "" : JSON.stringify(o),
					mono: !0,
					onChange: this.#u(s, (e) => {
						let t;
						try {
							t = JSON.parse(e);
						} catch {
							t = e;
						}
						return l(t);
					})
				});
				break;
			case "textarea":
				f = Cs({
					value: o ?? "",
					onChange: d
				});
				break;
			case "color":
				f = ws({
					value: o ?? "",
					onChange: d
				});
				break;
			default: f = C({
				value: o ?? "",
				maxLength: 2e3,
				onChange: d
			});
		}
		return this.#l(f, s);
	}
	#k(e, t, n) {
		let r = typeof e == "string" && e !== "", i = f("div", { class: "ls-secret-status" }, E(r ? "inspector.secretSaved" : "inspector.secretEmpty")), a = C({
			type: "password",
			value: "",
			placeholder: r ? "••••••••" : "",
			onChange: async (e) => {
				if (e === "") return;
				let r;
				try {
					r = await w.seal(e);
				} catch (e) {
					this.#f(n, "", E("inspector.secretFailed", { message: e?.message ?? String(e) }));
					return;
				}
				this.#d(n, "", () => t(r));
			}
		}), s = r ? o({
			label: E("inspector.secretClear"),
			onClick: () => this.#d(n, "", () => t(""))
		}) : null;
		return f("div", { class: "ls-secret" }, a, i, s);
	}
	#A() {
		return (this.#e.ws?.project?.data.consoles.list ?? this.#e.current?.doc?.data.consoles?.list ?? [{
			id: "main",
			name: E("console.main")
		}]).map((e) => ({
			id: e.id,
			name: e.id === "main" ? `${e.name || E("console.main")} ★` : e.name
		}));
	}
	#j(e, t, n) {
		let r = this.#e.ws?.project;
		if (!r) return [f("p", { class: "ls-hint" }, E("inspector.aloneHint"))];
		let i = `${e.name}:${t.config.port}`, a = r.data.links.filter((e) => n.role === "schemaOut" ? e.from === i : e.to === i), s = [this.#P(E("inspector.projectLinks"))];
		a.length || s.push(f("p", { class: "ls-hint" }, E("inspector.noProjectLinks")));
		for (let e of a) {
			let t = n.role === "schemaOut" ? e.to : e.from;
			s.push(f("div", { class: "ls-port-line" }, m(n.role === "schemaOut" ? "arrowRight" : "arrowLeft"), f("span", {}, t.replace(":", " › ")), f("button", {
				type: "button",
				class: "ls-link-btn danger",
				onclick: () => r.unlink(e.from, e.to)
			}, E("inspector.unlink"))));
		}
		return s.push(f("div", { class: "ls-insp-acts" }, o({
			label: E("inspector.inMap"),
			icon: m("grid"),
			onClick: () => this.#e.openMap()
		}))), s;
	}
	#M(e, t) {
		let n = this.#e.ws, r = [this.#P(E("inspector.component"))];
		if (!n?.project) return [...r, f("p", { class: "ls-hint" }, E("inspector.componentAlone"))];
		let i = n.windowNames({ tests: !!e.test });
		r.push(this.#F(E("inspector.window"), this.#l(x({
			value: t.config.window,
			options: i,
			onChange: this.#u("comp.window", (n) => {
				e.doc.setConfig(t.id, "window", n), e.doc.setConfig(t.id, "component", "");
			})
		}), "comp.window")));
		let a = n.loaded(n.windowPath(t.config.window) ?? ""), o = a ? a.components((e) => this.#e.componentDef(e)).map((e) => ({
			value: e.id,
			label: `${e.props?.label || e.props?.text || e.id} · ${this.#e.label(this.#e.componentDef(e.type)) || e.type}`
		})) : [];
		return r.push(this.#F(E("inspector.componentName"), this.#l(x({
			value: t.config.component,
			options: [{
				value: "",
				label: "—"
			}, ...o],
			onChange: this.#u("comp.component", (n) => {
				e.doc.setConfig(t.id, "component", n);
			})
		}), "comp.component"))), r;
	}
	#N(e, t) {
		let n = this.#e.ws, r = n?.project ? n.windowPath(t.config.window) : null, i = r ? n.loaded(r)?.find(t.config.component)?.node : null;
		return i ? {
			def: this.#e.componentDef(i.type),
			added: i.added ?? {
				inputs: [],
				outputs: []
			}
		} : null;
	}
	#P(e) {
		return f("h5", { class: "ls-sec" }, e);
	}
	#F(e, t) {
		return f("label", { class: "ls-field" }, f("span", {}, e), t);
	}
};
function Ys(e, t) {
	let n = `opt.${e}.${t}`, r = E(n);
	return r === n ? String(t) : r;
}
// app/bottom.js
var Xs = class {
	#e;
	#t = null;
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	#i = [];
	#a = /* @__PURE__ */ new Map();
	#o = null;
	#s = null;
	#c;
	#l;
	constructor(e) {
		this.#e = e;
		let t = e.dock;
		t.register({
			id: "console",
			orientation: "horizontal",
			dock: "bottom",
			order: 10,
			icon: "terminal",
			title: () => E("console.main"),
			group: {
				list: () => this.#u(),
				add: () => this.#h(),
				canAdd: () => !!this.#e.ws?.project,
				get addLabel() {
					return E("console.add");
				}
			},
			decorate: (e) => [
				f("i", {
					class: "cdot",
					style: `background:${e?.color || "#6b7280"}`
				}),
				...e?.main ? [f("b", {
					class: "star",
					title: E("console.mainHint")
				}, "★")] : [],
				...e?.ask ? [f("b", {
					class: "kb",
					title: E("console.asking")
				}, "⌨")] : []
			],
			menu: (e, t) => t && !t.main && this.#e.ws?.project?.data.consoles.list.some((e) => e.id === t.id) ? [{
				label: E("console.remove"),
				icon: "trash",
				danger: !0,
				action: () => this.#g(t)
			}] : [],
			mount: (e, t, n) => {
				this.#r.set(n.id, {
					el: e,
					panel: t
				});
				let r = t.on("show", () => this.#d(n.id));
				return this.#d(n.id), () => {
					r(), this.#r.delete(n.id);
				};
			}
		}), t.register({
			id: "test",
			orientation: "horizontal",
			dock: "bottom",
			order: 20,
			icon: "check",
			title: () => E("test.tab"),
			available: () => !!this.#e.runner?.testLog,
			decorate: () => [f("i", { class: `ls-ts-dot ${this.#e.runner.testLog?.verdict ?? ""}` })],
			mount: (e, t) => {
				this.#c = e, this.#o = t, t.on("show", () => this.renderTest());
			}
		}), t.register({
			id: "problems",
			orientation: "horizontal",
			dock: "bottom",
			order: 30,
			icon: "warning",
			title: () => E("problems.title"),
			mount: (e, t) => {
				this.#l = e, this.#s = t, e.append(this.#p());
			}
		});
	}
	#u() {
		let e = this.#t;
		return e ? e.list().map((e) => ({
			id: e.id,
			title: e.name,
			color: e.color,
			main: e.main,
			ask: !!e.ask
		})) : (this.#e.ws?.project?.data.consoles.list ?? [{
			id: "main",
			name: E("console.main")
		}]).map((e) => ({
			id: e.id,
			title: e.id === "main" ? e.name || E("console.main") : e.name,
			color: e.color ?? null,
			main: e.id === "main",
			ask: !1
		}));
	}
	attach(e) {
		for (let e of this.#n.values()) e.destroy();
		this.#n.clear(), this.#t = e ?? null, e && (e.on("change", ({ console: t }) => {
			let n = t ? e.get(t) : e.list().find((e) => e.lines.length);
			n?.lines.length && this.#e.dock.reveal(`console/${n.id}`), this.render();
		}), e.on("ask", ({ console: e }) => {
			this.render(), this.#e.dock.reveal(`console/${e}`, {
				force: !0,
				unhide: !0
			}), this.#n.get(e)?.focus();
		}), e.on("done", () => this.render())), this.render();
	}
	showTest() {
		this.#a.clear(), this.#e.dock.render(), this.#e.dock.open("test"), this.renderTest();
	}
	renderTest() {
		this.#e.dock.render(), this.#o?.visible && this.#c.replaceChildren(this.#f());
	}
	setProblems(e) {
		this.#i = e, this.#s?.badge(e.length || null), this.#l?.replaceChildren(this.#p()), e.length && this.#e.dock.reveal("problems", { force: !0 });
	}
	render() {
		this.#e.dock.render();
		for (let e of this.#r.keys()) this.#d(e);
	}
	#d(e) {
		let t = this.#r.get(e);
		if (!t) return;
		let n = this.#t;
		if (!n || !n.get(e)) {
			t.el.querySelector(":scope > .ls-empty") || t.el.replaceChildren(f("p", { class: "ls-empty" }, E("console.idle")));
			return;
		}
		let r = this.#n.get(e);
		r || (r = new Ss(n, {
			console: e,
			labels: {
				hint: E("console.hint"),
				kinds: {
					text: E("kind.text"),
					number: E("kind.number"),
					bool: E("kind.bool"),
					key: E("kind.key")
				}
			}
		}), this.#n.set(e, r)), (t.el.childNodes.length !== 1 || t.el.firstChild !== r.el) && t.el.replaceChildren(r.el);
	}
	#f() {
		let e = this.#e.runner, t = e.testLog;
		if (!t) return f("p", { class: "ls-empty" }, E("test.noRun"));
		let n = !!e.testPath, r = (e) => f("span", { class: `ls-ts-v ${e}` }, E(`test.verdict.${e}`)), i = (e) => Number.isFinite(e) ? `${(e / 1e3).toFixed(+(e < 1e4))} s` : "", a = t.scenarios.map((e) => f("details", {
			class: `ls-ts-sc ${e.status}`,
			open: this.#a.get(e.id) ?? [
				"running",
				"failed",
				"error"
			].includes(e.status),
			ontoggle: (t) => this.#a.set(e.id, t.target.open)
		}, f("summary", {}, r(e.status), f("b", {}, e.name), e.error ? f("em", {}, e.error) : null), e.alarm ? f("p", {
			class: "ls-tpan-alarm",
			role: "alert"
		}, m("warning"), f("span", {}, E("tpan.alarm", {
			name: e.alarm.alarm,
			message: e.alarm.message ?? ""
		}))) : null, f("ul", { class: "ls-ts-steps-live" }, ...e.steps.map((e) => f("li", { class: `${e.verdict}${e.manual ? " manual" : ""}` }, f("span", { class: "at" }, i(e.at)), e.manual ? f("span", {}, E("tpan.byHand")) : f("span", {}, `${e.phase === "steps" ? "" : `${E(`test.phase.${e.phase}`)} · `}${e.index}. ${E(`test.do.${e.do}`)}`, e.forced ? f("b", {
			class: "ls-tpan-badge",
			title: E("tpan.forcedHint", { actual: E(`test.verdict.${e.actual ?? "ok"}`) })
		}, E("tpan.forcedBadge")) : null, e.tries > 1 ? f("b", { class: "ls-tpan-badge" }, E("tpan.tries", { n: e.tries })) : null), e.message ? f("span", { class: "msg" }, e.message) : null)), ...[...e.checks.values()].map((e) => f("li", { class: e.pass ? "passed" : "failed" }, f("span", { class: "at" }, "✓"), f("span", {}, E("test.checkNamed", { name: e.name })), f("span", { class: "msg" }, e.got ?? "")))))), o = t.cases.length ? f("ul", { class: "ls-ts-steps-live" }, ...t.cases.map((e) => f("li", { class: e.verdict }, f("span", { class: "at" }, `#${e.index}`), f("span", {}, E("test.caseN", { n: e.index })), e.message ? f("span", { class: "msg" }, e.message) : null))) : null;
		return f("div", { class: "ls-ts-live" }, f("div", { class: "ls-ts-live-h" }, r(t.verdict), f("b", {}, t.name), t.config ? f("span", { class: "ls-tpan-badge" }, E("tpan.configBadge", { name: t.config })) : null, t.paused && n ? f("span", { class: "ls-tpan-paused" }, E(t.pauseReason === "breakpoint" ? "tpan.atBreakpoint" : "tpan.paused")) : null, t.error ? f("em", {}, t.error) : null, f("span", { class: "sp" }), n ? f("button", {
			type: "button",
			class: "act",
			onclick: () => e.panel.open()
		}, m("gauge"), E("tpan.title")) : null, n ? f("button", {
			type: "button",
			class: "act",
			onclick: () => w.testControl(e.program.id, { op: t.paused ? "resume" : "pause" }).catch(() => {})
		}, m(t.paused ? "play" : "pause"), E(t.paused ? "tpan.resume" : "tpan.pause")) : null, n ? f("button", {
			type: "button",
			class: "act",
			onclick: () => e.stop()
		}, m("stop"), E("test.stop")) : null, t.report ? f("button", {
			type: "button",
			class: "act",
			onclick: () => this.#e.openReport(t.report)
		}, m("chart"), E("test.openReport")) : null, n ? null : f("button", {
			type: "button",
			class: "act",
			onclick: () => e.runTest(t.path, { config: t.configId ?? null })
		}, m("play"), E("test.runAgain"))), ...a, o);
	}
	#p() {
		return this.#i.length ? f("ul", { class: "ls-problems" }, ...this.#i.map((e) => f("li", {
			class: e.level ?? "error",
			tabIndex: 0,
			onclick: () => this.#m(e.where),
			onkeydown: (t) => {
				t.key === "Enter" && this.#m(e.where);
			}
		}, m(e.level === "warning" ? "warning" : "error"), f("span", {}, e.message), e.where?.schema ? f("em", {}, e.where.schema) : e.where?.window ? f("em", {}, e.where.window) : null))) : f("p", { class: "ls-empty" }, E("problems.none"));
	}
	async #m(e) {
		let t = this.#e;
		if (e && t.ws) {
			if (e.schema) {
				let n = t.ws.project?.data.schemas[e.schema] ?? (t.ws.single ? [...t.tabs].find((e) => e.kind === "schema")?.path : null);
				if (!n) return;
				await t.openElement("schemas", n), e.block && (t.current?.view.canvas.select([e.block]), t.current?.view.canvas.fit([e.block]));
			} else if (e.window) {
				let n = t.ws.project?.data.windows[e.window];
				n && t.openElement("windows", n);
			}
		}
	}
	async #h() {
		let e = this.#e.ws?.project;
		if (!e) return;
		let t = await y(this.#e.win, {
			icon: "terminal",
			title: E("console.add"),
			fields: [{
				name: "name",
				label: E("explorer.name"),
				value: "",
				required: !0,
				maxLength: 60
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.create"),
				primary: !0
			}]
		});
		if (t?.button !== "ok") return;
		let n = e.addConsole(t.values.name.trim());
		this.render(), this.#e.dock.open(`console/${n}`);
	}
	async #g(e) {
		let t = this.#e.ws?.project;
		t && await y(this.#e.win, {
			icon: "warning",
			title: E("options.removeConsoleQ", { name: e.title }),
			text: E("options.removeHint"),
			buttons: ["cancel", {
				value: "ok",
				label: E("options.remove"),
				danger: !0
			}]
		}) === "ok" && (t.removeConsole(e.id), this.render());
	}
}, Zs = "logicstudio.panels", U = [
	"left",
	"right",
	"bottom"
], Qs = {
	min: 170,
	max: 480,
	left: 220,
	right: 280
};
function $s() {
	return {
		v: 2,
		sides: {
			left: {
				size: Qs.left,
				collapsed: !1
			},
			right: {
				size: Qs.right,
				collapsed: !0
			},
			bottom: { collapsed: !0 }
		},
		order: {
			left: ["project", "palette"],
			right: ["inspector"],
			bottom: [
				"console",
				"test",
				"problems"
			]
		},
		active: {
			left: "project",
			right: "inspector",
			bottom: "console/main"
		},
		detached: { palette: {} },
		hidden: []
	};
}
var ec = "(?!(?:__proto__|constructor|prototype|toString|valueOf|hasOwnProperty)(?:/|$))[a-zA-Z0-9_.:-]{1,80}", tc = RegExp(`^${ec}(/${ec})?$`), nc = (e) => typeof e == "string" && tc.test(e), rc = (e, t, n) => Number.isFinite(e) && e >= t && e <= n ? Math.round(e) : void 0, ic = (e, t) => Number.isFinite(e) ? Math.min(Qs.max, Math.max(Qs.min, Math.round(e))) : t;
function ac(e = "window") {
	let t;
	try {
		t = S.get(Zs, null);
	} catch {
		t = null;
	}
	if (!t || typeof t != "object" || Array.isArray(t)) return oc({}, e);
	if (t.v !== 2) return oc(t, e);
	let n = $s(), r = {
		v: 2,
		sides: {},
		order: {},
		active: {},
		detached: {},
		hidden: []
	};
	for (let e of U) {
		let i = t.sides?.[e] ?? {};
		r.sides[e] = e === "bottom" ? { collapsed: typeof i.collapsed == "boolean" ? i.collapsed : n.sides.bottom.collapsed } : {
			size: ic(i.size, n.sides[e].size),
			collapsed: typeof i.collapsed == "boolean" ? i.collapsed : n.sides[e].collapsed
		};
		let a = Array.isArray(t.order?.[e]) ? t.order[e].filter(nc) : n.order[e];
		r.order[e] = [...new Set(a)], r.active[e] = nc(t.active?.[e]) ? t.active[e] : n.active[e];
	}
	let i = /* @__PURE__ */ new Set();
	for (let e of U) r.order[e] = r.order[e].filter((e) => !i.has(e) && (i.add(e), !0));
	for (let e of U) for (let t of n.order[e]) i.has(t) || (r.order[e].push(t), i.add(t));
	if (t.detached && typeof t.detached == "object" && !Array.isArray(t.detached)) for (let [e, n] of Object.entries(t.detached)) {
		if (!nc(e)) continue;
		let t = n && typeof n == "object" ? n : {};
		r.detached[e] = Object.fromEntries(Object.entries({
			x: rc(t.x, -1e4, 1e5),
			y: rc(t.y, -1e4, 1e5),
			w: rc(t.w, 160, 4e3),
			h: rc(t.h, 120, 4e3)
		}).filter(([, e]) => e !== void 0));
	}
	return Array.isArray(t.hidden) && (r.hidden = [...new Set(t.hidden.filter(nc))]), r;
}
function oc(e, t) {
	let n = $s();
	return n.sides.left = {
		size: ic(e.left, Qs.left),
		collapsed: e.leftCollapsed === !0
	}, n.sides.right = {
		size: ic(e.right, Qs.right),
		collapsed: e.rightCollapsed !== !1
	}, n.sides.bottom = { collapsed: e.bottomCollapsed !== !1 }, t === "panel" && delete n.detached.palette, n;
}
function sc(e) {
	try {
		S.set(Zs, e);
	} catch {}
}
// app/dock/Panel.js
var cc = class {
	key;
	def;
	item;
	el;
	badgeValue = null;
	titleValue = null;
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = null;
	constructor(e, t, n, r) {
		this.#e = e, this.def = t, this.key = n, this.item = r, this.el = f("div", {
			class: "ls-dpanel",
			"data-panel": n
		});
	}
	mount() {
		try {
			let e = this.def.mount(this.el, this, this.item);
			typeof e == "function" && (this.#n = e);
		} catch (e) {
			console.warn(`[logicstudio] the tab ${this.key} failed to start:`, e), this.el.replaceChildren(f("p", { class: "ls-empty" }, String(e?.message ?? e)));
		}
	}
	destroy() {
		try {
			this.#n?.();
		} catch (e) {
			console.warn(`[logicstudio] the tab ${this.key} failed to stop:`, e);
		}
		this.#n = null, this.#t.clear(), this.el.remove();
	}
	get place() {
		return this.#e.placeOf(this.key);
	}
	get visible() {
		return this.#e.isShown(this.key);
	}
	reveal(e) {
		this.#e.reveal(this.key, e);
	}
	open() {
		this.#e.open(this.key);
	}
	close() {
		this.#e.close(this.key);
	}
	attention(e = !0) {
		e && this.place === "hidden" && this.#e.reveal(this.key);
	}
	badge(e) {
		let t = e == null || e === 0 || e === "" ? null : e;
		t !== this.badgeValue && (this.badgeValue = t, this.#e.render());
	}
	setTitle(e) {
		let t = e ? String(e) : null;
		t !== this.titleValue && (this.titleValue = t, this.#e.render(), this.#e.retitle());
	}
	on(e, t) {
		return this.#t.has(e) || this.#t.set(e, /* @__PURE__ */ new Set()), this.#t.get(e).add(t), () => this.#t.get(e)?.delete(t);
	}
	emit(e, ...t) {
		for (let n of [...this.#t.get(e) ?? []]) try {
			n(...t);
		} catch (t) {
			console.warn(`[logicstudio] the tab ${this.key}, '${e}':`, t);
		}
	}
}, lc = /^(?!(?:__proto__|constructor|prototype|toString|valueOf|hasOwnProperty)$)[a-zA-Z0-9_.:-]{1,80}$/, uc = ["left", "right"], dc = class {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r;
	#i = {};
	#a = /* @__PURE__ */ new Map();
	#o = /* @__PURE__ */ new Set();
	#s = /* @__PURE__ */ new Set();
	#c = /* @__PURE__ */ new Set();
	#l = /* @__PURE__ */ new Map();
	#u = !1;
	#d = !1;
	#f = null;
	constructor(e) {
		this.#e = e, this.#r = ac(H.get().palette);
		for (let e of U) this.#i[e] = this.#k(e);
	}
	side(e) {
		return this.#i[e];
	}
	start() {
		this.#u = !0, this.render();
	}
	destroy() {
		this.#d = !0;
		for (let { win: e } of [...this.#a.values()]) e.emit("close");
		for (let e of this.#n.values()) e.destroy();
		this.#n.clear();
	}
	register(e) {
		if (!e || !lc.test(e.id ?? "")) throw Error(`Logic Studio: a tab needs an id of letters, digits, _ . : - (${e?.id})`);
		if (this.#t.has(e.id)) throw Error(`Logic Studio: the tab ${e.id} is already there`);
		if (!["vertical", "horizontal"].includes(e.orientation)) throw Error(`Logic Studio: the tab ${e.id} needs orientation 'vertical' or 'horizontal'`);
		if (typeof e.mount != "function") throw Error(`Logic Studio: the tab ${e.id} needs mount(el, panel)`);
		let t = e.orientation === "vertical" ? uc.includes(e.dock) ? e.dock : "right" : "bottom";
		if (this.#t.set(e.id, {
			order: 100,
			...e,
			dock: t
		}), U.some((t) => this.#r.order[t].includes(e.id))) this.#x(e.id, this.#j(e.id)) || (this.#b(e.id, t, null), this.#H());
		else {
			let n = this.#r.order[t], r = n.findIndex((t) => (this.#t.get(t)?.order ?? Infinity) > (e.order ?? 100));
			n.splice(r < 0 ? n.length : r, 0, e.id), this.#H();
		}
		return e.group || this.#I(e.id), this.#u && this.render(), () => this.unregister(e.id);
	}
	unregister(e) {
		if (this.#t.has(e)) {
			for (let [t, n] of [...this.#n]) n.def.id === e && (this.#E(t), n.destroy(), this.#n.delete(t));
			this.#t.delete(e), this.render();
		}
	}
	panel(e) {
		return this.#n.get(e) ?? null;
	}
	placeOf(e) {
		let t = this.#t.get(fc(e));
		return !t || !this.#A(t) ? null : this.#r.hidden.includes(e) ? "hidden" : this.#r.detached[e] ? "window" : this.#j(fc(e));
	}
	isShown(e) {
		return this.#c.has(e);
	}
	isDetached(e) {
		return !!this.#r.detached[e];
	}
	sideOpen(e) {
		return !this.#r.sides[e].collapsed && this.#P(e).length > 0;
	}
	toggleSide(e) {
		if (this.#P(e).length) this.#r.sides[e].collapsed = !this.#r.sides[e].collapsed;
		else {
			for (let t of this.#r.order[e]) for (let e of this.#M(t)) this.#z(e);
			this.#r.sides[e].collapsed = !1;
		}
		this.#V();
	}
	setCollapsed(e, t, { remember: n = !0 } = {}) {
		this.#r.sides[e].collapsed !== t && (this.#r.sides[e].collapsed = t, n && this.#H(), this.render(), this.#e.refreshBar());
	}
	reveal(e, { force: t = !1, unhide: n = !1 } = {}) {
		let r = this.placeOf(e);
		if (!r) return;
		if (r === "hidden") {
			if (!n) {
				this.#s.add(e), this.#e.refreshBar();
				return;
			}
			this.#z(e), this.#H();
		}
		if (this.#r.detached[e]) {
			this.#a.has(e) || this.#o.add(e), this.render(), t && this.#D(e);
			return;
		}
		let i = this.#j(fc(e)), a = this.#r.sides[i];
		a.collapsed && (t || H.get().autoPanels) ? (a.collapsed = !1, this.#r.active[i] = e) : t && (this.#r.active[i] = e), this.render(), this.#e.refreshBar();
	}
	open(e) {
		this.reveal(e, {
			force: !0,
			unhide: !0
		});
	}
	close(e) {
		this.placeOf(e) && !this.#r.hidden.includes(e) && (this.#r.hidden.push(e), this.#o.delete(e), this.#V());
	}
	toggle(e) {
		this.isShown(e) ? this.close(e) : this.open(e);
	}
	detach(e, t = null) {
		if (!this.placeOf(e) || this.placeOf(e) === "window") return;
		this.#z(e);
		let n = this.#r.detached[e] ?? {};
		if (t) {
			let r = this.#t.get(fc(e))?.orientation === "vertical", i = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui-zoom")) || 1, a = n.w ?? (r ? 300 : 600) * i, o = n.h ?? (r ? 480 : 300) * i;
			t = {
				x: Math.max(0, Math.min(t.x, innerWidth - a - 8)),
				y: Math.max(0, Math.min(t.y, innerHeight - o - 48))
			};
		}
		this.#r.detached[e] = t ? {
			...n,
			x: Math.round(t.x),
			y: Math.round(t.y)
		} : n, this.#o.add(e), this.#V();
	}
	redock(e) {
		if (!this.#r.detached[e]) return;
		let t = this.#j(fc(e));
		delete this.#r.detached[e], this.#r.active[t] = e, this.#r.sides[t].collapsed = !1, this.#V();
	}
	reset() {
		let e = $s();
		for (let t of this.#t.values()) U.some((n) => e.order[n].includes(t.id)) || e.order[t.dock].push(t.id);
		this.#r = e, this.#s.clear(), this.#V();
	}
	tabsMenuItems() {
		let e = [], t = (e) => {
			let t = this.placeOf(e) !== "hidden", n = this.#s.has(e);
			return {
				label: `${this.#R(e)}${t ? "" : ` — ${E("dock.closed")}`}${n ? ` · ${E("dock.news")} ●` : ""}`,
				icon: t ? "check" : void 0,
				action: () => t ? this.close(e) : this.open(e)
			};
		};
		for (let n of U) {
			let r = this.#r.order[n].flatMap((e) => this.#M(e)).filter((e) => !this.#r.detached[e]);
			r.length && (e.length && e.push("-"), e.push({
				label: E(`dock.side.${n}`),
				disabled: !0
			}, ...r.map(t)));
		}
		let n = U.flatMap((e) => this.#r.order[e].flatMap((e) => this.#M(e))).filter((e) => this.#r.detached[e]);
		return n.length && e.push("-", {
			label: E("dock.side.window"),
			disabled: !0
		}, ...n.map(t)), e.push("-", {
			label: E("dock.reset"),
			icon: "restart",
			action: () => this.reset()
		}), e;
	}
	#p(e, t, n) {
		let r = this.#n.get(e);
		if (!r) return;
		let i = this.placeOf(e), a = fc(e), o = [{
			label: this.#R(e),
			disabled: !0
		}];
		if (uc.includes(i)) {
			let t = i === "left" ? "right" : "left";
			o.push({
				label: E(t === "left" ? "dock.toLeft" : "dock.toRight"),
				icon: t === "left" ? "arrowLeft" : "arrowRight",
				action: () => this.#y(a, t, null, e)
			});
		}
		if (i !== "window" && i !== "hidden") {
			let t = this.#F(i), n = t.indexOf(a);
			o.push({
				label: E("dock.before"),
				icon: "arrowLeft",
				shortcut: "Ctrl+Shift+←",
				disabled: n <= 0,
				action: () => this.#v(e, -1)
			}), o.push({
				label: E("dock.after"),
				icon: "arrowRight",
				shortcut: "Ctrl+Shift+→",
				disabled: n < 0 || n >= t.length - 1,
				action: () => this.#v(e, 1)
			}), o.push({
				label: E("dock.detach"),
				icon: "window",
				action: () => this.detach(e)
			});
		} else i === "window" && o.push({
			label: E("dock.redock"),
			icon: "sidebar",
			action: () => this.redock(e)
		});
		if (o.push("-", {
			label: E("dock.close"),
			icon: "x",
			shortcut: E("dock.deleteKey"),
			action: () => this.close(e)
		}), i !== "window" && i !== "hidden") {
			let t = this.#P(i).filter((t) => t.key !== e);
			o.push({
				label: E("dock.closeOthers"),
				disabled: !t.length,
				action: () => {
					for (let e of t) this.#r.hidden.push(e.key);
					this.#V();
				}
			});
		}
		let s = [...r.def.menu?.(r, r.item) ?? []];
		s.length && o.push("-", ...s);
		let c = this.#r.hidden.filter((e) => this.#n.has(e) && this.placeOf(e) === "hidden");
		c.length && o.push("-", {
			label: E("dock.closedTabs"),
			items: c.map((e) => ({
				label: `${this.#R(e)}${this.#s.has(e) ? " ●" : ""}`,
				action: () => this.open(e)
			}))
		}), b(t, n, o);
	}
	render() {
		if (!this.#d) {
			this.#L();
			for (let e of U) this.#m(e);
			this.#w(), this.#B();
		}
	}
	#m(e) {
		let t = this.#i[e], n = this.#r.sides[e], r = this.#P(e);
		if (e !== "bottom" && !t.el.classList.contains("resizing") && (t.el.style.width = `${n.size}px`), t.el.classList.toggle("empty", !r.length), t.el.classList.toggle("collapsed", !!n.collapsed && r.length > 0), t.grip && (t.grip.hidden = !r.length || n.collapsed), !r.length) {
			t.strip.replaceChildren(), t.body.replaceChildren();
			return;
		}
		let i = this.#r.active[e];
		r.some((e) => e.key === i) || (i = this.#r.active[e] = r[0].key);
		let a = f("button", {
			type: "button",
			class: "ls-fold",
			title: E(n.collapsed ? "side.expand" : "side.collapse"),
			"aria-expanded": String(!n.collapsed),
			onclick: () => this.setCollapsed(e, !n.collapsed)
		}, m(mc(e, n.collapsed)));
		if (n.collapsed && e !== "bottom") {
			t.strip.replaceChildren(a), t.body.replaceChildren(f("div", { class: "ls-vtabs" }, ...r.map((t) => {
				let n = f("button", {
					type: "button",
					class: `ls-vtab${t.key === i ? " on" : ""}`,
					title: this.#R(t.key),
					onclick: () => this.#_(e, t.key)
				}, f("span", {}, this.#R(t.key)));
				return n.addEventListener("contextmenu", (e) => {
					e.preventDefault(), this.#p(t.key, e.clientX, e.clientY);
				}), n;
			})));
			return;
		}
		let o = [];
		if (r.forEach((t, n) => {
			o.push(this.#h(t.key, {
				on: t.key === i,
				side: e
			}));
			let a = t.panel.def, s = !r[n + 1] || fc(r[n + 1].key) !== a.id;
			a.group && s && a.group.add && (a.group.canAdd?.() ?? !0) && o.push(f("button", {
				type: "button",
				class: "ls-dadd",
				title: a.group.addLabel ?? "",
				"aria-label": a.group.addLabel ?? "",
				onclick: () => a.group.add()
			}, "+"));
		}), o.push(f("span", { class: "sp" })), o.push(f("button", {
			type: "button",
			class: "ls-fold",
			title: E("dock.detach"),
			onclick: () => this.detach(i)
		}, m("window"))), o.push(a), t.strip.replaceChildren(...o), n.collapsed) {
			t.body.replaceChildren();
			return;
		}
		let s = this.#n.get(i).el;
		(t.body.childNodes.length !== 1 || t.body.firstChild !== s) && t.body.replaceChildren(s);
	}
	#h(e, { on: t = !1, side: n = null, inWindow: r = !1 } = {}) {
		let i = this.#n.get(e), a = i.def, o = this.#R(e), s = a.decorate?.(i.item, i) ?? (i.item ? [] : a.icon ? [m(a.icon)] : []), c = f("span", {
			class: "x",
			role: "button",
			"aria-label": E("dock.close"),
			title: E("dock.close")
		}, "×"), l = f("button", {
			type: "button",
			role: "tab",
			class: `ls-dtab${t ? " on" : ""}`,
			"aria-selected": String(t),
			title: o,
			"data-unit": fc(e),
			"data-key": e
		}, ...s, f("span", { class: "nm" }, o), i.badgeValue == null ? null : f("span", { class: "n" }, String(i.badgeValue)), c);
		return c.addEventListener("pointerdown", (e) => e.stopPropagation()), c.addEventListener("click", (t) => {
			t.stopPropagation(), this.close(e);
		}), r || l.addEventListener("click", () => this.#_(n, e)), l.addEventListener("pointerdown", (t) => {
			t.button === 0 && this.#S(t, e, r);
		}), l.addEventListener("auxclick", (t) => {
			t.button === 1 && (t.preventDefault(), this.close(e));
		}), l.addEventListener("contextmenu", (t) => {
			t.preventDefault(), t.stopPropagation(), this.#p(e, t.clientX, t.clientY);
		}), l.addEventListener("keydown", (t) => this.#g(t, e, l)), l;
	}
	#g(e, t, n) {
		if (e.key === "Delete") {
			e.preventDefault(), this.close(t);
			return;
		}
		if (e.key === "ContextMenu" || e.shiftKey && e.key === "F10") {
			e.preventDefault();
			let r = n.getBoundingClientRect();
			this.#p(t, r.left, r.bottom);
			return;
		}
		let r = {
			ArrowLeft: -1,
			ArrowUp: -1,
			ArrowRight: 1,
			ArrowDown: 1
		}[e.key];
		if (!r) return;
		let i = getComputedStyle(n).direction === "rtl" && (e.key === "ArrowLeft" || e.key === "ArrowRight") ? -r : r;
		if ((e.ctrlKey || e.metaKey) && e.shiftKey) {
			e.preventDefault(), this.#v(t, i), this.#i[this.#j(fc(t))]?.strip.querySelector(`[data-key="${CSS.escape(t)}"]`)?.focus();
			return;
		}
		if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
		let a = [...n.parentElement.querySelectorAll(".ls-dtab")], o = a[a.indexOf(n) + i];
		o && (e.preventDefault(), o.focus());
	}
	#_(e, t) {
		this.#r.active[e] = t, this.#r.sides[e].collapsed = !1, this.#V();
	}
	#v(e, t) {
		let n = this.placeOf(e);
		if (!U.includes(n)) return;
		let r = fc(e), i = this.#F(n), a = i.indexOf(r), o = a + t;
		a < 0 || o < 0 || o >= i.length || this.#y(r, n, t < 0 ? i[o] : i[o + 1] ?? null, e);
	}
	#y(e, t, n, r) {
		this.#x(e, t) && (this.#b(e, t, n), r && this.#r.detached[r] && delete this.#r.detached[r], r && (this.#z(r), this.#r.active[t] = r), this.#r.sides[t].collapsed = !1, this.#V());
	}
	#b(e, t, n) {
		for (let t of U) {
			let n = this.#r.order[t].indexOf(e);
			n >= 0 && this.#r.order[t].splice(n, 1);
		}
		let r = this.#r.order[t], i = n ? r.indexOf(n) : -1;
		r.splice(i < 0 ? r.length : i, 0, e);
	}
	#x(e, t) {
		let n = this.#t.get(e);
		return !!n && (n.orientation === "vertical" ? uc.includes(t) : t === "bottom");
	}
	#S(e, t, n) {
		if (e.target.closest?.(".x")) return;
		let r = fc(t), i = this.#e.root, a = null, o = null, s = null, c = !1, l = () => {
			o?.remove(), o = null;
		}, u = () => {
			a?.remove(), l(), i.classList.remove("ls-dragging");
			for (let e of U) this.#i[e].el.classList.remove("refuse", "drop"), delete this.#i[e].el.dataset.refuse;
			removeEventListener("keydown", d, !0), this.#f = null;
		}, d = (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), c = !0, u());
		};
		ue(e, {
			threshold: 6,
			onMove: (e, u, p) => {
				if (!c) {
					if (!a) {
						this.#f = t, getSelection()?.removeAllRanges(), a = f("div", {
							class: "ls-dghost",
							"aria-hidden": "true"
						}, m(this.#n.get(t).def.icon ?? "sidebar"), f("span", {}, this.#R(t)), f("em", {})), document.body.append(a), i.classList.add("ls-dragging");
						for (let e of U) this.#x(r, e) || (this.#i[e].el.classList.add("refuse"), this.#i[e].el.dataset.refuse = E(this.#t.get(r).orientation === "vertical" ? "dock.refuseHorizontal" : "dock.refuseVertical"));
						addEventListener("keydown", d, !0);
					}
					a.style.left = `${p.clientX + 12}px`, a.style.top = `${p.clientY + 8}px`, s = this.#C(p, r, n), a.querySelector("em").textContent = s?.kind === "window" ? E("dock.newWindow") : "", a.classList.toggle("no", !s), l();
					for (let e of U) this.#i[e].el.classList.toggle("drop", s?.kind === "side" && s.side === e);
					if (s?.kind === "side" && s.x !== null) {
						let e = this.#i[s.side].strip;
						o = f("div", { class: "ls-dins" });
						let t = e.getBoundingClientRect(), n = e.offsetWidth ? t.width / e.offsetWidth : 1;
						o.style.left = `${(s.x - t.left) / n - 1}px`, e.append(o);
					}
				}
			},
			onEnd: (e, n) => {
				c || (u(), e && s && (s.kind === "window" ? this.detach(t, {
					x: n.clientX - 24,
					y: n.clientY - 12
				}) : this.#y(r, s.side, s.before, t)));
			}
		});
	}
	#C(e, t, n) {
		let { clientX: r, clientY: i } = e, a = (e) => r >= e.left && r <= e.right && i >= e.top && i <= e.bottom;
		for (let e of U) {
			let n = this.#i[e].el;
			if (!this.#x(t, e) || !a(n.getBoundingClientRect())) continue;
			let i = /* @__PURE__ */ new Map();
			for (let n of this.#i[e].strip.querySelectorAll(".ls-dtab")) {
				let e = n.dataset.unit, r = n.getBoundingClientRect();
				if (e === t) continue;
				let a = i.get(e);
				i.set(e, a ? {
					left: Math.min(a.left, r.left),
					right: Math.max(a.right, r.right)
				} : {
					left: r.left,
					right: r.right
				});
			}
			let o = [...i.entries()], s = o.find(([, e]) => r < (e.left + e.right) / 2), c = s ? s[1].left : o.length ? o.at(-1)[1].right : null;
			return {
				kind: "side",
				side: e,
				before: s ? s[0] : null,
				x: c ?? (o.length ? null : this.#i[e].strip.getBoundingClientRect().left + 4)
			};
		}
		return n || a(this.#e.win.el.getBoundingClientRect()) ? null : { kind: "window" };
	}
	#w() {
		for (let [e, t] of this.#n) {
			let n = this.#u && !!this.#r.detached[e] && this.placeOf(e) === "window" && (!t.def.lazyWindow || this.#o.has(e));
			n && !this.#a.has(e) ? this.#T(e) : !n && this.#a.has(e) && this.#E(e);
		}
	}
	#T(e) {
		let t = this.#n.get(e), n = t.def, r = {
			win: null,
			holder: null,
			quiet: !1
		};
		if (n.detach?.open) r.win = n.detach.open(t);
		else {
			let i = this.#r.detached[e] ?? {}, o = n.orientation === "vertical", s = new a({
				title: this.#R(e),
				subtitle: this.#e.ws?.name ?? E("app.name"),
				icon: n.icon ?? "sidebar",
				width: i.w ?? (o ? 300 : 600),
				height: i.h ?? (o ? 480 : 300),
				minWidth: 200,
				minHeight: 140
			}), c = f("div", {
				class: "ls-dstrip ls-dwstrip",
				role: "tablist"
			}, this.#h(e, {
				on: !0,
				inWindow: !0
			}), f("span", { class: "sp" }), f("button", {
				type: "button",
				class: "ls-dredock",
				onclick: () => this.redock(e)
			}, m("sidebar"), f("span", {}, E("dock.redock"))));
			r.holder = f("div", { class: "ls lgc-scope ls-ide ls-dwin" }, c, f("div", { class: "ls-dbody" }, t.el)), this.#e.colorize?.(r.holder), s.body.append(r.holder), r.win = s;
			let l = Number.isFinite(i.x) && Number.isFinite(i.y) && i.x < innerWidth - 60 && i.y < innerHeight - 40 && i.x > -200 && i.y >= 0 ? {
				x: i.x,
				y: i.y
			} : null;
			this.#e.openWindow(s, `logicstudio-dock:${this.#e.uid}:${e}`, l ? { at: l } : {});
		}
		let i = r.win;
		i && (this.#a.set(e, r), i.on("dismiss", () => {
			n.detach || this.#O(e, i), this.#d || r.quiet || !this.#r.detached[e] || (this.#r.hidden.includes(e) || this.#r.hidden.push(e), this.#o.delete(e), this.#H());
		}), i.on("destroy", () => {
			this.#a.get(e) === r && this.#a.delete(e), r.holder && t.el.parentNode && t.el.remove(), this.#d || (this.render(), this.#e.refreshBar());
		}));
	}
	#E(e) {
		let t = this.#a.get(e);
		t && (t.quiet = !0, this.#a.delete(e), t.win.el?.isConnected && t.win.emit("close"));
	}
	#D(e) {
		let t = this.#a.get(e);
		t?.holder ? this.#e.openWindow(t.win, `logicstudio-dock:${this.#e.uid}:${e}`) : t && this.#n.get(e)?.def.detach?.focus?.();
	}
	#O(e, t) {
		if (!t.el.isConnected || !this.#r.detached[e]) return;
		let n = t.el.getBoundingClientRect();
		this.#r.detached[e] = {
			x: Math.round(n.left),
			y: Math.round(n.top),
			w: t.el.offsetWidth,
			h: t.el.offsetHeight
		}, this.#H();
	}
	windowRoots() {
		return [...this.#a.values()].map((e) => e.holder).filter(Boolean);
	}
	retitle() {
		for (let [e, { win: t, holder: n }] of this.#a) n && t.setTitle(this.#R(e), this.#e.ws?.name ?? E("app.name"));
	}
	#k(e) {
		let t = f("div", {
			class: "ls-dstrip",
			role: "tablist",
			"aria-label": E(`dock.side.${e}`)
		}), n = f("div", { class: "ls-dbody" }), r = f("div", { class: `ls-side ls-side-${e}` }, t, n);
		t.addEventListener("contextmenu", (e) => {
			e.target.closest(".ls-dtab, .ls-vtab") || (e.preventDefault(), b(e.clientX, e.clientY, this.tabsMenuItems()));
		});
		let i = null;
		return e !== "bottom" && (r.style.width = `${this.#r.sides[e].size}px`, i = ne({
			get: () => r.offsetWidth,
			min: Qs.min,
			max: Qs.max,
			reset: Qs[e],
			invert: e === "right",
			host: r,
			label: E("left.resize"),
			set: (t, n) => {
				r.style.width = `${t}px`, n && (this.#r.sides[e].size = t, this.#H());
			}
		})), {
			el: r,
			strip: t,
			body: n,
			grip: i
		};
	}
	#A(e) {
		try {
			return !e.available || !!e.available();
		} catch {
			return !1;
		}
	}
	#j(e) {
		return U.find((t) => this.#r.order[t].includes(e)) ?? null;
	}
	#M(e) {
		let t = this.#t.get(e);
		return !t || !this.#A(t) ? [] : t.group ? this.#N(t).map((t) => `${e}/${t.id}`) : [e];
	}
	#N(e) {
		try {
			return (e.group.list() ?? []).filter((e) => e && lc.test(String(e.id)));
		} catch {
			return [];
		}
	}
	#P(e) {
		let t = [];
		for (let n of this.#r.order[e]) for (let e of this.#M(n)) {
			if (this.#r.hidden.includes(e) || this.#r.detached[e]) continue;
			let n = this.#n.get(e);
			n && t.push({
				key: e,
				panel: n
			});
		}
		return t;
	}
	#F(e) {
		return [...new Set(this.#P(e).map((e) => fc(e.key)))];
	}
	#I(e) {
		let t = this.#n.get(e);
		if (t) return t;
		let n = this.#t.get(fc(e)), r = n.group ? this.#N(n).find((t) => String(t.id) === e.slice(n.id.length + 1)) ?? null : null;
		return t = new cc(this, n, e, r), this.#n.set(e, t), t.mount(), t;
	}
	#L() {
		for (let e of this.#t.values()) {
			if (!e.group) continue;
			let t = this.#N(e), n = new Set(t.map((t) => `${e.id}/${t.id}`));
			for (let n of t) {
				let t = `${e.id}/${n.id}`, r = this.#n.get(t) ?? this.#I(t);
				r.item = n;
			}
			for (let [t, r] of [...this.#n]) r.def !== e || n.has(t) || (this.#E(t), r.destroy(), this.#n.delete(t));
		}
	}
	#R(e) {
		let t = this.#n.get(e);
		return t ? t.titleValue ? t.titleValue : t.item?.title ? String(t.item.title) : pc(t.def.title) || e : e;
	}
	#z(e) {
		let t = this.#r.hidden.indexOf(e);
		t >= 0 && this.#r.hidden.splice(t, 1), this.#s.delete(e);
	}
	hasNews() {
		return this.#s.size > 0;
	}
	#B() {
		let e = /* @__PURE__ */ new Set();
		for (let t of U) {
			if (this.#r.sides[t].collapsed) continue;
			let n = this.#r.active[t];
			this.#P(t).some((e) => e.key === n) && e.add(n);
		}
		for (let t of this.#a.keys()) e.add(t);
		let t = this.#c;
		this.#c = e;
		for (let [n, r] of this.#n) {
			let i = this.placeOf(n);
			this.#l.get(n) !== i && (this.#l.set(n, i), r.emit("place", i)), e.has(n) && !t.has(n) ? r.emit("show") : !e.has(n) && t.has(n) && r.emit("hide");
		}
	}
	#V() {
		this.#H(), this.render(), this.#e.refreshBar();
	}
	#H() {
		sc(this.#r);
	}
}, fc = (e) => e.split("/")[0], pc = (e) => {
	let t = typeof e == "function" ? e() : e;
	return t && typeof t == "object" ? t[T.lang] ?? t.en ?? Object.values(t)[0] ?? "" : t ? String(t) : "";
}, mc = (e, t) => ({
	left: t ? "arrowRight" : "arrowLeft",
	right: t ? "arrowLeft" : "arrowRight",
	bottom: t ? "arrowUp" : "arrowDown"
})[e], hc = [
	1,
	10,
	100,
	0
], gc = [
	"none",
	"stuck",
	"dropout",
	"spike",
	"noise",
	"offline"
], _c = [
	"test.sensor",
	"test.command",
	"test.capture",
	"test.stub"
], vc = 250, yc = (e) => {
	let t = Math.max(0, Math.floor((Number(e) || 0) / 1e3)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
	return `${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}, bc = (e) => {
	let t = String(e ?? "").trim().replace(",", "."), n = t === "" ? NaN : Number(t);
	return Number.isFinite(n) ? n : null;
}, xc = class {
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
		return this.#e.runner;
	}
	open() {
		let e = this.#a;
		if (!e.program || !e.testPath) return;
		if (this.win) {
			this.#e.openWindow(this.win, "test-panel");
			return;
		}
		let t = new a({
			title: E("tpan.title"),
			subtitle: e.testLog?.name ?? "",
			icon: "gauge",
			width: 400,
			height: 600,
			minWidth: 320,
			minHeight: 300
		});
		this.win = t, t.body.append(this.#s());
		let n = e.live;
		n?.values(!0);
		let r = ({ values: e }) => {
			for (let [t, n] of Object.entries(e ?? {})) this.#t.set(t, n);
			this.update();
		};
		n?.on("values", r), this.#n = () => n?.off("values", r), t.on("destroy", () => {
			this.#n?.(), this.#n = null, clearTimeout(this.#r), this.win = null, this.#i = null;
			let { display: e } = this.#e.linkDisplay;
			e.portValues || e.linkValues || n?.closed || n?.values(!1);
		}), this.#e.openWindow(t, "test-panel"), this.update();
	}
	close() {
		this.#t.clear(), this.win?.emit("close");
	}
	update() {
		!this.win || this.#r || (this.#r = setTimeout(() => {
			this.#r = 0, this.#l();
		}, vc));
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
			status: f("div", { class: "ls-tpan-status" }),
			note: f("p", {
				class: "ls-tpan-note",
				role: "status"
			})
		};
		e.pause = f("button", {
			type: "button",
			class: "ls-tpan-btn",
			onclick: () => this.#u({ op: this.#a.testLog?.paused ? "resume" : "pause" })
		}), e.step = f("button", {
			type: "button",
			class: "ls-tpan-btn",
			title: E("tpan.stepHint"),
			onclick: () => this.#u({ op: "step" })
		}, m("arrowRight"), E("tpan.step")), e.speeds = hc.map((e) => f("button", {
			type: "button",
			class: "ls-tpan-sp",
			"data-speed": String(e),
			onclick: () => this.#u({
				op: "speed",
				speed: e
			})
		}, E(`test.speed.${e}`)));
		let t = f("div", { class: "ls-tpan-bar" }, e.pause, e.step, f("span", {
			class: "ls-tpan-sps",
			role: "group",
			"aria-label": E("tpan.speed")
		}, ...e.speeds), f("span", { class: "sp" }), f("button", {
			type: "button",
			class: "ls-tpan-btn danger",
			onclick: () => this.#a.stop()
		}, m("stop"), E("test.stop")));
		e.alarm = f("div", {
			class: "ls-tpan-alarm",
			role: "alert"
		}), e.probes = f("div", { class: "ls-tpan-list" }), e.forced = f("div", { class: "ls-tpan-list" }), this.#i = e;
		let n = (e, ...t) => f("section", { class: "ls-tpan-sec" }, f("h3", {}, e), ...t), r = this.#c();
		return f("div", { class: "ls-tpan" }, t, e.status, e.alarm, e.note, n(E("tpan.sources"), r.length ? f("div", { class: "ls-tpan-list" }, ...r) : f("p", { class: "ls-hint" }, E("tpan.noSources"))), n(E("tpan.probes"), e.probes), n(E("tpan.forced"), e.forced, f("button", {
			type: "button",
			class: "ls-tpan-btn",
			onclick: () => this.forcePrompt()
		}, m("link"), E("tpan.forceLink"))));
	}
	#c() {
		let e = [], t = (e, ...t) => f("div", { class: "ls-tpan-src" }, f("b", {}, e.label), ...t), n = (e, t, n) => this.#u({
			op: "set",
			schema: e.schema,
			block: e.id,
			port: t,
			value: n
		});
		for (let r of this.#o(_c)) if (r.type === "test.sensor") {
			let i = bc(r.config.base) ?? 0, a = bc(r.config.min) ?? Math.min(0, i - 50), o = bc(r.config.max) ?? Math.max(100, i + 50), s = bc(r.config.step) || (o - a > 20 ? 1 : .1), c = C({
				value: String(i),
				label: E("tpan.trueValue"),
				onChange: (e) => {
					let t = bc(e);
					t !== null && n(r, "base", t);
				}
			});
			e.push(t(r, f("label", { class: "ls-tpan-f" }, f("span", {}, E("tpan.trueValue")), se({
				value: i,
				min: a,
				max: o,
				step: s,
				label: E("tpan.trueValue"),
				onChange: (e) => {
					c.value = String(e), n(r, "base", e);
				}
			}), c), f("label", { class: "ls-tpan-f" }, f("span", {}, E("tpan.fault")), x({
				value: String(r.config.fault ?? "none"),
				label: E("tpan.fault"),
				options: gc.map((e) => ({
					value: e,
					label: E(`test.fault.${e}`)
				})),
				onChange: (e) => this.#u({
					op: "fault",
					schema: r.schema,
					block: r.id,
					fault: e
				})
			}))));
		} else r.type === "test.command" ? e.push(t(r, f("label", { class: "ls-tpan-f" }, f("span", {}, E("tpan.value")), C({
			value: r.config.initial === void 0 ? "" : String(r.config.initial),
			label: E("tpan.value"),
			placeholder: E("tpan.valueHint"),
			onChange: (e) => n(r, "value", ln(e))
		})))) : r.type === "test.capture" ? e.push(t(r, f("label", { class: "ls-tpan-f" }, f("span", {}, E("tpan.reply")), C({
			value: "",
			mono: !0,
			label: E("tpan.reply"),
			placeholder: E("tpan.replyHint"),
			onChange: (e) => {
				e.trim() && n(r, "reply", ln(e));
			}
		})), u({
			value: !1,
			label: E("tpan.noNet"),
			onChange: (e) => n(r, "testFail", e ? E("tpan.noNetError") : "")
		}), f("label", { class: "ls-tpan-f" }, f("span", {}, E("tpan.delay")), C({
			value: String(bc(r.config.delay) ?? 0),
			type: "number",
			min: 0,
			max: 3600,
			label: E("tpan.delay"),
			onChange: (e) => {
				let t = bc(e);
				t !== null && n(r, "testDelay", t);
			}
		})))) : r.type === "test.stub" && e.push(t(r, f("label", { class: "ls-tpan-f" }, f("span", {}, E("tpan.stubSet")), C({
			value: "",
			mono: !0,
			label: E("tpan.stubSet"),
			placeholder: "{ \"valore\": 1 }",
			onChange: (e) => {
				e.trim() && n(r, "set", ln(e));
			}
		}))));
		return e;
	}
	#l() {
		let e = this.#i, t = this.#a, n = t.testLog;
		if (!e || !n) return;
		let r = !!t.testPath, i = n.scenarios.find((e) => e.status === "running"), a = n.next && n.next.scenario === i?.id ? n.next : null;
		e.status.replaceChildren(...[
			f("span", {
				class: "ls-tpan-time",
				title: E("tpan.timeHint")
			}, yc(n.timeMs)),
			f("span", { class: "ls-tpan-sc" }, i ? i.name : E(r ? "tpan.between" : `test.verdict.${n.verdict}`)),
			a ? f("span", { class: "ls-tpan-next" }, E(a.phase === "steps" ? "tpan.stepOf" : "tpan.stepOfPhase", {
				n: a.index,
				of: a.of ?? "?",
				phase: E(`test.phase.${a.phase}`),
				what: a.label || E(`test.do.${a.do}`)
			})) : null,
			n.paused ? f("span", { class: "ls-tpan-paused" }, E(n.pauseReason === "breakpoint" ? "tpan.atBreakpoint" : "tpan.paused")) : null
		].filter(Boolean)), e.pause.replaceChildren(m(n.paused ? "play" : "pause"), E(n.paused ? "tpan.resume" : "tpan.pause")), e.pause.disabled = !r, e.step.disabled = !r || !n.paused;
		for (let t of e.speeds) t.classList.toggle("on", Number(t.dataset.speed) === (n.speed ?? 0));
		let o = n.alarm;
		e.alarm.hidden = !o, o && e.alarm.replaceChildren(m("warning"), f("span", {}, E("tpan.alarm", {
			name: o.alarm,
			message: o.message ?? ""
		})));
		let s = this.#o(["test.probe", "test.capture"]).map((e) => {
			let t = `${e.schema}/${e.id}`, n = e.type === "test.probe" ? this.#t.has(`${t}.value`) ? cn(this.#t.get(`${t}.value`), 60) : "—" : E("tpan.calls", {
				n: this.#t.get(`${t}.count`) ?? 0,
				last: this.#t.has(`${t}.last`) ? cn(this.#t.get(`${t}.last`), 40) : "—"
			}), i = e.type === "test.probe" && String(e.config.name ?? "").trim() || e.label;
			return f("div", { class: "ls-tpan-probe" }, f("span", {}, i), f("output", {}, n), e.type === "test.probe" ? f("button", {
				type: "button",
				class: "ls-tpan-mini",
				title: E("tpan.forceProbe"),
				disabled: !r,
				onclick: () => this.forceProbe(e.schema, e.id)
			}, E("tpan.force")) : null);
		});
		e.probes.replaceChildren(...s.length ? s : [f("p", { class: "ls-hint" }, E("tpan.noProbes"))]);
		let c = [...n.forced?.values() ?? []].map((e) => f("div", { class: "ls-tpan-probe" }, f("span", {}, `${e.schema} › ${e.link.from.join(".")} → ${e.link.to.join(".")}`), f("output", {}, cn(e.value, 40)), f("button", {
			type: "button",
			class: "ls-tpan-mini",
			disabled: !r,
			onclick: () => this.#u({
				op: "unforce",
				schema: e.schema,
				link: e.link
			}).then((t) => {
				t && (n.forced.delete(Tc(e.schema, e.link)), this.update());
			})
		}, E("tpan.release"))));
		e.forced.replaceChildren(...c.length ? c : [f("p", { class: "ls-hint" }, E("tpan.noForced"))]);
	}
	async #u(e) {
		let t = this.#a;
		if (!t.program || !t.testPath) return !1;
		let n;
		try {
			n = await w.testControl(t.program.id, e);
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
		typeof t == "string" && (t = Cc(t));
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
		let a = t ? i.findIndex((n) => n.schema === e && wc(n.link, t)) : 0;
		if (t && a < 0) {
			y(this.#e.win, {
				icon: "warning",
				title: E("tpan.forceLink"),
				text: E("tpan.linkNotInRun"),
				buttons: ["ok"]
			});
			return;
		}
		if (!i.length) return;
		let o = await y(this.win ?? this.#e.win, {
			icon: "link",
			title: E("tpan.forceLink"),
			text: E("tpan.forceText"),
			fields: [{
				name: "link",
				type: "select",
				label: E("tpan.link"),
				value: String(a),
				options: i.map((e) => ({
					value: e.value,
					label: e.label
				}))
			}, {
				name: "value",
				label: E("tpan.value"),
				value: "",
				placeholder: E("tpan.valueHint"),
				required: !0
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("tpan.force"),
				primary: !0
			}]
		});
		if (o?.button !== "ok") return;
		let s = i[Number(o.values.link)];
		if (!s) return;
		let c = ln(o.values.value);
		await this.#u({
			op: "force",
			schema: s.schema,
			link: s.link,
			value: c
		}) && (n.testLog.forced ??= /* @__PURE__ */ new Map(), n.testLog.forced.set(Tc(s.schema, s.link), {
			schema: s.schema,
			link: s.link,
			value: c
		}), this.update(), this.#e.bottom.renderTest());
	}
	forceProbe(e, t) {
		let n = (this.#a.testRun?.schemas?.[e])?.links?.find((e) => e.to[0] === t);
		return this.forcePrompt(e, n ? {
			from: n.from,
			to: n.to
		} : null);
	}
}, Sc = (e) => {
	let t = e.lastIndexOf(".");
	return [e.slice(0, t), e.slice(t + 1)];
}, Cc = (e) => {
	let [t, n] = String(e).split(">");
	return t && n ? {
		from: Sc(t),
		to: Sc(n)
	} : null;
}, wc = (e, t) => e.from[0] === t.from[0] && e.from[1] === t.from[1] && e.to[0] === t.to[0] && e.to[1] === t.to[1], Tc = (e, t) => `${e}:${t.from.join(".")}>${t.to.join(".")}`;
function Ec(e, t) {
	let n = e.runner, r = [], i = e.ws?.project?.data.texts?.[T.lang] ?? {};
	for (let [o, s] of Object.entries(t ?? {})) {
		let t = s.size ?? {
			w: 480,
			h: 360
		}, c = new a({
			title: s.title || o,
			subtitle: E("tpan.testWindow"),
			icon: "window",
			width: t.w,
			height: t.h + 34,
			minWidth: Math.min(320, t.w),
			minHeight: Math.min(200, t.h),
			resizable: t.resizable !== !1,
			onTop: s.onTop === !0
		}), l = {
			chartPoints: e.limits?.chartPoints,
			consoleView: (e) => n.consoles ? new Ss(n.consoles, { console: e }).el : null,
			resourceUrl: async () => null
		}, u = new _s({
			window: s,
			components: e.components ?? /* @__PURE__ */ new Map(),
			lang: T.lang,
			texts: i,
			host: l,
			mode: "live"
		});
		u.attach(n.live, o), c.body.append(f("div", { class: "ls-wbody" }, u.el)), c.on("destroy", () => u.destroy()), e.openWindow(c, `test-window-${o}`), r.push(c);
	}
	return () => {
		for (let e of r.splice(0)) e.emit("close");
	};
}
// app/run.js
var Dc = "logicstudio.args";
function Oc(e) {
	let t = [], n = "", r = !1, i = null, a = String(e ?? "");
	for (let e = 0; e < a.length; e++) {
		let o = a[e];
		i === "'" ? o === "'" ? i = null : n += o : o === "\\" && e + 1 < a.length && (i !== "\"" || "\"\\$`".includes(a[e + 1])) ? (n += a[++e], r = !0) : i === "\"" ? o === "\"" ? i = null : n += o : o === "'" || o === "\"" ? (i = o, r = !0) : /\s/.test(o) ? r &&= (t.push(n), n = "", !1) : (n += o, r = !0);
	}
	return r && t.push(n), t;
}
var kc = class {
	program = null;
	live = null;
	result = "";
	consoles = null;
	testPath = null;
	testLog = null;
	testRun = null;
	panel;
	#e = null;
	#t;
	#n = null;
	#r = 5;
	#i = /* @__PURE__ */ new Set();
	constructor(e) {
		this.#t = e, this.panel = new xc(e);
	}
	statusText() {
		if (!this.program) return "";
		let e = Math.floor((Date.now() - (this.program.started ?? Date.now())) / 1e3), t = `${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}`;
		return this.testPath ? E("test.running", {
			name: this.testLog?.name ?? "",
			time: t
		}) : E("run.testing", { time: t });
	}
	testOfTab() {
		let e = this.#t.current;
		return this.#t.ws?.project ? e?.kind === "test" ? e.path : e?.view?.test?.path ?? null : null;
	}
	async test() {
		let e = this.#t;
		if (!e.ws || this.program) return;
		let t = this.testOfTab();
		if (t) return this.runTest(t);
		e.bottom.setProblems([]);
		let n;
		try {
			n = await e.ws.documents();
		} catch (t) {
			e.bottom.setProblems([{ message: t.message }]);
			return;
		}
		let r = this.#f(n, { prova: !0 });
		if (r.some((e) => e.level !== "warning")) e.bottom.setProblems(r);
		else {
			this.result = "";
			try {
				let t = await w.status().catch(() => null);
				this.#r = t?.limits?.testMinutes ?? 5;
				let r = Oc(this.argsText());
				this.program = await w.start({
					kind: "test",
					name: e.ws.name,
					documents: n,
					lang: T.lang,
					watch: !0,
					...r.length && { args: r }
				});
			} catch (t) {
				e.bottom.setProblems([...r, {
					message: t.message,
					where: t.details?.where ?? null
				}]);
				return;
			}
			r.length && e.bottom.setProblems(r), this.#l();
		}
	}
	async runTest(e = null, { scenario: t = null, config: n } = {}) {
		let r = this.#t, i = r.ws;
		if (!i?.project || this.program || (e ??= await this.#o(), !e)) return;
		r.bottom.setProblems([]);
		let a, o, s, c;
		try {
			a = await i.doc(e), o = await i.documents(), s = await i.testData(), c = await i.testWindowDocs();
		} catch (e) {
			r.bottom.setProblems([{ message: e.message }]);
			return;
		}
		let l = Object.keys(c).filter((e) => e in o.windows);
		if (l.length) {
			r.bottom.setProblems(l.map((e) => ({
				message: E("test.windowClash", { name: e }),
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
		}, n === void 0 && (n = await this.#a(a.toJSON(), o), n === !1)) return;
		let u = this.#f(o);
		if (u.some((e) => e.level !== "warning")) {
			r.bottom.setProblems(u);
			return;
		}
		this.result = "";
		let d = a.data.name;
		try {
			this.program = await w.start({
				kind: "suite",
				name: d,
				documents: o,
				test: a.toJSON(),
				data: s,
				scenario: t,
				config: n,
				lang: T.lang,
				watch: !0
			});
		} catch (e) {
			let t = e.details?.where ?? null, n = (e.details?.blocks ?? []).map((e) => ({
				message: E("test.touching", {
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
		let f = a.toJSON(), p = n ? Vt(f, n) : null;
		this.testRun = {
			schemas: tn(o, f, { config: n }).documents.schemas,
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
			changes: Ta(r, f, o)
		}, this.#l(), this.live.on("test", (e) => this.#s(e));
		let m = this.program.id;
		this.live.on("report", () => this.#c(m, d)), r.bottom.showTest(), this.#e = Ec(r, c), this.panel.open();
	}
	async #a(e, t) {
		let n = e.configs ?? [];
		if (!n.length) return null;
		let r = this.#t, i = await y(r.win, {
			icon: "check",
			title: E("test.run"),
			text: E("test.configText"),
			fields: [{
				name: "config",
				type: "select",
				label: E("test.config"),
				value: "",
				options: [{
					value: "",
					label: E("test.configNone")
				}, ...n.map((e) => ({
					value: e.id,
					label: e.name
				}))]
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("test.run"),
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
		return o.length ? !e.safety?.alarms?.length || !e.safety?.safe?.length ? (await y(r.win, {
			icon: "error",
			title: E("test.realTitle", { name: a.name }),
			text: E("test.realNoSafety", { name: a.name })
		}), !1) : await y(r.win, {
			icon: "warning",
			title: E("test.realTitle", { name: a.name }),
			text: E("test.realText", {
				name: a.name,
				blocks: o.join(", ")
			}),
			buttons: ["cancel", {
				value: "ok",
				label: E("test.realGo"),
				primary: !0
			}]
		}) === "ok" && a.id : a.id;
	}
	async #o() {
		let e = this.#t, t = e.current;
		if (t?.kind === "test") return t.path;
		if (t?.view?.test?.path) return t.view.test.path;
		let n = e.ws.tests();
		if (n.length === 1) return n[0].path;
		if (!n.length) return await y(e.win, {
			icon: "check",
			title: E("test.none"),
			text: E("test.noneText"),
			buttons: ["cancel", {
				value: "new",
				label: E("test.new"),
				primary: !0
			}]
		}) === "new" && await e.newTest(), null;
		let r = await y(e.win, {
			icon: "check",
			title: E("test.run"),
			fields: [{
				name: "test",
				type: "select",
				label: E("test.which"),
				value: n[0].path,
				options: n.map((e) => ({
					value: e.path,
					label: e.name
				}))
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("test.run"),
				primary: !0
			}]
		});
		return r?.button === "ok" ? r.values.test : null;
	}
	#s(e) {
		let t = this.testLog;
		if (!t) return;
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
			let t = n(e.scenario);
			t && t.steps.push(e);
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
		e.event === "scenario" && e.status === "running" && (t.timeMs = 0, t.alarm = null, t.next = null, t.forced?.clear()), this.panel.update(), this.#t.bottom.renderTest();
	}
	async #c(e, t) {
		if (this.#i.has(e)) return;
		this.#i.add(e);
		let n = this.#t, r = this.testLog;
		try {
			let i = await w.report(e);
			r && (r.verdict = i.verdict), r?.changes?.length && (i.changes = r.changes);
			let a = n.ws;
			if (!a?.project) return;
			let o = await a.saveReport(t, i);
			r && (r.report = o), n.explorer.render(), n.editorOf?.("tests", r?.path)?.render(), await n.openReport(o);
		} catch (e) {
			r && (r.verdict = "error", r.error = e.message), n.bottom.setProblems([{ message: E("test.reportFailed", { error: e.message }) }]);
		}
		n.bottom.renderTest();
	}
	#l() {
		let e = this.#t;
		this.live = w.live(this.program.id);
		let { display: t } = e.linkDisplay;
		!t.portValues && !t.linkValues && this.live.values(!1), this.consoles = new bs(this.live);
		let n = (e) => {
			let t = JSON.stringify(e) ?? "null";
			this.result = E("run.closed", { value: t.length > 60 ? `${t.slice(0, 59)}…` : t });
		}, r = ({ status: t, error: n }) => {
			t !== "running" && t !== "starting" && (t === "failed" && n && e.bottom.setProblems([{ message: n }]), this.#d());
		};
		this.live.on("status", r), this.live.on("finished", ({ value: e }) => n(e)), this.live.on("hello", ({ program: e }) => {
			e && e.status !== "running" && e.status !== "starting" && (e.result && n(e.result.value), r(e));
		}), this.live.on("gone", () => this.#d()), this.live.on("error", ({ message: t }) => e.bottom.setProblems([{ message: t }])), e.bottom.attach(this.consoles), this.attachAll(), this.#n = setInterval(() => e.renderStatus(), 1e3), e.refreshBar(), e.renderStatus();
	}
	argsText() {
		let e = this.#u(), t = S.get(Dc, {}) ?? {};
		return e && typeof t[e] == "string" ? t[e] : "";
	}
	#u() {
		let e = this.#t.ws, t = e?.projectFile ?? e?.single;
		try {
			return t ? d.path(t) : null;
		} catch {
			return null;
		}
	}
	async editArgs() {
		let e = this.#t, t = this.#u();
		if (!t) return;
		let n = await y(e.win, {
			icon: "info",
			title: E("args.title"),
			text: E("args.text"),
			fields: [{
				name: "args",
				label: E("args.label"),
				value: this.argsText(),
				placeholder: E("args.placeholder"),
				maxLength: 4e3
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("args.save"),
				primary: !0
			}],
			width: 520
		});
		if (n?.button !== "ok") return;
		let r = { ...S.get(Dc, {}) ?? {} }, i = String(n.values.args ?? "").trim();
		i ? r[t] = i : delete r[t];
		let a = Object.keys(r);
		for (let e of a.slice(0, Math.max(0, a.length - 50))) delete r[e];
		try {
			S.set(Dc, r);
		} catch {}
		e.refreshBar();
	}
	attachAll() {
		for (let e of this.#t.tabs) this.attachTab(e);
	}
	attachTab(e) {
		this.live && (e.kind === "schema" && e.view.canvas.attach(this.live, e.schema ?? e.label), e.kind === "window" && e.view.attach?.(this.live, e.label));
	}
	async stop() {
		if (!this.program) return;
		let e = this.program.id, t = this.testPath ? this.testLog?.name : null;
		if (this.#d(), await w.stop(e).catch(() => {}), t) {
			for (let n = 0; n < 10; n++) if (await new Promise((e) => setTimeout(e, 500)), await w.report(e).then(() => !0, () => !1)) {
				await this.#c(e, t);
				return;
			}
		}
	}
	#d() {
		if (this.program) {
			clearInterval(this.#n), this.#e?.(), this.#e = null, this.panel.close(), this.testRun = null, this.testLog && (this.testLog.paused = !1, this.testLog.next = null), this.testLog?.verdict === "running" && (this.testLog.verdict = "ending"), this.testPath = null;
			for (let e of this.#t.tabs) e.kind === "schema" && e.view.canvas.detach(), e.kind === "window" && e.view.detach?.();
			this.live?.close(), this.program = null, this.live = null, this.#t.refreshBar(), this.#t.renderStatus(), this.#t.bottom.renderTest();
			for (let e of this.#t.tabs) e.kind === "test" && e.view.render();
		}
	}
	async activate() {
		let e = this.#t, t = e.ws;
		if (!t) return;
		if (t.dirty) {
			if (await y(e.win, {
				icon: "warning",
				title: E("run.saveFirst"),
				text: E("run.saveFirstText"),
				buttons: ["cancel", {
					value: "save",
					label: E("close.saveAll"),
					primary: !0
				}]
			}) !== "save") return;
			await e.saveAll();
		}
		let n = t.projectFile ?? t.single, r = d.path(n);
		try {
			let n = (await w.programs()).filter((e) => e.kind === "active" && e.source?.path === r);
			if (n.length) {
				if (await y(e.win, {
					icon: "power",
					title: E("run.alreadyActive", { name: t.name }),
					text: E("run.alreadyActiveText"),
					buttons: ["cancel", {
						value: "replace",
						label: E("run.replace"),
						primary: !0
					}]
				}) !== "replace") return;
				for (let e of n) await w.forget(e.id);
			}
			let i = await t.documents(), a = await w.start({
				kind: "active",
				name: t.name,
				documents: i,
				source: { path: r },
				lang: T.lang
			});
			await y(e.win, {
				icon: "power",
				title: E("run.activated", { name: a.name }),
				text: E("run.activatedText")
			}), e.home.refresh();
		} catch (t) {
			e.bottom.setProblems([{
				message: t.message,
				where: t.details?.where ?? null
			}]);
		}
	}
	#f(e, { prova: t = !1 } = {}) {
		let n = this.#t, r = [];
		for (let [i, a] of Object.entries(e.schemas)) for (let o of a.blocks ?? []) {
			let a = n.blockDef(o.type);
			if (!a) r.push({
				message: E("problems.missingBlock", {
					block: o.label ?? o.id,
					type: o.type
				}),
				where: {
					schema: i,
					block: o.id
				}
			});
			else {
				if (t && (a.testOnly || o.config?.custom?.testOnly === !0) && r.push({
					message: E("problems.testOnly", { block: o.label ?? o.id }),
					where: {
						schema: i,
						block: o.id
					}
				}), a.role === "component") {
					let t = e.windows[o.config?.window];
					t ? JSON.stringify(t.root).includes(`"id":"${o.config.component}"`) || r.push({
						message: E("problems.noComponent", {
							block: o.id,
							component: o.config?.component ?? ""
						}),
						where: {
							schema: i,
							block: o.id
						}
					}) : r.push({
						message: E("problems.noWindow", {
							block: o.id,
							window: o.config?.window ?? ""
						}),
						where: {
							schema: i,
							block: o.id
						}
					});
				}
				a.role !== "schemaIn" && a.role !== "schemaOut" || String(o.config?.port ?? "").trim() || r.push({
					message: E("problems.noPortName"),
					where: {
						schema: i,
						block: o.id
					}
				});
			}
		}
		return e.project && Object.keys(e.windows).length && !e.project.main && r.push({
			level: "warning",
			message: E("problems.noMain")
		}), r;
	}
}, Ac = 1e3, jc = /* @__PURE__ */ new Set([
	"number",
	"text",
	"select",
	"checkbox"
]);
function Mc(e) {
	let t = new Set((e ?? []).map((e) => e.id)), n = (e ?? []).length + 1;
	for (; t.has(`c${n}`);) n++;
	return `c${n}`;
}
function Nc(e, t = (e) => e) {
	return Object.entries(e?.real ?? {}).map(([e, n]) => {
		let r = Object.values(n ?? {}).filter((e) => e !== "" && e != null).map((e) => typeof e == "string" ? e : JSON.stringify(e));
		return r.length ? r.join(" ") : t(e);
	});
}
function Pc(e) {
	return (e?.safety?.alarms ?? []).length > 0 && (e?.safety?.safe ?? []).length > 0 ? [] : (e?.configs ?? []).filter((e) => Object.keys(e.real ?? {}).length > 0);
}
function Fc(e, t) {
	let n = String(t ?? "").trim();
	if (n !== "") {
		if (e?.type === "number") {
			let e = Number(n.replace(",", "."));
			return Number.isFinite(e) ? e : void 0;
		}
		return e?.type === "checkbox" ? n === "true" || n !== "false" && void 0 : n;
	}
}
function Ic(e) {
	let t = [];
	return e?.breakpoint && t.push({ kind: "breakpoint" }), [
		"skip",
		"pass",
		"fail"
	].includes(e?.mode) && t.push({ kind: e.mode }), e?.repeat?.untilPass ? t.push({
		kind: "until",
		n: Lc(e.repeat.max ?? 10)
	}) : e?.repeat?.times > 1 && t.push({
		kind: "times",
		n: Lc(e.repeat.times)
	}), t;
}
var Lc = (e) => Math.max(1, Math.min(Ac, Math.round(Number(e) || 1))), Rc = [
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
], zc = [
	1,
	10,
	100,
	0
], Bc = [
	"sine",
	"square",
	"triangle",
	"saw"
], Vc = [
	"none",
	"stuck",
	"dropout",
	"spike",
	"noise",
	"offline"
], Hc = [
	"port",
	"probe",
	"capture",
	"console",
	"ui"
], Uc = [
	"setup",
	"steps",
	"cleanup"
], Wc = 200, Gc = 20, Kc = 500, qc = (e, t, n = null) => f("label", { class: "ls-field" }, f("span", {}, e), t, n ? f("small", { class: "ls-hint" }, n) : null), Jc = (e, ...t) => f("div", { class: "ls-ts-sec" }, f("h3", {}, e), ...t), Yc = (e) => {
	let t = Number(String(e ?? "").replace(",", "."));
	return Number.isFinite(t) ? t : void 0;
}, W = (e, t) => f("label", { class: "ls-ts-f" }, f("span", {}, e), t), Xc = class {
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
		this.#e = e, this.doc = t, this.path = n, this.#t = f("div", { class: "ls-ts-body" }), this.el = f("div", { class: "ls-editor ls-ts" }, this.#t);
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
		return `${E("test.statusScenarios", { n: (this.doc.data.scenarios ?? []).length })} · ${E("test.statusCases", { n: this.doc.data.cases?.rows?.length ?? 0 })}`;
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
		return ii(this.#e, this, e.id);
	}
	#s(e) {
		return Ra(this.#e, {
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
			let { schema: o } = qt(a.toJSON(), t.schemas?.[i]);
			t.scope?.kind === "part" && (o = nn(o, t.scope.blocks ?? []).schema);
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
		let t = this.#e.runner, n = !!t.program;
		return f("div", { class: "ls-ts-head" }, m("check"), f("h2", {}, e.name), f("span", { class: "sp" }), n && t.testPath === this.path ? o({
			label: E("test.stop"),
			icon: m("stop"),
			onClick: () => t.stop()
		}) : o({
			label: E("test.run"),
			icon: m("play"),
			primary: !0,
			disabled: n,
			onClick: () => t.runTest(this.path)
		}), o({
			label: E("test.docs"),
			icon: m("help"),
			onClick: () => this.#e.showDoc("ide/tests")
		}));
	}
	#f(e) {
		let t = this.#e.ws, n = Object.keys(t?.project?.data.schemas ?? {}), r = e.scope ?? { kind: "project" }, i = [];
		return r.kind === "schemas" ? i.push(f("div", { class: "ls-ts-checks" }, ...n.map((e) => u({
			value: r.schemas?.includes(e),
			label: e,
			onChange: (t) => this.#o("scope", (r) => {
				let i = new Set(r.scope.schemas ?? []);
				t ? i.add(e) : i.delete(e), r.scope.schemas = n.filter((e) => i.has(e));
			}, { redraw: !0 })
		})))) : r.kind === "part" && (i.push(qc(E("test.partSchema"), x({
			value: r.schema,
			options: n,
			onChange: (e) => this.#o("scope", (t) => {
				t.scope.schema = e, t.scope.blocks = [];
			}, { redraw: !0 })
		}))), i.push(f("p", { class: "ls-hint" }, E("test.partBlocks", { list: (r.blocks ?? []).join(", ") || "—" })), o({
			label: E("test.partFromSelection"),
			icon: m("lasso"),
			onClick: () => this.#p()
		}))), Jc(E("test.general"), qc(E("options.description"), C({
			value: e.description ?? "",
			maxLength: 2e3,
			onChange: (e) => this.#o("description", (t) => {
				t.description = e;
			})
		})), qc(E("test.scope.label"), x({
			value: r.kind,
			options: [
				"project",
				"schemas",
				"part"
			].map((e) => ({
				value: e,
				label: E(`test.scope.kind.${e}`)
			})),
			onChange: (e) => this.#o("scope", (t) => {
				t.scope = e === "schemas" ? {
					kind: e,
					schemas: n.slice(0, 1)
				} : e === "part" ? {
					kind: e,
					schema: n[0] ?? "",
					blocks: []
				} : { kind: e };
			}, { redraw: !0 })
		}), E(`test.scope.hint.${r.kind}`)), ...i, u({
			value: e.isolated !== !1,
			label: E("test.isolated"),
			onChange: (e) => this.#o("isolated", (t) => {
				t.isolated = e;
			})
		}), f("p", { class: "ls-hint ind" }, E("test.isolatedHint")), f("div", { class: "ls-ts-row" }, qc(E("test.speed"), x({
			value: String(e.time?.speed ?? 1),
			options: zc.map((e) => ({
				value: String(e),
				label: E(`test.speed.${e}`)
			})),
			onChange: (e) => this.#o("speed", (t) => {
				t.time = {
					...t.time ?? {},
					speed: Number(e)
				};
			})
		}), E("test.speedHint")), qc(E("test.seed"), C({
			type: "number",
			value: e.seed ?? 1,
			min: 1,
			step: 1,
			onChange: (e) => this.#o("seed", (t) => {
				t.seed = Math.max(1, Math.round(Yc(e) ?? 1));
			})
		}), E("test.seedHint")), qc(E("test.maxSeconds"), C({
			type: "number",
			value: e.maxSeconds ?? 3600,
			min: 1,
			step: 1,
			onChange: (e) => this.#o("maxSeconds", (t) => {
				t.maxSeconds = Math.max(1, Math.round(Yc(e) ?? 3600));
			})
		}), E("test.maxSecondsHint")), qc(E("tsx.cycle"), C({
			type: "number",
			value: e.cycleMs ?? 0,
			min: 0,
			max: 6e4,
			step: 1,
			onChange: (e) => this.#o("cycleMs", (t) => {
				t.cycleMs = Math.min(6e4, Math.max(0, Math.round(Yc(e) ?? 0)));
			})
		}), E("tsx.cycleHint"))));
	}
	#p() {
		let e = this.#e.tabs.find((e) => e.kind === "schema" && !e.view.test && this.#e.ws.nameOf("schemas", e.path) === this.doc.data.scope.schema)?.view.selection.blocks ?? [];
		e.length ? this.#o("scope", (t) => {
			t.scope.blocks = [...e];
		}, { redraw: !0 }) : y(this.#e.win, {
			icon: "info",
			title: E("test.partFromSelection"),
			text: E("test.partNoSelection", { name: this.doc.data.scope.schema })
		});
	}
	#m(e) {
		let t = this.#e, n = this.#l().map((n) => {
			let r = e.schemas?.[n], i = Object.keys(r?.replace ?? {}).length, a = (r?.blocks ?? []).length, s = (r?.keep ?? []).length;
			return f("tr", {}, f("td", {}, m("blocks"), f("b", {}, n)), f("td", { class: "ls-hint" }, E("test.changes", {
				n: i,
				added: a,
				kept: s
			})), f("td", {}, o({
				label: E("test.openView"),
				icon: m("open"),
				onClick: () => t.openTestSchema(this.path, n)
			})));
		}), r = Object.keys(e.models ?? {}).map((n) => f("tr", {}, f("td", {}, m("function"), f("b", {}, n), f("span", { class: "pill" }, E("test.model"))), f("td", { class: "ls-hint" }, E("test.modelBlocks", { n: (e.models[n].blocks ?? []).length })), f("td", {}, o({
			label: E("test.openView"),
			icon: m("open"),
			onClick: () => t.openTestSchema(this.path, n, { model: !0 })
		}), f("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => this.#g(n)
		}, E("options.remove"))))), i = e.scope?.kind === "part";
		return Jc(E("test.schemas"), f("p", { class: "ls-hint" }, E(i ? "test.schemasPartHint" : "test.schemasHint")), f("table", { class: "ls-opt-table" }, ...n, ...i ? [] : r), i ? null : f("div", { class: "ls-insp-acts" }, o({
			label: E("test.newModel"),
			icon: m("plus"),
			onClick: () => this.#h()
		}), f("span", { class: "ls-hint" }, E("test.modelHint"))), i ? null : this.#_(e));
	}
	async #h() {
		let e = this.doc.data, t = /* @__PURE__ */ new Set([...Object.keys(e.models ?? {}), ...Object.keys(this.#e.ws.project.data.schemas)]), n = await y(this.#e.win, {
			icon: "function",
			title: E("test.newModel"),
			text: E("test.modelHint"),
			fields: [{
				name: "name",
				label: E("explorer.name"),
				value: E("test.modelName"),
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: E("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.create"),
				primary: !0
			}],
			validate: (e) => !t.has(String(e.name).trim()) || E("ws.nameTaken", { name: String(e.name).trim() })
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
		}, { redraw: !0 }), this.#e.openTestSchema(this.path, r, { model: !0 });
	}
	async #g(e) {
		if (await y(this.#e.win, {
			icon: "warning",
			title: E("test.removeModel", { name: e }),
			buttons: ["cancel", {
				value: "ok",
				label: E("options.remove"),
				danger: !0
			}]
		}) === "ok") {
			for (let t of [...this.#e.tabs]) t.view?.test?.model && t.view.test.path === this.path && t.view.test.schema === e && this.#e.closeTab(t.key);
			this.#o("model", (t) => {
				delete t.models[e], t.links = (t.links ?? []).filter((t) => !t.from.startsWith(`${e}:`) && !t.to.startsWith(`${e}:`));
			}, { redraw: !0 });
		}
	}
	#_(e) {
		let t = (e) => this.#r.filter((t) => this.#e.blockDef(t.type)?.role === (e === "out" ? "schemaOut" : "schemaIn") && t.config?.port).map((e) => `${e.schema}:${e.config.port}`), n = [...new Set(t("out"))], r = [...new Set(t("in"))], i = (e.links ?? []).map((e, t) => f("tr", {}, f("td", {}, e.from), f("td", {}, "→"), f("td", {}, e.to), f("td", {}, f("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => this.#o("link", (e) => {
				e.links.splice(t, 1);
			}, { redraw: !0 })
		}, E("options.remove"))))), a = n[0] ?? "", s = r[0] ?? "";
		return f("div", { class: "ls-ts-links" }, f("h4", { class: "ls-opt-h" }, E("test.links")), f("p", { class: "ls-hint" }, E("test.linksHint")), i.length ? f("table", { class: "ls-opt-table" }, ...i) : null, n.length && r.length ? f("div", { class: "ls-ts-row" }, x({
			value: a,
			options: n,
			onChange: (e) => {
				a = e;
			}
		}), f("span", {}, "→"), x({
			value: s,
			options: r,
			onChange: (e) => {
				s = e;
			}
		}), o({
			label: E("test.addLink"),
			icon: m("link"),
			onClick: () => {
				a && s && a.split(":")[0] !== s.split(":")[0] && this.#o("link", (e) => {
					e.links ??= [], e.links.some((e) => e.from === a && e.to === s) || e.links.push({
						from: a,
						to: s
					});
				}, { redraw: !0 });
			}
		})) : f("p", { class: "ls-hint" }, E("test.noSchemaPorts")));
	}
	#v(e) {
		let t = e.scenarios ?? [];
		this.#n >= t.length && (this.#n = Math.max(0, t.length - 1));
		let n = t.map((e, t) => f("button", {
			type: "button",
			class: `ls-ts-chip${t === this.#n ? " on" : ""}`,
			onclick: () => {
				this.#n = t, this.render();
			}
		}, e.name)), r = f("button", {
			type: "button",
			class: "ls-ts-chip add",
			title: E("test.addScenario"),
			disabled: t.length >= Gc,
			onclick: () => this.#y()
		}, "+"), i = t[this.#n], a = i ? [f("div", { class: "ls-ts-row" }, qc(E("explorer.name"), C({
			value: i.name,
			maxLength: 80,
			onChange: (e) => e.trim() && this.#o("scenario", (t) => {
				t.scenarios[this.#n].name = e.trim();
			}, { redraw: !0 })
		})), f("span", { class: "sp" }), o({
			label: E("test.runScenario"),
			icon: m("play"),
			disabled: !!this.#e.runner.program,
			onClick: () => this.#e.runner.runTest(this.path, { scenario: i.id })
		}), o({
			label: E("menu.duplicate"),
			icon: m("copy"),
			disabled: t.length >= Gc,
			onClick: () => this.#y(i)
		}), o({
			label: E("tpl.saveAs"),
			icon: m("template"),
			onClick: () => this.#s("testScenario")
		}), o({
			label: E("options.remove"),
			icon: m("trash"),
			danger: !0,
			onClick: () => this.#b()
		})), ...Uc.map((e) => this.#x(i, e))] : [f("p", { class: "ls-empty" }, E("test.noScenarios"))], s = oi(this.#e, this, "testScenario", !0);
		return t.length >= Gc && (s.disabled = !0), Jc(E("test.scenarios"), f("p", { class: "ls-hint" }, E("test.scenariosHint")), f("div", { class: "ls-ts-chips" }, ...n, r, s), ...a);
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
		await y(this.#e.win, {
			icon: "warning",
			title: E("test.removeScenario", { name: e.name }),
			buttons: ["cancel", {
				value: "ok",
				label: E("options.remove"),
				danger: !0
			}]
		}) === "ok" && this.#o("scenario", (e) => {
			e.scenarios.splice(this.#n, 1);
		}, { redraw: !0 });
	}
	#x(e, t) {
		let n = e[t] ?? [], r = n.map((e, r) => this.#w(e, t, r, n.length));
		return f("div", { class: "ls-ts-phase" }, f("h4", { class: "ls-opt-h" }, E(`test.phase.${t}`), f("span", { class: "ls-hint" }, ` — ${E(`test.phase.${t}.hint`)}`)), r.length ? f("div", { class: "ls-ts-steps" }, ...r) : f("p", { class: "ls-empty" }, E("test.noSteps")), f("button", {
			type: "button",
			class: "ls-link-btn",
			disabled: n.length >= Wc,
			onclick: (e) => b(e.clientX, e.clientY, Rc.map((e) => ({
				label: E(`test.do.${e}`),
				action: () => this.#S(t, e)
			})))
		}, m("plus"), E("test.addStep")));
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
				file: this.#e.ws.testDataFiles()[0] ?? "",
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
				window: this.#e.ws.windowNames({ tests: !0 })[0] ?? "",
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
		}, { redraw: r }), a = this.#M(e, i), o = f("span", { class: "ls-ts-tools" }, f("button", {
			type: "button",
			class: "ls-icon-btn",
			title: E("test.up"),
			disabled: n === 0,
			onclick: () => this.#D(t, n, -1)
		}, m("arrowUp")), f("button", {
			type: "button",
			class: "ls-icon-btn",
			title: E("test.down"),
			disabled: n === r - 1,
			onclick: () => this.#D(t, n, 1)
		}, m("arrowDown")), f("button", {
			type: "button",
			class: "ls-icon-btn danger",
			title: E("options.remove"),
			onclick: () => this.#o("step", (e) => {
				e.scenarios[this.#n][t].splice(n, 1);
			}, { redraw: !0 })
		}, m("trash")), e.do === "repeat" ? null : f("button", {
			type: "button",
			class: "ls-icon-btn",
			title: E("tsx.stepMenu"),
			"aria-haspopup": "menu",
			onclick: (t) => this.#T(t, e, i)
		}, m("more"))), s = e.do === "repeat" ? [] : Ic(e), c = [
			"skip",
			"pass",
			"fail"
		].includes(e.mode) && e.do !== "repeat" ? ` ls-tsx-${e.mode}` : "";
		return f("div", {
			class: `ls-ts-step${c}`,
			oncontextmenu: e.do === "repeat" ? null : (t) => this.#T(t, e, i)
		}, f("span", {
			class: `ls-ts-n${e.breakpoint && e.do !== "repeat" ? " ls-tsx-bp" : ""}`,
			title: e.breakpoint ? E("tsx.badge.breakpoint") : null
		}, String(n + 1)), f("b", { class: "ls-ts-do" }, E(`test.do.${e.do}`)), ...s.map((e) => f("span", { class: `ls-tsx-badge ${e.kind}` }, E(`tsx.badge.${e.kind}`, { n: e.n ?? "" }))), e.do === "note" || e.do === "repeat" ? null : W(E("test.after"), C({
			type: "number",
			value: e.after ?? 0,
			min: 0,
			step: .1,
			className: "num",
			onChange: (e) => i((t) => {
				t.after = Math.max(0, Yc(e) ?? 0);
			})
		})), ...a, o);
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
		b(s, c, [
			{
				label: E("tsx.mode.normal"),
				icon: i(!r),
				action: () => a(null)
			},
			{
				label: E("tsx.mode.skip"),
				icon: i(r === "skip"),
				action: () => a("skip")
			},
			{
				label: E("tsx.mode.pass"),
				icon: i(r === "pass"),
				action: () => a("pass")
			},
			{
				label: E("tsx.mode.fail"),
				icon: i(r === "fail"),
				action: () => a("fail")
			},
			"-",
			{
				label: E("tsx.repeat.times"),
				icon: i(t.repeat && !t.repeat.untilPass),
				action: () => this.#E(t, n, !1)
			},
			{
				label: E("tsx.repeat.until"),
				icon: i(!!t.repeat?.untilPass),
				action: () => this.#E(t, n, !0)
			},
			{
				label: E("tsx.repeat.once"),
				icon: i(!t.repeat),
				action: () => n((e) => {
					delete e.repeat;
				}, !0)
			},
			"-",
			{
				label: E("tsx.breakpoint"),
				icon: i(!!t.breakpoint),
				action: () => n((e) => {
					e.breakpoint ? delete e.breakpoint : e.breakpoint = !0;
				}, !0)
			}
		]);
	}
	async #E(e, t, n) {
		let r = n ? e.repeat?.max ?? 10 : e.repeat?.times ?? 2, i = await y(this.#e.win, {
			icon: "sync",
			title: E(n ? "tsx.repeat.until" : "tsx.repeat.times"),
			text: E(n ? "tsx.repeat.untilText" : "tsx.repeat.timesText"),
			fields: [{
				name: "n",
				type: "number",
				label: E(n ? "tsx.repeat.max" : "tsx.repeat.n"),
				value: r,
				min: 1,
				max: 1e3,
				required: !0
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.ok"),
				primary: !0
			}]
		});
		if (i?.button !== "ok") return;
		let a = Lc(i.values.n);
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
		}), x({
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
		if (!o) return C({
			value: n ?? "",
			placeholder: i ? E("test.portAuto") : "",
			className: "short",
			onChange: (e) => r(e.trim())
		});
		let s = Se(a, o, {
			lang: T.lang,
			errorLabel: E("port.error")
		})[t].map((e) => ({
			value: e.name,
			label: e.label
		}));
		return s.unshift(i ? {
			value: "",
			label: E("test.portAuto")
		} : {
			value: "",
			label: "—"
		}), n && !s.some((e) => e.value === n) && s.splice(1, 0, {
			value: n,
			label: `${n} (?)`
		}), x({
			value: n ?? "",
			options: s,
			onChange: r
		});
	}
	#A(e, t, n = "") {
		return C({
			value: e === void 0 ? "" : typeof e == "string" ? e : JSON.stringify(e),
			placeholder: n,
			onChange: (e) => t(ln(e))
		});
	}
	#j(e, t) {
		return C({
			type: "number",
			value: e ?? "",
			step: "any",
			className: "num",
			onChange: (e) => t(Yc(e))
		});
	}
	#M(e, t) {
		let n = () => W(E("test.target"), this.#O(e.target, (e) => t((t) => {
			t.target = { ...e };
		}, !0))), r = () => W(E("test.port"), this.#k(e.target, "inputs", e.target?.port, (e) => t((t) => {
			t.target = {
				...t.target,
				port: e || void 0
			};
		}), { auto: !0 })), i = (n, r) => W(r, this.#j(e[n], (e) => t((t) => {
			t[n] = e;
		})));
		switch (e.do) {
			case "set": return [
				n(),
				r(),
				W(E("test.value"), this.#A(e.value, (e) => t((t) => {
					t.value = e;
				})))
			];
			case "ramp": return [
				n(),
				r(),
				i("from", E("test.from")),
				i("to", E("test.to")),
				i("seconds", E("test.seconds")),
				i("every", E("test.every"))
			];
			case "wave": return [
				n(),
				r(),
				W(E("test.shape"), x({
					value: e.shape ?? "sine",
					options: Bc.map((e) => ({
						value: e,
						label: E(`test.shape.${e}`)
					})),
					onChange: (e) => t((t) => {
						t.shape = e;
					})
				})),
				i("amplitude", E("test.amplitude")),
				i("offset", E("test.offset")),
				i("period", E("test.period")),
				i("seconds", E("test.seconds")),
				i("every", E("test.every"))
			];
			case "csv": {
				let a = this.#e.ws.testDataFiles();
				return [
					n(),
					r(),
					W(E("test.file"), a.length ? x({
						value: e.file ?? "",
						options: a,
						onChange: (e) => t((t) => {
							t.file = e;
						})
					}) : f("span", { class: "ls-hint" }, E("test.noData"))),
					W(E("test.column"), C({
						value: e.column ?? "",
						className: "short",
						onChange: (e) => t((t) => {
							t.column = e.trim();
						})
					})),
					W(E("test.timeColumn"), C({
						value: e.timeColumn ?? "",
						className: "short",
						placeholder: E("test.none"),
						onChange: (e) => t((t) => {
							t.timeColumn = e.trim();
						})
					})),
					i("every", E("test.every"))
				];
			}
			case "wait": return [i("seconds", E("test.seconds"))];
			case "note": return [W(E("test.text"), C({
				value: e.text ?? "",
				maxLength: 500,
				onChange: (e) => t((t) => {
					t.text = e;
				})
			}))];
			case "repeat": return [i("from", E("test.repeatFrom")), i("times", E("test.times"))];
			case "ui": return [
				W(E("test.window"), x({
					value: e.window ?? "",
					options: this.#e.ws.windowNames({ tests: !0 }),
					onChange: (e) => t((t) => {
						t.window = e;
					})
				})),
				W(E("test.component"), C({
					value: e.component ?? "",
					className: "short",
					onChange: (e) => t((t) => {
						t.component = e.trim();
					})
				})),
				W(E("test.port"), C({
					value: e.port ?? "click",
					className: "short",
					onChange: (e) => t((t) => {
						t.port = e.trim() || "click";
					})
				})),
				W(E("test.value"), this.#A(e.value, (e) => t((t) => {
					t.value = e;
				})))
			];
			case "fault": return [
				W(E("test.target"), this.#O(e.target, (e) => t((t) => {
					t.target = e;
				}), (e) => e.type === "test.sensor")),
				W(E("test.fault"), x({
					value: e.fault ?? "stuck",
					options: Vc.map((e) => ({
						value: e,
						label: E(`test.fault.${e}`)
					})),
					onChange: (e) => t((t) => {
						t.fault = e;
					})
				})),
				i("seconds", E("test.forSeconds"))
			];
			case "check": return this.#N(e, t);
			default: return [f("span", { class: "ls-hint" }, e.do)];
		}
	}
	#N(e, t, { alarm: n = !1 } = {}) {
		let r = e.source ?? { kind: "port" }, i = [W(E("test.source"), x({
			value: r.kind,
			options: Hc.map((e) => ({
				value: e,
				label: E(`test.source.${e}`)
			})),
			onChange: (e) => t((t) => {
				t.source = { kind: e }, e === "probe" && (t.source.name = this.#P()[0] ?? ""), e === "console" && (t.source.console = "main");
			}, !0)
		}))];
		if (r.kind === "port") i.push(W(E("test.block"), this.#O(r.schema ? {
			schema: r.schema,
			block: r.block
		} : null, (e) => t((t) => {
			t.source = {
				...t.source,
				...e,
				port: ""
			};
		}, !0)))), i.push(W(E("test.port"), this.#k(r.schema ? {
			schema: r.schema,
			block: r.block
		} : null, "outputs", r.port, (e) => t((t) => {
			t.source.port = e;
		}))));
		else if (r.kind === "probe") {
			let e = this.#P();
			i.push(W(E("test.probe"), e.length ? x({
				value: r.name ?? "",
				options: e,
				onChange: (e) => t((t) => {
					t.source.name = e;
				})
			}) : f("span", { class: "ls-hint" }, E("test.noProbes"))));
		} else if (r.kind === "capture") i.push(W(E("test.block"), this.#O(r.schema ? {
			schema: r.schema,
			block: r.block
		} : null, (e) => t((t) => {
			t.source = {
				...t.source,
				...e
			};
		}), (e) => e.type === "test.capture"))), n || i.push(W(E("test.measure"), x({
			value: e.measure ?? "count",
			options: ["count", "value"].map((e) => ({
				value: e,
				label: E(`test.measure.${e}`)
			})),
			onChange: (e) => t((t) => {
				t.measure = e;
			})
		})));
		else if (r.kind === "console") {
			let e = this.#e.ws.project.data.consoles?.list ?? [{
				id: "main",
				name: E("console.main")
			}];
			i.push(W(E("test.console"), x({
				value: r.console ?? "main",
				options: e.map((e) => ({
					value: e.id,
					label: e.name || e.id
				})),
				onChange: (e) => t((t) => {
					t.source.console = e;
				})
			})));
		} else r.kind === "ui" && (i.push(W(E("test.window"), x({
			value: r.window ?? "",
			options: this.#e.ws.windowNames({ tests: !0 }),
			onChange: (e) => t((t) => {
				t.source.window = e;
			})
		}))), i.push(W(E("test.component"), C({
			value: r.component ?? "",
			className: "short",
			onChange: (e) => t((t) => {
				t.source.component = e.trim();
			})
		}))), i.push(W(E("test.port"), C({
			value: r.port ?? "",
			className: "short",
			onChange: (e) => t((t) => {
				t.source.port = e.trim();
			})
		}))));
		let a = e.op ?? "eq";
		if (i.push(W(E("test.op"), x({
			value: a,
			options: rn.map((e) => ({
				value: e,
				label: E(`test.op.${e}`)
			})),
			onChange: (e) => t((t) => {
				t.op = e;
			}, !0)
		}))), ["any", "none"].includes(a) || i.push(W(E(a === "range" ? "test.from" : "test.expected"), this.#A(e.value, (e) => t((t) => {
			t.value = e;
		})))), a === "range" && i.push(W(E("test.to"), this.#A(e.value2, (e) => t((t) => {
			t.value2 = e;
		})))), [
			"eq",
			"ne",
			"contains"
		].includes(a) && i.push(W(E("test.tolerance"), this.#j(e.tolerance, (e) => t((t) => {
			t.tolerance = e;
		})))), n) return i.push(W(E("tsx.during"), this.#j(e.during ?? 0, (e) => t((t) => {
			t.during = Math.max(0, e ?? 0);
		})))), i.push(f("span", { class: "ls-hint ls-ts-desc" }, sn({
			op: a,
			value: e.value,
			value2: e.value2,
			tolerance: e.tolerance
		}, T.lang === "it" ? "it" : "en"))), i;
		let o = e.within ? "within" : e.during ? "during" : "now";
		return i.push(W(E("test.when"), x({
			value: o,
			options: [
				"now",
				"within",
				"during"
			].map((e) => ({
				value: e,
				label: E(`test.when.${e}`)
			})),
			onChange: (e) => t((t) => {
				delete t.within, delete t.during, e !== "now" && (t[e] = 5);
			}, !0)
		}))), o !== "now" && i.push(W(E("test.seconds"), this.#j(e[o], (e) => t((t) => {
			t[o] = Math.max(0, e ?? 0);
		})))), i.push(f("span", { class: "ls-hint ls-ts-desc" }, sn({
			op: a,
			value: e.value,
			value2: e.value2,
			tolerance: e.tolerance
		}, T.lang === "it" ? "it" : "en"))), i;
	}
	#P() {
		return [...new Set(this.#r.filter((e) => e.type === "test.probe").map((e) => String(e.config?.name ?? "").trim() || e.id))];
	}
	#F(e) {
		let t = e.cases ?? {
			inputs: [],
			outputs: [],
			rows: []
		}, n = [...t.inputs.map((e) => ({
			...e,
			side: "in"
		})), ...t.outputs.map((e) => ({
			...e,
			side: "out"
		}))], r = f("tr", {}, f("th", {}, E("test.caseName")), ...n.map((e) => f("th", { class: e.side }, f("span", {}, e.side === "in" ? "▶ " : "◀ ", e.label), f("button", {
			type: "button",
			class: "ls-icon-btn danger",
			title: E("options.remove"),
			onclick: () => this.#o("cases", (t) => {
				let n = t.cases[e.side === "in" ? "inputs" : "outputs"];
				n.splice(n.findIndex((t) => t.key === e.key), 1);
				for (let n of t.cases.rows) delete n[e.side === "in" ? "in" : "out"][e.key];
			}, { redraw: !0 })
		}, m("x")))), f("th", {})), i = t.rows.map((e, t) => f("tr", {}, f("td", {}, C({
			value: e.name ?? "",
			className: "short",
			onChange: (e) => this.#o("cases", (n) => {
				n.cases.rows[t].name = e;
			})
		})), ...n.map((n) => {
			let r = n.side === "in" ? "in" : "out", i = e[r]?.[n.key];
			return f("td", { class: n.side }, C({
				value: i === void 0 ? "" : typeof i == "string" ? i : JSON.stringify(i),
				className: "short",
				placeholder: n.side === "out" ? E("test.casePlaceholder") : "",
				onChange: (e) => this.#o("cases", (i) => {
					let a = i.cases.rows[t];
					a[r] ??= {}, e.trim() === "" ? delete a[r][n.key] : a[r][n.key] = n.side === "in" ? ln(e) : e.trim();
				})
			}));
		}), f("td", {}, f("button", {
			type: "button",
			class: "ls-icon-btn danger",
			title: E("options.remove"),
			onclick: () => this.#o("cases", (e) => {
				e.cases.rows.splice(t, 1);
			}, { redraw: !0 })
		}, m("trash")))));
		return Jc(E("test.cases"), f("p", { class: "ls-hint" }, E("test.casesHint")), n.length ? f("div", { class: "ls-ts-cases" }, f("table", { class: "ls-opt-table" }, r, ...i)) : null, f("div", { class: "ls-insp-acts" }, o({
			label: E("test.addColumn"),
			icon: m("cols"),
			onClick: () => this.#I()
		}), o({
			label: E("test.addCase"),
			icon: m("plus"),
			disabled: !n.length || t.rows.length >= Kc,
			onClick: () => this.#o("cases", (e) => {
				e.cases.rows.push({
					name: `${E("test.case")} ${e.cases.rows.length + 1}`,
					in: {},
					out: {}
				});
			}, { redraw: !0 })
		}), oi(this.#e, this, "testCases"), n.length ? o({
			label: E("tpl.saveAs"),
			icon: m("template"),
			onClick: () => this.#s("testCases")
		}) : null));
	}
	async #I() {
		let e = this.doc.data, t = [];
		if (e.scope?.kind === "part") {
			let n = this.#e.ws, r = await n.doc(n.project.data.schemas[e.scope.schema]).catch(() => null);
			if (r) {
				let n = nn(qt(r.toJSON(), e.schemas?.[e.scope.schema]).schema, e.scope.blocks ?? []);
				t.push(...n.inputs.map((e) => ({
					side: "in",
					key: `${e.block}.${e.port}`
				})), ...n.outputs.map((e) => ({
					side: "out",
					key: `${e.block}.${e.port}`
				})));
			}
		}
		let n = await y(this.#e.win, {
			icon: "cols",
			title: E("test.addColumn"),
			text: E("test.addColumnText"),
			width: 480,
			fields: [
				{
					name: "side",
					type: "select",
					label: E("test.columnSide"),
					value: "in",
					options: [{
						value: "in",
						label: E("test.columnIn")
					}, {
						value: "out",
						label: E("test.columnOut")
					}]
				},
				{
					name: "key",
					label: E("test.columnKey"),
					value: t[0]?.key ?? "",
					required: !0,
					suggestions: [...new Set(t.map((e) => e.key))],
					placeholder: "blocco.porta"
				},
				{
					name: "label",
					label: E("test.columnLabel"),
					value: ""
				}
			],
			buttons: ["cancel", {
				value: "ok",
				label: E("common.create"),
				primary: !0
			}]
		});
		if (n?.button !== "ok") return;
		let r = String(n.values.key).trim();
		if (!/^([^/]+\/)?[\w-]+\.\$?[a-zA-Z][a-zA-Z0-9]*$/.test(r)) {
			y(this.#e.win, {
				icon: "warning",
				title: E("test.badColumn"),
				text: E("test.badColumnText")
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
		let t = e.configs ?? [], n = this.#L(), r = new Map(n.map((e) => [`${e.schema}/${e.id}`, e])), i = (e) => {
			let t = r.get(e);
			return t ? t.label || this.#e.label(this.#e.blockDef(t.real)) || t.id : e;
		}, a = t.map((e, a) => {
			let s = (e, t = !1) => this.#o("config", (t) => {
				e(t.configs[a]);
			}, { redraw: t }), c = f("span", { class: "ls-tsx-use" }), l = () => {
				let e = Nc(this.doc.data.configs[a], i);
				c.textContent = e.length ? E("tsx.uses", { list: e.join(", ") }) : E("tsx.allSimulated"), c.classList.toggle("real", e.length > 0);
			};
			l();
			let u = [...n.map((e) => `${e.schema}/${e.id}`), ...Object.keys(e.real ?? {}).filter((e) => !r.has(e))].map((t) => {
				let n = r.get(t) ?? null, i = Object.hasOwn(e.real ?? {}, t), a = x({
					value: i ? "real" : "sim",
					options: [{
						value: "sim",
						label: E("tsx.simulated")
					}, {
						value: "real",
						label: E("tsx.real")
					}],
					onChange: (e) => s((n) => {
						n.real ??= {}, e === "real" ? n.real[t] ??= {} : delete n.real[t];
					}, !0)
				});
				return f("div", { class: "ls-tsx-row" }, f("span", { class: "ls-tsx-block" }, n ? this.#u({ ...n }) : `${t} (?)`), a, i && n ? f("span", { class: "ls-tsx-over" }, ...this.#z(n, e.real[t] ?? {}, (e, n) => s((r) => {
					let i = r.real[t] ??= {};
					n === void 0 ? delete i[e] : i[e] = n;
				}), l)) : null);
			});
			return f("div", { class: "ls-tsx-card" }, f("div", { class: "ls-ts-row" }, qc(E("explorer.name"), C({
				value: e.name,
				maxLength: 80,
				onChange: (e) => e.trim() && s((t) => {
					t.name = e.trim();
				})
			})), f("span", { class: "sp" }), o({
				label: E("menu.duplicate"),
				icon: m("copy"),
				disabled: t.length >= 20,
				onClick: () => this.#B(e)
			}), o({
				label: E("options.remove"),
				icon: m("trash"),
				danger: !0,
				onClick: () => this.#o("config", (e) => {
					e.configs.splice(a, 1);
				}, { redraw: !0 })
			})), c, u.length ? f("div", { class: "ls-tsx-rows" }, ...u) : f("p", { class: "ls-hint" }, E("tsx.noReplaced")));
		});
		return Jc(E("tsx.configs"), f("p", { class: "ls-hint" }, E("tsx.configsHint")), ...a, f("div", { class: "ls-insp-acts" }, o({
			label: E("tsx.addConfig"),
			icon: m("plus"),
			disabled: t.length >= 20,
			onClick: () => this.#B()
		})));
	}
	#z(e, t, n, r) {
		let i = this.#e, a = (i.blockDef(e.real)?.config ?? []).filter((e) => jc.has(e.type));
		if (!a.length) return [f("span", { class: "ls-hint" }, E("tsx.noSettings"))];
		let o = (e) => e == null ? "" : String(e);
		return a.map((a) => {
			let s = e.realConfig?.[a.key] ?? a.default, c = (e) => {
				n(a.key, Fc(a, e)), r();
			}, l;
			if (a.type === "select" || a.type === "checkbox") {
				let e = a.type === "checkbox" ? [{
					value: "true",
					label: E("tsx.yes")
				}, {
					value: "false",
					label: E("tsx.no")
				}] : (a.options ?? []).map((e) => typeof e == "object" ? {
					value: String(e.value),
					label: i.label(e) || String(e.value)
				} : {
					value: String(e),
					label: String(e)
				});
				e.unshift({
					value: "",
					label: E("tsx.asProject", { value: o(s) || "—" })
				}), l = x({
					value: o(t[a.key]),
					options: e,
					onChange: c
				});
			} else l = C({
				type: a.type === "number" ? "number" : "text",
				value: o(t[a.key]),
				placeholder: o(s),
				step: "any",
				className: "short",
				onChange: c
			});
			return W(i.label(a) || a.key, l);
		});
	}
	#B(e = null) {
		this.#o("config", (t) => {
			t.configs ??= [];
			let n = Mc(t.configs);
			t.configs.push(e ? {
				...JSON.parse(JSON.stringify(e)),
				id: n,
				name: `${e.name} (2)`
			} : {
				id: n,
				name: E("tsx.configName", { n: t.configs.length + 1 }),
				real: {}
			});
		}, { redraw: !0 });
	}
	#V(e) {
		let t = e.safety ?? {
			alarms: [],
			safe: []
		}, n = Pc(e), r = t.alarms.map((e, t) => {
			let n = (e, n = !1) => this.#o("safety", (n) => {
				e(n.safety.alarms[t]);
			}, { redraw: n });
			return f("div", { class: "ls-ts-step ls-tsx-alarm" }, f("span", { class: "ls-ts-n" }, String(t + 1)), W(E("explorer.name"), C({
				value: e.name ?? "",
				maxLength: 80,
				className: "short",
				onChange: (e) => n((t) => {
					t.name = e.trim() || t.name;
				})
			})), ...this.#N(e, n, { alarm: !0 }), f("span", { class: "ls-ts-tools" }, f("button", {
				type: "button",
				class: "ls-icon-btn danger",
				title: E("options.remove"),
				onclick: () => this.#o("safety", (e) => {
					e.safety.alarms.splice(t, 1);
				}, { redraw: !0 })
			}, m("trash"))));
		}), i = t.safe.map((e, t) => {
			let n = (e, n = !1) => this.#o("safety", (n) => {
				e(n.safety.safe[t]);
			}, { redraw: n });
			return f("div", { class: "ls-ts-step" }, f("span", { class: "ls-ts-n" }, String(t + 1)), W(E("test.target"), this.#O(e.target, (e) => n((t) => {
				t.target = {
					...e,
					port: ""
				};
			}, !0))), W(E("test.port"), this.#k(e.target, "inputs", e.target?.port, (e) => n((t) => {
				t.target = {
					...t.target,
					port: e || ""
				};
			}), { auto: !0 })), W(E("test.value"), this.#A(e.value, (e) => n((t) => {
				t.value = e;
			}))), f("span", { class: "ls-ts-tools" }, f("button", {
				type: "button",
				class: "ls-icon-btn danger",
				title: E("options.remove"),
				onclick: () => this.#o("safety", (e) => {
					e.safety.safe.splice(t, 1);
				}, { redraw: !0 })
			}, m("trash"))));
		}), a = () => this.#o("safety", (e) => {
			e.safety ??= {
				alarms: [],
				safe: []
			};
			let t = this.#P()[0];
			e.safety.alarms.push({
				name: E("tsx.alarmName", { n: e.safety.alarms.length + 1 }),
				source: t ? {
					kind: "probe",
					name: t
				} : { kind: "port" },
				op: "gt",
				value: 0,
				during: 0
			});
		}, { redraw: !0 }), o = () => this.#o("safety", (e) => {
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
		return Jc(E("tsx.safety"), f("p", { class: "ls-hint" }, E("tsx.safetyHint")), n.length ? f("p", {
			class: "ls-tsx-warn",
			role: "status"
		}, m("warning"), E("tsx.unsafe", { list: n.map((e) => e.name).join(", ") })) : null, f("h4", { class: "ls-opt-h" }, E("tsx.alarms")), r.length ? f("div", { class: "ls-ts-steps" }, ...r) : f("p", { class: "ls-empty" }, E("tsx.noAlarms")), f("button", {
			type: "button",
			class: "ls-link-btn",
			disabled: t.alarms.length >= 20,
			onclick: a
		}, m("plus"), E("tsx.addAlarm")), f("h4", { class: "ls-opt-h" }, E("tsx.safe")), f("p", { class: "ls-hint" }, E("tsx.safeHint")), i.length ? f("div", { class: "ls-ts-steps" }, ...i) : f("p", { class: "ls-empty" }, E("tsx.noSafe")), f("button", {
			type: "button",
			class: "ls-link-btn",
			disabled: t.safe.length >= 100,
			onclick: o
		}, m("plus"), E("tsx.addSafe")));
	}
	#H(e) {
		let t = this.#e.ws.reports(e.name), n = t.map((e) => f("tr", {}, f("td", {}, m("chart"), f("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => this.#e.openReport(e.id)
		}, e.name.replace(/\.lsrep$/i, "")))));
		return Jc(E("test.reports"), f("p", { class: "ls-hint" }, E("test.reportsHint")), t.length ? f("table", { class: "ls-opt-table" }, ...n) : f("p", { class: "ls-empty" }, E("test.noReports")));
	}
}, Zc = (e) => Number.isFinite(e) ? `${(e / 1e3).toFixed(+(e < 1e4))} s` : "", Qc = (e) => typeof e == "number" ? e : typeof e == "boolean" ? Number(e) : NaN, $c = (e) => e == null ? "" : typeof e == "string" ? e : JSON.stringify(e), el = (e) => {
	let t = $c(e);
	return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
};
function tl(e, t) {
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
			$c(o),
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
	return `${r.map((e) => e.map(el).join(",")).join("\r\n")}\r\n`;
}
var nl = /* @__PURE__ */ new Set(["failed", "error"]), rl = (e) => e?.forced ?? e?.verdict ?? null;
function il(e, t) {
	if (!e) return "added";
	if (!t) return "removed";
	let n = rl(e), r = rl(t);
	return n === r ? (e.got ?? null) !== (t.got ?? null) || (e.expected ?? null) !== (t.expected ?? null) ? "changed" : "same" : nl.has(r) && !nl.has(n) ? "newFail" : !nl.has(r) && nl.has(n) && (r === "passed" || r === "ok") ? "newPass" : "changed";
}
function al(e, t) {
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
function ol(e, t, n = null) {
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
		let i = (t ?? e).name, a = il(e, t);
		r.scenarios.push({
			name: i,
			before: e ? { verdict: e.verdict } : null,
			now: t ? { verdict: t.verdict } : null,
			change: a === "changed" && rl(e) === rl(t) ? "same" : a
		});
		let o = al(e, n), s = al(t, n);
		for (let e of /* @__PURE__ */ new Set([...s.keys(), ...o.keys()])) {
			let t = o.get(e) ?? null, n = s.get(e) ?? null;
			r.checks.push({
				scenario: i,
				name: (n ?? t).name,
				before: t,
				now: n,
				change: il(t, n)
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
			change: il(t && {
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
	].filter((e) => e.change === "newFail" || e.change === "newPass" || e.change === "changed" && rl(e.before) !== rl(e.now)).length, r;
}
var G = (e) => $c(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), sl = [
	"#3b82f6",
	"#f97316",
	"#10b981",
	"#a855f7",
	"#ef4444",
	"#14b8a6",
	"#eab308",
	"#ec4899"
], cl = 8;
function ll(e, t) {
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
		let n = e.data.map((e) => `${c(e.x).toFixed(1)},${l(e.y).toFixed(1)}`).join(" "), r = sl[t % sl.length];
		return e.data.length === 1 ? `<circle cx="${c(e.data[0].x).toFixed(1)}" cy="${l(e.data[0].y).toFixed(1)}" r="3" fill="${r}"/>` : `<polyline fill="none" stroke="${r}" stroke-width="1.5" points="${n}"/>`;
	}).join("");
	return `<div class="legend">${e.map((e, t) => `<span class="lg"><i style="background:${sl[t % sl.length]}"></i>${G(e.name)}</span>`).join("")}</div><svg viewBox="0 0 760 220" width="100%" role="img" font-size="10" fill="#555">${d.join("")}<line x1="52" x2="52" y1="10" y2="186" stroke="#9ca3af"/><line x1="52" x2="748" y1="186" y2="186" stroke="#9ca3af"/>${f}<text x="400" y="216" text-anchor="middle">${G(t)}</text></svg>`;
}
var ul = "body{font:14px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:#1f2937;margin:24px auto;max-width:980px;padding:0 16px}\nh1{font-size:22px;margin:0 0 4px}h2{font-size:17px;margin:22px 0 6px}h3{font-size:14px;margin:14px 0 4px}\n.v{display:inline-block;font-size:11px;font-weight:600;border-radius:9px;padding:1px 8px;background:#e5e7eb;color:#374151;white-space:nowrap}\n.v.passed,.v.ok{background:#dcfce7;color:#166534}.v.failed{background:#fee2e2;color:#991b1b}.v.error{background:#fde68a;color:#92400e}.v.skipped,.v.stopped{background:#e0e7ff;color:#3730a3}\n.v.forced{outline:2px dashed #b45309;outline-offset:1px}\n.hint{color:#6b7280;font-size:12px}.err{color:#991b1b}.warn{color:#92400e}\ntable{border-collapse:collapse;width:100%;margin:4px 0 10px;font-size:12.5px}th,td{border-bottom:1px solid #e5e7eb;text-align:left;padding:3px 6px;vertical-align:top}th{color:#6b7280;font-weight:600}\ntr.failed td,tr.error td{background:#fef2f2}\npre{background:#f9fafb;border:1px solid #e5e7eb;padding:8px;font-size:11.5px;white-space:pre-wrap;max-height:none}\n.bar{height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden;max-width:420px}.bar i{display:block;height:100%;background:#16a34a}\n.legend{display:flex;flex-wrap:wrap;gap:12px;font-size:12px;margin:4px 0}.lg i{display:inline-block;width:10px;height:10px;margin-right:4px;vertical-align:-1px}\n.scn{border-top:2px solid #e5e7eb;margin-top:18px;padding-top:6px}\n@media print{body{margin:0;max-width:none}.scn{break-inside:auto}tr,svg{break-inside:avoid}}";
function dl(e, { t, lang: n = "it" } = {}) {
	let r = e ?? {}, i = (e, n = null, r = null) => `<span class="v ${G(n ?? e)}${n ? " forced" : ""}"${n ? ` title="${G(t("rep.forcedActual", { verdict: t(`test.verdict.${r ?? e}`) }))}"` : ""}>${G(t(`test.verdict.${n ?? e}`))}${n ? ` · ${G(t("rep.forcedShort"))}` : ""}</span>`, a = (e) => Number.isFinite(e) ? new Date(e).toLocaleString(n) : "", o = [];
	o.push(`<h1>${G(r.test)} ${i(r.verdict)}</h1>`), o.push(`<p class="hint">${G(t("test.reportWhen", {
		start: a(r.started),
		seconds: Zc((r.ended ?? 0) - (r.started ?? 0))
	}))} · ${G(t("test.reportRun", {
		speed: t(`test.speed.${r.speed ?? 1}`),
		seed: r.seed ?? 1
	}))}</p>`), o.push(...pl(r, t).map(([e, t]) => `<p class="${e}">${G(t)}</p>`)), r.error && o.push(`<p class="err">${G(r.error)}</p>`);
	let s = [...(r.problems ?? []).map((e) => t(`test.problem.${e.code}`, e)), ...r.unknownEffects?.length ? [t("test.unknownEffects", { list: r.unknownEffects.slice(0, 10).map((e) => `${e.schema} › ${e.block} (${e.type})`).join(", ") })] : []];
	s.length && o.push(`<ul class="warn">${s.map((e) => `<li>${G(e)}</li>`).join("")}</ul>`);
	for (let e of r.scenarios ?? []) {
		o.push(`<div class="scn"><h2>${i(e.verdict)} ${G(e.name)}</h2><p class="hint">${G(t("test.scenarioTime", {
			simulated: Zc(e.simulatedMs),
			real: Zc(e.realMs)
		}))}</p>`);
		for (let [n, r] of ml(e, t)) o.push(`<p class="${n}">${G(r)}</p>`);
		if (e.error && e.error !== e.safety?.message && o.push(`<p class="err">${G(e.error)}</p>`), e.message && e.message !== e.safety?.message && o.push(`<p class="hint">${G(e.message)}</p>`), e.steps?.length) {
			o.push(`<table><tr>${[
				"time",
				"phase",
				"step",
				"verdict",
				"message",
				"values"
			].map((e) => `<th>${G(t(`test.col.${e}`))}</th>`).join("")}</tr>`);
			for (let n of e.steps) {
				let e = n.expected == null ? n.got ?? "" : t("test.expectedGot", {
					expected: n.expected,
					got: n.got ?? "—"
				});
				o.push(`<tr class="${G(n.forced ?? n.verdict)}"><td>${G(Zc(n.at))}</td><td>${G(fl(n, t))}</td><td>${G(`${n.index}. ${t(`test.do.${n.do}`)}`)}${n.tries > 1 ? ` <span class="hint">${G(t("rep.tries", { n: n.tries }))}</span>` : ""}</td><td>${i(n.verdict, n.forced, n.actual)}</td><td>${G(n.message ?? "")}</td><td class="hint">${G(e)}</td></tr>`);
			}
			o.push("</table>");
		}
		if (e.checks?.length) {
			o.push(`<h3>${G(t("test.checks"))}</h3><table><tr>${[
				"check",
				"mode",
				"expected",
				"passes",
				"verdict",
				"message"
			].map((e) => `<th>${G(t(`test.col.${e}`))}</th>`).join("")}</tr>`);
			for (let n of e.checks) o.push(`<tr class="${G(n.verdict)}"><td>${G(n.name)}</td><td>${G(t(`test.mode.${n.mode}`))}</td><td>${G(n.expected ?? "")}</td><td>${n.passes ?? 0}/${n.values ?? 0}</td><td>${i(n.verdict)}</td><td>${G(n.message ?? "")}</td></tr>`);
			o.push("</table>");
		}
		let n = Object.entries(e.series ?? {}).map(([e, t]) => ({
			name: e,
			data: t.map(([e, t]) => ({
				x: e / 1e3,
				y: Qc(t)
			})).filter((e) => Number.isFinite(e.y))
		})).filter((e) => e.data.length);
		n.length && o.push(`<h3>${G(t("test.values"))}</h3>${ll(n.slice(0, cl), t("test.col.time"))}`);
		for (let [n, r] of Object.entries(e.consoles ?? {}).filter(([, e]) => e.length)) o.push(`<h3>${G(t("test.consoleNamed", { name: n }))}</h3><pre>${G(r.slice(-200).map((e) => `${Zc(e.t).padStart(7)}  ${e.text}`).join("\n"))}</pre>`);
		o.push("</div>");
	}
	if (r.cases?.rows?.length) {
		let e = r.cases.outputs ?? [];
		o.push(`<h2>${G(t("test.cases"))}</h2><table><tr><th>#</th><th>${G(t("test.caseName"))}</th><th>${G(t("test.col.verdict"))}</th>${e.map((e) => `<th>${G(e.label)}</th>`).join("")}<th>${G(t("test.col.message"))}</th></tr>`);
		for (let t of r.cases.rows) o.push(`<tr class="${G(t.verdict)}"><td>${t.index}</td><td>${G(t.name ?? "")}</td><td>${i(t.verdict)}</td>${e.map((e) => `<td>${G(t.got?.[e.key] ?? "")}</td>`).join("")}<td>${G((t.messages ?? []).join("; "))}</td></tr>`);
		o.push("</table>");
	}
	if (r.coverage) {
		let e = r.coverage, n = e.total ? Math.round(e.ran / e.total * 100) : 100;
		o.push(`<h2>${G(t("test.coverage"))}</h2><div class="bar"><i style="width:${n}%"></i></div><p>${G(t("test.coverageText", {
			ran: e.ran,
			total: e.total,
			pct: n
		}))}</p>`), e.missing?.length && o.push(`<p class="hint">${G(t("test.coverageMissing", { list: e.missing.join(", ") }))}</p>`);
	}
	return `<!DOCTYPE html>\n<html lang="${G(n)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${G(`${r.test ?? ""} · ${a(r.started)}`)}</title><style>${ul}</style></head><body>\n${o.join("\n")}\n<p class="hint">${G(t("rep.htmlFooter"))}</p>\n</body></html>\n`;
}
function fl(e, t) {
	return e.manual || e.phase === "manual" ? t("rep.manual") : e.phase && e.phase !== "steps" ? t(`test.phase.${e.phase}`) : "";
}
function pl(e, t) {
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
function ml(e, t) {
	let n = [];
	return e.safety && n.push(["err", t("rep.safety", {
		alarm: e.safety.alarm ?? "",
		at: Zc(e.safety.at),
		message: e.safety.message ?? ""
	})]), e.safeState && n.push(["warn", t("rep.safeState")]), n;
}
// app/testReport.js
var hl = 8, gl = (e) => typeof e == "number" ? e : typeof e == "boolean" ? Number(e) : NaN, _l = (e) => Number.isFinite(e) ? `${(e / 1e3).toFixed(+(e < 1e4))} s` : "", vl = class {
	el;
	title = "";
	report = null;
	#e;
	#t;
	#n = [];
	#r = null;
	constructor(e, t) {
		this.#e = e, this.#t = t, this.el = f("div", { class: "ls-editor ls-ts ls-ts-report" });
	}
	async load() {
		let e = d.get(this.#t);
		if (!e) throw Error(E("test.reportGone"));
		let t;
		try {
			t = JSON.parse(String(await d.read(this.#t) ?? ""));
		} catch {
			t = null;
		}
		if (t?.format !== D.report) throw Error(E("test.notReport"));
		return this.report = t, this.title = e.name.replace(/\.[^.]+$/, ""), this.render(), this;
	}
	destroy() {
		for (let e of this.#n) e.destroy?.();
		this.#n = [];
	}
	show() {}
	statusText() {
		return this.report ? E(`test.verdict.${this.report.verdict}`) : "";
	}
	others() {
		return !this.report || !this.#e.ws ? [] : this.#e.ws.reports(this.report.test).filter((e) => e.id !== this.#t);
	}
	get comparing() {
		return !!this.#r;
	}
	async compare() {
		let e = this.others();
		if (!e.length) {
			await y(this.#e.win, {
				icon: "info",
				title: E("rep.compare"),
				text: E("rep.compareNone")
			});
			return;
		}
		let t = await y(this.#e.win, {
			icon: "compare",
			title: E("rep.compare"),
			fields: [{
				name: "id",
				type: "select",
				label: E("rep.comparePick"),
				value: e[0].id,
				options: e.map((e) => ({
					value: e.id,
					label: e.name.replace(/\.[^.]+$/, "")
				}))
			}],
			buttons: ["cancel", {
				value: "ok",
				label: E("rep.compareGo"),
				primary: !0
			}]
		});
		if (t?.button !== "ok") return;
		let n;
		try {
			n = JSON.parse(String(await d.read(t.values.id) ?? ""));
		} catch {
			n = null;
		}
		n?.format === D.report ? (this.#r = {
			name: d.get(t.values.id)?.name.replace(/\.[^.]+$/, "") ?? "",
			diff: ol(n, this.report, E)
		}, this.render(), this.#e.refreshBar?.()) : await y(this.#e.win, {
			icon: "error",
			title: E("rep.compare"),
			text: E("test.notReport")
		});
	}
	stopComparing() {
		this.#r = null, this.render(), this.#e.refreshBar?.();
	}
	async export(e) {
		let t = d.get(this.#t);
		if (t && this.report) try {
			let n = e === "html" ? dl(this.report, {
				t: E,
				lang: T.lang
			}) : tl(this.report, E), r = d.uniqueName(t.parent, `${t.name.replace(/\.[^.]+$/, "")}.${e}`), i = d.create(t.parent, {
				type: "file",
				name: r
			});
			await d.write(i.id, e === "csv" ? `\uFEFF${n}` : n);
			let a = p.native ? [{
				value: "computer",
				label: E("rep.toComputer"),
				icon: "download"
			}, {
				value: "ok",
				label: "OK",
				primary: !0
			}] : ["ok"], o = await y(this.#e.win, {
				icon: "info",
				title: E("rep.savedTitle"),
				text: E("rep.saved", { path: d.tildePath(i.id) }),
				buttons: a
			});
			(o?.button ?? o) === "computer" && await p.exportToComputer([i.id]);
		} catch (e) {
			await y(this.#e.win, {
				icon: "error",
				title: E("rep.exportFailed"),
				text: e?.message ?? String(e)
			});
		}
	}
	redo(e) {
		let t = this.testPath();
		t && !this.#e.runner.program && this.#e.runner.runTest(t, { scenario: e });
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
		return this.#e.ws?.tests().find((t) => t.name === e)?.path ?? null;
	}
	render() {
		for (let e of this.#n) e.destroy?.();
		this.#n = [];
		let e = this.report, t = (e, t = null, n = null) => t ? f("span", {
			class: `ls-ts-v ${t} ls-rep-forced`,
			title: E("rep.forcedActual", { verdict: E(`test.verdict.${n ?? e}`) })
		}, `${E(`test.verdict.${t}`)} · ${E("rep.forcedShort")}`) : f("span", { class: `ls-ts-v ${e}` }, E(`test.verdict.${e}`)), n = (e) => Number.isFinite(e) ? new Date(e).toLocaleString(T.lang) : "", r = {};
		for (let t of e.scenarios ?? []) r[t.verdict] = (r[t.verdict] ?? 0) + 1;
		for (let t of e.cases?.rows ?? []) r[t.verdict] = (r[t.verdict] ?? 0) + 1;
		let i = [f("div", { class: "ls-ts-head" }, m("chart"), f("h2", {}, e.test), t(e.verdict), f("span", { class: "sp" }), f("span", { class: "ls-hint" }, E("test.reportWhen", {
			start: n(e.started),
			seconds: _l((e.ended ?? 0) - (e.started ?? 0))
		}))), f("div", { class: "ls-ts-summary" }, ...[
			"passed",
			"failed",
			"error",
			"skipped",
			"stopped"
		].filter((e) => r[e]).map((e) => f("span", { class: `ls-ts-v ${e}` }, `${r[e]} · ${E(`test.verdict.${e}`)}`)), f("span", { class: "ls-hint" }, E("test.reportRun", {
			speed: E(`test.speed.${e.speed ?? 1}`),
			seed: e.seed ?? 1
		})))];
		for (let [t, n] of pl(e, E)) i.push(f("p", { class: t === "warn" ? "ls-rep-warn" : "ls-hint" }, t === "warn" ? m("warning") : null, n));
		e.changes?.length && i.push(f("details", {
			class: "ls-ts-sec ls-rep-changes",
			open: !0
		}, f("summary", {}, m("warning"), f("b", {}, E("rep.changes", { n: e.changes.length }))), f("ul", {}, ...e.changes.map((e) => f("li", {}, f("span", { class: "ls-hint" }, `${e.schema} › `), e.what, e.detail ? f("span", { class: "ls-hint mono" }, ` · ${e.detail}`) : null, e.conflict ? f("span", { class: "ls-chg-tag warn" }, E("chg.conflict")) : null))))), this.#r && i.push(this.#c(this.#r, t)), e.error && i.push(f("p", { class: "ls-ts-err" }, e.error));
		let a = [...(e.problems ?? []).map((e) => E(`test.problem.${e.code}`, e)), ...e.unknownEffects?.length ? [E("test.unknownEffects", { list: e.unknownEffects.slice(0, 10).map((e) => `${e.schema} › ${e.block} (${e.type})`).join(", ") })] : []];
		a.length && i.push(f("ul", { class: "ls-ts-warn" }, ...a.map((e) => f("li", {}, m("warning"), e))));
		for (let n of e.scenarios ?? []) i.push(this.#a(n, t));
		e.cases?.rows?.length && i.push(this.#o(e.cases, t)), e.coverage && i.push(this.#s(e.coverage)), this.el.replaceChildren(f("div", { class: "ls-ts-body" }, ...i));
	}
	#a(e, t) {
		let n = (e.steps ?? []).map((e) => f("tr", { class: `${e.forced ?? e.verdict}${e.manual ? " ls-rep-manual" : ""}` }, f("td", {}, _l(e.at)), f("td", {}, fl(e, E)), f("td", {}, `${e.index}. ${E(`test.do.${e.do}`)}`, e.tries > 1 ? f("span", { class: "ls-hint" }, ` ${E("rep.tries", { n: e.tries })}`) : null), f("td", {}, t(e.verdict, e.forced, e.actual)), f("td", {}, e.message ?? ""), f("td", { class: "ls-hint" }, e.expected == null ? e.got ?? "" : E("test.expectedGot", {
			expected: e.expected,
			got: e.got ?? "—"
		})))), r = (e.checks ?? []).map((e) => f("tr", { class: e.verdict }, f("td", {}, e.name), f("td", {}, E(`test.mode.${e.mode}`)), f("td", {}, e.expected ?? ""), f("td", {}, `${e.passes ?? 0}/${e.values ?? 0}`), f("td", {}, t(e.verdict)), f("td", {}, e.message ?? ""))), i = f("details", {
			class: `ls-ts-sec ls-ts-sc ${e.verdict}`,
			open: e.verdict !== "passed" || (this.report.scenarios ?? []).length === 1
		}, f("summary", {}, t(e.verdict), f("b", {}, e.name), f("span", { class: "ls-hint" }, E("test.scenarioTime", {
			simulated: _l(e.simulatedMs),
			real: _l(e.realMs)
		})), f("span", { class: "sp" }), e.id && this.testPath() ? f("button", {
			type: "button",
			class: "ls-rep-redo",
			disabled: !!this.#e.runner.program,
			onclick: (t) => {
				t.preventDefault(), t.stopPropagation(), this.redo(e.id);
			}
		}, m("play"), E("rep.redo")) : null), ...ml(e, E).map(([e, t]) => f("p", { class: e === "err" ? "ls-ts-err" : "ls-rep-warn" }, m(e === "err" ? "shield" : "warning"), t)), e.error && e.error !== e.safety?.message ? f("p", { class: "ls-ts-err" }, e.error) : null, e.message && e.message !== e.safety?.message ? f("p", { class: "ls-hint" }, e.message) : null, n.length ? f("table", { class: "ls-opt-table ls-ts-rtable" }, f("tr", {}, ...[
			"time",
			"phase",
			"step",
			"verdict",
			"message",
			"values"
		].map((e) => f("th", {}, E(`test.col.${e}`)))), ...n) : null, r.length ? f("h4", { class: "ls-opt-h" }, E("test.checks")) : null, r.length ? f("table", { class: "ls-opt-table ls-ts-rtable" }, f("tr", {}, ...[
			"check",
			"mode",
			"expected",
			"passes",
			"verdict",
			"message"
		].map((e) => f("th", {}, E(`test.col.${e}`)))), ...r) : null), a = Object.entries(e.series ?? {}).map(([e, t]) => ({
			name: e,
			data: t.map(([e, t]) => ({
				x: e / 1e3,
				y: gl(t)
			})).filter((e) => Number.isFinite(e.y))
		})).filter((e) => e.data.length);
		if (a.length) {
			let e = f("div", { class: "ls-ts-chart" });
			i.append(f("h4", { class: "ls-opt-h" }, E("test.values")), e), queueMicrotask(() => this.#n.push(l(e, {
				kind: "line",
				series: a.slice(0, hl),
				options: {
					xLabel: E("test.col.time"),
					height: 220,
					lang: T.lang
				}
			})));
		}
		let o = Object.entries(e.consoles ?? {}).filter(([, e]) => e.length);
		for (let [e, t] of o) i.append(f("h4", { class: "ls-opt-h" }, E("test.consoleNamed", { name: e })), f("pre", { class: "ls-ts-console" }, t.slice(-200).map((e) => `${_l(e.t).padStart(7)}  ${e.text}`).join("\n")));
		return i;
	}
	#o(e, t) {
		let n = e.outputs ?? [];
		return f("div", { class: "ls-ts-sec" }, f("h3", {}, E("test.cases")), f("table", { class: "ls-opt-table ls-ts-rtable" }, f("tr", {}, f("th", {}, "#"), f("th", {}, E("test.caseName")), f("th", {}, E("test.col.verdict")), ...n.map((e) => f("th", {}, e.label)), f("th", {}, E("test.col.message"))), ...e.rows.map((e) => f("tr", { class: e.verdict }, f("td", {}, String(e.index)), f("td", {}, e.name ?? ""), f("td", {}, t(e.verdict)), ...n.map((t) => f("td", {}, e.got?.[t.key] ?? "")), f("td", {}, (e.messages ?? []).join("; "))))));
	}
	#s(e) {
		let t = e.total ? Math.round(e.ran / e.total * 100) : 100;
		return f("div", { class: "ls-ts-sec" }, f("h3", {}, E("test.coverage")), f("div", { class: "ls-ts-bar" }, f("i", { style: `width:${t}%` })), f("p", {}, E("test.coverageText", {
			ran: e.ran,
			total: e.total,
			pct: t
		})), e.missing?.length ? f("div", { class: "ls-rep-missing" }, f("span", { class: "ls-hint" }, E("rep.coverageMissingTitle")), ...e.missing.slice(0, 80).map((e) => f("button", {
			type: "button",
			class: "ls-rep-block",
			title: E("rep.coverageHint"),
			onclick: () => this.#i(e)
		}, e.replace("/", " › "))), e.missing.length > 80 ? f("span", { class: "ls-hint" }, E("rep.more", { n: e.missing.length - 80 })) : null) : null);
	}
	#c(e, t) {
		let n = e.diff, r = (e) => e ? t(e.verdict, e.forced ?? null) : f("span", { class: "ls-hint" }, "—"), i = [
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
				what: `${E("test.cases")} › ${e.name}`
			}))
		].filter((e) => e.change !== "same"), a = (e) => e ? `${e.ran}/${e.total}` : "—";
		return f("div", { class: "ls-ts-sec ls-rep-cmp" }, f("div", { class: "ls-rep-cmp-head" }, m("compare"), f("b", {}, E("rep.compareTitle", { name: e.name })), f("span", { class: "sp" }), f("button", {
			type: "button",
			class: "ls-rep-redo",
			onclick: () => this.stopComparing()
		}, m("x"), E("rep.compareOff"))), f("p", { class: "ls-hint" }, n.changed ? E("rep.compareChanged", { n: n.changed }) : E("rep.compareSame"), " · ", E("rep.compareCoverage", {
			before: a(n.coverage.before),
			now: a(n.coverage.now)
		}), " · ", E("rep.compareDuration", {
			before: _l(n.duration.before),
			now: _l(n.duration.now)
		})), i.length ? f("table", { class: "ls-opt-table ls-ts-rtable" }, f("tr", {}, f("th", {}, E("rep.col.what")), f("th", {}, E("rep.col.before")), f("th", {}, E("rep.col.now")), f("th", {}, E("rep.col.change")), f("th", {}, E("test.col.values"))), ...i.map((e) => f("tr", { class: `ls-rep-${e.change}` }, f("td", {}, e.what), f("td", {}, r(e.before)), f("td", {}, r(e.now)), f("td", {}, f("span", { class: `ls-rep-chg ${e.change}` }, E(`rep.change.${e.change}`))), f("td", { class: "ls-hint" }, yl(e))))) : null);
	}
};
function yl(e) {
	let t = (e) => e ? [e.expected == null ? e.got ?? "" : E("test.expectedGot", {
		expected: e.expected,
		got: e.got ?? "—"
	})].join("") : "—", n = t(e.before), r = t(e.now);
	return n === r ? r : `${n} → ${r}`;
}
// app/market.js
var bl = [
	"base",
	"math",
	"signals",
	"ui",
	"charts",
	"data",
	"net",
	"lilos",
	"hardware",
	"other"
], xl = () => h.user?.role === "admin", K = (e) => e && typeof e == "object" ? e[T.lang] ?? e[String(T.lang).split("-")[0]] ?? e.en ?? "" : String(e ?? ""), Sl = (e) => e?.author?.name ?? e?.publisher?.name ?? "", Cl = class {
	win;
	#e;
	#t = null;
	#n = "";
	#r = "";
	#i = "";
	#a = "";
	#o = "all";
	#s = null;
	#c = 0;
	#l = f("div", {
		class: "ls-mk-list",
		role: "list"
	});
	#u = f("div", { class: "ls-mk-head" });
	#d = f("span", { class: "ls-mk-upd" });
	#f = f("div", {
		class: "ls-mk-note",
		"aria-live": "polite"
	});
	#p = f("div", {
		class: "ls-mk-page",
		hidden: !0
	});
	constructor(e) {
		this.#e = e, this.win = new a({
			title: E("mk.title"),
			icon: "download",
			width: 860,
			height: 600,
			minWidth: 560,
			minHeight: 360
		});
		let t = C({
			placeholder: E("mk.search"),
			label: E("mk.search"),
			onInput: (e) => {
				this.#i = String(e).trim().toLowerCase(), this.#g();
			}
		}), n = x({
			value: "",
			label: E("mk.category"),
			options: [{
				value: "",
				label: E("mk.allCategories")
			}, ...bl.map((e) => ({
				value: e,
				label: E(`mk.cat.${e}`)
			}))],
			onChange: (e) => {
				this.#a = e, this.#g();
			}
		}), r = x({
			value: "all",
			label: E("mk.show"),
			options: [
				{
					value: "all",
					label: E("mk.show.all")
				},
				{
					value: "installed",
					label: E("mk.show.installed")
				},
				{
					value: "updates",
					label: E("mk.show.updates")
				}
			],
			onChange: (e) => {
				this.#o = e, this.#g();
			}
		});
		this.#u.append(t, n, r, o({
			label: E("mk.check"),
			icon: m("sync"),
			onClick: () => this.load({ fresh: !0 })
		}), this.#d, xl() ? o({
			label: E("mk.sources"),
			icon: m("gear"),
			onClick: () => this.#D()
		}) : null), this.win.body.append(f("div", { class: "ls-mk" }, this.#u, this.#f, this.#l, this.#p)), this.win.body.addEventListener("keydown", (e) => {
			this.#s && !e.defaultPrevented && (e.key === "Escape" || e.altKey && e.key === "ArrowLeft") && (e.preventDefault(), e.stopPropagation(), this.close());
		}), this.load({ fresh: !0 });
	}
	async load({ fresh: e = !1 } = {}) {
		this.#r = this.#r || E("mk.reading"), this.#g();
		try {
			this.#t = await w.market.list({ fresh: e }), this.#n = "";
		} catch (e) {
			this.#n = e.status === 404 ? E("mk.oldEngine") : e.message;
		}
		this.#r = "", this.#g();
	}
	open(e) {
		this.#s || (this.#c = this.#l.scrollTop), this.#s = e, this.#g(), this.#p.scrollTop = 0, this.#p.querySelector(".ls-mk-back")?.focus();
	}
	close() {
		let e = this.#s;
		this.#s = null, this.#g(), this.#l.scrollTop = this.#c, this.#l.querySelector(`[data-module="${CSS.escape(e ?? "")}"]`)?.focus();
	}
	#m() {
		return (this.#t?.modules ?? []).filter((e) => e.updates.me || this.#t.admin && e.updates.all);
	}
	#h() {
		let e = this.#i;
		return (this.#t?.modules ?? []).filter((t) => {
			if (this.#a && t.category !== this.#a) return !1;
			let n = t.installed.me || t.installed.all;
			return this.#o === "installed" && !n || this.#o === "updates" && !(t.updates.me || this.#t.admin && t.updates.all) ? !1 : !e || [
				t.name,
				K(t.label),
				K(t.description),
				Sl(t),
				...t.types ?? []
			].some((t) => String(t ?? "").toLowerCase().includes(e));
		});
	}
	#g() {
		let e = [];
		this.#r && e.push(f("p", { class: "ls-mk-busy" }, this.#r)), this.#n && e.push(f("p", { class: "ls-mk-err" }, this.#n));
		for (let t of this.#t?.errors ?? []) e.push(f("p", { class: "ls-mk-err" }, E("mk.sourceError", {
			source: t.name,
			error: t.error
		})));
		this.#t?.checkedAt && !this.#s && e.push(f("p", { class: "ls-mk-hint" }, E("mk.checked", { when: T.date(this.#t.checkedAt, {
			dateStyle: "short",
			timeStyle: "short"
		}) }))), this.#f.replaceChildren(...e);
		let t = this.#m().length, n = o({
			label: t ? E("mk.updateAllN", { n: t }) : E("mk.updateAll"),
			primary: t > 0,
			onClick: () => this.#E()
		});
		n.disabled = !t || !!this.#r, n.title = t ? "" : E("mk.nothingToUpdate"), this.#d.replaceChildren(n);
		let r = this.#s && this.#t?.modules.find((e) => e.name === this.#s);
		this.#s && !r && this.#t && (this.#s = null), this.#u.hidden = !!r, this.#l.hidden = !!r, this.#p.hidden = !r;
		let i = r ? `${E("mk.title")} · ${K(r.label) || r.name}` : E("mk.title");
		if (this.win.title !== i && this.win.setTitle(i), r) {
			this.#p.replaceChildren(...this.#x(r));
			return;
		}
		if (this.#p.replaceChildren(), !this.#t) {
			this.#l.replaceChildren();
			return;
		}
		let a = this.#h();
		this.#l.replaceChildren(...a.length ? a.map((e) => this.#b(e)) : [f("p", { class: "ls-empty" }, E("mk.none"))]);
	}
	#_(e) {
		let t = this.#t.admin, n = (e, t) => f("span", { class: `ls-mk-tag ${e}` }, t);
		return [
			e.installed.me ? n("me", E("mk.forMe", { version: e.installed.me })) : null,
			e.installed.all ? n("all", E("mk.forAll", { version: e.installed.all })) : null,
			e.updates.me || t && e.updates.all ? n("up", E("mk.updateTag", { version: e.latest })) : null,
			e.status.me?.state === "failed" || e.status.all?.state === "failed" ? n("err", E("mk.failed")) : null,
			e.offered ? null : n("gone", E("mk.notOffered"))
		].filter(Boolean);
	}
	#v(e) {
		let t = e.installed.me || e.installed.all, n;
		if (!t) n = o({
			label: E("mk.install"),
			primary: !0,
			onClick: (t) => {
				t.stopPropagation(), this.#S(e);
			}
		}), n.disabled = !!this.#r || !e.offered, e.offered || (n.title = E("mk.notOffered"));
		else {
			let t = this.#y(e);
			n = o({
				label: E("mk.uninstall"),
				danger: !0,
				onClick: (t) => {
					t.stopPropagation(), this.#C(e);
				}
			}), n.disabled = !!this.#r || !t.length, t.length || (n.title = e.name === "core" && this.#t.admin ? E("mk.coreStays") : E("mk.onlyAdminRemoves"));
		}
		return n.classList.add("ls-mk-main"), n;
	}
	#y(e) {
		return [e.installed.me && "me", this.#t.admin && e.installed.all && e.name !== "core" && "all"].filter(Boolean);
	}
	#b(e) {
		let t = [e.blockCount ? E("mk.blocks", { n: e.blockCount }) : null, e.componentCount ? E("mk.components", { n: e.componentCount }) : null].filter(Boolean).join(" · "), n = Sl(e), r = (e.capabilities ?? []).map((e) => E(`mk.capShort.${e}`)), i = f("div", {
			class: "ls-mk-card",
			role: "listitem",
			tabindex: 0,
			"data-module": e.name,
			title: E("mk.openPage"),
			"aria-label": `${K(e.label) || e.name} ${e.latest ?? e.version}`,
			onclick: () => this.open(e.name),
			onkeydown: (t) => {
				(t.key === "Enter" || t.key === " ") && t.target === i && (t.preventDefault(), this.open(e.name));
			}
		}, s({
			glyph: e.icon?.glyph ?? "blocks",
			color: e.icon?.color ?? "#2da44e"
		}), f("div", { class: "ls-mk-body" }, f("div", { class: "ls-mk-title" }, f("b", {}, K(e.label) || e.name), f("span", { class: "ls-mk-ver" }, e.latest ?? e.version), ...this.#_(e)), e.description ? f("p", { class: "ls-mk-desc" }, K(e.description)) : null, f("small", {}, [
			e.name,
			t,
			n ? E("mk.by", { author: n }) : null,
			e.sourceName ? E("mk.from", { source: e.sourceName }) : null
		].filter(Boolean).join(" · ")), r.length ? f("small", { class: "ls-mk-caps" }, E("mk.capsLine", { caps: r.join(", ") })) : null), f("div", { class: "ls-mk-acts" }, this.#v(e)));
		return i;
	}
	#x(e) {
		let t = this.#t.admin, n = !!this.#r, r = K(e.label) || e.name, i = Sl(e), a = [this.#v(e)], c = (e, t, r = {}) => {
			let i = o({
				label: e,
				...r,
				onClick: t
			});
			i.disabled = n, a.push(i);
		};
		e.updates.me && c(E("mk.updateMe", { version: e.latest }), () => this.#T(e, () => w.market.update(e.name, "me")), { primary: !0 }), t && e.updates.all && c(E("mk.updateAllOne", { version: e.latest }), () => this.#T(e, () => w.market.update(e.name, "all")), { primary: !0 }), e.offered && e.installed.me && !e.installed.all && c(E(t ? "mk.alsoAll" : "mk.ask"), () => t ? this.#S(e, "all") : this.#w(e));
		let l = e.screenshots ?? [], u = e.latest ?? e.version, d = f("figure", { class: "ls-mk-shot" }), p = (t) => {
			let n = K(l[t]?.caption), i = f("img", {
				src: w.market.screenshotUrl(e.name, t, u),
				alt: n || E("mk.shotAlt", { module: r }),
				loading: "lazy"
			});
			i.addEventListener("error", () => d.replaceChildren(m()), { once: !0 }), d.replaceChildren(i, n ? f("figcaption", {}, n) : null), h.querySelectorAll("button").forEach((e, n) => e.setAttribute("aria-pressed", String(t === n)));
		}, m = () => f("div", { class: "ls-mk-noshot" }, s({
			glyph: e.icon?.glyph ?? "blocks",
			color: e.icon?.color ?? "#2da44e"
		}), f("small", {}, E("mk.noShot"))), h = f("div", { class: "ls-mk-thumbs" }, ...l.length > 1 ? l.map((t, n) => f("button", {
			type: "button",
			"aria-label": K(t.caption) || E("mk.shotN", { n: n + 1 }),
			onclick: () => p(n)
		}, f("img", {
			src: w.market.screenshotUrl(e.name, n, u),
			alt: "",
			loading: "lazy"
		}))) : []);
		l.length ? p(0) : d.replaceChildren(m());
		let g = [
			e.blockCount ? E("mk.blocks", { n: e.blockCount }) : null,
			e.componentCount ? E("mk.components", { n: e.componentCount }) : null,
			e.category ? E(`mk.cat.${e.category}`) : null
		].filter(Boolean).join(" · "), _ = (e, ...t) => f("div", { class: "ls-mk-fact" }, f("h4", {}, e), ...t), v = e.dependencies ?? [], y = e.credits ?? [], ee = [e.installed.me ? E("mk.forMe", { version: e.installed.me }) : null, e.installed.all ? E("mk.forAll", { version: e.installed.all }) : null].filter(Boolean), b = e.status.me?.error ?? e.status.all?.error, te = (e, t) => f("a", {
			href: e,
			target: "_blank",
			rel: "noopener noreferrer"
		}, t);
		return [f("div", { class: "ls-mk-pagebar" }, f("button", {
			type: "button",
			class: "ls-mk-back",
			onclick: () => this.close()
		}, "← ", E("mk.back"))), f("div", { class: "ls-mk-det" }, f("div", { class: "ls-mk-dettop" }, s({
			glyph: e.icon?.glyph ?? "blocks",
			color: e.icon?.color ?? "#2da44e"
		}, "ls-mk-bigicon"), f("div", { class: "ls-mk-dethead" }, f("h2", {}, r, " ", f("span", { class: "ls-mk-ver" }, u)), f("small", {}, [
			e.name,
			i ? E("mk.by", { author: i }) : null,
			e.sourceName ? E("mk.from", { source: e.sourceName }) : null
		].filter(Boolean).join(" · ")), f("div", { class: "ls-mk-title" }, ...this.#_(e))), f("div", { class: "ls-mk-detacts" }, ...a)), f("div", { class: "ls-mk-detmain" }, d, h, e.description ? f("p", { class: "ls-mk-detdesc" }, K(e.description)) : null, b ? f("p", { class: "ls-mk-err" }, b) : null), f("div", { class: "ls-mk-facts" }, _(E("mk.author"), i ? e.author?.url ? te(e.author.url, i) : i : E("mk.unknown"), e.publisher?.name && e.publisher.name !== i ? f("small", {}, ` · ${E("mk.publishedBy", { publisher: e.publisher.name })}`) : null), g ? _(E("mk.contains"), g) : null, _(E("mk.installedAs"), ee.length ? ee.join(" · ") : E("mk.notInstalled")), v.length ? _(E("mk.needs"), f("ul", {}, ...v.map((e) => {
			let t = this.#t.modules.find((t) => t.name === e.module), n = K(t?.label) || e.module;
			return f("li", {}, t ? f("button", {
				type: "button",
				class: "ls-mk-link",
				onclick: () => this.open(e.module)
			}, n) : n, e.version ? ` ${e.version}` : "", e.reason ? f("small", {}, ` — ${K(e.reason)}`) : null);
		}))) : null, _(E("mk.mayDoTitle"), (e.capabilities ?? []).length ? f("ul", {}, ...e.capabilities.map((e) => f("li", {}, E(`mk.cap.${e}`)))) : E("mk.mayNothing")), e.installed.me || e.installed.all ? _(E("mk.docs"), f("button", {
			type: "button",
			class: "ls-mk-link",
			onclick: () => this.#e.showDoc?.(`${e.name}/index`)
		}, E("mk.openDocs"))) : null, _(E("mk.credits"), y.length ? f("ul", {}, ...y.map((e) => f("li", {}, e.url ? te(e.url, e.name) : e.name, f("small", {}, ` ${[e.version, e.license].filter(Boolean).join(" · ")}`)))) : E("mk.noCredits"))))];
	}
	async #S(e, t = null) {
		let n = this.#t.admin, r = K(e.label) || e.name, i = null, a = null;
		try {
			t !== "all" && (i = await w.market.plan(e.name, "me")), n && (a = await w.market.plan(e.name, "all"));
		} catch (e) {
			await y(this.win, {
				icon: "error",
				title: E("mk.cannot", { module: r }),
				text: e.message
			});
			return;
		}
		let o = (i?.steps ?? []).filter((t) => t.name !== e.name), s = (a?.steps ?? []).filter((t) => t.name !== e.name), c = new Set(o.map((e) => e.name)), l = [...o, ...s.filter((e) => !c.has(e.name)).map((e) => ({
			...e,
			onlyAll: t !== "all"
		}))], u = e.capabilities ?? [], d = await y(this.win, {
			icon: "blocks",
			width: 520,
			title: E(t === "all" ? "mk.confirmAll" : "mk.installQ", { module: r }),
			text: E(t === "all" ? "mk.confirmAllText" : n ? "mk.whoText" : "mk.whoTextUser"),
			content: f("div", { class: "ls-mk-plan" }, l.length ? f("div", {}, f("b", {}, E("mk.withIt")), f("ul", {}, ...l.map((e) => f("li", {}, `${e.name} ${e.version}`, e.reason ? f("small", {}, ` — ${K(e.reason)}`) : null, e.onlyAll ? f("small", {}, ` (${E("mk.onlyForAll")})`) : null)))) : null, u.length ? f("div", {}, f("b", {}, E("mk.mayDo")), f("ul", {}, ...u.map((e) => f("li", {}, E(`mk.cap.${e}`))))) : null),
			buttons: t === "all" ? ["cancel", {
				value: "all",
				label: E("mk.install"),
				primary: !0
			}] : [
				"cancel",
				{
					value: "me",
					label: E("mk.forMeBtn"),
					primary: !n
				},
				{
					value: "all",
					label: E("mk.forAllBtn"),
					primary: n
				}
			]
		});
		d === "me" ? await this.#T(e, () => w.market.install(e.name, "me")) : d === "all" && n ? await this.#T(e, () => w.market.install(e.name, "all")) : d === "all" && await this.#w(e);
	}
	async #C(e) {
		let t = this.#y(e);
		if (!t.length) return;
		let n = K(e.label) || e.name, r = t.length > 1, i = await y(this.win, {
			icon: "warning",
			title: r ? E("mk.uninstallQ", { module: n }) : t[0] === "all" ? E("mk.removeAllQ", { module: n }) : E("mk.removeMeQ", { module: n }),
			text: E("mk.removeText"),
			buttons: r ? [
				"cancel",
				{
					value: "me",
					label: E("mk.forMeBtn"),
					danger: !0
				},
				{
					value: "all",
					label: E("mk.forAllBtn"),
					danger: !0
				}
			] : ["cancel", {
				value: t[0],
				label: E("mk.uninstall"),
				danger: !0
			}]
		});
		t.includes(i) && await this.#T(e, () => w.market.remove(e.name, i));
	}
	async #w(e) {
		try {
			let { asked: t } = await w.market.request(e.name, T.lang);
			await y(this.win, {
				icon: "info",
				title: E("mk.asked"),
				text: E("mk.askedText", { n: t })
			});
		} catch (e) {
			await y(this.win, {
				icon: "error",
				title: E("mk.askFailed"),
				text: e.message
			});
		}
	}
	async #T(e, t) {
		this.#r = E("mk.working", { module: K(e.label) || e.name }), this.#g();
		let n = [];
		try {
			n = ((await t())?.done ?? []).filter((e) => e.error).map((e) => `${e.name}: ${e.error}`);
		} catch (e) {
			n = [e.message];
		}
		this.#r = "", await this.#e.loadCatalog?.(), await this.load(), n.length && await y(this.win, {
			icon: "error",
			title: E("mk.failedTitle"),
			text: n.join("\n")
		});
	}
	async #E() {
		let e = this.#m();
		if (!e.length) return;
		this.#r = E("mk.updating", { n: e.length }), this.#g();
		let t = [];
		for (let n of e) for (let e of [n.updates.me && "me", this.#t.admin && n.updates.all && "all"].filter(Boolean)) try {
			let r = await w.market.update(n.name, e);
			t.push(...(r?.done ?? []).filter((e) => e.error).map((e) => `${e.name}: ${e.error}`));
		} catch (e) {
			t.push(`${n.name}: ${e.message}`);
		}
		this.#r = "", await this.#e.loadCatalog?.(), await this.load(), await y(this.win, t.length ? {
			icon: "error",
			title: E("mk.failedTitle"),
			text: t.join("\n")
		} : {
			icon: "info",
			title: E("mk.updated"),
			text: E("mk.updatedText")
		});
	}
	async #D() {
		let e = () => (this.#t?.sources ?? []).map((e) => f("div", { class: "ls-mk-src" }, f("div", {}, f("b", {}, e.name), f("small", {}, `${e.url} · ${e.path}`)), o({
			label: e.enabled ? E("mk.srcOff") : E("mk.srcOn"),
			onClick: () => this.#O(() => w.market.changeSource(e.id, { enabled: !e.enabled }), t)
		}), o({
			label: E("mk.srcRemove"),
			danger: !0,
			confirm: E("mk.srcRemoveConfirm"),
			onClick: () => this.#O(() => w.market.removeSource(e.id), t)
		}))), t = f("div", { class: "ls-mk-srcs" });
		t.refresh = () => t.replaceChildren(...e()), t.refresh();
		let n = await y(this.win, {
			icon: "gear",
			width: 600,
			title: E("mk.sources"),
			text: E("mk.sourcesText"),
			content: t,
			fields: [
				{
					name: "name",
					label: E("mk.srcName"),
					value: "",
					maxLength: 60
				},
				{
					name: "url",
					label: E("mk.srcUrl"),
					value: "",
					placeholder: "https://github.com/…"
				},
				{
					name: "path",
					label: E("mk.srcPath"),
					value: "logicstudio-modules",
					maxLength: 120
				}
			],
			buttons: [{
				value: "close",
				label: E("mk.close")
			}, {
				value: "add",
				label: E("mk.srcAdd"),
				primary: !0
			}]
		});
		if (n?.button === "add" && String(n.values.url ?? "").trim()) {
			this.#r = E("mk.reading"), this.#g();
			try {
				await w.market.addSource({
					name: n.values.name,
					url: n.values.url,
					path: n.values.path
				});
			} catch (e) {
				await y(this.win, {
					icon: "error",
					title: E("mk.srcFailed"),
					text: e.message
				});
			}
			this.#r = "", await this.load({ fresh: !0 });
		}
	}
	async #O(e, t) {
		try {
			await e();
		} catch (e) {
			await y(this.win, {
				icon: "error",
				title: E("mk.srcFailed"),
				text: e.message
			});
		}
		await this.load({ fresh: !0 }), t.refresh();
	}
};
function wl(e, t = null) {
	return e.market ? e.market.load({ fresh: !0 }) : (e.market = new Cl(e), e.market.win.on("destroy", () => {
		e.market = null;
	})), typeof t == "string" && t && e.market.open(t), e.openWindow(e.market.win, "market"), e.market;
}
function Tl(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of Object.values(e?.schemas ?? {})) for (let e of n?.blocks ?? []) e?.type && t.add(e.type);
	let n = (e) => {
		e?.type && t.add(e.type), (e?.children ?? []).forEach(n);
	};
	for (let t of Object.values(e?.windows ?? {})) n(t?.root);
	return t;
}
async function El(e, t) {
	let n;
	try {
		let e = await w.catalog(), r = /* @__PURE__ */ new Set();
		for (let t of e?.packages ?? []) for (let e of [...t.blocks ?? [], ...t.components ?? []]) r.add(e.type);
		n = [...Tl(t)].filter((e) => e.includes(".") && !r.has(e));
	} catch {
		return !1;
	}
	if (!n.length) return !1;
	let r;
	try {
		r = await w.market.list();
	} catch {
		return !1;
	}
	let i = (r?.modules ?? []).filter((e) => e.offered), a = /* @__PURE__ */ new Map(), o = [];
	for (let e of n) {
		let t = e.split(".")[0], n = i.filter((e) => (e.types ?? []).includes(t));
		n.length || o.push(e);
		for (let e of n) a.set(e.name, e);
	}
	let s = [...a.values()], c = r.admin, l = await y(e, {
		icon: "blocks",
		width: 520,
		title: E("mk.missingTitle"),
		text: s.length ? E("mk.missingText", { n: n.length }) : E("mk.missingNone", { n: n.length }),
		content: f("div", { class: "ls-mk-plan" }, s.length ? f("ul", {}, ...s.map((e) => f("li", {}, `${K(e.label) || e.name} ${e.latest ?? e.version ?? ""}`, e.installed.me || e.installed.all ? f("small", {}, ` — ${E("mk.missingOld")}`) : null))) : null, o.length ? f("div", {}, f("b", {}, E("mk.missingUnknown")), f("ul", {}, ...o.slice(0, 12).map((e) => f("li", {}, e)), o.length > 12 ? f("li", {}, "…") : null)) : null),
		buttons: s.length ? [
			"cancel",
			{
				value: "me",
				label: E("mk.installMe"),
				primary: !c
			},
			...c ? [{
				value: "all",
				label: E("mk.installAll"),
				primary: !0
			}] : []
		] : ["ok"]
	});
	if (l !== "me" && l !== "all") return !1;
	let u = [];
	for (let e of s) try {
		let t = e.installed[l === "all" ? "all" : "me"] ? await w.market.update(e.name, l) : await w.market.install(e.name, l);
		u.push(...(t?.done ?? []).filter((e) => e.error).map((e) => `${e.name}: ${e.error}`));
	} catch (t) {
		u.push(`${e.name}: ${t.message}`);
	}
	return u.length && await y(e, {
		icon: "error",
		title: E("mk.failedTitle"),
		text: u.join("\n")
	}), u.length < s.length;
}
function Dl() {
	w.market.updates({ lang: T.lang }).catch(() => {});
}
// app/lib/host.js
var Ol = (e, t = "warning") => ee.send({
	text: e,
	level: t
}).catch(() => {}), kl = new class {
	#e = null;
	#t = /* @__PURE__ */ new Map();
	#n = null;
	#r = /* @__PURE__ */ new Set();
	use(e) {
		typeof e == "function" && (this.#e = e);
	}
	#i(e, t, n = {}) {
		if (!this.#e) throw Error(E("host.gone"));
		return this.#e(e, t, n);
	}
	async #a(e) {
		let t = this.#t.get(e);
		if (t) return t;
		this.#n ??= (await w.status().catch(() => ({}))).limits ?? null;
		let n = await w.windows(e);
		if (n.status !== "running" && n.status !== "starting") throw Error(E("host.notRunning", { name: n.name }));
		let r = w.live(e);
		t = {
			info: n,
			live: r,
			consoles: new bs(r),
			windows: /* @__PURE__ */ new Map(),
			consoleWins: /* @__PURE__ */ new Map(),
			ui: await w.ui(e).catch(() => ({}))
		}, this.#t.set(e, t);
		let i = n.consoles?.outside ?? "onInput";
		return t.consoles.on("ask", ({ console: t }) => {
			i === "onInput" || i === "all" ? this.openConsole(e, t) : i === "main" && this.openConsole(e, null);
		}), t.consoles.on("done", ({ console: e }) => {
			i === "onInput" && n.consoles?.closeAfterAnswer !== !1 && t.consoleWins.get(e)?.emit("close");
		}), r.on("status", ({ status: t }) => {
			(t === "stopped" || t === "failed") && this.#o(e);
		}), r.on("gone", () => this.#o(e)), t;
	}
	#o(e) {
		let t = this.#t.get(e);
		if (t) {
			this.#t.delete(e), this.#r.delete(e);
			for (let e of [...t.windows.values(), ...t.consoleWins.values()]) e.emit("close");
			t.consoles.destroy(), t.live.close();
		}
	}
	#s(e) {
		let t = this.#t.get(e);
		if (t && !t.windows.size && this.#r.has(e)) {
			this.#r.delete(e);
			for (let e of t.consoleWins.values()) e.emit("close");
			w.stop(e).then(() => w.forget(e)).catch(() => {});
		} else !t || t.windows.size || t.consoleWins.size || (this.#t.delete(e), t.consoles.destroy(), t.live.close());
	}
	isOpen(e) {
		return this.#t.has(e);
	}
	async openMain(e) {
		try {
			let t = await this.#a(e);
			if (!t.info.main) {
				Ol(E("host.noWindows", { name: t.info.name }));
				return;
			}
			await this.openWindow(e, t.info.main);
		} catch (e) {
			Ol(e.message || E("host.gone"));
		}
	}
	async openWindow(e, t) {
		let n = await this.#a(e), r = n.info.windows[t];
		if (!r) return;
		let i = `logic:${e}:${t}`, o = n.windows.get(t);
		if (o) {
			this.#i(o, i), o.emit("launch");
			return;
		}
		let s = !n.windows.size, c = r.size ?? {
			w: 480,
			h: 360
		}, l = new a({
			title: r.title || t,
			subtitle: n.info.name,
			icon: "blocks",
			width: c.w,
			height: c.h + 30,
			minWidth: Math.min(320, c.w),
			minHeight: Math.min(200, c.h + 30),
			resizable: c.resizable !== !1,
			modal: r.modal === !0,
			onTop: r.onTop === !0
		}), u = n.info.texts?.[_.code] ?? n.info.texts?.[_.code?.split("-")[0]] ?? {}, d = new _s({
			window: r,
			components: await w.allComponents(),
			lang: _.code,
			texts: u,
			host: this.#l(e, l),
			mode: "live"
		});
		d.attach(n.live, t), n.info.options?.keepValues !== !1 && d.restore(n.ui), d.on("action", ({ action: t }) => {
			t.kind === "open" && t.window && this.openWindow(e, t.window), t.kind === "close" && l.emit("close");
		}), l.body.append(f("div", { class: "logic-win" }, d.el)), l.on("destroy", () => {
			d.destroy(), (l.logicUrls ?? []).forEach((e) => URL.revokeObjectURL(e)), n.windows.delete(t), this.#s(e);
		}), n.windows.set(t, l), this.#i(l, i, {
			group: `program:${e}`,
			maximized: r.state === "maximized"
		});
		let p = n.info.consoles?.outside;
		if (s && p === "all") for (let t of n.consoles.list()) this.openConsole(e, t.id);
		s && p === "main" && n.info.consoles?.mainOpens !== "onInput" && this.openConsole(e, null);
	}
	async openConsole(e, t = null) {
		let n;
		try {
			n = await this.#a(e);
		} catch (e) {
			Ol(e.message || E("host.gone"));
			return;
		}
		let r = t ?? "*", i = `logic:${e}:console:${r}`, o = n.consoleWins.get(r);
		if (o) {
			this.#i(o, i);
			return;
		}
		let s = t ? n.consoles.get(t) : null, c = new a({
			title: t ? E("host.consoleTitle", { name: s?.name ?? t }) : E("host.consoleAll"),
			subtitle: n.info.name,
			icon: "terminal",
			width: 560,
			height: 320
		}), l = new Ss(n.consoles, { console: t });
		c.body.append(l.el), c.on("destroy", () => {
			l.destroy(), n.consoleWins.delete(r), this.#s(e);
		}), n.consoleWins.set(r, c), this.#i(c, i), setTimeout(() => l.focus(), 50);
	}
	async runApp(e) {
		let t = null;
		try {
			let n = d.get(e), r = JSON.parse(await d.read(e));
			if (r?.format !== "lilos-lsapp/1") throw Error(E("host.badApp"));
			let i = (e, t) => {
				let n = e;
				for (let e of String(t).split("/").filter(Boolean)) if (n = d.children(n).find((t) => t.name === e)?.id, !n) throw Error(E("host.badApp"));
				return n;
			};
			t = JSON.parse(await d.read(i(n.parent, r.manifest ?? "lilos.json")));
			let a = i(n.parent, r.project), o = JSON.parse(await d.read(a)), s = async (e) => Object.fromEntries(await Promise.all(Object.entries(e ?? {}).map(async ([e, t]) => [e, JSON.parse(await d.read(i(d.get(a).parent, t)))]))), c = {
				project: o,
				schemas: await s(o.schemas),
				windows: await s(o.windows)
			};
			if (await El(null, c).catch(() => !1), !await this.#c(t, c, d.path(e))) return null;
			let l = await w.start({
				kind: "app",
				name: t.name ?? o.name,
				documents: c,
				source: { path: d.path(a) },
				lang: _.code
			});
			return this.#r.add(l.id), await this.openMain(l.id), l;
		} catch (n) {
			return Ol(E("host.appFailed", {
				name: t?.name ?? d.get(e)?.name ?? "",
				error: n.message
			}), "error"), null;
		}
	}
	async #c(e, t, n) {
		let r = new Set(Object.values(t.schemas).flatMap((e) => (e.blocks ?? []).map((e) => String(e.type)))), i = [];
		if (([...r].some((e) => /^lilos\.(file|folder|exists)/.test(e)) || r.has("db.sqlite")) && i.push("capFiles"), [...r].some((e) => /^(net|mongo|redis|influx|es)\.|^db\.(postgres|mysql|mssql|oracle|clickhouse)$/.test(e)) && i.push("capNet"), r.has("lilos.notify") && i.push("capNotify"), r.has("lilos.event") && i.push("capEvents"), [...r].some((e) => e.startsWith("hw.")) && i.push("capHardware"), !i.length) return !0;
		let s = new TextEncoder().encode(JSON.stringify([n, t])), c = [...new Uint8Array(await crypto.subtle.digest("SHA-256", s))].map((e) => e.toString(16).padStart(2, "0")).join(""), l = S.get("logicstudio.consents", []) ?? [];
		if (l.includes(c)) return !0;
		let u = await new Promise((t) => {
			let r = new a({
				title: E("host.consentTitle", { name: e.name ?? "" }),
				icon: "shield",
				width: 440,
				height: 340,
				resizable: !1
			}), s = !1, l = (e) => {
				s = !0, t(e), r.emit("close");
			};
			r.body.append(f("div", { class: "logic-consent" }, f("p", {}, E("host.consentText")), f("ul", {}, ...i.map((e) => f("li", {}, E(`host.${e}`)))), f("p", { class: "hint" }, E("host.consentFrom", { path: n })), f("div", { class: "acts" }, o({
				label: E("host.cancel"),
				onClick: () => l(!1)
			}), o({
				label: E("host.run"),
				primary: !0,
				onClick: () => l(!0)
			})))), r.on("destroy", () => {
				s || t(!1);
			}), this.#i(r, `logic:consent:${c.slice(0, 12)}`);
		});
		return u && S.set("logicstudio.consents", [c, ...l.filter((e) => e !== c)].slice(0, 200)), u;
	}
	#l(e, t) {
		let n = this.#t.get(e), r = () => {
			let e = n?.info.source?.path, t = e ? d.resolve(e) : null;
			return t ? t.parent : null;
		};
		return {
			chartPoints: this.#n?.chartPoints,
			openWindow: (t) => this.openWindow(e, t),
			closeWindow: () => t.emit("close"),
			consoleView: (e) => new Ss(n.consoles, { console: e }).el,
			resourceUrl: async (e) => {
				let n = r();
				for (let t of String(e).split("/").filter(Boolean)) n = n ? d.children(n).find((e) => e.name === t)?.id : null;
				if (!n || d.get(n)?.type !== "file") return null;
				let i = URL.createObjectURL(await d.readBlob(n));
				return (t.logicUrls ??= []).push(i), i;
			},
			pickFile: async ({ kind: e = "file", exts: t = null } = {}) => {
				let n = await pe((e, t) => this.#i(e, t), {
					kind: e,
					exts: t
				});
				return n ? d.path(n.id ?? n) : null;
			}
		};
	}
}(), Al = {
	save: "logicstudio.save",
	test: "logicstudio.test",
	docs: "logicstudio.docs",
	palette: "logicstudio.palette",
	runTest: "logicstudio.runTest"
}, q = ["schema"], jl = ["window"], Ml = ["schema", "window"], Nl = ["map"], Pl = ["schema", "map"], Fl = ["test"], Il = ["report"], Ll = ["script"], Rl = [
	{
		id: "newProject",
		label: "bar.newProject",
		tab: "file",
		panel: "bar.new",
		icon: "folderPlus"
	},
	{
		id: "newSchema",
		label: "explorer.new.schemas",
		tab: "file",
		panel: "bar.new",
		icon: "blocks",
		also: ["home"]
	},
	{
		id: "newWindow",
		label: "explorer.new.windows",
		tab: "file",
		panel: "bar.new",
		icon: "window",
		also: ["home"]
	},
	{
		id: "newTest",
		label: "explorer.new.tests",
		tab: "file",
		panel: "bar.new",
		icon: "check",
		also: ["run"]
	},
	{
		id: "openProject",
		label: "bar.openProject",
		tab: "file",
		panel: "bar.open",
		icon: "folderOpen"
	},
	{
		id: "recent",
		label: "bar.recent",
		tab: "file",
		panel: "bar.open",
		icon: "clock"
	},
	{
		id: "save",
		label: "bar.saveAll",
		tab: "file",
		panel: "bar.save",
		icon: "save",
		cmd: Al.save
	},
	{
		id: "templateSave",
		label: "tpl.saveAs",
		tab: "file",
		panel: "tpl.group",
		icon: "template"
	},
	{
		id: "templateProject",
		label: "tpl.saveProject",
		tab: "file",
		panel: "tpl.group",
		icon: "template"
	},
	{
		id: "templateManager",
		label: "tpl.manager",
		tab: "file",
		panel: "tpl.group",
		icon: "folderOpen"
	},
	{
		id: "options",
		label: "tb.options",
		tab: "file",
		panel: "bar.project",
		icon: "gear"
	},
	{
		id: "createApp",
		label: "tb.createApp",
		tab: "file",
		panel: "bar.project",
		icon: "archive"
	},
	{
		id: "settings",
		label: "home.settings",
		tab: "file",
		panel: "app.name",
		icon: "slider"
	},
	{
		id: "market",
		label: "mk.title",
		tab: "file",
		panel: "app.name",
		icon: "download"
	},
	{
		id: "closeTab",
		label: "bar.closeTab",
		tab: "file",
		panel: "bar.tab",
		icon: "x"
	},
	{
		id: "undo",
		label: "tb.undo",
		tab: "home",
		panel: "bar.undo",
		icon: "undo",
		fixed: ["Ctrl+Z"]
	},
	{
		id: "redo",
		label: "tb.redo",
		tab: "home",
		panel: "bar.undo",
		icon: "redo",
		fixed: ["Ctrl+Y", "Ctrl+Shift+Z"]
	},
	{
		id: "paste",
		label: "clip.paste",
		tab: "home",
		panel: "clip.group",
		icon: "paste",
		kinds: Ml,
		fixed: ["Ctrl+V"]
	},
	{
		id: "cut",
		label: "clip.cut",
		tab: "home",
		panel: "clip.group",
		icon: "cut",
		kinds: Ml,
		fixed: ["Ctrl+X"],
		also: ["component"]
	},
	{
		id: "copy",
		label: "clip.copy",
		tab: "home",
		panel: "clip.group",
		icon: "copy",
		kinds: Ml,
		fixed: ["Ctrl+C"],
		also: ["component"]
	},
	{
		id: "selectAll",
		label: "menu.selectAll",
		tab: "home",
		panel: "bar.selection",
		icon: "lasso",
		kinds: q,
		fixed: ["Ctrl+A"]
	},
	{
		id: "duplicate",
		label: "menu.duplicate",
		tab: "home",
		panel: "bar.selection",
		icon: "copy",
		kinds: q,
		fixed: ["Ctrl+D"],
		also: ["block", "group"]
	},
	{
		id: "remove",
		label: "bar.remove",
		tab: "home",
		panel: "bar.selection",
		icon: "trash",
		kinds: Ml,
		fixed: ["Delete", "Backspace"],
		also: [
			"block",
			"group",
			"link",
			"component"
		]
	},
	{
		id: "templateSelection",
		label: "tpl.saveSelectionShort",
		tab: "home",
		panel: "bar.selection",
		icon: "template",
		kinds: q
	},
	{
		id: "addBlock",
		label: "bar.addBlock",
		tab: "home",
		panel: "bar.blocks",
		icon: "plus",
		kinds: q
	},
	{
		id: "label",
		label: "menu.label",
		tab: "home",
		panel: "bar.blocks",
		icon: "pencil",
		kinds: q,
		also: ["block"]
	},
	{
		id: "mirror",
		label: "menu.mirror",
		tab: "home",
		panel: "bar.blocks",
		icon: "mirror",
		kinds: q,
		also: ["block"]
	},
	{
		id: "align",
		label: "tb.align",
		tab: "home",
		panel: "bar.arrange",
		icon: "cols",
		kinds: q,
		also: ["block"]
	},
	{
		id: "group",
		label: "group.make",
		tab: "home",
		panel: "bar.arrange",
		icon: "group",
		kinds: q,
		fixed: ["Ctrl+G"],
		also: ["block"]
	},
	{
		id: "ungroup",
		label: "group.ungroup",
		tab: "home",
		panel: "bar.arrange",
		icon: "group",
		kinds: q,
		fixed: ["Ctrl+Shift+G"],
		also: ["group"]
	},
	{
		id: "addComponent",
		label: "bar.addComponent",
		tab: "home",
		panel: "bar.components",
		icon: "plus",
		kinds: jl
	},
	{
		id: "design",
		label: "window.design",
		tab: "home",
		panel: "bar.mode",
		icon: "pencil",
		kinds: jl
	},
	{
		id: "preview",
		label: "window.preview",
		tab: "home",
		panel: "bar.mode",
		icon: "eye",
		kinds: jl
	},
	{
		id: "testLastReport",
		label: "test.lastReport",
		tab: "home",
		panel: "test.group",
		icon: "chart",
		kinds: Fl
	},
	{
		id: "templateTest",
		label: "keys.templateTest",
		tab: "home",
		panel: "tpl.pack",
		icon: "template",
		kinds: Fl
	},
	{
		id: "openTest",
		label: "test.openTest",
		tab: "home",
		panel: "test.group",
		icon: "open",
		kinds: Il
	},
	{
		id: "runAgain",
		label: "test.runAgain",
		tab: "home",
		panel: "test.group",
		icon: "play",
		kinds: Il
	},
	{
		id: "compare",
		label: "rep.compare",
		tab: "home",
		panel: "rep.group",
		icon: "compare",
		kinds: Il
	},
	{
		id: "compareOff",
		label: "rep.compareOff",
		tab: "home",
		panel: "rep.group",
		icon: "x",
		kinds: Il
	},
	{
		id: "exportHtml",
		label: "rep.exportHtml",
		tab: "home",
		panel: "rep.group",
		icon: "file",
		kinds: Il
	},
	{
		id: "exportCsv",
		label: "rep.exportCsv",
		tab: "home",
		panel: "rep.group",
		icon: "download",
		kinds: Il
	},
	{
		id: "scriptAddInput",
		label: "script.addInput",
		tab: "home",
		panel: "script.group",
		icon: "portIn",
		kinds: Ll
	},
	{
		id: "scriptAddOutput",
		label: "script.addOutput",
		tab: "home",
		panel: "script.group",
		icon: "portOut",
		kinds: Ll
	},
	{
		id: "scriptAddParam",
		label: "script.addParam",
		tab: "home",
		panel: "script.group",
		icon: "slider",
		kinds: Ll
	},
	{
		id: "customSaveAs",
		label: "custom.saveAs",
		tab: "home",
		panel: "custom.group",
		icon: "save",
		kinds: Ll
	},
	{
		id: "scriptLangDocs",
		label: "script.langDocs",
		tab: "home",
		panel: "script.lang",
		icon: "help",
		kinds: Ll
	},
	{
		id: "scriptBack",
		label: "script.backTo",
		tab: "home",
		panel: "script.back",
		icon: "blocks",
		kinds: Ll
	},
	{
		id: "run",
		label: "tb.test",
		tab: "run",
		panel: "bar.test",
		icon: "play",
		cmd: Al.test
	},
	{
		id: "args",
		label: "tb.args",
		tab: "run",
		panel: "bar.test",
		icon: "terminal"
	},
	{
		id: "runTest",
		label: "test.run",
		tab: "run",
		panel: "test.group",
		icon: "check",
		cmd: Al.runTest,
		also: ["home"]
	},
	{
		id: "testLastRun",
		label: "test.lastRun",
		tab: "run",
		panel: "test.group",
		icon: "list",
		also: ["home"]
	},
	{
		id: "activate",
		label: "tb.activate",
		tab: "run",
		panel: "bar.service",
		icon: "power"
	},
	{
		id: "fit",
		label: "tb.fit",
		tab: "view",
		panel: "bar.zoom",
		icon: "fit",
		kinds: Pl
	},
	{
		id: "zoomIn",
		label: "tb.zoomIn",
		tab: "view",
		panel: "bar.zoom",
		icon: "plus",
		kinds: q
	},
	{
		id: "zoomOut",
		label: "tb.zoomOut",
		tab: "view",
		panel: "bar.zoom",
		icon: "minus",
		kinds: q
	},
	{
		id: "zoomReset",
		label: "tb.zoomReset",
		tab: "view",
		panel: "bar.zoom",
		icon: "search",
		kinds: q
	},
	{
		id: "portValues",
		label: "bar.portValues",
		tab: "view",
		panel: "bar.links",
		icon: "portIn",
		kinds: q
	},
	{
		id: "linkValues",
		label: "bar.linkValues",
		tab: "view",
		panel: "bar.links",
		icon: "tag",
		kinds: q
	},
	{
		id: "linkArrows",
		label: "bar.linkArrows",
		tab: "view",
		panel: "bar.links",
		icon: "arrowRight",
		kinds: q
	},
	{
		id: "linkFlow",
		label: "bar.linkFlow",
		tab: "view",
		panel: "bar.links",
		icon: "wave",
		kinds: q
	},
	{
		id: "leftPanel",
		label: "bar.leftPanel",
		tab: "view",
		panel: "bar.panels",
		icon: "sidebar"
	},
	{
		id: "rightPanel",
		label: "bar.rightPanel",
		tab: "view",
		panel: "bar.panels",
		icon: "sidebar"
	},
	{
		id: "consoles",
		label: "bar.consoles",
		tab: "view",
		panel: "bar.panels",
		icon: "terminal"
	},
	{
		id: "palette",
		label: "left.blocks",
		tab: "view",
		panel: "bar.panels",
		icon: "blocks",
		cmd: Al.palette
	},
	{
		id: "panelTabs",
		label: "dock.tabs",
		tab: "view",
		panel: "bar.panels",
		icon: "tabs"
	},
	{
		id: "map",
		label: "tb.map",
		tab: "view",
		panel: "bar.goTo",
		icon: "grid"
	},
	{
		id: "home",
		label: "tb.home",
		tab: "view",
		panel: "bar.goTo",
		icon: "home"
	},
	{
		id: "docs",
		label: "tb.docs",
		tab: "help",
		panel: "bar.help",
		icon: "help",
		cmd: Al.docs
	},
	{
		id: "guideTab",
		label: "keys.guideTab",
		tab: "help",
		panel: "bar.help",
		icon: "info"
	},
	{
		id: "guideIde",
		label: "bar.guideIde",
		tab: "help",
		panel: "bar.help",
		icon: "info"
	},
	{
		id: "shortcutsDoc",
		label: "bar.shortcuts",
		tab: "help",
		panel: "bar.help",
		icon: "keyboard"
	},
	{
		id: "editText",
		label: "menu.editText",
		tab: "block",
		panel: "bar.ctx.block",
		icon: "pencil",
		kinds: q
	},
	{
		id: "openWindow",
		label: "menu.openWindow",
		tab: "block",
		panel: "bar.ctx.block",
		icon: "window",
		kinds: q
	},
	{
		id: "blockDocs",
		label: "bar.blockDocs",
		tab: "block",
		panel: "bar.ctx.block",
		icon: "help",
		kinds: q
	},
	{
		id: "addToGroup",
		label: "group.addTo",
		tab: "block",
		panel: "bar.group",
		icon: "group",
		kinds: q
	},
	{
		id: "takeOut",
		label: "group.takeOut",
		tab: "block",
		panel: "bar.group",
		icon: "arrowLeft",
		kinds: q
	},
	{
		id: "groupCollapsed",
		label: "bar.groupCollapsed",
		tab: "group",
		panel: "bar.group",
		icon: "minus",
		kinds: q
	},
	{
		id: "groupRename",
		label: "group.rename",
		tab: "group",
		panel: "bar.group",
		icon: "pencil",
		kinds: q
	},
	{
		id: "groupThread",
		label: "group.threadToggle",
		tab: "group",
		panel: "bar.group",
		icon: "chip",
		kinds: q
	},
	{
		id: "groupDocs",
		label: "bar.groupDocs",
		tab: "group",
		panel: "bar.group",
		icon: "help",
		kinds: q
	},
	{
		id: "linkDocs",
		label: "bar.linkDocs",
		tab: "link",
		panel: "bar.ctx.link",
		icon: "help",
		kinds: q
	},
	{
		id: "openObject",
		label: "menu.openObject",
		tab: "component",
		panel: "bar.ctx.component",
		icon: "blocks",
		kinds: jl
	},
	{
		id: "templateComponent",
		label: "keys.templateComponent",
		tab: "component",
		panel: "bar.ctx.component",
		icon: "template",
		kinds: jl
	},
	{
		id: "componentDocs",
		label: "bar.componentDocs",
		tab: "component",
		panel: "bar.ctx.component",
		icon: "help",
		kinds: jl
	},
	{
		id: "openElement",
		label: "explorer.open",
		tab: "element",
		panel: "bar.ctx.element",
		icon: "open",
		kinds: Nl
	},
	{
		id: "makeMain",
		label: "explorer.makeMain",
		tab: "element",
		panel: "bar.ctx.element",
		icon: "star",
		kinds: Nl
	},
	{
		id: "templateElement",
		label: "keys.templateElement",
		tab: "element",
		panel: "bar.ctx.element",
		icon: "template",
		kinds: Nl
	},
	{
		id: "elementDocs",
		label: "menu.docs",
		tab: "element",
		panel: "bar.ctx.element",
		icon: "help",
		kinds: Nl
	}
], zl = new Map(Rl.map((e) => [e.id, e])), Bl = (e) => zl.get(e), Vl = (e) => `logicstudio.fixed.${e}`, Hl = (e) => zl.get(e)?.cmd ?? `logicstudio.bar.${e}`;
function J(e) {
	let t = zl.get(e);
	if (!t) throw Error(`Logic Studio: button not in barKeys.js: ${e}`);
	let n = () => E(`tip.${e}`);
	return t.cmd ? {
		id: e,
		tip: n
	} : {
		id: e,
		keys: Hl(e),
		tip: n
	};
}
// app/keysUi.js
var Ul = {
	file: "bar.file",
	home: "bar.home",
	run: "bar.run",
	view: "bar.view",
	help: "bar.help",
	block: "bar.ctx.block",
	group: "bar.group",
	link: "bar.ctx.link",
	component: "bar.ctx.component",
	element: "bar.ctx.element"
}, Wl = (e) => E(Ul[e]), Gl = (e) => E(e.label).replace(/…$/, "");
function Kl(e) {
	let t = [e.tab, ...e.also ?? []].map(Wl).join(", ");
	return e.kinds ? `${t} · ${e.kinds.map((e) => E(`keys.kind.${e}`)).join(", ")}` : t;
}
function ql(e) {
	let t = [];
	return e.fixed && t.push(f("span", {
		class: "ls-keys-fixed",
		title: E("keys.fixedHint")
	}, ae(Vl(e.id)))), t.push(ae(Hl(e.id))), f("div", { class: "ls-keys-ctl" }, t);
}
var Jl = (e) => oe.get(Hl(e.id)).length > 0;
function Yl(t, n) {
	let r = Rl.filter((e) => t.keysFilter !== "set" || Jl(e) || e.fixed), i = [];
	for (let e of r) {
		let t = `${Wl(e.tab)} · ${E(e.panel)}`, n = i.find((e) => e.title === t);
		n || i.push(n = {
			title: t,
			rows: []
		});
		let r = [...e.fixed ?? [], ...oe.get(Hl(e.id))].map((e) => oe.format(e)).join(" ");
		n.rows.push({
			label: Gl(e),
			description: Kl(e),
			keywords: r,
			control: () => ql(e)
		});
	}
	let a = new Set(Rl.map((e) => Hl(e.id))), s = oe.list().some((e) => a.has(e.id) && e.custom);
	return [{
		title: E("keys.title"),
		rows: [
			{
				label: E("keys.how"),
				description: E("keys.howHint")
			},
			{
				label: E("keys.filter"),
				control: () => e.segmented({
					value: t.keysFilter ?? "all",
					label: E("keys.filter"),
					options: [{
						value: "all",
						label: E("keys.filterAll")
					}, {
						value: "set",
						label: E("keys.filterSet")
					}],
					onChange: (e) => {
						t.keysFilter = e, n();
					}
				})
			},
			...s ? [{
				label: E("keys.resetAll"),
				description: E("keys.resetAllHint"),
				control: () => o({
					label: E("keys.resetAllButton"),
					confirm: E("keys.resetAllConfirm"),
					onClick: () => {
						for (let e of a) oe.reset(e);
						n();
					}
				})
			}] : []
		]
	}, ...i];
}
function Xl(e, t) {
	let n = t?.id == null ? null : Bl(String(t.id));
	return n ? [{
		label: E("keys.assign"),
		icon: "keyboard",
		action: () => Zl(e, n.id)
	}, {
		label: E("keys.all"),
		action: () => du(e, "keys")
	}] : [];
}
function Zl(e, t) {
	let n = Bl(t);
	if (!n) return null;
	let r = new a({
		title: E("keys.dialogTitle", { name: Gl(n) }),
		subtitle: E("app.name"),
		icon: "keyboard",
		width: 440,
		height: 230,
		minWidth: 360,
		minHeight: 200,
		modal: !0
	}), i = ae(Hl(n.id));
	return r.body.append(f("div", { class: "ls-keys-dlg" }, f("div", { class: "ls-keys-dlg-head" }, m(n.icon), f("b", {}, Gl(n)), f("small", {}, Kl(n))), n.fixed ? f("p", { class: "ls-keys-dlg-fixed" }, E("keys.fixedOf", { keys: n.fixed.map((e) => oe.format(e)).join(", ") })) : null, i, f("div", { class: "ls-keys-dlg-foot" }, o({
		label: E("keys.all"),
		onClick: () => {
			r.emit("close"), du(e, "keys");
		}
	}), o({
		label: E("keys.close"),
		onClick: () => r.emit("close")
	})))), e.openWindow(r, `logicstudio-key:${n.id}`), queueMicrotask(() => i.querySelector(".ctl-key-add")?.click()), r;
}
// app/settings.js
var Y = {
	status: null,
	programs: null,
	catalog: null,
	error: "",
	loading: !1
}, Ql = () => h.user?.role === "admin", $l = () => w;
function eu() {
	Object.assign(Y, {
		status: null,
		programs: null,
		catalog: null,
		error: ""
	});
}
function tu(e) {
	Y.loading || (Y.loading = !0, Promise.all([
		$l().status(),
		$l().programs(),
		$l().catalog({ fresh: !0 })
	]).then(([e, t, n]) => {
		Object.assign(Y, {
			status: e,
			programs: t,
			catalog: n,
			error: ""
		});
	}, (e) => {
		Y.error = e.message;
	}).finally(() => {
		Y.loading = !1, e();
	}));
}
var nu = (e) => (!Y.status && !Y.error && tu(e), !!Y.status), ru = () => [{ rows: [{
	label: Y.error ? E("settings.noEngine") : E("settings.loading"),
	description: Y.error || void 0
}] }];
function iu(e, t, n = `${e} / ${t}`) {
	return f("span", { class: "ls-set-bar" }, f("b", {}, n), f("i", {}, f("i", { style: `width:${t ? Math.min(100, e / t * 100) : 0}%` })));
}
function au(e, t) {
	return e.length ? f("table", { class: "ls-set-table" }, f("tr", {}, f("th", {}, E("settings.program")), f("th", {}, E("settings.kind")), f("th", {}, E("settings.state")), f("th", {}, E("settings.since")), f("th", {})), ...e.map((e) => f("tr", {}, f("td", {}, f("b", {}, e.name), e.source?.path ? f("small", {}, e.source.path) : null, e.error ? f("small", { class: "err" }, e.error) : null), f("td", {}, E(`settings.kind.${e.kind}`)), f("td", {}, E(`settings.state.${e.status}`)), f("td", {}, e.started ? T.date(e.started, {
		dateStyle: "short",
		timeStyle: "short"
	}) : "—"), f("td", {}, e.status === "running" || e.status === "starting" ? o({
		label: E("settings.stop"),
		danger: !0,
		confirm: E("settings.stopConfirm"),
		onClick: () => $l().stop(e.id).then(() => {
			eu(), t();
		})
	}) : o({
		label: E("settings.forget"),
		onClick: () => $l().forget(e.id).then(() => {
			eu(), t();
		})
	}))))) : f("p", { class: "ls-set-empty" }, E("settings.noPrograms"));
}
function ou(e) {
	if (!nu(e)) return ru();
	let t = Y.status, n = t.quota;
	return [
		{
			title: E("settings.mine.usage"),
			rows: [
				{
					label: E("settings.active"),
					description: E("settings.activeHint"),
					control: iu(t.active, n.maxActive)
				},
				{
					label: E("settings.tests"),
					description: E("settings.testsHint", { min: t.limits.testMinutes }),
					control: iu(t.tests, n.maxTests)
				},
				{
					label: E("settings.net"),
					control: iu(t.net, n.netPerMinute)
				},
				{
					label: E("settings.log"),
					control: iu(t.log, n.logMb * 1024 * 1024, `${Math.round(t.log / 1024)} KB / ${n.logMb} MB`)
				},
				{
					label: E("settings.cpuMem"),
					control: E("settings.cpuMemValue", {
						cpu: n.cpuPercent,
						mem: n.memoryMb
					})
				}
			]
		},
		{
			title: E("settings.mine.programs"),
			content: () => au(Y.programs ?? [], e)
		},
		...Ql() ? [{
			title: E("settings.admin.title"),
			rows: [{
				label: E("settings.admin.where"),
				description: E("settings.admin.whereHint"),
				control: () => o({
					label: E("settings.admin.open"),
					onClick: () => de("settings", { tab: "logicstudio" })
				})
			}]
		}] : []
	];
}
function su(e, t) {
	if (!nu(t)) return ru();
	let n = T.lang, r = (e) => e && typeof e == "object" ? e[n] ?? e.en : String(e ?? "");
	return [{
		title: E("settings.packages.title"),
		rows: (Y.catalog?.packages ?? []).map((e) => ({
			label: `${r(e.label)} · ${e.name} ${e.version}`,
			description: E("settings.packages.counts", {
				blocks: e.blocks.length,
				components: e.components.length
			})
		}))
	}, { rows: [{
		label: E("settings.packages.more"),
		description: E("settings.packages.moreHint"),
		control: () => o({
			label: E("mk.title"),
			onClick: () => e.openMarket()
		})
	}] }];
}
function cu(t, n) {
	let r = H.get(), i = (e) => {
		H.set(e), t.applyPrefs(), n();
	}, a = t.dock.isDetached("palette");
	return [{
		title: E("settings.palette.where"),
		rows: [{
			label: E("settings.palette.show"),
			description: E(a ? "settings.palette.windowHint" : "settings.palette.panelHint"),
			control: () => e.segmented({
				value: a ? "window" : "panel",
				label: E("settings.palette.show"),
				options: [{
					value: "panel",
					label: E("settings.palette.panel")
				}, {
					value: "window",
					label: E("settings.palette.window")
				}],
				onChange: (e) => {
					e === "window" ? t.dock.detach("palette") : t.dock.redock("palette"), n();
				}
			})
		}]
	}, {
		title: E("settings.palette.windowTitle"),
		rows: [
			{
				label: E("settings.palette.iconSize"),
				control: () => e.segmented({
					value: r.iconSize,
					label: E("settings.palette.iconSize"),
					options: [
						"s",
						"m",
						"l"
					].map((e) => ({
						value: e,
						label: E(`settings.palette.size.${e}`),
						disabled: !1
					})),
					onChange: (e) => i({ iconSize: e })
				})
			},
			{
				label: E("settings.palette.names"),
				description: E("settings.palette.namesHint"),
				control: () => e.toggle({
					value: r.names,
					disabled: !1,
					label: E("settings.palette.names"),
					onChange: (e) => i({ names: e })
				})
			},
			{
				label: E("settings.palette.onTop"),
				description: E("settings.palette.onTopHint"),
				control: () => e.toggle({
					value: r.onTop,
					disabled: !1,
					label: E("settings.palette.onTop"),
					onChange: (e) => i({ onTop: e })
				})
			},
			{
				label: E("settings.palette.autoOpen"),
				description: E("settings.palette.autoOpenHint"),
				control: () => e.toggle({
					value: r.autoOpen,
					disabled: !1,
					label: E("settings.palette.autoOpen"),
					onChange: (e) => i({ autoOpen: e })
				})
			},
			...a ? [{
				label: E("settings.palette.openNow"),
				control: () => o({
					label: E("settings.palette.openButton"),
					onClick: () => t.dock.open("palette")
				})
			}] : []
		]
	}];
}
function lu(t, n) {
	let r = H.get();
	return [{
		title: E("settings.panels.title"),
		rows: [{
			label: E("settings.panels.auto"),
			description: E("settings.panels.autoHint"),
			control: () => e.toggle({
				value: r.autoPanels,
				label: E("settings.panels.auto"),
				onChange: (e) => {
					H.set({ autoPanels: e }), n();
				}
			})
		}]
	}, {
		title: E("settings.panels.layout"),
		rows: [{
			label: E("dock.reset"),
			description: E("settings.panels.resetHint"),
			control: () => o({
				label: E("settings.panels.resetButton"),
				onClick: () => {
					t.dock.reset(), n();
				}
			})
		}]
	}];
}
function uu(t, n) {
	let r = H.get(), i = (e) => {
		t.setLinkPrefs(e), n();
	}, a = (t, n, a) => ({
		label: E(n),
		description: E(a),
		control: () => e.toggle({
			value: r[t],
			label: E(n),
			onChange: (e) => i({ [t]: e })
		})
	}), s = {
		...it,
		...r.typeColors
	}, c = Object.keys(r.typeColors).length > 0;
	return [
		{
			title: E("settings.schemas.values"),
			rows: [
				a("portValues", "settings.schemas.portValues", "settings.schemas.portValuesHint"),
				a("linkValues", "settings.schemas.linkValues", "settings.schemas.linkValuesHint"),
				...!r.portValues && !r.linkValues ? [{
					label: E("settings.schemas.hidden"),
					description: E("settings.schemas.hiddenHint")
				}] : []
			]
		},
		{
			title: E("settings.schemas.links"),
			rows: [a("linkArrows", "settings.schemas.arrows", "settings.schemas.arrowsHint"), a("linkFlow", "settings.schemas.flow", "settings.schemas.flowHint")]
		},
		{
			title: E("settings.schemas.colors"),
			rows: [...Object.keys(it).map((t) => ({
				label: E(`settings.schemas.type.${t}`),
				control: () => e.textField({
					type: "color",
					value: s[t],
					label: E(`settings.schemas.type.${t}`),
					className: "ls-set-color",
					onChange: (e) => {
						let n = { ...r.typeColors };
						String(e).toLowerCase() === it[t] ? delete n[t] : n[t] = String(e).toLowerCase(), i({ typeColors: n });
					}
				})
			})), ...c ? [{
				label: E("settings.schemas.reset"),
				description: E("settings.schemas.resetHint"),
				control: () => o({
					label: E("settings.schemas.resetButton"),
					onClick: () => i({ typeColors: {} })
				})
			}] : []]
		}
	];
}
function du(t, n) {
	let i = t.settingsWindow;
	if (!i) {
		eu();
		let n = () => i.view.render();
		i = new r({
			title: E("settings.title"),
			icon: "slider",
			width: 900,
			height: 580,
			tabs: [
				{
					id: "mine",
					icon: "user",
					get label() {
						return E("settings.mine.label");
					},
					get description() {
						return E("settings.mine.description");
					},
					sections: () => ou(n)
				},
				{
					id: "packages",
					icon: "blocks",
					get label() {
						return E("settings.packages.label");
					},
					get description() {
						return E("settings.packages.description");
					},
					sections: () => su(t, n)
				},
				{
					id: "palette",
					icon: "grid",
					get label() {
						return E("settings.palette.label");
					},
					get description() {
						return E("settings.palette.description");
					},
					sections: () => cu(t, n)
				},
				{
					id: "panels",
					icon: "sidebar",
					get label() {
						return E("settings.panels.label");
					},
					get description() {
						return E("settings.panels.description");
					},
					sections: () => lu(t, n)
				},
				{
					id: "schemas",
					icon: "link",
					get label() {
						return E("settings.schemas.label");
					},
					get description() {
						return E("settings.schemas.description");
					},
					sections: () => uu(t, n)
				},
				{
					id: "keys",
					icon: "keyboard",
					get label() {
						return E("keys.label");
					},
					get description() {
						return E("keys.description");
					},
					sections: () => Yl(Y, n)
				}
			]
		}), i.view.on("select", () => {
			eu(), i.view.render();
		});
		let a = e.locale?.on("change", () => {
			i.view.render(), i.setTitle(E("settings.title"), i.view.tab?.label ?? "");
		});
		i.on("destroy", () => {
			a?.(), t.settingsWindow === i && (t.settingsWindow = null);
		}), t.settingsWindow = i;
	}
	return n && i.view.tab?.id !== n && i.view.select(n), t.openWindow(i, "settings"), i;
}
// app/home.js
var fu = class {
	el;
	#e;
	#t = f("div", { class: "ls-home-progs" });
	#n = f("div", { class: "ls-usage" });
	constructor(e) {
		this.#e = e, this.el = f("div", { class: "ls-editor ls-home" }), this.render();
	}
	show() {
		this.render(), this.refresh();
	}
	render() {
		let e = this.#e, t = $d.list().map((e) => d.get(e)).filter(Boolean);
		this.el.replaceChildren(f("div", { class: "ls-home-main" }, f("h2", {}, m("blocks"), E("app.name")), f("p", { class: "ls-hint" }, E("home.intro")), f("div", { class: "ls-home-acts" }, o({
			label: E("home.new"),
			icon: m("plus"),
			primary: !0,
			onClick: () => e.newProject()
		}), o({
			label: E("home.open"),
			icon: m("open"),
			onClick: () => e.openProjectPicker()
		})), f("h3", {}, E("home.recent")), t.length ? f("ul", { class: "ls-recent" }, ...t.map((t) => f("li", {}, f("button", {
			type: "button",
			onclick: () => e.open(t.id)
		}, m(t.name.endsWith(".lsch") ? "blocks" : "grid"), f("b", {}, t.name.replace(/\.(lsproj|lsch)$/i, "")), f("small", {}, d.path(t.parent)))))) : f("p", { class: "ls-empty" }, E("home.noRecent")), f("h3", {}, E("home.programs")), this.#t), f("div", { class: "ls-home-side" }, f("h3", {}, E("home.usage")), this.#n));
	}
	async refresh() {
		let e = [], t = null;
		try {
			[e, t] = await Promise.all([w.programs(), w.status()]);
		} catch {
			this.#t.replaceChildren(f("div", { class: "ls-notice" }, m("warning"), f("span", {}, E("home.noEngine")), o({
				label: E("home.appstore"),
				onClick: () => de("appstore")
			}))), this.#n.replaceChildren();
			return;
		}
		e.length ? this.#t.replaceChildren(f("table", { class: "ls-progs" }, f("tr", {}, f("th", {}, E("home.colName")), f("th", {}, E("home.colKind")), f("th", {}, E("home.colState")), f("th", {}, E("home.colSince")), f("th", {})), ...e.map((e) => f("tr", {}, f("td", {}, f("b", {}, e.name), e.source?.path ? f("small", {}, e.source.path) : null, e.error ? f("small", { class: "err" }, e.error) : null), f("td", {}, E(`kind.${e.kind}`)), f("td", {}, f("span", { class: `ls-st ${e.status}` }, E(`state.${e.status}`))), f("td", {}, e.started ? T.date(e.started, {
			dateStyle: "short",
			timeStyle: "short"
		}) : "—"), f("td", { class: "acts" }, e.status === "running" && e.windows?.length ? f("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => kl.openMain(e.id)
		}, E("home.openWindow")) : null, e.source?.path && d.resolve(e.source.path) ? f("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => this.#e.open(d.resolve(e.source.path).id)
		}, E("home.openProject")) : null, e.kind === "active" ? f("button", {
			type: "button",
			class: "ls-link-btn",
			title: E("home.restartHint"),
			onclick: () => w.restart(e.id).catch((e) => y(this.#e.win, {
				icon: "error",
				title: E("home.restartFailed"),
				text: e.message
			})).finally(() => this.refresh())
		}, E("home.restart")) : null, e.status === "running" || e.status === "starting" ? f("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => this.#r(e)
		}, E("home.stop")) : f("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => w.forget(e.id).then(() => this.refresh())
		}, E("home.forget"))))))) : this.#t.replaceChildren(f("p", { class: "ls-empty" }, E("home.noPrograms")));
		let n = t.quota, r = (e, t, n, r = `${t} / ${n}`) => f("div", { class: "ls-u" }, f("span", {}, e), f("b", {}, r), f("i", { class: "bar" }, f("i", { style: `width:${n ? Math.min(100, t / n * 100) : 0}%` })));
		this.#n.replaceChildren(r(E("usage.active"), t.active, n.maxActive), r(E("usage.tests"), t.tests, n.maxTests), r(E("usage.net"), t.net, n.netPerMinute), r(E("usage.log"), t.log, n.logMb * 1024 * 1024, `${Math.round(t.log / 1024)} KB / ${n.logMb} MB`), f("p", { class: "ls-hint" }, E("usage.cpuMem", {
			cpu: n.cpuPercent,
			mem: n.memoryMb
		})), o({
			label: E("home.settings"),
			icon: m("slider"),
			onClick: () => du(this.#e, "mine")
		}));
	}
	async #r(e) {
		(e.kind !== "active" || await y(this.#e.win, {
			icon: "power",
			title: E("home.stopQ", { name: e.name }),
			text: E("home.stopText"),
			buttons: ["cancel", {
				value: "ok",
				label: E("home.stop"),
				danger: !0
			}]
		}) === "ok") && (await w.stop(e.id).catch(() => {}), this.refresh());
	}
}, pu = /* @__PURE__ */ new Set(), mu = null, hu = () => [...pu].find((e) => e.win.active) ?? null;
function gu(e) {
	return pu.add(e), mu ??= _u(), () => {
		pu.delete(e), pu.size || (mu?.(), mu = null);
	};
}
function _u() {
	let e = () => E("app.name"), t = (t, n, r, i = () => !0, a = {}) => oe.register({
		id: Al[t],
		label: () => E(`cmd.${t}`),
		group: e,
		keys: n,
		when: () => {
			let e = hu();
			return !!e && i(e);
		},
		run: (e) => r(hu(), e),
		...a
	}), n = [
		t("save", ["Ctrl+S"], (e) => e.saveAll(), (e) => !!e.ws, { whenEditing: !0 }),
		t("test", ["F5"], (e) => e.runner.program ? e.runner.stop() : e.runner.test(), (e) => !!e.ws),
		t("runTest", ["Ctrl+F5"], (e) => e.runner.program ? e.runner.stop() : e.runner.runTest(), (e) => !!e.ws?.project),
		t("docs", ["F1"], (e) => e.showDoc(e.docOfSelection()), () => !0),
		t("palette", ["Ctrl+B"], (e) => e.togglePalette(), () => !0, { whenEditing: !0 })
	], r = () => hu()?.current?.bar ?? null;
	for (let t of Rl) {
		let i = () => E(t.label).replace(/…$/, "");
		t.fixed && n.push(oe.register({
			id: Vl(t.id),
			label: i,
			group: e,
			keys: t.fixed,
			fixed: !0,
			when: () => !1,
			run: () => {}
		})), t.cmd || n.push(oe.register({
			id: Hl(t.id),
			label: i,
			group: e,
			keys: [],
			optional: !0,
			when: () => !!r()?.can(t.id),
			run: () => r()?.run(t.id)
		}));
	}
	return () => n.forEach((e) => e());
}
// app/options.js
var vu = [
	"none",
	"file",
	"action",
	"call",
	"login"
], yu = [
	"#6b7280",
	"#0f9d9a",
	"#d9822b",
	"#2f81f7",
	"#8b5cf6",
	"#e5534b",
	"#2da44e",
	"#d9a514"
];
function bu(e, t = "general") {
	let n = e.ws?.project;
	if (!n) return;
	let r = e.optionsWindow;
	if (r && !r.closed) {
		r.show?.(t);
		return;
	}
	let i = new a({
		title: E("options.title"),
		subtitle: n.data.name,
		icon: "gear",
		width: 820,
		height: 560,
		minWidth: 560,
		minHeight: 380
	}), o = f("div", {
		class: "ls-opt-side",
		role: "tablist"
	}), s = f("div", { class: "ls-opt-main" });
	i.body.append(f("div", { class: "ls-opt" }, o, s));
	let c = t, l = () => {
		o.replaceChildren(...[
			"general",
			"windows",
			"consoles",
			"app"
		].map((e) => f("button", {
			type: "button",
			role: "tab",
			class: c === e ? "on" : "",
			"aria-selected": String(c === e),
			onclick: () => {
				c = e, l();
			}
		}, E(`options.${e}`)))), s.replaceChildren(...{
			general: Cu,
			windows: wu,
			consoles: Tu,
			app: Du
		}[c](e, n, l));
	}, u = () => l();
	return n.on("change", u), i.on("destroy", () => {
		n.off("change", u), e.optionsWindow = null;
	}), i.show = (e) => {
		c = e, l();
	}, e.optionsWindow = i, l(), e.openWindow(i, "options"), i;
}
var xu = (e, t, n = null) => f("label", { class: "ls-field" }, f("span", {}, e), t, n ? f("small", { class: "ls-hint" }, n) : null), Su = (e) => f("h4", { class: "ls-opt-h" }, e);
function Cu(e, t) {
	let n = t.data;
	return [
		Su(E("options.general")),
		xu(E("options.name"), C({
			value: n.name,
			maxLength: 80,
			onChange: (e) => e.trim() && t.setInfo({ name: e.trim() })
		})),
		xu(E("options.version"), C({
			value: n.version,
			maxLength: 20,
			onChange: (e) => /^\d+\.\d+\.\d+$/.test(e.trim()) && t.setInfo({ version: e.trim() })
		}), E("options.versionHint")),
		xu(E("options.description"), C({
			value: n.description ?? "",
			maxLength: 300,
			onChange: (e) => t.setInfo({ description: e })
		})),
		xu(E("ptype.label"), x({
			value: Ct(n),
			options: xt.map((e) => ({
				value: e,
				label: E(`ptype.${e}`)
			})),
			onChange: (e) => t.setApp({ runs: e })
		}), E(`ptype.${Ct(n)}.hint`))
	];
}
function wu(e, t) {
	let n = t.data, r = Object.keys(n.windows), i = [Su(E("options.windows")), f("p", { class: "ls-hint" }, E("options.windowsHint"))];
	if (!r.length) return [...i, f("p", { class: "ls-empty" }, E("options.noWindows"))];
	i.push(xu(E("options.main"), x({
		value: n.main,
		options: r,
		onChange: (e) => t.setMain(e)
	}), E("options.mainHint")));
	let a = r.map((e) => {
		let r = n.entrypoints[e] ?? null, i = e === n.main ? "main" : r?.kind ?? "none", a = e === n.main ? f("span", { class: "ls-hint" }, E("entry.main")) : f("span", { class: "ls-entry" }, x({
			value: i,
			options: vu.map((e) => ({
				value: e,
				label: E(`entry.${e}`)
			})),
			onChange: (n) => t.setEntrypoint(e, n === "none" ? null : {
				kind: n,
				...n === "file" && { ext: [] },
				label: r?.label ?? e
			})
		}), i === "file" ? C({
			value: (r.ext ?? []).join(", "),
			placeholder: E("entry.extPlaceholder"),
			onChange: (n) => t.setEntrypoint(e, {
				...r,
				ext: n.split(/[\s,;]+/).map((e) => e.replace(/^\./, "").toLowerCase()).filter((e) => /^[a-z0-9]{1,16}$/.test(e)).slice(0, 12)
			})
		}) : null, i === "none" ? null : C({
			value: r?.label ?? "",
			placeholder: E("entry.label"),
			maxLength: 60,
			onChange: (n) => t.setEntrypoint(e, {
				...r,
				label: n.trim() || e
			})
		}));
		return f("tr", {}, f("td", {}, m("window"), f("b", {}, e), e === n.main ? f("span", { class: "pill" }, "main") : null), f("td", {}, a));
	});
	return i.push(f("table", { class: "ls-opt-table" }, f("tr", {}, f("th", {}, E("options.window")), f("th", {}, E("options.opensFrom"))), ...a)), i.push(f("p", { class: "ls-hint" }, E("options.unlinkedHint"))), i;
}
function Tu(e, t) {
	let n = t.data.consoles, r = [Su(E("options.consoleList"))], i = n.list.map((n) => f("tr", {}, f("td", {}, n.id === "main" ? f("b", {}, n.name || E("console.main"), " ★") : C({
		value: n.name,
		maxLength: 60,
		onChange: (e) => e.trim() && t.updateConsole(n.id, { name: e.trim() })
	})), f("td", {}, f("span", { class: "ls-swatches" }, ...yu.map((e) => f("button", {
		type: "button",
		class: `sw${(n.color ?? "#6b7280") === e ? " on" : ""}`,
		style: `background:${e}`,
		title: e,
		"aria-label": e,
		onclick: () => t.updateConsole(n.id, { color: e })
	})))), f("td", {}, C({
		type: "number",
		value: n.keep ?? 1e3,
		min: 100,
		max: 2e3,
		step: 100,
		onChange: (e) => t.updateConsole(n.id, { keep: Math.max(100, Math.min(2e3, Number(e) || 1e3)) })
	})), f("td", {}, n.id === "main" ? f("span", { class: "ls-hint" }, E("options.mainConsole")) : f("button", {
		type: "button",
		class: "ls-link-btn danger",
		onclick: () => Eu(e, t, n)
	}, E("options.remove")))));
	r.push(f("table", { class: "ls-opt-table" }, f("tr", {}, f("th", {}, E("options.consoleName")), f("th", {}, E("options.color")), f("th", {}, E("options.keep")), f("th", {})), ...i));
	let a = o({
		label: E("console.add"),
		icon: m("plus"),
		onClick: () => t.addConsole(E("options.newConsole", { n: n.list.length }))
	});
	return a.disabled = n.list.length >= (e.limits?.maxConsoles ?? 10), r.push(f("div", { class: "ls-insp-acts" }, a, f("span", { class: "ls-hint" }, E("options.removeHint")))), r.push(Su(E("options.outside"))), r.push(te({
		value: n.outside,
		onChange: (e) => t.setConsoles({ outside: e }),
		options: [
			"all",
			"onInput",
			"hidden",
			"main"
		].map((e) => ({
			value: e,
			label: `${E(`outside.${e}`)} — ${E(`outside.${e}.hint`)}`
		}))
	})), r.push(Su(E("options.details"))), r.push(u({
		value: n.closeAfterAnswer !== !1,
		label: E("options.closeAfter"),
		disabled: n.outside !== "onInput",
		onChange: (e) => t.setConsoles({ closeAfterAnswer: e })
	})), r.push(u({
		value: n.notify !== !1,
		label: E("options.notify"),
		disabled: n.outside === "hidden",
		onChange: (e) => t.setConsoles({ notify: e })
	})), r.push(xu(E("options.copyToLog"), x({
		value: n.copyToLog ?? "warnings",
		options: [
			"none",
			"warnings",
			"all"
		].map((e) => ({
			value: e,
			label: E(`log.${e}`)
		})),
		onChange: (e) => t.setConsoles({ copyToLog: e })
	}))), r.push(xu(E("options.mainOpens"), x({
		value: n.mainOpens ?? "start",
		disabled: n.outside !== "main",
		options: ["start", "onInput"].map((e) => ({
			value: e,
			label: E(`mainOpens.${e}`)
		})),
		onChange: (e) => t.setConsoles({ mainOpens: e })
	}))), r.push(f("p", { class: "ls-hint" }, E("options.consoleQuota"))), r;
}
async function Eu(e, t, n) {
	await y(e.win, {
		icon: "warning",
		title: E("options.removeConsoleQ", { name: n.name }),
		text: E("options.removeHint"),
		buttons: ["cancel", {
			value: "ok",
			label: E("options.remove"),
			danger: !0
		}]
	}) === "ok" && t.removeConsole(n.id);
}
function Du(e, t) {
	let n = t.data.options;
	return [
		Su(E("options.app")),
		f("p", { class: "ls-hint" }, E("options.appHint")),
		u({
			value: n.keepValues !== !1,
			label: E("options.keepValues"),
			onChange: (e) => t.setOptions({ keepValues: e })
		}),
		f("p", { class: "ls-hint ind" }, E("options.keepValuesHint")),
		u({
			value: n.syncCopies !== !1,
			label: E("options.syncCopies"),
			onChange: (e) => t.setOptions({ syncCopies: e })
		}),
		f("p", { class: "ls-hint ind" }, E("options.syncCopiesHint")),
		f("p", { class: "ls-hint" }, E("options.commandsHint"))
	];
}
// app/createApp.js
var Ou = [
	"blocks",
	"window",
	"chart",
	"bolt",
	"bell",
	"calculator",
	"clock",
	"gauge",
	"lamp",
	"home",
	"globe",
	"terminal"
], ku = [
	["#2da44e", "green"],
	["#3b6ef5", "blue"],
	["#6e56cf", "violet"],
	["#0f7d74", "teal"],
	["#d9822b", "orange"],
	["#e5484d", "red"]
], Au = /^[a-z][a-z0-9-]{1,40}$/;
async function ju(e) {
	let t = e.ws;
	if (!t?.project) return;
	t.dirty && await e.saveAll();
	let n = t.project.data, r = Ct(n);
	if (r !== "open") {
		let i = await y(e.win, {
			icon: "info",
			title: E(`ptype.${r}.appTitle`, { name: n.name }),
			text: E(`ptype.${r}.appText`, { command: `lilos logic run "${d.tildePath(t.projectFile)}"` }),
			width: 480,
			buttons: [
				"cancel",
				{
					value: "app",
					label: E("ptype.appAnyway")
				},
				...r === "service" ? [{
					value: "activate",
					label: E("tb.activate"),
					icon: "power",
					primary: !0
				}] : []
			]
		});
		if (i === "activate") {
			await e.runner.activate();
			return;
		}
		if (i !== "app") return;
	}
	let i = {
		id: n.app?.id || Mu(n.name),
		glyph: n.app?.glyph || "blocks",
		color: n.app?.color || "#2da44e"
	}, a = f("span", { class: "ls-app-preview" });
	((e, t) => a.replaceChildren(s({
		glyph: e,
		color: t
	})))(i.glyph, i.color);
	let o = await y(e.win, {
		icon: "blocks",
		title: E("app.title", { name: n.name }),
		text: E("app.text"),
		width: 520,
		content: f("div", { class: "ls-app-head" }, a, f("small", { class: "ls-hint" }, E("app.where", { folder: `~/${E("app.folder")}/` }))),
		fields: [
			{
				name: "name",
				label: E("app.appName"),
				value: n.name,
				required: !0,
				maxLength: 60
			},
			{
				name: "id",
				label: E("app.id"),
				value: i.id,
				required: !0,
				pattern: Au,
				invalid: E("app.badId")
			},
			{
				name: "version",
				label: E("app.version"),
				value: n.version || "1.0.0",
				required: !0,
				pattern: /^\d+\.\d+\.\d+$/,
				invalid: E("options.versionHint")
			},
			{
				name: "description",
				label: E("app.description"),
				value: n.description ?? "",
				maxLength: 200
			},
			{
				name: "glyph",
				type: "select",
				label: E("app.icon"),
				value: i.glyph,
				options: Ou
			},
			{
				name: "color",
				type: "select",
				label: E("app.color"),
				value: i.color,
				options: ku.map(([e, t]) => ({
					value: e,
					label: E(`app.color.${t}`)
				}))
			}
		],
		buttons: [
			"cancel",
			{
				value: "create",
				label: E("app.create")
			},
			{
				value: "run",
				label: E("app.createRun"),
				primary: !0
			}
		]
	});
	if (!o || o.button === "cancel") return;
	let c = o.values;
	t.project.setApp({
		id: c.id,
		glyph: c.glyph,
		color: c.color
	}), t.project.setInfo({
		version: c.version,
		description: c.description
	}), await t.save(t.project);
	try {
		let t = await Lu(e, c);
		o.button === "run" ? await kl.runApp(t) : await y(e.win, {
			icon: "blocks",
			title: E("app.done", { name: c.name }),
			text: E("app.doneText", { path: d.path(d.get(t).parent) })
		});
	} catch (t) {
		await y(e.win, {
			icon: "error",
			title: E("app.failed"),
			text: t.message
		});
	}
}
var Mu = (e) => String(e).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/^(\d)/, "app-$1").slice(0, 40) || "app";
function Nu(e, t) {
	return d.children(e).find((e) => e.type === "folder" && e.name === t)?.id ?? d.create(e, {
		type: "folder",
		name: t
	}).id;
}
async function Pu(e, t, n) {
	let r = d.create(t, {
		type: "folder",
		name: n
	});
	for (let t of d.children(e)) t.type === "folder" ? await Pu(t.id, r.id, t.name) : t.type === "file" && await d.copy(t.id, r.id);
	return r.id;
}
function Fu() {
	return [{
		app: "logicstudio",
		version: ">=2.0.0",
		reason: "Runs the project of the app and opens its windows"
	}, {
		module: "logicstudio-engine",
		version: ">=2.0.0",
		reason: "Runs the project of the app"
	}];
}
function Iu(e, t) {
	let n = Tl(t);
	return (e.catalog?.packages ?? []).filter((e) => e.blocks.some((e) => n.has(e.type)) || e.components.some((e) => n.has(e.type))).map((e) => ({
		name: e.name,
		version: `>=${e.version}`
	}));
}
async function Lu(e, t) {
	let n = e.ws, r = await n.documents(), i = n.project.data, a = Nu(d.root, E("app.folder")), o = d.children(a).find((e) => e.type === "folder" && e.name === t.id);
	o && d.trash([o.id]);
	let s = d.create(a, {
		type: "folder",
		name: t.id
	}).id, c = d.create(s, {
		type: "folder",
		name: "project"
	}).id, l = d.get(n.projectFile).name;
	for (let e of n.groups) e.folder && e.key !== "tests" && await Pu(e.folder, c, d.get(e.folder).name);
	await d.copy(n.projectFile, c, { name: l });
	let u = { main: { kind: "window" } }, f = [];
	for (let [e, t] of Object.entries(i.entrypoints ?? {})) e !== i.main && t?.kind && t.kind !== "none" && (u[`w${Object.keys(u).length}`] = {
		kind: "window",
		label: t.label || e,
		logicWindow: e,
		logicKind: t.kind
	}, t.kind === "file" && f.push(...t.ext ?? []));
	let p = {
		id: t.id,
		version: t.version,
		kind: "local",
		name: t.name,
		description: t.description || t.name,
		category: "other",
		icon: {
			glyph: t.glyph,
			color: t.color
		},
		publisher: {
			id: "local",
			name: h.user?.name ?? "lilOS"
		},
		sdk: "2",
		lilos: ">=1.69.0",
		entrypoints: u,
		dependencies: Fu(),
		permissions: [],
		...f.length && { contributes: { fileTypes: [...new Set(f)] } },
		logicstudio: {
			project: `project/${l}`,
			runs: "open",
			modules: Iu(e, r)
		}
	}, m = async (e, t) => {
		let n = d.create(s, {
			type: "file",
			name: e
		});
		return await d.write(n.id, t), n.id;
	};
	return await m("lilos.json", `${JSON.stringify(p, null, 2)}\n`), await m("index.js", zu), await m("locales.json", `${JSON.stringify(Ru(i, t), null, 2)}\n`), m(`${t.id}.lsapp`, `${JSON.stringify({
		format: "lilos-lsapp/1",
		manifest: "lilos.json",
		project: `project/${l}`
	}, null, 2)}\n`);
}
function Ru(e, t) {
	let n = { en: { strings: {
		"@name": t.name,
		"@description": t.description || t.name
	} } };
	for (let [t, r] of Object.entries(e.texts ?? {})) n[t] ??= { strings: {} }, Object.assign(n[t].strings, r);
	return n;
}
var zu = "/**\n * An app made with Logic Studio IDE from a project (folder project/). Logic Studio runs it: open\n * its .lsapp file (next to this one), and Logic Studio runs the project in its engine and opens its\n * windows. Made by «Crea app»: change the project in Logic Studio and make the app again.\n */\nexport default function main() {\n  throw new Error('Open the .lsapp file of this app with Logic Studio');\n}\n";
// app/ribbon.js
function Bu(e, t) {
	let r = new n({
		id: `logicstudio.${t.kind}`,
		quick: [
			"save",
			"undo",
			"redo",
			"run"
		],
		scope: e.win.el,
		itemMenu: (t) => Xl(e, t),
		tabs: Wu(e, t)
	});
	return r.select("home"), r.running = !!e.runner.program, r;
}
function Vu(e, t) {
	t.bar.running = !!e.runner.program, t.bar.setTabs(Wu(e, t));
}
function Hu(e, t) {
	let n = t?.bar;
	if (!n) return;
	let r = !!e.runner.program;
	n.running !== r && (n.running = r, n.setTabs(Wu(e, t)));
	for (let [e, r] of Object.entries(rd(t))) n.context(e, r);
	n.refresh();
}
var Uu = (e) => String(e ?? "").replaceAll("&", "&&");
function Wu(e, t) {
	let n = () => e.currentDoc, r = {
		schema: Xu,
		window: Zu,
		map: Qu,
		test: ed,
		report: td,
		script: $u
	}[t.kind](e, t);
	return [
		{
			id: "file",
			label: E("bar.file"),
			groups: Gu(e)
		},
		{
			id: "home",
			label: E("bar.home"),
			groups: [{
				label: E("bar.undo"),
				icon: "undo",
				items: [{
					...J("undo"),
					label: E("tb.undo"),
					icon: "undo",
					tone: "blue",
					shortcut: "Ctrl+Z",
					enabled: () => !!n()?.history.canUndo,
					action: () => n()?.history.undo()
				}, {
					...J("redo"),
					label: E("tb.redo"),
					icon: "redo",
					tone: "blue",
					shortcut: "Ctrl+Y",
					enabled: () => !!n()?.history.canRedo,
					action: () => n()?.history.redo()
				}]
			}, ...r]
		},
		{
			id: "run",
			label: E("bar.run"),
			groups: qu(e, t)
		},
		{
			id: "view",
			label: E("bar.view"),
			groups: Ju(e, t)
		},
		{
			id: "help",
			label: E("bar.help"),
			groups: Yu(e, t)
		},
		...nd(e, t)
	];
}
function Gu(e) {
	let t = () => !!e.ws?.project, n = () => e.recentFiles().map((t) => ({
		label: Uu(d.get(t)?.name ?? t),
		action: () => e.open(t)
	}));
	return [
		{
			label: E("bar.new"),
			icon: "plus",
			items: [
				{
					...J("newProject"),
					label: E("bar.newProject"),
					icon: "folderPlus",
					tone: "green",
					size: "large",
					action: () => e.newProject()
				},
				{
					...J("newSchema"),
					label: E("explorer.new.schemas"),
					icon: "blocks",
					tone: "teal",
					enabled: t,
					action: () => e.explorer.create("schemas")
				},
				{
					...J("newWindow"),
					label: E("explorer.new.windows"),
					icon: "window",
					tone: "blue",
					enabled: t,
					action: () => e.explorer.create("windows")
				},
				{
					...J("newTest"),
					label: E("explorer.new.tests"),
					icon: "check",
					tone: "green",
					enabled: t,
					action: () => Na(e)
				}
			]
		},
		{
			label: E("bar.open"),
			icon: "open",
			items: [{
				...J("openProject"),
				label: E("bar.openProject"),
				icon: "folderOpen",
				tone: "orange",
				size: "large",
				action: () => e.openProjectPicker()
			}, {
				...J("recent"),
				label: E("bar.recent"),
				icon: "clock",
				tone: "orange",
				size: "large",
				enabled: () => n().length > 0,
				items: n
			}]
		},
		{
			label: E("bar.save"),
			icon: "save",
			items: [{
				...J("save"),
				label: E("bar.saveAll"),
				icon: "save",
				tone: "blue",
				size: "large",
				command: Al.save,
				enabled: () => !!e.ws?.dirty
			}]
		},
		{
			label: E("tpl.group"),
			icon: "template",
			items: [
				{
					...J("templateSave"),
					label: E("tpl.saveAs"),
					icon: "template",
					tone: "purple",
					size: "large",
					enabled: () => ["schema", "window"].includes(e.current?.kind) || e.current?.kind === "map" && t(),
					action: () => Ku(e)
				},
				{
					...J("templateProject"),
					label: E("tpl.saveProject"),
					icon: "template",
					enabled: t,
					action: () => Ra(e, { kind: "project" })
				},
				{
					...J("templateManager"),
					label: E("tpl.manager"),
					icon: "folderOpen",
					action: () => Wa(e)
				}
			]
		},
		{
			label: E("bar.project"),
			icon: "grid",
			items: [{
				...J("options"),
				label: E("tb.options"),
				icon: "gear",
				enabled: t,
				action: () => bu(e)
			}, {
				...J("createApp"),
				label: E("tb.createApp"),
				icon: "archive",
				tone: "purple",
				enabled: t,
				action: () => ju(e)
			}]
		},
		{
			label: E("app.name"),
			icon: "slider",
			items: [{
				...J("settings"),
				label: E("home.settings"),
				icon: "slider",
				size: "large",
				action: () => du(e)
			}, {
				...J("market"),
				label: E("mk.title"),
				icon: "download",
				tone: "green",
				size: "large",
				action: () => e.openMarket()
			}]
		},
		{
			label: E("bar.tab"),
			icon: "tabs",
			items: [{
				...J("closeTab"),
				label: E("bar.closeTab"),
				icon: "x",
				tone: "red",
				size: "large",
				action: () => e.active && e.closeTab(e.active)
			}]
		}
	];
}
function Ku(e) {
	let t = e.current;
	t?.kind === "schema" || t?.kind === "window" ? t.view.saveAsTemplate() : t?.kind === "map" && Ra(e, { kind: "project" });
}
function qu(e, t) {
	let n = e.runner, r = n.program ? {
		...J("run"),
		label: E("tb.stop"),
		tip: E("tip.stop"),
		icon: "stop",
		size: "large",
		danger: !0,
		keys: Al.test,
		action: () => n.stop()
	} : {
		...J("run"),
		label: E(t.kind === "test" || t.view?.test ? "test.run" : "tb.test"),
		icon: "play",
		tone: "green",
		size: "large",
		command: Al.test
	};
	return [
		{
			label: E("bar.test"),
			icon: "play",
			items: [r, {
				...J("args"),
				label: E("tb.args"),
				icon: "terminal",
				checked: () => !!n.argsText(),
				enabled: () => !n.program,
				tip: () => n.argsText() ? `${E("tip.args")}: ${n.argsText()}` : E("tip.args"),
				action: () => n.editArgs()
			}]
		},
		{
			label: E("test.group"),
			icon: "check",
			items: [
				{
					...J("runTest"),
					label: E("test.run"),
					icon: "check",
					tone: "green",
					size: "large",
					command: Al.runTest,
					enabled: () => !n.program && !!e.ws?.project
				},
				{
					...J("newTest"),
					label: E("test.new"),
					icon: "plus",
					enabled: () => !!e.ws?.project,
					action: () => Na(e)
				},
				{
					...J("testLastRun"),
					label: E("test.lastRun"),
					icon: "list",
					enabled: () => !!n.testLog,
					action: () => e.bottom.showTest()
				}
			]
		},
		{
			label: E("bar.service"),
			icon: "power",
			items: [{
				...J("activate"),
				label: E("tb.activate"),
				icon: "power",
				tone: "orange",
				size: "large",
				action: () => n.activate()
			}]
		}
	];
}
function Ju(e, t) {
	let n = [], r = t.view.canvas;
	if (t.kind === "schema" ? n.push({
		label: E("bar.zoom"),
		icon: "search",
		items: [
			{
				...J("fit"),
				label: E("tb.fit"),
				icon: "fit",
				tone: "teal",
				size: "large",
				action: () => r.fit()
			},
			{
				...J("zoomIn"),
				label: E("tb.zoomIn"),
				icon: "plus",
				action: () => r.zoomAt(1.2)
			},
			{
				...J("zoomOut"),
				label: E("tb.zoomOut"),
				icon: "minus",
				action: () => r.zoomAt(1 / 1.2)
			},
			{
				...J("zoomReset"),
				label: E("tb.zoomReset"),
				icon: "search",
				action: () => r.setView({
					...r.view,
					zoom: 1
				})
			}
		]
	}) : t.kind === "map" && n.push({
		label: E("bar.zoom"),
		icon: "search",
		items: [{
			...J("fit"),
			label: E("tb.fit"),
			icon: "fit",
			tone: "teal",
			size: "large",
			action: () => r.fit()
		}]
	}), t.kind === "schema") {
		let t = () => H.get();
		n.push({
			label: E("bar.links"),
			icon: "link",
			items: [
				{
					...J("portValues"),
					label: E("bar.portValues"),
					icon: "portIn",
					tone: "teal",
					checked: () => t().portValues,
					action: () => e.setLinkPrefs({ portValues: !t().portValues })
				},
				{
					...J("linkValues"),
					label: E("bar.linkValues"),
					icon: "tag",
					tone: "teal",
					checked: () => t().linkValues,
					action: () => e.setLinkPrefs({ linkValues: !t().linkValues })
				},
				{
					...J("linkArrows"),
					label: E("bar.linkArrows"),
					icon: "arrowRight",
					tone: "blue",
					checked: () => t().linkArrows,
					action: () => e.setLinkPrefs({ linkArrows: !t().linkArrows })
				},
				{
					...J("linkFlow"),
					label: E("bar.linkFlow"),
					icon: "wave",
					tone: "blue",
					checked: () => t().linkFlow,
					action: () => e.setLinkPrefs({ linkFlow: !t().linkFlow })
				}
			]
		});
	}
	let i = e.dock, a = [
		{
			...J("leftPanel"),
			label: E("bar.leftPanel"),
			icon: "sidebar",
			checked: () => i.sideOpen("left"),
			action: () => i.toggleSide("left")
		},
		{
			...J("rightPanel"),
			label: E("bar.rightPanel"),
			icon: "sidebar",
			checked: () => i.sideOpen("right"),
			action: () => i.toggleSide("right")
		},
		{
			...J("consoles"),
			label: E("bar.consoles"),
			icon: "terminal",
			checked: () => i.sideOpen("bottom"),
			action: () => i.toggleSide("bottom")
		},
		{
			...J("palette"),
			label: E(t.kind === "window" ? "left.components" : "left.blocks"),
			icon: "blocks",
			command: Al.palette,
			checked: () => i.isShown("palette")
		},
		{
			...J("panelTabs"),
			label: E("dock.tabs"),
			icon: "tabs",
			items: () => i.tabsMenuItems()
		}
	];
	n.push({
		label: E("bar.panels"),
		icon: "sidebar",
		items: a
	});
	let o = [];
	return e.ws?.project && o.push({
		...J("map"),
		label: E("tb.map"),
		icon: "grid",
		tone: "teal",
		size: "large",
		disabled: t.kind === "map",
		action: () => e.openMap()
	}), o.push({
		...J("home"),
		label: E("tb.home"),
		icon: "home",
		tone: "blue",
		size: "large",
		action: () => e.openHome()
	}), n.push({
		label: E("bar.goTo"),
		icon: "home",
		items: o
	}), n;
}
function Yu(e, t) {
	let n = t.view?.test ? "ide/tests" : {
		schema: "ide/schemas",
		window: "ide/windows",
		map: "ide/projects",
		test: "ide/tests",
		report: "ide/tests",
		script: t.view?.block?.type ?? "ide/scripts"
	}[t.kind];
	return [{
		label: E("bar.help"),
		icon: "help",
		items: [
			{
				...J("docs"),
				label: E("tb.docs"),
				icon: "help",
				tone: "blue",
				size: "large",
				command: Al.docs
			},
			{
				...J("guideTab"),
				label: E(`bar.guide.${t.kind}`),
				icon: "info",
				action: () => e.showDoc(n)
			},
			{
				...J("guideIde"),
				label: E("bar.guideIde"),
				icon: "info",
				action: () => e.showDoc("ide/index")
			},
			{
				...J("shortcutsDoc"),
				label: E("bar.shortcuts"),
				icon: "keyboard",
				action: () => e.showDoc("ide/shortcuts")
			}
		]
	}];
}
function Xu(e, t) {
	let n = t.view, r = n.canvas, i = () => r.selection, a = () => r.readOnly, o = () => i().blocks.length + i().links.length + i().groups.length > 0;
	return [
		{
			label: E("clip.group"),
			icon: "paste",
			items: [
				{
					...J("paste"),
					label: E("clip.paste"),
					icon: "paste",
					tone: "blue",
					size: "large",
					shortcut: "Ctrl+V",
					enabled: () => r.canPaste,
					action: () => n.paste()
				},
				{
					...J("cut"),
					label: E("clip.cut"),
					icon: "cut",
					shortcut: "Ctrl+X",
					enabled: () => !a() && n.hasSelection,
					action: () => n.cut()
				},
				{
					...J("copy"),
					label: E("clip.copy"),
					icon: "copy",
					shortcut: "Ctrl+C",
					enabled: () => n.hasSelection,
					action: () => n.copy()
				}
			]
		},
		{
			label: E("bar.selection"),
			icon: "lasso",
			items: [
				{
					...J("selectAll"),
					label: E("menu.selectAll"),
					icon: "lasso",
					shortcut: "Ctrl+A",
					action: () => r.selectAll()
				},
				{
					...J("duplicate"),
					label: E("menu.duplicate"),
					icon: "copy",
					tone: "blue",
					shortcut: "Ctrl+D",
					enabled: () => !a() && i().blocks.length + i().groups.length > 0,
					action: () => r.duplicateSelection()
				},
				{
					...J("remove"),
					label: E("bar.remove"),
					icon: "trash",
					shortcut: "Canc",
					danger: !0,
					enabled: () => !a() && o(),
					action: () => r.removeSelection()
				},
				{
					...J("templateSelection"),
					label: E("tpl.saveSelectionShort"),
					icon: "template",
					tone: "purple",
					size: "large",
					enabled: () => n.hasSelection,
					action: () => n.saveSelectionAsTemplate()
				}
			]
		},
		{
			label: E("bar.blocks"),
			icon: "blocks",
			items: [
				{
					...J("addBlock"),
					label: E("bar.addBlock"),
					icon: "plus",
					tone: "green",
					size: "large",
					enabled: () => !a(),
					action: () => e.showPalette()
				},
				{
					...J("label"),
					label: E("menu.label"),
					icon: "pencil",
					tone: "yellow",
					enabled: () => !!n.labelTarget(),
					action: () => n.rename(n.labelTarget())
				},
				{
					...J("mirror"),
					label: E("menu.mirror"),
					icon: "mirror",
					tone: "purple",
					enabled: () => !a() && n.mirrorable().length > 0,
					action: () => n.mirror()
				}
			]
		},
		{
			label: E("bar.arrange"),
			icon: "cols",
			items: [
				{
					...J("align"),
					label: E("tb.align"),
					icon: "cols",
					tone: "teal",
					size: "large",
					enabled: () => !a() && i().blocks.length >= 2,
					items: () => n.alignItems()
				},
				{
					...J("group"),
					label: E("group.make"),
					icon: "group",
					tone: "orange",
					shortcut: "Ctrl+G",
					enabled: () => !a() && n.freeSelected().length > 0,
					action: () => r.groupSelection()
				},
				{
					...J("ungroup"),
					label: E("group.ungroup"),
					icon: "group",
					shortcut: "Ctrl+Shift+G",
					enabled: () => !a() && i().groups.length > 0,
					action: () => r.ungroupSelection()
				}
			]
		}
	];
}
function Zu(e, t) {
	let n = t.view, r = () => n.mode === "design";
	return [
		{
			label: E("clip.group"),
			icon: "paste",
			items: [
				{
					...J("paste"),
					label: E("clip.paste"),
					icon: "paste",
					tone: "blue",
					size: "large",
					shortcut: "Ctrl+V",
					enabled: () => n.canPaste,
					action: () => n.paste()
				},
				{
					...J("cut"),
					label: E("clip.cut"),
					icon: "cut",
					shortcut: "Ctrl+X",
					enabled: () => r() && !!n.selected,
					action: () => n.cut()
				},
				{
					...J("copy"),
					label: E("clip.copy"),
					icon: "copy",
					shortcut: "Ctrl+C",
					enabled: () => r() && !!n.selected,
					action: () => n.copy()
				}
			]
		},
		{
			label: E("bar.components"),
			icon: "window",
			items: [{
				...J("addComponent"),
				label: E("bar.addComponent"),
				icon: "plus",
				tone: "green",
				size: "large",
				enabled: () => n.mode === "design",
				action: () => e.showPalette()
			}]
		},
		{
			label: E("bar.mode"),
			icon: "pencil",
			items: [{
				...J("design"),
				label: E("window.design"),
				icon: "pencil",
				tone: "orange",
				size: "large",
				checked: () => n.mode === "design",
				action: () => n.setMode("design")
			}, {
				...J("preview"),
				label: E("window.preview"),
				icon: "eye",
				tone: "teal",
				size: "large",
				checked: () => n.mode !== "design",
				action: () => n.setMode("preview")
			}]
		}
	];
}
function Qu(e) {
	return [{
		label: E("bar.project"),
		icon: "grid",
		items: [{
			...J("newSchema"),
			label: E("explorer.new.schemas"),
			icon: "blocks",
			tone: "teal",
			size: "large",
			action: () => e.explorer.create("schemas")
		}, {
			...J("newWindow"),
			label: E("explorer.new.windows"),
			icon: "window",
			tone: "blue",
			size: "large",
			action: () => e.explorer.create("windows")
		}]
	}];
}
function $u(e, t) {
	let n = t.view;
	return [
		{
			label: E("script.group"),
			icon: "code",
			items: [
				{
					...J("scriptAddInput"),
					label: E("script.addInput"),
					icon: "portIn",
					tone: "blue",
					size: "large",
					action: () => n.addDeclaration("input")
				},
				{
					...J("scriptAddOutput"),
					label: E("script.addOutput"),
					icon: "portOut",
					tone: "blue",
					size: "large",
					action: () => n.addDeclaration("output")
				},
				{
					...J("scriptAddParam"),
					label: E("script.addParam"),
					icon: "slider",
					tone: "teal",
					size: "large",
					action: () => n.addDeclaration("param")
				}
			]
		},
		{
			label: E("custom.group"),
			icon: "save",
			items: [{
				...J("customSaveAs"),
				label: E("custom.saveAs"),
				icon: "save",
				tone: "purple",
				size: "large",
				action: () => co(e, n.doc, n.blockId)
			}]
		},
		{
			label: E("script.lang"),
			icon: "help",
			items: [{
				...J("scriptLangDocs"),
				label: E(n.kind === "lua" ? "script.langLua" : "script.langLs"),
				icon: "help",
				tone: "blue",
				size: "large",
				action: () => e.showDoc(n.kind === "lua" ? "lang.lua" : "lang.script")
			}]
		},
		{
			label: E("script.back"),
			icon: "blocks",
			items: [{
				...J("scriptBack"),
				label: E("script.backTo"),
				icon: "blocks",
				size: "large",
				action: () => t.parent && e.show(t.parent)
			}]
		}
	];
}
function ed(e, t) {
	let n = t.view, r = e.runner;
	return [{
		label: E("test.group"),
		icon: "check",
		items: [
			{
				...J("runTest"),
				label: E("test.run"),
				icon: "play",
				tone: "green",
				size: "large",
				command: Al.runTest,
				enabled: () => !r.program
			},
			{
				...J("testLastRun"),
				label: E("test.lastRun"),
				icon: "list",
				enabled: () => !!r.testLog,
				action: () => e.bottom.showTest()
			},
			{
				...J("testLastReport"),
				label: E("test.lastReport"),
				icon: "chart",
				tone: "blue",
				enabled: () => e.ws.reports(n.name).length > 0,
				action: () => e.openReport(e.ws.reports(n.name)[0].id)
			}
		]
	}, {
		label: E("tpl.pack"),
		icon: "template",
		items: [{
			...J("templateTest"),
			label: E("tpl.saveAs"),
			icon: "template",
			tone: "purple",
			action: () => Ra(e, {
				kind: "test",
				doc: n.doc
			})
		}]
	}];
}
function td(e, t) {
	let n = t.view, r = e.runner;
	return [{
		label: E("test.group"),
		icon: "check",
		items: [{
			...J("openTest"),
			label: E("test.openTest"),
			icon: "open",
			tone: "green",
			size: "large",
			enabled: () => !!n.testPath(),
			action: () => e.openElement("tests", n.testPath())
		}, {
			...J("runAgain"),
			label: E("test.runAgain"),
			icon: "play",
			enabled: () => !r.program && !!n.testPath(),
			action: () => r.runTest(n.testPath())
		}]
	}, {
		label: E("rep.group"),
		icon: "chart",
		items: [
			{
				...J("compare"),
				label: E("rep.compare"),
				icon: "compare",
				tone: "purple",
				size: "large",
				enabled: () => n.others().length > 0,
				action: () => n.compare()
			},
			{
				...J("compareOff"),
				label: E("rep.compareOff"),
				icon: "x",
				enabled: () => n.comparing,
				action: () => n.stopComparing()
			},
			{
				...J("exportHtml"),
				label: E("rep.exportHtml"),
				icon: "file",
				tone: "blue",
				action: () => n.export("html")
			},
			{
				...J("exportCsv"),
				label: E("rep.exportCsv"),
				icon: "download",
				action: () => n.export("csv")
			}
		]
	}];
}
function nd(e, t) {
	if (t.kind === "test" || t.kind === "report" || t.kind === "script") return [];
	if (t.kind === "schema") {
		let n = t.view, r = n.canvas, i = () => r.selection, a = () => r.readOnly, o = () => i().blocks.length === 1 ? n.doc.block(i().blocks[0]) : null, s = () => e.blockDef(o()?.type), c = () => i().groups.length === 1 ? n.doc.group(i().groups[0]) : null;
		return [
			{
				id: "block",
				label: E("bar.ctx.block"),
				context: !0,
				groups: [
					{
						label: E("bar.ctx.block"),
						icon: "blocks",
						items: [
							{
								...J("label"),
								label: E("menu.label"),
								icon: "pencil",
								tone: "yellow",
								enabled: () => !!n.labelTarget(),
								action: () => n.rename(n.labelTarget())
							},
							{
								...J("editText"),
								label: E("menu.editText"),
								icon: "pencil",
								enabled: () => !a() && s()?.role === "drawing",
								action: () => r.editText(i().blocks[0])
							},
							{
								...J("mirror"),
								label: E("menu.mirror"),
								icon: "mirror",
								tone: "purple",
								enabled: () => !a() && n.mirrorable().length > 0,
								action: () => n.mirror()
							},
							{
								...J("duplicate"),
								label: E("menu.duplicate"),
								icon: "copy",
								tone: "blue",
								shortcut: "Ctrl+D",
								enabled: () => !a(),
								action: () => r.duplicateSelection()
							},
							{
								...J("openWindow"),
								label: E("menu.openWindow"),
								icon: "window",
								enabled: () => s()?.role === "component",
								action: () => n.open(i().blocks[0])
							},
							{
								...J("blockDocs"),
								label: E("bar.blockDocs"),
								icon: "help",
								tone: "blue",
								enabled: () => !!o(),
								action: () => e.showDoc(Jo(e, o(), (e) => n.componentOf(e)))
							}
						]
					},
					{
						label: E("bar.group"),
						icon: "group",
						items: [
							{
								...J("group"),
								label: E("group.make"),
								icon: "group",
								tone: "orange",
								shortcut: "Ctrl+G",
								enabled: () => !a() && n.freeSelected().length > 0,
								action: () => r.groupSelection()
							},
							{
								...J("addToGroup"),
								label: E("group.addTo"),
								icon: "group",
								enabled: () => !a() && n.freeSelected().length > 0 && n.doc.groups.length > 0,
								items: () => n.doc.groups.map((e) => ({
									label: Uu(e.name),
									action: () => n.doc.addToGroup(e.id, n.freeSelected())
								}))
							},
							{
								...J("takeOut"),
								label: E("group.takeOut"),
								icon: "arrowLeft",
								enabled: () => !a() && n.freeSelected().length < i().blocks.length,
								action: () => n.doc.removeFromGroup(i().blocks)
							}
						]
					},
					{
						label: E("bar.arrange"),
						icon: "cols",
						items: [{
							...J("align"),
							label: E("tb.align"),
							icon: "cols",
							enabled: () => !a() && i().blocks.length >= 2,
							items: () => n.alignItems()
						}, {
							...J("remove"),
							label: E("bar.removeBlocks"),
							icon: "trash",
							shortcut: "Canc",
							danger: !0,
							enabled: () => !a(),
							action: () => r.removeSelection()
						}]
					}
				]
			},
			{
				id: "group",
				label: E("bar.group"),
				context: !0,
				groups: [{
					label: E("bar.group"),
					icon: "group",
					items: [
						{
							...J("groupCollapsed"),
							label: E("bar.groupCollapsed"),
							icon: "minus",
							enabled: () => !a() && !!c(),
							checked: () => !!c()?.collapsed,
							action: () => n.doc.setGroup(c().id, { collapsed: !c().collapsed })
						},
						{
							...J("groupRename"),
							label: E("group.rename"),
							icon: "pencil",
							enabled: () => !a() && !!c(),
							action: () => n.renameGroup(c().id)
						},
						{
							...J("groupThread"),
							label: E("group.threadToggle"),
							icon: "chip",
							enabled: () => !a() && !!c(),
							checked: () => !!c()?.thread,
							action: () => n.doc.setGroup(c().id, { thread: !c().thread })
						},
						{
							...J("duplicate"),
							label: E("menu.duplicate"),
							icon: "copy",
							shortcut: "Ctrl+D",
							enabled: () => !a(),
							action: () => r.duplicateSelection()
						},
						{
							...J("ungroup"),
							label: E("group.ungroup"),
							icon: "group",
							shortcut: "Ctrl+Shift+G",
							enabled: () => !a(),
							action: () => r.ungroupSelection()
						},
						{
							...J("groupDocs"),
							label: E("bar.groupDocs"),
							icon: "help",
							action: () => e.showDoc("ide/groups")
						},
						{
							...J("remove"),
							label: E("group.remove"),
							icon: "trash",
							shortcut: "Canc",
							danger: !0,
							enabled: () => !a(),
							action: () => r.removeSelection()
						}
					]
				}]
			},
			{
				id: "link",
				label: E("bar.ctx.link"),
				context: !0,
				groups: [{
					label: E("bar.ctx.link"),
					icon: "link",
					items: [{
						...J("linkDocs"),
						label: E("bar.linkDocs"),
						icon: "help",
						action: () => e.showDoc("ide/links")
					}, {
						...J("remove"),
						label: E("menu.removeLink"),
						icon: "trash",
						shortcut: "Canc",
						danger: !0,
						enabled: () => !a(),
						action: () => r.removeSelection()
					}]
				}]
			}
		];
	}
	if (t.kind === "window") {
		let n = t.view, r = () => n.selected ? n.doc.find(n.selected)?.node : null;
		return [{
			id: "component",
			label: E("bar.ctx.component"),
			context: !0,
			groups: [{
				label: E("bar.ctx.component"),
				icon: "window",
				items: [
					{
						...J("openObject"),
						label: E("menu.openObject"),
						icon: "blocks",
						tone: "green",
						size: "large",
						enabled: () => n.objectsOf(n.selected).length > 0,
						items: () => n.objectsOf(n.selected).map((e) => ({
							label: Uu(e.schema),
							action: () => n.openObject(n.selected, e.schema)
						})),
						action: () => n.openObject(n.selected)
					},
					{
						...J("cut"),
						label: E("clip.cut"),
						icon: "cut",
						shortcut: "Ctrl+X",
						enabled: () => !!r(),
						action: () => n.cut()
					},
					{
						...J("copy"),
						label: E("clip.copy"),
						icon: "copy",
						shortcut: "Ctrl+C",
						enabled: () => !!r(),
						action: () => n.copy()
					},
					{
						...J("templateComponent"),
						label: E("tpl.saveAs"),
						icon: "template",
						tone: "purple",
						enabled: () => !!r(),
						action: () => n.saveComponentAsTemplate()
					},
					{
						...J("componentDocs"),
						label: E("bar.componentDocs"),
						icon: "help",
						tone: "blue",
						enabled: () => !!r(),
						action: () => e.showDoc(r().type)
					},
					{
						...J("remove"),
						label: E("window.remove"),
						icon: "trash",
						shortcut: "Canc",
						danger: !0,
						enabled: () => !!r(),
						action: () => n.remove(n.selected)
					}
				]
			}]
		}];
	}
	let n = t.view, r = () => e.ws;
	return [{
		id: "element",
		label: E("bar.ctx.element"),
		context: !0,
		groups: [{
			label: E("bar.ctx.element"),
			icon: "grid",
			items: [
				{
					...J("openElement"),
					label: E("explorer.open"),
					icon: "open",
					tone: "green",
					size: "large",
					enabled: () => !!n.selectedElement(),
					action: () => {
						let t = n.selectedElement();
						e.openElement(t.kind, t.path);
					}
				},
				{
					...J("makeMain"),
					label: E("explorer.makeMain"),
					icon: "star",
					tone: "yellow",
					enabled: () => {
						let e = n.selectedElement();
						return e?.kind === "windows" && r().project.data.main !== e.name;
					},
					action: () => {
						let t = n.selectedElement();
						r().project.setMain(t.name), r().save(r().project), e.explorer.render();
					}
				},
				{
					...J("templateElement"),
					label: E("tpl.saveAs"),
					icon: "template",
					tone: "purple",
					enabled: () => !!n.selectedElement(),
					action: () => {
						let t = n.selectedElement();
						e.explorer.saveAsTemplate(t.kind, t.path, t.name);
					}
				},
				{
					...J("elementDocs"),
					label: E("menu.docs"),
					icon: "help",
					action: () => e.showDoc(n.selectedElement()?.kind === "windows" ? "ide/windows" : "ide/schemas")
				}
			]
		}]
	}];
}
function rd(e) {
	if (e.kind === "schema") {
		let t = e.view.canvas.selection;
		return {
			block: t.blocks.length > 0,
			group: !t.blocks.length && t.groups.length > 0,
			link: !t.blocks.length && !t.groups.length && t.links.length > 0
		};
	}
	return e.kind === "window" ? { component: !!e.view.selected && e.view.mode === "design" } : e.kind === "test" || e.kind === "report" || e.kind === "script" ? {} : { element: !!e.view.selectedElement() };
}
// app/newProject.js
async function id(e, t = null) {
	await P.refresh();
	let n = P.list(["project"]), r = n.find((e) => e.id === t) ?? null, i = r ? `tpl:${r.id}` : "type:open", a = !1, o = [], s = (e, t, n, r, i = null, a = null) => {
		let s = f("button", {
			type: "button",
			role: "radio",
			class: "ls-np-item",
			dataset: { value: e },
			onclick: () => p(e, !0),
			onkeydown: (e) => {
				let t = o.indexOf(s), n = e.key === "ArrowDown" || e.key === "ArrowRight" ? t + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? t - 1 : null;
				if (n === null) return;
				e.preventDefault();
				let r = o[(n + o.length) % o.length];
				p(r.dataset.value, !0), r.focus();
			}
		}, a ? f("img", {
			class: "ls-np-prev",
			src: a,
			alt: ""
		}) : f("span", { class: "ls-np-ico" }, m(t)), f("span", { class: "ls-np-txt" }, f("b", {}, n, i ? f("span", { class: "ls-np-tag" }, i) : null), r ? f("small", {}, r) : null));
		return o.push(s), s;
	}, c = xt.map((e) => s(`type:${e}`, St[e], E(`ptype.${e}`), E(`ptype.${e}.hint`))), l = n.map((e) => s(`tpl:${e.id}`, "template", e.category ? `${e.category} › ${e.name}` : e.name, e.description, E(`ptype.${e.runs ?? "open"}`), e.preview)), u = f("div", {
		class: "ls-np",
		role: "radiogroup",
		"aria-label": E("ptype.choose")
	}, f("div", { class: "ls-np-h" }, E("ptype.types")), ...c, l.length ? f("div", { class: "ls-np-h" }, E("ptype.templates")) : null, ...l), d = () => u.closest(".msgbox")?.querySelector(".msgbox-fields input");
	function p(e, t) {
		i = e;
		for (let t of o) {
			let n = t.dataset.value === e;
			t.classList.toggle("on", n), t.setAttribute("aria-checked", String(n)), t.tabIndex = n ? 0 : -1;
		}
		let r = t && !a ? d() : null;
		r && (r.value = (e.startsWith("tpl:") ? n.find((t) => `tpl:${t.id}` === e) : null)?.name ?? E("new.default"));
	}
	p(i, !1);
	let h = y(e.win, {
		icon: "blocks",
		title: E("new.title"),
		text: E("new.text", { folder: E("new.folder") }),
		content: u,
		width: 520,
		fields: [{
			name: "name",
			label: E("new.name"),
			value: r?.name ?? E("new.default"),
			required: !0,
			maxLength: 80
		}],
		buttons: ["cancel", {
			value: "ok",
			label: E("new.create"),
			primary: !0
		}]
	});
	d()?.addEventListener("input", () => {
		a = !0;
	});
	let g = await h;
	if (g?.button !== "ok") return null;
	let _ = String(g.values.name).trim();
	return i.startsWith("tpl:") ? {
		name: _,
		template: i.slice(4)
	} : {
		name: _,
		type: i.slice(5)
	};
}
// shared/fieldsForm.js
var { h: ad, uid: od, toggle: sd, textField: cd, actionButton: ld, fs: ud } = e, dd = (e, t) => !e.when || Object.entries(e.when).every(([e, n]) => Array.isArray(n) ? n.includes(t[e]) : t[e] === n), fd = (t) => e.net?.text?.(t) ?? (typeof t == "string" ? t : ""), pd = (e) => e.secret || e.type === "password";
function md(e, t) {
	for (let n of e) !pd(n) && n.type !== "signin" && t[n.key] === void 0 && n.default !== void 0 && (t[n.key] = n.default);
	return t;
}
var hd = (e, t) => (e.options ?? []).find((e) => String(e.value) === t)?.value;
function gd(e, t, n, r = {}) {
	return ad("select", {
		class: "ctl-select",
		...r
	}, ...(e.options ?? []).map((e) => ad("option", {
		value: String(e.value),
		selected: e.value === t,
		disabled: !!e.disabled
	}, n(e.label))));
}
function _d(e, t, { t: n, save: r, secrets: i = [], text: a = fd, keywords: o } = {}) {
	let s = md(e, { ...t });
	return e.filter((e) => e.type !== "signin" && e.type !== "file" && dd(e, s)).map((e) => ({
		label: a(e.label),
		description: e.hint ? a(e.hint) : void 0,
		keywords: o,
		control: () => vd(e, s[e.key], {
			t: n,
			save: r,
			set: i.includes(e.key),
			text: a
		})
	}));
}
function vd(e, t, { t: n, save: r, set: i, text: a }) {
	let o = a(e.label);
	if (e.type === "checkbox") return sd({
		value: t === !0,
		label: o,
		onChange: (t) => r(e, t)
	});
	if (e.type === "select") {
		let n = gd(e, t, a, { "aria-label": o });
		return n.addEventListener("change", () => r(e, hd(e, n.value))), n;
	}
	if (pd(e)) {
		let t = ad("input", {
			class: "ctl-text sh-setting-text",
			type: "password",
			autocomplete: "new-password",
			placeholder: n(i ? "shared.fields.secretSet" : "shared.fields.secretEmpty"),
			"aria-label": o
		});
		return t.addEventListener("change", () => {
			t.value.trim() && r(e, t.value.trim());
		}), ad("div", { class: "sh-setting-secret" }, t, i ? ld({
			label: n("shared.fields.secretRemove"),
			danger: !0,
			onClick: () => r(e, null)
		}) : null);
	}
	if (e.type === "textarea") {
		let n = ad("textarea", {
			class: "ctl-text sh-setting-area",
			rows: "5",
			spellcheck: "false",
			placeholder: e.placeholder ?? "",
			"aria-label": o
		});
		return n.value = t ?? "", n.addEventListener("change", () => r(e, n.value)), n;
	}
	if (e.type === "number") {
		let n = ad("input", {
			class: "ctl-text sh-setting-number",
			type: "number",
			placeholder: e.placeholder ?? "",
			"aria-label": o,
			min: e.min ?? null,
			max: e.max ?? null
		});
		return n.value = t ?? "", n.addEventListener("change", () => r(e, n.value === "" ? "" : Number(n.value))), n;
	}
	let s = cd({
		value: t ?? "",
		placeholder: e.placeholder ?? "",
		label: o,
		onChange: (t) => r(e, t.trim())
	});
	return s.classList.add("sh-setting-text"), s;
}
// app/panel.js
var yd = "logicstudio-engine", bd = [
	"maxActive",
	"maxTests",
	"cpuPercent",
	"memoryMb",
	"netPerMinute",
	"logMb"
], X = {
	status: null,
	all: null,
	users: null,
	overrides: null,
	settings: null,
	error: "",
	loading: !1
}, xd = () => h.user?.role === "admin", Z = () => w;
function Sd() {
	Object.assign(X, {
		status: null,
		all: null,
		users: null,
		overrides: null,
		settings: null,
		error: ""
	}), Object.assign(Q, {
		policy: null,
		status: null,
		error: "",
		missing: !1
	}), Object.assign($, {
		list: null,
		legacy: null,
		settings: null,
		market: null,
		error: "",
		busy: ""
	});
}
function Cd(t) {
	X.loading || (X.loading = !0, Promise.all([
		Z().status(),
		Z().programs({ all: !0 }),
		Z().admin.users(),
		g.settings(yd),
		e.kernelSettings?.users ? e.kernelSettings.users().catch(() => null) : null
	]).then(([e, t, n, r, i]) => {
		Object.assign(X, {
			status: e,
			all: t,
			overrides: n,
			settings: r,
			users: i,
			error: ""
		});
	}, (e) => {
		X.error = e.message;
	}).finally(() => {
		X.loading = !1, t();
	}));
}
var wd = (e) => (!X.status && !X.error && Cd(e), !!X.status), Td = () => [{ rows: [{
	label: X.error ? E("cp.noEngine") : E("cp.loading"),
	description: X.error || void 0
}] }];
function Ed(e, t) {
	return e.length ? f("table", { class: "ls-cp-table" }, f("tr", {}, f("th", {}, E("cp.program")), f("th", {}, E("cp.user")), f("th", {}, E("cp.kind")), f("th", {}, E("cp.state")), f("th", {}, E("cp.since")), f("th", {})), ...e.map((e) => f("tr", {}, f("td", {}, f("b", {}, e.name), e.source?.path ? f("small", {}, e.source.path) : null, e.error ? f("small", { class: "err" }, e.error) : null), f("td", {}, e.user?.name ?? e.owner), f("td", {}, E(`cp.kind.${e.kind}`)), f("td", {}, E(`cp.state.${e.status}`)), f("td", {}, e.started ? T.date(e.started, {
		dateStyle: "short",
		timeStyle: "short"
	}) : "—"), f("td", {}, e.status === "running" || e.status === "starting" ? o({
		label: E("cp.stop"),
		danger: !0,
		confirm: E("cp.stopConfirm"),
		onClick: () => Z().stop(e.id).then(() => {
			Sd(), t();
		})
	}) : o({
		label: E("cp.forget"),
		onClick: () => Z().forget(e.id).then(() => {
			Sd(), t();
		})
	}))))) : f("p", { class: "ls-cp-empty" }, E("cp.noPrograms"));
}
async function Dd(e, t, n) {
	try {
		X.settings = await g.saveSettings(yd, {
			...X.settings.values,
			[e.key]: t
		});
	} catch (e) {
		X.error = e.message;
	}
	X.status = null, n();
}
function Od(e) {
	if (!wd(e)) return Td();
	if (!X.settings) return [{ rows: [{ label: E("cp.noSettings") }] }];
	let t = X.settings.fields.filter((e) => !e.key.startsWith("quota")), n = (e) => t.filter((t) => e.includes(t.key)), r = (t, n) => Dd(t, n, e);
	return [
		{
			title: E("cp.limits.all"),
			rows: _d(n([
				"totalActive",
				"totalMemoryMb",
				"runsPer10s",
				"blockSeconds",
				"testMinutes",
				"maxThreads"
			]), X.settings.values, {
				t: E,
				save: r
			})
		},
		{
			title: E("cp.limits.schemas"),
			rows: _d(n([
				"maxBlocks",
				"maxLinks",
				"maxAddedPorts"
			]), X.settings.values, {
				t: E,
				save: r
			})
		},
		{
			title: E("cp.limits.projects"),
			rows: _d(n([
				"maxSchemas",
				"maxWindows",
				"maxComponents",
				"maxProjectLinks",
				"maxConsoles",
				"consoleLinesPerSecond",
				"chartPoints",
				"signalSamples"
			]), X.settings.values, {
				t: E,
				save: r
			})
		},
		{ rows: [{
			label: E("cp.limits.when"),
			description: E("cp.limits.whenHint")
		}] }
	];
}
function kd(e) {
	if (!wd(e)) return Td();
	if (!X.settings) return [{ rows: [{ label: E("cp.noSettings") }] }];
	let t = X.settings.fields.filter((e) => e.key.startsWith("quota")), n = (t, n) => Dd(t, n, e), r = new Map((X.overrides ?? []).map((e) => [e.id, e])), i = (X.users ?? []).length ? X.users : (X.overrides ?? []).map((e) => ({
		id: e.id,
		username: e.id,
		name: e.id
	})), a = () => f("table", { class: "ls-cp-table quotas" }, f("tr", {}, f("th", {}, E("cp.user")), ...bd.map((e) => f("th", {}, E(`cp.quota.${e}`))), f("th", {})), ...i.map((t) => {
		let n = r.get(t.id)?.overrides ?? null, i = { ...r.get(t.id)?.quota ?? {} }, a = bd.map((r) => {
			let a = f("input", {
				class: `ctl-text ls-cp-num${n?.[r] === void 0 ? "" : " own"}`,
				type: "number",
				min: "0",
				value: String(n?.[r] ?? ""),
				placeholder: String(i[r] ?? ""),
				"aria-label": `${t.name} · ${E(`cp.quota.${r}`)}`
			});
			return a.addEventListener("change", async () => {
				let i = { ...n ?? {} };
				a.value === "" ? delete i[r] : i[r] = Number(a.value), await Z().admin.setQuota(t.id, Object.keys(i).length ? i : null).catch((e) => {
					X.error = e.message;
				}), Sd(), e();
			}), f("td", {}, a);
		});
		return f("tr", {}, f("td", {}, f("b", {}, t.name ?? t.username), f("small", {}, t.username)), ...a, f("td", {}, n ? o({
			label: E("cp.reset"),
			onClick: () => Z().admin.setQuota(t.id, null).then(() => {
				Sd(), e();
			})
		}) : null));
	}));
	return [{
		title: E("cp.quota.defaults"),
		rows: _d(t, X.settings.values, {
			t: E,
			save: n
		})
	}, {
		title: E("cp.quota.users"),
		content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, E("cp.quota.usersHint")), a())
	}];
}
function Ad(e) {
	return wd(e) ? [{
		title: E("cp.running.title"),
		content: () => Ed(X.all ?? [], e)
	}] : Td();
}
var jd = "hardware", Md = [
	"serial",
	"usb",
	"hid",
	"camera",
	"audio",
	"midi",
	"system",
	"gpio"
], Q = {
	policy: null,
	status: null,
	error: "",
	loading: !1,
	missing: !1
};
function Nd(e) {
	Q.loading || (Q.loading = !0, Promise.all([Z().module(jd, "GET", "/admin/policy"), Z().module(jd, "GET", "/status")]).then(([e, t]) => Object.assign(Q, {
		policy: e,
		status: t,
		error: "",
		missing: !1
	}), (e) => Object.assign(Q, {
		error: e.message,
		missing: e.status === 404 || e.code === "not_found"
	})).finally(() => {
		Q.loading = !1, e();
	}));
}
async function Pd(e, t) {
	try {
		Q.policy = await Z().module(jd, "PUT", "/admin/policy", e), Q.error = "";
	} catch (e) {
		Q.error = e.message;
	}
	t();
}
function Fd(t) {
	if (!X.status && !X.error && Cd(t), !Q.policy && !Q.error) return Nd(t), [{ rows: [{ label: E("cp.loading") }] }];
	if (!Q.policy) return [{ rows: [{
		label: Q.missing ? E("cp.hw.missing") : E("cp.hw.error"),
		description: Q.missing ? E("cp.hw.missingHint") : Q.error
	}] }];
	let n = {
		defaultAllow: { ...Q.policy.defaultAllow ?? {} },
		users: { ...Q.policy.users ?? {} }
	}, r = Md.map((r) => ({
		label: E(`cp.hw.class.${r}`),
		description: E(`cp.hw.classHint.${r}`),
		control: () => e.toggle({
			value: n.defaultAllow[r] === !0,
			label: E(`cp.hw.class.${r}`),
			onChange: (e) => Pd({
				...n,
				defaultAllow: {
					...n.defaultAllow,
					[r]: e
				}
			}, t)
		})
	})), i = (X.users ?? []).filter((e) => e.role !== "admin"), a = (e, r) => {
		let i = n.users[e.id]?.[r], a = f("select", {
			class: "ctl-select",
			"aria-label": `${e.name ?? e.username} · ${E(`cp.hw.class.${r}`)}`
		}, ...[
			["", E("cp.hw.asAll")],
			["yes", E("cp.hw.yes")],
			["no", E("cp.hw.no")]
		].map(([e, t]) => f("option", {
			value: e,
			selected: (i === !0 ? "yes" : i === !1 ? "no" : "") === e
		}, t)));
		return a.addEventListener("change", () => {
			let i = { ...n.users[e.id] ?? {} };
			a.value === "" ? delete i[r] : i[r] = a.value === "yes";
			let o = { ...n.users };
			Object.keys(i).length ? o[e.id] = i : delete o[e.id], Pd({
				...n,
				users: o
			}, t);
		}), f("td", {}, a);
	}, s = () => i.length ? f("table", { class: "ls-cp-table quotas" }, f("tr", {}, f("th", {}, E("cp.user")), ...Md.map((e) => f("th", {}, E(`cp.hw.class.${e}`)))), ...i.map((e) => f("tr", {}, f("td", {}, f("b", {}, e.name ?? e.username), f("small", {}, e.username)), ...Md.map((t) => a(e, t))))) : f("p", { class: "ls-cp-empty" }, E("cp.hw.noUsers")), c = Object.entries(Q.status?.tools ?? {}), l = Object.entries(Q.status?.libraries ?? {}), u = () => h.request("GET", `/modules/${yd}/m/${jd}/status?refresh=1`).then((e) => {
		Q.status = e;
	}, (e) => {
		Q.error = e.message;
	}).finally(t);
	return [
		{
			title: E("cp.hw.everybody"),
			rows: [{
				label: E("cp.hw.admins"),
				description: E("cp.hw.adminsHint")
			}, ...r]
		},
		{
			title: E("cp.hw.perUser"),
			content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, E("cp.hw.perUserHint")), f("div", { style: "overflow-x: auto; max-width: 100%" }, s()))
		},
		{
			title: E("cp.hw.tools"),
			rows: [
				...l.map(([e, t]) => ({
					label: e,
					description: E("cp.hw.library"),
					control: t === "ok" ? E("cp.hw.found") : String(t)
				})),
				...c.map(([e, t]) => ({
					label: e,
					description: E("cp.hw.tool"),
					control: E(t ? "cp.hw.found" : "cp.hw.notFound")
				})),
				{
					label: E("cp.hw.refresh"),
					description: E("cp.hw.refreshHint"),
					control: () => o({
						label: E("cp.hw.refreshButton"),
						onClick: u
					})
				}
			]
		},
		...Q.error ? [{ rows: [{
			label: E("cp.hw.error"),
			description: Q.error
		}] }] : []
	];
}
var $ = {
	list: null,
	legacy: null,
	settings: null,
	market: null,
	error: "",
	busy: "",
	loading: !1
}, Id = (e) => e && typeof e == "object" ? e[T.lang] ?? e[String(T.lang).split("-")[0]] ?? e.en ?? "" : String(e ?? "");
function Ld(e) {
	$.loading || ($.loading = !0, Promise.all([
		Z().admin.modules(),
		Z().admin.moduleSettings(),
		Z().market.list().catch(() => null)
	]).then(([{ modules: e, legacy: t }, n, r]) => Object.assign($, {
		list: e,
		legacy: t,
		settings: n,
		market: r,
		error: ""
	}), (e) => Object.assign($, { error: e.message })).finally(() => {
		$.loading = !1, e();
	}));
}
async function Rd(e, t, n) {
	$.busy = e, n();
	try {
		$.error = ((await t())?.done ?? []).filter((e) => e.error).map((e) => `${e.name}: ${e.error}`).join(" · ");
	} catch (e) {
		$.error = e.message;
	}
	$.busy = "", Object.assign($, {
		list: null,
		legacy: null,
		settings: null,
		market: null
	}), n();
}
var zd = (e) => (X.users ?? []).find((t) => t.id === e)?.name ?? (X.users ?? []).find((t) => t.id === e)?.username ?? e;
function Bd(e) {
	if (!X.status && !X.error && Cd(e), !$.list && !$.error) return Ld(e), [{ rows: [{ label: E("cp.loading") }] }];
	if (!$.list) return [{ rows: [{
		label: E("cp.mods.error"),
		description: $.error
	}] }];
	let t = new Map(($.market?.modules ?? []).map((e) => [e.name, e])), n = $.list.filter((e) => e.scope === "all").sort((e, t) => Id(e.label).localeCompare(Id(t.label))), r = $.list.filter((e) => e.scope === "user"), i = !!$.busy, a = (e) => e.state === "running" ? E("cp.mods.running") : e.state === "failed" ? E("cp.mods.failed") : E("cp.mods.stopped"), s = () => n.length ? f("table", { class: "ls-cp-table" }, f("tr", {}, f("th", {}, E("cp.mods.module")), f("th", {}, E("cp.mods.version")), f("th", {}, E("cp.mods.state")), f("th", {})), ...n.map((n) => {
		let r = t.get(n.name), i = r?.updates?.all ? r.latest : null;
		return f("tr", {}, f("td", {}, f("b", {}, Id(n.label) || n.name), f("small", {}, n.name), n.error ? f("small", { class: "err" }, n.error) : null), f("td", {}, n.version, i ? f("small", {}, E("cp.mods.newer", { version: i })) : null), f("td", {}, a(n)), f("td", {}, i ? o({
			label: E("cp.mods.update"),
			onClick: () => Rd(n.name, () => Z().market.update(n.name, "all"), e)
		}) : null, n.name === "core" ? null : o({
			label: E("cp.mods.remove"),
			danger: !0,
			confirm: E("cp.mods.removeConfirm"),
			onClick: () => Rd(n.name, () => Z().market.remove(n.name, "all"), e)
		})));
	})) : f("p", { class: "ls-cp-empty" }, E("cp.mods.none")), c = () => r.length ? f("table", { class: "ls-cp-table" }, f("tr", {}, f("th", {}, E("cp.user")), f("th", {}, E("cp.mods.module")), f("th", {}, E("cp.mods.version")), f("th", {}, E("cp.mods.state"))), ...r.map((e) => f("tr", {}, f("td", {}, zd(e.user)), f("td", {}, f("b", {}, Id(e.label) || e.name), e.error ? f("small", { class: "err" }, e.error) : null), f("td", {}, e.version), f("td", {}, a(e))))) : f("p", { class: "ls-cp-empty" }, E("cp.mods.noneUsers")), l = (e) => $.legacy.find((t) => t.name === e)?.replacedBy ?? ($.market?.modules ?? []).find((t) => (t.replaces ?? []).includes(e))?.name ?? null, u = async (t, n) => {
		let r = await g.settings(t).then((e) => e?.values ?? null, () => null);
		await Rd(n, () => Z().market.install(n, "all", { config: r }), e);
	}, d = $.legacy.map((t) => {
		let r = l(t.name), i = r && n.some((e) => e.name === r);
		return {
			label: `${t.name} ${t.version}`,
			description: r ? E(i ? "cp.mods.legacyDone" : "cp.mods.legacyBy", { module: r }) : E("cp.mods.legacyNone"),
			control: () => r ? o(i ? {
				label: E("cp.mods.legacyRemove"),
				danger: !0,
				confirm: E("cp.mods.legacyRemoveConfirm"),
				onClick: () => Rd(t.name, () => g.remove(t.name), e)
			} : {
				label: E("cp.mods.legacyReplace"),
				primary: !0,
				onClick: () => u(t.name, r)
			}) : ""
		};
	}), p = (t) => (n, r) => {
		let i = $.settings.find((e) => e.name === t);
		return Z().admin.setModuleSettings(t, {
			...i.values,
			[n.key]: r
		}).then((e) => {
			Object.assign(i, e);
		}, (e) => {
			$.error = e.message;
		}).finally(e);
	};
	return [
		{
			title: E("cp.mods.all"),
			content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, E("cp.mods.allHint")), s(), f("p", {}, o({
				label: E("cp.mods.market"),
				onClick: () => de("logicstudio", { open: "market" })
			})))
		},
		{
			title: E("cp.mods.users"),
			content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, E("cp.mods.usersHint")), c())
		},
		...$.settings.map((e) => ({
			title: E("cp.mods.settingsOf", { module: Id(e.label) || e.name }),
			rows: _d(e.settings.map((e) => ({
				...e,
				label: Id(e.label),
				...e.hint && { hint: Id(e.hint) }
			})), e.values, {
				t: E,
				save: p(e.name)
			})
		})),
		...d.length ? [{
			title: E("cp.mods.legacy"),
			rows: [{ label: E("cp.mods.legacyHint") }, ...d]
		}] : [],
		...i ? [{ rows: [{ label: E("cp.mods.busy", { module: $.busy }) }] }] : [],
		...$.error ? [{ rows: [{
			label: E("cp.mods.error"),
			description: $.error
		}] }] : []
	];
}
function Vd(e) {
	if (!$.list && !$.error) return Ld(e), [{ rows: [{ label: E("cp.loading") }] }];
	let t = /* @__PURE__ */ new Map();
	for (let e of $.list ?? []) for (let n of e.credits ?? []) {
		let r = `${n.name}@${n.version}`, i = t.get(r) ?? {
			...n,
			modules: /* @__PURE__ */ new Set()
		};
		i.modules.add(Id(e.label) || e.name), t.set(r, i);
	}
	let n = [...t.values()].sort((e, t) => e.name.localeCompare(t.name));
	return n.length ? [{
		title: E("cp.credits.title"),
		content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, E("cp.credits.hint")), f("table", { class: "ls-cp-table" }, f("tr", {}, f("th", {}, E("cp.credits.library")), f("th", {}, E("cp.credits.license")), f("th", {}, E("cp.credits.usedBy"))), ...n.map((e) => f("tr", {}, f("td", {}, e.url ? f("a", {
			href: e.url,
			target: "_blank",
			rel: "noopener noreferrer"
		}, e.name) : f("b", {}, e.name), f("small", {}, [e.version, e.copyright].filter(Boolean).join(" · "))), f("td", {}, e.license), f("td", {}, [...e.modules].join(", "))))))
	}] : [{ rows: [{ label: E("cp.credits.none") }] }];
}
function Hd({ rerender: e } = {}) {
	return !xd() || !h.connected ? null : {
		get label() {
			return E("cp.label");
		},
		get description() {
			return E("cp.description");
		},
		reload: Sd,
		subtabs: [
			{
				id: "limits",
				get label() {
					return E("cp.limits.label");
				},
				sections: () => Od(e)
			},
			{
				id: "quotas",
				get label() {
					return E("cp.quota.label");
				},
				sections: () => kd(e)
			},
			{
				id: "running",
				get label() {
					return E("cp.running.label");
				},
				sections: () => Ad(e)
			},
			{
				id: "hardware",
				get label() {
					return E("cp.hw.label");
				},
				sections: () => Fd(e)
			},
			{
				id: "modules",
				get label() {
					return E("cp.mods.label");
				},
				sections: () => Bd(e)
			},
			{
				id: "credits",
				get label() {
					return E("cp.credits.label");
				},
				sections: () => Vd(e)
			}
		]
	};
}
// app/LogicStudioApp.js
function Ud({ args: e, openWindow: t } = {}) {
	if (kl.use(t), Wd(e)) return Gd(e);
	let n = new Xd(t);
	return e?.file && d.exists(e.file) && n.open(e.file), e?.open === "market" && n.openMarket?.(e.module), n.win.on("launch", (e) => {
		Wd(e) ? Gd(e, { keep: !0 }) : e?.open === "market" ? n.openMarket?.(e.module) : e?.file && d.exists(e.file) && n.open(e.file);
	}), n.win;
}
var Wd = (e) => !!(e && (e.file && Jd(e.file) || e.open === "console" || e.open === "program"));
function Gd(e, { keep: t = !1 } = {}) {
	if (e.file && Jd(e.file) ? kl.runApp(e.file) : e.open === "console" && typeof e.id == "string" ? kl.openConsole(e.id, typeof e.console == "string" ? e.console : null) : e.open === "program" && typeof e.id == "string" && kl.openMain(e.id), t) return null;
	let n = new a({
		title: E("app.name"),
		icon: "blocks",
		width: 280,
		height: 120
	});
	return setTimeout(() => n.emit("close"), 0), n;
}
var Kd = 0, qd = !1, Jd = (e) => d.get(e)?.name.toLowerCase().endsWith(".lsapp"), Yd = (e) => d.get(e)?.name.toLowerCase().endsWith(".lstpl"), Xd = class {
	win;
	openWindow;
	ws = null;
	catalog = null;
	tabs = [];
	active = null;
	paletteWindow = null;
	#e = new AbortController();
	#t = ++Kd;
	constructor(e) {
		this.openWindow = e, this.win = new a({
			title: E("app.name"),
			icon: "blocks",
			width: 1240,
			height: 760,
			minWidth: 760,
			minHeight: 480
		}), this.win.el.dataset.pan = "native", this.win.getState = () => ({ file: this.ws ? this.ws.projectFile ?? this.ws.single : null }), this.win.canClose = () => this.canClose();
		let t = gu(this), n = () => {
			this.palette?.render(), this.paletteWindow?.render();
		}, r = () => this.refreshBar();
		P.on("change", n), V.on("change", n), ds.on("change", r), this.win.on("destroy", () => {
			this.#e.abort(), t(), this.runner?.stop(), this.dock.destroy(), this.market?.win.emit("close");
			for (let e of this.tabs) e.bar?.destroy();
			P.off("change", n), V.off("change", n), ds.off("change", r);
		}), this.tabBar = new bt({
			t: E,
			signal: this.#e.signal,
			label: E("tabs.label"),
			newButton: !1,
			reorder: !0
		}), this.tabBar.on("select", (e) => this.show(e)), this.tabBar.on("close", (e) => this.closeTab(e)), this.tabBar.on("move", ({ key: e, index: t }) => {
			let n = this.tabs.findIndex((t) => t.key === e), [r] = this.tabs.splice(n, 1);
			this.tabs.splice(t, 0, r), this.renderTabs();
		}), this.barHost = f("div", { class: "ls-barhost" }), this.center = f("div", { class: "ls-center" }), this.dock = this.panels = new dc(this), this.explorer = new Ka(this), this.palette = new cs(this), this.inspector = new Js(this), this.#n(), this.bottom = new Xs(this), this.runner = new kc(this), this.status = f("div", { class: "ls-sbar" });
		let i = (e) => this.dock.side(e);
		this.main = f("div", { class: "ls-main" }, this.tabBar.el, this.barHost, this.center, i("bottom").el), this.root = f("div", { class: "ls lgc-scope ls-ide" }, f("div", { class: "ls-work" }, i("left").el, i("left").grip, this.main, i("right").grip, i("right").el), this.status), this.win.body.append(this.root), ot(this.root, H.get().typeColors), this.home = new fu(this), this.explorer.render(), this.bottom.render(), this.tabs.push({
			key: "home",
			kind: "home",
			label: E("tabs.home"),
			view: this.home
		}), this.show("home"), setTimeout(() => {
			this.win.el.isConnected && this.dock.start();
		}, 0), this.#o(), this.loadCatalog(), P.refresh(), qd || (qd = !0, Dl());
	}
	get uid() {
		return this.#t;
	}
	#n() {
		this.dock.register({
			id: "project",
			orientation: "vertical",
			dock: "left",
			order: 10,
			icon: "folder",
			title: () => E("left.project"),
			mount: (e) => {
				e.append(this.explorer.el);
			}
		}), this.dock.register({
			id: "palette",
			orientation: "vertical",
			dock: "left",
			order: 20,
			icon: "blocks",
			title: () => E(this.current?.kind === "window" ? "left.components" : "left.blocks"),
			lazyWindow: !0,
			detach: {
				open: (e) => this.#i(e),
				focus: () => this.paletteWindow && !this.paletteWindow.closed && this.openWindow(this.paletteWindow.win, `logicstudio-palette:${this.#t}`)
			},
			mount: (e, t) => {
				e.append(this.palette.el), t.on("show", () => this.palette.render());
			}
		}), this.dock.register({
			id: "inspector",
			orientation: "vertical",
			dock: "right",
			order: 10,
			icon: "slider",
			title: () => E("inspector.title"),
			mount: (e, t) => {
				e.append(this.inspector.el), this.inspector.panel = t, t.on("show", () => this.inspector.render());
			}
		});
	}
	openMarket(e = null) {
		return wl(this, e);
	}
	async loadCatalog() {
		try {
			this.catalog = await w.catalog({ fresh: !0 }), this.limits = (await w.status()).limits, this.components = await w.allComponents(), this.engineError = null;
		} catch (e) {
			this.catalog = { packages: [] }, this.components = /* @__PURE__ */ new Map(), this.engineError = e.message;
		}
		for (let e of this.tabs) e.view?.setCatalog?.(this.catalog);
		this.palette.render(), this.paletteWindow?.render(), this.renderStatus();
	}
	blockDef(e) {
		for (let t of this.catalog?.packages ?? []) {
			let n = t.blocks.find((t) => t.type === e);
			if (n) return n;
		}
		return null;
	}
	componentDef(e) {
		for (let t of this.catalog?.packages ?? []) {
			let n = t.components.find((t) => t.type === e);
			if (n) return n;
		}
		return null;
	}
	label(e) {
		return e?.label?.[T.lang] ?? e?.label?.en ?? e?.type ?? "";
	}
	itemDef(e, t) {
		if (String(e).startsWith("tpl:")) {
			let t = P.get(e.slice(4));
			return t && !t.broken ? Fa(t) : null;
		}
		if (String(e).startsWith("custom:")) {
			let t = V.get(e.slice(7));
			return t ? ao(this, t) : null;
		}
		return t === "components" ? this.componentDef(e) : this.blockDef(e);
	}
	showDoc(e) {
		return qo(this, e);
	}
	docOfSelection() {
		let e = this.current;
		if (e?.kind === "schema") {
			let t = e.view.selection;
			return t.blocks.length === 1 ? Jo(this, e.view.doc.block(t.blocks[0]), (t) => e.view.componentOf(t)) : t.groups?.length ? "ide/groups" : e.view.test ? "ide/tests" : t.links.length ? "ide/links" : "ide/schemas";
		}
		return e?.kind === "test" || e?.kind === "report" ? "ide/tests" : e?.kind === "script" ? e.view.block?.type ?? "ide/scripts" : e?.kind === "window" ? (e.view.selected && e.view.doc.find(e.view.selected)?.node)?.type ?? "ide/windows" : e?.kind === "map" ? "ide/projects" : "ide/index";
	}
	renderStatus() {
		let e = this.current, t = [];
		this.engineError ? t.push(f("span", { class: "ls-eng off" }, E("status.noEngine"))) : t.push(f("span", { class: "ls-eng" }, E("status.engine", { n: (this.catalog?.packages ?? []).length }))), e?.view?.statusText && t.push(f("span", {}, e.view.statusText())), this.runner.program ? t.push(f("span", { class: "ls-run-st" }, this.runner.statusText())) : this.runner.result && t.push(f("span", { class: "ls-run-st" }, this.runner.result)), t.push(f("span", { class: "sp" })), this.ws && t.push(f("span", {}, this.ws.project ? E("status.project", { name: this.ws.name }) : E("status.single"))), this.status.replaceChildren(...t);
	}
	async open(e) {
		if (Yd(e)) {
			await Ha(this, e);
			return;
		}
		if (!await this.canClose()) return;
		let t = e, n = d.get(e);
		if (/\.(lsui|lstest|lsrep)$/.test(n?.name.toLowerCase() ?? "")) {
			let e = Zd(n.parent), r = n.name.toLowerCase().endsWith(".lsui");
			if (!e) {
				await y(this.win, {
					icon: "warning",
					title: E(r ? "open.uiAlone" : "open.testAlone"),
					text: E(r ? "open.uiAloneText" : "open.testAloneText")
				});
				return;
			}
			t = e;
		}
		try {
			let r = await jt.open(t);
			this.setWorkspace(r);
			let i = n?.name.toLowerCase() ?? "";
			i.endsWith(".lsui") ? this.openElement("windows", r.relative(e)) : i.endsWith(".lstest") ? this.openElement("tests", r.relative(e)) : i.endsWith(".lsrep") ? this.openReport(e) : r.single ? this.openElement("schemas", d.get(r.single).name) : this.openMap(), $d.add(t);
		} catch (e) {
			await y(this.win, {
				icon: "error",
				title: E("open.failed"),
				text: e.message
			});
			return;
		}
		try {
			await El(this.win, await this.ws.documents()) && await this.loadCatalog();
		} catch (e) {
			console.warn("[logicstudio] missing modules:", e);
		}
	}
	setWorkspace(e) {
		this.runner.stop();
		for (let e of this.tabs.filter((e) => e.kind !== "home")) e.view?.destroy?.(), e.bar?.destroy();
		this.tabs = this.tabs.filter((e) => e.kind === "home"), this.ws = e, V.refresh(e), e.on("dirty", () => {
			this.renderTabs(), this.refreshBar();
		}), e.on("change", () => {
			this.explorer.render(), this.inspector.render();
		}), e.project?.on("change", () => this.bottom.render()), this.win.setTitle(E("app.name"), e.name), this.dock.retitle(), this.explorer.render(), this.bottom.render(), this.renderTabs();
	}
	async newProject(e = null) {
		let t = await id(this, e);
		if (!t) return;
		let n = Qd(d.root, E("new.folder"));
		try {
			let e = t.template ? await Pr(n, t.name, await P.read(t.template)) : await jt.create(n, t.name, t.type);
			await this.open(e);
		} catch (e) {
			await y(this.win, {
				icon: "error",
				title: E("explorer.failed"),
				text: e.message
			});
		}
	}
	async openProjectPicker() {
		let e = await pe(this.openWindow, {
			title: E("open.pick"),
			exts: [
				"lsproj",
				"lsch",
				"lstpl"
			]
		});
		e && await this.open(e.id ?? e);
	}
	async openElement(e, t) {
		let n = `${e}:${t}`;
		if (this.tabs.some((e) => e.key === n)) this.show(n);
		else try {
			let r = await this.ws.doc(t);
			if (e === "tests") {
				this.tabs.push({
					key: n,
					kind: "test",
					label: r.data.name,
					path: t,
					view: new Xc(this, r, t),
					doc: r
				}), r.on("change", () => {
					let e = this.tabs.find((e) => e.key === n);
					e && (e.label = r.data.name), this.renderTabs();
				}), this.show(n);
				return;
			}
			let i = this.ws.single ? r.data.name : this.ws.nameOf(e, t) ?? (e === "windows" ? this.ws.testWindows().find((e) => e.path === t)?.name : null) ?? t, a = e === "schemas" ? new fs(this, r, i) : new Us(this, r, i);
			this.tabs.push({
				key: n,
				kind: e === "schemas" ? "schema" : "window",
				label: i,
				path: t,
				view: a,
				doc: r
			}), r.on("change", () => this.renderTabs()), this.runner.attachTab(this.tabs.at(-1)), this.show(n), this.#a();
		} catch (e) {
			await y(this.win, {
				icon: "error",
				title: E("open.failed"),
				text: e.message
			});
		}
	}
	openScript(e, t) {
		let n = this.tabs.find((t) => t.view === e);
		if (!n) return;
		let r = `script:${n.key}:${t}`;
		if (this.tabs.some((e) => e.key === r)) {
			this.show(r);
			return;
		}
		let i = new hs(this, e, t);
		this.tabs.splice(this.tabs.indexOf(n) + 1, 0, {
			key: r,
			kind: "script",
			label: E("script.tab", { name: i.title }),
			path: n.path,
			view: i,
			doc: n.doc,
			owner: n.owner,
			parent: n.key
		});
		let a = () => {
			let e = this.tabs.find((e) => e.key === r);
			e && (e.label = E("script.tab", { name: i.title }), this.renderTabs());
		};
		n.doc.on("change", a), i.offDoc = () => n.doc.off("change", a), this.show(r), requestAnimationFrame(() => i.focus());
	}
	editorOf(e, t) {
		return this.tabs.find((n) => n.key === `${e}:${t}`)?.view ?? null;
	}
	newTest() {
		return Na(this);
	}
	async openTestSchema(e, t, { model: n = !1 } = {}) {
		let r = `testschema:${e}:${n ? "model:" : ""}${t}`;
		if (this.tabs.some((e) => e.key === r)) this.show(r);
		else try {
			let i = await this.ws.doc(e), a = await new ka(this, i, e, t, { model: n }).init(), o = new fs(this, a.doc, t, { test: a });
			this.tabs.push({
				key: r,
				kind: "schema",
				label: E("test.tabLabel", {
					name: t,
					test: i.data.name
				}),
				path: e,
				schema: t,
				view: o,
				doc: a.doc,
				owner: i
			}), i.on("change", () => this.renderTabs()), this.runner.attachTab(this.tabs.at(-1)), this.show(r), this.#a();
		} catch (e) {
			await y(this.win, {
				icon: "error",
				title: E("open.failed"),
				text: e.message
			});
		}
	}
	async openReport(e) {
		let t = `report:${e}`;
		if (this.tabs.some((e) => e.key === t)) this.show(t);
		else try {
			let n = await new vl(this, e).load();
			this.tabs.push({
				key: t,
				kind: "report",
				label: n.title,
				view: n
			}), this.show(t);
		} catch (e) {
			await y(this.win, {
				icon: "error",
				title: E("open.failed"),
				text: e.message
			});
		}
	}
	openMap() {
		this.ws?.project && (this.tabs.some((e) => e.key === "map") || this.tabs.splice(+(this.tabs[0]?.kind === "home"), 0, {
			key: "map",
			kind: "map",
			label: E("tabs.map", { name: this.ws.name }),
			view: new Ks(this)
		}), this.show("map"));
	}
	openHome() {
		this.tabs.some((e) => e.kind === "home") || this.tabs.unshift({
			key: "home",
			kind: "home",
			label: E("tabs.home"),
			view: this.home
		}), this.show("home");
	}
	get current() {
		return this.tabs.find((e) => e.key === this.active) ?? null;
	}
	show(e) {
		let t = this.tabs.find((t) => t.key === e);
		t && (this.current?.view?.hide?.(), this.active = e, this.center.replaceChildren(t.view.el), t.kind !== "home" && (t.bar ??= Bu(this, t)), this.barHost.replaceChildren(...t.bar ? [t.bar.el] : []), t.view.show?.(), this.renderTabs(), this.refreshBar(), this.renderLeft(), this.inspector.render(), this.renderStatus());
	}
	async closeTab(e) {
		let t = this.tabs.find((t) => t.key === e);
		if (!t) return;
		if (t.doc?.dirty && !t.owner && t.kind !== "script") {
			let e = await y(this.win, {
				icon: "warning",
				title: E("close.unsaved", { name: t.label }),
				text: E("close.unsavedText"),
				buttons: [
					"cancel",
					{
						value: "discard",
						label: E("close.discard"),
						danger: !0
					},
					{
						value: "save",
						label: E("common.save"),
						primary: !0
					}
				]
			});
			if (!e || e === "cancel") return;
			e === "save" && await this.ws.save(t.doc);
		}
		t.kind !== "home" && (t.view.destroy?.(), t.view.offDoc?.(), t.bar?.destroy());
		for (let t of this.tabs.filter((t) => t.parent === e)) t.view.destroy?.(), t.view.offDoc?.(), t.bar?.destroy(), this.tabs.splice(this.tabs.indexOf(t), 1);
		let n = this.tabs.indexOf(t);
		this.tabs.splice(n, 1), this.active === e ? this.tabs.length ? this.show(this.tabs[Math.max(0, n - 1)].key) : this.#r() : this.renderTabs();
	}
	#r() {
		this.current?.view?.hide?.(), this.active = null, this.barHost.replaceChildren(), this.center.replaceChildren(f("div", { class: "ls-notabs" }, f("p", {}, E("empty.text")), o({
			label: E("tb.home"),
			icon: m("home"),
			onClick: () => this.openHome()
		}))), this.renderTabs(), this.refreshBar(), this.renderLeft(), this.inspector.render(), this.renderStatus();
	}
	renderTabs() {
		this.tabBar.render(this.tabs.map((e) => ({
			key: e.key,
			label: e.label,
			icon: e.kind === "script" ? "code" : e.owner ? "check" : {
				home: "home",
				map: "grid",
				schema: "blocks",
				window: "window",
				test: "check",
				report: "chart"
			}[e.kind],
			dirty: e.kind === "map" ? !!this.ws?.project?.dirty : e.owner ? !!e.owner.dirty : !!e.doc?.dirty
		})), this.active);
	}
	get currentDoc() {
		let e = this.current;
		return e?.doc ?? (e?.kind === "map" ? this.ws?.project : null);
	}
	refreshBar() {
		let e = this.current;
		e?.view?.setLimits?.(this.limits ?? {});
		let t = this.currentDoc;
		t?.history && !t._lsHistory && (t._lsHistory = !0, t.history.on("change", () => this.refreshBar())), Hu(this, e);
	}
	recentFiles() {
		return $d.list();
	}
	renderLeft() {
		this.dock.render(), this.dock.isShown("palette") && this.palette.render(), this.paletteWindow?.render();
	}
	get paletteInWindow() {
		return this.dock.placeOf("palette") === "window";
	}
	#i(e) {
		let t = this.paletteWindow = new as(this, { redock: () => this.dock.redock(e.key) });
		t.win.on("destroy", () => {
			this.paletteWindow === t && (this.paletteWindow = null, this.refreshBar());
		});
		let n = t.at;
		return this.openWindow(t.win, `logicstudio-palette:${this.#t}`, n ? { at: n } : {}), t.win;
	}
	togglePalette() {
		this.dock.toggle("palette");
	}
	#a() {
		this.dock.isDetached("palette") && H.get().autoOpen && this.dock.reveal("palette", { unhide: !0 });
	}
	reveal(e, t) {
		this.dock.reveal(e === "right" ? "inspector" : e, t);
	}
	showPalette() {
		this.dock.open("palette");
	}
	colorize(e) {
		ot(e, H.get().typeColors);
	}
	get linkDisplay() {
		let e = H.get();
		return {
			display: {
				portValues: e.portValues,
				linkValues: e.linkValues,
				arrows: e.linkArrows,
				flow: e.linkFlow
			},
			typeColors: e.typeColors
		};
	}
	setLinkPrefs(e) {
		H.set(e), this.applyLinkPrefs(), this.refreshBar();
	}
	applyLinkPrefs() {
		let { display: e, typeColors: t } = this.linkDisplay;
		ot(this.root, t);
		for (let e of this.dock.windowRoots()) ot(e, t);
		this.paletteWindow && !this.paletteWindow.closed && this.paletteWindow.applyPrefs();
		for (let n of this.tabs) {
			let r = n.kind === "schema" || n.kind === "map" ? n.view?.canvas : null;
			r && (r.setDisplay(e), r.setTypeColors(t));
		}
		this.runner.live?.values(e.portValues || e.linkValues);
	}
	applyPrefs() {
		this.paletteWindow && !this.paletteWindow.closed && this.paletteWindow.applyPrefs();
		for (let e of this.tabs) e.bar && Vu(this, e);
		this.applyLinkPrefs(), this.refreshBar();
	}
	async saveAll() {
		if (this.ws) {
			try {
				await this.ws.saveAll();
			} catch (e) {
				await y(this.win, {
					icon: "error",
					title: E("save.failed"),
					text: e.message
				});
			}
			this.renderTabs(), this.refreshBar();
		}
	}
	async canClose() {
		if (!this.ws?.dirty) return !0;
		let e = await y(this.win, {
			icon: "warning",
			title: E("close.project", { name: this.ws.name }),
			text: E("close.unsavedText"),
			buttons: [
				"cancel",
				{
					value: "discard",
					label: E("close.discard"),
					danger: !0
				},
				{
					value: "save",
					label: E("close.saveAll"),
					primary: !0
				}
			]
		});
		return !e || e === "cancel" ? !1 : (e === "save" && await this.saveAll(), !0);
	}
	#o() {
		this.win.el.addEventListener("keydown", (e) => {
			let t = e.ctrlKey || e.metaKey;
			if (((e.key === "F5" || e.key === "F1") && !t && !e.altKey || e.key === "F5" && e.ctrlKey) && e.preventDefault(), /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? "")) return;
			let n = this.currentDoc;
			t && !e.shiftKey && e.key.toLowerCase() === "z" ? (e.preventDefault(), n?.history.undo()) : t && (e.key.toLowerCase() === "y" || e.shiftKey && e.key.toLowerCase() === "z") && (e.preventDefault(), n?.history.redo());
		}, { signal: this.#e.signal });
	}
};
function Zd(e) {
	for (let t = e; t; t = d.get(t)?.parent) {
		let e = d.children(t).find((e) => e.type === "file" && e.name.toLowerCase().endsWith(".lsproj"));
		if (e) return e.id;
		if (t === d.root) break;
	}
	return null;
}
function Qd(e, t) {
	return d.children(e).find((e) => e.type === "folder" && e.name.toLowerCase() === t.toLowerCase())?.id ?? d.create(e, {
		type: "folder",
		name: t
	}).id;
}
var $d = {
	list: () => (S.get("logicstudio.recent", []) ?? []).filter((e) => typeof e == "string" && d.exists(e)),
	add(e) {
		S.set("logicstudio.recent", [e, ...this.list().filter((t) => t !== e)].slice(0, 10));
	}
};
export { Ud as default, Hd as panel, $d as recent };
