(n(321073), n(205816));
var i = n(621466),
    r = n(535558),
    a = n(611599),
    s = n(350723);
let l = new a.Vy("NativeFrameView"),
    o = new Map(),
    d = null,
    u = [250, 1e3, 2e3],
    c = null,
    _ = null,
    E = 0,
    f = 0,
    A = !1,
    h = !1,
    I = 0,
    p = !1,
    m = null,
    g = null,
    T = null,
    S = new WeakSet(),
    N = new Set();
function C() {
    let e = !1;
    for (let t of N) {
        if (!t.isConnected) {
            N.delete(t);
            continue;
        }
        if ("function" != typeof t.getAnimations) return !0;
        let n = t.getAnimations();
        0 === n.length
            ? N.delete(t)
            : n.some((e) => {
                  let { playState: t } = e;
                  return "running" === t;
              }) && (e = !0);
    }
    return e;
}
let O = new Set(),
    R = new Set(),
    y = null,
    L = !1,
    b = !1,
    D = !1,
    v = new Set(),
    P = new WeakMap(),
    M = 1,
    U = null,
    w = new Set(),
    G = new Set(),
    x = "",
    k = !1,
    F = null,
    B = "",
    V = /^(?:theme-|custom-theme-background$|custom-client-theme$)/;
function H() {
    let e = [...document.documentElement.classList].filter((e) => V.test(e)).sort(),
        t = document.querySelector("style[data-client-themes]")?.textContent ?? "";
    return `${e.join(" ")}
${t}`;
}
function j() {
    let e = H();
    e !== B && ((B = e), (k = !0), ez(!0));
}
let W = null,
    Y = "data-native-frame-view-hole",
    K = "data-native-frame-view-covered",
    $ = "data-native-frame-view-mask",
    z = "data-native-frame-view-floating",
    X = "data-native-frame-view-pointer-scope",
    q = `[${X}]`.repeat(4),
    Q = ["x", "y", "width", "height", "top-left", "top-right", "bottom-right", "bottom-left"],
    J = ["color", "image", "size", "position", "repeat", ...Q];
function Z(e, t) {
    let n = `var(--native-frame-view-hole-${e})`;
    return `radial-gradient(circle at ${t}, transparent calc(${n} - 1px), #000 ${n})`;
}
function ee(e, t, n) {
    return `calc(var(--native-frame-view-hole-${e}) + var(--native-frame-view-hole-${t}) - var(--native-frame-view-hole-${n}))`;
}
let et = `
${J.map((e) => `@property --native-frame-view-hole-${e} { syntax: '*'; inherits: false; }`).join("\n")}
[${Y}] {
  background: transparent !important;
}
[${Y}]::before {
  ${J.map((e) => `--native-frame-view-hole-${e}: inherit;`).join("\n  ")}
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  border-radius: inherit;
  background-color: var(--native-frame-view-hole-color);
  background-image: var(--native-frame-view-hole-image);
  background-size: var(--native-frame-view-hole-size);
  background-position: var(--native-frame-view-hole-position);
  background-repeat: var(--native-frame-view-hole-repeat);
  mask-image:
    ${Z("top-left", "100% 100%")},
    ${Z("top-right", "0 100%")},
    ${Z("bottom-right", "0 0")},
    ${Z("bottom-left", "100% 0")},
    linear-gradient(#000, #000),
    linear-gradient(#000, #000);
  mask-size:
    var(--native-frame-view-hole-top-left) var(--native-frame-view-hole-top-left),
    var(--native-frame-view-hole-top-right) var(--native-frame-view-hole-top-right),
    var(--native-frame-view-hole-bottom-right) var(--native-frame-view-hole-bottom-right),
    var(--native-frame-view-hole-bottom-left) var(--native-frame-view-hole-bottom-left),
    100% 100%,
    var(--native-frame-view-hole-width) var(--native-frame-view-hole-height);
  mask-position:
    var(--native-frame-view-hole-x) var(--native-frame-view-hole-y),
    ${ee("x", "width", "top-right")} var(--native-frame-view-hole-y),
    ${ee("x", "width", "bottom-right")} ${ee("y", "height", "bottom-right")},
    var(--native-frame-view-hole-x) ${ee("y", "height", "bottom-left")},
    0 0,
    var(--native-frame-view-hole-x) var(--native-frame-view-hole-y);
  mask-repeat: no-repeat;
  /* The box less the hole, then the corners added back. */
  mask-composite: add, add, add, add, subtract, add;
}
[${K}] {
  background: transparent !important;
}
[${$}] {
  mask-image: linear-gradient(#000, #000), linear-gradient(#000, #000);
  mask-size: 100% 100%, var(--native-frame-view-hole-width) var(--native-frame-view-hole-height);
  mask-position: 0 0, var(--native-frame-view-hole-x) var(--native-frame-view-hole-y);
  mask-repeat: repeat, no-repeat;
  mask-origin: padding-box;
  mask-clip: no-clip;
  mask-composite: subtract;
}
/* Specific enough to win over the important rules that turn pointer events off, like Discord's animating layers. */
html body ${q}, html body ${q} * {
  pointer-events: auto !important;
}`,
    en = [
        ["--native-frame-view-hole-color", "backgroundColor"],
        ["--native-frame-view-hole-image", "backgroundImage"],
        ["--native-frame-view-hole-size", "backgroundSize"],
        ["--native-frame-view-hole-position", "backgroundPosition"],
        ["--native-frame-view-hole-repeat", "backgroundRepeat"],
    ],
    ei = new Map(),
    er = new Map(),
    ea = new Set(),
    es = null,
    el = [
        "(prefers-color-scheme: dark)",
        "(prefers-reduced-motion: reduce)",
        "(prefers-contrast: more)",
        "(forced-colors: active)",
        "(resolution: 2dppx)",
    ];
