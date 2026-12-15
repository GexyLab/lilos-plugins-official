import * as e from "/host/sdk.js";
import { Emitter as t, Ribbon as n, SettingsWindow as r, UndoStack as i, Window as a, actionButton as o, appIcon as s, busyButton as c, chart as l, checkbox as u, fs as d, h as f, icon as p, kernel as m, kernelModules as h, locale as g, markdown as _, messageBox as v, notifications as y, openMenu as b, radios as ee, resizeHandle as te, segmented as ne, selectField as x, selectionGesture as re, shortcutField as ie, shortcuts as S, slider as ae, storage as C, swatches as oe, textField as w, toggle as se, trackDrag as ce } from "/host/sdk.js";
import { launch as le, openFile as ue, pickFile as de } from "/host/system.js";
// app/lib/engine.js
var fe = "logicstudio-engine", pe = class extends t {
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
}, T = new class extends t {
	#e = null;
	#t = /* @__PURE__ */ new Map();
	#n = null;
	get available() {
		return m.connected;
	}
	get #r() {
		return this.#n ??= m.module(fe);
	}
	#i(e, t, n) {
		let r = new URLSearchParams(Object.entries(n).filter(([, e]) => e != null && e !== "")).toString();
		return r ? m.request(e, `/modules/${fe}${t}?${r}`) : this.#r.request(e, t);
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
	control(e, t) {
		return this.#r.request("POST", `/programs/${encodeURIComponent(e)}/control`, t);
	}
	ide(e, t) {
		return import(
			/* @vite-ignore */
			`/api/modules/${fe}/ide/${encodeURIComponent(e)}?v=${encodeURIComponent(t ?? "")}`
);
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
		return new pe(this.#r.channel(`/live/${e}`));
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
		screenshotUrl: (e, t = 0, n = "") => `/api/modules/${fe}/market/screenshot?${new URLSearchParams({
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
			let e = `/api/modules/${fe}/components/${encodeURIComponent(t.name)}?v=${encodeURIComponent(t.version)}`;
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
function me(t, n) {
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
var E = me("logicstudio", {
	en: /* @__PURE__ */ JSON.parse("{\"strings\":{\"@name\":\"Logic Studio IDE\",\"@description\":\"Logic blocks linked together, as in OpenBack: schemas, projects with windows made of UI components, consoles. The engine runs them in lilOS, also with lilOS closed; the Marketplace installs the modules of blocks.\",\"app.name\":\"Logic Studio IDE\",\"tabs.label\":\"Open editors\",\"tabs.home\":\"Home\",\"tabs.map\":\"{name} · Map\",\"left.project\":\"Project\",\"left.blocks\":\"Blocks\",\"left.components\":\"Components\",\"left.resize\":\"Resize the panel\",\"side.collapse\":\"Fold the sidebar\",\"side.expand\":\"Unfold the sidebar\",\"block.obsolete\":\"Obsolete block: it still works, but it is no longer in the list of blocks.\",\"common.save\":\"Save\",\"common.create\":\"Create\",\"common.ok\":\"OK\",\"tb.undo\":\"Undo\",\"tb.redo\":\"Redo\",\"tb.test\":\"Test\",\"tb.stop\":\"Stop\",\"tb.activate\":\"Activate\",\"tb.map\":\"Map\",\"tb.home\":\"Home\",\"empty.text\":\"No open tabs.\",\"tb.options\":\"Project options\",\"tb.fit\":\"Fit\",\"tb.zoomIn\":\"Zoom in\",\"tb.zoomOut\":\"Zoom out\",\"tb.zoomReset\":\"Actual size\",\"tb.align\":\"Align\",\"align.left\":\"Left edges\",\"align.center\":\"Centres (horizontally)\",\"align.right\":\"Right edges\",\"align.spreadX\":\"Spread horizontally\",\"align.top\":\"Top edges\",\"align.middle\":\"Middles (vertically)\",\"align.bottom\":\"Bottom edges\",\"align.spreadY\":\"Spread vertically\",\"status.engine\":\"Logic Studio Engine · {n} modules\",\"status.noEngine\":\"The engine does not answer\",\"status.project\":\"Project {name}\",\"status.single\":\"A schema alone\",\"status.schema\":\"Blocks {blocks} / {maxBlocks} · links {links} / {maxLinks} · {zoom}%\",\"status.map\":\"{schemas} schemas · {windows} windows · {links} links between schemas\",\"open.uiAlone\":\"This window is not in a project\",\"open.uiAloneText\":\"A window (.lsui) opens with its project: no .lsproj was found in its folder or above.\",\"open.failed\":\"It could not be opened\",\"open.pick\":\"Open a project or a schema\",\"new.title\":\"New project\",\"new.text\":\"The project is a folder in «{folder}», with the folders schemi, ui and risorse.\",\"new.folder\":\"Logic Studio\",\"new.name\":\"Name\",\"new.default\":\"My project\",\"new.create\":\"Create\",\"close.unsaved\":\"«{name}» has changes not saved\",\"close.unsavedText\":\"If you do not save them, they are lost.\",\"close.discard\":\"Do not save\",\"close.project\":\"The project «{name}» has changes not saved\",\"close.saveAll\":\"Save all\",\"save.failed\":\"Saving failed\",\"ws.gone\":\"The file is not there any more\",\"ws.notLogic\":\"It is not a project (.lsproj) or a schema (.lsch) of Logic Studio\",\"ws.noName\":\"The project needs a name\",\"ws.missingFile\":\"The file {path} is missing\",\"ws.nameTaken\":\"The project already has an element called «{name}»\",\"ws.newFolder\":\"New folder\",\"explorer.none\":\"Open or create a project from Home.\",\"group.schemas\":\"Schemas\",\"group.windows\":\"Windows\",\"group.resources\":\"Resources\",\"explorer.new.schemas\":\"New schema\",\"explorer.new.windows\":\"New window\",\"explorer.new.resources\":\"Add a resource\",\"explorer.newFolder\":\"New folder\",\"explorer.open\":\"Open\",\"explorer.rename\":\"Rename\",\"explorer.remove\":\"Remove\",\"explorer.makeMain\":\"Make it the main window\",\"explorer.main\":\"Main window: opens from the apps menu\",\"explorer.unsaved\":\"Not saved\",\"explorer.name\":\"Name\",\"explorer.badName\":\"A name without / \\\\ : * ? \\\" < > |\",\"explorer.failed\":\"It could not be done\",\"explorer.removeItem\":\"Remove «{name}»?\",\"explorer.removeItemText\":\"It goes to the trash. Its links in the project are removed.\",\"explorer.removeFolder\":\"Remove the folder «{name}»?\",\"explorer.removeFolderText\":\"It goes to the trash with everything inside.\",\"entry.none\":\"Opens only from other windows of the app\",\"entry.file\":\"Opens a type of file\",\"entry.action\":\"Item in the menu of files\",\"entry.call\":\"Called by other apps\",\"entry.login\":\"When the user signs in\",\"entry.main\":\"Apps menu (main window)\",\"entry.extPlaceholder\":\"Extensions: csv, txt\",\"entry.label\":\"Label\",\"cat.blocks.value\":\"Values\",\"cat.blocks.constMath\":\"Math constants\",\"cat.blocks.constPhysics\":\"Physical constants\",\"cat.blocks.constAstro\":\"Astronomical constants\",\"cat.blocks.logic\":\"Logic\",\"cat.blocks.math\":\"Math\",\"cat.blocks.text\":\"Text\",\"cat.blocks.object\":\"Objects\",\"cat.blocks.list\":\"Lists\",\"cat.blocks.matrix\":\"Matrices\",\"cat.blocks.units\":\"Unit conversions\",\"cat.blocks.signal\":\"Signals\",\"cat.blocks.control\":\"Automatic control\",\"cat.blocks.geometry\":\"Geometry\",\"cat.blocks.trig\":\"Trigonometry\",\"cat.blocks.functions\":\"Functions\",\"cat.blocks.integrals\":\"Integrals\",\"cat.blocks.analysis\":\"Numerical analysis\",\"cat.blocks.hardware\":\"Hardware\",\"cat.blocks.time\":\"Time\",\"cat.blocks.console\":\"Console\",\"cat.blocks.schema\":\"Schema ports\",\"cat.blocks.ui\":\"UI components\",\"cat.blocks.lilos\":\"lilOS\",\"cat.blocks.net\":\"Network\",\"cat.blocks.db\":\"Databases\",\"cat.blocks.exception\":\"Exceptions\",\"cat.blocks.other\":\"Other\",\"cat.components.text\":\"Text\",\"cat.components.values\":\"Text and values\",\"cat.components.commands\":\"Commands\",\"cat.components.containers\":\"Containers\",\"cat.components.charts\":\"Charts\",\"cat.components.other\":\"Other\",\"cat.blocks.draw\":\"Drawing\",\"cat.components.draw\":\"Drawing\",\"menu.editText\":\"Write the text\",\"inspector.drawingHint\":\"A drawing on the schema: it has no ports and the program does not run it. Drag its corner to resize it; double click on it to write its text.\",\"field.themeColor\":\"theme colour\",\"field.pickColor\":\"Choose a colour\",\"palette.search\":\"Search…\",\"palette.empty\":\"No module installed\",\"palette.noMatch\":\"Nothing found\",\"palette.noEngine\":\"The engine of Logic Studio does not answer\",\"palette.collapse\":\"Collapse\",\"palette.expand\":\"Expand\",\"palette.collapseAll\":\"Collapse all\",\"palette.expandAll\":\"Expand all\",\"palette.collapseSubs\":\"Collapse the groups of this category\",\"palette.expandSubs\":\"Expand the groups of this category\",\"palette.otherSub\":\"Others\",\"port.error\":\"Exception\",\"block.missing\":\"The module is missing\",\"block.missingText\":\"This block ({type}) comes from a module that is not installed. Install it from the Marketplace, or remove the block.\",\"limit.blocks\":\"At most {n} blocks per schema\",\"menu.duplicate\":\"Duplicate\",\"menu.mirror\":\"Mirror\",\"menu.label\":\"Label…\",\"menu.labelText\":\"A name for this block, shown on it instead of its kind.\",\"menu.openWindow\":\"Open its window\",\"menu.removeBlock\":\"Remove the block\",\"menu.removeBlocks\":{\"one\":\"Remove the block\",\"other\":\"Remove {n} blocks\"},\"menu.removeLink\":\"Remove the link\",\"menu.addHere\":\"Add a block here\",\"menu.selectAll\":\"Select all\",\"inspector.title\":\"Properties\",\"inspector.nothing\":\"Nothing selected\",\"inspector.many\":{\"one\":\"1 block selected\",\"other\":\"{n} blocks selected\"},\"inspector.links\":{\"one\":\"1 link selected\",\"other\":\"{n} links selected\"},\"inspector.schema\":\"Schema\",\"inspector.name\":\"Name\",\"inspector.blocks\":\"Blocks\",\"inspector.schemaPorts\":\"Schema ports\",\"inspector.noSchemaPorts\":\"No ports: add a Parameter (schema input) or Return (schema output) block to link this schema to the others of the project.\",\"inspector.schemaHint\":\"Schemas of a project are linked only through their schema ports, in the map.\",\"inspector.label\":\"Label\",\"inspector.settings\":\"Settings\",\"inspector.ports\":\"Ports\",\"inspector.block\":\"Block\",\"inspector.inputs\":\"Inputs\",\"inspector.outputs\":\"Outputs\",\"inspector.addInput\":\"Add input\",\"inspector.addOutput\":\"Add output\",\"inspector.addedCount\":\"Added: {n} of {max}\",\"inspector.basePort\":\"Base port: it cannot be removed\",\"inspector.ofComponent\":\"of the component\",\"inspector.up\":\"Move up\",\"inspector.down\":\"Move down\",\"inspector.removePort\":\"Remove\",\"inspector.portSettings\":\"Settings of this port\",\"inspector.portSettingsClose\":\"Close the settings of this port\",\"inspector.hidePort\":\"Hide on the drawing\",\"inspector.showPort\":\"Show on the drawing\",\"inspector.linkedPort\":\"Linked: it cannot be hidden\",\"inspector.starts\":\"starts it\",\"inspector.startValue\":\"at start\",\"inspector.removeQ\":\"Remove the port «{name}»?\",\"inspector.removeLinks\":{\"one\":\"It has 1 link, which is removed too. Ctrl+Z puts them back.\",\"other\":\"It has {n} links, which are removed too. Ctrl+Z puts them back.\"},\"inspector.componentRemoveLinks\":{\"one\":\"It has 1 link in the schemas, which is removed too.\",\"other\":\"It has {n} links in the schemas, which are removed too.\"},\"inspector.componentPortsHint\":\"The added ports belong to the component in its window: every object of it in the schemas has them.\",\"inspector.aloneHint\":\"In a project, this port can be linked to other schemas in the map.\",\"inspector.projectLinks\":\"Links in the project\",\"inspector.noProjectLinks\":\"Not linked yet: link it in the map.\",\"inspector.unlink\":\"Unlink\",\"inspector.linkSetting\":\"Link: it becomes an input of the block\",\"inspector.unlinkSetting\":\"Unlink: a fixed setting again\",\"inspector.notLinkable\":\"This setting cannot be linked (a password, code, a console, a setting read only at the start, or the block does not allow it)\",\"inspector.settingLinked\":\"The value written here is the one at the start: while the program runs, the input «{name}» changes it\",\"inspector.settingInput\":\"The block's input «{name}» sets it while the program runs\",\"inspector.unlinkSettingQ\":\"Unlink «{name}»?\",\"inspector.unlinkShort\":\"Unlink\",\"inspector.secretSaved\":\"Saved, encrypted: type to change it\",\"inspector.secretEmpty\":\"Not set\",\"inspector.secretClear\":\"Clear\",\"inspector.secretFailed\":\"The password was not saved: {message}\",\"inspector.errEmpty\":\"Write a name: it cannot be empty\",\"inspector.errNumber\":\"Not a number: not saved\",\"inspector.errMin\":\"At least {min}: not saved\",\"inspector.errMax\":\"At most {max}: not saved\",\"inspector.errPortTaken\":\"There is already a port «{name}» in this schema\",\"inspector.inMap\":\"In the map\",\"inspector.component\":\"UI component\",\"inspector.componentAlone\":\"A schema alone has no windows.\",\"inspector.window\":\"Window\",\"inspector.componentName\":\"Component\",\"type.number\":\"number\",\"opt.type.number\":\"number\",\"type.bool\":\"Boolean\",\"opt.type.bool\":\"Boolean\",\"type.text\":\"text\",\"opt.type.text\":\"text\",\"type.object\":\"object\",\"opt.type.object\":\"object\",\"type.list\":\"list\",\"opt.type.list\":\"list\",\"type.matrix\":\"matrix\",\"opt.type.matrix\":\"matrix\",\"type.any\":\"any\",\"opt.type.any\":\"any\",\"type.pulse\":\"pulse\",\"opt.type.pulse\":\"pulse\",\"opt.op.eq\":\"a = b\",\"opt.op.ne\":\"a ≠ b\",\"opt.op.gt\":\"a > b\",\"opt.op.ge\":\"a ≥ b\",\"opt.op.lt\":\"a < b\",\"opt.op.le\":\"a ≤ b\",\"opt.op.min\":\"minimum\",\"opt.op.max\":\"maximum\",\"opt.op.avg\":\"average\",\"opt.op.abs\":\"absolute value\",\"opt.op.round\":\"round\",\"opt.op.floor\":\"round down\",\"opt.op.ceil\":\"round up\",\"opt.op.sqrt\":\"square root\",\"opt.op.neg\":\"change sign\",\"opt.op.sin\":\"sine\",\"opt.op.cos\":\"cosine\",\"opt.op.log\":\"natural log\",\"opt.op.exp\":\"exponential\",\"opt.op.upper\":\"UPPER CASE\",\"opt.op.lower\":\"lower case\",\"opt.op.trim\":\"trim spaces\",\"opt.op.length\":\"length\",\"opt.op.contains\":\"contains\",\"opt.op.replace\":\"replace\",\"opt.op.sum\":\"sum\",\"opt.level.normal\":\"normal\",\"opt.level.info\":\"information\",\"opt.level.warning\":\"warning\",\"opt.level.error\":\"error\",\"opt.format.text\":\"text\",\"opt.format.json\":\"readable JSON\",\"opt.kind.number\":\"number\",\"opt.kind.text\":\"text\",\"opt.kind.bool\":\"Boolean\",\"opt.kind.json\":\"JSON\",\"opt.kind.key\":\"a key\",\"opt.to.number\":\"number\",\"opt.to.text\":\"text\",\"opt.to.bool\":\"Boolean\",\"opt.to.json\":\"JSON text\",\"opt.to.parse\":\"from JSON text\",\"opt.order.asc\":\"ascending\",\"opt.order.desc\":\"descending\",\"opt.where.append\":\"at the end\",\"opt.where.prepend\":\"at the start\",\"kind.text\":\"text\",\"kind.number\":\"number\",\"kind.bool\":\"Boolean\",\"kind.key\":\"a key\",\"kind.test\":\"Test\",\"kind.active\":\"Active\",\"state.starting\":\"Starting\",\"state.running\":\"Running\",\"state.stopped\":\"Stopped\",\"state.failed\":\"Stopped by an error\",\"state.waiting\":\"Waiting for a module\",\"console.main\":\"Main\",\"console.mainHint\":\"The main console: it is always there and gets the exceptions no block handles\",\"console.asking\":\"Waiting for an answer\",\"console.add\":\"New console\",\"console.idle\":\"Test the project to see its consoles here.\",\"dock.detach\":\"Detach into a window\",\"dock.redock\":\"Dock again\",\"dock.redockHint\":\"Put this tab back in its sidebar\",\"dock.close\":\"Close tab\",\"dock.closeOthers\":\"Close the other tabs of this sidebar\",\"dock.toLeft\":\"Move to the left sidebar\",\"dock.toRight\":\"Move to the right sidebar\",\"dock.before\":\"Move before\",\"dock.after\":\"Move after\",\"dock.closedTabs\":\"Closed tabs\",\"dock.closed\":\"closed\",\"dock.news\":\"news\",\"dock.tabs\":\"Tabs\",\"dock.side.left\":\"Left sidebar\",\"dock.side.right\":\"Right sidebar\",\"dock.side.bottom\":\"Bottom sidebar\",\"dock.side.window\":\"In a window\",\"dock.reset\":\"Restore the default layout\",\"dock.refuseVertical\":\"Vertical tabs only\",\"dock.refuseHorizontal\":\"Horizontal tabs only\",\"dock.newWindow\":\"in a new window\",\"dock.deleteKey\":\"Delete\",\"console.remove\":\"Remove the console\",\"settings.panels.layout\":\"Layout of the tabs\",\"settings.panels.resetHint\":\"Every tab open again, each one in its sidebar of default (Blocks in its window), with the default widths.\",\"settings.panels.resetButton\":\"Restore\",\"console.hint\":\"Enter sends · Esc cancels\",\"problems.title\":\"Problems\",\"problems.none\":\"No problems\",\"problems.missingBlock\":\"The block {block} ({type}) comes from a module that is not installed\",\"problems.noWindow\":\"The block {block} stands for a component of the window «{window}», which is not there\",\"problems.noComponent\":\"The block {block} stands for the component «{component}», which is not there\",\"problems.noPortName\":\"A schema port has no name\",\"problems.noMain\":\"The project has windows but no main window\",\"run.testing\":\"Testing {time}\",\"run.saveFirst\":\"Save before activating?\",\"run.saveFirstText\":\"An active program runs the saved project.\",\"run.alreadyActive\":\"«{name}» is already active\",\"run.alreadyActiveText\":\"The active program stops and starts again with the project as it is now.\",\"run.replace\":\"Replace\",\"run.activated\":\"«{name}» is active\",\"run.activatedText\":\"It runs in lilOS also with this window and lilOS closed, until you stop it from Home.\",\"cat.blocks.program\":\"Program\",\"tb.args\":\"Arguments\",\"args.title\":\"Arguments of the tests\",\"args.text\":\"As if the program were run with lilos logic run FILE followed by these. Spaces separate them; put one with spaces between quotes.\",\"args.label\":\"Arguments\",\"args.placeholder\":\"e.g. report.csv --verbose --port=8080 -o \\\"My file.txt\\\"\",\"args.save\":\"Keep\",\"run.closed\":\"Closed by the program with the value {value}\",\"home.intro\":\"Logic blocks linked together: data go along the links and each block does something with them. A project groups schemas and windows; the engine runs it in lilOS.\",\"home.new\":\"New project\",\"home.open\":\"Open…\",\"home.recent\":\"Recent\",\"home.noRecent\":\"No project opened yet\",\"home.programs\":\"My programs\",\"home.noPrograms\":\"Nothing running: test a project, or activate it\",\"home.noEngine\":\"The engine of Logic Studio (module logicstudio-engine) is not installed or does not answer.\",\"home.appstore\":\"Open the AppStore\",\"home.colName\":\"Program\",\"home.colKind\":\"Kind\",\"home.colState\":\"State\",\"home.colSince\":\"Since\",\"home.openProject\":\"Open the project\",\"home.stop\":\"Stop\",\"home.forget\":\"Remove\",\"home.stopQ\":\"Stop «{name}»?\",\"home.stopText\":\"It does not start again with lilOS until you activate it again.\",\"home.usage\":\"What I use\",\"usage.active\":\"Active programs\",\"usage.tests\":\"Tests\",\"usage.net\":\"Network requests this minute\",\"usage.log\":\"Log\",\"usage.cpuMem\":\"At most {cpu}% of the CPU and {mem} MB of memory for all my programs.\",\"map.objectsIn\":\"{n} components · objects in {list}\",\"map.noObjects\":\"{n} components · no object in the schemas\",\"map.project\":\"Project\",\"map.main\":\"Main window\",\"map.links\":\"Links between schemas\",\"map.noLinks\":\"No links yet\",\"map.hint\":\"Drag from an output of a schema to an input of another to link them. Windows are reached through the objects of their components in the schemas.\",\"options.title\":\"Project options\",\"options.general\":\"General\",\"options.windows\":\"Windows\",\"options.consoles\":\"Consoles\",\"options.app\":\"The app and its windows\",\"options.name\":\"Name\",\"options.version\":\"Version\",\"options.versionHint\":\"Three numbers: 1.0.0\",\"options.description\":\"Description\",\"options.windowsHint\":\"lilOS opens the windows of the project. The main window is required: it opens from the apps menu.\",\"options.noWindows\":\"The project has no windows yet.\",\"options.main\":\"Main window\",\"options.mainHint\":\"It can be changed, never removed.\",\"options.window\":\"Window\",\"options.opensFrom\":\"Opens from\",\"options.unlinkedHint\":\"A window with no entry point opens only from another window of the app (a button with «Open a window»).\",\"options.consoleList\":\"Consoles of the project\",\"options.consoleName\":\"Name\",\"options.color\":\"Color\",\"options.keep\":\"Lines kept\",\"options.mainConsole\":\"fixed: renamed, never removed\",\"options.remove\":\"Remove\",\"options.removeHint\":\"Removing a console, its blocks write to the main one.\",\"options.newConsole\":\"Console {n}\",\"options.removeConsoleQ\":\"Remove the console «{name}»?\",\"options.outside\":\"Outside the IDE\",\"outside.all\":\"Show them all\",\"outside.all.hint\":\"each console opens in a window when the project starts\",\"outside.onInput\":\"Only when they ask for something\",\"outside.onInput.hint\":\"a console opens when an Input (readline) block waits\",\"outside.hidden\":\"Do not show them\",\"outside.hidden.hint\":\"nothing on screen: lines go to the log as «Copy to the log» says, questions get their default value\",\"outside.main\":\"All in the main console\",\"outside.main.hint\":\"one window, each line with the name of its console\",\"options.details\":\"Details\",\"options.closeAfter\":\"Close the console after the answer\",\"options.notify\":\"A notification when a console asks for something and the project has no windows open\",\"options.copyToLog\":\"Copy to the log of the project\",\"log.none\":\"nothing\",\"log.warnings\":\"warnings and errors\",\"log.all\":\"every line\",\"options.mainOpens\":\"With «All in the main console», the main one opens\",\"mainOpens.start\":\"when the project starts\",\"mainOpens.onInput\":\"when it asks for something\",\"options.consoleQuota\":\"Lines kept in memory count in your memory quota; lines copied to the log count in your log quota.\",\"options.appHint\":\"What the windows of the project share while it runs: also in the app made from it.\",\"options.keepValues\":\"A window opened again shows the last values at once\",\"options.keepValuesHint\":\"The engine keeps the last value sent to each component.\",\"options.syncCopies\":\"Copies of the same window stay in step\",\"options.syncCopiesHint\":\"The same window open on two devices shows the same values; a change on one shows on the other.\",\"options.commandsHint\":\"Buttons, switches and sliders send something only when someone uses them in an open window: nothing is pressed again when a window opens.\",\"status.window\":\"{n} components / {max} · {w} × {h}\",\"window.design\":\"Design\",\"window.preview\":\"Preview\",\"window.previewOf\":\"Preview\",\"window.window\":\"Window\",\"window.title\":\"Title\",\"window.width\":\"Width (px)\",\"window.height\":\"Height (px)\",\"window.resizable\":\"The user can resize it\",\"window.resize\":\"Drag to resize the window\",\"window.resizeHint\":\"Or drag the right edge, the bottom edge or the corner of the window. The size is that of its content, without the title bar.\",\"window.opening\":\"When it opens\",\"window.state\":\"State\",\"window.state.normal\":\"Normal\",\"window.state.maximized\":\"Maximized\",\"window.modal\":\"Dialog\",\"window.modalHint\":\"While it is open, the other windows of the app opened before it cannot be used: a click on them brings this one forward.\",\"window.onTop\":\"Always on top\",\"window.flag.modal\":\"Dialog\",\"window.flag.onTop\":\"On top\",\"window.opens\":\"Opens from\",\"window.hint\":\"Add components from the palette on the left: a click puts it into the container selected, dragging puts it where the blue line shows.\",\"window.missing\":\"This component ({type}) comes from a module that is not installed.\",\"window.portsHint\":\"← what a schema sets, → what the user does. The schemas reach the component through its object.\",\"window.object\":\"Objects in the schemas\",\"window.openObject\":\"Open it in the schema\",\"window.noObject\":\"No schema has its object yet: without it the component shows and does nothing.\",\"window.inSchema\":\"In the schema\",\"window.makeObject\":\"Make its object\",\"window.inOtherSchema\":\"Also in the schema\",\"window.makeObjectToo\":\"Put it in this schema too\",\"window.askTitle\":\"Where does the logic block of «{name}» go?\",\"window.askText\":\"Every UI component has its object in a schema: the other blocks of that schema link to it. You can also make it later in Properties.\",\"window.newSchema\":\"New schema…\",\"window.later\":\"Later\",\"window.remove\":\"Remove the component\",\"window.removeQ\":\"Remove the component?\",\"window.removeLinked\":\"Its objects in the schemas go too, and they are linked to other blocks: {list}. Those links will be removed.\",\"window.linkedOne\":\"«{schema}» (1 link)\",\"window.linkedMany\":\"«{schema}» ({n} links)\",\"limit.components\":\"At most {n} components per window\",\"action.none\":\"Nothing\",\"action.open\":\"Open a window\",\"action.close\":\"Close this window\",\"action.hint\":\"It also sends «pressed» to its object in the schema.\",\"opt.size.small\":\"small\",\"opt.size.normal\":\"normal\",\"opt.size.title\":\"title\",\"opt.align.start\":\"start\",\"opt.align.center\":\"center\",\"opt.align.end\":\"end\",\"opt.align.stretch\":\"stretch\",\"opt.variant.primary\":\"primary\",\"opt.variant.normal\":\"normal\",\"opt.variant.danger\":\"danger\",\"opt.color.green\":\"green\",\"opt.color.red\":\"red\",\"opt.color.yellow\":\"yellow\",\"opt.color.blue\":\"blue\",\"opt.fit.contain\":\"whole image\",\"opt.fit.cover\":\"fill the space\",\"opt.kind.date\":\"date\",\"opt.kind.time\":\"time\",\"opt.kind.datetime-local\":\"date and time\",\"opt.kind.file\":\"a file\",\"opt.kind.folder\":\"a folder\",\"opt.kind.line\":\"line\",\"opt.kind.space\":\"space\",\"home.openWindow\":\"Open its window\",\"tb.createApp\":\"Make app…\",\"app.title\":\"Make an app from «{name}»\",\"app.text\":\"The app has the windows of the project and uses the engine of this lilOS. For now it is not installed: it runs from its folder, only for you, while its windows are open.\",\"app.where\":\"The package goes into {folder}<id>: open its .lsapp file to run it again.\",\"app.folder\":\"Apps made\",\"app.id\":\"Id\",\"app.badId\":\"Lower-case letters, digits and -, starting with a letter\",\"app.version\":\"Version\",\"app.description\":\"Description\",\"app.icon\":\"Icon\",\"app.color\":\"Color\",\"app.color.green\":\"green\",\"app.color.blue\":\"blue\",\"app.color.violet\":\"violet\",\"app.color.teal\":\"teal\",\"app.color.orange\":\"orange\",\"app.color.red\":\"red\",\"app.create\":\"Make\",\"app.createRun\":\"Make and run\",\"app.done\":\"«{name}» is ready\",\"app.doneText\":\"The package is in {path}. Open its .lsapp file to run it.\",\"app.failed\":\"The app could not be made\",\"app.appName\":\"Name of the app\",\"kind.app\":\"App (not installed)\",\"kind.cli\":\"Command line\",\"tb.docs\":\"Documentation\",\"menu.docs\":\"Documentation\",\"menu.docsSchema\":\"Documentation of the schema editor\",\"menu.docsWindow\":\"Documentation of the window editor\",\"menu.openObject\":\"Show its object in the schema\",\"palette.add\":\"Add\",\"docs.title\":\"Logic Studio documentation\",\"docs.back\":\"Back (Alt+←)\",\"docs.forward\":\"Forward (Alt+→)\",\"docs.home\":\"Start page\",\"docs.search\":\"Search the documentation\",\"docs.contents\":\"Contents\",\"docs.loading\":\"Loading…\",\"docs.failed\":\"The page could not be read: {error}\",\"docs.missingTitle\":\"Page not found\",\"docs.missingType\":\"«{name}» ({type}) has no documentation page yet.\",\"docs.missing\":\"There is no page at «{address}».\",\"docs.packIndex\":\"Go to the module's page\",\"docs.ide\":\"Guide to the IDE\",\"docs.overview\":\"Overview\",\"docs.noResults\":\"Nothing found.\",\"group.run\":\"Run\",\"group.name\":\"Group\",\"group.blocks\":\"{n} blocks\",\"group.thread\":\"Thread\",\"group.collapse\":\"Collapse\",\"group.expand\":\"Expand\",\"group.runOff\":\"Nothing is linked to Run: the blocks of the group do not start\",\"group.runOn\":\"Run is linked ({n}): at every pulse the group starts again, from its blocks that go by themselves (such as Value)\",\"group.runInside\":\"Inside the group, Run sends its pulse to {n} ports\",\"group.make\":\"Group\",\"group.addTo\":\"Add to group\",\"group.takeOut\":\"Take out of the group\",\"group.rename\":\"Rename group\",\"group.threadToggle\":\"Run in a thread of its own\",\"group.ungroup\":\"Ungroup\",\"group.remove\":\"Remove the group and its blocks\",\"group.manySel\":\"{blocks} blocks and {groups} groups selected\",\"group.collapsedField\":\"Collapsed into one block\",\"group.threadField\":\"Run in a thread of its own\",\"group.threadHint\":\"The blocks of the group run apart from the rest of the program: a slow block does not slow down the others. Each thread has half of your memory quota.\",\"group.threadNo\":\"Schema inputs and outputs and UI objects cannot be in a group with a thread of its own: the engine refuses the schema.\",\"group.exposed\":\"Exposed ports\",\"group.noExposed\":\"No port exposed: nothing outside the group reaches its blocks.\",\"group.exposeHint\":\"To expose a port, link it from outside the group, or use the button beside its eye in the properties of the block.\",\"group.expose\":\"Expose outside the group\",\"group.unexpose\":\"Do not expose\",\"group.unexposeQ\":\"Stop exposing «{name}»?\",\"group.inGroup\":\"In the group «{name}»\",\"group.show\":\"Show the group\",\"settings.loading\":\"Reading…\",\"settings.noEngine\":\"The engine of Logic Studio (module logicstudio-engine) is not installed or does not answer.\",\"settings.mine.label\":\"My use\",\"settings.mine.usage\":\"What my programs use\",\"settings.mine.programs\":\"My programs\",\"settings.admin.title\":\"Administration\",\"settings.admin.where\":\"Limits, quotas, everybody's programs and hardware\",\"settings.admin.whereHint\":\"What administrators decide for every user of Logic Studio is in Control Panel → Logic Studio.\",\"settings.admin.open\":\"Open Control Panel\",\"settings.active\":\"Active programs\",\"settings.activeHint\":\"They run also with lilOS closed.\",\"settings.tests\":\"Tests running\",\"settings.testsHint\":\"A test stops by itself after {min} minutes.\",\"settings.net\":\"Network requests this minute\",\"settings.log\":\"Log\",\"settings.cpuMem\":\"CPU and memory\",\"settings.cpuMemValue\":\"at most {cpu}% · {mem} MB\",\"settings.noPrograms\":\"No programs\",\"settings.program\":\"Program\",\"settings.kind\":\"Kind\",\"settings.state\":\"State\",\"settings.since\":\"Since\",\"settings.kind.test\":\"Test\",\"settings.kind.active\":\"Active\",\"settings.state.starting\":\"Starting\",\"settings.state.running\":\"Running\",\"settings.state.stopped\":\"Stopped\",\"settings.state.failed\":\"Stopped by an error\",\"settings.state.waiting\":\"Waiting for a module\",\"settings.stop\":\"Stop\",\"settings.stopConfirm\":\"Stop it\",\"settings.forget\":\"Remove\",\"settings.packages.label\":\"Modules\",\"settings.packages.title\":\"Modules of blocks and components\",\"settings.packages.counts\":\"{blocks} blocks · {components} components\",\"settings.packages.more\":\"More modules\",\"settings.packages.moreHint\":\"New blocks and components come with Logic Studio modules: install them from the Marketplace.\",\"settings.kind.app\":\"App (not installed)\",\"settings.kind.cli\":\"Command line\",\"settings.title\":\"Logic Studio settings\",\"settings.mine.description\":\"What your programs use of your quota, and your programs.\",\"settings.packages.description\":\"The modules of blocks and components you see: yours and those installed for everybody.\",\"home.settings\":\"Settings\",\"pw.foot\":\"Click: add · Drag into the editor · F1: help\",\"pw.searchIn\":\"Search in {group}…\",\"pw.searchAllBlocks\":\"Search all blocks…\",\"pw.searchAllComponents\":\"Search all components…\",\"pw.scopeGroup\":\"Searches only in {group}\",\"pw.scopeAll\":\"Searches everywhere\",\"pw.groups\":\"Groups\",\"pw.count\":\"{groups} groups · {items}\",\"pw.open\":\"Open ›\",\"pw.noMatch\":\"Nothing matches «{q}»\",\"pw.noMatchIn\":\"Nothing matches «{q}» in {group}\",\"pw.alsoElsewhere\":\"Also in other groups: {n}\",\"pw.searchEverywhere\":\"Search everywhere\",\"settings.palette.label\":\"Blocks and components\",\"settings.palette.description\":\"Where you pick the blocks of schemas and the components of windows, and how you see them.\",\"settings.palette.where\":\"Where they are\",\"settings.palette.show\":\"Show blocks and components\",\"settings.palette.panel\":\"In a sidebar, as a list\",\"settings.palette.window\":\"In a window, as icons\",\"settings.palette.panelHint\":\"A list by category, a tab of the sidebars: drag it where you like.\",\"settings.palette.windowHint\":\"Groups and icons in a window of their own: the Blocks tab detached. «Dock again» in the window puts it back in its sidebar. Ctrl+B opens and closes it.\",\"settings.palette.windowTitle\":\"The window\",\"settings.palette.iconSize\":\"Icon size\",\"settings.palette.size.s\":\"Small\",\"settings.palette.size.m\":\"Medium\",\"settings.palette.size.l\":\"Large\",\"settings.palette.names\":\"Name under the icon\",\"settings.palette.namesHint\":\"Many blocks share an icon: without the name they look alike\",\"settings.palette.onTop\":\"Always on top\",\"settings.palette.onTopHint\":\"The window does not go behind the editor\",\"settings.palette.autoOpen\":\"Open by itself\",\"settings.palette.autoOpenHint\":\"When you open a schema or a window of the project\",\"settings.panels.label\":\"Panels\",\"settings.panels.description\":\"When the sidebars open by themselves, and the layout of their tabs.\",\"settings.panels.title\":\"Sidebars that open by themselves\",\"settings.panels.auto\":\"Open the sidebars when needed\",\"settings.panels.autoHint\":\"Properties and the consoles start folded: a folded sidebar opens when you select a block, a link, a component or an element of the map (Properties) or when a line arrives (a console). Questions and problems always open it; a closed tab stays closed, except a console asking a question. Off, the sidebars stay as you leave them.\",\"settings.schemas.label\":\"Schemas\",\"settings.schemas.description\":\"How the schemas show values, links and the colours of the types.\",\"settings.schemas.values\":\"Values during a test\",\"settings.schemas.portValues\":\"Values on the ports\",\"settings.schemas.portValuesHint\":\"The last value that reached an input, next to its name.\",\"settings.schemas.linkValues\":\"Values on the links\",\"settings.schemas.linkValuesHint\":\"A label halfway along each link with the last value that passed. With values on the ports or on the links, the pointer over a link shows its value too.\",\"settings.schemas.hidden\":\"Values hidden\",\"settings.schemas.hiddenHint\":\"With both off, the values are not shown anywhere, not even with the pointer over a link: the engine does not even send them, so the test does less work.\",\"settings.schemas.links\":\"Links\",\"settings.schemas.arrows\":\"Direction of the links\",\"settings.schemas.arrowsHint\":\"Small arrows show which way the value goes: 20 px from the blocks in view, 50 px from the edge of the view on the side of a block out of view.\",\"settings.schemas.flow\":\"Animated links\",\"settings.schemas.flowHint\":\"During a test, the dashes of the links a value has gone through run in the direction of the value. Off: the dashes stand still.\",\"settings.schemas.colors\":\"Colours of the types\",\"settings.schemas.type.number\":\"Number\",\"settings.schemas.type.bool\":\"Boolean\",\"settings.schemas.type.text\":\"Text\",\"settings.schemas.type.object\":\"Object\",\"settings.schemas.type.list\":\"List\",\"settings.schemas.type.matrix\":\"Matrix\",\"settings.schemas.type.any\":\"Any\",\"settings.schemas.type.pulse\":\"Pulse\",\"settings.schemas.type.error\":\"Error\",\"settings.schemas.reset\":\"Default colours\",\"settings.schemas.resetHint\":\"The colours of all the types go back to the starting ones.\",\"settings.schemas.resetButton\":\"Reset the colours\",\"settings.palette.openNow\":\"The window of blocks\",\"settings.palette.openButton\":\"Open\",\"cmd.save\":\"Save all\",\"cmd.test\":\"Test or stop\",\"cmd.docs\":\"Documentation\",\"cmd.palette\":\"Show or hide Blocks\",\"bar.file\":\"File\",\"bar.home\":\"Home\",\"bar.undo\":\"Undo\",\"bar.run\":\"Run\",\"bar.view\":\"View\",\"bar.help\":\"Help\",\"bar.new\":\"New\",\"bar.open\":\"Open\",\"bar.save\":\"Save\",\"bar.tab\":\"Tab\",\"bar.newProject\":\"New project…\",\"bar.openProject\":\"Open project…\",\"bar.recent\":\"Open recent\",\"bar.saveAll\":\"Save all\",\"bar.closeTab\":\"Close tab\",\"bar.test\":\"Test\",\"bar.service\":\"Service\",\"bar.zoom\":\"Zoom\",\"bar.leftPanel\":\"Left sidebar\",\"bar.rightPanel\":\"Right sidebar\",\"bar.consoles\":\"Bottom sidebar\",\"bar.panels\":\"Panels\",\"bar.links\":\"Links\",\"bar.portValues\":\"Values on the ports\",\"bar.linkValues\":\"Values on the links\",\"bar.linkArrows\":\"Direction\",\"bar.linkFlow\":\"Animation\",\"bar.goTo\":\"Go to\",\"bar.guide.schema\":\"Guide to schemas\",\"bar.guide.window\":\"Guide to windows\",\"bar.guide.map\":\"Guide to projects\",\"bar.guideIde\":\"Logic Studio guide\",\"bar.shortcuts\":\"Keyboard shortcuts\",\"bar.selection\":\"Selection\",\"bar.remove\":\"Delete\",\"bar.blocks\":\"Blocks\",\"bar.addBlock\":\"Add block\",\"bar.components\":\"Components\",\"bar.addComponent\":\"Add component\",\"bar.arrange\":\"Arrange\",\"bar.mode\":\"Mode\",\"bar.project\":\"Project\",\"bar.ctx.block\":\"Block\",\"bar.ctx.link\":\"Link\",\"bar.ctx.component\":\"Component\",\"bar.ctx.element\":\"Element\",\"bar.group\":\"Group\",\"bar.blockDocs\":\"Block documentation\",\"bar.removeBlocks\":\"Delete\",\"bar.groupCollapsed\":\"Collapsed\",\"bar.groupDocs\":\"Group documentation\",\"bar.linkDocs\":\"Link documentation\",\"bar.componentDocs\":\"Component documentation\",\"clip.group\":\"Clipboard\",\"clip.cut\":\"Cut\",\"clip.copy\":\"Copy\",\"clip.paste\":\"Paste\",\"clip.pasteHere\":\"Paste here\",\"cat.blocks.templates\":\"Templates\",\"cat.components.templates\":\"Templates\",\"tpl.group\":\"Templates\",\"tpl.pack\":\"Template\",\"tpl.saveAs\":\"Save as template…\",\"tpl.saveWindow\":\"Save the window as template…\",\"tpl.saveSelection\":\"Save the selection as template…\",\"tpl.saveSelectionShort\":\"Save as template\",\"tpl.saveProject\":\"Save the project as template…\",\"tpl.manager\":\"My templates\",\"tpl.saveTitle\":\"Save as template\",\"tpl.name\":\"Name\",\"tpl.description\":\"Description\",\"tpl.category\":\"Category\",\"tpl.noCategory\":\"— none —\",\"tpl.replaceQ\":\"Replace the template «{name}»?\",\"tpl.replaceText\":\"There is already a template with this name in this category: it is replaced by the new one.\",\"tpl.replace\":\"Replace\",\"tpl.saved\":\"Template «{name}» saved.\",\"tpl.saveFailed\":\"The template could not be saved\",\"tpl.useFailed\":\"The template could not be used\",\"tpl.openFailed\":\"The template could not be opened\",\"tpl.notTemplate\":\"This is not a Logic Studio template (.lstpl)\",\"tpl.gone\":\"The template file is no longer there\",\"tpl.tooBig\":\"The template file is too big\",\"tpl.warn.secrets\":{\"one\":\"The password of 1 block is not saved: it is asked again where the template is used.\",\"other\":\"The passwords of {n} blocks are not saved: they are asked again where the template is used.\"},\"tpl.warn.linkOne\":\"1 link to blocks outside the selection is not saved.\",\"tpl.warn.links\":\"{n} links to blocks outside the selection are not saved.\",\"tpl.warn.objects\":\"The objects of UI components get their window and component chosen again where they do not fit.\",\"tpl.warn.resources\":\"Too big to go into the template (more than 10 MB together), left out: {list}\",\"tpl.warn.opens\":\"Buttons that open another window do nothing where the project has no window with that name.\",\"tpl.note.components\":{\"one\":\"1 object of a UI component needs its component chosen again (Properties).\",\"other\":\"{n} objects of UI components need their component chosen again (Properties).\"},\"tpl.note.consoles\":\"Consoles missing in this project, the main one is used instead: {list}.\",\"tpl.note.missing\":\"Modules not installed (their blocks are dashed): {list}.\",\"tpl.note.actions\":{\"one\":\"1 button opened a window this project does not have: now it does nothing.\",\"other\":\"{n} buttons opened a window this project does not have: now they do nothing.\"},\"tpl.note.noResources\":\"A schema alone has no risorse/ folder: the images of the template were not copied.\",\"tpl.sum.blocks\":{\"one\":\"1 block\",\"other\":\"{n} blocks\"},\"tpl.sum.groups\":{\"one\":\"1 group\",\"other\":\"{n} groups\"},\"tpl.sum.links\":{\"one\":\"1 link\",\"other\":\"{n} links\"},\"tpl.sum.components\":{\"one\":\"1 component\",\"other\":\"{n} components\"},\"tpl.sum.schemas\":{\"one\":\"1 schema\",\"other\":\"{n} schemas\"},\"tpl.sum.windows\":{\"one\":\"1 window\",\"other\":\"{n} windows\"},\"tpl.sum.files\":{\"one\":\"1 file of risorse/\",\"other\":\"{n} files of risorse/\"},\"tpl.addQ\":\"Add the template «{name}» to yours?\",\"tpl.add\":\"Add\",\"tpl.filters\":\"Show\",\"tpl.import\":\"Import…\",\"tpl.showFolder\":\"Open the folder\",\"tpl.all\":\"All\",\"tpl.categories\":\"Categories\",\"tpl.none\":\"No templates yet. Save one with «Save as template…» from a schema, a window or the project.\",\"tpl.noneHere\":\"None here.\",\"tpl.broken\":\"Unreadable file\",\"tpl.use\":\"Use\",\"tpl.editDescription\":\"Description…\",\"tpl.moveTo\":\"Category…\",\"tpl.showFile\":\"Show in File Manager\",\"tpl.pick\":\"Choose a template.\",\"tpl.kindLabel\":\"Kind\",\"tpl.uses\":\"Uses\",\"tpl.savedAt\":\"Saved\",\"tpl.file\":\"File\",\"tpl.useHint.fragment\":\"Open a schema to put it there.\",\"tpl.useHint.schema\":\"Open a schema to put it there, or choose it in New schema.\",\"tpl.useHint.window\":\"Open a window in Design to put its components there, or choose it in New window.\",\"tpl.useHint.windowPart\":\"Open a window in Design to put it there.\",\"tpl.nameTaken\":\"There is already a template with this name in this category\",\"tpl.removeQ\":\"Remove the template «{name}»?\",\"tpl.removeText\":\"Its file goes to the trash.\",\"tpl.startFrom\":\"Start from\",\"ptype.label\":\"Project type\",\"ptype.choose\":\"Type of project or project template\",\"ptype.types\":\"Types of project\",\"ptype.templates\":\"Project templates\",\"ptype.open\":\"App with windows\",\"ptype.open.hint\":\"Its windows open from the applications menu; «Make app…» makes a lilOS app of it.\",\"ptype.service\":\"Service\",\"ptype.service.hint\":\"No windows: «Activate» runs it in the kernel, also with lilOS closed in the browser, and it starts again with lilOS.\",\"ptype.cli\":\"Command-line program\",\"ptype.cli.hint\":\"Gets arguments and gives back a value (Exit): run it from a terminal with lilos logic run.\",\"ptype.service.appTitle\":\"«{name}» is a service\",\"ptype.service.appText\":\"A service has no app to open: «Activate» runs it in the kernel, also with lilOS closed. You can make the app all the same, if the project has windows.\",\"ptype.cli.appTitle\":\"«{name}» is a command-line program\",\"ptype.cli.appText\":\"Run it from a terminal:\\n\\n{command} ARGUMENTS…\\n\\nYou can make the app all the same, if the project has windows.\",\"ptype.appAnyway\":\"Make the app anyway\",\"tpl.startEmptySchema\":\"Empty schema\",\"tpl.startEmptyWindow\":\"Empty window\",\"tpl.kind.fragment\":\"Part of a schema\",\"tpl.kinds.fragment\":\"Parts of schemas\",\"tpl.kind.schema\":\"Schema\",\"tpl.kinds.schema\":\"Schemas\",\"tpl.kind.window\":\"Window\",\"tpl.kinds.window\":\"Windows\",\"tpl.kind.windowPart\":\"Part of a window\",\"tpl.kinds.windowPart\":\"Parts of windows\",\"tpl.kind.project\":\"Project\",\"tpl.kinds.project\":\"Projects\",\"model.noGrow\":\"This one does not allow adding ports\",\"model.maxAdded\":\"At most {n} added ports\",\"model.unknownBlock\":\"Unknown block\",\"model.onlyAdded\":\"Only added ports can be removed\",\"model.notSchema\":\"This is not a Logic Studio schema (.lsch)\",\"model.notWindow\":\"This is not a Logic Studio window (.lsui)\",\"model.notProject\":\"This is not a Logic Studio project (.lsproj)\",\"model.intoContainer\":\"Components go only inside a container\",\"model.unknownComponent\":\"Unknown component\",\"model.mainConsole\":\"The main console cannot be removed\",\"model.error\":\"Exception\",\"model.missing\":\"The module is missing\",\"liveConsole.hint\":\"Enter sends · Esc cancels\",\"liveConsole.answer\":\"Answer\",\"liveConsole.text\":\"text\",\"liveConsole.number\":\"number\",\"liveConsole.bool\":\"Boolean\",\"liveConsole.key\":\"a key\",\"host.consoleTitle\":\"Console {name}\",\"host.consoleAll\":\"Console\",\"host.noWindows\":\"{name} has no windows\",\"host.notRunning\":\"{name} is not running: activate it in Logic Studio\",\"host.gone\":\"The program is not there any more\",\"host.badApp\":\"This is not an app made by Logic Studio, or its files are missing\",\"host.consentTitle\":\"Run «{name}»?\",\"host.consentText\":\"This app was made with Logic Studio and runs as you. It can:\",\"host.consentFrom\":\"From {path}. Run it only if you trust who made it.\",\"host.capFiles\":\"read and change your files\",\"host.capNet\":\"make requests on the internet\",\"host.capNotify\":\"send you notifications\",\"host.capEvents\":\"send events to your lilOS\",\"host.capHardware\":\"use the hardware of the computer that runs lilOS (serial ports, USB, webcam, audio…)\",\"host.run\":\"Run\",\"host.cancel\":\"Cancel\",\"host.appFailed\":\"{name} did not start: {error}\",\"cp.label\":\"Logic Studio\",\"cp.description\":\"For administrators: limits, quotas, programs and hardware of every user of Logic Studio.\",\"cp.loading\":\"Reading…\",\"cp.noEngine\":\"The engine of Logic Studio (module logicstudio-engine) is not installed or does not answer.\",\"cp.noSettings\":\"Only an administrator sees the settings of the engine.\",\"cp.noPrograms\":\"No programs\",\"cp.program\":\"Program\",\"cp.user\":\"User\",\"cp.kind\":\"Kind\",\"cp.state\":\"State\",\"cp.since\":\"Since\",\"cp.kind.test\":\"Test\",\"cp.kind.active\":\"Active\",\"cp.state.starting\":\"Starting\",\"cp.state.running\":\"Running\",\"cp.state.stopped\":\"Stopped\",\"cp.state.failed\":\"Stopped by an error\",\"cp.state.waiting\":\"Waiting for a module\",\"cp.stop\":\"Stop\",\"cp.stopConfirm\":\"Stop it\",\"cp.forget\":\"Remove\",\"cp.limits.label\":\"Limits\",\"cp.limits.all\":\"For all users\",\"cp.limits.schemas\":\"Schemas\",\"cp.limits.projects\":\"Projects\",\"cp.limits.when\":\"When they count\",\"cp.limits.whenHint\":\"For the programs that start from now: the running ones keep the limits they started with.\",\"cp.quota.label\":\"Quotas\",\"cp.quota.defaults\":\"Quotas of every user\",\"cp.quota.users\":\"A user's own quotas\",\"cp.quota.usersHint\":\"Empty: the quota of every user (shown in grey). A number: that user's own.\",\"cp.quota.maxActive\":\"Active\",\"cp.quota.maxTests\":\"Tests\",\"cp.quota.cpuPercent\":\"CPU %\",\"cp.quota.memoryMb\":\"Memory MB\",\"cp.quota.netPerMinute\":\"Requests/min\",\"cp.quota.logMb\":\"Log MB\",\"cp.reset\":\"Default\",\"cp.running.label\":\"Running\",\"cp.running.title\":\"Programs of every user\",\"cp.hw.label\":\"Hardware\",\"cp.hw.missing\":\"The Hardware module is not installed\",\"cp.hw.missingHint\":\"Install the module Hardware from the Marketplace of Logic Studio, for everybody, to let the blocks use serial ports, USB, webcams, audio and the other devices of this computer.\",\"cp.hw.error\":\"The Hardware module does not answer\",\"cp.hw.everybody\":\"Allowed to everybody\",\"cp.hw.admins\":\"Administrators\",\"cp.hw.adminsHint\":\"Administrators may always use every device. The others only what is turned on here or allowed to them below.\",\"cp.hw.perUser\":\"Allowed to a user\",\"cp.hw.perUserHint\":\"«As everybody» follows the switches above; «Yes» and «No» decide for that user alone.\",\"cp.hw.noUsers\":\"There are no users other than administrators.\",\"cp.hw.asAll\":\"As everybody\",\"cp.hw.yes\":\"Yes\",\"cp.hw.no\":\"No\",\"cp.hw.tools\":\"Found on this computer\",\"cp.hw.found\":\"Found\",\"cp.hw.notFound\":\"Not found\",\"cp.hw.library\":\"Library of the module\",\"cp.hw.tool\":\"Program of the system\",\"cp.hw.refresh\":\"Look again\",\"cp.hw.refreshHint\":\"After installing a program (for example ffmpeg) or plugging in a device.\",\"cp.hw.refreshButton\":\"Look again\",\"cp.hw.class.serial\":\"Serial ports\",\"cp.hw.class.usb\":\"USB\",\"cp.hw.class.hid\":\"HID devices\",\"cp.hw.class.camera\":\"Webcams\",\"cp.hw.class.audio\":\"Audio\",\"cp.hw.class.midi\":\"MIDI\",\"cp.hw.class.system\":\"System information\",\"cp.hw.class.gpio\":\"GPIO and I²C\",\"cp.hw.classHint.serial\":\"COM ports and USB-serial adapters: reading, writing, DTR and RTS.\",\"cp.hw.classHint.usb\":\"List of USB devices, plugged/unplugged events, raw transfers.\",\"cp.hw.classHint.hid\":\"Gamepads, badge readers, custom boards: reading and writing reports.\",\"cp.hw.classHint.camera\":\"Photos, frames and videos from the webcams (needs ffmpeg).\",\"cp.hw.classHint.audio\":\"Playing sounds and tones, speech, recording, microphone level, system volume.\",\"cp.hw.classHint.midi\":\"MIDI messages in and out.\",\"cp.hw.classHint.system\":\"CPU, memory, temperatures, battery, disks, network interfaces, printers.\",\"cp.hw.classHint.gpio\":\"Pins, I²C buses (Linux only, for example a Raspberry Pi).\",\"cp.kind.app\":\"App (not installed)\",\"cp.kind.cli\":\"Command line\",\"cp.group.mine\":\"General\",\"cp.group.admin\":\"Administration\",\"cp.limits.description\":\"The limits of the engine, the same for all users.\",\"cp.quota.description\":\"What each user may use: the quotas of every user, and a user's own.\",\"cp.running.description\":\"The programs of every user, to stop them.\",\"cp.hw.description\":\"Who may use which devices of this computer through the Hardware blocks.\",\"cp.mods.label\":\"Modules\",\"cp.mods.all\":\"For everybody\",\"cp.mods.allHint\":\"The Logic Studio modules installed for every user. Administrators install them from the Marketplace of Logic Studio.\",\"cp.mods.module\":\"Module\",\"cp.mods.version\":\"Version\",\"cp.mods.state\":\"State\",\"cp.mods.running\":\"Running\",\"cp.mods.failed\":\"Did not start\",\"cp.mods.stopped\":\"Stopped\",\"cp.mods.newer\":\"{version} available\",\"cp.mods.update\":\"Update\",\"cp.mods.remove\":\"Remove\",\"cp.mods.removeConfirm\":\"Remove it for everybody?\",\"cp.mods.none\":\"No module installed for everybody\",\"cp.mods.market\":\"Open the Marketplace\",\"cp.mods.users\":\"Installed by users for themselves\",\"cp.mods.usersHint\":\"Each user may install modules only for themselves, from the sources the administrators turned on.\",\"cp.mods.noneUsers\":\"No user installed modules for themselves\",\"cp.mods.settingsOf\":\"Settings of {module}\",\"cp.mods.legacy\":\"Old packages to replace\",\"cp.mods.legacyHint\":\"Blocks that were kernel modules of lilOS: each one is now a Logic Studio module. Replace it, then remove the old package.\",\"cp.mods.legacyBy\":\"Replaced by the module {module}\",\"cp.mods.legacyDone\":\"The module {module} replaces it: you can remove it\",\"cp.mods.legacyNone\":\"No source offers a module that replaces it\",\"cp.mods.legacyReplace\":\"Replace\",\"cp.mods.legacyRemove\":\"Remove the old package\",\"cp.mods.legacyRemoveConfirm\":\"Remove the old package? lilOS removes it at its next restart.\",\"cp.mods.busy\":\"Working on {module}…\",\"cp.mods.error\":\"Something did not work\",\"cp.credits.label\":\"Credits\",\"cp.credits.title\":\"Libraries of the modules\",\"cp.credits.hint\":\"The external libraries of the Logic Studio modules installed, with their licenses.\",\"cp.credits.none\":\"The modules installed use no external libraries\",\"cp.credits.library\":\"Library\",\"cp.credits.license\":\"License\",\"cp.credits.usedBy\":\"Used by\",\"mk.title\":\"Marketplace\",\"mk.search\":\"Search modules\",\"mk.category\":\"Category\",\"mk.allCategories\":\"All categories\",\"mk.show\":\"Show\",\"mk.show.all\":\"All the modules\",\"mk.show.installed\":\"Installed\",\"mk.show.updates\":\"With updates\",\"mk.check\":\"Check again\",\"mk.updateAll\":\"Update all\",\"mk.sources\":\"Sources\",\"mk.reading\":\"Reading the sources…\",\"mk.oldEngine\":\"The engine of Logic Studio has no Marketplace: update it (logicstudio-engine 2.0.0 or later)\",\"mk.sourceError\":\"The source {source} cannot be read: {error}\",\"mk.checked\":\"Sources read {when}\",\"mk.none\":\"No module here\",\"mk.forMe\":\"Mine {version}\",\"mk.forAll\":\"For everybody {version}\",\"mk.failed\":\"Did not start\",\"mk.notOffered\":\"No source offers it any more\",\"mk.installMe\":\"Install for me\",\"mk.installAll\":\"Install for everybody\",\"mk.ask\":\"Ask for everybody\",\"mk.updateMe\":\"Update to {version}\",\"mk.updateAllOne\":\"Update for everybody to {version}\",\"mk.blocks\":{\"one\":\"{n} block\",\"other\":\"{n} blocks\"},\"mk.components\":{\"one\":\"{n} component\",\"other\":\"{n} components\"},\"mk.from\":\"from {source}\",\"mk.capsLine\":\"It may: {caps}\",\"mk.cannot\":\"{module} cannot be installed\",\"mk.confirmAll\":\"Install {module} for everybody?\",\"mk.confirmAllText\":\"Every user of this lilOS will see its blocks and components.\",\"mk.withIt\":\"It also installs:\",\"mk.mayDo\":\"Its blocks may:\",\"mk.install\":\"Install\",\"mk.removeMeQ\":\"Uninstall {module}?\",\"mk.removeAllQ\":\"Uninstall {module} for everybody?\",\"mk.removeText\":\"Programs that use its blocks stop working until it is installed again. Active programs keep the version they started with until they start again.\",\"mk.asked\":\"Request sent\",\"mk.askedText\":{\"one\":\"An administrator got a notification.\",\"other\":\"{n} administrators got a notification.\"},\"mk.askFailed\":\"The request was not sent\",\"mk.working\":\"Working on {module}…\",\"mk.failedTitle\":\"Something did not work\",\"mk.updating\":{\"one\":\"Updating a module…\",\"other\":\"Updating {n} modules…\"},\"mk.updated\":\"Updated\",\"mk.updatedText\":\"Active programs take the new versions when they start again (Riavvia ora in My programs).\",\"mk.sourcesText\":\"Git repositories with a folder of Logic Studio modules and its catalog.json. Every user may install from the sources turned on.\",\"mk.srcOn\":\"Turn on\",\"mk.srcOff\":\"Turn off\",\"mk.srcRemove\":\"Remove\",\"mk.srcRemoveConfirm\":\"Remove the source?\",\"mk.srcName\":\"Name\",\"mk.srcUrl\":\"Repository address\",\"mk.srcPath\":\"Folder of the modules\",\"mk.srcAdd\":\"Add the source\",\"mk.srcFailed\":\"The source did not change\",\"mk.close\":\"Close\",\"mk.cat.base\":\"Base\",\"mk.cat.math\":\"Math\",\"mk.cat.signals\":\"Signals\",\"mk.cat.ui\":\"UI components\",\"mk.cat.charts\":\"Charts\",\"mk.cat.data\":\"Data\",\"mk.cat.net\":\"Network\",\"mk.cat.lilos\":\"lilOS\",\"mk.cat.hardware\":\"Hardware\",\"mk.cat.other\":\"Other\",\"mk.cap.net\":\"make requests on the network\",\"mk.capShort.net\":\"network\",\"mk.cap.files\":\"read and change the files of whoever runs the program\",\"mk.capShort.files\":\"files\",\"mk.cap.notifications\":\"send notifications\",\"mk.capShort.notifications\":\"notifications\",\"mk.cap.events\":\"send events to lilOS\",\"mk.capShort.events\":\"events\",\"mk.cap.hardware\":\"use the hardware of the computer that runs lilOS\",\"mk.capShort.hardware\":\"hardware\",\"mk.cap.processes\":\"start programs of the computer that runs lilOS\",\"mk.capShort.processes\":\"programs\",\"home.restart\":\"Restart now\",\"home.restartHint\":\"Starts it again with the modules as they are now\",\"home.restartFailed\":\"It did not start again\",\"mk.missingTitle\":\"Modules missing for this project\",\"mk.missingText\":\"{n} kinds of blocks or components of this project are in no module installed for you. These modules of the Marketplace have them:\",\"mk.missingNone\":\"{n} kinds of blocks or components of this project are in no module installed for you, and no source of the Marketplace has them.\",\"mk.missingOld\":\"installed, a newer version has them\",\"mk.missingUnknown\":\"No module has these:\",\"mk.updateAllN\":\"Update all ({n})\",\"mk.nothingToUpdate\":\"Nothing to update\",\"mk.updateTag\":\"Update {version}\",\"mk.uninstall\":\"Uninstall\",\"mk.coreStays\":\"The base blocks stay installed for everybody\",\"mk.onlyAdminRemoves\":\"Installed for everybody: only an administrator can uninstall it\",\"mk.openPage\":\"Open the module's page\",\"mk.by\":\"by {author}\",\"mk.alsoAll\":\"Install for everybody too\",\"mk.shotAlt\":\"Example of {module}\",\"mk.shotN\":\"Screenshot {n}\",\"mk.noShot\":\"No screenshot\",\"mk.back\":\"All modules\",\"mk.author\":\"Author\",\"mk.unknown\":\"Not stated\",\"mk.publishedBy\":\"published by {publisher}\",\"mk.contains\":\"Contains\",\"mk.installedAs\":\"Installed\",\"mk.notInstalled\":\"Not installed\",\"mk.needs\":\"Needs\",\"mk.mayDoTitle\":\"What it may do\",\"mk.mayNothing\":\"Nothing beyond its blocks and components\",\"mk.docs\":\"Documentation\",\"mk.openDocs\":\"Open the module's documentation\",\"mk.credits\":\"Credits\",\"mk.noCredits\":\"No external libraries\",\"mk.installQ\":\"Install {module}?\",\"mk.whoText\":\"For me: only you see it in your projects. For everybody: every user of this lilOS.\",\"mk.whoTextUser\":\"For me: only you see it in your projects. For everybody: the administrators get your request to install it for every user.\",\"mk.onlyForAll\":\"only for everybody\",\"mk.forMeBtn\":\"For me\",\"mk.forAllBtn\":\"For everybody\",\"mk.uninstallQ\":\"Uninstall {module}?\",\"palette.more\":\"More modules\",\"@entrypoints.panel.label\":\"Logic Studio\",\"cat.blocks.test\":\"Test\",\"problems.testOnly\":\"{block} is a test block: it goes only in the test version of a schema\",\"model.insteadOf\":\"instead of {name}\",\"script.editor\":\"Script of the block\",\"script.tab\":\"Script: {name}\",\"script.line\":\"Line {line}\",\"script.ok\":\"No problems: the script reads well.\",\"script.okLua\":\"The declarations read well. The Lua code is read when the program starts.\",\"script.pos\":\"Line {line}, col {col}\",\"script.problems\":{\"one\":\"1 problem\",\"other\":\"{n} problems\"},\"script.noProblems\":\"No problems\",\"script.kind.input\":\"input · {type}\",\"script.kind.output\":\"output · {type}\",\"script.kind.param\":\"setting · {type}\",\"script.kind.state\":\"state variable\",\"script.kind.local\":\"variable\",\"script.kind.keyword\":\"keyword\",\"script.edit\":\"Edit the script\",\"script.headerErrors\":{\"one\":\"The script's declarations have 1 problem: the ports stay as they were until it is fixed.\",\"other\":\"The script's declarations have {n} problems: the ports stay as they were until they are fixed.\"},\"script.params\":\"Settings of the script\",\"script.badParam\":\"«{name}» wants a value of type {type} (JSON: 12, \\\"text\\\", [1, 2], {\\\"a\\\": 1})\",\"script.portFromScript\":\"A port declared by the script: change it there\",\"script.group\":\"Script\",\"script.addInput\":\"Add input\",\"script.addOutput\":\"Add output\",\"script.addParam\":\"Add setting\",\"script.back\":\"Schema\",\"script.backTo\":\"Back to the schema\",\"script.lang\":\"Language\",\"script.langDocs\":\"Guide of the script language\",\"script.langLs\":\"Logic Script guide\",\"script.langLua\":\"Lua guide\",\"custom.notBlock\":\"This is not a custom block of Logic Studio\",\"custom.unnamed\":\"Block\",\"custom.pack\":\"My blocks\",\"custom.inLibrary\":\"in the library\",\"custom.badScript\":\"Fix the script's declarations first\",\"custom.saveTitle\":\"Save as a block\",\"custom.updateTitle\":\"New version of «{name}»\",\"custom.text\":\"The block takes its ports and settings from the script: {inputs} inputs, {outputs} outputs, {params} settings. It goes into your library (My blocks, in every project) and into this project.\",\"custom.name\":\"Name\",\"custom.description\":\"Description\",\"custom.category\":\"Category (optional)\",\"custom.icon\":\"Icon\",\"custom.color\":\"Colour (optional)\",\"custom.badColor\":\"A colour like #1a9c94, or empty\",\"custom.where\":\"Where it is used\",\"custom.anywhere\":\"Anywhere: in schemas and in tests\",\"custom.onlyTests\":\"Only in the tests\",\"custom.replaces\":\"It can take the place of\",\"custom.replacesHint\":\"Types of blocks (hw.serial, net.httpRequest…): Replace in the test offers it for them\",\"custom.saveFailed\":\"The block was not saved\",\"custom.updateOthers\":{\"one\":\"Update the other block «{name}» of the project?\",\"other\":\"Update the other {n} blocks «{name}» of the project?\"},\"custom.updateOthersText\":\"They get version {version} of the script; their settings stay. Blocks whose ports change lose the links of the ports that are gone.\",\"custom.update\":\"Update\",\"custom.updated\":{\"one\":\"«{name}» v{version}: 1 block of the project updated\",\"other\":\"«{name}» v{version}: {n} blocks of the project updated\"},\"custom.saveAs\":\"Save as a block…\",\"custom.group\":\"Custom block\",\"custom.instance\":\"Custom block «{name}», version {version}\",\"custom.updateFromLibrary\":\"Update in the project\",\"custom.newerHint\":\"The library has a newer version: right click → Update in the project\",\"cat.blocks.custom\":\"My blocks\",\"cat.blocks.code\":\"Code\",\"bar.guide.script\":\"Guide to scripts\",\"keys.label\":\"Keyboard shortcuts\",\"keys.description\":\"Keys for the buttons of the bar\",\"keys.title\":\"Keyboard shortcuts of the bar\",\"keys.how\":\"How they work\",\"keys.howHint\":\"A shortcut works while the Logic Studio window is in front: it does what its button does in the tab that is open. Where the button is not there, or is off, it does nothing. To see the keys on the bar, press Ctrl twice and keep it down.\",\"keys.filter\":\"Show\",\"keys.filterAll\":\"All the buttons\",\"keys.filterSet\":\"With keys\",\"keys.resetAll\":\"Original keys\",\"keys.resetAllHint\":\"Takes away the keys you gave to the buttons and puts back F5, Ctrl+S and the other original keys.\",\"keys.resetAllButton\":\"Restore all\",\"keys.resetAllConfirm\":\"Restore the original keys of all the buttons?\",\"keys.fixedHint\":\"Keys of the editor: they cannot be changed or given to another button\",\"keys.assign\":\"Keyboard shortcut…\",\"keys.all\":\"All the keyboard shortcuts…\",\"keys.dialogTitle\":\"Keyboard shortcut · {name}\",\"keys.fixedOf\":\"It also has {keys}, which cannot be changed.\",\"keys.close\":\"Close\",\"keys.kind.schema\":\"schemas\",\"keys.kind.window\":\"windows\",\"keys.kind.map\":\"map\",\"keys.kind.script\":\"scripts\",\"keys.guideTab\":\"Guide to this tab\",\"keys.templateComponent\":\"Save the component as a template…\",\"keys.templateElement\":\"Save the element as a template…\",\"tip.newProject\":\"Start a new project: its schemas, windows and tests in one folder\",\"tip.newSchema\":\"Add a new schema to the project: blocks linked together that make its logic\",\"tip.newWindow\":\"Add a new window to the project, to design with UI components\",\"tip.openProject\":\"Choose a project to open among your files\",\"tip.recent\":\"The files opened lately: one click opens it again\",\"tip.save\":\"Save every changed schema, window and test of the project\",\"tip.templateSave\":\"The schema or window shown (on the map, the whole project) as a template, to use it again\",\"tip.templateProject\":\"Save the whole project as a template, to start new projects from it\",\"tip.templateManager\":\"See, rename and delete your templates\",\"tip.options\":\"Name, description, main window and the other options of the project\",\"tip.createApp\":\"Make a lilOS app from the project, and run it\",\"tip.settings\":\"The options of Logic Studio: how schemas and links look, keyboard shortcuts…\",\"tip.market\":\"Libraries of blocks and components, and plugins, to install for you or for everybody\",\"tip.closeTab\":\"Close the tab shown\",\"tip.undo\":\"Undo the last change of this tab\",\"tip.redo\":\"Make again the change just undone\",\"tip.paste\":\"Put here the blocks or components you copied or cut\",\"tip.cut\":\"Take the selection away and keep it, to paste it somewhere else\",\"tip.copy\":\"Keep a copy of the selection, to paste it here or in another tab\",\"tip.selectAll\":\"Select every block, link and group of the schema\",\"tip.duplicate\":\"Make a copy of the selected blocks next to them\",\"tip.remove\":\"Delete what is selected\",\"tip.templateSelection\":\"Save the selected blocks as a template, to add them again to any schema\",\"tip.addBlock\":\"Open the palette of the blocks, to choose one and put it in the schema\",\"tip.label\":\"Give what is selected a label, shown in the schema\",\"tip.mirror\":\"Turn the selected blocks round: inputs on the right, outputs on the left; again to turn them back\",\"tip.align\":\"Line up the selected blocks, horizontally or vertically (select at least 2)\",\"tip.group\":\"Put the selected blocks in a group, which can be collapsed and run apart\",\"tip.ungroup\":\"Undo the selected groups: their blocks stay in the schema\",\"tip.addComponent\":\"Open the palette of the components, to choose one and put it in the window\",\"tip.design\":\"Edit the window: select, move and add components\",\"tip.preview\":\"See the window as it will be in the app, and try its components\",\"tip.scriptAddInput\":\"Add an input to the block of this script\",\"tip.scriptAddOutput\":\"Add an output to the block of this script\",\"tip.scriptAddParam\":\"Add a parameter to the block of this script: a value set in its properties\",\"tip.customSaveAs\":\"The script becomes a block of your own, in the palette of every project (My blocks)\",\"tip.scriptLangDocs\":\"Open the documentation of the language of this script (Logic Script or Lua): syntax, statements, built-in functions, examples\",\"tip.scriptBack\":\"Go back to the schema of this Script block\",\"tip.run\":\"Run the project as a test, with the values live; in a test's tab, run that test\",\"tip.stop\":\"Stop the test that is running\",\"tip.args\":\"The command line of the tests (read by the blocks Arguments and Option)\",\"tip.activate\":\"Run the saved project as an active program: it goes on with lilOS closed\",\"tip.fit\":\"Zoom so that everything shows\",\"tip.zoomIn\":\"Make the schema bigger\",\"tip.zoomOut\":\"Make the schema smaller\",\"tip.zoomReset\":\"Back to zoom 100%\",\"tip.portValues\":\"During a test, the last value of each input next to its name\",\"tip.linkValues\":\"During a test, the last value on each link. Both values off: hidden, the engine does not send them\",\"tip.linkArrows\":\"Small arrows with the direction of the links\",\"tip.linkFlow\":\"During a test, the dashes of the links with a value run along them\",\"tip.leftPanel\":\"Open or fold the sidebar on the left: by default the project and the blocks\",\"tip.rightPanel\":\"Open or fold the sidebar on the right: by default the properties\",\"tip.consoles\":\"Open or fold the sidebar at the bottom: by default the consoles, the test and the problems\",\"tip.palette\":\"Show or close the Blocks tab (Components with a window open), wherever it is\",\"tip.panelTabs\":\"Every tab of the sidebars, where it is: open a closed tab, move it, detach it into a window\",\"tip.map\":\"Open the map of the project: its schemas and windows, and how they are linked\",\"tip.home\":\"Go to the Home of Logic Studio\",\"tip.docs\":\"Open the documentation of what is selected; with nothing selected, of the editor shown\",\"tip.guideTab\":\"Open the guide of this kind of tab\",\"tip.guideIde\":\"Open the guide of Logic Studio\",\"tip.shortcutsDoc\":\"The list of the keyboard shortcuts of Logic Studio\",\"tip.editText\":\"Write the text of the selected drawing\",\"tip.openWindow\":\"Open the window of the selected component's object\",\"tip.blockDocs\":\"Open the documentation page of the selected block\",\"tip.addToGroup\":\"Put the selected blocks in a group that is already there\",\"tip.takeOut\":\"Take the selected blocks out of their group\",\"tip.groupCollapsed\":\"Show the group as one block, or open it again\",\"tip.groupRename\":\"Give the group another name\",\"tip.groupThread\":\"Run the blocks of the group in a thread of their own, apart from the rest\",\"tip.groupDocs\":\"How groups work\",\"tip.linkDocs\":\"How links and port types work\",\"tip.openObject\":\"Show the object of this component in its schema, where its events and values are used\",\"tip.templateComponent\":\"Save the selected component, with what it contains, as a template\",\"tip.componentDocs\":\"Open the documentation page of the selected component\",\"tip.openElement\":\"Open the selected schema or window\",\"tip.makeMain\":\"Make the selected window the main one, the first that opens in the app\",\"tip.templateElement\":\"Save the selected schema or window as a template\",\"tip.elementDocs\":\"How schemas and windows work\",\"canvas.instead\":\"instead of {name}\",\"run.busy\":\"A program of this project is already running: stop it first.\",\"plugins.stopped\":\"The plugin «{plugin}» stopped it: {reason}\",\"plugins.problem\":\"Plugin «{plugin}»: {message}\",\"open.noPlugin\":\"No installed plugin opens .{ext} files.\",\"open.fileAlone\":\"This file is not in a project\",\"open.fileAloneText\":\"It opens with its project: no .lsproj was found in its folder or above.\",\"bar.guide.plugin\":\"Guide of this editor\",\"mk.kind\":\"Kind\",\"mk.kind.all\":\"All\",\"mk.kind.library\":\"Block libraries\",\"mk.kind.plugin\":\"Plugins\",\"mk.pluginBadge\":\"Plugin\",\"mk.runsTitle\":\"Where it runs\",\"mk.runs.ide\":\"in the IDE\",\"mk.runs.engine\":\"in the engine\",\"mk.runs.worker\":\"in the programs (worker)\",\"mk.runs.cli\":\"on the command line\",\"mk.opens\":\"Opens: {list}\",\"mk.pluginWarnTitle\":\"A plugin becomes part of Logic Studio\",\"mk.pluginWarn\":\"Its code runs with the same permissions as Logic Studio: install only plugins from sources you trust.\",\"mk.runsLine\":\"It runs {list}.\",\"mk.offerTitle\":\"Open .{ext} files?\",\"mk.offerText\":\"No installed plugin opens .{ext} files. «{module}» in the Marketplace opens them.\",\"mk.offerOthers\":\"Also: {list}\"}}"),
	it: /* @__PURE__ */ JSON.parse("{\"strings\":{\"@name\":\"Logic Studio IDE\",\"@description\":\"Blocchi logici collegati tra loro, come in OpenBack: schemi, progetti con finestre fatte di componenti UI, console. Il motore li fa girare in lilOS, anche a lilOS chiuso; il Marketplace installa i moduli di blocchi.\",\"app.name\":\"Logic Studio IDE\",\"tabs.label\":\"Editor aperti\",\"tabs.home\":\"Home\",\"tabs.map\":\"{name} · Mappa\",\"left.project\":\"Progetto\",\"left.blocks\":\"Blocchi\",\"left.components\":\"Componenti\",\"left.resize\":\"Ridimensiona il pannello\",\"side.collapse\":\"Riduci la sidebar\",\"side.expand\":\"Apri la sidebar\",\"block.obsolete\":\"Blocco obsoleto: funziona ancora, ma non è più nell'elenco dei blocchi.\",\"common.save\":\"Salva\",\"common.create\":\"Crea\",\"common.ok\":\"OK\",\"tb.undo\":\"Annulla\",\"tb.redo\":\"Ripeti\",\"tb.test\":\"Prova\",\"tb.stop\":\"Ferma\",\"tb.activate\":\"Attiva\",\"tb.map\":\"Mappa\",\"tb.home\":\"Home\",\"empty.text\":\"Nessuna scheda aperta.\",\"tb.options\":\"Opzioni del progetto\",\"tb.fit\":\"Adatta\",\"tb.zoomIn\":\"Ingrandisci\",\"tb.zoomOut\":\"Rimpicciolisci\",\"tb.zoomReset\":\"Dimensione reale\",\"tb.align\":\"Allinea\",\"align.left\":\"Bordi a sinistra\",\"align.center\":\"Centri (in orizzontale)\",\"align.right\":\"Bordi a destra\",\"align.spreadX\":\"Distribuisci in orizzontale\",\"align.top\":\"Bordi in alto\",\"align.middle\":\"Centri (in verticale)\",\"align.bottom\":\"Bordi in basso\",\"align.spreadY\":\"Distribuisci in verticale\",\"status.engine\":\"Logic Studio Engine · {n} moduli\",\"status.noEngine\":\"Il motore non risponde\",\"status.project\":\"Progetto {name}\",\"status.single\":\"Uno schema da solo\",\"status.schema\":\"Blocchi {blocks} / {maxBlocks} · collegamenti {links} / {maxLinks} · {zoom}%\",\"status.map\":\"{schemas} schemi · {windows} finestre · {links} collegamenti tra schemi\",\"open.uiAlone\":\"Questa finestra non è in un progetto\",\"open.uiAloneText\":\"Una finestra (.lsui) si apre con il suo progetto: nella sua cartella e in quelle sopra non c'è un .lsproj.\",\"open.failed\":\"Non si è potuto aprire\",\"open.pick\":\"Apri un progetto o uno schema\",\"new.title\":\"Nuovo progetto\",\"new.text\":\"Il progetto è una cartella in «{folder}», con le cartelle schemi, ui e risorse.\",\"new.folder\":\"Logic Studio\",\"new.name\":\"Nome\",\"new.default\":\"Il mio progetto\",\"new.create\":\"Crea\",\"close.unsaved\":\"«{name}» ha modifiche non salvate\",\"close.unsavedText\":\"Se non le salvi, si perdono.\",\"close.discard\":\"Non salvare\",\"close.project\":\"Il progetto «{name}» ha modifiche non salvate\",\"close.saveAll\":\"Salva tutto\",\"save.failed\":\"Salvataggio non riuscito\",\"ws.gone\":\"Il file non c'è più\",\"ws.notLogic\":\"Non è un progetto (.lsproj) o uno schema (.lsch) di Logic Studio\",\"ws.noName\":\"Il progetto ha bisogno di un nome\",\"ws.missingFile\":\"Manca il file {path}\",\"ws.nameTaken\":\"Il progetto ha già un elemento che si chiama «{name}»\",\"ws.newFolder\":\"Nuova cartella\",\"explorer.none\":\"Apri o crea un progetto dalla Home.\",\"group.schemas\":\"Schemi\",\"group.windows\":\"Finestre\",\"group.resources\":\"Risorse\",\"explorer.new.schemas\":\"Nuovo schema\",\"explorer.new.windows\":\"Nuova finestra\",\"explorer.new.resources\":\"Aggiungi una risorsa\",\"explorer.newFolder\":\"Nuova cartella\",\"explorer.open\":\"Apri\",\"explorer.rename\":\"Rinomina\",\"explorer.remove\":\"Elimina\",\"explorer.makeMain\":\"Rendila la finestra main\",\"explorer.main\":\"Finestra main: si apre dal menu applicazioni\",\"explorer.unsaved\":\"Non salvato\",\"explorer.name\":\"Nome\",\"explorer.badName\":\"Un nome senza / \\\\ : * ? \\\" < > |\",\"explorer.failed\":\"Non si è potuto fare\",\"explorer.removeItem\":\"Eliminare «{name}»?\",\"explorer.removeItemText\":\"Va nel cestino. I suoi collegamenti nel progetto vengono tolti.\",\"explorer.removeFolder\":\"Eliminare la cartella «{name}»?\",\"explorer.removeFolderText\":\"Va nel cestino con tutto quello che contiene.\",\"entry.none\":\"Si apre solo da altre finestre dell'app\",\"entry.file\":\"Apre un tipo di file\",\"entry.action\":\"Voce nel menu dei file\",\"entry.call\":\"Chiamata da altre app\",\"entry.login\":\"All'ingresso dell'utente\",\"entry.main\":\"Menu applicazioni (finestra main)\",\"entry.extPlaceholder\":\"Estensioni: csv, txt\",\"entry.label\":\"Etichetta\",\"cat.blocks.value\":\"Valori\",\"cat.blocks.constMath\":\"Costanti matematiche\",\"cat.blocks.constPhysics\":\"Costanti fisiche\",\"cat.blocks.constAstro\":\"Costanti astronomiche\",\"cat.blocks.logic\":\"Logica\",\"cat.blocks.math\":\"Matematica\",\"cat.blocks.text\":\"Testo\",\"cat.blocks.object\":\"Oggetti\",\"cat.blocks.list\":\"Liste\",\"cat.blocks.matrix\":\"Matrici\",\"cat.blocks.units\":\"Conversioni unità di misura\",\"cat.blocks.signal\":\"Segnali\",\"cat.blocks.control\":\"Controlli automatici\",\"cat.blocks.geometry\":\"Geometria\",\"cat.blocks.trig\":\"Trigonometria\",\"cat.blocks.functions\":\"Funzioni\",\"cat.blocks.integrals\":\"Integrali\",\"cat.blocks.analysis\":\"Analisi numerica\",\"cat.blocks.hardware\":\"Hardware\",\"cat.blocks.time\":\"Tempo\",\"cat.blocks.console\":\"Console\",\"cat.blocks.schema\":\"Porte di schema\",\"cat.blocks.ui\":\"Componenti UI\",\"cat.blocks.lilos\":\"lilOS\",\"cat.blocks.net\":\"Rete\",\"cat.blocks.db\":\"Database\",\"cat.blocks.exception\":\"Eccezioni\",\"cat.blocks.other\":\"Altro\",\"cat.components.text\":\"Testo\",\"cat.components.values\":\"Testo e valori\",\"cat.components.commands\":\"Comandi\",\"cat.components.containers\":\"Contenitori\",\"cat.components.charts\":\"Grafici\",\"cat.components.other\":\"Altro\",\"cat.blocks.draw\":\"Disegno\",\"cat.components.draw\":\"Disegno\",\"menu.editText\":\"Scrivi il testo\",\"inspector.drawingHint\":\"Un disegno sullo schema: non ha porte e il programma non lo esegue. Trascina il suo angolo per ridimensionarlo; doppio clic per scriverne il testo.\",\"field.themeColor\":\"colore del tema\",\"field.pickColor\":\"Scegli un colore\",\"palette.search\":\"Cerca…\",\"palette.empty\":\"Nessun modulo installato\",\"palette.noMatch\":\"Non c'è niente\",\"palette.noEngine\":\"Il motore di Logic Studio non risponde\",\"palette.collapse\":\"Comprimi\",\"palette.expand\":\"Espandi\",\"palette.collapseAll\":\"Comprimi tutte\",\"palette.expandAll\":\"Espandi tutte\",\"palette.collapseSubs\":\"Comprimi i gruppi di questa categoria\",\"palette.expandSubs\":\"Espandi i gruppi di questa categoria\",\"palette.otherSub\":\"Altri\",\"port.error\":\"Exception\",\"block.missing\":\"Manca il modulo\",\"block.missingText\":\"Questo blocco ({type}) viene da un modulo che non è installato. Installalo dal Marketplace, o togli il blocco.\",\"limit.blocks\":\"Al massimo {n} blocchi per schema\",\"menu.duplicate\":\"Duplica\",\"menu.mirror\":\"Specchia\",\"menu.label\":\"Etichetta…\",\"menu.labelText\":\"Un nome per questo blocco, che si vede al posto del suo tipo.\",\"menu.openWindow\":\"Apri la sua finestra\",\"menu.removeBlock\":\"Elimina il blocco\",\"menu.removeBlocks\":{\"one\":\"Elimina il blocco\",\"other\":\"Elimina {n} blocchi\"},\"menu.removeLink\":\"Elimina il collegamento\",\"menu.addHere\":\"Aggiungi un blocco qui\",\"menu.selectAll\":\"Seleziona tutto\",\"inspector.title\":\"Proprietà\",\"inspector.nothing\":\"Niente di selezionato\",\"inspector.many\":{\"one\":\"1 blocco selezionato\",\"other\":\"{n} blocchi selezionati\"},\"inspector.links\":{\"one\":\"1 collegamento selezionato\",\"other\":\"{n} collegamenti selezionati\"},\"inspector.schema\":\"Schema\",\"inspector.name\":\"Nome\",\"inspector.blocks\":\"Blocchi\",\"inspector.schemaPorts\":\"Porte di schema\",\"inspector.noSchemaPorts\":\"Nessuna porta: aggiungi un blocco Parametro (ingresso di schema) o Return (uscita di schema) per collegare questo schema agli altri del progetto.\",\"inspector.schemaHint\":\"Gli schemi di un progetto si collegano solo con le loro porte di schema, nella mappa.\",\"inspector.label\":\"Etichetta\",\"inspector.settings\":\"Impostazioni\",\"inspector.ports\":\"Porte\",\"inspector.block\":\"Blocco\",\"inspector.inputs\":\"Ingressi\",\"inspector.outputs\":\"Uscite\",\"inspector.addInput\":\"Aggiungi ingresso\",\"inspector.addOutput\":\"Aggiungi uscita\",\"inspector.addedCount\":\"Aggiunte: {n} di {max}\",\"inspector.basePort\":\"Porta di base: non si toglie\",\"inspector.ofComponent\":\"della componente\",\"inspector.up\":\"Sposta su\",\"inspector.down\":\"Sposta giù\",\"inspector.removePort\":\"Togli\",\"inspector.portSettings\":\"Impostazioni di questa porta\",\"inspector.portSettingsClose\":\"Chiudi le impostazioni di questa porta\",\"inspector.hidePort\":\"Nascondi nel disegno\",\"inspector.showPort\":\"Mostra nel disegno\",\"inspector.linkedPort\":\"Collegata: non si può nascondere\",\"inspector.starts\":\"lo avvia\",\"inspector.startValue\":\"iniziale\",\"inspector.removeQ\":\"Togliere la porta «{name}»?\",\"inspector.removeLinks\":{\"one\":\"Ha 1 collegamento, che viene tolto. Ctrl+Z li rimette.\",\"other\":\"Ha {n} collegamenti, che vengono tolti. Ctrl+Z li rimette.\"},\"inspector.componentRemoveLinks\":{\"one\":\"Ha 1 collegamento negli schemi, che viene tolto.\",\"other\":\"Ha {n} collegamenti negli schemi, che vengono tolti.\"},\"inspector.componentPortsHint\":\"Le porte aggiunte sono della componente nella sua finestra: le ha ogni suo oggetto negli schemi.\",\"inspector.aloneHint\":\"In un progetto, questa porta si collega agli altri schemi nella mappa.\",\"inspector.projectLinks\":\"Collegamenti nel progetto\",\"inspector.noProjectLinks\":\"Non ancora collegata: collegala nella mappa.\",\"inspector.unlink\":\"Scollega\",\"inspector.linkSetting\":\"Collega: diventa un ingresso del blocco\",\"inspector.unlinkSetting\":\"Scollega: torna un'impostazione fissa\",\"inspector.notLinkable\":\"Questa impostazione non si collega (una password, del codice, una console, un'impostazione letta solo all'avvio, o il blocco non lo permette)\",\"inspector.settingLinked\":\"Il valore scritto qui è quello di partenza: mentre il programma gira lo cambia l'ingresso «{name}»\",\"inspector.settingInput\":\"Mentre il programma gira la imposta l'ingresso «{name}» del blocco\",\"inspector.unlinkSettingQ\":\"Scollegare «{name}»?\",\"inspector.unlinkShort\":\"Scollega\",\"inspector.secretSaved\":\"Salvata, cifrata: scrivi per cambiarla\",\"inspector.secretEmpty\":\"Non impostata\",\"inspector.secretClear\":\"Cancella\",\"inspector.secretFailed\":\"La password non è stata salvata: {message}\",\"inspector.errEmpty\":\"Scrivi un nome: non può essere vuoto\",\"inspector.errNumber\":\"Non è un numero: non salvato\",\"inspector.errMin\":\"Almeno {min}: non salvato\",\"inspector.errMax\":\"Al massimo {max}: non salvato\",\"inspector.errPortTaken\":\"C'è già una porta «{name}» in questo schema\",\"inspector.inMap\":\"Nella mappa\",\"inspector.component\":\"Componente UI\",\"inspector.componentAlone\":\"Uno schema da solo non ha finestre.\",\"inspector.window\":\"Finestra\",\"inspector.componentName\":\"Componente\",\"type.number\":\"numero\",\"opt.type.number\":\"numero\",\"type.bool\":\"booleano\",\"opt.type.bool\":\"booleano\",\"type.text\":\"testo\",\"opt.type.text\":\"testo\",\"type.object\":\"oggetto\",\"opt.type.object\":\"oggetto\",\"type.list\":\"lista\",\"opt.type.list\":\"lista\",\"type.matrix\":\"matrice\",\"opt.type.matrix\":\"matrice\",\"type.any\":\"qualsiasi\",\"opt.type.any\":\"qualsiasi\",\"type.pulse\":\"impulso\",\"opt.type.pulse\":\"impulso\",\"opt.op.eq\":\"a = b\",\"opt.op.ne\":\"a ≠ b\",\"opt.op.gt\":\"a > b\",\"opt.op.ge\":\"a ≥ b\",\"opt.op.lt\":\"a < b\",\"opt.op.le\":\"a ≤ b\",\"opt.op.min\":\"minimo\",\"opt.op.max\":\"massimo\",\"opt.op.avg\":\"media\",\"opt.op.abs\":\"valore assoluto\",\"opt.op.round\":\"arrotonda\",\"opt.op.floor\":\"arrotonda per difetto\",\"opt.op.ceil\":\"arrotonda per eccesso\",\"opt.op.sqrt\":\"radice quadrata\",\"opt.op.neg\":\"cambia segno\",\"opt.op.sin\":\"seno\",\"opt.op.cos\":\"coseno\",\"opt.op.log\":\"logaritmo naturale\",\"opt.op.exp\":\"esponenziale\",\"opt.op.upper\":\"MAIUSCOLO\",\"opt.op.lower\":\"minuscolo\",\"opt.op.trim\":\"togli gli spazi ai lati\",\"opt.op.length\":\"lunghezza\",\"opt.op.contains\":\"contiene\",\"opt.op.replace\":\"sostituisci\",\"opt.op.sum\":\"somma\",\"opt.level.normal\":\"normale\",\"opt.level.info\":\"informazione\",\"opt.level.warning\":\"avviso\",\"opt.level.error\":\"errore\",\"opt.format.text\":\"testo\",\"opt.format.json\":\"JSON leggibile\",\"opt.kind.number\":\"numero\",\"opt.kind.text\":\"testo\",\"opt.kind.bool\":\"booleano\",\"opt.kind.json\":\"JSON\",\"opt.kind.key\":\"un tasto\",\"opt.to.number\":\"numero\",\"opt.to.text\":\"testo\",\"opt.to.bool\":\"booleano\",\"opt.to.json\":\"testo JSON\",\"opt.to.parse\":\"da testo JSON\",\"opt.order.asc\":\"crescente\",\"opt.order.desc\":\"decrescente\",\"opt.where.append\":\"in fondo\",\"opt.where.prepend\":\"all'inizio\",\"kind.text\":\"testo\",\"kind.number\":\"numero\",\"kind.bool\":\"booleano\",\"kind.key\":\"un tasto\",\"kind.test\":\"Prova\",\"kind.active\":\"Attivo\",\"state.starting\":\"Si avvia\",\"state.running\":\"In esecuzione\",\"state.stopped\":\"Fermo\",\"state.failed\":\"Fermo per un errore\",\"state.waiting\":\"Aspetta un modulo\",\"console.main\":\"Principale\",\"console.mainHint\":\"La console principale: c'è sempre e riceve le eccezioni che nessun blocco gestisce\",\"console.asking\":\"Aspetta una risposta\",\"console.add\":\"Nuova console\",\"console.idle\":\"Prova il progetto per vedere qui le sue console.\",\"dock.detach\":\"Stacca in una finestra\",\"dock.redock\":\"Riaggancia\",\"dock.redockHint\":\"Rimetti questa scheda nella sua sidebar\",\"dock.close\":\"Chiudi scheda\",\"dock.closeOthers\":\"Chiudi le altre schede di questa sidebar\",\"dock.toLeft\":\"Sposta nella sidebar sinistra\",\"dock.toRight\":\"Sposta nella sidebar destra\",\"dock.before\":\"Sposta prima\",\"dock.after\":\"Sposta dopo\",\"dock.closedTabs\":\"Schede chiuse\",\"dock.closed\":\"chiusa\",\"dock.news\":\"novità\",\"dock.tabs\":\"Schede\",\"dock.side.left\":\"Sidebar sinistra\",\"dock.side.right\":\"Sidebar destra\",\"dock.side.bottom\":\"Sidebar in basso\",\"dock.side.window\":\"In una finestra\",\"dock.reset\":\"Ripristina la disposizione di serie\",\"dock.refuseVertical\":\"Solo schede verticali\",\"dock.refuseHorizontal\":\"Solo schede orizzontali\",\"dock.newWindow\":\"in una finestra nuova\",\"dock.deleteKey\":\"Canc\",\"console.remove\":\"Togli la console\",\"settings.panels.layout\":\"Disposizione delle schede\",\"settings.panels.resetHint\":\"Tutte le schede di nuovo aperte, ognuna nella sua sidebar di serie (Blocchi nella sua finestra), con le larghezze di serie.\",\"settings.panels.resetButton\":\"Ripristina\",\"console.hint\":\"Invio manda · Esc annulla\",\"problems.title\":\"Problemi\",\"problems.none\":\"Nessun problema\",\"problems.missingBlock\":\"Il blocco {block} ({type}) viene da un modulo che non è installato\",\"problems.noWindow\":\"Il blocco {block} rappresenta una componente della finestra «{window}», che non c'è\",\"problems.noComponent\":\"Il blocco {block} rappresenta la componente «{component}», che non c'è\",\"problems.noPortName\":\"Una porta di schema non ha nome\",\"problems.noMain\":\"Il progetto ha finestre ma nessuna finestra main\",\"run.testing\":\"Prova in corso {time}\",\"run.saveFirst\":\"Salvare prima di attivare?\",\"run.saveFirstText\":\"Un programma attivo fa girare il progetto salvato.\",\"run.alreadyActive\":\"«{name}» è già attivo\",\"run.alreadyActiveText\":\"Il programma attivo si ferma e riparte con il progetto com'è adesso.\",\"run.replace\":\"Sostituisci\",\"run.activated\":\"«{name}» è attivo\",\"run.activatedText\":\"Gira in lilOS anche con questa finestra e lilOS chiusi, finché non lo fermi dalla Home.\",\"cat.blocks.program\":\"Programma\",\"tb.args\":\"Argomenti\",\"args.title\":\"Argomenti delle prove\",\"args.text\":\"Come se il programma partisse con lilos logic run FILE seguito da questi. Gli spazi li separano; uno con degli spazi va tra virgolette.\",\"args.label\":\"Argomenti\",\"args.placeholder\":\"per esempio report.csv --verbose --port=8080 -o \\\"Il mio file.txt\\\"\",\"args.save\":\"Tieni\",\"run.closed\":\"Chiuso dal programma con il valore {value}\",\"home.intro\":\"Blocchi logici collegati tra loro: i dati passano sui collegamenti e ogni blocco ci fa qualcosa. Un progetto riunisce schemi e finestre; il motore lo fa girare in lilOS.\",\"home.new\":\"Nuovo progetto\",\"home.open\":\"Apri…\",\"home.recent\":\"Recenti\",\"home.noRecent\":\"Nessun progetto aperto finora\",\"home.programs\":\"I miei programmi\",\"home.noPrograms\":\"Niente in esecuzione: prova un progetto, o attivalo\",\"home.noEngine\":\"Il motore di Logic Studio (modulo logicstudio-engine) non è installato o non risponde.\",\"home.appstore\":\"Apri l'AppStore\",\"home.colName\":\"Programma\",\"home.colKind\":\"Tipo\",\"home.colState\":\"Stato\",\"home.colSince\":\"Da\",\"home.openProject\":\"Apri il progetto\",\"home.stop\":\"Ferma\",\"home.forget\":\"Togli\",\"home.stopQ\":\"Fermare «{name}»?\",\"home.stopText\":\"Non riparte con lilOS finché non lo attivi di nuovo.\",\"home.usage\":\"Quello che uso\",\"usage.active\":\"Programmi attivi\",\"usage.tests\":\"Prove\",\"usage.net\":\"Richieste di rete in questo minuto\",\"usage.log\":\"Registro\",\"usage.cpuMem\":\"Al massimo il {cpu}% della CPU e {mem} MB di memoria per tutti i miei programmi.\",\"map.objectsIn\":\"{n} componenti · oggetti in {list}\",\"map.noObjects\":\"{n} componenti · nessun oggetto negli schemi\",\"map.project\":\"Progetto\",\"map.main\":\"Finestra main\",\"map.links\":\"Collegamenti tra schemi\",\"map.noLinks\":\"Nessun collegamento\",\"map.hint\":\"Trascina da un'uscita di uno schema a un ingresso di un altro per collegarli. Le finestre si raggiungono con gli oggetti delle loro componenti negli schemi.\",\"options.title\":\"Opzioni del progetto\",\"options.general\":\"Generale\",\"options.windows\":\"Finestre\",\"options.consoles\":\"Console\",\"options.app\":\"L'app e le sue finestre\",\"options.name\":\"Nome\",\"options.version\":\"Versione\",\"options.versionHint\":\"Tre numeri: 1.0.0\",\"options.description\":\"Descrizione\",\"options.windowsHint\":\"Le finestre del progetto le apre lilOS. La finestra main è obbligatoria: si apre dal menu applicazioni.\",\"options.noWindows\":\"Il progetto non ha ancora finestre.\",\"options.main\":\"Finestra main\",\"options.mainHint\":\"Si cambia, non si toglie.\",\"options.window\":\"Finestra\",\"options.opensFrom\":\"Si apre da\",\"options.unlinkedHint\":\"Una finestra senza punto d'ingresso si apre solo da un'altra finestra dell'app (un pulsante con «Apri una finestra»).\",\"options.consoleList\":\"Console del progetto\",\"options.consoleName\":\"Nome\",\"options.color\":\"Colore\",\"options.keep\":\"Righe tenute\",\"options.mainConsole\":\"fissa: si rinomina, non si toglie\",\"options.remove\":\"Togli\",\"options.removeHint\":\"Togliendo una console, i suoi blocchi passano alla principale.\",\"options.newConsole\":\"Console {n}\",\"options.removeConsoleQ\":\"Togliere la console «{name}»?\",\"options.outside\":\"Fuori dall'IDE\",\"outside.all\":\"Mostrale tutte\",\"outside.all.hint\":\"ogni console si apre in una finestra quando parte il progetto\",\"outside.onInput\":\"Solo quando chiedono un dato\",\"outside.onInput.hint\":\"una console si apre quando un blocco Input (readline) aspetta\",\"outside.hidden\":\"Non mostrarle\",\"outside.hidden.hint\":\"niente sullo schermo: le righe vanno nel registro come dice «Copia nel registro», le domande prendono il valore predefinito\",\"outside.main\":\"Tutte nella console principale\",\"outside.main.hint\":\"una finestra, ogni riga con il nome della sua console\",\"options.details\":\"Dettagli\",\"options.closeAfter\":\"Chiudi la console dopo la risposta\",\"options.notify\":\"Una notifica quando una console chiede un dato e il progetto non ha finestre aperte\",\"options.copyToLog\":\"Copia nel registro del progetto\",\"log.none\":\"niente\",\"log.warnings\":\"avvisi ed errori\",\"log.all\":\"tutte le righe\",\"options.mainOpens\":\"Con «Tutte nella principale», la principale si apre\",\"mainOpens.start\":\"all'avvio\",\"mainOpens.onInput\":\"quando chiede un dato\",\"options.consoleQuota\":\"Le righe tenute in memoria contano nella tua quota di memoria; quelle copiate nel registro nella quota del registro.\",\"options.appHint\":\"Cosa condividono le finestre del progetto mentre gira: anche nell'app fatta da questo progetto.\",\"options.keepValues\":\"Una finestra riaperta mostra subito gli ultimi valori\",\"options.keepValuesHint\":\"Il motore tiene l'ultimo valore mandato a ogni componente.\",\"options.syncCopies\":\"Le copie della stessa finestra restano allineate\",\"options.syncCopiesHint\":\"La stessa finestra aperta su due dispositivi mostra gli stessi valori; un cambiamento su una si vede sull'altra.\",\"options.commandsHint\":\"Pulsanti, interruttori e cursori mandano qualcosa solo quando qualcuno li usa in una finestra aperta: quando una finestra si apre non viene «ripremuto» niente.\",\"status.window\":\"{n} componenti / {max} · {w} × {h}\",\"window.design\":\"Progetta\",\"window.preview\":\"Anteprima\",\"window.previewOf\":\"Anteprima\",\"window.window\":\"Finestra\",\"window.title\":\"Titolo\",\"window.width\":\"Larghezza (px)\",\"window.height\":\"Altezza (px)\",\"window.resizable\":\"L'utente può ridimensionarla\",\"window.resize\":\"Trascina per ridimensionare la finestra\",\"window.resizeHint\":\"Oppure trascina il bordo destro, il bordo in basso o l'angolo della finestra. La dimensione è quella del contenuto, senza la barra del titolo.\",\"window.opening\":\"All'apertura\",\"window.state\":\"Stato\",\"window.state.normal\":\"Normale\",\"window.state.maximized\":\"Estesa\",\"window.modal\":\"Finestra di dialogo\",\"window.modalHint\":\"Finché è aperta, le altre finestre dell'app aperte prima non si possono usare: un clic su di loro porta avanti questa.\",\"window.onTop\":\"Sempre in primo piano\",\"window.flag.modal\":\"Dialogo\",\"window.flag.onTop\":\"In primo piano\",\"window.opens\":\"Si apre da\",\"window.hint\":\"Aggiungi le componenti dalla tavolozza a sinistra: un clic la mette nel contenitore selezionato, trascinandola va dove mostra la linea blu.\",\"window.missing\":\"Questa componente ({type}) viene da un modulo che non è installato.\",\"window.portsHint\":\"← quello che imposta uno schema, → quello che fa l'utente. Gli schemi raggiungono la componente con il suo oggetto.\",\"window.object\":\"Oggetti negli schemi\",\"window.openObject\":\"Aprilo nello schema\",\"window.noObject\":\"Nessuno schema ha ancora il suo oggetto: senza, la componente si vede ma non fa niente.\",\"window.inSchema\":\"Nello schema\",\"window.makeObject\":\"Crea il suo oggetto\",\"window.inOtherSchema\":\"Anche nello schema\",\"window.makeObjectToo\":\"Mettilo anche in questo schema\",\"window.askTitle\":\"In quale schema va il blocco logico di «{name}»?\",\"window.askText\":\"Ogni componente UI ha il suo oggetto in uno schema: gli altri blocchi di quello schema si collegano a lui. Puoi crearlo anche dopo, in Proprietà.\",\"window.newSchema\":\"Nuovo schema…\",\"window.later\":\"Dopo\",\"window.remove\":\"Elimina la componente\",\"window.removeQ\":\"Eliminare la componente?\",\"window.removeLinked\":\"Si eliminano anche i suoi oggetti negli schemi, e sono collegati ad altri blocchi: {list}. Quei collegamenti verranno tolti.\",\"window.linkedOne\":\"«{schema}» (1 collegamento)\",\"window.linkedMany\":\"«{schema}» ({n} collegamenti)\",\"limit.components\":\"Al massimo {n} componenti per finestra\",\"action.none\":\"Niente\",\"action.open\":\"Apri una finestra\",\"action.close\":\"Chiudi questa finestra\",\"action.hint\":\"Manda anche «premuto» al suo oggetto nello schema.\",\"opt.size.small\":\"piccolo\",\"opt.size.normal\":\"normale\",\"opt.size.title\":\"titolo\",\"opt.align.start\":\"inizio\",\"opt.align.center\":\"centro\",\"opt.align.end\":\"fine\",\"opt.align.stretch\":\"tutta la larghezza\",\"opt.variant.primary\":\"principale\",\"opt.variant.normal\":\"normale\",\"opt.variant.danger\":\"pericolo\",\"opt.color.green\":\"verde\",\"opt.color.red\":\"rosso\",\"opt.color.yellow\":\"giallo\",\"opt.color.blue\":\"blu\",\"opt.fit.contain\":\"tutta l'immagine\",\"opt.fit.cover\":\"riempi lo spazio\",\"opt.kind.date\":\"data\",\"opt.kind.time\":\"ora\",\"opt.kind.datetime-local\":\"data e ora\",\"opt.kind.file\":\"un file\",\"opt.kind.folder\":\"una cartella\",\"opt.kind.line\":\"linea\",\"opt.kind.space\":\"spazio\",\"home.openWindow\":\"Apri la finestra\",\"tb.createApp\":\"Crea app…\",\"app.title\":\"Crea un'app da «{name}»\",\"app.text\":\"L'app ha le finestre del progetto e usa il motore di questo lilOS. Per ora non si installa: gira dalla sua cartella, solo per te, mentre le sue finestre sono aperte.\",\"app.where\":\"Il pacchetto va in {folder}<id>: apri il suo file .lsapp per eseguirla di nuovo.\",\"app.folder\":\"App create\",\"app.id\":\"Id\",\"app.badId\":\"Lettere minuscole, cifre e -, iniziando con una lettera\",\"app.version\":\"Versione\",\"app.description\":\"Descrizione\",\"app.icon\":\"Icona\",\"app.color\":\"Colore\",\"app.color.green\":\"verde\",\"app.color.blue\":\"blu\",\"app.color.violet\":\"viola\",\"app.color.teal\":\"verde acqua\",\"app.color.orange\":\"arancione\",\"app.color.red\":\"rosso\",\"app.create\":\"Crea\",\"app.createRun\":\"Crea ed esegui\",\"app.done\":\"«{name}» è pronta\",\"app.doneText\":\"Il pacchetto è in {path}. Apri il suo file .lsapp per eseguirla.\",\"app.failed\":\"Non si è potuta creare l'app\",\"app.appName\":\"Nome dell'app\",\"kind.app\":\"App (non installata)\",\"kind.cli\":\"Riga di comando\",\"tb.docs\":\"Documentazione\",\"menu.docs\":\"Documentazione\",\"menu.docsSchema\":\"Documentazione dell'editor degli schemi\",\"menu.docsWindow\":\"Documentazione dell'editor delle finestre\",\"menu.openObject\":\"Mostra il suo oggetto nello schema\",\"palette.add\":\"Aggiungi\",\"docs.title\":\"Documentazione di Logic Studio\",\"docs.back\":\"Indietro (Alt+←)\",\"docs.forward\":\"Avanti (Alt+→)\",\"docs.home\":\"Pagina iniziale\",\"docs.search\":\"Cerca nella documentazione\",\"docs.contents\":\"Indice\",\"docs.loading\":\"Caricamento…\",\"docs.failed\":\"Non è stato possibile leggere la pagina: {error}\",\"docs.missingTitle\":\"Pagina non trovata\",\"docs.missingType\":\"«{name}» ({type}) non ha ancora una pagina di documentazione.\",\"docs.missing\":\"Non c'è nessuna pagina all'indirizzo «{address}».\",\"docs.packIndex\":\"Vai alla pagina del modulo\",\"docs.ide\":\"Guida dell'IDE\",\"docs.overview\":\"Panoramica\",\"docs.noResults\":\"Nessun risultato.\",\"group.run\":\"Run\",\"group.name\":\"Gruppo\",\"group.blocks\":\"{n} blocchi\",\"group.thread\":\"Thread\",\"group.collapse\":\"Comprimi\",\"group.expand\":\"Espandi\",\"group.runOff\":\"Run non è collegata: i blocchi del gruppo non partono\",\"group.runOn\":\"Run è collegata ({n}): a ogni impulso il gruppo riparte, dai blocchi che partono da soli (come Valore)\",\"group.runInside\":\"Dentro il gruppo, Run manda il suo impulso a {n} porte\",\"group.make\":\"Raggruppa\",\"group.addTo\":\"Aggiungi al gruppo\",\"group.takeOut\":\"Togli dal gruppo\",\"group.rename\":\"Rinomina il gruppo\",\"group.threadToggle\":\"Esegui in un thread a parte\",\"group.ungroup\":\"Sciogli il gruppo\",\"group.remove\":\"Elimina il gruppo e i suoi blocchi\",\"group.manySel\":\"{blocks} blocchi e {groups} gruppi selezionati\",\"group.collapsedField\":\"Compresso in un blocco\",\"group.threadField\":\"Esegui in un thread a parte\",\"group.threadHint\":\"I blocchi del gruppo girano a parte dal resto del programma: un blocco lento non rallenta gli altri. Ogni thread ha metà della tua quota di memoria.\",\"group.threadNo\":\"Ingressi e Uscite di schema e oggetti della UI non possono stare in un gruppo con un thread a parte: il motore rifiuta lo schema.\",\"group.exposed\":\"Porte esposte\",\"group.noExposed\":\"Nessuna porta esposta: niente fuori dal gruppo raggiunge i suoi blocchi.\",\"group.exposeHint\":\"Per esporre una porta collegala da fuori del gruppo, oppure usa il pulsante accanto al suo occhio nelle proprietà del blocco.\",\"group.expose\":\"Esponi fuori dal gruppo\",\"group.unexpose\":\"Non esporre\",\"group.unexposeQ\":\"Non esporre più «{name}»?\",\"group.inGroup\":\"Nel gruppo «{name}»\",\"group.show\":\"Mostra il gruppo\",\"settings.loading\":\"Lettura…\",\"settings.noEngine\":\"Il motore di Logic Studio (modulo logicstudio-engine) non è installato o non risponde.\",\"settings.mine.label\":\"Il mio uso\",\"settings.mine.usage\":\"Quello che usano i miei programmi\",\"settings.mine.programs\":\"I miei programmi\",\"settings.admin.title\":\"Amministrazione\",\"settings.admin.where\":\"Limiti, quote, programmi di tutti e hardware\",\"settings.admin.whereHint\":\"Quello che gli amministratori decidono per tutti gli utenti di Logic Studio è in Pannello di controllo → Logic Studio.\",\"settings.admin.open\":\"Apri il Pannello di controllo\",\"settings.active\":\"Programmi attivi\",\"settings.activeHint\":\"Girano anche a lilOS chiuso.\",\"settings.tests\":\"Prove in corso\",\"settings.testsHint\":\"Una prova si ferma da sola dopo {min} minuti.\",\"settings.net\":\"Richieste di rete in questo minuto\",\"settings.log\":\"Registro\",\"settings.cpuMem\":\"CPU e memoria\",\"settings.cpuMemValue\":\"al massimo {cpu}% · {mem} MB\",\"settings.noPrograms\":\"Nessun programma\",\"settings.program\":\"Programma\",\"settings.kind\":\"Tipo\",\"settings.state\":\"Stato\",\"settings.since\":\"Da\",\"settings.kind.test\":\"Prova\",\"settings.kind.active\":\"Attivo\",\"settings.state.starting\":\"Si avvia\",\"settings.state.running\":\"In esecuzione\",\"settings.state.stopped\":\"Fermo\",\"settings.state.failed\":\"Fermo per un errore\",\"settings.state.waiting\":\"Aspetta un modulo\",\"settings.stop\":\"Ferma\",\"settings.stopConfirm\":\"Fermalo\",\"settings.forget\":\"Togli\",\"settings.packages.label\":\"Moduli\",\"settings.packages.title\":\"Moduli di blocchi e componenti\",\"settings.packages.counts\":\"{blocks} blocchi · {components} componenti\",\"settings.packages.more\":\"Altri moduli\",\"settings.packages.moreHint\":\"Blocchi e componenti nuovi arrivano con i moduli di Logic Studio: installali dal Marketplace.\",\"settings.kind.app\":\"App (non installata)\",\"settings.kind.cli\":\"Riga di comando\",\"settings.title\":\"Impostazioni di Logic Studio\",\"settings.mine.description\":\"Quanto usano i tuoi programmi della tua quota, e i tuoi programmi.\",\"settings.packages.description\":\"I moduli di blocchi e componenti che vedi: i tuoi e quelli installati per tutti.\",\"home.settings\":\"Impostazioni\",\"pw.foot\":\"Clic: aggiungi · Trascina nell'editor · F1: guida\",\"pw.searchIn\":\"Cerca in {group}…\",\"pw.searchAllBlocks\":\"Cerca in tutti i blocchi…\",\"pw.searchAllComponents\":\"Cerca in tutti i componenti…\",\"pw.scopeGroup\":\"Cerca solo in {group}\",\"pw.scopeAll\":\"Cerca ovunque\",\"pw.groups\":\"Gruppi\",\"pw.count\":\"{groups} gruppi · {items}\",\"pw.open\":\"Apri ›\",\"pw.noMatch\":\"Nessun risultato per «{q}»\",\"pw.noMatchIn\":\"Nessun risultato per «{q}» in {group}\",\"pw.alsoElsewhere\":\"Anche in altri gruppi: {n}\",\"pw.searchEverywhere\":\"Cerca ovunque\",\"settings.palette.label\":\"Blocchi e componenti\",\"settings.palette.description\":\"Dove scegli i blocchi degli schemi e i componenti delle finestre, e come li vedi.\",\"settings.palette.where\":\"Dove sono\",\"settings.palette.show\":\"Mostra blocchi e componenti\",\"settings.palette.panel\":\"In una sidebar, come elenco\",\"settings.palette.window\":\"In una finestra, come icone\",\"settings.palette.panelHint\":\"Un elenco per categorie, una scheda delle sidebar: trascinala dove preferisci.\",\"settings.palette.windowHint\":\"Gruppi e icone in una finestra a parte: la scheda Blocchi staccata. «Riaggancia» nella finestra la rimette nella sua sidebar. Ctrl+B la apre e la chiude.\",\"settings.palette.windowTitle\":\"La finestra\",\"settings.palette.iconSize\":\"Dimensione delle icone\",\"settings.palette.size.s\":\"Piccole\",\"settings.palette.size.m\":\"Medie\",\"settings.palette.size.l\":\"Grandi\",\"settings.palette.names\":\"Nome sotto l'icona\",\"settings.palette.namesHint\":\"Molti blocchi hanno la stessa icona: senza il nome si confondono\",\"settings.palette.onTop\":\"Sempre in primo piano\",\"settings.palette.onTopHint\":\"La finestra non finisce dietro l'editor\",\"settings.palette.autoOpen\":\"Apri da sola\",\"settings.palette.autoOpenHint\":\"Quando apri uno schema o una finestra del progetto\",\"settings.panels.label\":\"Pannelli\",\"settings.panels.description\":\"Quando le sidebar si aprono da sole, e la disposizione delle loro schede.\",\"settings.panels.title\":\"Sidebar che si aprono da sole\",\"settings.panels.auto\":\"Apri le sidebar quando servono\",\"settings.panels.autoHint\":\"Proprietà e le console partono ridotte: una sidebar ridotta si apre quando selezioni un blocco, un collegamento, una componente o un elemento della mappa (Proprietà) o quando arriva una riga (una console). Domande e problemi la aprono sempre; una scheda chiusa resta chiusa, tranne una console che fa una domanda. Se lo spegni, le sidebar restano come le lasci.\",\"settings.schemas.label\":\"Schemi\",\"settings.schemas.description\":\"Come gli schemi mostrano i valori, i collegamenti e i colori dei tipi.\",\"settings.schemas.values\":\"Valori durante la prova\",\"settings.schemas.portValues\":\"Valori sulle porte\",\"settings.schemas.portValuesHint\":\"L'ultimo valore arrivato a un ingresso, accanto al suo nome.\",\"settings.schemas.linkValues\":\"Valori sui collegamenti\",\"settings.schemas.linkValuesHint\":\"Un'etichetta a metà di ogni collegamento con l'ultimo valore passato. Con i valori sulle porte o sui collegamenti, il valore compare anche passando il mouse su un collegamento.\",\"settings.schemas.hidden\":\"Valori nascosti\",\"settings.schemas.hiddenHint\":\"Con tutti e due spenti i valori non si vedono da nessuna parte, nemmeno passando il mouse su un collegamento: il motore non li manda nemmeno, e la prova lavora meno.\",\"settings.schemas.links\":\"Collegamenti\",\"settings.schemas.arrows\":\"Direzione dei collegamenti\",\"settings.schemas.arrowsHint\":\"Piccole frecce indicano in che verso passa il valore: a 20 px dai blocchi visibili, a 50 px dal bordo della vista dal lato di un blocco fuori vista.\",\"settings.schemas.flow\":\"Collegamenti animati\",\"settings.schemas.flowHint\":\"Durante la prova, il tratteggio dei collegamenti su cui è passato un valore scorre nel verso del valore. Spento: il tratteggio sta fermo.\",\"settings.schemas.colors\":\"Colori dei tipi\",\"settings.schemas.type.number\":\"Numero\",\"settings.schemas.type.bool\":\"Booleano\",\"settings.schemas.type.text\":\"Testo\",\"settings.schemas.type.object\":\"Oggetto\",\"settings.schemas.type.list\":\"Lista\",\"settings.schemas.type.matrix\":\"Matrice\",\"settings.schemas.type.any\":\"Qualsiasi\",\"settings.schemas.type.pulse\":\"Impulso\",\"settings.schemas.type.error\":\"Errore\",\"settings.schemas.reset\":\"Colori di partenza\",\"settings.schemas.resetHint\":\"I colori di tutti i tipi tornano quelli di partenza.\",\"settings.schemas.resetButton\":\"Ripristina i colori\",\"settings.palette.openNow\":\"La finestra dei blocchi\",\"settings.palette.openButton\":\"Apri\",\"cmd.save\":\"Salva tutto\",\"cmd.test\":\"Prova o ferma\",\"cmd.docs\":\"Documentazione\",\"cmd.palette\":\"Mostra o nascondi Blocchi\",\"bar.file\":\"File\",\"bar.home\":\"Home\",\"bar.undo\":\"Annulla\",\"bar.run\":\"Esegui\",\"bar.view\":\"Visualizza\",\"bar.help\":\"Aiuto\",\"bar.new\":\"Nuovo\",\"bar.open\":\"Apri\",\"bar.save\":\"Salva\",\"bar.tab\":\"Scheda\",\"bar.newProject\":\"Nuovo progetto…\",\"bar.openProject\":\"Apri progetto…\",\"bar.recent\":\"Apri recenti\",\"bar.saveAll\":\"Salva tutto\",\"bar.closeTab\":\"Chiudi scheda\",\"bar.test\":\"Prova\",\"bar.service\":\"Servizio\",\"bar.zoom\":\"Zoom\",\"bar.leftPanel\":\"Sidebar sinistra\",\"bar.rightPanel\":\"Sidebar destra\",\"bar.consoles\":\"Sidebar in basso\",\"bar.panels\":\"Pannelli\",\"bar.links\":\"Collegamenti\",\"bar.portValues\":\"Valori sulle porte\",\"bar.linkValues\":\"Valori sui collegamenti\",\"bar.linkArrows\":\"Direzione\",\"bar.linkFlow\":\"Animazione\",\"bar.goTo\":\"Vai a\",\"bar.guide.schema\":\"Guida degli schemi\",\"bar.guide.window\":\"Guida delle finestre\",\"bar.guide.map\":\"Guida dei progetti\",\"bar.guideIde\":\"Guida di Logic Studio\",\"bar.shortcuts\":\"Scorciatoie da tastiera\",\"bar.selection\":\"Selezione\",\"bar.remove\":\"Elimina\",\"bar.blocks\":\"Blocchi\",\"bar.addBlock\":\"Aggiungi blocco\",\"bar.components\":\"Componenti\",\"bar.addComponent\":\"Aggiungi componente\",\"bar.arrange\":\"Disponi\",\"bar.mode\":\"Modalità\",\"bar.project\":\"Progetto\",\"bar.ctx.block\":\"Blocco\",\"bar.ctx.link\":\"Collegamento\",\"bar.ctx.component\":\"Componente\",\"bar.ctx.element\":\"Elemento\",\"bar.group\":\"Gruppo\",\"bar.blockDocs\":\"Documentazione del blocco\",\"bar.removeBlocks\":\"Elimina\",\"bar.groupCollapsed\":\"Ridotto\",\"bar.groupDocs\":\"Documentazione dei gruppi\",\"bar.linkDocs\":\"Documentazione dei collegamenti\",\"bar.componentDocs\":\"Documentazione del componente\",\"clip.group\":\"Appunti\",\"clip.cut\":\"Taglia\",\"clip.copy\":\"Copia\",\"clip.paste\":\"Incolla\",\"clip.pasteHere\":\"Incolla qui\",\"cat.blocks.templates\":\"Template\",\"cat.components.templates\":\"Template\",\"tpl.group\":\"Template\",\"tpl.pack\":\"Template\",\"tpl.saveAs\":\"Salva come template…\",\"tpl.saveWindow\":\"Salva la finestra come template…\",\"tpl.saveSelection\":\"Salva la selezione come template…\",\"tpl.saveSelectionShort\":\"Salva come template\",\"tpl.saveProject\":\"Salva il progetto come template…\",\"tpl.manager\":\"I miei template\",\"tpl.saveTitle\":\"Salva come template\",\"tpl.name\":\"Nome\",\"tpl.description\":\"Descrizione\",\"tpl.category\":\"Categoria\",\"tpl.noCategory\":\"— nessuna —\",\"tpl.replaceQ\":\"Sostituire il template «{name}»?\",\"tpl.replaceText\":\"In questa categoria c'è già un template con questo nome: viene sostituito da quello nuovo.\",\"tpl.replace\":\"Sostituisci\",\"tpl.saved\":\"Template «{name}» salvato.\",\"tpl.saveFailed\":\"Non si è potuto salvare il template\",\"tpl.useFailed\":\"Non si è potuto usare il template\",\"tpl.openFailed\":\"Non si è potuto aprire il template\",\"tpl.notTemplate\":\"Non è un template di Logic Studio (.lstpl)\",\"tpl.gone\":\"Il file del template non c'è più\",\"tpl.tooBig\":\"Il file del template è troppo grande\",\"tpl.warn.secrets\":{\"one\":\"La password di 1 blocco non viene salvata: la si scrive di nuovo dove si usa il template.\",\"other\":\"Le password di {n} blocchi non vengono salvate: le si scrive di nuovo dove si usa il template.\"},\"tpl.warn.linkOne\":\"1 collegamento verso blocchi fuori dalla selezione non viene salvato.\",\"tpl.warn.links\":\"{n} collegamenti verso blocchi fuori dalla selezione non vengono salvati.\",\"tpl.warn.objects\":\"Gli oggetti delle componenti UI, dove non vanno bene, avranno Finestra e Componente da scegliere di nuovo.\",\"tpl.warn.resources\":\"Troppo grandi per il template (oltre 10 MB in tutto), lasciati fuori: {list}\",\"tpl.warn.opens\":\"I pulsanti che aprono un'altra finestra non fanno niente dove il progetto non ha una finestra con quel nome.\",\"tpl.note.components\":{\"one\":\"1 oggetto di una componente UI ha la componente da scegliere di nuovo (Proprietà).\",\"other\":\"{n} oggetti di componenti UI hanno la componente da scegliere di nuovo (Proprietà).\"},\"tpl.note.consoles\":\"Console che questo progetto non ha, al loro posto c'è la principale: {list}.\",\"tpl.note.missing\":\"Moduli non installati (i loro blocchi sono tratteggiati): {list}.\",\"tpl.note.actions\":{\"one\":\"1 pulsante apriva una finestra che questo progetto non ha: ora non fa niente.\",\"other\":\"{n} pulsanti aprivano una finestra che questo progetto non ha: ora non fanno niente.\"},\"tpl.note.noResources\":\"Uno schema da solo non ha la cartella risorse/: le immagini del template non sono state copiate.\",\"tpl.sum.blocks\":{\"one\":\"1 blocco\",\"other\":\"{n} blocchi\"},\"tpl.sum.groups\":{\"one\":\"1 gruppo\",\"other\":\"{n} gruppi\"},\"tpl.sum.links\":{\"one\":\"1 collegamento\",\"other\":\"{n} collegamenti\"},\"tpl.sum.components\":{\"one\":\"1 componente\",\"other\":\"{n} componenti\"},\"tpl.sum.schemas\":{\"one\":\"1 schema\",\"other\":\"{n} schemi\"},\"tpl.sum.windows\":{\"one\":\"1 finestra\",\"other\":\"{n} finestre\"},\"tpl.sum.files\":{\"one\":\"1 file di risorse/\",\"other\":\"{n} file di risorse/\"},\"tpl.addQ\":\"Aggiungere il template «{name}» ai tuoi?\",\"tpl.add\":\"Aggiungi\",\"tpl.filters\":\"Mostra\",\"tpl.import\":\"Importa…\",\"tpl.showFolder\":\"Apri la cartella\",\"tpl.all\":\"Tutti\",\"tpl.categories\":\"Categorie\",\"tpl.none\":\"Nessun template per ora. Salvane uno con «Salva come template…» da uno schema, una finestra o il progetto.\",\"tpl.noneHere\":\"Nessuno qui.\",\"tpl.broken\":\"File non leggibile\",\"tpl.use\":\"Usa\",\"tpl.editDescription\":\"Descrizione…\",\"tpl.moveTo\":\"Categoria…\",\"tpl.showFile\":\"Mostra nel File Manager\",\"tpl.pick\":\"Scegli un template.\",\"tpl.kindLabel\":\"Tipo\",\"tpl.uses\":\"Usa\",\"tpl.savedAt\":\"Salvato\",\"tpl.file\":\"File\",\"tpl.useHint.fragment\":\"Apri uno schema per metterlo lì.\",\"tpl.useHint.schema\":\"Apri uno schema per metterlo lì, o sceglilo in Nuovo schema.\",\"tpl.useHint.window\":\"Apri una finestra in Progetta per metterci le sue componenti, o sceglilo in Nuova finestra.\",\"tpl.useHint.windowPart\":\"Apri una finestra in Progetta per metterlo lì.\",\"tpl.nameTaken\":\"In questa categoria c'è già un template con questo nome\",\"tpl.removeQ\":\"Eliminare il template «{name}»?\",\"tpl.removeText\":\"Il suo file va nel cestino.\",\"tpl.startFrom\":\"Parti da\",\"ptype.label\":\"Tipo di progetto\",\"ptype.choose\":\"Tipo di progetto o template di progetto\",\"ptype.types\":\"Tipi di progetto\",\"ptype.templates\":\"Template di progetto\",\"ptype.open\":\"App con finestre\",\"ptype.open.hint\":\"Le sue finestre si aprono dal menu applicazioni; «Crea app…» ne fa un'app di lilOS.\",\"ptype.service\":\"Servizio\",\"ptype.service.hint\":\"Senza finestre: «Attiva» lo fa girare nel kernel, anche con lilOS chiuso nel browser, e riparte con lilOS.\",\"ptype.cli\":\"Programma da riga di comando\",\"ptype.cli.hint\":\"Riceve argomenti e restituisce un valore (Exit): si esegue da un terminale con lilos logic run.\",\"ptype.service.appTitle\":\"«{name}» è un servizio\",\"ptype.service.appText\":\"Un servizio non ha un'app da aprire: «Attiva» lo fa girare nel kernel, anche con lilOS chiuso. Puoi fare l'app lo stesso, se il progetto ha delle finestre.\",\"ptype.cli.appTitle\":\"«{name}» è un programma da riga di comando\",\"ptype.cli.appText\":\"Eseguilo da un terminale:\\n\\n{command} ARGOMENTI…\\n\\nPuoi fare l'app lo stesso, se il progetto ha delle finestre.\",\"ptype.appAnyway\":\"Crea l'app lo stesso\",\"tpl.startEmptySchema\":\"Schema vuoto\",\"tpl.startEmptyWindow\":\"Finestra vuota\",\"tpl.kind.fragment\":\"Parte di schema\",\"tpl.kinds.fragment\":\"Parti di schema\",\"tpl.kind.schema\":\"Schema\",\"tpl.kinds.schema\":\"Schemi\",\"tpl.kind.window\":\"Finestra\",\"tpl.kinds.window\":\"Finestre\",\"tpl.kind.windowPart\":\"Parte di finestra\",\"tpl.kinds.windowPart\":\"Parti di finestra\",\"tpl.kind.project\":\"Progetto\",\"tpl.kinds.project\":\"Progetti\",\"model.noGrow\":\"Questo non permette di aggiungere porte\",\"model.maxAdded\":\"Al massimo {n} porte aggiunte\",\"model.unknownBlock\":\"Blocco sconosciuto\",\"model.onlyAdded\":\"Si possono togliere solo le porte aggiunte\",\"model.notSchema\":\"Questo non è uno schema di Logic Studio (.lsch)\",\"model.notWindow\":\"Questa non è una finestra di Logic Studio (.lsui)\",\"model.notProject\":\"Questo non è un progetto di Logic Studio (.lsproj)\",\"model.intoContainer\":\"I componenti vanno solo dentro un contenitore\",\"model.unknownComponent\":\"Componente sconosciuto\",\"model.mainConsole\":\"La console principale non si può togliere\",\"model.error\":\"Exception\",\"model.missing\":\"Il modulo non c'è\",\"liveConsole.hint\":\"Invio manda · Esc annulla\",\"liveConsole.answer\":\"Risposta\",\"liveConsole.text\":\"testo\",\"liveConsole.number\":\"numero\",\"liveConsole.bool\":\"booleano\",\"liveConsole.key\":\"un tasto\",\"host.consoleTitle\":\"Console {name}\",\"host.consoleAll\":\"Console\",\"host.noWindows\":\"{name} non ha finestre\",\"host.notRunning\":\"{name} non è in esecuzione: attivalo in Logic Studio\",\"host.gone\":\"Il programma non c'è più\",\"host.badApp\":\"Questa non è un'app creata da Logic Studio, oppure mancano i suoi file\",\"host.consentTitle\":\"Eseguire «{name}»?\",\"host.consentText\":\"Questa app è stata fatta con Logic Studio e gira a tuo nome. Può:\",\"host.consentFrom\":\"Da {path}. Eseguila solo se ti fidi di chi l'ha fatta.\",\"host.capFiles\":\"leggere e cambiare i tuoi file\",\"host.capNet\":\"fare richieste su internet\",\"host.capNotify\":\"mandarti notifiche\",\"host.capEvents\":\"mandare eventi al tuo lilOS\",\"host.capHardware\":\"usare l’hardware del computer su cui gira lilOS (porte seriali, USB, webcam, audio…)\",\"host.run\":\"Esegui\",\"host.cancel\":\"Annulla\",\"host.appFailed\":\"{name} non è partito: {error}\",\"cp.label\":\"Logic Studio\",\"cp.description\":\"Per gli amministratori: limiti, quote, programmi e hardware di tutti gli utenti di Logic Studio.\",\"cp.loading\":\"Lettura…\",\"cp.noEngine\":\"Il motore di Logic Studio (modulo logicstudio-engine) non è installato o non risponde.\",\"cp.noSettings\":\"Solo un amministratore vede le impostazioni del motore.\",\"cp.noPrograms\":\"Nessun programma\",\"cp.program\":\"Programma\",\"cp.user\":\"Utente\",\"cp.kind\":\"Tipo\",\"cp.state\":\"Stato\",\"cp.since\":\"Da\",\"cp.kind.test\":\"Prova\",\"cp.kind.active\":\"Attivo\",\"cp.state.starting\":\"Si avvia\",\"cp.state.running\":\"In esecuzione\",\"cp.state.stopped\":\"Fermo\",\"cp.state.failed\":\"Fermo per un errore\",\"cp.state.waiting\":\"Aspetta un modulo\",\"cp.stop\":\"Ferma\",\"cp.stopConfirm\":\"Fermalo\",\"cp.forget\":\"Togli\",\"cp.limits.label\":\"Limiti\",\"cp.limits.all\":\"Per tutti gli utenti\",\"cp.limits.schemas\":\"Schemi\",\"cp.limits.projects\":\"Progetti\",\"cp.limits.when\":\"Quando contano\",\"cp.limits.whenHint\":\"Per i programmi che partono da ora: quelli in esecuzione tengono i limiti con cui sono partiti.\",\"cp.quota.label\":\"Quote\",\"cp.quota.defaults\":\"Quote di ogni utente\",\"cp.quota.users\":\"Le quote di un utente\",\"cp.quota.usersHint\":\"Vuoto: la quota di ogni utente (in grigio). Un numero: quella sua.\",\"cp.quota.maxActive\":\"Attivi\",\"cp.quota.maxTests\":\"Prove\",\"cp.quota.cpuPercent\":\"CPU %\",\"cp.quota.memoryMb\":\"Memoria MB\",\"cp.quota.netPerMinute\":\"Richieste/min\",\"cp.quota.logMb\":\"Registro MB\",\"cp.reset\":\"Predefinita\",\"cp.running.label\":\"In esecuzione\",\"cp.running.title\":\"Programmi di tutti gli utenti\",\"cp.hw.label\":\"Hardware\",\"cp.hw.missing\":\"Il modulo Hardware non è installato\",\"cp.hw.missingHint\":\"Installa il modulo Hardware dal Marketplace di Logic Studio, per tutti, per far usare ai blocchi porte seriali, USB, webcam, audio e gli altri dispositivi di questo computer.\",\"cp.hw.error\":\"Il modulo Hardware non risponde\",\"cp.hw.everybody\":\"Permesso a tutti\",\"cp.hw.admins\":\"Amministratori\",\"cp.hw.adminsHint\":\"Gli amministratori possono sempre usare ogni dispositivo. Gli altri solo quello che è acceso qui o permesso a loro qui sotto.\",\"cp.hw.perUser\":\"Permesso a un utente\",\"cp.hw.perUserHint\":\"«Come tutti» segue gli interruttori qui sopra; «Sì» e «No» decidono solo per quell'utente.\",\"cp.hw.noUsers\":\"Non ci sono utenti oltre agli amministratori.\",\"cp.hw.asAll\":\"Come tutti\",\"cp.hw.yes\":\"Sì\",\"cp.hw.no\":\"No\",\"cp.hw.tools\":\"Trovati su questo computer\",\"cp.hw.found\":\"Trovato\",\"cp.hw.notFound\":\"Non trovato\",\"cp.hw.library\":\"Libreria del modulo\",\"cp.hw.tool\":\"Programma del sistema\",\"cp.hw.refresh\":\"Cerca di nuovo\",\"cp.hw.refreshHint\":\"Dopo aver installato un programma (per esempio ffmpeg) o collegato un dispositivo.\",\"cp.hw.refreshButton\":\"Cerca di nuovo\",\"cp.hw.class.serial\":\"Porte seriali\",\"cp.hw.class.usb\":\"USB\",\"cp.hw.class.hid\":\"Dispositivi HID\",\"cp.hw.class.camera\":\"Webcam\",\"cp.hw.class.audio\":\"Audio\",\"cp.hw.class.midi\":\"MIDI\",\"cp.hw.class.system\":\"Informazioni di sistema\",\"cp.hw.class.gpio\":\"GPIO e I²C\",\"cp.hw.classHint.serial\":\"Porte COM e adattatori USB-seriale: leggere, scrivere, DTR e RTS.\",\"cp.hw.classHint.usb\":\"Elenco dei dispositivi USB, eventi di collegamento e scollegamento, trasferimenti diretti.\",\"cp.hw.classHint.hid\":\"Gamepad, lettori di badge, schede su misura: leggere e scrivere report.\",\"cp.hw.classHint.camera\":\"Foto, fotogrammi e video dalle webcam (serve ffmpeg).\",\"cp.hw.classHint.audio\":\"Suoni e toni, sintesi vocale, registrazione, livello del microfono, volume di sistema.\",\"cp.hw.classHint.midi\":\"Messaggi MIDI in ingresso e in uscita.\",\"cp.hw.classHint.system\":\"CPU, memoria, temperature, batteria, dischi, interfacce di rete, stampanti.\",\"cp.hw.classHint.gpio\":\"Piedini e bus I²C (solo Linux, per esempio un Raspberry Pi).\",\"cp.kind.app\":\"App (non installata)\",\"cp.kind.cli\":\"Riga di comando\",\"cp.group.mine\":\"Generale\",\"cp.group.admin\":\"Amministrazione\",\"cp.limits.description\":\"I limiti del motore, uguali per tutti gli utenti.\",\"cp.quota.description\":\"Quanto può usare ogni utente: le quote di tutti e quelle di un singolo utente.\",\"cp.running.description\":\"I programmi di tutti gli utenti, da fermare.\",\"cp.hw.description\":\"Chi può usare quali dispositivi di questo computer con i blocchi Hardware.\",\"cp.mods.label\":\"Moduli\",\"cp.mods.all\":\"Per tutti\",\"cp.mods.allHint\":\"I moduli di Logic Studio installati per ogni utente. Gli amministratori li installano dal Marketplace di Logic Studio.\",\"cp.mods.module\":\"Modulo\",\"cp.mods.version\":\"Versione\",\"cp.mods.state\":\"Stato\",\"cp.mods.running\":\"Attivo\",\"cp.mods.failed\":\"Non partito\",\"cp.mods.stopped\":\"Fermo\",\"cp.mods.newer\":\"{version} disponibile\",\"cp.mods.update\":\"Aggiorna\",\"cp.mods.remove\":\"Rimuovi\",\"cp.mods.removeConfirm\":\"Rimuoverlo per tutti?\",\"cp.mods.none\":\"Nessun modulo installato per tutti\",\"cp.mods.market\":\"Apri il Marketplace\",\"cp.mods.users\":\"Installati dagli utenti per sé\",\"cp.mods.usersHint\":\"Ogni utente può installare moduli solo per sé, dalle fonti accese dagli amministratori.\",\"cp.mods.noneUsers\":\"Nessun utente ha installato moduli per sé\",\"cp.mods.settingsOf\":\"Impostazioni di {module}\",\"cp.mods.legacy\":\"Vecchi pacchetti da sostituire\",\"cp.mods.legacyHint\":\"Blocchi che erano moduli del kernel di lilOS: ora ognuno è un modulo di Logic Studio. Sostituiscilo, poi togli il vecchio pacchetto.\",\"cp.mods.legacyBy\":\"Lo sostituisce il modulo {module}\",\"cp.mods.legacyDone\":\"Il modulo {module} lo sostituisce: puoi toglierlo\",\"cp.mods.legacyNone\":\"Nessuna fonte offre un modulo che lo sostituisce\",\"cp.mods.legacyReplace\":\"Sostituisci\",\"cp.mods.legacyRemove\":\"Togli il vecchio pacchetto\",\"cp.mods.legacyRemoveConfirm\":\"Togliere il vecchio pacchetto? lilOS lo toglie al prossimo riavvio.\",\"cp.mods.busy\":\"Lavoro su {module}…\",\"cp.mods.error\":\"Qualcosa non ha funzionato\",\"cp.credits.label\":\"Riconoscimenti\",\"cp.credits.title\":\"Librerie dei moduli\",\"cp.credits.hint\":\"Le librerie esterne dei moduli di Logic Studio installati, con le loro licenze.\",\"cp.credits.none\":\"I moduli installati non usano librerie esterne\",\"cp.credits.library\":\"Libreria\",\"cp.credits.license\":\"Licenza\",\"cp.credits.usedBy\":\"Usata da\",\"mk.title\":\"Marketplace\",\"mk.search\":\"Cerca moduli\",\"mk.category\":\"Categoria\",\"mk.allCategories\":\"Tutte le categorie\",\"mk.show\":\"Mostra\",\"mk.show.all\":\"Tutti i moduli\",\"mk.show.installed\":\"Installati\",\"mk.show.updates\":\"Con aggiornamenti\",\"mk.check\":\"Controlla di nuovo\",\"mk.updateAll\":\"Aggiorna tutto\",\"mk.sources\":\"Fonti\",\"mk.reading\":\"Leggo le fonti…\",\"mk.oldEngine\":\"Il motore di Logic Studio non ha il Marketplace: aggiornalo (logicstudio-engine 2.0.0 o successivo)\",\"mk.sourceError\":\"La fonte {source} non si legge: {error}\",\"mk.checked\":\"Fonti lette {when}\",\"mk.none\":\"Nessun modulo qui\",\"mk.forMe\":\"Per me {version}\",\"mk.forAll\":\"Per tutti {version}\",\"mk.failed\":\"Non partito\",\"mk.notOffered\":\"Nessuna fonte lo offre più\",\"mk.installMe\":\"Installa per me\",\"mk.installAll\":\"Installa per tutti\",\"mk.ask\":\"Chiedi per tutti\",\"mk.updateMe\":\"Aggiorna a {version}\",\"mk.updateAllOne\":\"Aggiorna per tutti a {version}\",\"mk.blocks\":{\"one\":\"{n} blocco\",\"other\":\"{n} blocchi\"},\"mk.components\":{\"one\":\"{n} componente\",\"other\":\"{n} componenti\"},\"mk.from\":\"da {source}\",\"mk.capsLine\":\"Può: {caps}\",\"mk.cannot\":\"{module} non si può installare\",\"mk.confirmAll\":\"Installare {module} per tutti?\",\"mk.confirmAllText\":\"Ogni utente di questo lilOS vedrà i suoi blocchi e componenti.\",\"mk.withIt\":\"Installa anche:\",\"mk.mayDo\":\"I suoi blocchi possono:\",\"mk.install\":\"Installa\",\"mk.removeMeQ\":\"Disinstallare {module}?\",\"mk.removeAllQ\":\"Disinstallare {module} per tutti?\",\"mk.removeText\":\"I programmi che usano i suoi blocchi non funzionano finché non lo installi di nuovo. I programmi attivi tengono la versione con cui sono partiti finché non ripartono.\",\"mk.asked\":\"Richiesta inviata\",\"mk.askedText\":{\"one\":\"Un amministratore ha ricevuto una notifica.\",\"other\":\"{n} amministratori hanno ricevuto una notifica.\"},\"mk.askFailed\":\"La richiesta non è partita\",\"mk.working\":\"Lavoro su {module}…\",\"mk.failedTitle\":\"Qualcosa non ha funzionato\",\"mk.updating\":{\"one\":\"Aggiorno un modulo…\",\"other\":\"Aggiorno {n} moduli…\"},\"mk.updated\":\"Aggiornato\",\"mk.updatedText\":\"I programmi attivi prendono le versioni nuove quando ripartono (Riavvia ora in I miei programmi).\",\"mk.sourcesText\":\"Repository git con una cartella di moduli di Logic Studio e il suo catalog.json. Ogni utente può installare dalle fonti accese.\",\"mk.srcOn\":\"Accendi\",\"mk.srcOff\":\"Spegni\",\"mk.srcRemove\":\"Rimuovi\",\"mk.srcRemoveConfirm\":\"Rimuovere la fonte?\",\"mk.srcName\":\"Nome\",\"mk.srcUrl\":\"Indirizzo del repository\",\"mk.srcPath\":\"Cartella dei moduli\",\"mk.srcAdd\":\"Aggiungi la fonte\",\"mk.srcFailed\":\"La fonte non è cambiata\",\"mk.close\":\"Chiudi\",\"mk.cat.base\":\"Base\",\"mk.cat.math\":\"Matematica\",\"mk.cat.signals\":\"Segnali\",\"mk.cat.ui\":\"Componenti UI\",\"mk.cat.charts\":\"Grafici\",\"mk.cat.data\":\"Dati\",\"mk.cat.net\":\"Rete\",\"mk.cat.lilos\":\"lilOS\",\"mk.cat.hardware\":\"Hardware\",\"mk.cat.other\":\"Altro\",\"mk.cap.net\":\"fare richieste in rete\",\"mk.capShort.net\":\"rete\",\"mk.cap.files\":\"leggere e cambiare i file di chi esegue il programma\",\"mk.capShort.files\":\"file\",\"mk.cap.notifications\":\"mandare notifiche\",\"mk.capShort.notifications\":\"notifiche\",\"mk.cap.events\":\"mandare eventi a lilOS\",\"mk.capShort.events\":\"eventi\",\"mk.cap.hardware\":\"usare l'hardware del computer su cui gira lilOS\",\"mk.capShort.hardware\":\"hardware\",\"mk.cap.processes\":\"avviare programmi del computer su cui gira lilOS\",\"mk.capShort.processes\":\"programmi\",\"home.restart\":\"Riavvia ora\",\"home.restartHint\":\"Lo fa ripartire con i moduli come sono ora\",\"home.restartFailed\":\"Non è ripartito\",\"mk.missingTitle\":\"Moduli mancanti per questo progetto\",\"mk.missingText\":\"{n} tipi di blocchi o componenti di questo progetto non sono in nessun modulo installato per te. Questi moduli del Marketplace li hanno:\",\"mk.missingNone\":\"{n} tipi di blocchi o componenti di questo progetto non sono in nessun modulo installato per te, e nessuna fonte del Marketplace li ha.\",\"mk.missingOld\":\"installato, una versione più nuova li ha\",\"mk.missingUnknown\":\"Nessun modulo ha questi:\",\"mk.updateAllN\":\"Aggiorna tutto ({n})\",\"mk.nothingToUpdate\":\"Niente da aggiornare\",\"mk.updateTag\":\"Aggiornamento {version}\",\"mk.uninstall\":\"Disinstalla\",\"mk.coreStays\":\"I blocchi di base restano installati per tutti\",\"mk.onlyAdminRemoves\":\"Installato per tutti: solo un amministratore può disinstallarlo\",\"mk.openPage\":\"Apri la pagina del modulo\",\"mk.by\":\"di {author}\",\"mk.alsoAll\":\"Installa anche per tutti\",\"mk.shotAlt\":\"Esempio di {module}\",\"mk.shotN\":\"Screenshot {n}\",\"mk.noShot\":\"Nessuno screenshot\",\"mk.back\":\"Tutti i moduli\",\"mk.author\":\"Autore\",\"mk.unknown\":\"Non indicato\",\"mk.publishedBy\":\"pubblicato da {publisher}\",\"mk.contains\":\"Contiene\",\"mk.installedAs\":\"Installato\",\"mk.notInstalled\":\"Non installato\",\"mk.needs\":\"Richiede\",\"mk.mayDoTitle\":\"Cosa può fare\",\"mk.mayNothing\":\"Niente oltre ai suoi blocchi e componenti\",\"mk.docs\":\"Documentazione\",\"mk.openDocs\":\"Apri la documentazione del modulo\",\"mk.credits\":\"Riconoscimenti\",\"mk.noCredits\":\"Nessuna libreria esterna\",\"mk.installQ\":\"Installare {module}?\",\"mk.whoText\":\"Per me: solo tu lo vedi nei tuoi progetti. Per tutti: ogni utente di questo lilOS.\",\"mk.whoTextUser\":\"Per me: solo tu lo vedi nei tuoi progetti. Per tutti: gli amministratori ricevono la tua richiesta di installarlo per ogni utente.\",\"mk.onlyForAll\":\"solo per tutti\",\"mk.forMeBtn\":\"Per me\",\"mk.forAllBtn\":\"Per tutti\",\"mk.uninstallQ\":\"Disinstallare {module}?\",\"palette.more\":\"Altri moduli\",\"@entrypoints.panel.label\":\"Logic Studio\",\"cat.blocks.test\":\"Test\",\"problems.testOnly\":\"{block} è un blocco dei test: va solo nella versione di test di uno schema\",\"model.insteadOf\":\"al posto di {name}\",\"script.editor\":\"Script del blocco\",\"script.tab\":\"Script: {name}\",\"script.line\":\"Riga {line}\",\"script.ok\":\"Nessun problema: lo script si legge bene.\",\"script.okLua\":\"Le dichiarazioni si leggono bene. Il codice Lua si legge quando il programma parte.\",\"script.pos\":\"Riga {line}, col {col}\",\"script.problems\":{\"one\":\"1 problema\",\"other\":\"{n} problemi\"},\"script.noProblems\":\"Nessun problema\",\"script.kind.input\":\"ingresso · {type}\",\"script.kind.output\":\"uscita · {type}\",\"script.kind.param\":\"impostazione · {type}\",\"script.kind.state\":\"variabile di stato\",\"script.kind.local\":\"variabile\",\"script.kind.keyword\":\"parola chiave\",\"script.edit\":\"Modifica lo script\",\"script.headerErrors\":{\"one\":\"Le dichiarazioni dello script hanno un problema: le porte restano com'erano finché non lo correggi.\",\"other\":\"Le dichiarazioni dello script hanno {n} problemi: le porte restano com'erano finché non li correggi.\"},\"script.params\":\"Impostazioni dello script\",\"script.badParam\":\"«{name}» vuole un valore di tipo {type} (JSON: 12, \\\"testo\\\", [1, 2], {\\\"a\\\": 1})\",\"script.portFromScript\":\"Una porta dichiarata dallo script: si cambia lì\",\"script.group\":\"Script\",\"script.addInput\":\"Aggiungi ingresso\",\"script.addOutput\":\"Aggiungi uscita\",\"script.addParam\":\"Aggiungi impostazione\",\"script.back\":\"Schema\",\"script.backTo\":\"Torna allo schema\",\"script.lang\":\"Linguaggio\",\"script.langDocs\":\"Guida del linguaggio dello script\",\"script.langLs\":\"Guida di Logic Script\",\"script.langLua\":\"Guida di Lua\",\"custom.notBlock\":\"Non è un blocco personalizzato di Logic Studio\",\"custom.unnamed\":\"Blocco\",\"custom.pack\":\"I miei blocchi\",\"custom.inLibrary\":\"nella libreria\",\"custom.badScript\":\"Correggi prima le dichiarazioni dello script\",\"custom.saveTitle\":\"Salva come blocco\",\"custom.updateTitle\":\"Versione nuova di «{name}»\",\"custom.text\":\"Il blocco prende porte e impostazioni dallo script: {inputs} ingressi, {outputs} uscite, {params} impostazioni. Va nella tua libreria (I miei blocchi, in ogni progetto) e in questo progetto.\",\"custom.name\":\"Nome\",\"custom.description\":\"Descrizione\",\"custom.category\":\"Categoria (facoltativa)\",\"custom.icon\":\"Icona\",\"custom.color\":\"Colore (facoltativo)\",\"custom.badColor\":\"Un colore come #1a9c94, o vuoto\",\"custom.where\":\"Dove si usa\",\"custom.anywhere\":\"Ovunque: negli schemi e nei test\",\"custom.onlyTests\":\"Solo nei test\",\"custom.replaces\":\"Può prendere il posto di\",\"custom.replacesHint\":\"Tipi di blocco (hw.serial, net.httpRequest…): Sostituisci nel test lo propone per quelli\",\"custom.saveFailed\":\"Il blocco non è stato salvato\",\"custom.updateOthers\":{\"one\":\"Aggiornare l'altro blocco «{name}» del progetto?\",\"other\":\"Aggiornare gli altri {n} blocchi «{name}» del progetto?\"},\"custom.updateOthersText\":\"Prendono la versione {version} dello script; le loro impostazioni restano. I blocchi le cui porte cambiano perdono i collegamenti delle porte che non ci sono più.\",\"custom.update\":\"Aggiorna\",\"custom.updated\":{\"one\":\"«{name}» v{version}: 1 blocco del progetto aggiornato\",\"other\":\"«{name}» v{version}: {n} blocchi del progetto aggiornati\"},\"custom.saveAs\":\"Salva come blocco…\",\"custom.group\":\"Blocco personalizzato\",\"custom.instance\":\"Blocco personalizzato «{name}», versione {version}\",\"custom.updateFromLibrary\":\"Aggiorna nel progetto\",\"custom.newerHint\":\"La libreria ha una versione più nuova: tasto destro → Aggiorna nel progetto\",\"cat.blocks.custom\":\"I miei blocchi\",\"cat.blocks.code\":\"Codice\",\"bar.guide.script\":\"Guida agli script\",\"keys.label\":\"Tasti rapidi\",\"keys.description\":\"I tasti dei pulsanti della barra\",\"keys.title\":\"Tasti rapidi della barra\",\"keys.how\":\"Come funzionano\",\"keys.howHint\":\"Un tasto rapido funziona quando la finestra di Logic Studio è davanti: fa quello che fa il suo pulsante nella scheda aperta. Se il pulsante non c'è, o è spento, non fa nulla. Per vedere i tasti sulla barra premi Ctrl due volte e tienilo giù.\",\"keys.filter\":\"Mostra\",\"keys.filterAll\":\"Tutti i pulsanti\",\"keys.filterSet\":\"Con un tasto\",\"keys.resetAll\":\"Tasti di partenza\",\"keys.resetAllHint\":\"Toglie i tasti che hai dato ai pulsanti e rimette F5, Ctrl+S e gli altri tasti di partenza.\",\"keys.resetAllButton\":\"Ripristina tutti\",\"keys.resetAllConfirm\":\"Rimettere i tasti di partenza di tutti i pulsanti?\",\"keys.fixedHint\":\"Tasti dell'editor: non si cambiano e non si danno a un altro pulsante\",\"keys.assign\":\"Tasto rapido…\",\"keys.all\":\"Tutti i tasti rapidi…\",\"keys.dialogTitle\":\"Tasto rapido · {name}\",\"keys.fixedOf\":\"Ha anche {keys}, che non si cambia.\",\"keys.close\":\"Chiudi\",\"keys.kind.schema\":\"schemi\",\"keys.kind.window\":\"finestre\",\"keys.kind.map\":\"mappa\",\"keys.kind.script\":\"script\",\"keys.guideTab\":\"Guida della scheda\",\"keys.templateComponent\":\"Salva la componente come template…\",\"keys.templateElement\":\"Salva l'elemento come template…\",\"tip.newProject\":\"Crea un nuovo progetto: i suoi schemi, finestre e test in una cartella\",\"tip.newSchema\":\"Aggiunge al progetto un nuovo schema: blocchi collegati che fanno la sua logica\",\"tip.newWindow\":\"Aggiunge al progetto una nuova finestra, da progettare con le componenti\",\"tip.openProject\":\"Sceglie tra i tuoi file un progetto da aprire\",\"tip.recent\":\"I file aperti di recente: un clic lo riapre\",\"tip.save\":\"Salva tutti gli schemi, le finestre e i test modificati del progetto\",\"tip.templateSave\":\"Lo schema o la finestra mostrati (nella mappa, tutto il progetto) come template, da usare di nuovo\",\"tip.templateProject\":\"Salva tutto il progetto come template, per crearne di nuovi da lì\",\"tip.templateManager\":\"Vedi, rinomina ed elimina i tuoi template\",\"tip.options\":\"Nome, descrizione, finestra main e le altre opzioni del progetto\",\"tip.createApp\":\"Fa un'app di lilOS dal progetto, e la esegue\",\"tip.settings\":\"Le opzioni di Logic Studio: come si vedono schemi e collegamenti, tasti rapidi…\",\"tip.market\":\"Librerie di blocchi e componenti e plugin da installare, per te o per tutti\",\"tip.closeTab\":\"Chiude la scheda mostrata\",\"tip.undo\":\"Annulla l'ultima modifica di questa scheda\",\"tip.redo\":\"Rifà la modifica appena annullata\",\"tip.paste\":\"Mette qui i blocchi o le componenti che hai copiato o tagliato\",\"tip.cut\":\"Toglie la selezione e la tiene, da incollare altrove\",\"tip.copy\":\"Tiene una copia della selezione, da incollare qui o in un'altra scheda\",\"tip.selectAll\":\"Seleziona tutti i blocchi, i collegamenti e i gruppi dello schema\",\"tip.duplicate\":\"Fa una copia dei blocchi selezionati accanto a loro\",\"tip.remove\":\"Elimina quello che è selezionato\",\"tip.templateSelection\":\"Salva i blocchi selezionati come template, da aggiungere di nuovo in qualunque schema\",\"tip.addBlock\":\"Apre la palette dei blocchi, per sceglierne uno e metterlo nello schema\",\"tip.label\":\"Dà un'etichetta a quello che è selezionato, visibile nello schema\",\"tip.mirror\":\"Gira i blocchi selezionati: ingressi a destra, uscite a sinistra; di nuovo per rimetterli com'erano\",\"tip.align\":\"Mette in fila i blocchi selezionati, in orizzontale o in verticale (selezionane almeno 2)\",\"tip.group\":\"Mette i blocchi selezionati in un gruppo, che si può ridurre e far girare a parte\",\"tip.ungroup\":\"Scioglie i gruppi selezionati: i loro blocchi restano nello schema\",\"tip.addComponent\":\"Apre la palette delle componenti, per sceglierne una e metterla nella finestra\",\"tip.design\":\"Modifica la finestra: seleziona, sposta e aggiungi le componenti\",\"tip.preview\":\"Mostra la finestra come sarà nell'app, e prova le sue componenti\",\"tip.scriptAddInput\":\"Aggiunge un ingresso al blocco di questo script\",\"tip.scriptAddOutput\":\"Aggiunge un'uscita al blocco di questo script\",\"tip.scriptAddParam\":\"Aggiunge un parametro al blocco di questo script: un valore da impostare nelle sue proprietà\",\"tip.customSaveAs\":\"Lo script diventa un blocco tuo, nella palette di ogni progetto (I miei blocchi)\",\"tip.scriptLangDocs\":\"Apre la documentazione del linguaggio di questo script (Logic Script o Lua): sintassi, istruzioni, funzioni di serie, esempi\",\"tip.scriptBack\":\"Torna allo schema di questo blocco Script\",\"tip.run\":\"Avvia il progetto in prova, con i valori dal vivo; nella scheda di un test esegue quel test\",\"tip.stop\":\"Ferma la prova in corso\",\"tip.args\":\"La riga di comando delle prove (la leggono i blocchi Argomenti e Opzione)\",\"tip.activate\":\"Fa girare il progetto salvato come programma attivo: va avanti anche a lilOS chiuso\",\"tip.fit\":\"Cambia lo zoom per vedere tutto\",\"tip.zoomIn\":\"Ingrandisce lo schema\",\"tip.zoomOut\":\"Rimpicciolisce lo schema\",\"tip.zoomReset\":\"Torna allo zoom 100%\",\"tip.portValues\":\"Durante la prova, l'ultimo valore di ogni ingresso accanto al suo nome\",\"tip.linkValues\":\"Durante la prova, l'ultimo valore su ogni collegamento. Tutti e due spenti: nascosti, il motore non li manda\",\"tip.linkArrows\":\"Piccole frecce con la direzione dei collegamenti\",\"tip.linkFlow\":\"Durante la prova, il tratteggio dei collegamenti con un valore scorre\",\"tip.leftPanel\":\"Apre o riduce la sidebar a sinistra: di serie il progetto e i blocchi\",\"tip.rightPanel\":\"Apre o riduce la sidebar a destra: di serie le proprietà\",\"tip.consoles\":\"Apre o riduce la sidebar in basso: di serie le console, il test e i problemi\",\"tip.palette\":\"Mostra o chiude la scheda Blocchi (Componenti con una finestra aperta), dovunque sia\",\"tip.panelTabs\":\"Tutte le schede delle sidebar, dove sono: riapri una scheda chiusa, spostala, staccala in una finestra\",\"tip.map\":\"Apre la mappa del progetto: i suoi schemi e finestre, e come sono collegati\",\"tip.home\":\"Va alla Home di Logic Studio\",\"tip.docs\":\"Apre la documentazione di quello che è selezionato; senza selezione, quella dell'editor mostrato\",\"tip.guideTab\":\"Apre la guida di questo tipo di scheda\",\"tip.guideIde\":\"Apre la guida di Logic Studio\",\"tip.shortcutsDoc\":\"L'elenco dei tasti rapidi di Logic Studio\",\"tip.editText\":\"Scrive il testo del disegno selezionato\",\"tip.openWindow\":\"Apre la finestra dell'oggetto di componente selezionato\",\"tip.blockDocs\":\"Apre la pagina della documentazione del blocco selezionato\",\"tip.addToGroup\":\"Mette i blocchi selezionati in un gruppo che c'è già\",\"tip.takeOut\":\"Toglie i blocchi selezionati dal loro gruppo\",\"tip.groupCollapsed\":\"Mostra il gruppo come un solo blocco, o lo riapre\",\"tip.groupRename\":\"Dà un altro nome al gruppo\",\"tip.groupThread\":\"Fa girare i blocchi del gruppo in un thread a parte dal resto\",\"tip.groupDocs\":\"Come funzionano i gruppi\",\"tip.linkDocs\":\"Come funzionano i collegamenti e i tipi delle porte\",\"tip.openObject\":\"Mostra l'oggetto di questa componente nel suo schema, dove si usano i suoi eventi e valori\",\"tip.templateComponent\":\"Salva la componente selezionata, con quello che contiene, come template\",\"tip.componentDocs\":\"Apre la pagina della documentazione della componente selezionata\",\"tip.openElement\":\"Apre lo schema o la finestra selezionati\",\"tip.makeMain\":\"Fa della finestra selezionata la finestra main, la prima che si apre nell'app\",\"tip.templateElement\":\"Salva lo schema o la finestra selezionati come template\",\"tip.elementDocs\":\"Come funzionano gli schemi e le finestre\",\"canvas.instead\":\"al posto di {name}\",\"run.busy\":\"Un programma di questo progetto è già in esecuzione: fermalo prima.\",\"plugins.stopped\":\"Il plugin «{plugin}» l'ha fermato: {reason}\",\"plugins.problem\":\"Plugin «{plugin}»: {message}\",\"open.noPlugin\":\"Nessun plugin installato apre i file .{ext}.\",\"open.fileAlone\":\"Questo file non è in un progetto\",\"open.fileAloneText\":\"Si apre con il suo progetto: nella sua cartella e in quelle sopra non c'è un .lsproj.\",\"bar.guide.plugin\":\"Guida di questo editor\",\"mk.kind\":\"Tipo\",\"mk.kind.all\":\"Tutti\",\"mk.kind.library\":\"Librerie di blocchi\",\"mk.kind.plugin\":\"Plugin\",\"mk.pluginBadge\":\"Plugin\",\"mk.runsTitle\":\"Dove gira\",\"mk.runs.ide\":\"nell'IDE\",\"mk.runs.engine\":\"nel motore\",\"mk.runs.worker\":\"nei programmi (worker)\",\"mk.runs.cli\":\"nella riga di comando\",\"mk.opens\":\"Apre: {list}\",\"mk.pluginWarnTitle\":\"Un plugin diventa parte di Logic Studio\",\"mk.pluginWarn\":\"Il suo codice gira con gli stessi permessi di Logic Studio: installa solo plugin da fonti di cui ti fidi.\",\"mk.runsLine\":\"Gira {list}.\",\"mk.offerTitle\":\"Aprire i file .{ext}?\",\"mk.offerText\":\"Nessun plugin installato apre i file .{ext}. «{module}» nel Marketplace li apre.\",\"mk.offerOthers\":\"Anche: {list}\"}}")
}), { t: D } = E, he = D, O = Object.freeze({
	project: "lilos-lsproj/1",
	schema: "lilos-lsch/1",
	window: "lilos-lsui/1",
	template: "lilos-lstpl/1",
	clipboard: "lilos-lsclip/1"
}), k = Object.freeze({
	project: "lsproj",
	schema: "lsch",
	window: "lsui",
	template: "lstpl"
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
var A = (e) => !!e && typeof e == "object" && !Array.isArray(e), j = (e) => e === void 0 ? void 0 : JSON.parse(JSON.stringify(e)), ge = /^[\w-]{1,40}$/, _e = (e, t) => e && typeof e == "object" ? e[t] ?? e.en ?? "" : String(e ?? ""), ve = class extends t {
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
		return j(this.data);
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
function ye(e, t) {
	for (let n = 1;; n++) if (!t.has(`${e}${n}`)) return `${e}${n}`;
}
function be(e, t, { lang: n = "en", component: r = null, errorLabel: i = D("model.error") } = {}) {
	let a = r?.def ?? t, o = r ? r.added : e?.added, s = (e) => (a?.[e] ?? []).map((e) => ({
		name: e.name,
		label: _e(e.label, n) || e.name,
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
	if (!r) for (let r of Ce(e, t)) {
		let t = "$" + r.key;
		l.push({
			name: t,
			label: we(r.field, n),
			type: xe[r.field.type] ?? "any",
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
	for (let t of l) t.hidden = Te(e, "inputs", t.name, t.hiddenByDefault);
	for (let t of u) t.hidden = Te(e, "outputs", t.name, t.hiddenByDefault);
	return {
		inputs: l,
		outputs: u
	};
}
var xe = {
	number: "number",
	checkbox: "bool",
	bool: "bool",
	select: "text",
	text: "text",
	textarea: "text",
	color: "text",
	json: "any"
};
function Se(e) {
	return !e || e.role ? [] : (e.config ?? []).filter((e) => e?.key && e.link).map((e) => ({
		key: e.key,
		field: e,
		link: e.link
	}));
}
function Ce(e, t) {
	let n = new Set(Array.isArray(e?.settings) ? e.settings : []);
	return Se(t).filter((e) => e.link === "port" && n.has(e.key));
}
function we(e, t = "en") {
	let n = _e(e?.portLabel, t);
	if (n) return n;
	let r = _e(e?.label, t) || String(e?.key ?? "");
	return r.replace(/\s*\([^)]*\)\s*$/, "").trim() || r;
}
function Te(e, t, n, r = null) {
	let i = e?.hide?.[t]?.[n];
	return typeof i == "boolean" ? i : typeof r == "boolean" ? r : t === "outputs" && n === "error";
}
function Ee(e) {
	if (!Array.isArray(e)) return null;
	let t = [...new Set(e.filter((e) => typeof e == "string" && /^[a-zA-Z][a-zA-Z0-9]{0,30}$/.test(e)))].slice(0, 200);
	return t.length ? t : null;
}
function De(e) {
	if (!A(e)) return null;
	let t = (t) => Object.fromEntries(Object.entries(A(e[t]) ? e[t] : {}).filter(([e, t]) => e && typeof t == "boolean").slice(0, 200)), n = {
		inputs: t("inputs"),
		outputs: t("outputs")
	};
	return Object.keys(n.inputs).length || Object.keys(n.outputs).length ? n : null;
}
function Oe(e, t) {
	return !e || !t || e === "any" || t === "any" || e === t || t === "pulse" || e === "pulse" && t === "bool" || t === "text" && e !== "pulse";
}
function ke(e, t) {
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
function M(e) {
	if (!Array.isArray(e.groups)) {
		delete e.groups;
		return;
	}
	let t = new Set(e.blocks.map((e) => e.id)), n = /* @__PURE__ */ new Set();
	e.groups = e.groups.filter((e) => A(e) && ge.test(String(e.id ?? "")) && !t.has(e.id)).map((e) => ({
		id: e.id,
		name: String(e.name ?? e.id).slice(0, 80),
		blocks: (Array.isArray(e.blocks) ? e.blocks : []).filter((e) => t.has(e) && !n.has(e) && n.add(e)),
		collapsed: e.collapsed === !0,
		thread: e.thread === !0,
		expose: (Array.isArray(e.expose) ? e.expose : []).filter((e) => A(e) && (e.side === "in" || e.side === "out") && typeof e.port == "string").map((e) => ({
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
function Ae(e, t, n, r, i) {
	let a = e?.[t], o = /* @__PURE__ */ new Set([...(r?.[t] ?? []).map((e) => e.name), ...n.map((e) => e.name)]);
	if (a?.name === "letter") {
		for (let e = 97; e <= 122; e++) if (!o.has(String.fromCharCode(e))) return String.fromCharCode(e);
	}
	let s = n.length + 1;
	if (a?.name === "number") return String((r?.[t] ?? []).length + s);
	let c = _e(a?.label, i) || (t === "inputs" ? "ingresso" : "uscita");
	for (let e = s;; e++) if (!o.has(`${c} ${e}`)) return `${c} ${e}`;
}
function je(e, t, n, { limit: r = 32, lang: i = "en", name: a = null } = {}) {
	let o = t?.grow?.[n];
	if (!o) throw Error(D("model.noGrow"));
	e.added ??= {
		inputs: [],
		outputs: []
	}, e.added.inputs ??= [], e.added.outputs ??= [];
	let s = e.added[n];
	if (s.length >= Math.min(r, o.max)) throw Error(D("model.maxAdded", { n: Math.min(r, o.max) }));
	let c = {
		id: ye("x", new Set([...e.added.inputs, ...e.added.outputs].map((e) => e.id))),
		name: a ?? Ae(t.grow, n, s, t, i)
	};
	return s.push(c), c;
}
var Me = class e extends ve {
	static create(t = "schema") {
		return new e({
			format: O.schema,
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
		if (!A(n) || n.format !== O.schema) throw Error(D("model.notSchema"));
		let r = /* @__PURE__ */ new Set(), i = (Array.isArray(n.blocks) ? n.blocks : []).filter((e) => A(e) && ge.test(String(e.id ?? "")) && typeof e.type == "string" && !r.has(e.id) && r.add(e.id)).map((e) => ({
			id: e.id,
			type: e.type,
			v: Number.isInteger(e.v) ? e.v : 1,
			x: Number(e.x) || 0,
			y: Number(e.y) || 0,
			...typeof e.label == "string" && e.label && { label: e.label.slice(0, 80) },
			config: A(e.config) ? e.config : {},
			ports: A(e.ports) ? e.ports : {},
			...A(e.added) && { added: {
				inputs: Array.isArray(e.added.inputs) ? e.added.inputs : [],
				outputs: Array.isArray(e.added.outputs) ? e.added.outputs : []
			} },
			...De(e.hide) && { hide: De(e.hide) },
			...e.mirror === !0 && { mirror: !0 },
			...Ee(e.settings) && { settings: Ee(e.settings) },
			...A(e.replaces) && typeof e.replaces.type == "string" && { replaces: {
				type: e.replaces.type,
				v: Number.isInteger(e.replaces.v) ? e.replaces.v : 1,
				config: A(e.replaces.config) ? e.replaces.config : {}
			} }
		})), a = new Set((Array.isArray(n.groups) ? n.groups : []).map((e) => e?.id).filter((e) => typeof e == "string" && !r.has(e))), o = (e) => r.has(e) || a.has(e), s = (Array.isArray(n.links) ? n.links : []).filter((e) => Array.isArray(e?.from) && Array.isArray(e?.to) && o(e.from[0]) && o(e.to[0])).map((e) => ({
			from: [e.from[0], String(e.from[1])],
			to: [e.to[0], String(e.to[1])]
		})), c = {
			format: O.schema,
			name: String(n.name ?? "schema"),
			blocks: i,
			links: s,
			...Array.isArray(n.groups) && { groups: n.groups },
			notes: Array.isArray(n.notes) ? n.notes.filter(A) : [],
			view: A(n.view) ? {
				x: Number(n.view.x) || 0,
				y: Number(n.view.y) || 0,
				zoom: Number(n.view.zoom) || 1
			} : {
				x: 0,
				y: 0,
				zoom: 1
			},
			...A(n.consoles) && { consoles: n.consoles }
		};
		return M(c), new e(c);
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
			let a = ye("grp", /* @__PURE__ */ new Set([...n.blocks.map((e) => e.id), ...(n.groups ?? []).map((e) => e.id)]));
			return n.groups ??= [], n.groups.push({
				id: a,
				name: String(t ?? a).slice(0, 80),
				blocks: i,
				collapsed: !1,
				thread: !1,
				expose: []
			}), M(n), a;
		});
	}
	ungroup(e) {
		let t = new Set(e);
		this.edit("ungroup", (e) => {
			e.groups = (e.groups ?? []).filter((e) => !t.has(e.id)), e.links = e.links.filter((e) => !t.has(e.from[0]) && !t.has(e.to[0])), M(e);
		});
	}
	removeGroups(e, { blocks: t = [] } = {}) {
		let n = new Set(e);
		this.edit("removeGroup", (e) => {
			let r = /* @__PURE__ */ new Set([...t, ...(e.groups ?? []).filter((e) => n.has(e.id)).flatMap((e) => [e.id, ...e.blocks])]);
			e.groups = (e.groups ?? []).filter((e) => !n.has(e.id)), e.blocks = e.blocks.filter((e) => !r.has(e.id)), e.links = e.links.filter((e) => !r.has(e.from[0]) && !r.has(e.to[0])), M(e);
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
				M(n);
			}
		});
	}
	removeFromGroup(e) {
		this.edit("groupRemove", (t) => {
			for (let n of t.groups ?? []) n.blocks = n.blocks.filter((t) => !e.includes(t));
			M(t);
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
			a.links = a.links.filter((e) => !(n === "out" ? e.from[0] === t && e.from[1] === r && !c(e.to[0]) : e.to[0] === t && e.to[1] === r && !c(e.from[0]) && e.from[0] !== o.id)), M(a);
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
		return j({
			blocks: i,
			links: this.data.links.filter((e) => a.has(e.from[0]) && a.has(e.to[0])),
			groups: n,
			origin: i.length ? [Math.min(...i.map((e) => e.x)), Math.min(...i.map((e) => e.y))] : [0, 0]
		});
	}
	static fragment(t) {
		let n = A(t) ? t : {}, { data: r } = e.parse({
			format: O.schema,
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
				let r = ye(n.id.replace(/\d+$/, "") || "b", t);
				t.add(r), a.set(n.id, r), e.blocks.push({
					...n,
					id: r,
					x: n.x + s,
					y: n.y + c
				});
			}
			let l = [];
			for (let n of o.groups) {
				let r = ye("grp", t);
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
			return M(e), {
				blocks: o.blocks.map((e) => a.get(e.id)),
				groups: l
			};
		});
	}
	addBlock(e, { x: t = 0, y: n = 0, config: r = {}, group: i = null, added: a = null } = {}) {
		return this.edit("add", (o) => {
			let s = ye((e.type.split(".").pop().replace(/[^a-zA-Z]/g, "").slice(0, 12) || "b").toLowerCase(), /* @__PURE__ */ new Set([...o.blocks.map((e) => e.id), ...(o.groups ?? []).map((e) => e.id)]));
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
			e.blocks = e.blocks.filter((e) => !t.has(e.id)), e.links = e.links.filter((e) => !t.has(e.from[0]) && !t.has(e.to[0])), M(e);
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
			i && (i.config[t] = j(n));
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
			n !== void 0 && (n === null || n === "" ? delete o.start : o.start = j(n)), r !== void 0 && (String(t).startsWith("$") ? r ? o.trigger = !0 : delete o.trigger : r ? delete o.trigger : o.trigger = !1), Object.keys(o).length ? a.ports[t] = o : delete a.ports[t];
		});
	}
	setSettingLinked(e, t, n) {
		this.edit("setting", (r) => {
			let i = r.blocks.find((t) => t.id === e);
			if (!i || typeof t != "string" || !/^[a-zA-Z][a-zA-Z0-9]{0,30}$/.test(t)) return;
			let a = (i.settings ?? []).filter((e) => e !== t);
			if (n && a.push(t), a.length ? i.settings = a : delete i.settings, n) return;
			let o = "$" + t;
			delete i.ports[o], i.hide?.inputs && (delete i.hide.inputs[o], De(i.hide) || delete i.hide), r.links = r.links.filter((t) => t.to[0] !== e || t.to[1] !== o);
			for (let t of r.groups ?? []) t.expose = t.expose.filter((t) => t.block !== e || t.side !== "in" || t.port !== o);
			M(r);
		});
	}
	setPortHidden(e, t, n, r, i = null) {
		return r && this.linksOf(e, n, t).length ? !1 : (this.edit("portHidden", (a) => {
			let o = a.blocks.find((t) => t.id === e);
			o && (o.hide ??= {
				inputs: {},
				outputs: {}
			}, o.hide[t] ??= {}, !!r === Te(null, t, n, i) ? delete o.hide[t][n] : o.hide[t][n] = !!r, De(o.hide) || delete o.hide);
		}), !0);
	}
	addPort(e, t, n, r) {
		return this.edit("addPort", (i) => {
			let a = i.blocks.find((t) => t.id === e);
			if (!a) throw Error(D("model.unknownBlock"));
			return je(a, t, n, r);
		});
	}
	removePort(e, t, n) {
		this.edit("removePort", (r) => {
			let i = r.blocks.find((t) => t.id === e), a = i?.added?.[t];
			if (!a || !a.some((e) => e.id === n)) throw Error(D("model.onlyAdded"));
			i.added[t] = a.filter((e) => e.id !== n), delete i.ports[n], i.hide?.[t] && (delete i.hide[t][n], De(i.hide) || delete i.hide), r.links = r.links.filter((r) => !(t === "inputs" ? r.to[0] === e && r.to[1] === n : r.from[0] === e && r.from[1] === n));
			for (let i of r.groups ?? []) i.expose = i.expose.filter((r) => r.block !== e || r.port !== n || r.side !== (t === "inputs" ? "in" : "out"));
			M(r);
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
			}), M(n);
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
			e.links.push(...t), M(e);
		}), t.length;
	}
	relink(e, t) {
		return this.canLink(e.from, t) ? (this.edit("relink", (n) => {
			n.links = n.links.filter((t) => Ne(t) !== Ne(e)), n.links.some((n) => Ne(n) === Ne({
				from: e.from,
				to: t
			})) || n.links.push({
				from: [...e.from],
				to: [...t]
			}), M(n);
		}), !0) : !1;
	}
	disconnect(e) {
		let t = new Set(e.map(Ne));
		this.edit("unlink", (e) => {
			e.links = e.links.filter((e) => !t.has(Ne(e)));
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
}, Ne = (e) => `${e.from[0]}.${e.from[1]}>${e.to[0]}.${e.to[1]}`;
function Pe(e, t, n) {
	if (!A(e) || t > 32 || typeof e.type != "string") return null;
	let r = ge.test(String(e.id ?? "")) && !n.has(e.id) ? e.id : null;
	r ||= ye((e.type.split(".").pop() || "c").replace(/[^a-zA-Z]/g, "").toLowerCase() || "c", n), n.add(r);
	let i = {
		id: r,
		type: e.type,
		v: Number.isInteger(e.v) ? e.v : 1,
		props: A(e.props) ? e.props : {}
	};
	return A(e.added) && (i.added = {
		inputs: Array.isArray(e.added.inputs) ? e.added.inputs : [],
		outputs: Array.isArray(e.added.outputs) ? e.added.outputs : []
	}), A(e.layout) && (i.layout = e.layout), Array.isArray(e.children) && (i.children = e.children.map((e) => Pe(e, t + 1, n)).filter(Boolean)), i;
}
var Fe = Object.freeze(["normal", "maximized"]), Ie = class e extends ve {
	static create(t = "Finestra") {
		return new e({
			format: O.window,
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
		if (!A(n) || n.format !== O.window) throw Error(D("model.notWindow"));
		let r = Pe(n.root, 0, /* @__PURE__ */ new Set()) ?? {
			id: "root",
			type: "ui.column",
			props: {},
			children: []
		}, i = A(n.size) ? {
			w: Math.max(160, Number(n.size.w) || 480),
			h: Math.max(120, Number(n.size.h) || 360),
			resizable: n.size.resizable !== !1
		} : {
			w: 480,
			h: 360,
			resizable: !0
		};
		return new e({
			format: O.window,
			title: String(n.title ?? "Finestra"),
			size: i,
			state: Fe.includes(n.state) ? n.state : "normal",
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
			if (!s || !Array.isArray(s.children)) throw Error(D("model.intoContainer"));
			let c = ye((e.type.split(".").pop() || "c").replace(/[^a-zA-Z]/g, "").toLowerCase() || "c", new Set(a.map((e) => e.id))), l = Object.fromEntries((e.props ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default])), u = {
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
		return t ? j(t.node) : null;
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
			if (!o || !Array.isArray(o.n.children)) throw Error(D("model.intoContainer"));
			let s = Pe(j(e), o.depth + 1, new Set(i.map((e) => e.n.id)));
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
			let i = (r) => r.id === e ? (n === void 0 ? delete r.props[t] : r.props[t] = j(n), !0) : (r.children ?? []).some(i);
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
			if (o(i.root), !a) throw Error(D("model.unknownComponent"));
			return je(a, t, n, r);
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
					let e = A(s.props) ? s.props : {};
					i === void 0 ? delete e[r] : e[r] = j(i), Object.keys(e).length ? s.props = e : delete s.props;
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
			Fe.includes(e) && (r.state = e), t !== void 0 && (r.modal = !!t), n !== void 0 && (r.onTop = !!n);
		});
	}
	components(e) {
		return this.nodes().map((e) => e.node).filter((t) => t.id !== "root" && !e(t.type)?.container);
	}
}, Le = class e extends ve {
	static create(t = "Progetto") {
		return new e({
			format: O.project,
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
		if (!A(n) || n.format !== O.project) throw Error(D("model.notProject"));
		let r = e.create(n.name).data, i = (e) => Object.fromEntries(Object.entries(A(e) ? e : {}).filter(([e, t]) => typeof t == "string" && e && t));
		return new e({
			...r,
			...n,
			schemas: i(n.schemas),
			windows: i(n.windows),
			links: (Array.isArray(n.links) ? n.links : []).filter((e) => typeof e?.from == "string" && typeof e?.to == "string"),
			consoles: {
				...r.consoles,
				...A(n.consoles) ? n.consoles : {}
			},
			options: {
				...r.options,
				...A(n.options) ? n.options : {}
			},
			entrypoints: A(n.entrypoints) ? n.entrypoints : {},
			app: {
				...r.app,
				...A(n.app) ? n.app : {}
			},
			format: O.project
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
				...j(e)
			};
		});
	}
	addConsole(e) {
		return this.edit("addConsole", (t) => {
			let n = ye("c", new Set(t.consoles.list.map((e) => e.id)));
			return t.consoles.list.push({
				id: n,
				name: String(e).slice(0, 60) || n
			}), n;
		});
	}
	removeConsole(e) {
		if (e === "main") throw Error(D("model.mainConsole"));
		this.edit("removeConsole", (t) => {
			t.consoles.list = t.consoles.list.filter((t) => t.id !== e);
		});
	}
	updateConsole(e, t) {
		this.edit("console", (n) => {
			let r = n.consoles.list.find((t) => t.id === e);
			r && Object.assign(r, j(t), { id: e });
		});
	}
	setOptions(e) {
		this.edit("options", (t) => {
			t.options = {
				...t.options,
				...j(e)
			};
		});
	}
	setEntrypoint(e, t) {
		this.edit("entrypoint", (n) => {
			t ? n.entrypoints[e] = j(t) : delete n.entrypoints[e];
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
				...j(e)
			};
		});
	}
	setTexts(e) {
		this.edit("texts", (t) => {
			t.texts = j(e);
		});
	}
};
// app/lib/ui/format.js
function Re(e, t = "en", n = 18) {
	let r;
	return r = e === null ? "∅" : typeof e == "number" ? Number.isFinite(e) ? new Intl.NumberFormat(t, { maximumFractionDigits: 3 }).format(e) : String(e) : typeof e == "boolean" ? e ? t.startsWith("it") ? "sì" : "yes" : "no" : typeof e == "string" ? e : Array.isArray(e) ? `[${e.length}]` : typeof e == "object" && typeof e.message == "string" && "at" in e ? `⚠ ${e.message}` : typeof e == "object" ? `{${Object.keys(e).slice(0, 2).join(", ")}${Object.keys(e).length > 2 ? "…" : ""}}` : String(e), r.length > n ? `${r.slice(0, n - 1)}…` : r;
}
// app/lib/ui/shapes.js
var ze = "http://www.w3.org/2000/svg", Be = [
	"rect",
	"rounded",
	"ellipse",
	"diamond",
	"triangle"
], Ve = (e, t) => {
	let n = typeof e == "number" ? e : Number(String(e ?? "").replace(",", "."));
	return Number.isFinite(n) ? n : t;
}, He = (e, t, n, r) => Math.min(n, Math.max(t, Ve(e, r)));
function Ue(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return /^#[0-9a-fA-F]{3,8}$/.test(t) || /^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/-]+\)$/.test(t) || /^[a-zA-Z]{3,24}$/.test(t) ? t : null;
}
function We(e, t = null) {
	return [
		`font-size:${He(e.size, 8, 96, 14)}px`,
		e.bold ? "font-weight:700" : "",
		e.italic ? "font-style:italic" : "",
		e.underline ? "text-decoration:underline" : "",
		t ? `color:${t}` : ""
	].filter(Boolean).join(";");
}
function Ge(e) {
	let t = (e, t) => {
		let n = document.createElementNS(ze, e);
		for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
		return n;
	}, n = He(e.w, 4, 4e3, 200), r = He(e.h, 4, 4e3, 120), i = He(e.strokeWidth, 0, 40, 2), a = t("svg", {
		width: n,
		height: r,
		viewBox: `0 0 ${n} ${r}`,
		overflow: "visible",
		"aria-hidden": "true"
	}), o = Ue(e.stroke) ?? "currentColor", s = {
		stroke: i ? o : "none",
		"stroke-width": i,
		"stroke-linejoin": "round",
		"stroke-linecap": e.dash === "dotted" ? "round" : "butt"
	};
	i && e.dash === "dashed" && (s["stroke-dasharray"] = `${i * 4} ${i * 2.5}`), i && e.dash === "dotted" && (s["stroke-dasharray"] = `0 ${i * 2.2}`);
	let c = Be.includes(e.shape) ? Ue(e.fill) ?? "none" : "none", l = i / 2;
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
			let o = e.shape === "rounded" ? Math.min(He(e.radius, 0, 400, 12), n / 2, r / 2) : 0;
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
var Ke = .2, qe = 2.5, Je = 20, Ye = 20, Xe = 50, Ze = 12, Qe = 200, $e = 30, et = Object.freeze({
	number: "#58a6ff",
	bool: "#f0b429",
	text: "#3fb950",
	object: "#bc8cff",
	list: "#39c5bb",
	matrix: "#2fb7a5",
	any: "#9aa1ad",
	pulse: "#f778ba",
	error: "#ff2b2b"
}), tt = /^#[0-9a-f]{6}$/i;
function nt(e, t = {}) {
	for (let n of Object.keys(et)) {
		let r = t?.[n];
		typeof r == "string" && tt.test(r) ? e.style.setProperty(`--lt-${n}`, r) : e.style.removeProperty(`--lt-${n}`);
	}
}
var rt = 600, it = (e) => tt.test(String(e.config?.custom?.color ?? "")) ? e.config.custom.color : null;
function at(e) {
	return typeof e == "number" ? "number" : typeof e == "boolean" ? "bool" : typeof e == "string" ? "text" : Array.isArray(e) ? e.length && e.every((e) => Array.isArray(e)) ? "matrix" : "list" : e && typeof e == "object" ? "object" : null;
}
var ot = 16, st = 28, ct = null, lt = Object.freeze({
	write: (e) => {
		ct = JSON.parse(JSON.stringify(e));
	},
	read: () => ct ? JSON.parse(JSON.stringify(ct)) : null,
	has: () => !!ct?.blocks?.length
}), ut = class extends t {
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
	#O = lt;
	#k = null;
	#A = null;
	#j = !1;
	#M = !1;
	#N = [];
	constructor({ schema: e, catalog: t, lang: n = "en", componentOf: r = () => null, labels: i = {}, readOnly: a = !1, display: o = {}, typeColors: s = null, clipboard: c = lt, blockClass: l = null } = {}) {
		if (super(), this.#c = typeof l == "function" ? l : () => "", this.#O = c || null, this.#r = e, this.#i = n, this.#a = r, this.#o = {
			error: he("model.error"),
			missing: he("model.missing"),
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
		}, this.#e, this.#n, this.#T), this.#F(o), s && nt(this.el, s), this.#d = { ...e.data.view ?? {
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
		return this.#u.has(n) || this.#u.set(n, ke(t, this.#l.get(e.replaces.type) ?? null)), this.#u.get(n);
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
		nt(this.el, e);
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
		let l = new Set(t.links.map(Ne));
		for (let e of this.#h) l.has(e) || this.#h.delete(e);
		this.#ee(), this.#X();
	}
	#L(e, t, n, r, i = /* @__PURE__ */ new Set()) {
		let a = this.#i, o = t ? be(e, t, {
			lang: a,
			component: n,
			errorLabel: this.#o.error
		}) : {
			inputs: [],
			outputs: []
		}, s = new Set([...r].filter((e) => e.startsWith("in:")).map((e) => e.slice(3))), c = new Set([...r].filter((e) => e.startsWith("out:")).map((e) => e.slice(4))), l = {
			inputs: o.inputs.filter((e) => !e.hidden || s.has(e.name)),
			outputs: o.outputs.filter((e) => !e.hidden || c.has(e.name))
		}, { title: u, kind: d, sub: m } = this.#B(e, t, n), h = /* @__PURE__ */ new Map(), g = (t, n) => {
			let r = dt(t, n, e.id, t.name, (n === "in" ? s : c).has(t.name));
			return n === "in" && (t.setting ? !t.trigger : e.ports?.[t.name]?.trigger === !1) && r.classList.add("notrigger"), t.setting && r.classList.add("setting", ...t === l.inputs.find((e) => e.setting) ? ["first"] : []), i.has(`${n}:${t.name}`) && r.classList.add("exposed"), h.set(`${n}:${t.name}`, r), r;
		};
		return {
			el: f("div", {
				class: `lgc-block cat-${t?.category ?? "missing"}${t ? "" : " ghost"}${t?.role ? ` role-${t.role}` : ""}${e.mirror ? " mirror" : ""}${e.replaces ? " test-sub" : ""}${t?.testOnly || e.config?.custom?.testOnly ? " test-only" : ""}${e.config?.custom ? " custom" : ""} ${this.#c(e) ?? ""}`.trim(),
				dataset: { id: e.id },
				style: `left:${e.x}px;top:${e.y}px`
			}, f("div", {
				class: "lgc-h",
				...it(e) && { style: `--lgc-custom:${it(e)}` }
			}, p(e.config?.custom?.icon || t?.icon || "warning"), f("span", { class: "lgc-t" }, u), d ? f("span", { class: "lgc-k" }, d) : null), m ? f("div", { class: "lgc-sub" }, m) : null, f("div", { class: "lgc-ports" }, ...l.inputs.map((e) => g(e, "in")), ...l.outputs.map((e) => g(e, "out")))),
			ports: h
		};
	}
	#R(e, t) {
		let n = e.config ?? {}, r = (t.config ?? []).some((e) => e.key === "shape"), i = f("i", {
			class: "lgc-rs",
			dataset: { rs: e.id }
		}), a = `left:${e.x}px;top:${e.y}px`;
		if (!r) {
			let r = Ue(n.background), o = [
				"start",
				"center",
				"end"
			].includes(n.align) ? n.align : "start", s = Number(n.w) > 0 ? Math.min(4e3, Math.max(20, Number(n.w))) : 0, c = String(n.text ?? ""), l = f("div", {
				class: `lgc-dt${c ? "" : " empty"}${r ? " bg" : ""}`,
				style: `${We(n, Ue(n.color))};text-align:${o};${r ? `background:${r};` : ""}${s ? `width:${s}px;` : ""}`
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
		let o = Ge(n), s = Math.max(10, Math.min(40, Number(n.strokeWidth) || 0) + 8);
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
		let c = String(n.text ?? ""), l = n.shape !== "line" && !!Ue(n.fill), u = f("div", {
			class: `lgc-dt${c ? "" : " empty"}`,
			style: We({ size: n.textSize }),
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
			let t = e.altKey ? (e) => Math.round(e) : ft, d = Math.min(4e3, Math.max(a ? 4 : 20, t(o + (e.clientX - c) / this.#d.zoom))), f = Math.min(4e3, Math.max(4, t(s + (e.clientY - l) / this.#d.zoom)));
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
		let r = this.#i, i = e.config?.custom?.name, a = i ? String(i) : t ? t.label?.[r] ?? t.label?.en ?? t.type : e.type, o = e.label || a, s = "", c = t ? ht(e, t, r) : this.#o.missing;
		if ((t?.role === "schemaIn" || t?.role === "schemaOut") && (o = e.config.port || a, s = a, c = ""), t?.role === "component" && (o = `UI > ${e.label || n?.def?.label?.[r] || n?.def?.label?.en || a}`, c = `${e.config.window ?? ""} › ${e.config.component ?? ""}`), e.replaces) {
			let n = t?.realLabel ? t.realLabel[r] ?? t.realLabel.en : e.replaces.type;
			o = e.label || n, s = a, c = (this.#o.instead ?? he("model.insteadOf")).replace("{name}", n);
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
			let i = r.role === "component" ? this.#a(e) : null, a = be(e, r, {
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
		let r = /* @__PURE__ */ new Map(), i = dt({
			name: "run",
			label: this.#o.run,
			type: "pulse"
		}, "in", e.id, "run", n);
		i.classList.add("lgc-run"), n || (i.title = this.#o.runOff ?? ""), r.set("in:run", i);
		let a = [i], o = this.#V(e);
		for (let e of ["in", "out"]) for (let n of o.filter((t) => t.side === e)) {
			let i = dt(n, e, n.block, n.port, !!t.get(n.block)?.has(`${e}:${n.port}`));
			i.title = `${n.title} › ${n.port}`, r.set(`${e}:${n.block}.${n.port}`, i), a.push(i);
		}
		return {
			el: f("div", {
				class: `lgc-block lgc-grp-c${e.thread ? " thread" : ""}${n ? "" : " off"}`,
				dataset: { group: e.id }
			}, f("div", { class: "lgc-h" }, p("group"), f("span", { class: "lgc-t" }, e.name), e.thread ? f("span", {
				class: "lgc-k",
				title: this.#o.thread
			}, p("chip")) : null), f("div", { class: "lgc-sub" }, this.#o.blocks.replace("{n}", String(e.blocks.length))), f("div", { class: "lgc-ports" }, ...a)),
			ports: r
		};
	}
	#W(e, t, n) {
		let r = /* @__PURE__ */ new Map(), i = dt({
			name: "run",
			label: this.#o.run,
			type: "pulse"
		}, "in", e.id, "run", t);
		i.classList.add("lgc-run");
		let a = dt({
			name: "run",
			label: "",
			type: "pulse"
		}, "out", e.id, "run", n);
		a.classList.add("lgc-run", "inner"), r.set("in:run", i), r.set("out:run", a);
		let o = f("div", {
			class: "lgc-gh",
			dataset: { group: e.id }
		}, i, a, p("group"), f("span", { class: "lgc-t" }, e.name), e.thread ? f("span", {
			class: "lgc-k",
			title: this.#o.thread
		}, p("chip"), this.#o.thread) : null, f("button", {
			type: "button",
			class: "lgc-gx",
			dataset: { collapse: e.id },
			title: this.#o.collapse ?? "",
			"aria-label": this.#o.collapse ?? ""
		}, p("minus")));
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
		t.x = r - ot, t.y = i - ot - st;
		let s = t.el.firstElementChild, c = (e) => e.offsetWidth ?? e.getBoundingClientRect().width / this.#d.zoom, l = s ? [...s.children].reduce((e, t) => e + c(t), 0) + 6 * s.children.length + 10 : 0;
		Object.assign(t.el.style, {
			left: `${t.x}px`,
			top: `${t.y}px`,
			width: `${Math.max(a - r + 32, l)}px`,
			height: `${o - i + 32 + st}px`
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
			let i = Ne(t), a = this.#q(t.from[0], "out", t.from[1])?.dataset.type ?? "any", o = this.#q(t.to[0], "in", t.to[1])?.dataset.type ?? "any", s = this.#y.get(`${t.from[0]}.${t.from[1]}`), c = a === "any" ? o === "any" ? at(s) ?? "any" : o : a, l = pt(n, r), u = document.createElementNS(e, "path");
			u.setAttribute("d", l), u.setAttribute("class", "lgc-hit"), u.dataset.link = i;
			let d = document.createElementNS(e, "path");
			if (d.setAttribute("d", l), d.setAttribute("class", `lgc-link t-${c}${this.#h.has(i) ? " sel" : ""}${t.from[1] === "error" ? " error" : ""}${Oe(a, o) ? "" : " mismatch"}`), d.dataset.link = i, this.#t.append(u, d), this.#E.push({
				a: n,
				b: r,
				type: t.from[1] === "error" ? "error" : c,
				from: [t.from[0], t.from[1]],
				to: [t.to[0], t.to[1]]
			}), s !== void 0) {
				d.classList.add("live"), d.style.animationDelay = `-${Math.round(performance.now() % rt)}ms`;
				let i = document.createElementNS(e, "title");
				if (i.textContent = Re(s, this.#i), u.append(i), this.#D.linkValues) {
					let e = f("span", {
						class: `lgc-val${t.from[1] === "error" ? " error" : ""}`,
						style: `left:${(n.x + r.x) / 2}px;top:${(n.y + r.y) / 2}px`
					}, Re(s, this.#i));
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
			let r = (t) => o(mt(e.a, e.b, n ? t : 1 - t)), i = 0, a = 1;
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
			let i = Xe;
			for (let o of a) {
				if (o.side !== n || !(n === "l" || n === "r" ? r.y >= o.y - 3 && r.y <= o.y + o.h + 3 : r.x >= o.x - 3 && r.x <= o.x + o.w + 3)) continue;
				let a = n === "l" ? o.x + o.w : n === "r" ? e - o.x : n === "t" ? o.y + o.h : t - o.y;
				i = Math.max(i, a + Ze);
			}
			return i;
		}, c = [];
		for (let t of this.#E) {
			let a = r(t.a), l = r(t.b), u = i(a), d = i(l), f = Math.min(400, Math.max(24, Math.ceil(Math.hypot(l.x - a.x, l.y - a.y) / 4))), p = [], m = 0;
			for (let e = 0; e <= f; e++) {
				let n = r(mt(t.a, t.b, e / f));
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
			}), _ = m < Qe;
			if (u && d) _ || g(h(Ye)), m >= $e && g(h(m - Ye));
			else if (_ && (u || d)) g(h(u ? Ye : m - Ye));
			else {
				u && g(h(Ye)), d && g(h(m - Ye));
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
		this.#e.style.transform = `translate(${e}px, ${t}px) scale(${n})`, this.el.style.backgroundPosition = `${e}px ${t}px`, this.el.style.backgroundSize = `${Je * n}px ${Je * n}px`, this.#Z();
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
			zoom: Math.min(qe, Math.max(Ke, e.zoom))
		}, this.#ee(), this.emit("view", this.view), t && !this.#s && (clearTimeout(this._viewTimer), this._viewTimer = setTimeout(() => this.#r.setView(this.#d), 400));
	}
	zoomAt(e, t, n) {
		let r = this.el.getBoundingClientRect(), i = t ?? r.left + r.width / 2, a = n ?? r.top + r.height / 2, o = Math.min(qe, Math.max(Ke, this.#d.zoom * e)), s = o / this.#d.zoom;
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
		let r = Math.min(...t.map((e) => e[0])), i = Math.min(...t.map((e) => e[1])), a = Math.max(...t.map((e) => e[2] || e[0] + 160)), o = Math.max(...t.map((e) => e[3] || e[1] + 80)), s = Math.min(1.2, Math.max(Ke, Math.min((n.width - 96) / Math.max(1, a - r), (n.height - 96) / Math.max(1, o - i))));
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
		let e = this.#r.data.links.filter((e) => this.#h.has(Ne(e)));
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
		let r = t ?? this.#k ?? this.center(), i = ft(r.x), a = ft(r.y);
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
		let i = t ?? this.center(), a = ft(i.x - 70), o = ft(i.y - 20);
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
				i && (i.textContent = t === void 0 ? "" : Re(t, this.#i, 12));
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
				let e = t.shiftKey ? Je : 1, [n, r] = {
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
		re(e, {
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
					a.x = e.altKey ? i.x + t : ft(i.x + t), a.y = e.altKey ? i.y + n : ft(i.y + n);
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
				r.setAttribute("d", n.side === "out" ? pt(t, i) : pt({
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
				o.setAttribute("d", pt(i, a)), o.setAttribute("class", `lgc-link temp t-${this.#q(n[0], "out", n[1])?.dataset.type ?? "any"}`), this.#t.append(o);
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
		s.setAttribute("class", `lgc-link temp t-${this.#q(i[0], "out", i[1])?.dataset.type ?? "any"}`), s.setAttribute("d", pt(o, this.toWorld(e.clientX, e.clientY))), this.#C = s, this.#t.append(s), a && (this.#r.data.links = this.#r.data.links.filter((e) => e !== a), this.#X()), this.el.classList.add("lgc-linking");
		let c = (e) => {
			let t = document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".lgc-p.in");
			return t && this.el.contains(t) ? t : null;
		}, l = (e) => {
			let t = this.toWorld(e.clientX, e.clientY);
			s.setAttribute("d", pt(o, t));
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
function dt(e, t, n, r, i) {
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
var ft = (e) => Math.round(e / (Je / 2)) * (Je / 2);
function pt(e, t) {
	let n = Math.max(40, Math.abs(t.x - e.x) / 2), r = e.dir ?? 1, i = t.dir ?? -1;
	return `M${e.x} ${e.y} C${e.x + n * r} ${e.y}, ${t.x + n * i} ${t.y}, ${t.x} ${t.y}`;
}
function mt(e, t, n) {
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
function ht(e, t, n) {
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
var gt = class extends t {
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
		}, p("plus")) : null, this.el = f("div", { class: ["sh-tabbar", s].filter(Boolean).join(" ") }, this.start, this.list, this.newButton, this.end), this.start.hidden = this.end.hidden = !0, this.list.addEventListener("pointerdown", (e) => this.#f(e), { signal: t }), this.list.addEventListener("auxclick", (e) => {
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
		}, p("x"));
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
		t.icon !== n?.icon && (i.replaceChildren(...t.icon == null ? [] : [typeof t.icon == "string" ? p(t.icon) : t.icon]), i.hidden = t.icon == null), a.textContent !== t.label && (a.textContent = t.label), o.textContent = t.detail ?? "", o.hidden = !t.detail, s.hidden = !t.activity, s.title = typeof t.activity == "string" ? t.activity : "";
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
}, _t = Object.freeze([
	"open",
	"service",
	"cli"
]), vt = Object.freeze({
	open: "window",
	service: "power",
	cli: "terminal"
}), yt = (e) => _t.includes(e?.app?.runs) ? e.app.runs : "open", bt = 5e3, xt = Object.freeze({
	hooks: [
		"ide.ready",
		"ide.close",
		"project.open",
		"project.close",
		"project.save",
		"document.save",
		"document.open",
		"document.close",
		"tab.change",
		"schema.change",
		"run.before",
		"run.start",
		"run.stop"
	],
	filters: [
		"ribbon.tabs",
		"ribbon.groups",
		"explorer.groups",
		"explorer.menu",
		"palette.items",
		"schema.blockMenu",
		"schema.blockClass",
		"schema.banner",
		"inspector.sections",
		"statusbar.items",
		"home.sections",
		"newProject.types",
		"templates.kinds",
		"help.page",
		"run.prova",
		"project.windows",
		"customBlocks.documents"
	]
}), St = /^(?:[a-z][a-z0-9-]{0,40}:)?[a-z][a-zA-Z0-9.]{0,60}$/, Ct = (e) => String(e).includes(":") ? e.slice(0, e.indexOf(":")) : null, wt = [];
function Tt(e, t) {
	wt.push({
		plugin: e,
		message: String(t)
	}), wt.length > 50 && wt.shift(), console.warn(`[logicstudio] plugin ${e}: ${t}`), N.emit("problem", {
		plugin: e,
		message: t
	});
}
var Et = class extends t {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	#i = /* @__PURE__ */ new Map();
	#a = 0;
	#o = Promise.resolve();
	editors = /* @__PURE__ */ new Map();
	fileTypes = /* @__PURE__ */ new Map();
	groups = [];
	docKinds = /* @__PURE__ */ new Map();
	commands = /* @__PURE__ */ new Map();
	buttons = [];
	panels = [];
	#s;
	ready = new Promise((e) => {
		this.#s = e;
	});
	get problems() {
		return [...wt];
	}
	get names() {
		return [...this.#r.keys()];
	}
	has(e) {
		return this.#r.has(e);
	}
	sync(e) {
		return this.#o = this.#o.then(() => this.#c(e)).catch((e) => console.warn("[logicstudio] plugins:", e)), this.#o;
	}
	async #c(e) {
		let t = new Map((e?.packages ?? []).filter((e) => e.kind === "plugin" && e.hasIde).map((e) => [e.name, e])), n = !1;
		for (let [e, r] of [...this.#r]) {
			let i = t.get(e);
			i && i.version === r.version || (this.#f(e), n = !0);
		}
		let r = [...t.values()].sort((e, n) => this.#l(e.name, t) - this.#l(n.name, t));
		for (let e of r) if (!this.#r.has(e.name)) try {
			let t = await T.ide(e.name, e.version);
			await this.#d(e, t?.default ?? t), n = !0;
		} catch (t) {
			Tt(e.name, t?.message ?? t);
		}
		this.#s?.(), this.#s = null, n && this.emit("change");
	}
	#l(e, t, n = /* @__PURE__ */ new Set()) {
		if (n.has(e)) return 0;
		n.add(e);
		let r = t.get(e)?.dependencies ?? [];
		return r.length ? 1 + Math.max(...r.map((e) => this.#l(e, t, n))) : 0;
	}
	#u(e) {
		let t = this.#r.get(e)?.deps ?? [];
		return t.length ? 1 + Math.max(...t.map((t) => t === e ? 0 : this.#u(t))) : 0;
	}
	async #d(e, t) {
		if (typeof t?.activate != "function") throw Error("ide.js non esporta { activate }");
		let n = new Ot(this, e), r = {
			version: e.version,
			ctx: n,
			plugin: t,
			deps: e.dependencies ?? []
		};
		this.#r.set(e.name, r);
		for (let t of [...e.contributes?.events ?? [], ...e.contributes?.filters ?? []]) Ct(t) === e.name && this.#n.set(t, e.name);
		try {
			await t.activate(n);
		} catch (t) {
			throw this.#f(e.name), t;
		}
	}
	#f(e) {
		let t = this.#r.get(e);
		if (t) {
			this.#r.delete(e);
			try {
				t.plugin.deactivate?.();
			} catch (t) {
				Tt(e, t?.message ?? t);
			}
			t.ctx.dispose(), this.#i.delete(e);
			for (let [t, n] of [...this.#n]) n === e && this.#n.delete(t);
		}
	}
	add(e, t, n, r) {
		if (!St.test(n ?? "")) throw Error(`${t}: nome non valido: ${n}`);
		let i = Ct(n);
		if (!i && !xt[e].includes(n)) throw Error(`${t}: ${n} non è un punto di Logic Studio`);
		if (i && i !== t && !this.#n.has(n)) throw Error(`${t}: ${n} non è dichiarato da ${i}`);
		let a = e === "hooks" ? this.#e : this.#t, o = {
			...r,
			plugin: t,
			seq: ++this.#a
		};
		return a.set(n, [...a.get(n) ?? [], o]), () => a.set(n, (a.get(n) ?? []).filter((e) => e !== o));
	}
	#p(e) {
		return [...e ?? []].sort((e, t) => (e.position === t.position ? 0 : e.position === "first" ? -1 : 1) || this.#u(e.plugin) - this.#u(t.plugin) || e.seq - t.seq);
	}
	listens(e) {
		return !!(this.#e.get(e)?.length || this.#t.get(e)?.length);
	}
	apply(e, t, n = {}) {
		let r = this.#p(this.#t.get(e)), i = t;
		return r.forEach((t, a) => {
			try {
				let o = t.fn(i, {
					...n,
					pipe: {
						prev: r[a - 1]?.plugin ?? null,
						next: r[a + 1]?.plugin ?? null,
						position: a,
						total: r.length
					}
				});
				if (o && typeof o.then == "function") throw Error(`il filtro ${e} è asincrono: i filtri dell'IDE sono sincroni`);
				o !== void 0 && (i = o);
			} catch (n) {
				Tt(t.plugin, `${e}: ${n?.message ?? n}`);
			}
		}), i;
	}
	async run(e, t, n = {}) {
		let r = this.#p(this.#e.get(e)).filter((e) => e.stage === "before"), i = t;
		for (let [t, a] of r.entries()) try {
			let e = await Dt(a.fn(i, {
				...n,
				pipe: {
					prev: r[t - 1]?.plugin ?? null,
					next: r[t + 1]?.plugin ?? null,
					position: t,
					total: r.length
				}
			}), bt);
			if (e && typeof e == "object" && typeof e.stop == "string") return {
				data: i,
				stopped: {
					plugin: a.plugin,
					reason: e.stop
				}
			};
			e !== void 0 && (i = e);
		} catch (t) {
			return Tt(a.plugin, `${e}: ${t?.message ?? t}`), {
				data: i,
				stopped: {
					plugin: a.plugin,
					reason: String(t?.message ?? t)
				}
			};
		}
		return {
			data: i,
			stopped: null
		};
	}
	after(e, t, n = {}) {
		let r = this.#p(this.#e.get(e)).filter((e) => e.stage === "after").reverse();
		r.length && (async () => {
			for (let [i, a] of r.entries()) try {
				await Dt(a.fn(t, {
					...n,
					pipe: {
						prev: r[i - 1]?.plugin ?? null,
						next: r[i + 1]?.plugin ?? null,
						position: i,
						total: r.length
					}
				}), bt);
			} catch (t) {
				Tt(a.plugin, `${e}: ${t?.message ?? t}`);
			}
		})();
	}
	expose(e, t) {
		this.#i.set(e, t);
	}
	api(e, t) {
		if (!(this.#r.get(e)?.deps ?? []).includes(t)) throw Error(`${e}: ${t} non è tra le sue dipendenze`);
		return this.#i.get(t) ?? null;
	}
	registered() {
		this.emit("change");
	}
};
function Dt(e, t) {
	if (!e || typeof e.then != "function") return e;
	let n;
	return Promise.race([e, new Promise((e, r) => {
		n = setTimeout(() => r(/* @__PURE__ */ Error(`nessuna risposta in ${t / 1e3} s`)), t);
	})]).finally(() => clearTimeout(n));
}
var Ot = class {
	#e;
	#t = [];
	name;
	version;
	constructor(e, t) {
		this.#e = e, this.name = t.name, this.version = t.version;
		let n = (e) => {
			if (Ct(e) !== this.name) throw Error(`${this.name}: può lanciare solo i suoi punti (${this.name}:…), non ${e}`);
			return e;
		}, r = (e) => (this.#t.push(e), e), i = (t, n, i, a) => {
			if (a?.(), t.has(n) && t.get(n).plugin !== this.name) throw Error(`${this.name}: ${n} è già di ${t.get(n).plugin}`);
			let o = {
				...i,
				plugin: this.name
			};
			return t.set(n, o), e.registered(), r(() => {
				t.get(n) === o && (t.delete(n), e.registered());
			});
		};
		this.hooks = {
			on: (t, n, i) => {
				if (typeof n == "function" && ([n, i] = [{}, n]), typeof i != "function") throw Error(`${this.name}: hook ${t} senza funzione`);
				return r(e.add("hooks", this.name, t, {
					stage: n?.stage === "before" ? "before" : "after",
					position: n?.position === "first" ? "first" : "last",
					fn: i
				}));
			},
			run: (t, r, i) => e.run(n(t), r, i),
			after: (t, r, i) => e.after(n(t), r, i)
		}, this.filters = {
			add: (t, n, i = {}) => {
				if (typeof n != "function") throw Error(`${this.name}: filtro ${t} senza funzione`);
				return r(e.add("filters", this.name, t, {
					position: i?.position === "first" ? "first" : "last",
					fn: n
				}));
			},
			apply: (t, r, i) => e.apply(n(t), r, i)
		}, this.editors = { register: (t, n) => i(e.editors, t, n, () => {
			if (!/^[a-z][a-zA-Z0-9]{1,30}$/.test(t ?? "") || [
				"home",
				"map",
				"schema",
				"window",
				"script"
			].includes(t)) throw Error(`${this.name}: tipo di scheda non valido: ${t}`);
		}) }, this.fileTypes = { register: (t, n) => i(e.fileTypes, String(t).toLowerCase(), n, () => {
			if (typeof n?.open != "function") throw Error(`${this.name}: ${t} senza open()`);
		}) }, this.docKinds = { register: (t, n) => i(e.docKinds, String(t).toLowerCase(), n, () => {
			if (typeof n?.parse != "function" || !n.kind) throw Error(`${this.name}: ${t}: servono kind e parse()`);
		}) }, this.groups = { register: (t) => {
			if (!t?.key || !t.folder) throw Error(`${this.name}: un gruppo vuole key e folder`);
			if (e.groups.some((e) => e.key === t.key) || [
				"schemas",
				"windows",
				"resources"
			].includes(t.key)) throw Error(`${this.name}: il gruppo ${t.key} c'è già`);
			let n = {
				...t,
				plugin: this.name
			};
			return e.groups.push(n), e.registered(), r(() => {
				let t = e.groups.indexOf(n);
				t >= 0 && (e.groups.splice(t, 1), e.registered());
			});
		} }, this.commands = { register: (t, n) => {
			let r = `logicstudio.${this.name}.${t}`;
			return i(e.commands, r, {
				...n,
				id: t
			}, () => {
				if (typeof n?.run != "function") throw Error(`${this.name}: comando ${t} senza run()`);
			}), r;
		} }, this.buttons = { register: (t) => {
			let n = (t ?? []).map((e) => ({
				...e,
				plugin: this.name
			}));
			return e.buttons.push(...n), e.registered(), r(() => {
				for (let t of n) {
					let n = e.buttons.indexOf(t);
					n >= 0 && e.buttons.splice(n, 1);
				}
				e.registered();
			});
		} }, this.panels = { register: (t) => {
			if (!/^[a-z][a-zA-Z0-9-]{0,40}$/.test(t?.id ?? "") || typeof t.mount != "function") throw Error(`${this.name}: un pannello vuole id e mount()`);
			let n = {
				order: 100,
				orientation: "vertical",
				dock: t?.orientation === "horizontal" ? "bottom" : "right",
				...t,
				id: `${this.name}:${t.id}`,
				plugin: this.name
			};
			if (e.panels.some((e) => e.id === n.id)) throw Error(`${this.name}: il pannello ${t.id} c'è già`);
			return e.panels.push(n), e.registered(), r(() => {
				let t = e.panels.indexOf(n);
				t >= 0 && (e.panels.splice(t, 1), e.registered());
			});
		} }, this.plugins = { api: (t) => e.api(this.name, t) };
	}
	i18n(e) {
		let t = `logicstudio.plugin.${this.name}`, n = null;
		try {
			g.load(t, e), n = g.forApp(t).i18n;
		} catch {}
		let r = new Set(Object.keys(e?.en?.strings ?? {}));
		return {
			t: (e, t) => r.has(e) && n ? n.t(e, t) : D(e, t),
			get lang() {
				return n?.lang ?? E.lang;
			},
			date: (...e) => (n ?? E).date(...e),
			number: (...e) => (n ?? E).number(...e)
		};
	}
	expose(e) {
		this.#e.expose(this.name, e);
	}
	onDeactivate(e) {
		typeof e == "function" && this.#t.push(e);
	}
	dispose() {
		for (let e of this.#t.splice(0).reverse()) try {
			e();
		} catch (e) {
			console.warn(`[logicstudio] plugin ${this.name}:`, e);
		}
	}
}, N = new Et(), kt = Object.freeze([
	{
		key: "schemas",
		folder: "schemi",
		ext: k.schema
	},
	{
		key: "windows",
		folder: "ui",
		ext: k.window
	},
	{
		key: "resources",
		folder: "risorse",
		ext: null
	}
]), At = () => [...kt, ...N.groups.map((e) => ({
	key: e.key,
	folder: e.folder,
	ext: e.ext ?? null,
	plugin: e.plugin
}))], jt = {
	format: O.schema,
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
}, Mt = (e) => e.includes(".") ? e.slice(e.lastIndexOf(".") + 1).toLowerCase() : "", Nt = (e) => e.includes(".") ? e.slice(0, e.lastIndexOf(".")) : e, Pt = class e extends t {
	project = null;
	projectFile = null;
	folder = null;
	single = null;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	static async open(t) {
		let n = d.get(t);
		if (!n) throw Error(D("ws.gone"));
		let r = new e(), i = Mt(n.name);
		if (i === k.project) r.project = Le.parse(await d.read(t)), r.projectFile = t, r.folder = n.parent, r.#n(r.project, t), await r.#r();
		else if (i === k.schema) {
			r.single = t, r.folder = n.parent;
			let e = Me.parse(await d.read(t));
			r.#e.set(n.name, e), r.#n(e, t);
		} else throw Error(D("ws.notLogic"));
		return r;
	}
	static async create(e, t, n = "open") {
		let r = d.cleanName(String(t ?? ""));
		if (!r) throw Error(D("ws.noName"));
		let i = _t.includes(n) ? n : "open", a = d.uniqueName(e, r), o = d.create(e, {
			type: "folder",
			name: a
		});
		for (let e of kt) d.create(o.id, {
			type: "folder",
			name: e.folder
		});
		let s = Le.create(a), c = i === "cli" ? Me.parse(jt) : Me.create("main"), l = d.create(Ft(o.id, "schemi").id, {
			type: "file",
			name: "main.lsch"
		});
		if (await d.write(l.id, c.toText()), i === "open") {
			let e = d.create(Ft(o.id, "ui").id, {
				type: "file",
				name: "Principale.lsui"
			});
			await d.write(e.id, Ie.create(a).toText());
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
		return this.project?.data.name ?? Nt(d.get(this.single)?.name ?? "");
	}
	get groups() {
		return At().map((e) => ({
			...e,
			folder: this.project ? Ft(this.folder, e.folder)?.id ?? null : null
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
		for (let n of String(e).split("/").filter(Boolean)) if (t = Ft(t, n)?.id, !t) return null;
		return d.get(t);
	}
	kindOf(e) {
		let t = Mt(e);
		return {
			[k.schema]: "schemas",
			[k.window]: "windows"
		}[t] ?? N.docKinds.get(t)?.kind ?? null;
	}
	nameOf(e, t) {
		return Object.entries(this.project?.data[e] ?? {}).find(([, e]) => e === t)?.[0] ?? null;
	}
	async doc(e) {
		if (this.#e.has(e)) return this.#e.get(e);
		let t = this.single ? d.get(this.single) : this.nodeAt(e);
		if (!t) throw Error(D("ws.missingFile", { path: e }));
		let n = await d.read(t.id), r = this.kindOf(t.name), i = N.docKinds.get(Mt(t.name)), a = r === "windows" ? Ie.parse(n) : i?.parse ? i.parse(n) : Me.parse(n);
		return this.#e.set(e, a), this.#n(a, t.id), a;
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
		if (!t || !d.exists(t)) throw Error(D("ws.gone"));
		let n = this.relative(t);
		if (N.listens("document.save")) {
			let { stopped: t } = await N.run("document.save", {
				path: n,
				doc: e
			}, { ws: this });
			if (t) throw Error(D("plugins.stopped", {
				plugin: t.plugin,
				reason: t.reason
			}));
		}
		await d.write(t, e.toText()), e.markSaved(), N.after("document.save", {
			path: n,
			doc: e
		}, { ws: this });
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
		for (let e of this.groups) e.folder && !e.plugin && t(e.folder);
		this.project.edit("sync", (t) => {
			for (let n of ["schemas", "windows"]) {
				let r = new Set(e[n].keys());
				for (let [e, i] of Object.entries(t[n])) r.has(i) || delete t[n][e];
				let i = new Set(Object.values(t[n]));
				for (let [r, a] of e[n]) {
					if (i.has(r)) continue;
					let e = Nt(a.name);
					for (let r = 2; e in t[n]; r++) e = `${Nt(a.name)} ${r}`;
					t[n][e] = r;
				}
			}
			t.main && !(t.main in t.windows) && (t.main = Object.keys(t.windows)[0] ?? null), t.main ||= Object.keys(t.windows)[0] ?? null;
		}, { record: !1 });
	}
	async createElement(e, t, n) {
		let r = kt.find((t) => t.key === e), i = String(n).trim() || (e === "schemas" ? "schema" : "finestra");
		if (i in this.project.data[e]) throw Error(D("ws.nameTaken", { name: i }));
		let a = d.uniqueName(t, `${i}.${r.ext}`), o = d.create(t, {
			type: "file",
			name: a
		}), s = e === "schemas" ? Me.create(i) : Ie.create(i);
		await d.write(o.id, s.toText());
		let c = this.relative(o.id);
		return this.project.setElement(e, i, c), await this.save(this.project), this.emit("change"), c;
	}
	extraWindows() {
		if (!this.project || !N.listens("project.windows")) return [];
		let e = N.apply("project.windows", [], { ws: this });
		return Array.isArray(e) ? e.filter((e) => e && typeof e.name == "string" && typeof e.path == "string") : [];
	}
	windowPath(e) {
		return this.project?.data.windows[e] ?? this.extraWindows().find((t) => t.name === e)?.path ?? null;
	}
	windowNames({ extra: e = !1 } = {}) {
		let t = Object.keys(this.project?.data.windows ?? {});
		return e ? [...t, ...this.extraWindows().map((e) => e.name).filter((e) => !t.includes(e))] : t;
	}
	createFolder(e, t) {
		let n = d.create(e, {
			type: "folder",
			name: d.uniqueName(e, String(t).trim() || D("ws.newFolder"))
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
				let r = this.kindOf(n.name), i = this.relative(e), a = String(t).trim(), o = N.docKinds.get(Mt(n.name));
				if (o?.named) {
					if (a.toLowerCase() !== Nt(n.name).toLowerCase() && (o.names?.(this) ?? []).some((e) => e.toLowerCase() === a.toLowerCase())) throw Error(D("ws.nameTaken", { name: a }));
					d.rename(e, `${a}.${Mt(n.name)}`);
					let t = this.#e.get(i);
					t && (this.#e.delete(i), this.#e.set(this.relative(e), t), t.edit("rename", (e) => {
						e.name = a;
					}, { record: !1 }), await this.save(t));
				} else if (r === "schemas" || r === "windows") {
					let t = this.nameOf(r, i);
					if (a !== t && a in this.project.data[r]) throw Error(D("ws.nameTaken", { name: a }));
					d.rename(e, `${a}.${Mt(n.name)}`);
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
function Ft(e, t) {
	return d.children(e).find((e) => e.name.toLowerCase() === String(t).toLowerCase()) ?? null;
}
var It = Object.freeze([
	"fragment",
	"schema",
	"window",
	"windowPart",
	"project"
]);
function Lt() {
	if (!N.listens("templates.kinds")) return [];
	let e = N.apply("templates.kinds", [], {}), t = new Set(It);
	return (Array.isArray(e) ? e : []).filter((e) => !e || typeof e.kind != "string" || !/^[a-z][A-Za-z0-9]{1,30}$/.test(e.kind) || t.has(e.kind) || typeof e.check != "function" ? !1 : (t.add(e.kind), !0));
}
var Rt = (e) => Lt().find((t) => t.kind === e) ?? null, zt = () => [...It, ...Lt().map((e) => e.kind)], Bt = 10485760, Vt = 67108864, P = (e) => !!e && typeof e == "object" && !Array.isArray(e), Ht = (e) => JSON.parse(JSON.stringify(e)), Ut = /^[^/\\:*?"<>|\u0000-\u001f]{1,120}$/, Wt = Math.ceil(Bt / 3) * 4, Gt = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]), Kt = (e) => typeof e == "string" && !Gt.has(e), qt = (e, t) => Object.fromEntries(Object.entries(e).filter(([e, n]) => Kt(e) && t(e, n))), Jt = /^ls\d+:/;
function Yt(e) {
	let t = typeof e == "string" ? JSON.parse(e) : e, n = P(t) && !It.includes(t.kind) ? Rt(t.kind) : null;
	if (!P(t) || t.format !== O.template || !It.includes(t.kind) && !n) throw Error(D("tpl.notTemplate"));
	let r = String(t.name ?? "").trim().slice(0, 80);
	if (!r) throw Error(D("tpl.notTemplate"));
	let i = {
		format: O.template,
		kind: t.kind,
		name: r,
		description: typeof t.description == "string" ? t.description.slice(0, 500) : "",
		saved: typeof t.saved == "string" ? t.saved : null,
		uses: P(t.uses) ? qt(t.uses, (e, t) => typeof t == "string") : {},
		preview: typeof t.preview == "string" && t.preview.startsWith("data:image/svg+xml") ? t.preview : null,
		content: n ? Xt(n, t.content) : P(t.content) ? t.content : {},
		consoles: Array.isArray(t.consoles) ? t.consoles.filter((e) => P(e) && typeof e.id == "string").map((e) => ({
			id: e.id,
			name: String(e.name ?? e.id).slice(0, 60),
			...typeof e.color == "string" && { color: e.color }
		})) : [],
		resources: P(t.resources) ? qt(t.resources, (e, t) => Zt(e) && typeof t == "string") : {},
		texts: P(t.texts) ? qt(t.texts, (e, t) => P(t)) : {}
	};
	for (let [e, t] of Object.entries(i.texts)) i.texts[e] = qt(t, (e, t) => typeof t == "string");
	if (Object.values(i.resources).reduce((e, t) => e + t.length, 0) > Wt) throw Error(D("tpl.tooBig"));
	return i;
}
function Xt(e, t) {
	try {
		return e.check(t);
	} catch {
		throw Error(D("tpl.notTemplate"));
	}
}
function Zt(e) {
	let t = String(e).split("/");
	return t.length >= 2 && t[0] === "risorse" && t.slice(1).every((e) => e !== "." && e !== ".." && Ut.test(e));
}
function Qt(e, t) {
	let [n, r] = t === "schemas" ? ["schemi", k.schema] : ["ui", k.window], i = String(e).split("/");
	return i.length >= 2 && i[0] === n && i.slice(1).every((e) => e !== "." && e !== ".." && Ut.test(e)) && i.at(-1).toLowerCase().endsWith(`.${r}`);
}
var $t = (e) => `${JSON.stringify(e, null, 2)}\n`;
async function en(e) {
	let t = d.get(e);
	if (!t) throw Error(D("tpl.gone"));
	if ((t.size ?? 0) > Vt) throw Error(D("tpl.tooBig"));
	return Yt(await d.read(e));
}
var F = new class extends t {
	#e = [];
	#t = /* @__PURE__ */ new Map();
	kindsChanged() {
		return this.#t.clear(), this.refresh();
	}
	#n = null;
	#r = null;
	#i = !1;
	get items() {
		return this.#e;
	}
	folder(e = !1) {
		let t = nn(d.root, D("new.folder")) ?? (e ? d.create(d.root, {
			type: "folder",
			name: D("new.folder")
		}) : null);
		return t ? (nn(t.id, "Template") ?? (e ? d.create(t.id, {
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
			for (let i of d.children(e)) i.type === "folder" && !r ? n(i.id, i.name) : i.type === "file" && i.name.toLowerCase().endsWith(`.${k.template}`) && t.push({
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
					if ((e.size ?? 0) > Vt) throw Error("too big");
					let t = Yt(await d.read(e.id));
					i = {
						kind: t.kind,
						name: t.name,
						description: t.description,
						saved: t.saved,
						uses: t.uses,
						preview: t.preview,
						runs: t.kind === "project" ? yt(t.content.project) : null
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
	list(e = zt()) {
		return this.#e.filter((t) => !t.broken && e.includes(t.kind));
	}
	get(e) {
		return this.#e.find((t) => t.id === e) ?? null;
	}
	async read(e) {
		return en(e);
	}
	find(e, t = null) {
		let n = String(e).trim().toLowerCase();
		return this.#e.find((e) => (e.category ?? "") === (t ?? "") && e.name.toLowerCase() === n) ?? null;
	}
	async save(e, t = null, { replace: n = null } = {}) {
		let r = this.#o(t, !0), i = n && d.get(n) ? n : null;
		return i && d.get(i).parent !== r && (d.trash([i]), i = null), i ? d.get(i).name !== `${rn(e.name)}.${k.template}` && d.rename(i, d.uniqueName(r, `${rn(e.name)}.${k.template}`, i)) : i = d.create(r, {
			type: "file",
			name: d.uniqueName(r, `${rn(e.name)}.${k.template}`)
		}).id, await d.write(i, $t(e)), await this.refresh(), i;
	}
	async update(e, { name: t, description: n }) {
		let r = await this.read(e);
		typeof t == "string" && t.trim() && (r.name = t.trim().slice(0, 80)), typeof n == "string" && (r.description = n.slice(0, 500));
		let i = d.get(e), a = `${rn(r.name)}.${k.template}`;
		i.name !== a && d.rename(e, d.uniqueName(i.parent, a, e)), await d.write(e, $t(r)), await this.refresh();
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
		let t = await en(e);
		return this.save(t, null);
	}
	isInside(e) {
		let t = this.folder();
		return !!t && d.isInside(e, t);
	}
	#o(e, t) {
		let n = this.folder(t), r = d.cleanName(String(e ?? "").trim()).slice(0, 60);
		return r ? (nn(n, r) ?? (t ? d.create(n, {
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
}(), tn = "";
N.on("change", () => {
	let e = zt().join(",");
	e !== tn && (tn = e, F.kindsChanged().catch(() => {}));
});
function nn(e, t) {
	return e ? d.children(e).find((e) => e.name.toLowerCase() === String(t).toLowerCase()) ?? null : null;
}
var rn = (e) => d.cleanName(String(e)).slice(0, 80) || "template";
function an(e, t) {
	let n = {};
	for (let r of new Set(t)) {
		let t = (e.catalog?.packages ?? []).find((e) => e.blocks.some((e) => e.type === r) || e.components.some((e) => e.type === r));
		t ? n[t.name] = t.version : n[r.split(".")[0]] = "";
	}
	return n;
}
var on = (e, t, n) => (e.blockDef(t.type)?.config ?? []).filter((e) => e.type === n), sn = (e, t, n) => (e.componentDef(t.type)?.props ?? []).filter((e) => e.type === n);
function cn(e, t) {
	let n = new Set(on(e, t, "secret").filter((e) => t.config?.[e.key]).map((e) => e.key));
	for (let [e, r] of Object.entries(t.config ?? {})) typeof r == "string" && Jt.test(r) && n.add(e);
	return [...n];
}
function ln(e, t) {
	let n = 0;
	for (let r of t ?? []) {
		let t = cn(e, r);
		for (let e of t) delete r.config[e];
		t.length && n++;
	}
	return n;
}
function un(e, t = null) {
	return e.ws?.project?.data.consoles.list ?? t?.data.consoles?.list ?? [{
		id: "main",
		name: D("console.main")
	}];
}
function dn(e, t = [], n = [], r = null) {
	let i = /* @__PURE__ */ new Set();
	for (let n of t) for (let t of on(e, n, "console")) i.add(n.config?.[t.key] ?? t.default ?? "main");
	for (let t of n) for (let n of sn(e, t, "console")) i.add(t.props?.[n.key] ?? n.default ?? "main");
	let a = un(e, r);
	return [...i].filter(Boolean).map((e) => a.find((t) => t.id === e) ?? {
		id: e,
		name: e
	});
}
var fn = (e, t) => {
	t(e), (e.children ?? []).forEach((e) => fn(e, t));
}, pn = (e) => {
	let t = [];
	return fn(e, (e) => t.push(e)), t;
};
async function mn(e, t) {
	let n = e.ws, r = /* @__PURE__ */ new Set();
	for (let n of t) for (let t of sn(e, n, "resource")) {
		let e = n.props?.[t.key];
		typeof e == "string" && e && r.add(e.replace(/^\/+/, ""));
	}
	return hn(n, [...r]);
}
async function hn(e, t) {
	let n = {}, r = [], i = 0;
	for (let a of t) {
		let t = e?.nodeAt?.(a);
		if (!t || t.type !== "file" || !Zt(a)) continue;
		let o = await d.readBlob(t.id);
		i + o.size > Bt ? r.push(a) : (i += o.size, n[a] = await Nn(o));
	}
	return {
		resources: n,
		left: r
	};
}
function gn(e, t) {
	let n = e.ws?.project?.data.texts ?? {}, r = /* @__PURE__ */ new Set();
	for (let e of t) for (let t of Object.values(e.props ?? {})) typeof t == "string" && t && r.add(t);
	let i = {};
	for (let [e, t] of Object.entries(n)) {
		let n = Object.fromEntries(Object.entries(t ?? {}).filter(([e]) => r.has(e)));
		Object.keys(n).length && (i[e] = n);
	}
	return i;
}
function _n(e, t, n, r, i = {}) {
	return {
		format: O.template,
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
function vn(e, t, { kind: n = "fragment", name: r = "", description: i = "", schemaDoc: a = null, secrets: o = !1 } = {}) {
	let s = Ht(t), c = o ? 0 : ln(e, s.blocks);
	return {
		tpl: _n(n, r, i, s, {
			uses: an(e, s.blocks.map((e) => e.type)),
			consoles: dn(e, s.blocks, [], a),
			preview: Sn(s)
		}),
		removed: c
	};
}
async function yn(e, t, { kind: n = "windowPart", name: r = "", description: i = "" } = {}) {
	let a = Ht(t), o = pn(n === "window" ? a.root : a), { resources: s, left: c } = await mn(e, o);
	return {
		tpl: _n(n, r, i, a, {
			uses: an(e, o.map((e) => e.type)),
			consoles: dn(e, [], o),
			resources: s,
			texts: gn(e, o),
			preview: Cn(n === "window" ? a.root : a)
		}),
		left: c
	};
}
async function bn(e, { name: t = "", description: n = "" } = {}) {
	let r = e.ws, i = r.project.toJSON();
	i.app = {
		id: null,
		glyph: null,
		color: null,
		runs: yt(i)
	};
	let a = {}, o = {}, s = [], c = 0;
	for (let t of Object.values(i.schemas)) {
		let n = (await r.doc(t)).toJSON();
		c += ln(e, n.blocks), s.push(...n.blocks.map((e) => e.type)), a[t] = n;
	}
	let l = [];
	for (let e of Object.values(i.windows)) {
		let t = (await r.doc(e)).toJSON();
		l.push(...pn(t.root)), o[e] = t;
	}
	s.push(...l.map((e) => e.type));
	let u = r.groups.find((e) => e.key === "resources")?.folder, f = [], p = (e) => {
		for (let t of d.children(e)) t.type === "folder" ? p(t.id) : f.push(r.relative(t.id));
	};
	u && p(u);
	let { resources: m, left: h } = await hn(r, f);
	return {
		tpl: _n("project", t, n, {
			project: i,
			schemas: a,
			windows: o
		}, {
			uses: an(e, s),
			resources: m,
			preview: wn(i)
		}),
		removed: c,
		left: h
	};
}
var xn = (e) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100">${e}</svg>`)}`;
function Sn(e) {
	let t = e?.blocks ?? [];
	if (!t.length) return xn("");
	let n = Math.min(...t.map((e) => e.x)), r = Math.min(...t.map((e) => e.y)), i = Math.max(...t.map((e) => e.x + 150)), a = Math.max(...t.map((e) => e.y + 60)), o = Math.min(150 / Math.max(1, i - n), 90 / Math.max(1, a - r), .5), s = (160 - (i - n) * o) / 2, c = (100 - (a - r) * o) / 2, l = new Map(t.map((e) => [e.id, [s + (e.x - n) * o, c + (e.y - r) * o]])), u = 130 * o, d = 40 * o, f = (e.links ?? []).filter((e) => l.has(e.from[0]) && l.has(e.to[0])).map((e) => {
		let [t, n] = l.get(e.from[0]), [r, i] = l.get(e.to[0]);
		return `<path d="M${(t + u).toFixed(1)} ${(n + d / 2).toFixed(1)}L${r.toFixed(1)} ${(i + d / 2).toFixed(1)}" stroke="#7aa2f7" stroke-width="1"/>`;
	}), p = t.map((e) => {
		let [t, n] = l.get(e.id);
		return `<rect x="${t.toFixed(1)}" y="${n.toFixed(1)}" width="${u.toFixed(1)}" height="${d.toFixed(1)}" rx="2" fill="#fff" stroke="#9aa1ad"/>`;
	});
	return xn(f.join("") + p.join(""));
}
function Cn(e) {
	let t = [], n = (e, r, i, a, o, s) => {
		let c = e.children ?? [], l = Array.isArray(e.children);
		if (t.push(`<rect x="${r.toFixed(1)}" y="${i.toFixed(1)}" width="${a.toFixed(1)}" height="${o.toFixed(1)}" rx="2" fill="${l ? "none" : e.type === "ui.button" ? "#3b6ef5" : "#fff"}" stroke="${l ? "#c3cad4" : "#9aa1ad"}"${l ? " stroke-dasharray=\"2 1.5\"" : ""}/>`), !c.length || s > 6) return;
		let u = e.type === "ui.row", d = c.length, f = u ? (a - 3 * (d + 1)) / d : a - 6, p = u ? o - 6 : Math.min(18, (o - 3 * (d + 1)) / d);
		c.forEach((e, t) => n(e, u ? r + 3 + t * (f + 3) : r + 3, u ? i + 3 : i + 3 + t * (p + 3), Math.max(2, f), Math.max(2, p), s + 1));
	};
	return n(e, 4, 4, 152, 92, 0), xn(t.join(""));
}
function wn(e) {
	let t = Object.keys(e.schemas ?? {}).slice(0, 6), n = Object.keys(e.windows ?? {}).slice(0, 6), r = (e, t, n, r) => {
		let i = Math.min(40, (150 - 6 * (t - 1)) / Math.max(1, t));
		return `<rect x="${(5 + e * (i + 6)).toFixed(1)}" y="${n}" width="${i.toFixed(1)}" height="30" rx="3" fill="${r}" stroke="#9aa1ad"/>`;
	};
	return xn([...t.map((e, n) => r(n, t.length, 14, "#fff")), ...n.map((e, t) => r(t, n.length, 56, "#e8eefe"))].join(""));
}
function Tn(e, t, n, r = []) {
	let i = [], a = e.ws, o = a?.project?.data ?? null, s = /* @__PURE__ */ new Set();
	for (let n of t?.data.blocks ?? []) e.blockDef(n.type)?.role === "component" && n.config?.component && s.add(`${n.config.window}\u0000${n.config.component}`);
	let c = 0;
	for (let t of n.blocks) {
		if (e.blockDef(t.type)?.role !== "component") continue;
		t.config ??= {};
		let n = t.config.window, r = o && Kt(n) && Object.hasOwn(o.windows, n) ? o.windows[n] : null, i = r ? a.loaded(r) : null, l = `${n}\u0000${t.config.component}`;
		r ? t.config.component && (s.has(l) || i && !i.find(t.config.component)) ? (t.config.component = "", c++) : t.config.component && s.add(l) : ((n || t.config.component) && c++, t.config.window = "", t.config.component = "");
	}
	c && i.push(D("tpl.note.components", { n: c }));
	let l = En(e, n.blocks, r, t, (e, t) => e.config?.[t.key] ?? t.default, (e, t, n) => {
		(e.config ??= {})[t.key] = n;
	}, on);
	l.length && i.push(D("tpl.note.consoles", { list: l.join(", ") }));
	let u = [...new Set(n.blocks.filter((t) => !e.blockDef(t.type)).map((e) => e.type.split(".")[0]))];
	return u.length && i.push(D("tpl.note.missing", { list: u.join(", ") })), i;
}
function En(e, t, n, r, i, a, o) {
	let s = un(e, r), c = /* @__PURE__ */ new Set();
	for (let r of t) for (let t of o(e, r, "console")) {
		let e = i(r, t);
		if (!e || s.some((t) => t.id === e && t.name === (n.find((t) => t.id === e)?.name ?? t.name))) continue;
		let o = n.find((t) => t.id === e)?.name ?? e, l = s.find((e) => e.name === o);
		a(r, t, l?.id ?? "main"), l || c.add(o);
	}
	return [...c];
}
async function Dn(e, t, n, { windowName: r = null } = {}) {
	let i = [], a = e.ws, o = pn(t), s = a?.project?.data.windows ?? {}, c = 0;
	for (let t of o) for (let n of sn(e, t, "action")) {
		let e = t.props?.[n.key];
		e?.kind !== "open" || Kt(e.window) && Object.hasOwn(s, e.window) && e.window !== r || (t.props[n.key] = { kind: "none" }, c++);
	}
	c && i.push(D("tpl.note.actions", { n: c }));
	let l = En(e, o, n.consoles ?? [], null, (e, t) => e.props?.[t.key] ?? t.default, (e, t, n) => {
		(e.props ??= {})[t.key] = n;
	}, sn);
	l.length && i.push(D("tpl.note.consoles", { list: l.join(", ") }));
	let u = await On(a, n.resources ?? {});
	for (let t of o) for (let n of sn(e, t, "resource")) {
		let e = t.props?.[n.key];
		typeof e == "string" && u.has(e.replace(/^\/+/, "")) && (t.props[n.key] = u.get(e.replace(/^\/+/, "")));
	}
	!a?.project && Object.keys(n.resources ?? {}).length && i.push(D("tpl.note.noResources")), kn(a, n.texts);
	let d = [...new Set(o.filter((t) => t.id !== "root" && !e.componentDef(t.type)).map((e) => e.type.split(".")[0]))];
	return d.length && i.push(D("tpl.note.missing", { list: d.join(", ") })), i;
}
async function On(e, t) {
	let n = /* @__PURE__ */ new Map();
	if (!e?.project) return n;
	for (let [r, i] of Object.entries(t)) {
		if (!Zt(r)) continue;
		let t = Pn(i), a = r.split("/"), o = e.folder;
		for (let e of a.slice(0, -1)) o = (nn(o, e) ?? d.create(o, {
			type: "folder",
			name: e
		})).id;
		let s = a.at(-1), c = nn(o, s);
		if (c?.type === "file" && await d.readBlob(c.id).then((e) => e.arrayBuffer()).then((e) => Fn(new Uint8Array(e), t)).catch(() => !1)) continue;
		let l = c ? d.uniqueName(o, s) : s, u = d.create(o, {
			type: "file",
			name: l
		});
		await d.write(u.id, t), l !== s && n.set(r, [...a.slice(0, -1), l].join("/"));
	}
	return n;
}
function kn(e, t) {
	let n = e?.project;
	if (!n || !P(t) || !Object.keys(t).length) return;
	let r = Ht(n.data.texts ?? {}), i = !1;
	for (let [e, n] of Object.entries(t)) if (Kt(e) && P(n)) {
		Object.hasOwn(r, e) && P(r[e]) || (r[e] = {});
		for (let [t, a] of Object.entries(n)) Kt(t) && typeof a == "string" && !Object.hasOwn(r[e], t) && (r[e][t] = a, i = !0);
	}
	i && (n.setTexts(r), e.save(n).catch(() => {}));
}
function An(e, t = "warning") {
	let n = (e ?? []).filter(Boolean);
	n.length && y.send({
		app: "logicstudio",
		text: n.join(" "),
		level: t
	}).catch(() => {});
}
async function jn(e, t, n) {
	let r = d.cleanName(String(t ?? ""));
	if (!r) throw Error(D("ws.noName"));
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
	let o = n.content ?? {}, s = Le.parse({
		...P(o.project) ? o.project : {},
		format: O.project
	}), c = async (e, t) => {
		let n = e.split("/"), r = a.id;
		for (let e of n.slice(0, -1)) r = (nn(r, e) ?? d.create(r, {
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
		let n = P(o[t]) ? o[t] : {};
		for (let [t, r] of Object.entries(s.data[e])) Qt(r, e) && P(n[r]) && (await c(r, `${JSON.stringify(n[r], null, 2)}\n`), l[e][t] = r);
	}
	for (let [e, t] of Object.entries(n.resources ?? {})) Zt(e) && await c(e, Pn(t));
	s.edit("init", (e) => {
		e.name = i, e.schemas = l.schemas, e.windows = l.windows, e.main in e.windows || (e.main = Object.keys(e.windows)[0] ?? null), e.app = {
			id: null,
			glyph: null,
			color: null,
			runs: yt(e)
		};
	}, { record: !1 });
	let u = d.create(a.id, {
		type: "file",
		name: `${i}.${k.project}`
	});
	return await d.write(u.id, s.toText()), u.id;
}
var Mn = (e) => Me.fragment(e.content);
async function Nn(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "";
	for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
	return btoa(n);
}
function Pn(e) {
	try {
		let t = atob(String(e)), n = new Uint8Array(t.length);
		for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
		return n;
	} catch {
		return /* @__PURE__ */ new Uint8Array();
	}
}
function Fn(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
// app/templateUi.js
var In = Object.freeze({
	blocks: ["fragment", "schema"],
	components: ["windowPart", "window"]
});
function Ln(e) {
	return {
		type: `tpl:${e.id}`,
		category: "templates",
		icon: "template",
		version: 1,
		label: {
			en: e.name,
			[E.lang]: e.name
		},
		...e.category && { subcategory: {
			id: `c-${e.category}`,
			label: {
				en: e.category,
				[E.lang]: e.category
			},
			order: 0
		} },
		template: e
	};
}
var Rn = (e) => ({
	name: D("tpl.pack"),
	version: D(`tpl.kind.${e.kind}`)
});
function zn(e, t) {
	let n = F.list(e);
	return [{
		value: "",
		label: t
	}, ...n.map((e) => ({
		value: e.id,
		label: e.category ? `${e.category} › ${e.name}` : e.name
	}))];
}
var Bn = (e) => It.includes(e) ? D(`tpl.kind.${e}`) : Rt(e)?.label ?? e;
async function Vn(e, t) {
	let n, r = [], i = "", a = null, o = null, s = It.includes(t.kind) ? null : Rt(t.kind);
	try {
		if (t.kind === "fragment") {
			let i = t.editor.canvas.selectionFragment();
			if (!i?.blocks.length) return;
			({tpl: n} = vn(e, i, { schemaDoc: t.editor.doc }));
			let a = Hn(e, i.blocks);
			a && r.push(D("tpl.warn.secrets", { n: a }));
			let o = /* @__PURE__ */ new Set([...i.blocks.map((e) => e.id), ...i.groups.map((e) => e.id)]), s = t.editor.doc.data.links.filter((e) => o.has(e.from[0]) !== o.has(e.to[0])).length;
			s && r.push(D(s === 1 ? "tpl.warn.linkOne" : "tpl.warn.links", { n: s })), i.blocks.some((t) => e.blockDef(t.type)?.role === "component") && r.push(D("tpl.warn.objects"));
		} else if (t.kind === "schema") {
			let a = t.doc, o = a.extract(a.data.blocks.map((e) => e.id), a.groups.map((e) => e.id));
			({tpl: n} = vn(e, o, {
				kind: "schema",
				schemaDoc: a
			}));
			let s = Hn(e, o.blocks);
			s && r.push(D("tpl.warn.secrets", { n: s })), o.blocks.some((t) => e.blockDef(t.type)?.role === "component") && r.push(D("tpl.warn.objects")), i = t.name;
		} else if (t.kind === "window" || t.kind === "windowPart") {
			let a = t.kind === "window" ? t.doc.toJSON() : t.doc.extractNode(t.id);
			if (!a) return;
			let o = await yn(e, a, { kind: t.kind });
			n = o.tpl, o.left.length && r.push(D("tpl.warn.resources", { list: o.left.join(", ") })), Un(e, t.kind === "window" ? a.root : a) && r.push(D("tpl.warn.opens")), i = t.kind === "window" ? t.name : e.label(e.componentDef(a.type)) || a.id;
		} else if (s?.draft) {
			let c = await s.draft(e, t);
			if (!c) return;
			({tpl: n, warnings: r, defaultName: i, content: a, finish: o} = c);
		} else if (t.kind === "project") {
			if (!e.ws?.project) return;
			let t = await bn(e);
			n = t.tpl, t.removed && r.push(D("tpl.warn.secrets", { n: t.removed })), t.left.length && r.push(D("tpl.warn.resources", { list: t.left.join(", ") })), i = e.ws.name;
		} else return;
	} catch (t) {
		await v(e.win, {
			icon: "error",
			title: D("tpl.saveFailed"),
			text: t.message
		});
		return;
	}
	await F.refresh();
	let c = {
		name: i,
		description: "",
		category: s?.category ?? ""
	};
	for (;;) {
		let t = await v(e.win, {
			icon: "template",
			title: D("tpl.saveTitle"),
			text: Wn(n),
			content: f("div", { class: "ls-tpl-save" }, n.preview ? f("img", {
				class: "ls-tpl-prev",
				src: n.preview,
				alt: ""
			}) : null, ...r.map((e) => f("p", { class: "ls-notice small" }, p("warning"), f("span", {}, e))), a),
			fields: [
				{
					name: "name",
					label: D("tpl.name"),
					value: c.name,
					required: !0,
					maxLength: 80
				},
				{
					name: "description",
					type: "textarea",
					label: D("tpl.description"),
					value: c.description,
					maxLength: 500,
					rows: 3
				},
				{
					name: "category",
					label: D("tpl.category"),
					value: c.category,
					maxLength: 60,
					placeholder: D("tpl.noCategory"),
					suggestions: F.categories(),
					pattern: /^[^/\\:*?"<>|]*$/,
					invalid: D("explorer.badName")
				}
			],
			buttons: ["cancel", {
				value: "ok",
				label: D("common.save"),
				primary: !0
			}],
			width: a ? 600 : 440
		});
		if (t?.button !== "ok") return;
		c = t.values;
		let i = String(c.name).trim(), s = String(c.category ?? "").trim() || null, l = F.find(i, s);
		if (!(l && await v(e.win, {
			icon: "warning",
			title: D("tpl.replaceQ", { name: i }),
			text: D("tpl.replaceText"),
			buttons: ["cancel", {
				value: "replace",
				label: D("tpl.replace"),
				danger: !0
			}]
		}) !== "replace")) {
			try {
				let e = o ? o(n) : n;
				await F.save({
					...e,
					name: i,
					description: String(c.description ?? "")
				}, s, { replace: l?.id ?? null }), An([D("tpl.saved", { name: i })], "success");
			} catch (t) {
				await v(e.win, {
					icon: "error",
					title: D("tpl.saveFailed"),
					text: t.message
				});
			}
			return;
		}
	}
}
function Hn(e, t) {
	return t.filter((t) => cn(e, t).length).length;
}
function Un(e, t) {
	let n = 0, r = (t) => {
		for (let r of e.componentDef(t.type)?.props ?? []) r.type === "action" && t.props?.[r.key]?.kind === "open" && n++;
		(t.children ?? []).forEach(r);
	};
	return r(t), n;
}
function Wn(e) {
	let t = e.content ?? {}, n = It.includes(e.kind) ? null : Rt(e.kind), r = [Bn(e.kind)];
	if (e.kind === "fragment" || e.kind === "schema") r.push(D("tpl.sum.blocks", { n: t.blocks?.length ?? 0 })), t.groups?.length && r.push(D("tpl.sum.groups", { n: t.groups.length })), t.links?.length && r.push(D("tpl.sum.links", { n: t.links.length }));
	else if (e.kind === "window" || e.kind === "windowPart") {
		let n = 0, i = (e) => {
			n++, (e.children ?? []).forEach(i);
		};
		e.kind === "window" && t.root ? (t.root.children ?? []).forEach(i) : t.type && i(t), r.push(D("tpl.sum.components", { n }));
	} else e.kind === "project" ? r.push(D(`ptype.${yt(t.project)}`), D("tpl.sum.schemas", { n: Object.keys(t.schemas ?? {}).length }), D("tpl.sum.windows", { n: Object.keys(t.windows ?? {}).length })) : n?.summary && r.push(...n.summary(e));
	let i = Object.keys(e.resources ?? {}).length;
	return i && r.push(D("tpl.sum.files", { n: i })), r.join(" · ");
}
async function Gn(e, t) {
	if (await F.refresh(), F.isInside(t)) {
		qn(e, t);
		return;
	}
	let n;
	try {
		n = await en(t);
	} catch (t) {
		await v(e.win, {
			icon: "error",
			title: D("tpl.openFailed"),
			text: t.message
		});
		return;
	}
	if (await v(e.win, {
		icon: "template",
		title: D("tpl.addQ", { name: n.name }),
		text: `${Wn(n)}${n.description ? `\n\n${n.description}` : ""}`,
		content: n.preview ? f("div", { class: "ls-tpl-save" }, f("img", {
			class: "ls-tpl-prev",
			src: n.preview,
			alt: ""
		})) : null,
		buttons: ["cancel", {
			value: "ok",
			label: D("tpl.add"),
			primary: !0
		}]
	}) === "ok") try {
		qn(e, await F.import(t));
	} catch (t) {
		await v(e.win, {
			icon: "error",
			title: D("tpl.openFailed"),
			text: t.message
		});
	}
}
var Kn = null;
function qn(e, t = null) {
	return Kn && Kn.win.el.isConnected ? (t && Kn.select(t), e.openWindow(Kn.win, "logicstudio-templates"), Kn) : (Kn = new Jn(e, t), e.openWindow(Kn.win, "logicstudio-templates"), Kn);
}
var Jn = class {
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
			title: D("tpl.manager"),
			subtitle: D("app.name"),
			icon: "template",
			width: 860,
			height: 480,
			minWidth: 560,
			minHeight: 320
		}), this.#t = f("div", {
			class: "ls-tm-side",
			role: "listbox",
			"aria-label": D("tpl.filters")
		}), this.#n = f("div", { class: "ls-tm-list" }), this.#r = f("div", { class: "ls-tm-det" });
		let n = f("div", { class: "ls-tm-top" }, o({
			label: D("tpl.import"),
			icon: p("download"),
			onClick: () => this.#g()
		}), o({
			label: D("tpl.showFolder"),
			icon: p("folderOpen"),
			onClick: () => le("files", { folder: F.folder(!0) })
		}), f("span", { class: "sp" }), o({
			label: D("menu.docs"),
			icon: p("help"),
			onClick: () => e.showDoc("ide/templates")
		}));
		this.win.body.append(f("div", { class: "ls ls-tm" }, n, f("div", { class: "ls-tm-main" }, this.#t, this.#n, this.#r)));
		let r = () => this.render();
		F.on("change", r), this.#o = () => F.off("change", r), this.win.on("destroy", () => {
			this.#o(), Kn === this && (Kn = null);
		}), this.win.el.addEventListener("keydown", (e) => {
			e.key === "Delete" && this.#a && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && (e.preventDefault(), this.#h(F.get(this.#a)));
		}), this.render(), F.refresh();
	}
	select(e) {
		this.#a = e, this.#i = "all", this.render();
	}
	render() {
		let e = F.items, t = (t) => e.filter((e) => e.kind === t).length, n = F.categories(), r = (e, t, n) => f("button", {
			type: "button",
			role: "option",
			class: this.#i === e ? "on" : "",
			"aria-selected": String(this.#i === e),
			onclick: () => {
				this.#i = e, this.render();
			}
		}, f("span", {}, t), f("small", {}, String(n)));
		this.#t.replaceChildren(...[
			r("all", D("tpl.all"), e.length),
			...It.filter((e) => t(e)).map((e) => r(e, D(`tpl.kinds.${e}`), t(e))),
			...Lt().filter((e) => t(e.kind)).map((e) => r(e.kind, e.plural ?? e.label ?? e.kind, t(e.kind))),
			n.length ? f("div", { class: "ls-tm-h" }, D("tpl.categories")) : null,
			...n.map((t) => r(`cat:${t}`, t, e.filter((e) => e.category === t).length))
		].filter(Boolean));
		let i = e.filter((e) => this.#i === "all" || e.kind === this.#i || this.#i === `cat:${e.category}`);
		i.some((e) => e.id === this.#a) || (this.#a = i[0]?.id ?? null), this.#n.replaceChildren(...i.length ? i.map((e) => this.#s(e)) : [f("p", { class: "ls-empty" }, e.length ? D("tpl.noneHere") : D("tpl.none"))]), this.#l(F.get(this.#a));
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
		}) : f("span", { class: "ls-tpl-prev none" }, p("template")), f("b", {}, e.name), f("small", {}, e.broken ? D("tpl.broken") : [
			Bn(e.kind),
			e.runs ? D(`ptype.${e.runs}`) : null,
			e.category
		].filter(Boolean).join(" · ")));
		return t.addEventListener("contextmenu", (t) => {
			t.preventDefault(), this.#a = e.id, this.render(), b(t.clientX, t.clientY, this.#c(e));
		}), t;
	}
	#c(e) {
		return [
			{
				label: D("tpl.use"),
				icon: "plus",
				disabled: e.broken || !this.#u(e),
				action: () => this.#d(e)
			},
			"-",
			{
				label: D("explorer.rename"),
				icon: "pencil",
				disabled: e.broken,
				action: () => this.#f(e)
			},
			{
				label: D("tpl.editDescription"),
				icon: "note",
				disabled: e.broken,
				action: () => this.#p(e)
			},
			{
				label: D("tpl.moveTo"),
				icon: "folder",
				action: () => this.#m(e)
			},
			{
				label: D("tpl.showFile"),
				icon: "folderOpen",
				action: () => le("files", { folder: d.get(e.id)?.parent })
			},
			"-",
			{
				label: D("explorer.remove"),
				icon: "trash",
				danger: !0,
				shortcut: "Canc",
				action: () => this.#h(e)
			}
		];
	}
	#l(e) {
		if (!e) {
			this.#r.replaceChildren(f("p", { class: "ls-empty" }, D("tpl.pick")));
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
			f("div", { class: "ls-tm-kv" }, ...i(D("tpl.kindLabel"), e.broken ? D("tpl.broken") : Bn(e.kind)), ...e.runs ? i(D("ptype.label"), D(`ptype.${e.runs}`)) : [], ...i(D("tpl.category"), e.category ?? D("tpl.noCategory")), ...r ? i(D("tpl.uses"), r) : [], ...e.saved ? i(D("tpl.savedAt"), E.date(e.saved, {
				dateStyle: "short",
				timeStyle: "short"
			})) : [], ...i(D("tpl.file"), d.tildePath?.(e.id) ?? d.path(e.id))),
			f("div", { class: "ls-tm-acts" }, o({
				label: D("tpl.use"),
				icon: p("plus"),
				primary: !0,
				disabled: e.broken || !this.#u(e),
				onClick: () => this.#d(e)
			}), o({
				label: D("explorer.rename"),
				icon: p("pencil"),
				disabled: e.broken,
				onClick: () => this.#f(e)
			}), o({
				label: D("tpl.editDescription"),
				icon: p("note"),
				disabled: e.broken,
				onClick: () => this.#p(e)
			}), o({
				label: D("tpl.moveTo"),
				icon: p("folder"),
				onClick: () => this.#m(e)
			}), o({
				label: D("explorer.remove"),
				icon: p("trash"),
				danger: !0,
				onClick: () => this.#h(e)
			})),
			!this.#u(e) && !e.broken ? f("p", { class: "ls-hint" }, It.includes(e.kind) ? D(`tpl.useHint.${e.kind}`) : Rt(e.kind)?.useHint ?? "") : null
		].filter(Boolean));
	}
	#u(e) {
		let t = this.#e.current?.kind;
		if (e.kind === "project") return !0;
		if (!It.includes(e.kind)) try {
			return !!Rt(e.kind)?.canUse?.(this.#e);
		} catch {
			return !1;
		}
		return e.kind === "fragment" || e.kind === "schema" ? t === "schema" : t === "window" && this.#e.current?.view?.mode === "design";
	}
	async #d(e) {
		if (!e || e.broken) return;
		let t = this.#e;
		if (e.kind === "project") {
			await t.newProject(e.id);
			return;
		}
		if (!It.includes(e.kind)) {
			let n = Rt(e.kind);
			n?.use && this.#u(e) && await n.use(t, e);
			return;
		}
		let n = t.current?.view;
		this.#u(e) && n?.insertTemplate && await n.insertTemplate(e);
	}
	async #f(e) {
		let t = await v(this.win, {
			icon: "pencil",
			title: D("explorer.rename"),
			fields: [{
				name: "name",
				label: D("tpl.name"),
				value: e.name,
				required: !0,
				maxLength: 80
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("explorer.rename"),
				primary: !0
			}],
			validate: (t) => {
				let n = F.find(String(t.name).trim(), e.category);
				return n && n.id !== e.id ? D("tpl.nameTaken") : !0;
			}
		});
		t?.button === "ok" && await this.#_(() => F.update(e.id, { name: String(t.values.name) }));
	}
	async #p(e) {
		let t = await v(this.win, {
			icon: "note",
			title: D("tpl.editDescription"),
			fields: [{
				name: "description",
				type: "textarea",
				label: D("tpl.description"),
				value: e.description ?? "",
				maxLength: 500,
				rows: 4
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("common.save"),
				primary: !0
			}]
		});
		t?.button === "ok" && await this.#_(() => F.update(e.id, { description: String(t.values.description ?? "") }));
	}
	async #m(e) {
		let t = await v(this.win, {
			icon: "folder",
			title: D("tpl.moveTo"),
			fields: [{
				name: "category",
				label: D("tpl.category"),
				value: e.category ?? "",
				maxLength: 60,
				placeholder: D("tpl.noCategory"),
				suggestions: F.categories(),
				pattern: /^[^/\\:*?"<>|]*$/,
				invalid: D("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("common.ok"),
				primary: !0
			}]
		});
		t?.button === "ok" && await this.#_(() => F.move(e.id, String(t.values.category ?? "").trim() || null));
	}
	async #h(e) {
		e && await v(this.win, {
			icon: "warning",
			title: D("tpl.removeQ", { name: e.name }),
			text: D("tpl.removeText"),
			buttons: ["cancel", {
				value: "ok",
				label: D("explorer.remove"),
				danger: !0
			}]
		}) === "ok" && await this.#_(() => F.remove(e.id));
	}
	async #g() {
		let e = await de(this.#e.openWindow, {
			title: D("tpl.import"),
			exts: ["lstpl"]
		});
		e && await this.#_(async () => {
			this.#a = await F.import(e.id ?? e);
		});
	}
	async #_(e) {
		try {
			await e();
		} catch (e) {
			await v(this.win, {
				icon: "error",
				title: D("explorer.failed"),
				text: e.message
			});
		}
		this.render();
	}
}, Yn = Object.freeze([
	"number",
	"text",
	"bool",
	"list",
	"object",
	"any",
	"pulse"
]), Xn = /* @__PURE__ */ new Set([
	"number",
	"text",
	"bool",
	"list",
	"object",
	"any"
]), I = Object.freeze({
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
}), Zn = Object.freeze(/* @__PURE__ */ "input.output.param.state.let.fn.on.every.after.as.cancel.if.else.for.in.while.break.continue.return.log.fail.and.or.not.true.false.nothing.pulse.out".split(".")), Qn = new Set(Zn), $n = /* @__PURE__ */ new Set([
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
]), er = /^[A-Za-z_][A-Za-z0-9_]{0,39}$/, tr = {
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
}, nr = {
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
function L(e, t, n = {}) {
	return (tr[t] ?? [t, t])[e === "it" ? 0 : 1].replace(/\{(\w+)\}/g, (e, t) => n[t] === void 0 ? `{${t}}` : String(n[t]));
}
var rr = (e, t) => `${e === "it" ? "riga" : "line"} ${t}: `, R = (e, t) => nr[e === "it" ? "it" : "en"][t] ?? t, ir = class extends Error {
	constructor(e, { line: t = 0, col: n = 0, text: r = e, code: i = "error", fail: a = !1 } = {}) {
		super(e), this.name = "ScriptError", this.line = t, this.col = n, this.text = r, this.code = i, this.fail = a;
	}
}, ar = class {
	constructor(e, t, n) {
		this.line = e?.line ?? 0, this.col = e?.col ?? 0, this.key = t, this.vars = n;
	}
};
function or(e, t, n, r, i) {
	let a = L(e, r, i);
	return {
		line: t,
		col: n,
		message: rr(e, t) + a,
		text: a,
		code: r
	};
}
var sr = /* @__PURE__ */ new Set([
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
]), cr = /* @__PURE__ */ new Set([..."+-*/%^<>=!?:.,()[]{};"]), lr = (e) => e >= "0" && e <= "9", ur = (e) => e >= "0" && e <= "9" || e >= "a" && e <= "f" || e >= "A" && e <= "F", dr = (e) => e >= "a" && e <= "z" || e >= "A" && e <= "Z" || e === "_", fr = (e) => dr(e) || lr(e), pr = {
	n: "\n",
	t: "	",
	r: "\r",
	"\"": "\"",
	"\\": "\\",
	"{": "{",
	"}": "}",
	0: "\0"
};
function mr(e, { from: t = 0, to: n = e.length, line: r = 1, col: i = 1, comments: a = !1 } = {}) {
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
		if (lr(t)) {
			let r;
			if (t === "0" && (e[l + 1] === "x" || e[l + 1] === "X") && ur(e[l + 2] ?? "")) {
				for (l += 2; l < n && ur(e[l]);) l++;
				r = parseInt(e.slice(i + 2, l), 16);
			} else {
				for (; l < n && lr(e[l]);) l++;
				if (e[l] === "." && lr(e[l + 1] ?? "")) for (l++; l < n && lr(e[l]);) l++;
				if ((e[l] === "e" || e[l] === "E") && (lr(e[l + 1] ?? "") || (e[l + 1] === "+" || e[l + 1] === "-") && lr(e[l + 2] ?? ""))) for (l += 2; l < n && lr(e[l]);) l++;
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
					if (t in pr) {
						a += pr[t], l += 2;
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
		if (dr(t)) {
			for (; l < n && fr(e[l]);) l++;
			let t = e.slice(i, l);
			if ((t === "in" || t === "out") && e[l] === "." && l + 1 < n && dr(e[l + 1])) {
				l++;
				let r = l;
				for (; l < n && fr(e[l]);) l++;
				d("port", e.slice(r, l), i, { dir: t });
				continue;
			}
			d(Qn.has(t) ? "kw" : "name", t, i);
			continue;
		}
		let o = e.slice(l, l + 2);
		sr.has(o) ? (l += 2, d("op", o, i)) : cr.has(t) ? (l++, d("op", t, i)) : (f(i, "badChar", { c: t }), l++);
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
function hr(e, t) {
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
			let r = hr(e, t);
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
			let a = hr(e, t + 2);
			if (!a) return null;
			if (Mr(n, i, a.v), t = a.j, e[t].t === "op" && e[t].v === ",") t++;
			else return e[t].t === "op" && e[t].v === "}" ? {
				v: n,
				j: t + 1
			} : null;
		}
	}
	return null;
}
var gr = {
	number: 0,
	text: "",
	bool: !1,
	list: [],
	object: {},
	any: null
};
function _r(e, t) {
	return t === "any" || e === null || jr(e) === t;
}
function vr(e, t) {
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
		let l = (e, n, r) => a.push(or(t, e.line, e.col, n, r)), u = c.v === "input" ? "inputs" : c.v === "output" ? "outputs" : "params", d = n[e + 1], f = e + 2, p = () => {
			for (; n[f] && n[f].t !== "nl" && n[f].t !== "eof" && (n[f].t !== "op" || n[f].v !== ";");) f++;
			e = f - 1;
		};
		if (d.t !== "name") {
			d.t === "kw" ? l(d, "keywordName", { name: d.v }) : l(d, "expected", {
				what: L(t, "aName"),
				tok: xr(t, d)
			}), p();
			continue;
		}
		if (!er.test(d.v)) {
			l(d, "badName", { name: d.v }), p();
			continue;
		}
		let m = null, h = n[f];
		if (h.t === "name" || h.t === "kw" && h.v === "pulse") {
			if (m = h.v, f++, !Yn.includes(m)) {
				l(h, "badType", { type: m }), p();
				continue;
			}
			if (u === "params" && !Xn.has(m)) {
				l(h, "paramPulse"), p();
				continue;
			}
		}
		let g, _ = !1;
		if (u === "params" && n[f].t === "op" && n[f].v === "=") {
			let e = hr(n, f + 1);
			if (!e) {
				l(n[f + 1], "literalOnly"), p();
				continue;
			}
			g = e.v, _ = !0, f = e.j;
		}
		let v = n[f];
		if (v.t !== "nl" && v.t !== "eof" && (v.t !== "op" || v.v !== ";")) {
			l(v, "unexpected", { tok: xr(t, v) }), p();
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
		if (i[u].length >= I.ports) {
			l(d, "tooMany", {
				what: L(t, u === "inputs" ? "ports" : u === "outputs" ? "outs" : "params"),
				max: I.ports
			});
			continue;
		}
		o[u].add(d.v);
		let y = r.get(c.line) ?? "";
		if (u === "params") {
			if (m ??= _ ? g === null ? "any" : jr(g) : "any", Xn.has(m) || (m = "any"), _ || (g = Fr(gr[m])), !_r(g, m)) {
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
function yr(e, t) {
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
		let l = (e, n, i) => r.push(or(t, o, e, n, i)), u = c[1];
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
				what: L(t, "aName"),
				tok: `«${f.trim() || "…"}»`
			});
			return;
		}
		let [, g, _, v] = h;
		if (g.length > I.name) {
			l(1, "badName", { name: g });
			return;
		}
		if ($n.has(g)) {
			l(1, "luaKeyword", { name: g });
			return;
		}
		let y = _ ?? null;
		if (y && !Yn.includes(y)) l(1, "badType", { type: y });
		else if (d === "params" && y === "pulse") l(1, "paramPulse");
		else if (d !== "params" && v !== void 0) l(1, "unexpected", { tok: "«=»" });
		else if (d === "outputs" && g === "error") l(1, "errorPort");
		else if (i[d].has(g)) l(1, "dup", { name: g });
		else if (n[d].length >= I.ports) l(1, "tooMany", {
			what: L(t, d === "inputs" ? "ports" : d === "outputs" ? "outs" : "params"),
			max: I.ports
		});
		else if (i[d].add(g), d === "params") {
			let e, t = !1;
			if (v !== void 0) {
				let n = v.trim();
				if (n === "nil" || n === "nothing") e = null;
				else try {
					e = Fr(JSON.parse(n));
				} catch {
					l(1, "literalOnly"), i[d].delete(g);
					return;
				}
				t = !0;
			}
			if (y ??= t ? e === null ? "any" : jr(e) : "any", t || (e = Fr(gr[y])), !_r(e, y)) {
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
function br(e, { lang: t = "ls", messages: n = "it" } = {}) {
	let r = String(e ?? "");
	if (t === "lua") {
		let { header: e, errors: t } = yr(r, n);
		return {
			...e,
			errors: t
		};
	}
	let { header: i, errors: a } = vr(mr(r), n);
	return {
		...i,
		errors: a
	};
}
function xr(e, t) {
	return t ? t.t === "nl" ? L(e, "endOfLine") : t.t === "eof" ? L(e, "endOfScript") : t.t === "str" ? "«\"…\"»" : t.t === "port" ? `«${t.dir}.${t.v}»` : `«${t.v}»` : "";
}
var z = (e, t, n) => ({
	k: e,
	line: t.line,
	col: t.col,
	...n
}), Sr = /* @__PURE__ */ new Set([
	"==",
	"!=",
	"<",
	"<=",
	">",
	">="
]), Cr = /* @__PURE__ */ new Set([
	"=",
	"+=",
	"-=",
	"*=",
	"/="
]), wr = class e {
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
		throw new ar(e, t, n);
	}
	expect(e, t, n) {
		if (this.is(e, t)) return this.next();
		let r = this.peek();
		return this.fail(r, "expected", {
			what: n ?? `«${t}»`,
			tok: xr(this.lang, r)
		});
	}
	expectName() {
		let e = this.peek();
		return e.t === "name" ? this.next() : (e.t === "kw" && this.fail(e, "keywordName", { name: e.v }), this.fail(e, "expected", {
			what: L(this.lang, "aName"),
			tok: xr(this.lang, e)
		}));
	}
	record(e) {
		this.errors.push(or(this.lang, e.line, e.col, e.key, e.vars));
	}
	atEnd() {
		let e = this.peek();
		return e.t === "nl" || e.t === "eof" || e.t === "op" && (e.v === "}" || e.v === ";");
	}
	endStmt() {
		let e = this.peek();
		this.toks[this.pos - 1]?.t === "op" && this.toks[this.pos - 1].v === "}" && this.pos > 0 ? e.t === "op" && e.v === ";" && this.next() : e.t === "nl" || e.t === "op" && e.v === ";" ? this.next() : e.t === "eof" || e.t === "op" && e.v === "}" || this.fail(e, "unexpected", { tok: xr(this.lang, e) });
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
				if (!(e instanceof ar)) throw e;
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
				tok: xr(this.lang, this.peek())
			}));
			try {
				r.push(this.stmt());
			} catch (e) {
				if (!(e instanceof ar) || (this.record(e), this.syncStmt(), this.errors.length >= 50)) throw e;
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
		return this.endStmt(), z("timer", e, {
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
				return this.endStmt(), z("let", e, {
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
				return this.endStmt(), z("if", e, {
					branches: t,
					other: n
				});
			}
			case "for": {
				this.next();
				let t = this.expectName().v, n = this.eat("op", ",") ? this.expectName().v : null;
				this.expect("kw", "in", "«in»");
				let r = this.expr(), i = this.block();
				return this.endStmt(), z("for", e, {
					a: t,
					b: n,
					iter: r,
					body: i
				});
			}
			case "while": {
				this.next();
				let t = this.expr(), n = this.block();
				return this.endStmt(), z("while", e, {
					cond: t,
					body: n
				});
			}
			case "break":
			case "continue": return this.next(), this.endStmt(), z(e.v, e, {});
			case "return": {
				this.next();
				let t = this.atEnd() ? null : this.expr();
				return this.endStmt(), z("return", e, { value: t });
			}
			case "every":
			case "after": return this.timer();
			case "cancel": {
				this.next();
				let t = this.expectName();
				return this.endStmt(), z("cancel", e, { name: t.v });
			}
			case "log":
			case "fail": {
				this.next();
				let t = this.expr();
				return this.endStmt(), z(e.v, e, { e: t });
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
			let t = this.isKw("pulse") ? z("pulse", this.next(), {}) : this.expr();
			return this.endStmt(), z("out", e, {
				name: e.v,
				value: t
			});
		}
		let t = this.expr(), n = this.peek();
		if (n.t === "op" && Cr.has(n.v)) {
			t.k === "in" && this.fail(t, "readOnlyIn", { name: t.name }), [
				"name",
				"idx",
				"fld"
			].includes(t.k) || this.fail(n, "badTarget"), this.next();
			let e = this.expr();
			return this.endStmt(), z("set", t, {
				target: t,
				op: n.v,
				value: e
			});
		}
		return t.k !== "call" && this.fail(e, "noEffect"), this.endStmt(), z("expr", t, { e: t });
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
			return this.expect("op", ":", "«:»"), z("cond", t, {
				c: e,
				a: n,
				b: this.nest(() => this.ternary())
			});
		}
		return e;
	}
	or() {
		let e = this.and();
		for (; this.isKw("or") || this.isOp("||");) e = z("or", this.next(), {
			a: e,
			b: this.and()
		});
		return e;
	}
	and() {
		let e = this.cmp();
		for (; this.isKw("and") || this.isOp("&&");) e = z("and", this.next(), {
			a: e,
			b: this.cmp()
		});
		return e;
	}
	cmp() {
		let e = this.range();
		for (; this.peek().t === "op" && Sr.has(this.peek().v);) {
			let t = this.next();
			e = z("bin", t, {
				op: t.v,
				a: e,
				b: this.range()
			});
		}
		return e;
	}
	range() {
		let e = this.add();
		return this.isOp("..") ? z("range", this.next(), {
			a: e,
			b: this.add()
		}) : e;
	}
	add() {
		let e = this.mul();
		for (; this.isOp("+") || this.isOp("-");) {
			let t = this.next();
			e = z("bin", t, {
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
			e = z("bin", t, {
				op: t.v,
				a: e,
				b: this.unary()
			});
		}
		return e;
	}
	unary() {
		return this.isOp("-") ? z("neg", this.next(), { a: this.nest(() => this.unary()) }) : this.isOp("!") || this.isKw("not") ? z("not", this.next(), { a: this.nest(() => this.unary()) }) : this.pow();
	}
	pow() {
		let e = this.postfix();
		return this.isOp("**") || this.isOp("^") ? z("bin", this.next(), {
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
			this.expect("op", "]", "«]»"), this.paren--, e = z("idx", t, {
				o: e,
				i: n
			});
		} else if (this.isOp(".")) {
			let t = this.next(), n = this.next();
			n.t !== "name" && n.t !== "kw" && this.fail(n, "expected", {
				what: L(this.lang, "aName"),
				tok: xr(this.lang, n)
			}), e = z("fld", t, {
				o: e,
				name: n.v
			});
		} else return e;
	}
	primary() {
		let e = this.peek();
		switch (e.t) {
			case "num": return this.next(), z("num", e, { v: e.v });
			case "str": return this.next(), e.parts ? z("interp", e, { parts: e.parts.map((e) => typeof e == "string" ? e : this.sub(e)) }) : z("str", e, { v: e.v });
			case "port": return e.dir === "out" && this.fail(e, "outRead", { name: e.v }), this.next(), z("in", e, { name: e.v });
			case "kw":
				if (e.v === "true" || e.v === "false") return this.next(), z("bool", e, { v: e.v === "true" });
				if (e.v === "nothing") return this.next(), z("nothing", e, {});
				if (e.v === "pulse") return this.next(), z("pulse", e, {});
				break;
			case "name":
				if (this.next(), this.toks[this.pos].t === "op" && this.toks[this.pos].v === "(") {
					this.next(), this.paren++;
					let t = [];
					if (!this.isOp(")")) for (; t.push(this.expr()), this.eat("op", ","););
					return this.expect("op", ")", "«)»"), this.paren--, z("call", e, {
						name: e.v,
						args: t
					});
				}
				return z("name", e, { name: e.v });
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
					return this.expect("op", "]", "«]»"), this.paren--, z("list", e, { items: t });
				}
				if (e.v === "{") {
					this.next(), this.paren++;
					let t = [];
					for (; !this.isOp("}");) {
						let e = this.next(), n;
						if (e.t === "name" || e.t === "kw" || e.t === "str" && !e.parts ? n = e.v : e.t === "num" ? n = String(e.v) : this.fail(e, "expected", {
							what: L(this.lang, "aName"),
							tok: xr(this.lang, e)
						}), this.expect("op", ":", "«:»"), t.push([n, this.expr()]), !this.eat("op", ",")) break;
					}
					return this.expect("op", "}", "«}»"), this.paren--, z("obj", e, { entries: t });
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
			what: L(this.lang, "aValue"),
			tok: xr(this.lang, e)
		});
	}
	sub(t) {
		let n = mr(this.src, {
			from: t.from,
			to: t.to,
			line: t.line,
			col: t.col
		});
		for (let e of n.errors) this.errors.push(or(this.lang, e.line, e.col, e.key, e.vars));
		let r = new e(n, this.src, this.lang);
		r.paren = 1, r.depth = this.depth;
		let i = r.expr();
		return r.is("eof") || r.fail(r.peek(), "unexpected", { tok: xr(this.lang, r.peek()) }), this.errors.push(...r.errors), i;
	}
}, Tr = /* @__PURE__ */ new Map();
function B(e, t, n, r, i, a, o) {
	Tr.set(e, {
		name: e,
		args: t,
		min: n,
		max: r,
		it: i,
		en: a,
		fn: o
	});
}
var V = (e, t, n, r, i) => ((i === "number" ? typeof r == "number" : i === "text" ? typeof r == "string" : i === "list" ? Array.isArray(r) : i !== "object" || Ar(r)) || e.fail(t, "need", {
	name: n,
	what: R(e.lang, i),
	type: R(e.lang, jr(r))
}), r), Er = (e, t, n, r) => (V(e, t, n, r, "number"), Number.isInteger(r) || e.fail(t, "needInt", { name: n }), r), Dr = (e, t, n, r) => B(e, "x", 1, 1, t, n, ([t], n, i) => r(V(n, i, e, t, "number"))), Or = (e, t, n, r) => {
	let i = r.length === 1 && Array.isArray(r[0]) ? r[0] : r;
	for (let r of i) V(e, t, n, r, "number");
	return i;
};
Dr("abs", "Valore assoluto", "Absolute value", Math.abs), Dr("floor", "Arrotonda per difetto", "Rounds down", Math.floor), Dr("ceil", "Arrotonda per eccesso", "Rounds up", Math.ceil), Dr("sqrt", "Radice quadrata", "Square root", Math.sqrt), Dr("exp", "e elevato a x", "e to the power of x", Math.exp), Dr("ln", "Logaritmo naturale", "Natural logarithm", Math.log), Dr("log10", "Logaritmo in base 10", "Base-10 logarithm", Math.log10), Dr("sin", "Seno (radianti)", "Sine (radians)", Math.sin), Dr("cos", "Coseno (radianti)", "Cosine (radians)", Math.cos), Dr("tan", "Tangente (radianti)", "Tangent (radians)", Math.tan), B("min", "a, b, … | list", 1, Infinity, "Il più piccolo", "The smallest", (e, t, n) => {
	let r = Or(t, n, "min", e);
	return r.length ? Math.min(...r) : null;
}), B("max", "a, b, … | list", 1, Infinity, "Il più grande", "The largest", (e, t, n) => {
	let r = Or(t, n, "max", e);
	return r.length ? Math.max(...r) : null;
}), B("round", "x, digits?", 1, 2, "Arrotonda (con digits cifre decimali)", "Rounds (to digits decimals)", ([e, t], n, r) => {
	if (V(n, r, "round", e, "number"), t == null) return Math.round(e);
	let i = 10 ** Math.max(0, Math.min(15, Er(n, r, "round", t)));
	return Math.round(e * i) / i;
}), B("pow", "x, y", 2, 2, "x elevato a y", "x to the power of y", ([e, t], n, r) => V(n, r, "pow", e, "number") ** V(n, r, "pow", t, "number")), B("atan2", "y, x", 2, 2, "Angolo di (x, y) in radianti", "Angle of (x, y) in radians", ([e, t], n, r) => Math.atan2(V(n, r, "atan2", e, "number"), V(n, r, "atan2", t, "number"))), B("clamp", "x, low, high", 3, 3, "x tenuto tra low e high", "x kept between low and high", ([e, t, n], r, i) => Math.min(V(r, i, "clamp", n, "number"), Math.max(V(r, i, "clamp", t, "number"), V(r, i, "clamp", e, "number")))), B("fixed", "x, digits", 2, 2, "Il numero come testo con digits decimali", "The number as text with digits decimals", ([e, t], n, r) => V(n, r, "fixed", e, "number").toFixed(Math.max(0, Math.min(20, Er(n, r, "fixed", t))))), B("pi", "", 0, 0, "Pi greco", "Pi", () => Math.PI), B("len", "x", 1, 1, "Lunghezza di un testo, una lista o un oggetto", "Length of a text, a list or an object", ([e], t, n) => typeof e == "string" || Array.isArray(e) ? e.length : Ar(e) ? Object.keys(e).length : e === null ? 0 : t.fail(n, "need", {
	name: "len",
	what: `${R(t.lang, "text")}, ${R(t.lang, "list")}, ${R(t.lang, "object")}`,
	type: R(t.lang, jr(e))
})), B("upper", "text", 1, 1, "In maiuscolo", "In upper case", ([e], t, n) => V(t, n, "upper", e, "text").toUpperCase()), B("lower", "text", 1, 1, "In minuscolo", "In lower case", ([e], t, n) => V(t, n, "lower", e, "text").toLowerCase()), B("trim", "text", 1, 1, "Senza spazi all'inizio e alla fine", "Without spaces at both ends", ([e], t, n) => V(t, n, "trim", e, "text").trim()), B("split", "text, separator?", 1, 2, "Divide il testo in una lista", "Splits the text into a list", ([e, t], n, r) => {
	V(n, r, "split", e, "text");
	let i = t == null || t === "" ? Array.from(e) : e.split(V(n, r, "split", t, "text"));
	return n.list(i, r);
}), B("join", "list, separator?", 1, 2, "Unisce una lista in un testo", "Joins a list into a text", ([e, t], n, r) => n.text(V(n, r, "join", e, "list").map((e) => Pr(e)).join(t == null ? "" : V(n, r, "join", t, "text")), r)), B("contains", "text|list, x", 2, 2, "Se il testo o la lista contiene x", "Whether the text or the list contains x", ([e, t], n, r) => typeof e == "string" ? e.includes(Pr(t)) : Array.isArray(e) ? e.some((e) => Ir(e, t)) : n.fail(r, "need", {
	name: "contains",
	what: `${R(n.lang, "text")}, ${R(n.lang, "list")}`,
	type: R(n.lang, jr(e))
})), B("startsWith", "text, start", 2, 2, "Se il testo comincia così", "Whether the text starts so", ([e, t], n, r) => V(n, r, "startsWith", e, "text").startsWith(Pr(t))), B("endsWith", "text, end", 2, 2, "Se il testo finisce così", "Whether the text ends so", ([e, t], n, r) => V(n, r, "endsWith", e, "text").endsWith(Pr(t))), B("replace", "text, what, with", 3, 3, "Sostituisce ogni what con with", "Replaces every what with with", ([e, t, n], r, i) => {
	V(r, i, "replace", e, "text");
	let a = Pr(t);
	return a === "" ? e : r.text(e.split(a).join(Pr(n)), i);
}), B("indexOf", "text|list, x", 2, 2, "Dove si trova x (-1 se non c'è)", "Where x is (-1 if absent)", ([e, t], n, r) => typeof e == "string" ? e.indexOf(Pr(t)) : Array.isArray(e) ? e.findIndex((e) => Ir(e, t)) : n.fail(r, "need", {
	name: "indexOf",
	what: `${R(n.lang, "text")}, ${R(n.lang, "list")}`,
	type: R(n.lang, jr(e))
})), B("slice", "text|list, start, end?", 2, 3, "Una parte del testo o della lista (indici negativi dalla fine)", "Part of the text or list (negative indexes from the end)", ([e, t, n], r, i) => (Er(r, i, "slice", t), n != null && Er(r, i, "slice", n), typeof e == "string" || Array.isArray(e) ? e.slice(t, n ?? void 0) : r.fail(i, "need", {
	name: "slice",
	what: `${R(r.lang, "text")}, ${R(r.lang, "list")}`,
	type: R(r.lang, jr(e))
}))), B("substr", "text, start, length?", 2, 3, "length caratteri da start", "length characters from start", ([e, t, n], r, i) => {
	V(r, i, "substr", e, "text"), Er(r, i, "substr", t);
	let a = t < 0 ? Math.max(0, e.length + t) : t;
	return n == null ? e.slice(a) : e.slice(a, a + Math.max(0, Er(r, i, "substr", n)));
}), B("pad", "text, width, char?", 2, 3, "Allunga il testo fino a width (a sinistra; width negativo: a destra)", "Pads the text to width (left; negative width: right)", ([e, t, n], r, i) => {
	let a = Pr(e);
	Er(r, i, "pad", t), Math.abs(t) > I.text && r.fail(i, "textLimit", { max: I.text });
	let o = n == null || n === "" ? " " : Pr(n);
	return r.text(t >= 0 ? a.padStart(t, o) : a.padEnd(-t, o), i);
}), B("match", "text, regex", 2, 2, "Cerca l'espressione regolare: [tutto, gruppo1, …] o nothing", "Looks for the regular expression: [whole, group1, …] or nothing", ([e, t], n, r) => {
	V(n, r, "match", e, "text");
	let i = n.regex(V(n, r, "match", t, "text"), r);
	e.length > I.regexText && n.fail(r, "textLimit", { max: I.regexText }), i.lastIndex = 0;
	let a = i.exec(e);
	return a ? a.map((e) => e === void 0 ? null : e) : null;
}), B("push", "list, x, …", 2, Infinity, "Aggiunge in fondo alla lista (la cambia) e la dà", "Appends to the list (changes it) and gives it back", ([e, ...t], n, r) => {
	V(n, r, "push", e, "list");
	for (let i of t) n.noCycle(e, i, r);
	return e.length + t.length > I.list && n.fail(r, "listLimit", { max: I.list }), e.push(...t), n.note(8 * t.length, r), e;
}), B("pop", "list", 1, 1, "Toglie e dà l'ultimo elemento", "Removes and gives the last item", ([e], t, n) => (V(t, n, "pop", e, "list"), e.length ? e.pop() : null)), B("insert", "list, index, x", 3, 3, "Inserisce x alla posizione index (la cambia)", "Inserts x at index (changes it)", ([e, t, n], r, i) => {
	V(r, i, "insert", e, "list"), Er(r, i, "insert", t);
	let a = t < 0 ? e.length + t : t;
	return (a < 0 || a > e.length) && r.fail(i, "outOfRange", {
		i: t,
		len: e.length
	}), r.noCycle(e, n, i), e.length + 1 > I.list && r.fail(i, "listLimit", { max: I.list }), e.splice(a, 0, n), e;
}), B("remove", "list, index", 2, 2, "Toglie e dà l'elemento in index", "Removes and gives the item at index", ([e, t], n, r) => {
	V(n, r, "remove", e, "list"), Er(n, r, "remove", t);
	let i = t < 0 ? e.length + t : t;
	return i >= 0 && i < e.length ? e.splice(i, 1)[0] : null;
}), B("sort", "list", 1, 1, "Una copia ordinata (numeri o testi)", "A sorted copy (numbers or texts)", ([e], t, n) => {
	V(t, n, "sort", e, "list");
	let r = new Set(e.map((e) => typeof e));
	return (r.size > 1 || r.size === 1 && !r.has("number") && !r.has("string")) && t.fail(n, "cmp", {
		a: R(t.lang, jr(e[0])),
		b: R(t.lang, jr(e.find((t) => typeof t != typeof e[0]) ?? e[0])),
		op: "<"
	}), [...e].sort((e, t) => e < t ? -1 : +(e > t));
}), B("reverse", "list|text", 1, 1, "Una copia al contrario", "A reversed copy", ([e], t, n) => typeof e == "string" ? Array.from(e).reverse().join("") : [...V(t, n, "reverse", e, "list")].reverse()), B("sum", "list", 1, 1, "Somma dei numeri della lista", "Sum of the list's numbers", ([e], t, n) => Or(t, n, "sum", [V(t, n, "sum", e, "list")]).reduce((e, t) => e + t, 0)), B("avg", "list", 1, 1, "Media dei numeri della lista (nothing se vuota)", "Mean of the list's numbers (nothing if empty)", ([e], t, n) => {
	let r = Or(t, n, "avg", [V(t, n, "avg", e, "list")]);
	return r.length ? r.reduce((e, t) => e + t, 0) / r.length : null;
}), B("keys", "object", 1, 1, "I nomi dei campi", "The names of the fields", ([e], t, n) => t.list(Object.keys(V(t, n, "keys", e, "object")), n)), B("values", "object", 1, 1, "I valori dei campi", "The values of the fields", ([e], t, n) => t.list(Object.keys(V(t, n, "values", e, "object")).map((t) => e[t]), n)), B("has", "object|list, x", 2, 2, "Se l'oggetto ha il campo x, o la lista l'elemento x", "Whether the object has field x, or the list item x", ([e, t], n, r) => Ar(e) ? Object.prototype.hasOwnProperty.call(e, Pr(t)) : Array.isArray(e) ? e.some((e) => Ir(e, t)) : n.fail(r, "need", {
	name: "has",
	what: `${R(n.lang, "object")}, ${R(n.lang, "list")}`,
	type: R(n.lang, jr(e))
})), B("range", "from, to, step?", 2, 3, "I numeri da from a to compresi", "The numbers from from to to, both included", ([e, t, n], r, i) => {
	V(r, i, "range", e, "number"), V(r, i, "range", t, "number");
	let a = n == null ? t >= e ? 1 : -1 : V(r, i, "range", n, "number");
	a !== 0 && Number.isFinite(a) || r.fail(i, "stepZero");
	let o = Math.floor((t - e) / a) + 1;
	o > I.list && r.fail(i, "listLimit", { max: I.list });
	let s = [];
	for (let t = 0; t < o; t++) s.push(e + t * a);
	return r.list(s, i);
}), B("map", "list, function", 2, 2, "La lista con la funzione applicata a ogni elemento", "The list with the function applied to each item", ([e, t], n, r) => n.list(V(n, r, "map", e, "list").map((e) => n.callRef(t, e, r)), r)), B("filter", "list, function", 2, 2, "Gli elementi per cui la funzione dà vero", "The items for which the function gives true", ([e, t], n, r) => V(n, r, "filter", e, "list").filter((e) => Nr(n.callRef(t, e, r)))), B("number", "x", 1, 1, "Il numero scritto nel testo (nothing se non lo è)", "The number written in the text (nothing if not one)", ([e]) => {
	if (typeof e == "number") return e;
	if (typeof e == "boolean") return +!!e;
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e.trim());
		return Number.isNaN(t) ? null : t;
	}
	return null;
}), B("text", "x", 1, 1, "Il valore come testo", "The value as text", ([e], t, n) => t.text(Pr(e), n)), B("bool", "x", 1, 1, "Vero o falso (0, \"\", nothing e false sono falsi)", "True or false (0, \"\", nothing and false are false)", ([e]) => Nr(e)), B("type", "x", 1, 1, "Il tipo: number, text, bool, list, object o nothing", "The type: number, text, bool, list, object or nothing", ([e]) => jr(e)), B("json", "x", 1, 1, "Il valore in JSON", "The value as JSON", ([e], t, n) => t.text(JSON.stringify(e) ?? "null", n)), B("parseJson", "text", 1, 1, "Il valore scritto in JSON (nothing se non è valido)", "The value written as JSON (nothing if invalid)", ([e], t, n) => {
	V(t, n, "parseJson", e, "text");
	try {
		return Fr(JSON.parse(e));
	} catch {
		return null;
	}
}), B("hex", "bytes|number|text", 1, 1, "In esadecimale: una lista di byte, un numero o un testo (UTF-8)", "As hex: a list of bytes, a number or a text (UTF-8)", ([e], t, n) => {
	if (typeof e == "number") return Math.trunc(e).toString(16);
	let r = typeof e == "string" ? Array.from(new TextEncoder().encode(e)) : V(t, n, "hex", e, "list");
	return t.text(r.map((e) => ((!Number.isInteger(e) || e < 0 || e > 255) && t.fail(n, "needInt", { name: "hex" }), e.toString(16).padStart(2, "0"))).join(""), n);
}), B("bytes", "text, from?", 1, 2, "I byte del testo (UTF-8), o di un testo esadecimale con from = \"hex\"", "The bytes of the text (UTF-8), or of a hex text with from = \"hex\"", ([e, t], n, r) => {
	if (V(n, r, "bytes", e, "text"), t === "hex") {
		let t = e.replace(/[\s:]/g, "");
		(t.length % 2 || /[^0-9a-fA-F]/.test(t)) && n.fail(r, "badHex");
		let i = [];
		for (let e = 0; e < t.length; e += 2) i.push(parseInt(t.slice(e, e + 2), 16));
		return n.list(i, r);
	}
	return n.list(Array.from(new TextEncoder().encode(e)), r);
}), B("fromBytes", "bytes", 1, 1, "Il testo (UTF-8) di una lista di byte", "The text (UTF-8) of a list of bytes", ([e], t, n) => {
	V(t, n, "fromBytes", e, "list");
	for (let r of e) (!Number.isInteger(r) || r < 0 || r > 255) && t.fail(n, "needInt", { name: "fromBytes" });
	return t.text(new TextDecoder().decode(new Uint8Array(e)), n);
}), B("now", "", 0, 0, "Adesso, in millisecondi (nei test il tempo del test)", "Now, in milliseconds (in tests the test's time)", (e, t) => t.host.now()), B("random", "from?, to?", 0, 2, "Un numero a caso da 0 a 1, o da from a to (nei test dal seme)", "A random number from 0 to 1, or from from to to (in tests from the seed)", ([e, t], n, r) => {
	let i = n.host.random();
	if (e === void 0) return i;
	let a = t === void 0 ? 0 : V(n, r, "random", e, "number");
	return a + i * (V(n, r, "random", t === void 0 ? e : t, "number") - a);
}), B("isNothing", "x", 1, 1, "Se x è nothing", "Whether x is nothing", ([e]) => e == null);
var kr = Object.freeze([...Tr.values()].map(({ name: e, args: t, it: n, en: r }) => Object.freeze({
	name: e,
	args: t,
	it: n,
	en: r
})));
function Ar(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function jr(e) {
	return e == null ? "nothing" : typeof e == "number" ? "number" : typeof e == "string" ? "text" : typeof e == "boolean" ? "bool" : Array.isArray(e) ? "list" : e && e.fnRef ? "function" : "object";
}
function Mr(e, t, n) {
	t === "__proto__" ? Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n;
}
function Nr(e) {
	return !(e === !1 || e == null || e === 0 || e === "" || Number.isNaN(e));
}
function Pr(e) {
	return e == null ? "" : typeof e == "string" ? e : typeof e == "number" ? Object.is(e, -0) ? "0" : String(e) : typeof e == "boolean" ? e ? "true" : "false" : JSON.stringify(e) ?? "";
}
function Fr(e, t = 0) {
	if (e == null) return null;
	let n = typeof e;
	if (n === "number" || n === "string" || n === "boolean") return e;
	if (n !== "object") return null;
	if (t > I.valueDepth) throw new ir("valueDepth", { code: "valueDepth" });
	if (Array.isArray(e)) return e.map((e) => Fr(e, t + 1));
	if (!Ar(e)) return null;
	let r = {};
	for (let n of Object.keys(e)) Mr(r, n, Fr(e[n], t + 1));
	return r;
}
function Ir(e, t, n = 0) {
	if (e === t) return !0;
	if (e === void 0 && (e = null), t === void 0 && (t = null), e === null || t === null) return e === t;
	if (typeof e == "number" && typeof t == "number") return Number.isNaN(e) && Number.isNaN(t);
	if (typeof e != "object" || typeof t != "object" || n > I.valueDepth || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e)) return e.length === t.length && e.every((e, r) => Ir(e, t[r], n + 1));
	let r = Object.keys(e), i = Object.keys(t);
	return r.length === i.length && r.every((r) => Object.prototype.hasOwnProperty.call(t, r) && Ir(e[r], t[r], n + 1));
}
var Lr = class {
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
function Rr(e, t) {
	if (Math.abs(e.length - t.length) > 2) return 3;
	let n = Array.from({ length: e.length + 1 }, (e, n) => [n, ...Array(t.length).fill(0)]);
	for (let e = 1; e <= t.length; e++) n[0][e] = e;
	for (let r = 1; r <= e.length; r++) for (let i = 1; i <= t.length; i++) n[r][i] = Math.min(n[r - 1][i] + 1, n[r][i - 1] + 1, n[r - 1][i - 1] + (e[r - 1] === t[i - 1] ? 0 : 1)), r > 1 && i > 1 && e[r - 1] === t[i - 2] && e[r - 2] === t[i - 1] && (n[r][i] = Math.min(n[r][i], n[r - 2][i - 2] + 1));
	return n[e.length][t.length];
}
function zr(e, t) {
	let n = null, r = 3;
	for (let i of new Set(t)) {
		if (i === e) continue;
		let t = Rr(e, i);
		t < r && (r = t, n = i);
	}
	return r <= 2 ? n : null;
}
var Br = class {
	constructor(e, t, n) {
		this.prog = e, this.lang = n, this.errors = [], this.inputs = new Map(t.inputs.map((e) => [e.name, e.type])), this.outputs = new Map(t.outputs.map((e) => [e.name, e.type])), this.params = new Set(t.params.map((e) => e.name)), this.fns = /* @__PURE__ */ new Map(), this.states = /* @__PURE__ */ new Set(), this.timerNames = /* @__PURE__ */ new Set();
	}
	err(e, t, n) {
		this.errors.push(or(this.lang, e.line, e.col, t, n));
	}
	unknown(e, t, n, r) {
		let i = zr(n, r), a = or(this.lang, e.line, e.col, t, { name: n });
		i && (a.text += L(this.lang, "didYouMean", { s: i }), a.message = rr(this.lang, e.line) + a.text), this.errors.push(a);
	}
	run() {
		let e = this.prog;
		for (let t of e.fns) Tr.has(t.name) ? this.err(t, "builtinName", { name: t.name }) : this.fns.has(t.name) ? this.err(t, "dup", { name: t.name }) : this.fns.set(t.name, t);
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
			what: L(this.lang, "aParam")
		}) : this.fns.has(t.name) && this.err(t, "shadow", {
			name: t.name,
			what: "fn"
		}), this.states.add(t.name);
		e.states.forEach((t, n) => {
			t.init && this.expr(t.init, new Lr(null, {
				loop: 0,
				kind: "state",
				later: e.states.slice(n).map((e) => e.name)
			}));
		});
		for (let t of e.fns) {
			let e = new Lr(null, {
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
			let r = new Lr(null, {
				loop: 0,
				kind: "handler"
			});
			t.kind === "input" && (this.inputs.has(t.name) || this.unknown(t, "unknownInput", t.name, [...this.inputs.keys()]), r.vars.add("value")), t.kind === "any" && (r.vars.add("port"), r.vars.add("value")), this.block(t.body, r, !1);
		}
		for (let t of e.timers) this.stmt(t, new Lr(null, {
			loop: 0,
			kind: "handler"
		}));
		return this.errors;
	}
	declare(e, t, n) {
		this.states.has(t) ? this.err(n, "shadow", {
			name: t,
			what: L(this.lang, "aState")
		}) : this.params.has(t) && this.err(n, "shadow", {
			name: t,
			what: L(this.lang, "aParam")
		}), e.vars.add(t);
	}
	block(e, t, n = !0) {
		let r = n ? new Lr(t) : t;
		for (let t of e.body) this.stmt(t, r);
	}
	stmt(e, t) {
		switch (e.k) {
			case "let":
				e.init && this.expr(e.init, t), t.vars.has(e.name) ? this.err(e, "dup", { name: e.name }) : this.declare(t, e.name, e);
				return;
			case "set": {
				let n = e.target;
				n.k === "name" ? t.has(n.name) || this.states.has(n.name) || (this.params.has(n.name) ? this.err(n, "assignParam", { name: n.name }) : this.fns.has(n.name) || Tr.has(n.name) ? this.err(n, "assignFn", { name: n.name }) : this.unknown(n, "unknownName", n.name, [...t.all(), ...this.states])) : this.expr(n, t), this.expr(e.value, t);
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
				let n = new Lr(t, {
					...t.ctx,
					loop: t.ctx.loop + 1
				});
				this.declare(n, e.a, e), e.b && this.declare(n, e.b, e), this.block(e.body, n);
				return;
			}
			case "while":
				this.expr(e.cond, t), this.block(e.body, new Lr(t, {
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
				this.expr(e.ms, t), this.block(e.body, new Lr(t, {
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
				if (this.fns.has(e.name) || Tr.has(e.name)) {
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
				let n = this.fns.get(e.name), r = n ? null : Tr.get(e.name);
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
				} else this.unknown(e, "unknownFn", e.name, [...this.fns.keys(), ...Tr.keys()]);
				e.args.forEach((r, i) => {
					(e.name === "map" || e.name === "filter") && !n && i === 1 ? r.k === "name" && !t.has(r.name) && !this.states.has(r.name) && !this.params.has(r.name) && (this.fns.has(r.name) && this.fns.get(r.name).params.length === 1 || Tr.has(r.name) && Tr.get(r.name).min <= 1 && Tr.get(r.name).max >= 1) ? r.fnRef = !0 : this.err(r, "fnRefOnly") : this.expr(r, t);
				});
			}
		}
	}
};
function Vr(e, t) {
	let n = e.split("\n").length;
	return e.length > I.sourceBytes || n > I.lines ? [or(t, 1, 1, "tooBig", {
		kb: Math.round(I.sourceBytes / 1024),
		lines: I.lines
	})] : null;
}
function Hr(e, { lang: t = "it" } = {}) {
	let n = String(e ?? ""), r = Vr(n, t), i = mr(n), { header: a, errors: o } = vr(i, t);
	if (r) return {
		ok: !1,
		header: a,
		errors: r,
		program: null
	};
	let s = i.errors.map((e) => or(t, e.line, e.col, e.key, e.vars));
	s.push(...o);
	let c = new wr(i, n, t), l;
	try {
		l = c.program();
	} catch (e) {
		if (!(e instanceof ar)) throw e;
		c.record(e), l = {
			states: [],
			fns: [],
			handlers: [],
			timers: []
		};
	}
	s.push(...c.errors), c.errors.length || s.push(...new Br(l, a, t).run()), s.sort((e, t) => e.line - t.line || e.col - t.col);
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
function Ur(e) {
	let { tokens: t } = mr(String(e ?? "")), n = vr({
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
function Wr(e) {
	if (e == null) return "nothing";
	if (typeof e == "string") return `"${e.replace(/[\\"{}]/g, (e) => `\\${e}`).replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/\r/g, "\\r")}"`;
	if (typeof e == "number") return Number.isFinite(e) ? String(e) : "0";
	if (typeof e == "boolean") return String(e);
	if (Array.isArray(e)) return `[${e.map(Wr).join(", ")}]`;
	if (Ar(e)) {
		let t = Object.keys(e);
		return t.length ? `{ ${t.map((t) => `${er.test(t) && !Qn.has(t) ? t : Wr(t)}: ${Wr(e[t])}`).join(", ")} }` : "{}";
	}
	return "nothing";
}
function Gr(e) {
	return e == null ? "nil" : typeof e == "number" ? Number.isFinite(e) ? String(e) : "0" : JSON.stringify(e);
}
var Kr = {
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
function qr({ inputs: e = [], outputs: t = [], params: n = [], title: r = "" } = {}, { lang: i = "it", kind: a = "ls" } = {}) {
	let o = Kr[i === "it" ? "it" : "en"], s = a === "lua", c = s ? "--" : "#", l = [], u = (e) => er.test(String(e ?? "")) && !(s ? $n : Qn).has(e) && e !== "error", d = (e) => `${c} ${o.skipped.replace("{name}", e)}`;
	r && l.push(`${c} ${String(r).replace(/\n/g, " ")}`), l.push(`${c} ${o.ports}`);
	let f = Math.max(4, ...[...e, ...t].map((e) => String(e.name ?? "").length)), p = (e, t) => {
		if (!u(t.name) || e === "output" && t.name === "error") return d(t.name);
		let n = Yn.includes(t.type) ? t.type : "any";
		return (s ? `-- @${e} ${t.name.padEnd(f)} ${n}` : `${e.padEnd(6)} ${t.name.padEnd(f)} ${n}`) + (t.label && t.label !== t.name ? `${" ".repeat(Math.max(1, 8 - n.length))}${c} ${String(t.label).replace(/\n/g, " ")}` : "");
	};
	for (let t of e) l.push(p("input", t));
	for (let e of t) l.push(p("output", e));
	for (let e of n) {
		if (!u(e.name)) {
			l.push(d(e.name));
			continue;
		}
		let t = Xn.has(e.type) ? e.type : "any", n = e.value === void 0 ? gr[t] : e.value, r = e.label && e.label !== e.name ? `  ${c} ${String(e.label).replace(/\n/g, " ")}` : "";
		l.push(s ? `-- @param ${e.name} ${t} = ${Gr(n)}${r}` : `param  ${e.name} ${t} = ${Wr(n)}${r}`);
	}
	let m = e.filter((e) => u(e.name));
	if (m.length) {
		l.push("", `${c} ${o.handlers}`);
		for (let e of m) s ? l.push(`function on.${e.name}(value)`, "end", "") : l.push(`on in.${e.name} {`, "}", "");
		l.pop();
	}
	return `${l.join("\n")}\n`;
}
var Jr = /* @__PURE__ */ new Set([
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
function Yr(e, { lang: t = "ls" } = {}) {
	let n = String(e ?? "");
	if (t === "lua") return Zr(n);
	let { tokens: r } = mr(n, { comments: !0 }), i = [];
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
					kind: a ? Tr.has(t.v) && !s ? "builtin" : "function" : "name"
				});
				break;
			}
			case "op": i.push({
				from: t.from,
				to: t.to,
				kind: Jr.has(t.v) ? "punct" : "operator"
			});
		}
	}
	return i;
}
var Xr = /* @__PURE__ */ new Set(/* @__PURE__ */ "input.output.on.every.after.cancel.log.fail.now.random.param.json.PULSE.print.pairs.ipairs.tostring.tonumber.type.select.error.pcall.assert.next.setmetatable.getmetatable.rawget.rawset.rawequal.rawlen.unpack.math.string.table.utf8".split("."));
function Zr(e) {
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
		if (lr(o) || o === "." && lr(e[n + 1] ?? "")) {
			if (o === "0" && (e[n + 1] === "x" || e[n + 1] === "X")) for (n += 2; n < r && /[0-9a-fA-F.pP]/.test(e[n]);) n++;
			else {
				for (; n < r && /[0-9.]/.test(e[n]);) n++;
				if (e[n] === "e" || e[n] === "E") for (n++, (e[n] === "+" || e[n] === "-") && n++; n < r && lr(e[n]);) n++;
			}
			t.push({
				from: s,
				to: n,
				kind: "number"
			});
			continue;
		}
		if (dr(o)) {
			for (; n < r && fr(e[n]);) n++;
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
			let u = e[l] === "(" || e[l] === "\"" || e[l] === "{", d = $n.has(i) ? "keyword" : o ? u ? "function" : "name" : Xr.has(i) ? "builtin" : u ? "function" : "name";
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
var Qr = {
	"lang.script": "ls",
	"lang.lua": "lua"
}, $r = (e) => Object.hasOwn(Qr, e ?? ""), ei = (e) => Qr[e] ?? null;
function ti(e, t) {
	return !!(e.blockDef(t?.type)?.testOnly || t?.config?.custom?.testOnly === !0);
}
function ni(e) {
	let t = ei(e?.type);
	return t ? br(String(e.config?.script ?? ""), { lang: t }) : {
		inputs: [],
		outputs: [],
		params: [],
		errors: []
	};
}
function ri(e, t, { limit: n = 32 } = {}) {
	e.config ??= {}, e.config.script = t;
	let r = br(t, { lang: ei(e.type) ?? "ls" }), i = new Set(r.params.map((e) => e.name)), a = e.config.params && typeof e.config.params == "object" ? e.config.params : {};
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
function ii(e, t) {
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
var ai = {
	number: "number",
	checkbox: "bool",
	bool: "bool",
	select: "text",
	text: "text",
	textarea: "text",
	color: "text",
	json: "any"
};
function oi(e, t, n, r, i) {
	let a = (t) => e.label({ label: t.label }) || t.name, o = (e) => (n?.[e] ?? []).map((e) => ({
		name: e.name,
		type: e.type ?? "any",
		label: a(e)
	})), s = (n?.config ?? []).filter((e) => e?.key && ai[e.type] && e.type !== "password" && !e.secret && /^[A-Za-z_][A-Za-z0-9_]{0,39}$/.test(e.key)).map((n) => ({
		name: n.key,
		type: ai[n.type],
		value: t?.config?.[n.key] ?? n.default ?? null,
		label: e.label(n)
	})), c = e.label(n) || t?.type || "";
	return qr({
		inputs: o("inputs"),
		outputs: o("outputs"),
		params: s,
		title: c
	}, {
		lang: i,
		kind: r
	});
}
var si = "lilos-lsblock/1", ci = "lsblock", li = 524288, ui = [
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
], di = /^#[0-9a-f]{6}$/i, fi = (e) => !!e && typeof e == "object" && !Array.isArray(e), pi = (e) => JSON.parse(JSON.stringify(e)), mi = (e) => String(e).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "blocco";
function hi(e) {
	let t = typeof e == "string" ? JSON.parse(e) : e;
	if (!fi(t) || t.format !== si || !$r(t.type) || !fi(t.config) || typeof t.config.script != "string") throw Error(D("custom.notBlock"));
	return {
		format: si,
		id: mi(t.id ?? t.name),
		name: String(t.name ?? "").trim().slice(0, 60) || D("custom.unnamed"),
		description: typeof t.description == "string" ? t.description.slice(0, 500) : "",
		version: Number.isInteger(t.version) && t.version > 0 ? t.version : 1,
		type: t.type,
		icon: ui.includes(t.icon) ? t.icon : "code",
		color: di.test(String(t.color ?? "")) ? t.color : null,
		category: typeof t.category == "string" ? t.category.trim().slice(0, 40) : "",
		testOnly: t.testOnly === !0,
		replaces: Array.isArray(t.replaces) ? t.replaces.filter((e) => typeof e == "string" && /^[a-z0-9_-]+\.[A-Za-z0-9_]+$/.test(e)).slice(0, 20) : [],
		config: {
			script: t.config.script.slice(0, 204800),
			params: fi(t.config.params) ? t.config.params : {},
			...Number.isInteger(t.config.maxSteps) && { maxSteps: t.config.maxSteps }
		},
		saved: typeof t.saved == "string" ? t.saved : null
	};
}
var gi = (e) => `${JSON.stringify(e, null, 2)}\n`, _i = (e) => ({
	id: e.id,
	name: e.name,
	version: e.version,
	icon: e.icon,
	color: e.color,
	testOnly: e.testOnly,
	replaces: e.replaces
}), vi = (e) => ({
	...pi(e.config),
	custom: _i(e)
}), H = new class extends t {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = null;
	libraryFolder(e = !1) {
		let t = Ft(d.root, D("new.folder")) ?? (e ? d.create(d.root, {
			type: "folder",
			name: D("new.folder")
		}) : null);
		return t ? (Ft(t.id, "Blocchi") ?? (e ? d.create(t.id, {
			type: "folder",
			name: "Blocchi"
		}) : null))?.id ?? null : null;
	}
	projectFolder(e, t = !1) {
		return !e?.project || !e.folder ? null : (Ft(e.folder, "blocks") ?? (t ? d.create(e.folder, {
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
			for (let n of e ? d.children(e) : []) if (!(n.type !== "file" || !n.name.toLowerCase().endsWith(`.${ci}`) || (n.size ?? 0) > li)) try {
				let e = hi(await d.read(n.id));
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
			name: d.uniqueName(e, `${n.id}.${ci}`)
		}).id;
		await d.write(i, gi(n)), t.set(n.id, {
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
function yi(e, t) {
	let n = t.block, r = e.blockDef(n.type);
	return {
		type: `custom:${n.id}`,
		category: "custom",
		icon: n.icon,
		version: r?.version ?? 1,
		label: {
			en: n.name,
			[E.lang]: n.name
		},
		description: n.description ? {
			en: n.description,
			[E.lang]: n.description
		} : null,
		...n.category && { subcategory: {
			id: `c-${n.category}`,
			label: {
				en: n.category,
				[E.lang]: n.category
			},
			order: 0
		} },
		testOnly: n.testOnly,
		custom: {
			...n,
			config: vi(n)
		},
		newer: t.newer
	};
}
function bi(e) {
	return H.list().filter((t) => e.blockDef(t.block.type)).map((t) => ({
		def: yi(e, t),
		pack: {
			name: D("custom.pack"),
			version: `v${t.block.version}${t.project ? "" : ` · ${D("custom.inLibrary")}`}`
		}
	}));
}
function xi(e, t) {
	return H.list().filter((n) => n.block.replaces.includes(t) && e.blockDef(n.block.type)).map((t) => {
		let n = yi(e, t);
		return {
			...n,
			type: t.block.type,
			label: t.block.name,
			custom: n.custom
		};
	});
}
async function Si(e, t, n) {
	let r = t.block(n);
	if (!r || !$r(r.type)) return;
	await H.refresh(e.ws);
	let i = r.config?.custom ? H.get(r.config.custom.id) : null, a = ni(r);
	if (a.errors.length) {
		await v(e.win, {
			icon: "warning",
			title: D("custom.badScript"),
			text: a.errors.slice(0, 3).map((e) => `${D("script.line", { line: e.line })} ${e.message}`).join("\n")
		});
		return;
	}
	let o = [...new Set((e.catalog?.packages ?? []).flatMap((e) => e.blocks).filter((e) => !e.role && !e.testOnly).map((e) => e.type))].sort(), s = i?.block ?? null, c = await v(e.win, {
		icon: "save",
		title: D(s ? "custom.updateTitle" : "custom.saveTitle", { name: s?.name ?? "" }),
		width: 520,
		text: D("custom.text", {
			inputs: a.inputs.length,
			outputs: a.outputs.length,
			params: a.params.length
		}),
		fields: [
			{
				name: "name",
				label: D("custom.name"),
				value: s?.name ?? r.label ?? "",
				required: !0,
				maxLength: 60
			},
			{
				name: "description",
				label: D("custom.description"),
				value: s?.description ?? "",
				maxLength: 500
			},
			{
				name: "category",
				label: D("custom.category"),
				value: s?.category ?? "",
				maxLength: 40,
				suggestions: [...new Set(H.list().map((e) => e.block.category).filter(Boolean))]
			},
			{
				name: "icon",
				type: "select",
				label: D("custom.icon"),
				value: s?.icon ?? "code",
				options: ui
			},
			{
				name: "color",
				label: D("custom.color"),
				value: s?.color ?? "",
				placeholder: "#1a9c94",
				pattern: /^(#[0-9a-fA-F]{6})?$/,
				invalid: D("custom.badColor")
			},
			{
				name: "where",
				type: "select",
				label: D("custom.where"),
				value: s?.testOnly ?? !!r.replaces ? "tests" : "anywhere",
				options: [{
					value: "anywhere",
					label: D("custom.anywhere")
				}, {
					value: "tests",
					label: D("custom.onlyTests")
				}]
			},
			{
				name: "replaces",
				label: D("custom.replaces"),
				value: (s?.replaces ?? (r.replaces?.type ? [r.replaces.type] : [])).join(", "),
				hint: D("custom.replacesHint"),
				suggestions: o
			}
		],
		buttons: ["cancel", {
			value: "ok",
			label: D("common.save"),
			primary: !0
		}]
	});
	if (c?.button !== "ok") return;
	let l = c.values, u = String(l.name).trim(), d = s?.id ?? mi(u);
	if (!s) {
		let e = new Set(H.list().map((e) => e.id));
		for (let t = 2; e.has(d); t++) d = `${mi(u)}-${t}`;
	}
	let f = hi({
		format: si,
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
		await H.saveLibrary(f), e.ws?.project && await H.saveProject(e.ws, f);
	} catch (t) {
		await v(e.win, {
			icon: "error",
			title: D("custom.saveFailed"),
			text: t.message
		});
		return;
	}
	if (t.edit("customBlock", (e) => {
		let t = e.blocks.find((e) => e.id === n);
		t && (t.config.custom = _i(f));
	}), s && e.ws?.project) {
		let r = await Ti(e, f.id, { except: {
			doc: t,
			blockId: n
		} });
		r && await v(e.win, {
			icon: "sync",
			title: D("custom.updateOthers", {
				n: r,
				name: f.name
			}),
			text: D("custom.updateOthersText", { version: f.version }),
			buttons: ["cancel", {
				value: "ok",
				label: D("custom.update"),
				primary: !0
			}]
		}) === "ok" && await Ei(e, f);
	}
}
var Ci = (e, t) => e.blocks.filter((e) => e.config?.custom?.id === t);
async function wi(e) {
	let t = e.ws, n = [];
	for (let e of Object.values(t.project?.data.schemas ?? {})) n.push({
		path: e,
		blocks: Ci
	});
	let r = N.apply("customBlocks.documents", [], {
		studio: e,
		ws: t
	});
	if (Array.isArray(r)) for (let e of r) typeof e?.path == "string" && typeof e.blocks == "function" && n.push(e);
	let i = [];
	for (let e of n) {
		let n = await t.doc(e.path).catch(() => null);
		n && i.push({
			doc: n,
			blocks: e.blocks
		});
	}
	return i;
}
async function Ti(e, t, { except: n = null } = {}) {
	let r = 0;
	for (let { doc: i, blocks: a } of await wi(e)) r += a(i.data, t).filter((e) => !(n && i === n.doc && e.id === n.blockId)).length;
	return r;
}
async function Ei(e, t) {
	let n = e.ws;
	if (!n?.project) return 0;
	await H.saveProject(n, t);
	let r = (e) => {
		let n = e.config?.params ?? {};
		e.config = {
			...vi(t),
			params: {
				...t.config.params,
				...n
			}
		}, e.replaces && (e.config.script = t.config.script), ri(e, t.config.script);
	}, i = 0;
	for (let { doc: n, blocks: a } of await wi(e)) a(n.data, t.id).length && n.edit("customUpdate", (e) => {
		for (let n of a(e, t.id)) r(n), i++;
	});
	return i;
}
async function Di(e, t) {
	let n = H.get(t);
	if (!n?.library) return;
	let r = await Ei(e, n.library);
	await v(e.win, {
		icon: "check",
		title: D("custom.updated", {
			name: n.library.name,
			version: n.library.version,
			n: r
		})
	});
}
// app/explorer.js
var Oi = class {
	el;
	#e;
	#t = /* @__PURE__ */ new Set();
	#n = null;
	constructor(e) {
		this.#e = e, this.el = f("div", {
			class: "ls-tree",
			role: "tree",
			"aria-label": D("left.project")
		}), this.el.addEventListener("contextmenu", (e) => e.preventDefault());
	}
	render() {
		let e = this.#e.ws;
		if (!e) {
			this.el.replaceChildren(f("p", { class: "ls-empty" }, D("explorer.none")));
			return;
		}
		let t = f("div", { class: "ls-tree-h" }, f("span", { class: "ls-fico" }, p("blocks")), f("b", {}, e.name), e.project ? f("button", {
			type: "button",
			class: "ls-icon-btn",
			title: D("tb.map"),
			onclick: () => this.#e.openMap()
		}, p("grid")) : null);
		if (!e.project) {
			let n = d.get(e.single);
			this.el.replaceChildren(t, this.#c(n, "schemas", 0));
			return;
		}
		let n = [t], r = (e) => N.groups.find((t) => t.key === e) ?? null, i = e.groups;
		N.listens("explorer.groups") && (i = N.apply("explorer.groups", i, { studio: this.#e }) ?? i);
		for (let e of i) {
			let t = r(e.key);
			if (!e.folder && !t?.always) continue;
			let a = e.folder ? this.#i(e.folder, e.key) : 0;
			if (n.push(f("div", {
				class: "ls-grp",
				role: "treeitem",
				tabIndex: 0,
				dataset: {
					id: e.folder,
					group: e.key
				},
				oncontextmenu: (t) => this.#d(t, {
					group: e.key,
					folder: e.folder,
					top: !0
				}),
				onkeydown: (t) => {
					if (t.key === "ContextMenu" || t.shiftKey && t.key === "F10") {
						let n = t.target.getBoundingClientRect();
						this.#d({
							clientX: n.left + 20,
							clientY: n.bottom,
							preventDefault() {}
						}, {
							group: e.key,
							folder: e.folder,
							top: !0
						});
					}
				}
			}, f("span", {}, t ? t.label?.() ?? e.key : D(`group.${e.key}`)), f("span", { class: "n" }, String(a)), f("button", {
				type: "button",
				class: "ls-icon-btn",
				title: t ? t.newLabel?.() ?? "" : D(`explorer.new.${e.key}`),
				onclick: () => this.create(e.key, e.folder)
			}, p("plus")))), e.folder && (this.#_(n.at(-1), e.folder, e.key), n.push(...this.#o(e.folder, e.key, 1)), e.key === "resources")) for (let e of this.#r(i)) n.push(...this.#s(e, "resources", 1));
		}
		this.el.replaceChildren(...n);
	}
	#r(e) {
		let t = this.#e.ws, n = new Set(e.map((e) => e.folder).filter(Boolean));
		return d.children(t.folder).filter((e) => e.type === "folder" && !n.has(e.id) && e.name.toLowerCase() !== "blocks").sort((e, t) => e.name.localeCompare(t.name));
	}
	#i(e, t) {
		let n = N.groups.find((e) => e.key === t), r = 0;
		for (let i of d.children(e)) r += i.type === "folder" ? this.#i(i.id, t) : (n?.counts ? n.counts(this.#e.ws, i) : this.#a(i, t)) ? 1 : 0;
		return r;
	}
	#a(e, t) {
		let n = N.groups.find((e) => e.key === t);
		if (n) return !n.belongs || !!n.belongs(this.#e.ws, e);
		let r = this.#e.ws.kindOf(e.name);
		return t === "resources" ? !r || !["schemas", "windows"].includes(r) : r === t;
	}
	#o(e, t, n) {
		let r = [], i = d.children(e).sort((e, t) => e.type === t.type ? e.name.localeCompare(t.name) : e.type === "folder" ? -1 : 1);
		for (let e of i) e.type === "folder" ? r.push(...this.#s(e, t, n)) : this.#a(e, t) && r.push(this.#c(e, t, n));
		return r;
	}
	#s(e, t, n) {
		let r = this.#t.has(e.id), i = f("div", {
			class: `ls-ti folder${this.#n === e.id ? " on" : ""}`,
			role: "treeitem",
			"aria-expanded": String(r),
			tabIndex: 0,
			draggable: !0,
			style: `padding-left:${8 + n * 14}px`,
			dataset: { id: e.id },
			onclick: () => {
				r ? this.#t.delete(e.id) : this.#t.add(e.id), this.#n = e.id, this.render();
			},
			oncontextmenu: (n) => this.#d(n, {
				group: t,
				folder: e.id,
				node: e
			}),
			onkeydown: (n) => this.#u(n, {
				group: t,
				folder: e.id,
				node: e
			})
		}, f("span", { class: "chev" }, r ? "▾" : "▸"), p(r ? "folderOpen" : "folder"), f("span", { class: "nm" }, e.name));
		return this.#g(i, e), this.#_(i, e.id, t), r ? [i, ...this.#o(e.id, t, n + 1)] : [i];
	}
	#c(e, t, n) {
		let r = this.#e.ws, i = r.single ? e.name : r.relative(e.id), a = N.groups.find((e) => e.key === t), o = a ? a.name?.(r, e) ?? e.name : r.project && t !== "resources" ? r.nameOf(t, i) ?? e.name : e.name, s = t === "windows" && r.project?.data.main === o, c = t === "windows" && r.project?.data.entrypoints?.[o], l = r.loaded(i), u = t === "schemas" ? "blocks" : t === "windows" ? "window" : a?.glyph?.(r, e) ?? "file", d = f("div", {
			class: `ls-ti${this.#n === e.id ? " on" : ""}`,
			role: "treeitem",
			tabIndex: 0,
			draggable: !r.single,
			style: `padding-left:${8 + n * 14 + 12}px`,
			dataset: { id: e.id },
			title: i,
			onclick: () => {
				this.#n = e.id, this.#l(t, i, e), this.render();
			},
			oncontextmenu: (n) => this.#d(n, {
				group: t,
				node: e,
				path: i,
				name: o
			}),
			onkeydown: (n) => this.#u(n, {
				group: t,
				node: e,
				path: i,
				name: o
			})
		}, p(u), f("span", { class: "nm" }, o), l?.dirty ? f("span", {
			class: "dot",
			title: D("explorer.unsaved")
		}) : null, s ? f("span", {
			class: "star",
			title: D("explorer.main")
		}, "★") : null, c ? f("span", {
			class: "ep",
			title: D(`entry.${c.kind}`)
		}, p("link")) : null);
		return r.single || this.#g(d, e), d;
	}
	#l(e, t, n) {
		let r = N.groups.find((t) => t.key === e);
		if (r) r.activate ? r.activate(this.#e, t, n) : ue(n);
		else if (e === "resources") {
			let e = n.name.includes(".") ? n.name.slice(n.name.lastIndexOf(".") + 1).toLowerCase() : "";
			N.fileTypes.has(e) ? N.fileTypes.get(e).open(this.#e, n.id, n) : ue(n);
		} else this.#e.openElement(e, t);
	}
	#u(e, t) {
		if (e.key === "Enter") e.preventDefault(), t.node.type === "folder" ? e.target.click() : this.#l(t.group, t.path, t.node);
		else if (e.key === "F2") e.preventDefault(), this.#m(t.node, t.name);
		else if (e.key === "Delete") e.preventDefault(), this.#h(t.node, t.name);
		else if (e.key === "ContextMenu" || e.shiftKey && e.key === "F10") {
			e.preventDefault();
			let n = e.target.getBoundingClientRect();
			this.#d({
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
	#d(e, { group: t, folder: n = null, node: r = null, path: i = null, name: a = null, top: o = !1 }) {
		e.preventDefault();
		let s = this.#e.ws;
		if (!s?.project) return;
		let c = [], l = n ?? (r ? r.parent : null), u = N.groups.find((e) => e.key === t), d = {
			studio: this.#e,
			group: t,
			folder: n,
			node: r,
			path: i,
			name: a,
			top: o
		};
		(n || o) && (t !== "resources" && c.push({
			label: u ? u.newLabel?.() ?? "" : D(`explorer.new.${t}`),
			icon: u ? u.icon ?? "plus" : {
				schemas: "blocks",
				windows: "window"
			}[t],
			action: () => this.create(t, l)
		}), l && c.push({
			label: D("explorer.newFolder"),
			icon: "folderPlus",
			action: () => this.#p(l)
		})), r?.type === "file" && (c.push({
			label: D("explorer.open"),
			icon: "open",
			action: () => this.#l(t, i, r)
		}), t === "windows" && s.project.data.main !== a && c.push({
			label: D("explorer.makeMain"),
			icon: "star",
			action: () => {
				s.project.setMain(a), s.save(s.project), this.render();
			}
		}), (t === "schemas" || t === "windows") && c.push({
			label: D("tpl.saveAs"),
			icon: "template",
			action: () => this.saveAsTemplate(t, i, a)
		})), u?.menu && c.push(...u.menu(this.#e, d) ?? []), r && !o && (c.length && c.push("-"), c.push({
			label: D("explorer.rename"),
			icon: "pencil",
			shortcut: "F2",
			action: () => this.#m(r, a)
		}), c.push({
			label: D("explorer.remove"),
			icon: "trash",
			danger: !0,
			shortcut: "Canc",
			action: () => this.#h(r, a)
		})), c.length && c.push("-"), c.push({
			label: D("menu.docs"),
			icon: "help",
			action: () => this.#e.showDoc(u?.docPage ?? {
				schemas: "ide/schemas",
				windows: "ide/windows"
			}[t] ?? "ide/projects")
		});
		let f = N.listens("explorer.menu") ? N.apply("explorer.menu", c, d) ?? c : c;
		b(e.clientX, e.clientY, f);
	}
	async saveAsTemplate(e, t, n) {
		try {
			let r = await this.#e.ws.doc(t);
			await Vn(this.#e, {
				kind: e === "schemas" ? "schema" : "window",
				doc: r,
				name: n
			});
		} catch (e) {
			v(this.#e.win, {
				icon: "error",
				title: D("explorer.failed"),
				text: e.message
			});
		}
	}
	async create(e, t = null) {
		let n = N.groups.find((t) => t.key === e);
		if (n) {
			await n.create?.(this.#e, t);
			return;
		}
		t ??= this.#e.ws?.groups.find((t) => t.key === e)?.folder ?? null;
		let r = this.#e.ws;
		await F.refresh();
		let i = zn(e === "schemas" ? ["schema", "fragment"] : ["window"], D(e === "schemas" ? "tpl.startEmptySchema" : "tpl.startEmptyWindow")), a = [{
			name: "name",
			label: D("explorer.name"),
			value: "",
			required: !0,
			maxLength: 60,
			pattern: /^[^/\\:*?"<>|]+$/,
			invalid: D("explorer.badName")
		}];
		i.length > 1 && a.push({
			name: "from",
			type: "select",
			label: D("tpl.startFrom"),
			value: "",
			options: i
		});
		let o = await v(this.#e.win, {
			icon: e === "schemas" ? "blocks" : "window",
			title: D(`explorer.new.${e}`),
			fields: a,
			buttons: ["cancel", {
				value: "ok",
				label: D("common.create"),
				primary: !0
			}],
			validate: (t) => String(t.name).trim() in r.project.data[e] ? D("ws.nameTaken", { name: String(t.name).trim() }) : !0
		});
		if (o?.button === "ok") try {
			let n = await r.createElement(e, t, o.values.name);
			o.values.from && await this.#f(e, n, String(o.values.name).trim(), o.values.from), this.#t.add(t), this.render(), this.#e.openElement(e, n);
		} catch (e) {
			v(this.#e.win, {
				icon: "error",
				title: D("explorer.failed"),
				text: e.message
			});
		}
	}
	async #f(e, t, n, r) {
		let i = this.#e, a = i.ws, o = await F.read(r), s = await a.doc(t), c = [];
		if (e === "schemas") {
			for (let e of Object.values(a.project.data.windows)) await a.doc(e).catch(() => null);
			let e = Mn(o), t = i.limits?.maxBlocks ?? 200;
			if (e.blocks.length > t) throw Error(D("limit.blocks", { n: t }));
			c = Tn(i, s, e, o.consoles), s.insert(e);
		} else {
			let e = Ie.parse({
				...o.content ?? {},
				format: s.data.format
			}), t = i.limits?.maxComponents ?? 200;
			if (e.nodes().length > t + 1) throw Error(D("limit.components", { n: t }));
			c = await Dn(i, e.data.root, o, { windowName: n }), s.replace({
				...e.data,
				title: n
			});
		}
		s.history.clear(), await a.save(s), An(c);
	}
	async #p(e) {
		let t = await v(this.#e.win, {
			icon: "folderPlus",
			title: D("explorer.newFolder"),
			fields: [{
				name: "name",
				label: D("explorer.name"),
				value: D("ws.newFolder"),
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: D("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("common.create"),
				primary: !0
			}]
		});
		if (t?.button !== "ok") return;
		let n = this.#e.ws.createFolder(e, t.values.name);
		this.#t.add(e), this.#n = n, this.render();
	}
	async #m(e, t) {
		let n = await v(this.#e.win, {
			icon: "pencil",
			title: D("explorer.rename"),
			fields: [{
				name: "name",
				label: D("explorer.name"),
				value: t ?? e.name,
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: D("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("explorer.rename"),
				primary: !0
			}]
		});
		if (n?.button === "ok") try {
			await this.#e.ws.rename(e.id, n.values.name);
			for (let e of this.#e.tabs) e.doc && (e.path = this.#e.ws.relative(this.#e.ws.fileOf(e.doc)) ?? e.path);
			this.#e.renderTabs();
		} catch (e) {
			v(this.#e.win, {
				icon: "error",
				title: D("explorer.failed"),
				text: e.message
			});
		}
	}
	async #h(e, t) {
		if (await v(this.#e.win, {
			icon: "warning",
			title: D(e.type === "folder" ? "explorer.removeFolder" : "explorer.removeItem", { name: t ?? e.name }),
			text: D(e.type === "folder" ? "explorer.removeFolderText" : "explorer.removeItemText"),
			buttons: ["cancel", {
				value: "ok",
				label: D("explorer.remove"),
				danger: !0
			}]
		}) !== "ok") return;
		let n = this.#e.ws.relative(e.id);
		for (let e of [...this.#e.tabs]) e.path && (e.path === n || e.path.startsWith(`${n}/`)) && (e.view.destroy?.(), this.#e.tabs.splice(this.#e.tabs.indexOf(e), 1));
		await this.#e.ws.remove(e.id), this.#e.tabs.some((e) => e.key === this.#e.active) || this.#e.show("home"), this.#e.renderTabs();
	}
	#g(e, t) {
		e.addEventListener("dragstart", (e) => {
			e.dataTransfer.setData("application/x-logicstudio-node", t.id), e.dataTransfer.effectAllowed = "move";
		});
	}
	#_(e, t, n) {
		e.addEventListener("dragover", (t) => {
			t.dataTransfer.types.includes("application/x-logicstudio-node") && (t.preventDefault(), e.classList.add("drop"));
		}), e.addEventListener("dragleave", () => e.classList.remove("drop")), e.addEventListener("drop", async (r) => {
			e.classList.remove("drop");
			let i = r.dataTransfer.getData("application/x-logicstudio-node");
			if (!i || i === t) return;
			r.preventDefault();
			let a = d.get(i), o = this.#e.ws;
			if (!a || a.type === "file" && !this.#a(a, n) || d.isInside(t, i)) return;
			let s = o.groups.find((e) => e.key === n)?.folder;
			if (d.isInside(i, s)) try {
				await o.move(i, t), this.#t.add(t);
				for (let e of this.#e.tabs) e.doc && (e.path = o.relative(o.fileOf(e.doc)) ?? e.path);
				this.render();
			} catch (e) {
				v(this.#e.win, {
					icon: "error",
					title: D("explorer.failed"),
					text: e.message
				});
			}
		});
	}
}, ki = /* @__PURE__ */ "templates.custom.value.constMath.constPhysics.constAstro.logic.math.text.object.list.matrix.units.signal.control.geometry.trig.functions.integrals.analysis.time.console.schema.ui.lilos.net.hardware.db.exception.program.code.draw.test.other".split("."), Ai = [
	"templates",
	"text",
	"values",
	"commands",
	"containers",
	"charts",
	"draw",
	"other"
], ji = "application/x-logicstudio-item", Mi = {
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
function Ni(e, t) {
	let n = [], r = !!e.current?.view?.variant?.testBlocks;
	for (let i of e.catalog?.packages ?? []) for (let e of t === "blocks" ? i.blocks : i.components) e.role === "component" || e.testOnly && !r || e.obsolete || n.push({
		def: e,
		pack: i
	});
	for (let e of F.list(In[t])) n.push({
		def: Ln(e),
		pack: Rn(e)
	});
	if (t === "blocks") for (let t of bi(e)) (!t.def.testOnly || r) && n.push(t);
	if (!N.listens("palette.items")) return n;
	let i = N.apply("palette.items", n, {
		studio: e,
		kind: t,
		tab: e.current
	});
	return Array.isArray(i) ? i.filter((e) => e?.def?.type) : n;
}
function Pi(e, t, n) {
	return !n || e.label(t).toLowerCase().includes(n) || t.type.toLowerCase().includes(n) || (t.glyph ?? "").toLowerCase() === n || (t.template?.description ?? "").toLowerCase().includes(n);
}
var Fi = (e, t) => (t === "blocks" ? ki : Ai).includes(e.category) ? e.category : "other";
function Ii(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = Fi(r.def, t);
		(n.get(e) ?? n.set(e, []).get(e)).push(r);
	}
	return (t === "blocks" ? ki : Ai).filter((e) => n.has(e)).map((e) => ({
		cat: e,
		items: n.get(e)
	}));
}
function Li(e, t) {
	if (!t.some((e) => e.def.subcategory)) return null;
	let n = /* @__PURE__ */ new Map();
	return t.forEach((t, r) => {
		let i = t.def.subcategory, a = i?.id ?? "~other";
		n.has(a) || n.set(a, {
			id: a,
			label: i ? e.label(i) : D("palette.otherSub"),
			order: i ? i.order ?? Infinity : Infinity,
			first: i ? r : Infinity,
			items: []
		}), n.get(a).items.push(t);
	}), [...n.values()].sort((e, t) => e.order - t.order || e.first - t.first);
}
var Ri = (e) => (t, n) => e.label(t.def).localeCompare(e.label(n.def)), zi = (e, t) => D(`cat.${e}.${t}`);
function Bi(e, t, n) {
	let r = () => e.current?.view;
	t.addEventListener("click", () => r()?.place?.(n)), t.addEventListener("dragstart", (e) => {
		e.dataTransfer.setData(ji, n.type), e.dataTransfer.effectAllowed = "copy";
	});
	let i = () => n.template ? "ide/templates" : n.custom ? "ide/scripts" : n.type;
	return t.addEventListener("contextmenu", (a) => {
		a.preventDefault();
		let o = t.getBoundingClientRect();
		b(a.clientX || o.left + 24, a.clientY || o.bottom, [
			{
				label: D("palette.add"),
				icon: "plus",
				disabled: !r()?.place,
				action: () => r()?.place?.(n)
			},
			n.template ? {
				label: D("tpl.manager"),
				icon: "template",
				action: () => qn(e, n.template.id)
			} : null,
			n.newer ? {
				label: D("custom.updateFromLibrary"),
				icon: "sync",
				action: () => Di(e, n.custom.id)
			} : null,
			{
				label: D("menu.docs"),
				icon: "help",
				shortcut: "F1",
				action: () => e.showDoc(i())
			}
		].filter(Boolean));
	}), t.addEventListener("keydown", (t) => {
		t.key === "F1" && (t.preventDefault(), t.stopPropagation(), e.showDoc(i()));
	}), n.template?.description && (t.title = `${t.title}\n${n.template.description}`), n.custom?.description && (t.title = `${t.title}\n${n.custom.description}`), n.newer && (t.title = `${t.title}\n${D("custom.newerHint")}`), t;
}
// app/lib/ui/hoverHint.js
var Vi = 1e3, Hi = [
	"pointerdown",
	"wheel",
	"keydown",
	"contextmenu",
	"dragstart",
	"blur",
	"scroll"
];
function Ui(e, { find: t, describe: n, layer: r = () => e }) {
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
		r.timer = setTimeout(() => o(r), Vi), i = r;
	};
	e.addEventListener("pointermove", s), e.addEventListener("pointerleave", a);
	for (let t of Hi) e.addEventListener(t, a, {
		capture: !0,
		passive: !0
	});
	return {
		hide: a,
		destroy() {
			a(), e.removeEventListener("pointermove", s), e.removeEventListener("pointerleave", a);
			for (let t of Hi) e.removeEventListener(t, a, { capture: !0 });
		}
	};
}
// app/prefs.js
var Wi = "logicstudio.prefs", Gi = {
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
}, Ki = {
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
	typeColors: (e) => !!e && typeof e == "object" && !Array.isArray(e) && Object.entries(e).every(([e, t]) => e in et && typeof t == "string" && /^#[0-9a-f]{6}$/i.test(t))
}, U = {
	get() {
		let e = C.get(Wi, {}) ?? {}, t = { ...Gi };
		for (let [n, r] of Object.entries(Ki)) r(e[n]) && (t[n] = e[n]);
		return t;
	},
	set(e) {
		let t = { ...this.get() };
		for (let [n, r] of Object.entries(e)) Ki[n]?.(r) && (t[n] = r);
		try {
			C.set(Wi, t);
		} catch {}
		return t;
	}
}, qi = [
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
	"plugins",
	"scripts",
	"marketplace",
	"create-app",
	"templates",
	"formats",
	"shortcuts",
	"docs"
], Ji = /* @__PURE__ */ "core.collections.constants.units.signals.control.solid.plane.trig.functions.integrals.numeric.lilos.net.hardware.db.mongodb.redis.influxdb.elasticsearch.ui.charts.cartesian.controlcharts.plot3d.logicstudio-engine".split("."), Yi = (e) => e.startsWith("logicstudio-") && e !== "logicstudio-engine" ? e.slice(12) : e, Xi = /^[a-z][a-z0-9]*\.[a-zA-Z][a-zA-Z0-9]{0,40}$/, Zi = /^[a-z][a-z0-9-]{0,40}$/, Qi = /^[a-z][a-z0-9-]{0,40}$/, $i = /* #__PURE__ */ Object.assign({
	"./docs/en/blocks.md": () => import("./blocks-4G770Te-.js").then((e) => e.default),
	"./docs/en/components.md": () => import("./components-CxBl6JDR.js").then((e) => e.default),
	"./docs/en/consoles.md": () => import("./consoles-BvtLfZmn.js").then((e) => e.default),
	"./docs/en/create-app.md": () => import("./create-app-CRwI6YBu.js").then((e) => e.default),
	"./docs/en/docs.md": () => import("./docs-DQFSLZRL.js").then((e) => e.default),
	"./docs/en/formats.md": () => import("./formats-CzBN-h_N.js").then((e) => e.default),
	"./docs/en/groups.md": () => import("./groups-EFmCVWAg.js").then((e) => e.default),
	"./docs/en/index.md": () => import("./en-DNURz9_V.js").then((e) => e.default),
	"./docs/en/linked-settings.md": () => import("./linked-settings-BHkgqrz1.js").then((e) => e.default),
	"./docs/en/links.md": () => import("./links-CsVAXahd.js").then((e) => e.default),
	"./docs/en/marketplace.md": () => import("./marketplace-DCpEjS8f.js").then((e) => e.default),
	"./docs/en/plugins.md": () => import("./plugins-Z419R9vc.js").then((e) => e.default),
	"./docs/en/projects.md": () => import("./projects-BayER7Oe.js").then((e) => e.default),
	"./docs/en/run.md": () => import("./run-BJxu5RpY.js").then((e) => e.default),
	"./docs/en/schemas.md": () => import("./schemas-BS0mhA09.js").then((e) => e.default),
	"./docs/en/scripts.md": () => import("./scripts-Dv5HNCRl.js").then((e) => e.default),
	"./docs/en/shortcuts.md": () => import("./shortcuts-BdX7FkqR.js").then((e) => e.default),
	"./docs/en/templates.md": () => import("./templates-DAix7uzE.js").then((e) => e.default),
	"./docs/en/windows.md": () => import("./windows-CRLewT3e.js").then((e) => e.default),
	"./docs/it/blocks.md": () => import("./blocks-BnMpWdtE.js").then((e) => e.default),
	"./docs/it/components.md": () => import("./components-CSPHp-k_.js").then((e) => e.default),
	"./docs/it/consoles.md": () => import("./consoles-D2f8mee8.js").then((e) => e.default),
	"./docs/it/create-app.md": () => import("./create-app-Bh-lHwbk.js").then((e) => e.default),
	"./docs/it/docs.md": () => import("./docs-CY8JaZ8f.js").then((e) => e.default),
	"./docs/it/formats.md": () => import("./formats-CYCfY0ym.js").then((e) => e.default),
	"./docs/it/groups.md": () => import("./groups-BtnQlXww.js").then((e) => e.default),
	"./docs/it/index.md": () => import("./it-CnwpldFG.js").then((e) => e.default),
	"./docs/it/linked-settings.md": () => import("./linked-settings-j_4D72HS.js").then((e) => e.default),
	"./docs/it/links.md": () => import("./links-BYjR9i6Z.js").then((e) => e.default),
	"./docs/it/marketplace.md": () => import("./marketplace-BaEQpP3M.js").then((e) => e.default),
	"./docs/it/plugins.md": () => import("./plugins-BbNGhb_q.js").then((e) => e.default),
	"./docs/it/projects.md": () => import("./projects-DIIMNPIB.js").then((e) => e.default),
	"./docs/it/run.md": () => import("./run-C3aA2KRA.js").then((e) => e.default),
	"./docs/it/schemas.md": () => import("./schemas-BONw3HFH.js").then((e) => e.default),
	"./docs/it/scripts.md": () => import("./scripts-BaHYLSe_.js").then((e) => e.default),
	"./docs/it/shortcuts.md": () => import("./shortcuts-BkdavWLn.js").then((e) => e.default),
	"./docs/it/templates.md": () => import("./templates-Hx0Brjib.js").then((e) => e.default),
	"./docs/it/windows.md": () => import("./windows-D7QXIXd4.js").then((e) => e.default)
}), ea = /* @__PURE__ */ new Map(), ta = null;
function na() {
	return ta ??= Promise.all(qi.map(async (e) => {
		for (let t of [
			E.lang,
			"en",
			"it"
		]) {
			let n = $i[`./docs/${t}/${e}.md`];
			if (n) try {
				ea.set(e, await n());
				return;
			} catch {}
		}
	})).catch(() => {
		ta = null;
	}), ta;
}
var ra = (e) => ea.get(e) ?? null, ia = (e) => /^#\s+(.+)$/m.exec(e ?? "")?.[1]?.trim() ?? null, aa = class {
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
			title: D("docs.title"),
			icon: "help",
			width: 980,
			height: 680,
			minWidth: 560,
			minHeight: 360
		}), this.#i = f("button", {
			type: "button",
			class: "ls-doc-nav",
			title: D("docs.back"),
			"aria-label": D("docs.back"),
			onclick: () => this.#g(-1)
		}, p("arrowLeft")), this.#a = f("button", {
			type: "button",
			class: "ls-doc-nav",
			title: D("docs.forward"),
			"aria-label": D("docs.forward"),
			onclick: () => this.#g(1)
		}, p("arrowRight"));
		let t = f("button", {
			type: "button",
			class: "ls-doc-nav",
			title: D("docs.home"),
			"aria-label": D("docs.home"),
			onclick: () => this.go("ide/index")
		}, p("home"));
		this.#r = f("input", {
			type: "search",
			class: "ls-search",
			placeholder: D("docs.search"),
			"aria-label": D("docs.search")
		}), this.#r.addEventListener("input", () => {
			this.#l = this.#r.value.trim().toLowerCase(), this.#_();
		}), this.#r.addEventListener("keydown", (e) => {
			e.key === "Enter" && this.#t.querySelector("button.ls-doc-it")?.click();
		}), this.#t = f("nav", {
			class: "ls-doc-tree",
			"aria-label": D("docs.contents")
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
		await na();
		try {
			this.#o = await T.docIndex(E.lang);
		} catch {
			this.#o = [];
		}
		this.#_();
	}
	#f(e) {
		let t = String(e ?? "").trim();
		if (t.startsWith("ide/")) return Zi.test(t.slice(4)) ? {
			pack: "ide",
			page: t.slice(4)
		} : null;
		if (Xi.test(t)) {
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
		return i !== void 0 || !Qi.test(n) || !(r === "index" || Zi.test(r) || Xi.test(r)) ? null : {
			pack: ((e) => (this.#o ?? []).some((t) => t.pack === e))(n) ? n : Yi(n),
			page: r
		};
	}
	#p = (e) => this.#f(e) ? () => this.go(e) : null;
	async #m(e, t) {
		this.#u = e, this.#i.disabled = this.#c <= 0, this.#a.disabled = this.#c >= this.#s.length - 1, this.#_();
		let n = null;
		if (e?.pack === "ide") {
			if (await na(), this.#u !== e) return;
			n = ra(e.page);
		} else if (e?.pack) {
			this.#n.replaceChildren(f("p", { class: "ls-hint" }, D("docs.loading")));
			try {
				n = (await T.doc(e.pack, e.page, E.lang))?.markdown ?? null;
			} catch (t) {
				if (this.#u !== e) return;
				this.#n.replaceChildren(f("h1", {}, D("docs.title")), f("p", {}, D("docs.failed", { error: t.message })));
				return;
			}
		}
		this.#u === e && (n ? this.#n.replaceChildren(..._(n, { link: this.#p })) : this.#n.replaceChildren(...this.#h(e, t)), this.#n.parentElement.scrollTop = 0, this.win.setTitle(D("docs.title"), ia(n) ?? t), this.#t.querySelector(".on")?.scrollIntoView?.({ block: "nearest" }));
	}
	#h(e, t) {
		let n = [f("h1", {}, D("docs.missingTitle"))], r = e?.page && (this.#e.blockDef(e.page) ?? this.#e.componentDef(e.page));
		return r ? (n.push(f("p", {}, D("docs.missingType", {
			name: this.#e.label(r),
			type: r.type
		}))), r.description && n.push(f("p", {}, this.#e.label({ label: r.description })))) : n.push(f("p", {}, D("docs.missing", { address: t }))), e?.pack && e.pack !== "ide" && e.page !== "index" && n.push(f("p", {}, f("a", {
			href: "#",
			onclick: (t) => {
				t.preventDefault(), this.go(e.pack);
			}
		}, D("docs.packIndex")))), n;
	}
	#g(e) {
		let t = this.#c + e;
		t < 0 || t >= this.#s.length || (this.#c = t, this.go(this.#s[t], { push: !1 }));
	}
	#_() {
		let e = this.#l, t = (...t) => !e || t.some((t) => String(t ?? "").toLowerCase().includes(e)), n = [], r = qi.filter((e) => ra(e)).map((e) => ({
			address: `ide/${e}`,
			title: ia(ra(e)) ?? e,
			pack: "ide",
			page: e
		}));
		n.push({
			label: D("docs.ide"),
			items: r.filter((e) => t(e.title, e.page))
		});
		let i = [...this.#o ?? []].sort((e, t) => oa(e.pack) - oa(t.pack) || e.pack.localeCompare(t.pack));
		for (let e of i) {
			let r = [];
			e.pages.find((e) => e.page === "index") && r.push({
				address: e.pack,
				title: D("docs.overview"),
				pack: e.pack,
				page: "index",
				strong: !0
			});
			let i = e.pages.filter((e) => e.page !== "index" && !Xi.test(e.page)).sort((e, t) => e.title.localeCompare(t.title));
			for (let t of i) r.push({
				address: `${e.pack}/${t.page}`,
				title: t.title,
				pack: e.pack,
				page: t.page
			});
			let a = e.pages.filter((e) => Xi.test(e.page)).map((e) => ({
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
					heading: D(`cat.${n}.${e}`) ?? e,
					level: 1
				}), !t.some((e) => e.def?.subcategory)) {
					for (let e of t.sort(s)) r.push(c(e));
					continue;
				}
				let i = /* @__PURE__ */ new Map();
				t.forEach((e, t) => {
					let n = e.def?.subcategory, r = n?.id ?? "~other";
					i.has(r) || i.set(r, {
						label: n ? this.#e.label(n) : D("palette.otherSub"),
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
		this.#o === null ? o.push(f("p", { class: "ls-hint" }, D("docs.loading"))) : o.length || o.push(f("p", { class: "ls-hint" }, D("docs.noResults"))), this.#t.replaceChildren(...o);
	}
}, oa = (e) => {
	let t = Ji.indexOf(Yi(e));
	return t < 0 ? Ji.length : t;
};
function sa(e, t = "ide/index") {
	let n = e.docsViewer;
	return (!n || n.closed) && (n = e.docsViewer = new aa(e), n.win.on("destroy", () => {
		e.docsViewer === n && (e.docsViewer = null);
	})), n.go(t), e.openWindow(n.win, "docs"), n;
}
function ca(e, t, n) {
	return e.blockDef(t?.type)?.role === "component" ? (n?.(t))?.def?.type ?? t.type : t?.type ?? "ide/blocks";
}
var la = /* @__PURE__ */ new Map(), ua = 280;
function da(e) {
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
	return r ? fa(r) : null;
}
function fa(e) {
	if (e.length <= ua) return e;
	let t = "";
	for (let n of e.split(/(?<=[.!?…:;])\s+/)) {
		if ((t ? t.length + 1 : 0) + n.length > ua) break;
		t = t ? `${t} ${n}` : n;
	}
	return t || `${e.slice(0, 279).replace(/\s+\S*$/, "")}…`;
}
function pa(e, t) {
	if (!t) return null;
	if (t.template) return t.template.description ? fa(String(t.template.description).trim()) : null;
	let n = t.description && e.label({ label: t.description });
	if (n) return fa(n);
	if (t.custom || !t.pack || !Xi.test(t.type ?? "")) return null;
	let r = `${E.lang}:${t.type}`;
	return la.has(r) || la.set(r, T.doc(t.pack, t.type, E.lang).then((e) => da(e?.markdown)).catch(() => (la.delete(r), null))), la.get(r);
}
function ma(e, t) {
	return f("button", {
		type: "button",
		class: "ls-doc-q",
		title: `${D("menu.docs")} (F1)`,
		"aria-label": D("menu.docs"),
		onclick: () => e.showDoc(t)
	}, p("help"));
}
// app/paletteWindow.js
var ha = "logicstudio.paletteWindow", ga = /^[a-zA-Z]{1,40}$/;
function _a() {
	let e = C.get(ha, {}) ?? {}, t = (e, t, n) => Number.isFinite(e) && e >= t && e <= n ? e : null;
	return {
		x: t(e.x, -1e4, 1e5),
		y: t(e.y, -1e4, 1e5),
		w: t(e.w, 240, 2e3),
		h: t(e.h, 260, 2e3),
		page: {
			blocks: ga.test(e.page?.blocks ?? "") ? e.page.blocks : null,
			components: ga.test(e.page?.components ?? "") ? e.page.components : null
		}
	};
}
var va = (e) => {
	let t = [...e].length;
	return t > 3 ? "gl long" : t === 1 ? "gl one" : "gl";
}, ya = class {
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
		let n = _a();
		this.#o = n.page, this.saved = n, this.win = new a({
			title: D("left.blocks"),
			subtitle: D("app.name"),
			icon: "blocks",
			width: n.w ?? 340,
			height: n.h ?? 560,
			minWidth: 240,
			minHeight: 260,
			maximizable: !1,
			onTop: U.get().onTop
		}), this.#n = f("input", {
			type: "search",
			class: "ls-pw-q",
			"aria-label": D("palette.search")
		}), this.#n.addEventListener("input", () => {
			this.#s = this.#n.value, this.#p();
		}), this.#n.addEventListener("keydown", (e) => this.#d(e)), this.#r = f("div", {
			class: "ls-pw-scope",
			"aria-live": "polite"
		}), this.#i = f("div", { class: "ls-pw-nav" }), this.#a = f("div", { class: "ls-pw-body" }), this.#a.addEventListener("keydown", (e) => this.#f(e)), this.#t = f("div", { class: "ls lgc-scope ls-pw" }, f("label", { class: "ls-pw-search" }, p("search"), this.#n), this.#r, this.#i, this.#a, f("div", { class: "ls-pw-foot" }, f("span", {}, D("pw.foot")), t ? f("button", {
			type: "button",
			class: "ls-dredock",
			title: D("dock.redockHint"),
			onclick: () => t()
		}, p("sidebar"), f("span", {}, D("dock.redock"))) : null)), this.win.body.append(this.#t);
		let r = Ui(this.#t, {
			find: (e) => e.target.closest?.(".ls-pw-tile") ?? null,
			describe: (t) => ba(e, this.#l.get(t))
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
			C.set(ha, t);
		} catch {}
	}
	applyPrefs() {
		let e = U.get();
		nt(this.#t, e.typeColors), this.#t.classList.remove("s", "m", "l"), this.#t.classList.add(e.iconSize), this.#t.classList.toggle("no-names", !e.names), this.win.onTop = e.onTop;
	}
	render() {
		let e = this.#e.current?.kind === "window" ? "components" : "blocks";
		e !== this.#c && (this.#c = e, this.#s = ""), this.win.setTitle(D(e === "blocks" ? "left.blocks" : "left.components"), D("app.name")), this.#p();
	}
	#u(e, t = !1) {
		this.#o[this.#c] = e, t || (this.#s = ""), this.#p(), this.#n.focus({ preventScroll: !0 });
		try {
			C.set(ha, {
				...C.get(ha, {}),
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
		let e = this.#e, t = this.#c, n = Ni(e, t), r = Ii(n, t), i = this.#o[t];
		i && !r.some((e) => e.cat === i) && (i = null);
		let a = i ? r.find((e) => e.cat === i) : null, o = this.#s.trim().toLowerCase(), s = a ? zi(t, a.cat) : "";
		this.#n.value !== this.#s && (this.#n.value = this.#s), this.#n.placeholder = a ? D("pw.searchIn", { group: s }) : D(t === "blocks" ? "pw.searchAllBlocks" : "pw.searchAllComponents"), this.#r.replaceChildren(a ? D("pw.scopeGroup", { group: s }) : D("pw.scopeAll")), a ? this.#i.replaceChildren(f("button", {
			type: "button",
			class: "ls-pw-back",
			title: `${D("pw.groups")} (Alt+←)`,
			onclick: () => this.#u(null)
		}, p("arrowLeft"), f("span", {}, D("pw.groups"))), f("span", {
			class: "ls-pw-crumb",
			"aria-hidden": "true"
		}, "/"), f("i", { class: `ls-pw-sw cat-${a.cat}` }), f("b", {}, s), f("span", { class: "n" }, String(a.items.length))) : this.#i.replaceChildren(f("b", {}, D(t === "blocks" ? "left.blocks" : "left.components")), f("span", { class: "n" }, D("pw.count", {
			groups: r.length,
			items: n.length
		})));
		let c = [], l = Ri(e), u = (e) => f("div", { class: "ls-pw-tiles" }, ...e.sort(l).map(({ def: e, pack: t }) => this.#m(e, t)));
		if (!n.length) c.push(f("p", { class: "ls-empty" }, e.engineError ? D("palette.noEngine") : D("palette.empty")));
		else if (!a && !o) c.push(f("div", { class: "ls-pw-groups" }, ...r.map(({ cat: e, items: n }) => f("button", {
			type: "button",
			class: `ls-pw-grp cat-${e}`,
			onclick: () => this.#u(e)
		}, f("span", { class: "gi" }, p(Mi[t][e] ?? "more")), f("span", { class: "nm" }, zi(t, e)), f("span", { class: "n" }, String(n.length))))));
		else if (a) {
			let t = a.items.filter(({ def: t }) => Pi(e, t, o)), n = Li(e, t);
			if (n) for (let e of n) c.push(f("div", { class: "ls-pw-sec sub" }, f("span", { class: "nm" }, e.label), f("span", { class: "n" }, String(e.items.length)))), c.push(u(e.items));
			else t.length && c.push(u(t));
			if (o && !t.length && c.push(f("p", { class: "ls-empty" }, D("pw.noMatchIn", {
				q: this.#s.trim(),
				group: s
			}))), o) {
				let t = r.filter((e) => e !== a).reduce((t, n) => t + n.items.filter(({ def: t }) => Pi(e, t, o)).length, 0);
				t && c.push(f("div", { class: "ls-pw-more" }, f("span", {}, D("pw.alsoElsewhere", { n: t })), f("button", {
					type: "button",
					onclick: () => this.#u(null, !0)
				}, p("search"), D("pw.searchEverywhere"))));
			}
		} else {
			for (let { cat: n, items: i } of r) {
				let r = i.filter(({ def: t }) => Pi(e, t, o));
				r.length && (c.push(f("div", { class: `ls-pw-sec cat-${n}` }, f("i", { class: "ls-pw-sw" }), f("span", { class: "nm" }, zi(t, n)), f("span", { class: "n" }, String(r.length)), f("button", {
					type: "button",
					class: "ls-pw-open",
					onclick: () => this.#u(n, !0)
				}, D("pw.open")))), c.push(u(r)));
			}
			c.length || c.push(f("p", { class: "ls-empty" }, D("pw.noMatch", { q: this.#s.trim() })));
		}
		!e.engineError && !a && c.push(f("button", {
			type: "button",
			class: "ls-pal-more",
			onclick: () => e.openMarket()
		}, p("plus"), D("palette.more"))), this.#a.replaceChildren(...c);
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
		}, e.glyph ? f("span", { class: va(e.glyph) }, e.glyph) : p(e.icon ?? "blocks")), f("span", {
			class: "nm",
			"aria-hidden": "true"
		}, r));
		return this.#l.set(i, {
			def: e,
			pack: t,
			label: r
		}), Bi(n, i, e);
	}
};
async function ba(e, t) {
	if (!t) return null;
	let { def: n, pack: r, label: i } = t, a = null;
	try {
		a = await pa(e, n);
	} catch {
		a = null;
	}
	let o = n.template || n.custom ? `${r.name} · ${r.version}` : `${n.type} · ${r.name} ${r.version}`;
	return f("div", {}, f("div", { class: "lgc-hint-t" }, i), a ? f("div", {}, a) : null, f("div", { class: "lgc-hint-m" }, o));
}
// app/palette.js
var xa = "logicstudio.palette", Sa = class {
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
			placeholder: D("palette.search"),
			"aria-label": D("palette.search")
		}), this.#t.addEventListener("input", () => {
			this.#r = this.#t.value.trim().toLowerCase(), this.#a.clear(), this.render();
		});
		let t = C.get(xa, {}) ?? {};
		for (let e of ["blocks", "components"]) Array.isArray(t[e]) && t[e].filter((e) => typeof e == "string").forEach((t) => this.#i[e].add(t));
		this.#e = f("div", { class: "ls-pal-list" }), this.el = f("div", { class: "ls-pal" }, this.#t, this.#e), Ui(this.el, {
			find: (e) => e.target.closest?.(".ls-pal-it") ?? null,
			describe: (t) => ba(e, this.#o.get(t)),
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
			C.set(xa, {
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
		}, p(e.icon ?? "blocks"), f("span", {}, r.label(e)));
		return this.#o.set(i, {
			def: e,
			pack: t,
			label: r.label(e)
		}), Bi(r, i, e);
	}
	render() {
		let e = this.#n, t = this.kind, n = this.#r, r = Ii(Ni(e, t).filter(({ def: t }) => Pi(e, t, n)), t), i = [], a = this.#s(), o = r.map((e) => e.cat), s = Ri(e);
		for (let { cat: n, items: c } of r) {
			let r = a.has(n), l = f("button", {
				type: "button",
				class: `ls-pal-cat cat-${n}${r ? " folded" : ""}`,
				"aria-expanded": String(!r),
				title: D(r ? "palette.expand" : "palette.collapse"),
				onclick: () => this.#c([n], !r)
			}, f("span", {
				class: "tw",
				"aria-hidden": "true"
			}, r ? "▸" : "▾"), f("i", { class: "sw" }), f("span", { class: "nm" }, zi(t, n)), f("span", { class: "n" }, String(c.length)));
			if (l.addEventListener("contextmenu", (e) => {
				e.preventDefault();
				let t = l.getBoundingClientRect();
				b(e.clientX || t.left + 24, e.clientY || t.bottom, [
					{
						label: D(r ? "palette.expand" : "palette.collapse"),
						icon: r ? "plus" : "minus",
						action: () => this.#c([n], !r)
					},
					{
						label: D("palette.collapseAll"),
						disabled: o.every((e) => a.has(e)),
						action: () => this.#c(o, !0)
					},
					{
						label: D("palette.expandAll"),
						disabled: !o.some((e) => a.has(e)),
						action: () => this.#c(o, !1)
					}
				]);
			}), i.push(l), r) continue;
			let u = Li(e, c);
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
					title: D(r ? "palette.expand" : "palette.collapse"),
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
							label: D(r ? "palette.expand" : "palette.collapse"),
							icon: r ? "plus" : "minus",
							action: () => this.#c([t], !r)
						},
						{
							label: D("palette.collapseSubs"),
							disabled: d.every((e) => a.has(e)),
							action: () => this.#c(d, !0)
						},
						{
							label: D("palette.expandSubs"),
							disabled: !d.some((e) => a.has(e)),
							action: () => this.#c(d, !1)
						}
					]);
				}), i.push(o), !r) for (let { def: t, pack: n } of e.items.sort(s)) i.push(this.#l(t, n, !0));
			}
		}
		i.length || i.push(f("p", { class: "ls-empty" }, e.engineError ? D("palette.noEngine") : D(n ? "palette.noMatch" : "palette.empty"))), e.engineError || i.push(f("button", {
			type: "button",
			class: "ls-pal-more",
			onclick: () => e.openMarket()
		}, p("plus"), D("palette.more"))), this.#e.replaceChildren(...i);
	}
}, Ca = 10485760, wa = null, Ta = new class extends t {
	get kind() {
		return wa?.kind ?? null;
	}
	get() {
		return wa ? JSON.parse(JSON.stringify(wa)) : null;
	}
	set(e, t = e) {
		wa = JSON.parse(JSON.stringify(e)), this.emit("change");
		try {
			let { kind: e, content: n, uses: r, consoles: i, resources: a, texts: o } = t, s = `${JSON.stringify({
				format: O.clipboard,
				kind: e,
				content: n,
				uses: r,
				consoles: i,
				resources: a,
				texts: o
			}, null, 2)}\n`;
			s.length <= Ca && navigator.clipboard?.writeText(s).catch(() => {});
		} catch {}
	}
}(), Ea = class {
	el;
	canvas;
	doc;
	name;
	variant = null;
	#e;
	#t = {
		maxBlocks: 200,
		maxLinks: 600
	};
	#n = null;
	constructor(e, t, n, { variant: r = null } = {}) {
		this.#e = e, this.doc = t, this.name = n, this.variant = r, this.#n = Promise.all(this.#i().map((t) => e.ws.doc(t).catch(() => null))).catch(() => null), this.canvas = new ut({
			schema: t,
			catalog: e.catalog,
			lang: E.lang,
			componentOf: (e) => this.componentOf(e),
			labels: {
				error: D("port.error"),
				missing: D("block.missing"),
				run: D("group.run"),
				group: D("group.name"),
				blocks: D("group.blocks"),
				thread: D("group.thread"),
				collapse: D("group.collapse"),
				runOff: D("group.runOff"),
				instead: D("canvas.instead")
			},
			...e.linkDisplay,
			blockClass: (t) => {
				let n = r?.blockClass?.(t.id) ?? "";
				return N.listens("schema.blockClass") ? N.apply("schema.blockClass", n, {
					studio: e,
					editor: this,
					block: t
				}) ?? "" : n;
			},
			clipboard: {
				write: (e) => this.#a(e),
				read: () => this.#o(),
				has: () => Ta.kind === "fragment"
			}
		});
		let i = N.apply("schema.banner", r?.banner ?? null, {
			studio: e,
			editor: this,
			variant: r
		});
		this.el = f("div", { class: `ls-editor ls-schema${r ? " ls-variant" : ""}` }, i instanceof Node ? i : null, this.canvas.el), this.canvas.on("select", () => {
			let t = this.canvas.selection;
			t.blocks.length + t.links.length + t.groups.length && e.reveal("right"), e.inspector.render(), e.refreshBar();
		}), this.canvas.on("open", ({ id: e }) => this.open(e)), this.canvas.on("contextmenu", (e) => this.#l(e)), this.canvas.on("linkDrop", (e) => this.#f(e)), this.canvas.on("view", () => e.renderStatus()), t.on("change", () => {
			e.inspector.render(), e.renderStatus();
		}), this.el.addEventListener("dragover", (e) => {
			e.dataTransfer.types.includes("application/x-logicstudio-item") && (e.preventDefault(), e.dataTransfer.dropEffect = "copy");
		}), this.el.addEventListener("drop", (t) => {
			let n = t.dataTransfer.getData(ji), r = n && e.itemDef(n, "blocks");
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
		return e?.project ? e.windowNames({ extra: !!this.variant }).map((t) => e.windowPath(t)).filter(Boolean) : [];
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
		this.canvas.destroy(), this.variant?.destroy?.();
	}
	place(e, t = null) {
		if (e?.template) return this.insertTemplate(e.template, t), null;
		if (this.doc.data.blocks.length >= this.#t.maxBlocks) return v(this.#e.win, {
			icon: "warning",
			title: D("limit.blocks", { n: this.#t.maxBlocks })
		}), null;
		let n = e?.custom ? this.#e.blockDef(e.custom.type) : e;
		if (!n) return null;
		if (e?.custom && this.#e.ws?.project && H.ensureInProject(this.#e.ws, e.custom.id).catch(() => {}), $r(n.type)) {
			let r = {
				type: n.type,
				config: e.custom ? JSON.parse(JSON.stringify(e.custom.config)) : Object.fromEntries((n.config ?? []).filter((e) => e.default !== void 0).map((e) => [e.key, e.default]))
			};
			return ri(r, String(r.config.script ?? "")), this.canvas.place(n, t, {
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
		let t = this.#e, { tpl: n } = vn(t, e, {
			schemaDoc: this.doc,
			secrets: !0
		}), { tpl: r } = vn(t, e, { schemaDoc: this.doc });
		Ta.set(n, r);
	}
	#o() {
		let e = Ta.kind === "fragment" ? Ta.get() : null;
		return e ? this.#s(Mn(e), e.consoles) : null;
	}
	#s(e, t = []) {
		return this.doc.data.blocks.length + e.blocks.length > this.#t.maxBlocks ? (v(this.#e.win, {
			icon: "warning",
			title: D("limit.blocks", { n: this.#t.maxBlocks })
		}), null) : (An(Tn(this.#e, this.doc, e, t)), e);
	}
	async insertTemplate(e, t = null) {
		if (!this.canvas.readOnly) try {
			let n = await F.read(e.id);
			if (n.kind !== "fragment" && n.kind !== "schema") return;
			await this.#n;
			let r = this.#s(Mn(n), n.consoles);
			r && this.canvas.paste(r, t);
		} catch (e) {
			v(this.#e.win, {
				icon: "error",
				title: D("tpl.useFailed"),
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
		this.hasSelection && Vn(this.#e, {
			kind: "fragment",
			editor: this
		});
	}
	saveAsTemplate() {
		Vn(this.#e, {
			kind: "schema",
			doc: this.doc,
			name: this.name
		});
	}
	#c(e = null) {
		let t = this.canvas.readOnly, n = this.hasSelection;
		return [
			{
				label: D("clip.cut"),
				icon: "cut",
				shortcut: "Ctrl+X",
				disabled: t || !n,
				action: () => this.cut()
			},
			{
				label: D("clip.copy"),
				icon: "copy",
				shortcut: "Ctrl+C",
				disabled: !n,
				action: () => this.copy()
			},
			{
				label: D("clip.paste"),
				icon: "paste",
				shortcut: "Ctrl+V",
				disabled: !this.canvas.canPaste,
				action: () => this.paste(e)
			}
		];
	}
	statusText() {
		return D("status.schema", {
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
			label: D(`align.${e}`),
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
		if ($r(t?.type)) this.#e.openScript(this, e);
		else if (n?.role === "component") {
			let e = this.#e.ws?.project ? this.#e.ws.windowPath(t.config.window) : null;
			e && this.#e.openElement("windows", e);
		}
	}
	#l(e) {
		let t = [], n = this.canvas.selection;
		if (e.kind === "block") {
			let r = this.doc.block(e.id), i = this.#e.blockDef(r?.type);
			t.push(...this.#c()), t.push({
				label: D("menu.duplicate"),
				icon: "copy",
				shortcut: "Ctrl+D",
				action: () => this.canvas.duplicateSelection()
			}), i?.role === "drawing" ? t.push({
				label: D("menu.editText"),
				icon: "pencil",
				disabled: this.canvas.readOnly,
				action: () => this.canvas.editText(e.id)
			}) : t.push({
				label: D("menu.label"),
				icon: "pencil",
				action: () => this.rename(e.id)
			}), i?.role !== "drawing" && t.push({
				label: D("menu.mirror"),
				icon: "mirror",
				disabled: this.canvas.readOnly,
				action: () => this.mirror()
			}), t.push(...this.#u(n.blocks)), n.blocks.length > 1 && !this.canvas.readOnly && t.push({
				label: D("tb.align"),
				icon: "cols",
				items: this.alignItems()
			}), i?.role === "component" && t.push({
				label: D("menu.openWindow"),
				icon: "window",
				action: () => this.open(e.id)
			}), $r(r?.type) && (t.push({
				label: D("script.edit"),
				icon: "code",
				action: () => this.open(e.id)
			}), t.push({
				label: D("custom.saveAs"),
				icon: "save",
				action: () => Si(this.#e, this.doc, e.id)
			})), t.push({
				label: D("tpl.saveSelection"),
				icon: "template",
				action: () => this.saveSelectionAsTemplate()
			}), t.push({
				label: D("menu.docs"),
				icon: "help",
				shortcut: "F1",
				action: () => this.#e.showDoc(ca(this.#e, r, (e) => this.componentOf(e)))
			}), t.push("-"), t.push({
				label: D(n.blocks.length > 1 ? "menu.removeBlocks" : "menu.removeBlock", { n: n.blocks.length }),
				icon: "trash",
				danger: !0,
				shortcut: "Canc",
				action: () => this.canvas.removeSelection()
			});
		} else e.kind === "group" ? (t.push(...this.#c()), t.push("-"), t.push(...this.#d(e.id))) : e.kind === "link" ? (t.push({
			label: D("menu.docs"),
			icon: "help",
			action: () => this.#e.showDoc("ide/links")
		}), t.push("-"), t.push({
			label: D("menu.removeLink"),
			icon: "trash",
			danger: !0,
			shortcut: "Canc",
			action: () => this.canvas.removeSelection()
		})) : (t.push({
			label: D("menu.addHere"),
			icon: "plus",
			action: () => this.#f({
				world: e.world,
				clientX: e.clientX,
				clientY: e.clientY
			})
		}), t.push({
			label: D("clip.pasteHere"),
			icon: "paste",
			shortcut: "Ctrl+V",
			disabled: !this.canvas.canPaste,
			action: () => this.paste(e.world)
		}), t.push({
			label: D("menu.selectAll"),
			shortcut: "Ctrl+A",
			action: () => this.canvas.selectAll()
		}), t.push({
			label: D("tb.fit"),
			icon: "fit",
			action: () => this.canvas.fit()
		}), t.push("-"), t.push({
			label: D("menu.docsSchema"),
			icon: "help",
			shortcut: "F1",
			action: () => this.#e.showDoc("ide/schemas")
		}));
		let r = e.kind === "block" ? this.doc.block(e.id) : null, i = N.apply("schema.blockMenu", t, {
			studio: this.#e,
			editor: this,
			kind: e.kind ?? "canvas",
			block: r,
			def: r ? this.#e.blockDef(r.type) : null,
			link: e.link ?? null,
			group: e.kind === "group" ? e.id : null,
			world: e.world ?? null
		});
		b(e.clientX, e.clientY, Array.isArray(i) ? i : t);
	}
	labelTarget() {
		let e = this.canvas.selection.blocks, t = e.length === 1 ? this.doc.block(e[0]) : null;
		return t && this.#e.blockDef(t.type)?.role !== "drawing" ? t.id : null;
	}
	freeSelected() {
		return this.canvas.selection.blocks.filter((e) => !this.doc.groupOf(e));
	}
	#u(e) {
		if (this.canvas.readOnly) return [];
		let t = e.filter((e) => !this.doc.groupOf(e)), n = [];
		if (t.length) {
			n.push({
				label: D("group.make"),
				icon: "group",
				shortcut: "Ctrl+G",
				action: () => this.canvas.groupSelection()
			});
			let e = this.doc.groups;
			e.length && n.push({
				label: D("group.addTo"),
				icon: "group",
				items: e.map((e) => ({
					label: e.name,
					action: () => this.doc.addToGroup(e.id, t)
				}))
			});
		}
		return t.length < e.length && n.push({
			label: D("group.takeOut"),
			icon: "arrowLeft",
			action: () => this.doc.removeFromGroup(e)
		}), n;
	}
	#d(e) {
		let t = this.doc.group(e);
		if (!t) return [];
		let n = this.canvas.readOnly;
		return [
			{
				label: D(t.collapsed ? "group.expand" : "group.collapse"),
				icon: t.collapsed ? "plus" : "minus",
				disabled: n,
				action: () => this.doc.setGroup(e, { collapsed: !t.collapsed })
			},
			{
				label: D("group.rename"),
				icon: "pencil",
				disabled: n,
				action: () => this.renameGroup(e)
			},
			{
				label: D("group.threadToggle"),
				icon: t.thread ? "check" : "chip",
				disabled: n,
				action: () => this.doc.setGroup(e, { thread: !t.thread })
			},
			{
				label: D("menu.duplicate"),
				icon: "copy",
				shortcut: "Ctrl+D",
				disabled: n,
				action: () => this.canvas.duplicateSelection()
			},
			{
				label: D("group.ungroup"),
				icon: "group",
				shortcut: "Ctrl+Shift+G",
				disabled: n,
				action: () => this.canvas.ungroupSelection()
			},
			{
				label: D("tpl.saveSelection"),
				icon: "template",
				action: () => this.saveSelectionAsTemplate()
			},
			{
				label: D("menu.docs"),
				icon: "help",
				shortcut: "F1",
				action: () => this.#e.showDoc("ide/groups")
			},
			"-",
			{
				label: D("group.remove"),
				icon: "trash",
				danger: !0,
				shortcut: "Canc",
				disabled: n,
				action: () => this.canvas.removeSelection()
			}
		];
	}
	async renameGroup(e) {
		let t = this.doc.group(e), n = await v(this.#e.win, {
			icon: "pencil",
			title: D("group.rename"),
			fields: [{
				name: "name",
				label: D("inspector.name"),
				value: t?.name ?? "",
				maxLength: 80
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("common.ok"),
				primary: !0
			}]
		});
		n?.button === "ok" && String(n.values.name ?? "").trim() && this.doc.setGroup(e, { name: String(n.values.name) });
	}
	async rename(e) {
		let t = this.doc.block(e), n = await v(this.#e.win, {
			icon: "pencil",
			title: D("menu.label"),
			text: D("menu.labelText"),
			fields: [{
				name: "label",
				label: D("inspector.label"),
				value: t?.label ?? "",
				maxLength: 80
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("common.ok"),
				primary: !0
			}]
		});
		n?.button === "ok" && this.doc.setLabel(e, String(n.values.label ?? "").trim());
	}
	#f({ from: e = null, world: t, clientX: n, clientY: r }) {
		let i = this.#e, a = null;
		if (e) {
			let t = this.doc.block(e[0]), n = i.blockDef(t?.type);
			a = n ? be(t, n).outputs.find((t) => t.name === e[1])?.type ?? "any" : "any";
		}
		let o = this.#p(t, e && {
			from: e,
			fromType: a
		});
		o.length && b(n, r, o);
	}
	#p(e, t) {
		let n = this.#e, { from: r = null, fromType: i = null } = t ?? {}, a = (n.catalog?.packages ?? []).flatMap((e) => e.blocks).filter((e) => (!e.role || e.role === "schemaOut") && (!e.testOnly || this.variant?.testBlocks)).filter((e) => !r || e.inputs.some((e) => Oe(i, e.type ?? "any"))), o = /* @__PURE__ */ new Map();
		for (let e of a) (o.get(e.category) ?? o.set(e.category, []).get(e.category)).push(e);
		return [...o].map(([t, a]) => ({
			label: D(`cat.blocks.${t}`) ?? t,
			items: a.sort((e, t) => n.label(e).localeCompare(n.label(t))).map((t) => ({
				label: n.label(t),
				icon: t.icon,
				action: () => {
					let n = this.place(t, e);
					if (!n || !r) return;
					let a = t.inputs.find((e) => Oe(i, e.type ?? "any"));
					a && this.doc.connect(r, [n, a.name]);
				}
			}))
		}));
	}
	linksOf(e) {
		let t = new Set(e);
		return this.doc.data.links.filter((e) => t.has(e.from[0]) || t.has(e.to[0])).map(Ne);
	}
}, Da = 400, Oa = "  ", ka = class {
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
			"aria-label": D("script.editor")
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
		return ei(this.block?.type) ?? "ls";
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
		clearTimeout(this.#s), this.#s = setTimeout(() => this.#p(), Da);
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
			ri(r, e, { limit: t });
			let a = ii(i, r.added);
			if (a.length) {
				let e = new Set(a.filter((e) => e.side === "inputs").map((e) => e.id)), t = new Set(a.filter((e) => e.side === "outputs").map((e) => e.id));
				n.links = n.links.filter((n) => !(n.to[0] === this.blockId && e.has(n.to[1])) && !(n.from[0] === this.blockId && t.has(n.from[1])));
			}
		}), this.#g();
	}
	#m() {
		let e = this.#t.value, t = [], n = 0;
		for (let r of Yr(e, { lang: this.kind })) r.from > n && t.push(document.createTextNode(e.slice(n, r.from))), t.push(f("span", { class: `tk-${r.kind}` }, e.slice(r.from, r.to))), n = r.to;
		n < e.length && t.push(document.createTextNode(e.slice(n))), t.push(document.createTextNode("\n")), this.#n.replaceChildren(...t);
		let r = e.split("\n").length;
		this.#r.childElementCount !== r && this.#r.replaceChildren(...Array.from({ length: r }, (e, t) => f("div", {}, String(t + 1)))), this.#h(), this.#_();
	}
	#h() {
		this.#n.scrollTop = this.#t.scrollTop, this.#n.scrollLeft = this.#t.scrollLeft, this.#r.scrollTop = this.#t.scrollTop;
	}
	#g() {
		let e = this.#t.value, t = this.kind === "ls" ? Hr(e, { lang: E.lang }).errors : br(e, {
			lang: "lua",
			messages: E.lang
		}).errors;
		this.errors = t;
		let n = new Set(t.map((e) => e.line));
		[...this.#r.children].forEach((e, t) => e.classList.toggle("err", n.has(t + 1))), this.#i.replaceChildren(...t.length ? t.slice(0, 20).map((e) => f("button", {
			type: "button",
			class: "ls-code-err",
			onclick: () => this.goTo(e.line, e.col)
		}, p("warning"), f("span", {}, D("script.line", { line: e.line })), f("span", {}, e.text ?? e.message))) : [f("span", { class: "ls-hint" }, p("check"), this.kind === "ls" ? D("script.ok") : D("script.okLua"))]), this.#_(), this.#e.renderStatus?.();
	}
	#_() {
		let e = this.#t.value.slice(0, this.#t.selectionStart), t = e.split("\n").length, n = e.length - e.lastIndexOf("\n"), r = this.errors?.length ?? 0;
		this.#o.replaceChildren(f("span", {}, D("script.pos", {
			line: t,
			col: n
		})), f("span", {}, this.kind === "ls" ? "Logic Script" : "Lua 5.4"), f("span", { class: r ? "err" : "" }, r ? D("script.problems", { n: r }) : D("script.noProblems")));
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
		let o = br(t, { lang: this.kind }), s = new Set([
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
		else if (e.key === "Tab" && !e.ctrlKey && !e.altKey) e.preventDefault(), this.#y(Oa);
		else if (e.key === "Enter" && !e.ctrlKey && !e.altKey) {
			e.preventDefault();
			let t = this.#t.value.slice(0, this.#t.selectionStart), n = t.slice(t.lastIndexOf("\n") + 1), r = n.match(/^\s*/)[0], i = /\{\s*$/.test(n) || this.kind === "lua" && /\b(then|do|function\b.*\))\s*$/.test(n);
			this.#y(`\n${r}${i ? Oa : ""}`);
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
			...n ? {} : Ur(this.#t.value),
			...br(this.#t.value, { lang: this.kind })
		}, i = [], a = (e, t) => i.push({
			value: e,
			note: t
		});
		e === "in." || e === "input." || n && e === "on." ? r.inputs.forEach((t) => a(`${e}${t.name}`, D("script.kind.input", { type: t.type }))) : e === "out." || e === "output." ? r.outputs.forEach((t) => a(`${e}${t.name}`, D("script.kind.output", { type: t.type }))) : e === "param." ? r.params.forEach((e) => a(`param.${e.name}`, D("script.kind.param", { type: e.type }))) : (n || (r.inputs.forEach((e) => a(`in.${e.name}`, D("script.kind.input", { type: e.type }))), r.outputs.forEach((e) => a(`out.${e.name}`, D("script.kind.output", { type: e.type }))), r.params.forEach((e) => a(e.name, D("script.kind.param", { type: e.type })))), (r.states ?? []).forEach((e) => a(typeof e == "string" ? e : e.name, D("script.kind.state"))), (r.locals ?? []).forEach((e) => a(typeof e == "string" ? e : e.name, D("script.kind.local"))), (r.functions ?? []).forEach((e) => a(e.name, `fn(${[].concat(e.args ?? []).join(", ")})`)), n || (kr.forEach((e) => a(e.name, `${e.name}(${e.args ?? ""}) — ${e[E.lang] ?? e.en ?? ""}`)), Zn.forEach((e) => a(e, D("script.kind.keyword")))));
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
}, Aa = Object.freeze({
	toggle: se,
	checkbox: u,
	selectField: x,
	segmented: ne,
	radios: ee,
	swatches: oe,
	slider: ae,
	textField: w,
	actionButton: o,
	busyButton: c
}), ja = class extends t {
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
		if (!n) return i.classList.add("lui-missing"), i.append(f("span", {}, p("warning"), e.type)), i;
		let a = {
			node: e,
			def: n,
			el: i,
			listeners: /* @__PURE__ */ new Map(),
			last: t?.get(e.id) ?? /* @__PURE__ */ new Map()
		};
		this.#o.set(e.id, a);
		let o = this, s = Object.freeze(Na(n, e.props)), c = Object.freeze({
			id: e.id,
			props: s,
			lang: this.#n,
			design: this.#a === "design",
			mode: this.#a,
			t: (e) => this.#u(e),
			h: f,
			icon: p,
			controls: Aa,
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
			i.classList.add("lui-missing"), i.append(f("span", {}, p("error"), `${e.type}: ${t.message}`));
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
function Ma(e) {
	let t = {};
	for (let n of e.props ?? []) n.default !== void 0 && (t[n.key] = n.default);
	return t;
}
function Na(e, t) {
	let n = Ma(e), r = t && typeof t == "object" ? t : {};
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
var Pa = class extends t {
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
}, Fa = new Intl.DateTimeFormat(void 0, {
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit"
}), Ia = class {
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
			hint: D("liveConsole.hint"),
			kinds: {
				text: D("liveConsole.text"),
				number: D("liveConsole.number"),
				bool: D("liveConsole.bool"),
				key: D("liveConsole.key")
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
			"aria-label": D("liveConsole.answer")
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
		this.#e.replaceChildren(...n.slice(-1e3).map(({ l: t, c: n }) => f("div", { class: `lgcon-line ${t.level}` }, f("span", { class: "t" }, Fa.format(t.at)), e && !n.main ? f("span", {
			class: "src",
			style: `background:${n.color || "#6b7280"}`
		}, n.name) : null, t.text.endsWith("\n") ? `${t.text}\n` : t.text))), this.#l && this.#d();
		let r = this.#f();
		this.#t.hidden = !r, r && (this.#r.textContent = `${e && !r.main ? `[${r.name}] ` : ""}${r.ask.prompt || ""} ›`, this.#n.type = r.ask.secret ? "password" : "text", this.#n.placeholder = r.ask.fallback !== null && r.ask.fallback !== void 0 ? String(r.ask.fallback) : "", this.#i.textContent = `${this.#s.hint} · ${this.#s.kinds[r.ask.kind] ?? r.ask.kind}`);
	}
};
// app/fields.js
function La({ value: e = "", onChange: t, rows: n = 3, maxLength: r = 2e3, mono: i = !1, className: a = "", label: o } = {}) {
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
function Ra({ value: e = "", onChange: t } = {}) {
	let n = String(e ?? ""), r = /^#[0-9a-f]{6}$/i.test(n) ? n : /^#[0-9a-f]{3}$/i.test(n) ? `#${[...n.slice(1)].map((e) => e + e).join("")}` : "#808080", i = f("input", {
		type: "color",
		class: "ls-color-pick",
		title: D("field.pickColor"),
		"aria-label": D("field.pickColor")
	});
	i.value = r;
	let a = w({
		value: n,
		placeholder: D("field.themeColor"),
		maxLength: 60,
		onChange: (e) => t?.(e.trim())
	});
	return i.addEventListener("change", () => {
		a.value = i.value, t?.(i.value);
	}), f("div", { class: "ls-color" }, i, a);
}
// app/componentPorts.js
function za(e, t, n) {
	return Math.min(t?.grow?.[n]?.max ?? 0, e.limits?.maxAddedPorts ?? 32);
}
function Ba(e, t) {
	let n = e.ws, r = n?.project ? n.windowPath(t) : null;
	return r ? n.loaded(r) : null;
}
function Va(e) {
	for (let t of e.tabs ?? []) t.kind === "schema" && t.view?.canvas?.refresh(!0);
	e.inspector.render();
}
function Ha(e, t, n, r, { disabled: i = !1 } = {}) {
	let a = [];
	for (let s of ["inputs", "outputs"]) {
		if (!r?.grow?.[s]) continue;
		let c = n.added?.[s]?.length ?? 0, l = za(e, r, s);
		a.push(o({
			label: D(s === "inputs" ? "inspector.addInput" : "inspector.addOutput"),
			icon: p("plus"),
			primary: !0,
			disabled: i || c >= l,
			onClick: () => {
				try {
					t.addPort(n.id, r, s, {
						limit: l,
						lang: E.lang
					});
				} catch (t) {
					v(e.win, {
						icon: "warning",
						title: t.message
					});
					return;
				}
				Va(e);
			}
		})), a.push(f("span", { class: "ls-hint" }, D("inspector.addedCount", {
			n: c,
			max: l
		})));
	}
	return a.length ? [f("div", { class: "ls-insp-acts col" }, ...a), f("p", { class: "ls-hint" }, D("inspector.componentPortsHint"))] : [];
}
function Ua(e, t, n, r, i, a, { disabled: o = !1 } = {}) {
	return r?.grow?.[i]?.name === "user" ? w({
		value: a.label,
		maxLength: 60,
		className: "ls-port-name",
		disabled: o,
		onChange: (r) => {
			t.renamePort(n.id, i, a.name, r), Va(e);
		}
	}) : f("span", { class: "added" }, a.label);
}
function Wa(e, t, n, r, i, a, { disabled: o = !1 } = {}) {
	return f("button", {
		type: "button",
		class: "ls-link-btn danger",
		disabled: o,
		onclick: () => Ga(e, t, n, r, i, a)
	}, D("inspector.removePort"));
}
async function Ga(e, t, n, r, i, a) {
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
	if (c && await v(e.win, {
		icon: "warning",
		title: D("inspector.removeQ", { name: a.label }),
		text: D("inspector.componentRemoveLinks", { n: c }),
		buttons: ["cancel", {
			value: "ok",
			label: D("inspector.removePort"),
			danger: !0
		}]
	}) !== "ok") return;
	let l = i === "inputs" ? "in" : "out";
	for (let { doc: e, block: t, links: n } of s) {
		n.length && e.disconnect(n);
		let r = e.groupOf?.(t);
		r?.expose.some((e) => e.block === t && e.side === l && e.port === a.name) && e.setExposed(r.id, t, l, a.name, !1);
	}
	t.removePort(r.id, i, a.name), Va(e);
}
function Ka(e, t) {
	return !e || typeof e != "object" || Object.entries(e).every(([e, n]) => {
		let r = t(e);
		return Array.isArray(n) ? n.includes(r) : r === n;
	});
}
function qa(e) {
	return e.classList.add("ls-off"), e.inert = !0, e;
}
function Ja(e, t, n, r) {
	let i = e.label(t), a = (e) => f("label", { class: "ls-field" }, f("span", {}, i), e);
	switch (t.type) {
		case "checkbox": return f("div", { class: "ls-field" }, u({
			value: !!n,
			label: i,
			onChange: r
		}));
		case "number": return a(w({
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
		case "color": return a(Ra({
			value: n ?? "",
			onChange: (e) => r(e === "" ? void 0 : e)
		}));
		default: return a(w({
			value: n ?? "",
			maxLength: 2e3,
			onChange: r
		}));
	}
}
var Ya = (e, t) => (e?.grow?.[t]?.props ?? []).length > 0;
function Xa(e, t, n, r, i, a) {
	let o = r?.grow?.[i]?.props ?? [], s = n.added?.[i]?.find((e) => e.id === a);
	if (!o.length || !s) return [];
	let c = (e) => s.props?.[e] ?? o.find((t) => t.key === e)?.default;
	return o.filter((e) => Ka(e.when, c)).map((r) => {
		let o = Ja(e, r, c(r.key), (e) => t.setPortProp(n.id, i, a, r.key, e));
		return Ka(r.enabledWhen, c) ? o : qa(o);
	});
}
function Za(e, t) {
	let n = D(e ? "inspector.portSettingsClose" : "inspector.portSettings");
	return f("button", {
		type: "button",
		class: `ls-port-gear${e ? " on" : ""}`,
		title: n,
		"aria-label": n,
		"aria-expanded": String(e),
		onclick: t
	}, p("gear"));
}
// app/windowEditor.js
var Qa = 30, $a = {
	w: 160,
	h: 120
}, eo = 4e3, to = [
	"e",
	"s",
	"se"
], no = [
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
], ro = class {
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
		return !e?.project || this.name in e.project.data.windows ? null : e.extraWindows().find((e) => e.name === this.name) ?? null;
	}
	destroy() {
		this.#r?.destroy();
	}
	show() {
		this.#t.focus({ preventScroll: !0 });
	}
	statusText() {
		let e = this.doc.components((e) => this.#e.componentDef(e)).length;
		return D("status.window", {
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
		return (this.#e.ws?.project?.data.texts ?? {})[E.lang] ?? {};
	}
	render() {
		let e = this.#e, t = this.doc.data, n = this.#i === "design" ? "design" : this.#o ? "live" : "preview";
		this.#r?.destroy(), this.#l.splice(0).forEach((e) => URL.revokeObjectURL(e)), this.#r = new ja({
			window: t,
			components: e.components ?? /* @__PURE__ */ new Map(),
			lang: E.lang,
			texts: this.#m(),
			host: this.#h(),
			mode: n
		}), n === "live" && this.#p(this.#r, this.name), this.#r.on("action", ({ action: e }) => this.#g(e)), this.#n.style.width = `${t.size.w}px`, this.#n.style.height = `${t.size.h + Qa}px`;
		let r = [
			t.state === "maximized" && f("span", {
				class: "ls-wflag",
				title: D("window.state")
			}, p("max"), D("window.state.maximized")),
			t.modal && f("span", {
				class: "ls-wflag",
				title: D("window.modalHint")
			}, p("lock"), D("window.flag.modal")),
			t.onTop && f("span", {
				class: "ls-wflag",
				title: D("window.onTop")
			}, p("star"), D("window.flag.onTop"))
		].filter(Boolean);
		this.#n.replaceChildren(f("div", { class: "ls-wtitle" }, p("window"), f("span", {}, t.title || this.name), ...r, f("span", { class: "sp" }), f("i"), f("i"), f("i")), f("div", { class: "ls-wbody" }, this.#r.el), ...to.map((e) => f("div", {
			class: `ls-wresize ${e}`,
			dataset: { edge: e },
			title: D("window.resize")
		}))), this.#a && this.#r.elementOf(this.#a)?.classList.add("lui-sel");
	}
	#h() {
		let e = this.#e;
		return {
			chartPoints: e.limits?.chartPoints,
			consoleView: (t) => e.runner.consoles ? new Ia(e.runner.consoles, { console: t }).el : null,
			resourceUrl: async (t) => {
				let n = e.ws?.nodeAt?.(String(t).replace(/^\/+/, ""));
				if (!n || n.type !== "file") return null;
				let r = URL.createObjectURL(await d.readBlob(n.id));
				return this.#l.push(r), r;
			},
			pickFile: async ({ kind: t, exts: n }) => {
				let r = await de(e.openWindow, {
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
			subtitle: D("window.previewOf"),
			icon: "window",
			width: i.size.w,
			height: i.size.h + Qa,
			minWidth: Math.min(320, i.size.w),
			minHeight: Math.min(200, i.size.h + Qa),
			resizable: i.size.resizable !== !1,
			modal: i.modal === !0,
			onTop: i.onTop === !0
		}), s = new ja({
			window: r.data,
			components: t.components,
			lang: E.lang,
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
		if (this.doc.nodes().length > n) return v(this.#e.win, {
			icon: "warning",
			title: D("limit.components", { n })
		}), null;
		let { parent: r, index: i } = t ?? this.#v(), a = (e.type, {});
		try {
			let n = this.doc.add(e, r, i, a);
			return t?.layout && this.doc.setLayout(n, t.layout), this.select(n), e.container || this.#E(n, e), n;
		} catch (e) {
			return v(this.#e.win, {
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
					label: D("menu.openObject"),
					icon: "blocks",
					action: () => this.openObject(r)
				}) : e.length && a.push({
					label: D("menu.openObject"),
					icon: "blocks",
					items: e.map((e) => ({
						label: e.schema,
						action: () => this.openObject(r, e.schema)
					}))
				}), a.push("-"), a.push({
					label: D("clip.cut"),
					icon: "cut",
					shortcut: "Ctrl+X",
					action: () => this.cut()
				}), a.push({
					label: D("clip.copy"),
					icon: "copy",
					shortcut: "Ctrl+C",
					action: () => this.copy()
				}), a.push({
					label: D("clip.paste"),
					icon: "paste",
					shortcut: "Ctrl+V",
					disabled: !this.canPaste,
					action: () => this.paste()
				}), a.push("-"), a.push({
					label: D("tpl.saveAs"),
					icon: "template",
					action: () => this.saveComponentAsTemplate(r)
				}), a.push({
					label: D("menu.docs"),
					icon: "help",
					shortcut: "F1",
					action: () => this.#e.showDoc(i.type)
				}), a.push("-"), a.push({
					label: D("window.remove"),
					icon: "trash",
					danger: !0,
					shortcut: "Canc",
					action: () => this.remove(r)
				});
			} else a.push({
				label: D("clip.paste"),
				icon: "paste",
				shortcut: "Ctrl+V",
				disabled: !this.canPaste,
				action: () => this.paste()
			}), a.push({
				label: D("tpl.saveWindow"),
				icon: "template",
				action: () => this.saveAsTemplate()
			}), a.push("-"), a.push({
				label: D("menu.docsWindow"),
				icon: "help",
				shortcut: "F1",
				action: () => this.#e.showDoc("ide/windows")
			});
			let o = (n ?? e).getBoundingClientRect();
			b(t.clientX || o.left + 20, t.clientY || o.top + 20, a);
		}), e.addEventListener("keydown", (e) => {
			if (this.#i !== "design" || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
			let t = (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey, n = e.key.toLowerCase(), r = (e) => e.catch((e) => v(this.#e.win, {
				icon: "error",
				title: D("tpl.useFailed"),
				text: e.message
			}));
			t && n === "v" ? (e.preventDefault(), r(this.paste())) : this.#a && (t && n === "c" ? (e.preventDefault(), r(this.copy())) : t && n === "x" ? (e.preventDefault(), r(this.cut())) : e.key === "Delete" || e.key === "Backspace" ? (e.preventDefault(), this.remove(this.#a)) : e.key === "Escape" && this.select(null));
		}), e.addEventListener("dragover", (e) => {
			e.dataTransfer.types.includes("application/x-logicstudio-item") && this.#i === "design" && (e.preventDefault(), e.dataTransfer.dropEffect = "copy", this.#x(e.clientX, e.clientY, null));
		}), e.addEventListener("dragleave", (t) => {
			e.contains(t.relatedTarget) || this.#S();
		}), e.addEventListener("drop", (e) => {
			let t = e.dataTransfer.getData(ji), n = t && this.#e.itemDef(t, "components"), r = this.#c;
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
		let p = (e, t) => Math.max(t, Math.min(eo, Math.round(e))), m = (e) => {
			t.includes("e") && (c = p(i + (e.clientX - o) / r, $a.w)), t.includes("s") && (l = p(a + (e.clientY - s) / r, $a.h)), n.style.width = `${c}px`, n.style.height = `${l + Qa}px`, d.textContent = `${c} × ${l}`;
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
		if (a.length && (await v(this.#e.win, {
			icon: "warning",
			title: D("window.removeQ"),
			text: D("window.removeLinked", { list: a.map((e) => D(e.links === 1 ? "window.linkedOne" : "window.linkedMany", {
				schema: e.schema,
				n: e.links
			})).join(", ") }),
			buttons: ["cancel", {
				value: "ok",
				label: D("explorer.remove"),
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
		let { tpl: t } = await yn(this.#e, e, { kind: "windowPart" });
		return t.from = {
			window: this.name,
			project: this.#e.ws?.folder ?? null
		}, Ta.set(t), this.#e.refreshBar(), t;
	}
	async cut() {
		let e = this.#a;
		await this.copy() && (this.doc.remove([e]), this.select(null));
	}
	get canPaste() {
		return this.#i === "design" && Ta.kind === "windowPart";
	}
	async paste(e = null) {
		this.canPaste && await this.#C(Ta.get(), e ?? this.#v());
	}
	async insertTemplate(e, t = null) {
		this.#i !== "design" && this.setMode("design");
		try {
			let n = await F.read(e.id);
			if (n.kind !== "window" && n.kind !== "windowPart") return;
			await this.#C(n, t ?? this.#v());
		} catch (e) {
			v(this.#e.win, {
				icon: "error",
				title: D("tpl.useFailed"),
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
			v(n.win, {
				icon: "warning",
				title: D("limit.components", { n: o })
			});
			return;
		}
		if (!Ie.parse({
			format: this.doc.data.format,
			root: {
				id: "root",
				type: "ui.column",
				children: [r]
			}
		}).data.root.children?.length) return;
		let s = await Dn(n, r, e, { windowName: this.name }), c = this.doc.find(t.parent)?.node;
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
			v(n.win, {
				icon: "warning",
				title: e.message
			});
			return;
		}
		An(s);
	}
	saveAsTemplate() {
		Vn(this.#e, {
			kind: "window",
			doc: this.doc,
			name: this.name
		});
	}
	saveComponentAsTemplate(e = this.#a) {
		e && Vn(this.#e, {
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
		let a = Object.keys(r.project.data.schemas), o = "/new", s = await v(n.win, {
			icon: "blocks",
			title: D("window.askTitle", { name: n.label(t) }),
			text: D("window.askText"),
			fields: [{
				name: "schema",
				type: "select",
				label: D("window.inSchema"),
				value: a.includes(this.#u) ? this.#u : a[0] ?? o,
				options: [...a, {
					value: o,
					label: D("window.newSchema")
				}]
			}],
			buttons: [{
				value: "cancel",
				label: D("window.later")
			}, {
				value: "ok",
				label: D("window.makeObject"),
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
				v(n.win, {
					icon: "error",
					title: D("explorer.failed"),
					text: e.message
				});
			}
		}
	}
	async #D() {
		let e = this.#e, t = e.ws, n = t.groups.find((e) => e.key === "schemas")?.folder, r = await v(e.win, {
			icon: "blocks",
			title: D("explorer.new.schemas"),
			fields: [{
				name: "name",
				label: D("explorer.name"),
				value: this.name,
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: D("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("common.create"),
				primary: !0
			}],
			validate: (e) => String(e.name).trim() in t.project.data.schemas ? D("ws.nameTaken", { name: String(e.name).trim() }) : !0
		});
		if (r?.button !== "ok" || !n) return null;
		try {
			let e = await t.createElement("schemas", n, r.values.name);
			return t.nameOf("schemas", e);
		} catch (t) {
			return v(e.win, {
				icon: "error",
				title: D("explorer.failed"),
				text: t.message
			}), null;
		}
	}
	inspector() {
		let e = this.#e, t = (e) => f("h5", { class: "ls-sec" }, e), n = (e, t) => f("label", { class: "ls-field" }, f("span", {}, e), t);
		if (!this.#a) {
			let e = this.doc.data;
			return [
				t(D("window.window")),
				n(D("window.title"), w({
					value: e.title,
					maxLength: 120,
					onChange: (e) => this.doc.setTitle(e)
				})),
				n(D("window.width"), w({
					type: "number",
					value: e.size.w,
					min: $a.w,
					max: eo,
					onChange: (e) => this.doc.setSize({ w: Math.min(eo, Math.max($a.w, Number(e) || 480)) })
				})),
				n(D("window.height"), w({
					type: "number",
					value: e.size.h,
					min: $a.h,
					max: eo,
					onChange: (e) => this.doc.setSize({ h: Math.min(eo, Math.max($a.h, Number(e) || 360)) })
				})),
				f("p", { class: "ls-hint" }, D("window.resizeHint")),
				f("div", { class: "ls-field" }, u({
					value: e.size.resizable !== !1,
					label: D("window.resizable"),
					onChange: (e) => this.doc.setSize({ resizable: e })
				})),
				t(D("window.opening")),
				n(D("window.state"), x({
					value: e.state ?? "normal",
					options: ["normal", "maximized"].map((e) => ({
						value: e,
						label: D(`window.state.${e}`)
					})),
					onChange: (e) => this.doc.setOptions({ state: e })
				})),
				f("div", { class: "ls-field" }, u({
					value: e.modal === !0,
					label: D("window.modal"),
					onChange: (e) => this.doc.setOptions({ modal: e })
				})),
				f("p", { class: "ls-hint" }, D("window.modalHint")),
				f("div", { class: "ls-field" }, u({
					value: e.onTop === !0,
					label: D("window.onTop"),
					onChange: (e) => this.doc.setOptions({ onTop: e })
				})),
				t(D("window.opens")),
				f("p", { class: "ls-hint" }, this.#O()),
				f("p", { class: "ls-hint" }, D("window.hint"))
			];
		}
		let r = this.doc.find(this.#a);
		if (!r) return [];
		let i = r.node, a = e.componentDef(i.type);
		if (!a) return [f("p", { class: "ls-insp-note warn" }, D("window.missing", { type: i.type }))];
		let s = [f("div", { class: "ls-insp-h cat-ui" }, p(a.icon ?? "window"), f("b", {}, e.label(a)), f("span", {
			class: "ls-hint mono",
			style: "margin-left:auto"
		}, i.id), ma(e, a.type))];
		(a.props ?? []).length && s.push(t(D("inspector.settings")));
		let c = (e) => i.props?.[e] ?? a.props.find((t) => t.key === e)?.default;
		for (let e of a.props ?? []) {
			if (!Ka(e.when, c)) continue;
			let t = this.#k(i, e);
			s.push(Ka(e.enabledWhen, c) ? t : qa(t));
		}
		if (!a.container) {
			let r = be(i, a, {
				lang: E.lang,
				component: {
					def: a,
					added: i.added ?? {
						inputs: [],
						outputs: []
					}
				}
			});
			s.push(t(D("inspector.ports")));
			let c = (t, n) => {
				let r = `${i.id}/${t}/${n.name}`, o = n.added && Ya(a, t), s = o && this.#d.has(r), c = f("tr", {}, f("td", { class: "nm" }, f("i", { class: `ls-dotc t-${n.type}` }), n.added ? Ua(e, this.doc, i, a, t, n) : n.label), f("td", { class: "ty" }, `${t === "inputs" ? "←" : "→"} ${D(`type.${n.type}`)}`), f("td", { class: "acts" }, o ? Za(s, () => {
					s ? this.#d.delete(r) : this.#d.add(r), e.inspector.render();
				}) : null, n.added ? Wa(e, this.doc, this.name, i, t, n) : null));
				return s ? [c, f("tr", { class: "ls-port-settings" }, f("td", { colspan: "3" }, f("div", { class: "ls-port-panel" }, ...Xa(e, this.doc, i, a, t, n.name))))] : [c];
			};
			s.push(f("table", { class: "ls-ports" }, ...r.inputs.flatMap((e) => c("inputs", e)), ...r.outputs.filter((e) => !e.error).flatMap((e) => c("outputs", e)))), s.push(...Ha(e, this.doc, i, a)), s.push(f("p", { class: "ls-hint" }, D("window.portsHint"))), s.push(t(D("window.object")));
			let l = this.objectsOf(i.id), u = e.ws;
			for (let e of l) s.push(f("div", { class: "ls-port-line" }, p("blocks"), f("span", {}, `${e.schema} › ${e.block}`), f("button", {
				type: "button",
				class: "ls-obj-open",
				title: D("window.openObject"),
				"aria-label": D("window.openObject"),
				onclick: () => this.openObject(i.id, e.schema)
			}, p("open"))));
			let d = u?.project ? this.#f : null;
			if (d) d.hint && s.push(f("p", { class: "ls-hint" }, d.hint));
			else if (u?.project) {
				let e = Object.keys(u.project.data.schemas).filter((e) => !l.some((t) => t.schema === e));
				if (l.length || s.push(f("p", { class: "ls-hint" }, D("window.noObject"))), e.length) {
					let t = e.includes(this.#u) ? this.#u : e[0];
					s.push(n(D(l.length ? "window.inOtherSchema" : "window.inSchema"), x({
						value: t,
						options: e,
						onChange: (e) => {
							t = e;
						}
					}))), s.push(f("div", { class: "ls-insp-acts" }, o({
						label: D(l.length ? "window.makeObjectToo" : "window.makeObject"),
						icon: p("plus"),
						primary: !l.length,
						onClick: () => {
							this.#u = t, this.#T(i.id, t);
						}
					})));
				}
			}
		}
		return s.push(f("div", { class: "ls-insp-acts" }, o({
			label: D("window.remove"),
			icon: p("trash"),
			danger: !0,
			onClick: () => this.remove(i.id)
		}))), s;
	}
	#O() {
		let e = this.#e.ws?.project?.data;
		if (!e) return "";
		if (e.main === this.name) return D("entry.main");
		let t = e.entrypoints?.[this.name];
		return D(t ? `entry.${t.kind}` : "entry.none");
	}
	#k(e, t) {
		let n = this.#e, r = e.props?.[t.key] ?? t.default, i = (n) => this.doc.setProp(e.id, t.key, n), a = n.label(t), o = (e) => f("label", { class: "ls-field" }, f("span", {}, a), e);
		switch (t.type) {
			case "checkbox": return f("div", { class: "ls-field" }, u({
				value: !!r,
				label: a,
				onChange: i
			}));
			case "number": return o(w({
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
					label: io(t.key, e)
				}),
				onChange: i
			}));
			case "textarea": return o(La({
				value: r ?? "",
				onChange: i
			}));
			case "color": return o(Ra({
				value: r ?? "",
				onChange: i
			}));
			case "icon": return o(x({
				value: r ?? "",
				options: no.map((e) => ({
					value: e,
					label: e || "—"
				})),
				onChange: i
			}));
			case "console": {
				let e = n.ws?.project?.data.consoles.list ?? [{
					id: "main",
					name: D("console.main")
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
						label: D(`action.${e}`)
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
				}) : null, f("small", { class: "ls-hint" }, D("action.hint")));
			}
			default: return o(w({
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
function io(e, t) {
	let n = `opt.${e}.${t}`, r = D(n);
	return r === n ? String(t) : r;
}
// app/projectMap.js
var ao = class extends Me {
	constructor(e) {
		super({
			format: O.schema,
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
}, oo = class {
	el;
	canvas;
	view = null;
	#e;
	#t;
	#n = [];
	#r = /* @__PURE__ */ new Map();
	constructor(e) {
		this.#e = e, this.#t = new ao(this), this.canvas = new ut({
			schema: this.#t,
			catalog: { packages: [] },
			lang: E.lang,
			labels: { error: D("port.error") },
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
				config: { info: u.size ? D("map.objectsIn", {
					list: [...u].join(", "),
					n: m
				}) : D("map.noObjects", { n: m }) },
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
		return D("status.map", {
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
			return n.push(f("div", { class: "ls-insp-h" }, p(i === "schemas" ? "blocks" : "window"), f("b", {}, r))), n.push(f("p", { class: "ls-hint" }, e[i][r])), n.push(f("div", { class: "ls-insp-acts" }, o({
				label: D("explorer.open"),
				icon: p("open"),
				onClick: () => this.#e.openElement(i, e[i][r])
			}))), n;
		}
		n.push(f("h5", { class: "ls-sec" }, D("map.project"))), n.push(f("div", { class: "ls-field ro" }, f("span", {}, D("inspector.name")), f("b", {}, e.name))), n.push(f("div", { class: "ls-field ro" }, f("span", {}, D("ptype.label")), f("b", {}, D(`ptype.${yt(e)}`)))), n.push(f("div", { class: "ls-field ro" }, f("span", {}, D("map.main")), f("b", {}, e.main ?? "—"))), n.push(f("h5", { class: "ls-sec" }, D("map.links"))), e.links.length || n.push(f("p", { class: "ls-hint" }, D("map.noLinks")));
		for (let t of e.links) n.push(f("div", { class: "ls-port-line" }, f("span", {}, `${t.from.replace(":", " › ")}  →  ${t.to.replace(":", " › ")}`), f("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => this.project.unlink(t.from, t.to)
		}, D("inspector.unlink"))));
		return n.push(f("p", { class: "ls-hint" }, D("map.hint"))), n;
	}
}, so = /* @__PURE__ */ new Set([
	"script",
	"params",
	"custom"
]), co = (e) => [...e.querySelectorAll("input, select, textarea, button, [tabindex]:not([tabindex=\"-1\"])")].filter((e) => !e.disabled), lo = class {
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
		let e = this.#e, t = e.current;
		if (this.panel && !this.panel.visible) return;
		let n = this.#s(t), r = n === this.#t;
		r || (this.#t = n, this.#r.clear(), this.#n = null);
		let i = this.el.querySelector(".ls-insp-body"), a = this.el.contains(document.activeElement) ? document.activeElement : null, o = a?.closest("[data-fkey]")?.dataset.fkey ?? null, s = i?.scrollTop ?? 0, c = a && !o && i ? co(i).indexOf(a) : -1, l;
		if (l = t?.kind === "schema" ? this.#m(t.view) : t?.kind === "window" || t?.kind === "map" ? t.view.inspector?.() ?? [] : t?.view?.inspector?.() ?? [f("p", { class: "ls-empty" }, D("inspector.nothing"))], N.listens("inspector.sections")) {
			let n = N.apply("inspector.sections", [l].flat().filter(Boolean), {
				studio: e,
				tab: t,
				selection: t?.view?.selection ?? null
			});
			Array.isArray(n) && (l = n.filter((e) => e instanceof Node));
		}
		let u = f("div", { class: "ls-insp-body" }, ...[l].flat().filter(Boolean));
		if (this.el.replaceChildren(u), this.#p(u), r && i) {
			if (u.scrollTop = s, o) {
				let e = this.#c(u.querySelector(`[data-fkey="${CSS.escape(o)}"]`));
				if (e) {
					e.focus({ preventScroll: !0 });
					try {
						typeof a.selectionStart == "number" && e.setSelectionRange(a.selectionStart, a.selectionEnd);
					} catch {}
				}
			} else c >= 0 && co(u)[c]?.focus({ preventScroll: !0 });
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
			return [f("p", { class: "ls-insp-note" }, r.length ? D("group.manySel", {
				blocks: t.length,
				groups: r.length
			}) : D("inspector.many", { n: t.length })), f("div", { class: "ls-insp-acts col" }, n && !e.canvas.readOnly ? o({
				label: D("group.make"),
				icon: p("group"),
				primary: !0,
				onClick: () => e.canvas.groupSelection()
			}) : null, o({
				label: D("menu.removeBlocks", { n: t.length + r.length }),
				danger: !0,
				icon: p("trash"),
				onClick: () => e.canvas.removeSelection()
			}))];
		}
		if (n.length) return [f("p", { class: "ls-insp-note" }, D("inspector.links", { n: n.length })), f("div", { class: "ls-insp-acts" }, o({
			label: D("menu.removeLink"),
			danger: !0,
			icon: p("trash"),
			onClick: () => e.canvas.removeSelection()
		}))];
		let a = i.schemaPorts((e) => this.#e.blockDef(e)), s = [this.#P(D("inspector.schema"))];
		s.push(this.#F(D("inspector.name"), f("span", { class: "ls-ro" }, e.name))), s.push(this.#F(D("inspector.blocks"), f("span", { class: "ls-ro" }, String(i.data.blocks.length)))), s.push(this.#P(D("inspector.schemaPorts"))), !a.inputs.length && !a.outputs.length && s.push(f("p", { class: "ls-hint" }, D("inspector.noSchemaPorts")));
		for (let e of a.inputs) s.push(f("div", { class: "ls-port-line" }, p("portIn"), f("span", {}, e.name), f("em", {}, D(`type.${e.type}`))));
		for (let e of a.outputs) s.push(f("div", { class: "ls-port-line" }, p("portOut"), f("span", {}, e.name), f("em", {}, D(`type.${e.type}`))));
		return s.push(f("p", { class: "ls-hint" }, D("inspector.schemaHint"))), s;
	}
	#h(e, t) {
		if (!t) return [];
		let n = this.#e, r = e.doc, i = e.canvas.readOnly, a = [];
		a.push(f("div", { class: "ls-insp-h cat-group" }, p("group"), f("b", {}, t.name), ma(n, "ide/groups"))), a.push(this.#F(D("inspector.name"), this.#l(w({
			value: t.name,
			maxLength: 80,
			disabled: i,
			onChange: this.#u("group.name", (e) => e.trim() ? r.setGroup(t.id, { name: e }) : D("inspector.errEmpty"))
		}), "group.name"))), a.push(f("div", { class: "ls-field" }, this.#l(u({
			value: t.collapsed,
			label: D("group.collapsedField"),
			disabled: i,
			onChange: this.#u("group.collapsed", (e) => r.setGroup(t.id, { collapsed: e }))
		}), "group.collapsed"))), a.push(f("div", { class: "ls-field" }, this.#l(u({
			value: t.thread,
			label: D("group.threadField"),
			disabled: i,
			onChange: this.#u("group.thread", (e) => r.setGroup(t.id, { thread: e }))
		}), "group.thread"))), a.push(f("p", { class: "ls-hint" }, D("group.threadHint"))), t.thread && t.blocks.some((e) => [
			"schemaIn",
			"schemaOut",
			"component"
		].includes(n.blockDef(r.block(e)?.type)?.role)) && a.push(f("p", { class: "ls-insp-note warn" }, D("group.threadNo"))), a.push(this.#P(D("group.run")));
		let s = r.data.links.filter((e) => e.to[0] === t.id), c = r.data.links.filter((e) => e.from[0] === t.id);
		if (a.push(f("p", { class: `ls-insp-note${s.length ? "" : " warn"}` }, s.length ? D("group.runOn", { n: s.length }) : D("group.runOff"))), a.push(f("p", { class: "ls-hint" }, D("group.runInside", { n: c.length }))), a.push(this.#P(D("group.exposed"))), !t.expose.length) a.push(f("p", { class: "ls-hint" }, D("group.noExposed")));
		else {
			let o = [];
			t.expose.forEach((a, s) => {
				let c = r.block(a.block), l = c && n.blockDef(c.type), u = l?.role === "component" ? e.componentOf(c) : null, d = l && be(c, l, {
					lang: E.lang,
					component: u,
					errorLabel: D("port.error")
				})[a.side === "in" ? "inputs" : "outputs"].find((e) => e.name === a.port);
				if (!d) return;
				let m = `${c.label || n.label(l)} › ${d.label}`;
				o.push(f("tr", {}, f("td", { class: "vis" }, f("span", { title: D(a.side === "in" ? "inspector.inputs" : "inspector.outputs") }, p(a.side === "in" ? "portIn" : "portOut"))), f("td", { class: "nm" }, f("i", { class: `ls-dotc t-${d.type}` }), this.#l(w({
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
					title: D("inspector.up"),
					disabled: i || s === 0,
					onclick: () => r.moveExposed(t.id, s, s - 1)
				}, p("arrowUp")), f("button", {
					type: "button",
					class: "ls-icon-btn",
					title: D("inspector.down"),
					disabled: i || s === t.expose.length - 1,
					onclick: () => r.moveExposed(t.id, s, s + 1)
				}, p("arrowDown")), f("button", {
					type: "button",
					class: "ls-link-btn danger",
					disabled: i,
					onclick: () => this.#g(e, t, a, d.label)
				}, D("inspector.removePort")))))), o.push(f("tr", { class: "opts" }, f("td", { colspan: 3 }, f("span", { class: "ls-hint" }, m))));
			}), a.push(f("table", { class: "ls-ports" }, ...o));
		}
		return a.push(f("p", { class: "ls-hint" }, D("group.exposeHint"))), a.push(this.#P(D("inspector.blocks"))), a.push(f("p", { class: "ls-hint" }, D("group.blocks", { n: t.blocks.length }))), a.push(f("div", { class: "ls-insp-acts col" }, o({
			label: D("group.ungroup"),
			icon: p("group"),
			disabled: i,
			onClick: () => e.canvas.ungroupSelection()
		}), o({
			label: D("group.remove"),
			icon: p("trash"),
			danger: !0,
			disabled: i,
			onClick: () => e.canvas.removeSelection()
		}))), a;
	}
	async #g(e, t, n, r) {
		let i = e.doc, a = (e) => t.blocks.includes(e) || e === t.id, o = i.data.links.filter((e) => n.side === "out" ? e.from[0] === n.block && e.from[1] === n.port && !a(e.to[0]) : e.to[0] === n.block && e.to[1] === n.port && !a(e.from[0]));
		o.length && await v(this.#e.win, {
			icon: "warning",
			title: D("group.unexposeQ", { name: r }),
			text: D("inspector.removeLinks", { n: o.length }),
			buttons: ["cancel", {
				value: "ok",
				label: D("group.unexpose"),
				danger: !0
			}]
		}) !== "ok" || i.setExposed(t.id, n.block, n.side, n.port, !1);
	}
	#_(e, t, n, r) {
		let i = e.doc.groupOf(t.id);
		if (!i) return null;
		let a = n === "inputs" ? "in" : "out", o = i.expose.some((e) => e.block === t.id && e.side === a && e.port === r.name), s = D(o ? "group.unexpose" : "group.expose");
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
		}, p(n === "inputs" ? "portIn" : "portOut"));
	}
	#v(e, t) {
		if (!t) return [];
		let n = this.#e, r = e.doc, i = n.blockDef(t.type), a = [];
		if (!i) return [f("p", { class: "ls-insp-note warn" }, D("block.missingText", { type: t.type })), f("div", { class: "ls-insp-acts" }, o({
			label: D("menu.removeBlock"),
			danger: !0,
			icon: p("trash"),
			onClick: () => e.canvas.removeSelection()
		}))];
		a.push(f("div", { class: `ls-insp-h cat-${i.category}` }, p(i.icon ?? "blocks"), f("b", {}, n.label(i)), ma(n, ca(n, t, (t) => e.componentOf(t))))), i.description && a.push(f("p", { class: "ls-hint" }, n.label({ label: i.description }))), i.obsolete && a.push(f("p", { class: "ls-insp-note warn" }, [D("block.obsolete"), n.label({ label: i.obsolete })].filter(Boolean).join(" "))), i.role || a.push(this.#F(D("inspector.label"), this.#l(w({
			value: t.label ?? "",
			placeholder: n.label(i),
			maxLength: 80,
			onChange: this.#u("label", (e) => {
				r.setLabel(t.id, e.trim());
			})
		}), "label")));
		let s = r.groupOf(t.id);
		s && a.push(f("div", { class: "ls-port-line" }, p("group"), f("span", {}, D("group.inGroup", { name: s.name })), f("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => e.canvas.select([], [], { groups: [s.id] })
		}, D("group.show")))), i.role === "component" && a.push(...this.#M(e, t)), $r(i.type) && a.push(...this.#y(e, t));
		let c = (i.config ?? []).filter((e) => i.role !== "component" && !($r(i.type) && so.has(e.key)));
		if (c.length) {
			a.push(this.#P(D("inspector.settings")));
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
					let e = r.link === "port" ? we(r, E.lang) : be(t, i, { lang: E.lang }).inputs.find((e) => e.name === r.link)?.label ?? r.link;
					a.push(f("p", { class: "ls-hint ls-set-hint" }, D(r.link === "port" ? "inspector.settingLinked" : "inspector.settingInput", { name: e })));
				}
			}
			(i.role === "schemaIn" || i.role === "schemaOut") && a.push(...this.#j(e, t, i));
		}
		if (i.role === "drawing") return a.push(f("p", { class: "ls-hint" }, D("inspector.drawingHint"))), a.push(this.#P(D("inspector.block"))), a.push(f("p", { class: "ls-hint mono" }, `${i.type} v${i.version}`)), a;
		let l = i.role === "component" ? e.canvas && this.#N(e, t) : null, d = be(t, i, {
			lang: E.lang,
			component: l,
			errorLabel: D("port.error")
		});
		a.push(this.#P(D("inspector.ports"))), a.push(this.#b(e, t, i, d, l));
		let m = l?.def?.grow ? Ba(n, t.config.window) : null;
		if (m && a.push(...Ha(n, m, m.find(t.config.component).node, l.def, { disabled: e.canvas?.readOnly })), i.grow && !l && !$r(i.type)) {
			let e = [];
			for (let a of ["inputs", "outputs"]) {
				let s = i.grow[a];
				if (!s) continue;
				let c = t.added?.[a]?.length ?? 0, l = Math.min(s.max, n.limits?.maxAddedPorts ?? 32);
				e.push(o({
					label: D(a === "inputs" ? "inspector.addInput" : "inspector.addOutput"),
					icon: p("plus"),
					primary: !0,
					onClick: () => {
						try {
							r.addPort(t.id, i, a, {
								limit: l,
								lang: E.lang
							});
						} catch (e) {
							v(n.win, {
								icon: "warning",
								title: e.message
							});
						}
					}
				})), c >= l && (e.at(-1).disabled = !0), e.push(f("span", { class: "ls-hint" }, D("inspector.addedCount", {
					n: c,
					max: l
				})));
			}
			a.push(f("div", { class: "ls-insp-acts col" }, ...e));
		}
		a.push(this.#P(D("inspector.block")));
		let h = (n.catalog?.packages ?? []).find((e) => e.blocks.some((e) => e.type === i.type));
		return a.push(f("p", { class: "ls-hint mono" }, `${i.type} v${i.version}${h ? ` · ${h.name} ${h.version}` : ""}`)), a;
	}
	#y(e, t) {
		let n = this.#e, r = e.doc, i = [], a = ni(t), s = t.config?.custom;
		if (s && i.push(f("p", { class: "ls-hint" }, p(s.icon || "blocks"), " ", D("custom.instance", {
			name: s.name,
			version: s.version
		}), s.testOnly ? ` · ${D("custom.onlyTests")}` : "")), i.push(f("div", { class: "ls-insp-acts col" }, o({
			label: D("script.edit"),
			icon: p("code"),
			primary: !0,
			onClick: () => n.openScript(e, t.id)
		}), o({
			label: D("custom.saveAs"),
			icon: p("save"),
			onClick: () => Si(n, r, t.id)
		}))), a.errors.length && i.push(f("p", { class: "ls-insp-note warn" }, D("script.headerErrors", { n: a.errors.length }))), a.params.length) {
			i.push(this.#P(D("script.params")));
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
				i.push(this.#F(a, this.#l(w({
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
							return D("script.badParam", {
								name: t.name,
								type: t.type
							});
						}
						if (t.type === "number" && typeof r != "number") return D("script.badParam", {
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
		let a = e.doc, o = [], s = i ? Ba(this.#e, t.config.window) : null, c = s?.find(t.config.component)?.node, l = !!e.canvas?.readOnly;
		for (let u of ["inputs", "outputs"]) {
			let d = r[u];
			if (!d.length) continue;
			o.push(f("tr", { class: "side" }, f("th", { colspan: 4 }, D(u === "inputs" ? "inspector.inputs" : "inspector.outputs"))));
			let m = d.filter((e) => e.added);
			for (let r of d) {
				let d = r.added && i && c ? Ua(this.#e, s, c, i.def, u, r, { disabled: l }) : r.added && n.grow?.[u]?.name === "user" && !i ? this.#l(w({
					value: r.label,
					maxLength: 60,
					className: "ls-port-name",
					onChange: this.#u(`port:${u}:${r.name}`, (e) => e.trim() ? void a.renamePort(t.id, u, r.name, e) : D("inspector.errEmpty"))
				}), `port:${u}:${r.name}`) : f("span", { class: r.added ? "added" : "" }, r.label), h;
				if (r.setting) {
					let i = (n.config ?? []).find((e) => e.key === r.setting);
					h = f("button", {
						type: "button",
						class: "ls-link-btn danger",
						disabled: e.canvas?.readOnly,
						onclick: () => i && this.#w(e, t, n, i, !1)
					}, D("inspector.unlinkShort"));
				} else if (!r.added) h = f("span", {
					class: "ls-lock",
					title: D("inspector.basePort")
				}, p("lock"));
				else if ($r(n.type)) h = f("span", {
					class: "ls-lock",
					title: D("script.portFromScript")
				}, p("code"));
				else if (i && c) h = Wa(this.#e, s, t.config.window, c, u, r, { disabled: l });
				else if (i) h = f("span", { class: "ls-hint" }, D("inspector.ofComponent"));
				else {
					let n = m.indexOf(r);
					h = f("span", { class: "ls-port-acts" }, f("button", {
						type: "button",
						class: "ls-icon-btn",
						title: D("inspector.up"),
						disabled: n === 0,
						onclick: () => a.movePort(t.id, u, n, n - 1)
					}, p("arrowUp")), f("button", {
						type: "button",
						class: "ls-icon-btn",
						title: D("inspector.down"),
						disabled: n === m.length - 1,
						onclick: () => a.movePort(t.id, u, n, n + 1)
					}, p("arrowDown")), f("button", {
						type: "button",
						class: "ls-link-btn danger",
						onclick: () => this.#D(e, t, u, r)
					}, D("inspector.removePort")));
				}
				o.push(f("tr", { class: `${r.error ? "err" : ""}${r.hidden && !this.#x(a, t, u, r) ? " hid" : ""}` }, f("td", { class: `vis${a.groupOf(t.id) ? " two" : ""}` }, this.#T(e, t, u, r), this.#_(e, t, u, r)), f("td", { class: "nm" }, f("i", { class: `ls-dotc t-${r.type}` }), d), f("td", { class: "ty" }, D(`type.${r.type}`)), f("td", { class: "acts" }, h))), u === "inputs" && !r.error && !i && o.push(f("tr", { class: "opts" }, f("td", { colspan: 4 }, this.#E(a, t, r))));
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
		let i = be(t, n, { lang: E.lang }).inputs.find((e) => e.name === r.link);
		return !!i && (!i.hidden || e.linksOf(t.id, i.name, "inputs").length > 0);
	}
	#C(e, t, n, r, i) {
		let a = !!r.link, o = D(a ? i ? "inspector.unlinkSetting" : "inspector.linkSetting" : "inspector.notLinkable");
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
		}, p("link"));
	}
	async #w(e, t, n, r, i) {
		let a = e.doc, o = r.link === "port" ? "$" + r.key : r.link, s = i ? [] : a.linksOf(t.id, o, "inputs");
		if (s.length && await v(this.#e.win, {
			icon: "warning",
			title: D("inspector.unlinkSettingQ", { name: this.#e.label(r) }),
			text: D("inspector.removeLinks", { n: s.length }),
			buttons: ["cancel", {
				value: "ok",
				label: D("inspector.unlinkShort"),
				danger: !0
			}]
		}) !== "ok") return;
		if (r.link === "port") {
			a.setSettingLinked(t.id, r.key, i);
			return;
		}
		let c = be(t, n, { lang: E.lang }).inputs.find((e) => e.name === o);
		s.length && a.disconnect(s), a.setPortHidden(t.id, "inputs", o, !i, c?.hiddenByDefault ?? null);
	}
	#T(e, t, n, r) {
		let i = this.#x(e.doc, t, n, r), a = r.hidden && !i, o = `${n}:${r.name}`;
		return f("button", {
			type: "button",
			class: `ls-icon-btn ls-eye${a ? " off" : ""}`,
			title: D(i ? "inspector.linkedPort" : a ? "inspector.showPort" : "inspector.hidePort"),
			"aria-label": `${D(i ? "inspector.linkedPort" : a ? "inspector.showPort" : "inspector.hidePort")}: ${r.label}`,
			"aria-disabled": i ? "true" : null,
			disabled: e.canvas?.readOnly,
			dataset: { eye: o },
			onclick: () => {
				i || (e.doc.setPortHidden(t.id, n, r.name, !a, r.hiddenByDefault), [...this.el.querySelectorAll("[data-eye]")].find((e) => e.dataset.eye === o)?.focus());
			}
		}, p(a ? "eyeOff" : "eye"));
	}
	#E(e, t, n) {
		let r = t.ports?.[n.name] ?? {};
		return f("span", { class: "ls-in-opts" }, this.#l(u({
			value: n.setting ? r.trigger === !0 : r.trigger !== !1,
			label: D("inspector.starts"),
			onChange: this.#u(`trigger:${n.name}`, (r) => {
				e.setPort(t.id, n.name, { trigger: r });
			})
		}), `trigger:${n.name}`), n.type === "pulse" ? null : this.#l(w({
			value: r.start === void 0 ? "" : JSON.stringify(r.start),
			placeholder: D("inspector.startValue"),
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
		a.length && await v(this.#e.win, {
			icon: "warning",
			title: D("inspector.removeQ", { name: r.label }),
			text: D("inspector.removeLinks", { n: a.length }),
			buttons: ["cancel", {
				value: "ok",
				label: D("inspector.removePort"),
				danger: !0
			}]
		}) !== "ok" || i.removePort(t.id, n, r.name);
	}
	#O(e, t, n, r) {
		let i = e.doc, a = this.#e, o = t.config[r.key], s = `cfg:${r.key}`, c = (n.role === "schemaIn" || n.role === "schemaOut") && r.key === "port", l = (s) => {
			if (c) {
				let r = String(s ?? "").trim();
				if (!r) return D("inspector.errEmpty");
				if (i.data.blocks.some((e) => e.id !== t.id && a.blockDef(e.type)?.role === n.role && String(e.config.port ?? "") === r)) return D("inspector.errPortTaken", { name: r });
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
						label: uo(r.key, e)
					}),
					onChange: d
				});
				break;
			case "number": {
				let e = w({
					type: "number",
					value: o ?? "",
					min: r.min,
					max: r.max,
					step: r.step ?? "any",
					onChange: this.#u(s, (t) => {
						if (e.validity.badInput) return D("inspector.errNumber");
						if (t === "") return l(null);
						let n = Number(t);
						return Number.isFinite(n) ? r.min != null && n < r.min ? D("inspector.errMin", { min: r.min }) : r.max != null && n > r.max ? D("inspector.errMax", { max: r.max }) : l(n) : D("inspector.errNumber");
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
				f = La({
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
				f = w({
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
				f = La({
					value: o ?? "",
					onChange: d
				});
				break;
			case "color":
				f = Ra({
					value: o ?? "",
					onChange: d
				});
				break;
			default: f = w({
				value: o ?? "",
				maxLength: 2e3,
				onChange: d
			});
		}
		return this.#l(f, s);
	}
	#k(e, t, n) {
		let r = typeof e == "string" && e !== "", i = f("div", { class: "ls-secret-status" }, D(r ? "inspector.secretSaved" : "inspector.secretEmpty")), a = w({
			type: "password",
			value: "",
			placeholder: r ? "••••••••" : "",
			onChange: async (e) => {
				if (e === "") return;
				let r;
				try {
					r = await T.seal(e);
				} catch (e) {
					this.#f(n, "", D("inspector.secretFailed", { message: e?.message ?? String(e) }));
					return;
				}
				this.#d(n, "", () => t(r));
			}
		}), s = r ? o({
			label: D("inspector.secretClear"),
			onClick: () => this.#d(n, "", () => t(""))
		}) : null;
		return f("div", { class: "ls-secret" }, a, i, s);
	}
	#A() {
		return (this.#e.ws?.project?.data.consoles.list ?? this.#e.current?.doc?.data.consoles?.list ?? [{
			id: "main",
			name: D("console.main")
		}]).map((e) => ({
			id: e.id,
			name: e.id === "main" ? `${e.name || D("console.main")} ★` : e.name
		}));
	}
	#j(e, t, n) {
		let r = this.#e.ws?.project;
		if (!r) return [f("p", { class: "ls-hint" }, D("inspector.aloneHint"))];
		let i = `${e.name}:${t.config.port}`, a = r.data.links.filter((e) => n.role === "schemaOut" ? e.from === i : e.to === i), s = [this.#P(D("inspector.projectLinks"))];
		a.length || s.push(f("p", { class: "ls-hint" }, D("inspector.noProjectLinks")));
		for (let e of a) {
			let t = n.role === "schemaOut" ? e.to : e.from;
			s.push(f("div", { class: "ls-port-line" }, p(n.role === "schemaOut" ? "arrowRight" : "arrowLeft"), f("span", {}, t.replace(":", " › ")), f("button", {
				type: "button",
				class: "ls-link-btn danger",
				onclick: () => r.unlink(e.from, e.to)
			}, D("inspector.unlink"))));
		}
		return s.push(f("div", { class: "ls-insp-acts" }, o({
			label: D("inspector.inMap"),
			icon: p("grid"),
			onClick: () => this.#e.openMap()
		}))), s;
	}
	#M(e, t) {
		let n = this.#e.ws, r = [this.#P(D("inspector.component"))];
		if (!n?.project) return [...r, f("p", { class: "ls-hint" }, D("inspector.componentAlone"))];
		let i = n.windowNames({ extra: !!e.variant });
		r.push(this.#F(D("inspector.window"), this.#l(x({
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
		return r.push(this.#F(D("inspector.componentName"), this.#l(x({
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
function uo(e, t) {
	let n = `opt.${e}.${t}`, r = D(n);
	return r === n ? String(t) : r;
}
// app/bottom.js
var fo = class {
	#e;
	#t = null;
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	#i = [];
	#a = [];
	#o = null;
	#s;
	constructor(e) {
		this.#e = e;
		let t = e.dock;
		t.register({
			id: "console",
			orientation: "horizontal",
			dock: "bottom",
			order: 10,
			icon: "terminal",
			title: () => D("console.main"),
			group: {
				list: () => this.#c(),
				add: () => this.#p(),
				canAdd: () => !!this.#e.ws?.project,
				get addLabel() {
					return D("console.add");
				}
			},
			decorate: (e) => [
				f("i", {
					class: "cdot",
					style: `background:${e?.color || "#6b7280"}`
				}),
				...e?.main ? [f("b", {
					class: "star",
					title: D("console.mainHint")
				}, "★")] : [],
				...e?.ask ? [f("b", {
					class: "kb",
					title: D("console.asking")
				}, "⌨")] : []
			],
			menu: (e, t) => t && !t.main && this.#e.ws?.project?.data.consoles.list.some((e) => e.id === t.id) ? [{
				label: D("console.remove"),
				icon: "trash",
				danger: !0,
				action: () => this.#m(t)
			}] : [],
			mount: (e, t, n) => {
				this.#r.set(n.id, {
					el: e,
					panel: t
				});
				let r = t.on("show", () => this.#u(n.id));
				return this.#u(n.id), () => {
					r(), this.#r.delete(n.id);
				};
			}
		}), t.register({
			id: "problems",
			orientation: "horizontal",
			dock: "bottom",
			order: 30,
			icon: "warning",
			title: () => D("problems.title"),
			mount: (e, t) => {
				this.#s = e, this.#o = t, e.append(this.#d());
			}
		});
	}
	#c() {
		let e = this.#t;
		return e ? e.list().map((e) => ({
			id: e.id,
			title: e.name,
			color: e.color,
			main: e.main,
			ask: !!e.ask
		})) : (this.#e.ws?.project?.data.consoles.list ?? [{
			id: "main",
			name: D("console.main")
		}]).map((e) => ({
			id: e.id,
			title: e.id === "main" ? e.name || D("console.main") : e.name,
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
	setProblems(e) {
		this.#i = e, this.#o?.badge(this.#l().length || null), this.#s?.replaceChildren(this.#d()), e.length && this.#e.dock.reveal("problems", { force: !0 });
	}
	addProblem(e) {
		this.#a.push(e), this.#a.length > 20 && this.#a.shift(), this.#o?.badge(this.#l().length || null), this.#s?.replaceChildren(this.#d());
	}
	#l() {
		return [...this.#i, ...this.#a];
	}
	render() {
		this.#e.dock.render();
		for (let e of this.#r.keys()) this.#u(e);
	}
	#u(e) {
		let t = this.#r.get(e);
		if (!t) return;
		let n = this.#t;
		if (!n || !n.get(e)) {
			t.el.querySelector(":scope > .ls-empty") || t.el.replaceChildren(f("p", { class: "ls-empty" }, D("console.idle")));
			return;
		}
		let r = this.#n.get(e);
		r || (r = new Ia(n, {
			console: e,
			labels: {
				hint: D("console.hint"),
				kinds: {
					text: D("kind.text"),
					number: D("kind.number"),
					bool: D("kind.bool"),
					key: D("kind.key")
				}
			}
		}), this.#n.set(e, r)), (t.el.childNodes.length !== 1 || t.el.firstChild !== r.el) && t.el.replaceChildren(r.el);
	}
	#d() {
		let e = this.#l();
		return e.length ? f("ul", { class: "ls-problems" }, ...e.map((e) => f("li", {
			class: e.level ?? "error",
			tabIndex: 0,
			onclick: () => this.#f(e.where),
			onkeydown: (t) => {
				t.key === "Enter" && this.#f(e.where);
			}
		}, p(e.level === "warning" ? "warning" : "error"), f("span", {}, e.message), e.where?.schema ? f("em", {}, e.where.schema) : e.where?.window ? f("em", {}, e.where.window) : null))) : f("p", { class: "ls-empty" }, D("problems.none"));
	}
	async #f(e) {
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
	async #p() {
		let e = this.#e.ws?.project;
		if (!e) return;
		let t = await v(this.#e.win, {
			icon: "terminal",
			title: D("console.add"),
			fields: [{
				name: "name",
				label: D("explorer.name"),
				value: "",
				required: !0,
				maxLength: 60
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("common.create"),
				primary: !0
			}]
		});
		if (t?.button !== "ok") return;
		let n = e.addConsole(t.values.name.trim());
		this.render(), this.#e.dock.open(`console/${n}`);
	}
	async #m(e) {
		let t = this.#e.ws?.project;
		t && await v(this.#e.win, {
			icon: "warning",
			title: D("options.removeConsoleQ", { name: e.title }),
			text: D("options.removeHint"),
			buttons: ["cancel", {
				value: "ok",
				label: D("options.remove"),
				danger: !0
			}]
		}) === "ok" && (t.removeConsole(e.id), this.render());
	}
}, po = "logicstudio.panels", W = [
	"left",
	"right",
	"bottom"
], mo = {
	min: 170,
	max: 480,
	left: 220,
	right: 280
};
function ho() {
	return {
		v: 2,
		sides: {
			left: {
				size: mo.left,
				collapsed: !1
			},
			right: {
				size: mo.right,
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
var go = "(?!(?:__proto__|constructor|prototype|toString|valueOf|hasOwnProperty)(?:/|$))[a-zA-Z0-9_.:-]{1,80}", _o = RegExp(`^${go}(/${go})?$`), vo = (e) => typeof e == "string" && _o.test(e), yo = (e, t, n) => Number.isFinite(e) && e >= t && e <= n ? Math.round(e) : void 0, bo = (e, t) => Number.isFinite(e) ? Math.min(mo.max, Math.max(mo.min, Math.round(e))) : t;
function xo(e = "window") {
	let t;
	try {
		t = C.get(po, null);
	} catch {
		t = null;
	}
	if (!t || typeof t != "object" || Array.isArray(t)) return So({}, e);
	if (t.v !== 2) return So(t, e);
	let n = ho(), r = {
		v: 2,
		sides: {},
		order: {},
		active: {},
		detached: {},
		hidden: []
	};
	for (let e of W) {
		let i = t.sides?.[e] ?? {};
		r.sides[e] = e === "bottom" ? { collapsed: typeof i.collapsed == "boolean" ? i.collapsed : n.sides.bottom.collapsed } : {
			size: bo(i.size, n.sides[e].size),
			collapsed: typeof i.collapsed == "boolean" ? i.collapsed : n.sides[e].collapsed
		};
		let a = Array.isArray(t.order?.[e]) ? t.order[e].filter(vo) : n.order[e];
		r.order[e] = [...new Set(a)], r.active[e] = vo(t.active?.[e]) ? t.active[e] : n.active[e];
	}
	let i = /* @__PURE__ */ new Set();
	for (let e of W) r.order[e] = r.order[e].filter((e) => !i.has(e) && (i.add(e), !0));
	for (let e of W) for (let t of n.order[e]) i.has(t) || (r.order[e].push(t), i.add(t));
	if (t.detached && typeof t.detached == "object" && !Array.isArray(t.detached)) for (let [e, n] of Object.entries(t.detached)) {
		if (!vo(e)) continue;
		let t = n && typeof n == "object" ? n : {};
		r.detached[e] = Object.fromEntries(Object.entries({
			x: yo(t.x, -1e4, 1e5),
			y: yo(t.y, -1e4, 1e5),
			w: yo(t.w, 160, 4e3),
			h: yo(t.h, 120, 4e3)
		}).filter(([, e]) => e !== void 0));
	}
	return Array.isArray(t.hidden) && (r.hidden = [...new Set(t.hidden.filter(vo))]), r;
}
function So(e, t) {
	let n = ho();
	return n.sides.left = {
		size: bo(e.left, mo.left),
		collapsed: e.leftCollapsed === !0
	}, n.sides.right = {
		size: bo(e.right, mo.right),
		collapsed: e.rightCollapsed !== !1
	}, n.sides.bottom = { collapsed: e.bottomCollapsed !== !1 }, t === "panel" && delete n.detached.palette, n;
}
function Co(e) {
	try {
		C.set(po, e);
	} catch {}
}
// app/dock/Panel.js
var wo = class {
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
}, To = /^(?!(?:__proto__|constructor|prototype|toString|valueOf|hasOwnProperty)$)[a-zA-Z0-9_.:-]{1,80}$/, Eo = ["left", "right"], Do = class {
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
		this.#e = e, this.#r = xo(U.get().palette);
		for (let e of W) this.#i[e] = this.#k(e);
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
		if (!e || !To.test(e.id ?? "")) throw Error(`Logic Studio: a tab needs an id of letters, digits, _ . : - (${e?.id})`);
		if (this.#t.has(e.id)) throw Error(`Logic Studio: the tab ${e.id} is already there`);
		if (!["vertical", "horizontal"].includes(e.orientation)) throw Error(`Logic Studio: the tab ${e.id} needs orientation 'vertical' or 'horizontal'`);
		if (typeof e.mount != "function") throw Error(`Logic Studio: the tab ${e.id} needs mount(el, panel)`);
		let t = e.orientation === "vertical" ? Eo.includes(e.dock) ? e.dock : "right" : "bottom";
		if (this.#t.set(e.id, {
			order: 100,
			...e,
			dock: t
		}), W.some((t) => this.#r.order[t].includes(e.id))) this.#x(e.id, this.#j(e.id)) || (this.#b(e.id, t, null), this.#H());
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
		let t = this.#t.get(G(e));
		return !t || !this.#A(t) ? null : this.#r.hidden.includes(e) ? "hidden" : this.#r.detached[e] ? "window" : this.#j(G(e));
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
	reveal(e, { force: t = !1, unhide: n = !1, front: r = !1 } = {}) {
		let i = this.placeOf(e);
		if (!i) return;
		if (i === "hidden") {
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
		let a = this.#j(G(e)), o = this.#r.sides[a];
		o.collapsed && (t || U.get().autoPanels) ? (o.collapsed = !1, this.#r.active[a] = e) : (t || r && U.get().autoPanels) && (this.#r.active[a] = e), this.render(), this.#e.refreshBar();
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
			let r = this.#t.get(G(e))?.orientation === "vertical", i = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui-zoom")) || 1, a = n.w ?? (r ? 300 : 600) * i, o = n.h ?? (r ? 480 : 300) * i;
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
		let t = this.#j(G(e));
		delete this.#r.detached[e], this.#r.active[t] = e, this.#r.sides[t].collapsed = !1, this.#V();
	}
	reset() {
		let e = ho();
		for (let t of this.#t.values()) W.some((n) => e.order[n].includes(t.id)) || e.order[t.dock].push(t.id);
		this.#r = e, this.#s.clear(), this.#V();
	}
	tabsMenuItems() {
		let e = [], t = (e) => {
			let t = this.placeOf(e) !== "hidden", n = this.#s.has(e);
			return {
				label: `${this.#R(e)}${t ? "" : ` — ${D("dock.closed")}`}${n ? ` · ${D("dock.news")} ●` : ""}`,
				icon: t ? "check" : void 0,
				action: () => t ? this.close(e) : this.open(e)
			};
		};
		for (let n of W) {
			let r = this.#r.order[n].flatMap((e) => this.#M(e)).filter((e) => !this.#r.detached[e]);
			r.length && (e.length && e.push("-"), e.push({
				label: D(`dock.side.${n}`),
				disabled: !0
			}, ...r.map(t)));
		}
		let n = W.flatMap((e) => this.#r.order[e].flatMap((e) => this.#M(e))).filter((e) => this.#r.detached[e]);
		return n.length && e.push("-", {
			label: D("dock.side.window"),
			disabled: !0
		}, ...n.map(t)), e.push("-", {
			label: D("dock.reset"),
			icon: "restart",
			action: () => this.reset()
		}), e;
	}
	#p(e, t, n) {
		let r = this.#n.get(e);
		if (!r) return;
		let i = this.placeOf(e), a = G(e), o = [{
			label: this.#R(e),
			disabled: !0
		}];
		if (Eo.includes(i)) {
			let t = i === "left" ? "right" : "left";
			o.push({
				label: D(t === "left" ? "dock.toLeft" : "dock.toRight"),
				icon: t === "left" ? "arrowLeft" : "arrowRight",
				action: () => this.#y(a, t, null, e)
			});
		}
		if (i !== "window" && i !== "hidden") {
			let t = this.#F(i), n = t.indexOf(a);
			o.push({
				label: D("dock.before"),
				icon: "arrowLeft",
				shortcut: "Ctrl+Shift+←",
				disabled: n <= 0,
				action: () => this.#v(e, -1)
			}), o.push({
				label: D("dock.after"),
				icon: "arrowRight",
				shortcut: "Ctrl+Shift+→",
				disabled: n < 0 || n >= t.length - 1,
				action: () => this.#v(e, 1)
			}), o.push({
				label: D("dock.detach"),
				icon: "window",
				action: () => this.detach(e)
			});
		} else i === "window" && o.push({
			label: D("dock.redock"),
			icon: "sidebar",
			action: () => this.redock(e)
		});
		if (o.push("-", {
			label: D("dock.close"),
			icon: "x",
			shortcut: D("dock.deleteKey"),
			action: () => this.close(e)
		}), i !== "window" && i !== "hidden") {
			let t = this.#P(i).filter((t) => t.key !== e);
			o.push({
				label: D("dock.closeOthers"),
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
			label: D("dock.closedTabs"),
			items: c.map((e) => ({
				label: `${this.#R(e)}${this.#s.has(e) ? " ●" : ""}`,
				action: () => this.open(e)
			}))
		}), b(t, n, o);
	}
	render() {
		if (!this.#d) {
			this.#L();
			for (let e of W) this.#m(e);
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
			title: D(n.collapsed ? "side.expand" : "side.collapse"),
			"aria-expanded": String(!n.collapsed),
			onclick: () => this.setCollapsed(e, !n.collapsed)
		}, p(ko(e, n.collapsed)));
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
			let a = t.panel.def, s = !r[n + 1] || G(r[n + 1].key) !== a.id;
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
			title: D("dock.detach"),
			onclick: () => this.detach(i)
		}, p("window"))), o.push(a), t.strip.replaceChildren(...o), n.collapsed) {
			t.body.replaceChildren();
			return;
		}
		let s = this.#n.get(i).el;
		(t.body.childNodes.length !== 1 || t.body.firstChild !== s) && t.body.replaceChildren(s);
	}
	#h(e, { on: t = !1, side: n = null, inWindow: r = !1 } = {}) {
		let i = this.#n.get(e), a = i.def, o = this.#R(e), s = a.decorate?.(i.item, i) ?? (i.item ? [] : a.icon ? [p(a.icon)] : []), c = f("span", {
			class: "x",
			role: "button",
			"aria-label": D("dock.close"),
			title: D("dock.close")
		}, "×"), l = f("button", {
			type: "button",
			role: "tab",
			class: `ls-dtab${t ? " on" : ""}`,
			"aria-selected": String(t),
			title: o,
			"data-unit": G(e),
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
			e.preventDefault(), this.#v(t, i), this.#i[this.#j(G(t))]?.strip.querySelector(`[data-key="${CSS.escape(t)}"]`)?.focus();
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
		if (!W.includes(n)) return;
		let r = G(e), i = this.#F(n), a = i.indexOf(r), o = a + t;
		a < 0 || o < 0 || o >= i.length || this.#y(r, n, t < 0 ? i[o] : i[o + 1] ?? null, e);
	}
	#y(e, t, n, r) {
		this.#x(e, t) && (this.#b(e, t, n), r && this.#r.detached[r] && delete this.#r.detached[r], r && (this.#z(r), this.#r.active[t] = r), this.#r.sides[t].collapsed = !1, this.#V());
	}
	#b(e, t, n) {
		for (let t of W) {
			let n = this.#r.order[t].indexOf(e);
			n >= 0 && this.#r.order[t].splice(n, 1);
		}
		let r = this.#r.order[t], i = n ? r.indexOf(n) : -1;
		r.splice(i < 0 ? r.length : i, 0, e);
	}
	#x(e, t) {
		let n = this.#t.get(e);
		return !!n && (n.orientation === "vertical" ? Eo.includes(t) : t === "bottom");
	}
	#S(e, t, n) {
		if (e.target.closest?.(".x")) return;
		let r = G(t), i = this.#e.root, a = null, o = null, s = null, c = !1, l = () => {
			o?.remove(), o = null;
		}, u = () => {
			a?.remove(), l(), i.classList.remove("ls-dragging");
			for (let e of W) this.#i[e].el.classList.remove("refuse", "drop"), delete this.#i[e].el.dataset.refuse;
			removeEventListener("keydown", d, !0), this.#f = null;
		}, d = (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), c = !0, u());
		};
		ce(e, {
			threshold: 6,
			onMove: (e, u, m) => {
				if (!c) {
					if (!a) {
						this.#f = t, getSelection()?.removeAllRanges(), a = f("div", {
							class: "ls-dghost",
							"aria-hidden": "true"
						}, p(this.#n.get(t).def.icon ?? "sidebar"), f("span", {}, this.#R(t)), f("em", {})), document.body.append(a), i.classList.add("ls-dragging");
						for (let e of W) this.#x(r, e) || (this.#i[e].el.classList.add("refuse"), this.#i[e].el.dataset.refuse = D(this.#t.get(r).orientation === "vertical" ? "dock.refuseHorizontal" : "dock.refuseVertical"));
						addEventListener("keydown", d, !0);
					}
					a.style.left = `${m.clientX + 12}px`, a.style.top = `${m.clientY + 8}px`, s = this.#C(m, r, n), a.querySelector("em").textContent = s?.kind === "window" ? D("dock.newWindow") : "", a.classList.toggle("no", !s), l();
					for (let e of W) this.#i[e].el.classList.toggle("drop", s?.kind === "side" && s.side === e);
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
		for (let e of W) {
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
				subtitle: this.#e.ws?.name ?? D("app.name"),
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
			}, p("sidebar"), f("span", {}, D("dock.redock"))));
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
		for (let [e, { win: t, holder: n }] of this.#a) n && t.setTitle(this.#R(e), this.#e.ws?.name ?? D("app.name"));
	}
	#k(e) {
		let t = f("div", {
			class: "ls-dstrip",
			role: "tablist",
			"aria-label": D(`dock.side.${e}`)
		}), n = f("div", { class: "ls-dbody" }), r = f("div", { class: `ls-side ls-side-${e}` }, t, n);
		t.addEventListener("contextmenu", (e) => {
			e.target.closest(".ls-dtab, .ls-vtab") || (e.preventDefault(), b(e.clientX, e.clientY, this.tabsMenuItems()));
		});
		let i = null;
		return e !== "bottom" && (r.style.width = `${this.#r.sides[e].size}px`, i = te({
			get: () => r.offsetWidth,
			min: mo.min,
			max: mo.max,
			reset: mo[e],
			invert: e === "right",
			host: r,
			label: D("left.resize"),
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
		return W.find((t) => this.#r.order[t].includes(e)) ?? null;
	}
	#M(e) {
		let t = this.#t.get(e);
		return !t || !this.#A(t) ? [] : t.group ? this.#N(t).map((t) => `${e}/${t.id}`) : [e];
	}
	#N(e) {
		try {
			return (e.group.list() ?? []).filter((e) => e && To.test(String(e.id)));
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
		return [...new Set(this.#P(e).map((e) => G(e.key)))];
	}
	#I(e) {
		let t = this.#n.get(e);
		if (t) return t;
		let n = this.#t.get(G(e)), r = n.group ? this.#N(n).find((t) => String(t.id) === e.slice(n.id.length + 1)) ?? null : null;
		return t = new wo(this, n, e, r), this.#n.set(e, t), t.mount(), t;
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
		return t ? t.titleValue ? t.titleValue : t.item?.title ? String(t.item.title) : Oo(t.def.title) || e : e;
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
		for (let t of W) {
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
		Co(this.#r);
	}
}, G = (e) => e.split("/")[0], Oo = (e) => {
	let t = typeof e == "function" ? e() : e;
	return t && typeof t == "object" ? t[E.lang] ?? t.en ?? Object.values(t)[0] ?? "" : t ? String(t) : "";
}, ko = (e, t) => ({
	left: t ? "arrowRight" : "arrowLeft",
	right: t ? "arrowLeft" : "arrowRight",
	bottom: t ? "arrowUp" : "arrowDown"
})[e], Ao = "logicstudio.args";
function jo(e) {
	let t = [], n = "", r = !1, i = null, a = String(e ?? "");
	for (let e = 0; e < a.length; e++) {
		let o = a[e];
		i === "'" ? o === "'" ? i = null : n += o : o === "\\" && e + 1 < a.length && (i !== "\"" || "\"\\$`".includes(a[e + 1])) ? (n += a[++e], r = !0) : i === "\"" ? o === "\"" ? i = null : n += o : o === "'" || o === "\"" ? (i = o, r = !0) : /\s/.test(o) ? r &&= (t.push(n), n = "", !1) : (n += o, r = !0);
	}
	return r && t.push(n), t;
}
var Mo = class extends t {
	program = null;
	live = null;
	result = "";
	consoles = null;
	owner = null;
	#e;
	#t = null;
	#n = 5;
	constructor(e) {
		super(), this.#e = e;
	}
	statusText() {
		if (!this.program) return "";
		let e = Math.floor((Date.now() - (this.program.started ?? Date.now())) / 1e3), t = `${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}`;
		return (this.owner?.status ? this.owner.status(t) : null) ?? D("run.testing", { time: t });
	}
	provaOverride(e = this.#e.current) {
		let t = this.#e;
		if (!N.listens("run.prova")) return null;
		let n = N.apply("run.prova", null, {
			studio: t,
			tab: e
		});
		return typeof n == "function" ? n : null;
	}
	async test() {
		let e = this.#e;
		if (!e.ws || this.program) return;
		let t = this.provaOverride();
		if (t) return t();
		e.bottom.setProblems([]);
		let n;
		try {
			n = await e.ws.documents();
		} catch (t) {
			e.bottom.setProblems([{ message: t.message }]);
			return;
		}
		let r = this.check(n, { prova: !0 });
		if (r.some((e) => e.level !== "warning")) e.bottom.setProblems(r);
		else {
			try {
				let t = await T.status().catch(() => null);
				this.#n = t?.limits?.testMinutes ?? 5;
				let r = jo(this.argsText());
				await this.startProgram({
					kind: "test",
					name: e.ws.name,
					documents: n,
					fields: r.length ? { args: r } : {}
				});
			} catch (t) {
				e.bottom.setProblems([...r, {
					message: t.message,
					where: t.details?.where ?? null
				}]);
				return;
			}
			r.length && e.bottom.setProblems(r);
		}
	}
	async startProgram({ kind: e, name: t, documents: n, fields: r = {}, owner: i = null }) {
		let a = this.#e;
		if (this.program) throw Error(D("run.busy"));
		if (N.listens("run.before")) {
			let { data: r, stopped: i } = await N.run("run.before", {
				kind: e,
				name: t,
				documents: n
			}, { studio: a });
			if (i) throw Error(D("plugins.stopped", {
				plugin: i.plugin,
				reason: i.reason
			}));
			r?.documents && (n = r.documents);
		}
		return this.result = "", this.program = await T.start({
			...r,
			kind: e,
			name: t,
			documents: n,
			lang: E.lang,
			watch: !0
		}), this.owner = i, this.#r(), N.after("run.start", {
			id: this.program.id,
			kind: e,
			name: t
		}, { studio: a }), this.emit("start", {
			program: this.program,
			kind: e
		}), this.program;
	}
	#r() {
		let e = this.#e;
		this.live = T.live(this.program.id);
		let { display: t } = e.linkDisplay;
		!t.portValues && !t.linkValues && this.live.values(!1), this.consoles = new Pa(this.live);
		let n = (e) => {
			let t = JSON.stringify(e) ?? "null";
			this.result = D("run.closed", { value: t.length > 60 ? `${t.slice(0, 59)}…` : t });
		}, r = ({ status: t, error: n }) => {
			t !== "running" && t !== "starting" && (t === "failed" && n && e.bottom.setProblems([{ message: n }]), this.#a());
		};
		this.live.on("status", r), this.live.on("finished", ({ value: e }) => n(e)), this.live.on("hello", ({ program: e }) => {
			e && e.status !== "running" && e.status !== "starting" && (e.result && n(e.result.value), r(e));
		}), this.live.on("gone", () => this.#a()), this.live.on("error", ({ message: t }) => e.bottom.setProblems([{ message: t }])), e.bottom.attach(this.consoles), this.attachAll(), this.#t = setInterval(() => e.renderStatus(), 1e3), e.refreshBar(), e.renderStatus();
	}
	argsText() {
		let e = this.#i(), t = C.get(Ao, {}) ?? {};
		return e && typeof t[e] == "string" ? t[e] : "";
	}
	#i() {
		let e = this.#e.ws, t = e?.projectFile ?? e?.single;
		try {
			return t ? d.path(t) : null;
		} catch {
			return null;
		}
	}
	async editArgs() {
		let e = this.#e, t = this.#i();
		if (!t) return;
		let n = await v(e.win, {
			icon: "info",
			title: D("args.title"),
			text: D("args.text"),
			fields: [{
				name: "args",
				label: D("args.label"),
				value: this.argsText(),
				placeholder: D("args.placeholder"),
				maxLength: 4e3
			}],
			buttons: ["cancel", {
				value: "ok",
				label: D("args.save"),
				primary: !0
			}],
			width: 520
		});
		if (n?.button !== "ok") return;
		let r = { ...C.get(Ao, {}) ?? {} }, i = String(n.values.args ?? "").trim();
		i ? r[t] = i : delete r[t];
		let a = Object.keys(r);
		for (let e of a.slice(0, Math.max(0, a.length - 50))) delete r[e];
		try {
			C.set(Ao, r);
		} catch {}
		e.refreshBar();
	}
	attachAll() {
		for (let e of this.#e.tabs) this.attachTab(e);
	}
	attachTab(e) {
		this.live && (e.kind === "schema" && e.view.canvas.attach(this.live, e.schema ?? e.label), e.kind === "window" && e.view.attach?.(this.live, e.label));
	}
	async stop() {
		if (!this.program) return;
		let e = this.program.id, t = this.owner;
		this.#a(), await T.stop(e).catch(() => {}), await t?.afterStop?.(e);
	}
	#a() {
		if (!this.program) return;
		clearInterval(this.#t);
		let e = this.program, t = this.owner;
		this.owner = null;
		try {
			t?.onEnd?.(e);
		} catch (e) {
			console.warn("[logicstudio] plugin:", e);
		}
		for (let e of this.#e.tabs) e.kind === "schema" && e.view.canvas.detach(), e.kind === "window" && e.view.detach?.();
		this.live?.close(), this.program = null, this.live = null, this.#e.refreshBar(), this.#e.renderStatus(), N.after("run.stop", {
			id: e.id,
			kind: e.kind
		}, { studio: this.#e }), this.emit("end", {
			program: e,
			kind: e.kind
		});
	}
	async activate() {
		let e = this.#e, t = e.ws;
		if (!t) return;
		if (t.dirty) {
			if (await v(e.win, {
				icon: "warning",
				title: D("run.saveFirst"),
				text: D("run.saveFirstText"),
				buttons: ["cancel", {
					value: "save",
					label: D("close.saveAll"),
					primary: !0
				}]
			}) !== "save") return;
			await e.saveAll();
		}
		let n = t.projectFile ?? t.single, r = d.path(n);
		try {
			let n = (await T.programs()).filter((e) => e.kind === "active" && e.source?.path === r);
			if (n.length) {
				if (await v(e.win, {
					icon: "power",
					title: D("run.alreadyActive", { name: t.name }),
					text: D("run.alreadyActiveText"),
					buttons: ["cancel", {
						value: "replace",
						label: D("run.replace"),
						primary: !0
					}]
				}) !== "replace") return;
				for (let e of n) await T.forget(e.id);
			}
			let i = await t.documents(), a = await T.start({
				kind: "active",
				name: t.name,
				documents: i,
				source: { path: r },
				lang: E.lang
			});
			await v(e.win, {
				icon: "power",
				title: D("run.activated", { name: a.name }),
				text: D("run.activatedText")
			}), e.home.refresh();
		} catch (t) {
			e.bottom.setProblems([{
				message: t.message,
				where: t.details?.where ?? null
			}]);
		}
	}
	check(e, { prova: t = !1 } = {}) {
		let n = this.#e, r = [];
		for (let [i, a] of Object.entries(e.schemas)) for (let o of a.blocks ?? []) {
			let a = n.blockDef(o.type);
			if (!a) r.push({
				message: D("problems.missingBlock", {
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
					message: D("problems.testOnly", { block: o.label ?? o.id }),
					where: {
						schema: i,
						block: o.id
					}
				}), a.role === "component") {
					let t = e.windows[o.config?.window];
					t ? JSON.stringify(t.root).includes(`"id":"${o.config.component}"`) || r.push({
						message: D("problems.noComponent", {
							block: o.id,
							component: o.config?.component ?? ""
						}),
						where: {
							schema: i,
							block: o.id
						}
					}) : r.push({
						message: D("problems.noWindow", {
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
					message: D("problems.noPortName"),
					where: {
						schema: i,
						block: o.id
					}
				});
			}
		}
		return e.project && Object.keys(e.windows).length && !e.project.main && r.push({
			level: "warning",
			message: D("problems.noMain")
		}), r;
	}
}, No = {
	save: "logicstudio.save",
	test: "logicstudio.test",
	docs: "logicstudio.docs",
	palette: "logicstudio.palette"
}, K = ["schema"], Po = ["window"], Fo = ["schema", "window"], Io = ["map"], Lo = ["schema", "map"], Ro = ["script"], zo = [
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
		cmd: No.save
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
		kinds: Fo,
		fixed: ["Ctrl+V"]
	},
	{
		id: "cut",
		label: "clip.cut",
		tab: "home",
		panel: "clip.group",
		icon: "cut",
		kinds: Fo,
		fixed: ["Ctrl+X"],
		also: ["component"]
	},
	{
		id: "copy",
		label: "clip.copy",
		tab: "home",
		panel: "clip.group",
		icon: "copy",
		kinds: Fo,
		fixed: ["Ctrl+C"],
		also: ["component"]
	},
	{
		id: "selectAll",
		label: "menu.selectAll",
		tab: "home",
		panel: "bar.selection",
		icon: "lasso",
		kinds: K,
		fixed: ["Ctrl+A"]
	},
	{
		id: "duplicate",
		label: "menu.duplicate",
		tab: "home",
		panel: "bar.selection",
		icon: "copy",
		kinds: K,
		fixed: ["Ctrl+D"],
		also: ["block", "group"]
	},
	{
		id: "remove",
		label: "bar.remove",
		tab: "home",
		panel: "bar.selection",
		icon: "trash",
		kinds: Fo,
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
		kinds: K
	},
	{
		id: "addBlock",
		label: "bar.addBlock",
		tab: "home",
		panel: "bar.blocks",
		icon: "plus",
		kinds: K
	},
	{
		id: "label",
		label: "menu.label",
		tab: "home",
		panel: "bar.blocks",
		icon: "pencil",
		kinds: K,
		also: ["block"]
	},
	{
		id: "mirror",
		label: "menu.mirror",
		tab: "home",
		panel: "bar.blocks",
		icon: "mirror",
		kinds: K,
		also: ["block"]
	},
	{
		id: "align",
		label: "tb.align",
		tab: "home",
		panel: "bar.arrange",
		icon: "cols",
		kinds: K,
		also: ["block"]
	},
	{
		id: "group",
		label: "group.make",
		tab: "home",
		panel: "bar.arrange",
		icon: "group",
		kinds: K,
		fixed: ["Ctrl+G"],
		also: ["block"]
	},
	{
		id: "ungroup",
		label: "group.ungroup",
		tab: "home",
		panel: "bar.arrange",
		icon: "group",
		kinds: K,
		fixed: ["Ctrl+Shift+G"],
		also: ["group"]
	},
	{
		id: "addComponent",
		label: "bar.addComponent",
		tab: "home",
		panel: "bar.components",
		icon: "plus",
		kinds: Po
	},
	{
		id: "design",
		label: "window.design",
		tab: "home",
		panel: "bar.mode",
		icon: "pencil",
		kinds: Po
	},
	{
		id: "preview",
		label: "window.preview",
		tab: "home",
		panel: "bar.mode",
		icon: "eye",
		kinds: Po
	},
	{
		id: "scriptAddInput",
		label: "script.addInput",
		tab: "home",
		panel: "script.group",
		icon: "portIn",
		kinds: Ro
	},
	{
		id: "scriptAddOutput",
		label: "script.addOutput",
		tab: "home",
		panel: "script.group",
		icon: "portOut",
		kinds: Ro
	},
	{
		id: "scriptAddParam",
		label: "script.addParam",
		tab: "home",
		panel: "script.group",
		icon: "slider",
		kinds: Ro
	},
	{
		id: "customSaveAs",
		label: "custom.saveAs",
		tab: "home",
		panel: "custom.group",
		icon: "save",
		kinds: Ro
	},
	{
		id: "scriptLangDocs",
		label: "script.langDocs",
		tab: "home",
		panel: "script.lang",
		icon: "help",
		kinds: Ro
	},
	{
		id: "scriptBack",
		label: "script.backTo",
		tab: "home",
		panel: "script.back",
		icon: "blocks",
		kinds: Ro
	},
	{
		id: "run",
		label: "tb.test",
		tab: "run",
		panel: "bar.test",
		icon: "play",
		cmd: No.test
	},
	{
		id: "args",
		label: "tb.args",
		tab: "run",
		panel: "bar.test",
		icon: "terminal"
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
		kinds: Lo
	},
	{
		id: "zoomIn",
		label: "tb.zoomIn",
		tab: "view",
		panel: "bar.zoom",
		icon: "plus",
		kinds: K
	},
	{
		id: "zoomOut",
		label: "tb.zoomOut",
		tab: "view",
		panel: "bar.zoom",
		icon: "minus",
		kinds: K
	},
	{
		id: "zoomReset",
		label: "tb.zoomReset",
		tab: "view",
		panel: "bar.zoom",
		icon: "search",
		kinds: K
	},
	{
		id: "portValues",
		label: "bar.portValues",
		tab: "view",
		panel: "bar.links",
		icon: "portIn",
		kinds: K
	},
	{
		id: "linkValues",
		label: "bar.linkValues",
		tab: "view",
		panel: "bar.links",
		icon: "tag",
		kinds: K
	},
	{
		id: "linkArrows",
		label: "bar.linkArrows",
		tab: "view",
		panel: "bar.links",
		icon: "arrowRight",
		kinds: K
	},
	{
		id: "linkFlow",
		label: "bar.linkFlow",
		tab: "view",
		panel: "bar.links",
		icon: "wave",
		kinds: K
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
		cmd: No.palette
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
		cmd: No.docs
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
		kinds: K
	},
	{
		id: "openWindow",
		label: "menu.openWindow",
		tab: "block",
		panel: "bar.ctx.block",
		icon: "window",
		kinds: K
	},
	{
		id: "blockDocs",
		label: "bar.blockDocs",
		tab: "block",
		panel: "bar.ctx.block",
		icon: "help",
		kinds: K
	},
	{
		id: "addToGroup",
		label: "group.addTo",
		tab: "block",
		panel: "bar.group",
		icon: "group",
		kinds: K
	},
	{
		id: "takeOut",
		label: "group.takeOut",
		tab: "block",
		panel: "bar.group",
		icon: "arrowLeft",
		kinds: K
	},
	{
		id: "groupCollapsed",
		label: "bar.groupCollapsed",
		tab: "group",
		panel: "bar.group",
		icon: "minus",
		kinds: K
	},
	{
		id: "groupRename",
		label: "group.rename",
		tab: "group",
		panel: "bar.group",
		icon: "pencil",
		kinds: K
	},
	{
		id: "groupThread",
		label: "group.threadToggle",
		tab: "group",
		panel: "bar.group",
		icon: "chip",
		kinds: K
	},
	{
		id: "groupDocs",
		label: "bar.groupDocs",
		tab: "group",
		panel: "bar.group",
		icon: "help",
		kinds: K
	},
	{
		id: "linkDocs",
		label: "bar.linkDocs",
		tab: "link",
		panel: "bar.ctx.link",
		icon: "help",
		kinds: K
	},
	{
		id: "openObject",
		label: "menu.openObject",
		tab: "component",
		panel: "bar.ctx.component",
		icon: "blocks",
		kinds: Po
	},
	{
		id: "templateComponent",
		label: "keys.templateComponent",
		tab: "component",
		panel: "bar.ctx.component",
		icon: "template",
		kinds: Po
	},
	{
		id: "componentDocs",
		label: "bar.componentDocs",
		tab: "component",
		panel: "bar.ctx.component",
		icon: "help",
		kinds: Po
	},
	{
		id: "openElement",
		label: "explorer.open",
		tab: "element",
		panel: "bar.ctx.element",
		icon: "open",
		kinds: Io
	},
	{
		id: "makeMain",
		label: "explorer.makeMain",
		tab: "element",
		panel: "bar.ctx.element",
		icon: "star",
		kinds: Io
	},
	{
		id: "templateElement",
		label: "keys.templateElement",
		tab: "element",
		panel: "bar.ctx.element",
		icon: "template",
		kinds: Io
	},
	{
		id: "elementDocs",
		label: "menu.docs",
		tab: "element",
		panel: "bar.ctx.element",
		icon: "help",
		kinds: Io
	}
], Bo = new Map(zo.map((e) => [e.id, e])), Vo = () => N.buttons.map((e) => ({
	...e,
	id: `${e.plugin}.${e.id}`
})), Ho = () => [...zo, ...Vo()], Uo = (e) => Bo.get(e) ?? Vo().find((t) => t.id === e), Wo = (e, t) => {
	let n = e?.[t];
	return e?.plugin ? String((typeof n == "function" ? n() : n) ?? "") : D(n);
}, Go = (e) => `logicstudio.fixed.${e}`, Ko = (e) => Uo(e)?.cmd ?? `logicstudio.bar.${e}`;
function q(e) {
	let t = Uo(e);
	if (!t) throw Error(`Logic Studio: button not in barKeys.js nor a plugin's: ${e}`);
	let n = t.plugin ? () => Wo(t, "tip") || Wo(t, "label") : () => D(`tip.${e}`);
	return t.cmd ? {
		id: e,
		tip: n
	} : {
		id: e,
		keys: Ko(e),
		tip: n
	};
}
// app/ide-api-names.js
var qo = Object.freeze(/* @__PURE__ */ "t.i18n.logic.LogicDocument.LogicSchema.LogicWindow.LogicProject.LOGIC_FORMATS.LOGIC_EXTENSIONS.portsOf.substituteDef.linkKey.LogicUI.LogicConsoles.LogicConsoleView.templates.TEMPLATE_KINDS.saveAsTemplate.startOptions.isScript.scriptKind.isTestBlock.substituteScript.writeScript.headerOf.customBlocks.customSubstitutes.prefs.childNamed.kb.CMD.plugins".split(".")), Jo = Object.freeze({
	t: D,
	i18n: E,
	logic: T,
	LogicDocument: ve,
	LogicSchema: Me,
	LogicWindow: Ie,
	LogicProject: Le,
	LOGIC_FORMATS: O,
	LOGIC_EXTENSIONS: k,
	portsOf: be,
	substituteDef: ke,
	linkKey: Ne,
	LogicUI: ja,
	LogicConsoles: Pa,
	LogicConsoleView: Ia,
	templates: F,
	TEMPLATE_KINDS: It,
	saveAsTemplate: Vn,
	startOptions: zn,
	isScript: $r,
	scriptKind: ei,
	isTestBlock: ti,
	substituteScript: oi,
	writeScript: ri,
	headerOf: ni,
	customBlocks: H,
	customSubstitutes: xi,
	prefs: U,
	childNamed: Ft,
	kb: q,
	CMD: No,
	plugins: N
});
for (let e of qo) if (!(e in Jo)) throw Error(`ide-api.js: ${e} manca`);
var Yo = Symbol.for("logicstudio.ide");
globalThis[Yo] = Jo;
// app/market.js
var Xo = [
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
], Zo = () => m.user?.role === "admin", J = (e) => e && typeof e == "object" ? e[E.lang] ?? e[String(E.lang).split("-")[0]] ?? e.en ?? "" : String(e ?? ""), Qo = (e) => e?.author?.name ?? e?.publisher?.name ?? "", $o = class {
	win;
	#e;
	#t = null;
	#n = "";
	#r = "";
	#i = "";
	#a = "";
	#o = "";
	#s = "all";
	#c = null;
	#l = 0;
	#u = f("div", {
		class: "ls-mk-list",
		role: "list"
	});
	#d = f("div", { class: "ls-mk-head" });
	#f = f("span", { class: "ls-mk-upd" });
	#p = f("div", {
		class: "ls-mk-note",
		"aria-live": "polite"
	});
	#m = f("div", {
		class: "ls-mk-page",
		hidden: !0
	});
	constructor(e) {
		this.#e = e, this.win = new a({
			title: D("mk.title"),
			icon: "download",
			width: 860,
			height: 600,
			minWidth: 560,
			minHeight: 360
		});
		let t = w({
			placeholder: D("mk.search"),
			label: D("mk.search"),
			onInput: (e) => {
				this.#i = String(e).trim().toLowerCase(), this.#_();
			}
		}), n = x({
			value: "",
			label: D("mk.category"),
			options: [{
				value: "",
				label: D("mk.allCategories")
			}, ...Xo.map((e) => ({
				value: e,
				label: D(`mk.cat.${e}`)
			}))],
			onChange: (e) => {
				this.#a = e, this.#_();
			}
		}), r = x({
			value: "",
			label: D("mk.kind"),
			options: [
				{
					value: "",
					label: D("mk.kind.all")
				},
				{
					value: "library",
					label: D("mk.kind.library")
				},
				{
					value: "plugin",
					label: D("mk.kind.plugin")
				}
			],
			onChange: (e) => {
				this.#o = e, this.#_();
			}
		}), i = x({
			value: "all",
			label: D("mk.show"),
			options: [
				{
					value: "all",
					label: D("mk.show.all")
				},
				{
					value: "installed",
					label: D("mk.show.installed")
				},
				{
					value: "updates",
					label: D("mk.show.updates")
				}
			],
			onChange: (e) => {
				this.#s = e, this.#_();
			}
		});
		this.#d.append(t, r, n, i, o({
			label: D("mk.check"),
			icon: p("sync"),
			onClick: () => this.load({ fresh: !0 })
		}), this.#f, Zo() ? o({
			label: D("mk.sources"),
			icon: p("gear"),
			onClick: () => this.#O()
		}) : null), this.win.body.append(f("div", { class: "ls-mk" }, this.#d, this.#p, this.#u, this.#m)), this.win.body.addEventListener("keydown", (e) => {
			this.#c && !e.defaultPrevented && (e.key === "Escape" || e.altKey && e.key === "ArrowLeft") && (e.preventDefault(), e.stopPropagation(), this.close());
		}), this.load({ fresh: !0 });
	}
	async load({ fresh: e = !1 } = {}) {
		this.#r = this.#r || D("mk.reading"), this.#_();
		try {
			this.#t = await T.market.list({ fresh: e }), this.#n = "";
		} catch (e) {
			this.#n = e.status === 404 ? D("mk.oldEngine") : e.message;
		}
		this.#r = "", this.#_();
	}
	open(e) {
		this.#c || (this.#l = this.#u.scrollTop), this.#c = e, this.#_(), this.#m.scrollTop = 0, this.#m.querySelector(".ls-mk-back")?.focus();
	}
	close() {
		let e = this.#c;
		this.#c = null, this.#_(), this.#u.scrollTop = this.#l, this.#u.querySelector(`[data-module="${CSS.escape(e ?? "")}"]`)?.focus();
	}
	#h() {
		return (this.#t?.modules ?? []).filter((e) => e.updates.me || this.#t.admin && e.updates.all);
	}
	#g() {
		let e = this.#i;
		return (this.#t?.modules ?? []).filter((t) => {
			if (this.#a && t.category !== this.#a || this.#o && (t.kind ?? "library") !== this.#o) return !1;
			let n = t.installed.me || t.installed.all;
			return this.#s === "installed" && !n || this.#s === "updates" && !(t.updates.me || this.#t.admin && t.updates.all) ? !1 : !e || [
				t.name,
				J(t.label),
				J(t.description),
				Qo(t),
				...t.types ?? []
			].some((t) => String(t ?? "").toLowerCase().includes(e));
		});
	}
	#_() {
		let e = [];
		this.#r && e.push(f("p", { class: "ls-mk-busy" }, this.#r)), this.#n && e.push(f("p", { class: "ls-mk-err" }, this.#n));
		for (let t of this.#t?.errors ?? []) e.push(f("p", { class: "ls-mk-err" }, D("mk.sourceError", {
			source: t.name,
			error: t.error
		})));
		this.#t?.checkedAt && !this.#c && e.push(f("p", { class: "ls-mk-hint" }, D("mk.checked", { when: E.date(this.#t.checkedAt, {
			dateStyle: "short",
			timeStyle: "short"
		}) }))), this.#p.replaceChildren(...e);
		let t = this.#h().length, n = o({
			label: t ? D("mk.updateAllN", { n: t }) : D("mk.updateAll"),
			primary: t > 0,
			onClick: () => this.#D()
		});
		n.disabled = !t || !!this.#r, n.title = t ? "" : D("mk.nothingToUpdate"), this.#f.replaceChildren(n);
		let r = this.#c && this.#t?.modules.find((e) => e.name === this.#c);
		this.#c && !r && this.#t && (this.#c = null), this.#d.hidden = !!r, this.#u.hidden = !!r, this.#m.hidden = !r;
		let i = r ? `${D("mk.title")} · ${J(r.label) || r.name}` : D("mk.title");
		if (this.win.title !== i && this.win.setTitle(i), r) {
			this.#m.replaceChildren(...this.#S(r));
			return;
		}
		if (this.#m.replaceChildren(), !this.#t) {
			this.#u.replaceChildren();
			return;
		}
		let a = this.#g();
		this.#u.replaceChildren(...a.length ? a.map((e) => this.#x(e)) : [f("p", { class: "ls-empty" }, D("mk.none"))]);
	}
	#v(e) {
		let t = this.#t.admin, n = (e, t) => f("span", { class: `ls-mk-tag ${e}` }, t);
		return [
			e.kind === "plugin" ? n("plugin", D("mk.pluginBadge")) : null,
			e.installed.me ? n("me", D("mk.forMe", { version: e.installed.me })) : null,
			e.installed.all ? n("all", D("mk.forAll", { version: e.installed.all })) : null,
			e.updates.me || t && e.updates.all ? n("up", D("mk.updateTag", { version: e.latest })) : null,
			e.status.me?.state === "failed" || e.status.all?.state === "failed" ? n("err", D("mk.failed")) : null,
			e.offered ? null : n("gone", D("mk.notOffered"))
		].filter(Boolean);
	}
	#y(e) {
		let t = e.installed.me || e.installed.all, n;
		if (!t) n = o({
			label: D("mk.install"),
			primary: !0,
			onClick: (t) => {
				t.stopPropagation(), this.#C(e);
			}
		}), n.disabled = !!this.#r || !e.offered, e.offered || (n.title = D("mk.notOffered"));
		else {
			let t = this.#b(e);
			n = o({
				label: D("mk.uninstall"),
				danger: !0,
				onClick: (t) => {
					t.stopPropagation(), this.#w(e);
				}
			}), n.disabled = !!this.#r || !t.length, t.length || (n.title = e.name === "core" && this.#t.admin ? D("mk.coreStays") : D("mk.onlyAdminRemoves"));
		}
		return n.classList.add("ls-mk-main"), n;
	}
	#b(e) {
		return [e.installed.me && "me", this.#t.admin && e.installed.all && e.name !== "core" && "all"].filter(Boolean);
	}
	#x(e) {
		let t = [e.blockCount ? D("mk.blocks", { n: e.blockCount }) : null, e.componentCount ? D("mk.components", { n: e.componentCount }) : null].filter(Boolean).join(" · "), n = Qo(e), r = (e.capabilities ?? []).map((e) => D(`mk.capShort.${e}`)), i = f("div", {
			class: "ls-mk-card",
			role: "listitem",
			tabindex: 0,
			"data-module": e.name,
			title: D("mk.openPage"),
			"aria-label": `${J(e.label) || e.name} ${e.latest ?? e.version}`,
			onclick: () => this.open(e.name),
			onkeydown: (t) => {
				(t.key === "Enter" || t.key === " ") && t.target === i && (t.preventDefault(), this.open(e.name));
			}
		}, s({
			glyph: e.icon?.glyph ?? "blocks",
			color: e.icon?.color ?? "#2da44e"
		}), f("div", { class: "ls-mk-body" }, f("div", { class: "ls-mk-title" }, f("b", {}, J(e.label) || e.name), f("span", { class: "ls-mk-ver" }, e.latest ?? e.version), ...this.#v(e)), e.description ? f("p", { class: "ls-mk-desc" }, J(e.description)) : null, f("small", {}, [
			e.name,
			t,
			n ? D("mk.by", { author: n }) : null,
			e.sourceName ? D("mk.from", { source: e.sourceName }) : null
		].filter(Boolean).join(" · ")), r.length ? f("small", { class: "ls-mk-caps" }, D("mk.capsLine", { caps: r.join(", ") })) : null), f("div", { class: "ls-mk-acts" }, this.#y(e)));
		return i;
	}
	#S(e) {
		let t = this.#t.admin, n = !!this.#r, r = J(e.label) || e.name, i = Qo(e), a = [this.#y(e)], c = (e, t, r = {}) => {
			let i = o({
				label: e,
				...r,
				onClick: t
			});
			i.disabled = n, a.push(i);
		};
		e.updates.me && c(D("mk.updateMe", { version: e.latest }), () => this.#E(e, () => T.market.update(e.name, "me")), { primary: !0 }), t && e.updates.all && c(D("mk.updateAllOne", { version: e.latest }), () => this.#E(e, () => T.market.update(e.name, "all")), { primary: !0 }), e.offered && e.installed.me && !e.installed.all && c(D(t ? "mk.alsoAll" : "mk.ask"), () => t ? this.#C(e, "all") : this.#T(e));
		let l = e.screenshots ?? [], u = e.latest ?? e.version, d = f("figure", { class: "ls-mk-shot" }), p = (t) => {
			let n = J(l[t]?.caption), i = f("img", {
				src: T.market.screenshotUrl(e.name, t, u),
				alt: n || D("mk.shotAlt", { module: r }),
				loading: "lazy"
			});
			i.addEventListener("error", () => d.replaceChildren(m()), { once: !0 }), d.replaceChildren(i, n ? f("figcaption", {}, n) : null), h.querySelectorAll("button").forEach((e, n) => e.setAttribute("aria-pressed", String(t === n)));
		}, m = () => f("div", { class: "ls-mk-noshot" }, s({
			glyph: e.icon?.glyph ?? "blocks",
			color: e.icon?.color ?? "#2da44e"
		}), f("small", {}, D("mk.noShot"))), h = f("div", { class: "ls-mk-thumbs" }, ...l.length > 1 ? l.map((t, n) => f("button", {
			type: "button",
			"aria-label": J(t.caption) || D("mk.shotN", { n: n + 1 }),
			onclick: () => p(n)
		}, f("img", {
			src: T.market.screenshotUrl(e.name, n, u),
			alt: "",
			loading: "lazy"
		}))) : []);
		l.length ? p(0) : d.replaceChildren(m());
		let g = [
			e.blockCount ? D("mk.blocks", { n: e.blockCount }) : null,
			e.componentCount ? D("mk.components", { n: e.componentCount }) : null,
			e.category ? D(`mk.cat.${e.category}`) : null
		].filter(Boolean).join(" · "), _ = (e, ...t) => f("div", { class: "ls-mk-fact" }, f("h4", {}, e), ...t), v = e.dependencies ?? [], y = e.credits ?? [], b = [e.installed.me ? D("mk.forMe", { version: e.installed.me }) : null, e.installed.all ? D("mk.forAll", { version: e.installed.all }) : null].filter(Boolean), ee = e.status.me?.error ?? e.status.all?.error, te = (e, t) => f("a", {
			href: e,
			target: "_blank",
			rel: "noopener noreferrer"
		}, t);
		return [f("div", { class: "ls-mk-pagebar" }, f("button", {
			type: "button",
			class: "ls-mk-back",
			onclick: () => this.close()
		}, "← ", D("mk.back"))), f("div", { class: "ls-mk-det" }, f("div", { class: "ls-mk-dettop" }, s({
			glyph: e.icon?.glyph ?? "blocks",
			color: e.icon?.color ?? "#2da44e"
		}, "ls-mk-bigicon"), f("div", { class: "ls-mk-dethead" }, f("h2", {}, r, " ", f("span", { class: "ls-mk-ver" }, u)), f("small", {}, [
			e.name,
			i ? D("mk.by", { author: i }) : null,
			e.sourceName ? D("mk.from", { source: e.sourceName }) : null
		].filter(Boolean).join(" · ")), f("div", { class: "ls-mk-title" }, ...this.#v(e))), f("div", { class: "ls-mk-detacts" }, ...a)), f("div", { class: "ls-mk-detmain" }, d, h, e.description ? f("p", { class: "ls-mk-detdesc" }, J(e.description)) : null, ee ? f("p", { class: "ls-mk-err" }, ee) : null), f("div", { class: "ls-mk-facts" }, _(D("mk.author"), i ? e.author?.url ? te(e.author.url, i) : i : D("mk.unknown"), e.publisher?.name && e.publisher.name !== i ? f("small", {}, ` · ${D("mk.publishedBy", { publisher: e.publisher.name })}`) : null), g ? _(D("mk.contains"), g) : null, _(D("mk.installedAs"), b.length ? b.join(" · ") : D("mk.notInstalled")), v.length ? _(D("mk.needs"), f("ul", {}, ...v.map((e) => {
			let t = this.#t.modules.find((t) => t.name === e.module), n = J(t?.label) || e.module;
			return f("li", {}, t ? f("button", {
				type: "button",
				class: "ls-mk-link",
				onclick: () => this.open(e.module)
			}, n) : n, e.version ? ` ${e.version}` : "", e.reason ? f("small", {}, ` — ${J(e.reason)}`) : null);
		}))) : null, e.kind === "plugin" ? _(D("mk.runsTitle"), f("ul", {}, ...ts(e).map((e) => f("li", {}, e))), (e.contributes?.fileTypes ?? []).length ? f("small", {}, D("mk.opens", { list: e.contributes.fileTypes.map((e) => `${J(e.label)} (.${e.ext})`).join(", ") })) : null) : null, _(D("mk.mayDoTitle"), (e.capabilities ?? []).length ? f("ul", {}, ...e.capabilities.map((e) => f("li", {}, D(`mk.cap.${e}`)))) : D("mk.mayNothing")), e.installed.me || e.installed.all ? _(D("mk.docs"), f("button", {
			type: "button",
			class: "ls-mk-link",
			onclick: () => this.#e.showDoc?.(`${e.name}/index`)
		}, D("mk.openDocs"))) : null, _(D("mk.credits"), y.length ? f("ul", {}, ...y.map((e) => f("li", {}, e.url ? te(e.url, e.name) : e.name, f("small", {}, ` ${[e.version, e.license].filter(Boolean).join(" · ")}`)))) : D("mk.noCredits"))))];
	}
	async #C(e, t = null) {
		let n = this.#t.admin, r = J(e.label) || e.name, i = null, a = null;
		try {
			t !== "all" && (i = await T.market.plan(e.name, "me")), n && (a = await T.market.plan(e.name, "all"));
		} catch (e) {
			await v(this.win, {
				icon: "error",
				title: D("mk.cannot", { module: r }),
				text: e.message
			});
			return;
		}
		let o = (i?.steps ?? []).filter((t) => t.name !== e.name), s = (a?.steps ?? []).filter((t) => t.name !== e.name), c = new Set(o.map((e) => e.name)), l = [...o, ...s.filter((e) => !c.has(e.name)).map((e) => ({
			...e,
			onlyAll: t !== "all"
		}))], u = e.capabilities ?? [], d = await v(this.win, {
			icon: "blocks",
			width: 520,
			title: D(t === "all" ? "mk.confirmAll" : "mk.installQ", { module: r }),
			text: D(t === "all" ? "mk.confirmAllText" : n ? "mk.whoText" : "mk.whoTextUser"),
			content: f("div", { class: "ls-mk-plan" }, e.kind === "plugin" ? ns(e) : null, l.length ? f("div", {}, f("b", {}, D("mk.withIt")), f("ul", {}, ...l.map((e) => f("li", {}, `${e.name} ${e.version}`, e.reason ? f("small", {}, ` — ${J(e.reason)}`) : null, e.onlyAll ? f("small", {}, ` (${D("mk.onlyForAll")})`) : null)))) : null, u.length ? f("div", {}, f("b", {}, D("mk.mayDo")), f("ul", {}, ...u.map((e) => f("li", {}, D(`mk.cap.${e}`))))) : null),
			buttons: t === "all" ? ["cancel", {
				value: "all",
				label: D("mk.install"),
				primary: !0
			}] : [
				"cancel",
				{
					value: "me",
					label: D("mk.forMeBtn"),
					primary: !n
				},
				{
					value: "all",
					label: D("mk.forAllBtn"),
					primary: n
				}
			]
		});
		d === "me" ? await this.#E(e, () => T.market.install(e.name, "me")) : d === "all" && n ? await this.#E(e, () => T.market.install(e.name, "all")) : d === "all" && await this.#T(e);
	}
	async #w(e) {
		let t = this.#b(e);
		if (!t.length) return;
		let n = J(e.label) || e.name, r = t.length > 1, i = await v(this.win, {
			icon: "warning",
			title: r ? D("mk.uninstallQ", { module: n }) : t[0] === "all" ? D("mk.removeAllQ", { module: n }) : D("mk.removeMeQ", { module: n }),
			text: D("mk.removeText"),
			buttons: r ? [
				"cancel",
				{
					value: "me",
					label: D("mk.forMeBtn"),
					danger: !0
				},
				{
					value: "all",
					label: D("mk.forAllBtn"),
					danger: !0
				}
			] : ["cancel", {
				value: t[0],
				label: D("mk.uninstall"),
				danger: !0
			}]
		});
		t.includes(i) && await this.#E(e, () => T.market.remove(e.name, i));
	}
	async #T(e) {
		try {
			let { asked: t } = await T.market.request(e.name, E.lang);
			await v(this.win, {
				icon: "info",
				title: D("mk.asked"),
				text: D("mk.askedText", { n: t })
			});
		} catch (e) {
			await v(this.win, {
				icon: "error",
				title: D("mk.askFailed"),
				text: e.message
			});
		}
	}
	async #E(e, t) {
		this.#r = D("mk.working", { module: J(e.label) || e.name }), this.#_();
		let n = [];
		try {
			n = ((await t())?.done ?? []).filter((e) => e.error).map((e) => `${e.name}: ${e.error}`);
		} catch (e) {
			n = [e.message];
		}
		this.#r = "", await this.#e.loadCatalog?.(), await this.load(), n.length && await v(this.win, {
			icon: "error",
			title: D("mk.failedTitle"),
			text: n.join("\n")
		});
	}
	async #D() {
		let e = this.#h();
		if (!e.length) return;
		this.#r = D("mk.updating", { n: e.length }), this.#_();
		let t = [];
		for (let n of e) for (let e of [n.updates.me && "me", this.#t.admin && n.updates.all && "all"].filter(Boolean)) try {
			let r = await T.market.update(n.name, e);
			t.push(...(r?.done ?? []).filter((e) => e.error).map((e) => `${e.name}: ${e.error}`));
		} catch (e) {
			t.push(`${n.name}: ${e.message}`);
		}
		this.#r = "", await this.#e.loadCatalog?.(), await this.load(), await v(this.win, t.length ? {
			icon: "error",
			title: D("mk.failedTitle"),
			text: t.join("\n")
		} : {
			icon: "info",
			title: D("mk.updated"),
			text: D("mk.updatedText")
		});
	}
	async #O() {
		let e = () => (this.#t?.sources ?? []).map((e) => f("div", { class: "ls-mk-src" }, f("div", {}, f("b", {}, e.name), f("small", {}, `${e.url} · ${e.path}`)), o({
			label: e.enabled ? D("mk.srcOff") : D("mk.srcOn"),
			onClick: () => this.#k(() => T.market.changeSource(e.id, { enabled: !e.enabled }), t)
		}), o({
			label: D("mk.srcRemove"),
			danger: !0,
			confirm: D("mk.srcRemoveConfirm"),
			onClick: () => this.#k(() => T.market.removeSource(e.id), t)
		}))), t = f("div", { class: "ls-mk-srcs" });
		t.refresh = () => t.replaceChildren(...e()), t.refresh();
		let n = await v(this.win, {
			icon: "gear",
			width: 600,
			title: D("mk.sources"),
			text: D("mk.sourcesText"),
			content: t,
			fields: [
				{
					name: "name",
					label: D("mk.srcName"),
					value: "",
					maxLength: 60
				},
				{
					name: "url",
					label: D("mk.srcUrl"),
					value: "",
					placeholder: "https://github.com/…"
				},
				{
					name: "path",
					label: D("mk.srcPath"),
					value: "logicstudio-modules",
					maxLength: 120
				}
			],
			buttons: [{
				value: "close",
				label: D("mk.close")
			}, {
				value: "add",
				label: D("mk.srcAdd"),
				primary: !0
			}]
		});
		if (n?.button === "add" && String(n.values.url ?? "").trim()) {
			this.#r = D("mk.reading"), this.#_();
			try {
				await T.market.addSource({
					name: n.values.name,
					url: n.values.url,
					path: n.values.path
				});
			} catch (e) {
				await v(this.win, {
					icon: "error",
					title: D("mk.srcFailed"),
					text: e.message
				});
			}
			this.#r = "", await this.load({ fresh: !0 });
		}
	}
	async #k(e, t) {
		try {
			await e();
		} catch (e) {
			await v(this.win, {
				icon: "error",
				title: D("mk.srcFailed"),
				text: e.message
			});
		}
		await this.load({ fresh: !0 }), t.refresh();
	}
};
function es(e, t = null) {
	return e.market ? e.market.load({ fresh: !0 }) : (e.market = new $o(e), e.market.win.on("destroy", () => {
		e.market = null;
	})), typeof t == "string" && t && e.market.open(t), e.openWindow(e.market.win, "market"), e.market;
}
function ts(e) {
	let t = e.runs ?? {};
	return [
		"ide",
		"engine",
		"worker",
		"cli"
	].filter((e) => t[e]).map((e) => D(`mk.runs.${e}`));
}
function ns(e) {
	let t = ts(e);
	return f("div", {
		class: "ls-notice ls-mk-plugwarn",
		role: "note"
	}, p("warning"), f("div", {}, f("b", {}, D("mk.pluginWarnTitle")), f("p", {}, D("mk.pluginWarn")), t.length ? f("small", {}, D("mk.runsLine", { list: t.join(", ") })) : null));
}
async function rs(e, t) {
	let n = String(t ?? "").toLowerCase();
	if (!n) return !1;
	let r;
	try {
		r = await T.market.list();
	} catch {
		return !1;
	}
	let i = (r?.modules ?? []).filter((e) => e.kind === "plugin" && e.offered && (e.contributes?.fileTypes ?? []).some((e) => e.ext === n));
	if (!i.length) return !1;
	let a = r.admin, o = i[0], s = J(o.label) || o.name, c = await v(e.win, {
		icon: "blocks",
		width: 520,
		title: D("mk.offerTitle", { ext: n }),
		text: D("mk.offerText", {
			module: s,
			ext: n
		}),
		content: f("div", { class: "ls-mk-plan" }, ns(o), i.length > 1 ? f("small", {}, D("mk.offerOthers", { list: i.slice(1).map((e) => J(e.label) || e.name).join(", ") })) : null),
		buttons: [
			"cancel",
			{
				value: "page",
				label: D("mk.openPage")
			},
			{
				value: "me",
				label: D("mk.installMe"),
				primary: !a
			},
			...a ? [{
				value: "all",
				label: D("mk.installAll"),
				primary: !0
			}] : []
		]
	});
	if (c === "page") return es(e, o.name), !1;
	if (c !== "me" && c !== "all") return !1;
	try {
		let t = ((await T.market.install(o.name, c))?.done ?? []).filter((e) => e.error).map((e) => `${e.name}: ${e.error}`);
		return !t.length || (await v(e.win, {
			icon: "error",
			title: D("mk.failedTitle"),
			text: t.join("\n")
		}), !1);
	} catch (t) {
		return await v(e.win, {
			icon: "error",
			title: D("mk.failedTitle"),
			text: t.message
		}), !1;
	}
}
function is(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of Object.values(e?.schemas ?? {})) for (let e of n?.blocks ?? []) e?.type && t.add(e.type);
	let n = (e) => {
		e?.type && t.add(e.type), (e?.children ?? []).forEach(n);
	};
	for (let t of Object.values(e?.windows ?? {})) n(t?.root);
	return t;
}
async function as(e, t) {
	let n;
	try {
		let e = await T.catalog(), r = /* @__PURE__ */ new Set();
		for (let t of e?.packages ?? []) for (let e of [...t.blocks ?? [], ...t.components ?? []]) r.add(e.type);
		n = [...is(t)].filter((e) => e.includes(".") && !r.has(e));
	} catch {
		return !1;
	}
	if (!n.length) return !1;
	let r;
	try {
		r = await T.market.list();
	} catch {
		return !1;
	}
	let i = (r?.modules ?? []).filter((e) => e.offered), a = /* @__PURE__ */ new Map(), o = [];
	for (let e of n) {
		let t = e.split(".")[0], n = i.filter((e) => (e.types ?? []).includes(t));
		n.length || o.push(e);
		for (let e of n) a.set(e.name, e);
	}
	let s = [...a.values()], c = r.admin, l = await v(e, {
		icon: "blocks",
		width: 520,
		title: D("mk.missingTitle"),
		text: s.length ? D("mk.missingText", { n: n.length }) : D("mk.missingNone", { n: n.length }),
		content: f("div", { class: "ls-mk-plan" }, s.length ? f("ul", {}, ...s.map((e) => f("li", {}, `${J(e.label) || e.name} ${e.latest ?? e.version ?? ""}`, e.installed.me || e.installed.all ? f("small", {}, ` — ${D("mk.missingOld")}`) : null))) : null, o.length ? f("div", {}, f("b", {}, D("mk.missingUnknown")), f("ul", {}, ...o.slice(0, 12).map((e) => f("li", {}, e)), o.length > 12 ? f("li", {}, "…") : null)) : null),
		buttons: s.length ? [
			"cancel",
			{
				value: "me",
				label: D("mk.installMe"),
				primary: !c
			},
			...c ? [{
				value: "all",
				label: D("mk.installAll"),
				primary: !0
			}] : []
		] : ["ok"]
	});
	if (l !== "me" && l !== "all") return !1;
	let u = [];
	for (let e of s) try {
		let t = e.installed[l === "all" ? "all" : "me"] ? await T.market.update(e.name, l) : await T.market.install(e.name, l);
		u.push(...(t?.done ?? []).filter((e) => e.error).map((e) => `${e.name}: ${e.error}`));
	} catch (t) {
		u.push(`${e.name}: ${t.message}`);
	}
	return u.length && await v(e, {
		icon: "error",
		title: D("mk.failedTitle"),
		text: u.join("\n")
	}), u.length < s.length;
}
function os() {
	T.market.updates({ lang: E.lang }).catch(() => {});
}
// app/lib/host.js
var ss = (e, t = "warning") => y.send({
	text: e,
	level: t
}).catch(() => {}), cs = new class {
	#e = null;
	#t = /* @__PURE__ */ new Map();
	#n = null;
	#r = /* @__PURE__ */ new Set();
	use(e) {
		typeof e == "function" && (this.#e = e);
	}
	#i(e, t, n = {}) {
		if (!this.#e) throw Error(D("host.gone"));
		return this.#e(e, t, n);
	}
	async #a(e) {
		let t = this.#t.get(e);
		if (t) return t;
		this.#n ??= (await T.status().catch(() => ({}))).limits ?? null;
		let n = await T.windows(e);
		if (n.status !== "running" && n.status !== "starting") throw Error(D("host.notRunning", { name: n.name }));
		let r = T.live(e);
		t = {
			info: n,
			live: r,
			consoles: new Pa(r),
			windows: /* @__PURE__ */ new Map(),
			consoleWins: /* @__PURE__ */ new Map(),
			ui: await T.ui(e).catch(() => ({}))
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
			T.stop(e).then(() => T.forget(e)).catch(() => {});
		} else !t || t.windows.size || t.consoleWins.size || (this.#t.delete(e), t.consoles.destroy(), t.live.close());
	}
	isOpen(e) {
		return this.#t.has(e);
	}
	async openMain(e) {
		try {
			let t = await this.#a(e);
			if (!t.info.main) {
				ss(D("host.noWindows", { name: t.info.name }));
				return;
			}
			await this.openWindow(e, t.info.main);
		} catch (e) {
			ss(e.message || D("host.gone"));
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
		}), u = n.info.texts?.[g.code] ?? n.info.texts?.[g.code?.split("-")[0]] ?? {}, d = new ja({
			window: r,
			components: await T.allComponents(),
			lang: g.code,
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
			ss(e.message || D("host.gone"));
			return;
		}
		let r = t ?? "*", i = `logic:${e}:console:${r}`, o = n.consoleWins.get(r);
		if (o) {
			this.#i(o, i);
			return;
		}
		let s = t ? n.consoles.get(t) : null, c = new a({
			title: t ? D("host.consoleTitle", { name: s?.name ?? t }) : D("host.consoleAll"),
			subtitle: n.info.name,
			icon: "terminal",
			width: 560,
			height: 320
		}), l = new Ia(n.consoles, { console: t });
		c.body.append(l.el), c.on("destroy", () => {
			l.destroy(), n.consoleWins.delete(r), this.#s(e);
		}), n.consoleWins.set(r, c), this.#i(c, i), setTimeout(() => l.focus(), 50);
	}
	async runApp(e) {
		let t = null;
		try {
			let n = d.get(e), r = JSON.parse(await d.read(e));
			if (r?.format !== "lilos-lsapp/1") throw Error(D("host.badApp"));
			let i = (e, t) => {
				let n = e;
				for (let e of String(t).split("/").filter(Boolean)) if (n = d.children(n).find((t) => t.name === e)?.id, !n) throw Error(D("host.badApp"));
				return n;
			};
			t = JSON.parse(await d.read(i(n.parent, r.manifest ?? "lilos.json")));
			let a = i(n.parent, r.project), o = JSON.parse(await d.read(a)), s = async (e) => Object.fromEntries(await Promise.all(Object.entries(e ?? {}).map(async ([e, t]) => [e, JSON.parse(await d.read(i(d.get(a).parent, t)))]))), c = {
				project: o,
				schemas: await s(o.schemas),
				windows: await s(o.windows)
			};
			if (await as(null, c).catch(() => !1), !await this.#c(t, c, d.path(e))) return null;
			let l = await T.start({
				kind: "app",
				name: t.name ?? o.name,
				documents: c,
				source: { path: d.path(a) },
				lang: g.code
			});
			return this.#r.add(l.id), await this.openMain(l.id), l;
		} catch (n) {
			return ss(D("host.appFailed", {
				name: t?.name ?? d.get(e)?.name ?? "",
				error: n.message
			}), "error"), null;
		}
	}
	async #c(e, t, n) {
		let r = new Set(Object.values(t.schemas).flatMap((e) => (e.blocks ?? []).map((e) => String(e.type)))), i = [];
		if (([...r].some((e) => /^lilos\.(file|folder|exists)/.test(e)) || r.has("db.sqlite")) && i.push("capFiles"), [...r].some((e) => /^(net|mongo|redis|influx|es)\.|^db\.(postgres|mysql|mssql|oracle|clickhouse)$/.test(e)) && i.push("capNet"), r.has("lilos.notify") && i.push("capNotify"), r.has("lilos.event") && i.push("capEvents"), [...r].some((e) => e.startsWith("hw.")) && i.push("capHardware"), !i.length) return !0;
		let s = new TextEncoder().encode(JSON.stringify([n, t])), c = [...new Uint8Array(await crypto.subtle.digest("SHA-256", s))].map((e) => e.toString(16).padStart(2, "0")).join(""), l = C.get("logicstudio.consents", []) ?? [];
		if (l.includes(c)) return !0;
		let u = await new Promise((t) => {
			let r = new a({
				title: D("host.consentTitle", { name: e.name ?? "" }),
				icon: "shield",
				width: 440,
				height: 340,
				resizable: !1
			}), s = !1, l = (e) => {
				s = !0, t(e), r.emit("close");
			};
			r.body.append(f("div", { class: "logic-consent" }, f("p", {}, D("host.consentText")), f("ul", {}, ...i.map((e) => f("li", {}, D(`host.${e}`)))), f("p", { class: "hint" }, D("host.consentFrom", { path: n })), f("div", { class: "acts" }, o({
				label: D("host.cancel"),
				onClick: () => l(!1)
			}), o({
				label: D("host.run"),
				primary: !0,
				onClick: () => l(!0)
			})))), r.on("destroy", () => {
				s || t(!1);
			}), this.#i(r, `logic:consent:${c.slice(0, 12)}`);
		});
		return u && C.set("logicstudio.consents", [c, ...l.filter((e) => e !== c)].slice(0, 200)), u;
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
			consoleView: (e) => new Ia(n.consoles, { console: e }).el,
			resourceUrl: async (e) => {
				let n = r();
				for (let t of String(e).split("/").filter(Boolean)) n = n ? d.children(n).find((e) => e.name === t)?.id : null;
				if (!n || d.get(n)?.type !== "file") return null;
				let i = URL.createObjectURL(await d.readBlob(n));
				return (t.logicUrls ??= []).push(i), i;
			},
			pickFile: async ({ kind: e = "file", exts: t = null } = {}) => {
				let n = await de((e, t) => this.#i(e, t), {
					kind: e,
					exts: t
				});
				return n ? d.path(n.id ?? n) : null;
			}
		};
	}
}(), ls = {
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
}, us = (e) => ls[e] ? D(ls[e]) : String(e), ds = (e) => Wo(e, "label").replace(/…$/, ""), fs = (e) => N.editors.get(e)?.label ?? D(`keys.kind.${e}`);
function ps(e) {
	let t = [e.tab, ...e.also ?? []].map(us).join(", ");
	return e.kinds ? `${t} · ${e.kinds.map(fs).join(", ")}` : t;
}
function ms(e) {
	let t = [];
	return e.fixed && t.push(f("span", {
		class: "ls-keys-fixed",
		title: D("keys.fixedHint")
	}, ie(Go(e.id)))), t.push(ie(Ko(e.id))), f("div", { class: "ls-keys-ctl" }, t);
}
var hs = (e) => S.get(Ko(e.id)).length > 0;
function gs(t, n) {
	let r = Ho(), i = r.filter((e) => t.keysFilter !== "set" || hs(e) || e.fixed), a = [];
	for (let e of i) {
		let t = `${us(e.tab)} · ${Wo(e, "panel")}`, n = a.find((e) => e.title === t);
		n || a.push(n = {
			title: t,
			rows: []
		});
		let r = [...e.fixed ?? [], ...S.get(Ko(e.id))].map((e) => S.format(e)).join(" ");
		n.rows.push({
			label: ds(e),
			description: ps(e),
			keywords: r,
			control: () => ms(e)
		});
	}
	let s = new Set(r.map((e) => Ko(e.id))), c = S.list().some((e) => s.has(e.id) && e.custom);
	return [{
		title: D("keys.title"),
		rows: [
			{
				label: D("keys.how"),
				description: D("keys.howHint")
			},
			{
				label: D("keys.filter"),
				control: () => e.segmented({
					value: t.keysFilter ?? "all",
					label: D("keys.filter"),
					options: [{
						value: "all",
						label: D("keys.filterAll")
					}, {
						value: "set",
						label: D("keys.filterSet")
					}],
					onChange: (e) => {
						t.keysFilter = e, n();
					}
				})
			},
			...c ? [{
				label: D("keys.resetAll"),
				description: D("keys.resetAllHint"),
				control: () => o({
					label: D("keys.resetAllButton"),
					confirm: D("keys.resetAllConfirm"),
					onClick: () => {
						for (let e of s) S.reset(e);
						n();
					}
				})
			}] : []
		]
	}, ...a];
}
function _s(e, t) {
	let n = t?.id == null ? null : Uo(String(t.id));
	return n ? [{
		label: D("keys.assign"),
		icon: "keyboard",
		action: () => vs(e, n.id)
	}, {
		label: D("keys.all"),
		action: () => Ms(e, "keys")
	}] : [];
}
function vs(e, t) {
	let n = Uo(t);
	if (!n) return null;
	let r = new a({
		title: D("keys.dialogTitle", { name: ds(n) }),
		subtitle: D("app.name"),
		icon: "keyboard",
		width: 440,
		height: 230,
		minWidth: 360,
		minHeight: 200,
		modal: !0
	}), i = ie(Ko(n.id));
	return r.body.append(f("div", { class: "ls-keys-dlg" }, f("div", { class: "ls-keys-dlg-head" }, p(n.icon), f("b", {}, ds(n)), f("small", {}, ps(n))), n.fixed ? f("p", { class: "ls-keys-dlg-fixed" }, D("keys.fixedOf", { keys: n.fixed.map((e) => S.format(e)).join(", ") })) : null, i, f("div", { class: "ls-keys-dlg-foot" }, o({
		label: D("keys.all"),
		onClick: () => {
			r.emit("close"), Ms(e, "keys");
		}
	}), o({
		label: D("keys.close"),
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
}, ys = () => m.user?.role === "admin", bs = () => T;
function xs() {
	Object.assign(Y, {
		status: null,
		programs: null,
		catalog: null,
		error: ""
	});
}
function Ss(e) {
	Y.loading || (Y.loading = !0, Promise.all([
		bs().status(),
		bs().programs(),
		bs().catalog({ fresh: !0 })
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
var Cs = (e) => (!Y.status && !Y.error && Ss(e), !!Y.status), ws = () => [{ rows: [{
	label: Y.error ? D("settings.noEngine") : D("settings.loading"),
	description: Y.error || void 0
}] }];
function Ts(e, t, n = `${e} / ${t}`) {
	return f("span", { class: "ls-set-bar" }, f("b", {}, n), f("i", {}, f("i", { style: `width:${t ? Math.min(100, e / t * 100) : 0}%` })));
}
function Es(e, t) {
	return e.length ? f("table", { class: "ls-set-table" }, f("tr", {}, f("th", {}, D("settings.program")), f("th", {}, D("settings.kind")), f("th", {}, D("settings.state")), f("th", {}, D("settings.since")), f("th", {})), ...e.map((e) => f("tr", {}, f("td", {}, f("b", {}, e.name), e.source?.path ? f("small", {}, e.source.path) : null, e.error ? f("small", { class: "err" }, e.error) : null), f("td", {}, [
		"test",
		"active",
		"app",
		"cli"
	].includes(e.kind) ? D(`settings.kind.${e.kind}`) : e.plugin ?? e.kind), f("td", {}, D(`settings.state.${e.status}`)), f("td", {}, e.started ? E.date(e.started, {
		dateStyle: "short",
		timeStyle: "short"
	}) : "—"), f("td", {}, e.status === "running" || e.status === "starting" ? o({
		label: D("settings.stop"),
		danger: !0,
		confirm: D("settings.stopConfirm"),
		onClick: () => bs().stop(e.id).then(() => {
			xs(), t();
		})
	}) : o({
		label: D("settings.forget"),
		onClick: () => bs().forget(e.id).then(() => {
			xs(), t();
		})
	}))))) : f("p", { class: "ls-set-empty" }, D("settings.noPrograms"));
}
function Ds(e) {
	if (!Cs(e)) return ws();
	let t = Y.status, n = t.quota;
	return [
		{
			title: D("settings.mine.usage"),
			rows: [
				{
					label: D("settings.active"),
					description: D("settings.activeHint"),
					control: Ts(t.active, n.maxActive)
				},
				{
					label: D("settings.tests"),
					description: D("settings.testsHint", { min: t.limits.testMinutes }),
					control: Ts(t.tests, n.maxTests)
				},
				{
					label: D("settings.net"),
					control: Ts(t.net, n.netPerMinute)
				},
				{
					label: D("settings.log"),
					control: Ts(t.log, n.logMb * 1024 * 1024, `${Math.round(t.log / 1024)} KB / ${n.logMb} MB`)
				},
				{
					label: D("settings.cpuMem"),
					control: D("settings.cpuMemValue", {
						cpu: n.cpuPercent,
						mem: n.memoryMb
					})
				}
			]
		},
		{
			title: D("settings.mine.programs"),
			content: () => Es(Y.programs ?? [], e)
		},
		...ys() ? [{
			title: D("settings.admin.title"),
			rows: [{
				label: D("settings.admin.where"),
				description: D("settings.admin.whereHint"),
				control: () => o({
					label: D("settings.admin.open"),
					onClick: () => le("settings", { tab: "logicstudio" })
				})
			}]
		}] : []
	];
}
function Os(e, t) {
	if (!Cs(t)) return ws();
	let n = E.lang, r = (e) => e && typeof e == "object" ? e[n] ?? e.en : String(e ?? "");
	return [{
		title: D("settings.packages.title"),
		rows: (Y.catalog?.packages ?? []).map((e) => ({
			label: `${r(e.label)} · ${e.name} ${e.version}`,
			description: D("settings.packages.counts", {
				blocks: e.blocks.length,
				components: e.components.length
			})
		}))
	}, { rows: [{
		label: D("settings.packages.more"),
		description: D("settings.packages.moreHint"),
		control: () => o({
			label: D("mk.title"),
			onClick: () => e.openMarket()
		})
	}] }];
}
function ks(t, n) {
	let r = U.get(), i = (e) => {
		U.set(e), t.applyPrefs(), n();
	}, a = t.dock.isDetached("palette");
	return [{
		title: D("settings.palette.where"),
		rows: [{
			label: D("settings.palette.show"),
			description: D(a ? "settings.palette.windowHint" : "settings.palette.panelHint"),
			control: () => e.segmented({
				value: a ? "window" : "panel",
				label: D("settings.palette.show"),
				options: [{
					value: "panel",
					label: D("settings.palette.panel")
				}, {
					value: "window",
					label: D("settings.palette.window")
				}],
				onChange: (e) => {
					e === "window" ? t.dock.detach("palette") : t.dock.redock("palette"), n();
				}
			})
		}]
	}, {
		title: D("settings.palette.windowTitle"),
		rows: [
			{
				label: D("settings.palette.iconSize"),
				control: () => e.segmented({
					value: r.iconSize,
					label: D("settings.palette.iconSize"),
					options: [
						"s",
						"m",
						"l"
					].map((e) => ({
						value: e,
						label: D(`settings.palette.size.${e}`),
						disabled: !1
					})),
					onChange: (e) => i({ iconSize: e })
				})
			},
			{
				label: D("settings.palette.names"),
				description: D("settings.palette.namesHint"),
				control: () => e.toggle({
					value: r.names,
					disabled: !1,
					label: D("settings.palette.names"),
					onChange: (e) => i({ names: e })
				})
			},
			{
				label: D("settings.palette.onTop"),
				description: D("settings.palette.onTopHint"),
				control: () => e.toggle({
					value: r.onTop,
					disabled: !1,
					label: D("settings.palette.onTop"),
					onChange: (e) => i({ onTop: e })
				})
			},
			{
				label: D("settings.palette.autoOpen"),
				description: D("settings.palette.autoOpenHint"),
				control: () => e.toggle({
					value: r.autoOpen,
					disabled: !1,
					label: D("settings.palette.autoOpen"),
					onChange: (e) => i({ autoOpen: e })
				})
			},
			...a ? [{
				label: D("settings.palette.openNow"),
				control: () => o({
					label: D("settings.palette.openButton"),
					onClick: () => t.dock.open("palette")
				})
			}] : []
		]
	}];
}
function As(t, n) {
	let r = U.get();
	return [{
		title: D("settings.panels.title"),
		rows: [{
			label: D("settings.panels.auto"),
			description: D("settings.panels.autoHint"),
			control: () => e.toggle({
				value: r.autoPanels,
				label: D("settings.panels.auto"),
				onChange: (e) => {
					U.set({ autoPanels: e }), n();
				}
			})
		}]
	}, {
		title: D("settings.panels.layout"),
		rows: [{
			label: D("dock.reset"),
			description: D("settings.panels.resetHint"),
			control: () => o({
				label: D("settings.panels.resetButton"),
				onClick: () => {
					t.dock.reset(), n();
				}
			})
		}]
	}];
}
function js(t, n) {
	let r = U.get(), i = (e) => {
		t.setLinkPrefs(e), n();
	}, a = (t, n, a) => ({
		label: D(n),
		description: D(a),
		control: () => e.toggle({
			value: r[t],
			label: D(n),
			onChange: (e) => i({ [t]: e })
		})
	}), s = {
		...et,
		...r.typeColors
	}, c = Object.keys(r.typeColors).length > 0;
	return [
		{
			title: D("settings.schemas.values"),
			rows: [
				a("portValues", "settings.schemas.portValues", "settings.schemas.portValuesHint"),
				a("linkValues", "settings.schemas.linkValues", "settings.schemas.linkValuesHint"),
				...!r.portValues && !r.linkValues ? [{
					label: D("settings.schemas.hidden"),
					description: D("settings.schemas.hiddenHint")
				}] : []
			]
		},
		{
			title: D("settings.schemas.links"),
			rows: [a("linkArrows", "settings.schemas.arrows", "settings.schemas.arrowsHint"), a("linkFlow", "settings.schemas.flow", "settings.schemas.flowHint")]
		},
		{
			title: D("settings.schemas.colors"),
			rows: [...Object.keys(et).map((t) => ({
				label: D(`settings.schemas.type.${t}`),
				control: () => e.textField({
					type: "color",
					value: s[t],
					label: D(`settings.schemas.type.${t}`),
					className: "ls-set-color",
					onChange: (e) => {
						let n = { ...r.typeColors };
						String(e).toLowerCase() === et[t] ? delete n[t] : n[t] = String(e).toLowerCase(), i({ typeColors: n });
					}
				})
			})), ...c ? [{
				label: D("settings.schemas.reset"),
				description: D("settings.schemas.resetHint"),
				control: () => o({
					label: D("settings.schemas.resetButton"),
					onClick: () => i({ typeColors: {} })
				})
			}] : []]
		}
	];
}
function Ms(t, n) {
	let i = t.settingsWindow;
	if (!i) {
		xs();
		let n = () => i.view.render();
		i = new r({
			title: D("settings.title"),
			icon: "slider",
			width: 900,
			height: 580,
			tabs: [
				{
					id: "mine",
					icon: "user",
					get label() {
						return D("settings.mine.label");
					},
					get description() {
						return D("settings.mine.description");
					},
					sections: () => Ds(n)
				},
				{
					id: "packages",
					icon: "blocks",
					get label() {
						return D("settings.packages.label");
					},
					get description() {
						return D("settings.packages.description");
					},
					sections: () => Os(t, n)
				},
				{
					id: "palette",
					icon: "grid",
					get label() {
						return D("settings.palette.label");
					},
					get description() {
						return D("settings.palette.description");
					},
					sections: () => ks(t, n)
				},
				{
					id: "panels",
					icon: "sidebar",
					get label() {
						return D("settings.panels.label");
					},
					get description() {
						return D("settings.panels.description");
					},
					sections: () => As(t, n)
				},
				{
					id: "schemas",
					icon: "link",
					get label() {
						return D("settings.schemas.label");
					},
					get description() {
						return D("settings.schemas.description");
					},
					sections: () => js(t, n)
				},
				{
					id: "keys",
					icon: "keyboard",
					get label() {
						return D("keys.label");
					},
					get description() {
						return D("keys.description");
					},
					sections: () => gs(Y, n)
				}
			]
		}), i.view.on("select", () => {
			xs(), i.view.render();
		});
		let a = e.locale?.on("change", () => {
			i.view.render(), i.setTitle(D("settings.title"), i.view.tab?.label ?? "");
		});
		i.on("destroy", () => {
			a?.(), t.settingsWindow === i && (t.settingsWindow = null);
		}), t.settingsWindow = i;
	}
	return n && i.view.tab?.id !== n && i.view.select(n), t.openWindow(i, "settings"), i;
}
// app/home.js
var Ns = [
	"test",
	"active",
	"app",
	"cli"
], Ps = class {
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
		let e = this.#e, t = Sl.list().map((e) => d.get(e)).filter(Boolean);
		this.el.replaceChildren(f("div", { class: "ls-home-main" }, f("h2", {}, p("blocks"), D("app.name")), f("p", { class: "ls-hint" }, D("home.intro")), f("div", { class: "ls-home-acts" }, o({
			label: D("home.new"),
			icon: p("plus"),
			primary: !0,
			onClick: () => e.newProject()
		}), o({
			label: D("home.open"),
			icon: p("open"),
			onClick: () => e.openProjectPicker()
		})), f("h3", {}, D("home.recent")), t.length ? f("ul", { class: "ls-recent" }, ...t.map((t) => f("li", {}, f("button", {
			type: "button",
			onclick: () => e.open(t.id)
		}, p(t.name.endsWith(".lsch") ? "blocks" : "grid"), f("b", {}, t.name.replace(/\.(lsproj|lsch)$/i, "")), f("small", {}, d.path(t.parent)))))) : f("p", { class: "ls-empty" }, D("home.noRecent")), f("h3", {}, D("home.programs")), this.#t), f("div", { class: "ls-home-side" }, f("h3", {}, D("home.usage")), this.#n, ...this.#r()));
	}
	#r() {
		if (!N.listens("home.sections")) return [];
		let e = N.apply("home.sections", [], { studio: this.#e });
		return (Array.isArray(e) ? e : []).filter((e) => e?.el instanceof Node).flatMap((e) => [f("h3", {}, String(e.title ?? "")), f("div", {
			class: "ls-home-sec",
			"data-section": String(e.id ?? "")
		}, e.el)]);
	}
	#i(e) {
		if (Ns.includes(e.kind)) return D(`kind.${e.kind}`);
		let t = (this.#e.catalog?.packages ?? []).find((t) => t.name === e.plugin);
		return t && this.#e.label(t) || e.kind;
	}
	async refresh() {
		let e = [], t = null;
		try {
			[e, t] = await Promise.all([T.programs(), T.status()]);
		} catch {
			this.#t.replaceChildren(f("div", { class: "ls-notice" }, p("warning"), f("span", {}, D("home.noEngine")), o({
				label: D("home.appstore"),
				onClick: () => le("appstore")
			}))), this.#n.replaceChildren();
			return;
		}
		e.length ? this.#t.replaceChildren(f("table", { class: "ls-progs" }, f("tr", {}, f("th", {}, D("home.colName")), f("th", {}, D("home.colKind")), f("th", {}, D("home.colState")), f("th", {}, D("home.colSince")), f("th", {})), ...e.map((e) => f("tr", {}, f("td", {}, f("b", {}, e.name), e.source?.path ? f("small", {}, e.source.path) : null, e.error ? f("small", { class: "err" }, e.error) : null), f("td", {}, this.#i(e)), f("td", {}, f("span", { class: `ls-st ${e.status}` }, D(`state.${e.status}`))), f("td", {}, e.started ? E.date(e.started, {
			dateStyle: "short",
			timeStyle: "short"
		}) : "—"), f("td", { class: "acts" }, e.status === "running" && e.windows?.length ? f("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => cs.openMain(e.id)
		}, D("home.openWindow")) : null, e.source?.path && d.resolve(e.source.path) ? f("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => this.#e.open(d.resolve(e.source.path).id)
		}, D("home.openProject")) : null, e.kind === "active" ? f("button", {
			type: "button",
			class: "ls-link-btn",
			title: D("home.restartHint"),
			onclick: () => T.restart(e.id).catch((e) => v(this.#e.win, {
				icon: "error",
				title: D("home.restartFailed"),
				text: e.message
			})).finally(() => this.refresh())
		}, D("home.restart")) : null, e.status === "running" || e.status === "starting" ? f("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => this.#a(e)
		}, D("home.stop")) : f("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => T.forget(e.id).then(() => this.refresh())
		}, D("home.forget"))))))) : this.#t.replaceChildren(f("p", { class: "ls-empty" }, D("home.noPrograms")));
		let n = t.quota, r = (e, t, n, r = `${t} / ${n}`) => f("div", { class: "ls-u" }, f("span", {}, e), f("b", {}, r), f("i", { class: "bar" }, f("i", { style: `width:${n ? Math.min(100, t / n * 100) : 0}%` })));
		this.#n.replaceChildren(r(D("usage.active"), t.active, n.maxActive), r(D("usage.tests"), t.tests, n.maxTests), r(D("usage.net"), t.net, n.netPerMinute), r(D("usage.log"), t.log, n.logMb * 1024 * 1024, `${Math.round(t.log / 1024)} KB / ${n.logMb} MB`), f("p", { class: "ls-hint" }, D("usage.cpuMem", {
			cpu: n.cpuPercent,
			mem: n.memoryMb
		})), o({
			label: D("home.settings"),
			icon: p("slider"),
			onClick: () => Ms(this.#e, "mine")
		}));
	}
	async #a(e) {
		(e.kind !== "active" || await v(this.#e.win, {
			icon: "power",
			title: D("home.stopQ", { name: e.name }),
			text: D("home.stopText"),
			buttons: ["cancel", {
				value: "ok",
				label: D("home.stop"),
				danger: !0
			}]
		}) === "ok") && (await T.stop(e.id).catch(() => {}), this.refresh());
	}
}, Fs = /* @__PURE__ */ new Set(), Is = null, Ls = null, Rs = () => [...Fs].find((e) => e.win.active) ?? null;
function zs(e) {
	return Fs.add(e), Is ??= Bs(), Ls ??= Vs(), () => {
		Fs.delete(e), Fs.size || (Is?.(), Is = null, Ls?.(), Ls = null);
	};
}
function Bs() {
	let e = () => D("app.name"), t = (t, n, r, i = () => !0, a = {}) => S.register({
		id: No[t],
		label: () => D(`cmd.${t}`),
		group: e,
		keys: n,
		when: () => {
			let e = Rs();
			return !!e && i(e);
		},
		run: (e) => r(Rs(), e),
		...a
	}), n = [
		t("save", ["Ctrl+S"], (e) => e.saveAll(), (e) => !!e.ws, { whenEditing: !0 }),
		t("test", ["F5"], (e) => e.runner.program ? e.runner.stop() : e.runner.test(), (e) => !!e.ws),
		t("docs", ["F1"], (e) => e.showDoc(e.docOfSelection()), () => !0),
		t("palette", ["Ctrl+B"], (e) => e.togglePalette(), () => !0, { whenEditing: !0 })
	], r = () => Rs()?.current?.bar ?? null;
	for (let t of zo) {
		let i = () => D(t.label).replace(/…$/, "");
		t.fixed && n.push(S.register({
			id: Go(t.id),
			label: i,
			group: e,
			keys: t.fixed,
			fixed: !0,
			when: () => !1,
			run: () => {}
		})), t.cmd || n.push(S.register({
			id: Ko(t.id),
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
function Vs() {
	let e = () => D("app.name"), t = /* @__PURE__ */ new Map(), n = () => Rs()?.current?.bar ?? null, r = () => {
		let r = /* @__PURE__ */ new Map();
		for (let [t, n] of N.commands) r.set(t, {
			def: n,
			make: () => S.register({
				id: t,
				group: e,
				keys: n.keys ?? [],
				optional: !n.keys?.length,
				label: () => String((typeof n.label == "function" ? n.label() : n.label) ?? t),
				when: () => {
					let e = Rs();
					try {
						return !!e && (!n.when || !!n.when(e));
					} catch {
						return !1;
					}
				},
				run: (e) => n.run(Rs(), e),
				...n.whenEditing ? { whenEditing: !0 } : {}
			})
		});
		for (let t of N.buttons) {
			let i = `${t.plugin}.${t.id}`, a = () => Wo({
				...t,
				id: i
			}, "label").replace(/…$/, "");
			t.fixed && r.set(Go(i), {
				def: t,
				make: () => S.register({
					id: Go(i),
					label: a,
					group: e,
					keys: t.fixed,
					fixed: !0,
					when: () => !1,
					run: () => {}
				})
			}), t.cmd || r.set(Ko(i), {
				def: t,
				make: () => S.register({
					id: Ko(i),
					label: a,
					group: e,
					keys: [],
					optional: !0,
					when: () => !!n()?.can(i),
					run: () => n()?.run(i)
				})
			});
		}
		for (let [e, n] of [...t]) r.get(e)?.def !== n.def && (n.off(), t.delete(e));
		for (let [e, n] of r) if (!t.has(e)) try {
			t.set(e, {
				def: n.def,
				off: n.make()
			});
		} catch (t) {
			console.warn("[logicstudio] plugin command", e, t);
		}
	};
	return r(), N.on("change", r), () => {
		N.off("change", r);
		for (let e of t.values()) e.off();
		t.clear();
	};
}
// app/options.js
var Hs = [
	"none",
	"file",
	"action",
	"call",
	"login"
], Us = [
	"#6b7280",
	"#0f9d9a",
	"#d9822b",
	"#2f81f7",
	"#8b5cf6",
	"#e5534b",
	"#2da44e",
	"#d9a514"
];
function Ws(e, t = "general") {
	let n = e.ws?.project;
	if (!n) return;
	let r = e.optionsWindow;
	if (r && !r.closed) {
		r.show?.(t);
		return;
	}
	let i = new a({
		title: D("options.title"),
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
		}, D(`options.${e}`)))), s.replaceChildren(...{
			general: qs,
			windows: Js,
			consoles: Ys,
			app: Zs
		}[c](e, n, l));
	}, u = () => l();
	return n.on("change", u), i.on("destroy", () => {
		n.off("change", u), e.optionsWindow = null;
	}), i.show = (e) => {
		c = e, l();
	}, e.optionsWindow = i, l(), e.openWindow(i, "options"), i;
}
var Gs = (e, t, n = null) => f("label", { class: "ls-field" }, f("span", {}, e), t, n ? f("small", { class: "ls-hint" }, n) : null), Ks = (e) => f("h4", { class: "ls-opt-h" }, e);
function qs(e, t) {
	let n = t.data;
	return [
		Ks(D("options.general")),
		Gs(D("options.name"), w({
			value: n.name,
			maxLength: 80,
			onChange: (e) => e.trim() && t.setInfo({ name: e.trim() })
		})),
		Gs(D("options.version"), w({
			value: n.version,
			maxLength: 20,
			onChange: (e) => /^\d+\.\d+\.\d+$/.test(e.trim()) && t.setInfo({ version: e.trim() })
		}), D("options.versionHint")),
		Gs(D("options.description"), w({
			value: n.description ?? "",
			maxLength: 300,
			onChange: (e) => t.setInfo({ description: e })
		})),
		Gs(D("ptype.label"), x({
			value: yt(n),
			options: _t.map((e) => ({
				value: e,
				label: D(`ptype.${e}`)
			})),
			onChange: (e) => t.setApp({ runs: e })
		}), D(`ptype.${yt(n)}.hint`))
	];
}
function Js(e, t) {
	let n = t.data, r = Object.keys(n.windows), i = [Ks(D("options.windows")), f("p", { class: "ls-hint" }, D("options.windowsHint"))];
	if (!r.length) return [...i, f("p", { class: "ls-empty" }, D("options.noWindows"))];
	i.push(Gs(D("options.main"), x({
		value: n.main,
		options: r,
		onChange: (e) => t.setMain(e)
	}), D("options.mainHint")));
	let a = r.map((e) => {
		let r = n.entrypoints[e] ?? null, i = e === n.main ? "main" : r?.kind ?? "none", a = e === n.main ? f("span", { class: "ls-hint" }, D("entry.main")) : f("span", { class: "ls-entry" }, x({
			value: i,
			options: Hs.map((e) => ({
				value: e,
				label: D(`entry.${e}`)
			})),
			onChange: (n) => t.setEntrypoint(e, n === "none" ? null : {
				kind: n,
				...n === "file" && { ext: [] },
				label: r?.label ?? e
			})
		}), i === "file" ? w({
			value: (r.ext ?? []).join(", "),
			placeholder: D("entry.extPlaceholder"),
			onChange: (n) => t.setEntrypoint(e, {
				...r,
				ext: n.split(/[\s,;]+/).map((e) => e.replace(/^\./, "").toLowerCase()).filter((e) => /^[a-z0-9]{1,16}$/.test(e)).slice(0, 12)
			})
		}) : null, i === "none" ? null : w({
			value: r?.label ?? "",
			placeholder: D("entry.label"),
			maxLength: 60,
			onChange: (n) => t.setEntrypoint(e, {
				...r,
				label: n.trim() || e
			})
		}));
		return f("tr", {}, f("td", {}, p("window"), f("b", {}, e), e === n.main ? f("span", { class: "pill" }, "main") : null), f("td", {}, a));
	});
	return i.push(f("table", { class: "ls-opt-table" }, f("tr", {}, f("th", {}, D("options.window")), f("th", {}, D("options.opensFrom"))), ...a)), i.push(f("p", { class: "ls-hint" }, D("options.unlinkedHint"))), i;
}
function Ys(e, t) {
	let n = t.data.consoles, r = [Ks(D("options.consoleList"))], i = n.list.map((n) => f("tr", {}, f("td", {}, n.id === "main" ? f("b", {}, n.name || D("console.main"), " ★") : w({
		value: n.name,
		maxLength: 60,
		onChange: (e) => e.trim() && t.updateConsole(n.id, { name: e.trim() })
	})), f("td", {}, f("span", { class: "ls-swatches" }, ...Us.map((e) => f("button", {
		type: "button",
		class: `sw${(n.color ?? "#6b7280") === e ? " on" : ""}`,
		style: `background:${e}`,
		title: e,
		"aria-label": e,
		onclick: () => t.updateConsole(n.id, { color: e })
	})))), f("td", {}, w({
		type: "number",
		value: n.keep ?? 1e3,
		min: 100,
		max: 2e3,
		step: 100,
		onChange: (e) => t.updateConsole(n.id, { keep: Math.max(100, Math.min(2e3, Number(e) || 1e3)) })
	})), f("td", {}, n.id === "main" ? f("span", { class: "ls-hint" }, D("options.mainConsole")) : f("button", {
		type: "button",
		class: "ls-link-btn danger",
		onclick: () => Xs(e, t, n)
	}, D("options.remove")))));
	r.push(f("table", { class: "ls-opt-table" }, f("tr", {}, f("th", {}, D("options.consoleName")), f("th", {}, D("options.color")), f("th", {}, D("options.keep")), f("th", {})), ...i));
	let a = o({
		label: D("console.add"),
		icon: p("plus"),
		onClick: () => t.addConsole(D("options.newConsole", { n: n.list.length }))
	});
	return a.disabled = n.list.length >= (e.limits?.maxConsoles ?? 10), r.push(f("div", { class: "ls-insp-acts" }, a, f("span", { class: "ls-hint" }, D("options.removeHint")))), r.push(Ks(D("options.outside"))), r.push(ee({
		value: n.outside,
		onChange: (e) => t.setConsoles({ outside: e }),
		options: [
			"all",
			"onInput",
			"hidden",
			"main"
		].map((e) => ({
			value: e,
			label: `${D(`outside.${e}`)} — ${D(`outside.${e}.hint`)}`
		}))
	})), r.push(Ks(D("options.details"))), r.push(u({
		value: n.closeAfterAnswer !== !1,
		label: D("options.closeAfter"),
		disabled: n.outside !== "onInput",
		onChange: (e) => t.setConsoles({ closeAfterAnswer: e })
	})), r.push(u({
		value: n.notify !== !1,
		label: D("options.notify"),
		disabled: n.outside === "hidden",
		onChange: (e) => t.setConsoles({ notify: e })
	})), r.push(Gs(D("options.copyToLog"), x({
		value: n.copyToLog ?? "warnings",
		options: [
			"none",
			"warnings",
			"all"
		].map((e) => ({
			value: e,
			label: D(`log.${e}`)
		})),
		onChange: (e) => t.setConsoles({ copyToLog: e })
	}))), r.push(Gs(D("options.mainOpens"), x({
		value: n.mainOpens ?? "start",
		disabled: n.outside !== "main",
		options: ["start", "onInput"].map((e) => ({
			value: e,
			label: D(`mainOpens.${e}`)
		})),
		onChange: (e) => t.setConsoles({ mainOpens: e })
	}))), r.push(f("p", { class: "ls-hint" }, D("options.consoleQuota"))), r;
}
async function Xs(e, t, n) {
	await v(e.win, {
		icon: "warning",
		title: D("options.removeConsoleQ", { name: n.name }),
		text: D("options.removeHint"),
		buttons: ["cancel", {
			value: "ok",
			label: D("options.remove"),
			danger: !0
		}]
	}) === "ok" && t.removeConsole(n.id);
}
function Zs(e, t) {
	let n = t.data.options;
	return [
		Ks(D("options.app")),
		f("p", { class: "ls-hint" }, D("options.appHint")),
		u({
			value: n.keepValues !== !1,
			label: D("options.keepValues"),
			onChange: (e) => t.setOptions({ keepValues: e })
		}),
		f("p", { class: "ls-hint ind" }, D("options.keepValuesHint")),
		u({
			value: n.syncCopies !== !1,
			label: D("options.syncCopies"),
			onChange: (e) => t.setOptions({ syncCopies: e })
		}),
		f("p", { class: "ls-hint ind" }, D("options.syncCopiesHint")),
		f("p", { class: "ls-hint" }, D("options.commandsHint"))
	];
}
// app/createApp.js
var Qs = [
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
], $s = [
	["#2da44e", "green"],
	["#3b6ef5", "blue"],
	["#6e56cf", "violet"],
	["#0f7d74", "teal"],
	["#d9822b", "orange"],
	["#e5484d", "red"]
], ec = /^[a-z][a-z0-9-]{1,40}$/;
async function tc(e) {
	let t = e.ws;
	if (!t?.project) return;
	t.dirty && await e.saveAll();
	let n = t.project.data, r = yt(n);
	if (r !== "open") {
		let i = await v(e.win, {
			icon: "info",
			title: D(`ptype.${r}.appTitle`, { name: n.name }),
			text: D(`ptype.${r}.appText`, { command: `lilos logic run "${d.tildePath(t.projectFile)}"` }),
			width: 480,
			buttons: [
				"cancel",
				{
					value: "app",
					label: D("ptype.appAnyway")
				},
				...r === "service" ? [{
					value: "activate",
					label: D("tb.activate"),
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
		id: n.app?.id || nc(n.name),
		glyph: n.app?.glyph || "blocks",
		color: n.app?.color || "#2da44e"
	}, a = f("span", { class: "ls-app-preview" });
	((e, t) => a.replaceChildren(s({
		glyph: e,
		color: t
	})))(i.glyph, i.color);
	let o = await v(e.win, {
		icon: "blocks",
		title: D("app.title", { name: n.name }),
		text: D("app.text"),
		width: 520,
		content: f("div", { class: "ls-app-head" }, a, f("small", { class: "ls-hint" }, D("app.where", { folder: `~/${D("app.folder")}/` }))),
		fields: [
			{
				name: "name",
				label: D("app.appName"),
				value: n.name,
				required: !0,
				maxLength: 60
			},
			{
				name: "id",
				label: D("app.id"),
				value: i.id,
				required: !0,
				pattern: ec,
				invalid: D("app.badId")
			},
			{
				name: "version",
				label: D("app.version"),
				value: n.version || "1.0.0",
				required: !0,
				pattern: /^\d+\.\d+\.\d+$/,
				invalid: D("options.versionHint")
			},
			{
				name: "description",
				label: D("app.description"),
				value: n.description ?? "",
				maxLength: 200
			},
			{
				name: "glyph",
				type: "select",
				label: D("app.icon"),
				value: i.glyph,
				options: Qs
			},
			{
				name: "color",
				type: "select",
				label: D("app.color"),
				value: i.color,
				options: $s.map(([e, t]) => ({
					value: e,
					label: D(`app.color.${t}`)
				}))
			}
		],
		buttons: [
			"cancel",
			{
				value: "create",
				label: D("app.create")
			},
			{
				value: "run",
				label: D("app.createRun"),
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
		let t = await sc(e, c);
		o.button === "run" ? await cs.runApp(t) : await v(e.win, {
			icon: "blocks",
			title: D("app.done", { name: c.name }),
			text: D("app.doneText", { path: d.path(d.get(t).parent) })
		});
	} catch (t) {
		await v(e.win, {
			icon: "error",
			title: D("app.failed"),
			text: t.message
		});
	}
}
var nc = (e) => String(e).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/^(\d)/, "app-$1").slice(0, 40) || "app";
function rc(e, t) {
	return d.children(e).find((e) => e.type === "folder" && e.name === t)?.id ?? d.create(e, {
		type: "folder",
		name: t
	}).id;
}
async function ic(e, t, n) {
	let r = d.create(t, {
		type: "folder",
		name: n
	});
	for (let t of d.children(e)) t.type === "folder" ? await ic(t.id, r.id, t.name) : t.type === "file" && await d.copy(t.id, r.id);
	return r.id;
}
function ac() {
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
function oc(e, t) {
	let n = is(t);
	return (e.catalog?.packages ?? []).filter((e) => e.blocks.some((e) => n.has(e.type)) || e.components.some((e) => n.has(e.type))).map((e) => ({
		name: e.name,
		version: `>=${e.version}`
	}));
}
async function sc(e, t) {
	let n = e.ws, r = await n.documents(), i = n.project.data, a = rc(d.root, D("app.folder")), o = d.children(a).find((e) => e.type === "folder" && e.name === t.id);
	o && d.trash([o.id]);
	let s = d.create(a, {
		type: "folder",
		name: t.id
	}).id, c = d.create(s, {
		type: "folder",
		name: "project"
	}).id, l = d.get(n.projectFile).name;
	for (let e of n.groups) e.folder && !e.plugin && await ic(e.folder, c, d.get(e.folder).name);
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
			name: m.user?.name ?? "lilOS"
		},
		sdk: "2",
		lilos: ">=1.69.0",
		entrypoints: u,
		dependencies: ac(),
		permissions: [],
		...f.length && { contributes: { fileTypes: [...new Set(f)] } },
		logicstudio: {
			project: `project/${l}`,
			runs: "open",
			modules: oc(e, r)
		}
	}, h = async (e, t) => {
		let n = d.create(s, {
			type: "file",
			name: e
		});
		return await d.write(n.id, t), n.id;
	};
	return await h("lilos.json", `${JSON.stringify(p, null, 2)}\n`), await h("index.js", lc), await h("locales.json", `${JSON.stringify(cc(i, t), null, 2)}\n`), h(`${t.id}.lsapp`, `${JSON.stringify({
		format: "lilos-lsapp/1",
		manifest: "lilos.json",
		project: `project/${l}`
	}, null, 2)}\n`);
}
function cc(e, t) {
	let n = { en: { strings: {
		"@name": t.name,
		"@description": t.description || t.name
	} } };
	for (let [t, r] of Object.entries(e.texts ?? {})) n[t] ??= { strings: {} }, Object.assign(n[t].strings, r);
	return n;
}
var lc = "/**\n * An app made with Logic Studio IDE from a project (folder project/). Logic Studio runs it: open\n * its .lsapp file (next to this one), and Logic Studio runs the project in its engine and opens its\n * windows. Made by «Crea app»: change the project in Logic Studio and make the app again.\n */\nexport default function main() {\n  throw new Error('Open the .lsapp file of this app with Logic Studio');\n}\n";
// app/ribbon.js
function uc(e, t) {
	let r = new n({
		id: `logicstudio.${t.kind}`,
		quick: [
			"save",
			"undo",
			"redo",
			"run"
		],
		scope: e.win.el,
		itemMenu: (t) => _s(e, t),
		tabs: hc(e, t)
	});
	return r.select("home"), r.state = pc(e, t), r;
}
function dc(e, t) {
	t.bar.state = pc(e, t), t.bar.setTabs(hc(e, t));
}
function fc(e, t) {
	let n = t?.bar;
	if (!n) return;
	let r = pc(e, t);
	n.state !== r && (n.state = r, n.setTabs(hc(e, t)));
	for (let [e, r] of Object.entries(Ec(t))) n.context(e, r);
	n.refresh();
}
var pc = (e, t) => `${!!e.runner.program}\u0000${e.runner.provaOverride(t)?.label ?? ""}`, mc = (e) => String(e ?? "").replaceAll("&", "&&");
function hc(e, t) {
	let n = () => e.currentDoc, r = {
		schema: xc,
		window: Sc,
		map: Cc,
		script: wc
	}[t.kind], i = r ? r(e, t) : N.editors.get(t.kind)?.home?.(e, t) ?? [], a = [
		{
			id: "file",
			label: D("bar.file"),
			groups: gc(e)
		},
		{
			id: "home",
			label: D("bar.home"),
			groups: [{
				label: D("bar.undo"),
				icon: "undo",
				items: [{
					...q("undo"),
					label: D("tb.undo"),
					icon: "undo",
					tone: "blue",
					shortcut: "Ctrl+Z",
					enabled: () => !!n()?.history.canUndo,
					action: () => n()?.history.undo()
				}, {
					...q("redo"),
					label: D("tb.redo"),
					icon: "redo",
					tone: "blue",
					shortcut: "Ctrl+Y",
					enabled: () => !!n()?.history.canRedo,
					action: () => n()?.history.redo()
				}]
			}, ...i]
		},
		{
			id: "run",
			label: D("bar.run"),
			groups: vc(e, t)
		},
		{
			id: "view",
			label: D("bar.view"),
			groups: yc(e, t)
		},
		{
			id: "help",
			label: D("bar.help"),
			groups: bc(e, t)
		},
		...Tc(e, t)
	];
	if (!N.listens("ribbon.tabs") && !N.listens("ribbon.groups")) return a;
	let o = N.listens("ribbon.tabs") ? N.apply("ribbon.tabs", a, {
		studio: e,
		tab: t
	}) ?? a : a;
	return N.listens("ribbon.groups") ? o.map((n) => ({
		...n,
		groups: N.apply("ribbon.groups", n.groups, {
			studio: e,
			tab: t,
			ribbonTab: n.id
		}) ?? n.groups
	})) : o;
}
function gc(e) {
	let t = () => !!e.ws?.project, n = () => e.recentFiles().map((t) => ({
		label: mc(d.get(t)?.name ?? t),
		action: () => e.open(t)
	}));
	return [
		{
			label: D("bar.new"),
			icon: "plus",
			items: [
				{
					...q("newProject"),
					label: D("bar.newProject"),
					icon: "folderPlus",
					tone: "green",
					size: "large",
					action: () => e.newProject()
				},
				{
					...q("newSchema"),
					label: D("explorer.new.schemas"),
					icon: "blocks",
					tone: "teal",
					enabled: t,
					action: () => e.explorer.create("schemas")
				},
				{
					...q("newWindow"),
					label: D("explorer.new.windows"),
					icon: "window",
					tone: "blue",
					enabled: t,
					action: () => e.explorer.create("windows")
				}
			]
		},
		{
			label: D("bar.open"),
			icon: "open",
			items: [{
				...q("openProject"),
				label: D("bar.openProject"),
				icon: "folderOpen",
				tone: "orange",
				size: "large",
				action: () => e.openProjectPicker()
			}, {
				...q("recent"),
				label: D("bar.recent"),
				icon: "clock",
				tone: "orange",
				size: "large",
				enabled: () => n().length > 0,
				items: n
			}]
		},
		{
			label: D("bar.save"),
			icon: "save",
			items: [{
				...q("save"),
				label: D("bar.saveAll"),
				icon: "save",
				tone: "blue",
				size: "large",
				command: No.save,
				enabled: () => !!e.ws?.dirty
			}]
		},
		{
			label: D("tpl.group"),
			icon: "template",
			items: [
				{
					...q("templateSave"),
					label: D("tpl.saveAs"),
					icon: "template",
					tone: "purple",
					size: "large",
					enabled: () => ["schema", "window"].includes(e.current?.kind) || e.current?.kind === "map" && t(),
					action: () => _c(e)
				},
				{
					...q("templateProject"),
					label: D("tpl.saveProject"),
					icon: "template",
					enabled: t,
					action: () => Vn(e, { kind: "project" })
				},
				{
					...q("templateManager"),
					label: D("tpl.manager"),
					icon: "folderOpen",
					action: () => qn(e)
				}
			]
		},
		{
			label: D("bar.project"),
			icon: "grid",
			items: [{
				...q("options"),
				label: D("tb.options"),
				icon: "gear",
				enabled: t,
				action: () => Ws(e)
			}, {
				...q("createApp"),
				label: D("tb.createApp"),
				icon: "archive",
				tone: "purple",
				enabled: t,
				action: () => tc(e)
			}]
		},
		{
			label: D("app.name"),
			icon: "slider",
			items: [{
				...q("settings"),
				label: D("home.settings"),
				icon: "slider",
				size: "large",
				action: () => Ms(e)
			}, {
				...q("market"),
				label: D("mk.title"),
				icon: "download",
				tone: "green",
				size: "large",
				action: () => e.openMarket()
			}]
		},
		{
			label: D("bar.tab"),
			icon: "tabs",
			items: [{
				...q("closeTab"),
				label: D("bar.closeTab"),
				icon: "x",
				tone: "red",
				size: "large",
				action: () => e.active && e.closeTab(e.active)
			}]
		}
	];
}
function _c(e) {
	let t = e.current;
	t?.kind === "schema" || t?.kind === "window" ? t.view.saveAsTemplate() : t?.kind === "map" && Vn(e, { kind: "project" });
}
function vc(e, t) {
	let n = e.runner, r = n.program ? {
		...q("run"),
		label: D("tb.stop"),
		tip: D("tip.stop"),
		icon: "stop",
		size: "large",
		danger: !0,
		keys: No.test,
		action: () => n.stop()
	} : {
		...q("run"),
		label: n.provaOverride(t)?.label ?? D("tb.test"),
		icon: "play",
		tone: "green",
		size: "large",
		command: No.test
	};
	return [{
		label: D("bar.test"),
		icon: "play",
		items: [r, {
			...q("args"),
			label: D("tb.args"),
			icon: "terminal",
			checked: () => !!n.argsText(),
			enabled: () => !n.program,
			tip: () => n.argsText() ? `${D("tip.args")}: ${n.argsText()}` : D("tip.args"),
			action: () => n.editArgs()
		}]
	}, {
		label: D("bar.service"),
		icon: "power",
		items: [{
			...q("activate"),
			label: D("tb.activate"),
			icon: "power",
			tone: "orange",
			size: "large",
			action: () => n.activate()
		}]
	}];
}
function yc(e, t) {
	let n = [], r = t.view.canvas;
	if (t.kind === "schema" ? n.push({
		label: D("bar.zoom"),
		icon: "search",
		items: [
			{
				...q("fit"),
				label: D("tb.fit"),
				icon: "fit",
				tone: "teal",
				size: "large",
				action: () => r.fit()
			},
			{
				...q("zoomIn"),
				label: D("tb.zoomIn"),
				icon: "plus",
				action: () => r.zoomAt(1.2)
			},
			{
				...q("zoomOut"),
				label: D("tb.zoomOut"),
				icon: "minus",
				action: () => r.zoomAt(1 / 1.2)
			},
			{
				...q("zoomReset"),
				label: D("tb.zoomReset"),
				icon: "search",
				action: () => r.setView({
					...r.view,
					zoom: 1
				})
			}
		]
	}) : t.kind === "map" && n.push({
		label: D("bar.zoom"),
		icon: "search",
		items: [{
			...q("fit"),
			label: D("tb.fit"),
			icon: "fit",
			tone: "teal",
			size: "large",
			action: () => r.fit()
		}]
	}), t.kind === "schema") {
		let t = () => U.get();
		n.push({
			label: D("bar.links"),
			icon: "link",
			items: [
				{
					...q("portValues"),
					label: D("bar.portValues"),
					icon: "portIn",
					tone: "teal",
					checked: () => t().portValues,
					action: () => e.setLinkPrefs({ portValues: !t().portValues })
				},
				{
					...q("linkValues"),
					label: D("bar.linkValues"),
					icon: "tag",
					tone: "teal",
					checked: () => t().linkValues,
					action: () => e.setLinkPrefs({ linkValues: !t().linkValues })
				},
				{
					...q("linkArrows"),
					label: D("bar.linkArrows"),
					icon: "arrowRight",
					tone: "blue",
					checked: () => t().linkArrows,
					action: () => e.setLinkPrefs({ linkArrows: !t().linkArrows })
				},
				{
					...q("linkFlow"),
					label: D("bar.linkFlow"),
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
			...q("leftPanel"),
			label: D("bar.leftPanel"),
			icon: "sidebar",
			checked: () => i.sideOpen("left"),
			action: () => i.toggleSide("left")
		},
		{
			...q("rightPanel"),
			label: D("bar.rightPanel"),
			icon: "sidebar",
			checked: () => i.sideOpen("right"),
			action: () => i.toggleSide("right")
		},
		{
			...q("consoles"),
			label: D("bar.consoles"),
			icon: "terminal",
			checked: () => i.sideOpen("bottom"),
			action: () => i.toggleSide("bottom")
		},
		{
			...q("palette"),
			label: D(t.kind === "window" ? "left.components" : "left.blocks"),
			icon: "blocks",
			command: No.palette,
			checked: () => i.isShown("palette")
		},
		{
			...q("panelTabs"),
			label: D("dock.tabs"),
			icon: "tabs",
			items: () => i.tabsMenuItems()
		}
	];
	n.push({
		label: D("bar.panels"),
		icon: "sidebar",
		items: a
	});
	let o = [];
	return e.ws?.project && o.push({
		...q("map"),
		label: D("tb.map"),
		icon: "grid",
		tone: "teal",
		size: "large",
		disabled: t.kind === "map",
		action: () => e.openMap()
	}), o.push({
		...q("home"),
		label: D("tb.home"),
		icon: "home",
		tone: "blue",
		size: "large",
		action: () => e.openHome()
	}), n.push({
		label: D("bar.goTo"),
		icon: "home",
		items: o
	}), n;
}
function bc(e, t) {
	let n = e.helpPage(t, {
		schema: "ide/schemas",
		window: "ide/windows",
		map: "ide/projects",
		script: t.view?.block?.type ?? "ide/scripts"
	}[t.kind] ?? "ide/index"), r = N.editors.get(t.kind);
	return [{
		label: D("bar.help"),
		icon: "help",
		items: [
			{
				...q("docs"),
				label: D("tb.docs"),
				icon: "help",
				tone: "blue",
				size: "large",
				command: No.docs
			},
			{
				...q("guideTab"),
				label: r ? r.guide?.() ?? D("bar.guide.plugin") : D(`bar.guide.${t.kind}`),
				icon: "info",
				action: () => e.showDoc(n)
			},
			{
				...q("guideIde"),
				label: D("bar.guideIde"),
				icon: "info",
				action: () => e.showDoc("ide/index")
			},
			{
				...q("shortcutsDoc"),
				label: D("bar.shortcuts"),
				icon: "keyboard",
				action: () => e.showDoc("ide/shortcuts")
			}
		]
	}];
}
function xc(e, t) {
	let n = t.view, r = n.canvas, i = () => r.selection, a = () => r.readOnly, o = () => i().blocks.length + i().links.length + i().groups.length > 0;
	return [
		{
			label: D("clip.group"),
			icon: "paste",
			items: [
				{
					...q("paste"),
					label: D("clip.paste"),
					icon: "paste",
					tone: "blue",
					size: "large",
					shortcut: "Ctrl+V",
					enabled: () => r.canPaste,
					action: () => n.paste()
				},
				{
					...q("cut"),
					label: D("clip.cut"),
					icon: "cut",
					shortcut: "Ctrl+X",
					enabled: () => !a() && n.hasSelection,
					action: () => n.cut()
				},
				{
					...q("copy"),
					label: D("clip.copy"),
					icon: "copy",
					shortcut: "Ctrl+C",
					enabled: () => n.hasSelection,
					action: () => n.copy()
				}
			]
		},
		{
			label: D("bar.selection"),
			icon: "lasso",
			items: [
				{
					...q("selectAll"),
					label: D("menu.selectAll"),
					icon: "lasso",
					shortcut: "Ctrl+A",
					action: () => r.selectAll()
				},
				{
					...q("duplicate"),
					label: D("menu.duplicate"),
					icon: "copy",
					tone: "blue",
					shortcut: "Ctrl+D",
					enabled: () => !a() && i().blocks.length + i().groups.length > 0,
					action: () => r.duplicateSelection()
				},
				{
					...q("remove"),
					label: D("bar.remove"),
					icon: "trash",
					shortcut: "Canc",
					danger: !0,
					enabled: () => !a() && o(),
					action: () => r.removeSelection()
				},
				{
					...q("templateSelection"),
					label: D("tpl.saveSelectionShort"),
					icon: "template",
					tone: "purple",
					size: "large",
					enabled: () => n.hasSelection,
					action: () => n.saveSelectionAsTemplate()
				}
			]
		},
		{
			label: D("bar.blocks"),
			icon: "blocks",
			items: [
				{
					...q("addBlock"),
					label: D("bar.addBlock"),
					icon: "plus",
					tone: "green",
					size: "large",
					enabled: () => !a(),
					action: () => e.showPalette()
				},
				{
					...q("label"),
					label: D("menu.label"),
					icon: "pencil",
					tone: "yellow",
					enabled: () => !!n.labelTarget(),
					action: () => n.rename(n.labelTarget())
				},
				{
					...q("mirror"),
					label: D("menu.mirror"),
					icon: "mirror",
					tone: "purple",
					enabled: () => !a() && n.mirrorable().length > 0,
					action: () => n.mirror()
				}
			]
		},
		{
			label: D("bar.arrange"),
			icon: "cols",
			items: [
				{
					...q("align"),
					label: D("tb.align"),
					icon: "cols",
					tone: "teal",
					size: "large",
					enabled: () => !a() && i().blocks.length >= 2,
					items: () => n.alignItems()
				},
				{
					...q("group"),
					label: D("group.make"),
					icon: "group",
					tone: "orange",
					shortcut: "Ctrl+G",
					enabled: () => !a() && n.freeSelected().length > 0,
					action: () => r.groupSelection()
				},
				{
					...q("ungroup"),
					label: D("group.ungroup"),
					icon: "group",
					shortcut: "Ctrl+Shift+G",
					enabled: () => !a() && i().groups.length > 0,
					action: () => r.ungroupSelection()
				}
			]
		}
	];
}
function Sc(e, t) {
	let n = t.view, r = () => n.mode === "design";
	return [
		{
			label: D("clip.group"),
			icon: "paste",
			items: [
				{
					...q("paste"),
					label: D("clip.paste"),
					icon: "paste",
					tone: "blue",
					size: "large",
					shortcut: "Ctrl+V",
					enabled: () => n.canPaste,
					action: () => n.paste()
				},
				{
					...q("cut"),
					label: D("clip.cut"),
					icon: "cut",
					shortcut: "Ctrl+X",
					enabled: () => r() && !!n.selected,
					action: () => n.cut()
				},
				{
					...q("copy"),
					label: D("clip.copy"),
					icon: "copy",
					shortcut: "Ctrl+C",
					enabled: () => r() && !!n.selected,
					action: () => n.copy()
				}
			]
		},
		{
			label: D("bar.components"),
			icon: "window",
			items: [{
				...q("addComponent"),
				label: D("bar.addComponent"),
				icon: "plus",
				tone: "green",
				size: "large",
				enabled: () => n.mode === "design",
				action: () => e.showPalette()
			}]
		},
		{
			label: D("bar.mode"),
			icon: "pencil",
			items: [{
				...q("design"),
				label: D("window.design"),
				icon: "pencil",
				tone: "orange",
				size: "large",
				checked: () => n.mode === "design",
				action: () => n.setMode("design")
			}, {
				...q("preview"),
				label: D("window.preview"),
				icon: "eye",
				tone: "teal",
				size: "large",
				checked: () => n.mode !== "design",
				action: () => n.setMode("preview")
			}]
		}
	];
}
function Cc(e) {
	return [{
		label: D("bar.project"),
		icon: "grid",
		items: [{
			...q("newSchema"),
			label: D("explorer.new.schemas"),
			icon: "blocks",
			tone: "teal",
			size: "large",
			action: () => e.explorer.create("schemas")
		}, {
			...q("newWindow"),
			label: D("explorer.new.windows"),
			icon: "window",
			tone: "blue",
			size: "large",
			action: () => e.explorer.create("windows")
		}]
	}];
}
function wc(e, t) {
	let n = t.view;
	return [
		{
			label: D("script.group"),
			icon: "code",
			items: [
				{
					...q("scriptAddInput"),
					label: D("script.addInput"),
					icon: "portIn",
					tone: "blue",
					size: "large",
					action: () => n.addDeclaration("input")
				},
				{
					...q("scriptAddOutput"),
					label: D("script.addOutput"),
					icon: "portOut",
					tone: "blue",
					size: "large",
					action: () => n.addDeclaration("output")
				},
				{
					...q("scriptAddParam"),
					label: D("script.addParam"),
					icon: "slider",
					tone: "teal",
					size: "large",
					action: () => n.addDeclaration("param")
				}
			]
		},
		{
			label: D("custom.group"),
			icon: "save",
			items: [{
				...q("customSaveAs"),
				label: D("custom.saveAs"),
				icon: "save",
				tone: "purple",
				size: "large",
				action: () => Si(e, n.doc, n.blockId)
			}]
		},
		{
			label: D("script.lang"),
			icon: "help",
			items: [{
				...q("scriptLangDocs"),
				label: D(n.kind === "lua" ? "script.langLua" : "script.langLs"),
				icon: "help",
				tone: "blue",
				size: "large",
				action: () => e.showDoc(n.kind === "lua" ? "lang.lua" : "lang.script")
			}]
		},
		{
			label: D("script.back"),
			icon: "blocks",
			items: [{
				...q("scriptBack"),
				label: D("script.backTo"),
				icon: "blocks",
				size: "large",
				action: () => t.parent && e.show(t.parent)
			}]
		}
	];
}
function Tc(e, t) {
	if (![
		"schema",
		"window",
		"map"
	].includes(t.kind)) return [];
	if (t.kind === "schema") {
		let n = t.view, r = n.canvas, i = () => r.selection, a = () => r.readOnly, o = () => i().blocks.length === 1 ? n.doc.block(i().blocks[0]) : null, s = () => e.blockDef(o()?.type), c = () => i().groups.length === 1 ? n.doc.group(i().groups[0]) : null;
		return [
			{
				id: "block",
				label: D("bar.ctx.block"),
				context: !0,
				groups: [
					{
						label: D("bar.ctx.block"),
						icon: "blocks",
						items: [
							{
								...q("label"),
								label: D("menu.label"),
								icon: "pencil",
								tone: "yellow",
								enabled: () => !!n.labelTarget(),
								action: () => n.rename(n.labelTarget())
							},
							{
								...q("editText"),
								label: D("menu.editText"),
								icon: "pencil",
								enabled: () => !a() && s()?.role === "drawing",
								action: () => r.editText(i().blocks[0])
							},
							{
								...q("mirror"),
								label: D("menu.mirror"),
								icon: "mirror",
								tone: "purple",
								enabled: () => !a() && n.mirrorable().length > 0,
								action: () => n.mirror()
							},
							{
								...q("duplicate"),
								label: D("menu.duplicate"),
								icon: "copy",
								tone: "blue",
								shortcut: "Ctrl+D",
								enabled: () => !a(),
								action: () => r.duplicateSelection()
							},
							{
								...q("openWindow"),
								label: D("menu.openWindow"),
								icon: "window",
								enabled: () => s()?.role === "component",
								action: () => n.open(i().blocks[0])
							},
							{
								...q("blockDocs"),
								label: D("bar.blockDocs"),
								icon: "help",
								tone: "blue",
								enabled: () => !!o(),
								action: () => e.showDoc(ca(e, o(), (e) => n.componentOf(e)))
							}
						]
					},
					{
						label: D("bar.group"),
						icon: "group",
						items: [
							{
								...q("group"),
								label: D("group.make"),
								icon: "group",
								tone: "orange",
								shortcut: "Ctrl+G",
								enabled: () => !a() && n.freeSelected().length > 0,
								action: () => r.groupSelection()
							},
							{
								...q("addToGroup"),
								label: D("group.addTo"),
								icon: "group",
								enabled: () => !a() && n.freeSelected().length > 0 && n.doc.groups.length > 0,
								items: () => n.doc.groups.map((e) => ({
									label: mc(e.name),
									action: () => n.doc.addToGroup(e.id, n.freeSelected())
								}))
							},
							{
								...q("takeOut"),
								label: D("group.takeOut"),
								icon: "arrowLeft",
								enabled: () => !a() && n.freeSelected().length < i().blocks.length,
								action: () => n.doc.removeFromGroup(i().blocks)
							}
						]
					},
					{
						label: D("bar.arrange"),
						icon: "cols",
						items: [{
							...q("align"),
							label: D("tb.align"),
							icon: "cols",
							enabled: () => !a() && i().blocks.length >= 2,
							items: () => n.alignItems()
						}, {
							...q("remove"),
							label: D("bar.removeBlocks"),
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
				label: D("bar.group"),
				context: !0,
				groups: [{
					label: D("bar.group"),
					icon: "group",
					items: [
						{
							...q("groupCollapsed"),
							label: D("bar.groupCollapsed"),
							icon: "minus",
							enabled: () => !a() && !!c(),
							checked: () => !!c()?.collapsed,
							action: () => n.doc.setGroup(c().id, { collapsed: !c().collapsed })
						},
						{
							...q("groupRename"),
							label: D("group.rename"),
							icon: "pencil",
							enabled: () => !a() && !!c(),
							action: () => n.renameGroup(c().id)
						},
						{
							...q("groupThread"),
							label: D("group.threadToggle"),
							icon: "chip",
							enabled: () => !a() && !!c(),
							checked: () => !!c()?.thread,
							action: () => n.doc.setGroup(c().id, { thread: !c().thread })
						},
						{
							...q("duplicate"),
							label: D("menu.duplicate"),
							icon: "copy",
							shortcut: "Ctrl+D",
							enabled: () => !a(),
							action: () => r.duplicateSelection()
						},
						{
							...q("ungroup"),
							label: D("group.ungroup"),
							icon: "group",
							shortcut: "Ctrl+Shift+G",
							enabled: () => !a(),
							action: () => r.ungroupSelection()
						},
						{
							...q("groupDocs"),
							label: D("bar.groupDocs"),
							icon: "help",
							action: () => e.showDoc("ide/groups")
						},
						{
							...q("remove"),
							label: D("group.remove"),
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
				label: D("bar.ctx.link"),
				context: !0,
				groups: [{
					label: D("bar.ctx.link"),
					icon: "link",
					items: [{
						...q("linkDocs"),
						label: D("bar.linkDocs"),
						icon: "help",
						action: () => e.showDoc("ide/links")
					}, {
						...q("remove"),
						label: D("menu.removeLink"),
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
			label: D("bar.ctx.component"),
			context: !0,
			groups: [{
				label: D("bar.ctx.component"),
				icon: "window",
				items: [
					{
						...q("openObject"),
						label: D("menu.openObject"),
						icon: "blocks",
						tone: "green",
						size: "large",
						enabled: () => n.objectsOf(n.selected).length > 0,
						items: () => n.objectsOf(n.selected).map((e) => ({
							label: mc(e.schema),
							action: () => n.openObject(n.selected, e.schema)
						})),
						action: () => n.openObject(n.selected)
					},
					{
						...q("cut"),
						label: D("clip.cut"),
						icon: "cut",
						shortcut: "Ctrl+X",
						enabled: () => !!r(),
						action: () => n.cut()
					},
					{
						...q("copy"),
						label: D("clip.copy"),
						icon: "copy",
						shortcut: "Ctrl+C",
						enabled: () => !!r(),
						action: () => n.copy()
					},
					{
						...q("templateComponent"),
						label: D("tpl.saveAs"),
						icon: "template",
						tone: "purple",
						enabled: () => !!r(),
						action: () => n.saveComponentAsTemplate()
					},
					{
						...q("componentDocs"),
						label: D("bar.componentDocs"),
						icon: "help",
						tone: "blue",
						enabled: () => !!r(),
						action: () => e.showDoc(r().type)
					},
					{
						...q("remove"),
						label: D("window.remove"),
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
		label: D("bar.ctx.element"),
		context: !0,
		groups: [{
			label: D("bar.ctx.element"),
			icon: "grid",
			items: [
				{
					...q("openElement"),
					label: D("explorer.open"),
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
					...q("makeMain"),
					label: D("explorer.makeMain"),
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
					...q("templateElement"),
					label: D("tpl.saveAs"),
					icon: "template",
					tone: "purple",
					enabled: () => !!n.selectedElement(),
					action: () => {
						let t = n.selectedElement();
						e.explorer.saveAsTemplate(t.kind, t.path, t.name);
					}
				},
				{
					...q("elementDocs"),
					label: D("menu.docs"),
					icon: "help",
					action: () => e.showDoc(n.selectedElement()?.kind === "windows" ? "ide/windows" : "ide/schemas")
				}
			]
		}]
	}];
}
function Ec(e) {
	if (e.kind === "schema") {
		let t = e.view.canvas.selection;
		return {
			block: t.blocks.length > 0,
			group: !t.blocks.length && t.groups.length > 0,
			link: !t.blocks.length && !t.groups.length && t.links.length > 0
		};
	}
	return e.kind === "window" ? { component: !!e.view.selected && e.view.mode === "design" } : e.kind === "map" ? { element: !!e.view.selectedElement() } : N.editors.get(e.kind)?.contexts?.(e) ?? {};
}
// app/newProject.js
async function Dc(e, t = null) {
	await F.refresh();
	let n = F.list(["project"]), r = n.find((e) => e.id === t) ?? null, i = r ? `tpl:${r.id}` : "type:open", a = !1, o = [], s = (e, t, n, r, i = null, a = null) => {
		let s = f("button", {
			type: "button",
			role: "radio",
			class: "ls-np-item",
			dataset: { value: e },
			onclick: () => g(e, !0),
			onkeydown: (e) => {
				let t = o.indexOf(s), n = e.key === "ArrowDown" || e.key === "ArrowRight" ? t + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? t - 1 : null;
				if (n === null) return;
				e.preventDefault();
				let r = o[(n + o.length) % o.length];
				g(r.dataset.value, !0), r.focus();
			}
		}, a ? f("img", {
			class: "ls-np-prev",
			src: a,
			alt: ""
		}) : f("span", { class: "ls-np-ico" }, p(t)), f("span", { class: "ls-np-txt" }, f("b", {}, n, i ? f("span", { class: "ls-np-tag" }, i) : null), r ? f("small", {}, r) : null));
		return o.push(s), s;
	}, c = _t.map((e) => s(`type:${e}`, vt[e], D(`ptype.${e}`), D(`ptype.${e}.hint`))), l = N.listens("newProject.types") ? N.apply("newProject.types", [], { studio: e }) : [], u = (Array.isArray(l) ? l : []).filter((e) => e && /^[a-z][a-zA-Z0-9-]{0,40}$/.test(e.id ?? "") && e.label);
	for (let e of u) c.push(s(`plg:${e.id}`, e.icon ?? "blocks", String(e.label), e.hint ? String(e.hint) : "", D(`ptype.${_t.includes(e.runs) ? e.runs : "open"}`)));
	let d = n.map((e) => s(`tpl:${e.id}`, "template", e.category ? `${e.category} › ${e.name}` : e.name, e.description, D(`ptype.${e.runs ?? "open"}`), e.preview)), m = f("div", {
		class: "ls-np",
		role: "radiogroup",
		"aria-label": D("ptype.choose")
	}, f("div", { class: "ls-np-h" }, D("ptype.types")), ...c, d.length ? f("div", { class: "ls-np-h" }, D("ptype.templates")) : null, ...d), h = () => m.closest(".msgbox")?.querySelector(".msgbox-fields input");
	function g(e, t) {
		i = e;
		for (let t of o) {
			let n = t.dataset.value === e;
			t.classList.toggle("on", n), t.setAttribute("aria-checked", String(n)), t.tabIndex = n ? 0 : -1;
		}
		let r = t && !a ? h() : null;
		r && (r.value = (e.startsWith("tpl:") ? n.find((t) => `tpl:${t.id}` === e) : null)?.name ?? D("new.default"));
	}
	g(i, !1);
	let _ = v(e.win, {
		icon: "blocks",
		title: D("new.title"),
		text: D("new.text", { folder: D("new.folder") }),
		content: m,
		width: 520,
		fields: [{
			name: "name",
			label: D("new.name"),
			value: r?.name ?? D("new.default"),
			required: !0,
			maxLength: 80
		}],
		buttons: ["cancel", {
			value: "ok",
			label: D("new.create"),
			primary: !0
		}]
	});
	h()?.addEventListener("input", () => {
		a = !0;
	});
	let y = await _;
	if (y?.button !== "ok") return null;
	let b = String(y.values.name).trim();
	if (i.startsWith("plg:")) {
		let e = u.find((e) => `plg:${e.id}` === i);
		return {
			name: b,
			type: _t.includes(e?.runs) ? e.runs : "open",
			setup: typeof e?.setup == "function" ? e.setup : null
		};
	}
	return i.startsWith("tpl:") ? {
		name: b,
		template: i.slice(4)
	} : {
		name: b,
		type: i.slice(5)
	};
}
// shared/fieldsForm.js
var { h: Oc, uid: kc, toggle: Ac, textField: jc, actionButton: Mc, fs: Nc } = e, Pc = (e, t) => !e.when || Object.entries(e.when).every(([e, n]) => Array.isArray(n) ? n.includes(t[e]) : t[e] === n), Fc = (t) => e.net?.text?.(t) ?? (typeof t == "string" ? t : ""), Ic = (e) => e.secret || e.type === "password";
function Lc(e, t) {
	for (let n of e) !Ic(n) && n.type !== "signin" && t[n.key] === void 0 && n.default !== void 0 && (t[n.key] = n.default);
	return t;
}
var Rc = (e, t) => (e.options ?? []).find((e) => String(e.value) === t)?.value;
function zc(e, t, n, r = {}) {
	return Oc("select", {
		class: "ctl-select",
		...r
	}, ...(e.options ?? []).map((e) => Oc("option", {
		value: String(e.value),
		selected: e.value === t,
		disabled: !!e.disabled
	}, n(e.label))));
}
function Bc(e, t, { t: n, save: r, secrets: i = [], text: a = Fc, keywords: o } = {}) {
	let s = Lc(e, { ...t });
	return e.filter((e) => e.type !== "signin" && e.type !== "file" && Pc(e, s)).map((e) => ({
		label: a(e.label),
		description: e.hint ? a(e.hint) : void 0,
		keywords: o,
		control: () => Vc(e, s[e.key], {
			t: n,
			save: r,
			set: i.includes(e.key),
			text: a
		})
	}));
}
function Vc(e, t, { t: n, save: r, set: i, text: a }) {
	let o = a(e.label);
	if (e.type === "checkbox") return Ac({
		value: t === !0,
		label: o,
		onChange: (t) => r(e, t)
	});
	if (e.type === "select") {
		let n = zc(e, t, a, { "aria-label": o });
		return n.addEventListener("change", () => r(e, Rc(e, n.value))), n;
	}
	if (Ic(e)) {
		let t = Oc("input", {
			class: "ctl-text sh-setting-text",
			type: "password",
			autocomplete: "new-password",
			placeholder: n(i ? "shared.fields.secretSet" : "shared.fields.secretEmpty"),
			"aria-label": o
		});
		return t.addEventListener("change", () => {
			t.value.trim() && r(e, t.value.trim());
		}), Oc("div", { class: "sh-setting-secret" }, t, i ? Mc({
			label: n("shared.fields.secretRemove"),
			danger: !0,
			onClick: () => r(e, null)
		}) : null);
	}
	if (e.type === "textarea") {
		let n = Oc("textarea", {
			class: "ctl-text sh-setting-area",
			rows: "5",
			spellcheck: "false",
			placeholder: e.placeholder ?? "",
			"aria-label": o
		});
		return n.value = t ?? "", n.addEventListener("change", () => r(e, n.value)), n;
	}
	if (e.type === "number") {
		let n = Oc("input", {
			class: "ctl-text sh-setting-number",
			type: "number",
			placeholder: e.placeholder ?? "",
			"aria-label": o,
			min: e.min ?? null,
			max: e.max ?? null
		});
		return n.value = t ?? "", n.addEventListener("change", () => r(e, n.value === "" ? "" : Number(n.value))), n;
	}
	let s = jc({
		value: t ?? "",
		placeholder: e.placeholder ?? "",
		label: o,
		onChange: (t) => r(e, t.trim())
	});
	return s.classList.add("sh-setting-text"), s;
}
// app/panel.js
var Hc = "logicstudio-engine", Uc = [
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
}, Wc = () => m.user?.role === "admin", Z = () => T;
function Gc() {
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
function Kc(t) {
	X.loading || (X.loading = !0, Promise.all([
		Z().status(),
		Z().programs({ all: !0 }),
		Z().admin.users(),
		h.settings(Hc),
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
var qc = (e) => (!X.status && !X.error && Kc(e), !!X.status), Jc = () => [{ rows: [{
	label: X.error ? D("cp.noEngine") : D("cp.loading"),
	description: X.error || void 0
}] }];
function Yc(e, t) {
	return e.length ? f("table", { class: "ls-cp-table" }, f("tr", {}, f("th", {}, D("cp.program")), f("th", {}, D("cp.user")), f("th", {}, D("cp.kind")), f("th", {}, D("cp.state")), f("th", {}, D("cp.since")), f("th", {})), ...e.map((e) => f("tr", {}, f("td", {}, f("b", {}, e.name), e.source?.path ? f("small", {}, e.source.path) : null, e.error ? f("small", { class: "err" }, e.error) : null), f("td", {}, e.user?.name ?? e.owner), f("td", {}, [
		"test",
		"active",
		"app",
		"cli"
	].includes(e.kind) ? D(`cp.kind.${e.kind}`) : e.plugin ?? e.kind), f("td", {}, D(`cp.state.${e.status}`)), f("td", {}, e.started ? E.date(e.started, {
		dateStyle: "short",
		timeStyle: "short"
	}) : "—"), f("td", {}, e.status === "running" || e.status === "starting" ? o({
		label: D("cp.stop"),
		danger: !0,
		confirm: D("cp.stopConfirm"),
		onClick: () => Z().stop(e.id).then(() => {
			Gc(), t();
		})
	}) : o({
		label: D("cp.forget"),
		onClick: () => Z().forget(e.id).then(() => {
			Gc(), t();
		})
	}))))) : f("p", { class: "ls-cp-empty" }, D("cp.noPrograms"));
}
async function Xc(e, t, n) {
	try {
		X.settings = await h.saveSettings(Hc, {
			...X.settings.values,
			[e.key]: t
		});
	} catch (e) {
		X.error = e.message;
	}
	X.status = null, n();
}
function Zc(e) {
	if (!qc(e)) return Jc();
	if (!X.settings) return [{ rows: [{ label: D("cp.noSettings") }] }];
	let t = X.settings.fields.filter((e) => !e.key.startsWith("quota")), n = (e) => t.filter((t) => e.includes(t.key)), r = (t, n) => Xc(t, n, e);
	return [
		{
			title: D("cp.limits.all"),
			rows: Bc(n([
				"totalActive",
				"totalMemoryMb",
				"runsPer10s",
				"blockSeconds",
				"testMinutes",
				"maxThreads"
			]), X.settings.values, {
				t: D,
				save: r
			})
		},
		{
			title: D("cp.limits.schemas"),
			rows: Bc(n([
				"maxBlocks",
				"maxLinks",
				"maxAddedPorts"
			]), X.settings.values, {
				t: D,
				save: r
			})
		},
		{
			title: D("cp.limits.projects"),
			rows: Bc(n([
				"maxSchemas",
				"maxWindows",
				"maxComponents",
				"maxProjectLinks",
				"maxConsoles",
				"consoleLinesPerSecond",
				"chartPoints",
				"signalSamples"
			]), X.settings.values, {
				t: D,
				save: r
			})
		},
		{ rows: [{
			label: D("cp.limits.when"),
			description: D("cp.limits.whenHint")
		}] }
	];
}
function Qc(e) {
	if (!qc(e)) return Jc();
	if (!X.settings) return [{ rows: [{ label: D("cp.noSettings") }] }];
	let t = X.settings.fields.filter((e) => e.key.startsWith("quota")), n = (t, n) => Xc(t, n, e), r = new Map((X.overrides ?? []).map((e) => [e.id, e])), i = (X.users ?? []).length ? X.users : (X.overrides ?? []).map((e) => ({
		id: e.id,
		username: e.id,
		name: e.id
	})), a = () => f("table", { class: "ls-cp-table quotas" }, f("tr", {}, f("th", {}, D("cp.user")), ...Uc.map((e) => f("th", {}, D(`cp.quota.${e}`))), f("th", {})), ...i.map((t) => {
		let n = r.get(t.id)?.overrides ?? null, i = { ...r.get(t.id)?.quota ?? {} }, a = Uc.map((r) => {
			let a = f("input", {
				class: `ctl-text ls-cp-num${n?.[r] === void 0 ? "" : " own"}`,
				type: "number",
				min: "0",
				value: String(n?.[r] ?? ""),
				placeholder: String(i[r] ?? ""),
				"aria-label": `${t.name} · ${D(`cp.quota.${r}`)}`
			});
			return a.addEventListener("change", async () => {
				let i = { ...n ?? {} };
				a.value === "" ? delete i[r] : i[r] = Number(a.value), await Z().admin.setQuota(t.id, Object.keys(i).length ? i : null).catch((e) => {
					X.error = e.message;
				}), Gc(), e();
			}), f("td", {}, a);
		});
		return f("tr", {}, f("td", {}, f("b", {}, t.name ?? t.username), f("small", {}, t.username)), ...a, f("td", {}, n ? o({
			label: D("cp.reset"),
			onClick: () => Z().admin.setQuota(t.id, null).then(() => {
				Gc(), e();
			})
		}) : null));
	}));
	return [{
		title: D("cp.quota.defaults"),
		rows: Bc(t, X.settings.values, {
			t: D,
			save: n
		})
	}, {
		title: D("cp.quota.users"),
		content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, D("cp.quota.usersHint")), a())
	}];
}
function $c(e) {
	return qc(e) ? [{
		title: D("cp.running.title"),
		content: () => Yc(X.all ?? [], e)
	}] : Jc();
}
var el = "hardware", tl = [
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
function nl(e) {
	Q.loading || (Q.loading = !0, Promise.all([Z().module(el, "GET", "/admin/policy"), Z().module(el, "GET", "/status")]).then(([e, t]) => Object.assign(Q, {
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
async function rl(e, t) {
	try {
		Q.policy = await Z().module(el, "PUT", "/admin/policy", e), Q.error = "";
	} catch (e) {
		Q.error = e.message;
	}
	t();
}
function il(t) {
	if (!X.status && !X.error && Kc(t), !Q.policy && !Q.error) return nl(t), [{ rows: [{ label: D("cp.loading") }] }];
	if (!Q.policy) return [{ rows: [{
		label: Q.missing ? D("cp.hw.missing") : D("cp.hw.error"),
		description: Q.missing ? D("cp.hw.missingHint") : Q.error
	}] }];
	let n = {
		defaultAllow: { ...Q.policy.defaultAllow ?? {} },
		users: { ...Q.policy.users ?? {} }
	}, r = tl.map((r) => ({
		label: D(`cp.hw.class.${r}`),
		description: D(`cp.hw.classHint.${r}`),
		control: () => e.toggle({
			value: n.defaultAllow[r] === !0,
			label: D(`cp.hw.class.${r}`),
			onChange: (e) => rl({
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
			"aria-label": `${e.name ?? e.username} · ${D(`cp.hw.class.${r}`)}`
		}, ...[
			["", D("cp.hw.asAll")],
			["yes", D("cp.hw.yes")],
			["no", D("cp.hw.no")]
		].map(([e, t]) => f("option", {
			value: e,
			selected: (i === !0 ? "yes" : i === !1 ? "no" : "") === e
		}, t)));
		return a.addEventListener("change", () => {
			let i = { ...n.users[e.id] ?? {} };
			a.value === "" ? delete i[r] : i[r] = a.value === "yes";
			let o = { ...n.users };
			Object.keys(i).length ? o[e.id] = i : delete o[e.id], rl({
				...n,
				users: o
			}, t);
		}), f("td", {}, a);
	}, s = () => i.length ? f("table", { class: "ls-cp-table quotas" }, f("tr", {}, f("th", {}, D("cp.user")), ...tl.map((e) => f("th", {}, D(`cp.hw.class.${e}`)))), ...i.map((e) => f("tr", {}, f("td", {}, f("b", {}, e.name ?? e.username), f("small", {}, e.username)), ...tl.map((t) => a(e, t))))) : f("p", { class: "ls-cp-empty" }, D("cp.hw.noUsers")), c = Object.entries(Q.status?.tools ?? {}), l = Object.entries(Q.status?.libraries ?? {}), u = () => m.request("GET", `/modules/${Hc}/m/${el}/status?refresh=1`).then((e) => {
		Q.status = e;
	}, (e) => {
		Q.error = e.message;
	}).finally(t);
	return [
		{
			title: D("cp.hw.everybody"),
			rows: [{
				label: D("cp.hw.admins"),
				description: D("cp.hw.adminsHint")
			}, ...r]
		},
		{
			title: D("cp.hw.perUser"),
			content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, D("cp.hw.perUserHint")), f("div", { style: "overflow-x: auto; max-width: 100%" }, s()))
		},
		{
			title: D("cp.hw.tools"),
			rows: [
				...l.map(([e, t]) => ({
					label: e,
					description: D("cp.hw.library"),
					control: t === "ok" ? D("cp.hw.found") : String(t)
				})),
				...c.map(([e, t]) => ({
					label: e,
					description: D("cp.hw.tool"),
					control: D(t ? "cp.hw.found" : "cp.hw.notFound")
				})),
				{
					label: D("cp.hw.refresh"),
					description: D("cp.hw.refreshHint"),
					control: () => o({
						label: D("cp.hw.refreshButton"),
						onClick: u
					})
				}
			]
		},
		...Q.error ? [{ rows: [{
			label: D("cp.hw.error"),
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
}, al = (e) => e && typeof e == "object" ? e[E.lang] ?? e[String(E.lang).split("-")[0]] ?? e.en ?? "" : String(e ?? "");
function ol(e) {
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
async function sl(e, t, n) {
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
var cl = (e) => (X.users ?? []).find((t) => t.id === e)?.name ?? (X.users ?? []).find((t) => t.id === e)?.username ?? e;
function ll(e) {
	if (!X.status && !X.error && Kc(e), !$.list && !$.error) return ol(e), [{ rows: [{ label: D("cp.loading") }] }];
	if (!$.list) return [{ rows: [{
		label: D("cp.mods.error"),
		description: $.error
	}] }];
	let t = new Map(($.market?.modules ?? []).map((e) => [e.name, e])), n = $.list.filter((e) => e.scope === "all").sort((e, t) => al(e.label).localeCompare(al(t.label))), r = $.list.filter((e) => e.scope === "user"), i = !!$.busy, a = (e) => e.state === "running" ? D("cp.mods.running") : e.state === "failed" ? D("cp.mods.failed") : D("cp.mods.stopped"), s = () => n.length ? f("table", { class: "ls-cp-table" }, f("tr", {}, f("th", {}, D("cp.mods.module")), f("th", {}, D("cp.mods.version")), f("th", {}, D("cp.mods.state")), f("th", {})), ...n.map((n) => {
		let r = t.get(n.name), i = r?.updates?.all ? r.latest : null;
		return f("tr", {}, f("td", {}, f("b", {}, al(n.label) || n.name), f("small", {}, n.name), n.error ? f("small", { class: "err" }, n.error) : null), f("td", {}, n.version, i ? f("small", {}, D("cp.mods.newer", { version: i })) : null), f("td", {}, a(n)), f("td", {}, i ? o({
			label: D("cp.mods.update"),
			onClick: () => sl(n.name, () => Z().market.update(n.name, "all"), e)
		}) : null, n.name === "core" ? null : o({
			label: D("cp.mods.remove"),
			danger: !0,
			confirm: D("cp.mods.removeConfirm"),
			onClick: () => sl(n.name, () => Z().market.remove(n.name, "all"), e)
		})));
	})) : f("p", { class: "ls-cp-empty" }, D("cp.mods.none")), c = () => r.length ? f("table", { class: "ls-cp-table" }, f("tr", {}, f("th", {}, D("cp.user")), f("th", {}, D("cp.mods.module")), f("th", {}, D("cp.mods.version")), f("th", {}, D("cp.mods.state"))), ...r.map((e) => f("tr", {}, f("td", {}, cl(e.user)), f("td", {}, f("b", {}, al(e.label) || e.name), e.error ? f("small", { class: "err" }, e.error) : null), f("td", {}, e.version), f("td", {}, a(e))))) : f("p", { class: "ls-cp-empty" }, D("cp.mods.noneUsers")), l = (e) => $.legacy.find((t) => t.name === e)?.replacedBy ?? ($.market?.modules ?? []).find((t) => (t.replaces ?? []).includes(e))?.name ?? null, u = async (t, n) => {
		let r = await h.settings(t).then((e) => e?.values ?? null, () => null);
		await sl(n, () => Z().market.install(n, "all", { config: r }), e);
	}, d = $.legacy.map((t) => {
		let r = l(t.name), i = r && n.some((e) => e.name === r);
		return {
			label: `${t.name} ${t.version}`,
			description: r ? D(i ? "cp.mods.legacyDone" : "cp.mods.legacyBy", { module: r }) : D("cp.mods.legacyNone"),
			control: () => r ? o(i ? {
				label: D("cp.mods.legacyRemove"),
				danger: !0,
				confirm: D("cp.mods.legacyRemoveConfirm"),
				onClick: () => sl(t.name, () => h.remove(t.name), e)
			} : {
				label: D("cp.mods.legacyReplace"),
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
			title: D("cp.mods.all"),
			content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, D("cp.mods.allHint")), s(), f("p", {}, o({
				label: D("cp.mods.market"),
				onClick: () => le("logicstudio", { open: "market" })
			})))
		},
		{
			title: D("cp.mods.users"),
			content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, D("cp.mods.usersHint")), c())
		},
		...$.settings.map((e) => ({
			title: D("cp.mods.settingsOf", { module: al(e.label) || e.name }),
			rows: Bc(e.settings.map((e) => ({
				...e,
				label: al(e.label),
				...e.hint && { hint: al(e.hint) }
			})), e.values, {
				t: D,
				save: p(e.name)
			})
		})),
		...d.length ? [{
			title: D("cp.mods.legacy"),
			rows: [{ label: D("cp.mods.legacyHint") }, ...d]
		}] : [],
		...i ? [{ rows: [{ label: D("cp.mods.busy", { module: $.busy }) }] }] : [],
		...$.error ? [{ rows: [{
			label: D("cp.mods.error"),
			description: $.error
		}] }] : []
	];
}
function ul(e) {
	if (!$.list && !$.error) return ol(e), [{ rows: [{ label: D("cp.loading") }] }];
	let t = /* @__PURE__ */ new Map();
	for (let e of $.list ?? []) for (let n of e.credits ?? []) {
		let r = `${n.name}@${n.version}`, i = t.get(r) ?? {
			...n,
			modules: /* @__PURE__ */ new Set()
		};
		i.modules.add(al(e.label) || e.name), t.set(r, i);
	}
	let n = [...t.values()].sort((e, t) => e.name.localeCompare(t.name));
	return n.length ? [{
		title: D("cp.credits.title"),
		content: () => f("div", {}, f("p", { class: "ls-cp-hint" }, D("cp.credits.hint")), f("table", { class: "ls-cp-table" }, f("tr", {}, f("th", {}, D("cp.credits.library")), f("th", {}, D("cp.credits.license")), f("th", {}, D("cp.credits.usedBy"))), ...n.map((e) => f("tr", {}, f("td", {}, e.url ? f("a", {
			href: e.url,
			target: "_blank",
			rel: "noopener noreferrer"
		}, e.name) : f("b", {}, e.name), f("small", {}, [e.version, e.copyright].filter(Boolean).join(" · "))), f("td", {}, e.license), f("td", {}, [...e.modules].join(", "))))))
	}] : [{ rows: [{ label: D("cp.credits.none") }] }];
}
function dl({ rerender: e } = {}) {
	return !Wc() || !m.connected ? null : {
		get label() {
			return D("cp.label");
		},
		get description() {
			return D("cp.description");
		},
		reload: Gc,
		subtabs: [
			{
				id: "limits",
				get label() {
					return D("cp.limits.label");
				},
				sections: () => Zc(e)
			},
			{
				id: "quotas",
				get label() {
					return D("cp.quota.label");
				},
				sections: () => Qc(e)
			},
			{
				id: "running",
				get label() {
					return D("cp.running.label");
				},
				sections: () => $c(e)
			},
			{
				id: "hardware",
				get label() {
					return D("cp.hw.label");
				},
				sections: () => il(e)
			},
			{
				id: "modules",
				get label() {
					return D("cp.mods.label");
				},
				sections: () => ll(e)
			},
			{
				id: "credits",
				get label() {
					return D("cp.credits.label");
				},
				sections: () => ul(e)
			}
		]
	};
}
// app/LogicStudioApp.js
function fl({ args: e, openWindow: t } = {}) {
	if (cs.use(t), pl(e)) return ml(e);
	let n = new yl(t);
	return e?.file && d.exists(e.file) && n.open(e.file), e?.open === "market" && n.openMarket?.(e.module), n.win.on("launch", (e) => {
		pl(e) ? ml(e, { keep: !0 }) : e?.open === "market" ? n.openMarket?.(e.module) : e?.file && d.exists(e.file) && n.open(e.file);
	}), n.win;
}
var pl = (e) => !!(e && (e.file && _l(e.file) || e.open === "console" || e.open === "program"));
function ml(e, { keep: t = !1 } = {}) {
	if (e.file && _l(e.file) ? cs.runApp(e.file) : e.open === "console" && typeof e.id == "string" ? cs.openConsole(e.id, typeof e.console == "string" ? e.console : null) : e.open === "program" && typeof e.id == "string" && cs.openMain(e.id), t) return null;
	let n = new a({
		title: D("app.name"),
		icon: "blocks",
		width: 280,
		height: 120
	});
	return setTimeout(() => n.emit("close"), 0), n;
}
var hl = 0, gl = !1, _l = (e) => d.get(e)?.name.toLowerCase().endsWith(".lsapp"), vl = (e) => d.get(e)?.name.toLowerCase().endsWith(".lstpl"), yl = class {
	win;
	openWindow;
	ws = null;
	catalog = null;
	tabs = [];
	active = null;
	paletteWindow = null;
	#e = new AbortController();
	#t = ++hl;
	#n = /* @__PURE__ */ new Map();
	constructor(e) {
		this.openWindow = e, this.win = new a({
			title: D("app.name"),
			icon: "blocks",
			width: 1240,
			height: 760,
			minWidth: 760,
			minHeight: 480
		}), this.win.el.dataset.pan = "native", this.win.getState = () => ({ file: this.ws ? this.ws.projectFile ?? this.ws.single : null }), this.win.canClose = () => this.canClose();
		let t = zs(this), n = () => {
			this.palette?.render(), this.paletteWindow?.render();
		}, r = () => this.refreshBar();
		F.on("change", n), H.on("change", n), Ta.on("change", r);
		let i = () => this.pluginsChanged(), o = ({ plugin: e, message: t }) => this.bottom?.addProblem({
			level: "warning",
			message: D("plugins.problem", {
				plugin: e,
				message: t
			})
		});
		N.on("change", i), N.on("problem", o), this.win.on("destroy", () => {
			this.#e.abort(), t(), this.runner?.stop(), this.dock.destroy(), this.market?.win.emit("close");
			for (let e of this.tabs) e.bar?.destroy();
			F.off("change", n), H.off("change", n), Ta.off("change", r), N.off("change", i), N.off("problem", o), this.#n.clear(), N.after("ide.close", {}, { studio: this });
		}), this.tabBar = new gt({
			t: D,
			signal: this.#e.signal,
			label: D("tabs.label"),
			newButton: !1,
			reorder: !0
		}), this.tabBar.on("select", (e) => this.show(e)), this.tabBar.on("close", (e) => this.closeTab(e)), this.tabBar.on("move", ({ key: e, index: t }) => {
			let n = this.tabs.findIndex((t) => t.key === e), [r] = this.tabs.splice(n, 1);
			this.tabs.splice(t, 0, r), this.renderTabs();
		}), this.barHost = f("div", { class: "ls-barhost" }), this.center = f("div", { class: "ls-center" }), this.dock = this.panels = new Do(this), this.explorer = new Oi(this), this.palette = new Sa(this), this.inspector = new lo(this), this.#i(), this.bottom = new fo(this), this.#r(), this.runner = new Mo(this), this.status = f("div", { class: "ls-sbar" });
		let s = (e) => this.dock.side(e);
		this.main = f("div", { class: "ls-main" }, this.tabBar.el, this.barHost, this.center, s("bottom").el), this.root = f("div", { class: "ls lgc-scope ls-ide" }, f("div", { class: "ls-work" }, s("left").el, s("left").grip, this.main, s("right").grip, s("right").el), this.status), this.win.body.append(this.root), nt(this.root, U.get().typeColors), this.home = new Ps(this), this.explorer.render(), this.bottom.render(), this.tabs.push({
			key: "home",
			kind: "home",
			label: D("tabs.home"),
			view: this.home
		}), this.show("home"), setTimeout(() => {
			this.win.el.isConnected && this.dock.start();
		}, 0), this.#c(), this.loadCatalog(), F.refresh(), gl || (gl = !0, os()), N.ready.then(() => N.after("ide.ready", {}, { studio: this }));
	}
	pluginsChanged() {
		this.#r();
		for (let e of this.tabs) e.bar && dc(this, e);
		this.explorer.render(), this.bottom.render(), this.palette.render(), this.paletteWindow?.render(), this.renderTabs(), this.refreshBar(), this.renderStatus();
	}
	#r() {
		let e = new Map(N.panels.map((e) => [e.id, e]));
		for (let [t, { def: n, off: r }] of [...this.#n]) e.get(t) !== n && (r(), this.#n.delete(t));
		for (let [t, n] of e) {
			if (this.#n.has(t)) continue;
			let e = (e) => Object.assign(e, { studio: this });
			try {
				let r = this.dock.register({
					id: t,
					title: n.title,
					icon: n.icon ?? "blocks",
					orientation: n.orientation,
					dock: n.dock,
					order: n.order,
					available: () => !n.available || !!n.available(this),
					decorate: (e) => n.decorate?.(this, e) ?? [],
					...n.menu && { menu: (t, r) => n.menu(e(t), r) },
					...n.group && { group: n.group },
					...n.detach && {
						detach: n.detach,
						lazyWindow: n.lazyWindow
					},
					mount: (t, r, i) => n.mount(t, e(r), i)
				});
				this.#n.set(t, {
					def: n,
					off: r
				});
			} catch (e) {
				this.bottom?.addProblem({
					level: "warning",
					message: D("plugins.problem", {
						plugin: n.plugin,
						message: e?.message ?? e
					})
				});
			}
		}
	}
	get uid() {
		return this.#t;
	}
	#i() {
		this.dock.register({
			id: "project",
			orientation: "vertical",
			dock: "left",
			order: 10,
			icon: "folder",
			title: () => D("left.project"),
			mount: (e) => {
				e.append(this.explorer.el);
			}
		}), this.dock.register({
			id: "palette",
			orientation: "vertical",
			dock: "left",
			order: 20,
			icon: "blocks",
			title: () => D(this.current?.kind === "window" ? "left.components" : "left.blocks"),
			lazyWindow: !0,
			detach: {
				open: (e) => this.#o(e),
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
			title: () => D("inspector.title"),
			mount: (e, t) => {
				e.append(this.inspector.el), this.inspector.panel = t, t.on("show", () => this.inspector.render());
			}
		});
	}
	openMarket(e = null) {
		return es(this, e);
	}
	async loadCatalog() {
		try {
			this.catalog = await T.catalog({ fresh: !0 }), this.limits = (await T.status()).limits, this.components = await T.allComponents(), this.engineError = null, await N.sync(this.catalog);
		} catch (e) {
			this.catalog = { packages: [] }, this.components = /* @__PURE__ */ new Map(), this.engineError = e.message, await N.sync(this.catalog);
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
		return e?.label?.[E.lang] ?? e?.label?.en ?? e?.type ?? "";
	}
	itemDef(e, t) {
		if (String(e).startsWith("tpl:")) {
			let t = F.get(e.slice(4));
			return t && !t.broken ? Ln(t) : null;
		}
		if (String(e).startsWith("custom:")) {
			let t = H.get(e.slice(7));
			return t ? yi(this, t) : null;
		}
		return t === "components" ? this.componentDef(e) : this.blockDef(e);
	}
	showDoc(e) {
		return sa(this, e);
	}
	docOfSelection() {
		let e = this.current;
		if (e?.kind === "schema") {
			let t = e.view.selection;
			return t.blocks.length === 1 ? ca(this, e.view.doc.block(t.blocks[0]), (t) => e.view.componentOf(t)) : t.groups?.length ? "ide/groups" : e.view.variant ? this.helpPage(e, t.links.length ? "ide/links" : "ide/schemas") : t.links.length ? "ide/links" : "ide/schemas";
		}
		return N.editors.has(e?.kind) ? this.helpPage(e, "ide/index") : e?.kind === "script" ? e.view.block?.type ?? "ide/scripts" : e?.kind === "window" ? (e.view.selected && e.view.doc.find(e.view.selected)?.node)?.type ?? "ide/windows" : e?.kind === "map" ? "ide/projects" : "ide/index";
	}
	helpPage(e, t) {
		let n = N.editors.get(e?.kind)?.help?.(e) ?? t;
		return N.listens("help.page") ? N.apply("help.page", n, {
			studio: this,
			tab: e
		}) ?? n : n;
	}
	renderStatus() {
		let e = this.current, t = [];
		this.engineError ? t.push(f("span", { class: "ls-eng off" }, D("status.noEngine"))) : t.push(f("span", { class: "ls-eng" }, D("status.engine", { n: (this.catalog?.packages ?? []).length }))), e?.view?.statusText && t.push(f("span", {}, e.view.statusText())), this.runner.program ? t.push(f("span", { class: "ls-run-st" }, this.runner.statusText())) : this.runner.result && t.push(f("span", { class: "ls-run-st" }, this.runner.result)), t.push(f("span", { class: "sp" })), this.ws && t.push(f("span", {}, this.ws.project ? D("status.project", { name: this.ws.name }) : D("status.single")));
		let n = N.listens("statusbar.items") ? N.apply("statusbar.items", t, {
			studio: this,
			tab: e
		}) : t;
		this.status.replaceChildren(...(Array.isArray(n) ? n : t).filter((e) => e instanceof Node));
	}
	async open(e) {
		if (vl(e)) {
			await Gn(this, e);
			return;
		}
		let t = d.get(e), n = t?.name.toLowerCase() ?? "", r = n.includes(".") ? n.slice(n.lastIndexOf(".") + 1) : "";
		if (![
			"lsproj",
			"lsch",
			"lsui"
		].includes(r) && (await N.ready, N.fileTypes.has(r) || await rs(this, r) && await this.loadCatalog(), !N.fileTypes.has(r))) {
			await v(this.win, {
				icon: "warning",
				title: D("open.failed"),
				text: D("open.noPlugin", { ext: r })
			});
			return;
		}
		let i = N.fileTypes.get(r) ?? null;
		if (i && i.inProject === !1) {
			await i.open(this, e, t);
			return;
		}
		if (!await this.canClose()) return;
		let a = e;
		if (r === "lsui" || i) {
			let e = bl(t.parent);
			if (!e) {
				await v(this.win, {
					icon: "warning",
					title: D(i ? "open.fileAlone" : "open.uiAlone"),
					text: D(i ? "open.fileAloneText" : "open.uiAloneText")
				});
				return;
			}
			a = e;
		}
		try {
			let { stopped: n } = await N.run("project.open", { file: a }, { studio: this });
			if (n) throw Error(D("plugins.stopped", {
				plugin: n.plugin,
				reason: n.reason
			}));
			let o = await Pt.open(a);
			this.setWorkspace(o), N.after("project.open", {
				file: a,
				name: o.name
			}, { studio: this }), r === "lsui" ? this.openElement("windows", o.relative(e)) : i ? await i.open(this, e, t) : o.single ? this.openElement("schemas", d.get(o.single).name) : this.openMap(), Sl.add(a);
		} catch (e) {
			await v(this.win, {
				icon: "error",
				title: D("open.failed"),
				text: e.message
			});
			return;
		}
		try {
			await as(this.win, await this.ws.documents()) && await this.loadCatalog();
		} catch (e) {
			console.warn("[logicstudio] missing modules:", e);
		}
	}
	setWorkspace(e) {
		this.runner.stop(), this.ws && N.after("project.close", { name: this.ws.name }, { studio: this });
		for (let e of this.tabs.filter((e) => e.kind !== "home")) e.view?.destroy?.(), e.bar?.destroy();
		this.tabs = this.tabs.filter((e) => e.kind === "home"), this.ws = e, H.refresh(e), e.on("dirty", () => {
			this.renderTabs(), this.refreshBar();
		}), e.on("change", () => {
			this.explorer.render(), this.inspector.render();
		}), e.project?.on("change", () => this.bottom.render()), this.win.setTitle(D("app.name"), e.name), this.dock.retitle(), this.explorer.render(), this.bottom.render(), this.renderTabs();
	}
	async newProject(e = null) {
		let t = await Dc(this, e);
		if (!t) return;
		let n = xl(d.root, D("new.folder"));
		try {
			let e = t.template ? await jn(n, t.name, await F.read(t.template)) : await Pt.create(n, t.name, t.type);
			await this.open(e), t.setup && await t.setup(this);
		} catch (e) {
			await v(this.win, {
				icon: "error",
				title: D("explorer.failed"),
				text: e.message
			});
		}
	}
	async openProjectPicker() {
		let e = await de(this.openWindow, {
			title: D("open.pick"),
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
		if (this.tabs.some((e) => e.key === n)) {
			this.show(n);
			return;
		}
		let r = N.groups.find((t) => t.key === e);
		if (r) await r.openElement?.(this, t);
		else try {
			let r = await this.ws.doc(t), i = this.ws.single ? r.data.name : this.ws.nameOf(e, t) ?? (e === "windows" ? this.ws.extraWindows().find((e) => e.path === t)?.name : null) ?? t, a = e === "schemas" ? new Ea(this, r, i) : new ro(this, r, i);
			this.tabs.push({
				key: n,
				kind: e === "schemas" ? "schema" : "window",
				label: i,
				path: t,
				view: a,
				doc: r
			}), r.on("change", (n) => {
				this.renderTabs(), e === "schemas" && N.listens("schema.change") && N.after("schema.change", {
					schema: i,
					path: t,
					what: n?.what ?? null
				}, { studio: this });
			}), N.after("document.open", {
				kind: e,
				path: t,
				name: i
			}, { studio: this }), this.runner.attachTab(this.tabs.at(-1)), this.show(n), this.#s();
		} catch (e) {
			await v(this.win, {
				icon: "error",
				title: D("open.failed"),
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
		let i = new ka(this, e, t);
		this.tabs.splice(this.tabs.indexOf(n) + 1, 0, {
			key: r,
			kind: "script",
			label: D("script.tab", { name: i.title }),
			path: n.path,
			view: i,
			doc: n.doc,
			owner: n.owner,
			parent: n.key
		});
		let a = () => {
			let e = this.tabs.find((e) => e.key === r);
			e && (e.label = D("script.tab", { name: i.title }), this.renderTabs());
		};
		n.doc.on("change", a), i.offDoc = () => n.doc.off("change", a), this.show(r), requestAnimationFrame(() => i.focus());
	}
	editorOf(e, t) {
		return this.tabs.find((n) => n.key === `${e}:${t}`)?.view ?? null;
	}
	openTab(e) {
		let t = this.tabs.find((t) => t.key === e.key);
		return t ? (this.show(t.key), t) : (this.tabs.push(e), this.runner.attachTab(e), e.path && N.after("document.open", {
			kind: e.kind,
			path: e.path,
			name: e.label
		}, { studio: this }), this.show(e.key), e);
	}
	openSchemaVariant({ key: e, label: t, path: n, schema: r, doc: i, owner: a = null, variant: o, icon: s = null }) {
		if (this.tabs.some((t) => t.key === e)) {
			this.show(e);
			return;
		}
		let c = new Ea(this, i, r, { variant: o });
		this.tabs.push({
			key: e,
			kind: "schema",
			label: t,
			path: n,
			schema: r,
			view: c,
			doc: i,
			owner: a,
			icon: s
		}), a?.on?.("change", () => this.renderTabs()), this.runner.attachTab(this.tabs.at(-1)), this.show(e), this.#s();
	}
	openMap() {
		this.ws?.project && (this.tabs.some((e) => e.key === "map") || this.tabs.splice(+(this.tabs[0]?.kind === "home"), 0, {
			key: "map",
			kind: "map",
			label: D("tabs.map", { name: this.ws.name }),
			view: new oo(this)
		}), this.show("map"));
	}
	openHome() {
		this.tabs.some((e) => e.kind === "home") || this.tabs.unshift({
			key: "home",
			kind: "home",
			label: D("tabs.home"),
			view: this.home
		}), this.show("home");
	}
	get current() {
		return this.tabs.find((e) => e.key === this.active) ?? null;
	}
	show(e) {
		let t = this.tabs.find((t) => t.key === e);
		if (!t) return;
		this.current?.view?.hide?.();
		let n = this.active;
		this.active = e, n !== e && N.after("tab.change", {
			key: e,
			kind: t.kind,
			path: t.path ?? null
		}, { studio: this }), this.center.replaceChildren(t.view.el), t.kind !== "home" && (t.bar ??= uc(this, t)), this.barHost.replaceChildren(...t.bar ? [t.bar.el] : []), t.view.show?.(), this.renderTabs(), this.refreshBar(), this.renderLeft(), this.inspector.render(), this.renderStatus();
	}
	async closeTab(e) {
		let t = this.tabs.find((t) => t.key === e);
		if (!t) return;
		if (t.doc?.dirty && !t.owner && t.kind !== "script") {
			let e = await v(this.win, {
				icon: "warning",
				title: D("close.unsaved", { name: t.label }),
				text: D("close.unsavedText"),
				buttons: [
					"cancel",
					{
						value: "discard",
						label: D("close.discard"),
						danger: !0
					},
					{
						value: "save",
						label: D("common.save"),
						primary: !0
					}
				]
			});
			if (!e || e === "cancel") return;
			e === "save" && await this.ws.save(t.doc);
		}
		t.kind !== "home" && (t.view.destroy?.(), t.view.offDoc?.(), t.bar?.destroy()), t.path && N.after("document.close", {
			kind: t.kind,
			path: t.path,
			name: t.label
		}, { studio: this });
		for (let t of this.tabs.filter((t) => t.parent === e)) t.view.destroy?.(), t.view.offDoc?.(), t.bar?.destroy(), this.tabs.splice(this.tabs.indexOf(t), 1);
		let n = this.tabs.indexOf(t);
		this.tabs.splice(n, 1), this.active === e ? this.tabs.length ? this.show(this.tabs[Math.max(0, n - 1)].key) : this.#a() : this.renderTabs();
	}
	#a() {
		this.current?.view?.hide?.(), this.active = null, this.barHost.replaceChildren(), this.center.replaceChildren(f("div", { class: "ls-notabs" }, f("p", {}, D("empty.text")), o({
			label: D("tb.home"),
			icon: p("home"),
			onClick: () => this.openHome()
		}))), this.renderTabs(), this.refreshBar(), this.renderLeft(), this.inspector.render(), this.renderStatus();
	}
	renderTabs() {
		this.tabBar.render(this.tabs.map((e) => ({
			key: e.key,
			label: e.label,
			icon: e.icon ?? (e.kind === "script" ? "code" : {
				home: "home",
				map: "grid",
				schema: "blocks",
				window: "window"
			}[e.kind] ?? N.editors.get(e.kind)?.icon ?? "file"),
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
		t?.history && !t._lsHistory && (t._lsHistory = !0, t.history.on("change", () => this.refreshBar())), fc(this, e);
	}
	recentFiles() {
		return Sl.list();
	}
	renderLeft() {
		this.dock.render(), this.dock.isShown("palette") && this.palette.render(), this.paletteWindow?.render();
	}
	get paletteInWindow() {
		return this.dock.placeOf("palette") === "window";
	}
	#o(e) {
		let t = this.paletteWindow = new ya(this, { redock: () => this.dock.redock(e.key) });
		t.win.on("destroy", () => {
			this.paletteWindow === t && (this.paletteWindow = null, this.refreshBar());
		});
		let n = t.at;
		return this.openWindow(t.win, `logicstudio-palette:${this.#t}`, n ? { at: n } : {}), t.win;
	}
	togglePalette() {
		this.dock.toggle("palette");
	}
	#s() {
		this.dock.isDetached("palette") && U.get().autoOpen && this.dock.reveal("palette", { unhide: !0 });
	}
	reveal(e, t) {
		e === "right" ? this.dock.reveal("inspector", {
			front: !0,
			...t
		}) : this.dock.reveal(e, t);
	}
	showPalette() {
		this.dock.open("palette");
	}
	colorize(e) {
		nt(e, U.get().typeColors);
	}
	get linkDisplay() {
		let e = U.get();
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
		U.set(e), this.applyLinkPrefs(), this.refreshBar();
	}
	applyLinkPrefs() {
		let { display: e, typeColors: t } = this.linkDisplay;
		nt(this.root, t);
		for (let e of this.dock.windowRoots()) nt(e, t);
		this.paletteWindow && !this.paletteWindow.closed && this.paletteWindow.applyPrefs();
		for (let n of this.tabs) {
			let r = n.kind === "schema" || n.kind === "map" ? n.view?.canvas : null;
			r && (r.setDisplay(e), r.setTypeColors(t));
		}
		this.runner.live?.values(e.portValues || e.linkValues);
	}
	applyPrefs() {
		this.paletteWindow && !this.paletteWindow.closed && this.paletteWindow.applyPrefs();
		for (let e of this.tabs) e.bar && dc(this, e);
		this.applyLinkPrefs(), this.refreshBar();
	}
	async saveAll() {
		if (this.ws) {
			try {
				let { stopped: e } = await N.run("project.save", { name: this.ws.name }, { studio: this });
				if (e) throw Error(D("plugins.stopped", {
					plugin: e.plugin,
					reason: e.reason
				}));
				await this.ws.saveAll(), N.after("project.save", { name: this.ws.name }, { studio: this });
			} catch (e) {
				await v(this.win, {
					icon: "error",
					title: D("save.failed"),
					text: e.message
				});
			}
			this.renderTabs(), this.refreshBar();
		}
	}
	async canClose() {
		if (!this.ws?.dirty) return !0;
		let e = await v(this.win, {
			icon: "warning",
			title: D("close.project", { name: this.ws.name }),
			text: D("close.unsavedText"),
			buttons: [
				"cancel",
				{
					value: "discard",
					label: D("close.discard"),
					danger: !0
				},
				{
					value: "save",
					label: D("close.saveAll"),
					primary: !0
				}
			]
		});
		return !e || e === "cancel" ? !1 : (e === "save" && await this.saveAll(), !0);
	}
	#c() {
		this.win.el.addEventListener("keydown", (e) => {
			let t = e.ctrlKey || e.metaKey;
			if (((e.key === "F5" || e.key === "F1") && !t && !e.altKey || e.key === "F5" && e.ctrlKey) && e.preventDefault(), /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? "")) return;
			let n = this.currentDoc;
			t && !e.shiftKey && e.key.toLowerCase() === "z" ? (e.preventDefault(), n?.history.undo()) : t && (e.key.toLowerCase() === "y" || e.shiftKey && e.key.toLowerCase() === "z") && (e.preventDefault(), n?.history.redo());
		}, { signal: this.#e.signal });
	}
};
function bl(e) {
	for (let t = e; t; t = d.get(t)?.parent) {
		let e = d.children(t).find((e) => e.type === "file" && e.name.toLowerCase().endsWith(".lsproj"));
		if (e) return e.id;
		if (t === d.root) break;
	}
	return null;
}
function xl(e, t) {
	return d.children(e).find((e) => e.type === "folder" && e.name.toLowerCase() === t.toLowerCase())?.id ?? d.create(e, {
		type: "folder",
		name: t
	}).id;
}
var Sl = {
	list: () => (C.get("logicstudio.recent", []) ?? []).filter((e) => typeof e == "string" && d.exists(e)),
	add(e) {
		C.set("logicstudio.recent", [e, ...this.list().filter((t) => t !== e)].slice(0, 10));
	}
};
export { fl as default, dl as panel, Sl as recent };
