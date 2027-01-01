// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __esmMin = (fn, res, err) => () => {
	if (err) throw err[0];
	try {
		return fn && (res = fn(fn = 0)), res;
	} catch (e) {
		throw err = [e], e;
	}
};
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// out/_astro/loader.nE8ME1zK.js
var e$9 = `0 0 53.2489 23.2594`;
var t$8 = `M23.2472 0V7.34095C23.6665 16.1777 33.8825 11.9712 38.7289 9.85277C40.6312 9.02275 42.4729 8.07594 44.3492 7.18967C44.3794 7.03832 44.3276 7.09884 44.2671 7.06858C43.8304 6.84377 43.3419 6.67949 42.8965 6.43738C42.0838 5.99208 41.3661 5.39115 40.4755 5.08419C37.3455 4.00769 35.3654 5.87536 34.1203 8.54282L30.973 9.19562C31.3837 5.88832 33.9474 2.42969 37.2201 1.5045C39.0661 0.981387 41.1413 1.48289 42.8101 2.3389C46.3768 4.16333 47.4187 5.26577 51.8112 5.07555C52.0922 5.06257 52.4857 4.95449 52.7537 4.95449C52.8315 4.95449 52.9266 4.96746 52.9525 5.05393C53.0174 5.27874 51.1108 8.75469 50.9465 9.28644L50.8558 9.37292C49.8398 9.37292 48.8195 9.41612 47.8165 9.57609C44.5999 10.0862 41.7725 11.889 38.85 13.2249C36.0312 14.5133 32.7412 15.9572 29.6846 16.4977C24.9117 17.3364 20.3895 14.9283 20.1258 9.76629V0H23.2472Z`;
var n$10 = `M18.1198 1.49012e-08C18.1588 2.07086 18.0679 4.15036 18.1198 6.22122C18.163 8.02832 18.3706 9.68852 18.1717 11.5172C17.5189 17.6087 13.3123 22.0229 6.95276 21.6338C4.57496 21.4868 2.86725 20.5961 1.48812 18.6723C-2.44607 13.1817 1.94639 5.45599 8.51782 5.54246L8.02064 9.08327C6.31292 9.44642 4.56631 10.0473 3.76217 11.7204C2.08906 15.2007 5.43962 18.0627 8.77717 17.6174C10.2341 17.4229 12.3526 16.636 13.3513 15.5293C15.0589 13.64 14.7217 12.0879 14.7044 9.75767C14.6828 6.50655 14.726 3.25112 14.7044 1.49012e-08H18.1241H18.1198Z`;
var r$8 = `M19.1011 21.1236C18.8764 20.9377 18.0333 20.2979 18.0722 20.0255L20.2728 16.3291C21.051 17.3148 22.1102 18.2876 23.3121 18.7112C27.9726 20.367 35.4778 17.4488 39.853 15.5725C43.1689 14.1458 48.7373 11.0028 52.3213 11.6297C52.477 11.6556 53.2076 11.8286 53.2465 11.9453C53.32 12.1614 51.6556 15.4082 51.4826 15.8924C50.4796 15.8492 49.4593 15.78 48.478 16.0049C44.0812 17.0208 39.84 19.5629 35.5859 21.089C30.6011 22.8746 23.6233 24.8978 19.1055 21.128L19.1011 21.1236Z`;
var i$9 = {
	loop: `M53.6 7.1C48.6 7.3 46 5.9 43.4 4.5C41.6 3.5 40.2 3 38.6 3C35.2 3 33.2 5.8 32.3 10.2`,
	base: `M53.4 7.3C48.6 7.2 45.6 8.1 42.2 9.8C38.4 11.7 32.8 15 27.8 15C23.8 15 21.7 12.4 21.7 8.4V-.6`,
	road: `M53.2 13.6C48.6 12.9 45.6 14 41.8 15.8C37.6 17.8 31.4 21.2 26 21.2C22.6 21.2 20.6 20 18.4 17.6`,
	lam: `M16.4 -.6V10.6C16.4 13 15.9 14.7 14.6 16.2C13 18 10.6 19.7 7.9 19.7C4.4 19.7 1.7 16.9 1.7 13.6C1.7 10 4.6 7.7 8.9 7.2`
};
var a$8 = (e, t) => `<g clip-path="url(#rl-${t})"><path class="rl-run rl-${e}" d="${i$9[e]}"/></g>`;
var o$7 = `<clipPath id="rl-ha"><path d="${t$8}"/></clipPath><clipPath id="rl-lam"><path d="${n$10}"/></clipPath><clipPath id="rl-road"><path d="${r$8}"/></clipPath>`;
var s$6 = `rahal-search-began`;
var c$6 = `<svg viewBox="${e$9}" fill="none" aria-hidden="true" focusable="false"><path class="rl-track" d="${t$8}${n$10}${r$8}"/>${a$8(`road`, `road`)}${a$8(`loop`, `ha`)}${a$8(`base`, `ha`)}${a$8(`lam`, `lam`)}</svg>`;
var l$5 = 150;
var d$3 = 500;
var f$2 = 620;
var p$2 = 3e4;
if (!document.getElementById(`rl-ha`)) {
	let e = document.createElement(`div`);
	e.style.cssText = `position:absolute;width:0;height:0;overflow:hidden`, e.setAttribute(`aria-hidden`, `true`), e.innerHTML = `<svg width="0" height="0"><defs>${o$7}</defs></svg>`, document.body.append(e);
}
document.documentElement.classList.add(`rl-ready`);
var h$2 = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="6.5" stroke-opacity=".25"/><circle cx="8" cy="8" r="6.5" stroke-linecap="round" stroke-dasharray="10.6 30.3"/></svg>`;
function v$2(e, t = l$5) {
	let n = null, r = () => {
		n = document.createElement(`span`), n.className = `rl-in`, n.style.color = getComputedStyle(e).color, n.setAttribute(`aria-hidden`, `true`), n.innerHTML = h$2, getComputedStyle(e).position === `static` && (e.style.position = `relative`), e.append(n), e.classList.add(`is-busy`), e.setAttribute(`aria-busy`, `true`);
	}, i = t ? window.setTimeout(r, t) : 0;
	return t || r(), () => {
		clearTimeout(i), n && (n.remove(), n = null, e.classList.remove(`is-busy`), e.removeAttribute(`aria-busy`));
	};
}
var y$2 = matchMedia(`(prefers-reduced-motion: reduce)`);
var x$1 = document.querySelector(`[data-page-loader]`);
var S$1 = document.querySelector(`[data-page-loader-mark]`);
S$1 && !S$1.firstElementChild && (S$1.innerHTML = c$6);
var C$1 = document.querySelector(`[data-page-loader-text]`);
var w$1 = document.querySelector(`[data-page-loader-say]`);
var T$1 = [];
var E$1 = null;
var D$1 = 0;
var O$1 = null;
var k$1 = () => {
	T$1.forEach(clearTimeout), T$1 = [], E$1?.(), E$1 = null, O$1 = null;
};
var A$1 = () => {
	k$1(), x$1 && !x$1.hidden && (x$1.hidden = !0, document.documentElement.classList.remove(`is-waiting`), C$1 && (C$1.textContent = ``), w$1 && (w$1.textContent = ``));
};
var j$1 = (e, t, n) => /\/search\//.test(e.pathname) && n === `push` && !/\/(hotel|flight|esim\/plan)\/|\/checkout/.test(location.pathname) && !t?.closest(`[data-lang-link]`);
var M$1 = (e, t, n = `push`) => {
	if (!x$1) return;
	let r = t?.closest(`.btn, button[type="submit"]`);
	r && r === O$1 || k$1();
	let i = j$1(e, t, n), a = () => {
		let t = C$1?.dataset[e.pathname.match(/\/search\/(\w+)/)?.[1] ?? `page`] ?? C$1?.dataset.page ?? ``;
		C$1 && (C$1.textContent = t), w$1 && (w$1.textContent = t), document.documentElement.classList.add(`is-waiting`), x$1.hidden = !1;
	};
	if (i) {
		try {
			sessionStorage.setItem(s$6, String(Date.now()));
		} catch {}
		a(), T$1.push(window.setTimeout(A$1, p$2));
	} else r && r !== O$1 && (E$1 = v$2(r)), T$1.push(window.setTimeout(a, d$3), window.setTimeout(A$1, p$2));
};
var N$1 = (e) => e.origin === location.origin && !e.pathname.startsWith(`/api/`) && e.pathname + e.search !== location.pathname + location.search;
var P$1 = {
	el: null,
	at: 0
};
var F$1 = window.navigation;
addEventListener(`click`, (e) => {
	let t = e.target.closest?.(`a.btn[href]`);
	if (!t || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || t.target && t.target !== `_self` || t.hasAttribute(`download`) || y$2.matches) return;
	let n = new URL(t.href, location.href);
	if (!/^https?:$/.test(n.protocol) || !N$1(n) || j$1(n, t, `push`) || (e.preventDefault(), O$1)) return;
	k$1(), E$1 = v$2(t, 0), O$1 = t;
	let r = document.createElement(`link`);
	r.rel = `prefetch`, r.href = n.href, document.head.append(r), T$1.push(window.setTimeout(() => {
		P$1 = {
			el: t,
			at: performance.now()
		}, F$1 || M$1(n, t), location.assign(n.href);
	}, f$2));
}), F$1 ? (addEventListener(`click`, (e) => P$1 = {
	el: e.target,
	at: e.timeStamp
}, !0), addEventListener(`submit`, (e) => P$1 = {
	el: e.submitter ?? e.target.querySelector(`[type="submit"]`),
	at: e.timeStamp
}, !0), F$1.addEventListener(`navigate`, (e) => {
	let t = e;
	if (t.hashChange || t.downloadRequest !== null || t.destination.sameDocument) return;
	let n = new URL(t.destination.url);
	if (n.origin !== location.origin || n.pathname.startsWith(`/api/`)) return;
	M$1(n, t.timeStamp - P$1.at < 1e3 ? P$1.el : null, t.navigationType);
	let r = ++D$1;
	t.signal.addEventListener(`abort`, () => {
		if (r === D$1) {
			try {
				sessionStorage.removeItem(s$6);
			} catch {}
			A$1();
		}
	});
})) : (addEventListener(`click`, (e) => {
	let t = e.target.closest?.(`a[href]`);
	if (!t || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || t.target && t.target !== `_self` || t.hasAttribute(`download`)) return;
	let n = new URL(t.href, location.href);
	N$1(n) && M$1(n, t);
}), addEventListener(`submit`, (e) => {
	let t = e.target;
	e.defaultPrevented || t.method === `dialog` || t.target && t.target !== `_self` || M$1(new URL(t.action, location.href), e.submitter ?? t.querySelector(`[type="submit"]`));
})), addEventListener(`pagehide`, A$1), addEventListener(`popstate`, () => O$1 && k$1()), addEventListener(`pageshow`, (e) => {
	e.persisted && A$1();
}), addEventListener(`keydown`, (e) => {
	e.key === `Escape` && x$1 && !x$1.hidden && A$1();
});
// out/_astro/icon-client.BeSGpShc.js
var e$8 = null;
var t$7 = () => e$8 || (e$8 = {}, document.querySelectorAll(`script[data-icon-paths]`).forEach((t) => {
	try {
		Object.assign(e$8, JSON.parse(t.textContent || `{}`));
	} catch {}
}), e$8);
function n$9(e, n = `size-5`) {
	let r = t$7()[e];
	return r ? `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" class="${n} shrink-0${r[1] ? ` rtl:-scale-x-100` : ``}"><path d="${r[0]}"/></svg>` : ``;
}
// out/_astro/search.B3j4I9R-.js
var e$7 = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
function t$6(t) {
	return t.toLowerCase().normalize(`NFKD`).replace(/[\u0300-\u036f]/g, ``).replace(e$7, ``).replace(/[أإآٱ]/g, `ا`).replace(/ة/g, `ه`).replace(/[ىی]/g, `ي`).replace(/[ك]/g, `ک`).replace(/ؤ/g, `و`).replace(/ئ/g, `ي`).replace(/[^\p{L}\p{N}]+/gu, ` `).trim();
}
// out/_astro/Select.astro_astro_type_script_index_0_lang.05l1XGAR.js
function n$8(e, n) {
	let r = t$6(n);
	if (!r) return e;
	let i = /* @__PURE__ */ new Set(), a = [];
	for (let n of e) {
		if (i.has(n.value)) continue;
		let e = t$6(n.name), o = e.replace(/^ال(?=\S{2})/, ``), s = ` ${e} ${t$6(n.note ?? ``)} ${t$6(n.hay)}`, c = e.startsWith(r) || o.startsWith(r) ? 0 : s.includes(` ${r}`) ? 1 : s.includes(r) ? 2 : -1;
		c < 0 || (i.add(n.value), a.push({
			row: n,
			rank: c
		}));
	}
	return a.sort((e, t) => e.rank - t.rank || e.row.index - t.row.index).map((e) => e.row);
}
var r$7 = 10;
var i$8 = matchMedia(`(min-width: 48rem) and (min-height: 30rem)`);
var a$7 = matchMedia(`(prefers-reduced-motion: reduce)`);
var o$6 = 0;
var s$5 = (e, t = ``, n = ``) => {
	let r = document.createElement(e);
	return t && (r.className = t), n && (r.textContent = n), r;
};
var c$5 = (e) => {
	let t = s$5(`img`);
	return t.src = e, t.alt = ``, t.decoding = `async`, t;
};
for (let l of document.querySelectorAll(`[data-rs]`)) {
	let u = l.querySelector(`select`), d = JSON.parse(l.dataset.rs), f = `rs-${++o$6}`, p = s$5(`button`, `rs-btn ${u.className}`);
	p.type = `button`, p.id = `${f}-btn`;
	for (let e of u.attributes) (e.name.startsWith(`data-astro-cid`) || e.name === `dir`) && p.setAttribute(e.name, e.value);
	p.setAttribute(`aria-haspopup`, `listbox`), p.setAttribute(`aria-expanded`, `false`);
	let m = s$5(`span`, `rs-value`);
	m.id = `${f}-value`;
	let h = [...u.labels], g = (u.getAttribute(`aria-label`) ?? h.map((e) => e.textContent.trim()).join(` `)).trim();
	h.forEach((e, t) => {
		e.id ||= `${f}-label${t || ``}`, e.htmlFor = p.id;
	}), h.length && p.setAttribute(`aria-labelledby`, [...h.map((e) => e.id), m.id].join(` `)), u.before(p), u.classList.add(`rs-native`), u.tabIndex = -1, u.setAttribute(`aria-hidden`, `true`), u.addEventListener(`focus`, () => p.focus());
	let _ = () => {
		let e = u.selectedOptions[0];
		m.textContent = e?.dataset.short ?? e?.dataset.label ?? e?.text ?? ``, h.length || p.setAttribute(`aria-label`, `${g}: ${m.textContent}`), p.replaceChildren(...e?.dataset.flag ? [c$5(e.dataset.flag)] : [], m);
	};
	for (let e of [`value`, `selectedIndex`]) {
		let t = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, e);
		Object.defineProperty(u, e, {
			configurable: !0,
			get: () => t.get.call(u),
			set: (e) => {
				t.set.call(u, e), _();
			}
		});
	}
	u.addEventListener(`change`, _), u.form?.addEventListener(`reset`, () => setTimeout(_)), addEventListener(`pageshow`, _), _();
	let v = () => {
		let o = [...u.options].map((e, t) => ({
			index: t,
			name: e.dataset.label ?? e.text,
			flag: e.dataset.flag,
			note: e.dataset.note,
			value: e.value,
			hay: e.dataset.hay ?? ``,
			group: e.parentElement instanceof HTMLOptGroupElement ? e.parentElement.label : ``
		})), l = o.some((e) => e.flag), m = s$5(`dialog`, `rs-pop`);
		m.setAttribute(`aria-label`, g);
		let h = s$5(`div`, `rs-in`), _ = s$5(`div`, `rs-head`), v = s$5(`button`, `rs-x`);
		v.type = `button`, v.setAttribute(`aria-label`, d.close), v.innerHTML = n$9(`close`), _.append(s$5(`p`, `rs-title`, g), v);
		let y = s$5(`div`, `rs-list`);
		y.id = `${f}-list`, y.tabIndex = -1, y.setAttribute(`role`, `listbox`), y.setAttribute(`aria-label`, g);
		let b = s$5(`p`, `rs-none`);
		b.setAttribute(`role`, `status`), b.hidden = !0;
		let x = null;
		if (h.append(_), o.length > r$7) {
			x = s$5(`input`), x.type = `search`, x.placeholder = d.find, x.autocomplete = `off`, x.spellcheck = !1;
			for (let [e, t] of Object.entries({
				role: `combobox`,
				"aria-label": d.find,
				"aria-expanded": `true`,
				"aria-autocomplete": `list`,
				"aria-controls": y.id
			})) x.setAttribute(e, t);
			let e = s$5(`div`, `rs-find`);
			e.append(x), h.append(e);
		}
		h.append(y, b), m.append(h), document.body.append(m);
		let S, C = () => [...y.querySelectorAll(`[role="option"]`)], w = (e, t = `nearest`) => {
			S?.classList.remove(`is-on`), S = e;
			for (let t of [y, x]) e ? t?.setAttribute(`aria-activedescendant`, e.id) : t?.removeAttribute(`aria-activedescendant`);
			e?.classList.add(`is-on`), e && t && e.scrollIntoView({ block: t });
		}, T = (t) => {
			let r = n$8(o, t), i = [], a = null, p = ``;
			for (let n of r) {
				let r = s$5(`div`, `rs-opt`);
				r.id = `${f}-o${n.index}`, r.dataset.i = String(n.index);
				let o = n.index === u.selectedIndex || !!t && n.value === u.value;
				if (r.setAttribute(`role`, `option`), r.setAttribute(`aria-selected`, String(o)), l) {
					let t = s$5(`span`, `rs-pic`);
					if (n.flag) {
						let e = c$5(n.flag);
						e.loading = `lazy`, t.append(e);
					} else t.innerHTML = n$9(`globe`);
					r.append(t);
				}
				if (r.append(s$5(`span`, `rs-name`, n.name)), n.note) {
					let e = s$5(`bdi`, `rs-note`, n.note);
					e.dir = `ltr`, r.append(e);
				}
				let d = s$5(`span`, `rs-tick`);
				if (o && (d.innerHTML = n$9(`check`)), r.append(d), n.group && !t) {
					if (n.group !== p || !a) {
						a = s$5(`div`), a.setAttribute(`role`, `group`), a.setAttribute(`aria-label`, n.group);
						let e = s$5(`div`, `rs-group`, n.group);
						e.setAttribute(`aria-hidden`, `true`), a.append(e), i.push(a);
					}
					a.append(r);
				} else i.push(r);
				p = n.group;
			}
			y.replaceChildren(...i), y.hidden = !r.length, b.hidden = !!r.length, b.textContent = r.length ? `` : d.none, w(C()[0], null), y.scrollTop = 0;
		}, E = () => {
			if (!i$8.matches) return;
			let e = p.getBoundingClientRect(), t = document.documentElement.clientWidth, n = innerHeight, r = Math.min(Math.max(e.width, 240), t - 16), a = n - e.bottom - 16, o = e.top - 16, s = a < Math.min(260, h.scrollHeight) && o > a, c = Math.max(8, Math.min((e.left + e.right) / 2 > t / 2 ? e.right - r : e.left, t - r - 8));
			Object.assign(m.style, {
				width: `${r}px`,
				left: `${c}px`,
				maxHeight: `${Math.min(416, s ? o : a)}px`,
				top: s ? `auto` : `${e.bottom + 6}px`,
				bottom: s ? `${n - e.top + 6}px` : `auto`
			});
		}, D = window.visualViewport, O = () => {
			!i$8.matches && D && (m.style.setProperty(`--vh`, `${D.height}px`), m.style.setProperty(`--kb`, `${Math.max(0, innerHeight - D.height - D.offsetTop)}px`));
		};
		m.addEventListener(`close`, () => {
			D?.removeEventListener(`resize`, O), D?.removeEventListener(`scroll`, O), i$8.removeEventListener(`change`, j), removeEventListener(`resize`, E), p.setAttribute(`aria-expanded`, `false`), m.remove();
		});
		let k = !1, A = (e = !1) => {
			if (!k || e) {
				if (k = !0, e || a$7.matches) m.close();
				else {
					m.classList.add(`is-closing`);
					let e = !i$8.matches;
					m.animate(e ? [{ transform: `none` }, { transform: `translateY(100%)` }] : [{ opacity: 1 }, {
						opacity: 0,
						transform: `translateY(-4px)`
					}], {
						duration: e ? 200 : 120,
						easing: `cubic-bezier(0.4,0,1,1)`,
						fill: `forwards`
					}).finished.then(() => m.close(), () => m.close());
				}
			}
		}, j = () => A(!0), M = (e) => {
			if (!e || k) return;
			let t = Number(e.dataset.i);
			A(), t !== u.selectedIndex && (u.selectedIndex = t, u.dispatchEvent(new Event(`input`, { bubbles: !0 })), u.dispatchEvent(new Event(`change`, { bubbles: !0 })));
		};
		v.addEventListener(`click`, () => A()), m.addEventListener(`cancel`, (e) => {
			e.preventDefault(), A();
		}), m.addEventListener(`click`, (e) => {
			if (e.target !== m) return;
			let t = m.getBoundingClientRect();
			(e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && A();
		}), y.addEventListener(`click`, (e) => M(e.target.closest(`[role="option"]`) ?? void 0)), y.addEventListener(`pointermove`, (e) => {
			let t = e.target.closest(`[role="option"]`);
			e.pointerType === `mouse` && t && t !== S && w(t, null);
		}), x?.addEventListener(`input`, () => T(x.value));
		let N = ``, P = 0;
		m.addEventListener(`keydown`, (e) => {
			if (e.isComposing) return;
			let n = C(), r = S ? n.indexOf(S) : -1, a = e.target === x, o = {
				ArrowDown: r + 1,
				ArrowUp: r - 1,
				PageDown: r + 6,
				PageUp: r - 6,
				...a ? {} : {
					Home: 0,
					End: n.length - 1
				}
			}[e.key];
			if (o !== void 0) e.preventDefault(), m.classList.add(`is-keys`), w(n[Math.max(0, Math.min(n.length - 1, o))]);
			else if (e.target === v) return;
			else if (e.key === `Enter` || e.key === ` ` && !a) e.preventDefault(), M(S);
			else if (e.key === `Tab` && i$8.matches) A(!0);
			else if (!a && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
				if (e.preventDefault(), x) return x.focus(), x.value += e.key, T(x.value);
				N += e.key, clearTimeout(P), P = window.setTimeout(() => N = ``, 600);
				let r = t$6(N), i = n.find((e) => t$6(e.querySelector(`.rs-name`).textContent).startsWith(r));
				i && (m.classList.add(`is-keys`), w(i));
			}
		}), T(``), p.setAttribute(`aria-expanded`, `true`), m.showModal(), O(), E(), !i$8.matches && x && (m.style.height = `${m.offsetHeight}px`), w(C().find((e) => e.getAttribute(`aria-selected`) === `true`) ?? C()[0], `center`), (x && i$8.matches ? x : y).focus({ preventScroll: !0 }), D?.addEventListener(`resize`, O), D?.addEventListener(`scroll`, O), i$8.addEventListener(`change`, j), addEventListener(`resize`, E);
	};
	p.addEventListener(`click`, v), p.addEventListener(`keydown`, (e) => {
		(e.key === `ArrowDown` || e.key === `ArrowUp`) && (e.preventDefault(), v());
	});
}
// out/_astro/preload-helper.C_TS3VOc.js
var e$6 = (function() {
	let e = typeof document < `u` && document.createElement(`link`).relList;
	return e && e.supports && e.supports(`modulepreload`) ? `modulepreload` : `preload`;
})();
var t$5 = function(e) {
	return `./` + e;
};
var n$7 = {};
var r$6 = {};
var i$7 = function(e) {
	return e.pathname.endsWith(`.css`);
};
var a$6 = function(e, t, n) {
	if (t in e) return e[t];
	let r = n();
	if (!r) {
		e[t] = void 0;
		return;
	}
	let i = r.then(() => {
		e[t] = void 0;
	}, (n) => {
		throw delete e[t], n;
	});
	return e[t] = i, i;
};
var o$5 = function(o, s, c) {
	let l = Promise.resolve();
	if (s && s.length > 0) {
		let o, u = document.querySelector(`meta[property=csp-nonce]`), d = u?.nonce || u?.getAttribute(`nonce`);
		function f(e) {
			return Promise.all(e.map((e) => Promise.resolve(e).then((e) => ({
				status: `fulfilled`,
				value: e
			}), (e) => ({
				status: `rejected`,
				reason: e
			}))));
		}
		function p(e) {
			return import.meta.resolve ? new URL(import.meta.resolve(e)) : new URL(e, import.meta.url);
		}
		l = f(s.map((s) => {
			s = t$5(s, c);
			let l = p(s), u = i$7(l);
			return a$6(n$7, l.href, () => {
				if (o === void 0) {
					o = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					let e = document.getElementsByTagName(`link`);
					for (let t = e.length - 1; t >= 0; t--) {
						let n = e[t];
						o.all.add(n.href), n.rel === `stylesheet` && o.styles.add(n.href);
					}
				}
				let t = u ? o.styles : o.all, n = u ? r$6[l.href] : void 0;
				if (!n && t.has(l.href)) return;
				let i = document.createElement(`link`);
				if (i.rel = u ? `stylesheet` : e$6, u || (i.as = `script`), i.crossOrigin = ``, i.href = l.href, d && i.setAttribute(`nonce`, d), n && delete r$6[l.href], n?.isConnected ? n.replaceWith(i) : document.head.appendChild(i), u) return new Promise((e, t) => {
					let n = (a) => {
						i.removeEventListener(`load`, n), i.removeEventListener(`error`, n), a.type === `error` ? (r$6[l.href] = i, t(Error(`Unable to preload CSS for ${l}`))) : e(a);
					};
					i.addEventListener(`load`, n), i.addEventListener(`error`, n);
				});
			});
		}).filter((e) => e !== void 0));
	}
	function u(e) {
		let t = new Event(`vite:preloadError`, { cancelable: !0 });
		if (t.payload = e, window.dispatchEvent(t), !t.defaultPrevented) throw e;
	}
	return l.then((e) => {
		for (let t of e || []) t.status === `rejected` && u(t.reason);
		return o().catch(u);
	});
};
// out/_astro/dist.BJrmHKyY.js
var dist_BJrmHKyY_exports = /* @__PURE__ */ __exportAll({ renderSVG: () => H });
function v$1(e, t, n) {
	if (t < 0 || t > 31 || e >>> t) throw RangeError(`Value out of range`);
	for (let r = t - 1; r >= 0; r--) n.push(e >>> r & 1);
}
function y$1(e, t) {
	return !!(e >>> t & 1);
}
function w(e, t) {
	return e[Math.floor((t + 7) / 17) + 1];
}
function T(e) {
	let t = [];
	for (let n of e) v$1(n, 8, t);
	return new b$1(C, e.length, t);
}
function E(e) {
	if (!k(e)) throw RangeError(`String contains non-numeric characters`);
	let t = [];
	for (let n = 0; n < e.length;) {
		let r = Math.min(e.length - n, 3);
		v$1(Number.parseInt(e.substring(n, n + r), 10), r * 3 + 1, t), n += r;
	}
	return new b$1(x, e.length, t);
}
function D(e) {
	if (!A(e)) throw RangeError(`String contains unencodable characters in alphanumeric mode`);
	let t = [], n = 0;
	for (; n + 2 <= e.length; n += 2) {
		let r = c$4.indexOf(e.charAt(n)) * 45;
		r += c$4.indexOf(e.charAt(n + 1)), v$1(r, 11, t);
	}
	return n < e.length && v$1(c$4.indexOf(e.charAt(n)), 6, t), new b$1(S, e.length, t);
}
function O(e) {
	return e === `` ? [] : k(e) ? [E(e)] : A(e) ? [D(e)] : [T(M(e))];
}
function k(e) {
	return o$4.test(e);
}
function A(e) {
	return s$4.test(e);
}
function j(e, t) {
	let n = 0;
	for (let r of e) {
		let e = w(r.mode, t);
		if (r.numChars >= 1 << e) return 1 / 0;
		n += 4 + e + r.bitData.length;
	}
	return n;
}
function M(e) {
	e = encodeURI(e);
	let t = [];
	for (let n = 0; n < e.length; n++) e.charAt(n) === `%` ? (t.push(Number.parseInt(e.substring(n + 1, n + 3), 16)), n += 2) : t.push(e.charCodeAt(n));
	return t;
}
function N(e) {
	if (e < l$4 || e > u$3) throw RangeError(`Version number out of range`);
	let t = (16 * e + 128) * e + 64;
	if (e >= 2) {
		let n = Math.floor(e / 7) + 2;
		t -= (25 * n - 10) * n - 55, e >= 7 && (t -= 36);
	}
	return t;
}
function P(e, t) {
	return Math.floor(N(e) / 8) - h$1[t[0]][e] * g$1[t[0]][e];
}
function F(e) {
	if (e < 1 || e > 255) throw RangeError(`Degree out of range`);
	let t = [];
	for (let n = 0; n < e - 1; n++) t.push(0);
	t.push(1);
	let n = 1;
	for (let r = 0; r < e; r++) {
		for (let e = 0; e < t.length; e++) t[e] = L(t[e], n), e + 1 < t.length && (t[e] ^= t[e + 1]);
		n = L(n, 2);
	}
	return t;
}
function I(e, t) {
	let n = t.map((e) => 0);
	for (let r of e) {
		let e = r ^ n.shift();
		n.push(0), t.forEach((t, r) => n[r] ^= L(t, e));
	}
	return n;
}
function L(e, t) {
	if (e >>> 8 || t >>> 8) throw RangeError(`Byte out of range`);
	let n = 0;
	for (let r = 7; r >= 0; r--) n = n << 1 ^ (n >>> 7) * 285, n ^= (t >>> r & 1) * e;
	return n;
}
function R(e, t, a = 1, o = 40, s = -1, c = !0) {
	if (!(l$4 <= a && a <= o && o <= u$3) || s < -1 || s > 7) throw RangeError(`Invalid value`);
	let d, f;
	for (d = a;; d++) {
		let n = P(d, t) * 8, r = j(e, d);
		if (r <= n) {
			f = r;
			break;
		}
		if (d >= o) throw RangeError(`Data too long`);
	}
	for (let e of [
		n$6,
		r$5,
		i$6
	]) c && f <= P(d, e) * 8 && (t = e);
	let p = [];
	for (let t of e) {
		v$1(t.mode[0], 4, p), v$1(t.numChars, w(t.mode, d), p);
		for (let e of t.getData()) p.push(e);
	}
	let m = P(d, t) * 8;
	v$1(0, Math.min(4, m - p.length), p), v$1(0, (8 - p.length % 8) % 8, p);
	for (let e = 236; p.length < m; e ^= 253) v$1(e, 8, p);
	let h = Array.from({ length: Math.ceil(p.length / 8) }, () => 0);
	return p.forEach((e, t) => h[t >>> 3] |= e << 7 - (t & 7)), new _$1(d, t, h, s);
}
function z(e, t) {
	let { ecc: n = `L`, boostEcc: r = !1, minVersion: i = 1, maxVersion: o = 40, maskPattern: s = -1, border: c = 1 } = t || {}, l = typeof e == `string` ? O(e) : Array.isArray(e) ? [T(e)] : void 0;
	if (!l) throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);
	let u = R(l, a$5[n], i, o, s, r), d = B({
		version: u.version,
		maskPattern: u.mask,
		size: u.size,
		data: u.modules,
		types: u.types
	}, c);
	return t?.invert && (d.data = d.data.map((e) => e.map((e) => !e))), t?.onEncoded?.(d), d;
}
function B(t, n = 1) {
	if (!n) return t;
	let { size: r } = t, i = r + n * 2;
	t.size = i, t.data.forEach((e) => {
		for (let t = 0; t < n; t++) e.unshift(!1), e.push(!1);
	});
	for (let e = 0; e < n; e++) t.data.unshift(Array.from({ length: i }, (e) => !1)), t.data.push(Array.from({ length: i }, (e) => !1));
	let a = e$5.Border;
	t.types.forEach((e) => {
		for (let t = 0; t < n; t++) e.unshift(a), e.push(a);
	});
	for (let e = 0; e < n; e++) t.types.unshift(Array.from({ length: i }, (e) => a)), t.types.push(Array.from({ length: i }, (e) => a));
	return t;
}
function V(e) {
	return e.replace(/&/g, `&amp;`).replace(/"/g, `&quot;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`);
}
function H(e, t = {}) {
	let n = z(e, t), { pixelSize: r = 10, whiteColor: i = `white`, blackColor: a = `black` } = t, o = n.size * r, s = n.size * r, c = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`, l = [];
	for (let e = 0; e < n.size; e++) for (let t = 0; t < n.size; t++) {
		let i = t * r, a = e * r;
		n.data[e][t] && l.push(`M${i},${a}h${r}v${r}h-${r}z`);
	}
	return c += `<rect fill="${V(i)}" width="${s}" height="${o}"/>`, c += `<path fill="${V(a)}" d="${l.join(``)}"/>`, c += `</svg>`, c;
}
var e$5, t$4, n$6, r$5, i$6, a$5, o$4, s$4, c$4, l$4, u$3, d$2, f$1, p$1, m$1, h$1, g$1, _$1, b$1, x, S, C;
var init_dist_BJrmHKyY = __esmMin((() => {
	e$5 = ((e) => (e[e.Border = -1] = `Border`, e[e.Data = 0] = `Data`, e[e.Function = 1] = `Function`, e[e.Position = 2] = `Position`, e[e.Timing = 3] = `Timing`, e[e.Alignment = 4] = `Alignment`, e))(e$5 || {});
	t$4 = [0, 1];
	n$6 = [1, 0];
	r$5 = [2, 3];
	i$6 = [3, 2];
	a$5 = {
		L: t$4,
		M: n$6,
		Q: r$5,
		H: i$6
	};
	o$4 = /^\d*$/;
	s$4 = /^[A-Z0-9 $%*+./:-]*$/;
	c$4 = `0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`;
	l$4 = 1;
	u$3 = 40;
	d$2 = 3;
	f$1 = 3;
	p$1 = 40;
	m$1 = 10;
	h$1 = [
		[
			-1,
			7,
			10,
			15,
			20,
			26,
			18,
			20,
			24,
			30,
			18,
			20,
			24,
			26,
			30,
			22,
			24,
			28,
			30,
			28,
			28,
			28,
			28,
			30,
			30,
			26,
			28,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30
		],
		[
			-1,
			10,
			16,
			26,
			18,
			24,
			16,
			18,
			22,
			22,
			26,
			30,
			22,
			22,
			24,
			24,
			28,
			28,
			26,
			26,
			26,
			26,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28,
			28
		],
		[
			-1,
			13,
			22,
			18,
			26,
			18,
			24,
			18,
			22,
			20,
			24,
			28,
			26,
			24,
			20,
			30,
			24,
			28,
			28,
			26,
			30,
			28,
			30,
			30,
			30,
			30,
			28,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30
		],
		[
			-1,
			17,
			28,
			22,
			16,
			22,
			28,
			26,
			26,
			24,
			28,
			24,
			28,
			22,
			24,
			24,
			30,
			28,
			28,
			26,
			28,
			30,
			24,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30,
			30
		]
	];
	g$1 = [
		[
			-1,
			1,
			1,
			1,
			1,
			1,
			2,
			2,
			2,
			2,
			4,
			4,
			4,
			4,
			4,
			6,
			6,
			6,
			6,
			7,
			8,
			8,
			9,
			9,
			10,
			12,
			12,
			12,
			13,
			14,
			15,
			16,
			17,
			18,
			19,
			19,
			20,
			21,
			22,
			24,
			25
		],
		[
			-1,
			1,
			1,
			1,
			2,
			2,
			4,
			4,
			4,
			5,
			5,
			5,
			8,
			9,
			9,
			10,
			10,
			11,
			13,
			14,
			16,
			17,
			17,
			18,
			20,
			21,
			23,
			25,
			26,
			28,
			29,
			31,
			33,
			35,
			37,
			38,
			40,
			43,
			45,
			47,
			49
		],
		[
			-1,
			1,
			1,
			2,
			2,
			4,
			4,
			6,
			6,
			8,
			8,
			8,
			10,
			12,
			16,
			12,
			17,
			16,
			18,
			21,
			20,
			23,
			23,
			25,
			27,
			29,
			34,
			34,
			35,
			38,
			40,
			43,
			45,
			48,
			51,
			53,
			56,
			59,
			62,
			65,
			68
		],
		[
			-1,
			1,
			1,
			2,
			4,
			4,
			4,
			5,
			6,
			8,
			8,
			11,
			11,
			16,
			16,
			18,
			16,
			19,
			21,
			25,
			25,
			25,
			34,
			30,
			32,
			35,
			37,
			40,
			42,
			45,
			48,
			51,
			54,
			57,
			60,
			63,
			66,
			70,
			74,
			77,
			81
		]
	];
	_$1 = class {
		constructor(e, t, n, r) {
			if (this.version = e, this.ecc = t, e < l$4 || e > u$3) throw RangeError(`Version value out of range`);
			if (r < -1 || r > 7) throw RangeError(`Mask value out of range`);
			this.size = e * 4 + 17;
			let i = Array.from({ length: this.size }).fill(!1);
			for (let e = 0; e < this.size; e++) this.modules.push(i.slice()), this.types.push(i.map(() => 0));
			this.drawFunctionPatterns();
			let a = this.addEccAndInterleave(n);
			if (this.drawCodewords(a), r === -1) {
				let e = 1e9;
				for (let t = 0; t < 8; t++) {
					this.applyMask(t), this.drawFormatBits(t);
					let n = this.getPenaltyScore();
					n < e && (r = t, e = n), this.applyMask(t);
				}
			}
			this.mask = r, this.applyMask(r), this.drawFormatBits(r);
		}
		size;
		mask;
		modules = [];
		types = [];
		getModule(e, t) {
			return e >= 0 && e < this.size && t >= 0 && t < this.size && this.modules[t][e];
		}
		drawFunctionPatterns() {
			for (let t = 0; t < this.size; t++) this.setFunctionModule(6, t, t % 2 == 0, e$5.Timing), this.setFunctionModule(t, 6, t % 2 == 0, e$5.Timing);
			this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
			let t = this.getAlignmentPatternPositions(), n = t.length;
			for (let e = 0; e < n; e++) for (let r = 0; r < n; r++) e === 0 && r === 0 || e === 0 && r === n - 1 || e === n - 1 && r === 0 || this.drawAlignmentPattern(t[e], t[r]);
			this.drawFormatBits(0), this.drawVersion();
		}
		drawFormatBits(e) {
			let t = this.ecc[1] << 3 | e, n = t;
			for (let e = 0; e < 10; e++) n = n << 1 ^ (n >>> 9) * 1335;
			let r = (t << 10 | n) ^ 21522;
			for (let e = 0; e <= 5; e++) this.setFunctionModule(8, e, y$1(r, e));
			this.setFunctionModule(8, 7, y$1(r, 6)), this.setFunctionModule(8, 8, y$1(r, 7)), this.setFunctionModule(7, 8, y$1(r, 8));
			for (let e = 9; e < 15; e++) this.setFunctionModule(14 - e, 8, y$1(r, e));
			for (let e = 0; e < 8; e++) this.setFunctionModule(this.size - 1 - e, 8, y$1(r, e));
			for (let e = 8; e < 15; e++) this.setFunctionModule(8, this.size - 15 + e, y$1(r, e));
			this.setFunctionModule(8, this.size - 8, !0);
		}
		drawVersion() {
			if (this.version < 7) return;
			let e = this.version;
			for (let t = 0; t < 12; t++) e = e << 1 ^ (e >>> 11) * 7973;
			let t = this.version << 12 | e;
			for (let e = 0; e < 18; e++) {
				let n = y$1(t, e), r = this.size - 11 + e % 3, i = Math.floor(e / 3);
				this.setFunctionModule(r, i, n), this.setFunctionModule(i, r, n);
			}
		}
		drawFinderPattern(t, n) {
			for (let r = -4; r <= 4; r++) for (let i = -4; i <= 4; i++) {
				let a = Math.max(Math.abs(i), Math.abs(r)), o = t + i, s = n + r;
				o >= 0 && o < this.size && s >= 0 && s < this.size && this.setFunctionModule(o, s, a !== 2 && a !== 4, e$5.Position);
			}
		}
		drawAlignmentPattern(t, n) {
			for (let r = -2; r <= 2; r++) for (let i = -2; i <= 2; i++) this.setFunctionModule(t + i, n + r, Math.max(Math.abs(i), Math.abs(r)) !== 1, e$5.Alignment);
		}
		setFunctionModule(t, n, r, i = e$5.Function) {
			this.modules[n][t] = r, this.types[n][t] = i;
		}
		addEccAndInterleave(e) {
			let t = this.version, n = this.ecc;
			if (e.length !== P(t, n)) throw RangeError(`Invalid argument`);
			let r = g$1[n[0]][t], i = h$1[n[0]][t], a = Math.floor(N(t) / 8), o = r - a % r, s = Math.floor(a / r), c = [], l = F(i);
			for (let t = 0, n = 0; t < r; t++) {
				let r = e.slice(n, n + s - i + (t < o ? 0 : 1));
				n += r.length;
				let a = I(r, l);
				t < o && r.push(0), c.push(r.concat(a));
			}
			let u = [];
			for (let e = 0; e < c[0].length; e++) c.forEach((t, n) => {
				(e !== s - i || n >= o) && u.push(t[e]);
			});
			return u;
		}
		drawCodewords(e) {
			if (e.length !== Math.floor(N(this.version) / 8)) throw RangeError(`Invalid argument`);
			let t = 0;
			for (let n = this.size - 1; n >= 1; n -= 2) {
				n === 6 && (n = 5);
				for (let r = 0; r < this.size; r++) for (let i = 0; i < 2; i++) {
					let a = n - i, o = n + 1 & 2 ? r : this.size - 1 - r;
					!this.types[o][a] && t < e.length * 8 && (this.modules[o][a] = y$1(e[t >>> 3], 7 - (t & 7)), t++);
				}
			}
		}
		applyMask(e) {
			if (e < 0 || e > 7) throw RangeError(`Mask value out of range`);
			for (let t = 0; t < this.size; t++) for (let n = 0; n < this.size; n++) {
				let r;
				switch (e) {
					case 0:
						r = (n + t) % 2 == 0;
						break;
					case 1:
						r = t % 2 == 0;
						break;
					case 2:
						r = n % 3 == 0;
						break;
					case 3:
						r = (n + t) % 3 == 0;
						break;
					case 4:
						r = (Math.floor(n / 3) + Math.floor(t / 2)) % 2 == 0;
						break;
					case 5:
						r = n * t % 2 + n * t % 3 == 0;
						break;
					case 6:
						r = (n * t % 2 + n * t % 3) % 2 == 0;
						break;
					case 7:
						r = ((n + t) % 2 + n * t % 3) % 2 == 0;
						break;
					default: throw Error(`Unreachable`);
				}
				!this.types[t][n] && r && (this.modules[t][n] = !this.modules[t][n]);
			}
		}
		getPenaltyScore() {
			let e = 0;
			for (let t = 0; t < this.size; t++) {
				let n = !1, r = 0, i = [
					0,
					0,
					0,
					0,
					0,
					0,
					0
				];
				for (let a = 0; a < this.size; a++) this.modules[t][a] === n ? (r++, r === 5 ? e += d$2 : r > 5 && e++) : (this.finderPenaltyAddHistory(r, i), n || (e += this.finderPenaltyCountPatterns(i) * p$1), n = this.modules[t][a], r = 1);
				e += this.finderPenaltyTerminateAndCount(n, r, i) * p$1;
			}
			for (let t = 0; t < this.size; t++) {
				let n = !1, r = 0, i = [
					0,
					0,
					0,
					0,
					0,
					0,
					0
				];
				for (let a = 0; a < this.size; a++) this.modules[a][t] === n ? (r++, r === 5 ? e += d$2 : r > 5 && e++) : (this.finderPenaltyAddHistory(r, i), n || (e += this.finderPenaltyCountPatterns(i) * p$1), n = this.modules[a][t], r = 1);
				e += this.finderPenaltyTerminateAndCount(n, r, i) * p$1;
			}
			for (let t = 0; t < this.size - 1; t++) for (let n = 0; n < this.size - 1; n++) {
				let r = this.modules[t][n];
				r === this.modules[t][n + 1] && r === this.modules[t + 1][n] && r === this.modules[t + 1][n + 1] && (e += f$1);
			}
			let t = 0;
			for (let e of this.modules) t = e.reduce((e, t) => e + +!!t, t);
			let n = this.size * this.size, r = Math.ceil(Math.abs(t * 20 - n * 10) / n) - 1;
			return e += r * m$1, e;
		}
		getAlignmentPatternPositions() {
			if (this.version === 1) return [];
			{
				let e = Math.floor(this.version / 7) + 2, t = this.version === 32 ? 26 : Math.ceil((this.version * 4 + 4) / (e * 2 - 2)) * 2, n = [6];
				for (let r = this.size - 7; n.length < e; r -= t) n.splice(1, 0, r);
				return n;
			}
		}
		finderPenaltyCountPatterns(e) {
			let t = e[1], n = t > 0 && e[2] === t && e[3] === t * 3 && e[4] === t && e[5] === t;
			return (n && e[0] >= t * 4 && e[6] >= t ? 1 : 0) + (n && e[6] >= t * 4 && e[0] >= t ? 1 : 0);
		}
		finderPenaltyTerminateAndCount(e, t, n) {
			return e && (this.finderPenaltyAddHistory(t, n), t = 0), t += this.size, this.finderPenaltyAddHistory(t, n), this.finderPenaltyCountPatterns(n);
		}
		finderPenaltyAddHistory(e, t) {
			t[0] === 0 && (e += this.size), t.pop(), t.unshift(e);
		}
	};
	b$1 = class {
		constructor(e, t, n) {
			if (this.mode = e, this.numChars = t, this.bitData = n, t < 0) throw RangeError(`Invalid argument`);
			this.bitData = n.slice();
		}
		getData() {
			return this.bitData.slice();
		}
	};
	x = [
		1,
		10,
		12,
		14
	];
	S = [
		2,
		9,
		11,
		13
	];
	C = [
		4,
		8,
		16,
		16
	];
}));
// out/_astro/HandoffSheet.astro_astro_type_script_index_0_lang.BoDlzDqZ.js
var n$5 = `https://link.qi.iq/app/3488020199034012/h5/`;
var r$4 = {
	appstore: `https://apps.apple.com/iq/app/superqi/id6450545056`,
	playstore: `https://play.google.com/store/apps/details?id=iq.qicard.qipay.prod`
};
function i$5(e) {
	return e.normalize(`NFKD`).toLowerCase().replace(/[^a-z0-9]+/g, `_`).replace(/^_+|_+$/g, ``).slice(0, 40);
}
function a$4({ page: e, placement: t, locale: n, detail: r }) {
	return [
		`website`,
		t,
		e,
		r,
		n
	].filter(Boolean).map((e) => i$5(String(e))).filter(Boolean).join(`_`);
}
function o$3(e) {
	return n$5 + encodeURIComponent(`/index.html?utm_source=${a$4(e)}`);
}
function s$3(e, t) {
	let n = a$4({
		...t,
		detail: t.detail ? `${t.detail}_${e}` : e
	});
	return e === `appstore` ? `${r$4.appstore}?utm_source=${n}` : `${r$4.playstore}&utm_source=${n}&referrer=${encodeURIComponent(`utm_source=${n}`)}`;
}
function c$3(e) {
	return /^https:\/\/link\.qi\.iq\/app\/\d+\//.test(e) || /^(https:\/\/(www\.)?rahal\.net)?\/openapp\/rahal/.test(e);
}
var l$3 = document.getElementById(`handoff`);
if (l$3) {
	let n = document.body.dataset.locale || `ar`, r = document.body.dataset.page || `site`, i = (e) => l$3.querySelector(e), a = i(`#handoff-summary`), u = a.querySelector(`[data-slot]`), d = i(`#handoff-cta`), f = i(`#handoff-appstore`), p = i(`#handoff-playstore`), m = i(`.handoff-noapp`), h = i(`#handoff-qr`), g = h.querySelector(`[data-qr]`), _ = i(`.handoff-panel`), v = i(`[data-handoff-grab]`), y = () => window.matchMedia(`(prefers-reduced-motion: reduce)`).matches, b = () => window.matchMedia(`(min-width: 64rem) and (hover: hover)`).matches, x = null, S = !1, C = (e) => e.replace(/[&<>"']/g, (e) => ({
		"&": `&amp;`,
		"<": `&lt;`,
		">": `&gt;`,
		"\"": `&quot;`,
		"'": `&#39;`
	})[e]), w = (e) => C(e).replace(/([A-Za-z0-9][A-Za-z0-9 .+/@-]*[A-Za-z0-9]|[A-Za-z0-9])/g, `<bdi dir="ltr">$1</bdi>`);
	function T(t) {
		let n = (e, t = !1) => e ? `<div class="min-w-0 ${t ? `text-end` : ``}">${e.code ? `<bdi dir="ltr" class="block text-h1 font-bold leading-none">${C(e.code)}</bdi>` : ``}<span class="block truncate ${e.code ? `text-small text-mint/80` : `text-h2 font-bold`}">${w(e.name)}</span></div>` : ``, r = t.from && t.to ? `<span class="flex min-w-6 flex-1 items-center gap-1 text-volt" aria-hidden="true"><span class="h-0 flex-1 border-t-2 border-dotted border-volt/70"></span>${n$9(`plane`, `size-5 rotate-90 rtl:-rotate-90`)}<span class="h-0 flex-1 border-t-2 border-dotted border-volt/70"></span></span>` : ``, i = t.lines.map((t) => `<li class="inline-flex items-center gap-1.5">${n$9(t.icon, `size-4 text-volt`)}<span>${w(t.text)}</span></li>`).join(``), a = [
			3,
			1,
			2,
			1,
			3,
			2,
			1,
			2
		].map((e) => `<span class="h-full bg-forest" style="width:${e}px"></span>`).join(``), o = t.service === `flights` ? `plane` : t.service === `hotels` ? `hotel` : `sim`;
		return `<div class="ticket flex bg-forest text-paper" style="--stub:4.5rem"><span class="ticket-notch top"></span><span class="ticket-notch bottom"></span>
      <div class="min-w-0 flex-1 p-4"><p class="text-micro font-medium text-volt">${C(t.label)}</p>
      ${t.from || t.to ? `<div class="mt-2 flex items-center gap-3">${n(t.from)}${r}${n(t.to, !!t.from)}</div>` : ``}
      <ul class="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-small">${i}</ul></div>
      <div class="ticket-stub flex shrink-0 flex-col items-center justify-center gap-3 rounded-e-card border-s-2 border-dashed border-forest/30 bg-volt text-forest" style="width:var(--stub)" aria-hidden="true">${n$9(o, `size-7`)}<span class="flex h-10 items-end gap-[3px]">${a}</span></div></div>`;
	}
	function E(t, n) {
		return `<div class="rounded-card bg-mint p-4">${n ? `<p class="mb-1 font-bold">${C(n)}</p>` : ``}
      <div class="flex items-center justify-between gap-3"><bdi dir="ltr" class="text-h1 font-bold">${C(t)}</bdi>
      <button type="button" class="btn btn-forest btn-sm" data-copy-code="${C(t)}" aria-live="polite">${n$9(`copy`, `size-4`)}<span>${C(l$3.dataset.copy || ``)}</span></button></div></div>`;
	}
	function D(e, t = []) {
		return `<div class="rounded-card bg-mint p-4"><p class="font-bold">${w(e)}</p>${t.map((e) => `<p class="mt-1 text-small text-soft">${w(e)}</p>`).join(``)}</div>`;
	}
	async function O(e) {
		if (!b()) {
			h.classList.add(`hidden`), h.classList.remove(`flex`);
			return;
		}
		h.classList.remove(`hidden`), h.classList.add(`flex`), g.innerHTML = ``, g.classList.add(`skeleton`);
		let { renderSVG: n } = await o$5(async () => {
			let { renderSVG: e } = await Promise.resolve().then(() => (init_dist_BJrmHKyY(), dist_BJrmHKyY_exports));
			return { renderSVG: e };
		}, []);
		g.innerHTML = n(e, {
			border: 1,
			whiteColor: `#FFFFFF`,
			blackColor: `#003E2B`
		}), g.classList.remove(`skeleton`);
	}
	function k(e, t) {
		x = t ?? document.activeElement;
		let i = {
			page: e.target.page || r,
			placement: e.target.placement || `cta`,
			detail: e.target.detail,
			locale: n
		}, c = o$3(i);
		d.href = c, f.href = s$3(`appstore`, i), p.href = s$3(`playstore`, i), m.open = !1, S = e.summary?.kind === `trip`;
		let h = e.summary;
		u.innerHTML = h ? h.kind === `trip` ? T(h.trip) : h.kind === `offer` ? E(h.code, h.title) : D(h.title, h.lines) : ``, a.hidden = !h, l$3.classList.remove(`is-closing`, `is-torn`), _.style.transform = ``, l$3.open || l$3.showModal(), O(c);
	}
	function A() {
		if (!l$3.open || l$3.classList.contains(`is-closing`)) return;
		let e = () => {
			l$3.classList.remove(`is-closing`), l$3.close(), x?.focus?.({ preventScroll: !0 });
		};
		if (y()) return e();
		l$3.classList.add(`is-closing`), window.setTimeout(e, 240);
	}
	document.addEventListener(`click`, (e) => {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let t = e.target?.closest?.(`a[href]`);
		if (!t || t.dataset.handoffDirect === `true` || !(t.hasAttribute(`data-handoff`) || t.dataset.handoffPage) && !c$3(t.getAttribute(`href`) ?? ``)) return;
		e.preventDefault();
		let n = t.dataset;
		k({
			target: {
				page: n.handoffPage || r,
				placement: n.handoffPlacement || `content_link`,
				detail: n.handoffDetail || void 0
			},
			summary: n.handoffCode ? {
				kind: `offer`,
				code: n.handoffCode,
				title: n.handoffTitle
			} : n.handoffNote && n.handoffTitle ? {
				kind: `note`,
				title: n.handoffTitle,
				lines: [n.handoffNote]
			} : void 0
		}, t);
	}), window.addEventListener(`rahal:handoff`, (e) => k(e.detail, document.activeElement)), l$3.addEventListener(`cancel`, (e) => {
		e.preventDefault(), A();
	}), l$3.addEventListener(`click`, (e) => {
		e.target === l$3 && A(), e.target.closest(`[data-handoff-close]`) && A();
		let t = e.target.closest(`[data-copy-code]`);
		if (t) {
			let e = t.dataset.copyCode;
			navigator.clipboard?.writeText(e).catch(() => {}), t.querySelector(`span`).textContent = l$3.dataset.copied || `✓`, t.classList.add(`scale-105`), window.setTimeout(() => t.classList.remove(`scale-105`), 160), navigator.vibrate?.(12);
		}
	}), d.addEventListener(`click`, (e) => {
		!S || y() || e.metaKey || e.ctrlKey || (e.preventDefault(), l$3.classList.add(`is-torn`), window.setTimeout(() => window.location.href = d.href, 320));
	});
	let j = 0, M = 0, N = 0;
	v.addEventListener(`pointerdown`, (e) => {
		e.target.closest(`button`) || (j = e.clientY, M = 0, N = performance.now(), v.setPointerCapture(e.pointerId));
	}), v.addEventListener(`pointermove`, (e) => {
		v.hasPointerCapture(e.pointerId) && (M = Math.max(0, e.clientY - j), _.style.transform = `translateY(${M}px)`);
	});
	let P = (e) => {
		if (!v.hasPointerCapture(e.pointerId)) return;
		v.releasePointerCapture(e.pointerId);
		let t = M / Math.max(1, performance.now() - N);
		M > 100 || t > .5 ? A() : _.style.transform = ``;
	};
	v.addEventListener(`pointerup`, P), v.addEventListener(`pointercancel`, P), document.documentElement.dataset.handoffReady = `true`;
}
// out/_astro/reveal.DwJd7dSP.js
var e$4 = document.querySelectorAll(`[data-reveal]`);
if (`IntersectionObserver` in window && e$4.length) {
	let t = new IntersectionObserver((e) => {
		for (let n of e) n.isIntersecting && (n.target.classList.add(`is-in`), t.unobserve(n.target));
	}, { threshold: 0 });
	e$4.forEach((e) => t.observe(e));
} else e$4.forEach((e) => e.classList.add(`is-in`));
document.addEventListener(`touchstart`, () => {}, { passive: !0 });
// out/_astro/scroll.BwfEGXsh.js
var e$3 = document.documentElement;
var t$3 = 0;
var n$4 = () => {
	clearTimeout(t$3), e$3.classList.remove(`glide`);
};
var r$3 = () => {
	e$3.classList.add(`glide`), clearTimeout(t$3), t$3 = window.setTimeout(n$4, 1500);
};
addEventListener(`click`, (e) => {
	let t = e.target.closest?.(`a[href*="#"]`);
	!t || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || t.origin !== location.origin || t.pathname !== location.pathname || t.search !== location.search || t.hash.length < 2 || r$3();
}), addEventListener(`scrollend`, (e) => {
	e.target === document && n$4();
}), addEventListener(`click`, (e) => {
	let t = e.target.closest?.(`.tabbar a[href], #site-header a[href]`);
	!t || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || t.origin !== location.origin || t.pathname !== location.pathname || t.search || t.hash || t.matches(`[data-lang-link], .btn`) || (e.preventDefault(), r$3(), scrollTo({ top: 0 }));
});
var i$4 = matchMedia(`(prefers-reduced-motion: reduce)`);
var a$3 = 0;
var o$2 = () => cancelAnimationFrame(a$3);
for (let e of [
	`wheel`,
	`touchstart`,
	`pointerdown`,
	`keydown`
]) addEventListener(e, o$2, {
	passive: !0,
	capture: !0
});
var s$2 = (e) => {
	o$2();
	let t = scrollY, n = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, t + e));
	if (i$4.matches) return scrollTo({
		top: n,
		behavior: `instant`
	});
	let r = Math.min(950, 600 + Math.abs(n - t) * .7), s = 0, c = (e) => {
		s ||= e;
		let i = Math.min(1, (e - s) / r), o = i < .5 ? 4 * i ** 3 : 1 - (2 - 2 * i) ** 3 / 2;
		scrollTo({
			top: t + (n - t) * o,
			behavior: `instant`
		}), i < 1 && (a$3 = requestAnimationFrame(c));
	};
	a$3 = requestAnimationFrame(c);
};
var c$2 = (e, t, n) => {
	for (let r = document.elementFromPoint(e, t); r && r !== document.body; r = r.parentElement) {
		if (!/fixed|sticky/.test(getComputedStyle(r).position) || r.contains(n)) continue;
		let e = r.getBoundingClientRect();
		if (e.height < innerHeight / 2) return e;
	}
};
var l$2 = (e) => {
	let t = e.getBoundingClientRect();
	if (t.height < 60) return;
	let n = t.left + t.width / 2, r = 0;
	for (let t = 0, i; t < 3 && (i = c$2(n, r + 2, e)); t++) r = Math.max(r, i.bottom);
	let i = innerHeight;
	for (let t of [2, 40]) i = Math.min(i, c$2(n, innerHeight - t, e)?.top ?? innerHeight);
	let a = t.top - (r + 20), o = t.bottom - (i - 16);
	a < -8 ? s$2(a) : o > 8 && s$2(Math.min(a, o));
};
addEventListener(`click`, (e) => {
	let t = e.target, n = t.closest?.(`label`), r = n?.control;
	if (n && r && !r.disabled && !e.defaultPrevented && /^(radio|checkbox)$/.test(r.type) && !t.closest(`a, button, input, select, textarea`)) {
		e.preventDefault(), r.focus({ preventScroll: !0 }), r.click();
		for (let e = n.parentElement; e && e !== document.body; e = e.parentElement) {
			let t = getComputedStyle(e);
			if (t.position === `fixed` || /auto|scroll/.test(t.overflowY) && e.scrollHeight > e.clientHeight) return;
		}
		requestAnimationFrame(() => n.isConnected && l$2(n));
	}
});
for (let e of document.querySelectorAll(`main img[loading="lazy"]`)) {
	let t = e.closest(`picture`)?.parentElement ?? e.parentElement;
	if (e.complete || !t || e.width < 120 || !/hidden|clip/.test(getComputedStyle(t).overflow)) continue;
	t.classList.add(`photo-box`), e.classList.add(`photo-wait`);
	let n = () => {
		e.classList.remove(`photo-wait`), e.classList.add(`photo-in`);
	};
	e.addEventListener(`load`, n, { once: !0 }), e.addEventListener(`error`, n, { once: !0 });
}
var u$2 = document.querySelector(`[data-post-text], [data-read]`);
var d$1 = document.getElementById(`site-header`);
if (u$2 && d$1 && u$2.offsetHeight > innerHeight * 1.5) {
	let e = document.createElement(`i`);
	e.className = `read-line`, e.setAttribute(`aria-hidden`, `true`), d$1.append(e);
	let t = 0, n = () => {
		t = 0;
		let n = u$2.getBoundingClientRect(), r = d$1.offsetHeight;
		e.style.scale = `${Math.min(1, Math.max(0, (r - n.top) / (n.height - (innerHeight - r) * .6)))} 1`;
	}, r = () => t ||= requestAnimationFrame(n);
	addEventListener(`scroll`, r, { passive: !0 }), addEventListener(`resize`, r, { passive: !0 }), n();
}
// out/_astro/Base.astro_astro_type_script_index_0_lang.C71klpR3.js
var e$2 = `input, textarea, select, [contenteditable], [data-no-drag], .stage-btn`;
var t$2 = (e) => {
	let t = getComputedStyle(e);
	return (t.overflowX === `auto` || t.overflowX === `scroll`) && e.scrollWidth > e.clientWidth + 2 && !e.querySelector(`table`);
};
var n$3 = (e) => {
	for (let n = e; n && n !== document.body; n = n.parentElement) {
		if (n.hasAttribute(`data-no-drag`) || n.hasAttribute(`data-promo-stage`)) return null;
		if (t$2(n)) return n;
	}
	return null;
};
var r$2 = () => {
	let e = [...document.querySelectorAll(`.row-track, [data-days], .days, .chips, [data-drag]`)], n = e.map((e) => t$2(e) && !e.hasAttribute(`data-promo-stage`));
	e.forEach((e, t) => e.classList.toggle(`can-drag`, n[t]));
};
var i$3 = 0;
var a$2 = () => {
	i$3 ||= requestAnimationFrame(() => {
		i$3 = 0, r$2();
	});
};
matchMedia(`(hover: hover)`).matches && (a$2(), addEventListener(`resize`, a$2, { passive: !0 }), addEventListener(`load`, a$2));
var o$1 = null;
var s$1 = !1;
var c$1 = matchMedia(`(prefers-reduced-motion: reduce)`);
document.addEventListener(`pointerdown`, (t) => {
	if (t.pointerType !== `mouse` || t.button !== 0) return;
	let r = t.target;
	if (r.closest(e$2)) return;
	let i = n$3(r);
	i && (o$1 = {
		el: i,
		id: t.pointerId,
		x: t.clientX,
		left: i.scrollLeft,
		live: !1,
		lastX: t.clientX,
		lastT: t.timeStamp,
		v: 0
	});
}), document.addEventListener(`pointermove`, (e) => {
	if (!o$1 || e.pointerId !== o$1.id) return;
	let t = e.clientX - o$1.x;
	if (!o$1.live) {
		if (Math.abs(t) < 6) return;
		o$1.live = !0, o$1.el.classList.add(`is-grabbing`), o$1.el.setPointerCapture(e.pointerId), getSelection()?.removeAllRanges();
	}
	let n = Math.max(1, e.timeStamp - o$1.lastT);
	o$1.v = .6 * o$1.v + .4 * ((e.clientX - o$1.lastX) / n), o$1.lastX = e.clientX, o$1.lastT = e.timeStamp, o$1.el.scrollLeft = o$1.left - t;
});
var l$1 = (e, t, n) => {
	let r = e.getBoundingClientRect(), i = t.getBoundingClientRect(), a = parseFloat(getComputedStyle(e).scrollPaddingInlineStart) || 0;
	return n ? i.right - (r.right - a) : i.left - (r.left + a);
};
var u$1 = (e) => {
	if (!o$1 || e.pointerId !== o$1.id) return;
	let t = o$1;
	if (o$1 = null, !t.live) return;
	s$1 = !0, setTimeout(() => s$1 = !1, 0), t.el.hasPointerCapture(e.pointerId) && t.el.releasePointerCapture(e.pointerId);
	let n = t.el, r = getComputedStyle(n).direction === `rtl`, i = n.scrollWidth - n.clientWidth, a = c$1.matches ? 0 : -t.v * 260, u = (e) => r ? Math.max(-i, Math.min(0, e)) : Math.max(0, Math.min(i, e)), d = u(n.scrollLeft + a);
	if (getComputedStyle(n).scrollSnapType !== `none`) {
		let e = d - n.scrollLeft, t = d, i = 1 / 0;
		for (let a of n.children) {
			if (getComputedStyle(a).position === `absolute`) continue;
			let o = u(n.scrollLeft + l$1(n, a, r)), s = Math.abs(o - (n.scrollLeft + e));
			s < i && (i = s, t = o);
		}
		d = t;
	}
	n.scrollTo({
		left: d,
		behavior: c$1.matches ? `auto` : `smooth`
	});
	let f = !1, p = () => {
		f || (f = !0, n.classList.remove(`is-grabbing`));
	};
	n.addEventListener(`scrollend`, p, { once: !0 }), setTimeout(p, 700);
};
document.addEventListener(`pointerup`, u$1), document.addEventListener(`pointercancel`, u$1), document.addEventListener(`click`, (e) => {
	s$1 && (e.preventDefault(), e.stopPropagation());
}, !0), document.addEventListener(`dragstart`, (e) => {
	n$3(e.target) && e.preventDefault();
});
// out/_astro/checkout-draft.Cj61obMP.js
var e$1 = `rahal-demo-draft`;
// out/_astro/bookings.astro_astro_type_script_index_0_lang.BH6ICMsq.js
var t$1 = [
	`flight`,
	`hotel`,
	`visa`,
	`esim`
];
var n$2 = [
	`current`,
	`past`,
	`requests`,
	`drafts`
];
function r$1(e) {
	let r = new URLSearchParams(e), i = r.get(`tab`);
	return i === `esims` ? {
		kind: `esim`,
		list: `current`
	} : {
		kind: t$1.find((e) => e === r.get(`kind`)) ?? ``,
		list: n$2.find((e) => e === i) ?? `current`
	};
}
function i$2(e, { kind: t, list: n }) {
	let r = new URLSearchParams(e);
	t ? r.set(`kind`, t) : r.delete(`kind`), n === `current` ? r.delete(`tab`) : r.set(`tab`, n);
	let i = r.toString();
	return i ? `?${i}` : ``;
}
var a$1 = document.querySelector(`[data-bookings]`);
if (a$1) {
	a$1.addEventListener(`click`, (t) => {
		let n = t.target?.closest(`a[data-draft]`);
		if (n) try {
			sessionStorage.setItem(e$1, n.dataset.draft);
		} catch {}
	});
	let t = r$1(location.search), o = [...a$1.querySelectorAll(`[data-kind-tab]`)], s = a$1.querySelector(`[data-list]`), c = a$1.querySelector(`[data-esim-box]`), l = matchMedia(`(prefers-reduced-motion: reduce)`), u = new Intl.NumberFormat(a$1.dataset.numLocale), d = (e) => document.getElementById(`panel-${e}`), f = () => {
		let { kind: e } = t;
		o.forEach((t) => t.setAttribute(`aria-pressed`, String(t.dataset.kindTab === e))), s.value = t.list;
		let r = e === `esim` && (t.list === `current` || t.list === `past`), i = [...c.querySelectorAll(`[data-me-when]`)];
		i.forEach((e) => e.hidden = e.dataset.meWhen !== t.list), c.querySelectorAll(`[data-me-current]`).forEach((e) => e.hidden = t.list !== `current`);
		let a = r && i.some((e) => !e.hidden);
		c.hidden = !a, a && c.parentElement !== d(t.list) && d(t.list).append(c);
		for (let r of n$2) {
			let n = r === t.list, i = d(r);
			i.hidden = !n;
			let o = 0;
			for (let t of i.querySelectorAll(`li[data-kind]`)) {
				let n = t.dataset.kind ?? ``;
				t.hidden = !n || !!e && n !== e || e === `esim` && t.dataset.inEsims !== void 0, t.hidden || o++;
			}
			if (r === `drafts`) {
				let e = s.querySelector(`option[value="drafts"]`);
				e.textContent = `${e.dataset.short}${o ? ` (${u.format(o)})` : ``}`;
			}
			r === `requests` && (i.querySelector(`[data-requests]`).hidden = !o, i.querySelector(`[data-req-empty]`).hidden = o > 0, i.querySelectorAll(`[data-req-cta]`).forEach((t) => t.hidden = t.dataset.reqCta !== (e || `flight`)));
			let c = !o && !(n && a);
			i.querySelectorAll(`[data-empty]`).forEach((t) => t.hidden = !c || t.dataset.empty !== e);
		}
	}, p = () => {
		f(), history.replaceState(history.state, ``, `${location.pathname}${i$2(location.search, t)}`), l.matches || [...d(t.list).querySelectorAll(`li[data-kind], [data-empty], [data-esim-box]`)].filter((e) => !e.hidden).slice(0, 5).forEach((e, t) => e.animate([{
			opacity: 0,
			transform: `translateY(12px)`
		}, {
			opacity: 1,
			transform: `none`
		}], {
			duration: 320,
			delay: t * 40,
			easing: `cubic-bezier(0.22,1,0.36,1)`,
			fill: `backwards`
		}));
	};
	o.forEach((e) => e.addEventListener(`click`, () => {
		t.kind = e.dataset.kindTab, e.scrollIntoView({
			block: `nearest`,
			inline: `nearest`
		}), p();
	})), s.addEventListener(`change`, () => {
		t.list = s.value, p();
	}), a$1.addEventListener(`bookings:request-sent`, f), a$1.addEventListener(`bookings:requests`, () => {
		t.list = `requests`, p(), s.focus();
	});
	let m = new URLSearchParams(location.search), h = m.get(`just`) ?? ``, g = a$1.querySelector(`[data-just]`), _ = JSON.parse(a$1.dataset.kinds ?? `{}`);
	if (g && Object.hasOwn(_, h)) {
		let e = (e) => (m.get(e) ?? ``).slice(0, 90), t = (e, t) => {
			let n = g.querySelector(e);
			n && (n.textContent = t);
		}, n = /^RH-[A-Z0-9]{6}$/.test(e(`ref`)) ? e(`ref`) : `RH-000000`, r = Number(e(`p`));
		g.querySelectorAll(`[data-just-ico]`).forEach((e) => e.hidden = e.dataset.justIco !== h), g.querySelectorAll(`[data-just-status]`).forEach((e) => e.hidden = e.dataset.justStatus !== (h === `flight` ? `issued` : `confirmed`)), t(`[data-just-kind]`, _[h] ?? ``);
		let i = h === `esim` || h === `visa`, o = h === `esim` ? `data` : h === `visa` ? `visa` : `dates`;
		t(`[data-just-title]`, i && e(`r`) || e(`n`)), t(`[data-just-route]`, i ? `` : e(`r`)), g.querySelectorAll(`[data-just-meta]`).forEach((e) => e.hidden = e.dataset.justMeta !== o), t(`[data-just-dates]`, e(`d`).replace(/[\d.]+ GB/, `⁨$&⁩`)), t(`[data-just-ref]`, n), t(`[data-just-price]`, Number.isFinite(r) && r > 0 ? `${new Intl.NumberFormat(a$1.dataset.numLocale).format(r)} ${a$1.dataset.currency ?? ``}` : ``);
		let s = g.querySelector(`[data-just-copy]`);
		s && (s.dataset.copyRef = n, s.setAttribute(`aria-label`, `${s.getAttribute(`aria-label`) ?? ``} ${n}`)), g.querySelector(`[data-just-route]`).parentElement.hidden = i || !e(`r`), g.dataset.kind = h, a$1.querySelector(`[data-just-note]`).hidden = !1;
	}
	f();
	let v = location.hash.startsWith(`#esim-`) && t.kind === `esim` ? document.getElementById(location.hash.slice(1)) : null;
	v && (v.closest(`[data-me-when]`)?.dataset.meWhen === `past` && (t.list = `past`, f()), requestAnimationFrame(() => {
		v.scrollIntoView({ block: `start` }), v.focus({ preventScroll: !0 });
	}));
	let y = a$1.querySelector(`[data-live]`), b = a$1.dataset.copiedLive ?? ``;
	a$1.addEventListener(`click`, (e) => {
		let t = e.target?.closest(`[data-copy-ref]`);
		if (!t) return;
		let n = t.dataset.copyRef ?? ``, r = t.querySelector(`[data-copy-text]`), i = () => {
			let e = t.dataset.copyIdle ?? r.textContent ?? ``;
			t.dataset.copyIdle = e, r.textContent = t.dataset.copiedText ?? e, t.classList.add(`is-copied`), y.textContent = ``, window.setTimeout(() => y.textContent = `${b} ${n}`, 50), window.clearTimeout(Number(t.dataset.timer)), t.dataset.timer = String(window.setTimeout(() => {
				t.classList.remove(`is-copied`), r.textContent = e;
			}, 2e3));
		}, a = () => {
			let e = t.closest(`.ref`)?.querySelector(`[data-ref]`);
			if (!e) return;
			let n = document.createRange();
			n.selectNodeContents(e);
			let r = window.getSelection();
			r?.removeAllRanges(), r?.addRange(n);
		};
		navigator.clipboard?.writeText ? navigator.clipboard.writeText(n).then(i, a) : a();
	});
}
// out/_astro/date-locale.Ckt5HgcX.js
function e(e) {
	let t = e.split(`-u-`)[0], n = t.split(`-`)[0];
	return `${new Intl.DateTimeFormat(t).resolvedOptions().locale.split(`-`)[0] === n ? t : n === `ckb` ? `ar-IQ` : t}-u-nu-latn-ca-gregory`;
}
var t = [
	`کانوونی دووەم`,
	`شوبات`,
	`ئازار`,
	`نیسان`,
	`ئایار`,
	`حوزەیران`,
	`تەمووز`,
	`ئاب`,
	`ئەیلوول`,
	`تشرینی یەکەم`,
	`تشرینی دووەم`,
	`کانوونی یەکەم`
];
function n$1(n) {
	if (n.startsWith(`ckb`)) return (e) => `${e.getDate()}ی ${t[e.getMonth()]}ی ${e.getFullYear()}`;
	let r = new Intl.DateTimeFormat(e(n), {
		day: `numeric`,
		month: `long`,
		year: `numeric`
	});
	return (e) => r.format(e);
}
// out/_astro/detail-sample.DkPSiTMe.js
var n = {
	checkIn: `14:00`,
	checkOut: `12:00`,
	freeCancelDays: 2
};
var r = [
	{
		id: `light`,
		add: 0,
		popular: !1,
		cabin: 7,
		bags: [1, 23],
		seat: `paid`,
		change: `no`,
		refund: `no`
	},
	{
		id: `standard`,
		add: .18,
		popular: !0,
		cabin: 7,
		bags: [1, 30],
		seat: `standard`,
		change: `fee`,
		refund: `fee`
	},
	{
		id: `flex`,
		add: .42,
		popular: !1,
		cabin: 10,
		bags: [2, 23],
		seat: `any`,
		change: `free`,
		refund: `full`
	}
];
var i$1 = .22;
// out/_astro/bookings.astro_astro_type_script_index_1_lang.CtfSqSPB.js
var i = (e) => `${e.getFullYear()}${String(e.getMonth() + 1).padStart(2, `0`)}${String(e.getDate()).padStart(2, `0`)}`;
var a = (e) => e.replace(/[\u2066-\u2069]/g, ``).replace(/\\/g, `\\\\`).replace(/[;,]/g, (e) => `\\${e}`).replace(/\n/g, `\\n`);
function o(e) {
	let t = new TextEncoder(), n = [], r = ``;
	for (let i of e) t.encode(r + i).length > (n.length ? 74 : 75) && (n.push(r), r = ``), r += i;
	return n.push(r), n.join(`\r
 `);
}
function s(e) {
	let t = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, ``).replace(/\.\d{3}/, ``), n = [
		`BEGIN:VCALENDAR`,
		`VERSION:2.0`,
		`PRODID:-//Rahal//Booking//EN`,
		`CALSCALE:GREGORIAN`,
		`METHOD:PUBLISH`
	];
	for (let r of e) n.push(`BEGIN:VEVENT`, `UID:${r.uid}@rahal.net`, `DTSTAMP:${t}`, `DTSTART;VALUE=DATE:${i(r.from)}`, `DTEND;VALUE=DATE:${i(r.to)}`, `SUMMARY:${a(r.title)}`, `DESCRIPTION:${a(r.info)}`, `TRANSP:TRANSPARENT`, `END:VEVENT`);
	return n.push(`END:VCALENDAR`), n.map(o).join(`\r
`) + `\r
`;
}
function c(e, t) {
	let n = Object.assign(document.createElement(`a`), {
		href: URL.createObjectURL(new Blob([t], { type: `text/calendar;charset=utf-8` })),
		download: e
	});
	document.body.append(n), n.click(), n.remove(), window.setTimeout(() => URL.revokeObjectURL(n.href), 4e3);
}
function l(e) {
	let t = null;
	window.addEventListener(`beforeprint`, () => {
		let n = e();
		if (!n || t) return;
		let r = n.cloneNode(!0);
		r.hidden = !1, r.querySelectorAll(`[id]`).forEach((e) => e.removeAttribute(`id`)), r.querySelectorAll(`button, [data-no-print]`).forEach((e) => e.remove()), r.removeAttribute(`aria-labelledby`), t = Object.assign(document.createElement(`div`), { id: `rahal-print` }), t.dir = document.documentElement.dir, t.append(r), document.body.append(t), document.documentElement.classList.add(`is-printing`);
	}), window.addEventListener(`afterprint`, () => {
		t?.remove(), t = null, document.documentElement.classList.remove(`is-printing`);
	});
}
var u = {
	light: {
		change: 0,
		cancel: 0
	},
	standard: {
		change: 5e4,
		cancel: 75e3
	},
	flex: {
		change: 0,
		cancel: 0
	}
};
var d = .1;
var f = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`;
var p = (e) => Math.round(e / 1e3) * 1e3;
function m(e) {
	let i = {
		changeFee: 0,
		cancelFee: 0,
		deadline: null
	};
	if (!e.paid) return {
		...i,
		change: `none`,
		cancel: `unpaid`,
		refund: 0,
		refundEarly: 0
	};
	if (e.kind === `esim`) return {
		...i,
		change: `none`,
		cancel: `unused`,
		refund: e.price,
		refundEarly: e.price
	};
	if (e.kind === `visa`) return {
		...i,
		change: `none`,
		cancel: `ask`,
		refund: 0,
		refundEarly: 0
	};
	if (e.kind === `hotel`) {
		if (e.refundable === !1) return {
			...i,
			change: `none`,
			cancel: `noRefund`,
			refund: 0,
			refundEarly: 0
		};
		let n$12 = p(e.price / Math.max(1, e.nights ?? 1)), r = null;
		if (e.start) {
			let [n$11, i, a] = e.start.split(`-`).map(Number);
			r = f(new Date(n$11, i - 1, a - n.freeCancelDays));
		}
		return {
			change: `hotel`,
			changeFee: 0,
			cancel: `hotel`,
			cancelFee: n$12,
			refund: e.price - n$12,
			refundEarly: e.price,
			deadline: r
		};
	}
	let a = r.find((t) => t.id === (e.fare ?? `standard`)) ?? r[1], o = Math.max(1, e.pax ?? 1), s = u[a.id], c = a.refund === `full` ? e.price : a.refund === `fee` ? Math.max(0, e.price - s.cancel * o) : p(e.price * i$1);
	return {
		...i,
		change: a.change,
		changeFee: s.change * o,
		cancel: a.refund,
		cancelFee: s.cancel * o,
		refund: c,
		refundEarly: c
	};
}
function h(e) {
	if (e.kind === `esim`) return [[`plan`, e.price]];
	let t = e.kind === `hotel` ? d : i$1, r = p(e.price * t);
	return e.kind === `hotel` ? [[`room`, e.price - r], [`hotelTax`, r]] : [[`fare`, e.price - r], [`taxes`, r]];
}
var g = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => t[n] ?? ``);
var _ = (e, t) => {
	let [n, r, i] = e.split(`-`).map(Number), a = new Date(n, r - 1, i + t);
	return `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, `0`)}-${String(a.getDate()).padStart(2, `0`)}`;
};
function v(e, n$13, r) {
	let i = e.tab === `current` && e.status !== `cancelled`, a = e.status !== `pending` && e.status !== `draft`, o = m({
		...e,
		paid: a
	}), s = o.deadline ? r.date(o.deadline) : ``, c = {
		fee: r.money(o.cancelFee),
		refund: r.money(o.refund),
		date: s
	}, l = [];
	o.cancel === `noRefund` ? i && l.push(n$13.noRefund) : i && o.cancel !== `ask` && (e.kind !== `hotel` || !a || o.deadline) && (a && l.push(g(n$13.change[o.change], {
		fee: r.money(o.changeFee),
		date: s
	})), l.push(g(n$13.cancel[o.cancel], c))), l.length && e.kind === `hotel` && l.push(g(n$13.times, {
		in: n.checkIn,
		out: n.checkOut
	}));
	let u = e.status === `cancelled` ? n$13.cancelledNote : e.tab === `past` ? n$13.pastNote : e.status === `pending` ? n$13.pendingNote : ``, d = e.kind === `visa` ? [[e.sub, r.money(e.price)]] : h({
		...e,
		kind: e.kind,
		paid: a
	}).map(([t, i]) => [g(n$13.rc.rows[t], { n: r.num(e.nights ?? 1) }), r.money(i)]), f = a && e.status !== `cancelled` ? {
		rows: d,
		total: r.money(e.price),
		issued: e.booked ? r.date(e.booked) : ``,
		method: e.method ?? ``,
		extra: e.aqsati ?? ``
	} : null, p = [];
	return i && a && e.start && (e.kind === `flight` && (p.push({
		title: `${n$13.cal.out} · ${e.title}`,
		from: e.start,
		to: _(e.start, 1)
	}), e.end && p.push({
		title: `${n$13.cal.back} · ${e.title}`,
		from: e.end,
		to: _(e.end, 1)
	})), e.kind === `hotel` && p.push({
		title: `${n$13.cal.stay} · ${e.title}`,
		from: e.start,
		to: e.end ?? _(e.start, 1)
	})), {
		ref: e.ref,
		kind: e.kind,
		title: e.title,
		sub: e.sub,
		note: u,
		rules: l,
		canChange: i && a && [
			`fee`,
			`free`,
			`hotel`
		].includes(o.change),
		canCancel: i,
		twoDates: e.kind === `hotel` || !!e.end,
		start: e.start ?? null,
		end: e.end ?? null,
		changeFee: o.changeFee ? r.money(o.changeFee) : ``,
		refund: i && a && o.cancel !== `ask` ? {
			early: r.money(o.refundEarly),
			late: r.money(o.refund),
			deadline: o.deadline
		} : null,
		receipt: f,
		cal: p
	};
}
var y = document.querySelector(`[data-bookings]`);
var b = document.querySelector(`[data-manage-dialog]`);
if (y && b) {
	let t = b, n = JSON.parse(y.dataset.manageJs ?? `{}`), r = (e) => t.querySelector(e), i = (e) => [...t.querySelectorAll(e)], a = y.querySelector(`[data-live]`), o = (e) => {
		a.textContent = ``, window.setTimeout(() => a.textContent = e, 50);
	}, u = i(`[data-m-view]`), d = null, f = null, p = (e, n = !0) => {
		u.forEach((t) => t.hidden = t.dataset.mView !== e);
		let r = u.find((t) => t.dataset.mView === e), i = t.querySelector(`.m-body`);
		i && (i.scrollTop = 0), n && r?.querySelector(`h2`)?.focus();
	}, m = (e, t) => e.replaceChildren(...t.map((e) => Object.assign(document.createElement(`li`), { textContent: e }))), h = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`, g = (e) => {
		let [t, n, r] = e.split(`-`).map(Number);
		return new Date(t, n - 1, r);
	}, _ = (e, n) => {
		d = e, f = n, r(`[data-m-sub]`).textContent = e.sub, r(`[data-m-ref]`).textContent = e.ref, r(`[data-m-title]`).textContent = e.title, r(`[data-m-note]`).hidden = !e.note, r(`[data-m-note-text]`).textContent = e.note, r(`[data-m-rules-box]`).hidden = !e.rules.length, m(r(`[data-m-rules]`), e.rules), r(`[data-m-go="receipt"]`).hidden = !e.receipt, r(`[data-m-cal]`).hidden = !e.cal.length, r(`[data-m-go="change"]`).hidden = !e.canChange, r(`[data-m-go="cancel"]`).hidden = !e.canCancel, e.receipt && (r(`[data-rc-trip]`).textContent = `${e.title} · ${e.sub}`, r(`[data-rc-ref]`).textContent = e.ref, r(`[data-rc-issued]`).textContent = e.receipt.issued, r(`[data-rc-issued]`).parentElement.hidden = !e.receipt.issued, r(`[data-rc-method]`).textContent = e.receipt.method, r(`[data-rc-method]`).parentElement.hidden = !e.receipt.method, r(`[data-rc-rows]`).replaceChildren(...e.receipt.rows.map(([e, t]) => {
			let n = document.createElement(`li`);
			return n.append(Object.assign(document.createElement(`span`), { textContent: e }), Object.assign(document.createElement(`span`), {
				textContent: t,
				className: `tabular-nums`
			})), n;
		})), r(`[data-rc-total]`).textContent = e.receipt.total, r(`[data-rc-extra]`).textContent = e.receipt.extra, r(`[data-rc-extra]`).hidden = !e.receipt.extra);
		let a = r(`[data-m-form="change"]`);
		a.reset();
		let o = /* @__PURE__ */ new Date();
		o.setDate(o.getDate() + 1);
		let s = a.elements.namedItem(`d1`), c = a.elements.namedItem(`d2`);
		s.min = c.min = h(o), s.value = e.start && g(e.start) >= o ? e.start : ``, c.value = e.end && g(e.end) >= o ? e.end : ``, c.required = e.twoDates, r(`[data-d2]`).hidden = !e.twoDates, i(`[data-lbl-flight]`).forEach((t) => t.hidden = e.kind === `hotel`), i(`[data-lbl-hotel]`).forEach((t) => t.hidden = e.kind !== `hotel`);
		let l = r(`[data-m-fee]`);
		if (l.textContent = e.changeFee || (l.dataset.free ?? ``), i(`input`).forEach((e) => e.removeAttribute(`aria-invalid`)), i(`[data-m-err]`).forEach((e) => e.textContent = ``), r(`[data-m-form="cancel"]`).reset(), r(`.m-refund`).hidden = !e.refund, e.refund) {
			let t = !e.refund.deadline || /* @__PURE__ */ new Date() < g(e.refund.deadline);
			r(`[data-m-refund]`).textContent = t ? e.refund.early : e.refund.late;
		}
		p(`main`, !1), t.showModal(), r(`[data-m-title]`).focus();
	};
	y.addEventListener(`click`, (e) => {
		let t = e.target?.closest(`[data-manage-open]`);
		if (!t) return;
		let n = t.dataset.manage ? JSON.parse(t.dataset.manage) : x();
		n && _(n, t);
	});
	let x = () => {
		let t = new URLSearchParams(location.search), r = t.get(`just`);
		if (![
			`flight`,
			`hotel`,
			`esim`,
			`visa`
		].includes(r)) return null;
		let i = y.querySelector(`[data-just]`), a = (e) => i.querySelector(e)?.textContent?.trim() ?? ``, o = (e) => e && /^\d{4}-\d{2}-\d{2}$/.test(e) ? e : void 0, s = o(t.get(`s`)), c = o(t.get(`e`)), l = r === `hotel` && s && c ? Math.max(1, Math.round((g(c).getTime() - g(s).getTime()) / 864e5)) : 1, u = Math.max(0, Number(t.get(`p`)) || 0), d = [
			`light`,
			`standard`,
			`flex`
		].find((e) => e === t.get(`f`)) ?? `standard`, f = Math.min(9, Math.max(1, Math.floor(Number(t.get(`x`))) || 1)), p = new Intl.NumberFormat(n.numLocale), m = n$1(n.numLocale);
		return v({
			kind: r,
			price: u,
			fare: d,
			pax: f,
			refundable: t.get(`rf`) !== `0`,
			nights: l,
			start: s,
			end: c ?? null,
			ref: a(`[data-just-ref]`),
			title: a(`[data-just-title]`),
			sub: a(`[data-just-kind]`),
			tab: `current`,
			status: r === `flight` ? `issued` : `confirmed`,
			booked: h(/* @__PURE__ */ new Date())
		}, n.m, {
			money: (e) => `${p.format(e)} ${n.currency}`,
			num: (e) => p.format(e),
			date: (e) => m(g(e))
		});
	};
	t.addEventListener(`click`, (e) => {
		let r = e.target;
		if (r === t) return t.close();
		let i = r.closest(`[data-m-go]`);
		if (i && p(i.dataset.mGo), r.closest(`[data-m-close]`) && t.close(), r.closest(`[data-m-print]`) && window.print(), r.closest(`[data-m-cal]`) && d) {
			let e = d;
			c(`rahal-${e.ref}.ics`, s(e.cal.map((t, r) => ({
				uid: `${e.ref}-${r + 1}`,
				title: t.title,
				from: g(t.from),
				to: g(t.to),
				info: `${n.refLabel} ${e.ref}`
			})))), o(n.m.calendarDone);
		}
		r.closest(`[data-m-see]`) && (t.close(), y.dispatchEvent(new Event(`bookings:requests`)));
	}), t.addEventListener(`close`, () => {
		f?.isConnected && f.focus();
	}), l(() => t.open && !r(`[data-m-view="receipt"]`).hidden ? r(`[data-m-receipt]`) : null);
	let S = (e) => {
		let t = y.querySelector(`[data-requests]`), n = document.querySelector(`[data-req-tpl]`).content.cloneNode(!0), i = n.querySelector(`[data-req-kind]`);
		i.textContent = i.dataset[e] ?? ``, n.querySelector(`[data-req-title]`).textContent = d?.title ?? ``, n.querySelector(`[data-req-ref]`).textContent = d?.ref ?? ``, n.querySelector(`li`).dataset.kind = d?.kind ?? ``, t.prepend(n), y.dispatchEvent(new Event(`bookings:request-sent`));
		let a = r(`[data-m-sent-title]`);
		a.textContent = a.dataset[e] ?? ``, p(`sent`);
	};
	i(`[data-m-form]`).forEach((e) => e.addEventListener(`submit`, (t) => {
		t.preventDefault();
		let n = e.querySelector(`[data-m-err]`), r = (e, t) => {
			n.textContent = e, t && (t.setAttribute(`aria-invalid`, `true`), t.focus());
		};
		if (n.textContent = ``, e.querySelectorAll(`[aria-invalid]`).forEach((e) => e.removeAttribute(`aria-invalid`)), e.dataset.mForm === `change`) {
			let t = e.elements.namedItem(`d1`), i = e.elements.namedItem(`d2`);
			return !t.value || t.value < t.min ? r(n.dataset.eDate ?? ``, t) : i.required && (!i.value || i.value < i.min) ? r(n.dataset.eDate ?? ``, i) : i.required && i.value <= t.value ? r(n.dataset.eOrder ?? ``, i) : S(`change`);
		}
		if (!e.querySelector(`input[name="why"]:checked`)) return r(n.dataset.eWhy ?? ``, e.querySelector(`input[name="why"]`));
		S(`cancel`);
	}));
}