function eo(e) {
    return "rgba(0, 0, 0, 0)" !== e.backgroundColor || "none" !== e.backgroundImage;
}
function ed(e, t) {
    for (let [t] of (e.removeAttribute(Y), en)) e.style.removeProperty(t);
    for (let t of Q) e.style.removeProperty(`--native-frame-view-hole-${t}`);
    (t && (e.style.position = ""), ei.delete(e), (h = !0));
}
let eu = 2 / 64;
function ec(e) {
    return Math.round(e * window.devicePixelRatio) / window.devicePixelRatio;
}
function e_(e) {
    let t = parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function eE(e) {
    let { left: t, top: n, right: i, bottom: r } = e.getBoundingClientRect(),
        { borderLeftWidth: a, borderTopWidth: s } = getComputedStyle(e);
    return { left: t, top: n, right: i, bottom: r, borderLeft: e_(a), borderTop: e_(s) };
}
function ef(e, t, n) {
    let i = n.left + n.borderLeft,
        r = n.top + n.borderTop,
        a = ec(t.x),
        s = ec(t.y),
        l = ec(t.x + t.width) - a + eu,
        o = ec(t.y + t.height) - s + eu;
    (e.style.setProperty("--native-frame-view-hole-x", `${a - i}px`),
        e.style.setProperty("--native-frame-view-hole-y", `${s - r}px`),
        e.style.setProperty("--native-frame-view-hole-width", `${l}px`),
        e.style.setProperty("--native-frame-view-hole-height", `${o}px`),
        e.style.setProperty("--native-frame-view-hole-top-left", `${t.corners.topLeft}px`),
        e.style.setProperty("--native-frame-view-hole-top-right", `${t.corners.topRight}px`),
        e.style.setProperty("--native-frame-view-hole-bottom-right", `${t.corners.bottomRight}px`),
        e.style.setProperty("--native-frame-view-hole-bottom-left", `${t.corners.bottomLeft}px`));
}
function eA(e) {
    let { x: t, y: n, width: i, height: r } = e,
        a = t + i - 1,
        s = n + r - 1;
    return [
        [t + i / 2, n + r / 2],
        [t + 1, n + 1],
        [a, n + 1],
        [t + 1, s],
        [a, s],
    ];
}
function eh(e) {
    let t = P.get(e);
    return (null == t && ((t = M++), P.set(e, t)), t);
}
function eI() {
    if (null != T) return T;
    for (let e of o.values()) return e.iframe;
    return null;
}
function ep(e, t) {
    if (null == g) return !1;
    let { x: n, y: i, width: r, height: a } = g,
        s = e.getBoundingClientRect();
    return (
        !(s.width <= 0) &&
        !(s.height <= 0) &&
        s.right > n - t &&
        s.left < n + r + t &&
        s.bottom > i - t &&
        s.top < i + a + t
    );
}
let em = new Set(["IMG", "VIDEO", "CANVAS", "IFRAME", "OBJECT", "EMBED", "INPUT", "TEXTAREA", "SELECT"]);
function eg(e) {
    return null != e && "" !== e && "none" !== e;
}
function eT(e) {
    let t = getComputedStyle(e);
    if (eo(t) || eg(t.boxShadow) || eg(t.backdropFilter) || (eg(t.outlineStyle) && parseFloat(t.outlineWidth) > 0))
        return !0;
    for (let e of ["top", "right", "bottom", "left"])
        if (parseFloat(t.getPropertyValue(`border-${e}-width`)) > 0 && eg(t.getPropertyValue(`border-${e}-style`)))
            return !0;
    if (em.has(e.tagName) || e instanceof SVGElement) return !0;
    for (let t of ["::before", "::after"]) {
        let { content: n } = getComputedStyle(e, t);
        if (eg(n) && "normal" !== n) return !0;
    }
    return [...e.childNodes].some((e) => e.nodeType === Node.TEXT_NODE && "" !== (e.textContent ?? "").trim());
}
function eS(e) {
    if (!e.isConnected) return !1;
    let t = [e];
    for (let n = 0; n < t.length; n++) {
        if (n >= 200)
            return (function (e) {
                let t = eI();
                if (null == g || null == t) return !0;
                let n = g;
                return ey(() => {
                    for (let [i, r] of eA(n))
                        for (let n of document.elementsFromPoint(i, r)) {
                            if (n.contains(t) || ei.has(n) || er.has(n)) break;
                            if (e.contains(n) && (n.checkVisibility?.({ opacityProperty: !0 }) ?? !0) && eT(n))
                                return !0;
                        }
                    return !1;
                }, e);
            })(e);
        let i = t[n];
        if (i.checkVisibility?.({ opacityProperty: !0 }) === !1) continue;
        let r = ep(i, 0);
        if ((i.checkVisibility?.({ visibilityProperty: !0 }) ?? !0) && r && eT(i)) return !0;
        (!r &&
            (function (e) {
                let t = getComputedStyle(e);
                if (/\b(paint|strict|content)\b/.test(t.contain ?? "")) return !0;
                function n(e) {
                    return null != e && "" !== e && "visible" !== e;
                }
                return (
                    n(t.overflowX) &&
                    n(t.overflowY) &&
                    "static" !== t.position &&
                    "" !== t.position &&
                    (eg(t.transform) || eg(t.filter))
                );
            })(i)) ||
            t.push(...i.children);
    }
    return !1;
}
function eN(e) {
    if (null == g || !(0, i.vq)(e, Element)) return !1;
    let { x: t, y: n, width: r, height: a } = g,
        s = e.getBoundingClientRect();
    return s.right > t && s.left < t + r && s.bottom > n && s.top < n + a;
}
function eC(e) {
    if (null == e || e === document || e === window) return !0;
    if (!(0, i.vq)(e, Element)) return !1;
    for (let t of o.values()) if (e.contains(t.iframe)) return !0;
    return !1;
}
function eO(e) {
    let t = eR(e);
    if (null == t) return !1;
    for (let n of [...ei.keys(), ...er.keys(), ...ea]) if (t.contains(n) && !n.contains(e)) return !0;
    return !1;
}
function eR(e) {
    let t = null;
    for (let n = e.parentElement; null != n && n !== document.body; n = n.parentElement)
        "none" === getComputedStyle(n).pointerEvents && (t = n);
    return t;
}
function ey(e) {
    for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
    let r = [...O, ...n].filter((e) => e?.isConnected === !0);
    for (let e of r) e.setAttribute(X, "");
    try {
        return e();
    } finally {
        for (let e of r) e.removeAttribute(X);
    }
}
function eL(e) {
    let { iframe: t, clip: n } = e;
    return ey(() => {
        let e = [];
        for (let [i, r] of eA(n)) {
            let n = document.elementsFromPoint(i, r),
                a = n.findIndex((e) => e.contains(t));
            if (a < 0) {
                e.push("-");
                continue;
            }
            for (let t of n.slice(a)) {
                let n = eh(t);
                if (ei.has(t) || er.has(t)) {
                    e.push(`${n}p`);
                    continue;
                }
                let { backgroundColor: i, backgroundImage: r } = getComputedStyle(t);
                e.push(`${n}:${i}:${"none" === r ? "" : r.length}`);
            }
            e.push("/");
        }
        for (let t of R) e.push(`pin${eh(t)}`);
        return e.join(" ");
    }, eR(t));
}
function eb() {
    let e = T;
    if (null != e && eO(e)) return ((D = !0), !0);
    if (D || null == y || null == e) return !1;
    for (let t of o.values()) if (t.iframe !== e && e9(t.iframe)?.clip != null) return !1;
    let t = e9(e);
    return t?.clip != null && JSON.stringify(t) === y.layout && eL({ iframe: e, clip: t.clip }) === y.value;
}
function eD(e) {
    if (((p = !1), (g = e[0]?.clip ?? null), (T = 1 === e.length ? e[0].iframe : null), (I = performance.now()), k)) {
        for (let e of ((k = !1), er.keys())) e.removeAttribute(K);
        for (let [e, t] of (er.clear(), [...ei])) ed(e, t);
    }
    null == es &&
        e.length > 0 &&
        (((es = document.createElement("style")).textContent = et), document.head.appendChild(es));
    let t = new Map(),
        n = new Set(),
        r = new Set(),
        a = new Set(),
        s = new Map(),
        l = new Set();
    for (let { iframe: t } of e) for (let e = t; null != e; e = e.parentElement) l.add(e);
    function o(e, n) {
        !(!(0, i.vq)(e, HTMLElement) || t.has(e)) && (ei.has(e) || er.has(e) || eo(getComputedStyle(e))) && t.set(e, n);
    }
    for (let { iframe: t, clip: i } of e) {
        let e = t.closest(`[${z}]`);
        for (let e = t.parentElement; null != e; e = e.parentElement) o(e, i);
        for (let d of (ey(() => {
            for (let [d, u] of eA(i)) {
                let c = document.elementsFromPoint(d, u),
                    _ = c.findIndex((e) => e.contains(t));
                if (!(_ < 0)) {
                    for (let e of c.slice(0, _)) r.add(e);
                    if (e?.contains(c[_]) === !0) for (let e of c.slice(0, _)) a.add(e);
                    for (let t of c.slice(_ + 1))
                        (n.add(t),
                            o(t, i),
                            null == e ||
                                l.has(t) ||
                                s.set(
                                    (function (e, t) {
                                        let n = e;
                                        for (; null != n.parentElement && !t.has(n.parentElement);) n = n.parentElement;
                                        return n;
                                    })(t, l),
                                    i,
                                ));
                }
            }
        }, eR(t)),
        [...R]))
            !d.isConnected || r.has(d) || "none" !== getComputedStyle(d).pointerEvents
                ? R.delete(d)
                : eN(d) && (n.add(d), o(d, i));
    }
    let d = new Map(),
        u = [...a];
    for (let [e, t] of s) (0, i.vq)(e, HTMLElement) && !u.some((t) => e.contains(t)) && d.set(e, t);
    let c = [...d.keys()];
    for (let e of [...t.keys()]) c.some((t) => t.contains(e)) && t.delete(e);
    for (let [e, n] of ((function (e) {
        let t = [...e.keys()],
            n = new Map(t.map((e) => [e, e.getBoundingClientRect()])),
            i = new Map(
                t.map((e) => [
                    e,
                    (function (e) {
                        if (ei.has(e))
                            return [
                                e.style.getPropertyValue("--native-frame-view-hole-color"),
                                e.style.getPropertyValue("--native-frame-view-hole-image"),
                            ];
                        let t = er.get(e);
                        if (null != t) return t;
                        let { backgroundColor: n, backgroundImage: i } = getComputedStyle(e);
                        return [n, i];
                    })(e),
                ]),
            ),
            r = new Set(
                t.filter((e) => {
                    let [t, n] = i.get(e);
                    return (
                        "none" === n &&
                        /^(rgb\(|oklab\((?!.*\/)|#)/.test(t) &&
                        "0px" === getComputedStyle(e).borderRadius
                    );
                }),
            ),
            a = new Map();
        for (let e of t) {
            let s = n.get(e);
            t.some((t) => {
                var i;
                return (
                    t !== e &&
                    r.has(t) &&
                    e.contains(t) &&
                    ((i = n.get(t)),
                    1 > Math.abs(i.left - s.left) &&
                        1 > Math.abs(i.top - s.top) &&
                        1 > Math.abs(i.width - s.width) &&
                        1 > Math.abs(i.height - s.height))
                );
            }) && a.set(e, i.get(e));
        }
        for (let e of er.keys()) a.has(e) || e.removeAttribute(K);
        for (let t of a.keys()) (e.delete(t), er.has(t) || t.setAttribute(K, ""));
        for (let [e, t] of (er.clear(), a)) er.set(e, t);
    })(t),
    [...ei]))
        t.has(e) || ed(e, n);
    for (let e of [...ea])
        d.has(e) ||
            (function (e) {
                for (let t of (e.removeAttribute($), Q)) e.style.removeProperty(`--native-frame-view-hole-${t}`);
                (ea.delete(e), (h = !0));
            })(e);
    for (let e of t.keys())
        !(function (e) {
            if (ei.has(e)) return;
            let t = getComputedStyle(e);
            for (let [n, i] of en) e.style.setProperty(n, t[i]);
            let n = "static" === t.position;
            (n && (e.style.position = "relative"), e.setAttribute(Y, ""), ei.set(e, n), (h = !0));
        })(e);
    for (let e of d.keys()) (e.setAttribute($, ""), ea.has(e) || (h = !0), ea.add(e));
    let _ = new Map([...t, ...d]),
        E = new Map([..._.keys()].map((e) => [e, eE(e)]));
    for (let [e, t] of _) ef(e, t, E.get(e));
    let f = { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
    for (let e of E.values())
        f = {
            left: Math.max(f.left, e.left),
            top: Math.max(f.top, e.top),
            right: Math.min(f.right, e.right),
            bottom: Math.min(f.bottom, e.bottom),
        };
    ((m = _.size > 0 && 1 === e.length ? f : null),
        (S = new WeakSet([...t.keys(), ...n, ...l])),
        (function (e, t) {
            if (null == U) return;
            let n = "";
            for (let e of t) n += `${eh(e)},`;
            for (let { iframe: t } of e) n += `|${eh(t)}`;
            if (n === x) return;
            x = n;
            let i = new Set();
            function r(e) {
                for (let t = e; null != t; t = t.parentElement)
                    i.has(t) || "normal" === getComputedStyle(t).containerType || i.add(t);
            }
            for (let { iframe: t } of e) r(t);
            for (let e of t) r(e);
            for (let e of G) i.has(e) || U.containers?.unobserve(e);
            for (let e of i) G.has(e) || U.containers?.observe(e);
            for (let e of (G.clear(), i)) G.add(e);
        })(e, n),
        U?.mutations.takeRecords(),
        (y = null),
        (L = !0));
}
function ev(e) {
    for (let [t, n] of ((g = e), [...ei.keys(), ...ea].map((e) => [e, eE(e)]))) ef(t, e, n);
    (U?.mutations.takeRecords(), (p = !0));
}
let eP = null,
    eM = null,
    eU = null,
    ew = null,
    eG = 0,
    ex = !1,
    ek = !1,
    eF = new Map(),
    eB = new Set();
function eV(e, t) {
    let { x: n, y: i, width: r, height: a } = t;
    for (let t = 0; t < 5; t++)
        for (let s = 0; s < 5; s++) {
            let l = document.elementFromPoint(n + 2 + ((r - 4) * s) / 4, i + 2 + ((a - 4) * t) / 4);
            if (
                null == l ||
                l === document.body ||
                l === document.documentElement ||
                (!e.contains(l) && !l.contains(e) && !ei.has(l) && !er.has(l) && ![...ea].some((e) => e.contains(l)))
            )
                return !1;
        }
    return !0;
}
function eH(e, t) {
    if (t) {
        if (eU === e) return;
        ((eU = e), (eM = e), eW());
        return;
    }
    eU === e && ((eU = null), (eM = null), ew === e && (ew = null), eP === e && eY(!1));
}
function ej(e) {
    eP === e && (eU === e && ((eU = null), (eM = null), ew === e && (ew = null)), eY(!1, !1));
}
function eW() {
    let e = eM,
        t = e8();
    if (null == e || ew === e || null != eP || null != c || t?.setOnTop == null || (null != T && eO(T))) return;
    let n = o.get(e),
        i = n?.inputTarget,
        r = n?.input;
    if (null == n || n.iframe !== T || null == i || null == r || n.inputSuspended || !r.idle() || null == g || C())
        return;
    for (let e of O) e.isConnected || O.delete(e);
    for (let e of eB) eS(e) || eB.delete(e);
    if (eB.size > 0 || [...O].some((e) => !e.contains(n.iframe) && eS(e)) || [...R].some(eS) || !eV(i, g)) return;
    ((eP = e), null != _ && (clearTimeout(_), (_ = null)));
    let a = ++eG;
    function s(t) {
        eP === e && eG === a && ((eP = null), t && ((ew = e), (eM = null)), eq(), eX());
    }
    r.drained()
        .then(() => (eP === e && eG === a && r.idle() ? t.setOnTop(e, !0) : null))
        .then(
            (e) => {
                !0 !== e && s(!1 === e);
            },
            (t) => {
                (l.warn(`frame view ${e} could not go on top`, t), s(!0));
            },
        );
}
function eY() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = eP;
    if (null != n) {
        if (
            ((eP = null),
            eG++,
            eF.clear(),
            t &&
                e8()
                    ?.setOnTop?.(n, !1)
                    .catch((e) => l.warn(`frame view ${n} could not go back under`, e)),
            e)
        )
            return void ez(!0);
        (eq(), eX());
    }
}
function eK(e) {
    null == eP ||
        (e && (ek = !0),
        ex ||
            ((ex = !0),
            requestAnimationFrame(() => {
                ex = !1;
                let e = null != eP ? o.get(eP) : null,
                    t = new Map(eF);
                eF.clear();
                let n = ek;
                if (((ek = !1), null != e)) {
                    if (JSON.stringify(e9(e.iframe)) !== e.lastLayout) return void eY();
                    for (let n of t.keys())
                        if (
                            !(!n.isConnected || n === e.iframe || n.contains(e.iframe) || S.has(n)) &&
                            ep(n, t.get(n) ?? 0)
                        ) {
                            (eB.add(n), eY());
                            return;
                        }
                    n && null != e.inputTarget && null != g && !eV(e.inputTarget, g) && eY();
                }
            })));
}
function e$() {
    ez(
        null == eP &&
            (function () {
                let e = e8();
                if (null == e) return !1;
                let t = !1;
                for (let [n, i] of o) {
                    let r = e9(i.iframe),
                        a = JSON.stringify(r);
                    a !== i.lastLayout &&
                        ((i.lastLayout = a),
                        (t = !0),
                        e.setLayout(n, r).catch((e) => l.warn(`frame view ${n} layout failed`, e)));
                }
                return t;
            })(),
    );
}
function ez(e) {
    if (0 !== o.size) {
        if (null != eP) return void eY();
        (e && (A = !0),
            (E = 0),
            null != _ && (clearTimeout(_), (_ = null)),
            (f = 0),
            (c ??= requestAnimationFrame(eJ)));
    }
}
function eX() {
    null != eP
        ? eK(!0)
        : 0 === o.size ||
          null == g ||
          b ||
          ((b = !0),
          requestAnimationFrame(() => {
              ((b = !1), eb() || ez(!0));
          }));
}
function eq() {
    null == eP && null == _ && o.size > 0 && (_ = setTimeout(eQ, u[E]));
}
function eQ() {
    if (((_ = null), null == c && 0 !== o.size)) {
        if (eb()) {
            ((E = Math.min(E + 1, u.length - 1)), eq(), eW());
            return;
        }
        ((A = !0),
            (f = 9),
            (E = eJ() ? 0 : Math.min(E + 1, u.length - 1)),
            null != _ && (clearTimeout(_), (_ = null), eq()));
    }
}
function eJ() {
    c = null;
    let e = e8();
    if (null == e) return !1;
    let t = [],
        n = !1;
    for (let [i, r] of o) {
        let a = e9(r.iframe);
        a?.clip != null &&
            t.push({
                iframe: r.iframe,
                clip: {
                    ...a.clip,
                    corners: (function (e, t) {
                        let n = { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
                            i = t.x + t.width,
                            r = t.y + t.height;
                        for (let a = e.parentElement; null != a; a = a.parentElement) {
                            let e = getComputedStyle(a);
                            if ("visible" === e.overflowX && "visible" === e.overflowY) continue;
                            let s = a.getBoundingClientRect(),
                                l = Math.min(s.width, s.height),
                                o = {
                                    topLeft: te(e.borderTopLeftRadius, l),
                                    topRight: te(e.borderTopRightRadius, l),
                                    bottomRight: te(e.borderBottomRightRadius, l),
                                    bottomLeft: te(e.borderBottomLeftRadius, l),
                                };
                            if (o.topLeft <= 0 && o.topRight <= 0 && o.bottomRight <= 0 && o.bottomLeft <= 0) continue;
                            let d = {
                                    left: e_(e.borderLeftWidth),
                                    top: e_(e.borderTopWidth),
                                    right: e_(e.borderRightWidth),
                                    bottom: e_(e.borderBottomWidth),
                                },
                                u = t.x - (s.left + d.left),
                                c = t.y - (s.top + d.top),
                                _ = s.right - d.right - i,
                                E = s.bottom - d.bottom - r;
                            ((n.topLeft = Math.max(n.topLeft, tt(o.topLeft - Math.min(d.left, d.top), u, c))),
                                (n.topRight = Math.max(n.topRight, tt(o.topRight - Math.min(d.right, d.top), _, c))),
                                (n.bottomRight = Math.max(
                                    n.bottomRight,
                                    tt(o.bottomRight - Math.min(d.right, d.bottom), _, E),
                                )),
                                (n.bottomLeft = Math.max(
                                    n.bottomLeft,
                                    tt(o.bottomLeft - Math.min(d.left, d.bottom), u, E),
                                )));
                        }
                        let a = Math.min(t.width, t.height) / 2;
                        return {
                            topLeft: Math.min(n.topLeft, a),
                            topRight: Math.min(n.topRight, a),
                            bottomRight: Math.min(n.bottomRight, a),
                            bottomLeft: Math.min(n.bottomLeft, a),
                        };
                    })(r.iframe, a.clip),
                },
            });
        let s = JSON.stringify(a);
        s !== r.lastLayout &&
            ((r.lastLayout = s), (n = !0), e.setLayout(i, a).catch((e) => l.warn(`frame view ${i} layout failed`, e)));
    }
    let i = A;
    ((A = !1), (h = !1));
    let r = n || k || i,
        a = 1 === t.length && eO(t[0].iframe);
    if (a) (r && ev(t[0].clip), (r = !1), (D = !0));
    else if (D) {
        for (let e of ((D = !1), (r = !0), v)) {
            if (!e.isConnected || !eN(e)) continue;
            let t = getComputedStyle(e);
            "none" === t.pointerEvents && eo(t) && R.add(e);
        }
        v.clear();
    } else if (!k && !i) {
        let e = performance.now() - I >= 250;
        if (n && !e && 1 === t.length && ei.size + ea.size > 0 && null != m) {
            let { x: e, y: n, width: i, height: a } = t[0].clip;
            e >= m.left - 0.5 &&
                n >= m.top - 0.5 &&
                e + i <= m.right + 0.5 &&
                n + a <= m.bottom + 0.5 &&
                (ev(t[0].clip), (r = !1));
        } else e && (n || f < 10) && (r = !0);
    }
    if ((r && eD(t), 0 === o.size)) return n;
    let s = n || h;
    if ((f = s ? 0 : f + 1) < 10 || C()) c = requestAnimationFrame(eJ);
    else {
        if (a) return (eq(), s);
        (p && eD(t),
            L &&
                ((L = !1),
                (function (e) {
                    if (((y = null), 1 !== e.length)) return;
                    let { iframe: t } = e[0],
                        n = e9(t);
                    n?.clip != null && (y = { layout: JSON.stringify(n), value: eL({ iframe: t, clip: n.clip }) });
                })(t)),
            eq(),
            eW());
    }
    return s;
}
function eZ(e) {
    if (null != eP) {
        let t = 200,
            n = !1;
        for (let r of e)
            if ("childList" === r.type) {
                for (let e of r.addedNodes)
                    if ((0, i.vq)(e, Element) && !(t <= 0)) {
                        for (let n of [e, ...e.querySelectorAll("*")].slice(0, t)) (t--, eF.set(n, 0));
                        ("STYLE" === e.nodeName || "LINK" === e.nodeName) && (n = !0);
                    }
            } else "attributes" === r.type && (0, i.vq)(r.target, Element) ? eF.set(r.target, 0) : (n = !0);
        eK(n);
        return;
    }
    if (
        !(
            0 === o.size ||
            (function (e) {
                let t = eI(),
                    n = !1,
                    r = null,
                    a = 200;
                if (D) {
                    for (let t of e)
                        for (let e of t.addedNodes)
                            if ((0, i.vq)(e, Element) && !(a <= 0))
                                for (let t of [e, ...e.querySelectorAll("*")].slice(0, a)) (a--, v.add(t));
                    return !1;
                }
                for (let s of e) {
                    if (a <= 0) break;
                    let { target: e } = s;
                    if ("attributes" === s.type && (0, i.vq)(e, Element)) {
                        if ("class" !== s.attributeName && "style" !== s.attributeName) continue;
                        let i = O.has(e);
                        if (!i && !(null != t && e.contains(t)) && !eN(e)) continue;
                        let r = "none" === getComputedStyle(e).pointerEvents;
                        r && !i ? (O.add(e), (n = !0)) : !r && i && (O.delete(e), (n = !0));
                    } else if ("childList" === s.type) {
                        for (let e of s.addedNodes)
                            if ((0, i.vq)(e, Element))
                                for (let i of [e, ...e.querySelectorAll("*")].slice(0, a)) {
                                    if ((a--, !eN(i))) continue;
                                    let e = getComputedStyle(i);
                                    if ("none" === e.pointerEvents && eo(e)) {
                                        if ((r ??= null != t && eO(t))) {
                                            v.add(i);
                                            continue;
                                        }
                                        let e = i.parentElement;
                                        if (null != e && "none" === getComputedStyle(e).pointerEvents) continue;
                                        (R.add(i), (n = !0));
                                    }
                                }
                    }
                }
                return (n && ez(!0), n);
            })(e)
        )
    ) {
        for (let t of e) {
            let { target: e } = t,
                n = [...t.addedNodes, ...t.removedNodes];
            if (
                "STYLE" === e.nodeName ||
                e.parentNode?.nodeName === "STYLE" ||
                n.some((e) => "STYLE" === e.nodeName || "LINK" === e.nodeName)
            )
                return void ez(!0);
            if ("childList" === t.type) {
                if (n.some((e) => (0, i.vq)(e, Element) && (null != g || eC(e)))) return void ez(!0);
            } else if ((0, i.vq)(e, Element) && (S.has(e) || eC(e))) return void ez(!0);
        }
        e.some((e) => "attributes" === e.type) && eX();
    }
}
function e0() {
    if (null == U) return;
    let e = new Set();
    for (let t of o.values()) for (let n = t.iframe; null != n; n = n.parentElement) e.add(n);
    for (let t of w) e.has(t) || U.ancestors?.unobserve(t);
    for (let t of e) w.has(t) || U.ancestors?.observe(t);
    for (let t of (w.clear(), e)) w.add(t);
}
let e1 = ["left", "middle", "right"],
    e2 = {
        pointer: "default",
        hand: "pointer",
        crosshair: "crosshair",
        text: "text",
        "vertical-text": "vertical-text",
        wait: "wait",
        progress: "progress",
        help: "help",
        "context-menu": "context-menu",
        cell: "cell",
        move: "move",
        alias: "alias",
        copy: "copy",
        nodrop: "no-drop",
        "not-allowed": "not-allowed",
        none: "none",
        "zoom-in": "zoom-in",
        "zoom-out": "zoom-out",
        grab: "grab",
        grabbing: "grabbing",
        "e-resize": "e-resize",
        "n-resize": "n-resize",
        "ne-resize": "ne-resize",
        "nw-resize": "nw-resize",
        "s-resize": "s-resize",
        "se-resize": "se-resize",
        "sw-resize": "sw-resize",
        "w-resize": "w-resize",
        "ns-resize": "ns-resize",
        "ew-resize": "ew-resize",
        "nesw-resize": "nesw-resize",
        "nwse-resize": "nwse-resize",
        "col-resize": "col-resize",
        "row-resize": "row-resize",
        "ns-no-resize": "ns-resize",
        "ew-no-resize": "ew-resize",
        "nesw-no-resize": "nesw-resize",
        "nwse-no-resize": "nwse-resize",
        "drag-drop-none": "no-drop",
        "drag-drop-move": "move",
        "drag-drop-copy": "copy",
        "drag-drop-link": "alias",
        custom: "default",
        null: "default",
    },
    e3 = "data-native-frame-view-cursor",
    e6 = null,
    e4 = new Map(),
    e5 = 1;
function e8() {
    return window.DiscordNative?.frameView ?? null;
}
function e7(e, t) {
    let n = Math.max(e.x, t.left),
        i = Math.max(e.y, t.top);
    return {
        x: n,
        y: i,
        width: Math.max(0, Math.min(e.x + e.width, t.right) - n),
        height: Math.max(0, Math.min(e.y + e.height, t.bottom) - i),
    };
}
function e9(e) {
    if (!e.isConnected) return null;
    let t = e.getBoundingClientRect();
    if (t.width <= 0 || t.height <= 0) return null;
    let n = { x: t.left, y: t.top, width: t.width, height: t.height },
        i = e.offsetWidth > 0 ? t.width / e.offsetWidth : 1,
        r = e8()?.supportsLayoutScale === !0 && Math.abs(i - 1) > 0.001 ? Math.round(1e4 * i) / 1e4 : void 0,
        { devicePixelRatio: a } = window;
    if (!e.checkVisibility({ opacityProperty: !0, visibilityProperty: !0 }))
        return { frame: n, clip: null, devicePixelRatio: a, ...(null != r ? { scale: r } : {}) };
    let s = e7(n, { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight });
    for (let t = e.parentElement; null != t && s.width > 0; t = t.parentElement) {
        let { overflowX: e, overflowY: n } = getComputedStyle(t);
        ("visible" !== e || "visible" !== n) && (s = e7(s, t.getBoundingClientRect()));
    }
    return {
        frame: n,
        clip:
            (s = (function (e, t) {
                let { x: n, y: i, width: r, height: a } = e,
                    s = Math.ceil(n * t - tn) / t,
                    l = Math.ceil(i * t - tn) / t;
                return {
                    x: s,
                    y: l,
                    width: Math.max(0, Math.floor((n + r) * t + tn) / t - s),
                    height: Math.max(0, Math.floor((i + a) * t + tn) / t - l),
                };
            })(s, a)).width > 0 && s.height > 0
                ? s
                : null,
        devicePixelRatio: a,
        ...(null != r ? { scale: r } : {}),
    };
}
function te(e, t) {
    let n = e_(e);
    return /^[\d.]+%/.test(e) ? (n / 100) * t : n;
}
function tt(e, t, n) {
    let i = Math.max(0, t),
        r = Math.max(0, n);
    return i < e && r < e ? e - Math.min(i, r) : 0;
}
let tn = 1 / 64;
function ti(e) {
    for (let [t, n] of o) if (n.iframe === e) return t;
    return null;
}
let tr = null;
n.d(
    t,
    {},
    {
        FO: function (e) {
            let t = e8(),
                n = ti(e);
            return null != n && t?.openDevTools != null && (tr ??= t.canOpenDevTools?.() === !0)
                ? async () => {
                      try {
                          await t.openDevTools?.(n);
                      } catch (e) {
                          l.warn(`frame view ${n} DevTools did not open`, e);
                      }
                  }
                : null;
        },
        GS: function () {
            return e8()?.supportsLayoutScale === !0;
        },
        H3: function (e) {
            for (let t of o.values())
                if (t.source === e) {
                    if (null == t.shell || t.shell.closed) return null;
                    return {
                        shell: t.shell,
                        guest: (function (e) {
                            try {
                                return e.document.querySelector("iframe")?.contentWindow ?? null;
                            } catch {
                                return null;
                            }
                        })(t.shell),
                    };
                }
            return null;
        },
        H9: function (e) {
            let t = e8();
            return null != t && (1 === e || !0 === t.supportsShimPort);
        },
        KQ: z,
        oe: function (e, t) {
            let n = e8(),
                i = ti(e);
            return null == n || null == i ? null : n.capture(i, t);
        },
        r8: function (e) {
            let t = ti(e);
            return null != t && W === t;
        },
        t8: function (e) {
            return null != ti(e);
        },
        xW: function (e, t, n, a, u) {
            let c = e8();
            if (null == c || e.ownerDocument !== document) return null;
            (null == F &&
                ((B = H()),
                (F = new MutationObserver(j)).observe(document.documentElement, {
                    attributes: !0,
                    attributeFilter: ["class"],
                }),
                F.observe(document.head, { childList: !0, subtree: !0, characterData: !0 })),
                d !== c &&
                    ((d = c),
                    c.onMessage((e, t, n) => {
                        let i = o.get(e);
                        null != i &&
                            window.dispatchEvent(new MessageEvent("message", { data: t, origin: n, source: i.source }));
                    }),
                    c.onLoad((e) => o.get(e)?.onLoad()),
                    c.onCursor((e, t) => {
                        let n = o.get(e)?.inputTarget;
                        null != n &&
                            (function (e, t, n) {
                                let i = e4.get(e);
                                if (null == i) {
                                    null == e6 &&
                                        ((e6 = document.createElement("style")), document.head.appendChild(e6));
                                    let n = e6.sheet;
                                    if (null == n) return;
                                    let r = e5++;
                                    t.setAttribute(e3, String(r));
                                    let a = n.insertRule(`[${e3}="${r}"] {}`, n.cssRules.length);
                                    ((i = n.cssRules[a]), e4.set(e, i));
                                }
                                i.style.cursor = n;
                            })(e, n, Object.hasOwn(e2, t) ? e2[t] : t.includes("-panning") ? "all-scroll" : "default");
                    }),
                    c.onUnder?.(ej),
                    c.onExit((e, t) => {
                        var n, i;
                        let r,
                            a,
                            s,
                            l = o.get(e);
                        null != l &&
                            ((n = l.iframe),
                            (i = t),
                            null !=
                            (s =
                                (a = (r = [
                                    ...document.querySelectorAll(
                                        'a[href], area[href], button, input, select, textarea, iframe, summary, [tabindex], [contenteditable="true"]',
                                    ),
                                ].filter(
                                    (e) =>
                                        e === n ||
                                        (e.tabIndex >= 0 && !e.matches(":disabled") && e.getClientRects().length > 0),
                                )).indexOf(n)) < 0
                                    ? null
                                    : r[i ? a - 1 : a + 1])
                                ? s.focus()
                                : n.blur());
                    }),
                    c.onFocus((e, t) => {
                        if (o.has(e)) {
                            if (t) {
                                ((W = e), (0, s.XC)(window, !0));
                                return;
                            }
                            (W === e && (W = null), document.hasFocus() || (0, s.XC)(window, !1));
                        }
                    })));
            let E = (function (e, t) {
                let { port1: n } = new MessageChannel();
                return (
                    Object.defineProperty(n, "postMessage", {
                        value: (i, a, s) => {
                            if (s?.length === 1 && (0, r.Hm)(i) && "connection_open" === i[r.Y5]) {
                                let e = o.get(t);
                                e?.source === n &&
                                    e.shell?.postMessage({ message: i, targetOrigin: a }, window.location.origin, s);
                                return;
                            }
                            e.postMessage(t, i, "string" == typeof a ? a : "/").catch(() => {});
                        },
                    }),
                    n
                );
            })(c, t);
            (Object.defineProperty(e, "contentWindow", { configurable: !0, get: () => E }),
                Object.defineProperty(e, "src", { configurable: !0, get: () => n.src }));
            let f = e.parentElement,
                h =
                    null != f
                        ? (function (e, t, n) {
                              let i = new AbortController(),
                                  { signal: r } = i,
                                  a = !1,
                                  s = !1,
                                  o = !1,
                                  d = !1,
                                  u = null,
                                  c = 0,
                                  _ = 0,
                                  E = [];
                              function f(e) {
                                  return (
                                      _++,
                                      e.finally(() => {
                                          if (--_ > 0 || d || null != u) return;
                                          let e = E;
                                          for (let t of ((E = []), e)) t();
                                      })
                                  );
                              }
                              function A(n) {
                                  if (d) {
                                      u = n;
                                      return;
                                  }
                                  function i() {
                                      d = !1;
                                      let e = u;
                                      ((u = null), null == e || r.aborted || A(e));
                                  }
                                  ((d = !0),
                                      f(
                                          e.sendInput(t, n).then(i, (e) => {
                                              (l.warn(`frame view ${t} input failed`, e), i());
                                          }),
                                      ));
                              }
                              function h(n) {
                                  let i = null != u ? [u, n] : [n];
                                  for (let n of ((u = null), i))
                                      f(e.sendInput(t, n).catch((e) => l.warn(`frame view ${t} input failed`, e)));
                              }
                              function I(e, t, i) {
                                  n.addEventListener(
                                      e,
                                      (e) => {
                                          a || t(e);
                                      },
                                      { signal: r, ...i },
                                  );
                              }
                              function p(e, t) {
                                  let n;
                                  return {
                                      type: e,
                                      x: t.clientX,
                                      y: t.clientY,
                                      modifiers:
                                          ((n = []),
                                          t.shiftKey && n.push("shift"),
                                          t.ctrlKey && n.push("control"),
                                          t.altKey && n.push("alt"),
                                          t.metaKey && n.push("meta"),
                                          (1 & t.buttons) != 0 && n.push("leftButtonDown"),
                                          (2 & t.buttons) != 0 && n.push("rightButtonDown"),
                                          (4 & t.buttons) != 0 && n.push("middleButtonDown"),
                                          n),
                                  };
                              }
                              function m(e) {
                                  let i = document.elementFromPoint(e.clientX, e.clientY);
                                  (null != i && n.contains(i)) || (h(p("mouseLeave", e)), eH(t, !1));
                              }
                              (I("pointerdown", (e) => {
                                  "mouse" === e.pointerType && (n.setPointerCapture(e.pointerId), (s = !0));
                              }),
                                  I("lostpointercapture", (e) => {
                                      ((s = !1), eM === t && eW(), o && ((o = !1), m(e)));
                                  }),
                                  I("mousedown", (e) => {
                                      (e.preventDefault(), (c = e.buttons), eP === t && eY());
                                      let n = e1[e.button];
                                      null != n && h({ ...p("mouseDown", e), button: n, clickCount: e.detail });
                                  }),
                                  I("mouseup", (e) => {
                                      c = e.buttons;
                                      let n = e1[e.button];
                                      (null != n && h({ ...p("mouseUp", e), button: n, clickCount: e.detail }),
                                          eM === t && eW());
                                  }));
                              let g = !1;
                              for (let e of (n.addEventListener(
                                  "pointerrawupdate",
                                  (e) => {
                                      (g = "mouse" === e.pointerType) &&
                                          !a &&
                                          ((c = e.buttons), A(p("mouseMove", e)), eH(t, !0));
                                  },
                                  { signal: r },
                              ),
                              I("mousemove", (e) => {
                                  g || ((c = e.buttons), A(p("mouseMove", e)), eH(t, !0));
                              }),
                              I("mouseenter", (e) => {
                                  (h(p("mouseEnter", e)), eH(t, !0));
                              }),
                              I("mouseleave", (e) => {
                                  if (s) {
                                      o = !0;
                                      return;
                                  }
                                  m(e);
                              }),
                              I(
                                  "wheel",
                                  (e) => {
                                      e.preventDefault();
                                      let t =
                                              e.deltaMode === WheelEvent.DOM_DELTA_PAGE
                                                  ? n.getBoundingClientRect().height
                                                  : 0,
                                          i =
                                              e.deltaMode === WheelEvent.DOM_DELTA_LINE
                                                  ? 40
                                                  : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
                                                    ? t > 0
                                                        ? t
                                                        : n.clientHeight
                                                    : 1;
                                      h({ ...p("mouseWheel", e), deltaX: e.deltaX * i, deltaY: e.deltaY * i });
                                  },
                                  { passive: !1 },
                              ),
                              I("contextmenu", (e) => e.preventDefault()),
                              ["dragenter", "dragover", "drop"]))
                                  I(e, (e) => e.stopPropagation());
                              return (
                                  r.addEventListener("abort", () => {
                                      ((u = null),
                                          (function (e, t) {
                                              let n = e4.get(e);
                                              if (null == n) return;
                                              (e4.delete(e), t.removeAttribute(e3));
                                              let i = e6?.sheet;
                                              if (null == i) return;
                                              let r = [...i.cssRules].indexOf(n);
                                              r >= 0 && i.deleteRule(r);
                                          })(t, n),
                                          eH(t, !1));
                                  }),
                                  {
                                      abort: () => i.abort(),
                                      setSuspended(e) {
                                          (e && !a && h({ type: "mouseLeave", x: 0, y: 0, modifiers: [] }), (a = e));
                                      },
                                      idle: () => 0 === c && !s,
                                      drained: () =>
                                          0 !== _ || d || null != u ? new Promise((e) => E.push(e)) : Promise.resolve(),
                                  }
                              );
                          })(c, t, f)
                        : null,
                I = n.colorScheme,
                p = {
                    iframe: e,
                    source: E,
                    shell: null,
                    onLoad: a,
                    inputTarget: f,
                    lastLayout: null,
                    inputSuspended: !1,
                    input: h,
                },
                g = new AbortController();
            function C() {
                o.get(t) === p &&
                    (o.delete(t),
                    T === e && (T = null),
                    eP === t && (eP = null),
                    eG++,
                    eM === t && (eM = null),
                    eU === t && (eU = null),
                    ew === t && (ew = null),
                    U?.visibility?.unobserve(e),
                    e0(),
                    h?.abort(),
                    g.abort(),
                    W === t && ((W = null), document.hasFocus() || (0, s.XC)(window, !1)),
                    Reflect.deleteProperty(e, "contentWindow"),
                    Reflect.deleteProperty(e, "src"),
                    0 === o.size &&
                        (null != U &&
                            (U.controller.abort(),
                            U.mutations.disconnect(),
                            U.ancestors?.disconnect(),
                            U.containers?.disconnect(),
                            U.visibility?.disconnect(),
                            (U = null),
                            w.clear(),
                            G.clear(),
                            (x = ""),
                            N.clear(),
                            O.clear(),
                            R.clear(),
                            v.clear(),
                            (D = !1),
                            eB.clear(),
                            (eP = null),
                            (eM = null),
                            (eU = null),
                            (ew = null),
                            eF.clear(),
                            (y = null),
                            (L = !1),
                            (m = null),
                            (A = !1),
                            null != _ && (clearTimeout(_), (_ = null))),
                        eD([]),
                        F?.disconnect(),
                        (F = null),
                        (k = !1)));
            }
            return (
                e.addEventListener(
                    "focus",
                    () => {
                        setTimeout(() => {
                            o.get(t) === p &&
                                document.activeElement === e &&
                                c.enter(t).catch((e) => l.warn(`frame view ${t} focus failed`, e));
                        }, 0);
                    },
                    { signal: g.signal },
                ),
                o.set(t, p),
                !(function () {
                    if (null != U) return;
                    let e = new AbortController(),
                        { signal: t } = e,
                        n = { capture: !0, signal: t },
                        r = { capture: !0, passive: !0, signal: t };
                    for (let n of ((U = {
                        controller: e,
                        mutations: new MutationObserver(eZ),
                        ancestors: "u" > typeof ResizeObserver ? new ResizeObserver(e$) : null,
                        containers: "u" > typeof ResizeObserver ? new ResizeObserver(eX) : null,
                        visibility:
                            "u" > typeof IntersectionObserver
                                ? new IntersectionObserver(() => ez(!0), {
                                      threshold: [0, 0.01, 0.25, 0.5, 0.75, 0.99, 1],
                                  })
                                : null,
                    }).mutations.observe(document.documentElement, {
                        subtree: !0,
                        childList: !0,
                        attributes: !0,
                        attributeFilter: ["class", "style", "hidden", "open", "data-theme"],
                    }),
                    U.mutations.observe(document.head, { subtree: !0, childList: !0, characterData: !0 }),
                    window.addEventListener("resize", () => ez(!1), { signal: t }),
                    document.addEventListener(
                        "scroll",
                        (e) => {
                            eC(e.target) && ez(!1);
                        },
                        r,
                    ),
                    ["pointerover", "pointerout", "pointerdown", "pointerup", "focusin", "focusout"]))
                        document.addEventListener(n, eX, r);
                    for (let e of ["transitionrun", "animationstart"])
                        document.addEventListener(
                            e,
                            (t) => {
                                let { target: n } = t;
                                if ((0, i.vq)(n, Element)) {
                                    if (null != eP) {
                                        (eF.set(n, 64), eK(!1));
                                        return;
                                    }
                                    (!(function (e) {
                                        let t = eI(),
                                            n = e;
                                        for (let e = 0; null != n && e < 40; e++, n = n.parentElement) {
                                            if (O.has(n)) return;
                                            if (
                                                "none" === getComputedStyle(n).pointerEvents &&
                                                ((null != t && n.contains(t)) || eN(n))
                                            ) {
                                                (O.add(n), ez(!0));
                                                return;
                                            }
                                        }
                                    })(n),
                                        eC(n) ? (N.add(n), ez(!0)) : "transitionrun" === e && S.has(n) && ez(!0));
                                }
                            },
                            n,
                        );
                    for (let e of ["transitionend", "transitioncancel", "animationend", "animationcancel"])
                        document.addEventListener(
                            e,
                            (e) => {
                                let { target: t } = e;
                                if ((0, i.vq)(t, Element)) {
                                    null != eP && (eF.set(t, 0), eK(!1));
                                    for (let e of [...O])
                                        e.contains(t) &&
                                            ((e.isConnected && "none" === getComputedStyle(e).pointerEvents) ||
                                                (O.delete(e), ez(!0)));
                                    N.delete(t) && ez(!0);
                                }
                            },
                            n,
                        );
                    for (let e of (document.addEventListener(
                        "load",
                        (e) => {
                            let { target: t } = e;
                            (0, i.vq)(t, HTMLLinkElement) && ez(!0);
                        },
                        n,
                    ),
                    el))
                        window.matchMedia(e).addEventListener("change", () => ez(!0), { signal: t });
                    for (let e of ["dragstart", "dragenter"]) document.addEventListener(e, () => eY(), r);
                    document.addEventListener(
                        "pointerover",
                        (e) => {
                            let { target: t } = e;
                            if (null == eU) return;
                            let n = o.get(eU)?.inputTarget;
                            (null != n && (0, i.vq)(t, Element) && n.contains(t)) || eH(eU, !1);
                        },
                        r,
                    );
                })(),
                U?.visibility?.observe(e),
                e0(),
                c.create(t, n).then(
                    (e) => {
                        o.get(t) === p &&
                            ((p.shell = window.open(e.url, e.name)),
                            null == p.shell &&
                                (l.error(`frame view ${t} shell did not open`),
                                C(),
                                c.destroy(t).catch(() => {}),
                                u?.()));
                    },
                    (e) => {
                        o.get(t) === p && (l.error(`frame view ${t} was not created`, e), C(), u?.());
                    },
                ),
                ez(!0),
                {
                    destroy() {
                        o.get(t) === p && (C(), c.destroy(t).catch(() => {}));
                    },
                    setInputSuspended(e) {
                        ((p.inputSuspended = e), e && eP === t && eY(), h?.setSuspended(e));
                    },
                    setColorScheme(e) {
                        e !== I &&
                            o.get(t) === p &&
                            ((I = e),
                            c.setColorScheme(t, e).catch((e) => l.warn(`frame view ${t} color scheme failed`, e)));
                    },
                }
            );
        },
    },
);
