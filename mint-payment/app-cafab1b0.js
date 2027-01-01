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
var e$17 = `0 0 53.2489 23.2594`;
var t$18 = `M23.2472 0V7.34095C23.6665 16.1777 33.8825 11.9712 38.7289 9.85277C40.6312 9.02275 42.4729 8.07594 44.3492 7.18967C44.3794 7.03832 44.3276 7.09884 44.2671 7.06858C43.8304 6.84377 43.3419 6.67949 42.8965 6.43738C42.0838 5.99208 41.3661 5.39115 40.4755 5.08419C37.3455 4.00769 35.3654 5.87536 34.1203 8.54282L30.973 9.19562C31.3837 5.88832 33.9474 2.42969 37.2201 1.5045C39.0661 0.981387 41.1413 1.48289 42.8101 2.3389C46.3768 4.16333 47.4187 5.26577 51.8112 5.07555C52.0922 5.06257 52.4857 4.95449 52.7537 4.95449C52.8315 4.95449 52.9266 4.96746 52.9525 5.05393C53.0174 5.27874 51.1108 8.75469 50.9465 9.28644L50.8558 9.37292C49.8398 9.37292 48.8195 9.41612 47.8165 9.57609C44.5999 10.0862 41.7725 11.889 38.85 13.2249C36.0312 14.5133 32.7412 15.9572 29.6846 16.4977C24.9117 17.3364 20.3895 14.9283 20.1258 9.76629V0H23.2472Z`;
var n$21 = `M18.1198 1.49012e-08C18.1588 2.07086 18.0679 4.15036 18.1198 6.22122C18.163 8.02832 18.3706 9.68852 18.1717 11.5172C17.5189 17.6087 13.3123 22.0229 6.95276 21.6338C4.57496 21.4868 2.86725 20.5961 1.48812 18.6723C-2.44607 13.1817 1.94639 5.45599 8.51782 5.54246L8.02064 9.08327C6.31292 9.44642 4.56631 10.0473 3.76217 11.7204C2.08906 15.2007 5.43962 18.0627 8.77717 17.6174C10.2341 17.4229 12.3526 16.636 13.3513 15.5293C15.0589 13.64 14.7217 12.0879 14.7044 9.75767C14.6828 6.50655 14.726 3.25112 14.7044 1.49012e-08H18.1241H18.1198Z`;
var r$18 = `M19.1011 21.1236C18.8764 20.9377 18.0333 20.2979 18.0722 20.0255L20.2728 16.3291C21.051 17.3148 22.1102 18.2876 23.3121 18.7112C27.9726 20.367 35.4778 17.4488 39.853 15.5725C43.1689 14.1458 48.7373 11.0028 52.3213 11.6297C52.477 11.6556 53.2076 11.8286 53.2465 11.9453C53.32 12.1614 51.6556 15.4082 51.4826 15.8924C50.4796 15.8492 49.4593 15.78 48.478 16.0049C44.0812 17.0208 39.84 19.5629 35.5859 21.089C30.6011 22.8746 23.6233 24.8978 19.1055 21.128L19.1011 21.1236Z`;
var i$17 = {
	loop: `M53.6 7.1C48.6 7.3 46 5.9 43.4 4.5C41.6 3.5 40.2 3 38.6 3C35.2 3 33.2 5.8 32.3 10.2`,
	base: `M53.4 7.3C48.6 7.2 45.6 8.1 42.2 9.8C38.4 11.7 32.8 15 27.8 15C23.8 15 21.7 12.4 21.7 8.4V-.6`,
	road: `M53.2 13.6C48.6 12.9 45.6 14 41.8 15.8C37.6 17.8 31.4 21.2 26 21.2C22.6 21.2 20.6 20 18.4 17.6`,
	lam: `M16.4 -.6V10.6C16.4 13 15.9 14.7 14.6 16.2C13 18 10.6 19.7 7.9 19.7C4.4 19.7 1.7 16.9 1.7 13.6C1.7 10 4.6 7.7 8.9 7.2`
};
var a$19 = (e, t) => `<g clip-path="url(#rl-${t})"><path class="rl-run rl-${e}" d="${i$17[e]}"/></g>`;
var o$13 = `<clipPath id="rl-ha"><path d="${t$18}"/></clipPath><clipPath id="rl-lam"><path d="${n$21}"/></clipPath><clipPath id="rl-road"><path d="${r$18}"/></clipPath>`;
var s$14 = `rahal-search-began`;
var c$12 = `<svg viewBox="${e$17}" fill="none" aria-hidden="true" focusable="false"><path class="rl-track" d="${t$18}${n$21}${r$18}"/>${a$19(`road`, `road`)}${a$19(`loop`, `ha`)}${a$19(`base`, `ha`)}${a$19(`lam`, `lam`)}</svg>`;
var l$11 = 150;
var u$11 = 300;
var d$8 = 500;
var f$6 = 620;
var p$6 = 3e4;
if (!document.getElementById(`rl-ha`)) {
	let e = document.createElement(`div`);
	e.style.cssText = `position:absolute;width:0;height:0;overflow:hidden`, e.setAttribute(`aria-hidden`, `true`), e.innerHTML = `<svg width="0" height="0"><defs>${o$13}</defs></svg>`, document.body.append(e);
}
document.documentElement.classList.add(`rl-ready`);
var m$4 = () => {
	let e = document.createElement(`span`);
	return e.className = `rl is-small`, e.setAttribute(`aria-hidden`, `true`), e.innerHTML = c$12, e;
};
var h$5 = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="6.5" stroke-opacity=".25"/><circle cx="8" cy="8" r="6.5" stroke-linecap="round" stroke-dasharray="10.6 30.3"/></svg>`;
var g$5 = /* @__PURE__ */ new WeakMap();
function _$4(e, t = `middle`) {
	let n = !1;
	g$5.set(e, (g$5.get(e) ?? 0) + 1);
	let r = window.setTimeout(() => {
		if (e.querySelector(`:scope > .rl-over`)) return;
		let n = document.createElement(`span`);
		n.className = t === `end` ? `rl-over is-end` : `rl-over`, n.append(m$4()), getComputedStyle(e).position === `static` && (e.style.position = `relative`), e.append(n);
	}, u$11);
	return () => {
		if (n) return;
		n = !0, clearTimeout(r);
		let t = (g$5.get(e) ?? 1) - 1;
		g$5.set(e, t), t || e.querySelector(`:scope > .rl-over`)?.remove();
	};
}
function v$4(e, t = l$11) {
	let n = null, r = () => {
		n = document.createElement(`span`), n.className = `rl-in`, n.style.color = getComputedStyle(e).color, n.setAttribute(`aria-hidden`, `true`), n.innerHTML = h$5, getComputedStyle(e).position === `static` && (e.style.position = `relative`), e.append(n), e.classList.add(`is-busy`), e.setAttribute(`aria-busy`, `true`);
	}, i = t ? window.setTimeout(r, t) : 0;
	return t || r(), () => {
		clearTimeout(i), n && (n.remove(), n = null, e.classList.remove(`is-busy`), e.removeAttribute(`aria-busy`));
	};
}
var y$3 = matchMedia(`(prefers-reduced-motion: reduce)`);
function b$3(e, t) {
	if (!e || y$3.matches) return t();
	if (e.classList.contains(`is-busy`)) return;
	let n = v$4(e, 0), r = e.closest(`dialog`), i = (e) => {
		clearTimeout(s), removeEventListener(`popstate`, a), removeEventListener(`pagehide`, a), r?.removeEventListener(`close`, o), n(), e && t();
	}, a = () => i(!1), o = () => i(!0), s = window.setTimeout(o, f$6);
	addEventListener(`popstate`, a), addEventListener(`pagehide`, a), r?.addEventListener(`close`, o);
}
var x$3 = document.querySelector(`[data-page-loader]`);
var S$3 = document.querySelector(`[data-page-loader-mark]`);
S$3 && !S$3.firstElementChild && (S$3.innerHTML = c$12);
var C$3 = document.querySelector(`[data-page-loader-text]`);
var w$1 = document.querySelector(`[data-page-loader-say]`);
var T$1 = [];
var E$1 = null;
var D$1 = 0;
var O$1 = null;
var k$1 = () => {
	T$1.forEach(clearTimeout), T$1 = [], E$1?.(), E$1 = null, O$1 = null;
};
var A$1 = () => {
	k$1(), x$3 && !x$3.hidden && (x$3.hidden = !0, document.documentElement.classList.remove(`is-waiting`), C$3 && (C$3.textContent = ``), w$1 && (w$1.textContent = ``));
};
var j$1 = (e, t, n) => /\/search\//.test(e.pathname) && n === `push` && !/\/(hotel|flight|esim\/plan)\/|\/checkout/.test(location.pathname) && !t?.closest(`[data-lang-link]`);
var M$2 = (e, t, n = `push`) => {
	if (!x$3) return;
	let r = t?.closest(`.btn, button[type="submit"]`);
	r && r === O$1 || k$1();
	let i = j$1(e, t, n), a = () => {
		let t = C$3?.dataset[e.pathname.match(/\/search\/(\w+)/)?.[1] ?? `page`] ?? C$3?.dataset.page ?? ``;
		C$3 && (C$3.textContent = t), w$1 && (w$1.textContent = t), document.documentElement.classList.add(`is-waiting`), x$3.hidden = !1;
	};
	if (i) {
		try {
			sessionStorage.setItem(s$14, String(Date.now()));
		} catch {}
		a(), T$1.push(window.setTimeout(A$1, p$6));
	} else r && r !== O$1 && (E$1 = v$4(r)), T$1.push(window.setTimeout(a, d$8), window.setTimeout(A$1, p$6));
};
var N$2 = (e) => e.origin === location.origin && !e.pathname.startsWith(`/api/`) && e.pathname + e.search !== location.pathname + location.search;
var P$2 = {
	el: null,
	at: 0
};
var F$2 = window.navigation;
addEventListener(`click`, (e) => {
	let t = e.target.closest?.(`a.btn[href]`);
	if (!t || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || t.target && t.target !== `_self` || t.hasAttribute(`download`) || y$3.matches) return;
	let n = new URL(t.href, location.href);
	if (!/^https?:$/.test(n.protocol) || !N$2(n) || j$1(n, t, `push`) || (e.preventDefault(), O$1)) return;
	k$1(), E$1 = v$4(t, 0), O$1 = t;
	let r = document.createElement(`link`);
	r.rel = `prefetch`, r.href = n.href, document.head.append(r), T$1.push(window.setTimeout(() => {
		P$2 = {
			el: t,
			at: performance.now()
		}, F$2 || M$2(n, t), location.assign(n.href);
	}, f$6));
}), F$2 ? (addEventListener(`click`, (e) => P$2 = {
	el: e.target,
	at: e.timeStamp
}, !0), addEventListener(`submit`, (e) => P$2 = {
	el: e.submitter ?? e.target.querySelector(`[type="submit"]`),
	at: e.timeStamp
}, !0), F$2.addEventListener(`navigate`, (e) => {
	let t = e;
	if (t.hashChange || t.downloadRequest !== null || t.destination.sameDocument) return;
	let n = new URL(t.destination.url);
	if (n.origin !== location.origin || n.pathname.startsWith(`/api/`)) return;
	M$2(n, t.timeStamp - P$2.at < 1e3 ? P$2.el : null, t.navigationType);
	let r = ++D$1;
	t.signal.addEventListener(`abort`, () => {
		if (r === D$1) {
			try {
				sessionStorage.removeItem(s$14);
			} catch {}
			A$1();
		}
	});
})) : (addEventListener(`click`, (e) => {
	let t = e.target.closest?.(`a[href]`);
	if (!t || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || t.target && t.target !== `_self` || t.hasAttribute(`download`)) return;
	let n = new URL(t.href, location.href);
	N$2(n) && M$2(n, t);
}), addEventListener(`submit`, (e) => {
	let t = e.target;
	e.defaultPrevented || t.method === `dialog` || t.target && t.target !== `_self` || M$2(new URL(t.action, location.href), e.submitter ?? t.querySelector(`[type="submit"]`));
})), addEventListener(`pagehide`, A$1), addEventListener(`popstate`, () => O$1 && k$1()), addEventListener(`pageshow`, (e) => {
	e.persisted && A$1();
}), addEventListener(`keydown`, (e) => {
	e.key === `Escape` && x$3 && !x$3.hidden && A$1();
});
// out/_astro/icon-client.BeSGpShc.js
var e$16 = null;
var t$17 = () => e$16 || (e$16 = {}, document.querySelectorAll(`script[data-icon-paths]`).forEach((t) => {
	try {
		Object.assign(e$16, JSON.parse(t.textContent || `{}`));
	} catch {}
}), e$16);
function n$20(e, n = `size-5`) {
	let r = t$17()[e];
	return r ? `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" class="${n} shrink-0${r[1] ? ` rtl:-scale-x-100` : ``}"><path d="${r[0]}"/></svg>` : ``;
}
var r$17 = (e) => t$17()[e]?.[0] ?? ``;
// out/_astro/search.B3j4I9R-.js
var e$15 = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
function t$16(t) {
	return t.toLowerCase().normalize(`NFKD`).replace(/[\u0300-\u036f]/g, ``).replace(e$15, ``).replace(/[أإآٱ]/g, `ا`).replace(/ة/g, `ه`).replace(/[ىی]/g, `ي`).replace(/[ك]/g, `ک`).replace(/ؤ/g, `و`).replace(/ئ/g, `ي`).replace(/[^\p{L}\p{N}]+/gu, ` `).trim();
}
// out/_astro/Select.astro_astro_type_script_index_0_lang.05l1XGAR.js
function n$19(e, n) {
	let r = t$16(n);
	if (!r) return e;
	let i = /* @__PURE__ */ new Set(), a = [];
	for (let n of e) {
		if (i.has(n.value)) continue;
		let e = t$16(n.name), o = e.replace(/^ال(?=\S{2})/, ``), s = ` ${e} ${t$16(n.note ?? ``)} ${t$16(n.hay)}`, c = e.startsWith(r) || o.startsWith(r) ? 0 : s.includes(` ${r}`) ? 1 : s.includes(r) ? 2 : -1;
		c < 0 || (i.add(n.value), a.push({
			row: n,
			rank: c
		}));
	}
	return a.sort((e, t) => e.rank - t.rank || e.row.index - t.row.index).map((e) => e.row);
}
var r$16 = 10;
var i$16 = matchMedia(`(min-width: 48rem) and (min-height: 30rem)`);
var a$18 = matchMedia(`(prefers-reduced-motion: reduce)`);
var o$12 = 0;
var s$13 = (e, t = ``, n = ``) => {
	let r = document.createElement(e);
	return t && (r.className = t), n && (r.textContent = n), r;
};
var c$11 = (e) => {
	let t = s$13(`img`);
	return t.src = e, t.alt = ``, t.decoding = `async`, t;
};
for (let l of document.querySelectorAll(`[data-rs]`)) {
	let u = l.querySelector(`select`), d = JSON.parse(l.dataset.rs), f = `rs-${++o$12}`, p = s$13(`button`, `rs-btn ${u.className}`);
	p.type = `button`, p.id = `${f}-btn`;
	for (let e of u.attributes) (e.name.startsWith(`data-astro-cid`) || e.name === `dir`) && p.setAttribute(e.name, e.value);
	p.setAttribute(`aria-haspopup`, `listbox`), p.setAttribute(`aria-expanded`, `false`);
	let m = s$13(`span`, `rs-value`);
	m.id = `${f}-value`;
	let h = [...u.labels], g = (u.getAttribute(`aria-label`) ?? h.map((e) => e.textContent.trim()).join(` `)).trim();
	h.forEach((e, t) => {
		e.id ||= `${f}-label${t || ``}`, e.htmlFor = p.id;
	}), h.length && p.setAttribute(`aria-labelledby`, [...h.map((e) => e.id), m.id].join(` `)), u.before(p), u.classList.add(`rs-native`), u.tabIndex = -1, u.setAttribute(`aria-hidden`, `true`), u.addEventListener(`focus`, () => p.focus());
	let _ = () => {
		let e = u.selectedOptions[0];
		m.textContent = e?.dataset.short ?? e?.dataset.label ?? e?.text ?? ``, h.length || p.setAttribute(`aria-label`, `${g}: ${m.textContent}`), p.replaceChildren(...e?.dataset.flag ? [c$11(e.dataset.flag)] : [], m);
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
		})), l = o.some((e) => e.flag), m = s$13(`dialog`, `rs-pop`);
		m.setAttribute(`aria-label`, g);
		let h = s$13(`div`, `rs-in`), _ = s$13(`div`, `rs-head`), v = s$13(`button`, `rs-x`);
		v.type = `button`, v.setAttribute(`aria-label`, d.close), v.innerHTML = n$20(`close`), _.append(s$13(`p`, `rs-title`, g), v);
		let y = s$13(`div`, `rs-list`);
		y.id = `${f}-list`, y.tabIndex = -1, y.setAttribute(`role`, `listbox`), y.setAttribute(`aria-label`, g);
		let b = s$13(`p`, `rs-none`);
		b.setAttribute(`role`, `status`), b.hidden = !0;
		let x = null;
		if (h.append(_), o.length > r$16) {
			x = s$13(`input`), x.type = `search`, x.placeholder = d.find, x.autocomplete = `off`, x.spellcheck = !1;
			for (let [e, t] of Object.entries({
				role: `combobox`,
				"aria-label": d.find,
				"aria-expanded": `true`,
				"aria-autocomplete": `list`,
				"aria-controls": y.id
			})) x.setAttribute(e, t);
			let e = s$13(`div`, `rs-find`);
			e.append(x), h.append(e);
		}
		h.append(y, b), m.append(h), document.body.append(m);
		let S, C = () => [...y.querySelectorAll(`[role="option"]`)], w = (e, t = `nearest`) => {
			S?.classList.remove(`is-on`), S = e;
			for (let t of [y, x]) e ? t?.setAttribute(`aria-activedescendant`, e.id) : t?.removeAttribute(`aria-activedescendant`);
			e?.classList.add(`is-on`), e && t && e.scrollIntoView({ block: t });
		}, T = (t) => {
			let r = n$19(o, t), i = [], a = null, p = ``;
			for (let n of r) {
				let r = s$13(`div`, `rs-opt`);
				r.id = `${f}-o${n.index}`, r.dataset.i = String(n.index);
				let o = n.index === u.selectedIndex || !!t && n.value === u.value;
				if (r.setAttribute(`role`, `option`), r.setAttribute(`aria-selected`, String(o)), l) {
					let t = s$13(`span`, `rs-pic`);
					if (n.flag) {
						let e = c$11(n.flag);
						e.loading = `lazy`, t.append(e);
					} else t.innerHTML = n$20(`globe`);
					r.append(t);
				}
				if (r.append(s$13(`span`, `rs-name`, n.name)), n.note) {
					let e = s$13(`bdi`, `rs-note`, n.note);
					e.dir = `ltr`, r.append(e);
				}
				let d = s$13(`span`, `rs-tick`);
				if (o && (d.innerHTML = n$20(`check`)), r.append(d), n.group && !t) {
					if (n.group !== p || !a) {
						a = s$13(`div`), a.setAttribute(`role`, `group`), a.setAttribute(`aria-label`, n.group);
						let e = s$13(`div`, `rs-group`, n.group);
						e.setAttribute(`aria-hidden`, `true`), a.append(e), i.push(a);
					}
					a.append(r);
				} else i.push(r);
				p = n.group;
			}
			y.replaceChildren(...i), y.hidden = !r.length, b.hidden = !!r.length, b.textContent = r.length ? `` : d.none, w(C()[0], null), y.scrollTop = 0;
		}, E = () => {
			if (!i$16.matches) return;
			let e = p.getBoundingClientRect(), t = document.documentElement.clientWidth, n = innerHeight, r = Math.min(Math.max(e.width, 240), t - 16), a = n - e.bottom - 16, o = e.top - 16, s = a < Math.min(260, h.scrollHeight) && o > a, c = Math.max(8, Math.min((e.left + e.right) / 2 > t / 2 ? e.right - r : e.left, t - r - 8));
			Object.assign(m.style, {
				width: `${r}px`,
				left: `${c}px`,
				maxHeight: `${Math.min(416, s ? o : a)}px`,
				top: s ? `auto` : `${e.bottom + 6}px`,
				bottom: s ? `${n - e.top + 6}px` : `auto`
			});
		}, D = window.visualViewport, O = () => {
			!i$16.matches && D && (m.style.setProperty(`--vh`, `${D.height}px`), m.style.setProperty(`--kb`, `${Math.max(0, innerHeight - D.height - D.offsetTop)}px`));
		};
		m.addEventListener(`close`, () => {
			D?.removeEventListener(`resize`, O), D?.removeEventListener(`scroll`, O), i$16.removeEventListener(`change`, j), removeEventListener(`resize`, E), p.setAttribute(`aria-expanded`, `false`), m.remove();
		});
		let k = !1, A = (e = !1) => {
			if (!k || e) {
				if (k = !0, e || a$18.matches) m.close();
				else {
					m.classList.add(`is-closing`);
					let e = !i$16.matches;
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
			else if (e.key === `Tab` && i$16.matches) A(!0);
			else if (!a && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
				if (e.preventDefault(), x) return x.focus(), x.value += e.key, T(x.value);
				N += e.key, clearTimeout(P), P = window.setTimeout(() => N = ``, 600);
				let r = t$16(N), i = n.find((e) => t$16(e.querySelector(`.rs-name`).textContent).startsWith(r));
				i && (m.classList.add(`is-keys`), w(i));
			}
		}), T(``), p.setAttribute(`aria-expanded`, `true`), m.showModal(), O(), E(), !i$16.matches && x && (m.style.height = `${m.offsetHeight}px`), w(C().find((e) => e.getAttribute(`aria-selected`) === `true`) ?? C()[0], `center`), (x && i$16.matches ? x : y).focus({ preventScroll: !0 }), D?.addEventListener(`resize`, O), D?.addEventListener(`scroll`, O), i$16.addEventListener(`change`, j), addEventListener(`resize`, E);
	};
	p.addEventListener(`click`, v), p.addEventListener(`keydown`, (e) => {
		(e.key === `ArrowDown` || e.key === `ArrowUp`) && (e.preventDefault(), v());
	});
}
// out/_astro/i18n.Ci2kLcWL.js
var e$14 = /* @__PURE__ */ new Map();
function t$15(n, r, i, a, o) {
	if (r == null || r === ``) {
		if (i !== `ar` && (typeof n == `string` ? n.length > 0 : n !== void 0 && typeof n != `object`)) {
			let t = `${i}:${a}`;
			e$14.has(t) || e$14.set(t, /* @__PURE__ */ new Set()), e$14.get(t).add(o);
		}
		return Array.isArray(n) || n && typeof n == `object` ? t$15(n, {}, i, a, o) : n;
	}
	if (Array.isArray(n)) {
		let e = Array.isArray(r) ? r : [];
		return n.map((n, r) => t$15(n, e[r], i, a, `${o}[${r}]`));
	}
	if (n && typeof n == `object`) {
		let e = {};
		for (let [s, c] of Object.entries(n)) e[s] = t$15(c, r[s], i, a, o ? `${o}.${s}` : s);
		return e;
	}
	return r;
}
function n$18(e, n, r = `copy`) {
	return n === `ar` ? e.ar : t$15(e.ar, e[n], n, r, ``);
}
var r$15 = {
	ar: `ar-IQ-u-nu-latn`,
	en: `en-GB`,
	ku: `ckb-IQ-u-nu-latn`
};
var i$15 = (e, t, n) => new Intl.NumberFormat(r$15[t], n).format(e);
var a$17 = (e) => e.startsWith(`en`) ? `en` : e.startsWith(`ckb`) || e.startsWith(`ku`) ? `ku` : `ar`;
var o$11 = (e, t) => i$15(e, a$17(document.documentElement.lang || `ar`), t);
// out/_astro/pager.D2Gfq-yD.js
var n$17 = (e, t, n = 7) => {
	if (t <= n) return Array.from({ length: t }, (e, t) => t + 1);
	let r = n - 4;
	return e <= r + 1 ? [
		...Array.from({ length: n - 2 }, (e, t) => t + 1),
		0,
		t
	] : e >= t - r ? [
		1,
		0,
		...Array.from({ length: n - 2 }, (e, r) => t - n + 3 + r)
	] : [
		1,
		0,
		...Array.from({ length: r }, (t, n) => e - Math.floor(r / 2) + n),
		0,
		t
	];
};
function r$14(r, { size: i, top: a, onPage: o }) {
	let s = r.querySelector(`[data-pager-list]`), c = r.querySelector(`[data-pager-say]`), l = window.matchMedia(`(max-width: 29.99rem)`), u = 1, d = 0, f = null, p = () => Math.max(1, Math.ceil(d / i)), m = (t = ``, n = u) => t.replace(`{n}`, o$11(n)).replace(`{total}`, o$11(p())), h = (e, t, n, r = ``) => {
		let i = document.createElement(`button`);
		return i.type = `button`, i.className = r, i.innerHTML = n, i.setAttribute(`aria-label`, t), i.disabled = e < 1 || e > p(), i.addEventListener(`click`, () => _(e, i.classList.contains(`step`) ? i.dataset.step : ``)), i;
	}, g = () => {
		u = Math.min(Math.max(1, u), p());
		let a = p();
		if (r.hidden = a < 2, f?.forEach((e, t) => e.classList.toggle(`is-off-page`, t < (u - 1) * i || t >= u * i)), r.hidden) return s.replaceChildren();
		let o = h(u - 1, r.dataset.prev, n$20(`chevronBack`, `size-5`), `step`), c = h(u + 1, r.dataset.next, n$20(`chevron`, `size-5`), `step`);
		o.dataset.step = `prev`, c.dataset.step = `next`;
		let d = n$17(u, a, l.matches ? 5 : 7).map((t) => {
			if (!t) {
				let e = document.createElement(`span`);
				return e.className = `gap`, e.textContent = `…`, e.setAttribute(`aria-hidden`, `true`), e;
			}
			let n = h(t, m(r.dataset.page, t), o$11(t));
			return t === u && n.setAttribute(`aria-current`, `page`), n;
		});
		s.replaceChildren(...[
			o,
			...d,
			c
		].map((e) => {
			let t = document.createElement(`li`);
			return t.append(e), t;
		}));
	}, _ = (e, t = ``) => {
		u = e, g(), o?.(u), (t && s.querySelector(`[data-step="${t}"]:not(:disabled)`) || s.querySelector(`[aria-current]`))?.focus({ preventScroll: !0 }), c.textContent = m(r.dataset.at);
		let n = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--hdr`)) * 16 || 72, i = a?.getBoundingClientRect().top;
		if (i !== void 0 && i < n) {
			let e = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
			window.scrollTo({
				top: window.scrollY + i - n - 24,
				behavior: e ? `auto` : `smooth`
			});
		}
	};
	return l.addEventListener(`change`, g), {
		get page() {
			return u;
		},
		get from() {
			return (u - 1) * i;
		},
		get to() {
			return Math.min(u * i, d);
		},
		show(e, t = !1) {
			f?.forEach((e) => e.classList.remove(`is-off-page`)), f = e, d = e.length, t || (u = 1), g();
		},
		count(e, t = !1) {
			d = e, t || (u = 1), g();
		},
		reveal(e) {
			let t = f?.indexOf(e) ?? -1;
			t < 0 || (u = Math.floor(t / i) + 1, g());
		}
	};
}
// out/_astro/esim-phone.CGKebo0O.js
var e$13 = `rahal:esim-phone`;
// out/_astro/EsimChecker.astro_astro_type_script_index_0_lang.DZMcz2zQ.js
var i$14 = /[٠-٩۰-۹]/g;
var a$16 = (e) => String((e.charCodeAt(0) - (e >= `۰` ? 1776 : 1632)) % 10);
function o$10(e) {
	return e.replace(/[\u064B-\u0652\u0640]/g, ``).replace(/ئا/g, `ا`).replace(/[أإآٱئ]/g, `ا`).replace(/ة/g, `ه`).replace(/ە/g, `ه`).replace(/[ىیێ]/g, `ي`).replace(/[کگ]/g, `ك`).replace(/ۆ/g, `و`).replace(/ڕ/g, `ر`).replace(/ڵ/g, `ل`).replace(/[ڤ]/g, `ف`).replace(/پ/g, `ب`).replace(/[غق]/g, `ك`).replace(/ج/g, `ك`);
}
var s$12 = {
	iphone: [
		`ايفون`,
		`ايفن`,
		`افون`,
		`ايفوون`
	],
	ipad: [
		`ايباد`,
		`ايبد`,
		`ايباض`
	],
	apple: [`ابل`, `ابول`],
	watch: [
		`ساعه`,
		`واتش`,
		`واچ`
	],
	samsung: [
		`سامسونج`,
		`سامسونك`,
		`سامسونغ`,
		`سامسنك`,
		`سمسونك`,
		`سامسونق`
	],
	galaxy: [
		`جالكسي`,
		`كالكسي`,
		`جالاكسي`,
		`كلكسي`,
		`غالاكسي`,
		`كالاكسي`,
		`كلاكسي`
	],
	note: [`نوت`],
	pro: [`برو`],
	max: [`ماكس`],
	plus: [`بلس`, `پلس`],
	ultra: [
		`الترا`,
		`التره`,
		`الترى`,
		`التر`
	],
	mini: [`ميني`],
	lite: [`لايت`],
	fold: [`فولد`],
	flip: [`فليب`, `فلب`],
	air: [`اير`, `ير`],
	edge: [`ايدج`, `اج`],
	pixel: [`بكسل`, `بيكسل`],
	google: [
		`جوجل`,
		`كوكل`,
		`قوقل`,
		`غوغل`
	],
	huawei: [`هواوي`, `هواواي`],
	mate: [`ميت`, `مات`],
	pura: [`بورا`],
	xiaomi: [
		`شاومي`,
		`شياومي`,
		`شاومى`
	],
	redmi: [`ريدمي`, `ردمي`],
	poco: [`بوكو`],
	oppo: [`اوبو`],
	find: [`فايند`],
	reno: [`رينو`],
	honor: [`هونر`, `هونور`],
	magic: [`ماجك`, `ماجيك`],
	one: [`ون`, `وان`],
	oneplus: [`ونبلس`, `وانبلس`],
	motorola: [`موتورولا`, `موترولا`],
	moto: [`موتو`],
	razr: [`ريزر`, `رازر`],
	vivo: [`فيفو`],
	realme: [`ريلمي`, `ريالمي`],
	sony: [`سوني`],
	xperia: [`اكسبيريا`, `اكسبريا`],
	nothing: [
		`نثنغ`,
		`نوثينغ`,
		`ناثنك`,
		`ناثينك`,
		`نثنك`
	],
	phone: [`فون`],
	nokia: [`نوكيا`],
	tecno: [`تكنو`, `تيكنو`],
	spark: [`سبارك`],
	camon: [`كامون`],
	infinix: [`انفنكس`, `انفينكس`],
	hot: [`هوت`],
	itel: [`ايتل`]
};
var c$10 = /* @__PURE__ */ new Map();
for (let [e, t] of Object.entries(s$12)) for (let n of t) c$10.set(o$10(n), e);
function l$10(e) {
	let t = e.normalize(`NFKC`).toLowerCase().replace(i$14, a$16);
	return t = o$10(t), t = t.replace(/\+/g, ` plus `), t = t.replace(/(^|[^a-z0-9])[45]g(?![a-z0-9])/g, `$1 `), t;
}
function u$10(e) {
	return l$10(e).split(/[^a-z0-9\u0621-\u064a]+/).filter(Boolean).map((e) => c$10.get(e) ?? e);
}
var d$7 = (e) => e.match(/[a-z]+|[0-9]+|[\u0621-\u064a]+/g) ?? [e];
function f$5(e) {
	let t = [];
	for (let n of u$10(e)) {
		t.push(n);
		let e = d$7(n);
		e.length > 1 && t.push(...e);
	}
	return t;
}
var p$5 = (e) => u$10(e).join(``);
function m$3(e, t, n = 2) {
	if (Math.abs(e.length - t.length) > n) return n + 1;
	let r = Array.from({ length: e.length + 1 }, (e, n) => [n, ...Array(t.length).fill(0)]);
	for (let e = 1; e <= t.length; e++) r[0][e] = e;
	for (let i = 1; i <= e.length; i++) {
		let a = 1 / 0;
		for (let n = 1; n <= t.length; n++) {
			let o = e[i - 1] === t[n - 1] ? 0 : 1;
			r[i][n] = Math.min(r[i - 1][n] + 1, r[i][n - 1] + 1, r[i - 1][n - 1] + o), i > 1 && n > 1 && e[i - 1] === t[n - 2] && e[i - 2] === t[n - 1] && (r[i][n] = Math.min(r[i][n], r[i - 2][n - 2] + 1)), a = Math.min(a, r[i][n]);
		}
		if (a > n) return n + 1;
	}
	return r[e.length][t.length];
}
var h$4 = (e) => /[0-9]/.test(e);
function g$4(e, t) {
	if (e === t) return 3;
	if (t.startsWith(e)) return 2;
	if (h$4(e) || h$4(t) || e.length < 4) return 0;
	let n = e.length >= 8 ? 2 : 1, r = t.slice(0, Math.max(e.length, Math.min(t.length, e.length + 1)));
	return +(Math.min(m$3(e, t, n), m$3(e, r, n)) <= n);
}
var _$3 = /watch|ipad|\btab\b/i;
function v$3(e, t = {}) {
	return e.map((e) => {
		let n = (t[e.brand] ?? []).filter((e) => /[a-z]/i.test(e));
		return {
			item: e,
			words: [.../* @__PURE__ */ new Set([
				...f$5(e.brand),
				...f$5(e.model),
				...e.aliases.flatMap(f$5),
				...n.flatMap(f$5)
			])],
			joined: [
				p$5(`${e.brand} ${e.model}`),
				p$5(e.model),
				...e.aliases.map(p$5)
			],
			modelWords: u$10(e.model).length
		};
	});
}
function y$2(e, t, n = 8) {
	let r = u$10(t);
	if (!r.length) return [];
	let i = p$5(t), a = (e, t) => {
		let n = 0;
		for (let r of e.words) {
			let e = g$4(t, r);
			if (e > n && (n = e), n === 3) break;
		}
		return n;
	}, o = [];
	for (let t of e) {
		let e = 0, n = !0;
		for (let i of r) {
			let r = a(t, i);
			if (!r && d$7(i).length > 1) {
				let e = d$7(i).map((e) => a(t, e));
				r = e.every(Boolean) ? Math.min(...e) : 0;
			}
			if (!r) {
				n = !1;
				break;
			}
			e += r;
		}
		let s = 0;
		if (i.length >= 3) for (let e of t.joined) {
			let t = e === i ? 6 : e.startsWith(i) || e.length >= 5 && i.startsWith(e) ? 3 : i.length >= 4 && /[0-9]/.test(i) && e.includes(i) ? 2 : 0;
			t > s && (s = t);
		}
		let c = s > 0;
		e += s, (n || c) && (e -= Math.max(0, t.modelWords - r.length) * .4, e += (t.item.year - 2e3) / 100, _$3.test(t.item.model) && !_$3.test(r.join(` `)) && (e -= 1.5), o.push({
			item: t.item,
			score: e
		}));
	}
	return o.sort((e, t) => t.score - e.score).slice(0, n).map((e) => e.item);
}
function b$2(e, t) {
	let n = f$5(e);
	if (n.length) for (let [e, r] of Object.entries(t)) {
		let t = /* @__PURE__ */ new Set([...f$5(e), ...r.flatMap(f$5)]);
		if (n.some((e) => t.has(e))) return e;
	}
}
var x$2 = 12;
var S$2 = null;
function ee(e) {
	return S$2 ??= fetch(e).then((e) => {
		if (!e.ok) throw Error(`esim devices ${e.status}`);
		return e.json();
	}), S$2.catch(() => S$2 = null), S$2;
}
for (let e of document.querySelectorAll(`[data-esim-check]`)) C$2(e);
function C$2(i) {
	let a = JSON.parse(i.querySelector(`[data-esim-data]`)?.textContent ?? `{}`), o = Object.fromEntries(Object.entries(a.brands).map(([e, t]) => [e, t.names])), s = [], c = null, l = null;
	function u() {
		return c ? Promise.resolve() : (l ??= ee(a.devicesUrl).then((e) => {
			s = e.map(([e, t, n, r, i, a, o]) => ({
				brand: e,
				model: t,
				support: n,
				note: r,
				year: i,
				source: a,
				aliases: o
			})), c = v$3(s, o);
		}).catch(() => {
			l = null;
		}), l);
	}
	let d = null, f = (e) => {
		if (c) return e();
		d ??= _$4(g.parentElement, `end`), u().then(() => {
			d?.(), d = null, c && e();
		});
	}, m = a.t, h = (e) => i.querySelector(e), g = h(`[data-esim-q]`), S = h(`[data-esim-clear]`), C = h(`[data-esim-results]`), w = h(`[data-esim-list]`), te = h(`[data-esim-listhead]`), T = h(`[data-esim-listname]`), ne = h(`[data-esim-back]`), E = r$14(h(`[data-pager]`), {
		size: x$2,
		top: a.sheet ? null : C,
		onPage: () => P && Y(P, !0)
	}), D = h(`[data-esim-answer]`), O = [...i.querySelectorAll(`[data-esim-brand]`)], k = h(`[data-esim-detect]`), A = h(`[data-esim-detect-text]`), j = h(`[data-esim-detect-go]`), re = h(`[data-esim-status]`), ie = i.parentElement.querySelector(`[data-esim-tpl-option]`), ae = i.parentElement.querySelector(`[data-esim-tpl-answer]`);
	h(`[data-esim-js]`).hidden = !1;
	let M = [], N = -1, P = null, F = `input`, I = ``, L = 0, R = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => t[n] ?? ``), z = (e) => e.replace(`Nokia/HMD`, `Nokia / HMD`), B = () => i.dataset.view = D.firstElementChild ? `answer` : C.hidden ? `start` : `list`;
	function V(e, t) {
		e.dataset.status = t;
		let n = e.querySelector(`[data-stat-text]`);
		n && (n.textContent = m.status[t]);
	}
	function H(e, t = 0) {
		clearTimeout(L), L = window.setTimeout(() => {
			e !== I && (I = e, re.textContent = e);
		}, t);
	}
	let U = (e) => e === 1 ? m.live.one : R(m.live.found, { n: o$11(e) });
	function W(e) {
		N = e;
		let t = [...w.children];
		t.forEach((t, n) => t.setAttribute(`aria-selected`, String(n === e))), e >= 0 && t[e] ? (F === `list` ? (g.removeAttribute(`aria-activedescendant`), t[e].focus()) : g.setAttribute(`aria-activedescendant`, t[e].id), t[e].scrollIntoView({ block: `nearest` })) : g.removeAttribute(`aria-activedescendant`);
	}
	function G(e, t = 0, n = !1) {
		M = e, w.replaceChildren(), e.forEach((e, t) => {
			let n = ie.content.firstElementChild.cloneNode(!0);
			n.id = `${w.id}-${t}`, t === 0 && (n.tabIndex = 0), n.querySelector(`[data-model]`).textContent = e.model, n.querySelector(`[data-brand]`).textContent = P ? `` : z(e.brand), V(n.querySelector(`[data-stat]`), e.support), n.addEventListener(`mousedown`, (e) => {
				F === `input` && e.preventDefault();
			}), n.addEventListener(`click`, () => Z(e, { focus: F === `list` })), w.append(n);
		}), C.hidden = e.length === 0, te.hidden = !P, P && (T.textContent = z(P)), g.setAttribute(`aria-expanded`, String(e.length > 0)), E.count(t, n), W(-1), B();
	}
	function K() {
		C.hidden = !0, g.setAttribute(`aria-expanded`, `false`), W(-1), F = `input`, B();
	}
	function q(e) {
		P = e;
	}
	function J() {
		let e = O.find((e) => e.dataset.esimBrand === P);
		q(null), K(), e?.focus();
	}
	function Y(e, t = !1) {
		let n = (e) => Number(_$3.test(e.model)), r = s.filter((t) => t.brand === e).sort((e, t) => n(e) - n(t) || t.year - e.year), i = t ? E.from : 0;
		G(r.slice(i, i + x$2), r.length, t);
	}
	function X() {
		let e = g.value;
		if (S.hidden = !e, D.replaceChildren(), !e.trim()) {
			P ? Y(P) : K();
			return;
		}
		q(null), F = `input`;
		let t = y$2(c, e);
		G(t), !t.length && e.trim().length >= 2 ? (oe(e), H(m.live.none, 400)) : t.length && H(U(t.length), 400);
	}
	function oe(e) {
		let t = b$2(e, o), n = document.createElement(`div`);
		n.className = `esim-pop esim-answer mt-6`;
		let r = document.createElement(a.sub);
		r.className = `text-h2 font-bold`, r.textContent = m.notFound.title;
		let i = document.createElement(`p`);
		if (i.className = `mt-2 max-w-[56ch] text-soft`, i.textContent = m.notFound.body, n.append(r, i), t) {
			let e = a.brands[t], r = document.createElement(`p`);
			r.className = `mt-3 max-w-[56ch]`;
			let i = document.createElement(`strong`);
			i.textContent = `${R(m.notFound.brand, { brand: z(t) })} `, r.append(i, a.notes[e.note] ?? ``), n.append(r);
		}
		let s = document.createElement(`p`);
		s.className = `mt-3 max-w-[56ch] text-soft`, s.textContent = m.sure, n.append(s), D.replaceChildren(n), B();
	}
	function Z(e, n = {}) {
		g.value = e.model, S.hidden = !1, K(), q(null);
		let r = ae.content.firstElementChild.cloneNode(!0);
		V(r.querySelector(`[data-stat]`), e.support);
		let o = r.querySelector(`[data-verdict]`), [s, c] = m.verdict[e.support].split(`{model}`), l = document.createElement(`bdi`);
		l.textContent = e.model, o.replaceChildren(s ?? ``, l, c ?? ``);
		let u = a.notes[e.note] ?? ``;
		r.querySelector(`[data-note]`).textContent = e.support === `no` ? `${u} ${m.noAdvice}` : u;
		let d = r.querySelector(`[data-sure]`);
		d.hidden = e.support === `no`, d.textContent = m.sure;
		let f = r.querySelector(`[data-cta]`), p = r.querySelector(`[data-again]`);
		if (p.textContent = m.another, e.support === `no`) f.remove(), p.className = `btn btn-primary`;
		else if (a.sheet) {
			let e = document.createElement(`button`);
			e.type = `button`, e.className = f.className, e.textContent = m.done, e.dataset.esimSheetClose = ``, f.replaceWith(e);
		} else f.href = a.plansHref, f.textContent = m.cta;
		let h = r.querySelector(`[data-guide-row]`), _ = Object.values(a.guides ?? {}).find((t) => t.brands.includes(e.brand)) ?? a.guides?.android;
		if (e.support === `no` || !_) h.remove();
		else {
			let e = h.querySelector(`[data-guide]`);
			e.href = _.href, e.textContent = _.label;
		}
		p.addEventListener(`click`, Q);
		let v = a.sources[e.source], y = r.querySelector(`[data-source]`);
		if (v) {
			let e = document.createElement(`a`);
			e.href = v.url, e.target = `_blank`, e.rel = `noopener nofollow`, e.className = `inline-flex min-h-12 items-center underline underline-offset-4`, e.textContent = v.host, e.dir = `ltr`, y.append(`${m.source}: `, e);
		}
		D.replaceChildren(r), B();
		let b = {
			model: e.model,
			support: e.support
		};
		try {
			sessionStorage.setItem(e$13, JSON.stringify(b));
		} catch {}
		if (i.dispatchEvent(new CustomEvent(`esim:checked`, {
			bubbles: !0,
			detail: b
		})), n.url !== !1 && H(R(m.live.picked, {
			model: e.model,
			status: m.status[e.support]
		})), n.focus && o.focus({ preventScroll: !0 }), n.url !== !1 && !a.sheet) {
			let t = new URL(location.href);
			t.searchParams.set(`phone`, e.model), history.replaceState(history.state, ``, t);
		}
		n.scroll !== !1 && r.scrollIntoView({
			block: `nearest`,
			behavior: matchMedia(`(prefers-reduced-motion: reduce)`).matches ? `auto` : `smooth`
		});
	}
	function Q() {
		if (g.value = ``, S.hidden = !0, D.replaceChildren(), q(null), K(), !a.sheet) {
			let e = new URL(location.href);
			e.searchParams.delete(`phone`), history.replaceState(history.state, ``, e);
		}
		g.focus();
	}
	if (g.addEventListener(`input`, () => f(X)), g.addEventListener(`focus`, () => {
		u(), g.value.trim() && !D.firstElementChild && f(X);
	}), i.addEventListener(`pointerdown`, () => void u(), {
		passive: !0,
		once: !0
	}), i.addEventListener(`focusin`, () => void u(), { once: !0 }), `IntersectionObserver` in window) {
		let e = new IntersectionObserver((t) => {
			t.some((e) => e.isIntersecting) && (e.disconnect(), u());
		}, { rootMargin: `200px` });
		e.observe(i);
	}
	g.addEventListener(`keydown`, (e) => {
		let t = M.length;
		if (e.key === `ArrowDown` && t) e.preventDefault(), C.hidden && G(M), W((N + 1) % t);
		else if (e.key === `ArrowUp` && t) e.preventDefault(), W(N <= 0 ? t - 1 : N - 1);
		else if (e.key === `Enter`) {
			if (e.preventDefault(), C.hidden) return;
			let n = p$5(g.value), r = M[N] ?? (t === 1 || p$5(M[0].model) === n ? M[0] : void 0);
			r ? Z(r) : (F = `list`, W(0));
		} else e.key === `Escape` && !C.hidden && (e.preventDefault(), e.stopPropagation(), i.dataset.escAt = String(Date.now()), K());
	}), w.addEventListener(`keydown`, (e) => {
		if (F !== `list`) return;
		let t = M.length;
		if (e.key === `ArrowDown`) W((N + 1) % t);
		else if (e.key === `ArrowUp`) W(N <= 0 ? t - 1 : N - 1);
		else if (e.key === `Home`) W(0);
		else if (e.key === `End`) W(t - 1);
		else if ((e.key === `Enter` || e.key === ` `) && M[N]) Z(M[N], { focus: !0 });
		else if (e.key === `Escape`) e.stopPropagation(), i.dataset.escAt = String(Date.now()), P ? J() : (K(), g.focus());
		else return;
		e.preventDefault();
	}), w.addEventListener(`focusin`, (e) => {
		let t = [...w.children].indexOf(e.target);
		F === `list` && t >= 0 && t !== N && (N = t, [...w.children].forEach((e, n) => e.setAttribute(`aria-selected`, String(n === t))));
	}), S.addEventListener(`click`, Q), ne.addEventListener(`click`, J);
	for (let e of O) e.addEventListener(`click`, (t) => f(() => {
		let n = e.dataset.esimBrand;
		g.value = ``, S.hidden = !0, D.replaceChildren(), q(n), F = `list`, Y(n), H(U(s.filter((e) => e.brand === n).length)), t.detail === 0 ? W(0) : T.focus({ preventScroll: !0 });
	}));
	let $ = a.sheet ? null : new URL(location.href).searchParams.get(`phone`);
	$ ? f(() => {
		let e = s.find((e) => e.model.toLowerCase() === $.toLowerCase());
		e ? Z(e, {
			scroll: !1,
			url: !1
		}) : se();
	}) : se();
	async function se() {
		let e = navigator.userAgent, t = /iPad/.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 1;
		if (/iPhone/.test(e) || t) {
			A.textContent = t ? m.detect.ipad : m.detect.iphone, k.hidden = !1, j.textContent = m.detect.iphoneList, j.hidden = !1, j.addEventListener(`click`, () => {
				k.hidden = !0, O.find((e) => e.dataset.esimBrand === `Apple`)?.click();
			});
			return;
		}
		if (!/Android/.test(e)) return;
		let n = ``, r = navigator.userAgentData;
		try {
			n = (await r?.getHighEntropyValues?.([`model`]))?.model ?? ``;
		} catch {
			n = ``;
		}
		if (n ||= e.match(/Android [^;)]+; ([^;)]+?)(?: Build\/|\))/)?.[1]?.trim() ?? ``, !n || n === `K` || /^wv$/i.test(n)) return;
		await new Promise((e) => f(e));
		let i = y$2(c, n, 1)[0], a = document.createElement(`bdi`);
		a.textContent = i ? `${i.model} (${n})` : n, A.replaceChildren(`${m.detect.android} `, a), k.hidden = !1, j.hidden = !1, j.addEventListener(`click`, () => {
			i ? Z(i, { focus: !0 }) : (g.value = n, g.focus(), X()), k.hidden = !0;
		});
	}
}
// out/_astro/EsimCheckSheet.astro_astro_type_script_index_0_lang.Cv57JJ6D.js
var e$12 = document.querySelector(`[data-esim-sheet]`);
function t$14() {
	try {
		return JSON.parse(sessionStorage.getItem(`rahal:esim-phone`) ?? `null`);
	} catch {
		return null;
	}
}
function n$16(e) {
	if (e) for (let t of document.querySelectorAll(`[data-esim-prompt]`)) {
		let n = JSON.parse(t.dataset.esimPrompt ?? `{}`), r = t.querySelector(`[data-esim-prompt-res]`), i = t.querySelector(`[data-esim-prompt-text]`);
		if (!r || !i) continue;
		let [a] = n.yours.split(`{model}`);
		i.textContent = a ?? ``, r.querySelector(`[data-esim-prompt-model]`).textContent = e.model;
		let o = r.querySelector(`[data-esim-prompt-status]`);
		o.dataset.status = e.support, o.textContent = n.status[e.support] ?? ``, r.hidden = !1;
	}
}
if (e$12) {
	let t = null;
	document.addEventListener(`click`, (n) => {
		let r = n.target, i = r.closest(`[data-esim-sheet-open]`);
		i && !n.metaKey && !n.ctrlKey && !n.shiftKey ? (n.preventDefault(), t = i, e$12.showModal(), e$12.querySelector(`[data-esim-q]`)?.focus({ preventScroll: !0 })) : r.closest(`[data-esim-sheet-close]`) && e$12.open && e$12.close();
	}), e$12.addEventListener(`click`, (t) => {
		if (t.target !== e$12) return;
		let n = e$12.getBoundingClientRect();
		t.clientX >= n.left && t.clientX <= n.right && t.clientY >= n.top && t.clientY <= n.bottom || e$12.close();
	}), e$12.addEventListener(`cancel`, (t) => {
		let n = Number(e$12.querySelector(`[data-esim-check]`)?.dataset.escAt ?? 0);
		Date.now() - n < 150 && t.preventDefault();
	}), e$12.addEventListener(`close`, () => t?.focus({ preventScroll: !0 })), document.addEventListener(`esim:checked`, (e) => n$16(e.detail));
}
n$16(t$14());
// out/_astro/preload-helper.C_TS3VOc.js
var e$11 = (function() {
	let e = typeof document < `u` && document.createElement(`link`).relList;
	return e && e.supports && e.supports(`modulepreload`) ? `modulepreload` : `preload`;
})();
var t$13 = function(e) {
	return `./` + e;
};
var n$15 = {};
var r$13 = {};
var i$13 = function(e) {
	return e.pathname.endsWith(`.css`);
};
var a$15 = function(e, t, n) {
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
var o$9 = function(o, s, c) {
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
			s = t$13(s, c);
			let l = p(s), u = i$13(l);
			return a$15(n$15, l.href, () => {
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
				let t = u ? o.styles : o.all, n = u ? r$13[l.href] : void 0;
				if (!n && t.has(l.href)) return;
				let i = document.createElement(`link`);
				if (i.rel = u ? `stylesheet` : e$11, u || (i.as = `script`), i.crossOrigin = ``, i.href = l.href, d && i.setAttribute(`nonce`, d), n && delete r$13[l.href], n?.isConnected ? n.replaceWith(i) : document.head.appendChild(i), u) return new Promise((e, t) => {
					let n = (a) => {
						i.removeEventListener(`load`, n), i.removeEventListener(`error`, n), a.type === `error` ? (r$13[l.href] = i, t(Error(`Unable to preload CSS for ${l}`))) : e(a);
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
function v$2(e, t, n) {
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
	for (let n of e) v$2(n, 8, t);
	return new b$1(C$1, e.length, t);
}
function E(e) {
	if (!k(e)) throw RangeError(`String contains non-numeric characters`);
	let t = [];
	for (let n = 0; n < e.length;) {
		let r = Math.min(e.length - n, 3);
		v$2(Number.parseInt(e.substring(n, n + r), 10), r * 3 + 1, t), n += r;
	}
	return new b$1(x$1, e.length, t);
}
function D(e) {
	if (!A(e)) throw RangeError(`String contains unencodable characters in alphanumeric mode`);
	let t = [], n = 0;
	for (; n + 2 <= e.length; n += 2) {
		let r = c$9.indexOf(e.charAt(n)) * 45;
		r += c$9.indexOf(e.charAt(n + 1)), v$2(r, 11, t);
	}
	return n < e.length && v$2(c$9.indexOf(e.charAt(n)), 6, t), new b$1(S$1, e.length, t);
}
function O(e) {
	return e === `` ? [] : k(e) ? [E(e)] : A(e) ? [D(e)] : [T(M$1(e))];
}
function k(e) {
	return o$8.test(e);
}
function A(e) {
	return s$11.test(e);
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
function M$1(e) {
	e = encodeURI(e);
	let t = [];
	for (let n = 0; n < e.length; n++) e.charAt(n) === `%` ? (t.push(Number.parseInt(e.substring(n + 1, n + 3), 16)), n += 2) : t.push(e.charCodeAt(n));
	return t;
}
function N$1(e) {
	if (e < l$9 || e > u$9) throw RangeError(`Version number out of range`);
	let t = (16 * e + 128) * e + 64;
	if (e >= 2) {
		let n = Math.floor(e / 7) + 2;
		t -= (25 * n - 10) * n - 55, e >= 7 && (t -= 36);
	}
	return t;
}
function P$1(e, t) {
	return Math.floor(N$1(e) / 8) - h$3[t[0]][e] * g$3[t[0]][e];
}
function F$1(e) {
	if (e < 1 || e > 255) throw RangeError(`Degree out of range`);
	let t = [];
	for (let n = 0; n < e - 1; n++) t.push(0);
	t.push(1);
	let n = 1;
	for (let r = 0; r < e; r++) {
		for (let e = 0; e < t.length; e++) t[e] = L$1(t[e], n), e + 1 < t.length && (t[e] ^= t[e + 1]);
		n = L$1(n, 2);
	}
	return t;
}
function I$1(e, t) {
	let n = t.map((e) => 0);
	for (let r of e) {
		let e = r ^ n.shift();
		n.push(0), t.forEach((t, r) => n[r] ^= L$1(t, e));
	}
	return n;
}
function L$1(e, t) {
	if (e >>> 8 || t >>> 8) throw RangeError(`Byte out of range`);
	let n = 0;
	for (let r = 7; r >= 0; r--) n = n << 1 ^ (n >>> 7) * 285, n ^= (t >>> r & 1) * e;
	return n;
}
function R(e, t, a = 1, o = 40, s = -1, c = !0) {
	if (!(l$9 <= a && a <= o && o <= u$9) || s < -1 || s > 7) throw RangeError(`Invalid value`);
	let d, f;
	for (d = a;; d++) {
		let n = P$1(d, t) * 8, r = j(e, d);
		if (r <= n) {
			f = r;
			break;
		}
		if (d >= o) throw RangeError(`Data too long`);
	}
	for (let e of [
		n$14,
		r$12,
		i$12
	]) c && f <= P$1(d, e) * 8 && (t = e);
	let p = [];
	for (let t of e) {
		v$2(t.mode[0], 4, p), v$2(t.numChars, w(t.mode, d), p);
		for (let e of t.getData()) p.push(e);
	}
	let m = P$1(d, t) * 8;
	v$2(0, Math.min(4, m - p.length), p), v$2(0, (8 - p.length % 8) % 8, p);
	for (let e = 236; p.length < m; e ^= 253) v$2(e, 8, p);
	let h = Array.from({ length: Math.ceil(p.length / 8) }, () => 0);
	return p.forEach((e, t) => h[t >>> 3] |= e << 7 - (t & 7)), new _$2(d, t, h, s);
}
function z(e, t) {
	let { ecc: n = `L`, boostEcc: r = !1, minVersion: i = 1, maxVersion: o = 40, maskPattern: s = -1, border: c = 1 } = t || {}, l = typeof e == `string` ? O(e) : Array.isArray(e) ? [T(e)] : void 0;
	if (!l) throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);
	let u = R(l, a$14[n], i, o, s, r), d = B({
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
	let a = e$10.Border;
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
var e$10, t$12, n$14, r$12, i$12, a$14, o$8, s$11, c$9, l$9, u$9, d$6, f$4, p$4, m$2, h$3, g$3, _$2, b$1, x$1, S$1, C$1;
var init_dist_BJrmHKyY = __esmMin((() => {
	e$10 = ((e) => (e[e.Border = -1] = `Border`, e[e.Data = 0] = `Data`, e[e.Function = 1] = `Function`, e[e.Position = 2] = `Position`, e[e.Timing = 3] = `Timing`, e[e.Alignment = 4] = `Alignment`, e))(e$10 || {});
	t$12 = [0, 1];
	n$14 = [1, 0];
	r$12 = [2, 3];
	i$12 = [3, 2];
	a$14 = {
		L: t$12,
		M: n$14,
		Q: r$12,
		H: i$12
	};
	o$8 = /^\d*$/;
	s$11 = /^[A-Z0-9 $%*+./:-]*$/;
	c$9 = `0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`;
	l$9 = 1;
	u$9 = 40;
	d$6 = 3;
	f$4 = 3;
	p$4 = 40;
	m$2 = 10;
	h$3 = [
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
	g$3 = [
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
	_$2 = class {
		constructor(e, t, n, r) {
			if (this.version = e, this.ecc = t, e < l$9 || e > u$9) throw RangeError(`Version value out of range`);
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
			for (let t = 0; t < this.size; t++) this.setFunctionModule(6, t, t % 2 == 0, e$10.Timing), this.setFunctionModule(t, 6, t % 2 == 0, e$10.Timing);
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
				o >= 0 && o < this.size && s >= 0 && s < this.size && this.setFunctionModule(o, s, a !== 2 && a !== 4, e$10.Position);
			}
		}
		drawAlignmentPattern(t, n) {
			for (let r = -2; r <= 2; r++) for (let i = -2; i <= 2; i++) this.setFunctionModule(t + i, n + r, Math.max(Math.abs(i), Math.abs(r)) !== 1, e$10.Alignment);
		}
		setFunctionModule(t, n, r, i = e$10.Function) {
			this.modules[n][t] = r, this.types[n][t] = i;
		}
		addEccAndInterleave(e) {
			let t = this.version, n = this.ecc;
			if (e.length !== P$1(t, n)) throw RangeError(`Invalid argument`);
			let r = g$3[n[0]][t], i = h$3[n[0]][t], a = Math.floor(N$1(t) / 8), o = r - a % r, s = Math.floor(a / r), c = [], l = F$1(i);
			for (let t = 0, n = 0; t < r; t++) {
				let r = e.slice(n, n + s - i + (t < o ? 0 : 1));
				n += r.length;
				let a = I$1(r, l);
				t < o && r.push(0), c.push(r.concat(a));
			}
			let u = [];
			for (let e = 0; e < c[0].length; e++) c.forEach((t, n) => {
				(e !== s - i || n >= o) && u.push(t[e]);
			});
			return u;
		}
		drawCodewords(e) {
			if (e.length !== Math.floor(N$1(this.version) / 8)) throw RangeError(`Invalid argument`);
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
				for (let a = 0; a < this.size; a++) this.modules[t][a] === n ? (r++, r === 5 ? e += d$6 : r > 5 && e++) : (this.finderPenaltyAddHistory(r, i), n || (e += this.finderPenaltyCountPatterns(i) * p$4), n = this.modules[t][a], r = 1);
				e += this.finderPenaltyTerminateAndCount(n, r, i) * p$4;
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
				for (let a = 0; a < this.size; a++) this.modules[a][t] === n ? (r++, r === 5 ? e += d$6 : r > 5 && e++) : (this.finderPenaltyAddHistory(r, i), n || (e += this.finderPenaltyCountPatterns(i) * p$4), n = this.modules[a][t], r = 1);
				e += this.finderPenaltyTerminateAndCount(n, r, i) * p$4;
			}
			for (let t = 0; t < this.size - 1; t++) for (let n = 0; n < this.size - 1; n++) {
				let r = this.modules[t][n];
				r === this.modules[t][n + 1] && r === this.modules[t + 1][n] && r === this.modules[t + 1][n + 1] && (e += f$4);
			}
			let t = 0;
			for (let e of this.modules) t = e.reduce((e, t) => e + +!!t, t);
			let n = this.size * this.size, r = Math.ceil(Math.abs(t * 20 - n * 10) / n) - 1;
			return e += r * m$2, e;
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
	x$1 = [
		1,
		10,
		12,
		14
	];
	S$1 = [
		2,
		9,
		11,
		13
	];
	C$1 = [
		4,
		8,
		16,
		16
	];
}));
// out/_astro/HandoffSheet.astro_astro_type_script_index_0_lang.BoDlzDqZ.js
var n$13 = `https://link.qi.iq/app/3488020199034012/h5/`;
var r$11 = {
	appstore: `https://apps.apple.com/iq/app/superqi/id6450545056`,
	playstore: `https://play.google.com/store/apps/details?id=iq.qicard.qipay.prod`
};
function i$11(e) {
	return e.normalize(`NFKD`).toLowerCase().replace(/[^a-z0-9]+/g, `_`).replace(/^_+|_+$/g, ``).slice(0, 40);
}
function a$13({ page: e, placement: t, locale: n, detail: r }) {
	return [
		`website`,
		t,
		e,
		r,
		n
	].filter(Boolean).map((e) => i$11(String(e))).filter(Boolean).join(`_`);
}
function o$7(e) {
	return n$13 + encodeURIComponent(`/index.html?utm_source=${a$13(e)}`);
}
function s$10(e, t) {
	let n = a$13({
		...t,
		detail: t.detail ? `${t.detail}_${e}` : e
	});
	return e === `appstore` ? `${r$11.appstore}?utm_source=${n}` : `${r$11.playstore}&utm_source=${n}&referrer=${encodeURIComponent(`utm_source=${n}`)}`;
}
function c$8(e) {
	return /^https:\/\/link\.qi\.iq\/app\/\d+\//.test(e) || /^(https:\/\/(www\.)?rahal\.net)?\/openapp\/rahal/.test(e);
}
var l$8 = document.getElementById(`handoff`);
if (l$8) {
	let n = document.body.dataset.locale || `ar`, r = document.body.dataset.page || `site`, i = (e) => l$8.querySelector(e), a = i(`#handoff-summary`), u = a.querySelector(`[data-slot]`), d = i(`#handoff-cta`), f = i(`#handoff-appstore`), p = i(`#handoff-playstore`), m = i(`.handoff-noapp`), h = i(`#handoff-qr`), g = h.querySelector(`[data-qr]`), _ = i(`.handoff-panel`), v = i(`[data-handoff-grab]`), y = () => window.matchMedia(`(prefers-reduced-motion: reduce)`).matches, b = () => window.matchMedia(`(min-width: 64rem) and (hover: hover)`).matches, x = null, S = !1, C = (e) => e.replace(/[&<>"']/g, (e) => ({
		"&": `&amp;`,
		"<": `&lt;`,
		">": `&gt;`,
		"\"": `&quot;`,
		"'": `&#39;`
	})[e]), w = (e) => C(e).replace(/([A-Za-z0-9][A-Za-z0-9 .+/@-]*[A-Za-z0-9]|[A-Za-z0-9])/g, `<bdi dir="ltr">$1</bdi>`);
	function T(t) {
		let n = (e, t = !1) => e ? `<div class="min-w-0 ${t ? `text-end` : ``}">${e.code ? `<bdi dir="ltr" class="block text-h1 font-bold leading-none">${C(e.code)}</bdi>` : ``}<span class="block truncate ${e.code ? `text-small text-mint/80` : `text-h2 font-bold`}">${w(e.name)}</span></div>` : ``, r = t.from && t.to ? `<span class="flex min-w-6 flex-1 items-center gap-1 text-volt" aria-hidden="true"><span class="h-0 flex-1 border-t-2 border-dotted border-volt/70"></span>${n$20(`plane`, `size-5 rotate-90 rtl:-rotate-90`)}<span class="h-0 flex-1 border-t-2 border-dotted border-volt/70"></span></span>` : ``, i = t.lines.map((t) => `<li class="inline-flex items-center gap-1.5">${n$20(t.icon, `size-4 text-volt`)}<span>${w(t.text)}</span></li>`).join(``), a = [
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
      <div class="ticket-stub flex shrink-0 flex-col items-center justify-center gap-3 rounded-e-card border-s-2 border-dashed border-forest/30 bg-volt text-forest" style="width:var(--stub)" aria-hidden="true">${n$20(o, `size-7`)}<span class="flex h-10 items-end gap-[3px]">${a}</span></div></div>`;
	}
	function E(t, n) {
		return `<div class="rounded-card bg-mint p-4">${n ? `<p class="mb-1 font-bold">${C(n)}</p>` : ``}
      <div class="flex items-center justify-between gap-3"><bdi dir="ltr" class="text-h1 font-bold">${C(t)}</bdi>
      <button type="button" class="btn btn-forest btn-sm" data-copy-code="${C(t)}" aria-live="polite">${n$20(`copy`, `size-4`)}<span>${C(l$8.dataset.copy || ``)}</span></button></div></div>`;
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
		let { renderSVG: n } = await o$9(async () => {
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
		}, c = o$7(i);
		d.href = c, f.href = s$10(`appstore`, i), p.href = s$10(`playstore`, i), m.open = !1, S = e.summary?.kind === `trip`;
		let h = e.summary;
		u.innerHTML = h ? h.kind === `trip` ? T(h.trip) : h.kind === `offer` ? E(h.code, h.title) : D(h.title, h.lines) : ``, a.hidden = !h, l$8.classList.remove(`is-closing`, `is-torn`), _.style.transform = ``, l$8.open || l$8.showModal(), O(c);
	}
	function A() {
		if (!l$8.open || l$8.classList.contains(`is-closing`)) return;
		let e = () => {
			l$8.classList.remove(`is-closing`), l$8.close(), x?.focus?.({ preventScroll: !0 });
		};
		if (y()) return e();
		l$8.classList.add(`is-closing`), window.setTimeout(e, 240);
	}
	document.addEventListener(`click`, (e) => {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let t = e.target?.closest?.(`a[href]`);
		if (!t || t.dataset.handoffDirect === `true` || !(t.hasAttribute(`data-handoff`) || t.dataset.handoffPage) && !c$8(t.getAttribute(`href`) ?? ``)) return;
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
	}), window.addEventListener(`rahal:handoff`, (e) => k(e.detail, document.activeElement)), l$8.addEventListener(`cancel`, (e) => {
		e.preventDefault(), A();
	}), l$8.addEventListener(`click`, (e) => {
		e.target === l$8 && A(), e.target.closest(`[data-handoff-close]`) && A();
		let t = e.target.closest(`[data-copy-code]`);
		if (t) {
			let e = t.dataset.copyCode;
			navigator.clipboard?.writeText(e).catch(() => {}), t.querySelector(`span`).textContent = l$8.dataset.copied || `✓`, t.classList.add(`scale-105`), window.setTimeout(() => t.classList.remove(`scale-105`), 160), navigator.vibrate?.(12);
		}
	}), d.addEventListener(`click`, (e) => {
		!S || y() || e.metaKey || e.ctrlKey || (e.preventDefault(), l$8.classList.add(`is-torn`), window.setTimeout(() => window.location.href = d.href, 320));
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
var e$9 = document.querySelectorAll(`[data-reveal]`);
if (`IntersectionObserver` in window && e$9.length) {
	let t = new IntersectionObserver((e) => {
		for (let n of e) n.isIntersecting && (n.target.classList.add(`is-in`), t.unobserve(n.target));
	}, { threshold: 0 });
	e$9.forEach((e) => t.observe(e));
} else e$9.forEach((e) => e.classList.add(`is-in`));
document.addEventListener(`touchstart`, () => {}, { passive: !0 });
// out/_astro/scroll.BwfEGXsh.js
var e$8 = document.documentElement;
var t$11 = 0;
var n$12 = () => {
	clearTimeout(t$11), e$8.classList.remove(`glide`);
};
var r$10 = () => {
	e$8.classList.add(`glide`), clearTimeout(t$11), t$11 = window.setTimeout(n$12, 1500);
};
addEventListener(`click`, (e) => {
	let t = e.target.closest?.(`a[href*="#"]`);
	!t || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || t.origin !== location.origin || t.pathname !== location.pathname || t.search !== location.search || t.hash.length < 2 || r$10();
}), addEventListener(`scrollend`, (e) => {
	e.target === document && n$12();
}), addEventListener(`click`, (e) => {
	let t = e.target.closest?.(`.tabbar a[href], #site-header a[href]`);
	!t || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || t.origin !== location.origin || t.pathname !== location.pathname || t.search || t.hash || t.matches(`[data-lang-link], .btn`) || (e.preventDefault(), r$10(), scrollTo({ top: 0 }));
});
var i$10 = matchMedia(`(prefers-reduced-motion: reduce)`);
var a$12 = 0;
var o$6 = () => cancelAnimationFrame(a$12);
for (let e of [
	`wheel`,
	`touchstart`,
	`pointerdown`,
	`keydown`
]) addEventListener(e, o$6, {
	passive: !0,
	capture: !0
});
var s$9 = (e) => {
	o$6();
	let t = scrollY, n = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, t + e));
	if (i$10.matches) return scrollTo({
		top: n,
		behavior: `instant`
	});
	let r = Math.min(950, 600 + Math.abs(n - t) * .7), s = 0, c = (e) => {
		s ||= e;
		let i = Math.min(1, (e - s) / r), o = i < .5 ? 4 * i ** 3 : 1 - (2 - 2 * i) ** 3 / 2;
		scrollTo({
			top: t + (n - t) * o,
			behavior: `instant`
		}), i < 1 && (a$12 = requestAnimationFrame(c));
	};
	a$12 = requestAnimationFrame(c);
};
var c$7 = (e, t, n) => {
	for (let r = document.elementFromPoint(e, t); r && r !== document.body; r = r.parentElement) {
		if (!/fixed|sticky/.test(getComputedStyle(r).position) || r.contains(n)) continue;
		let e = r.getBoundingClientRect();
		if (e.height < innerHeight / 2) return e;
	}
};
var l$7 = (e) => {
	let t = e.getBoundingClientRect();
	if (t.height < 60) return;
	let n = t.left + t.width / 2, r = 0;
	for (let t = 0, i; t < 3 && (i = c$7(n, r + 2, e)); t++) r = Math.max(r, i.bottom);
	let i = innerHeight;
	for (let t of [2, 40]) i = Math.min(i, c$7(n, innerHeight - t, e)?.top ?? innerHeight);
	let a = t.top - (r + 20), o = t.bottom - (i - 16);
	a < -8 ? s$9(a) : o > 8 && s$9(Math.min(a, o));
};
addEventListener(`click`, (e) => {
	let t = e.target, n = t.closest?.(`label`), r = n?.control;
	if (n && r && !r.disabled && !e.defaultPrevented && /^(radio|checkbox)$/.test(r.type) && !t.closest(`a, button, input, select, textarea`)) {
		e.preventDefault(), r.focus({ preventScroll: !0 }), r.click();
		for (let e = n.parentElement; e && e !== document.body; e = e.parentElement) {
			let t = getComputedStyle(e);
			if (t.position === `fixed` || /auto|scroll/.test(t.overflowY) && e.scrollHeight > e.clientHeight) return;
		}
		requestAnimationFrame(() => n.isConnected && l$7(n));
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
var u$8 = document.querySelector(`[data-post-text], [data-read]`);
var d$5 = document.getElementById(`site-header`);
if (u$8 && d$5 && u$8.offsetHeight > innerHeight * 1.5) {
	let e = document.createElement(`i`);
	e.className = `read-line`, e.setAttribute(`aria-hidden`, `true`), d$5.append(e);
	let t = 0, n = () => {
		t = 0;
		let n = u$8.getBoundingClientRect(), r = d$5.offsetHeight;
		e.style.scale = `${Math.min(1, Math.max(0, (r - n.top) / (n.height - (innerHeight - r) * .6)))} 1`;
	}, r = () => t ||= requestAnimationFrame(n);
	addEventListener(`scroll`, r, { passive: !0 }), addEventListener(`resize`, r, { passive: !0 }), n();
}
// out/_astro/Base.astro_astro_type_script_index_0_lang.C71klpR3.js
var e$7 = `input, textarea, select, [contenteditable], [data-no-drag], .stage-btn`;
var t$10 = (e) => {
	let t = getComputedStyle(e);
	return (t.overflowX === `auto` || t.overflowX === `scroll`) && e.scrollWidth > e.clientWidth + 2 && !e.querySelector(`table`);
};
var n$11 = (e) => {
	for (let n = e; n && n !== document.body; n = n.parentElement) {
		if (n.hasAttribute(`data-no-drag`) || n.hasAttribute(`data-promo-stage`)) return null;
		if (t$10(n)) return n;
	}
	return null;
};
var r$9 = () => {
	let e = [...document.querySelectorAll(`.row-track, [data-days], .days, .chips, [data-drag]`)], n = e.map((e) => t$10(e) && !e.hasAttribute(`data-promo-stage`));
	e.forEach((e, t) => e.classList.toggle(`can-drag`, n[t]));
};
var i$9 = 0;
var a$11 = () => {
	i$9 ||= requestAnimationFrame(() => {
		i$9 = 0, r$9();
	});
};
matchMedia(`(hover: hover)`).matches && (a$11(), addEventListener(`resize`, a$11, { passive: !0 }), addEventListener(`load`, a$11));
var o$5 = null;
var s$8 = !1;
var c$6 = matchMedia(`(prefers-reduced-motion: reduce)`);
document.addEventListener(`pointerdown`, (t) => {
	if (t.pointerType !== `mouse` || t.button !== 0) return;
	let r = t.target;
	if (r.closest(e$7)) return;
	let i = n$11(r);
	i && (o$5 = {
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
	if (!o$5 || e.pointerId !== o$5.id) return;
	let t = e.clientX - o$5.x;
	if (!o$5.live) {
		if (Math.abs(t) < 6) return;
		o$5.live = !0, o$5.el.classList.add(`is-grabbing`), o$5.el.setPointerCapture(e.pointerId), getSelection()?.removeAllRanges();
	}
	let n = Math.max(1, e.timeStamp - o$5.lastT);
	o$5.v = .6 * o$5.v + .4 * ((e.clientX - o$5.lastX) / n), o$5.lastX = e.clientX, o$5.lastT = e.timeStamp, o$5.el.scrollLeft = o$5.left - t;
});
var l$6 = (e, t, n) => {
	let r = e.getBoundingClientRect(), i = t.getBoundingClientRect(), a = parseFloat(getComputedStyle(e).scrollPaddingInlineStart) || 0;
	return n ? i.right - (r.right - a) : i.left - (r.left + a);
};
var u$7 = (e) => {
	if (!o$5 || e.pointerId !== o$5.id) return;
	let t = o$5;
	if (o$5 = null, !t.live) return;
	s$8 = !0, setTimeout(() => s$8 = !1, 0), t.el.hasPointerCapture(e.pointerId) && t.el.releasePointerCapture(e.pointerId);
	let n = t.el, r = getComputedStyle(n).direction === `rtl`, i = n.scrollWidth - n.clientWidth, a = c$6.matches ? 0 : -t.v * 260, u = (e) => r ? Math.max(-i, Math.min(0, e)) : Math.max(0, Math.min(i, e)), d = u(n.scrollLeft + a);
	if (getComputedStyle(n).scrollSnapType !== `none`) {
		let e = d - n.scrollLeft, t = d, i = 1 / 0;
		for (let a of n.children) {
			if (getComputedStyle(a).position === `absolute`) continue;
			let o = u(n.scrollLeft + l$6(n, a, r)), s = Math.abs(o - (n.scrollLeft + e));
			s < i && (i = s, t = o);
		}
		d = t;
	}
	n.scrollTo({
		left: d,
		behavior: c$6.matches ? `auto` : `smooth`
	});
	let f = !1, p = () => {
		f || (f = !0, n.classList.remove(`is-grabbing`));
	};
	n.addEventListener(`scrollend`, p, { once: !0 }), setTimeout(p, 700);
};
document.addEventListener(`pointerup`, u$7), document.addEventListener(`pointercancel`, u$7), document.addEventListener(`click`, (e) => {
	s$8 && (e.preventDefault(), e.stopPropagation());
}, !0), document.addEventListener(`dragstart`, (e) => {
	n$11(e.target) && e.preventDefault();
});
// out/_astro/aqsati.Dz3alnNF.js
var e$6 = [
	3,
	5,
	10
];
var t$9 = e$6[0];
var n$10 = Math.max(...e$6);
var r$8 = (e) => Math.ceil(e / 250) * 250;
var i$8 = (e, n = t$9) => Math.min(e, r$8(e / n));
function a$10(e, t) {
	let n = [], i = e;
	for (let e = 0; e < t; e++) {
		let a = e === t - 1 ? i : Math.min(i, r$8(i / (t - e)));
		n.push(a), i -= a;
	}
	return n;
}
// out/_astro/date-locale.Ckt5HgcX.js
function e$5(e) {
	let t = e.split(`-u-`)[0], n = t.split(`-`)[0];
	return `${new Intl.DateTimeFormat(t).resolvedOptions().locale.split(`-`)[0] === n ? t : n === `ckb` ? `ar-IQ` : t}-u-nu-latn-ca-gregory`;
}
var t$8 = [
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
function n$9(n) {
	if (n.startsWith(`ckb`)) return (e) => `${e.getDate()}ی ${t$8[e.getMonth()]}ی ${e.getFullYear()}`;
	let r = new Intl.DateTimeFormat(e$5(n), {
		day: `numeric`,
		month: `long`,
		year: `numeric`
	});
	return (e) => r.format(e);
}
// out/_astro/calendar.D2XYsoRe.js
var e$4 = {
	ar: {
		start: 6,
		days: [
			`أحد`,
			`إثنين`,
			`ثلاثاء`,
			`أربعاء`,
			`خميس`,
			`جمعة`,
			`سبت`
		]
	},
	en: {
		start: 6,
		days: [
			`Sun`,
			`Mon`,
			`Tue`,
			`Wed`,
			`Thu`,
			`Fri`,
			`Sat`
		]
	},
	ku: {
		start: 6,
		days: [
			`یەک`,
			`دوو`,
			`سێ`,
			`چوار`,
			`پێنج`,
			`هەینی`,
			`شەممە`
		],
		full: [
			`یەکشەممە`,
			`دووشەممە`,
			`سێشەممە`,
			`چوارشەممە`,
			`پێنجشەممە`,
			`هەینی`,
			`شەممە`
		]
	}
};
var t$7 = (t) => {
	let n = t.toLowerCase().split(`-`)[0];
	return e$4[n === `en` ? `en` : n === `ku` || n === `ckb` ? `ku` : `ar`];
};
var n$8 = (e) => t$7(e).start;
var i$7 = (e, t) => (e.getDay() - t + 7) % 7;
var s$7 = (e) => {
	let { start: n, days: r } = t$7(e);
	return r.map((e, t) => r[(n + t) % 7]);
};
// out/_astro/day-price.e6v3ejY6.js
var e$3 = [
	{
		code: `BGW`,
		at: [44.23, 33.26],
		factor: 1
	},
	{
		code: `EBL`,
		at: [43.96, 36.24],
		factor: 1.04
	},
	{
		code: `BSR`,
		at: [47.66, 30.55],
		factor: 1.03
	},
	{
		code: `NJF`,
		at: [44.4, 31.99],
		factor: 1.02
	}
];
var t$6 = [
	`BGW`,
	`EBL`,
	`BSR`,
	`NJF`
];
var n$7 = [
	{
		code: `IST`,
		guide: `turkiye`,
		at: [28.98, 41.01],
		fare: 42e4,
		direct: t$6
	},
	{
		code: `DXB`,
		guide: `united-arab-emirates`,
		at: [55.27, 25.2],
		fare: 33e4,
		direct: t$6
	},
	{
		code: `CAI`,
		guide: `egypt`,
		at: [31.24, 30.04],
		fare: 46e4,
		direct: [`BGW`, `EBL`]
	},
	{
		code: `BEY`,
		guide: `lebanon`,
		at: [35.5, 33.89],
		fare: 3e5,
		direct: t$6
	},
	{
		code: `AMM`,
		guide: `jordan`,
		at: [35.93, 31.95],
		fare: 28e4,
		direct: [
			`BGW`,
			`EBL`,
			`BSR`
		]
	},
	{
		code: `DOH`,
		guide: `qatar`,
		at: [51.53, 25.29],
		fare: 36e4,
		direct: t$6
	},
	{
		code: `BAH`,
		guide: `bahrain`,
		at: [50.59, 26.23],
		fare: 34e4,
		direct: [`BGW`, `NJF`]
	},
	{
		code: `IKA`,
		guide: `iran`,
		at: [51.39, 35.69],
		fare: 26e4,
		direct: [
			`BGW`,
			`BSR`,
			`NJF`
		]
	},
	{
		code: `TBS`,
		guide: `georgia`,
		at: [44.78, 41.72],
		fare: 39e4,
		direct: [`BGW`, `EBL`]
	},
	{
		code: `GYD`,
		guide: `azerbaijan`,
		at: [49.87, 40.41],
		fare: 41e4,
		direct: [`BGW`]
	},
	{
		code: `KUL`,
		guide: `malaysia`,
		at: [101.69, 3.14],
		fare: 98e4,
		direct: []
	},
	{
		code: `BKK`,
		guide: `thailand`,
		at: [100.5, 13.76],
		fare: 105e4,
		direct: []
	},
	{
		code: `DPS`,
		guide: `indonesia`,
		at: [115.22, -8.65],
		fare: 135e4,
		direct: []
	},
	{
		code: `MLE`,
		guide: `maldives`,
		at: [73.51, 4.18],
		fare: 115e4,
		direct: []
	},
	{
		code: `LHR`,
		guide: `united-kingdom`,
		at: [-.13, 51.51],
		fare: 125e4,
		direct: []
	}
];
var r$7 = [
	{
		air: `iraqi-airways`,
		out: {
			dep: `07:40`,
			dur: 185,
			stops: 0,
			via: ``
		},
		back: {
			dep: `12:10`,
			dur: 180,
			stops: 0,
			via: ``
		},
		price: 298e3,
		bag: 23,
		cabin: 7,
		seat: `fee`,
		meal: !0
	},
	{
		air: `turkish-airlines`,
		out: {
			dep: `03:15`,
			dur: 190,
			stops: 0,
			via: ``
		},
		back: {
			dep: `19:55`,
			dur: 185,
			stops: 0,
			via: ``
		},
		price: 365e3,
		bag: 30,
		cabin: 7,
		seat: `free`,
		meal: !0
	},
	{
		air: `flydubai`,
		out: {
			dep: `10:05`,
			dur: 395,
			stops: 1,
			via: `DXB`
		},
		back: {
			dep: `08:30`,
			dur: 410,
			stops: 1,
			via: `DXB`
		},
		price: 229e3,
		bag: 20,
		cabin: 7,
		seat: `fee`,
		meal: !1
	},
	{
		air: `pegasus`,
		out: {
			dep: `13:30`,
			dur: 200,
			stops: 0,
			via: ``
		},
		back: {
			dep: `06:45`,
			dur: 195,
			stops: 0,
			via: ``
		},
		price: 274e3,
		bag: 20,
		cabin: 7,
		seat: `fee`,
		meal: !1
	},
	{
		air: `qatar-airways`,
		out: {
			dep: `16:50`,
			dur: 430,
			stops: 1,
			via: `DOH`
		},
		back: {
			dep: `14:20`,
			dur: 445,
			stops: 1,
			via: `DOH`
		},
		price: 412e3,
		bag: 30,
		cabin: 7,
		seat: `free`,
		meal: !0
	},
	{
		air: `royal-jordanian`,
		out: {
			dep: `19:20`,
			dur: 350,
			stops: 1,
			via: `AMM`
		},
		back: {
			dep: `10:40`,
			dur: 365,
			stops: 1,
			via: `AMM`
		},
		price: 287e3,
		bag: 23,
		cabin: 7,
		seat: `free`,
		meal: !0
	},
	{
		air: `fly-baghdad`,
		out: {
			dep: `21:45`,
			dur: 195,
			stops: 0,
			via: ``
		},
		back: {
			dep: `02:30`,
			dur: 190,
			stops: 0,
			via: ``
		},
		price: 262e3,
		bag: 23,
		cabin: 7,
		seat: `fee`,
		meal: !1
	},
	{
		air: `emirates`,
		out: {
			dep: `00:40`,
			dur: 520,
			stops: 1,
			via: `DXB`
		},
		back: {
			dep: `22:15`,
			dur: 505,
			stops: 1,
			via: `DXB`
		},
		price: 455e3,
		bag: 30,
		cabin: 10,
		seat: `free`,
		meal: !0
	}
];
var i$6 = {
	5: {
		prices: [
			185e3,
			24e4,
			31e4,
			205e3,
			265e3,
			22e4,
			29e4,
			198e3
		],
		tax: 12
	},
	4: {
		prices: [
			112e3,
			135e3,
			98e3,
			124e3
		],
		tax: 10
	},
	3: {
		prices: [
			68e3,
			54e3,
			74e3
		],
		tax: 8
	},
	0: {
		prices: [
			112e3,
			98e3,
			68e3,
			84e3,
			135e3,
			61e3,
			104e3,
			54e3
		],
		tax: 10
	}
};
var a$9 = [
	{
		free: !0,
		bf: !0
	},
	{
		free: !0,
		bf: !1
	},
	{
		free: !1,
		bf: !0
	},
	{
		free: !1,
		bf: !0
	},
	{
		free: !0,
		bf: !0
	},
	{
		free: !0,
		bf: !1
	},
	{
		free: !0,
		bf: !0
	},
	{
		free: !1,
		bf: !0
	}
];
var o$4 = [
	{
		gb: 1,
		days: 7,
		price: 6e3
	},
	{
		gb: 3,
		days: 7,
		price: 1e4
	},
	{
		gb: 3,
		days: 15,
		price: 13e3
	},
	{
		gb: 5,
		days: 15,
		price: 16e3
	},
	{
		gb: 5,
		days: 30,
		price: 19e3
	},
	{
		gb: 10,
		days: 30,
		price: 29e3
	},
	{
		gb: 20,
		days: 30,
		price: 45e3
	},
	{
		gb: 0,
		days: 7,
		price: 39e3
	},
	{
		gb: 0,
		days: 15,
		price: 62e3
	},
	{
		gb: 0,
		days: 30,
		price: 98e3
	}
];
var s$6 = {
	EU: [
		{
			gb: 3,
			days: 7,
			price: 18e3
		},
		{
			gb: 5,
			days: 15,
			price: 25e3
		},
		{
			gb: 10,
			days: 30,
			price: 39e3
		},
		{
			gb: 20,
			days: 30,
			price: 59e3
		},
		{
			gb: 0,
			days: 15,
			price: 89e3
		}
	],
	GCC: [
		{
			gb: 3,
			days: 7,
			price: 15e3
		},
		{
			gb: 5,
			days: 15,
			price: 21e3
		},
		{
			gb: 10,
			days: 30,
			price: 34e3
		},
		{
			gb: 0,
			days: 15,
			price: 79e3
		}
	],
	MENA: [
		{
			gb: 3,
			days: 7,
			price: 17e3
		},
		{
			gb: 5,
			days: 15,
			price: 24e3
		},
		{
			gb: 10,
			days: 30,
			price: 37e3
		},
		{
			gb: 20,
			days: 30,
			price: 57e3
		}
	],
	CAU: [
		{
			gb: 3,
			days: 7,
			price: 14e3
		},
		{
			gb: 5,
			days: 15,
			price: 2e4
		},
		{
			gb: 10,
			days: 30,
			price: 32e3
		}
	],
	ASIA: [
		{
			gb: 3,
			days: 7,
			price: 16e3
		},
		{
			gb: 5,
			days: 15,
			price: 23e3
		},
		{
			gb: 10,
			days: 30,
			price: 36e3
		},
		{
			gb: 20,
			days: 30,
			price: 55e3
		}
	],
	AFRICA: [
		{
			gb: 3,
			days: 7,
			price: 2e4
		},
		{
			gb: 5,
			days: 15,
			price: 28e3
		},
		{
			gb: 10,
			days: 30,
			price: 44e3
		}
	],
	AMERICAS: [
		{
			gb: 3,
			days: 7,
			price: 19e3
		},
		{
			gb: 5,
			days: 15,
			price: 27e3
		},
		{
			gb: 10,
			days: 30,
			price: 42e3
		},
		{
			gb: 20,
			days: 30,
			price: 62e3
		}
	],
	GLOBAL: [
		{
			gb: 1,
			days: 7,
			price: 15e3
		},
		{
			gb: 3,
			days: 15,
			price: 29e3
		},
		{
			gb: 5,
			days: 30,
			price: 45e3
		},
		{
			gb: 10,
			days: 30,
			price: 69e3
		}
	]
};
[...o$4.map((e) => ({
	...e,
	region: ``
})), ...Object.entries(s$6).flatMap(([e, t]) => t.map((t) => ({
	...t,
	region: e
})))];
var c$5 = (e) => {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0) % 1e4 / 1e4;
};
var l$5 = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`;
var u$6 = (e) => {
	let t = e ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(e) : null;
	return t ? new Date(+t[1], t[2] - 1, +t[3]) : null;
};
var d$4 = Math.min(...r$7.map((e) => e.price));
function f$3(t, r) {
	let i = n$7.find((e) => e.code === r) ?? n$7.find((e) => e.code === t), a = e$3.find((e) => e.code === t) ?? e$3.find((e) => e.code === r);
	return (i?.fare ?? 4e5) / d$4 * (a?.factor ?? 1);
}
function p$3(e, t = ``) {
	let n = e.getDay(), r = n === 4 || n === 5 ? .09 : n === 2 || n === 3 ? -.04 : 0, i = e.getMonth() === 11 && e.getDate() >= 20 ? .1 : 0, a = Math.max(0, Math.min(1, (e.getTime() - Date.now()) / 10368e6)), o = .84 + c$5(`${t}|${l$5(e)}`) * .3 + r + i - a * .06, [s, u] = t.split(`-`);
	return u ? o * f$3(s, u) : o;
}
var m$1 = (e) => Math.round(e / 1e3) * 1e3;
// out/_astro/digits.D4WtvqPM.js
var e$2 = (e) => e.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (e) => String(e.charCodeAt(0) & 15));
// out/_astro/names.CPHT19_u.js
var t$5 = /^[A-Za-z][A-Za-z' -]{0,39}$/;
var n$6 = (e) => e.toUpperCase().replace(/\s+/g, ` `).trim();
var r$6 = (e) => t$5.test(e);
var i$5 = (t) => e$2(t).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, ``).trim();
var a$8 = (e) => i$5(e).replace(/\s/g, ``).toUpperCase();
var o$3 = (e) => /^(?=.*\d)[A-Z0-9]{6,9}$/.test(a$8(e));
var s$5 = (e) => /(?![A-Za-z])\p{L}/u.test(e);
// out/_astro/checks.Tog0WGFP.js
function a$7(e) {
	let n = i$5(e).replace(/[\s().-]/g, ``);
	return /^(?:(?:\+|00)?964)?0?7\d{9}$/.test(n) || /^(?:\+|00)(?!964)[1-9]\d{6,14}$/.test(n);
}
var o$2 = (e) => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(e.trim());
function s$4(e, t) {
	let n = t.getMonth() < e.getMonth() || t.getMonth() === e.getMonth() && t.getDate() < e.getDate();
	return t.getFullYear() - e.getFullYear() - +!!n;
}
var c$4 = (e, t) => t === `infant` ? e >= 0 && e < 2 : t === `child` ? e >= 2 && e < 12 : e >= 12;
var l$4 = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate());
function u$5(t, u, d) {
	let f = u.trim();
	if (!f) return `required`;
	if (t === `first` || t === `last`) return r$6(n$6(f)) ? null : `name`;
	if (t === `phone`) return a$7(f) ? null : `phone`;
	if (t === `email`) return o$2(f) ? null : `email`;
	if (t === `passport`) return o$3(f) ? null : `passport`;
	if (t === `expiry`) {
		let e = u$6(f);
		return e && e > l$4(d.last) ? null : `expiry`;
	}
	if (t === `dob`) {
		let e = u$6(f);
		return e && e < l$4(d.now ?? /* @__PURE__ */ new Date()) && c$4(s$4(e, d.travel), d.type) ? null : `age`;
	}
	return null;
}
var d$3 = (e) => e < 2 ? `infant` : e < 12 ? `child` : `adult`;
// out/_astro/traveller-meta.B3jOJ1oR.js
var c$3 = (document.documentElement.lang || `ar`).split(`-`)[0];
var l$3 = e$5(c$3 === `en` ? `en-GB` : c$3 === `ckb` || c$3 === `ku` ? `ckb-IQ` : `ar-IQ`);
var u$4 = {
	ar: {
		pick: `اختار التاريخ`,
		prev: `الشهر السابق`,
		next: `الشهر التالي`,
		month: `الشهر`,
		year: `السنة`,
		clear: `امسح`,
		close: `سكّر`
	},
	en: {
		pick: `Select date`,
		prev: `Previous month`,
		next: `Next month`,
		month: `Month`,
		year: `Year`,
		clear: `Clear`,
		close: `Close`
	},
	ckb: {
		pick: `بەروار هەڵبژێرە`,
		prev: `مانگی پێشوو`,
		next: `مانگی داهاتوو`,
		month: `مانگ`,
		year: `ساڵ`,
		clear: `سڕینەوە`,
		close: `داخستن`
	}
}[c$3 === `en` ? `en` : c$3 === `ckb` || c$3 === `ku` ? `ckb` : `ar`];
var d$2 = new Intl.DateTimeFormat(l$3, {
	day: `numeric`,
	month: `long`,
	year: `numeric`
});
var f$2 = new Intl.DateTimeFormat(l$3, { month: `long` });
var p$2 = new Intl.DateTimeFormat(l$3, {
	weekday: `long`,
	day: `numeric`,
	month: `long`,
	year: `numeric`
});
var m = new Intl.NumberFormat(`${l$3.split(`-u-`)[0]}-u-nu-latn`, { useGrouping: !1 });
var h$2 = n$8(c$3);
var g$2 = (t, n) => `<svg viewBox="0 0 256 256" class="${n}" fill="currentColor" aria-hidden="true"><path d="${r$17(t)}"/></svg>`;
var _$1 = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`;
var v$1 = (e) => {
	let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
	return t ? new Date(+t[1], t[2] - 1, +t[3], 12) : null;
};
var y = /* @__PURE__ */ new Date();
y.setHours(12, 0, 0, 0);
var b = null;
document.addEventListener(`pointerdown`, (e) => {
	b && !e.target.closest(`[data-date-field]`) && b();
}), document.querySelectorAll(`[data-date-field]`).forEach((e, t) => {
	let r = e.querySelector(`[data-date-input]`), a = e.dataset.range === `past`, o = a ? new Date(y.getFullYear() - 110, 0, 1, 12) : y, s = a ? y : new Date(y.getFullYear() + 20, 11, 31, 12);
	r.readOnly = !0, r.placeholder = u$4.pick, r.setAttribute(`role`, `combobox`), r.setAttribute(`aria-haspopup`, `dialog`), r.setAttribute(`aria-expanded`, `false`);
	let l = document.createElement(`div`);
	l.className = `dp-panel`, l.hidden = !0, l.setAttribute(`role`, `dialog`), l.setAttribute(`aria-label`, e.querySelector(`label`)?.textContent || u$4.pick);
	let x = `dp-${t}`;
	l.id = x, r.setAttribute(`aria-controls`, x), e.append(l);
	let S = new Date(a ? y.getFullYear() - 30 : y.getFullYear(), y.getMonth(), 1, 12), C = `days`, w = () => v$1(r.dataset.iso || ``);
	function T(e) {
		r.dataset.iso = e ? _$1(e) : ``, r.value = e ? d$2.format(e) : ``, r.dispatchEvent(new Event(`input`, { bubbles: !0 }));
	}
	function E() {
		let e = S.getFullYear(), t = S.getMonth(), r = w(), d = i$7(new Date(e, t, 1, 12), h$2), v = new Date(e, t + 1, 0).getDate(), b = s$7(c$3), x = new Date(e, t, 0, 12) < o, T = new Date(e, t + 1, 1, 12) > s, E = ``;
		for (let e = 0; e < d; e++) E += `<span></span>`;
		for (let n = 1; n <= v; n++) {
			let i = new Date(e, t, n, 12), a = i < o || i > s, c = r && _$1(r) === _$1(i), l = _$1(i) === _$1(y);
			E += `<button type="button" class="dp-day${c ? ` is-sel` : ``}${l ? ` is-today` : ``}" data-d="${_$1(i)}"${a ? ` disabled` : ``}${c ? ` aria-pressed="true"` : ``} aria-label="${p$2.format(i)}">${m.format(n)}</button>`;
		}
		let D = () => Array.from({ length: 12 }, (t, n) => ({
			v: n,
			text: f$2.format(new Date(2024, n, 1, 12)),
			off: new Date(e, n + 1, 0, 12) < o || new Date(e, n, 1, 12) > s
		})), O = () => Array.from({ length: s.getFullYear() - o.getFullYear() + 1 }, (e, t) => ({
			v: o.getFullYear() + t,
			text: m.format(o.getFullYear() + t),
			off: !1
		})), k = C === `year` ? e : t, A = (e, t) => `<button type="button" class="dp-sel" data-mode="${e}" aria-expanded="${C === e}" aria-label="${u$4[e]}: ${t}">${t}${g$2(`chevronDown`, `size-4`)}</button>`;
		l.innerHTML = `
      <div class="dp-head">
        <button type="button" class="dp-arrow" data-nav="-1" aria-label="${u$4.prev}"${x || C !== `days` ? ` disabled` : ``}>${g$2(`chevronBack`, `size-5 rtl:-scale-x-100`)}</button>
        ${A(`month`, f$2.format(new Date(2024, t, 1, 12)))}${A(`year`, m.format(e))}
        <button type="button" class="dp-arrow" data-nav="1" aria-label="${u$4.next}"${T || C !== `days` ? ` disabled` : ``}>${g$2(`chevronBack`, `size-5 -scale-x-100 rtl:scale-x-100`)}</button>
      </div>
      ${C === `days` ? `<div class="dp-grid">${b.map((e) => `<span class="dp-wd" aria-hidden="true">${e}</span>`).join(``)}${E}</div>` : `<div class="dp-pick is-${C}" role="listbox" aria-label="${u$4[C]}">${(C === `year` ? O() : D()).map((e) => `<button type="button" class="dp-opt" role="option" data-v="${e.v}" aria-selected="${e.v === k}" tabindex="${e.v === k ? 0 : -1}"${e.off ? ` disabled` : ``}>${e.text}</button>`).join(``)}</div>`}
      <div class="dp-foot"><button type="button" class="dp-link" data-clear>${u$4.clear}</button><button type="button" class="dp-link" data-close>${u$4.close}</button></div>`;
	}
	function D(e) {
		let t = C;
		if (C = e, E(), requestAnimationFrame(k), C === `days`) return l.querySelector(`[data-mode="${t}"]`)?.focus({ preventScroll: !0 });
		let n = l.querySelector(`.dp-pick`), r = n.querySelector(`[aria-selected="true"]`);
		n.scrollTop = r.offsetTop - (n.clientHeight - r.offsetHeight) / 2, r.focus({ preventScroll: !0 });
	}
	function O(t) {
		if (t) {
			C = `days`, b && b !== A && b();
			let e = w();
			e && (S = new Date(e.getFullYear(), e.getMonth(), 1, 12)), E(), b = A;
		} else b === A && (b = null);
		l.hidden = !t, e.classList.toggle(`is-open`, t), r.setAttribute(`aria-expanded`, String(t)), t && (l.querySelector(`.dp-day.is-sel, .dp-day.is-today:not(:disabled)`) ?? l.querySelector(`[data-mode="year"]`))?.focus({ preventScroll: !0 }), t && requestAnimationFrame(k);
	}
	function k() {
		if (l.closest(`dialog [data-body]`)) {
			l.scrollIntoView({
				block: `nearest`,
				behavior: matchMedia(`(prefers-reduced-motion: reduce)`).matches ? `auto` : `smooth`
			});
			return;
		}
		let e = l.getBoundingClientRect(), t = document.querySelector(`.mbar`), n = window.innerHeight - (t && getComputedStyle(t).display !== `none` ? t.offsetHeight : 0) - 12, r = e.bottom - n;
		r > 0 && window.scrollBy({
			top: Math.min(r, e.top - 80),
			behavior: matchMedia(`(prefers-reduced-motion: reduce)`).matches ? `auto` : `smooth`
		});
	}
	function A() {
		O(!1);
	}
	r.addEventListener(`click`, () => O(l.hidden === !0)), r.addEventListener(`keydown`, (e) => {
		(e.key === `Enter` || e.key === ` ` || e.key === `ArrowDown`) && (e.preventDefault(), O(!0)), (e.key === `Backspace` || e.key === `Delete`) && T(null);
	}), l.addEventListener(`keydown`, (e) => {
		if (e.key === `Escape`) {
			if (e.preventDefault(), C !== `days`) return D(`days`);
			A(), r.focus();
			return;
		}
		let t = e.target.closest(`.dp-opt`);
		if (!t) return;
		let n = getComputedStyle(l).direction === `rtl` ? `ArrowLeft` : `ArrowRight`, i = n === `ArrowLeft` ? `ArrowRight` : `ArrowLeft`, a = C === `year` ? 4 : 3, o = {
			[n]: 1,
			[i]: -1,
			ArrowDown: a,
			ArrowUp: -a
		}[e.key];
		if (!o) return;
		e.preventDefault();
		let s = [...l.querySelectorAll(`.dp-opt`)], c = s[s.indexOf(t) + o];
		c && !c.disabled && (t.tabIndex = -1, c.tabIndex = 0, c.focus());
	}), l.addEventListener(`click`, (e) => {
		let t = e.target.closest(`button`);
		if (t && !t.disabled) {
			if (t.dataset.mode) return D(t.dataset.mode === C ? `days` : t.dataset.mode);
			if (t.dataset.v) return C === `year` ? S.setFullYear(+t.dataset.v) : S.setMonth(+t.dataset.v), S < new Date(o.getFullYear(), o.getMonth(), 1, 12) && (S = new Date(o.getFullYear(), o.getMonth(), 1, 12)), S > s && (S = new Date(s.getFullYear(), s.getMonth(), 1, 12)), D(`days`);
			t.dataset.nav ? (S = new Date(S.getFullYear(), S.getMonth() + +t.dataset.nav, 1, 12), E(), l.querySelector(`[data-nav="${t.dataset.nav}"]`)?.focus()) : t.dataset.d ? (T(v$1(t.dataset.d)), A(), r.focus()) : t.hasAttribute(`data-clear`) ? (T(null), E()) : t.hasAttribute(`data-close`) && (A(), r.focus());
		}
	}), r.addEventListener(`date:set`, (e) => T(v$1(e.detail)));
});
var x = (e, t) => {
	let n = e.expiry ? u$6(e.expiry) : null;
	return !!e.passport && !!n && n <= t;
};
function S(e, { types: t, w: n }, r = /* @__PURE__ */ new Date()) {
	let i = u$6(e.dob), c = i ? d$3(s$4(i, r)) : `adult`;
	return {
		kind: c,
		type: i ? t[c] : ``,
		born: e.dob.replaceAll(`-`, `/`),
		bad: x(e, r) ? n.expired : ``
	};
}
function C(e, t, n, r = /* @__PURE__ */ new Date()) {
	let i = S(t, n, r), a = (e, t) => Object.assign(document.createElement(e), { textContent: t }), o = () => {
		let e = a(`i`, `•`);
		return e.setAttribute(`aria-hidden`, `true`), e;
	};
	e.querySelector(`[data-name]`).textContent = `${t.first} ${t.last}`, e.querySelector(`[data-meta]`).replaceChildren(...i.type ? [a(`span`, i.type), o()] : [], a(`bdi`, i.born), ...i.bad ? [o(), a(`b`, i.bad)] : []);
}
// out/_astro/detail-sample.DkPSiTMe.js
var e$1 = [
	{
		id: `standard`,
		mult: 1,
		size: 24,
		guests: 2,
		beds: `double`,
		view: !1
	},
	{
		id: `twin`,
		mult: 1.08,
		size: 26,
		guests: 2,
		beds: `twin`,
		view: !1
	},
	{
		id: `deluxe`,
		mult: 1.38,
		size: 34,
		guests: 2,
		beds: `king`,
		view: !0
	},
	{
		id: `family`,
		mult: 1.72,
		size: 48,
		guests: 4,
		beds: `family`,
		view: !0
	}
];
var t$4 = (e, t) => Math.round(e.price * t.mult / 1e3) * 1e3;
var a$6 = {
	adult: 1,
	child: .75,
	infant: .1
};
// out/_astro/hotels.GHX2K27C.js
var r$5 = {
	IST: {
		centre: [28.9758, 41.0064],
		airport: [28.733, 41.2721]
	},
	DXB: {
		centre: [55.2924, 25.2647],
		airport: [55.3673, 25.252]
	},
	CAI: {
		centre: [31.2358, 30.0444],
		airport: [31.4126, 30.1146]
	},
	BEY: {
		centre: [35.4785, 33.8959],
		airport: [35.4897, 33.8215]
	},
	AMM: {
		centre: [35.9239, 31.9516],
		airport: [35.9966, 31.724]
	},
	DOH: {
		centre: [51.5264, 25.2856],
		airport: [51.6045, 25.2729]
	},
	TBS: {
		centre: [44.8015, 41.6935],
		airport: [44.9553, 41.669]
	},
	GYD: {
		centre: [49.8328, 40.3756],
		airport: [50.0442, 40.4686]
	},
	KUL: {
		centre: [101.6943, 3.1517],
		airport: [101.7057, 2.7387]
	},
	LHR: {
		centre: [-.1278, 51.5075],
		airport: [-.458, 51.4697]
	},
	BKK: {
		centre: [100.4935, 13.7525],
		airport: [100.7507, 13.6842]
	},
	BAH: {
		centre: [50.5823, 26.2235],
		airport: [50.6334, 26.2704]
	},
	AQJ: {
		centre: [35.4801, 30.3217],
		airport: [35.019, 29.6113]
	},
	DPS: {
		centre: [115.2177, -8.6654],
		airport: [115.1659, -8.7469]
	},
	IKA: {
		centre: [51.3896, 35.6892],
		airport: [51.1491, 35.4162]
	},
	MLE: {
		centre: [73.5107, 4.178],
		airport: [73.5301, 4.1941]
	}
};
var i$4 = (e) => {
	let [t, n] = e.split(`|`);
	return {
		en: t,
		ar: n ?? t
	};
};
var a$5 = Object.entries({
	IST: [
		[
			`Hilton Istanbul Bosphorus`,
			`هيلتون إسطنبول البوسفور`,
			5,
			28.98957,
			41.04452,
			`Harbiye|حربية`,
			`Taksim|تقسيم`,
			.79
		],
		[
			`Pera Palace Hotel`,
			`فندق بيرا بالاس`,
			5,
			28.97347,
			41.03104,
			`Asmalı Mescit|أسمالي مسجد`,
			`Şişhane|شيشهانة`,
			.31
		],
		[
			`Titanic City Taksim`,
			`تيتانيك سيتي تقسيم`,
			4,
			28.98401,
			41.04067,
			`Talimhane|تعليم خانة`,
			`Taksim|تقسيم`,
			.32
		],
		[
			`The Marmara Pera`,
			`ذا مرمرة بيرا`,
			4,
			28.9741,
			41.03111,
			`Asmalı Mescit|أسمالي مسجد`,
			`Şişhane|شيشهانة`,
			.34
		],
		[
			`Çırağan Palace Kempinski Istanbul`,
			`قصر شيراغان كمبنسكي إسطنبول`,
			5,
			29.01663,
			41.04444,
			`Çırağan|شيراغان`,
			`Yıldız|يلدز`,
			1.22
		],
		[
			`Hotel Gritti Pera`,
			`فندق غريتي بيرا`,
			3,
			28.97457,
			41.03022,
			`Asmalı Mescit|أسمالي مسجد`,
			`Şişhane|شيشهانة`,
			.27
		],
		[
			`Mukarnas Pera Hotel`,
			`فندق مقرنص بيرا`,
			3,
			28.97678,
			41.03376,
			`Tepebaşı|تيبي باشي`,
			`Şişhane|شيشهانة`,
			.7
		],
		[
			`Grand Hyatt Istanbul`,
			`غراند حياة إسطنبول`,
			5,
			28.98847,
			41.04101,
			`Taşkışla|تاشكيشلا`,
			`Taksim|تقسيم`,
			.41
		]
	],
	DXB: [
		[
			`Hotel Indigo Dubai Downtown`,
			`فندق إنديغو دبي داون تاون`,
			5,
			55.28677,
			25.1927,
			void 0,
			`Burj Khalifa / Dubai Mall|برج خليفة / دبي مول`,
			1.99
		],
		[
			`Fairmont Dubai`,
			`فيرمونت دبي`,
			5,
			55.28415,
			25.2265,
			`Trade Centre|المركز التجاري`,
			`World Trade Centre|المركز التجاري العالمي`,
			.21
		],
		[
			`Courtyard by Marriott World Trade Centre`,
			`كورتيارد ماريوت المركز التجاري العالمي`,
			4,
			55.2831,
			25.2282,
			`Trade Centre|المركز التجاري`,
			`World Trade Centre|المركز التجاري العالمي`,
			.43
		],
		[
			`Rove City Walk`,
			`روف سيتي ووك`,
			3,
			55.26801,
			25.20544,
			`Al Wasl|الوصل`,
			`Burj Khalifa / Dubai Mall|برج خليفة / دبي مول`,
			.47
		],
		[
			`Shangri-La Dubai`,
			`شانغريلا دبي`,
			5,
			55.27198,
			25.20814,
			`Trade Centre|المركز التجاري`,
			`Financial Centre|المركز المالي`,
			.47
		],
		[
			`Grand Mercure Business Bay`,
			`غراند ميركيور الخليج التجاري`,
			4,
			55.2748,
			25.18262,
			`Business Bay|الخليج التجاري`,
			`Business Bay|الخليج التجاري`,
			1.74
		],
		[
			`Gevora Hotel`,
			`فندق جيفورا`,
			4,
			55.27715,
			25.21237,
			`Trade Centre|المركز التجاري`,
			`Financial Centre|المركز المالي`,
			.22
		],
		[
			`Residence Inn Sheikh Zayed Road`,
			`ريزيدنس إن شارع الشيخ زايد`,
			4,
			55.27515,
			25.20948,
			`Trade Centre|المركز التجاري`,
			`Financial Centre|المركز المالي`,
			.15
		]
	],
	CAI: [
		[
			`Four Seasons Hotel Cairo at Nile Plaza`,
			`فور سيزونز القاهرة نايل بلازا`,
			5,
			31.22937,
			30.03623,
			void 0,
			`Opera|الأوبرا`,
			.76
		],
		[
			`Ramses Hilton`,
			`رمسيس هيلتون`,
			5,
			31.23183,
			30.05055,
			void 0,
			`Maspero|ماسبيرو`,
			.55
		],
		[
			`Novotel Cairo El Borg`,
			`نوفوتيل القاهرة البرج`,
			4,
			31.22661,
			30.04455,
			`Gezira|الجزيرة`,
			`Opera|الأوبرا`,
			.32
		],
		[
			`Golden Tulip Flamenco Hotel`,
			`غولدن توليب فلامنكو`,
			4,
			31.21599,
			30.06588,
			`Zamalek|الزمالك`,
			`Kit Kat|الكيت كات`,
			.31
		],
		[
			`InterContinental Cairo Semiramis`,
			`إنتركونتيننتال سميراميس القاهرة`,
			5,
			31.23226,
			30.04287,
			`Bab al-Luq|باب اللوق`,
			`Sadat|السادات`,
			.32
		],
		[
			`Cosmopolitan Hotel`,
			`فندق كوزموبوليتان`,
			3,
			31.24034,
			30.0477,
			`Bab al-Luq|باب اللوق`,
			`Mohamed Naguib|محمد نجيب`,
			.46
		],
		[
			`Cleopatra Hotel`,
			`فندق كليوباترا`,
			3,
			31.23535,
			30.0463,
			`Bab al-Luq|باب اللوق`,
			`Sadat|السادات`,
			.26
		],
		[
			`Fairmont Nile City, Cairo`,
			`فيرمونت نايل سيتي القاهرة`,
			5,
			31.22788,
			30.07195,
			void 0,
			`Safaa Hegazy|صفاء حجازي`,
			1.18
		]
	],
	BEY: [
		[
			`InterContinental Phoenicia Beirut`,
			`إنتركونتيننتال فينيسيا بيروت`,
			5,
			35.49489,
			33.90057,
			`Mina al-Husn|ميناء الحصن`
		],
		[
			`Gefinor Rotana`,
			`جفينور روتانا`,
			5,
			35.48794,
			33.8981,
			`Janbulat|جنبلاط`
		],
		[
			`Bayview Hotel Beirut`,
			`فندق بيفيو بيروت`,
			4,
			35.49106,
			33.90158,
			`Ain el-Mreisseh|عين المريسة`
		],
		[
			`35 Rooms`,
			`35 رومز`,
			4,
			35.48443,
			33.89458,
			`Hamra|الحمرا`
		],
		[
			`Radisson Blu Martinez Beirut`,
			`راديسون بلو مارتينيز بيروت`,
			5,
			35.49258,
			33.90012,
			`Qantari|القنطاري`
		],
		[
			`Midtown Hotel & Suites`,
			`فندق ميدتاون وأجنحة`,
			4,
			35.48343,
			33.8971,
			`Hamra|الحمرا`
		],
		[
			`The Parisian Hotel`,
			`فندق باريزيان`,
			4,
			35.49192,
			33.9001,
			`Ain el-Mreisseh|عين المريسة`
		],
		[
			`O Monot Boutique Hotel`,
			`فندق أو مونو`,
			5,
			35.50741,
			33.89193,
			`Saifi|الصيفي`
		]
	],
	AMM: [
		[
			`InterContinental Amman`,
			`إنتركونتيننتال عمّان`,
			5,
			35.91388,
			31.95369,
			`Jabal Amman|جبل عمّان`
		],
		[
			`Grand Hyatt Amman`,
			`غراند حياة عمّان`,
			5,
			35.90954,
			31.95584,
			`Zahran|زهران`
		],
		[
			`Toledo Amman Hotel`,
			`فندق توليدو عمّان`,
			4,
			35.91762,
			31.96078,
			`Abdali|العبدلي`
		],
		[
			`Mena Tyche Hotel Amman`,
			`فندق مينا تايكي عمّان`,
			4,
			35.89176,
			31.96303,
			`Shmeisani|الشميساني`
		],
		[
			`Four Seasons Hotel Amman`,
			`فور سيزونز عمّان`,
			5,
			35.88098,
			31.9617,
			`Umm Uthaina|أم أذينة`
		],
		[
			`Hotel Philosophy`,
			`فندق فيلوسوفي`,
			3,
			35.92887,
			31.95202,
			`Jabal Al-Weibdeh|جبل اللويبدة`
		],
		[
			`The Ritz-Carlton, Amman`,
			`الريتز كارلتون عمّان`,
			5,
			35.88193,
			31.96097,
			`Umm Uthaina|أم أذينة`
		],
		[
			`DoubleTree by Hilton Amman`,
			`دبل تري من هيلتون عمّان`,
			5,
			35.88711,
			31.94572,
			`Abdoun|عبدون`
		]
	],
	DOH: [
		[
			`Rixos Gulf Hotel Doha`,
			`ريكسوس الخليج الدوحة`,
			5,
			51.56239,
			25.28688,
			`Al Khulaifat|الخليفات`,
			`Ras Bu Abboud|راس بو عبود`,
			1.2
		],
		[
			`Marriott Marquis City Center Doha`,
			`ماريوت ماركيز سيتي سنتر الدوحة`,
			5,
			51.52812,
			25.32499,
			`Al Dafna|الدفنة`,
			`DECC|مركز المعارض`,
			.18
		],
		[
			`Hampton by Hilton Doha Old Town`,
			`هامبتون من هيلتون الدوحة القديمة`,
			3,
			51.54593,
			25.28918,
			`As Salatah|السلطة`,
			`National Museum|المتحف الوطني`,
			.61
		],
		[
			`Golden Ocean Hotel`,
			`فندق غولدن أوشن`,
			3,
			51.54451,
			25.28597,
			`As Salatah|السلطة`,
			`National Museum|المتحف الوطني`,
			.51
		],
		[
			`Four Seasons Hotel Doha`,
			`فور سيزونز الدوحة`,
			5,
			51.53919,
			25.3244,
			`West Bay|الخليج الغربي`,
			`DECC|مركز المعارض`,
			1.09
		],
		[
			`Premier Inn Doha Airport`,
			`بريمير إن مطار الدوحة`,
			3,
			51.55055,
			25.28126,
			`Umm Ghuwailina|أم غويلينا`,
			`National Museum|المتحف الوطني`,
			.4
		],
		[
			`Park Hyatt Doha`,
			`بارك حياة الدوحة`,
			5,
			51.52779,
			25.28423,
			`Msheireb|مشيرب`,
			`Msheireb|مشيرب`,
			.27
		],
		[
			`JW Marriott Marquis City Center Doha`,
			`جي دبليو ماريوت ماركيز سيتي سنتر الدوحة`,
			5,
			51.53371,
			25.32465,
			`West Bay|الخليج الغربي`,
			`DECC|مركز المعارض`,
			.55
		]
	],
	TBS: [
		[
			`The Biltmore Tbilisi`,
			`ذا بيلتمور تبليسي`,
			5,
			44.79464,
			41.70242,
			void 0,
			`Rustaveli|روستافيلي`,
			.43
		],
		[
			`Sheraton Grand Tbilisi Metechi Palace`,
			`شيراتون غراند تبليسي ميتيخي بالاس`,
			5,
			44.82331,
			41.68885,
			`Metekhi|ميتيخي`,
			`300 Aragveli|300 أراغفيلي`,
			.26
		],
		[
			`Mercure Tbilisi Old Town`,
			`ميركيور تبليسي البلدة القديمة`,
			4,
			44.81344,
			41.6885,
			`Metekhi|ميتيخي`,
			`Avlabari|أفلاباري`,
			.46
		],
		[
			`Bricks Hotel`,
			`فندق بريكس`,
			4,
			44.8134,
			41.69198,
			`Avlabari|أفلاباري`,
			`Avlabari|أفلاباري`,
			.2
		],
		[
			`The Telegraph Hotel`,
			`فندق ذا تلغراف`,
			5,
			44.79376,
			41.70295,
			void 0,
			`Rustaveli|روستافيلي`,
			.35
		],
		[
			`New Tiflis Hotel`,
			`فندق نيو تفليس`,
			4,
			44.79864,
			41.70815,
			`Chughureti|تشوغوريتي`,
			`Marjanishvili|مارجانيشفيلي`,
			.21
		],
		[
			`History of Tbilisi`,
			`فندق هيستوري أوف تبليسي`,
			3,
			44.80391,
			41.70769,
			`Chughureti|تشوغوريتي`,
			`Marjanishvili|مارجانيشفيلي`,
			.58
		],
		[
			`Holiday Inn Tbilisi`,
			`هوليداي إن تبليسي`,
			4,
			44.7777,
			41.71912,
			void 0,
			`Technical University|الجامعة التقنية`,
			.16
		]
	],
	GYD: [
		[
			`Fairmont Baku, Flame Towers`,
			`فيرمونت باكو أبراج اللهب`,
			5,
			49.82677,
			40.35944,
			void 0,
			`Icherisheher|إيتشري شهر`,
			.83
		],
		[
			`Four Seasons Hotel Baku`,
			`فور سيزونز باكو`,
			5,
			49.835,
			40.3635,
			void 0,
			`Icherisheher|إيتشري شهر`,
			.39
		],
		[
			`Holiday Inn Baku`,
			`هوليداي إن باكو`,
			4,
			49.85844,
			40.37574,
			void 0,
			`Jafar Jabbarly|جعفر جبارلي`,
			.91
		],
		[
			`Courtyard by Marriott Baku`,
			`كورتيارد ماريوت باكو`,
			4,
			49.83537,
			40.3768,
			void 0,
			`Nizami|نظامي`,
			.53
		],
		[
			`Hilton Baku`,
			`هيلتون باكو`,
			5,
			49.84959,
			40.37211,
			void 0,
			`Sahil|ساحل`,
			.43
		],
		[
			`Ibis Baku City`,
			`إيبيس باكو سيتي`,
			3,
			49.87494,
			40.38273,
			void 0,
			`Shah Ismail Khatai|شاه إسماعيل خطائي`,
			.24
		],
		[
			`Sultan Inn Boutique Hotel`,
			`فندق سلطان إن`,
			3,
			49.83632,
			40.36632,
			void 0,
			`Icherisheher|إيتشري شهر`,
			.4
		],
		[
			`JW Marriott Absheron Baku`,
			`جي دبليو ماريوت أبشرون باكو`,
			5,
			49.85651,
			40.37445,
			void 0,
			`Jafar Jabbarly|جعفر جبارلي`,
			.86
		]
	],
	KUL: [
		[
			`The Ritz-Carlton, Kuala Lumpur`,
			`الريتز كارلتون كوالالمبور`,
			5,
			101.71534,
			3.14697,
			`Bukit Bintang|بوكيت بينتانغ`,
			`Bukit Bintang|بوكيت بينتانغ`,
			.49
		],
		[
			`Grand Hyatt Kuala Lumpur`,
			`غراند حياة كوالالمبور`,
			5,
			101.71214,
			3.15361,
			`Bukit Bintang|بوكيت بينتانغ`,
			`Conlay|كونلاي`,
			.74
		],
		[
			`Concorde Hotel Kuala Lumpur`,
			`فندق كونكورد كوالالمبور`,
			4,
			101.70596,
			3.15571,
			void 0,
			`Bukit Bintang|بوكيت بينتانغ`,
			1.17
		],
		[
			`Ibis Kuala Lumpur City Centre`,
			`إيبيس كوالالمبور سيتي سنتر`,
			4,
			101.71456,
			3.16334,
			void 0,
			`Ampang Park|أمبانغ بارك`,
			.42
		],
		[
			`Banyan Tree Kuala Lumpur`,
			`بانيان تري كوالالمبور`,
			5,
			101.71384,
			3.15023,
			`Bukit Bintang|بوكيت بينتانغ`,
			`Conlay|كونلاي`,
			.5
		],
		[
			`Holiday Inn Express Kuala Lumpur City Centre`,
			`هوليداي إن إكسبرس كوالالمبور سيتي سنتر`,
			3,
			101.70866,
			3.15079,
			`Bukit Bintang|بوكيت بينتانغ`,
			`Bukit Bintang|بوكيت بينتانغ`,
			.55
		],
		[
			`InnB Park Hotel`,
			`فندق إن بي بارك`,
			3,
			101.71387,
			3.14496,
			`Bukit Bintang|بوكيت بينتانغ`,
			`Bukit Bintang|بوكيت بينتانغ`,
			.36
		],
		[
			`Park Hyatt Kuala Lumpur`,
			`بارك حياة كوالالمبور`,
			5,
			101.70083,
			3.14191,
			void 0,
			`Merdeka|مرديكا`,
			.19
		]
	],
	LHR: [
		[
			`The Londoner`,
			`ذا لندنر`,
			5,
			-.13045,
			51.50966,
			`Soho|سوهو`,
			`Leicester Square|ليستر سكوير`,
			.25
		],
		[
			`The Waldorf Hilton, London`,
			`والدورف هيلتون لندن`,
			5,
			-.11906,
			51.51279,
			`Covent Garden|كوفنت غاردن`,
			`Covent Garden|كوفنت غاردن`,
			.36
		],
		[
			`The Trafalgar St. James London`,
			`ترافالغار سانت جيمس لندن`,
			5,
			-.1295,
			51.50736,
			`St. James's|سانت جيمس`,
			`Charing Cross|تشارينغ كروس`,
			.23
		],
		[
			`The Landmark London`,
			`ذا لاندمارك لندن`,
			5,
			-.16283,
			51.5218,
			`Marylebone|مارليبون`,
			`Marylebone|مارليبون`,
			.07
		],
		[
			`The Marylebone`,
			`ذا مارليبون`,
			5,
			-.15019,
			51.51802,
			`Marylebone|مارليبون`,
			`Bond Street|بوند ستريت`,
			.45
		],
		[
			`NYX Hotel London Holborn`,
			`فندق نيكس لندن هولبورن`,
			5,
			-.12109,
			51.51936,
			`Holborn|هولبورن`,
			`Holborn|هولبورن`,
			.26
		],
		[
			`Hyatt Regency London Blackfriars`,
			`حياة ريجنسي لندن بلاكفرايرز`,
			5,
			-.10463,
			51.51228,
			`Blackfriars|بلاكفرايرز`,
			`Blackfriars|بلاكفرايرز`,
			.1
		],
		[
			`The Biltmore Mayfair`,
			`ذا بيلتمور مايفير`,
			5,
			-.15117,
			51.51057,
			`Mayfair|مايفير`,
			`Bond Street|بوند ستريت`,
			.4
		]
	],
	BKK: [
		[
			`Millennium Hilton Bangkok`,
			`ميلينيوم هيلتون بانكوك`,
			5,
			100.51097,
			13.72868,
			`Khlong San|خلونغ سان`,
			`Saphan Taksin|سافان تاكسين`,
			1.16
		],
		[
			`Novotel Bangkok Sukhumvit 20`,
			`نوفوتيل بانكوك سوخومفيت 20`,
			4,
			100.56428,
			13.73152,
			`Sukhumvit|سوخومفيت`,
			`Phrom Phong|فروم فونغ`,
			.6
		],
		[
			`Baiyoke Sky Hotel`,
			`فندق بايوك سكاي`,
			4,
			100.5404,
			13.75455,
			`Phaya Thai|فايا تاي`,
			`Phaya Thai|فايا تاي`,
			.76
		],
		[
			`The Peninsula Bangkok`,
			`ذا بينينسولا بانكوك`,
			5,
			100.51036,
			13.72322,
			`Khlong San|خلونغ سان`,
			`Saphan Taksin|سافان تاكسين`,
			.65
		],
		[
			`Park Hyatt Bangkok`,
			`بارك حياة بانكوك`,
			5,
			100.54714,
			13.7439,
			void 0,
			`Phloen Chit|بلون تشيت`,
			.22
		],
		[
			`The Okura Prestige Bangkok`,
			`ذا أوكورا بريستيج بانكوك`,
			5,
			100.54765,
			13.74261,
			void 0,
			`Phloen Chit|بلون تشيت`,
			.15
		],
		[
			`Rosewood Bangkok`,
			`روزوود بانكوك`,
			5,
			100.54899,
			13.74353,
			void 0,
			`Phloen Chit|بلون تشيت`,
			.05
		],
		[
			`Eastin Grand Hotel Phayathai`,
			`إيستن غراند فايا تاي`,
			5,
			100.53238,
			13.75679,
			`Phaya Thai|فايا تاي`,
			`Phaya Thai|فايا تاي`,
			.16
		]
	],
	BAH: [
		[
			`Hilton Bahrain`,
			`هيلتون البحرين`,
			5,
			50.60929,
			26.22351,
			`Al Fateh|الفاتح`
		],
		[
			`Downtown Rotana`,
			`داون تاون روتانا`,
			5,
			50.57683,
			26.23527
		],
		[
			`Sheraton Bahrain Hotel`,
			`شيراتون البحرين`,
			5,
			50.58348,
			26.23921,
			`Ras Rumman|رأس رمان`
		],
		[
			`Golden Tulip Bahrain`,
			`غولدن توليب البحرين`,
			5,
			50.58479,
			26.24017,
			`Ras Rumman|رأس رمان`
		],
		[
			`The Domain Bahrain`,
			`ذا دومين البحرين`,
			5,
			50.59052,
			26.24011,
			`Diplomatic Area|المنطقة الدبلوماسية`
		],
		[
			`The Westin City Centre Bahrain`,
			`ويستن سيتي سنتر البحرين`,
			5,
			50.55263,
			26.23252,
			`Seef|السيف`
		],
		[
			`The Ritz-Carlton, Bahrain`,
			`الريتز كارلتون البحرين`,
			5,
			50.53839,
			26.24416,
			`Seef|السيف`
		],
		[
			`Hilton Bahrain City Centre`,
			`هيلتون البحرين سيتي سنتر`,
			5,
			50.55558,
			26.23554,
			`Seef|السيف`
		]
	],
	AQJ: [
		[
			`Mövenpick Resort Petra`,
			`منتجع موفنبيك البتراء`,
			0,
			35.46941,
			30.32544,
			`Wadi Musa|وادي موسى`
		],
		[
			`Petra Marriott Hotel`,
			`فندق ماريوت البتراء`,
			0,
			35.46358,
			30.30459,
			`Wadi Musa|وادي موسى`
		],
		[
			`Petra Guest House`,
			`بترا جيست هاوس`,
			0,
			35.46717,
			30.3234,
			`Wadi Musa|وادي موسى`
		],
		[
			`Petra Moon Hotel`,
			`فندق بترا مون`,
			0,
			35.4691,
			30.32624,
			`Wadi Musa|وادي موسى`
		],
		[
			`Petra Palace Hotel`,
			`فندق قصر البتراء`,
			0,
			35.47197,
			30.32534,
			`Wadi Musa|وادي موسى`
		],
		[
			`La Maison`,
			`لا ميزون`,
			0,
			35.47021,
			30.32602,
			`Wadi Musa|وادي موسى`
		],
		[
			`Petra Boutique Hotel`,
			`فندق بترا بوتيك`,
			0,
			35.4713,
			30.32527,
			`Wadi Musa|وادي موسى`
		],
		[
			`Edom Hotel`,
			`فندق إيدوم`,
			0,
			35.47084,
			30.32591,
			`Wadi Musa|وادي موسى`
		]
	],
	DPS: [
		[
			`Sheraton Bali Kuta Resort`,
			`منتجع شيراتون بالي كوتا`,
			0,
			115.16952,
			-8.71774,
			`Kuta|كوتا`
		],
		[
			`Padma Resort Legian`,
			`منتجع بادما ليجيان`,
			0,
			115.16649,
			-8.70494,
			`Legian|ليجيان`
		],
		[
			`Mercure Bali Legian`,
			`ميركيور بالي ليجيان`,
			0,
			115.17289,
			-8.70797,
			`Legian|ليجيان`
		],
		[
			`Ibis Bali Kuta`,
			`إيبيس بالي كوتا`,
			0,
			115.17761,
			-8.73368,
			`Kuta|كوتا`
		],
		[
			`Four Points by Sheraton Bali, Kuta`,
			`فور بوينتس شيراتون بالي كوتا`,
			0,
			115.17188,
			-8.71391,
			`Legian|ليجيان`
		],
		[
			`Holiday Inn Resort Baruna Bali`,
			`منتجع هوليداي إن بارونا بالي`,
			0,
			115.16347,
			-8.73675,
			`Tuban|توبان`
		],
		[
			`Ibis Styles Bali Legian`,
			`إيبيس ستايلز بالي ليجيان`,
			0,
			115.16862,
			-8.70362,
			`Legian|ليجيان`
		],
		[
			`Fairfield by Marriott Bali Legian`,
			`فيرفيلد ماريوت بالي ليجيان`,
			0,
			115.17135,
			-8.6995,
			`Legian|ليجيان`
		]
	],
	IKA: [
		[
			`Espinas International Hotel`,
			`فندق إسبيناس الدولي`,
			0,
			51.40145,
			35.70934,
			`Keshavarz|كشاورز`,
			`Vali-e Asr Square|ساحة ولي عصر`,
			.56
		],
		[
			`Laleh Hotel`,
			`فندق لاله`,
			0,
			51.39373,
			35.71523,
			`Fatemi|فاطمي`,
			`Kargar|كارغر`,
			.38
		],
		[
			`Tehran Homa Hotel`,
			`فندق هما طهران`,
			0,
			51.40525,
			35.76193,
			`Vanak|ونك`,
			`Shahid Haghani|الشهيد حقاني`,
			1.97
		],
		[
			`Parsian Enghelab Hotel`,
			`فندق بارسيان انقلاب`,
			0,
			51.40864,
			35.7069,
			`Vali-e Asr|ولي عصر`,
			`Vali-e Asr Square|ساحة ولي عصر`,
			.54
		],
		[
			`Simorgh Hotel`,
			`فندق سيمرغ`,
			0,
			51.41193,
			35.73144,
			`Yusef Abad|يوسف آباد`,
			`Mirza-ye Shirazi|ميرزا الشيرازي`,
			.61
		],
		[
			`Howeyzeh Hotel`,
			`فندق هويزة`,
			0,
			51.41574,
			35.70705,
			`Vali-e Asr|ولي عصر`,
			`Ferdowsi|فردوسي`,
			.69
		],
		[
			`Atana Hotel`,
			`فندق أتانا`,
			0,
			51.40231,
			35.70649,
			void 0,
			`Teatr-e Shahr|مسرح المدينة`,
			.64
		],
		[
			`Tehran Grand Hotel 2`,
			`فندق طهران غراند 2`,
			0,
			51.41627,
			35.71128,
			`Vali-e Asr|ولي عصر`,
			`Maryam-e Moghaddas|مريم المقدسة`,
			.47
		]
	],
	MLE: [
		[
			`Hulhulé Island Hotel`,
			`فندق جزيرة هولهولي`,
			0,
			73.52612,
			4.19444,
			`Hulhulé|هولهولي`
		],
		[
			`JEN Maldives Malé`,
			`جين المالديف ماليه`,
			0,
			73.51359,
			4.17802
		],
		[
			`Maagiri Hotel`,
			`فندق ماجيري`,
			0,
			73.51709,
			4.17743
		],
		[
			`Barceló Nasandhura Malé`,
			`بارسيلو ناساندورا ماليه`,
			0,
			73.51648,
			4.17772
		],
		[
			`Somerset Inn`,
			`سومرست إن`,
			0,
			73.50541,
			4.17708
		],
		[
			`Mookai Hotel`,
			`فندق موكاي`,
			0,
			73.51701,
			4.17712
		],
		[
			`Samann Grand`,
			`سامان غراند`,
			0,
			73.51759,
			4.17581
		],
		[
			`Champa Central Hotel`,
			`فندق تشامبا سنترال`,
			0,
			73.51032,
			4.17421
		]
	]
}).flatMap(([e, t]) => t.map(([t, n, r, a, o, s, c, l]) => ({
	city: e,
	name: {
		en: t,
		ar: n
	},
	stars: r || void 0,
	at: [a, o],
	area: s ? i$4(s) : void 0,
	metro: c ? {
		...i$4(c),
		km: l
	} : void 0
})));
function o$1([e, t], [n, r]) {
	let i = Math.PI / 180, a = Math.sin((r - t) * i / 2) ** 2 + Math.cos(t * i) * Math.cos(r * i) * Math.sin((n - e) * i / 2) ** 2;
	return Math.max(.1, Math.round(12742 * Math.asin(Math.sqrt(a)) * 10) / 10);
}
var s$3 = {};
var c$2 = {};
var l$2 = a$5.map((n, i) => {
	let a = s$3[n.city] = (s$3[n.city] ?? -1) + 1, l = `${n.city}${n.stars ?? 0}`, u = c$2[l] = (c$2[l] ?? -1) + 1, { prices: d, tax: f } = i$6[n.stars ?? 0];
	return {
		...n,
		...a$9[a % a$9.length],
		n: i + 1,
		slot: a,
		price: d[u % d.length],
		tax: f,
		km: o$1(n.at, r$5[n.city].centre)
	};
});
var u$3 = (e) => l$2[e - 1];
var f$1 = (e, t) => t === `ar` ? e.name.ar : e.name.en;
// out/_astro/stars.Cn2Gd7eS.js
var t$3 = {
	ar: `{n} من {t} نجوم`,
	en: `{n} out of {t} stars`,
	ku: `{n} لە {t} ئەستێرە`
};
function n$5(n, r, i = 5) {
	let a = String(n).toLowerCase(), o = a.startsWith(`en`) ? `en` : a.startsWith(`ku`) || a.startsWith(`ckb`) ? `ku` : `ar`, s = new Intl.NumberFormat(r$15[o]);
	return t$3[o].replace(`{n}`, s.format(r)).replace(`{t}`, s.format(i));
}
// out/_astro/trip-rules.BKCBhBkS.js
var e = (e, t) => {
	let n = (e ?? ``).split(`-`);
	return t.map((e, t) => {
		let r = n[t]?.trim() ? Math.floor(Number(n[t])) : NaN;
		return Number.isFinite(r) && r >= 0 ? r : e;
	});
};
function t$2(t, n = !0) {
	let [r, i, a] = e(t, [
		1,
		0,
		0
	]), o = Math.min(9, Math.max(1, r)), s = Math.min(9 - o, i);
	return {
		adults: o,
		children: s,
		infants: Math.min(9 - o - s, n ? Math.min(a, o) : a)
	};
}
function n$4(t) {
	let [n, r, i] = e(t, [
		2,
		0,
		1
	]), a = Math.min(9, Math.max(1, n));
	return {
		adults: a,
		children: Math.min(9 - a, r),
		rooms: Math.min(9, Math.max(1, i))
	};
}
function r$4(e, t, n = /* @__PURE__ */ new Date()) {
	let r = new Date(e.getFullYear(), e.getMonth(), e.getDate() - t);
	return r < new Date(n.getFullYear(), n.getMonth(), n.getDate()) ? null : r;
}
// out/_astro/detail-common.ClJlsfLe.js
var s$2 = 864e5;
function c$1(e, t) {
	let n = /* @__PURE__ */ new Date();
	n.setHours(0, 0, 0, 0);
	let [i, c] = (e.get(`dates`) ?? ``).split(`_`), l = u$6(i) ?? new Date(n.getTime() + 7 * s$2);
	l < n && (l = new Date(n));
	let u = u$6(c), d = t !== `hotels` && (e.get(`trip`) === `oneway` || !!i && !c);
	!u && !d && (u = new Date(l.getTime() + 7 * s$2)), u && u <= l && (u = new Date(l.getTime() + s$2));
	let f = u ? Math.max(1, Math.round((u.getTime() - l.getTime()) / s$2)) : 1;
	return t === `hotels` ? {
		start: l,
		end: u,
		nights: f,
		oneway: !1,
		...n$4(e.get(`people`)),
		infants: 0
	} : {
		start: l,
		end: u,
		nights: f,
		oneway: d,
		...t$2(e.get(`people`), t === `flights`),
		rooms: 1
	};
}
var l$1 = (e, t, n) => n === `flights` && e.end && !e.oneway ? (p$3(e.start, t) + p$3(e.end, t)) / 2 : p$3(e.start, t);
function u$2(r, i) {
	let a = new Intl.NumberFormat(r), o = e$5(r), s = new Intl.DateTimeFormat(o, {
		weekday: `short`,
		day: `numeric`,
		month: `short`
	});
	return {
		num: (e) => a.format(e),
		money: (e) => `${a.format(e)} ${i}`,
		monthly: (t) => a.format(i$8(t)),
		parts: a.format(t$9),
		day: (e) => s.format(e),
		range: (e, t) => t ? s.formatRange(e, t) : s.format(e)
	};
}
var d$1 = (e, t, n) => e.querySelectorAll(t).forEach((e) => e.textContent = n);
// out/_astro/route-legs.BspBQYOK.js
var t$1 = {
	BGW: {
		at: [33.2625, 44.2346],
		tz: `Asia/Baghdad`
	},
	EBL: {
		at: [36.236, 43.9466],
		tz: `Asia/Baghdad`
	},
	BSR: {
		at: [30.5491, 47.6621],
		tz: `Asia/Baghdad`
	},
	NJF: {
		at: [31.9911, 44.405],
		tz: `Asia/Baghdad`
	},
	ISU: {
		at: [35.5605, 45.3151],
		tz: `Asia/Baghdad`
	},
	IST: {
		at: [41.2749, 28.7321],
		tz: `Europe/Istanbul`
	},
	SAW: {
		at: [40.8986, 29.3092],
		tz: `Europe/Istanbul`,
		city: `IST`
	},
	DXB: {
		at: [25.2498, 55.371],
		tz: `Asia/Dubai`
	},
	CAI: {
		at: [30.1115, 31.3967],
		tz: `Africa/Cairo`
	},
	BEY: {
		at: [33.8198, 35.4874],
		tz: `Asia/Beirut`
	},
	AMM: {
		at: [31.7226, 35.9932],
		tz: `Asia/Amman`
	},
	DOH: {
		at: [25.2731, 51.6081],
		tz: `Asia/Qatar`
	},
	TBS: {
		at: [41.6692, 44.9547],
		tz: `Asia/Tbilisi`
	},
	GYD: {
		at: [40.4728, 50.0509],
		tz: `Asia/Baku`
	},
	KUL: {
		at: [2.7456, 101.71],
		tz: `Asia/Kuala_Lumpur`
	},
	AQJ: {
		at: [29.6116, 35.0181],
		tz: `Asia/Amman`
	},
	DPS: {
		at: [-8.7484, 115.1671],
		tz: `Asia/Makassar`
	},
	LHR: {
		at: [51.4707, -.4599],
		tz: `Europe/London`
	},
	IKA: {
		at: [35.4161, 51.1522],
		tz: `Asia/Tehran`
	},
	BAH: {
		at: [26.2673, 50.6376],
		tz: `Asia/Bahrain`
	},
	BKK: {
		at: [13.6811, 100.747],
		tz: `Asia/Bangkok`
	},
	MLE: {
		at: [4.1918, 73.5291],
		tz: `Indian/Maldives`
	}
};
var n$3 = {
	"turkish-airlines": `IST`,
	pegasus: `SAW`,
	flydubai: `DXB`,
	emirates: `DXB`,
	"qatar-airways": `DOH`,
	"royal-jordanian": `AMM`
};
var r$3 = (e) => {
	let [t, n] = e.split(`:`).map(Number);
	return t * 60 + n;
};
var i$3 = (e) => `${String(Math.floor(e / 60) % 24).padStart(2, `0`)}:${String(e % 60).padStart(2, `0`)}`;
var a$4 = 40;
var o = 780;
var s$1 = (e) => e * Math.PI / 180;
function c(e, n) {
	let r = t$1[e], i = t$1[n];
	if (!r || !i) return 1600;
	let a = Math.sin(s$1(i.at[0] - r.at[0]) / 2) ** 2 + Math.cos(s$1(r.at[0])) * Math.cos(s$1(i.at[0])) * Math.sin(s$1(i.at[1] - r.at[1]) / 2) ** 2;
	return 12742 * Math.asin(Math.sqrt(a));
}
var l = (e, t) => Math.round((a$4 + c(e, t) / o * 60) / 5) * 5;
function u$1(e, n) {
	let r = t$1[e]?.tz;
	if (!r) return 180;
	let i = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate(), 12), a = Object.fromEntries(new Intl.DateTimeFormat(`en-GB`, {
		timeZone: r,
		hourCycle: `h23`,
		day: `numeric`,
		hour: `numeric`,
		minute: `numeric`
	}).formatToParts(i).map((e) => [e.type, Number(e.value)]));
	return (a.day === new Date(i).getUTCDate() ? 0 : 1) * 1440 + a.hour * 60 + a.minute - 720;
}
var d = (e, n) => (t$1[e]?.city ?? e) === (t$1[n]?.city ?? n);
function p$1(t, n) {
	let r = (e) => e === `ISU` ? `EBL` : e;
	return n$7.some((e) => e.code === n && e.direct.includes(r(t)) || e.code === t && e.direct.includes(r(n)));
}
function h$1(e, t, i, a, o) {
	let s = r$3(t.dep), c = u$1(i, o), f = u$1(a, o), m = n$3[e] ?? `DXB`;
	if (d(m, i) || d(m, a) || !(e in n$3) && p$1(i, a)) {
		let e = l(i, a), n = s + e + f - c;
		return {
			dep: t.dep,
			dur: e,
			stops: 0,
			via: ``,
			arr: n,
			wait: 0,
			segs: [{
				a: s,
				b: n,
				from: `A`,
				to: `B`,
				len: e
			}]
		};
	}
	let h = u$1(m, o), g = l(i, m), _ = l(m, a), v = 70 + (s / 5 % 10 | 0) * 5, y = g + v + _, b = s + g + h - c, x = s + y + f - c;
	return {
		dep: t.dep,
		dur: y,
		stops: 1,
		via: m,
		arr: x,
		wait: v,
		segs: [{
			a: s,
			b,
			from: `A`,
			to: `V`,
			len: g
		}, {
			a: b + v,
			b: x,
			from: `V`,
			to: `B`,
			len: _
		}]
	};
}
var g$1 = (e, t, n, r, i) => ({
	out: h$1(e.air, e.out, t, n, r),
	back: h$1(e.air, e.back, n, t, i ?? r)
});
// out/_astro/flight-legs.DDLnVTG_.js
function a$3(t, n, r = ``) {
	if (!t || (t.textContent = i$3(n), n < 1440)) return;
	let i = document.createElement(`sup`);
	r && (i.className = r), i.textContent = `+${Math.floor(n / 1440)}`, t.append(i);
}
// out/_astro/price.CorKP_H8.js
var n$2 = (e, t) => Math.round(e * t / 100 / 250) * 250;
function r$2(e, r, i) {
	let a = m$1(e * r);
	return a + n$2(a, i);
}
var i$2 = (n, r, i = a$6) => m$1(n * i[r]);
var a$2 = (t, n, r = a$6) => i$2(t, `adult`, r) * n.adults + i$2(t, `child`, r) * n.children + i$2(t, `infant`, r) * n.infants;
// out/_astro/checkout-draft.Cj61obMP.js
function t(e, t, n, r) {
	let a = new URLSearchParams(location.search), o = a.get(`draft`);
	if (!o) return -1;
	let s;
	try {
		s = JSON.parse(sessionStorage.getItem(`rahal-demo-draft`) ?? `null`);
	} catch {
		s = null;
	}
	if (s && s.ref === o) {
		let t = [...e.querySelectorAll(`[data-trav-set]`)].filter((e) => !e.hidden);
		s.trav.forEach((e, n) => {
			let r = t[n];
			if (!r) return;
			r.querySelectorAll(`input[type="radio"]`).forEach((t) => t.checked = t.value === e.title), i$1(r, `first`, e.first), i$1(r, `last`, e.last), e.dob && i$1(r, `dob`, e.dob);
			let a = r.querySelector(`[data-nat]`);
			a && e.nat && [...a.options].some((t) => t.value === e.nat) && (a.value = e.nat);
		});
		let n = e.querySelector(`[data-contact-phone]`);
		n && s.phone && !n.value && (n.value = s.phone, n.dispatchEvent(new Event(`input`, { bubbles: !0 })));
		let r = e.querySelector(`#cemail`);
		r && s.email && !r.value && (r.value = s.email, r.dispatchEvent(new Event(`input`, { bubbles: !0 })));
	}
	let c = e.querySelector(`[data-draft-note]`);
	if (c) {
		let e = JSON.parse(c.dataset.draftNote), t = Number(a.get(`was`)), i = !t || t === n ? e.same : e.changed.replace(`{was}`, r(t));
		c.textContent = `${e.kept.replace(`{ref}`, `\u2068${o}\u2069`)} ${i}`, c.hidden = !1;
	}
	return t.indexOf(a.get(`step`) ?? ``);
}
var n$1 = `rahal-demo-form`;
function r$1(e) {
	let t = [...e.querySelectorAll(`[data-trav-set]`)].filter((e) => !e.hidden), r = [...e.querySelectorAll(`[data-contact-phone], #cemail`)], a = (e, t) => {
		let n = e.querySelector(`[data-k="${t}"]`);
		return (n?.hasAttribute(`data-date-input`) ? n.dataset.iso : n?.value) ?? ``;
	};
	try {
		let e = JSON.parse(sessionStorage.getItem(n$1) ?? `null`);
		e?.trip === location.search && (e.trav.forEach((e, n) => {
			let r = t[n];
			if (!r) return;
			r.querySelectorAll(`input[type="radio"]`).forEach((t) => t.checked = t.value === e.title);
			for (let t of [
				`first`,
				`last`,
				`dob`,
				`expiry`
			]) e[t] && i$1(r, t, e[t]);
			let a = r.querySelector(`[data-nat]`);
			a && e.nat && (a.value = e.nat, a.dispatchEvent(new Event(`change`, { bubbles: !0 })));
		}), r.forEach((t) => {
			let n = t.id === `cemail` ? e.email : e.phone;
			n && (t.value = n, t.dispatchEvent(new Event(`input`, { bubbles: !0 })));
		}));
	} catch {}
	let o = 0, s = () => {
		let e = {
			trip: location.search,
			trav: t.map((e) => ({
				title: e.querySelector(`input[type="radio"]:checked`)?.value === `mrs` ? `mrs` : `mr`,
				first: a(e, `first`),
				last: a(e, `last`),
				dob: a(e, `dob`),
				expiry: a(e, `expiry`),
				nat: e.querySelector(`[data-nat]`)?.value
			})),
			phone: r.find((e) => e.id !== `cemail`)?.value ?? ``,
			email: r.find((e) => e.id === `cemail`)?.value ?? ``
		};
		try {
			sessionStorage.setItem(n$1, JSON.stringify(e));
		} catch {}
	}, c = () => {
		window.clearTimeout(o), o = window.setTimeout(s, 250);
	};
	return e.addEventListener(`input`, c), e.addEventListener(`change`, c), () => {
		window.clearTimeout(o), e.removeEventListener(`input`, c), e.removeEventListener(`change`, c);
		try {
			sessionStorage.removeItem(n$1);
		} catch {}
	};
}
function i$1(e, t, n) {
	let r = e.querySelector(`[data-k="${t}"]`);
	r && (r.hasAttribute(`data-date-input`) ? r.dispatchEvent(new CustomEvent(`date:set`, { detail: n })) : r.value = n, r.dispatchEvent(new Event(`input`, { bubbles: !0 })));
}
// out/_astro/account-store.B1CMt6R3.js
var a$1 = `rahal-demo-travellers`;
var s = [
	`IQ`,
	`TR`,
	`AE`,
	`EG`,
	`LB`,
	`JO`,
	`QA`,
	`GE`,
	`AZ`,
	`MY`,
	`TH`
];
var u = [
	{
		id: `sample-1`,
		title: `mr`,
		first: `ALI`,
		last: `HASSAN`,
		dob: `1990-04-12`,
		nat: `IQ`,
		passport: `A00000001`,
		expiry: `2031-04-12`
	},
	{
		id: `sample-2`,
		title: `mrs`,
		first: `ZAINAB`,
		last: `HASSAN`,
		dob: `1993-09-02`,
		nat: `IQ`,
		passport: `A00000002`,
		expiry: `2032-09-02`
	},
	{
		id: `sample-3`,
		title: `mr`,
		first: `YOUSIF`,
		last: `HASSAN`,
		dob: `2018-03-21`,
		nat: `IQ`,
		passport: `A00000003`,
		expiry: `2030-03-21`
	}
];
var f = /^\d{4}-\d{2}-\d{2}$/;
var p = () => Math.random().toString(36).slice(2, 10);
var h = (e) => {
	if (!e || typeof e != `object`) return null;
	let i = e, a = (e) => typeof i[e] == `string` ? i[e] : ``, o = n$6(a(`first`)), c = n$6(a(`last`));
	if (!r$6(o) || !r$6(c) || !f.test(a(`dob`))) return null;
	let l = s.includes(a(`nat`)) ? a(`nat`) : s[0], u = o$3(a(`passport`)) && f.test(a(`expiry`)) ? {
		passport: a(`passport`).toUpperCase(),
		expiry: a(`expiry`)
	} : {};
	return {
		id: a(`id`).slice(0, 24) || p(),
		title: i.title === `mrs` ? `mrs` : `mr`,
		first: o,
		last: c,
		dob: a(`dob`),
		nat: l,
		...u
	};
};
var g = () => {
	try {
		let e = sessionStorage.getItem(a$1);
		if (e === null) return u.map((e) => ({ ...e }));
		let t = JSON.parse(e);
		return Array.isArray(t) ? t.map(h).filter((e) => !!e).slice(0, 9) : [];
	} catch {
		return [];
	}
};
var _ = (e) => {
	try {
		return sessionStorage.setItem(a$1, JSON.stringify(e.slice(0, 9))), !0;
	} catch {
		return !1;
	}
};
var v = (e, t) => {
	let n = e.findIndex((e) => e.id === t.id || e.first === t.first && e.last === t.last && e.dob === t.dob);
	return n >= 0 ? e.map((e, r) => r === n ? {
		...t,
		id: e.id
	} : e) : e.length < 9 ? [...e, t] : null;
};
// out/_astro/sure.Bm9APax-.js
var n = {
	ar: {
		rest: `باقي حجزك يبقى مثل ما هو.`,
		last: `هذا آخر شي بحجزك، وبعده يصير فارغ.`,
		flight: {
			title: `تحذف الرحلة من حجزك؟`,
			yes: `احذف الرحلة`,
			no: `لا، خلّيها`
		},
		hotel: {
			title: `تحذف الفندق من حجزك؟`,
			yes: `احذف الفندق`,
			no: `لا، خلّيه`
		},
		esim: {
			title: `تحذف شريحة eSIM من حجزك؟`,
			yes: `احذف الشريحة`,
			no: `لا، خلّيها`
		},
		visa: {
			title: `تحذف التأشيرة من حجزك؟`,
			yes: `احذف التأشيرة`,
			no: `لا، خلّيها`
		},
		traveller: {
			title: `تحذف {name}؟`,
			line: `تنحذف بيانات الجواز من قائمتك همين.`,
			yes: `احذف المسافر`,
			no: `لا، رجوع`
		},
		countries: {
			title: `تحذف كل البلدان؟`,
			line: `عندك {n} مختارة، وراح تبدي من جديد.`,
			yes: `احذف الكل`,
			no: `لا، خلّيها`
		},
		data: {
			title: `تمسح بياناتك من هذا المتصفح؟`,
			line: `ينمسح المسافرون المحفوظون والإعدادات وآخر عمليات البحث، وما ترجع بعدها.`,
			yes: `امسح بياناتي`,
			no: `لا، خلّيها`
		}
	},
	en: {
		rest: `The rest of your booking stays as it is.`,
		last: `It’s the last thing in your booking. Nothing will be left after it.`,
		flight: {
			title: `Remove the flight from your booking?`,
			yes: `Remove flight`,
			no: `No, keep it`
		},
		hotel: {
			title: `Remove the hotel from your booking?`,
			yes: `Remove hotel`,
			no: `No, keep it`
		},
		esim: {
			title: `Remove the eSIM from your booking?`,
			yes: `Remove eSIM`,
			no: `No, keep it`
		},
		visa: {
			title: `Remove the visa from your booking?`,
			yes: `Remove visa`,
			no: `No, keep it`
		},
		traveller: {
			title: `Remove {name}?`,
			line: `The passport details go from your list too.`,
			yes: `Remove traveller`,
			no: `No, keep`
		},
		countries: {
			title: `Remove all countries?`,
			line: `You picked {n}, and you’d start again.`,
			yes: `Remove all`,
			no: `No, keep them`
		},
		data: {
			title: `Delete your data from this browser?`,
			line: `Saved travellers, settings and recent searches are deleted, and they can’t be brought back.`,
			yes: `Delete my data`,
			no: `No, keep it`
		}
	},
	ku: {
		rest: `باقی حجزەکەت وەک خۆی دەمێنێتەوە.`,
		last: `ئەمە دوا شتە لە حجزەکەتدا، دوای ئەوە هیچ نامێنێت.`,
		flight: {
			title: `گەشتەکە لە حجزەکەت لادەبەیت؟`,
			yes: `گەشتەکە لاببە`,
			no: `نەخێر، با بمێنێت`
		},
		hotel: {
			title: `هوتێلەکە لە حجزەکەت لادەبەیت؟`,
			yes: `هوتێلەکە لاببە`,
			no: `نەخێر، با بمێنێت`
		},
		esim: {
			title: `eSIM لە حجزەکەت لادەبەیت؟`,
			yes: `eSIM لاببە`,
			no: `نەخێر، با بمێنێت`
		},
		visa: {
			title: `ڤیزاکە لە حجزەکەت لادەبەیت؟`,
			yes: `ڤیزاکە لاببە`,
			no: `نەخێر، با بمێنێت`
		},
		traveller: {
			title: `{name} لادەبەیت؟`,
			line: `زانیاری پاسپۆرتەکەش لە لیستەکەت دەسڕێتەوە.`,
			yes: `گەشتیارەکە لاببە`,
			no: `نەخێر، با بمێنێت`
		},
		countries: {
			title: `هەموو وڵاتەکان لادەبەیت؟`,
			line: `{n} وڵاتت هەڵبژاردووە، لە سەرەتاوە دەست پێ دەکەیتەوە.`,
			yes: `هەمووی لاببە`,
			no: `نەخێر، با بمێنن`
		},
		data: {
			title: `زانیارییەکانت لەم وێبگەڕەدا دەسڕیتەوە؟`,
			line: `گەشتیارە پاشەکەوتکراوەکان، ڕێکخستنەکان و دوایین گەڕانەکانت دەسڕێنەوە و ناگەڕێنەوە.`,
			yes: `زانیارییەکانم بسڕەوە`,
			no: `نەخێر، با بمێنن`
		}
	}
};
var r = 350;
var i = (e, t, n) => {
	let r = document.createElement(e);
	return r.className = t, n !== void 0 && (r.textContent = n), r;
};
function a(a, o = {}) {
	let s = n$18(n, a$17(document.documentElement.lang || `ar`), `sure`), c = s[a], l = (e) => Object.entries(o.fill ?? {}).reduce((e, [t, n]) => e.replace(`{${t}}`, `\u2068${n}\u2069`), e), u = i(`dialog`, `sure`);
	u.setAttribute(`role`, `alertdialog`);
	let d = i(`div`, `sure-in`);
	d.tabIndex = -1;
	let f = i(`h2`, `sure-t`, l(c.title));
	f.id = `sure-t`;
	let p = i(`p`, `sure-l`, c.line ? l(c.line) : o.last ? s.last : s.rest);
	if (p.id = `sure-l`, u.setAttribute(`aria-labelledby`, f.id), u.setAttribute(`aria-describedby`, p.id), d.append(f, p), o.name) {
		let e = i(`div`, `sure-row`);
		if (o.icon) {
			let t = i(`span`, `sure-i`), n = o.icon.cloneNode(!0);
			n.removeAttribute(`id`), t.setAttribute(`aria-hidden`, `true`), t.append(n), e.append(t);
		}
		let t = i(`div`, `sure-n`);
		t.append(i(`p`, `sure-name`, o.name.trim())), o.sub?.trim() && t.append(i(`p`, `sure-sub`, o.sub.trim())), e.append(t), o.price?.trim() && e.append(i(`p`, `sure-price`, o.price.trim())), d.append(e);
	}
	let m = i(`div`, `sure-foot`), h = i(`button`, `btn btn-grey`, c.no), g = i(`button`, `btn sure-yes`, c.yes);
	return h.type = g.type = `button`, m.append(h, g), d.append(m), u.append(d), document.body.append(u), new Promise((e) => {
		let t = performance.now(), n = () => performance.now() - t > r, i = !1;
		g.addEventListener(`click`, () => {
			n() && (i = !0, u.close());
		}), h.addEventListener(`click`, () => u.close()), u.addEventListener(`click`, (e) => {
			e.target === u && n() && u.close();
		}), u.addEventListener(`close`, () => {
			e(i), setTimeout(() => u.remove(), 250);
		}, { once: !0 }), u.showModal(), d.focus({ preventScroll: !0 });
	});
}
// out/_astro/checkout.astro_astro_type_script_index_0_lang.DKxHPSEz.js
var M = {
	hotel: `addHotel`,
	flight: `addFlight`,
	esim: `addEsim`
};
var ce = 864e5;
var N = (e, t, n) => e.replace(`{${t}}`, n);
var le = (e) => `\u2068${e}\u2069`;
function ue(e, t) {
	let n = e.dataset.picks;
	if (!n) return null;
	let r = JSON.parse(n), _ = r.w, y = new URLSearchParams(location.search), S = y.get(`kind`), C = u$2(r.intl, r.currency), w = (e, t, n) => `${C.num(e)} ${e === 1 ? t : n}`, te = (t) => e.querySelectorAll(`[data-item="${t}"], [data-row="${t}"], [data-done-ico="${t}"]`), T = (e) => [
		`flight`,
		`hotel`,
		`esim`,
		`visa`
	].forEach((t) => te(t).forEach((n) => n.hidden = !e.includes(t))), E = (t) => {
		let n = e.querySelector(`[data-back-link]`);
		if (!n) return;
		let i = () => n.href = `${r.base}${t}${location.search}`;
		i();
		for (let e of [`pointerdown`, `click`]) n.addEventListener(e, i);
	}, ne = [
		`[data-trav-lead]`,
		`#h-trav`,
		`[data-step-go="travellers"] .lbl`,
		`[data-contact-lead]`
	], re = ne.map((t) => e.querySelector(t)?.textContent ?? ``), ie = (t) => {
		ne.forEach((t, n) => d$1(e, t, re[n])), e.querySelectorAll(`[data-contact-head]`).forEach((e) => e.hidden = !1);
		let n = [...e.querySelectorAll(`[data-trav-set]`)], r = t === `lead` ? [`adult`] : t === `none` ? [] : t.slice(0, 9);
		n.forEach((e, n) => {
			let i = r[n];
			if (e.dataset.pax = i ?? ``, e.hidden = !i, e.disabled = !i, !i) return;
			let a = e.querySelector(`[data-trav-name]`);
			a.textContent = n === 0 ? t === `lead` ? _.leadGuest : _.lead1 : i === `adult` ? `${_.travellerN} ${C.num(n + 1)}` : `${_.travellerN} ${C.num(n + 1)} · ${_.pax[i]}`, e.querySelector(`[data-title-row]`).hidden = i !== `adult`, e.querySelectorAll(`[data-doc]`).forEach((e) => e.hidden = t === `lead`);
		}), t === `lead` && (d$1(e, `[data-trav-lead]`, _.hotelLead), d$1(e, `#h-trav`, _.guestDetails), d$1(e, `[data-step-go="travellers"] .lbl`, _.guestStep), d$1(e, `[data-contact-lead]`, _.hotelContact)), t === `none` && (d$1(e, `[data-trav-lead]`, _.esimLead), d$1(e, `#h-trav`, _.contactOnly), d$1(e, `[data-step-go="travellers"] .lbl`, _.contactOnly), e.querySelectorAll(`[data-contact-head]`).forEach((e) => e.hidden = !0));
	}, D = (t) => {
		e.querySelectorAll(`[data-extra]`).forEach((e) => e.closest(`li`).hidden = !t.includes(e.dataset.extra)), e.querySelector(`[data-extras-part]`).hidden = !t.length;
	}, O = (e, t, n) => e.free && t !== `twin` ? r$4(n, r.freeDays) : null, k = (e) => f$1(e, a$17(document.documentElement.lang || `ar`)), A = (t, n, i, a, o, s) => {
		let c = O(t, n, i), u = t.bf || n === `family`, d = w(a, _.nights.one, _.nights.other), f = o > 1 ? ` · ${w(o, _.guests.room, _.guests.rooms)}` : ``;
		d$1(e, `[data-h-name]`, k(t)), e.querySelectorAll(`[data-h-photo] img`).forEach((e) => {
			e.removeAttribute(`srcset`), e.src = r.hotelPhotos[t.slot];
		}), d$1(e, `[data-h-sub]`, `${_.roomNames[n] ?? n}${f} · ${d} · ${u ? _.breakfast : _.roomOnly}`), d$1(e, `[data-h-row]`, `${k(t)} · ${d}`), d$1(e, `[data-h-price]`, C.money(s)), e.querySelectorAll(`[data-h-stars]`).forEach((e) => {
			e.hidden = !t.stars, e.setAttribute(`aria-label`, n$5(document.documentElement.lang, t.stars ?? 0)), [...e.children].forEach((e, n) => e.hidden = n >= (t.stars ?? 0));
		}), d$1(e, `[data-h-free-text]`, c ? N(_.freeUntil, `date`, C.day(c)) : _.noRefund), e.querySelectorAll(`[data-h-free-ico]`).forEach((e) => e.hidden = !c);
	}, ae = (t, n, i, a, o, s, c, l, u) => {
		let d = r.fares[n], f = _.fareNames[n] ?? n, g = g$1(t, i, a, o, s), v = `${_.checked} ${N(N(_.bagsN, `n`, C.num(d.bags[0])), `kg`, C.num(d.bags[1]))}${l ? ` + ${C.num(l)} ${_.extraBag}` : ``}`;
		d$1(e, `[data-f-title]`, s ? _.flightRound : _.flightOne), d$1(e, `[data-f-sub]`, `${t.name} · ${f} · ${c}`), d$1(e, `[data-f-row]`, `${t.name} · ${f}`), d$1(e, `[data-f-price]`, C.money(u));
		let y = [{
			key: `out`,
			leg: g.out,
			a: i,
			b: a,
			day: o
		}, {
			key: `back`,
			leg: g.back,
			a,
			b: i,
			day: s
		}];
		for (let t of y) e.querySelectorAll(`[data-leg="${t.key}"]`).forEach((e) => {
			e.hidden = !t.day, t.day && (d$1(e, `[data-l-date]`, C.day(t.day)), d$1(e, `[data-l-dep]`, t.leg.dep), a$3(e.querySelector(`[data-l-arr]`), t.leg.arr, `ms-0.5 text-micro font-medium`), d$1(e, `[data-l-from]`, t.a), d$1(e, `[data-l-to]`, t.b), d$1(e, `[data-l-line]`, `${t.leg.stops ? `${_.stop} · ${_.via} ${t.leg.via}` : _.direct} · ${v}`));
		});
	}, oe = (e) => {
		let t = new Intl.PluralRules(r.intl.startsWith(`en`) ? `en` : `ar`).select(e.days), n = t === `one` ? _.days.one : t === `few` ? _.days.few : _.days.many;
		return `${e.gb === 0 ? _.unlimited : le(`${C.num(e.gb)} ${_.gb}`)} · ${C.num(e.days)} ${n}`;
	}, se = (t, n, r = ``) => {
		let i = oe(t);
		if (/^[A-Z]{2}$/.test(r) && r !== `EU`) {
			let t = Object.assign(document.createElement(`img`), {
				src: `./flags/${r.toLowerCase()}.svg`,
				alt: ``,
				width: 36,
				height: 36
			});
			e.querySelector(`[data-item="esim"] .ico`)?.replaceChildren(t);
		}
		return d$1(e, `[data-e-title]`, i), d$1(e, `[data-e-sub]`, n), d$1(e, `[data-e-row]`, `${le(`eSIM`)} · ${i}`), d$1(e, `[data-e-price]`, C.money(t.price)), i;
	}, j = [], ue = (e, t, n) => [
		[`adult`, e],
		[`child`, t],
		[`infant`, n]
	].filter(([, e]) => e > 0), P = (e) => e.map(([e, t]) => `${_.pax[e]} × ${C.num(t)}`).join(` · `), fe = (e) => e.flatMap(([e, t]) => Array.from({ length: t }, () => e)), F = (e, t, n, r, i, a, o, s, c) => {
		let l = C.range(r, i);
		return {
			kind: `hotel`,
			price: s,
			pax: a,
			trav: `lead`,
			extras: c,
			title: N(_.stayIn, `city`, n),
			dates: l,
			who: `${w(a, _.guests.one, _.guests.many)} · ${w(o, _.guests.room, _.guests.rooms)}`,
			name: k(e),
			route: n,
			when: l,
			facts: { rf: O(e, t, r) ? `1` : `0` }
		};
	}, pe = (e, t, n, i, a, o, s, c, l) => {
		let u = C.range(a, o), d = (e) => s.find(([t]) => t === e)?.[1] ?? 0;
		return {
			kind: `flight`,
			price: c,
			pax: d(`adult`) + d(`child`),
			trav: fe(s),
			extras: l,
			title: N(_.tripTo, `city`, r.names[i] ?? i),
			dates: u,
			who: P(s),
			name: e,
			route: `${n} → ${i}`,
			when: u,
			facts: {
				f: t,
				x: String(s.reduce((e, [, t]) => e + t, 0))
			}
		};
	}, I = (e, t, n) => ({
		kind: `esim`,
		price: e.price,
		pax: 1,
		trav: `none`,
		extras: [],
		title: N(_.esimFor, `country`, t),
		dates: t,
		who: ``,
		name: `eSIM`,
		route: t,
		when: n,
		facts: {}
	}), me = (e) => e === `IST` ? [
		`esim`,
		`transfer`,
		`cover`
	] : [`cover`], L = null, R = null, z = (t) => {
		let n = j.some((e) => t[e.kind]) ? j.filter((e) => t[e.kind]) : j.slice(0, 1), r = n[0], i = n.find((e) => Array.isArray(e.trav));
		ie(i ? i.trav : n.some((e) => e.trav === `lead`) ? `lead` : `none`);
		let a = [...new Set(n.flatMap((e) => e.extras))].filter((e) => e !== `esim` || !n.some((e) => e.kind === `esim`));
		D(a), d$1(e, `[data-trip-title]`, r.title), d$1(e, `[data-sum-dates]`, r.dates), d$1(e, `[data-sum-who]`, r.who), d$1(e, `[data-done-name]`, r.name), d$1(e, `[data-done-route]`, r.route), d$1(e, `[data-done-dates]`, r.when), e.querySelectorAll(`[data-done-ico]`).forEach((e) => e.hidden = e.dataset.doneIco !== r.kind);
		let o = r.kind === `visa` ? _.doneSteps.hotel.slice(0, 1) : _.doneSteps[r.kind];
		return e.querySelectorAll(`[data-done-steps] > li`).forEach((e, t) => e.hidden = t >= o.length), e.querySelectorAll(`[data-done-steps] [data-step-text]`).forEach((e, t) => {
			o[t] && (e.textContent = o[t]);
		}), r.kind === `visa` && d$1(e, `[data-contact-lead]`, _.hotelContact), {
			extras: a,
			facts: r.facts,
			end: r.kind === `flight` ? R : r.kind === `hotel` ? L : null,
			route: n.find((e) => e.kind === `flight`)?.route ?? ``
		};
	}, B = (e) => j.find((t) => t.kind === e)?.price ?? 0, he = {
		flight: !0,
		hotel: !0,
		esim: !0,
		visa: !0
	}, V = () => {
		let n = r.names.IST, i = ue(2, 0, 0), a = (t) => e.querySelector(t)?.textContent?.trim() ?? ``, o = {
			title: a(`[data-trip-title]`),
			dates: a(`[data-sum-dates]`),
			when: a(`[data-done-dates]`)
		};
		return L = R = t.end, j.push({
			...pe(a(`[data-done-name]`), `standard`, `BGW`, `IST`, t.start, t.end, i, t.flight, [
				`esim`,
				`bag`,
				`seat`,
				`transfer`,
				`lounge`,
				`cover`
			]),
			...o,
			who: a(`[data-sum-who]`)
		}, {
			...F(u$3(r.sampleHotel), `standard`, n, t.start, t.end, 2, 1, t.hotel, me(`IST`)),
			dates: o.dates,
			when: o.when,
			facts: { rf: `1` }
		}), {
			flight: t.flight,
			hotel: t.hotel,
			esim: 0,
			visa: 0,
			pax: 2,
			live: z(he),
			refit: z,
			start: t.start,
			end: t.end,
			stay: t.end
		};
	};
	if (S !== `flight` && S !== `hotel` && S !== `esim` && S !== `visa`) return V();
	let H = c$1(y, S === `hotel` ? `hotels` : S === `visa` ? `visa` : `flights`), U = H.end ?? new Date(H.start.getTime() + r.bundle.onewayNights * ce), W = ``;
	if (S === `hotel`) {
		let e = Number(y.get(`hotel`)), t = u$3(e);
		if (!t) return V();
		let n = e$1.find((e) => e.id === y.get(`room`)) ?? e$1[0], o = n.id;
		W = t.city;
		let c = r.names[W] ?? W, l = r$2(t$4(t, n), l$1(H, W, `hotels`), t.tax) * H.nights * H.rooms;
		A(t, o, H.start, H.nights, H.rooms, l), E(`/hotel/${e}`), j.push(F(t, o, c, H.start, H.end, H.adults + H.children, H.rooms, l, me(W)));
	}
	if (S === `flight`) {
		let e = y.get(`flight`) ?? ``, t = r.flights.findIndex((t, n) => t.air === e || String(n + 1) === e), n = r.flights[t];
		if (!n) return V();
		let i = y.get(`from`) || `BGW`, a = y.get(`to`) || `IST`;
		W = a;
		let o = y.get(`fare`) && y.get(`fare`) in r.fares ? y.get(`fare`) : `light`, c = m$1(m$1(n.price * l$1(H, `${i}-${a}`, `flights`)) * (1 + r.fares[o].add)), l = ue(H.adults, H.children, H.infants), u = Math.max(0, Math.min(r.bag.max, Number(y.get(`bags`)) || 0)), f = a$2(c, H) + u * (H.adults + H.children) * r.bag.price;
		R = H.oneway ? null : H.end, ae(n, o, i, a, H.start, R, P(l), u, f), E(`/flight/${t + 1}`);
		let p = [
			`seat`,
			`cover`,
			...a === `IST` ? [`esim`, `transfer`] : [],
			...i === `BGW` ? [`lounge`] : []
		];
		j.push(pe(n.name, o, i, a, H.start, R, l, f, p));
	}
	if (S === `esim`) {
		let e = Number(y.get(`plan`)), t = r.plans[e - 1];
		if (!t) return V();
		let n = (y.get(`country`) ?? ``).toUpperCase(), i = t.region || (n in r.names && !(n in r.covers) ? n : `TR`), a = r.covers[i], o = r.names[i];
		W = r.hubs[i] ?? ``;
		let s = se(t, a ? `${o} · ${a}` : o, i);
		E(`/esim/plan/${e}`), j.push(I(t, o, a ? `${s} · ${a}` : s));
	}
	if (S === `visa`) {
		let t = y.get(`visa`) ?? ``, n = r.visas[t], i = n?.options[Number(y.get(`type`)) - 1];
		if (!n || !i) return V();
		let a = ue(H.adults, H.children, H.infants), o = i.price * (H.adults + H.children + H.infants), s = i.stay ? `${i.label} · ${i.stay}` : i.label;
		d$1(e, `[data-v-title]`, `${_.visa} · ${n.name}`), d$1(e, `[data-v-sub]`, `${s} · ${P(a)}`), d$1(e, `[data-v-row]`, `${_.visa} · ${n.name}`), d$1(e, `[data-v-price]`, C.money(o)), E(`/visa/${t}`), j.push({
			kind: S,
			price: o,
			pax: H.adults + H.children,
			trav: fe(a),
			extras: [],
			title: `${_.visa} · ${n.name}`,
			dates: i.label,
			who: P(a),
			name: _.visa,
			route: n.name,
			when: s,
			facts: {}
		});
	}
	let G = r.bundle, ge = H.end ? H.nights : G.onewayNights, K = y.get(`from`) || `BGW`, q = S === `hotel` ? H.rooms : Math.max(1, Math.ceil((H.adults + H.children) / G.guestsPerRoom)), J = [], Y = (e, t) => {
		j.push(t), J.push(e), te(e).forEach((t) => t.dataset.addon = M[e]);
	};
	if (W) {
		let t = u$3(Number(y.get(M.hotel)));
		if (S !== `hotel` && t?.city === W) {
			let e = r$2(t.price, p$3(H.start, W), t.tax) * ge * q;
			A(t, `standard`, H.start, ge, q, e), Y(`hotel`, F(t, `standard`, r.names[W] ?? W, H.start, U, H.adults + H.children, q, e, me(W)));
		}
		let n = r.flights.find((e) => e.air === y.get(M.flight));
		if (S !== `flight` && n && K !== W) {
			let e = {
				...H,
				end: U,
				oneway: !1
			}, t = a$2(m$1(n.price * l$1(e, `${K}-${W}`, `flights`)), H), r = ue(H.adults, H.children, H.infants);
			ae(n, `light`, K, W, H.start, U, P(r), 0, t), R = U, Y(`flight`, pe(n.name, `light`, K, W, H.start, U, r, t, [`seat`, `cover`]));
		}
		let i = r.plans[Number(y.get(M.esim)) - 1];
		if (S !== `esim` && i) {
			let e = Object.keys(r.hubs).find((e) => r.hubs[e] === W), t = (e && r.names[e]) ?? r.names[W] ?? W;
			Y(`esim`, I(i, t, se(i, t, e)));
		}
	}
	e.querySelectorAll(`[data-added]`).forEach((e) => e.hidden = !J.includes(e.closest(`[data-item]`)?.dataset.item)), T(j.map((e) => e.kind)), L = U;
	let _e = z(he);
	S === `esim` && j.length === 1 && de(e, _.esimLead, _.yourPlan);
	let ve = j.some((e) => e.kind !== `esim` && e.kind !== `visa`);
	return {
		flight: B(`flight`),
		hotel: B(`hotel`),
		esim: B(`esim`),
		visa: B(`visa`),
		pax: Math.max(...j.map((e) => e.pax)),
		live: _e,
		refit: z,
		start: ve ? H.start : null,
		end: ve ? R : null,
		stay: ve ? L : null
	};
}
function de(e, t, n) {
	let r = e.querySelector(`[data-trip-part]`), i = e.querySelector(`[data-panel="travellers"]`), a = i.querySelector(`[data-trav]`);
	d$1(i, `#h-trav`, r.querySelector(`[data-trip-title]`).textContent ?? ``), i.querySelector(`[data-trav-lead]`).hidden = !0, i.querySelectorAll(`[data-contact-head]`).forEach((e) => e.hidden = !1), d$1(i, `[data-contact-lead]`, t), r.querySelector(`[data-remove="esim"]`).hidden = !0, d$1(e, `[data-yours]`, n), e.querySelector(`[data-share-trip]`).hidden = !0;
	let o = e.querySelector(`[data-panel="pay"] .esim-need`);
	a.before(...[r.querySelector(`[data-items]`), o].filter((e) => e !== null)), a.after(...[
		`[data-signin]`,
		`[data-trip-empty]`,
		`[data-removed-tpl]`
	].map((e) => r.querySelector(e)).filter((e) => e !== null)), r.remove();
}
function P(e, t, n) {
	let r = e$2(t).trim().toUpperCase(), i = Object.hasOwn(e, r) ? e[r] : null;
	return i && (!i.from || i.from <= n) && (!i.until || n <= i.until) ? r : null;
}
var fe = (e, t) => Math.max(0, Math.min(e, t));
var F = {
	adult: [
		{
			title: `mr`,
			first: `ALI`,
			last: `HASSAN`,
			age: 36,
			day: `04-12`,
			passport: `A12345678`
		},
		{
			title: `mrs`,
			first: `ZAINAB`,
			last: `HASSAN`,
			age: 33,
			day: `09-02`,
			passport: `A87654321`
		},
		{
			title: `mr`,
			first: `OMAR`,
			last: `HASSAN`,
			age: 28,
			day: `01-17`,
			passport: `A11223344`
		},
		{
			title: `mrs`,
			first: `SARA`,
			last: `HASSAN`,
			age: 25,
			day: `06-05`,
			passport: `A22334455`
		},
		{
			title: `mr`,
			first: `KARRAR`,
			last: `HASSAN`,
			age: 41,
			day: `11-23`,
			passport: `A33445566`
		},
		{
			title: `mrs`,
			first: `HUDA`,
			last: `HASSAN`,
			age: 39,
			day: `02-08`,
			passport: `A44556677`
		},
		{
			title: `mr`,
			first: `SALIM`,
			last: `HASSAN`,
			age: 62,
			day: `07-01`,
			passport: `A55667788`
		},
		{
			title: `mrs`,
			first: `LAYLA`,
			last: `HASSAN`,
			age: 58,
			day: `10-14`,
			passport: `A66778899`
		},
		{
			title: `mr`,
			first: `AHMED`,
			last: `HASSAN`,
			age: 19,
			day: `05-30`,
			passport: `A77889911`
		}
	],
	child: [
		{
			title: `mr`,
			first: `YOUSIF`,
			last: `HASSAN`,
			age: 10,
			day: `03-21`,
			passport: `A23456789`
		},
		{
			title: `mrs`,
			first: `MARYAM`,
			last: `HASSAN`,
			age: 7,
			day: `07-08`,
			passport: `A34567891`
		},
		{
			title: `mr`,
			first: `HAIDAR`,
			last: `HASSAN`,
			age: 5,
			day: `12-02`,
			passport: `A81234567`
		},
		{
			title: `mrs`,
			first: `FATIMA`,
			last: `HASSAN`,
			age: 9,
			day: `08-19`,
			passport: `A82345671`
		},
		{
			title: `mr`,
			first: `ADAM`,
			last: `HASSAN`,
			age: 4,
			day: `01-26`,
			passport: `A83456712`
		},
		{
			title: `mrs`,
			first: `DIMA`,
			last: `HASSAN`,
			age: 6,
			day: `05-11`,
			passport: `A84567123`
		},
		{
			title: `mr`,
			first: `RAMI`,
			last: `HASSAN`,
			age: 8,
			day: `09-30`,
			passport: `A85671234`
		},
		{
			title: `mrs`,
			first: `TALA`,
			last: `HASSAN`,
			age: 3,
			day: `04-04`,
			passport: `A86712345`
		}
	],
	infant: [
		{
			title: `mrs`,
			first: `JANA`,
			last: `HASSAN`,
			age: 1,
			day: `05-01`,
			passport: `A45678912`
		},
		{
			title: `mr`,
			first: `ZAID`,
			last: `HASSAN`,
			age: 1,
			day: `05-01`,
			passport: `A45678913`
		},
		{
			title: `mrs`,
			first: `MINA`,
			last: `HASSAN`,
			age: 1,
			day: `08-15`,
			passport: `A91234567`
		},
		{
			title: `mr`,
			first: `SAIF`,
			last: `HASSAN`,
			age: 1,
			day: `02-20`,
			passport: `A92345671`
		},
		{
			title: `mrs`,
			first: `LANA`,
			last: `HASSAN`,
			age: 1,
			day: `11-09`,
			passport: `A93456712`
		},
		{
			title: `mr`,
			first: `RAYAN`,
			last: `HASSAN`,
			age: 1,
			day: `03-13`,
			passport: `A94567123`
		},
		{
			title: `mrs`,
			first: `NADA`,
			last: `HASSAN`,
			age: 1,
			day: `06-27`,
			passport: `A95671234`
		},
		{
			title: `mr`,
			first: `ANAS`,
			last: `HASSAN`,
			age: 1,
			day: `10-06`,
			passport: `A96712345`
		}
	]
};
function pe(e, { type: t, travel: n, last: r, now: i = /* @__PURE__ */ new Date() }) {
	let a = F[t], o = a[e % a.length], [s, c] = o.day.split(`-`).map(Number), l = n.getMonth() < s - 1 || n.getMonth() === s - 1 && n.getDate() < c, u = new Date(n.getFullYear() - o.age - +!!l, s - 1, c), d = new Date(i.getFullYear(), i.getMonth(), i.getDate() - 1);
	return {
		title: o.title,
		first: o.first,
		last: o.last,
		passport: o.passport,
		dob: l$5(u < d ? u : d),
		expiry: l$5(new Date(r.getFullYear() + 4, s - 1, c))
	};
}
var I = [
	`first`,
	`last`,
	`dob`,
	`passport`,
	`expiry`
];
function me(e, t) {
	let n = e.querySelector(`[data-saved]`);
	if (!n) return null;
	let i = JSON.parse(n.dataset.saved), a = new Intl.NumberFormat(i.intl), o = n.querySelector(`[data-saved-list]`), s = n.querySelector(`template`), c = [...e.querySelectorAll(`[data-trav-set]`)], l = () => c.filter((e) => !e.hidden), u = g(), d = /* @__PURE__ */ new Map(), f = (e, t) => e.querySelector(`[data-k="${t}"]`), p$7 = (e, t) => {
		let n = f(e, t);
		return n.dataset.iso ?? n.value;
	}, m = (e, t, n) => {
		let r = f(e, t);
		r.hasAttribute(`data-date-input`) ? r.dispatchEvent(new CustomEvent(`date:set`, { detail: n })) : (r.value = n, r.dispatchEvent(new Event(`input`, { bubbles: !0 })));
	}, h$6 = (e) => e.querySelector(`[data-nat]`), g$6 = (e) => !!h$6(e).closest(`[data-doc]`)?.hidden, v$5 = (e, n) => {
		let r = g$6(e), a = (r ? [`first`, `last`] : I).every((n) => !u$5(n, p$7(e, n), t(e)));
		e.classList.toggle(`is-folded`, a), e.querySelector(`[data-fold-name]`).textContent = `${n.first} ${n.last}`, e.querySelector(`[data-fold-meta]`).textContent = r ? `` : `${f(e, `dob`).value} · ${i.nat[n.nat]}`, e.querySelector(`[data-fold-doc]`).textContent = r ? `` : i.w.passport.replace(`{n}`, `\u2066${p$7(e, `passport`)}\u2069`);
	}, y = (e) => e.querySelector(`[data-save]`), ee = (e, t) => {
		e.querySelector(`[data-save-text]`).textContent = t;
	}, b = (e, t) => {
		e.querySelectorAll(`input[type="radio"]`).forEach((e) => e.checked = e.value === (t?.title ?? `mr`));
		for (let n of I) m(e, n, t?.[n] ?? ``);
		h$6(e).value = t?.nat ?? h$6(e).options[0].value, y(e).checked = !1, ee(e, t ? i.update : i.save), t ? v$5(e, t) : e.classList.remove(`is-folded`);
	}, x = (e, n) => {
		let r = u$6(e.dob), { type: i, travel: a } = t(n);
		return !!r && r <= a && c$4(s$4(r, a), i);
	}, w = (e) => {
		let t = new Set(d.values()), n = l().filter((n) => !t.has(n) && x(e, n));
		return n.find((t) => p$7(t, `first`).trim().toUpperCase() === e.first && p$7(t, `last`).trim().toUpperCase() === e.last) ?? n.find((e) => !p$7(e, `first`).trim() && !p$7(e, `last`).trim()) ?? n[0];
	}, T = () => {
		let e = l();
		n.hidden = !u.length || !e.length;
		for (let [e, t] of d) (t.hidden || !u.some((t) => t.id === e)) && d.delete(e);
		n.querySelector(`[data-saved-count]`).textContent = i.count.replace(`{n}`, a.format(d.size)).replace(`{m}`, a.format(e.length));
		let t = o.contains(document.activeElement) ? document.activeElement.dataset.id : void 0;
		o.replaceChildren(...u.map((t) => {
			let n = s.content.firstElementChild.cloneNode(!0), a = n.querySelector(`button`), o = d.has(t.id), c = e.some((e) => x(t, e));
			return a.dataset.id = t.id, a.setAttribute(`aria-checked`, String(o)), a.setAttribute(`aria-disabled`, String(!o && !w(t))), C(a, t, i), !o && !c && (a.querySelector(`[data-meta]`).textContent = i.ageOff), n;
		})), t && o.querySelector(`[data-id="${t}"]`)?.focus({ preventScroll: !0 });
	};
	return o.addEventListener(`click`, (e) => {
		let t = e.target.closest(`[data-id]`), n = u.find((e) => e.id === t?.dataset.id);
		if (!n || t?.getAttribute(`aria-disabled`) === `true`) return;
		let r = d.get(n.id);
		if (r) d.delete(n.id), b(r, null);
		else {
			let e = w(n);
			if (!e) return;
			d.set(n.id, e), b(e, n);
		}
		T();
	}), e.addEventListener(`click`, (e) => {
		let t = e.target.closest(`[data-unfold]`);
		if (!t) return;
		let n = t.closest(`[data-trav-set]`);
		n.classList.remove(`is-folded`), f(n, `first`).focus();
	}), T(), {
		refresh: () => {
			T();
			for (let [e, t] of d) t.classList.contains(`is-folded`) && v$5(t, u.find((t) => t.id === e));
		},
		isPicked: (e) => [...d.values()].some((t) => t === e),
		saveTicked: () => {
			for (let e of l()) {
				if (!y(e).checked || g$6(e)) continue;
				let t = [...d].find(([, t]) => t === e)?.[0], n = h({
					id: t ?? p(),
					title: e.querySelector(`input[type="radio"]:checked`)?.value,
					...Object.fromEntries(I.map((t) => [t, p$7(e, t)])),
					passport: a$8(p$7(e, `passport`)),
					nat: h$6(e).value
				}), r = n && v(u, n);
				if (!n || !r) continue;
				u = r;
				let a = u.find((e) => e.first === n.first && e.last === n.last && e.dob === n.dob);
				t && t !== a.id && d.delete(t), d.set(a.id, e), y(e).checked = !1, ee(e, i.update), v$5(e, a);
			}
			_(u), T();
		}
	};
}
var L = document.querySelector(`[data-co]`);
if (L) {
	let r = JSON.parse(L.dataset.co), i = new Intl.NumberFormat(r.locale), a$21 = (e) => `${i.format(e)} ${r.currency}`, o = (e) => L.querySelector(e), s = (e) => [...L.querySelectorAll(e)], c = ue(L, {
		flight: r.flight,
		hotel: r.hotel,
		start: new Date(2027, 0, 14),
		end: new Date(2027, 0, 18)
	});
	c && (r.flight = c.flight, r.hotel = c.hotel, r.esim = c.esim, r.visa = c.visa, r.extras = Object.fromEntries(Object.entries(r.extraBase).map(([e, t]) => [e, t.per ? t.price * c.pax : t.price])), s(`[data-x-total]`).forEach((e) => e.textContent = a$21(r.extras[e.dataset.xTotal])));
	let l = {
		flight: r.flight > 0,
		hotel: r.hotel > 0,
		esim: r.esim > 0,
		visa: r.visa > 0,
		extras: /* @__PURE__ */ new Set(),
		promo: ``,
		step: 0,
		reached: 0,
		method: o(`input[name="method"]`).value,
		plan: 3
	}, u = c?.live, d = () => !l.flight && !l.hotel && !l.esim && !l.visa, f = () => [...l.extras].filter((e) => !d() && (!u || u.extras.includes(e))), p = () => (l.flight ? r.flight : 0) + (l.hotel ? r.hotel : 0) + (l.esim ? r.esim : 0) + (l.visa ? r.visa : 0) + f().reduce((e, t) => e + r.extras[t], 0), m = () => l.promo ? fe(r.promos[l.promo].off, p()) : 0, h = () => p() - m(), g = o(`[data-live]`), _ = -1, v, y = (e) => {
		_ === -1 ? _ = e : e !== _ && (_ = e, window.clearTimeout(v), v = window.setTimeout(() => {
			g.textContent = ``, window.setTimeout(() => g.textContent = `${g.dataset.label} ${a$21(e)}`, 50);
		}, 350));
	}, ee = () => {
		let e = document.querySelector(`template[data-esim-sheet-tpl]`);
		e && e.replaceWith(document.importNode(e.content, !0));
	}, b = () => {
		let t = h();
		y(t), s(`[data-total]`).forEach((e) => e.textContent = a$21(t)), s(`[data-monthly]`).forEach((r) => r.textContent = a$21(i$8(t, n$10))), s(`[data-plan-now]`).forEach((n) => n.textContent = a$21(i$8(t, l.plan))), o(`[data-scan-amt]`).textContent = a$21(l.method === `aqsati` ? i$8(t, l.plan) : t), o(`[data-row="flight"]`).hidden = !l.flight, o(`[data-row="hotel"]`).hidden = !l.hotel, o(`[data-row="esim"]`).hidden = !l.esim, o(`[data-row="visa"]`).hidden = !l.visa;
		let i = f();
		Object.keys(r.extras).forEach((e) => o(`[data-row="x-${e}"]`).hidden = !i.includes(e)), s(`[data-extra]`).forEach((e) => e.setAttribute(`aria-pressed`, String(i.includes(e.dataset.extra)))), o(`[data-row="promo"]`).hidden = !l.promo, o(`[data-promo-code]`).textContent = l.promo, o(`[data-promo-off]`).textContent = `− ${a$21(m())}`;
		let c = l.step === r.steps.length - 1 ? l.method === `aqsati` ? `${r.pay} ${a$21(i$8(t, l.plan))}` : r.payNow : r.next, u = d();
		s(`[data-next]`).forEach((e) => {
			e.textContent = c, e.setAttribute(`aria-disabled`, String(u));
		}), o(`[data-trip-empty]`).hidden = !u, o(`[data-sum-photo]`).hidden = !l.hotel, (l.esim || i.includes(`esim`)) && ee();
	}, x = s(`[data-panel]`), S = s(`[data-step-go]`), te = () => {
		let e = l.step;
		S.forEach((t, n) => {
			t.disabled = n > l.reached, t.classList.toggle(`is-now`, n === e), t.classList.toggle(`is-done`, n < e || n <= l.reached && n !== e), n === e ? t.setAttribute(`aria-current`, `step`) : t.removeAttribute(`aria-current`);
		});
	}, E = (e, { focus: t = !0, replace: n = !1 } = {}) => {
		l.step = e, l.reached = Math.max(l.reached, e), x.forEach((t, n) => t.hidden = n !== e), te(), o(`[data-sum]`).classList.toggle(`is-pay`, e === r.steps.length - 1), Oe(e === r.steps.length - 1), location.hash.slice(1) !== r.steps[e] && history[n ? `replaceState` : `pushState`](null, ``, `${location.pathname}${location.search}#${r.steps[e]}`), b(), t && (window.scrollTo({
			top: 0,
			behavior: matchMedia(`(prefers-reduced-motion: reduce)`).matches ? `auto` : `smooth`
		}), x[e].querySelector(`h2`)?.focus({ preventScroll: !0 }));
	}, D = r.steps.indexOf(`travellers`), O = (e, t = {}) => e > D && !V() ? (l.step !== D && E(D, {
		...t,
		focus: !1
	}), H(), !1) : (e > D && B?.saveTicked(), e < r.steps.length && E(e, t), !0);
	S.forEach((e, t) => e.addEventListener(`click`, () => {
		J.hidden ? (t <= l.step || !d()) && O(t) : je();
	})), o(`[data-back-link]`).addEventListener(`click`, (e) => {
		l.step !== 0 && (e.preventDefault(), J.hidden ? E(l.step - 1) : je());
	});
	let k = !1, A;
	window.addEventListener(`popstate`, () => {
		if (k) return;
		if (!J.hidden) {
			Ae();
			return;
		}
		let e = location.hash.slice(1), t = r.steps.indexOf(e);
		if (t < 0 && e && e !== `confirm`) return;
		let n = t < 0 ? l.step : Math.min(t, l.reached);
		O(n, {
			focus: !1,
			replace: !0
		});
	});
	let ae = o(`[data-removed-tpl]`), M = () => {}, ce = () => {
		u = c?.refit(l), te(), M();
	};
	s(`[data-remove]`).forEach((e) => e.addEventListener(`click`, async () => {
		let t = e.dataset.remove, n = o(`[data-item="${t}"]`), r = (e) => n.querySelector(e)?.textContent, i = [
			`flight`,
			`hotel`,
			`esim`,
			`visa`
		].some((e) => e !== t && l[e]);
		if (!await a(t, {
			icon: n.querySelector(`.ico > *`),
			name: r(`.item-title > :first-child`),
			sub: r(`.item-title + p`),
			price: r(`.price`),
			last: !i
		})) return;
		l[t] = !1, n.classList.add(`is-removed`);
		let a$20 = n.dataset.addon, s = a$20 ? new URLSearchParams(location.search).get(a$20) : null, c = (e) => {
			if (!a$20) return;
			let t = new URL(location.href);
			e === null ? t.searchParams.delete(a$20) : t.searchParams.set(a$20, e), history.replaceState(history.state, ``, t);
		};
		c(null), ce();
		let u = ae.content.firstElementChild.cloneNode(!0);
		u.querySelector(`span`).prepend(`\u2068${r(`.item-title > :first-child`)?.trim()}\u2069: `), n.append(u), u.querySelector(`[data-undo]`).addEventListener(`click`, () => {
			l[t] = !0, n.classList.remove(`is-removed`), c(s), ce(), t === `esim` && l.extras.delete(`esim`), u.remove(), b(), e.focus();
		}), u.querySelector(`[data-undo]`).focus(), b();
		let d = o(`[data-rm-live]`);
		d.textContent = `${(e.getAttribute(`aria-labelledby`) ?? ``).split(` `).slice(1).map((e) => document.getElementById(e)?.textContent?.trim()).filter(Boolean).join(` · `)}: ${d.dataset.removed}`;
	})), o(`[data-promo]`).addEventListener(`submit`, (e) => {
		e.preventDefault();
		let t = o(`[data-promo-msg]`), n = new Intl.DateTimeFormat(`en-CA`, { timeZone: `Asia/Baghdad` }).format(/* @__PURE__ */ new Date()), i = P(r.promos, o(`#promo`).value, n);
		l.promo = i ?? ``, t.textContent = i ? r.promoOk : r.promoBad, t.classList.toggle(`bad`, !i), t.hidden = !1, b();
	});
	let N = o(`[data-signin-cta]`), le = N.getAttribute(`href`).split(`?`)[0], de = () => N.href = `${le}?next=${encodeURIComponent(location.pathname + location.search)}`;
	for (let e of [`pointerdown`, `click`]) N.addEventListener(e, de);
	de();
	let F = ``;
	try {
		F = sessionStorage.getItem(`rahal-demo-phone`) ?? ``;
	} catch {}
	if (F) {
		let e = o(`[data-signin-text]`);
		e.textContent = `${e.dataset.signed} `, e.append(Object.assign(document.createElement(`bdi`), {
			textContent: F,
			className: `font-bold`
		})), o(`[data-signin-cta]`).hidden = !0, o(`[data-contact-phone]`).value = F;
	}
	let I = o(`[data-panel="travellers"]`), R = /* @__PURE__ */ new Date();
	R.setHours(0, 0, 0, 0);
	let z = (e) => {
		let t = c?.start ?? R, n = l.hotel && c?.stay || l.flight && c?.end || t;
		return {
			type: e.closest(`[data-trav-set]`)?.dataset.pax || `adult`,
			travel: t,
			last: n
		};
	}, B = me(L, z);
	M = () => B?.refresh();
	let he = () => s(`[data-panel="travellers"] [data-req]`).filter((e) => {
		let t = e.closest(`[hidden]`);
		return !t || t === I || !I.contains(t);
	}).map((e) => {
		let t = e.querySelector(`input`);
		return {
			f: e,
			input: t,
			bad: u$5(t.dataset.k, t.dataset.iso ?? t.value, z(e))
		};
	}), V = () => he().every((e) => !e.bad), H = () => {
		let e = he();
		e.forEach(({ f: e, input: t, bad: n }) => {
			t.classList.toggle(`is-bad`, !!n), n && e.closest(`[data-trav-set]`)?.classList.remove(`is-folded`);
			let i = e.querySelector(`.ferr`);
			n && (i.textContent = r.bad[n].replace(`{age}`, r.ages[z(e).type])), i.hidden = !n, n ? (t.setAttribute(`aria-invalid`, `true`), t.setAttribute(`aria-describedby`, i.id)) : (t.removeAttribute(`aria-invalid`), t.removeAttribute(`aria-describedby`));
		});
		let t = o(`[data-trav-msg]`);
		t.textContent = r.check, t.hidden = !e.some((e) => e.bad === `required`), e.find((e) => e.bad)?.input.focus();
	};
	s(`[data-panel="travellers"] [data-req] input`).forEach((e) => e.addEventListener(`input`, () => {
		let t = e.dataset.k === `phone` || e.dataset.k === `passport` ? e$2(e.value) : e.value;
		if (t !== e.value) {
			let n = e.selectionStart;
			e.value = t, e.setSelectionRange(n, n);
		}
		let n = e.dataset.k;
		if ((n === `first` || n === `last` || n === `passport`) && s$5(e.value)) {
			let t = e.closest(`[data-req]`).querySelector(`.ferr`);
			e.classList.add(`is-bad`), e.setAttribute(`aria-invalid`, `true`), e.setAttribute(`aria-describedby`, t.id), t.textContent = r.bad[n === `passport` ? `passport` : `name`], t.hidden = !1;
		} else e.value.trim() && (e.classList.remove(`is-bad`), e.removeAttribute(`aria-invalid`), e.removeAttribute(`aria-describedby`), e.closest(`[data-req]`).querySelector(`.ferr`).hidden = !0);
	})), o(`[data-sample]`).addEventListener(`click`, () => {
		let e = {
			adult: 0,
			child: 0,
			infant: 0
		}, t = s(`[data-trav-set]`).filter((e) => !e.hidden), n = t.filter((e) => B?.isPicked(e)).map((e) => e.querySelector(`[data-k="first"]`).value);
		t.filter((e) => !B?.isPicked(e)).forEach((t) => {
			let r = z(t), i = pe(e[r.type]++, r);
			for (; n.includes(i.first) && e[r.type] < 8;) i = pe(e[r.type]++, r);
			t.querySelectorAll(`[data-k]`).forEach((e) => {
				let t = i[e.dataset.k];
				e.hasAttribute(`data-date-input`) ? e.dispatchEvent(new CustomEvent(`date:set`, { detail: t })) : e.value = t;
			}), t.querySelector(`input[value="${i.title}"]`).checked = !0;
		});
		let r = o(`[data-contact-phone]`);
		a$7(r.value) || (r.value = `+964 770 123 4567`), o(`#cemail`).value = `ali@example.com`, s(`[data-panel="travellers"] [data-req] input`).forEach((e) => e.dispatchEvent(new Event(`input`))), o(`[data-trav-msg]`).hidden = !0;
	}), s(`[data-extra]`).forEach((e) => e.addEventListener(`click`, () => {
		let t = e.dataset.extra;
		e.getAttribute(`aria-pressed`) === `true` ? l.extras.delete(t) : l.extras.add(t), b();
	})), s(`input[name="method"]`).forEach((e) => e.addEventListener(`change`, () => {
		l.method = e.value, Oe(!0), L.querySelectorAll(`[data-plans]`).forEach((t) => t.hidden = e.value !== `aqsati`), b();
	})), s(`input[name="plan"]`).forEach((e) => e.addEventListener(`change`, () => {
		l.plan = Number(e.value), Oe(!0), b();
	})), s(`[data-next]`).forEach((e) => e.addEventListener(`click`, () => {
		if (e.getAttribute(`aria-disabled`) === `true`) return;
		let t = l.step, n = t + 1, i = () => {
			l.step === t && O(n) && n === r.steps.length && Te();
		};
		n > D && !V() ? i() : b$3(e, i);
	}));
	let U = o(`[data-sum]`), W = o(`[data-scrim]`), G = o(`[data-sum-open]`), ge = o(`[data-sum-close]`), K = () => U.classList.contains(`open`), q = (e, t = !0) => {
		e !== K() && (U.classList.toggle(`open`, e), W.hidden = !e, G.setAttribute(`aria-expanded`, String(e)), e ? (U.setAttribute(`role`, `dialog`), U.setAttribute(`aria-modal`, `true`), ge.focus({ preventScroll: !0 })) : (U.removeAttribute(`role`), U.removeAttribute(`aria-modal`), t && G.focus({ preventScroll: !0 })));
	};
	G.setAttribute(`aria-expanded`, `false`), G.setAttribute(`aria-controls`, U.id), G.addEventListener(`click`, () => q(!0)), ge.addEventListener(`click`, () => q(!1)), W.addEventListener(`click`, () => q(!1)), U.addEventListener(`keydown`, (e) => {
		if (!K()) return;
		if (e.key === `Escape`) {
			e.preventDefault(), q(!1);
			return;
		}
		if (e.key !== `Tab`) return;
		let t = [...U.querySelectorAll(`a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])`)].filter((e) => e.offsetParent !== null);
		if (!t.length) return;
		let n = t[0], r = t[t.length - 1];
		e.shiftKey && document.activeElement === n ? (e.preventDefault(), r.focus()) : !e.shiftKey && document.activeElement === r && (e.preventDefault(), n.focus());
	}), matchMedia(`(min-width: 64rem)`).addEventListener(`change`, (e) => e.matches && q(!1, !1));
	let J = o(`[data-gw]`), Y = [
		x[x.length - 1],
		o(`[data-mbar]`),
		o(`[data-sum] [data-next]`)
	], _e = s(`[data-gw-view]`), ve = (e) => {
		_e.forEach((t) => t.hidden = t.dataset.gwView !== e), _e.find((e) => !e.hidden)?.querySelector(`h2`)?.focus({ preventScroll: !0 });
	}, X, ye = (e) => `${Math.floor(e / 60)}:${String(e % 60).padStart(2, `0`)}`, be = () => location.hash !== `#confirm`, xe, Se = !1, Ce = !1, we = o(`[data-pay-msg]`), Te = (t = !0) => {
		we.hidden = !0, Se = Ce = !1, t && history.pushState(null, ``, `${location.pathname}${location.search}#confirm`), q(!1, !1), Y.forEach((e) => e.hidden = !0), J.hidden = !1;
		let n = l.method === `aqsati` ? i$8(h(), l.plan) : h();
		s(`[data-gw-amt]`).forEach((e) => e.textContent = a$21(n)), clearInterval(X), ve(`app`);
		let r = Date.now() + 599e3, i = () => {
			let e = Math.max(0, Math.round((r - Date.now()) / 1e3));
			o(`[data-gw-timer]`).textContent = ye(e), e > 0 || (clearInterval(X), Ce = !0, je());
		};
		X = window.setInterval(i, 1e3), i(), window.scrollTo({ top: 0 });
	}, Ee, De = o(`[data-scan]`), Oe = (e) => {
		if (clearInterval(Ee), !e) return;
		let t = (e) => {
			De.classList.toggle(`is-old`, e), o(`[data-scan-on]`).hidden = e, o(`[data-scan-old]`).hidden = !e;
		};
		t(!1);
		let n = Date.now() + 6e5, r = () => {
			let e = Math.max(0, Math.round((n - Date.now()) / 1e3));
			o(`[data-scan-left]`).textContent = ye(e), e > 0 || (clearInterval(Ee), t(!0));
		};
		Ee = window.setInterval(r, 1e3), r();
	};
	o(`[data-scan-new]`).addEventListener(`click`, () => Oe(!0));
	let ke = (e) => {
		clearInterval(Ee), Y.forEach((e) => e.hidden = !0), J.hidden = !1, ve(e);
	}, Ae = () => {
		clearInterval(X), clearTimeout(xe), J.hidden = !0, Y.forEach((e) => e.hidden = !1), E(r.steps.length - 1, { replace: !0 }), we.textContent = Ce ? we.dataset.text ?? `` : ``, we.hidden = !Ce;
	}, je = () => {
		if (be()) return Ae();
		Se || (Se = !0, history.back());
	};
	s(`[data-gw-cancel]`).forEach((e) => e.addEventListener(`click`, je)), s(`[data-gw-approve]`).forEach((e) => e.addEventListener(`click`, () => b$3(e.classList.contains(`btn`) ? e : null, Ve))), s(`[data-gw-refuse]`).forEach((e) => e.addEventListener(`click`, () => {
		clearInterval(X), ke(`refused`);
	})), o(`[data-gw-retry]`).addEventListener(`click`, () => be() ? Ae() : Te(!1));
	let Me = o(`[data-done]`), Z = JSON.parse(Me.dataset.cf), Ne = n$9(r.locale), Pe = ``, Q = (e) => (L.querySelector(e)?.textContent ?? ``).replace(/[\u2066-\u2069]/g, ``).replace(/\s+/g, ` `).trim(), Fe = () => [
		Q(`[data-done-name]`),
		Q(`[data-done-route]`),
		Q(`[data-done-dates]`)
	].filter(Boolean).join(` · `), Ie = o(`[data-done-msg]`), Le = (e) => {
		Ie.textContent = ``, window.setTimeout(() => Ie.textContent = e, 50);
	}, Re = (e, t) => {
		o(`[data-rc-ref]`).textContent = e, o(`[data-rc-issued]`).textContent = Ne(/* @__PURE__ */ new Date());
		let n = r.ways[l.method];
		o(`[data-rc-method]`).textContent = t.length ? `${n} · ${i.format(t.length)} ${Z.months}` : n, o(`[data-rc-trip]`).textContent = [
			`[data-done-name]`,
			`[data-done-route]`,
			`[data-done-dates]`
		].map((e) => o(e).textContent?.trim()).filter(Boolean).join(` · `), o(`[data-rc-rows]`).replaceChildren(...s(`[data-row]`).filter((e) => !e.hidden).map((e) => {
			let t = document.createElement(`div`);
			return t.append(Object.assign(document.createElement(`dt`), { textContent: e.querySelector(`dt`)?.textContent ?? `` }), Object.assign(document.createElement(`dd`), { textContent: e.querySelector(`dd`)?.textContent ?? `` })), t;
		})), o(`[data-rc-total]`).textContent = a$21(h()), o(`[data-rc-plan]`).hidden = t.length === 0, o(`[data-rc-plan-list]`).replaceChildren(...t.map((e, t) => {
			let n = document.createElement(`li`), r = /* @__PURE__ */ new Date();
			r.setMonth(r.getMonth() + t);
			let o = document.createElement(`span`);
			return o.append(Z.nth.replace(`{n}`, i.format(t + 1)), Object.assign(document.createElement(`small`), { textContent: t === 0 ? Z.today : Ne(r) })), n.append(o, Object.assign(document.createElement(`span`), {
				textContent: a$21(e),
				className: `font-medium tabular-nums`
			})), n;
		}));
	};
	o(`[data-copy-ref]`).addEventListener(`click`, async () => {
		try {
			await navigator.clipboard.writeText(Pe), Le(Z.copied);
		} catch {
			let e = document.createRange();
			e.selectNodeContents(o(`[data-done-ref]`)), getSelection()?.removeAllRanges(), getSelection()?.addRange(e), Le(Z.copyFail);
		}
	});
	let ze = (e) => {
		if (!c?.start) return null;
		let { start: t, end: n, stay: r } = c, i = (e) => `${e.getFullYear()}${String(e.getMonth() + 1).padStart(2, `0`)}${String(e.getDate()).padStart(2, `0`)}`, a = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + 1), o = (e) => e.replace(/\\/g, `\\\\`).replace(/[;,]/g, (e) => `\\${e}`).replace(/\n/g, `\\n`), s = u?.route ?? ``, d = [];
		if (l.flight && (d.push({
			title: `${Z.cal.out} · ${s}`,
			from: t,
			to: a(t),
			info: Q(`[data-f-row]`)
		}), n && d.push({
			title: `${Z.cal.back} · ${s.split(` → `).reverse().join(` → `)}`,
			from: n,
			to: a(n),
			info: Q(`[data-f-row]`)
		})), l.hotel && d.push({
			title: `${Z.cal.stay} · ${Q(`[data-h-name]`)}`,
			from: t,
			to: r ?? a(t),
			info: Q(`[data-h-sub]`)
		}), !d.length) return null;
		let f = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, ``).replace(/\.\d{3}/, ``), p = [
			`BEGIN:VCALENDAR`,
			`VERSION:2.0`,
			`PRODID:-//Rahal//Booking//EN`,
			`CALSCALE:GREGORIAN`,
			`METHOD:PUBLISH`
		];
		d.forEach((t, n) => p.push(`BEGIN:VEVENT`, `UID:${e}-${n + 1}@rahal.net`, `DTSTAMP:${f}`, `DTSTART;VALUE=DATE:${i(t.from)}`, `DTEND;VALUE=DATE:${i(t.to)}`, `SUMMARY:${o(`${Z.brand} · ${t.title}`)}`, `DESCRIPTION:${o(`${Z.ref}: ${e}\n${t.info}`)}`, `TRANSP:TRANSPARENT`, `END:VEVENT`)), p.push(`END:VCALENDAR`);
		let m = new TextEncoder();
		return p.map((e) => {
			let t = [], n = ``;
			for (let r of e) m.encode(n + r).length > (t.length ? 74 : 75) && (t.push(n), n = ``), n += r;
			return t.push(n), t.join(`\r
 `);
		}).join(`\r
`) + `\r
`;
	};
	o(`[data-add-cal]`).addEventListener(`click`, () => {
		let e = ze(Pe);
		if (!e) return;
		let t = Object.assign(document.createElement(`a`), {
			href: URL.createObjectURL(new Blob([e], { type: `text/calendar;charset=utf-8` })),
			download: `rahal-${Pe}.ics`
		});
		document.body.append(t), t.click(), t.remove(), window.setTimeout(() => URL.revokeObjectURL(t.href), 4e3), Le(Z.calendarDone);
	}), o(`[data-share-trip]`).addEventListener(`click`, async () => {
		let e = `${Z.brand} · ${Fe()}`, t = new URL(Z.home, location.href).href;
		if (navigator.share) try {
			await navigator.share({
				title: Z.brand,
				text: e,
				url: t
			});
			return;
		} catch (e) {
			if (e.name === `AbortError`) return;
		}
		try {
			await navigator.clipboard.writeText(`${e}\n${t}`), Le(Z.shareCopied);
		} catch {
			Le(Z.shareFail);
		}
	});
	let $ = null;
	window.addEventListener(`beforeprint`, () => {
		if (Me.hidden || $) return;
		let e = o(`[data-receipt]`).cloneNode(!0);
		e.querySelectorAll(`[id]`).forEach((e) => e.removeAttribute(`id`)), e.removeAttribute(`aria-labelledby`), $ = Object.assign(document.createElement(`div`), { id: `rahal-print` }), $.dir = document.documentElement.dir, $.append(e), document.body.append($), document.documentElement.classList.add(`is-printing`);
	}), window.addEventListener(`afterprint`, () => {
		$?.remove(), $ = null, document.documentElement.classList.remove(`is-printing`);
	}), o(`[data-print]`).addEventListener(`click`, () => window.print());
	let Be = () => {
		let e = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`, t = { ...u?.facts };
		return c?.start && (l.flight || l.hotel) && (t.s = e(c.start)), u?.end && (t.e = e(u.end)), t;
	}, Ve = () => {
		clearInterval(X), ke(`proc`), xe = window.setTimeout(() => {
			k = !0, A?.(), J.hidden = !0, [o(`[data-chrome]`), o(`.co-grid`)].forEach((e) => e.hidden = !0), o(`[data-done-phone]`).textContent = o(`[data-contact-phone]`).value.trim();
			let e = l.method === `aqsati`, n = e ? a$10(h(), l.plan) : [];
			o(`[data-done-paid]`).textContent = a$21(e ? n[0] : h());
			let r = o(`[data-done-paid-lbl]`);
			e && (r.textContent = r.dataset.plan ?? r.textContent);
			let i = `RH-` + Array.from({ length: 6 }, () => `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`[Math.floor(Math.random() * 32)]).join(``);
			o(`[data-done-ref]`).textContent = i, Pe = i;
			let c = s(`[data-done-ico]`).find((e) => !e.hidden)?.dataset.doneIco ?? `flight`;
			Re(i, n), o(`[data-esim-install]`).hidden = !l.esim, o(`[data-add-cal]`).hidden = !ze(i);
			let u = o(`[data-done-bookings]`), d = new URL(u.href, location.href);
			d.search = new URLSearchParams({
				just: c,
				n: Q(`[data-done-name]`),
				r: Q(`[data-done-route]`),
				d: Q(`[data-done-dates]`),
				p: String(h()),
				ref: i,
				...Be()
			}).toString(), u.href = d.pathname + d.search, o(`[data-done]`).hidden = !1, history.replaceState(null, ``, `#done`), window.scrollTo({ top: 0 }), o(`[data-done-title]`).focus({ preventScroll: !0 });
		}, 1800);
	};
	E(0, {
		focus: !1,
		replace: !0
	});
	let He = t(L, r.steps, h(), a$21);
	new URLSearchParams(location.search).has(`draft`) || (A = r$1(L)), He > 0 && E(V() ? He : Math.min(He, D), { focus: !1 });
}
