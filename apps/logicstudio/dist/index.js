import * as e from "/host/sdk.js";
import { Emitter as t, LOGIC_EXTENSIONS as n, LOGIC_FORMATS as r, LOGIC_TYPE_COLORS as i, LogicCanvas as a, LogicConsoleView as o, LogicConsoles as s, LogicProject as c, LogicSchema as l, LogicUI as u, LogicWindow as d, Ribbon as f, SETTING_PORT as p, SettingsWindow as m, Window as h, actionButton as g, appIcon as ee, checkbox as _, fs as v, h as y, icon as b, kernel as te, linkKey as ne, logic as x, markdown as re, messageBox as S, openMenu as C, portsOf as w, radios as ie, resizeHandle as ae, selectField as T, setLogicTypeColors as E, settingPortLabel as oe, shortcuts as se, storage as D, textField as O, typesMatch as ce } from "/host/sdk.js";
import * as k from "/host/system.js";
import { launch as le, openFile as ue, pickFile as de } from "/host/system.js";
// src/shared/TabBar.js
var fe = class extends t {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = [];
	#i = null;
	#a = null;
	#o;
	#s;
	constructor({ t: e, signal: t, label: n = "", newLabel: r = null, newButton: i = !0, reorder: a = !0, dragStart: o = null, className: s = "" } = {}) {
		super(), this.#e = e, this.#o = a, this.#s = o, this.list = y("div", {
			class: "sh-tabs",
			role: "tablist",
			"aria-label": n || null
		}), this.start = y("div", { class: "sh-tabbar-slot" }), this.end = y("div", { class: "sh-tabbar-slot end" });
		let c = r ?? e("shared.tabs.new");
		this.newButton = i ? y("button", {
			class: "sh-tabbar-btn sh-tab-new",
			type: "button",
			title: c,
			"aria-label": c,
			onclick: () => this.emit("new")
		}, b("plus")) : null, this.el = y("div", { class: ["sh-tabbar", s].filter(Boolean).join(" ") }, this.start, this.list, this.newButton, this.end), this.start.hidden = this.end.hidden = !0, this.list.addEventListener("pointerdown", (e) => this.#f(e), { signal: t }), this.list.addEventListener("auxclick", (e) => {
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
		let t = y("button", {
			class: "sh-tab-close",
			type: "button",
			tabindex: "-1"
		}, b("x"));
		return t.addEventListener("click", (t) => {
			t.stopPropagation(), this.emit("close", e);
		}), t.addEventListener("pointerdown", (e) => e.stopPropagation()), y("div", {
			class: "sh-tab",
			role: "tab",
			dataset: { key: e }
		}, y("span", {
			class: "sh-tab-icon",
			hidden: !0
		}), y("span", { class: "sh-tab-name" }), y("span", {
			class: "sh-tab-detail",
			hidden: !0
		}), y("span", {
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
		t.icon !== n?.icon && (i.replaceChildren(...t.icon == null ? [] : [typeof t.icon == "string" ? b(t.icon) : t.icon]), i.hidden = t.icon == null), a.textContent !== t.label && (a.textContent = t.label), o.textContent = t.detail ?? "", o.hidden = !t.detail, s.hidden = !t.activity, s.title = typeof t.activity == "string" ? t.activity : "";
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
};
// src/shared/i18n.js
function pe(t, n) {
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
// src/logicstudio/i18n.js
var A = pe("logicstudio", {
	en: /* @__PURE__ */ JSON.parse("{\"strings\":{\"@name\":\"Logic Studio IDE\",\"@description\":\"Logic blocks linked together, as in OpenBack: schemas, projects with windows made of UI components, consoles. The engine runs them in lilOS, also with lilOS closed.\",\"app.name\":\"Logic Studio IDE\",\"tabs.label\":\"Open editors\",\"tabs.home\":\"Home\",\"tabs.map\":\"{name} · Map\",\"left.project\":\"Project\",\"left.blocks\":\"Blocks\",\"left.components\":\"Components\",\"left.resize\":\"Resize the panel\",\"side.collapse\":\"Hide the panel\",\"side.expand\":\"Show the panel\",\"block.obsolete\":\"Obsolete block: it still works, but it is no longer in the list of blocks.\",\"common.save\":\"Save\",\"common.create\":\"Create\",\"common.ok\":\"OK\",\"tb.undo\":\"Undo\",\"tb.redo\":\"Redo\",\"tb.test\":\"Test\",\"tb.stop\":\"Stop\",\"tb.activate\":\"Activate\",\"tb.activateHint\":\"Run the saved project as an active program: it goes on with lilOS closed\",\"tb.map\":\"Map\",\"tb.home\":\"Home\",\"empty.text\":\"No open tabs.\",\"tb.options\":\"Project options\",\"tb.fit\":\"Fit\",\"tb.zoomIn\":\"Zoom in\",\"tb.zoomOut\":\"Zoom out\",\"tb.zoomReset\":\"Actual size\",\"tb.align\":\"Align\",\"tb.alignHint\":\"Line up the selected blocks, horizontally or vertically (select at least 2)\",\"align.left\":\"Left edges\",\"align.center\":\"Centres (horizontally)\",\"align.right\":\"Right edges\",\"align.spreadX\":\"Spread horizontally\",\"align.top\":\"Top edges\",\"align.middle\":\"Middles (vertically)\",\"align.bottom\":\"Bottom edges\",\"align.spreadY\":\"Spread vertically\",\"status.engine\":\"Logic Studio Engine · {n} packages\",\"status.noEngine\":\"The engine does not answer\",\"status.project\":\"Project {name}\",\"status.single\":\"A schema alone\",\"status.schema\":\"Blocks {blocks} / {maxBlocks} · links {links} / {maxLinks} · {zoom}%\",\"status.map\":\"{schemas} schemas · {windows} windows · {links} links between schemas\",\"open.uiAlone\":\"This window is not in a project\",\"open.uiAloneText\":\"A window (.lsui) opens with its project: no .lsproj was found in its folder or above.\",\"open.failed\":\"It could not be opened\",\"open.pick\":\"Open a project or a schema\",\"new.title\":\"New project\",\"new.text\":\"The project is a folder in «{folder}», with the folders schemi, ui and risorse.\",\"new.folder\":\"Logic Studio\",\"new.name\":\"Name\",\"new.default\":\"My project\",\"new.create\":\"Create\",\"close.unsaved\":\"«{name}» has changes not saved\",\"close.unsavedText\":\"If you do not save them, they are lost.\",\"close.discard\":\"Do not save\",\"close.project\":\"The project «{name}» has changes not saved\",\"close.saveAll\":\"Save all\",\"save.failed\":\"Saving failed\",\"ws.gone\":\"The file is not there any more\",\"ws.notLogic\":\"It is not a project (.lsproj) or a schema (.lsch) of Logic Studio\",\"ws.noName\":\"The project needs a name\",\"ws.missingFile\":\"The file {path} is missing\",\"ws.nameTaken\":\"The project already has an element called «{name}»\",\"ws.newFolder\":\"New folder\",\"explorer.none\":\"Open or create a project from Home.\",\"group.schemas\":\"Schemas\",\"group.windows\":\"Windows\",\"group.resources\":\"Resources\",\"explorer.new.schemas\":\"New schema\",\"explorer.new.windows\":\"New window\",\"explorer.new.resources\":\"Add a resource\",\"explorer.newFolder\":\"New folder\",\"explorer.open\":\"Open\",\"explorer.rename\":\"Rename\",\"explorer.remove\":\"Remove\",\"explorer.makeMain\":\"Make it the main window\",\"explorer.main\":\"Main window: opens from the apps menu\",\"explorer.unsaved\":\"Not saved\",\"explorer.name\":\"Name\",\"explorer.badName\":\"A name without / \\\\ : * ? \\\" < > |\",\"explorer.failed\":\"It could not be done\",\"explorer.removeItem\":\"Remove «{name}»?\",\"explorer.removeItemText\":\"It goes to the trash. Its links in the project are removed.\",\"explorer.removeFolder\":\"Remove the folder «{name}»?\",\"explorer.removeFolderText\":\"It goes to the trash with everything inside.\",\"entry.none\":\"Opens only from other windows of the app\",\"entry.file\":\"Opens a type of file\",\"entry.action\":\"Item in the menu of files\",\"entry.call\":\"Called by other apps\",\"entry.login\":\"When the user signs in\",\"entry.main\":\"Apps menu (main window)\",\"entry.extPlaceholder\":\"Extensions: csv, txt\",\"entry.label\":\"Label\",\"cat.blocks.value\":\"Values\",\"cat.blocks.constMath\":\"Math constants\",\"cat.blocks.constPhysics\":\"Physical constants\",\"cat.blocks.constAstro\":\"Astronomical constants\",\"cat.blocks.logic\":\"Logic\",\"cat.blocks.math\":\"Math\",\"cat.blocks.text\":\"Text\",\"cat.blocks.object\":\"Objects\",\"cat.blocks.list\":\"Lists\",\"cat.blocks.matrix\":\"Matrices\",\"cat.blocks.units\":\"Unit conversions\",\"cat.blocks.signal\":\"Signals\",\"cat.blocks.geometry\":\"Geometry\",\"cat.blocks.trig\":\"Trigonometry\",\"cat.blocks.functions\":\"Functions\",\"cat.blocks.integrals\":\"Integrals\",\"cat.blocks.analysis\":\"Numerical analysis\",\"cat.blocks.hardware\":\"Hardware\",\"cat.blocks.time\":\"Time\",\"cat.blocks.console\":\"Console\",\"cat.blocks.schema\":\"Schema ports\",\"cat.blocks.ui\":\"UI components\",\"cat.blocks.lilos\":\"lilOS\",\"cat.blocks.net\":\"Network\",\"cat.blocks.db\":\"Databases\",\"cat.blocks.exception\":\"Exceptions\",\"cat.blocks.other\":\"Other\",\"cat.components.text\":\"Text\",\"cat.components.values\":\"Text and values\",\"cat.components.commands\":\"Commands\",\"cat.components.containers\":\"Containers\",\"cat.components.charts\":\"Charts\",\"cat.components.other\":\"Other\",\"cat.blocks.draw\":\"Drawing\",\"cat.components.draw\":\"Drawing\",\"menu.editText\":\"Write the text\",\"inspector.drawingHint\":\"A drawing on the schema: it has no ports and the program does not run it. Drag its corner to resize it; double click on it to write its text.\",\"field.themeColor\":\"theme colour\",\"field.pickColor\":\"Choose a colour\",\"palette.search\":\"Search…\",\"palette.empty\":\"No package installed\",\"palette.noMatch\":\"Nothing found\",\"palette.noEngine\":\"The engine of Logic Studio does not answer\",\"palette.collapse\":\"Collapse\",\"palette.expand\":\"Expand\",\"palette.collapseAll\":\"Collapse all\",\"palette.expandAll\":\"Expand all\",\"palette.collapseSubs\":\"Collapse the groups of this category\",\"palette.expandSubs\":\"Expand the groups of this category\",\"palette.otherSub\":\"Others\",\"port.error\":\"Exception\",\"block.missing\":\"The package is missing\",\"block.missingText\":\"This block ({type}) comes from a package that is not installed. Install it from the AppStore, or remove the block.\",\"limit.blocks\":\"At most {n} blocks per schema\",\"menu.duplicate\":\"Duplicate\",\"menu.mirror\":\"Mirror\",\"menu.label\":\"Label…\",\"menu.labelText\":\"A name for this block, shown on it instead of its kind.\",\"menu.openWindow\":\"Open its window\",\"menu.removeBlock\":\"Remove the block\",\"menu.removeBlocks\":{\"one\":\"Remove the block\",\"other\":\"Remove {n} blocks\"},\"menu.removeLink\":\"Remove the link\",\"menu.addHere\":\"Add a block here\",\"menu.selectAll\":\"Select all\",\"inspector.title\":\"Properties\",\"inspector.nothing\":\"Nothing selected\",\"inspector.many\":{\"one\":\"1 block selected\",\"other\":\"{n} blocks selected\"},\"inspector.links\":{\"one\":\"1 link selected\",\"other\":\"{n} links selected\"},\"inspector.schema\":\"Schema\",\"inspector.name\":\"Name\",\"inspector.blocks\":\"Blocks\",\"inspector.schemaPorts\":\"Schema ports\",\"inspector.noSchemaPorts\":\"No ports: add a Parameter (schema input) or Return (schema output) block to link this schema to the others of the project.\",\"inspector.schemaHint\":\"Schemas of a project are linked only through their schema ports, in the map.\",\"inspector.label\":\"Label\",\"inspector.settings\":\"Settings\",\"inspector.ports\":\"Ports\",\"inspector.block\":\"Block\",\"inspector.inputs\":\"Inputs\",\"inspector.outputs\":\"Outputs\",\"inspector.addInput\":\"Add input\",\"inspector.addOutput\":\"Add output\",\"inspector.addedCount\":\"Added: {n} of {max}\",\"inspector.basePort\":\"Base port: it cannot be removed\",\"inspector.ofComponent\":\"of the component\",\"inspector.up\":\"Move up\",\"inspector.down\":\"Move down\",\"inspector.removePort\":\"Remove\",\"inspector.hidePort\":\"Hide on the drawing\",\"inspector.showPort\":\"Show on the drawing\",\"inspector.linkedPort\":\"Linked: it cannot be hidden\",\"inspector.starts\":\"starts it\",\"inspector.startValue\":\"at start\",\"inspector.removeQ\":\"Remove the port «{name}»?\",\"inspector.removeLinks\":{\"one\":\"It has 1 link, which is removed too. Ctrl+Z puts them back.\",\"other\":\"It has {n} links, which are removed too. Ctrl+Z puts them back.\"},\"inspector.componentRemoveLinks\":{\"one\":\"It has 1 link in the schemas, which is removed too.\",\"other\":\"It has {n} links in the schemas, which are removed too.\"},\"inspector.componentPortsHint\":\"The added ports belong to the component in its window: every object of it in the schemas has them.\",\"inspector.aloneHint\":\"In a project, this port can be linked to other schemas in the map.\",\"inspector.projectLinks\":\"Links in the project\",\"inspector.noProjectLinks\":\"Not linked yet: link it in the map.\",\"inspector.unlink\":\"Unlink\",\"inspector.linkSetting\":\"Link: it becomes an input of the block\",\"inspector.unlinkSetting\":\"Unlink: a fixed setting again\",\"inspector.notLinkable\":\"This setting cannot be linked (a password, code, a console, a setting read only at the start, or the block does not allow it)\",\"inspector.settingLinked\":\"The value written here is the one at the start: while the program runs, the input «{name}» changes it\",\"inspector.settingInput\":\"The block's input «{name}» sets it while the program runs\",\"inspector.unlinkSettingQ\":\"Unlink «{name}»?\",\"inspector.unlinkShort\":\"Unlink\",\"inspector.secretSaved\":\"Saved, encrypted: type to change it\",\"inspector.secretEmpty\":\"Not set\",\"inspector.secretClear\":\"Clear\",\"inspector.secretFailed\":\"The password was not saved: {message}\",\"inspector.inMap\":\"In the map\",\"inspector.component\":\"UI component\",\"inspector.componentAlone\":\"A schema alone has no windows.\",\"inspector.window\":\"Window\",\"inspector.componentName\":\"Component\",\"type.number\":\"number\",\"opt.type.number\":\"number\",\"type.bool\":\"yes/no\",\"opt.type.bool\":\"yes/no\",\"type.text\":\"text\",\"opt.type.text\":\"text\",\"type.object\":\"object\",\"opt.type.object\":\"object\",\"type.list\":\"list\",\"opt.type.list\":\"list\",\"type.matrix\":\"matrix\",\"opt.type.matrix\":\"matrix\",\"type.any\":\"any\",\"opt.type.any\":\"any\",\"type.pulse\":\"pulse\",\"opt.type.pulse\":\"pulse\",\"opt.op.eq\":\"a = b\",\"opt.op.ne\":\"a ≠ b\",\"opt.op.gt\":\"a > b\",\"opt.op.ge\":\"a ≥ b\",\"opt.op.lt\":\"a < b\",\"opt.op.le\":\"a ≤ b\",\"opt.op.min\":\"minimum\",\"opt.op.max\":\"maximum\",\"opt.op.avg\":\"average\",\"opt.op.abs\":\"absolute value\",\"opt.op.round\":\"round\",\"opt.op.floor\":\"round down\",\"opt.op.ceil\":\"round up\",\"opt.op.sqrt\":\"square root\",\"opt.op.neg\":\"change sign\",\"opt.op.sin\":\"sine\",\"opt.op.cos\":\"cosine\",\"opt.op.log\":\"natural log\",\"opt.op.exp\":\"exponential\",\"opt.op.upper\":\"UPPER CASE\",\"opt.op.lower\":\"lower case\",\"opt.op.trim\":\"trim spaces\",\"opt.op.length\":\"length\",\"opt.op.contains\":\"contains\",\"opt.op.replace\":\"replace\",\"opt.op.sum\":\"sum\",\"opt.level.normal\":\"normal\",\"opt.level.info\":\"information\",\"opt.level.warning\":\"warning\",\"opt.level.error\":\"error\",\"opt.format.text\":\"text\",\"opt.format.json\":\"readable JSON\",\"opt.kind.number\":\"number\",\"opt.kind.text\":\"text\",\"opt.kind.bool\":\"yes/no\",\"opt.kind.json\":\"JSON\",\"opt.kind.key\":\"a key\",\"opt.to.number\":\"number\",\"opt.to.text\":\"text\",\"opt.to.bool\":\"yes/no\",\"opt.to.json\":\"JSON text\",\"opt.to.parse\":\"from JSON text\",\"opt.order.asc\":\"ascending\",\"opt.order.desc\":\"descending\",\"opt.where.append\":\"at the end\",\"opt.where.prepend\":\"at the start\",\"kind.text\":\"text\",\"kind.number\":\"number\",\"kind.bool\":\"yes/no\",\"kind.key\":\"a key\",\"kind.test\":\"Test\",\"kind.active\":\"Active\",\"state.starting\":\"Starting\",\"state.running\":\"Running\",\"state.stopped\":\"Stopped\",\"state.failed\":\"Stopped by an error\",\"state.waiting\":\"Waiting for a package\",\"console.main\":\"Main\",\"console.mainHint\":\"The main console: it is always there and gets the exceptions no block handles\",\"console.asking\":\"Waiting for an answer\",\"console.detach\":\"Detach\",\"console.expand\":\"Show the panel\",\"console.collapse\":\"Hide the panel\",\"console.add\":\"New console\",\"console.idle\":\"Test the project to see its consoles here.\",\"console.hint\":\"Enter sends · Esc cancels\",\"console.windowTitle\":\"Console {name}\",\"problems.title\":\"Problems\",\"problems.none\":\"No problems\",\"problems.missingBlock\":\"The block {block} ({type}) comes from a package that is not installed\",\"problems.noWindow\":\"The block {block} stands for a component of the window «{window}», which is not there\",\"problems.noComponent\":\"The block {block} stands for the component «{component}», which is not there\",\"problems.noPortName\":\"A schema port has no name\",\"problems.noMain\":\"The project has windows but no main window\",\"run.testing\":\"Testing {time}\",\"run.saveFirst\":\"Save before activating?\",\"run.saveFirstText\":\"An active program runs the saved project.\",\"run.alreadyActive\":\"«{name}» is already active\",\"run.alreadyActiveText\":\"The active program stops and starts again with the project as it is now.\",\"run.replace\":\"Replace\",\"run.activated\":\"«{name}» is active\",\"run.activatedText\":\"It runs in lilOS also with this window and lilOS closed, until you stop it from Home.\",\"cat.blocks.program\":\"Program\",\"tb.args\":\"Arguments\",\"tb.argsHint\":\"The command line of the tests (read by the blocks Arguments and Option)\",\"args.title\":\"Arguments of the tests\",\"args.text\":\"As if the program were run with lilos logic run FILE followed by these. Spaces separate them; put one with spaces between quotes.\",\"args.label\":\"Arguments\",\"args.placeholder\":\"e.g. report.csv --verbose --port=8080 -o \\\"My file.txt\\\"\",\"args.save\":\"Keep\",\"run.closed\":\"Closed by the program with the value {value}\",\"home.intro\":\"Logic blocks linked together: data go along the links and each block does something with them. A project groups schemas and windows; the engine runs it in lilOS.\",\"home.new\":\"New project\",\"home.open\":\"Open…\",\"home.recent\":\"Recent\",\"home.noRecent\":\"No project opened yet\",\"home.programs\":\"My programs\",\"home.noPrograms\":\"Nothing running: test a project, or activate it\",\"home.noEngine\":\"The engine of Logic Studio (module logicstudio-engine) is not installed or does not answer.\",\"home.appstore\":\"Open the AppStore\",\"home.colName\":\"Program\",\"home.colKind\":\"Kind\",\"home.colState\":\"State\",\"home.colSince\":\"Since\",\"home.openProject\":\"Open the project\",\"home.stop\":\"Stop\",\"home.forget\":\"Remove\",\"home.stopQ\":\"Stop «{name}»?\",\"home.stopText\":\"It does not start again with lilOS until you activate it again.\",\"home.usage\":\"What I use\",\"usage.active\":\"Active programs\",\"usage.tests\":\"Tests\",\"usage.net\":\"Network requests this minute\",\"usage.log\":\"Log\",\"usage.cpuMem\":\"At most {cpu}% of the CPU and {mem} MB of memory for all my programs.\",\"map.objectsIn\":\"{n} components · objects in {list}\",\"map.noObjects\":\"{n} components · no object in the schemas\",\"map.project\":\"Project\",\"map.main\":\"Main window\",\"map.links\":\"Links between schemas\",\"map.noLinks\":\"No links yet\",\"map.hint\":\"Drag from an output of a schema to an input of another to link them. Windows are reached through the objects of their components in the schemas.\",\"options.title\":\"Project options\",\"options.general\":\"General\",\"options.windows\":\"Windows\",\"options.consoles\":\"Consoles\",\"options.app\":\"The app and its windows\",\"options.name\":\"Name\",\"options.version\":\"Version\",\"options.versionHint\":\"Three numbers: 1.0.0\",\"options.description\":\"Description\",\"options.windowsHint\":\"lilOS opens the windows of the project. The main window is required: it opens from the apps menu.\",\"options.noWindows\":\"The project has no windows yet.\",\"options.main\":\"Main window\",\"options.mainHint\":\"It can be changed, never removed.\",\"options.window\":\"Window\",\"options.opensFrom\":\"Opens from\",\"options.unlinkedHint\":\"A window with no entry point opens only from another window of the app (a button with «Open a window»).\",\"options.consoleList\":\"Consoles of the project\",\"options.consoleName\":\"Name\",\"options.color\":\"Color\",\"options.keep\":\"Lines kept\",\"options.mainConsole\":\"fixed: renamed, never removed\",\"options.remove\":\"Remove\",\"options.removeHint\":\"Removing a console, its blocks write to the main one.\",\"options.newConsole\":\"Console {n}\",\"options.removeConsoleQ\":\"Remove the console «{name}»?\",\"options.outside\":\"Outside the IDE\",\"outside.all\":\"Show them all\",\"outside.all.hint\":\"each console opens in a window when the project starts\",\"outside.onInput\":\"Only when they ask for something\",\"outside.onInput.hint\":\"a console opens when an Input (readline) block waits\",\"outside.hidden\":\"Do not show them\",\"outside.hidden.hint\":\"nothing on screen: lines go to the log as «Copy to the log» says, questions get their default value\",\"outside.main\":\"All in the main console\",\"outside.main.hint\":\"one window, each line with the name of its console\",\"options.details\":\"Details\",\"options.closeAfter\":\"Close the console after the answer\",\"options.notify\":\"A notification when a console asks for something and the project has no windows open\",\"options.copyToLog\":\"Copy to the log of the project\",\"log.none\":\"nothing\",\"log.warnings\":\"warnings and errors\",\"log.all\":\"every line\",\"options.mainOpens\":\"With «All in the main console», the main one opens\",\"mainOpens.start\":\"when the project starts\",\"mainOpens.onInput\":\"when it asks for something\",\"options.consoleQuota\":\"Lines kept in memory count in your memory quota; lines copied to the log count in your log quota.\",\"options.appHint\":\"What the windows of the project share while it runs: also in the app made from it.\",\"options.keepValues\":\"A window opened again shows the last values at once\",\"options.keepValuesHint\":\"The engine keeps the last value sent to each component.\",\"options.syncCopies\":\"Copies of the same window stay in step\",\"options.syncCopiesHint\":\"The same window open on two devices shows the same values; a change on one shows on the other.\",\"options.commandsHint\":\"Buttons, switches and sliders send something only when someone uses them in an open window: nothing is pressed again when a window opens.\",\"status.window\":\"{n} components / {max} · {w} × {h}\",\"window.design\":\"Design\",\"window.preview\":\"Preview\",\"window.previewOf\":\"Preview\",\"window.window\":\"Window\",\"window.title\":\"Title\",\"window.width\":\"Width (px)\",\"window.height\":\"Height (px)\",\"window.resizable\":\"The user can resize it\",\"window.resize\":\"Drag to resize the window\",\"window.resizeHint\":\"Or drag the right edge, the bottom edge or the corner of the window. The size is that of its content, without the title bar.\",\"window.opening\":\"When it opens\",\"window.state\":\"State\",\"window.state.normal\":\"Normal\",\"window.state.maximized\":\"Maximized\",\"window.modal\":\"Dialog\",\"window.modalHint\":\"While it is open, the other windows of the app opened before it cannot be used: a click on them brings this one forward.\",\"window.onTop\":\"Always on top\",\"window.flag.modal\":\"Dialog\",\"window.flag.onTop\":\"On top\",\"window.opens\":\"Opens from\",\"window.hint\":\"Add components from the palette on the left: a click puts it into the container selected, dragging puts it where the blue line shows.\",\"window.missing\":\"This component ({type}) comes from a package that is not installed.\",\"window.portsHint\":\"← what a schema sets, → what the user does. The schemas reach the component through its object.\",\"window.object\":\"Objects in the schemas\",\"window.openObject\":\"Open it in the schema\",\"window.noObject\":\"No schema has its object yet: without it the component shows and does nothing.\",\"window.inSchema\":\"In the schema\",\"window.makeObject\":\"Make its object\",\"window.inOtherSchema\":\"Also in the schema\",\"window.makeObjectToo\":\"Put it in this schema too\",\"window.askTitle\":\"Where does the logic block of «{name}» go?\",\"window.askText\":\"Every UI component has its object in a schema: the other blocks of that schema link to it. You can also make it later in Properties.\",\"window.newSchema\":\"New schema…\",\"window.later\":\"Later\",\"window.remove\":\"Remove the component\",\"window.removeQ\":\"Remove the component?\",\"window.removeLinked\":\"Its objects in the schemas go too, and they are linked to other blocks: {list}. Those links will be removed.\",\"window.linkedOne\":\"«{schema}» (1 link)\",\"window.linkedMany\":\"«{schema}» ({n} links)\",\"limit.components\":\"At most {n} components per window\",\"action.none\":\"Nothing\",\"action.open\":\"Open a window\",\"action.close\":\"Close this window\",\"action.hint\":\"It also sends «pressed» to its object in the schema.\",\"opt.size.small\":\"small\",\"opt.size.normal\":\"normal\",\"opt.size.title\":\"title\",\"opt.align.start\":\"start\",\"opt.align.center\":\"center\",\"opt.align.end\":\"end\",\"opt.align.stretch\":\"stretch\",\"opt.variant.primary\":\"primary\",\"opt.variant.normal\":\"normal\",\"opt.variant.danger\":\"danger\",\"opt.color.green\":\"green\",\"opt.color.red\":\"red\",\"opt.color.yellow\":\"yellow\",\"opt.color.blue\":\"blue\",\"opt.fit.contain\":\"whole image\",\"opt.fit.cover\":\"fill the space\",\"opt.kind.date\":\"date\",\"opt.kind.time\":\"time\",\"opt.kind.datetime-local\":\"date and time\",\"opt.kind.file\":\"a file\",\"opt.kind.folder\":\"a folder\",\"opt.kind.line\":\"line\",\"opt.kind.space\":\"space\",\"home.openWindow\":\"Open its window\",\"tb.createApp\":\"Make app…\",\"tb.createAppHint\":\"Make a lilOS app from the project, and run it\",\"app.title\":\"Make an app from «{name}»\",\"app.text\":\"The app has the windows of the project and uses the engine of this lilOS. For now it is not installed: it runs from its folder, only for you, while its windows are open.\",\"app.where\":\"The package goes into {folder}<id>: open its .lsapp file to run it again.\",\"app.folder\":\"Apps made\",\"app.id\":\"Id\",\"app.badId\":\"Lower-case letters, digits and -, starting with a letter\",\"app.version\":\"Version\",\"app.description\":\"Description\",\"app.icon\":\"Icon\",\"app.color\":\"Color\",\"app.color.green\":\"green\",\"app.color.blue\":\"blue\",\"app.color.violet\":\"violet\",\"app.color.teal\":\"teal\",\"app.color.orange\":\"orange\",\"app.color.red\":\"red\",\"app.create\":\"Make\",\"app.createRun\":\"Make and run\",\"app.needsLilos\":\"Running apps made from projects needs lilOS 1.37.0 or later\",\"app.done\":\"«{name}» is ready\",\"app.doneText\":\"The package is in {path}. Open its .lsapp file to run it.\",\"app.failed\":\"The app could not be made\",\"app.appName\":\"Name of the app\",\"kind.app\":\"App (not installed)\",\"kind.cli\":\"Command line\",\"tb.docs\":\"Documentation\",\"menu.docs\":\"Documentation\",\"menu.docsSchema\":\"Documentation of the schema editor\",\"menu.docsWindow\":\"Documentation of the window editor\",\"menu.openObject\":\"Show its object in the schema\",\"palette.add\":\"Add\",\"docs.title\":\"Logic Studio documentation\",\"docs.back\":\"Back (Alt+←)\",\"docs.forward\":\"Forward (Alt+→)\",\"docs.home\":\"Start page\",\"docs.search\":\"Search the documentation\",\"docs.contents\":\"Contents\",\"docs.loading\":\"Loading…\",\"docs.failed\":\"The page could not be read: {error}\",\"docs.missingTitle\":\"Page not found\",\"docs.missingType\":\"«{name}» ({type}) has no documentation page yet.\",\"docs.missing\":\"There is no page at «{address}».\",\"docs.packIndex\":\"Go to the package's page\",\"docs.ide\":\"Guide to the IDE\",\"docs.overview\":\"Overview\",\"docs.noResults\":\"Nothing found.\",\"group.run\":\"Run\",\"group.name\":\"Group\",\"group.blocks\":\"{n} blocks\",\"group.thread\":\"Thread\",\"group.collapse\":\"Collapse\",\"group.expand\":\"Expand\",\"group.runOff\":\"Nothing is linked to Run: the blocks of the group do not start\",\"group.runOn\":\"Run is linked ({n}): at every pulse the group starts again, from its blocks that go by themselves (such as Value)\",\"group.runInside\":\"Inside the group, Run sends its pulse to {n} ports\",\"group.make\":\"Group\",\"group.addTo\":\"Add to group\",\"group.takeOut\":\"Take out of the group\",\"group.rename\":\"Rename group\",\"group.threadToggle\":\"Run in a thread of its own\",\"group.ungroup\":\"Ungroup\",\"group.remove\":\"Remove the group and its blocks\",\"group.manySel\":\"{blocks} blocks and {groups} groups selected\",\"group.collapsedField\":\"Collapsed into one block\",\"group.threadField\":\"Run in a thread of its own\",\"group.threadHint\":\"The blocks of the group run apart from the rest of the program: a slow block does not slow down the others. Each thread has half of your memory quota.\",\"group.threadNo\":\"Schema inputs and outputs and UI objects cannot be in a group with a thread of its own: the engine refuses the schema.\",\"group.exposed\":\"Exposed ports\",\"group.noExposed\":\"No port exposed: nothing outside the group reaches its blocks.\",\"group.exposeHint\":\"To expose a port, link it from outside the group, or use the button beside its eye in the properties of the block.\",\"group.expose\":\"Expose outside the group\",\"group.unexpose\":\"Do not expose\",\"group.unexposeQ\":\"Stop exposing «{name}»?\",\"group.inGroup\":\"In the group «{name}»\",\"group.show\":\"Show the group\",\"settings.loading\":\"Reading…\",\"settings.noEngine\":\"The engine of Logic Studio (module logicstudio-engine) is not installed or does not answer.\",\"settings.mine.label\":\"My use\",\"settings.mine.usage\":\"What my programs use\",\"settings.mine.programs\":\"My programs\",\"settings.admin.title\":\"Administration\",\"settings.admin.where\":\"Limits, quotas, everybody's programs and hardware\",\"settings.admin.whereHint\":\"What administrators decide for every user of Logic Studio is in Control Panel → Logic Studio.\",\"settings.admin.open\":\"Open Control Panel\",\"settings.active\":\"Active programs\",\"settings.activeHint\":\"They run also with lilOS closed.\",\"settings.tests\":\"Tests running\",\"settings.testsHint\":\"A test stops by itself after {min} minutes.\",\"settings.net\":\"Network requests this minute\",\"settings.log\":\"Log\",\"settings.cpuMem\":\"CPU and memory\",\"settings.cpuMemValue\":\"at most {cpu}% · {mem} MB\",\"settings.noPrograms\":\"No programs\",\"settings.program\":\"Program\",\"settings.kind\":\"Kind\",\"settings.state\":\"State\",\"settings.since\":\"Since\",\"settings.kind.test\":\"Test\",\"settings.kind.active\":\"Active\",\"settings.state.starting\":\"Starting\",\"settings.state.running\":\"Running\",\"settings.state.stopped\":\"Stopped\",\"settings.state.failed\":\"Stopped by an error\",\"settings.state.waiting\":\"Waiting for a package\",\"settings.stop\":\"Stop\",\"settings.stopConfirm\":\"Stop it\",\"settings.forget\":\"Remove\",\"settings.packages.label\":\"Packages\",\"settings.packages.title\":\"Packages of blocks and components\",\"settings.packages.counts\":\"{blocks} blocks · {components} components\",\"settings.packages.more\":\"More packages\",\"settings.packages.moreHint\":\"New blocks and components come with kernel modules: install them from the AppStore.\",\"settings.kind.app\":\"App (not installed)\",\"settings.kind.cli\":\"Command line\",\"settings.title\":\"Logic Studio settings\",\"settings.mine.description\":\"What your programs use of your quota, and your programs.\",\"settings.packages.description\":\"The packages of blocks and components installed in this lilOS.\",\"tb.settings\":\"Logic Studio settings\",\"home.settings\":\"Settings\",\"pw.foot\":\"Click: add · Drag into the editor · F1: help\",\"pw.searchIn\":\"Search in {group}…\",\"pw.searchAllBlocks\":\"Search all blocks…\",\"pw.searchAllComponents\":\"Search all components…\",\"pw.scopeGroup\":\"Searches only in {group}\",\"pw.scopeAll\":\"Searches everywhere\",\"pw.groups\":\"Groups\",\"pw.count\":\"{groups} groups · {items}\",\"pw.open\":\"Open ›\",\"pw.noMatch\":\"Nothing matches «{q}»\",\"pw.noMatchIn\":\"Nothing matches «{q}» in {group}\",\"pw.alsoElsewhere\":\"Also in other groups: {n}\",\"pw.searchEverywhere\":\"Search everywhere\",\"settings.palette.label\":\"Blocks and components\",\"settings.palette.description\":\"Where you pick the blocks of schemas and the components of windows, and how you see them.\",\"settings.palette.where\":\"Where they are\",\"settings.palette.show\":\"Show blocks and components\",\"settings.palette.panel\":\"In the left panel\",\"settings.palette.window\":\"In a window, as icons\",\"settings.palette.panelHint\":\"A list by category, beside the project.\",\"settings.palette.windowHint\":\"Groups and icons in a window of their own; the left panel keeps only the project. Ctrl+B opens and closes it.\",\"settings.palette.windowTitle\":\"The window\",\"settings.palette.iconSize\":\"Icon size\",\"settings.palette.size.s\":\"Small\",\"settings.palette.size.m\":\"Medium\",\"settings.palette.size.l\":\"Large\",\"settings.palette.names\":\"Name under the icon\",\"settings.palette.namesHint\":\"Many blocks share an icon: without the name they look alike\",\"settings.palette.onTop\":\"Always on top\",\"settings.palette.onTopHint\":\"The window does not go behind the editor\",\"settings.palette.autoOpen\":\"Open by itself\",\"settings.palette.autoOpenHint\":\"When you open a schema or a window of the project\",\"settings.panels.label\":\"Panels\",\"settings.panels.description\":\"When the Properties panel and the consoles open by themselves.\",\"settings.panels.title\":\"Panels that open by themselves\",\"settings.panels.auto\":\"Open the panels when needed\",\"settings.panels.autoHint\":\"Properties and the consoles start folded: Properties opens when you select a block, a link, a component or an element of the map; the consoles open when a line arrives. Questions and problems always open the consoles. Off, the panels stay as you leave them.\",\"settings.schemas.label\":\"Schemas\",\"settings.schemas.description\":\"How the schemas show values, links and the colours of the types.\",\"settings.schemas.values\":\"Values during a test\",\"settings.schemas.portValues\":\"Values on the ports\",\"settings.schemas.portValuesHint\":\"The last value that reached an input, next to its name.\",\"settings.schemas.linkValues\":\"Values on the links\",\"settings.schemas.linkValuesHint\":\"A label halfway along each link with the last value that passed. With values on the ports or on the links, the pointer over a link shows its value too.\",\"settings.schemas.hidden\":\"Values hidden\",\"settings.schemas.hiddenHint\":\"With both off, the values are not shown anywhere, not even with the pointer over a link: the engine does not even send them, so the test does less work.\",\"settings.schemas.links\":\"Links\",\"settings.schemas.arrows\":\"Direction of the links\",\"settings.schemas.arrowsHint\":\"Small arrows show which way the value goes: 20 px from the blocks in view, 50 px from the edge of the view on the side of a block out of view.\",\"settings.schemas.colors\":\"Colours of the types\",\"settings.schemas.type.number\":\"Number\",\"settings.schemas.type.bool\":\"Yes/No\",\"settings.schemas.type.text\":\"Text\",\"settings.schemas.type.object\":\"Object\",\"settings.schemas.type.list\":\"List\",\"settings.schemas.type.matrix\":\"Matrix\",\"settings.schemas.type.any\":\"Any\",\"settings.schemas.type.pulse\":\"Pulse\",\"settings.schemas.type.error\":\"Error\",\"settings.schemas.reset\":\"Default colours\",\"settings.schemas.resetHint\":\"The colours of all the types go back to the starting ones.\",\"settings.schemas.resetButton\":\"Reset the colours\",\"settings.palette.openNow\":\"The window of blocks\",\"settings.palette.openButton\":\"Open\",\"cmd.save\":\"Save all\",\"cmd.test\":\"Test or stop\",\"cmd.docs\":\"Documentation\",\"cmd.palette\":\"Blocks in a window\",\"bar.file\":\"File\",\"bar.home\":\"Home\",\"bar.undo\":\"Undo\",\"bar.run\":\"Run\",\"bar.view\":\"View\",\"bar.help\":\"Help\",\"bar.new\":\"New\",\"bar.open\":\"Open\",\"bar.save\":\"Save\",\"bar.tab\":\"Tab\",\"bar.newProject\":\"New project…\",\"bar.openProject\":\"Open project…\",\"bar.recent\":\"Open recent\",\"bar.saveAll\":\"Save all\",\"bar.closeTab\":\"Close tab\",\"bar.test\":\"Test\",\"bar.service\":\"Service\",\"bar.zoom\":\"Zoom\",\"bar.leftPanel\":\"Project and blocks\",\"bar.rightPanel\":\"Properties\",\"bar.consoles\":\"Consoles\",\"bar.blocksWindow\":\"Blocks in a window\",\"bar.componentsWindow\":\"Components in a window\",\"bar.panels\":\"Panels\",\"bar.links\":\"Links\",\"bar.portValues\":\"Values on the ports\",\"bar.portValuesHint\":\"During a test, the last value of each input next to its name\",\"bar.linkValues\":\"Values on the links\",\"bar.linkValuesHint\":\"During a test, the last value on each link. Both values off: hidden, the engine does not send them\",\"bar.linkArrows\":\"Direction\",\"bar.linkArrowsHint\":\"Small arrows with the direction of the links\",\"bar.goTo\":\"Go to\",\"bar.guide.schema\":\"Guide to schemas\",\"bar.guide.window\":\"Guide to windows\",\"bar.guide.map\":\"Guide to projects\",\"bar.guideIde\":\"Logic Studio guide\",\"bar.shortcuts\":\"Keyboard shortcuts\",\"bar.selection\":\"Selection\",\"bar.remove\":\"Delete\",\"bar.blocks\":\"Blocks\",\"bar.addBlock\":\"Add block\",\"bar.components\":\"Components\",\"bar.addComponent\":\"Add component\",\"bar.arrange\":\"Arrange\",\"bar.mode\":\"Mode\",\"bar.project\":\"Project\",\"bar.ctx.block\":\"Block\",\"bar.ctx.link\":\"Link\",\"bar.ctx.component\":\"Component\",\"bar.ctx.element\":\"Element\",\"bar.group\":\"Group\",\"bar.blockDocs\":\"Block documentation\",\"bar.removeBlocks\":\"Delete\",\"bar.groupCollapsed\":\"Collapsed\",\"bar.groupDocs\":\"Group documentation\",\"bar.linkDocs\":\"Link documentation\",\"bar.componentDocs\":\"Component documentation\"}}"),
	it: /* @__PURE__ */ JSON.parse("{\"strings\":{\"@name\":\"Logic Studio IDE\",\"@description\":\"Blocchi logici collegati tra loro, come in OpenBack: schemi, progetti con finestre fatte di componenti UI, console. Il motore li fa girare in lilOS, anche a lilOS chiuso.\",\"app.name\":\"Logic Studio IDE\",\"tabs.label\":\"Editor aperti\",\"tabs.home\":\"Home\",\"tabs.map\":\"{name} · Mappa\",\"left.project\":\"Progetto\",\"left.blocks\":\"Blocchi\",\"left.components\":\"Componenti\",\"left.resize\":\"Ridimensiona il pannello\",\"side.collapse\":\"Nascondi il pannello\",\"side.expand\":\"Mostra il pannello\",\"block.obsolete\":\"Blocco obsoleto: funziona ancora, ma non è più nell'elenco dei blocchi.\",\"common.save\":\"Salva\",\"common.create\":\"Crea\",\"common.ok\":\"OK\",\"tb.undo\":\"Annulla\",\"tb.redo\":\"Ripeti\",\"tb.test\":\"Prova\",\"tb.stop\":\"Ferma\",\"tb.activate\":\"Attiva\",\"tb.activateHint\":\"Fa girare il progetto salvato come programma attivo: va avanti anche a lilOS chiuso\",\"tb.map\":\"Mappa\",\"tb.home\":\"Home\",\"empty.text\":\"Nessuna scheda aperta.\",\"tb.options\":\"Opzioni del progetto\",\"tb.fit\":\"Adatta\",\"tb.zoomIn\":\"Ingrandisci\",\"tb.zoomOut\":\"Rimpicciolisci\",\"tb.zoomReset\":\"Dimensione reale\",\"tb.align\":\"Allinea\",\"tb.alignHint\":\"Mette in fila i blocchi selezionati, in orizzontale o in verticale (selezionane almeno 2)\",\"align.left\":\"Bordi a sinistra\",\"align.center\":\"Centri (in orizzontale)\",\"align.right\":\"Bordi a destra\",\"align.spreadX\":\"Distribuisci in orizzontale\",\"align.top\":\"Bordi in alto\",\"align.middle\":\"Centri (in verticale)\",\"align.bottom\":\"Bordi in basso\",\"align.spreadY\":\"Distribuisci in verticale\",\"status.engine\":\"Logic Studio Engine · {n} pacchetti\",\"status.noEngine\":\"Il motore non risponde\",\"status.project\":\"Progetto {name}\",\"status.single\":\"Uno schema da solo\",\"status.schema\":\"Blocchi {blocks} / {maxBlocks} · collegamenti {links} / {maxLinks} · {zoom}%\",\"status.map\":\"{schemas} schemi · {windows} finestre · {links} collegamenti tra schemi\",\"open.uiAlone\":\"Questa finestra non è in un progetto\",\"open.uiAloneText\":\"Una finestra (.lsui) si apre con il suo progetto: nella sua cartella e in quelle sopra non c'è un .lsproj.\",\"open.failed\":\"Non si è potuto aprire\",\"open.pick\":\"Apri un progetto o uno schema\",\"new.title\":\"Nuovo progetto\",\"new.text\":\"Il progetto è una cartella in «{folder}», con le cartelle schemi, ui e risorse.\",\"new.folder\":\"Logic Studio\",\"new.name\":\"Nome\",\"new.default\":\"Il mio progetto\",\"new.create\":\"Crea\",\"close.unsaved\":\"«{name}» ha modifiche non salvate\",\"close.unsavedText\":\"Se non le salvi, si perdono.\",\"close.discard\":\"Non salvare\",\"close.project\":\"Il progetto «{name}» ha modifiche non salvate\",\"close.saveAll\":\"Salva tutto\",\"save.failed\":\"Salvataggio non riuscito\",\"ws.gone\":\"Il file non c'è più\",\"ws.notLogic\":\"Non è un progetto (.lsproj) o uno schema (.lsch) di Logic Studio\",\"ws.noName\":\"Il progetto ha bisogno di un nome\",\"ws.missingFile\":\"Manca il file {path}\",\"ws.nameTaken\":\"Il progetto ha già un elemento che si chiama «{name}»\",\"ws.newFolder\":\"Nuova cartella\",\"explorer.none\":\"Apri o crea un progetto dalla Home.\",\"group.schemas\":\"Schemi\",\"group.windows\":\"Finestre\",\"group.resources\":\"Risorse\",\"explorer.new.schemas\":\"Nuovo schema\",\"explorer.new.windows\":\"Nuova finestra\",\"explorer.new.resources\":\"Aggiungi una risorsa\",\"explorer.newFolder\":\"Nuova cartella\",\"explorer.open\":\"Apri\",\"explorer.rename\":\"Rinomina\",\"explorer.remove\":\"Elimina\",\"explorer.makeMain\":\"Rendila la finestra main\",\"explorer.main\":\"Finestra main: si apre dal menu applicazioni\",\"explorer.unsaved\":\"Non salvato\",\"explorer.name\":\"Nome\",\"explorer.badName\":\"Un nome senza / \\\\ : * ? \\\" < > |\",\"explorer.failed\":\"Non si è potuto fare\",\"explorer.removeItem\":\"Eliminare «{name}»?\",\"explorer.removeItemText\":\"Va nel cestino. I suoi collegamenti nel progetto vengono tolti.\",\"explorer.removeFolder\":\"Eliminare la cartella «{name}»?\",\"explorer.removeFolderText\":\"Va nel cestino con tutto quello che contiene.\",\"entry.none\":\"Si apre solo da altre finestre dell'app\",\"entry.file\":\"Apre un tipo di file\",\"entry.action\":\"Voce nel menu dei file\",\"entry.call\":\"Chiamata da altre app\",\"entry.login\":\"All'ingresso dell'utente\",\"entry.main\":\"Menu applicazioni (finestra main)\",\"entry.extPlaceholder\":\"Estensioni: csv, txt\",\"entry.label\":\"Etichetta\",\"cat.blocks.value\":\"Valori\",\"cat.blocks.constMath\":\"Costanti matematiche\",\"cat.blocks.constPhysics\":\"Costanti fisiche\",\"cat.blocks.constAstro\":\"Costanti astronomiche\",\"cat.blocks.logic\":\"Logica\",\"cat.blocks.math\":\"Matematica\",\"cat.blocks.text\":\"Testo\",\"cat.blocks.object\":\"Oggetti\",\"cat.blocks.list\":\"Liste\",\"cat.blocks.matrix\":\"Matrici\",\"cat.blocks.units\":\"Conversioni unità di misura\",\"cat.blocks.signal\":\"Segnali\",\"cat.blocks.geometry\":\"Geometria\",\"cat.blocks.trig\":\"Trigonometria\",\"cat.blocks.functions\":\"Funzioni\",\"cat.blocks.integrals\":\"Integrali\",\"cat.blocks.analysis\":\"Analisi numerica\",\"cat.blocks.hardware\":\"Hardware\",\"cat.blocks.time\":\"Tempo\",\"cat.blocks.console\":\"Console\",\"cat.blocks.schema\":\"Porte di schema\",\"cat.blocks.ui\":\"Componenti UI\",\"cat.blocks.lilos\":\"lilOS\",\"cat.blocks.net\":\"Rete\",\"cat.blocks.db\":\"Database\",\"cat.blocks.exception\":\"Eccezioni\",\"cat.blocks.other\":\"Altro\",\"cat.components.text\":\"Testo\",\"cat.components.values\":\"Testo e valori\",\"cat.components.commands\":\"Comandi\",\"cat.components.containers\":\"Contenitori\",\"cat.components.charts\":\"Grafici\",\"cat.components.other\":\"Altro\",\"cat.blocks.draw\":\"Disegno\",\"cat.components.draw\":\"Disegno\",\"menu.editText\":\"Scrivi il testo\",\"inspector.drawingHint\":\"Un disegno sullo schema: non ha porte e il programma non lo esegue. Trascina il suo angolo per ridimensionarlo; doppio clic per scriverne il testo.\",\"field.themeColor\":\"colore del tema\",\"field.pickColor\":\"Scegli un colore\",\"palette.search\":\"Cerca…\",\"palette.empty\":\"Nessun pacchetto installato\",\"palette.noMatch\":\"Non c'è niente\",\"palette.noEngine\":\"Il motore di Logic Studio non risponde\",\"palette.collapse\":\"Comprimi\",\"palette.expand\":\"Espandi\",\"palette.collapseAll\":\"Comprimi tutte\",\"palette.expandAll\":\"Espandi tutte\",\"palette.collapseSubs\":\"Comprimi i gruppi di questa categoria\",\"palette.expandSubs\":\"Espandi i gruppi di questa categoria\",\"palette.otherSub\":\"Altri\",\"port.error\":\"Exception\",\"block.missing\":\"Manca il pacchetto\",\"block.missingText\":\"Questo blocco ({type}) viene da un pacchetto che non è installato. Installalo dall'AppStore, o togli il blocco.\",\"limit.blocks\":\"Al massimo {n} blocchi per schema\",\"menu.duplicate\":\"Duplica\",\"menu.mirror\":\"Specchia\",\"menu.label\":\"Etichetta…\",\"menu.labelText\":\"Un nome per questo blocco, che si vede al posto del suo tipo.\",\"menu.openWindow\":\"Apri la sua finestra\",\"menu.removeBlock\":\"Elimina il blocco\",\"menu.removeBlocks\":{\"one\":\"Elimina il blocco\",\"other\":\"Elimina {n} blocchi\"},\"menu.removeLink\":\"Elimina il collegamento\",\"menu.addHere\":\"Aggiungi un blocco qui\",\"menu.selectAll\":\"Seleziona tutto\",\"inspector.title\":\"Proprietà\",\"inspector.nothing\":\"Niente di selezionato\",\"inspector.many\":{\"one\":\"1 blocco selezionato\",\"other\":\"{n} blocchi selezionati\"},\"inspector.links\":{\"one\":\"1 collegamento selezionato\",\"other\":\"{n} collegamenti selezionati\"},\"inspector.schema\":\"Schema\",\"inspector.name\":\"Nome\",\"inspector.blocks\":\"Blocchi\",\"inspector.schemaPorts\":\"Porte di schema\",\"inspector.noSchemaPorts\":\"Nessuna porta: aggiungi un blocco Parametro (ingresso di schema) o Return (uscita di schema) per collegare questo schema agli altri del progetto.\",\"inspector.schemaHint\":\"Gli schemi di un progetto si collegano solo con le loro porte di schema, nella mappa.\",\"inspector.label\":\"Etichetta\",\"inspector.settings\":\"Impostazioni\",\"inspector.ports\":\"Porte\",\"inspector.block\":\"Blocco\",\"inspector.inputs\":\"Ingressi\",\"inspector.outputs\":\"Uscite\",\"inspector.addInput\":\"Aggiungi ingresso\",\"inspector.addOutput\":\"Aggiungi uscita\",\"inspector.addedCount\":\"Aggiunte: {n} di {max}\",\"inspector.basePort\":\"Porta di base: non si toglie\",\"inspector.ofComponent\":\"della componente\",\"inspector.up\":\"Sposta su\",\"inspector.down\":\"Sposta giù\",\"inspector.removePort\":\"Togli\",\"inspector.hidePort\":\"Nascondi nel disegno\",\"inspector.showPort\":\"Mostra nel disegno\",\"inspector.linkedPort\":\"Collegata: non si può nascondere\",\"inspector.starts\":\"lo avvia\",\"inspector.startValue\":\"iniziale\",\"inspector.removeQ\":\"Togliere la porta «{name}»?\",\"inspector.removeLinks\":{\"one\":\"Ha 1 collegamento, che viene tolto. Ctrl+Z li rimette.\",\"other\":\"Ha {n} collegamenti, che vengono tolti. Ctrl+Z li rimette.\"},\"inspector.componentRemoveLinks\":{\"one\":\"Ha 1 collegamento negli schemi, che viene tolto.\",\"other\":\"Ha {n} collegamenti negli schemi, che vengono tolti.\"},\"inspector.componentPortsHint\":\"Le porte aggiunte sono della componente nella sua finestra: le ha ogni suo oggetto negli schemi.\",\"inspector.aloneHint\":\"In un progetto, questa porta si collega agli altri schemi nella mappa.\",\"inspector.projectLinks\":\"Collegamenti nel progetto\",\"inspector.noProjectLinks\":\"Non ancora collegata: collegala nella mappa.\",\"inspector.unlink\":\"Scollega\",\"inspector.linkSetting\":\"Collega: diventa un ingresso del blocco\",\"inspector.unlinkSetting\":\"Scollega: torna un'impostazione fissa\",\"inspector.notLinkable\":\"Questa impostazione non si collega (una password, del codice, una console, un'impostazione letta solo all'avvio, o il blocco non lo permette)\",\"inspector.settingLinked\":\"Il valore scritto qui è quello di partenza: mentre il programma gira lo cambia l'ingresso «{name}»\",\"inspector.settingInput\":\"Mentre il programma gira la imposta l'ingresso «{name}» del blocco\",\"inspector.unlinkSettingQ\":\"Scollegare «{name}»?\",\"inspector.unlinkShort\":\"Scollega\",\"inspector.secretSaved\":\"Salvata, cifrata: scrivi per cambiarla\",\"inspector.secretEmpty\":\"Non impostata\",\"inspector.secretClear\":\"Cancella\",\"inspector.secretFailed\":\"La password non è stata salvata: {message}\",\"inspector.inMap\":\"Nella mappa\",\"inspector.component\":\"Componente UI\",\"inspector.componentAlone\":\"Uno schema da solo non ha finestre.\",\"inspector.window\":\"Finestra\",\"inspector.componentName\":\"Componente\",\"type.number\":\"numero\",\"opt.type.number\":\"numero\",\"type.bool\":\"sì/no\",\"opt.type.bool\":\"sì/no\",\"type.text\":\"testo\",\"opt.type.text\":\"testo\",\"type.object\":\"oggetto\",\"opt.type.object\":\"oggetto\",\"type.list\":\"lista\",\"opt.type.list\":\"lista\",\"type.matrix\":\"matrice\",\"opt.type.matrix\":\"matrice\",\"type.any\":\"qualsiasi\",\"opt.type.any\":\"qualsiasi\",\"type.pulse\":\"impulso\",\"opt.type.pulse\":\"impulso\",\"opt.op.eq\":\"a = b\",\"opt.op.ne\":\"a ≠ b\",\"opt.op.gt\":\"a > b\",\"opt.op.ge\":\"a ≥ b\",\"opt.op.lt\":\"a < b\",\"opt.op.le\":\"a ≤ b\",\"opt.op.min\":\"minimo\",\"opt.op.max\":\"massimo\",\"opt.op.avg\":\"media\",\"opt.op.abs\":\"valore assoluto\",\"opt.op.round\":\"arrotonda\",\"opt.op.floor\":\"arrotonda per difetto\",\"opt.op.ceil\":\"arrotonda per eccesso\",\"opt.op.sqrt\":\"radice quadrata\",\"opt.op.neg\":\"cambia segno\",\"opt.op.sin\":\"seno\",\"opt.op.cos\":\"coseno\",\"opt.op.log\":\"logaritmo naturale\",\"opt.op.exp\":\"esponenziale\",\"opt.op.upper\":\"MAIUSCOLO\",\"opt.op.lower\":\"minuscolo\",\"opt.op.trim\":\"togli gli spazi ai lati\",\"opt.op.length\":\"lunghezza\",\"opt.op.contains\":\"contiene\",\"opt.op.replace\":\"sostituisci\",\"opt.op.sum\":\"somma\",\"opt.level.normal\":\"normale\",\"opt.level.info\":\"informazione\",\"opt.level.warning\":\"avviso\",\"opt.level.error\":\"errore\",\"opt.format.text\":\"testo\",\"opt.format.json\":\"JSON leggibile\",\"opt.kind.number\":\"numero\",\"opt.kind.text\":\"testo\",\"opt.kind.bool\":\"sì/no\",\"opt.kind.json\":\"JSON\",\"opt.kind.key\":\"un tasto\",\"opt.to.number\":\"numero\",\"opt.to.text\":\"testo\",\"opt.to.bool\":\"sì/no\",\"opt.to.json\":\"testo JSON\",\"opt.to.parse\":\"da testo JSON\",\"opt.order.asc\":\"crescente\",\"opt.order.desc\":\"decrescente\",\"opt.where.append\":\"in fondo\",\"opt.where.prepend\":\"all'inizio\",\"kind.text\":\"testo\",\"kind.number\":\"numero\",\"kind.bool\":\"sì/no\",\"kind.key\":\"un tasto\",\"kind.test\":\"Prova\",\"kind.active\":\"Attivo\",\"state.starting\":\"Si avvia\",\"state.running\":\"In esecuzione\",\"state.stopped\":\"Fermo\",\"state.failed\":\"Fermo per un errore\",\"state.waiting\":\"Aspetta un pacchetto\",\"console.main\":\"Principale\",\"console.mainHint\":\"La console principale: c'è sempre e riceve le eccezioni che nessun blocco gestisce\",\"console.asking\":\"Aspetta una risposta\",\"console.detach\":\"Stacca\",\"console.expand\":\"Mostra il pannello\",\"console.collapse\":\"Nascondi il pannello\",\"console.add\":\"Nuova console\",\"console.idle\":\"Prova il progetto per vedere qui le sue console.\",\"console.hint\":\"Invio manda · Esc annulla\",\"console.windowTitle\":\"Console {name}\",\"problems.title\":\"Problemi\",\"problems.none\":\"Nessun problema\",\"problems.missingBlock\":\"Il blocco {block} ({type}) viene da un pacchetto che non è installato\",\"problems.noWindow\":\"Il blocco {block} rappresenta una componente della finestra «{window}», che non c'è\",\"problems.noComponent\":\"Il blocco {block} rappresenta la componente «{component}», che non c'è\",\"problems.noPortName\":\"Una porta di schema non ha nome\",\"problems.noMain\":\"Il progetto ha finestre ma nessuna finestra main\",\"run.testing\":\"Prova in corso {time}\",\"run.saveFirst\":\"Salvare prima di attivare?\",\"run.saveFirstText\":\"Un programma attivo fa girare il progetto salvato.\",\"run.alreadyActive\":\"«{name}» è già attivo\",\"run.alreadyActiveText\":\"Il programma attivo si ferma e riparte con il progetto com'è adesso.\",\"run.replace\":\"Sostituisci\",\"run.activated\":\"«{name}» è attivo\",\"run.activatedText\":\"Gira in lilOS anche con questa finestra e lilOS chiusi, finché non lo fermi dalla Home.\",\"cat.blocks.program\":\"Programma\",\"tb.args\":\"Argomenti\",\"tb.argsHint\":\"La riga di comando delle prove (la leggono i blocchi Argomenti e Opzione)\",\"args.title\":\"Argomenti delle prove\",\"args.text\":\"Come se il programma partisse con lilos logic run FILE seguito da questi. Gli spazi li separano; uno con degli spazi va tra virgolette.\",\"args.label\":\"Argomenti\",\"args.placeholder\":\"per esempio report.csv --verbose --port=8080 -o \\\"Il mio file.txt\\\"\",\"args.save\":\"Tieni\",\"run.closed\":\"Chiuso dal programma con il valore {value}\",\"home.intro\":\"Blocchi logici collegati tra loro: i dati passano sui collegamenti e ogni blocco ci fa qualcosa. Un progetto riunisce schemi e finestre; il motore lo fa girare in lilOS.\",\"home.new\":\"Nuovo progetto\",\"home.open\":\"Apri…\",\"home.recent\":\"Recenti\",\"home.noRecent\":\"Nessun progetto aperto finora\",\"home.programs\":\"I miei programmi\",\"home.noPrograms\":\"Niente in esecuzione: prova un progetto, o attivalo\",\"home.noEngine\":\"Il motore di Logic Studio (modulo logicstudio-engine) non è installato o non risponde.\",\"home.appstore\":\"Apri l'AppStore\",\"home.colName\":\"Programma\",\"home.colKind\":\"Tipo\",\"home.colState\":\"Stato\",\"home.colSince\":\"Da\",\"home.openProject\":\"Apri il progetto\",\"home.stop\":\"Ferma\",\"home.forget\":\"Togli\",\"home.stopQ\":\"Fermare «{name}»?\",\"home.stopText\":\"Non riparte con lilOS finché non lo attivi di nuovo.\",\"home.usage\":\"Quello che uso\",\"usage.active\":\"Programmi attivi\",\"usage.tests\":\"Prove\",\"usage.net\":\"Richieste di rete in questo minuto\",\"usage.log\":\"Registro\",\"usage.cpuMem\":\"Al massimo il {cpu}% della CPU e {mem} MB di memoria per tutti i miei programmi.\",\"map.objectsIn\":\"{n} componenti · oggetti in {list}\",\"map.noObjects\":\"{n} componenti · nessun oggetto negli schemi\",\"map.project\":\"Progetto\",\"map.main\":\"Finestra main\",\"map.links\":\"Collegamenti tra schemi\",\"map.noLinks\":\"Nessun collegamento\",\"map.hint\":\"Trascina da un'uscita di uno schema a un ingresso di un altro per collegarli. Le finestre si raggiungono con gli oggetti delle loro componenti negli schemi.\",\"options.title\":\"Opzioni del progetto\",\"options.general\":\"Generale\",\"options.windows\":\"Finestre\",\"options.consoles\":\"Console\",\"options.app\":\"L'app e le sue finestre\",\"options.name\":\"Nome\",\"options.version\":\"Versione\",\"options.versionHint\":\"Tre numeri: 1.0.0\",\"options.description\":\"Descrizione\",\"options.windowsHint\":\"Le finestre del progetto le apre lilOS. La finestra main è obbligatoria: si apre dal menu applicazioni.\",\"options.noWindows\":\"Il progetto non ha ancora finestre.\",\"options.main\":\"Finestra main\",\"options.mainHint\":\"Si cambia, non si toglie.\",\"options.window\":\"Finestra\",\"options.opensFrom\":\"Si apre da\",\"options.unlinkedHint\":\"Una finestra senza punto d'ingresso si apre solo da un'altra finestra dell'app (un pulsante con «Apri una finestra»).\",\"options.consoleList\":\"Console del progetto\",\"options.consoleName\":\"Nome\",\"options.color\":\"Colore\",\"options.keep\":\"Righe tenute\",\"options.mainConsole\":\"fissa: si rinomina, non si toglie\",\"options.remove\":\"Togli\",\"options.removeHint\":\"Togliendo una console, i suoi blocchi passano alla principale.\",\"options.newConsole\":\"Console {n}\",\"options.removeConsoleQ\":\"Togliere la console «{name}»?\",\"options.outside\":\"Fuori dall'IDE\",\"outside.all\":\"Mostrale tutte\",\"outside.all.hint\":\"ogni console si apre in una finestra quando parte il progetto\",\"outside.onInput\":\"Solo quando chiedono un dato\",\"outside.onInput.hint\":\"una console si apre quando un blocco Input (readline) aspetta\",\"outside.hidden\":\"Non mostrarle\",\"outside.hidden.hint\":\"niente sullo schermo: le righe vanno nel registro come dice «Copia nel registro», le domande prendono il valore predefinito\",\"outside.main\":\"Tutte nella console principale\",\"outside.main.hint\":\"una finestra, ogni riga con il nome della sua console\",\"options.details\":\"Dettagli\",\"options.closeAfter\":\"Chiudi la console dopo la risposta\",\"options.notify\":\"Una notifica quando una console chiede un dato e il progetto non ha finestre aperte\",\"options.copyToLog\":\"Copia nel registro del progetto\",\"log.none\":\"niente\",\"log.warnings\":\"avvisi ed errori\",\"log.all\":\"tutte le righe\",\"options.mainOpens\":\"Con «Tutte nella principale», la principale si apre\",\"mainOpens.start\":\"all'avvio\",\"mainOpens.onInput\":\"quando chiede un dato\",\"options.consoleQuota\":\"Le righe tenute in memoria contano nella tua quota di memoria; quelle copiate nel registro nella quota del registro.\",\"options.appHint\":\"Cosa condividono le finestre del progetto mentre gira: anche nell'app fatta da questo progetto.\",\"options.keepValues\":\"Una finestra riaperta mostra subito gli ultimi valori\",\"options.keepValuesHint\":\"Il motore tiene l'ultimo valore mandato a ogni componente.\",\"options.syncCopies\":\"Le copie della stessa finestra restano allineate\",\"options.syncCopiesHint\":\"La stessa finestra aperta su due dispositivi mostra gli stessi valori; un cambiamento su una si vede sull'altra.\",\"options.commandsHint\":\"Pulsanti, interruttori e cursori mandano qualcosa solo quando qualcuno li usa in una finestra aperta: quando una finestra si apre non viene «ripremuto» niente.\",\"status.window\":\"{n} componenti / {max} · {w} × {h}\",\"window.design\":\"Progetta\",\"window.preview\":\"Anteprima\",\"window.previewOf\":\"Anteprima\",\"window.window\":\"Finestra\",\"window.title\":\"Titolo\",\"window.width\":\"Larghezza (px)\",\"window.height\":\"Altezza (px)\",\"window.resizable\":\"L'utente può ridimensionarla\",\"window.resize\":\"Trascina per ridimensionare la finestra\",\"window.resizeHint\":\"Oppure trascina il bordo destro, il bordo in basso o l'angolo della finestra. La dimensione è quella del contenuto, senza la barra del titolo.\",\"window.opening\":\"All'apertura\",\"window.state\":\"Stato\",\"window.state.normal\":\"Normale\",\"window.state.maximized\":\"Estesa\",\"window.modal\":\"Finestra di dialogo\",\"window.modalHint\":\"Finché è aperta, le altre finestre dell'app aperte prima non si possono usare: un clic su di loro porta avanti questa.\",\"window.onTop\":\"Sempre in primo piano\",\"window.flag.modal\":\"Dialogo\",\"window.flag.onTop\":\"In primo piano\",\"window.opens\":\"Si apre da\",\"window.hint\":\"Aggiungi le componenti dalla tavolozza a sinistra: un clic la mette nel contenitore selezionato, trascinandola va dove mostra la linea blu.\",\"window.missing\":\"Questa componente ({type}) viene da un pacchetto che non è installato.\",\"window.portsHint\":\"← quello che imposta uno schema, → quello che fa l'utente. Gli schemi raggiungono la componente con il suo oggetto.\",\"window.object\":\"Oggetti negli schemi\",\"window.openObject\":\"Aprilo nello schema\",\"window.noObject\":\"Nessuno schema ha ancora il suo oggetto: senza, la componente si vede ma non fa niente.\",\"window.inSchema\":\"Nello schema\",\"window.makeObject\":\"Crea il suo oggetto\",\"window.inOtherSchema\":\"Anche nello schema\",\"window.makeObjectToo\":\"Mettilo anche in questo schema\",\"window.askTitle\":\"In quale schema va il blocco logico di «{name}»?\",\"window.askText\":\"Ogni componente UI ha il suo oggetto in uno schema: gli altri blocchi di quello schema si collegano a lui. Puoi crearlo anche dopo, in Proprietà.\",\"window.newSchema\":\"Nuovo schema…\",\"window.later\":\"Dopo\",\"window.remove\":\"Elimina la componente\",\"window.removeQ\":\"Eliminare la componente?\",\"window.removeLinked\":\"Si eliminano anche i suoi oggetti negli schemi, e sono collegati ad altri blocchi: {list}. Quei collegamenti verranno tolti.\",\"window.linkedOne\":\"«{schema}» (1 collegamento)\",\"window.linkedMany\":\"«{schema}» ({n} collegamenti)\",\"limit.components\":\"Al massimo {n} componenti per finestra\",\"action.none\":\"Niente\",\"action.open\":\"Apri una finestra\",\"action.close\":\"Chiudi questa finestra\",\"action.hint\":\"Manda anche «premuto» al suo oggetto nello schema.\",\"opt.size.small\":\"piccolo\",\"opt.size.normal\":\"normale\",\"opt.size.title\":\"titolo\",\"opt.align.start\":\"inizio\",\"opt.align.center\":\"centro\",\"opt.align.end\":\"fine\",\"opt.align.stretch\":\"tutta la larghezza\",\"opt.variant.primary\":\"principale\",\"opt.variant.normal\":\"normale\",\"opt.variant.danger\":\"pericolo\",\"opt.color.green\":\"verde\",\"opt.color.red\":\"rosso\",\"opt.color.yellow\":\"giallo\",\"opt.color.blue\":\"blu\",\"opt.fit.contain\":\"tutta l'immagine\",\"opt.fit.cover\":\"riempi lo spazio\",\"opt.kind.date\":\"data\",\"opt.kind.time\":\"ora\",\"opt.kind.datetime-local\":\"data e ora\",\"opt.kind.file\":\"un file\",\"opt.kind.folder\":\"una cartella\",\"opt.kind.line\":\"linea\",\"opt.kind.space\":\"spazio\",\"home.openWindow\":\"Apri la finestra\",\"tb.createApp\":\"Crea app…\",\"tb.createAppHint\":\"Fa un'app di lilOS dal progetto, e la esegue\",\"app.title\":\"Crea un'app da «{name}»\",\"app.text\":\"L'app ha le finestre del progetto e usa il motore di questo lilOS. Per ora non si installa: gira dalla sua cartella, solo per te, mentre le sue finestre sono aperte.\",\"app.where\":\"Il pacchetto va in {folder}<id>: apri il suo file .lsapp per eseguirla di nuovo.\",\"app.folder\":\"App create\",\"app.id\":\"Id\",\"app.badId\":\"Lettere minuscole, cifre e -, iniziando con una lettera\",\"app.version\":\"Versione\",\"app.description\":\"Descrizione\",\"app.icon\":\"Icona\",\"app.color\":\"Colore\",\"app.color.green\":\"verde\",\"app.color.blue\":\"blu\",\"app.color.violet\":\"viola\",\"app.color.teal\":\"verde acqua\",\"app.color.orange\":\"arancione\",\"app.color.red\":\"rosso\",\"app.create\":\"Crea\",\"app.createRun\":\"Crea ed esegui\",\"app.needsLilos\":\"Eseguire le app fatte dai progetti richiede lilOS 1.37.0 o successivo\",\"app.done\":\"«{name}» è pronta\",\"app.doneText\":\"Il pacchetto è in {path}. Apri il suo file .lsapp per eseguirla.\",\"app.failed\":\"Non si è potuta creare l'app\",\"app.appName\":\"Nome dell'app\",\"kind.app\":\"App (non installata)\",\"kind.cli\":\"Riga di comando\",\"tb.docs\":\"Documentazione\",\"menu.docs\":\"Documentazione\",\"menu.docsSchema\":\"Documentazione dell'editor degli schemi\",\"menu.docsWindow\":\"Documentazione dell'editor delle finestre\",\"menu.openObject\":\"Mostra il suo oggetto nello schema\",\"palette.add\":\"Aggiungi\",\"docs.title\":\"Documentazione di Logic Studio\",\"docs.back\":\"Indietro (Alt+←)\",\"docs.forward\":\"Avanti (Alt+→)\",\"docs.home\":\"Pagina iniziale\",\"docs.search\":\"Cerca nella documentazione\",\"docs.contents\":\"Indice\",\"docs.loading\":\"Caricamento…\",\"docs.failed\":\"Non è stato possibile leggere la pagina: {error}\",\"docs.missingTitle\":\"Pagina non trovata\",\"docs.missingType\":\"«{name}» ({type}) non ha ancora una pagina di documentazione.\",\"docs.missing\":\"Non c'è nessuna pagina all'indirizzo «{address}».\",\"docs.packIndex\":\"Vai alla pagina del pacchetto\",\"docs.ide\":\"Guida dell'IDE\",\"docs.overview\":\"Panoramica\",\"docs.noResults\":\"Nessun risultato.\",\"group.run\":\"Run\",\"group.name\":\"Gruppo\",\"group.blocks\":\"{n} blocchi\",\"group.thread\":\"Thread\",\"group.collapse\":\"Comprimi\",\"group.expand\":\"Espandi\",\"group.runOff\":\"Run non è collegata: i blocchi del gruppo non partono\",\"group.runOn\":\"Run è collegata ({n}): a ogni impulso il gruppo riparte, dai blocchi che partono da soli (come Valore)\",\"group.runInside\":\"Dentro il gruppo, Run manda il suo impulso a {n} porte\",\"group.make\":\"Raggruppa\",\"group.addTo\":\"Aggiungi al gruppo\",\"group.takeOut\":\"Togli dal gruppo\",\"group.rename\":\"Rinomina il gruppo\",\"group.threadToggle\":\"Esegui in un thread a parte\",\"group.ungroup\":\"Sciogli il gruppo\",\"group.remove\":\"Elimina il gruppo e i suoi blocchi\",\"group.manySel\":\"{blocks} blocchi e {groups} gruppi selezionati\",\"group.collapsedField\":\"Compresso in un blocco\",\"group.threadField\":\"Esegui in un thread a parte\",\"group.threadHint\":\"I blocchi del gruppo girano a parte dal resto del programma: un blocco lento non rallenta gli altri. Ogni thread ha metà della tua quota di memoria.\",\"group.threadNo\":\"Ingressi e Uscite di schema e oggetti della UI non possono stare in un gruppo con un thread a parte: il motore rifiuta lo schema.\",\"group.exposed\":\"Porte esposte\",\"group.noExposed\":\"Nessuna porta esposta: niente fuori dal gruppo raggiunge i suoi blocchi.\",\"group.exposeHint\":\"Per esporre una porta collegala da fuori del gruppo, oppure usa il pulsante accanto al suo occhio nelle proprietà del blocco.\",\"group.expose\":\"Esponi fuori dal gruppo\",\"group.unexpose\":\"Non esporre\",\"group.unexposeQ\":\"Non esporre più «{name}»?\",\"group.inGroup\":\"Nel gruppo «{name}»\",\"group.show\":\"Mostra il gruppo\",\"settings.loading\":\"Lettura…\",\"settings.noEngine\":\"Il motore di Logic Studio (modulo logicstudio-engine) non è installato o non risponde.\",\"settings.mine.label\":\"Il mio uso\",\"settings.mine.usage\":\"Quello che usano i miei programmi\",\"settings.mine.programs\":\"I miei programmi\",\"settings.admin.title\":\"Amministrazione\",\"settings.admin.where\":\"Limiti, quote, programmi di tutti e hardware\",\"settings.admin.whereHint\":\"Quello che gli amministratori decidono per tutti gli utenti di Logic Studio è in Pannello di controllo → Logic Studio.\",\"settings.admin.open\":\"Apri il Pannello di controllo\",\"settings.active\":\"Programmi attivi\",\"settings.activeHint\":\"Girano anche a lilOS chiuso.\",\"settings.tests\":\"Prove in corso\",\"settings.testsHint\":\"Una prova si ferma da sola dopo {min} minuti.\",\"settings.net\":\"Richieste di rete in questo minuto\",\"settings.log\":\"Registro\",\"settings.cpuMem\":\"CPU e memoria\",\"settings.cpuMemValue\":\"al massimo {cpu}% · {mem} MB\",\"settings.noPrograms\":\"Nessun programma\",\"settings.program\":\"Programma\",\"settings.kind\":\"Tipo\",\"settings.state\":\"Stato\",\"settings.since\":\"Da\",\"settings.kind.test\":\"Prova\",\"settings.kind.active\":\"Attivo\",\"settings.state.starting\":\"Si avvia\",\"settings.state.running\":\"In esecuzione\",\"settings.state.stopped\":\"Fermo\",\"settings.state.failed\":\"Fermo per un errore\",\"settings.state.waiting\":\"Aspetta un pacchetto\",\"settings.stop\":\"Ferma\",\"settings.stopConfirm\":\"Fermalo\",\"settings.forget\":\"Togli\",\"settings.packages.label\":\"Pacchetti\",\"settings.packages.title\":\"Pacchetti di blocchi e componenti\",\"settings.packages.counts\":\"{blocks} blocchi · {components} componenti\",\"settings.packages.more\":\"Altri pacchetti\",\"settings.packages.moreHint\":\"Blocchi e componenti nuovi arrivano con i moduli del kernel: installali dall'AppStore.\",\"settings.kind.app\":\"App (non installata)\",\"settings.kind.cli\":\"Riga di comando\",\"settings.title\":\"Impostazioni di Logic Studio\",\"settings.mine.description\":\"Quanto usano i tuoi programmi della tua quota, e i tuoi programmi.\",\"settings.packages.description\":\"I pacchetti di blocchi e componenti installati in questo lilOS.\",\"tb.settings\":\"Impostazioni di Logic Studio\",\"home.settings\":\"Impostazioni\",\"pw.foot\":\"Clic: aggiungi · Trascina nell'editor · F1: guida\",\"pw.searchIn\":\"Cerca in {group}…\",\"pw.searchAllBlocks\":\"Cerca in tutti i blocchi…\",\"pw.searchAllComponents\":\"Cerca in tutti i componenti…\",\"pw.scopeGroup\":\"Cerca solo in {group}\",\"pw.scopeAll\":\"Cerca ovunque\",\"pw.groups\":\"Gruppi\",\"pw.count\":\"{groups} gruppi · {items}\",\"pw.open\":\"Apri ›\",\"pw.noMatch\":\"Nessun risultato per «{q}»\",\"pw.noMatchIn\":\"Nessun risultato per «{q}» in {group}\",\"pw.alsoElsewhere\":\"Anche in altri gruppi: {n}\",\"pw.searchEverywhere\":\"Cerca ovunque\",\"settings.palette.label\":\"Blocchi e componenti\",\"settings.palette.description\":\"Dove scegli i blocchi degli schemi e i componenti delle finestre, e come li vedi.\",\"settings.palette.where\":\"Dove sono\",\"settings.palette.show\":\"Mostra blocchi e componenti\",\"settings.palette.panel\":\"Nel pannello a sinistra\",\"settings.palette.window\":\"In una finestra, come icone\",\"settings.palette.panelHint\":\"Un elenco per categorie, accanto al progetto.\",\"settings.palette.windowHint\":\"Gruppi e icone in una finestra a parte; il pannello a sinistra tiene solo il progetto. Ctrl+B la apre e la chiude.\",\"settings.palette.windowTitle\":\"La finestra\",\"settings.palette.iconSize\":\"Dimensione delle icone\",\"settings.palette.size.s\":\"Piccole\",\"settings.palette.size.m\":\"Medie\",\"settings.palette.size.l\":\"Grandi\",\"settings.palette.names\":\"Nome sotto l'icona\",\"settings.palette.namesHint\":\"Molti blocchi hanno la stessa icona: senza il nome si confondono\",\"settings.palette.onTop\":\"Sempre in primo piano\",\"settings.palette.onTopHint\":\"La finestra non finisce dietro l'editor\",\"settings.palette.autoOpen\":\"Apri da sola\",\"settings.palette.autoOpenHint\":\"Quando apri uno schema o una finestra del progetto\",\"settings.panels.label\":\"Pannelli\",\"settings.panels.description\":\"Quando il pannello Proprietà e le console si aprono da soli.\",\"settings.panels.title\":\"Pannelli che si aprono da soli\",\"settings.panels.auto\":\"Apri i pannelli quando servono\",\"settings.panels.autoHint\":\"Proprietà e le console partono chiusi: Proprietà si apre quando selezioni un blocco, un collegamento, una componente o un elemento della mappa; le console si aprono quando arriva una riga. Domande e problemi aprono sempre le console. Se lo spegni, i pannelli restano come li lasci.\",\"settings.schemas.label\":\"Schemi\",\"settings.schemas.description\":\"Come gli schemi mostrano i valori, i collegamenti e i colori dei tipi.\",\"settings.schemas.values\":\"Valori durante la prova\",\"settings.schemas.portValues\":\"Valori sulle porte\",\"settings.schemas.portValuesHint\":\"L'ultimo valore arrivato a un ingresso, accanto al suo nome.\",\"settings.schemas.linkValues\":\"Valori sui collegamenti\",\"settings.schemas.linkValuesHint\":\"Un'etichetta a metà di ogni collegamento con l'ultimo valore passato. Con i valori sulle porte o sui collegamenti, il valore compare anche passando il mouse su un collegamento.\",\"settings.schemas.hidden\":\"Valori nascosti\",\"settings.schemas.hiddenHint\":\"Con tutti e due spenti i valori non si vedono da nessuna parte, nemmeno passando il mouse su un collegamento: il motore non li manda nemmeno, e la prova lavora meno.\",\"settings.schemas.links\":\"Collegamenti\",\"settings.schemas.arrows\":\"Direzione dei collegamenti\",\"settings.schemas.arrowsHint\":\"Piccole frecce indicano in che verso passa il valore: a 20 px dai blocchi visibili, a 50 px dal bordo della vista dal lato di un blocco fuori vista.\",\"settings.schemas.colors\":\"Colori dei tipi\",\"settings.schemas.type.number\":\"Numero\",\"settings.schemas.type.bool\":\"Sì/No\",\"settings.schemas.type.text\":\"Testo\",\"settings.schemas.type.object\":\"Oggetto\",\"settings.schemas.type.list\":\"Lista\",\"settings.schemas.type.matrix\":\"Matrice\",\"settings.schemas.type.any\":\"Qualsiasi\",\"settings.schemas.type.pulse\":\"Impulso\",\"settings.schemas.type.error\":\"Errore\",\"settings.schemas.reset\":\"Colori di partenza\",\"settings.schemas.resetHint\":\"I colori di tutti i tipi tornano quelli di partenza.\",\"settings.schemas.resetButton\":\"Ripristina i colori\",\"settings.palette.openNow\":\"La finestra dei blocchi\",\"settings.palette.openButton\":\"Apri\",\"cmd.save\":\"Salva tutto\",\"cmd.test\":\"Prova o ferma\",\"cmd.docs\":\"Documentazione\",\"cmd.palette\":\"Blocchi in una finestra\",\"bar.file\":\"File\",\"bar.home\":\"Home\",\"bar.undo\":\"Annulla\",\"bar.run\":\"Esegui\",\"bar.view\":\"Visualizza\",\"bar.help\":\"Aiuto\",\"bar.new\":\"Nuovo\",\"bar.open\":\"Apri\",\"bar.save\":\"Salva\",\"bar.tab\":\"Scheda\",\"bar.newProject\":\"Nuovo progetto…\",\"bar.openProject\":\"Apri progetto…\",\"bar.recent\":\"Apri recenti\",\"bar.saveAll\":\"Salva tutto\",\"bar.closeTab\":\"Chiudi scheda\",\"bar.test\":\"Prova\",\"bar.service\":\"Servizio\",\"bar.zoom\":\"Zoom\",\"bar.leftPanel\":\"Progetto e blocchi\",\"bar.rightPanel\":\"Proprietà\",\"bar.consoles\":\"Console\",\"bar.blocksWindow\":\"Blocchi in una finestra\",\"bar.componentsWindow\":\"Componenti in una finestra\",\"bar.panels\":\"Pannelli\",\"bar.links\":\"Collegamenti\",\"bar.portValues\":\"Valori sulle porte\",\"bar.portValuesHint\":\"Durante la prova, l'ultimo valore di ogni ingresso accanto al suo nome\",\"bar.linkValues\":\"Valori sui collegamenti\",\"bar.linkValuesHint\":\"Durante la prova, l'ultimo valore su ogni collegamento. Tutti e due spenti: nascosti, il motore non li manda\",\"bar.linkArrows\":\"Direzione\",\"bar.linkArrowsHint\":\"Piccole frecce con la direzione dei collegamenti\",\"bar.goTo\":\"Vai a\",\"bar.guide.schema\":\"Guida degli schemi\",\"bar.guide.window\":\"Guida delle finestre\",\"bar.guide.map\":\"Guida dei progetti\",\"bar.guideIde\":\"Guida di Logic Studio\",\"bar.shortcuts\":\"Scorciatoie da tastiera\",\"bar.selection\":\"Selezione\",\"bar.remove\":\"Elimina\",\"bar.blocks\":\"Blocchi\",\"bar.addBlock\":\"Aggiungi blocco\",\"bar.components\":\"Componenti\",\"bar.addComponent\":\"Aggiungi componente\",\"bar.arrange\":\"Disponi\",\"bar.mode\":\"Modalità\",\"bar.project\":\"Progetto\",\"bar.ctx.block\":\"Blocco\",\"bar.ctx.link\":\"Collegamento\",\"bar.ctx.component\":\"Componente\",\"bar.ctx.element\":\"Elemento\",\"bar.group\":\"Gruppo\",\"bar.blockDocs\":\"Documentazione del blocco\",\"bar.removeBlocks\":\"Elimina\",\"bar.groupCollapsed\":\"Ridotto\",\"bar.groupDocs\":\"Documentazione dei gruppi\",\"bar.linkDocs\":\"Documentazione dei collegamenti\",\"bar.componentDocs\":\"Documentazione del componente\"}}")
}), { t: j } = A, me = Object.freeze([
	{
		key: "schemas",
		folder: "schemi",
		ext: n.schema
	},
	{
		key: "windows",
		folder: "ui",
		ext: n.window
	},
	{
		key: "resources",
		folder: "risorse",
		ext: null
	}
]), he = (e) => e.includes(".") ? e.slice(e.lastIndexOf(".") + 1).toLowerCase() : "", ge = (e) => e.includes(".") ? e.slice(0, e.lastIndexOf(".")) : e, _e = class e extends t {
	project = null;
	projectFile = null;
	folder = null;
	single = null;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	static async open(t) {
		let r = v.get(t);
		if (!r) throw Error(j("ws.gone"));
		let i = new e(), a = he(r.name);
		if (a === n.project) i.project = c.parse(await v.read(t)), i.projectFile = t, i.folder = r.parent, i.#n(i.project, t), await i.#r();
		else if (a === n.schema) {
			i.single = t, i.folder = r.parent;
			let e = l.parse(await v.read(t));
			i.#e.set(r.name, e), i.#n(e, t);
		} else throw Error(j("ws.notLogic"));
		return i;
	}
	static async create(e, t) {
		let n = v.cleanName(String(t ?? ""));
		if (!n) throw Error(j("ws.noName"));
		let r = v.uniqueName(e, n), i = v.create(e, {
			type: "folder",
			name: r
		});
		for (let e of me) v.create(i.id, {
			type: "folder",
			name: e.folder
		});
		let a = c.create(r), o = l.create("main"), s = d.create(r), u = v.create(M(i.id, "schemi").id, {
			type: "file",
			name: "main.lsch"
		}), f = v.create(M(i.id, "ui").id, {
			type: "file",
			name: "Principale.lsui"
		});
		await v.write(u.id, o.toText()), await v.write(f.id, s.toText()), a.edit("init", (e) => {
			e.schemas = { main: "schemi/main.lsch" }, e.windows = { Principale: "ui/Principale.lsui" }, e.main = "Principale";
		}, { record: !1 });
		let p = v.create(i.id, {
			type: "file",
			name: `${r}.lsproj`
		});
		return await v.write(p.id, a.toText()), p.id;
	}
	get name() {
		return this.project?.data.name ?? ge(v.get(this.single)?.name ?? "");
	}
	get groups() {
		return me.map((e) => ({
			...e,
			folder: this.project ? M(this.folder, e.folder)?.id ?? null : null
		}));
	}
	get dirty() {
		return !!this.project?.dirty || [...this.#e.values()].some((e) => e.dirty);
	}
	relative(e) {
		let t = v.ancestors(e), n = t.findIndex((e) => e.id === this.folder);
		return n < 0 ? null : t.slice(n + 1).map((e) => e.name).join("/");
	}
	nodeAt(e) {
		let t = this.folder;
		for (let n of String(e).split("/").filter(Boolean)) if (t = M(t, n)?.id, !t) return null;
		return v.get(t);
	}
	kindOf(e) {
		let t = he(e);
		return t === n.schema ? "schemas" : t === n.window ? "windows" : null;
	}
	nameOf(e, t) {
		return Object.entries(this.project?.data[e] ?? {}).find(([, e]) => e === t)?.[0] ?? null;
	}
	async doc(e) {
		if (this.#e.has(e)) return this.#e.get(e);
		let t = this.single ? v.get(this.single) : this.nodeAt(e);
		if (!t) throw Error(j("ws.missingFile", { path: e }));
		let n = await v.read(t.id), r = this.kindOf(t.name) === "windows" ? d.parse(n) : l.parse(n);
		return this.#e.set(e, r), this.#n(r, t.id), r;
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
		if (!t || !v.exists(t)) throw Error(j("ws.gone"));
		await v.write(t, e.toText()), e.markSaved();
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
			for (let r of v.children(n)) if (r.type === "folder") t(r.id);
			else {
				let t = this.kindOf(r.name);
				t && e[t].set(this.relative(r.id), r);
			}
		};
		for (let e of this.groups) e.folder && t(e.folder);
		this.project.edit("sync", (t) => {
			for (let n of ["schemas", "windows"]) {
				let r = new Set(e[n].keys());
				for (let [e, i] of Object.entries(t[n])) r.has(i) || delete t[n][e];
				let i = new Set(Object.values(t[n]));
				for (let [r, a] of e[n]) {
					if (i.has(r)) continue;
					let e = ge(a.name);
					for (let r = 2; e in t[n]; r++) e = `${ge(a.name)} ${r}`;
					t[n][e] = r;
				}
			}
			t.main && !(t.main in t.windows) && (t.main = Object.keys(t.windows)[0] ?? null), t.main ||= Object.keys(t.windows)[0] ?? null;
		}, { record: !1 });
	}
	async createElement(e, t, n) {
		let r = me.find((t) => t.key === e), i = String(n).trim() || (e === "schemas" ? "schema" : "finestra");
		if (i in this.project.data[e]) throw Error(j("ws.nameTaken", { name: i }));
		let a = v.uniqueName(t, `${i}.${r.ext}`), o = v.create(t, {
			type: "file",
			name: a
		}), s = e === "schemas" ? l.create(i) : d.create(i);
		await v.write(o.id, s.toText());
		let c = this.relative(o.id);
		return this.project.setElement(e, i, c), await this.save(this.project), this.emit("change"), c;
	}
	createFolder(e, t) {
		let n = v.create(e, {
			type: "folder",
			name: v.uniqueName(e, String(t).trim() || j("ws.newFolder"))
		});
		return this.emit("change"), n.id;
	}
	async rename(e, t) {
		let n = v.get(e);
		if (n) {
			if (n.type === "folder") {
				let n = this.relative(e);
				v.rename(e, String(t).trim()), await this.#i(n, this.relative(e));
			} else {
				let r = this.kindOf(n.name), i = this.relative(e), a = String(t).trim();
				if (r) {
					let t = this.nameOf(r, i);
					if (a !== t && a in this.project.data[r]) throw Error(j("ws.nameTaken", { name: a }));
					v.rename(e, `${a}.${he(n.name)}`);
					let o = this.#e.get(i);
					o && (this.#e.delete(i), this.#e.set(this.relative(e), o)), this.project.renameElement(r, t, a, this.relative(e)), await this.save(this.project);
				} else v.rename(e, a);
			}
			this.emit("change");
		}
	}
	async move(e, t) {
		let n = this.relative(e);
		v.move(e, t), await this.#i(n, this.relative(e)), this.emit("change");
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
		if (!v.get(e)) return;
		let t = this.relative(e);
		v.trash([e]);
		for (let e of [...this.#e.keys()]) (e === t || e.startsWith(`${t}/`)) && this.#e.delete(e);
		await this.#r(), await this.save(this.project), this.emit("change");
	}
};
function M(e, t) {
	return v.children(e).find((e) => e.name.toLowerCase() === String(t).toLowerCase()) ?? null;
}
// src/logicstudio/explorer.js
var ve = class {
	el;
	#e;
	#t = /* @__PURE__ */ new Set();
	#n = null;
	constructor(e) {
		this.#e = e, this.el = y("div", {
			class: "ls-tree",
			role: "tree",
			"aria-label": j("left.project")
		}), this.el.addEventListener("contextmenu", (e) => e.preventDefault());
	}
	render() {
		let e = this.#e.ws;
		if (!e) {
			this.el.replaceChildren(y("p", { class: "ls-empty" }, j("explorer.none")));
			return;
		}
		let t = y("div", { class: "ls-tree-h" }, y("span", { class: "ls-fico" }, b("blocks")), y("b", {}, e.name), e.project ? y("button", {
			type: "button",
			class: "ls-icon-btn",
			title: j("tb.map"),
			onclick: () => this.#e.openMap()
		}, b("grid")) : null);
		if (!e.project) {
			let n = v.get(e.single);
			this.el.replaceChildren(t, this.#o(n, "schemas", 0));
			return;
		}
		let n = [t];
		for (let t of e.groups) {
			if (!t.folder) continue;
			let e = this.#r(t.folder, t.key);
			n.push(y("div", {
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
			}, y("span", {}, j(`group.${t.key}`)), y("span", { class: "n" }, String(e)), y("button", {
				type: "button",
				class: "ls-icon-btn",
				title: j(`explorer.new.${t.key}`),
				onclick: () => this.create(t.key, t.folder)
			}, b("plus")))), this.#m(n.at(-1), t.folder, t.key), n.push(...this.#a(t.folder, t.key, 1));
		}
		this.el.replaceChildren(...n);
	}
	#r(e, t) {
		let n = 0;
		for (let r of v.children(e)) n += r.type === "folder" ? this.#r(r.id, t) : +!!this.#i(r, t);
		return n;
	}
	#i(e, t) {
		let n = this.#e.ws.kindOf(e.name);
		return t === "resources" ? !n : n === t;
	}
	#a(e, t, n) {
		let r = [], i = v.children(e).sort((e, t) => e.type === t.type ? e.name.localeCompare(t.name) : e.type === "folder" ? -1 : 1);
		for (let e of i) if (e.type === "folder") {
			let i = this.#t.has(e.id), a = y("div", {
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
			}, y("span", { class: "chev" }, i ? "▾" : "▸"), b(i ? "folderOpen" : "folder"), y("span", { class: "nm" }, e.name));
			this.#p(a, e), this.#m(a, e.id, t), r.push(a), i && r.push(...this.#a(e.id, t, n + 1));
		} else this.#i(e, t) && r.push(this.#o(e, t, n));
		return r;
	}
	#o(e, t, n) {
		let r = this.#e.ws, i = r.single ? e.name : r.relative(e.id), a = r.project && t !== "resources" ? r.nameOf(t, i) ?? e.name : e.name, o = t === "windows" && r.project?.data.main === a, s = t === "windows" && r.project?.data.entrypoints?.[a], c = r.loaded(i), l = t === "schemas" ? "blocks" : t === "windows" ? "window" : "file", u = y("div", {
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
				name: a
			}),
			onkeydown: (n) => this.#c(n, {
				group: t,
				node: e,
				path: i,
				name: a
			})
		}, b(l), y("span", { class: "nm" }, a), c?.dirty ? y("span", {
			class: "dot",
			title: j("explorer.unsaved")
		}) : null, o ? y("span", {
			class: "star",
			title: j("explorer.main")
		}, "★") : null, s ? y("span", {
			class: "ep",
			title: j(`entry.${s.kind}`)
		}, b("link")) : null);
		return r.single || this.#p(u, e), u;
	}
	#s(e, t, n) {
		e === "resources" ? ue(n) : this.#e.openElement(e, t);
	}
	#c(e, t) {
		if (e.key === "Enter") e.preventDefault(), t.node.type === "folder" ? e.target.click() : this.#s(t.group, t.path, t.node);
		else if (e.key === "F2") e.preventDefault(), this.#d(t.node, t.name);
		else if (e.key === "Delete") e.preventDefault(), this.#f(t.node, t.name);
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
			label: j(`explorer.new.${t}`),
			icon: t === "schemas" ? "blocks" : "window",
			action: () => this.create(t, l)
		}), c.push({
			label: j("explorer.newFolder"),
			icon: "folderPlus",
			action: () => this.#u(l)
		})), r?.type === "file" && (c.push({
			label: j("explorer.open"),
			icon: "open",
			action: () => this.#s(t, i, r)
		}), t === "windows" && s.project.data.main !== a && c.push({
			label: j("explorer.makeMain"),
			icon: "star",
			action: () => {
				s.project.setMain(a), s.save(s.project), this.render();
			}
		})), r && !o && (c.length && c.push("-"), c.push({
			label: j("explorer.rename"),
			icon: "pencil",
			shortcut: "F2",
			action: () => this.#d(r, a)
		}), c.push({
			label: j("explorer.remove"),
			icon: "trash",
			danger: !0,
			shortcut: "Canc",
			action: () => this.#f(r, a)
		})), c.length && c.push("-"), c.push({
			label: j("menu.docs"),
			icon: "help",
			action: () => this.#e.showDoc({
				schemas: "ide/schemas",
				windows: "ide/windows"
			}[t] ?? "ide/projects")
		}), C(e.clientX, e.clientY, c);
	}
	async create(e, t = null) {
		t ??= this.#e.ws?.groups.find((t) => t.key === e)?.folder ?? null;
		let n = this.#e.ws, r = await S(this.#e.win, {
			icon: e === "schemas" ? "blocks" : "window",
			title: j(`explorer.new.${e}`),
			fields: [{
				name: "name",
				label: j("explorer.name"),
				value: "",
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: j("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: j("common.create"),
				primary: !0
			}],
			validate: (t) => String(t.name).trim() in n.project.data[e] ? j("ws.nameTaken", { name: String(t.name).trim() }) : !0
		});
		if (r?.button === "ok") try {
			let i = await n.createElement(e, t, r.values.name);
			this.#t.add(t), this.render(), this.#e.openElement(e, i);
		} catch (e) {
			S(this.#e.win, {
				icon: "error",
				title: j("explorer.failed"),
				text: e.message
			});
		}
	}
	async #u(e) {
		let t = await S(this.#e.win, {
			icon: "folderPlus",
			title: j("explorer.newFolder"),
			fields: [{
				name: "name",
				label: j("explorer.name"),
				value: j("ws.newFolder"),
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: j("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: j("common.create"),
				primary: !0
			}]
		});
		if (t?.button !== "ok") return;
		let n = this.#e.ws.createFolder(e, t.values.name);
		this.#t.add(e), this.#n = n, this.render();
	}
	async #d(e, t) {
		let n = await S(this.#e.win, {
			icon: "pencil",
			title: j("explorer.rename"),
			fields: [{
				name: "name",
				label: j("explorer.name"),
				value: t ?? e.name,
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: j("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: j("explorer.rename"),
				primary: !0
			}]
		});
		if (n?.button === "ok") try {
			await this.#e.ws.rename(e.id, n.values.name);
			for (let e of this.#e.tabs) e.doc && (e.path = this.#e.ws.relative(this.#e.ws.fileOf(e.doc)) ?? e.path);
			this.#e.renderTabs();
		} catch (e) {
			S(this.#e.win, {
				icon: "error",
				title: j("explorer.failed"),
				text: e.message
			});
		}
	}
	async #f(e, t) {
		if (await S(this.#e.win, {
			icon: "warning",
			title: j(e.type === "folder" ? "explorer.removeFolder" : "explorer.removeItem", { name: t ?? e.name }),
			text: j(e.type === "folder" ? "explorer.removeFolderText" : "explorer.removeItemText"),
			buttons: ["cancel", {
				value: "ok",
				label: j("explorer.remove"),
				danger: !0
			}]
		}) !== "ok") return;
		let n = this.#e.ws.relative(e.id);
		for (let e of [...this.#e.tabs]) e.path && (e.path === n || e.path.startsWith(`${n}/`)) && (e.view.destroy?.(), this.#e.tabs.splice(this.#e.tabs.indexOf(e), 1));
		await this.#e.ws.remove(e.id), this.#e.tabs.some((e) => e.key === this.#e.active) || this.#e.show("home"), this.#e.renderTabs();
	}
	#p(e, t) {
		e.addEventListener("dragstart", (e) => {
			e.dataTransfer.setData("application/x-logicstudio-node", t.id), e.dataTransfer.effectAllowed = "move";
		});
	}
	#m(e, t, n) {
		e.addEventListener("dragover", (t) => {
			t.dataTransfer.types.includes("application/x-logicstudio-node") && (t.preventDefault(), e.classList.add("drop"));
		}), e.addEventListener("dragleave", () => e.classList.remove("drop")), e.addEventListener("drop", async (r) => {
			e.classList.remove("drop");
			let i = r.dataTransfer.getData("application/x-logicstudio-node");
			if (!i || i === t) return;
			r.preventDefault();
			let a = v.get(i), o = this.#e.ws;
			if (!a || a.type === "file" && !this.#i(a, n) || v.isInside(t, i)) return;
			let s = o.groups.find((e) => e.key === n)?.folder;
			if (v.isInside(i, s)) try {
				await o.move(i, t), this.#t.add(t);
				for (let e of this.#e.tabs) e.doc && (e.path = o.relative(o.fileOf(e.doc)) ?? e.path);
				this.render();
			} catch (e) {
				S(this.#e.win, {
					icon: "error",
					title: j("explorer.failed"),
					text: e.message
				});
			}
		});
	}
}, ye = /* @__PURE__ */ "value.constMath.constPhysics.constAstro.logic.math.text.object.list.matrix.units.signal.geometry.trig.functions.integrals.analysis.time.console.schema.ui.lilos.net.hardware.db.exception.program.draw.other".split("."), be = [
	"text",
	"values",
	"commands",
	"containers",
	"charts",
	"draw",
	"other"
], N = "application/x-logicstudio-item", xe = {
	blocks: {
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
		other: "more"
	},
	components: {
		text: "text",
		values: "slider",
		commands: "press",
		containers: "group",
		charts: "chart",
		draw: "pencil",
		other: "more"
	}
};
function Se(e, t) {
	let n = [];
	for (let r of e.catalog?.packages ?? []) for (let e of t === "blocks" ? r.blocks : r.components) e.role !== "component" && (e.obsolete || n.push({
		def: e,
		pack: r
	}));
	return n;
}
function P(e, t, n) {
	return !n || e.label(t).toLowerCase().includes(n) || t.type.toLowerCase().includes(n) || (t.glyph ?? "").toLowerCase() === n;
}
var Ce = (e, t) => (t === "blocks" ? ye : be).includes(e.category) ? e.category : "other";
function we(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = Ce(r.def, t);
		(n.get(e) ?? n.set(e, []).get(e)).push(r);
	}
	return (t === "blocks" ? ye : be).filter((e) => n.has(e)).map((e) => ({
		cat: e,
		items: n.get(e)
	}));
}
function Te(e, t) {
	if (!t.some((e) => e.def.subcategory)) return null;
	let n = /* @__PURE__ */ new Map();
	return t.forEach((t, r) => {
		let i = t.def.subcategory, a = i?.id ?? "~other";
		n.has(a) || n.set(a, {
			id: a,
			label: i ? e.label(i) : j("palette.otherSub"),
			order: i ? i.order ?? Infinity : Infinity,
			first: i ? r : Infinity,
			items: []
		}), n.get(a).items.push(t);
	}), [...n.values()].sort((e, t) => e.order - t.order || e.first - t.first);
}
var Ee = (e) => (t, n) => e.label(t.def).localeCompare(e.label(n.def)), F = (e, t) => j(`cat.${e}.${t}`);
function De(e, t, n) {
	let r = () => e.current?.view;
	return t.addEventListener("click", () => r()?.place?.(n)), t.addEventListener("dragstart", (e) => {
		e.dataTransfer.setData(N, n.type), e.dataTransfer.effectAllowed = "copy";
	}), t.addEventListener("contextmenu", (i) => {
		i.preventDefault();
		let a = t.getBoundingClientRect();
		C(i.clientX || a.left + 24, i.clientY || a.bottom, [{
			label: j("palette.add"),
			icon: "plus",
			disabled: !r()?.place,
			action: () => r()?.place?.(n)
		}, {
			label: j("menu.docs"),
			icon: "help",
			shortcut: "F1",
			action: () => e.showDoc(n.type)
		}]);
	}), t.addEventListener("keydown", (t) => {
		t.key === "F1" && (t.preventDefault(), t.stopPropagation(), e.showDoc(n.type));
	}), t;
}
// src/logicstudio/palette.js
var Oe = "logicstudio.palette", ke = class {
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
	constructor(e) {
		this.#n = e, this.#t = y("input", {
			type: "search",
			class: "ls-search",
			placeholder: j("palette.search"),
			"aria-label": j("palette.search")
		}), this.#t.addEventListener("input", () => {
			this.#r = this.#t.value.trim().toLowerCase(), this.#a.clear(), this.render();
		});
		let t = D.get(Oe, {}) ?? {};
		for (let e of ["blocks", "components"]) Array.isArray(t[e]) && t[e].filter((e) => typeof e == "string").forEach((t) => this.#i[e].add(t));
		this.#e = y("div", { class: "ls-pal-list" }), this.el = y("div", { class: "ls-pal" }, this.#t, this.#e);
	}
	get kind() {
		return this.#n.current?.kind === "window" ? "components" : "blocks";
	}
	#o() {
		return this.#r ? this.#a : this.#i[this.kind];
	}
	#s(e, t) {
		let n = this.#o();
		for (let r of e) t ? n.add(r) : n.delete(r);
		if (!this.#r) try {
			D.set(Oe, {
				blocks: [...this.#i.blocks],
				components: [...this.#i.components]
			});
		} catch {}
		this.render();
	}
	#c(e, t, n) {
		let r = this.#n;
		return De(r, y("button", {
			type: "button",
			class: `ls-pal-it cat-${e.category}${n ? " nested" : ""}`,
			draggable: !0,
			title: `${e.type} · ${t.name} ${t.version}`,
			disabled: !r.current?.view?.place
		}, b(e.icon ?? "blocks"), y("span", {}, r.label(e))), e);
	}
	render() {
		let e = this.#n, t = this.kind, n = this.#r, r = we(Se(e, t).filter(({ def: t }) => P(e, t, n)), t), i = [], a = this.#o(), o = r.map((e) => e.cat), s = Ee(e);
		for (let { cat: n, items: c } of r) {
			let r = a.has(n), l = y("button", {
				type: "button",
				class: `ls-pal-cat cat-${n}${r ? " folded" : ""}`,
				"aria-expanded": String(!r),
				title: j(r ? "palette.expand" : "palette.collapse"),
				onclick: () => this.#s([n], !r)
			}, y("span", {
				class: "tw",
				"aria-hidden": "true"
			}, r ? "▸" : "▾"), y("i", { class: "sw" }), y("span", { class: "nm" }, F(t, n)), y("span", { class: "n" }, String(c.length)));
			if (l.addEventListener("contextmenu", (e) => {
				e.preventDefault();
				let t = l.getBoundingClientRect();
				C(e.clientX || t.left + 24, e.clientY || t.bottom, [
					{
						label: j(r ? "palette.expand" : "palette.collapse"),
						icon: r ? "plus" : "minus",
						action: () => this.#s([n], !r)
					},
					{
						label: j("palette.collapseAll"),
						disabled: o.every((e) => a.has(e)),
						action: () => this.#s(o, !0)
					},
					{
						label: j("palette.expandAll"),
						disabled: !o.some((e) => a.has(e)),
						action: () => this.#s(o, !1)
					}
				]);
			}), i.push(l), r) continue;
			let u = Te(e, c);
			if (!u) {
				for (let { def: e, pack: t } of c.sort(s)) i.push(this.#c(e, t, !1));
				continue;
			}
			let d = u.map((e) => `${n}/${e.id}`);
			for (let e of u) {
				let t = `${n}/${e.id}`, r = a.has(t), o = y("button", {
					type: "button",
					class: `ls-pal-sub cat-${n}${r ? " folded" : ""}`,
					"aria-expanded": String(!r),
					title: j(r ? "palette.expand" : "palette.collapse"),
					onclick: () => this.#s([t], !r)
				}, y("span", {
					class: "tw",
					"aria-hidden": "true"
				}, r ? "▸" : "▾"), y("span", { class: "nm" }, e.label), y("span", { class: "n" }, String(e.items.length)));
				if (o.addEventListener("contextmenu", (e) => {
					e.preventDefault();
					let n = o.getBoundingClientRect();
					C(e.clientX || n.left + 24, e.clientY || n.bottom, [
						{
							label: j(r ? "palette.expand" : "palette.collapse"),
							icon: r ? "plus" : "minus",
							action: () => this.#s([t], !r)
						},
						{
							label: j("palette.collapseSubs"),
							disabled: d.every((e) => a.has(e)),
							action: () => this.#s(d, !0)
						},
						{
							label: j("palette.expandSubs"),
							disabled: !d.some((e) => a.has(e)),
							action: () => this.#s(d, !1)
						}
					]);
				}), i.push(o), !r) for (let { def: t, pack: n } of e.items.sort(s)) i.push(this.#c(t, n, !0));
			}
		}
		i.length || i.push(y("p", { class: "ls-empty" }, e.engineError ? j("palette.noEngine") : j(n ? "palette.noMatch" : "palette.empty"))), this.#e.replaceChildren(...i);
	}
}, Ae = "logicstudio.prefs", je = {
	palette: "window",
	iconSize: "m",
	names: !0,
	onTop: !0,
	autoOpen: !0,
	autoPanels: !0,
	portValues: !0,
	linkValues: !0,
	linkArrows: !0,
	typeColors: {}
}, Me = {
	palette: (e) => e === "panel" || e === "window",
	iconSize: (e) => e === "s" || e === "m" || e === "l",
	names: (e) => typeof e == "boolean",
	onTop: (e) => typeof e == "boolean",
	autoOpen: (e) => typeof e == "boolean",
	autoPanels: (e) => typeof e == "boolean",
	portValues: (e) => typeof e == "boolean",
	linkValues: (e) => typeof e == "boolean",
	linkArrows: (e) => typeof e == "boolean",
	typeColors: (e) => !!e && typeof e == "object" && !Array.isArray(e) && Object.entries(e).every(([e, t]) => e in i && typeof t == "string" && /^#[0-9a-f]{6}$/i.test(t))
}, I = {
	get() {
		let e = D.get(Ae, {}) ?? {}, t = { ...je };
		for (let [n, r] of Object.entries(Me)) r(e[n]) && (t[n] = e[n]);
		return t;
	},
	set(e) {
		let t = { ...this.get() };
		for (let [n, r] of Object.entries(e)) Me[n]?.(r) && (t[n] = r);
		try {
			D.set(Ae, t);
		} catch {}
		return t;
	}
}, L = "logicstudio.paletteWindow", Ne = /^[a-zA-Z]{1,40}$/;
function Pe() {
	let e = D.get(L, {}) ?? {}, t = (e, t, n) => Number.isFinite(e) && e >= t && e <= n ? e : null;
	return {
		x: t(e.x, -1e4, 1e5),
		y: t(e.y, -1e4, 1e5),
		w: t(e.w, 240, 2e3),
		h: t(e.h, 260, 2e3),
		page: {
			blocks: Ne.test(e.page?.blocks ?? "") ? e.page.blocks : null,
			components: Ne.test(e.page?.components ?? "") ? e.page.components : null
		}
	};
}
var Fe = (e) => {
	let t = [...e].length;
	return t > 3 ? "gl long" : t === 1 ? "gl one" : "gl";
}, Ie = class {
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
	constructor(e) {
		this.#e = e;
		let t = Pe();
		this.#o = t.page, this.saved = t, this.win = new h({
			title: j("left.blocks"),
			subtitle: j("app.name"),
			icon: "blocks",
			width: t.w ?? 340,
			height: t.h ?? 560,
			minWidth: 240,
			minHeight: 260,
			maximizable: !1,
			onTop: I.get().onTop
		}), this.#n = y("input", {
			type: "search",
			class: "ls-pw-q",
			"aria-label": j("palette.search")
		}), this.#n.addEventListener("input", () => {
			this.#s = this.#n.value, this.#f();
		}), this.#n.addEventListener("keydown", (e) => this.#u(e)), this.#r = y("div", {
			class: "ls-pw-scope",
			"aria-live": "polite"
		}), this.#i = y("div", { class: "ls-pw-nav" }), this.#a = y("div", { class: "ls-pw-body" }), this.#a.addEventListener("keydown", (e) => this.#d(e)), this.#t = y("div", { class: "ls lgc-scope ls-pw" }, y("label", { class: "ls-pw-search" }, b("search"), this.#n), this.#r, this.#i, this.#a, y("div", { class: "ls-pw-foot" }, j("pw.foot"))), this.win.body.append(this.#t), this.win.el.addEventListener("keydown", (e) => {
			e.altKey && e.key === "ArrowLeft" && this.#o[this.#c] ? (e.preventDefault(), this.#l(null)) : (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" ? (e.preventDefault(), this.#n.focus(), this.#n.select()) : (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b" && (e.preventDefault(), this.win.emit("close"));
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
			D.set(L, t);
		} catch {}
	}
	applyPrefs() {
		let e = I.get();
		E(this.#t, e.typeColors), this.#t.classList.remove("s", "m", "l"), this.#t.classList.add(e.iconSize), this.#t.classList.toggle("no-names", !e.names), this.win.onTop = e.onTop;
	}
	render() {
		let e = this.#e.current?.kind === "window" ? "components" : "blocks";
		e !== this.#c && (this.#c = e, this.#s = ""), this.win.setTitle(j(e === "blocks" ? "left.blocks" : "left.components"), j("app.name")), this.#f();
	}
	#l(e, t = !1) {
		this.#o[this.#c] = e, t || (this.#s = ""), this.#f(), this.#n.focus({ preventScroll: !0 });
		try {
			D.set(L, {
				...D.get(L, {}),
				page: this.#o
			});
		} catch {}
	}
	#u(e) {
		if (e.key === "Escape") this.#s ? (e.preventDefault(), e.stopPropagation(), this.#s = "", this.#f()) : this.#o[this.#c] && (e.preventDefault(), e.stopPropagation(), this.#l(null));
		else if (e.key === "Backspace" && !this.#n.value && this.#o[this.#c]) e.preventDefault(), this.#l(null);
		else if (e.key === "ArrowDown") {
			let t = this.#a.querySelector(".ls-pw-tile:not(:disabled), .ls-pw-grp");
			t && (e.preventDefault(), t.focus());
		} else if (e.key === "Enter") {
			let t = this.#a.querySelector(".ls-pw-tile:not(:disabled), .ls-pw-grp");
			t && (e.preventDefault(), t.click());
		}
	}
	#d(e) {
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
	#f() {
		let e = this.#e, t = this.#c, n = Se(e, t), r = we(n, t), i = this.#o[t];
		i && !r.some((e) => e.cat === i) && (i = null);
		let a = i ? r.find((e) => e.cat === i) : null, o = this.#s.trim().toLowerCase(), s = a ? F(t, a.cat) : "";
		this.#n.value !== this.#s && (this.#n.value = this.#s), this.#n.placeholder = a ? j("pw.searchIn", { group: s }) : j(t === "blocks" ? "pw.searchAllBlocks" : "pw.searchAllComponents"), this.#r.replaceChildren(a ? j("pw.scopeGroup", { group: s }) : j("pw.scopeAll")), a ? this.#i.replaceChildren(y("button", {
			type: "button",
			class: "ls-pw-back",
			title: `${j("pw.groups")} (Alt+←)`,
			onclick: () => this.#l(null)
		}, b("arrowLeft"), y("span", {}, j("pw.groups"))), y("span", {
			class: "ls-pw-crumb",
			"aria-hidden": "true"
		}, "/"), y("i", { class: `ls-pw-sw cat-${a.cat}` }), y("b", {}, s), y("span", { class: "n" }, String(a.items.length))) : this.#i.replaceChildren(y("b", {}, j(t === "blocks" ? "left.blocks" : "left.components")), y("span", { class: "n" }, j("pw.count", {
			groups: r.length,
			items: n.length
		})));
		let c = [], l = Ee(e), u = (e) => y("div", { class: "ls-pw-tiles" }, ...e.sort(l).map(({ def: e, pack: t }) => this.#p(e, t)));
		if (!n.length) c.push(y("p", { class: "ls-empty" }, e.engineError ? j("palette.noEngine") : j("palette.empty")));
		else if (!a && !o) c.push(y("div", { class: "ls-pw-groups" }, ...r.map(({ cat: e, items: n }) => y("button", {
			type: "button",
			class: `ls-pw-grp cat-${e}`,
			onclick: () => this.#l(e)
		}, y("span", { class: "gi" }, b(xe[t][e] ?? "more")), y("span", { class: "nm" }, F(t, e)), y("span", { class: "n" }, String(n.length))))));
		else if (a) {
			let t = a.items.filter(({ def: t }) => P(e, t, o)), n = Te(e, t);
			if (n) for (let e of n) c.push(y("div", { class: "ls-pw-sec sub" }, y("span", { class: "nm" }, e.label), y("span", { class: "n" }, String(e.items.length)))), c.push(u(e.items));
			else t.length && c.push(u(t));
			if (o && !t.length && c.push(y("p", { class: "ls-empty" }, j("pw.noMatchIn", {
				q: this.#s.trim(),
				group: s
			}))), o) {
				let t = r.filter((e) => e !== a).reduce((t, n) => t + n.items.filter(({ def: t }) => P(e, t, o)).length, 0);
				t && c.push(y("div", { class: "ls-pw-more" }, y("span", {}, j("pw.alsoElsewhere", { n: t })), y("button", {
					type: "button",
					onclick: () => this.#l(null, !0)
				}, b("search"), j("pw.searchEverywhere"))));
			}
		} else {
			for (let { cat: n, items: i } of r) {
				let r = i.filter(({ def: t }) => P(e, t, o));
				r.length && (c.push(y("div", { class: `ls-pw-sec cat-${n}` }, y("i", { class: "ls-pw-sw" }), y("span", { class: "nm" }, F(t, n)), y("span", { class: "n" }, String(r.length)), y("button", {
					type: "button",
					class: "ls-pw-open",
					onclick: () => this.#l(n, !0)
				}, j("pw.open")))), c.push(u(r)));
			}
			c.length || c.push(y("p", { class: "ls-empty" }, j("pw.noMatch", { q: this.#s.trim() })));
		}
		this.#a.replaceChildren(...c);
	}
	#p(e, t) {
		let n = this.#e, r = n.label(e);
		return De(n, y("button", {
			type: "button",
			class: `ls-pw-tile cat-${e.category}`,
			draggable: !0,
			title: `${r}\n${e.type} · ${t.name} ${t.version}`,
			"aria-label": r,
			disabled: !n.current?.view?.place
		}, y("span", {
			class: "ic",
			"aria-hidden": "true"
		}, e.glyph ? y("span", { class: Fe(e.glyph) }, e.glyph) : b(e.icon ?? "blocks")), y("span", {
			class: "nm",
			"aria-hidden": "true"
		}, r)), e);
	}
}, Le = [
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
	"create-app",
	"formats",
	"shortcuts",
	"docs"
], Re = [
	"logicstudio-core",
	"logicstudio-collections",
	"logicstudio-constants",
	"logicstudio-units",
	"logicstudio-signals",
	"logicstudio-solid",
	"logicstudio-plane",
	"logicstudio-trig",
	"logicstudio-functions",
	"logicstudio-integrals",
	"logicstudio-numeric",
	"logicstudio-lilos",
	"logicstudio-net",
	"logicstudio-hardware",
	"logicstudio-db",
	"logicstudio-mongodb",
	"logicstudio-redis",
	"logicstudio-influxdb",
	"logicstudio-elasticsearch",
	"logicstudio-ui",
	"logicstudio-charts",
	"logicstudio-engine"
], R = /^[a-z][a-z0-9]*\.[a-zA-Z][a-zA-Z0-9]{0,40}$/, ze = /^[a-z][a-z0-9-]{0,40}$/, Be = /^[a-z][a-z0-9-]{0,40}$/, Ve = /* #__PURE__ */ Object.assign({
	"./docs/en/blocks.md": () => import("./blocks-G-ZBrG7Z.js").then((e) => e.default),
	"./docs/en/components.md": () => import("./components-BrZ2cHdl.js").then((e) => e.default),
	"./docs/en/consoles.md": () => import("./consoles-OPrYi-E5.js").then((e) => e.default),
	"./docs/en/create-app.md": () => import("./create-app-CRbWsQo-.js").then((e) => e.default),
	"./docs/en/docs.md": () => import("./docs-DxNpu0lL.js").then((e) => e.default),
	"./docs/en/formats.md": () => import("./formats-3cPRBr1H.js").then((e) => e.default),
	"./docs/en/groups.md": () => import("./groups-zQ66OCC9.js").then((e) => e.default),
	"./docs/en/index.md": () => import("./en-DiyyoCu0.js").then((e) => e.default),
	"./docs/en/linked-settings.md": () => import("./linked-settings-BoL3MfII.js").then((e) => e.default),
	"./docs/en/links.md": () => import("./links-C8NayyXY.js").then((e) => e.default),
	"./docs/en/projects.md": () => import("./projects-vuf7yBz0.js").then((e) => e.default),
	"./docs/en/run.md": () => import("./run-ChR9S4VC.js").then((e) => e.default),
	"./docs/en/schemas.md": () => import("./schemas-D_9U8rEO.js").then((e) => e.default),
	"./docs/en/shortcuts.md": () => import("./shortcuts-bqKTyhMt.js").then((e) => e.default),
	"./docs/en/windows.md": () => import("./windows-BC1tD0ex.js").then((e) => e.default),
	"./docs/it/blocks.md": () => import("./blocks-CFe1x01l.js").then((e) => e.default),
	"./docs/it/components.md": () => import("./components-Djrd_QM7.js").then((e) => e.default),
	"./docs/it/consoles.md": () => import("./consoles-nt7YbHJi.js").then((e) => e.default),
	"./docs/it/create-app.md": () => import("./create-app-WhRNiOCx.js").then((e) => e.default),
	"./docs/it/docs.md": () => import("./docs-BoJfU0Cq.js").then((e) => e.default),
	"./docs/it/formats.md": () => import("./formats-DUJWkTNI.js").then((e) => e.default),
	"./docs/it/groups.md": () => import("./groups-CADH66vy.js").then((e) => e.default),
	"./docs/it/index.md": () => import("./it-DBNjeUkW.js").then((e) => e.default),
	"./docs/it/linked-settings.md": () => import("./linked-settings-bsCcCzKh.js").then((e) => e.default),
	"./docs/it/links.md": () => import("./links-5aQTGIp0.js").then((e) => e.default),
	"./docs/it/projects.md": () => import("./projects-BUlR2Iqi.js").then((e) => e.default),
	"./docs/it/run.md": () => import("./run-B8BejV-O.js").then((e) => e.default),
	"./docs/it/schemas.md": () => import("./schemas-IAjVKA-_.js").then((e) => e.default),
	"./docs/it/shortcuts.md": () => import("./shortcuts-CDPEpYlR.js").then((e) => e.default),
	"./docs/it/windows.md": () => import("./windows-CbWUK-u2.js").then((e) => e.default)
}), He = /* @__PURE__ */ new Map(), Ue = null;
function We() {
	return Ue ??= Promise.all(Le.map(async (e) => {
		for (let t of [
			A.lang,
			"en",
			"it"
		]) {
			let n = Ve[`./docs/${t}/${e}.md`];
			if (n) try {
				He.set(e, await n());
				return;
			} catch {}
		}
	})).catch(() => {
		Ue = null;
	}), Ue;
}
var Ge = (e) => He.get(e) ?? null, Ke = (e) => /^#\s+(.+)$/m.exec(e ?? "")?.[1]?.trim() ?? null, qe = class {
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
		this.#e = e, this.win = new h({
			title: j("docs.title"),
			icon: "help",
			width: 980,
			height: 680,
			minWidth: 560,
			minHeight: 360
		}), this.#i = y("button", {
			type: "button",
			class: "ls-doc-nav",
			title: j("docs.back"),
			"aria-label": j("docs.back"),
			onclick: () => this.#g(-1)
		}, b("arrowLeft")), this.#a = y("button", {
			type: "button",
			class: "ls-doc-nav",
			title: j("docs.forward"),
			"aria-label": j("docs.forward"),
			onclick: () => this.#g(1)
		}, b("arrowRight"));
		let t = y("button", {
			type: "button",
			class: "ls-doc-nav",
			title: j("docs.home"),
			"aria-label": j("docs.home"),
			onclick: () => this.go("ide/index")
		}, b("home"));
		this.#r = y("input", {
			type: "search",
			class: "ls-search",
			placeholder: j("docs.search"),
			"aria-label": j("docs.search")
		}), this.#r.addEventListener("input", () => {
			this.#l = this.#r.value.trim().toLowerCase(), this.#_();
		}), this.#r.addEventListener("keydown", (e) => {
			e.key === "Enter" && this.#t.querySelector("button.ls-doc-it")?.click();
		}), this.#t = y("nav", {
			class: "ls-doc-tree",
			"aria-label": j("docs.contents")
		}), this.#n = y("article", {
			class: "ls-doc-page lilos-md",
			tabIndex: 0
		}), this.win.body.append(y("div", { class: "ls ls-doc" }, y("div", { class: "ls-doc-side" }, y("div", { class: "ls-doc-bar" }, this.#i, this.#a, t), this.#r, this.#t), y("div", { class: "ls-doc-main" }, this.#n))), this.win.el.addEventListener("keydown", (e) => {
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
		await We();
		try {
			this.#o = await x.docIndex(A.lang);
		} catch {
			this.#o = [];
		}
		this.#_();
	}
	#f(e) {
		let t = String(e ?? "").trim();
		if (t.startsWith("ide/")) return ze.test(t.slice(4)) ? {
			pack: "ide",
			page: t.slice(4)
		} : null;
		if (R.test(t)) {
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
		return i !== void 0 || !Be.test(n) || !(r === "index" || ze.test(r) || R.test(r)) ? null : {
			pack: n,
			page: r
		};
	}
	#p = (e) => this.#f(e) ? () => this.go(e) : null;
	async #m(e, t) {
		this.#u = e, this.#i.disabled = this.#c <= 0, this.#a.disabled = this.#c >= this.#s.length - 1, this.#_();
		let n = null;
		if (e?.pack === "ide") {
			if (await We(), this.#u !== e) return;
			n = Ge(e.page);
		} else if (e?.pack) {
			this.#n.replaceChildren(y("p", { class: "ls-hint" }, j("docs.loading")));
			try {
				n = (await x.doc(e.pack, e.page, A.lang))?.markdown ?? null;
			} catch (t) {
				if (this.#u !== e) return;
				this.#n.replaceChildren(y("h1", {}, j("docs.title")), y("p", {}, j("docs.failed", { error: t.message })));
				return;
			}
		}
		this.#u === e && (n ? this.#n.replaceChildren(...re(n, { link: this.#p })) : this.#n.replaceChildren(...this.#h(e, t)), this.#n.parentElement.scrollTop = 0, this.win.setTitle(j("docs.title"), Ke(n) ?? t), this.#t.querySelector(".on")?.scrollIntoView?.({ block: "nearest" }));
	}
	#h(e, t) {
		let n = [y("h1", {}, j("docs.missingTitle"))], r = e?.page && (this.#e.blockDef(e.page) ?? this.#e.componentDef(e.page));
		return r ? (n.push(y("p", {}, j("docs.missingType", {
			name: this.#e.label(r),
			type: r.type
		}))), r.description && n.push(y("p", {}, this.#e.label({ label: r.description })))) : n.push(y("p", {}, j("docs.missing", { address: t }))), e?.pack && e.pack !== "ide" && e.page !== "index" && n.push(y("p", {}, y("a", {
			href: "#",
			onclick: (t) => {
				t.preventDefault(), this.go(e.pack);
			}
		}, j("docs.packIndex")))), n;
	}
	#g(e) {
		let t = this.#c + e;
		t < 0 || t >= this.#s.length || (this.#c = t, this.go(this.#s[t], { push: !1 }));
	}
	#_() {
		let e = this.#l, t = (...t) => !e || t.some((t) => String(t ?? "").toLowerCase().includes(e)), n = [], r = Le.filter((e) => Ge(e)).map((e) => ({
			address: `ide/${e}`,
			title: Ke(Ge(e)) ?? e,
			pack: "ide",
			page: e
		}));
		n.push({
			label: j("docs.ide"),
			items: r.filter((e) => t(e.title, e.page))
		});
		let i = [...this.#o ?? []].sort((e, t) => Je(e.pack) - Je(t.pack) || e.pack.localeCompare(t.pack));
		for (let e of i) {
			let r = [];
			e.pages.find((e) => e.page === "index") && r.push({
				address: e.pack,
				title: j("docs.overview"),
				pack: e.pack,
				page: "index",
				strong: !0
			});
			let i = e.pages.filter((e) => e.page !== "index" && !R.test(e.page)).sort((e, t) => e.title.localeCompare(t.title));
			for (let t of i) r.push({
				address: `${e.pack}/${t.page}`,
				title: t.title,
				pack: e.pack,
				page: t.page
			});
			let a = e.pages.filter((e) => R.test(e.page)).map((e) => ({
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
					heading: j(`cat.${n}.${e}`) ?? e,
					level: 1
				}), !t.some((e) => e.def?.subcategory)) {
					for (let e of t.sort(s)) r.push(c(e));
					continue;
				}
				let i = /* @__PURE__ */ new Map();
				t.forEach((e, t) => {
					let n = e.def?.subcategory, r = n?.id ?? "~other";
					i.has(r) || i.set(r, {
						label: n ? this.#e.label(n) : j("palette.otherSub"),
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
			o.push(y("div", { class: "ls-doc-group" }, e.label));
			for (let t of e.items) {
				if (t.heading) {
					o.push(y("div", { class: t.level === 2 ? "ls-doc-cat sub" : "ls-doc-cat" }, t.heading));
					continue;
				}
				let e = a && a.pack === t.pack && a.page === t.page;
				o.push(y("button", {
					type: "button",
					class: `ls-doc-it${e ? " on" : ""}${t.strong ? " strong" : ""}`,
					title: t.type ?? "",
					"aria-current": e ? "page" : null,
					onclick: () => this.go(t.address)
				}, t.title));
			}
		}
		this.#o === null ? o.push(y("p", { class: "ls-hint" }, j("docs.loading"))) : o.length || o.push(y("p", { class: "ls-hint" }, j("docs.noResults"))), this.#t.replaceChildren(...o);
	}
}, Je = (e) => {
	let t = Re.indexOf(e);
	return t < 0 ? Re.length : t;
};
function Ye(e, t = "ide/index") {
	let n = e.docsViewer;
	return (!n || n.closed) && (n = e.docsViewer = new qe(e), n.win.on("destroy", () => {
		e.docsViewer === n && (e.docsViewer = null);
	})), n.go(t), e.openWindow(n.win, "docs"), n;
}
function z(e, t, n) {
	return e.blockDef(t?.type)?.role === "component" ? (n?.(t))?.def?.type ?? t.type : t?.type ?? "ide/blocks";
}
function Xe(e, t) {
	return y("button", {
		type: "button",
		class: "ls-doc-q",
		title: `${j("menu.docs")} (F1)`,
		"aria-label": j("menu.docs"),
		onclick: () => e.showDoc(t)
	}, b("help"));
}
// src/logicstudio/schemaEditor.js
var Ze = class {
	el;
	canvas;
	doc;
	name;
	#e;
	#t = {
		maxBlocks: 200,
		maxLinks: 600
	};
	constructor(e, t, n) {
		this.#e = e, this.doc = t, this.name = n, this.canvas = new a({
			schema: t,
			catalog: e.catalog,
			lang: A.lang,
			componentOf: (e) => this.componentOf(e),
			labels: {
				error: j("port.error"),
				missing: j("block.missing"),
				run: j("group.run"),
				group: j("group.name"),
				blocks: j("group.blocks"),
				thread: j("group.thread"),
				collapse: j("group.collapse"),
				runOff: j("group.runOff")
			},
			...e.linkDisplay
		}), this.el = y("div", { class: "ls-editor ls-schema" }, this.canvas.el), this.canvas.on("select", () => {
			let t = this.canvas.selection;
			t.blocks.length + t.links.length + t.groups.length && e.reveal("right"), e.inspector.render(), e.refreshBar();
		}), this.canvas.on("open", ({ id: e }) => this.open(e)), this.canvas.on("contextmenu", (e) => this.#r(e)), this.canvas.on("linkDrop", (e) => this.#o(e)), this.canvas.on("view", () => e.renderStatus()), t.on("change", () => {
			e.inspector.render(), e.renderStatus();
		}), this.el.addEventListener("dragover", (e) => {
			e.dataTransfer.types.includes("application/x-logicstudio-item") && (e.preventDefault(), e.dataTransfer.dropEffect = "copy");
		}), this.el.addEventListener("drop", (t) => {
			let n = t.dataTransfer.getData(N), r = n && e.blockDef(n);
			r && (t.preventDefault(), this.place(r, this.canvas.toWorld(t.clientX, t.clientY)));
		}), this.#n(), requestAnimationFrame(() => {
			t.data.blocks.length && t.data.view?.zoom || this.canvas.fit();
		});
	}
	get selection() {
		return this.canvas.selection;
	}
	async #n() {
		let e = this.#e.ws;
		if (e?.project) {
			for (let t of Object.values(e.project.data.windows)) await e.doc(t).catch(() => null);
			this.canvas.refresh(!0);
		}
	}
	componentOf(e) {
		let t = this.#e.ws, n = t?.project?.data.windows[e.config.window], r = (n ? t.loaded(n) : null)?.find(e.config.component)?.node;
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
		this.canvas.destroy();
	}
	place(e, t = null) {
		return this.doc.data.blocks.length >= this.#t.maxBlocks ? (S(this.#e.win, {
			icon: "warning",
			title: j("limit.blocks", { n: this.#t.maxBlocks })
		}), null) : this.canvas.place(e, t);
	}
	setLimits(e) {
		this.#t = {
			...this.#t,
			...e
		};
	}
	statusText() {
		return j("status.schema", {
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
			label: j(`align.${e}`),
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
		let t = this.doc.block(e);
		if ((t && this.#e.blockDef(t.type))?.role === "component") {
			let e = this.#e.ws?.project?.data.windows[t.config.window];
			e && this.#e.openElement("windows", e);
		}
	}
	#r(e) {
		let t = [], n = this.canvas.selection;
		if (e.kind === "block") {
			let r = this.doc.block(e.id), i = this.#e.blockDef(r?.type);
			t.push({
				label: j("menu.duplicate"),
				icon: "copy",
				shortcut: "Ctrl+D",
				action: () => this.canvas.duplicateSelection()
			}), i?.role === "drawing" ? t.push({
				label: j("menu.editText"),
				icon: "pencil",
				disabled: this.canvas.readOnly,
				action: () => this.canvas.editText(e.id)
			}) : t.push({
				label: j("menu.label"),
				icon: "pencil",
				action: () => this.rename(e.id)
			}), i?.role !== "drawing" && t.push({
				label: j("menu.mirror"),
				icon: "mirror",
				disabled: this.canvas.readOnly,
				action: () => this.mirror()
			}), t.push(...this.#i(n.blocks)), n.blocks.length > 1 && !this.canvas.readOnly && t.push({
				label: j("tb.align"),
				icon: "cols",
				items: this.alignItems()
			}), i?.role === "component" && t.push({
				label: j("menu.openWindow"),
				icon: "window",
				action: () => this.open(e.id)
			}), t.push({
				label: j("menu.docs"),
				icon: "help",
				shortcut: "F1",
				action: () => this.#e.showDoc(z(this.#e, r, (e) => this.componentOf(e)))
			}), t.push("-"), t.push({
				label: j(n.blocks.length > 1 ? "menu.removeBlocks" : "menu.removeBlock", { n: n.blocks.length }),
				icon: "trash",
				danger: !0,
				shortcut: "Canc",
				action: () => this.canvas.removeSelection()
			});
		} else e.kind === "group" ? t.push(...this.#a(e.id)) : e.kind === "link" ? (t.push({
			label: j("menu.docs"),
			icon: "help",
			action: () => this.#e.showDoc("ide/links")
		}), t.push("-"), t.push({
			label: j("menu.removeLink"),
			icon: "trash",
			danger: !0,
			shortcut: "Canc",
			action: () => this.canvas.removeSelection()
		})) : (t.push({
			label: j("menu.addHere"),
			icon: "plus",
			action: () => this.#o({
				world: e.world,
				clientX: e.clientX,
				clientY: e.clientY
			})
		}), t.push({
			label: j("menu.selectAll"),
			shortcut: "Ctrl+A",
			action: () => this.canvas.selectAll()
		}), t.push({
			label: j("tb.fit"),
			icon: "fit",
			action: () => this.canvas.fit()
		}), t.push("-"), t.push({
			label: j("menu.docsSchema"),
			icon: "help",
			shortcut: "F1",
			action: () => this.#e.showDoc("ide/schemas")
		}));
		C(e.clientX, e.clientY, t);
	}
	labelTarget() {
		let e = this.canvas.selection.blocks, t = e.length === 1 ? this.doc.block(e[0]) : null;
		return t && this.#e.blockDef(t.type)?.role !== "drawing" ? t.id : null;
	}
	freeSelected() {
		return this.canvas.selection.blocks.filter((e) => !this.doc.groupOf(e));
	}
	#i(e) {
		if (this.canvas.readOnly) return [];
		let t = e.filter((e) => !this.doc.groupOf(e)), n = [];
		if (t.length) {
			n.push({
				label: j("group.make"),
				icon: "group",
				shortcut: "Ctrl+G",
				action: () => this.canvas.groupSelection()
			});
			let e = this.doc.groups;
			e.length && n.push({
				label: j("group.addTo"),
				icon: "group",
				items: e.map((e) => ({
					label: e.name,
					action: () => this.doc.addToGroup(e.id, t)
				}))
			});
		}
		return t.length < e.length && n.push({
			label: j("group.takeOut"),
			icon: "arrowLeft",
			action: () => this.doc.removeFromGroup(e)
		}), n;
	}
	#a(e) {
		let t = this.doc.group(e);
		if (!t) return [];
		let n = this.canvas.readOnly;
		return [
			{
				label: j(t.collapsed ? "group.expand" : "group.collapse"),
				icon: t.collapsed ? "plus" : "minus",
				disabled: n,
				action: () => this.doc.setGroup(e, { collapsed: !t.collapsed })
			},
			{
				label: j("group.rename"),
				icon: "pencil",
				disabled: n,
				action: () => this.renameGroup(e)
			},
			{
				label: j("group.threadToggle"),
				icon: t.thread ? "check" : "chip",
				disabled: n,
				action: () => this.doc.setGroup(e, { thread: !t.thread })
			},
			{
				label: j("menu.duplicate"),
				icon: "copy",
				shortcut: "Ctrl+D",
				disabled: n,
				action: () => this.canvas.duplicateSelection()
			},
			{
				label: j("group.ungroup"),
				icon: "group",
				shortcut: "Ctrl+Shift+G",
				disabled: n,
				action: () => this.canvas.ungroupSelection()
			},
			{
				label: j("menu.docs"),
				icon: "help",
				shortcut: "F1",
				action: () => this.#e.showDoc("ide/groups")
			},
			"-",
			{
				label: j("group.remove"),
				icon: "trash",
				danger: !0,
				shortcut: "Canc",
				disabled: n,
				action: () => this.canvas.removeSelection()
			}
		];
	}
	async renameGroup(e) {
		let t = this.doc.group(e), n = await S(this.#e.win, {
			icon: "pencil",
			title: j("group.rename"),
			fields: [{
				name: "name",
				label: j("inspector.name"),
				value: t?.name ?? "",
				maxLength: 80
			}],
			buttons: ["cancel", {
				value: "ok",
				label: j("common.ok"),
				primary: !0
			}]
		});
		n?.button === "ok" && String(n.values.name ?? "").trim() && this.doc.setGroup(e, { name: String(n.values.name) });
	}
	async rename(e) {
		let t = this.doc.block(e), n = await S(this.#e.win, {
			icon: "pencil",
			title: j("menu.label"),
			text: j("menu.labelText"),
			fields: [{
				name: "label",
				label: j("inspector.label"),
				value: t?.label ?? "",
				maxLength: 80
			}],
			buttons: ["cancel", {
				value: "ok",
				label: j("common.ok"),
				primary: !0
			}]
		});
		n?.button === "ok" && this.doc.setLabel(e, String(n.values.label ?? "").trim());
	}
	#o({ from: e = null, world: t, clientX: n, clientY: r }) {
		let i = this.#e, a = null;
		if (e) {
			let t = this.doc.block(e[0]), n = i.blockDef(t?.type);
			a = n ? w(t, n).outputs.find((t) => t.name === e[1])?.type ?? "any" : "any";
		}
		let o = this.#s(t, e && {
			from: e,
			fromType: a
		});
		o.length && C(n, r, o);
	}
	#s(e, t) {
		let n = this.#e, { from: r = null, fromType: i = null } = t ?? {}, a = (n.catalog?.packages ?? []).flatMap((e) => e.blocks).filter((e) => !e.role || e.role === "schemaOut").filter((e) => !r || e.inputs.some((e) => ce(i, e.type ?? "any"))), o = /* @__PURE__ */ new Map();
		for (let e of a) (o.get(e.category) ?? o.set(e.category, []).get(e.category)).push(e);
		return [...o].map(([t, a]) => ({
			label: j(`cat.blocks.${t}`) ?? t,
			items: a.sort((e, t) => n.label(e).localeCompare(n.label(t))).map((t) => ({
				label: n.label(t),
				icon: t.icon,
				action: () => {
					let n = this.place(t, e);
					if (!n || !r) return;
					let a = t.inputs.find((e) => ce(i, e.type ?? "any"));
					a && this.doc.connect(r, [n, a.name]);
				}
			}))
		}));
	}
	linksOf(e) {
		let t = new Set(e);
		return this.doc.data.links.filter((e) => t.has(e.from[0]) || t.has(e.to[0])).map(ne);
	}
};
// src/logicstudio/fields.js
function Qe({ value: e = "", onChange: t, rows: n = 3, maxLength: r = 2e3, mono: i = !1, className: a = "", label: o } = {}) {
	let s = y("textarea", {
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
function $e({ value: e = "", onChange: t } = {}) {
	let n = String(e ?? ""), r = /^#[0-9a-f]{6}$/i.test(n) ? n : /^#[0-9a-f]{3}$/i.test(n) ? `#${[...n.slice(1)].map((e) => e + e).join("")}` : "#808080", i = y("input", {
		type: "color",
		class: "ls-color-pick",
		title: j("field.pickColor"),
		"aria-label": j("field.pickColor")
	});
	i.value = r;
	let a = O({
		value: n,
		placeholder: j("field.themeColor"),
		maxLength: 60,
		onChange: (e) => t?.(e.trim())
	});
	return i.addEventListener("change", () => {
		a.value = i.value, t?.(i.value);
	}), y("div", { class: "ls-color" }, i, a);
}
// src/logicstudio/componentPorts.js
function et(e, t, n) {
	return Math.min(t?.grow?.[n]?.max ?? 0, e.limits?.maxAddedPorts ?? 32);
}
function tt(e, t) {
	let n = e.ws, r = n?.project?.data.windows[t];
	return r ? n.loaded(r) : null;
}
function B(e) {
	for (let t of e.tabs ?? []) t.kind === "schema" && t.view?.canvas?.refresh(!0);
	e.inspector.render();
}
function nt(e, t, n, r, { disabled: i = !1 } = {}) {
	let a = [];
	for (let o of ["inputs", "outputs"]) {
		if (!r?.grow?.[o]) continue;
		let s = n.added?.[o]?.length ?? 0, c = et(e, r, o);
		a.push(g({
			label: j(o === "inputs" ? "inspector.addInput" : "inspector.addOutput"),
			icon: b("plus"),
			primary: !0,
			disabled: i || s >= c,
			onClick: () => {
				try {
					t.addPort(n.id, r, o, {
						limit: c,
						lang: A.lang
					});
				} catch (t) {
					S(e.win, {
						icon: "warning",
						title: t.message
					});
					return;
				}
				B(e);
			}
		})), a.push(y("span", { class: "ls-hint" }, j("inspector.addedCount", {
			n: s,
			max: c
		})));
	}
	return a.length ? [y("div", { class: "ls-insp-acts col" }, ...a), y("p", { class: "ls-hint" }, j("inspector.componentPortsHint"))] : [];
}
function rt(e, t, n, r, i, a, { disabled: o = !1 } = {}) {
	return r?.grow?.[i]?.name === "user" ? O({
		value: a.label,
		maxLength: 60,
		className: "ls-port-name",
		disabled: o,
		onChange: (r) => {
			t.renamePort(n.id, i, a.name, r), B(e);
		}
	}) : y("span", { class: "added" }, a.label);
}
function it(e, t, n, r, i, a, { disabled: o = !1 } = {}) {
	return y("button", {
		type: "button",
		class: "ls-link-btn danger",
		disabled: o,
		onclick: () => at(e, t, n, r, i, a)
	}, j("inspector.removePort"));
}
async function at(e, t, n, r, i, a) {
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
	if (c && await S(e.win, {
		icon: "warning",
		title: j("inspector.removeQ", { name: a.label }),
		text: j("inspector.componentRemoveLinks", { n: c }),
		buttons: ["cancel", {
			value: "ok",
			label: j("inspector.removePort"),
			danger: !0
		}]
	}) !== "ok") return;
	let l = i === "inputs" ? "in" : "out";
	for (let { doc: e, block: t, links: n } of s) {
		n.length && e.disconnect(n);
		let r = e.groupOf?.(t);
		r?.expose.some((e) => e.block === t && e.side === l && e.port === a.name) && e.setExposed(r.id, t, l, a.name, !1);
	}
	t.removePort(r.id, i, a.name), B(e);
}
// src/logicstudio/windowEditor.js
var V = 30, H = {
	w: 160,
	h: 120
}, U = 4e3, ot = [
	"e",
	"s",
	"se"
], st = [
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
], ct = class {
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
	constructor(e, t, n) {
		this.#e = e, this.doc = t, this.name = n, this.#n = y("div", { class: "ls-wframe" }), this.#t = y("div", {
			class: "ls-wsurface",
			tabIndex: 0
		}, this.#n), this.el = y("div", { class: "ls-editor ls-window" }, this.#t), t.on("change", () => {
			this.render(), e.inspector.render(), e.renderStatus();
		}), this.#h(), this.render(), this.#y();
	}
	get selected() {
		return this.#a;
	}
	setCatalog() {
		this.render();
	}
	destroy() {
		this.#r?.destroy();
	}
	show() {
		this.#t.focus({ preventScroll: !0 });
	}
	statusText() {
		let e = this.doc.components((e) => this.#e.componentDef(e)).length;
		return j("status.window", {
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
	#d() {
		return (this.#e.ws?.project?.data.texts ?? {})[A.lang] ?? {};
	}
	render() {
		let e = this.#e, t = this.doc.data, n = this.#i === "design" ? "design" : this.#o ? "live" : "preview";
		this.#r?.destroy(), this.#l.splice(0).forEach((e) => URL.revokeObjectURL(e)), this.#r = new u({
			window: t,
			components: e.components ?? /* @__PURE__ */ new Map(),
			lang: A.lang,
			texts: this.#d(),
			host: this.#f(),
			mode: n
		}), n === "live" && this.#r.attach(this.#o, this.name), this.#r.on("action", ({ action: e }) => this.#p(e)), this.#n.style.width = `${t.size.w}px`, this.#n.style.height = `${t.size.h + V}px`;
		let r = [
			t.state === "maximized" && y("span", {
				class: "ls-wflag",
				title: j("window.state")
			}, b("max"), j("window.state.maximized")),
			t.modal && y("span", {
				class: "ls-wflag",
				title: j("window.modalHint")
			}, b("lock"), j("window.flag.modal")),
			t.onTop && y("span", {
				class: "ls-wflag",
				title: j("window.onTop")
			}, b("star"), j("window.flag.onTop"))
		].filter(Boolean);
		this.#n.replaceChildren(y("div", { class: "ls-wtitle" }, b("window"), y("span", {}, t.title || this.name), ...r, y("span", { class: "sp" }), y("i"), y("i"), y("i")), y("div", { class: "ls-wbody" }, this.#r.el), ...ot.map((e) => y("div", {
			class: `ls-wresize ${e}`,
			dataset: { edge: e },
			title: j("window.resize")
		}))), this.#a && this.#r.elementOf(this.#a)?.classList.add("lui-sel");
	}
	#f() {
		let e = this.#e;
		return {
			chartPoints: e.limits?.chartPoints,
			consoleView: (t) => e.runner.consoles ? new o(e.runner.consoles, { console: t }).el : null,
			resourceUrl: async (t) => {
				let n = e.ws?.nodeAt?.(String(t).replace(/^\/+/, ""));
				if (!n || n.type !== "file") return null;
				let r = URL.createObjectURL(await v.readBlob(n.id));
				return this.#l.push(r), r;
			},
			pickFile: async ({ kind: t, exts: n }) => {
				let r = await de(e.openWindow, {
					kind: t,
					exts: n
				});
				return r ? v.path(r.id ?? r) : null;
			},
			openWindow: (e) => this.#p({
				kind: "open",
				window: e
			})
		};
	}
	async #p(e) {
		let t = this.#e;
		if (e.kind !== "open" || !e.window) return;
		let n = t.ws?.project?.data.windows[e.window];
		if (!n) return;
		let r = await t.ws.doc(n), i = r.data, a = new h({
			title: i.title || e.window,
			subtitle: j("window.previewOf"),
			icon: "window",
			width: i.size.w,
			height: i.size.h + V,
			minWidth: Math.min(320, i.size.w),
			minHeight: Math.min(200, i.size.h + V),
			resizable: i.size.resizable !== !1,
			modal: i.modal === !0,
			onTop: i.onTop === !0
		}), o = new u({
			window: r.data,
			components: t.components,
			lang: A.lang,
			texts: this.#d(),
			host: this.#f(),
			mode: this.#o ? "live" : "preview"
		});
		this.#o && o.attach(this.#o, e.window), a.body.append(y("div", { class: "ls-wbody" }, o.el)), a.on("destroy", () => o.destroy()), t.openWindow(a, `preview-${e.window}`), i.state === "maximized" && !a.el.classList.contains("max") && a.emit("maximize");
	}
	select(e) {
		this.#a = e;
		for (let e of this.#n.querySelectorAll(".lui-sel")) e.classList.remove("lui-sel");
		e && this.#r?.elementOf(e)?.classList.add("lui-sel"), e && this.#e.reveal("right"), this.#e.inspector.render(), this.#e.refreshBar();
	}
	#m(e) {
		return !!this.#e.componentDef(e)?.container;
	}
	place(e, t = null) {
		this.#i !== "design" && this.setMode("design");
		let n = this.#e.limits?.maxComponents ?? 200;
		if (this.doc.nodes().length > n) return S(this.#e.win, {
			icon: "warning",
			title: j("limit.components", { n })
		}), null;
		let r = "root", i = Infinity;
		if (t) ({parent: r, index: i} = t);
		else if (this.#a) {
			let e = this.doc.find(this.#a);
			e && this.#m(e.node.type) && e.node.children ? r = e.node.id : e?.parent && (r = e.parent.id, i = e.index + 1);
		}
		let a = (e.type, {});
		try {
			let n = this.doc.add(e, r, i, a);
			return t?.layout && this.doc.setLayout(n, t.layout), this.select(n), e.container || this.#x(n, e), n;
		} catch (e) {
			return S(this.#e.win, {
				icon: "warning",
				title: e.message
			}), null;
		}
	}
	#h() {
		let e = this.#t;
		e.addEventListener("pointerdown", (e) => {
			let t = e.button === 0 && e.target.closest?.(".ls-wresize")?.dataset.edge;
			t && this.#g(e, t);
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
					label: j("menu.openObject"),
					icon: "blocks",
					action: () => this.openObject(r)
				}) : e.length && a.push({
					label: j("menu.openObject"),
					icon: "blocks",
					items: e.map((e) => ({
						label: e.schema,
						action: () => this.openObject(r, e.schema)
					}))
				}), a.push({
					label: j("menu.docs"),
					icon: "help",
					shortcut: "F1",
					action: () => this.#e.showDoc(i.type)
				}), a.push("-"), a.push({
					label: j("window.remove"),
					icon: "trash",
					danger: !0,
					shortcut: "Canc",
					action: () => this.remove(r)
				});
			} else a.push({
				label: j("menu.docsWindow"),
				icon: "help",
				shortcut: "F1",
				action: () => this.#e.showDoc("ide/windows")
			});
			let o = (n ?? e).getBoundingClientRect();
			C(t.clientX || o.left + 20, t.clientY || o.top + 20, a);
		}), e.addEventListener("keydown", (e) => {
			this.#i === "design" && this.#a && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && ((e.key === "Delete" || e.key === "Backspace") && (e.preventDefault(), this.remove(this.#a)), e.key === "Escape" && this.select(null));
		}), e.addEventListener("dragover", (e) => {
			e.dataTransfer.types.includes("application/x-logicstudio-item") && this.#i === "design" && (e.preventDefault(), e.dataTransfer.dropEffect = "copy", this.#_(e.clientX, e.clientY, null));
		}), e.addEventListener("dragleave", (t) => {
			e.contains(t.relatedTarget) || this.#v();
		}), e.addEventListener("drop", (e) => {
			let t = e.dataTransfer.getData(N), n = t && this.#e.componentDef(t), r = this.#c;
			this.#v(), n && r && (e.preventDefault(), this.place(n, r));
		}), e.addEventListener("pointerdown", (e) => {
			if (this.#i !== "design" || e.button !== 0) return;
			let t = e.target.closest(".lui-c");
			if (!t || t.dataset.id === "root") return;
			let n = t.dataset.id, r = e.clientX, i = e.clientY, a = !1, o = (e) => {
				!a && Math.hypot(e.clientX - r, e.clientY - i) < 5 || (a = !0, t.classList.add("lui-moving"), this.#_(e.clientX, e.clientY, n));
			}, s = () => {
				removeEventListener("pointermove", o), removeEventListener("pointerup", s), t.classList.remove("lui-moving");
				let e = this.#c;
				this.#v(), a && e && (e.layout ? (e.parent === this.doc.find(n)?.parent?.id || this.doc.move(n, e.parent, e.index), this.doc.setLayout(n, e.layout)) : this.doc.move(n, e.parent, e.index), this.select(n));
			};
			addEventListener("pointermove", o), addEventListener("pointerup", s);
		});
	}
	#g(e, t) {
		e.preventDefault(), e.stopPropagation();
		let n = this.#n, r = n.getBoundingClientRect().width / n.offsetWidth || 1, { w: i, h: a } = this.doc.data.size, o = e.clientX, s = e.clientY, c = i, l = a, u = e.target.closest(".ls-wresize"), d = y("div", { class: "ls-wsize" }, `${i} × ${a}`);
		n.append(d), n.classList.add("resizing"), u.classList.add("on");
		let f = (e, t) => Math.max(t, Math.min(U, Math.round(e))), p = (e) => {
			t.includes("e") && (c = f(i + (e.clientX - o) / r, H.w)), t.includes("s") && (l = f(a + (e.clientY - s) / r, H.h)), n.style.width = `${c}px`, n.style.height = `${l + V}px`, d.textContent = `${c} × ${l}`;
		}, m = () => {
			removeEventListener("pointermove", p), removeEventListener("pointerup", m), removeEventListener("pointercancel", m), d.remove(), n.classList.remove("resizing"), u.classList.remove("on"), (c !== i || l !== a) && this.doc.setSize({
				w: c,
				h: l
			});
		};
		addEventListener("pointermove", p), addEventListener("pointerup", m), addEventListener("pointercancel", m);
	}
	#_(e, t, n) {
		this.#v(!1);
		let r = document.elementFromPoint(e, t)?.closest(".lui-c");
		for (; r && n && (r.dataset.id === n || r.closest(`[data-id="${n}"]`));) r = r.parentElement?.closest(".lui-c");
		let i = r;
		for (; i && !this.#m(i.dataset.type);) i = i.parentElement?.closest(".lui-c");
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
		let u = this.#n.getBoundingClientRect(), d = s[l] ?? s[l - 1], f = i.getBoundingClientRect(), p;
		if (!d) p = {
			left: f.left + 6,
			top: f.top + 6,
			width: f.width - 12,
			height: 3
		};
		else {
			let e = d.getBoundingClientRect(), t = !s[l];
			p = c ? {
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
		let m = y("div", {
			class: "lui-drop-line",
			style: `left:${p.left - u.left}px;top:${p.top - u.top}px;width:${p.width}px;height:${p.height}px`
		});
		this.#n.append(m), i.classList.add("lui-drop-in");
	}
	#v(e = !0) {
		for (let e of this.#n.querySelectorAll(".lui-drop-line")) e.remove();
		for (let e of this.#n.querySelectorAll(".lui-drop-in")) e.classList.remove("lui-drop-in");
		e && (this.#c = null);
	}
	async remove(e) {
		let t = this.doc.find(e);
		if (!t) return;
		await this.#y();
		let n = [], r = (e) => {
			n.push(e.id), (e.children ?? []).forEach(r);
		};
		r(t.node);
		let i = n.flatMap((e) => this.objectsOf(e)), a = i.filter((e) => e.links);
		if (a.length && (await S(this.#e.win, {
			icon: "warning",
			title: j("window.removeQ"),
			text: j("window.removeLinked", { list: a.map((e) => j(e.links === 1 ? "window.linkedOne" : "window.linkedMany", {
				schema: e.schema,
				n: e.links
			})).join(", ") }),
			buttons: ["cancel", {
				value: "ok",
				label: j("explorer.remove"),
				danger: !0
			}]
		}) !== "ok" || !this.doc.find(e))) return;
		let o = /* @__PURE__ */ new Map();
		for (let e of i) (o.get(e.doc) ?? o.set(e.doc, []).get(e.doc)).push(e.block);
		for (let [e, t] of o) e.removeBlocks(t);
		this.doc.remove([e]), this.select(null);
	}
	async #y() {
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
	async #b(e, t, { show: n = !0 } = {}) {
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
	async #x(e, t) {
		let n = this.#e, r = n.ws, i = (n.catalog?.packages ?? []).some((e) => e.blocks.some((e) => e.role === "component"));
		if (!r?.project || !i) return;
		let a = Object.keys(r.project.data.schemas), o = "/new", s = await S(n.win, {
			icon: "blocks",
			title: j("window.askTitle", { name: n.label(t) }),
			text: j("window.askText"),
			fields: [{
				name: "schema",
				type: "select",
				label: j("window.inSchema"),
				value: a.includes(this.#u) ? this.#u : a[0] ?? o,
				options: [...a, {
					value: o,
					label: j("window.newSchema")
				}]
			}],
			buttons: [{
				value: "cancel",
				label: j("window.later")
			}, {
				value: "ok",
				label: j("window.makeObject"),
				primary: !0
			}]
		});
		if (s?.button !== "ok" || !this.doc.find(e)) return;
		let c = s.values.schema;
		if (!(c === o && (c = await this.#S(), !c))) {
			this.#u = c;
			try {
				await this.#b(e, c, { show: !1 });
			} catch (e) {
				S(n.win, {
					icon: "error",
					title: j("explorer.failed"),
					text: e.message
				});
			}
		}
	}
	async #S() {
		let e = this.#e, t = e.ws, n = t.groups.find((e) => e.key === "schemas")?.folder, r = await S(e.win, {
			icon: "blocks",
			title: j("explorer.new.schemas"),
			fields: [{
				name: "name",
				label: j("explorer.name"),
				value: this.name,
				required: !0,
				maxLength: 60,
				pattern: /^[^/\\:*?"<>|]+$/,
				invalid: j("explorer.badName")
			}],
			buttons: ["cancel", {
				value: "ok",
				label: j("common.create"),
				primary: !0
			}],
			validate: (e) => String(e.name).trim() in t.project.data.schemas ? j("ws.nameTaken", { name: String(e.name).trim() }) : !0
		});
		if (r?.button !== "ok" || !n) return null;
		try {
			let e = await t.createElement("schemas", n, r.values.name);
			return t.nameOf("schemas", e);
		} catch (t) {
			return S(e.win, {
				icon: "error",
				title: j("explorer.failed"),
				text: t.message
			}), null;
		}
	}
	inspector() {
		let e = this.#e, t = (e) => y("h5", { class: "ls-sec" }, e), n = (e, t) => y("label", { class: "ls-field" }, y("span", {}, e), t);
		if (!this.#a) {
			let e = this.doc.data;
			return [
				t(j("window.window")),
				n(j("window.title"), O({
					value: e.title,
					maxLength: 120,
					onChange: (e) => this.doc.setTitle(e)
				})),
				n(j("window.width"), O({
					type: "number",
					value: e.size.w,
					min: H.w,
					max: U,
					onChange: (e) => this.doc.setSize({ w: Math.min(U, Math.max(H.w, Number(e) || 480)) })
				})),
				n(j("window.height"), O({
					type: "number",
					value: e.size.h,
					min: H.h,
					max: U,
					onChange: (e) => this.doc.setSize({ h: Math.min(U, Math.max(H.h, Number(e) || 360)) })
				})),
				y("p", { class: "ls-hint" }, j("window.resizeHint")),
				y("div", { class: "ls-field" }, _({
					value: e.size.resizable !== !1,
					label: j("window.resizable"),
					onChange: (e) => this.doc.setSize({ resizable: e })
				})),
				t(j("window.opening")),
				n(j("window.state"), T({
					value: e.state ?? "normal",
					options: ["normal", "maximized"].map((e) => ({
						value: e,
						label: j(`window.state.${e}`)
					})),
					onChange: (e) => this.doc.setOptions({ state: e })
				})),
				y("div", { class: "ls-field" }, _({
					value: e.modal === !0,
					label: j("window.modal"),
					onChange: (e) => this.doc.setOptions({ modal: e })
				})),
				y("p", { class: "ls-hint" }, j("window.modalHint")),
				y("div", { class: "ls-field" }, _({
					value: e.onTop === !0,
					label: j("window.onTop"),
					onChange: (e) => this.doc.setOptions({ onTop: e })
				})),
				t(j("window.opens")),
				y("p", { class: "ls-hint" }, this.#C()),
				y("p", { class: "ls-hint" }, j("window.hint"))
			];
		}
		let r = this.doc.find(this.#a);
		if (!r) return [];
		let i = r.node, a = e.componentDef(i.type);
		if (!a) return [y("p", { class: "ls-insp-note warn" }, j("window.missing", { type: i.type }))];
		let o = [y("div", { class: "ls-insp-h cat-ui" }, b(a.icon ?? "window"), y("b", {}, e.label(a)), y("span", {
			class: "ls-hint mono",
			style: "margin-left:auto"
		}, i.id), Xe(e, a.type))];
		(a.props ?? []).length && o.push(t(j("inspector.settings")));
		for (let e of a.props ?? []) o.push(this.#w(i, e));
		if (!a.container) {
			let r = w(i, a, {
				lang: A.lang,
				component: {
					def: a,
					added: i.added ?? {
						inputs: [],
						outputs: []
					}
				}
			});
			o.push(t(j("inspector.ports")));
			let s = (t, n) => y("tr", {}, y("td", { class: "nm" }, y("i", { class: `ls-dotc t-${n.type}` }), n.added ? rt(e, this.doc, i, a, t, n) : n.label), y("td", { class: "ty" }, `${t === "inputs" ? "←" : "→"} ${j(`type.${n.type}`)}`), y("td", { class: "acts" }, n.added ? it(e, this.doc, this.name, i, t, n) : null));
			o.push(y("table", { class: "ls-ports" }, ...r.inputs.map((e) => s("inputs", e)), ...r.outputs.filter((e) => !e.error).map((e) => s("outputs", e)))), o.push(...nt(e, this.doc, i, a)), o.push(y("p", { class: "ls-hint" }, j("window.portsHint"))), o.push(t(j("window.object")));
			let c = this.objectsOf(i.id), l = e.ws;
			for (let e of c) o.push(y("div", { class: "ls-port-line" }, b("blocks"), y("span", {}, `${e.schema} › ${e.block}`), y("button", {
				type: "button",
				class: "ls-obj-open",
				title: j("window.openObject"),
				"aria-label": j("window.openObject"),
				onclick: () => this.openObject(i.id, e.schema)
			}, b("open"))));
			if (l?.project) {
				let e = Object.keys(l.project.data.schemas).filter((e) => !c.some((t) => t.schema === e));
				if (c.length || o.push(y("p", { class: "ls-hint" }, j("window.noObject"))), e.length) {
					let t = e.includes(this.#u) ? this.#u : e[0];
					o.push(n(j(c.length ? "window.inOtherSchema" : "window.inSchema"), T({
						value: t,
						options: e,
						onChange: (e) => {
							t = e;
						}
					}))), o.push(y("div", { class: "ls-insp-acts" }, g({
						label: j(c.length ? "window.makeObjectToo" : "window.makeObject"),
						icon: b("plus"),
						primary: !c.length,
						onClick: () => {
							this.#u = t, this.#b(i.id, t);
						}
					})));
				}
			}
		}
		return o.push(y("div", { class: "ls-insp-acts" }, g({
			label: j("window.remove"),
			icon: b("trash"),
			danger: !0,
			onClick: () => this.remove(i.id)
		}))), o;
	}
	#C() {
		let e = this.#e.ws?.project?.data;
		if (!e) return "";
		if (e.main === this.name) return j("entry.main");
		let t = e.entrypoints?.[this.name];
		return j(t ? `entry.${t.kind}` : "entry.none");
	}
	#w(e, t) {
		let n = this.#e, r = e.props?.[t.key] ?? t.default, i = (n) => this.doc.setProp(e.id, t.key, n), a = n.label(t), o = (e) => y("label", { class: "ls-field" }, y("span", {}, a), e);
		switch (t.type) {
			case "checkbox": return y("div", { class: "ls-field" }, _({
				value: !!r,
				label: a,
				onChange: i
			}));
			case "number": return o(O({
				type: "number",
				value: r ?? "",
				min: t.min,
				max: t.max,
				step: t.step ?? "any",
				onChange: (e) => i(e === "" ? void 0 : Number(e))
			}));
			case "select": return o(T({
				value: r,
				options: (t.options ?? []).map((e) => e && typeof e == "object" ? {
					value: e.value,
					label: n.label(e)
				} : {
					value: e,
					label: lt(t.key, e)
				}),
				onChange: i
			}));
			case "textarea": return o(Qe({
				value: r ?? "",
				onChange: i
			}));
			case "color": return o($e({
				value: r ?? "",
				onChange: i
			}));
			case "icon": return o(T({
				value: r ?? "",
				options: st.map((e) => ({
					value: e,
					label: e || "—"
				})),
				onChange: i
			}));
			case "console": {
				let e = n.ws?.project?.data.consoles.list ?? [{
					id: "main",
					name: j("console.main")
				}];
				return o(T({
					value: r ?? "main",
					options: e.map((e) => ({
						value: e.id,
						label: e.name
					})),
					onChange: i
				}));
			}
			case "resource": {
				let e = this.#T();
				return o(T({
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
				return y("div", { class: "ls-field" }, y("span", {}, a), T({
					value: e.kind,
					options: [
						"none",
						"open",
						"close"
					].map((e) => ({
						value: e,
						label: j(`action.${e}`)
					})),
					onChange: (e) => i(e === "open" ? {
						kind: e,
						window: t[0] ?? ""
					} : { kind: e })
				}), e.kind === "open" ? T({
					value: e.window,
					options: t,
					onChange: (t) => i({
						...e,
						window: t
					})
				}) : null, y("small", { class: "ls-hint" }, j("action.hint")));
			}
			default: return o(O({
				value: r ?? "",
				maxLength: 2e3,
				onChange: i
			}));
		}
	}
	#T() {
		let e = this.#e.ws, t = e?.groups.find((e) => e.key === "resources")?.folder, n = [], r = (t) => {
			for (let i of v.children(t)) i.type === "folder" ? r(i.id) : n.push(e.relative(i.id));
		};
		return t && r(t), n;
	}
};
function lt(e, t) {
	let n = `opt.${e}.${t}`, r = j(n);
	return r === n ? String(t) : r;
}
// src/logicstudio/projectMap.js
var ut = class extends l {
	constructor(e) {
		super({
			format: r.schema,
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
	setView(e) {
		this.map.view = e;
	}
	addBlock() {
		return null;
	}
}, dt = class {
	el;
	canvas;
	view = null;
	#e;
	#t;
	#n = [];
	#r = /* @__PURE__ */ new Map();
	constructor(e) {
		this.#e = e, this.#t = new ut(this), this.canvas = new a({
			schema: this.#t,
			catalog: { packages: [] },
			lang: A.lang,
			labels: { error: j("port.error") },
			...e.linkDisplay
		}), this.el = y("div", { class: "ls-editor ls-map" }, this.canvas.el), this.canvas.on("select", () => {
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
				config: { info: u.size ? j("map.objectsIn", {
					list: [...u].join(", "),
					n: m
				}) : j("map.noObjects", { n: m }) },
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
		return j("status.map", {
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
			return n.push(y("div", { class: "ls-insp-h" }, b(i === "schemas" ? "blocks" : "window"), y("b", {}, r))), n.push(y("p", { class: "ls-hint" }, e[i][r])), n.push(y("div", { class: "ls-insp-acts" }, g({
				label: j("explorer.open"),
				icon: b("open"),
				onClick: () => this.#e.openElement(i, e[i][r])
			}))), n;
		}
		n.push(y("h5", { class: "ls-sec" }, j("map.project"))), n.push(y("div", { class: "ls-field ro" }, y("span", {}, j("inspector.name")), y("b", {}, e.name))), n.push(y("div", { class: "ls-field ro" }, y("span", {}, j("map.main")), y("b", {}, e.main ?? "—"))), n.push(y("h5", { class: "ls-sec" }, j("map.links"))), e.links.length || n.push(y("p", { class: "ls-hint" }, j("map.noLinks")));
		for (let t of e.links) n.push(y("div", { class: "ls-port-line" }, y("span", {}, `${t.from.replace(":", " › ")}  →  ${t.to.replace(":", " › ")}`), y("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => this.project.unlink(t.from, t.to)
		}, j("inspector.unlink"))));
		return n.push(y("p", { class: "ls-hint" }, j("map.hint"))), n;
	}
}, ft = class {
	el;
	#e;
	constructor(e) {
		this.#e = e, this.el = y("div", { class: "ls-insp" });
	}
	render() {
		let e = this.#e, t = e.current;
		if (e.collapsed?.right) {
			let t = () => e.setCollapsed("right", !1);
			this.el.replaceChildren(y("div", { class: "ls-insp-tabs" }, y("button", {
				type: "button",
				class: "ls-fold",
				title: j("side.expand"),
				"aria-expanded": "false",
				onclick: t
			}, b("arrowLeft"))), y("div", { class: "ls-vtabs" }, y("button", {
				type: "button",
				class: "ls-vtab on",
				title: j("inspector.title"),
				onclick: t
			}, y("span", {}, j("inspector.title")))));
			return;
		}
		let n = y("div", { class: "ls-insp-tabs" }, y("span", { class: "on" }, j("inspector.title")), y("i", { class: "sp" }), y("button", {
			type: "button",
			class: "ls-fold",
			title: j("side.collapse"),
			"aria-expanded": "true",
			onclick: () => e.setCollapsed("right", !0)
		}, b("arrowRight"))), r;
		r = t?.kind === "schema" ? this.#t(t.view) : t?.kind === "window" || t?.kind === "map" ? t.view.inspector?.() ?? [] : [y("p", { class: "ls-empty" }, j("inspector.nothing"))], this.el.replaceChildren(n, y("div", { class: "ls-insp-body" }, ...[r].flat()));
	}
	#t(e) {
		let { blocks: t, links: n, groups: r = [] } = e.selection, i = e.doc;
		if (r.length === 1 && !t.length) return this.#n(e, i.group(r[0]));
		if (t.length === 1 && !r.length) return this.#a(e, i.block(t[0]));
		if (t.length || r.length) {
			let n = t.filter((e) => !i.groupOf(e)).length;
			return [y("p", { class: "ls-insp-note" }, r.length ? j("group.manySel", {
				blocks: t.length,
				groups: r.length
			}) : j("inspector.many", { n: t.length })), y("div", { class: "ls-insp-acts col" }, n && !e.canvas.readOnly ? g({
				label: j("group.make"),
				icon: b("group"),
				primary: !0,
				onClick: () => e.canvas.groupSelection()
			}) : null, g({
				label: j("menu.removeBlocks", { n: t.length + r.length }),
				danger: !0,
				icon: "trash",
				onClick: () => e.canvas.removeSelection()
			}))];
		}
		if (n.length) return [y("p", { class: "ls-insp-note" }, j("inspector.links", { n: n.length })), y("div", { class: "ls-insp-acts" }, g({
			label: j("menu.removeLink"),
			danger: !0,
			icon: b("trash"),
			onClick: () => e.canvas.removeSelection()
		}))];
		let a = i.schemaPorts((e) => this.#e.blockDef(e)), o = [this.#b(j("inspector.schema"))];
		o.push(this.#x(j("inspector.name"), y("span", { class: "ls-ro" }, e.name))), o.push(this.#x(j("inspector.blocks"), y("span", { class: "ls-ro" }, String(i.data.blocks.length)))), o.push(this.#b(j("inspector.schemaPorts"))), !a.inputs.length && !a.outputs.length && o.push(y("p", { class: "ls-hint" }, j("inspector.noSchemaPorts")));
		for (let e of a.inputs) o.push(y("div", { class: "ls-port-line" }, b("portIn"), y("span", {}, e.name), y("em", {}, j(`type.${e.type}`))));
		for (let e of a.outputs) o.push(y("div", { class: "ls-port-line" }, b("portOut"), y("span", {}, e.name), y("em", {}, j(`type.${e.type}`))));
		return o.push(y("p", { class: "ls-hint" }, j("inspector.schemaHint"))), o;
	}
	#n(e, t) {
		if (!t) return [];
		let n = this.#e, r = e.doc, i = e.canvas.readOnly, a = [];
		a.push(y("div", { class: "ls-insp-h cat-group" }, b("group"), y("b", {}, t.name), Xe(n, "ide/groups"))), a.push(this.#x(j("inspector.name"), O({
			value: t.name,
			maxLength: 80,
			disabled: i,
			onChange: (e) => r.setGroup(t.id, { name: e })
		}))), a.push(y("div", { class: "ls-field" }, _({
			value: t.collapsed,
			label: j("group.collapsedField"),
			disabled: i,
			onChange: (e) => r.setGroup(t.id, { collapsed: e })
		}))), a.push(y("div", { class: "ls-field" }, _({
			value: t.thread,
			label: j("group.threadField"),
			disabled: i,
			onChange: (e) => r.setGroup(t.id, { thread: e })
		}))), a.push(y("p", { class: "ls-hint" }, j("group.threadHint"))), t.thread && t.blocks.some((e) => [
			"schemaIn",
			"schemaOut",
			"component"
		].includes(n.blockDef(r.block(e)?.type)?.role)) && a.push(y("p", { class: "ls-insp-note warn" }, j("group.threadNo"))), a.push(this.#b(j("group.run")));
		let o = r.data.links.filter((e) => e.to[0] === t.id), s = r.data.links.filter((e) => e.from[0] === t.id);
		if (a.push(y("p", { class: `ls-insp-note${o.length ? "" : " warn"}` }, o.length ? j("group.runOn", { n: o.length }) : j("group.runOff"))), a.push(y("p", { class: "ls-hint" }, j("group.runInside", { n: s.length }))), a.push(this.#b(j("group.exposed"))), !t.expose.length) a.push(y("p", { class: "ls-hint" }, j("group.noExposed")));
		else {
			let o = [];
			t.expose.forEach((a, s) => {
				let c = r.block(a.block), l = c && n.blockDef(c.type), u = l?.role === "component" ? e.componentOf(c) : null, d = l && w(c, l, {
					lang: A.lang,
					component: u,
					errorLabel: j("port.error")
				})[a.side === "in" ? "inputs" : "outputs"].find((e) => e.name === a.port);
				if (!d) return;
				let f = `${c.label || n.label(l)} › ${d.label}`;
				o.push(y("tr", {}, y("td", { class: "vis" }, y("span", { title: j(a.side === "in" ? "inspector.inputs" : "inspector.outputs") }, b(a.side === "in" ? "portIn" : "portOut"))), y("td", { class: "nm" }, y("i", { class: `ls-dotc t-${d.type}` }), O({
					value: a.name ?? "",
					placeholder: d.label,
					maxLength: 60,
					className: "ls-port-name",
					disabled: i,
					onChange: (e) => r.renameExposed(t.id, a.block, a.side, a.port, e)
				})), y("td", { class: "acts" }, y("span", { class: "ls-port-acts" }, y("button", {
					type: "button",
					class: "ls-icon-btn",
					title: j("inspector.up"),
					disabled: i || s === 0,
					onclick: () => r.moveExposed(t.id, s, s - 1)
				}, b("arrowUp")), y("button", {
					type: "button",
					class: "ls-icon-btn",
					title: j("inspector.down"),
					disabled: i || s === t.expose.length - 1,
					onclick: () => r.moveExposed(t.id, s, s + 1)
				}, b("arrowDown")), y("button", {
					type: "button",
					class: "ls-link-btn danger",
					disabled: i,
					onclick: () => this.#r(e, t, a, d.label)
				}, j("inspector.removePort")))))), o.push(y("tr", { class: "opts" }, y("td", { colspan: 3 }, y("span", { class: "ls-hint" }, f))));
			}), a.push(y("table", { class: "ls-ports" }, ...o));
		}
		return a.push(y("p", { class: "ls-hint" }, j("group.exposeHint"))), a.push(this.#b(j("inspector.blocks"))), a.push(y("p", { class: "ls-hint" }, j("group.blocks", { n: t.blocks.length }))), a.push(y("div", { class: "ls-insp-acts col" }, g({
			label: j("group.ungroup"),
			icon: b("group"),
			disabled: i,
			onClick: () => e.canvas.ungroupSelection()
		}), g({
			label: j("group.remove"),
			icon: b("trash"),
			danger: !0,
			disabled: i,
			onClick: () => e.canvas.removeSelection()
		}))), a;
	}
	async #r(e, t, n, r) {
		let i = e.doc, a = (e) => t.blocks.includes(e) || e === t.id, o = i.data.links.filter((e) => n.side === "out" ? e.from[0] === n.block && e.from[1] === n.port && !a(e.to[0]) : e.to[0] === n.block && e.to[1] === n.port && !a(e.from[0]));
		o.length && await S(this.#e.win, {
			icon: "warning",
			title: j("group.unexposeQ", { name: r }),
			text: j("inspector.removeLinks", { n: o.length }),
			buttons: ["cancel", {
				value: "ok",
				label: j("group.unexpose"),
				danger: !0
			}]
		}) !== "ok" || i.setExposed(t.id, n.block, n.side, n.port, !1);
	}
	#i(e, t, n, r) {
		let i = e.doc.groupOf(t.id);
		if (!i) return null;
		let a = n === "inputs" ? "in" : "out", o = i.expose.some((e) => e.block === t.id && e.side === a && e.port === r.name), s = j(o ? "group.unexpose" : "group.expose");
		return y("button", {
			type: "button",
			class: `ls-icon-btn ls-expose${o ? " on" : ""}`,
			title: s,
			"aria-label": `${s}: ${r.label}`,
			"aria-pressed": o ? "true" : "false",
			disabled: e.canvas?.readOnly,
			onclick: () => o ? this.#r(e, i, {
				block: t.id,
				side: a,
				port: r.name
			}, r.label) : e.doc.setExposed(i.id, t.id, a, r.name, !0)
		}, b(n === "inputs" ? "portIn" : "portOut"));
	}
	#a(e, t) {
		if (!t) return [];
		let n = this.#e, r = e.doc, i = n.blockDef(t.type), a = [];
		if (!i) return [y("p", { class: "ls-insp-note warn" }, j("block.missingText", { type: t.type })), y("div", { class: "ls-insp-acts" }, g({
			label: j("menu.removeBlock"),
			danger: !0,
			icon: b("trash"),
			onClick: () => e.canvas.removeSelection()
		}))];
		a.push(y("div", { class: `ls-insp-h cat-${i.category}` }, b(i.icon ?? "blocks"), y("b", {}, n.label(i)), Xe(n, z(n, t, (t) => e.componentOf(t))))), i.description && a.push(y("p", { class: "ls-hint" }, n.label({ label: i.description }))), i.obsolete && a.push(y("p", { class: "ls-insp-note warn" }, [j("block.obsolete"), n.label({ label: i.obsolete })].filter(Boolean).join(" "))), i.role || a.push(this.#x(j("inspector.label"), O({
			value: t.label ?? "",
			placeholder: n.label(i),
			maxLength: 80,
			onChange: (e) => r.setLabel(t.id, e.trim())
		})));
		let o = r.groupOf(t.id);
		o && a.push(y("div", { class: "ls-port-line" }, b("group"), y("span", {}, j("group.inGroup", { name: o.name })), y("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => e.canvas.select([], [], { groups: [o.id] })
		}, j("group.show")))), i.role === "component" && a.push(...this.#v(e, t));
		let s = (i.config ?? []).filter((e) => i.role !== "component");
		if (s.length) {
			a.push(this.#b(j("inspector.settings")));
			let o = new Set(s.filter((e) => this.#c(r, t, i, e)).map((e) => e.key));
			for (let r of s) {
				if (r.when && !Object.entries(r.when).every(([e, n]) => o.has(e) || (Array.isArray(n) ? n.includes(t.config[e]) : t.config[e] === n))) continue;
				let s = r.type === "checkbox" ? y("div", { class: "ls-field" }, _({
					value: !!t.config[r.key],
					label: n.label(r),
					onChange: (n) => e.doc.setConfig(t.id, r.key, n)
				})) : this.#x(n.label(r), this.#m(e, t, i, r));
				if (a.push(y("div", { class: `ls-set${o.has(r.key) ? " linked" : ""}` }, s, this.#l(e, t, i, r, o.has(r.key)))), o.has(r.key)) {
					let e = r.link === "port" ? oe(r, A.lang) : w(t, i, { lang: A.lang }).inputs.find((e) => e.name === r.link)?.label ?? r.link;
					a.push(y("p", { class: "ls-hint ls-set-hint" }, j(r.link === "port" ? "inspector.settingLinked" : "inspector.settingInput", { name: e })));
				}
			}
			(i.role === "schemaIn" || i.role === "schemaOut") && a.push(...this.#_(e, t, i));
		}
		if (i.role === "drawing") return a.push(y("p", { class: "ls-hint" }, j("inspector.drawingHint"))), a.push(this.#b(j("inspector.block"))), a.push(y("p", { class: "ls-hint mono" }, `${i.type} v${i.version}`)), a;
		let c = i.role === "component" ? e.canvas && this.#y(e, t) : null, l = w(t, i, {
			lang: A.lang,
			component: c,
			errorLabel: j("port.error")
		});
		a.push(this.#b(j("inspector.ports"))), a.push(this.#o(e, t, i, l, c));
		let u = c?.def?.grow ? tt(n, t.config.window) : null;
		if (u && a.push(...nt(n, u, u.find(t.config.component).node, c.def, { disabled: e.canvas?.readOnly })), i.grow && !c) {
			let e = [];
			for (let a of ["inputs", "outputs"]) {
				let o = i.grow[a];
				if (!o) continue;
				let s = t.added?.[a]?.length ?? 0, c = Math.min(o.max, n.limits?.maxAddedPorts ?? 32);
				e.push(g({
					label: j(a === "inputs" ? "inspector.addInput" : "inspector.addOutput"),
					icon: b("plus"),
					primary: !0,
					onClick: () => {
						try {
							r.addPort(t.id, i, a, {
								limit: c,
								lang: A.lang
							});
						} catch (e) {
							S(n.win, {
								icon: "warning",
								title: e.message
							});
						}
					}
				})), s >= c && (e.at(-1).disabled = !0), e.push(y("span", { class: "ls-hint" }, j("inspector.addedCount", {
					n: s,
					max: c
				})));
			}
			a.push(y("div", { class: "ls-insp-acts col" }, ...e));
		}
		a.push(this.#b(j("inspector.block")));
		let d = (n.catalog?.packages ?? []).find((e) => e.blocks.some((e) => e.type === i.type));
		return a.push(y("p", { class: "ls-hint mono" }, `${i.type} v${i.version}${d ? ` · ${d.name} ${d.version}` : ""}`)), a;
	}
	#o(e, t, n, r, i) {
		let a = e.doc, o = [], s = i ? tt(this.#e, t.config.window) : null, c = s?.find(t.config.component)?.node, l = !!e.canvas?.readOnly;
		for (let u of ["inputs", "outputs"]) {
			let d = r[u];
			if (!d.length) continue;
			o.push(y("tr", { class: "side" }, y("th", { colspan: 4 }, j(u === "inputs" ? "inspector.inputs" : "inspector.outputs"))));
			let f = d.filter((e) => e.added);
			for (let r of d) {
				let d = r.added && i && c ? rt(this.#e, s, c, i.def, u, r, { disabled: l }) : r.added && n.grow?.[u]?.name === "user" && !i ? O({
					value: r.label,
					maxLength: 60,
					className: "ls-port-name",
					onChange: (e) => a.renamePort(t.id, u, r.name, e)
				}) : y("span", { class: r.added ? "added" : "" }, r.label), p;
				if (r.setting) {
					let i = (n.config ?? []).find((e) => e.key === r.setting);
					p = y("button", {
						type: "button",
						class: "ls-link-btn danger",
						disabled: e.canvas?.readOnly,
						onclick: () => i && this.#u(e, t, n, i, !1)
					}, j("inspector.unlinkShort"));
				} else if (!r.added) p = y("span", {
					class: "ls-lock",
					title: j("inspector.basePort")
				}, b("lock"));
				else if (i && c) p = it(this.#e, s, t.config.window, c, u, r, { disabled: l });
				else if (i) p = y("span", { class: "ls-hint" }, j("inspector.ofComponent"));
				else {
					let n = f.indexOf(r);
					p = y("span", { class: "ls-port-acts" }, y("button", {
						type: "button",
						class: "ls-icon-btn",
						title: j("inspector.up"),
						disabled: n === 0,
						onclick: () => a.movePort(t.id, u, n, n - 1)
					}, b("arrowUp")), y("button", {
						type: "button",
						class: "ls-icon-btn",
						title: j("inspector.down"),
						disabled: n === f.length - 1,
						onclick: () => a.movePort(t.id, u, n, n + 1)
					}, b("arrowDown")), y("button", {
						type: "button",
						class: "ls-link-btn danger",
						onclick: () => this.#p(e, t, u, r)
					}, j("inspector.removePort")));
				}
				o.push(y("tr", { class: `${r.error ? "err" : ""}${r.hidden && !this.#s(a, t, u, r) ? " hid" : ""}` }, y("td", { class: `vis${a.groupOf(t.id) ? " two" : ""}` }, this.#d(e, t, u, r), this.#i(e, t, u, r)), y("td", { class: "nm" }, y("i", { class: `ls-dotc t-${r.type}` }), d), y("td", { class: "ty" }, j(`type.${r.type}`)), y("td", { class: "acts" }, p))), u === "inputs" && !r.error && !i && o.push(y("tr", { class: "opts" }, y("td", { colspan: 4 }, this.#f(a, t, r))));
			}
		}
		return y("table", { class: "ls-ports" }, ...o);
	}
	#s(e, t, n, r) {
		return e.linksOf(t.id, r.name, n).length > 0;
	}
	#c(e, t, n, r) {
		if (!r.link) return !1;
		if (r.link === "port") return (t.settings ?? []).includes(r.key);
		let i = w(t, n, { lang: A.lang }).inputs.find((e) => e.name === r.link);
		return !!i && (!i.hidden || e.linksOf(t.id, i.name, "inputs").length > 0);
	}
	#l(e, t, n, r, i) {
		let a = !!r.link, o = j(a ? i ? "inspector.unlinkSetting" : "inspector.linkSetting" : "inspector.notLinkable");
		return y("button", {
			type: "button",
			class: `ls-icon-btn ls-set-link${i ? " on" : ""}`,
			title: o,
			"aria-label": `${o}: ${this.#e.label(r)}`,
			"aria-pressed": a ? i ? "true" : "false" : null,
			"aria-disabled": a ? null : "true",
			disabled: e.canvas?.readOnly,
			onclick: () => {
				a && this.#u(e, t, n, r, !i);
			}
		}, b("link"));
	}
	async #u(e, t, n, r, i) {
		let a = e.doc, o = r.link === "port" ? p + r.key : r.link, s = i ? [] : a.linksOf(t.id, o, "inputs");
		if (s.length && await S(this.#e.win, {
			icon: "warning",
			title: j("inspector.unlinkSettingQ", { name: this.#e.label(r) }),
			text: j("inspector.removeLinks", { n: s.length }),
			buttons: ["cancel", {
				value: "ok",
				label: j("inspector.unlinkShort"),
				danger: !0
			}]
		}) !== "ok") return;
		if (r.link === "port") {
			a.setSettingLinked(t.id, r.key, i);
			return;
		}
		let c = w(t, n, { lang: A.lang }).inputs.find((e) => e.name === o);
		s.length && a.disconnect(s), a.setPortHidden(t.id, "inputs", o, !i, c?.hiddenByDefault ?? null);
	}
	#d(e, t, n, r) {
		let i = this.#s(e.doc, t, n, r), a = r.hidden && !i, o = `${n}:${r.name}`;
		return y("button", {
			type: "button",
			class: `ls-icon-btn ls-eye${a ? " off" : ""}`,
			title: j(i ? "inspector.linkedPort" : a ? "inspector.showPort" : "inspector.hidePort"),
			"aria-label": `${j(i ? "inspector.linkedPort" : a ? "inspector.showPort" : "inspector.hidePort")}: ${r.label}`,
			"aria-disabled": i ? "true" : null,
			disabled: e.canvas?.readOnly,
			dataset: { eye: o },
			onclick: () => {
				i || (e.doc.setPortHidden(t.id, n, r.name, !a, r.hiddenByDefault), [...this.el.querySelectorAll("[data-eye]")].find((e) => e.dataset.eye === o)?.focus());
			}
		}, b(a ? "eyeOff" : "eye"));
	}
	#f(e, t, n) {
		let r = t.ports?.[n.name] ?? {};
		return y("span", { class: "ls-in-opts" }, _({
			value: n.setting ? r.trigger === !0 : r.trigger !== !1,
			label: j("inspector.starts"),
			onChange: (r) => e.setPort(t.id, n.name, { trigger: r })
		}), n.type === "pulse" ? null : O({
			value: r.start === void 0 ? "" : JSON.stringify(r.start),
			placeholder: j("inspector.startValue"),
			className: "ls-start",
			mono: !0,
			onChange: (r) => {
				let i = r.trim();
				if (i === "") i = null;
				else try {
					i = JSON.parse(i);
				} catch {}
				e.setPort(t.id, n.name, { start: i });
			}
		}));
	}
	async #p(e, t, n, r) {
		let i = e.doc, a = i.linksOf(t.id, r.name, n);
		a.length && await S(this.#e.win, {
			icon: "warning",
			title: j("inspector.removeQ", { name: r.label }),
			text: j("inspector.removeLinks", { n: a.length }),
			buttons: ["cancel", {
				value: "ok",
				label: j("inspector.removePort"),
				danger: !0
			}]
		}) !== "ok" || i.removePort(t.id, n, r.name);
	}
	#m(e, t, n, r) {
		let i = e.doc, a = this.#e, o = t.config[r.key], s = (s) => {
			(n.role === "schemaIn" || n.role === "schemaOut") && r.key === "port" && a.ws?.project && a.ws.project.renamePortRef(e.name, String(o ?? ""), String(s)), i.setConfig(t.id, r.key, s);
		};
		switch (r.type) {
			case "checkbox": return _({
				value: !!o,
				onChange: s
			});
			case "select": return T({
				value: o,
				options: (r.options ?? []).map((e) => typeof e == "object" ? {
					value: e.value,
					label: a.label(e)
				} : {
					value: e,
					label: pt(r.key, e)
				}),
				onChange: s
			});
			case "number": return O({
				type: "number",
				value: o ?? "",
				min: r.min,
				max: r.max,
				step: r.step ?? "any",
				onChange: (e) => s(e === "" ? null : Number(e))
			});
			case "console": return T({
				value: o ?? "main",
				options: this.#g().map((e) => ({
					value: e.id,
					label: e.name
				})),
				onChange: s
			});
			case "secret": return this.#h(o, s);
			case "code": return Qe({
				value: o ?? "",
				onChange: s,
				rows: 6,
				maxLength: r.maxLength ?? 2e4,
				mono: !0,
				className: "ls-code",
				label: a.label(r)
			});
			case "json": return O({
				value: o === void 0 ? "" : JSON.stringify(o),
				mono: !0,
				onChange: (e) => {
					try {
						s(JSON.parse(e));
					} catch {
						s(e);
					}
				}
			});
			case "textarea": return Qe({
				value: o ?? "",
				onChange: s
			});
			case "color": return $e({
				value: o ?? "",
				onChange: s
			});
			default: return O({
				value: o ?? "",
				maxLength: 2e3,
				onChange: s
			});
		}
	}
	#h(e, t) {
		let n = typeof e == "string" && e !== "", r = y("div", { class: "ls-secret-status" }, j(n ? "inspector.secretSaved" : "inspector.secretEmpty")), i = O({
			type: "password",
			value: "",
			placeholder: n ? "••••••••" : "",
			onChange: async (e) => {
				if (e !== "") try {
					t(await x.seal(e));
				} catch (e) {
					r.textContent = j("inspector.secretFailed", { message: e?.message ?? String(e) });
				}
			}
		}), a = n ? g({
			label: j("inspector.secretClear"),
			onClick: () => t("")
		}) : null;
		return y("div", { class: "ls-secret" }, i, r, a);
	}
	#g() {
		return (this.#e.ws?.project?.data.consoles.list ?? this.#e.current?.doc?.data.consoles?.list ?? [{
			id: "main",
			name: j("console.main")
		}]).map((e) => ({
			id: e.id,
			name: e.id === "main" ? `${e.name || j("console.main")} ★` : e.name
		}));
	}
	#_(e, t, n) {
		let r = this.#e.ws?.project;
		if (!r) return [y("p", { class: "ls-hint" }, j("inspector.aloneHint"))];
		let i = `${e.name}:${t.config.port}`, a = r.data.links.filter((e) => n.role === "schemaOut" ? e.from === i : e.to === i), o = [this.#b(j("inspector.projectLinks"))];
		a.length || o.push(y("p", { class: "ls-hint" }, j("inspector.noProjectLinks")));
		for (let e of a) {
			let t = n.role === "schemaOut" ? e.to : e.from;
			o.push(y("div", { class: "ls-port-line" }, b(n.role === "schemaOut" ? "arrowRight" : "arrowLeft"), y("span", {}, t.replace(":", " › ")), y("button", {
				type: "button",
				class: "ls-link-btn danger",
				onclick: () => r.unlink(e.from, e.to)
			}, j("inspector.unlink"))));
		}
		return o.push(y("div", { class: "ls-insp-acts" }, g({
			label: j("inspector.inMap"),
			icon: b("grid"),
			onClick: () => this.#e.openMap()
		}))), o;
	}
	#v(e, t) {
		let n = this.#e.ws, r = [this.#b(j("inspector.component"))];
		if (!n?.project) return [...r, y("p", { class: "ls-hint" }, j("inspector.componentAlone"))];
		let i = Object.keys(n.project.data.windows);
		r.push(this.#x(j("inspector.window"), T({
			value: t.config.window,
			options: i,
			onChange: (n) => {
				e.doc.setConfig(t.id, "window", n), e.doc.setConfig(t.id, "component", "");
			}
		})));
		let a = n.loaded(n.project.data.windows[t.config.window] ?? ""), o = a ? a.components((e) => this.#e.componentDef(e)).map((e) => ({
			value: e.id,
			label: `${e.props?.label || e.props?.text || e.id} · ${this.#e.label(this.#e.componentDef(e.type)) || e.type}`
		})) : [];
		return r.push(this.#x(j("inspector.componentName"), T({
			value: t.config.component,
			options: [{
				value: "",
				label: "—"
			}, ...o],
			onChange: (n) => e.doc.setConfig(t.id, "component", n)
		}))), r;
	}
	#y(e, t) {
		let n = this.#e.ws, r = n?.project?.data.windows[t.config.window], i = r ? n.loaded(r)?.find(t.config.component)?.node : null;
		return i ? {
			def: this.#e.componentDef(i.type),
			added: i.added ?? {
				inputs: [],
				outputs: []
			}
		} : null;
	}
	#b(e) {
		return y("h5", { class: "ls-sec" }, e);
	}
	#x(e, t) {
		return y("label", { class: "ls-field" }, y("span", {}, e), t);
	}
};
function pt(e, t) {
	let n = `opt.${e}.${t}`, r = j(n);
	return r === n ? String(t) : r;
}
// src/logicstudio/bottom.js
var mt = class {
	el;
	#e;
	#t;
	#n;
	#r = "main";
	#i = /* @__PURE__ */ new Map();
	#a = [];
	#o = D.get("logicstudio.panels", {})?.bottomCollapsed !== !1;
	constructor(e) {
		this.#n = e, this.#e = y("div", {
			class: "ls-btabs",
			role: "tablist"
		}), this.#t = y("div", { class: "ls-bbody" }), this.el = y("div", { class: "ls-bottom" }, this.#e, this.#t);
	}
	#s() {
		let e = this.#n.runner.consoles;
		return e ? e.list().map((e) => ({
			id: e.id,
			name: e.name,
			color: e.color,
			main: e.main,
			ask: !!e.ask
		})) : (this.#n.ws?.project?.data.consoles.list ?? [{
			id: "main",
			name: j("console.main")
		}]).map((e) => ({
			id: e.id,
			name: e.id === "main" ? e.name || j("console.main") : e.name,
			color: e.color ?? null,
			main: e.id === "main",
			ask: !1
		}));
	}
	attach(e) {
		for (let e of this.#i.values()) e.destroy();
		this.#i.clear(), e && (e.on("change", ({ console: t }) => {
			if (this.#o && I.get().autoPanels) {
				let n = t ? e.get(t) : e.list().find((e) => e.lines.length);
				n?.lines.length && (this.#r = n.id, this.#n.reveal("bottom"));
			}
			this.render();
		}), e.on("ask", ({ console: e }) => {
			this.#r = e, this.#o = !1, this.render(), this.#n.refreshBar(), this.#i.get(e)?.focus();
		}), e.on("done", () => this.render())), this.render();
	}
	get collapsed() {
		return this.#o;
	}
	setCollapsed(e, { remember: t = !0 } = {}) {
		if (this.#o = !!e, t) try {
			D.set("logicstudio.panels", {
				...D.get("logicstudio.panels", {}),
				bottomCollapsed: this.#o
			});
		} catch {}
		this.render();
	}
	setProblems(e) {
		this.#a = e, e.length && (this.#r = "problems", this.#o = !1, this.#n.refreshBar()), this.render();
	}
	render() {
		let e = this.#s();
		this.#r !== "problems" && !e.some((e) => e.id === this.#r) && (this.#r = "main");
		let t = (e, t, n = []) => y("button", {
			type: "button",
			role: "tab",
			class: this.#r === e ? "on" : "",
			"aria-selected": String(this.#r === e),
			onclick: () => {
				this.#r = e, this.#o ? (this.setCollapsed(!1), this.#n.refreshBar()) : this.render();
			}
		}, ...n, t), n = e.map((e) => t(e.id, e.name, [y("i", {
			class: "cdot",
			style: `background:${e.color || "#6b7280"}`
		}), ...e.main ? [y("b", {
			class: "star",
			title: j("console.mainHint")
		}, "★")] : []]));
		for (let [t, r] of e.entries()) r.ask && n[t].append(y("b", {
			class: "kb",
			title: j("console.asking")
		}, "⌨"));
		let r = this.#n.ws, i = [y("span", { class: "sp" })];
		if (this.#r !== "problems" && this.#n.runner.consoles && i.push(y("button", {
			type: "button",
			class: "act",
			onclick: () => this.#d(this.#r)
		}, j("console.detach"))), i.push(y("button", {
			type: "button",
			class: "act",
			title: j(this.#o ? "console.expand" : "console.collapse"),
			onclick: () => {
				this.setCollapsed(!this.#o), this.#n.refreshBar();
			}
		}, b(this.#o ? "arrowUp" : "arrowDown"))), this.#e.replaceChildren(...[
			...n,
			r?.project ? y("button", {
				type: "button",
				class: "add",
				title: j("console.add"),
				onclick: () => this.#u()
			}, "+") : null,
			y("span", { class: "bsep" }),
			t("problems", j("problems.title"), this.#a.length ? [y("span", { class: "n" }, String(this.#a.length))] : []),
			...i
		].filter(Boolean)), this.el.classList.toggle("collapsed", this.#o), this.#o) {
			this.#t.replaceChildren();
			return;
		}
		if (this.#r === "problems") {
			this.#t.replaceChildren(this.#c());
			return;
		}
		let a = this.#n.runner.consoles;
		if (!a) {
			this.#t.replaceChildren(y("p", { class: "ls-empty" }, j("console.idle")));
			return;
		}
		let s = this.#i.get(this.#r);
		s || (s = new o(a, {
			console: this.#r,
			labels: {
				hint: j("console.hint"),
				kinds: {
					text: j("kind.text"),
					number: j("kind.number"),
					bool: j("kind.bool"),
					key: j("kind.key")
				}
			}
		}), this.#i.set(this.#r, s)), (this.#t.childNodes.length !== 1 || this.#t.firstChild !== s.el) && this.#t.replaceChildren(s.el);
	}
	#c() {
		return this.#a.length ? y("ul", { class: "ls-problems" }, ...this.#a.map((e) => y("li", {
			class: e.level ?? "error",
			tabIndex: 0,
			onclick: () => this.#l(e.where),
			onkeydown: (t) => {
				t.key === "Enter" && this.#l(e.where);
			}
		}, b(e.level === "warning" ? "warning" : "error"), y("span", {}, e.message), e.where?.schema ? y("em", {}, e.where.schema) : e.where?.window ? y("em", {}, e.where.window) : null))) : y("p", { class: "ls-empty" }, j("problems.none"));
	}
	async #l(e) {
		let t = this.#n;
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
	async #u() {
		let e = this.#n.ws?.project;
		if (!e) return;
		let t = await S(this.#n.win, {
			icon: "terminal",
			title: j("console.add"),
			fields: [{
				name: "name",
				label: j("explorer.name"),
				value: "",
				required: !0,
				maxLength: 60
			}],
			buttons: ["cancel", {
				value: "ok",
				label: j("common.create"),
				primary: !0
			}]
		});
		t?.button === "ok" && (this.#r = e.addConsole(t.values.name.trim()), this.render());
	}
	#d(e) {
		let t = this.#n.runner.consoles, n = t?.get(e);
		if (!n) return;
		let r = new h({
			title: j("console.windowTitle", { name: n.name }),
			subtitle: this.#n.ws?.name ?? "",
			icon: "terminal",
			width: 560,
			height: 340
		}), i = new o(t, {
			console: e,
			labels: { hint: j("console.hint") }
		});
		r.body.append(i.el), r.on("destroy", () => i.destroy()), this.#n.openWindow(r, `console-${e}`);
	}
}, ht = "logicstudio.args";
function gt(e) {
	let t = [], n = "", r = !1, i = null, a = String(e ?? "");
	for (let e = 0; e < a.length; e++) {
		let o = a[e];
		i === "'" ? o === "'" ? i = null : n += o : o === "\\" && e + 1 < a.length && (i !== "\"" || "\"\\$`".includes(a[e + 1])) ? (n += a[++e], r = !0) : i === "\"" ? o === "\"" ? i = null : n += o : o === "'" || o === "\"" ? (i = o, r = !0) : /\s/.test(o) ? r &&= (t.push(n), n = "", !1) : (n += o, r = !0);
	}
	return r && t.push(n), t;
}
var _t = class {
	program = null;
	live = null;
	result = "";
	consoles = null;
	#e;
	#t = null;
	#n = 5;
	constructor(e) {
		this.#e = e;
	}
	statusText() {
		if (!this.program) return "";
		let e = Math.floor((Date.now() - (this.program.started ?? Date.now())) / 1e3);
		return j("run.testing", { time: `${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}` });
	}
	async test() {
		let e = this.#e;
		if (!e.ws || this.program) return;
		e.bottom.setProblems([]);
		let t;
		try {
			t = await e.ws.documents();
		} catch (t) {
			e.bottom.setProblems([{ message: t.message }]);
			return;
		}
		let n = this.#a(t);
		if (n.some((e) => e.level !== "warning")) {
			e.bottom.setProblems(n);
			return;
		}
		this.result = "";
		try {
			let n = await x.status().catch(() => null);
			this.#n = n?.limits?.testMinutes ?? 5;
			let r = gt(this.argsText());
			this.program = await x.start({
				kind: "test",
				name: e.ws.name,
				documents: t,
				lang: A.lang,
				watch: !0,
				...r.length && { args: r }
			});
		} catch (t) {
			e.bottom.setProblems([...n, {
				message: t.message,
				where: t.details?.where ?? null
			}]);
			return;
		}
		n.length && e.bottom.setProblems(n), this.live = x.live(this.program.id);
		let { display: r } = e.linkDisplay;
		!r.portValues && !r.linkValues && this.live.values(!1), this.consoles = new s(this.live), this.live.on("status", ({ status: t, error: n }) => {
			t !== "running" && (t === "failed" && n && e.bottom.setProblems([{ message: n }]), this.#i());
		}), this.live.on("finished", ({ value: e }) => {
			let t = JSON.stringify(e) ?? "null";
			this.result = j("run.closed", { value: t.length > 60 ? `${t.slice(0, 59)}…` : t });
		}), this.live.on("gone", () => this.#i()), this.live.on("error", ({ message: t }) => e.bottom.setProblems([{ message: t }])), e.bottom.attach(this.consoles), this.attachAll(), this.#t = setInterval(() => e.renderStatus(), 1e3), e.refreshBar(), e.renderStatus();
	}
	argsText() {
		let e = this.#r(), t = D.get(ht, {}) ?? {};
		return e && typeof t[e] == "string" ? t[e] : "";
	}
	#r() {
		let e = this.#e.ws, t = e?.projectFile ?? e?.single;
		try {
			return t ? v.path(t) : null;
		} catch {
			return null;
		}
	}
	async editArgs() {
		let e = this.#e, t = this.#r();
		if (!t) return;
		let n = await S(e.win, {
			icon: "info",
			title: j("args.title"),
			text: j("args.text"),
			fields: [{
				name: "args",
				label: j("args.label"),
				value: this.argsText(),
				placeholder: j("args.placeholder"),
				maxLength: 4e3
			}],
			buttons: ["cancel", {
				value: "ok",
				label: j("args.save"),
				primary: !0
			}],
			width: 520
		});
		if (n?.button !== "ok") return;
		let r = { ...D.get(ht, {}) ?? {} }, i = String(n.values.args ?? "").trim();
		i ? r[t] = i : delete r[t];
		let a = Object.keys(r);
		for (let e of a.slice(0, Math.max(0, a.length - 50))) delete r[e];
		try {
			D.set(ht, r);
		} catch {}
		e.refreshBar();
	}
	attachAll() {
		for (let e of this.#e.tabs) this.attachTab(e);
	}
	attachTab(e) {
		this.live && (e.kind === "schema" && e.view.canvas.attach(this.live, e.label), e.kind === "window" && e.view.attach?.(this.live, e.label));
	}
	async stop() {
		if (!this.program) return;
		let e = this.program.id;
		this.#i(), await x.stop(e).catch(() => {});
	}
	#i() {
		if (this.program) {
			clearInterval(this.#t);
			for (let e of this.#e.tabs) e.kind === "schema" && e.view.canvas.detach(), e.kind === "window" && e.view.detach?.();
			this.live?.close(), this.program = null, this.live = null, this.#e.refreshBar(), this.#e.renderStatus();
		}
	}
	async activate() {
		let e = this.#e, t = e.ws;
		if (!t) return;
		if (t.dirty) {
			if (await S(e.win, {
				icon: "warning",
				title: j("run.saveFirst"),
				text: j("run.saveFirstText"),
				buttons: ["cancel", {
					value: "save",
					label: j("close.saveAll"),
					primary: !0
				}]
			}) !== "save") return;
			await e.saveAll();
		}
		let n = t.projectFile ?? t.single, r = v.path(n);
		try {
			let n = (await x.programs()).filter((e) => e.kind === "active" && e.source?.path === r);
			if (n.length) {
				if (await S(e.win, {
					icon: "power",
					title: j("run.alreadyActive", { name: t.name }),
					text: j("run.alreadyActiveText"),
					buttons: ["cancel", {
						value: "replace",
						label: j("run.replace"),
						primary: !0
					}]
				}) !== "replace") return;
				for (let e of n) await x.forget(e.id);
			}
			let i = await t.documents(), a = await x.start({
				kind: "active",
				name: t.name,
				documents: i,
				source: { path: r },
				lang: A.lang
			});
			await S(e.win, {
				icon: "power",
				title: j("run.activated", { name: a.name }),
				text: j("run.activatedText")
			}), e.home.refresh();
		} catch (t) {
			e.bottom.setProblems([{
				message: t.message,
				where: t.details?.where ?? null
			}]);
		}
	}
	#a(e) {
		let t = this.#e, n = [];
		for (let [r, i] of Object.entries(e.schemas)) for (let a of i.blocks ?? []) {
			let i = t.blockDef(a.type);
			if (!i) n.push({
				message: j("problems.missingBlock", {
					block: a.label ?? a.id,
					type: a.type
				}),
				where: {
					schema: r,
					block: a.id
				}
			});
			else {
				if (i.role === "component") {
					let t = e.windows[a.config?.window];
					t ? JSON.stringify(t.root).includes(`"id":"${a.config.component}"`) || n.push({
						message: j("problems.noComponent", {
							block: a.id,
							component: a.config?.component ?? ""
						}),
						where: {
							schema: r,
							block: a.id
						}
					}) : n.push({
						message: j("problems.noWindow", {
							block: a.id,
							window: a.config?.window ?? ""
						}),
						where: {
							schema: r,
							block: a.id
						}
					});
				}
				i.role !== "schemaIn" && i.role !== "schemaOut" || String(a.config?.port ?? "").trim() || n.push({
					message: j("problems.noPortName"),
					where: {
						schema: r,
						block: a.id
					}
				});
			}
		}
		return e.project && Object.keys(e.windows).length && !e.project.main && n.push({
			level: "warning",
			message: j("problems.noMain")
		}), n;
	}
}, W = {
	status: null,
	programs: null,
	catalog: null,
	error: "",
	loading: !1
}, vt = () => te.user?.role === "admin", G = () => e.logic;
function K() {
	Object.assign(W, {
		status: null,
		programs: null,
		catalog: null,
		error: ""
	});
}
function yt(e) {
	W.loading || (W.loading = !0, Promise.all([
		G().status(),
		G().programs(),
		G().catalog({ fresh: !0 })
	]).then(([e, t, n]) => {
		Object.assign(W, {
			status: e,
			programs: t,
			catalog: n,
			error: ""
		});
	}, (e) => {
		W.error = e.message;
	}).finally(() => {
		W.loading = !1, e();
	}));
}
var bt = (e) => (!W.status && !W.error && yt(e), !!W.status), xt = () => [{ rows: [{
	label: W.error ? j("settings.noEngine") : j("settings.loading"),
	description: W.error || void 0
}] }];
function q(e, t, n = `${e} / ${t}`) {
	return y("span", { class: "ls-set-bar" }, y("b", {}, n), y("i", {}, y("i", { style: `width:${t ? Math.min(100, e / t * 100) : 0}%` })));
}
function St(e, t) {
	return e.length ? y("table", { class: "ls-set-table" }, y("tr", {}, y("th", {}, j("settings.program")), y("th", {}, j("settings.kind")), y("th", {}, j("settings.state")), y("th", {}, j("settings.since")), y("th", {})), ...e.map((e) => y("tr", {}, y("td", {}, y("b", {}, e.name), e.source?.path ? y("small", {}, e.source.path) : null, e.error ? y("small", { class: "err" }, e.error) : null), y("td", {}, j(`settings.kind.${e.kind}`)), y("td", {}, j(`settings.state.${e.status}`)), y("td", {}, e.started ? A.date(e.started, {
		dateStyle: "short",
		timeStyle: "short"
	}) : "—"), y("td", {}, e.status === "running" || e.status === "starting" ? g({
		label: j("settings.stop"),
		danger: !0,
		confirm: j("settings.stopConfirm"),
		onClick: () => G().stop(e.id).then(() => {
			K(), t();
		})
	}) : g({
		label: j("settings.forget"),
		onClick: () => G().forget(e.id).then(() => {
			K(), t();
		})
	}))))) : y("p", { class: "ls-set-empty" }, j("settings.noPrograms"));
}
function Ct(e) {
	if (!bt(e)) return xt();
	let t = W.status, n = t.quota;
	return [
		{
			title: j("settings.mine.usage"),
			rows: [
				{
					label: j("settings.active"),
					description: j("settings.activeHint"),
					control: q(t.active, n.maxActive)
				},
				{
					label: j("settings.tests"),
					description: j("settings.testsHint", { min: t.limits.testMinutes }),
					control: q(t.tests, n.maxTests)
				},
				{
					label: j("settings.net"),
					control: q(t.net, n.netPerMinute)
				},
				{
					label: j("settings.log"),
					control: q(t.log, n.logMb * 1024 * 1024, `${Math.round(t.log / 1024)} KB / ${n.logMb} MB`)
				},
				{
					label: j("settings.cpuMem"),
					control: j("settings.cpuMemValue", {
						cpu: n.cpuPercent,
						mem: n.memoryMb
					})
				}
			]
		},
		{
			title: j("settings.mine.programs"),
			content: () => St(W.programs ?? [], e)
		},
		...vt() ? [{
			title: j("settings.admin.title"),
			rows: [{
				label: j("settings.admin.where"),
				description: j("settings.admin.whereHint"),
				control: () => g({
					label: j("settings.admin.open"),
					onClick: () => le("settings", { tab: "logicstudio" })
				})
			}]
		}] : []
	];
}
function wt(e) {
	if (!bt(e)) return xt();
	let t = A.lang, n = (e) => e && typeof e == "object" ? e[t] ?? e.en : String(e ?? "");
	return [{
		title: j("settings.packages.title"),
		rows: (W.catalog?.packages ?? []).map((e) => ({
			label: `${n(e.label)} · ${e.name} ${e.version}`,
			description: j("settings.packages.counts", {
				blocks: e.blocks.length,
				components: e.components.length
			})
		}))
	}, { rows: [{
		label: j("settings.packages.more"),
		description: j("settings.packages.moreHint")
	}] }];
}
function Tt(t, n) {
	let r = I.get(), i = (e) => {
		I.set(e), t.applyPrefs(), n();
	}, a = r.palette === "window", o = !a;
	return [{
		title: j("settings.palette.where"),
		rows: [{
			label: j("settings.palette.show"),
			description: j(a ? "settings.palette.windowHint" : "settings.palette.panelHint"),
			control: () => e.segmented({
				value: r.palette,
				label: j("settings.palette.show"),
				options: [{
					value: "panel",
					label: j("settings.palette.panel")
				}, {
					value: "window",
					label: j("settings.palette.window")
				}],
				onChange: (e) => i({ palette: e })
			})
		}]
	}, {
		title: j("settings.palette.windowTitle"),
		rows: [
			{
				label: j("settings.palette.iconSize"),
				control: () => e.segmented({
					value: r.iconSize,
					label: j("settings.palette.iconSize"),
					options: [
						"s",
						"m",
						"l"
					].map((e) => ({
						value: e,
						label: j(`settings.palette.size.${e}`),
						disabled: o
					})),
					onChange: (e) => i({ iconSize: e })
				})
			},
			{
				label: j("settings.palette.names"),
				description: j("settings.palette.namesHint"),
				control: () => e.toggle({
					value: r.names,
					disabled: o,
					label: j("settings.palette.names"),
					onChange: (e) => i({ names: e })
				})
			},
			{
				label: j("settings.palette.onTop"),
				description: j("settings.palette.onTopHint"),
				control: () => e.toggle({
					value: r.onTop,
					disabled: o,
					label: j("settings.palette.onTop"),
					onChange: (e) => i({ onTop: e })
				})
			},
			{
				label: j("settings.palette.autoOpen"),
				description: j("settings.palette.autoOpenHint"),
				control: () => e.toggle({
					value: r.autoOpen,
					disabled: o,
					label: j("settings.palette.autoOpen"),
					onChange: (e) => i({ autoOpen: e })
				})
			},
			...a ? [{
				label: j("settings.palette.openNow"),
				control: () => g({
					label: j("settings.palette.openButton"),
					onClick: () => t.openPalette()
				})
			}] : []
		]
	}];
}
function Et(t) {
	let n = I.get();
	return [{
		title: j("settings.panels.title"),
		rows: [{
			label: j("settings.panels.auto"),
			description: j("settings.panels.autoHint"),
			control: () => e.toggle({
				value: n.autoPanels,
				label: j("settings.panels.auto"),
				onChange: (e) => {
					I.set({ autoPanels: e }), t();
				}
			})
		}]
	}];
}
function Dt(t, n) {
	let r = I.get(), i = (e) => {
		t.setLinkPrefs(e), n();
	}, a = (t, n, a) => ({
		label: j(n),
		description: j(a),
		control: () => e.toggle({
			value: r[t],
			label: j(n),
			onChange: (e) => i({ [t]: e })
		})
	}), o = {
		...e.LOGIC_TYPE_COLORS,
		...r.typeColors
	}, s = Object.keys(r.typeColors).length > 0;
	return [
		{
			title: j("settings.schemas.values"),
			rows: [
				a("portValues", "settings.schemas.portValues", "settings.schemas.portValuesHint"),
				a("linkValues", "settings.schemas.linkValues", "settings.schemas.linkValuesHint"),
				...!r.portValues && !r.linkValues ? [{
					label: j("settings.schemas.hidden"),
					description: j("settings.schemas.hiddenHint")
				}] : []
			]
		},
		{
			title: j("settings.schemas.links"),
			rows: [a("linkArrows", "settings.schemas.arrows", "settings.schemas.arrowsHint")]
		},
		{
			title: j("settings.schemas.colors"),
			rows: [...Object.keys(e.LOGIC_TYPE_COLORS).map((t) => ({
				label: j(`settings.schemas.type.${t}`),
				control: () => e.textField({
					type: "color",
					value: o[t],
					label: j(`settings.schemas.type.${t}`),
					className: "ls-set-color",
					onChange: (n) => {
						let a = { ...r.typeColors };
						String(n).toLowerCase() === e.LOGIC_TYPE_COLORS[t] ? delete a[t] : a[t] = String(n).toLowerCase(), i({ typeColors: a });
					}
				})
			})), ...s ? [{
				label: j("settings.schemas.reset"),
				description: j("settings.schemas.resetHint"),
				control: () => g({
					label: j("settings.schemas.resetButton"),
					onClick: () => i({ typeColors: {} })
				})
			}] : []]
		}
	];
}
function Ot(t, n) {
	let r = t.settingsWindow;
	if (!r) {
		K();
		let n = () => r.view.render();
		r = new m({
			title: j("settings.title"),
			icon: "slider",
			width: 900,
			height: 580,
			tabs: [
				{
					id: "mine",
					icon: "user",
					get label() {
						return j("settings.mine.label");
					},
					get description() {
						return j("settings.mine.description");
					},
					sections: () => Ct(n)
				},
				{
					id: "packages",
					icon: "blocks",
					get label() {
						return j("settings.packages.label");
					},
					get description() {
						return j("settings.packages.description");
					},
					sections: () => wt(n)
				},
				{
					id: "palette",
					icon: "grid",
					get label() {
						return j("settings.palette.label");
					},
					get description() {
						return j("settings.palette.description");
					},
					sections: () => Tt(t, n)
				},
				{
					id: "panels",
					icon: "sidebar",
					get label() {
						return j("settings.panels.label");
					},
					get description() {
						return j("settings.panels.description");
					},
					sections: () => Et(n)
				},
				{
					id: "schemas",
					icon: "link",
					get label() {
						return j("settings.schemas.label");
					},
					get description() {
						return j("settings.schemas.description");
					},
					sections: () => Dt(t, n)
				}
			]
		}), r.view.on("select", () => {
			K(), r.view.render();
		});
		let i = e.locale?.on("change", () => {
			r.view.render(), r.setTitle(j("settings.title"), r.view.tab?.label ?? "");
		});
		r.on("destroy", () => {
			i?.(), t.settingsWindow === r && (t.settingsWindow = null);
		}), t.settingsWindow = r;
	}
	return n && r.view.tab?.id !== n && r.view.select(n), t.openWindow(r, "settings"), r;
}
// src/logicstudio/home.js
var kt = class {
	el;
	#e;
	#t = y("div", { class: "ls-home-progs" });
	#n = y("div", { class: "ls-usage" });
	constructor(e) {
		this.#e = e, this.el = y("div", { class: "ls-editor ls-home" }), this.render();
	}
	show() {
		this.render(), this.refresh();
	}
	render() {
		let e = this.#e, t = $.list().map((e) => v.get(e)).filter(Boolean);
		this.el.replaceChildren(y("div", { class: "ls-home-main" }, y("h2", {}, b("blocks"), j("app.name")), y("p", { class: "ls-hint" }, j("home.intro")), y("div", { class: "ls-home-acts" }, g({
			label: j("home.new"),
			icon: b("plus"),
			primary: !0,
			onClick: () => e.newProject()
		}), g({
			label: j("home.open"),
			icon: b("open"),
			onClick: () => e.openProjectPicker()
		})), y("h3", {}, j("home.recent")), t.length ? y("ul", { class: "ls-recent" }, ...t.map((t) => y("li", {}, y("button", {
			type: "button",
			onclick: () => e.open(t.id)
		}, b(t.name.endsWith(".lsch") ? "blocks" : "grid"), y("b", {}, t.name.replace(/\.(lsproj|lsch)$/i, "")), y("small", {}, v.path(t.parent)))))) : y("p", { class: "ls-empty" }, j("home.noRecent")), y("h3", {}, j("home.programs")), this.#t), y("div", { class: "ls-home-side" }, y("h3", {}, j("home.usage")), this.#n));
	}
	async refresh() {
		let e = [], t = null;
		try {
			[e, t] = await Promise.all([x.programs(), x.status()]);
		} catch {
			this.#t.replaceChildren(y("div", { class: "ls-notice" }, b("warning"), y("span", {}, j("home.noEngine")), g({
				label: j("home.appstore"),
				onClick: () => le("appstore")
			}))), this.#n.replaceChildren();
			return;
		}
		e.length ? this.#t.replaceChildren(y("table", { class: "ls-progs" }, y("tr", {}, y("th", {}, j("home.colName")), y("th", {}, j("home.colKind")), y("th", {}, j("home.colState")), y("th", {}, j("home.colSince")), y("th", {})), ...e.map((e) => y("tr", {}, y("td", {}, y("b", {}, e.name), e.source?.path ? y("small", {}, e.source.path) : null, e.error ? y("small", { class: "err" }, e.error) : null), y("td", {}, j(`kind.${e.kind}`)), y("td", {}, y("span", { class: `ls-st ${e.status}` }, j(`state.${e.status}`))), y("td", {}, e.started ? A.date(e.started, {
			dateStyle: "short",
			timeStyle: "short"
		}) : "—"), y("td", { class: "acts" }, e.status === "running" && e.windows?.length && k.logicHost ? y("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => k.logicHost.openMain(e.id)
		}, j("home.openWindow")) : null, e.source?.path && v.resolve(e.source.path) ? y("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => this.#e.open(v.resolve(e.source.path).id)
		}, j("home.openProject")) : null, e.status === "running" || e.status === "starting" ? y("button", {
			type: "button",
			class: "ls-link-btn",
			onclick: () => this.#r(e)
		}, j("home.stop")) : y("button", {
			type: "button",
			class: "ls-link-btn danger",
			onclick: () => x.forget(e.id).then(() => this.refresh())
		}, j("home.forget"))))))) : this.#t.replaceChildren(y("p", { class: "ls-empty" }, j("home.noPrograms")));
		let n = t.quota, r = (e, t, n, r = `${t} / ${n}`) => y("div", { class: "ls-u" }, y("span", {}, e), y("b", {}, r), y("i", { class: "bar" }, y("i", { style: `width:${n ? Math.min(100, t / n * 100) : 0}%` })));
		this.#n.replaceChildren(r(j("usage.active"), t.active, n.maxActive), r(j("usage.tests"), t.tests, n.maxTests), r(j("usage.net"), t.net, n.netPerMinute), r(j("usage.log"), t.log, n.logMb * 1024 * 1024, `${Math.round(t.log / 1024)} KB / ${n.logMb} MB`), y("p", { class: "ls-hint" }, j("usage.cpuMem", {
			cpu: n.cpuPercent,
			mem: n.memoryMb
		})), g({
			label: j("home.settings"),
			icon: b("slider"),
			onClick: () => Ot(this.#e, "mine")
		}));
	}
	async #r(e) {
		(e.kind !== "active" || await S(this.#e.win, {
			icon: "power",
			title: j("home.stopQ", { name: e.name }),
			text: j("home.stopText"),
			buttons: ["cancel", {
				value: "ok",
				label: j("home.stop"),
				danger: !0
			}]
		}) === "ok") && (await x.stop(e.id).catch(() => {}), this.refresh());
	}
}, J = {
	save: "logicstudio.save",
	test: "logicstudio.test",
	docs: "logicstudio.docs",
	palette: "logicstudio.palette"
}, Y = /* @__PURE__ */ new Set(), At = null, jt = () => [...Y].find((e) => e.win.active) ?? null;
function Mt(e) {
	return Y.add(e), At ??= Nt(), () => {
		Y.delete(e), Y.size || (At?.(), At = null);
	};
}
function Nt() {
	let e = () => j("app.name"), t = (t, n, r, i = () => !0, a = {}) => se.register({
		id: J[t],
		label: () => j(`cmd.${t}`),
		group: e,
		keys: n,
		when: () => {
			let e = jt();
			return !!e && i(e);
		},
		run: (e) => r(jt(), e),
		...a
	}), n = [
		t("save", ["Ctrl+S"], (e) => e.saveAll(), (e) => !!e.ws, { whenEditing: !0 }),
		t("test", ["F5"], (e) => e.runner.program ? e.runner.stop() : e.runner.test(), (e) => !!e.ws),
		t("docs", ["F1"], (e) => e.showDoc(e.docOfSelection())),
		t("palette", ["Ctrl+B"], (e) => e.togglePalette(), (e) => e.paletteInWindow, { whenEditing: !0 })
	];
	return () => n.forEach((e) => e());
}
// src/logicstudio/options.js
var Pt = [
	"none",
	"file",
	"action",
	"call",
	"login"
], Ft = [
	"#6b7280",
	"#0f9d9a",
	"#d9822b",
	"#2f81f7",
	"#8b5cf6",
	"#e5534b",
	"#2da44e",
	"#d9a514"
];
function It(e, t = "general") {
	let n = e.ws?.project;
	if (!n) return;
	let r = e.optionsWindow;
	if (r && !r.closed) {
		r.show?.(t);
		return;
	}
	let i = new h({
		title: j("options.title"),
		subtitle: n.data.name,
		icon: "gear",
		width: 820,
		height: 560,
		minWidth: 560,
		minHeight: 380
	}), a = y("div", {
		class: "ls-opt-side",
		role: "tablist"
	}), o = y("div", { class: "ls-opt-main" });
	i.body.append(y("div", { class: "ls-opt" }, a, o));
	let s = t, c = () => {
		a.replaceChildren(...[
			"general",
			"windows",
			"consoles",
			"app"
		].map((e) => y("button", {
			type: "button",
			role: "tab",
			class: s === e ? "on" : "",
			"aria-selected": String(s === e),
			onclick: () => {
				s = e, c();
			}
		}, j(`options.${e}`)))), o.replaceChildren(...{
			general: Lt,
			windows: Rt,
			consoles: zt,
			app: Vt
		}[s](e, n, c));
	}, l = () => c();
	return n.on("change", l), i.on("destroy", () => {
		n.off("change", l), e.optionsWindow = null;
	}), i.show = (e) => {
		s = e, c();
	}, e.optionsWindow = i, c(), e.openWindow(i, "options"), i;
}
var X = (e, t, n = null) => y("label", { class: "ls-field" }, y("span", {}, e), t, n ? y("small", { class: "ls-hint" }, n) : null), Z = (e) => y("h4", { class: "ls-opt-h" }, e);
function Lt(e, t) {
	let n = t.data;
	return [
		Z(j("options.general")),
		X(j("options.name"), O({
			value: n.name,
			maxLength: 80,
			onChange: (e) => e.trim() && t.setInfo({ name: e.trim() })
		})),
		X(j("options.version"), O({
			value: n.version,
			maxLength: 20,
			onChange: (e) => /^\d+\.\d+\.\d+$/.test(e.trim()) && t.setInfo({ version: e.trim() })
		}), j("options.versionHint")),
		X(j("options.description"), O({
			value: n.description ?? "",
			maxLength: 300,
			onChange: (e) => t.setInfo({ description: e })
		}))
	];
}
function Rt(e, t) {
	let n = t.data, r = Object.keys(n.windows), i = [Z(j("options.windows")), y("p", { class: "ls-hint" }, j("options.windowsHint"))];
	if (!r.length) return [...i, y("p", { class: "ls-empty" }, j("options.noWindows"))];
	i.push(X(j("options.main"), T({
		value: n.main,
		options: r,
		onChange: (e) => t.setMain(e)
	}), j("options.mainHint")));
	let a = r.map((e) => {
		let r = n.entrypoints[e] ?? null, i = e === n.main ? "main" : r?.kind ?? "none", a = e === n.main ? y("span", { class: "ls-hint" }, j("entry.main")) : y("span", { class: "ls-entry" }, T({
			value: i,
			options: Pt.map((e) => ({
				value: e,
				label: j(`entry.${e}`)
			})),
			onChange: (n) => t.setEntrypoint(e, n === "none" ? null : {
				kind: n,
				...n === "file" && { ext: [] },
				label: r?.label ?? e
			})
		}), i === "file" ? O({
			value: (r.ext ?? []).join(", "),
			placeholder: j("entry.extPlaceholder"),
			onChange: (n) => t.setEntrypoint(e, {
				...r,
				ext: n.split(/[\s,;]+/).map((e) => e.replace(/^\./, "").toLowerCase()).filter((e) => /^[a-z0-9]{1,16}$/.test(e)).slice(0, 12)
			})
		}) : null, i === "none" ? null : O({
			value: r?.label ?? "",
			placeholder: j("entry.label"),
			maxLength: 60,
			onChange: (n) => t.setEntrypoint(e, {
				...r,
				label: n.trim() || e
			})
		}));
		return y("tr", {}, y("td", {}, b("window"), y("b", {}, e), e === n.main ? y("span", { class: "pill" }, "main") : null), y("td", {}, a));
	});
	return i.push(y("table", { class: "ls-opt-table" }, y("tr", {}, y("th", {}, j("options.window")), y("th", {}, j("options.opensFrom"))), ...a)), i.push(y("p", { class: "ls-hint" }, j("options.unlinkedHint"))), i;
}
function zt(e, t) {
	let n = t.data.consoles, r = [Z(j("options.consoleList"))], i = n.list.map((n) => y("tr", {}, y("td", {}, n.id === "main" ? y("b", {}, n.name || j("console.main"), " ★") : O({
		value: n.name,
		maxLength: 60,
		onChange: (e) => e.trim() && t.updateConsole(n.id, { name: e.trim() })
	})), y("td", {}, y("span", { class: "ls-swatches" }, ...Ft.map((e) => y("button", {
		type: "button",
		class: `sw${(n.color ?? "#6b7280") === e ? " on" : ""}`,
		style: `background:${e}`,
		title: e,
		"aria-label": e,
		onclick: () => t.updateConsole(n.id, { color: e })
	})))), y("td", {}, O({
		type: "number",
		value: n.keep ?? 1e3,
		min: 100,
		max: 2e3,
		step: 100,
		onChange: (e) => t.updateConsole(n.id, { keep: Math.max(100, Math.min(2e3, Number(e) || 1e3)) })
	})), y("td", {}, n.id === "main" ? y("span", { class: "ls-hint" }, j("options.mainConsole")) : y("button", {
		type: "button",
		class: "ls-link-btn danger",
		onclick: () => Bt(e, t, n)
	}, j("options.remove")))));
	r.push(y("table", { class: "ls-opt-table" }, y("tr", {}, y("th", {}, j("options.consoleName")), y("th", {}, j("options.color")), y("th", {}, j("options.keep")), y("th", {})), ...i));
	let a = g({
		label: j("console.add"),
		icon: b("plus"),
		onClick: () => t.addConsole(j("options.newConsole", { n: n.list.length }))
	});
	return a.disabled = n.list.length >= (e.limits?.maxConsoles ?? 10), r.push(y("div", { class: "ls-insp-acts" }, a, y("span", { class: "ls-hint" }, j("options.removeHint")))), r.push(Z(j("options.outside"))), r.push(ie({
		value: n.outside,
		onChange: (e) => t.setConsoles({ outside: e }),
		options: [
			"all",
			"onInput",
			"hidden",
			"main"
		].map((e) => ({
			value: e,
			label: `${j(`outside.${e}`)} — ${j(`outside.${e}.hint`)}`
		}))
	})), r.push(Z(j("options.details"))), r.push(_({
		value: n.closeAfterAnswer !== !1,
		label: j("options.closeAfter"),
		disabled: n.outside !== "onInput",
		onChange: (e) => t.setConsoles({ closeAfterAnswer: e })
	})), r.push(_({
		value: n.notify !== !1,
		label: j("options.notify"),
		disabled: n.outside === "hidden",
		onChange: (e) => t.setConsoles({ notify: e })
	})), r.push(X(j("options.copyToLog"), T({
		value: n.copyToLog ?? "warnings",
		options: [
			"none",
			"warnings",
			"all"
		].map((e) => ({
			value: e,
			label: j(`log.${e}`)
		})),
		onChange: (e) => t.setConsoles({ copyToLog: e })
	}))), r.push(X(j("options.mainOpens"), T({
		value: n.mainOpens ?? "start",
		disabled: n.outside !== "main",
		options: ["start", "onInput"].map((e) => ({
			value: e,
			label: j(`mainOpens.${e}`)
		})),
		onChange: (e) => t.setConsoles({ mainOpens: e })
	}))), r.push(y("p", { class: "ls-hint" }, j("options.consoleQuota"))), r;
}
async function Bt(e, t, n) {
	await S(e.win, {
		icon: "warning",
		title: j("options.removeConsoleQ", { name: n.name }),
		text: j("options.removeHint"),
		buttons: ["cancel", {
			value: "ok",
			label: j("options.remove"),
			danger: !0
		}]
	}) === "ok" && t.removeConsole(n.id);
}
function Vt(e, t) {
	let n = t.data.options;
	return [
		Z(j("options.app")),
		y("p", { class: "ls-hint" }, j("options.appHint")),
		_({
			value: n.keepValues !== !1,
			label: j("options.keepValues"),
			onChange: (e) => t.setOptions({ keepValues: e })
		}),
		y("p", { class: "ls-hint ind" }, j("options.keepValuesHint")),
		_({
			value: n.syncCopies !== !1,
			label: j("options.syncCopies"),
			onChange: (e) => t.setOptions({ syncCopies: e })
		}),
		y("p", { class: "ls-hint ind" }, j("options.syncCopiesHint")),
		y("p", { class: "ls-hint" }, j("options.commandsHint"))
	];
}
// src/logicstudio/createApp.js
var Ht = [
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
], Ut = [
	["#2da44e", "green"],
	["#3b6ef5", "blue"],
	["#6e56cf", "violet"],
	["#0f7d74", "teal"],
	["#d9822b", "orange"],
	["#e5484d", "red"]
], Wt = /^[a-z][a-z0-9-]{1,40}$/;
async function Gt(e) {
	let t = e.ws;
	if (!t?.project) return;
	t.dirty && await e.saveAll();
	let n = t.project.data, r = {
		id: n.app?.id || Kt(n.name),
		glyph: n.app?.glyph || "blocks",
		color: n.app?.color || "#2da44e"
	}, i = y("span", { class: "ls-app-preview" });
	((e, t) => i.replaceChildren(ee({
		glyph: e,
		color: t
	})))(r.glyph, r.color);
	let a = await S(e.win, {
		icon: "blocks",
		title: j("app.title", { name: n.name }),
		text: j("app.text"),
		width: 520,
		content: y("div", { class: "ls-app-head" }, i, y("small", { class: "ls-hint" }, j("app.where", { folder: `~/${j("app.folder")}/` }))),
		fields: [
			{
				name: "name",
				label: j("app.appName"),
				value: n.name,
				required: !0,
				maxLength: 60
			},
			{
				name: "id",
				label: j("app.id"),
				value: r.id,
				required: !0,
				pattern: Wt,
				invalid: j("app.badId")
			},
			{
				name: "version",
				label: j("app.version"),
				value: n.version || "1.0.0",
				required: !0,
				pattern: /^\d+\.\d+\.\d+$/,
				invalid: j("options.versionHint")
			},
			{
				name: "description",
				label: j("app.description"),
				value: n.description ?? "",
				maxLength: 200
			},
			{
				name: "glyph",
				type: "select",
				label: j("app.icon"),
				value: r.glyph,
				options: Ht
			},
			{
				name: "color",
				type: "select",
				label: j("app.color"),
				value: r.color,
				options: Ut.map(([e, t]) => ({
					value: e,
					label: j(`app.color.${t}`)
				}))
			}
		],
		buttons: [
			"cancel",
			{
				value: "create",
				label: j("app.create")
			},
			{
				value: "run",
				label: j("app.createRun"),
				primary: !0
			}
		]
	});
	if (!a || a.button === "cancel") return;
	let o = a.values;
	t.project.setApp({
		id: o.id,
		glyph: o.glyph,
		color: o.color
	}), t.project.setInfo({
		version: o.version,
		description: o.description
	}), await t.save(t.project);
	try {
		let t = await Xt(e, o);
		if (a.button === "run") {
			if (!k.logicHost?.runApp) throw Error(j("app.needsLilos"));
			await k.logicHost.runApp(t);
		} else await S(e.win, {
			icon: "blocks",
			title: j("app.done", { name: o.name }),
			text: j("app.doneText", { path: v.path(v.get(t).parent) })
		});
	} catch (t) {
		await S(e.win, {
			icon: "error",
			title: j("app.failed"),
			text: t.message
		});
	}
}
var Kt = (e) => String(e).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/^(\d)/, "app-$1").slice(0, 40) || "app";
function qt(e, t) {
	return v.children(e).find((e) => e.type === "folder" && e.name === t)?.id ?? v.create(e, {
		type: "folder",
		name: t
	}).id;
}
async function Jt(e, t, n) {
	let r = v.create(t, {
		type: "folder",
		name: n
	});
	for (let t of v.children(e)) t.type === "folder" ? await Jt(t.id, r.id, t.name) : t.type === "file" && await v.copy(t.id, r.id);
	return r.id;
}
async function Yt(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let e of Object.values(t.schemas)) for (let t of e.blocks ?? []) n.add(t.type);
	let r = (e) => {
		e?.type && n.add(e.type), (e?.children ?? []).forEach(r);
	};
	for (let e of Object.values(t.windows)) r(e.root);
	let i = [{
		module: "logicstudio-engine",
		reason: "Runs the project of the app"
	}];
	for (let t of e.catalog?.packages ?? []) (t.blocks.some((e) => n.has(e.type)) || t.components.some((e) => n.has(e.type))) && i.push({
		module: t.name,
		version: `>=${t.version}`,
		reason: "Blocks or components of the project"
	});
	return i;
}
async function Xt(e, t) {
	let n = e.ws, r = await n.documents(), i = n.project.data, a = qt(v.root, j("app.folder")), o = v.children(a).find((e) => e.type === "folder" && e.name === t.id);
	o && v.trash([o.id]);
	let s = v.create(a, {
		type: "folder",
		name: t.id
	}).id, c = v.create(s, {
		type: "folder",
		name: "project"
	}).id, l = v.get(n.projectFile).name;
	for (let e of n.groups) e.folder && await Jt(e.folder, c, v.get(e.folder).name);
	await v.copy(n.projectFile, c, { name: l });
	let u = { main: { kind: "window" } }, d = [];
	for (let [e, t] of Object.entries(i.entrypoints ?? {})) e !== i.main && t?.kind && t.kind !== "none" && (u[`w${Object.keys(u).length}`] = {
		kind: "window",
		label: t.label || e,
		logicWindow: e,
		logicKind: t.kind
	}, t.kind === "file" && d.push(...t.ext ?? []));
	let f = {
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
			name: te.user?.name ?? "lilOS"
		},
		sdk: "2",
		lilos: ">=1.37.0",
		entrypoints: u,
		dependencies: await Yt(e, r),
		permissions: [],
		...d.length && { contributes: { fileTypes: [...new Set(d)] } },
		logicstudio: {
			project: `project/${l}`,
			runs: "open"
		}
	}, p = async (e, t) => {
		let n = v.create(s, {
			type: "file",
			name: e
		});
		return await v.write(n.id, t), n.id;
	};
	return await p("lilos.json", `${JSON.stringify(f, null, 2)}\n`), await p("index.js", Qt), await p("locales.json", `${JSON.stringify(Zt(i, t), null, 2)}\n`), p(`${t.id}.lsapp`, `${JSON.stringify({
		format: "lilos-lsapp/1",
		manifest: "lilos.json",
		project: `project/${l}`
	}, null, 2)}\n`);
}
function Zt(e, t) {
	let n = { en: { strings: {
		"@name": t.name,
		"@description": t.description || t.name
	} } };
	for (let [t, r] of Object.entries(e.texts ?? {})) n[t] ??= { strings: {} }, Object.assign(n[t].strings, r);
	return n;
}
var Qt = "/**\n * An app made with Logic Studio IDE from a project (folder project/). lilOS runs its project in\n * the Logic Studio engine and opens its windows: each entry point is one of its windows.\n * Made by «Crea app»: change the project in Logic Studio and make the app again.\n */\nexport default function main({ lilos, entry = 'main', args } = {}) {\n  return lilos?.logic?.runApp?.({ entry, args });\n}\n";
// src/logicstudio/ribbon.js
function $t(e, t) {
	let n = new f({
		id: `logicstudio.${t.kind}`,
		quick: [
			"save",
			"undo",
			"redo",
			"run"
		],
		scope: e.win.el,
		tabs: Q(e, t)
	});
	return n.select("home"), n.running = !!e.runner.program, n;
}
function en(e, t) {
	t.bar.running = !!e.runner.program, t.bar.setTabs(Q(e, t));
}
function tn(e, t) {
	let n = t?.bar;
	if (!n) return;
	let r = !!e.runner.program;
	n.running !== r && (n.running = r, n.setTabs(Q(e, t)));
	for (let [e, r] of Object.entries(fn(t))) n.context(e, r);
	n.refresh();
}
var nn = (e) => String(e ?? "").replaceAll("&", "&&");
function Q(e, t) {
	let n = () => e.currentDoc, r = {
		schema: cn,
		window: ln,
		map: un
	}[t.kind](e, t);
	return [
		{
			id: "file",
			label: j("bar.file"),
			groups: rn(e)
		},
		{
			id: "home",
			label: j("bar.home"),
			groups: [{
				label: j("bar.undo"),
				icon: "undo",
				items: [{
					id: "undo",
					label: j("tb.undo"),
					icon: "undo",
					tone: "blue",
					shortcut: "Ctrl+Z",
					enabled: () => !!n()?.history.canUndo,
					action: () => n()?.history.undo()
				}, {
					id: "redo",
					label: j("tb.redo"),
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
			label: j("bar.run"),
			groups: an(e)
		},
		{
			id: "view",
			label: j("bar.view"),
			groups: on(e, t)
		},
		{
			id: "help",
			label: j("bar.help"),
			groups: sn(e, t)
		},
		...dn(e, t)
	];
}
function rn(e) {
	let t = () => !!e.ws?.project, n = () => e.recentFiles().map((t) => ({
		label: nn(v.get(t)?.name ?? t),
		action: () => e.open(t)
	}));
	return [
		{
			label: j("bar.new"),
			icon: "plus",
			items: [
				{
					label: j("bar.newProject"),
					icon: "folderPlus",
					tone: "green",
					size: "large",
					action: () => e.newProject()
				},
				{
					label: j("explorer.new.schemas"),
					icon: "blocks",
					tone: "teal",
					enabled: t,
					action: () => e.explorer.create("schemas")
				},
				{
					label: j("explorer.new.windows"),
					icon: "window",
					tone: "blue",
					enabled: t,
					action: () => e.explorer.create("windows")
				}
			]
		},
		{
			label: j("bar.open"),
			icon: "open",
			items: [{
				label: j("bar.openProject"),
				icon: "folderOpen",
				tone: "orange",
				size: "large",
				action: () => e.openProjectPicker()
			}, {
				label: j("bar.recent"),
				icon: "clock",
				tone: "orange",
				size: "large",
				enabled: () => n().length > 0,
				items: n
			}]
		},
		{
			label: j("bar.save"),
			icon: "save",
			items: [{
				id: "save",
				label: j("bar.saveAll"),
				icon: "save",
				tone: "blue",
				size: "large",
				command: J.save,
				enabled: () => !!e.ws?.dirty
			}]
		},
		{
			label: j("bar.project"),
			icon: "grid",
			items: [{
				label: j("tb.options"),
				icon: "gear",
				enabled: t,
				action: () => It(e)
			}, {
				label: j("tb.createApp"),
				icon: "archive",
				tone: "purple",
				enabled: t,
				tip: j("tb.createAppHint"),
				action: () => Gt(e)
			}]
		},
		{
			label: j("app.name"),
			icon: "slider",
			items: [{
				label: j("home.settings"),
				icon: "slider",
				size: "large",
				tip: j("tb.settings"),
				action: () => Ot(e)
			}]
		},
		{
			label: j("bar.tab"),
			icon: "tabs",
			items: [{
				label: j("bar.closeTab"),
				icon: "x",
				tone: "red",
				size: "large",
				action: () => e.active && e.closeTab(e.active)
			}]
		}
	];
}
function an(e) {
	let t = e.runner, n = t.program ? {
		id: "run",
		label: j("tb.stop"),
		icon: "stop",
		size: "large",
		danger: !0,
		shortcut: se.label(J.test),
		action: () => t.stop()
	} : {
		id: "run",
		label: j("tb.test"),
		icon: "play",
		tone: "green",
		size: "large",
		command: J.test
	};
	return [{
		label: j("bar.test"),
		icon: "play",
		items: [n, {
			label: j("tb.args"),
			icon: "terminal",
			checked: () => !!t.argsText(),
			enabled: () => !t.program,
			tip: () => t.argsText() ? `${j("tb.argsHint")}: ${t.argsText()}` : j("tb.argsHint"),
			action: () => t.editArgs()
		}]
	}, {
		label: j("bar.service"),
		icon: "power",
		items: [{
			label: j("tb.activate"),
			icon: "power",
			tone: "orange",
			size: "large",
			tip: j("tb.activateHint"),
			action: () => t.activate()
		}]
	}];
}
function on(e, t) {
	let n = [], r = t.view.canvas;
	if (t.kind === "schema" ? n.push({
		label: j("bar.zoom"),
		icon: "search",
		items: [
			{
				label: j("tb.fit"),
				icon: "fit",
				tone: "teal",
				size: "large",
				action: () => r.fit()
			},
			{
				label: j("tb.zoomIn"),
				icon: "plus",
				action: () => r.zoomAt(1.2)
			},
			{
				label: j("tb.zoomOut"),
				icon: "minus",
				action: () => r.zoomAt(1 / 1.2)
			},
			{
				label: j("tb.zoomReset"),
				icon: "search",
				action: () => r.setView({
					...r.view,
					zoom: 1
				})
			}
		]
	}) : t.kind === "map" && n.push({
		label: j("bar.zoom"),
		icon: "search",
		items: [{
			label: j("tb.fit"),
			icon: "fit",
			tone: "teal",
			size: "large",
			action: () => r.fit()
		}]
	}), t.kind === "schema") {
		let t = () => I.get();
		n.push({
			label: j("bar.links"),
			icon: "link",
			items: [
				{
					label: j("bar.portValues"),
					icon: "portIn",
					tone: "teal",
					tip: j("bar.portValuesHint"),
					checked: () => t().portValues,
					action: () => e.setLinkPrefs({ portValues: !t().portValues })
				},
				{
					label: j("bar.linkValues"),
					icon: "tag",
					tone: "teal",
					tip: j("bar.linkValuesHint"),
					checked: () => t().linkValues,
					action: () => e.setLinkPrefs({ linkValues: !t().linkValues })
				},
				{
					label: j("bar.linkArrows"),
					icon: "arrowRight",
					tone: "blue",
					tip: j("bar.linkArrowsHint"),
					checked: () => t().linkArrows,
					action: () => e.setLinkPrefs({ linkArrows: !t().linkArrows })
				}
			]
		});
	}
	let i = [
		{
			label: j("bar.leftPanel"),
			icon: "sidebar",
			checked: () => !e.collapsed.left,
			action: () => e.setCollapsed("left", !e.collapsed.left)
		},
		{
			label: j("bar.rightPanel"),
			icon: "sidebar",
			checked: () => !e.collapsed.right,
			action: () => e.setCollapsed("right", !e.collapsed.right)
		},
		{
			label: j("bar.consoles"),
			icon: "terminal",
			checked: () => !e.bottom.collapsed,
			action: () => e.bottom.setCollapsed(!e.bottom.collapsed)
		}
	];
	e.paletteInWindow && i.push({
		label: j(t.kind === "window" ? "bar.componentsWindow" : "bar.blocksWindow"),
		icon: "blocks",
		command: J.palette,
		checked: () => !!e.paletteWindow && !e.paletteWindow.closed
	}), n.push({
		label: j("bar.panels"),
		icon: "sidebar",
		items: i
	});
	let a = [];
	return e.ws?.project && a.push({
		label: j("tb.map"),
		icon: "grid",
		tone: "teal",
		size: "large",
		disabled: t.kind === "map",
		action: () => e.openMap()
	}), a.push({
		label: j("tb.home"),
		icon: "home",
		tone: "blue",
		size: "large",
		action: () => e.openHome()
	}), n.push({
		label: j("bar.goTo"),
		icon: "home",
		items: a
	}), n;
}
function sn(e, t) {
	let n = {
		schema: "ide/schemas",
		window: "ide/windows",
		map: "ide/projects"
	}[t.kind];
	return [{
		label: j("bar.help"),
		icon: "help",
		items: [
			{
				label: j("tb.docs"),
				icon: "help",
				tone: "blue",
				size: "large",
				command: J.docs
			},
			{
				label: j(`bar.guide.${t.kind}`),
				icon: "info",
				action: () => e.showDoc(n)
			},
			{
				label: j("bar.guideIde"),
				icon: "info",
				action: () => e.showDoc("ide/index")
			},
			{
				label: j("bar.shortcuts"),
				icon: "keyboard",
				action: () => e.showDoc("ide/shortcuts")
			}
		]
	}];
}
function cn(e, t) {
	let n = t.view, r = n.canvas, i = () => r.selection, a = () => r.readOnly, o = () => i().blocks.length + i().links.length + i().groups.length > 0;
	return [
		{
			label: j("bar.selection"),
			icon: "lasso",
			items: [
				{
					label: j("menu.selectAll"),
					icon: "lasso",
					shortcut: "Ctrl+A",
					action: () => r.selectAll()
				},
				{
					label: j("menu.duplicate"),
					icon: "copy",
					tone: "blue",
					shortcut: "Ctrl+D",
					enabled: () => !a() && i().blocks.length + i().groups.length > 0,
					action: () => r.duplicateSelection()
				},
				{
					label: j("bar.remove"),
					icon: "trash",
					shortcut: "Canc",
					danger: !0,
					enabled: () => !a() && o(),
					action: () => r.removeSelection()
				}
			]
		},
		{
			label: j("bar.blocks"),
			icon: "blocks",
			items: [
				{
					label: j("bar.addBlock"),
					icon: "plus",
					tone: "green",
					size: "large",
					enabled: () => !a(),
					action: () => e.showPalette()
				},
				{
					label: j("menu.label"),
					icon: "pencil",
					tone: "yellow",
					enabled: () => !!n.labelTarget(),
					action: () => n.rename(n.labelTarget())
				},
				{
					label: j("menu.mirror"),
					icon: "mirror",
					tone: "purple",
					enabled: () => !a() && n.mirrorable().length > 0,
					action: () => n.mirror()
				}
			]
		},
		{
			label: j("bar.arrange"),
			icon: "cols",
			items: [
				{
					label: j("tb.align"),
					icon: "cols",
					tone: "teal",
					size: "large",
					tip: j("tb.alignHint"),
					enabled: () => !a() && i().blocks.length >= 2,
					items: () => n.alignItems()
				},
				{
					label: j("group.make"),
					icon: "group",
					tone: "orange",
					shortcut: "Ctrl+G",
					enabled: () => !a() && n.freeSelected().length > 0,
					action: () => r.groupSelection()
				},
				{
					label: j("group.ungroup"),
					icon: "group",
					shortcut: "Ctrl+Shift+G",
					enabled: () => !a() && i().groups.length > 0,
					action: () => r.ungroupSelection()
				}
			]
		}
	];
}
function ln(e, t) {
	let n = t.view;
	return [{
		label: j("bar.components"),
		icon: "window",
		items: [{
			label: j("bar.addComponent"),
			icon: "plus",
			tone: "green",
			size: "large",
			enabled: () => n.mode === "design",
			action: () => e.showPalette()
		}]
	}, {
		label: j("bar.mode"),
		icon: "pencil",
		items: [{
			label: j("window.design"),
			icon: "pencil",
			tone: "orange",
			size: "large",
			checked: () => n.mode === "design",
			action: () => n.setMode("design")
		}, {
			label: j("window.preview"),
			icon: "eye",
			tone: "teal",
			size: "large",
			checked: () => n.mode !== "design",
			action: () => n.setMode("preview")
		}]
	}];
}
function un(e) {
	return [{
		label: j("bar.project"),
		icon: "grid",
		items: [{
			label: j("explorer.new.schemas"),
			icon: "blocks",
			tone: "teal",
			size: "large",
			action: () => e.explorer.create("schemas")
		}, {
			label: j("explorer.new.windows"),
			icon: "window",
			tone: "blue",
			size: "large",
			action: () => e.explorer.create("windows")
		}]
	}];
}
function dn(e, t) {
	if (t.kind === "schema") {
		let n = t.view, r = n.canvas, i = () => r.selection, a = () => r.readOnly, o = () => i().blocks.length === 1 ? n.doc.block(i().blocks[0]) : null, s = () => e.blockDef(o()?.type), c = () => i().groups.length === 1 ? n.doc.group(i().groups[0]) : null;
		return [
			{
				id: "block",
				label: j("bar.ctx.block"),
				context: !0,
				groups: [
					{
						label: j("bar.ctx.block"),
						icon: "blocks",
						items: [
							{
								label: j("menu.label"),
								icon: "pencil",
								tone: "yellow",
								enabled: () => !!n.labelTarget(),
								action: () => n.rename(n.labelTarget())
							},
							{
								label: j("menu.editText"),
								icon: "pencil",
								enabled: () => !a() && s()?.role === "drawing",
								action: () => r.editText(i().blocks[0])
							},
							{
								label: j("menu.mirror"),
								icon: "mirror",
								tone: "purple",
								enabled: () => !a() && n.mirrorable().length > 0,
								action: () => n.mirror()
							},
							{
								label: j("menu.duplicate"),
								icon: "copy",
								tone: "blue",
								shortcut: "Ctrl+D",
								enabled: () => !a(),
								action: () => r.duplicateSelection()
							},
							{
								label: j("menu.openWindow"),
								icon: "window",
								enabled: () => s()?.role === "component",
								action: () => n.open(i().blocks[0])
							},
							{
								label: j("bar.blockDocs"),
								icon: "help",
								tone: "blue",
								enabled: () => !!o(),
								action: () => e.showDoc(z(e, o(), (e) => n.componentOf(e)))
							}
						]
					},
					{
						label: j("bar.group"),
						icon: "group",
						items: [
							{
								label: j("group.make"),
								icon: "group",
								tone: "orange",
								shortcut: "Ctrl+G",
								enabled: () => !a() && n.freeSelected().length > 0,
								action: () => r.groupSelection()
							},
							{
								label: j("group.addTo"),
								icon: "group",
								enabled: () => !a() && n.freeSelected().length > 0 && n.doc.groups.length > 0,
								items: () => n.doc.groups.map((e) => ({
									label: nn(e.name),
									action: () => n.doc.addToGroup(e.id, n.freeSelected())
								}))
							},
							{
								label: j("group.takeOut"),
								icon: "arrowLeft",
								enabled: () => !a() && n.freeSelected().length < i().blocks.length,
								action: () => n.doc.removeFromGroup(i().blocks)
							}
						]
					},
					{
						label: j("bar.arrange"),
						icon: "cols",
						items: [{
							label: j("tb.align"),
							icon: "cols",
							enabled: () => !a() && i().blocks.length >= 2,
							items: () => n.alignItems()
						}, {
							label: j("bar.removeBlocks"),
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
				label: j("bar.group"),
				context: !0,
				groups: [{
					label: j("bar.group"),
					icon: "group",
					items: [
						{
							label: j("bar.groupCollapsed"),
							icon: "minus",
							enabled: () => !a() && !!c(),
							checked: () => !!c()?.collapsed,
							action: () => n.doc.setGroup(c().id, { collapsed: !c().collapsed })
						},
						{
							label: j("group.rename"),
							icon: "pencil",
							enabled: () => !a() && !!c(),
							action: () => n.renameGroup(c().id)
						},
						{
							label: j("group.threadToggle"),
							icon: "chip",
							enabled: () => !a() && !!c(),
							checked: () => !!c()?.thread,
							action: () => n.doc.setGroup(c().id, { thread: !c().thread })
						},
						{
							label: j("menu.duplicate"),
							icon: "copy",
							shortcut: "Ctrl+D",
							enabled: () => !a(),
							action: () => r.duplicateSelection()
						},
						{
							label: j("group.ungroup"),
							icon: "group",
							shortcut: "Ctrl+Shift+G",
							enabled: () => !a(),
							action: () => r.ungroupSelection()
						},
						{
							label: j("bar.groupDocs"),
							icon: "help",
							action: () => e.showDoc("ide/groups")
						},
						{
							label: j("group.remove"),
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
				label: j("bar.ctx.link"),
				context: !0,
				groups: [{
					label: j("bar.ctx.link"),
					icon: "link",
					items: [{
						label: j("bar.linkDocs"),
						icon: "help",
						action: () => e.showDoc("ide/links")
					}, {
						label: j("menu.removeLink"),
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
			label: j("bar.ctx.component"),
			context: !0,
			groups: [{
				label: j("bar.ctx.component"),
				icon: "window",
				items: [
					{
						label: j("menu.openObject"),
						icon: "blocks",
						tone: "green",
						size: "large",
						enabled: () => n.objectsOf(n.selected).length > 0,
						items: () => n.objectsOf(n.selected).map((e) => ({
							label: nn(e.schema),
							action: () => n.openObject(n.selected, e.schema)
						})),
						action: () => n.openObject(n.selected)
					},
					{
						label: j("bar.componentDocs"),
						icon: "help",
						tone: "blue",
						enabled: () => !!r(),
						action: () => e.showDoc(r().type)
					},
					{
						label: j("window.remove"),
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
		label: j("bar.ctx.element"),
		context: !0,
		groups: [{
			label: j("bar.ctx.element"),
			icon: "grid",
			items: [
				{
					label: j("explorer.open"),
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
					label: j("explorer.makeMain"),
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
					label: j("menu.docs"),
					icon: "help",
					action: () => e.showDoc(n.selectedElement()?.kind === "windows" ? "ide/windows" : "ide/schemas")
				}
			]
		}]
	}];
}
function fn(e) {
	if (e.kind === "schema") {
		let t = e.view.canvas.selection;
		return {
			block: t.blocks.length > 0,
			group: !t.blocks.length && t.groups.length > 0,
			link: !t.blocks.length && !t.groups.length && t.links.length > 0
		};
	}
	return e.kind === "window" ? { component: !!e.view.selected && e.view.mode === "design" } : { element: !!e.view.selectedElement() };
}
// src/logicstudio/LogicStudioApp.js
function pn({ args: e, openWindow: t } = {}) {
	if (e?.file && hn(e.file)) {
		k.logicHost?.runApp(e.file);
		let t = new h({
			title: j("app.name"),
			icon: "blocks",
			width: 280,
			height: 120
		});
		return setTimeout(() => t.emit("close"), 0), t;
	}
	let n = new gn(t);
	return e?.file && v.exists(e.file) && n.open(e.file), n.win.on("launch", (e) => {
		e?.file && hn(e.file) ? k.logicHost?.runApp(e.file) : e?.file && v.exists(e.file) && n.open(e.file);
	}), n.win;
}
var mn = 0, hn = (e) => v.get(e)?.name.toLowerCase().endsWith(".lsapp"), gn = class {
	win;
	openWindow;
	ws = null;
	catalog = null;
	tabs = [];
	active = null;
	paletteWindow = null;
	#e = I.get().palette;
	#t = new AbortController();
	#n = ++mn;
	constructor(e) {
		this.openWindow = e, this.win = new h({
			title: j("app.name"),
			icon: "blocks",
			width: 1240,
			height: 760,
			minWidth: 760,
			minHeight: 480
		}), this.win.el.dataset.pan = "native", this.win.getState = () => ({ file: this.ws ? this.ws.projectFile ?? this.ws.single : null }), this.win.canClose = () => this.canClose();
		let t = Mt(this);
		this.win.on("destroy", () => {
			this.#t.abort(), t(), this.runner?.stop(), this.closePalette();
			for (let e of this.tabs) e.bar?.destroy();
		}), this.tabBar = new fe({
			t: j,
			signal: this.#t.signal,
			label: j("tabs.label"),
			newButton: !1,
			reorder: !0
		}), this.tabBar.on("select", (e) => this.show(e)), this.tabBar.on("close", (e) => this.closeTab(e)), this.tabBar.on("move", ({ key: e, index: t }) => {
			let n = this.tabs.findIndex((t) => t.key === e), [r] = this.tabs.splice(n, 1);
			this.tabs.splice(t, 0, r), this.renderTabs();
		}), this.barHost = y("div", { class: "ls-barhost" }), this.center = y("div", { class: "ls-center" }), this.explorer = new ve(this), this.palette = new ke(this), this.inspector = new ft(this), this.bottom = new mt(this), this.runner = new _t(this), this.status = y("div", { class: "ls-sbar" }), this.leftTabs = y("div", {
			class: "ls-ltabs",
			role: "tablist"
		}), this.leftBody = y("div", { class: "ls-lbody" }), this.left = y("div", { class: "ls-left" }, this.leftTabs, this.leftBody), this.right = y("div", { class: "ls-right" }, this.inspector.el);
		let n = D.get("logicstudio.panels", {}) ?? {}, r = (e, t) => Number.isFinite(e) ? Math.min(480, Math.max(170, e)) : t, i = {
			...n,
			left: r(n.left, 220),
			right: r(n.right, 280)
		};
		this.left.style.width = `${i.left}px`, this.right.style.width = `${i.right}px`;
		let a = (e, t, n) => ae({
			get: () => e.offsetWidth,
			min: 170,
			max: 480,
			reset: t === "left" ? 220 : 280,
			invert: n,
			host: e,
			label: j("left.resize"),
			set: (n, r) => {
				e.style.width = `${n}px`, r && D.set("logicstudio.panels", {
					...D.get("logicstudio.panels", {}),
					[t]: n
				});
			}
		}), o = a(this.left, "left", !1), s = a(this.right, "right", !0);
		this.grips = {
			left: o,
			right: s
		}, this.collapsed = {
			left: i.leftCollapsed === !0,
			right: i.rightCollapsed !== !1
		}, this.#i(), this.main = y("div", { class: "ls-main" }, this.tabBar.el, this.barHost, this.center, this.bottom.el), this.root = y("div", { class: "ls lgc-scope" }, y("div", { class: "ls-work" }, this.left, o, this.main, s, this.right), this.status), this.win.body.append(this.root), E(this.root, I.get().typeColors), this.leftTab = "project", this.home = new kt(this), this.explorer.render(), this.bottom.render(), this.tabs.push({
			key: "home",
			kind: "home",
			label: j("tabs.home"),
			view: this.home
		}), this.show("home"), this.#a(), this.loadCatalog();
	}
	async loadCatalog() {
		try {
			this.catalog = await x.catalog({ fresh: !0 }), this.limits = (await x.status()).limits, this.components = await x.allComponents(), this.engineError = null;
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
		return e?.label?.[A.lang] ?? e?.label?.en ?? e?.type ?? "";
	}
	showDoc(e) {
		return Ye(this, e);
	}
	docOfSelection() {
		let e = this.current;
		if (e?.kind === "schema") {
			let t = e.view.selection;
			return t.blocks.length === 1 ? z(this, e.view.doc.block(t.blocks[0]), (t) => e.view.componentOf(t)) : t.groups?.length ? "ide/groups" : t.links.length ? "ide/links" : "ide/schemas";
		}
		return e?.kind === "window" ? (e.view.selected && e.view.doc.find(e.view.selected)?.node)?.type ?? "ide/windows" : e?.kind === "map" ? "ide/projects" : "ide/index";
	}
	renderStatus() {
		let e = this.current, t = [];
		this.engineError ? t.push(y("span", { class: "ls-eng off" }, j("status.noEngine"))) : t.push(y("span", { class: "ls-eng" }, j("status.engine", { n: (this.catalog?.packages ?? []).length }))), e?.view?.statusText && t.push(y("span", {}, e.view.statusText())), this.runner.program ? t.push(y("span", { class: "ls-run-st" }, this.runner.statusText())) : this.runner.result && t.push(y("span", { class: "ls-run-st" }, this.runner.result)), t.push(y("span", { class: "sp" })), this.ws && t.push(y("span", {}, this.ws.project ? j("status.project", { name: this.ws.name }) : j("status.single"))), this.status.replaceChildren(...t);
	}
	async open(e) {
		if (!await this.canClose()) return;
		let t = e, n = v.get(e);
		if (n?.name.toLowerCase().endsWith(".lsui")) {
			let e = _n(n.parent);
			if (!e) {
				await S(this.win, {
					icon: "warning",
					title: j("open.uiAlone"),
					text: j("open.uiAloneText")
				});
				return;
			}
			t = e;
		}
		try {
			let r = await _e.open(t);
			this.setWorkspace(r), n?.name.toLowerCase().endsWith(".lsui") ? this.openElement("windows", r.relative(e)) : r.single ? this.openElement("schemas", v.get(r.single).name) : this.openMap(), $.add(t);
		} catch (e) {
			await S(this.win, {
				icon: "error",
				title: j("open.failed"),
				text: e.message
			});
		}
	}
	setWorkspace(e) {
		this.runner.stop();
		for (let e of this.tabs.filter((e) => e.kind !== "home")) e.view?.destroy?.(), e.bar?.destroy();
		this.tabs = this.tabs.filter((e) => e.kind === "home"), this.ws = e, e.on("dirty", () => {
			this.renderTabs(), this.refreshBar();
		}), e.on("change", () => {
			this.explorer.render(), this.inspector.render();
		}), e.project?.on("change", () => this.bottom.render()), this.win.setTitle(j("app.name"), e.name), this.explorer.render(), this.bottom.render(), this.renderTabs();
	}
	async newProject() {
		let e = await S(this.win, {
			icon: "blocks",
			title: j("new.title"),
			text: j("new.text", { folder: j("new.folder") }),
			fields: [{
				name: "name",
				label: j("new.name"),
				value: j("new.default"),
				required: !0,
				maxLength: 80
			}],
			buttons: ["cancel", {
				value: "ok",
				label: j("new.create"),
				primary: !0
			}]
		});
		if (e?.button !== "ok") return;
		let t = vn(v.root, j("new.folder")), n = await _e.create(t, e.values.name);
		await this.open(n);
	}
	async openProjectPicker() {
		let e = await de(this.openWindow, {
			title: j("open.pick"),
			exts: ["lsproj", "lsch"]
		});
		e && await this.open(e.id ?? e);
	}
	async openElement(e, t) {
		let n = `${e}:${t}`;
		if (this.tabs.some((e) => e.key === n)) this.show(n);
		else try {
			let r = await this.ws.doc(t), i = this.ws.single ? r.data.name : this.ws.nameOf(e, t) ?? t, a = e === "schemas" ? new Ze(this, r, i) : new ct(this, r, i);
			this.tabs.push({
				key: n,
				kind: e === "schemas" ? "schema" : "window",
				label: i,
				path: t,
				view: a,
				doc: r
			}), r.on("change", () => this.renderTabs()), this.runner.attachTab(this.tabs.at(-1)), this.show(n);
			let o = I.get();
			o.palette === "window" && o.autoOpen && this.openPalette({ focus: !1 });
		} catch (e) {
			await S(this.win, {
				icon: "error",
				title: j("open.failed"),
				text: e.message
			});
		}
	}
	openMap() {
		this.ws?.project && (this.tabs.some((e) => e.key === "map") || this.tabs.splice(+(this.tabs[0]?.kind === "home"), 0, {
			key: "map",
			kind: "map",
			label: j("tabs.map", { name: this.ws.name }),
			view: new dt(this)
		}), this.show("map"));
	}
	openHome() {
		this.tabs.some((e) => e.kind === "home") || this.tabs.unshift({
			key: "home",
			kind: "home",
			label: j("tabs.home"),
			view: this.home
		}), this.show("home");
	}
	get current() {
		return this.tabs.find((e) => e.key === this.active) ?? null;
	}
	show(e) {
		let t = this.tabs.find((t) => t.key === e);
		t && (this.current?.view?.hide?.(), this.active = e, this.center.replaceChildren(t.view.el), t.kind !== "home" && (t.bar ??= $t(this, t)), this.barHost.replaceChildren(...t.bar ? [t.bar.el] : []), t.view.show?.(), this.renderTabs(), this.refreshBar(), this.renderLeft(), this.paletteWindow?.render(), this.inspector.render(), this.renderStatus());
	}
	async closeTab(e) {
		let t = this.tabs.find((t) => t.key === e);
		if (!t) return;
		if (t.doc?.dirty) {
			let e = await S(this.win, {
				icon: "warning",
				title: j("close.unsaved", { name: t.label }),
				text: j("close.unsavedText"),
				buttons: [
					"cancel",
					{
						value: "discard",
						label: j("close.discard"),
						danger: !0
					},
					{
						value: "save",
						label: j("common.save"),
						primary: !0
					}
				]
			});
			if (!e || e === "cancel") return;
			e === "save" && await this.ws.save(t.doc);
		}
		t.kind !== "home" && (t.view.destroy?.(), t.bar?.destroy());
		let n = this.tabs.indexOf(t);
		this.tabs.splice(n, 1), this.active === e ? this.tabs.length ? this.show(this.tabs[Math.max(0, n - 1)].key) : this.#r() : this.renderTabs();
	}
	#r() {
		this.current?.view?.hide?.(), this.active = null, this.barHost.replaceChildren(), this.center.replaceChildren(y("div", { class: "ls-notabs" }, y("p", {}, j("empty.text")), g({
			label: j("tb.home"),
			icon: b("home"),
			onClick: () => this.openHome()
		}))), this.renderTabs(), this.refreshBar(), this.renderLeft(), this.paletteWindow?.render(), this.inspector.render(), this.renderStatus();
	}
	renderTabs() {
		this.tabBar.render(this.tabs.map((e) => ({
			key: e.key,
			label: e.label,
			icon: {
				home: "home",
				map: "grid",
				schema: "blocks",
				window: "window"
			}[e.kind],
			dirty: e.kind === "map" ? !!this.ws?.project?.dirty : !!e.doc?.dirty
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
		t?.history && !t._lsHistory && (t._lsHistory = !0, t.history.on("change", () => this.refreshBar())), tn(this, e);
	}
	recentFiles() {
		return $.list();
	}
	renderLeft() {
		let e = this.current, t = this.paletteInWindow, n = e?.kind === "window" ? "components" : "blocks";
		t ? this.leftTab = "project" : this.leftTab !== "project" && (this.leftTab = n);
		let r = j(n === "components" ? "left.components" : "left.blocks");
		if (this.collapsed.left) {
			let e = (e) => () => {
				this.leftTab = e, this.setCollapsed("left", !1);
			}, i = (t, n) => y("button", {
				type: "button",
				class: `ls-vtab${this.leftTab === t ? " on" : ""}`,
				title: n,
				onclick: e(t)
			}, y("span", {}, n));
			this.leftTabs.replaceChildren(y("button", {
				type: "button",
				class: "ls-fold",
				title: j("side.expand"),
				"aria-expanded": "false",
				onclick: e(this.leftTab)
			}, b("arrowRight"))), this.leftBody.replaceChildren(y("div", { class: "ls-vtabs" }, i("project", j("left.project")), t ? null : i(n, r)));
			return;
		}
		let i = (e, t) => y("button", {
			type: "button",
			role: "tab",
			class: this.leftTab === e ? "on" : "",
			"aria-selected": String(this.leftTab === e),
			onclick: () => {
				this.leftTab = e, this.renderLeft();
			}
		}, t);
		this.leftTabs.replaceChildren(...[
			i("project", j("left.project")),
			t ? null : i(n, r),
			y("button", {
				type: "button",
				class: "ls-fold",
				title: j("side.collapse"),
				"aria-expanded": "true",
				onclick: () => this.setCollapsed("left", !0)
			}, b("arrowLeft"))
		].filter(Boolean)), this.leftBody.replaceChildren(this.leftTab === "project" ? this.explorer.el : this.palette.el), this.leftTab !== "project" && this.palette.render();
	}
	get paletteInWindow() {
		return I.get().palette === "window";
	}
	openPalette({ focus: e = !0 } = {}) {
		if (!this.paletteInWindow) return null;
		let t = this.paletteWindow;
		if (!t || t.closed) {
			t = this.paletteWindow = new Ie(this), t.win.on("destroy", () => {
				this.paletteWindow === t && (this.paletteWindow = null, this.refreshBar());
			});
			let e = t.at;
			this.openWindow(t.win, `logicstudio-palette:${this.#n}`, e ? { at: e } : {}), this.refreshBar();
		} else e && this.openWindow(t.win, `logicstudio-palette:${this.#n}`);
		return t;
	}
	closePalette() {
		let e = this.paletteWindow;
		e && !e.closed && (e.remember(), e.win.emit("close"));
	}
	togglePalette() {
		this.paletteWindow && !this.paletteWindow.closed ? this.closePalette() : this.openPalette();
	}
	reveal(e) {
		I.get().autoPanels && (e === "bottom" ? this.bottom.collapsed && (this.bottom.setCollapsed(!1, { remember: !1 }), this.refreshBar()) : this.collapsed[e] && this.setCollapsed(e, !1, { remember: !1 }));
	}
	showPalette() {
		this.paletteInWindow ? this.openPalette() : (this.leftTab = this.current?.kind === "window" ? "components" : "blocks", this.collapsed.left ? this.setCollapsed("left", !1) : this.renderLeft());
	}
	get linkDisplay() {
		let e = I.get();
		return {
			display: {
				portValues: e.portValues,
				linkValues: e.linkValues,
				arrows: e.linkArrows
			},
			typeColors: e.typeColors
		};
	}
	setLinkPrefs(e) {
		I.set(e), this.applyLinkPrefs(), this.refreshBar();
	}
	applyLinkPrefs() {
		let { display: e, typeColors: t } = this.linkDisplay;
		E(this.root, t), this.paletteWindow && !this.paletteWindow.closed && this.paletteWindow.applyPrefs();
		for (let n of this.tabs) {
			let r = n.kind === "schema" || n.kind === "map" ? n.view?.canvas : null;
			r && (r.setDisplay(e), r.setTypeColors(t));
		}
		this.runner.live?.values(e.portValues || e.linkValues);
	}
	applyPrefs() {
		let e = I.get(), t = this.#e;
		this.#e = e.palette, this.paletteInWindow ? this.paletteWindow ? this.paletteWindow.applyPrefs() : t !== "window" && e.autoOpen && ["schema", "window"].includes(this.current?.kind) && this.openPalette({ focus: !1 }) : this.closePalette(), this.renderLeft();
		for (let e of this.tabs) e.bar && en(this, e);
		this.applyLinkPrefs(), this.refreshBar();
	}
	setCollapsed(e, t, { remember: n = !0 } = {}) {
		if (this.collapsed[e] = t, this.#i(), n) try {
			D.set("logicstudio.panels", {
				...D.get("logicstudio.panels", {}),
				[`${e}Collapsed`]: t
			});
		} catch {}
		e === "left" ? this.renderLeft() : this.inspector.render(), this.refreshBar();
	}
	#i() {
		for (let e of ["left", "right"]) this[e].classList.toggle("collapsed", this.collapsed[e]), this.grips[e].hidden = this.collapsed[e];
	}
	async saveAll() {
		if (this.ws) {
			try {
				await this.ws.saveAll();
			} catch (e) {
				await S(this.win, {
					icon: "error",
					title: j("save.failed"),
					text: e.message
				});
			}
			this.renderTabs(), this.refreshBar();
		}
	}
	async canClose() {
		if (!this.ws?.dirty) return !0;
		let e = await S(this.win, {
			icon: "warning",
			title: j("close.project", { name: this.ws.name }),
			text: j("close.unsavedText"),
			buttons: [
				"cancel",
				{
					value: "discard",
					label: j("close.discard"),
					danger: !0
				},
				{
					value: "save",
					label: j("close.saveAll"),
					primary: !0
				}
			]
		});
		return !e || e === "cancel" ? !1 : (e === "save" && await this.saveAll(), !0);
	}
	#a() {
		this.win.el.addEventListener("keydown", (e) => {
			let t = e.ctrlKey || e.metaKey;
			if (e.key !== "F5" && e.key !== "F1" || t || e.altKey || e.preventDefault(), /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? "")) return;
			let n = this.currentDoc;
			t && !e.shiftKey && e.key.toLowerCase() === "z" ? (e.preventDefault(), n?.history.undo()) : t && (e.key.toLowerCase() === "y" || e.shiftKey && e.key.toLowerCase() === "z") && (e.preventDefault(), n?.history.redo());
		}, { signal: this.#t.signal });
	}
};
function _n(e) {
	for (let t = e; t; t = v.get(t)?.parent) {
		let e = v.children(t).find((e) => e.type === "file" && e.name.toLowerCase().endsWith(".lsproj"));
		if (e) return e.id;
		if (t === v.root) break;
	}
	return null;
}
function vn(e, t) {
	return v.children(e).find((e) => e.type === "folder" && e.name.toLowerCase() === t.toLowerCase())?.id ?? v.create(e, {
		type: "folder",
		name: t
	}).id;
}
var $ = {
	list: () => (D.get("logicstudio.recent", []) ?? []).filter((e) => typeof e == "string" && v.exists(e)),
	add(e) {
		D.set("logicstudio.recent", [e, ...this.list().filter((t) => t !== e)].slice(0, 10));
	}
};
export { pn as default, $ as recent };
