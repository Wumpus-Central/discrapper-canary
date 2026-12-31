(n(321073), n(205816));
var i = n(621466),
    r = n(535558),
    a = n(611599),
    s = n(350723),
    l = n(475815);
let o = new a.Vy("NativeFrameView"),
    d = new Map(),
    u = null,
    c = [250, 1e3, 2e3],
    _ = null,
    E = null,
    f = 0,
    A = 0,
    h = !1,
    I = !1,
    p = 0,
    m = !1,
    g = null,
    T = null,
    S = null,
    N = new WeakSet(),
    C = new Set();
function O() {
    let e = !1;
    for (let t of C) {
        if (!t.isConnected) {
            C.delete(t);
            continue;
        }
        if ("function" != typeof t.getAnimations) return !0;
        let n = t.getAnimations();
        0 === n.length
            ? C.delete(t)
            : n.some((e) => {
                  let { playState: t } = e;
                  return "running" === t;
              }) && (e = !0);
    }
    return e;
}
let R = new Set(),
    y = new Set(),
    L = null,
    b = !1,
    D = !1,
    v = !1,
    P = new Set(),
    M = new WeakMap(),
    U = 1,
    w = null,
    G = new Set(),
    x = new Set(),
    k = "",
    F = !1,
    B = null,
    V = "",
    H = /^(?:theme-|custom-theme-background$|custom-client-theme$)/;
function j() {
    let e = [...document.documentElement.classList].filter((e) => H.test(e)).sort(),
        t = document.querySelector("style[data-client-themes]")?.textContent ?? "";
    return `${e.join(" ")}
${t}`;
}
function W() {
    let e = j();
    e !== V && ((V = e), (F = !0), e0(!0));
}
let Y = null,
    K = "data-native-frame-view-hole",
    $ = "data-native-frame-view-covered",
    z = "data-native-frame-view-mask",
    X = "data-native-frame-view-fullscreen",
    q = "data-native-frame-view-fullscreen-root",
    Q = "data-native-frame-view-floating",
    J = "data-native-frame-view-pointer-scope",
    Z = `[${J}]`.repeat(4),
    ee = ["x", "y", "width", "height", "top-left", "top-right", "bottom-right", "bottom-left"],
    et = ["color", "image", "size", "position", "repeat", ...ee];
function en(e, t) {
    let n = `var(--native-frame-view-hole-${e})`;
    return `radial-gradient(circle at ${t}, transparent calc(${n} - 1px), #000 ${n})`;
}
function ei(e, t, n) {
    return `calc(var(--native-frame-view-hole-${e}) + var(--native-frame-view-hole-${t}) - var(--native-frame-view-hole-${n}))`;
}
let er = `
${et.map((e) => `@property --native-frame-view-hole-${e} { syntax: '*'; inherits: false; }`).join("\n")}
[${K}] {
  background: transparent !important;
}
[${K}]::before {
  ${et.map((e) => `--native-frame-view-hole-${e}: inherit;`).join("\n  ")}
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
    ${en("top-left", "100% 100%")},
    ${en("top-right", "0 100%")},
    ${en("bottom-right", "0 0")},
    ${en("bottom-left", "100% 0")},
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
    ${ei("x", "width", "top-right")} var(--native-frame-view-hole-y),
    ${ei("x", "width", "bottom-right")} ${ei("y", "height", "bottom-right")},
    var(--native-frame-view-hole-x) ${ei("y", "height", "bottom-left")},
    0 0,
    var(--native-frame-view-hole-x) var(--native-frame-view-hole-y);
  mask-repeat: no-repeat;
  /* The box less the hole, then the corners added back. */
  mask-composite: add, add, add, add, subtract, add;
}
[${$}] {
  background: transparent !important;
}
[${z}] {
  mask-image: linear-gradient(#000, #000), linear-gradient(#000, #000);
  mask-size: 100% 100%, var(--native-frame-view-hole-width) var(--native-frame-view-hole-height);
  mask-position: 0 0, var(--native-frame-view-hole-x) var(--native-frame-view-hole-y);
  mask-repeat: repeat, no-repeat;
  mask-origin: padding-box;
  mask-clip: no-clip;
  mask-composite: subtract;
}
html[${q}] {
  visibility: hidden !important;
  background: transparent !important;
}
html[${q}] body {
  background: transparent !important;
}
[${X}] {
  visibility: visible !important;
}
[${X}]::backdrop {
  background: transparent !important;
}
/* Specific enough to win over the important rules that turn pointer events off, like Discord's animating layers. */
html body ${Z}, html body ${Z} * {
  pointer-events: auto !important;
}`,
    ea = [
        ["--native-frame-view-hole-color", "backgroundColor"],
        ["--native-frame-view-hole-image", "backgroundImage"],
        ["--native-frame-view-hole-size", "backgroundSize"],
        ["--native-frame-view-hole-position", "backgroundPosition"],
        ["--native-frame-view-hole-repeat", "backgroundRepeat"],
    ],
    es = new Map(),
    el = new Map(),
    eo = new Set(),
    ed = null,
    eu = null,
    ec = [
        "(prefers-color-scheme: dark)",
        "(prefers-reduced-motion: reduce)",
        "(prefers-contrast: more)",
        "(forced-colors: active)",
        "(resolution: 2dppx)",
    ];
function e_(e) {
    return "rgba(0, 0, 0, 0)" !== e.backgroundColor || "none" !== e.backgroundImage;
}
function eE(e, t) {
    for (let [t] of (e.removeAttribute(K), ea)) e.style.removeProperty(t);
    for (let t of ee) e.style.removeProperty(`--native-frame-view-hole-${t}`);
    (t && (e.style.position = ""), es.delete(e), (I = !0));
}
function ef(e) {
    let t = (0, l.UE)();
    return (0, i.vq)(t, HTMLElement) && t.contains(e) ? t : null;
}
function eA(e) {
    e !== ed &&
        (null != ed && (ed.removeAttribute(X), document.documentElement.removeAttribute(q)),
        null != (ed = e) && (ed.setAttribute(X, ""), document.documentElement.setAttribute(q, "")),
        (I = !0));
}
let eh = 2 / 64;
function eI(e) {
    return Math.round(e * window.devicePixelRatio) / window.devicePixelRatio;
}
function ep(e) {
    let t = parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function em(e) {
    let { left: t, top: n, right: i, bottom: r } = e.getBoundingClientRect(),
        { borderLeftWidth: a, borderTopWidth: s } = getComputedStyle(e);
    return { left: t, top: n, right: i, bottom: r, borderLeft: ep(a), borderTop: ep(s) };
}
function eg(e, t, n) {
    let i = n.left + n.borderLeft,
        r = n.top + n.borderTop,
        a = eI(t.x),
        s = eI(t.y),
        l = eI(t.x + t.width) - a + eh,
        o = eI(t.y + t.height) - s + eh;
    (e.style.setProperty("--native-frame-view-hole-x", `${a - i}px`),
        e.style.setProperty("--native-frame-view-hole-y", `${s - r}px`),
        e.style.setProperty("--native-frame-view-hole-width", `${l}px`),
        e.style.setProperty("--native-frame-view-hole-height", `${o}px`),
        e.style.setProperty("--native-frame-view-hole-top-left", `${t.corners.topLeft}px`),
        e.style.setProperty("--native-frame-view-hole-top-right", `${t.corners.topRight}px`),
        e.style.setProperty("--native-frame-view-hole-bottom-right", `${t.corners.bottomRight}px`),
        e.style.setProperty("--native-frame-view-hole-bottom-left", `${t.corners.bottomLeft}px`));
}
function eT(e) {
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
function eS(e) {
    let t = M.get(e);
    return (null == t && ((t = U++), M.set(e, t)), t);
}
function eN() {
    if (null != S) return S;
    for (let e of d.values()) return e.iframe;
    return null;
}
function eC(e, t) {
    if (null == T) return !1;
    let { x: n, y: i, width: r, height: a } = T,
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
let eO = new Set(["IMG", "VIDEO", "CANVAS", "IFRAME", "OBJECT", "EMBED", "INPUT", "TEXTAREA", "SELECT"]);
function eR(e) {
    return null != e && "" !== e && "none" !== e;
}
function ey(e) {
    let t = getComputedStyle(e);
    if (e_(t) || eR(t.boxShadow) || eR(t.backdropFilter) || (eR(t.outlineStyle) && parseFloat(t.outlineWidth) > 0))
        return !0;
    for (let e of ["top", "right", "bottom", "left"])
        if (parseFloat(t.getPropertyValue(`border-${e}-width`)) > 0 && eR(t.getPropertyValue(`border-${e}-style`)))
            return !0;
    if (eO.has(e.tagName) || e instanceof SVGElement) return !0;
    for (let t of ["::before", "::after"]) {
        let { content: n } = getComputedStyle(e, t);
        if (eR(n) && "normal" !== n) return !0;
    }
    return [...e.childNodes].some((e) => e.nodeType === Node.TEXT_NODE && "" !== (e.textContent ?? "").trim());
}
function eL(e) {
    if (!e.isConnected) return !1;
    let t = [e];
    for (let n = 0; n < t.length; n++) {
        if (n >= 200)
            return (function (e) {
                let t = eN();
                if (null == T || null == t) return !0;
                let n = T;
                return eM(() => {
                    for (let [i, r] of eT(n))
                        for (let n of document.elementsFromPoint(i, r)) {
                            if (n.contains(t) || es.has(n) || el.has(n)) break;
                            if (e.contains(n) && (n.checkVisibility?.({ opacityProperty: !0 }) ?? !0) && ey(n))
                                return !0;
                        }
                    return !1;
                }, e);
            })(e);
        let i = t[n];
        if (i.checkVisibility?.({ opacityProperty: !0 }) === !1) continue;
        let r = eC(i, 0);
        if ((i.checkVisibility?.({ visibilityProperty: !0 }) ?? !0) && r && ey(i)) return !0;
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
                    (eR(t.transform) || eR(t.filter))
                );
            })(i)) ||
            t.push(...i.children);
    }
    return !1;
}
function eb(e) {
    if (null == T || !(0, i.vq)(e, Element)) return !1;
    let { x: t, y: n, width: r, height: a } = T,
        s = e.getBoundingClientRect();
    return s.right > t && s.left < t + r && s.bottom > n && s.top < n + a;
}
function eD(e) {
    if (null == e || e === document || e === window) return !0;
    if (!(0, i.vq)(e, Element)) return !1;
    for (let t of d.values()) if (e.contains(t.iframe)) return !0;
    return !1;
}
function ev(e) {
    let t = eP(e);
    if (null == t) return !1;
    for (let n of [...es.keys(), ...el.keys(), ...eo]) if (t.contains(n) && !n.contains(e)) return !0;
    return !1;
}
function eP(e) {
    let t = null;
    for (let n = e.parentElement; null != n && n !== document.body; n = n.parentElement)
        "none" === getComputedStyle(n).pointerEvents && (t = n);
    return t;
}
function eM(e) {
    for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
    let r = [...R, ...n].filter((e) => e?.isConnected === !0);
    for (let e of r) e.setAttribute(J, "");
    try {
        return e();
    } finally {
        for (let e of r) e.removeAttribute(J);
    }
}
function eU(e) {
    let { iframe: t, clip: n } = e;
    return eM(() => {
        let e = [];
        for (let [i, r] of eT(n)) {
            let n = document.elementsFromPoint(i, r),
                a = n.findIndex((e) => e.contains(t));
            if (a < 0) {
                e.push("-");
                continue;
            }
            for (let t of n.slice(a)) {
                let n = eS(t);
                if (es.has(t) || el.has(t)) {
                    e.push(`${n}p`);
                    continue;
                }
                let { backgroundColor: i, backgroundImage: r } = getComputedStyle(t);
                e.push(`${n}:${i}:${"none" === r ? "" : r.length}`);
            }
            e.push("/");
        }
        for (let t of y) e.push(`pin${eS(t)}`);
        return e.join(" ");
    }, eP(t));
}
function ew() {
    let e = S;
    if (null != e && ev(e)) return ((v = !0), !0);
    if (v || null == L || null == e) return !1;
    for (let t of d.values()) if (t.iframe !== e && ta(t.iframe)?.clip != null) return !1;
    let t = ta(e);
    return t?.clip != null && JSON.stringify(t) === L.layout && eU({ iframe: e, clip: t.clip }) === L.value;
}
function eG(e) {
    ((m = !1), (T = e[0]?.clip ?? null), (S = 1 === e.length ? e[0].iframe : null), (p = performance.now()));
    let t = null;
    for (let { iframe: n } of e) {
        let e = ef(n);
        null != e && (t = e);
    }
    if ((null != ed && (F || t !== ed) && eA(null), F)) {
        for (let e of ((F = !1), el.keys())) e.removeAttribute($);
        for (let [e, t] of (el.clear(), [...es])) eE(e, t);
    }
    null == eu &&
        e.length > 0 &&
        (((eu = document.createElement("style")).textContent = er), document.head.appendChild(eu));
    let n = new Map(),
        r = new Set(),
        a = new Set(),
        s = new Set(),
        l = new Map(),
        o = new Set();
    for (let { iframe: t } of e) for (let e = t; null != e; e = e.parentElement) o.add(e);
    function d(e, t) {
        !(!(0, i.vq)(e, HTMLElement) || n.has(e)) && (es.has(e) || el.has(e) || e_(getComputedStyle(e))) && n.set(e, t);
    }
    for (let { iframe: t, clip: n } of e) {
        let e = t.closest(`[${Q}]`),
            u = ef(t);
        if (null != u)
            for (let e = u.parentElement; null != e && e !== document.documentElement; e = e.parentElement)
                for (let t of e.children) !o.has(t) && (0, i.vq)(t, HTMLElement) && l.set(t, n);
        for (let e = t.parentElement; null != e; e = e.parentElement) d(e, n);
        for (let i of (eM(() => {
            for (let [i, u] of eT(n)) {
                let c = document.elementsFromPoint(i, u),
                    _ = c.findIndex((e) => e.contains(t));
                if (!(_ < 0)) {
                    for (let e of c.slice(0, _)) a.add(e);
                    if (e?.contains(c[_]) === !0) for (let e of c.slice(0, _)) s.add(e);
                    for (let t of c.slice(_ + 1))
                        (r.add(t),
                            d(t, n),
                            null == e ||
                                o.has(t) ||
                                l.set(
                                    (function (e, t) {
                                        let n = e;
                                        for (; null != n.parentElement && !t.has(n.parentElement);) n = n.parentElement;
                                        return n;
                                    })(t, o),
                                    n,
                                ));
                }
            }
        }, eP(t)),
        [...y]))
            !i.isConnected || a.has(i) || "none" !== getComputedStyle(i).pointerEvents
                ? y.delete(i)
                : eb(i) && (r.add(i), d(i, n));
    }
    let u = new Map(),
        c = [...s];
    for (let [e, t] of l) (0, i.vq)(e, HTMLElement) && !c.some((t) => e.contains(t)) && u.set(e, t);
    let _ = [...u.keys()];
    for (let e of [...n.keys()]) _.some((t) => t.contains(e)) && n.delete(e);
    for (let [e, t] of ((function (e) {
        let t = [...e.keys()],
            n = new Map(t.map((e) => [e, e.getBoundingClientRect()])),
            i = new Map(
                t.map((e) => [
                    e,
                    (function (e) {
                        if (es.has(e))
                            return [
                                e.style.getPropertyValue("--native-frame-view-hole-color"),
                                e.style.getPropertyValue("--native-frame-view-hole-image"),
                            ];
                        let t = el.get(e);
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
        for (let e of el.keys()) a.has(e) || e.removeAttribute($);
        for (let t of a.keys()) (e.delete(t), el.has(t) || t.setAttribute($, ""));
        for (let [e, t] of (el.clear(), a)) el.set(e, t);
    })(n),
    [...es]))
        n.has(e) || eE(e, t);
    for (let e of [...eo])
        u.has(e) ||
            (function (e) {
                for (let t of (e.removeAttribute(z), ee)) e.style.removeProperty(`--native-frame-view-hole-${t}`);
                (eo.delete(e), (I = !0));
            })(e);
    for (let e of n.keys())
        !(function (e) {
            if (es.has(e)) return;
            let t = getComputedStyle(e);
            for (let [n, i] of ea) e.style.setProperty(n, t[i]);
            let n = "static" === t.position;
            (n && (e.style.position = "relative"), e.setAttribute(K, ""), es.set(e, n), (I = !0));
        })(e);
    for (let e of u.keys()) (e.setAttribute(z, ""), eo.has(e) || (I = !0), eo.add(e));
    let E = new Map([...n, ...u]),
        f = new Map([...E.keys()].map((e) => [e, em(e)]));
    for (let [e, t] of E) eg(e, t, f.get(e));
    let A = { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
    for (let e of f.values())
        A = {
            left: Math.max(A.left, e.left),
            top: Math.max(A.top, e.top),
            right: Math.min(A.right, e.right),
            bottom: Math.min(A.bottom, e.bottom),
        };
    ((g = E.size > 0 && 1 === e.length ? A : null),
        (N = new WeakSet([...n.keys(), ...r, ...o])),
        (function (e, t) {
            if (null == w) return;
            let n = "";
            for (let e of t) n += `${eS(e)},`;
            for (let { iframe: t } of e) n += `|${eS(t)}`;
            if (n === k) return;
            k = n;
            let i = new Set();
            function r(e) {
                for (let t = e; null != t; t = t.parentElement)
                    i.has(t) || "normal" === getComputedStyle(t).containerType || i.add(t);
            }
            for (let { iframe: t } of e) r(t);
            for (let e of t) r(e);
            for (let e of x) i.has(e) || w.containers?.unobserve(e);
            for (let e of i) x.has(e) || w.containers?.observe(e);
            for (let e of (x.clear(), i)) x.add(e);
        })(e, r),
        eA(t),
        w?.mutations.takeRecords(),
        (L = null),
        (b = !0));
}
function ex(e) {
    for (let [t, n] of ((T = e), [...es.keys(), ...eo].map((e) => [e, em(e)]))) eg(t, e, n);
    (w?.mutations.takeRecords(), (m = !0));
}
let ek = null,
    eF = null,
    eB = null,
    eV = null,
    eH = 0,
    ej = !1,
    eW = !1,
    eY = new Map(),
    eK = new Set();
function e$(e, t) {
    let { x: n, y: i, width: r, height: a } = t;
    for (let t = 0; t < 5; t++)
        for (let s = 0; s < 5; s++) {
            let l = document.elementFromPoint(n + 2 + ((r - 4) * s) / 4, i + 2 + ((a - 4) * t) / 4);
            if (
                null == l ||
                l === document.body ||
                l === document.documentElement ||
                (!e.contains(l) && !l.contains(e) && !es.has(l) && !el.has(l) && ![...eo].some((e) => e.contains(l)))
            )
                return !1;
        }
    return !0;
}
function ez(e, t) {
    if (t) {
        if (eB === e) return;
        ((eB = e), (eF = e), eq());
        return;
    }
    eB === e && ((eB = null), (eF = null), eV === e && (eV = null), ek === e && eQ(!1));
}
function eX(e) {
    ek === e && (eB === e && ((eB = null), (eF = null), eV === e && (eV = null)), eQ(!1, !1));
}
function eq() {
    let e = eF,
        t = ti();
    if (null == e || eV === e || null != ek || null != _ || t?.setOnTop == null || (null != S && ev(S))) return;
    let n = d.get(e),
        i = n?.inputTarget,
        r = n?.input;
    if (null == n || n.iframe !== S || null == i || null == r || n.inputSuspended || !r.idle() || null == T || O())
        return;
    for (let e of R) e.isConnected || R.delete(e);
    for (let e of eK) eL(e) || eK.delete(e);
    if (eK.size > 0 || [...R].some((e) => !e.contains(n.iframe) && eL(e)) || [...y].some(eL) || !e$(i, T)) return;
    ((ek = e), null != E && (clearTimeout(E), (E = null)));
    let a = ++eH;
    function s(t) {
        ek === e && eH === a && ((ek = null), t && ((eV = e), (eF = null)), e2(), e1());
    }
    r.drained()
        .then(() => (ek === e && eH === a && r.idle() ? t.setOnTop(e, !0) : null))
        .then(
            (e) => {
                !0 !== e && s(!1 === e);
            },
            (t) => {
                (o.warn(`frame view ${e} could not go on top`, t), s(!0));
            },
        );
}
function eQ() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = ek;
    if (null != n) {
        if (
            ((ek = null),
            eH++,
            eY.clear(),
            t &&
                ti()
                    ?.setOnTop?.(n, !1)
                    .catch((e) => o.warn(`frame view ${n} could not go back under`, e)),
            e)
        )
            return void e0(!0);
        (e2(), e1());
    }
}
function eJ(e) {
    null == ek ||
        (e && (eW = !0),
        ej ||
            ((ej = !0),
            requestAnimationFrame(() => {
                ej = !1;
                let e = null != ek ? d.get(ek) : null,
                    t = new Map(eY);
                eY.clear();
                let n = eW;
                if (((eW = !1), null != e)) {
                    if (JSON.stringify(ta(e.iframe)) !== e.lastLayout) return void eQ();
                    for (let n of t.keys())
                        if (
                            !(!n.isConnected || n === e.iframe || n.contains(e.iframe) || N.has(n)) &&
                            eC(n, t.get(n) ?? 0)
                        ) {
                            (eK.add(n), eQ());
                            return;
                        }
                    n && null != e.inputTarget && null != T && !e$(e.inputTarget, T) && eQ();
                }
            })));
}
function eZ() {
    e0(
        null == ek &&
            (function () {
                let e = ti();
                if (null == e) return !1;
                let t = !1;
                for (let [n, i] of d) {
                    let r = ta(i.iframe),
                        a = JSON.stringify(r);
                    a !== i.lastLayout &&
                        ((i.lastLayout = a),
                        (t = !0),
                        e.setLayout(n, r).catch((e) => o.warn(`frame view ${n} layout failed`, e)));
                }
                return t;
            })(),
    );
}
function e0(e) {
    if (0 !== d.size) {
        if (null != ek) return void eQ();
        (e && (h = !0),
            (f = 0),
            null != E && (clearTimeout(E), (E = null)),
            (A = 0),
            (_ ??= requestAnimationFrame(e6)));
    }
}
function e1() {
    null != ek
        ? eJ(!0)
        : 0 === d.size ||
          null == T ||
          D ||
          ((D = !0),
          requestAnimationFrame(() => {
              ((D = !1), ew() || e0(!0));
          }));
}
function e2() {
    null == ek && null == E && d.size > 0 && (E = setTimeout(e3, c[f]));
}
function e3() {
    if (((E = null), null == _ && 0 !== d.size)) {
        if (ew()) {
            ((f = Math.min(f + 1, c.length - 1)), e2(), eq());
            return;
        }
        ((h = !0),
            (A = 9),
            (f = e6() ? 0 : Math.min(f + 1, c.length - 1)),
            null != E && (clearTimeout(E), (E = null), e2()));
    }
}
function e6() {
    _ = null;
    let e = ti();
    if (null == e) return !1;
    let t = [],
        n = !1;
    for (let [i, r] of d) {
        let a = ta(r.iframe);
        a?.clip != null &&
            t.push({
                iframe: r.iframe,
                clip: {
                    ...a.clip,
                    corners: (function (e, t) {
                        let n = ef(e),
                            i = { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
                            r = t.x + t.width,
                            a = t.y + t.height;
                        for (let s = e.parentElement; null != s; s = s.parentElement) {
                            let e = getComputedStyle(s);
                            if ("visible" !== e.overflowX || "visible" !== e.overflowY) {
                                let n = s.getBoundingClientRect(),
                                    l = Math.min(n.width, n.height),
                                    o = {
                                        topLeft: ts(e.borderTopLeftRadius, l),
                                        topRight: ts(e.borderTopRightRadius, l),
                                        bottomRight: ts(e.borderBottomRightRadius, l),
                                        bottomLeft: ts(e.borderBottomLeftRadius, l),
                                    };
                                if (o.topLeft > 0 || o.topRight > 0 || o.bottomRight > 0 || o.bottomLeft > 0) {
                                    let s = {
                                            left: ep(e.borderLeftWidth),
                                            top: ep(e.borderTopWidth),
                                            right: ep(e.borderRightWidth),
                                            bottom: ep(e.borderBottomWidth),
                                        },
                                        l = t.x - (n.left + s.left),
                                        d = t.y - (n.top + s.top),
                                        u = n.right - s.right - r,
                                        c = n.bottom - s.bottom - a;
                                    ((i.topLeft = Math.max(i.topLeft, tl(o.topLeft - Math.min(s.left, s.top), l, d))),
                                        (i.topRight = Math.max(
                                            i.topRight,
                                            tl(o.topRight - Math.min(s.right, s.top), u, d),
                                        )),
                                        (i.bottomRight = Math.max(
                                            i.bottomRight,
                                            tl(o.bottomRight - Math.min(s.right, s.bottom), u, c),
                                        )),
                                        (i.bottomLeft = Math.max(
                                            i.bottomLeft,
                                            tl(o.bottomLeft - Math.min(s.left, s.bottom), l, c),
                                        )));
                                }
                            }
                            if (s === n) break;
                        }
                        let s = Math.min(t.width, t.height) / 2;
                        return {
                            topLeft: Math.min(i.topLeft, s),
                            topRight: Math.min(i.topRight, s),
                            bottomRight: Math.min(i.bottomRight, s),
                            bottomLeft: Math.min(i.bottomLeft, s),
                        };
                    })(r.iframe, a.clip),
                },
            });
        let s = JSON.stringify(a);
        s !== r.lastLayout &&
            ((r.lastLayout = s), (n = !0), e.setLayout(i, a).catch((e) => o.warn(`frame view ${i} layout failed`, e)));
    }
    let i = h;
    ((h = !1), (I = !1));
    let r = n || F || i,
        a = 1 === t.length && ev(t[0].iframe);
    if (a) (r && ex(t[0].clip), (r = !1), (v = !0));
    else if (v) {
        for (let e of ((v = !1), (r = !0), P)) {
            if (!e.isConnected || !eb(e)) continue;
            let t = getComputedStyle(e);
            "none" === t.pointerEvents && e_(t) && y.add(e);
        }
        P.clear();
    } else if (!F && !i) {
        let e = performance.now() - p >= 250;
        if (n && !e && 1 === t.length && es.size + eo.size > 0 && null != g) {
            let { x: e, y: n, width: i, height: a } = t[0].clip;
            e >= g.left - 0.5 &&
                n >= g.top - 0.5 &&
                e + i <= g.right + 0.5 &&
                n + a <= g.bottom + 0.5 &&
                (ex(t[0].clip), (r = !1));
        } else e && (n || A < 10) && (r = !0);
    }
    if ((r && eG(t), 0 === d.size)) return n;
    let s = n || I;
    if ((A = s ? 0 : A + 1) < 10 || O()) _ = requestAnimationFrame(e6);
    else {
        if (a) return (e2(), s);
        (m && eG(t),
            b &&
                ((b = !1),
                (function (e) {
                    if (((L = null), 1 !== e.length)) return;
                    let { iframe: t } = e[0],
                        n = ta(t);
                    n?.clip != null && (L = { layout: JSON.stringify(n), value: eU({ iframe: t, clip: n.clip }) });
                })(t)),
            e2(),
            eq());
    }
    return s;
}
function e4(e) {
    if (null != ek) {
        let t = 200,
            n = !1;
        for (let r of e)
            if ("childList" === r.type) {
                for (let e of r.addedNodes)
                    if ((0, i.vq)(e, Element) && !(t <= 0)) {
                        for (let n of [e, ...e.querySelectorAll("*")].slice(0, t)) (t--, eY.set(n, 0));
                        ("STYLE" === e.nodeName || "LINK" === e.nodeName) && (n = !0);
                    }
            } else "attributes" === r.type && (0, i.vq)(r.target, Element) ? eY.set(r.target, 0) : (n = !0);
        eJ(n);
        return;
    }
    if (
        !(
            0 === d.size ||
            (function (e) {
                let t = eN(),
                    n = !1,
                    r = null,
                    a = 200;
                if (v) {
                    for (let t of e)
                        for (let e of t.addedNodes)
                            if ((0, i.vq)(e, Element) && !(a <= 0))
                                for (let t of [e, ...e.querySelectorAll("*")].slice(0, a)) (a--, P.add(t));
                    return !1;
                }
                for (let s of e) {
                    if (a <= 0) break;
                    let { target: e } = s;
                    if ("attributes" === s.type && (0, i.vq)(e, Element)) {
                        if ("class" !== s.attributeName && "style" !== s.attributeName) continue;
                        let i = R.has(e);
                        if (!i && !(null != t && e.contains(t)) && !eb(e)) continue;
                        let r = "none" === getComputedStyle(e).pointerEvents;
                        r && !i ? (R.add(e), (n = !0)) : !r && i && (R.delete(e), (n = !0));
                    } else if ("childList" === s.type) {
                        for (let e of s.addedNodes)
                            if ((0, i.vq)(e, Element))
                                for (let i of [e, ...e.querySelectorAll("*")].slice(0, a)) {
                                    if ((a--, !eb(i))) continue;
                                    let e = getComputedStyle(i);
                                    if ("none" === e.pointerEvents && e_(e)) {
                                        if ((r ??= null != t && ev(t))) {
                                            P.add(i);
                                            continue;
                                        }
                                        let e = i.parentElement;
                                        if (null != e && "none" === getComputedStyle(e).pointerEvents) continue;
                                        (y.add(i), (n = !0));
                                    }
                                }
                    }
                }
                return (n && e0(!0), n);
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
                return void e0(!0);
            if ("childList" === t.type) {
                if (n.some((e) => (0, i.vq)(e, Element) && (null != T || eD(e)))) return void e0(!0);
            } else if ((0, i.vq)(e, Element) && (N.has(e) || eD(e))) return void e0(!0);
        }
        e.some((e) => "attributes" === e.type) && e1();
    }
}
function e5() {
    if (null == w) return;
    let e = new Set();
    for (let t of d.values()) for (let n = t.iframe; null != n; n = n.parentElement) e.add(n);
    for (let t of G) e.has(t) || w.ancestors?.unobserve(t);
    for (let t of e) G.has(t) || w.ancestors?.observe(t);
    for (let t of (G.clear(), e)) G.add(t);
}
let e8 = ["left", "middle", "right"],
    e7 = {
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
    e9 = "data-native-frame-view-cursor",
    te = null,
    tt = new Map(),
    tn = 1;
function ti() {
    return window.DiscordNative?.frameView ?? null;
}
function tr(e, t) {
    let n = Math.max(e.x, t.left),
        i = Math.max(e.y, t.top);
    return {
        x: n,
        y: i,
        width: Math.max(0, Math.min(e.x + e.width, t.right) - n),
        height: Math.max(0, Math.min(e.y + e.height, t.bottom) - i),
    };
}
function ta(e) {
    if (!e.isConnected) return null;
    let t = e.getBoundingClientRect();
    if (t.width <= 0 || t.height <= 0) return null;
    let n = { x: t.left, y: t.top, width: t.width, height: t.height },
        i = e.offsetWidth > 0 ? t.width / e.offsetWidth : 1,
        r = ti()?.supportsLayoutScale === !0 && Math.abs(i - 1) > 0.001 ? Math.round(1e4 * i) / 1e4 : void 0,
        { devicePixelRatio: a } = window;
    if (!e.checkVisibility({ opacityProperty: !0, visibilityProperty: !0 }))
        return { frame: n, clip: null, devicePixelRatio: a, ...(null != r ? { scale: r } : {}) };
    let s = ef(e),
        l = tr(n, { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight });
    for (let t = e.parentElement; null != t && l.width > 0; t = t.parentElement) {
        let { overflowX: e, overflowY: n } = getComputedStyle(t);
        if ((("visible" !== e || "visible" !== n) && (l = tr(l, t.getBoundingClientRect())), t === s)) break;
    }
    return {
        frame: n,
        clip:
            (l = (function (e, t) {
                let { x: n, y: i, width: r, height: a } = e,
                    s = Math.ceil(n * t - to) / t + 0,
                    l = Math.ceil(i * t - to) / t + 0;
                return {
                    x: s,
                    y: l,
                    width: Math.max(0, Math.floor((n + r) * t + to) / t - s),
                    height: Math.max(0, Math.floor((i + a) * t + to) / t - l),
                };
            })(l, a)).width > 0 && l.height > 0
                ? l
                : null,
        devicePixelRatio: a,
        ...(null != r ? { scale: r } : {}),
    };
}
function ts(e, t) {
    let n = ep(e);
    return /^[\d.]+%/.test(e) ? (n / 100) * t : n;
}
function tl(e, t, n) {
    let i = Math.max(0, t),
        r = Math.max(0, n);
    return i < e && r < e ? e - Math.min(i, r) : 0;
}
let to = 1 / 64;
function td(e) {
    for (let [t, n] of d) if (n.iframe === e) return t;
    return null;
}
let tu = null;
n.d(
    t,
    {},
    {
        FO: function (e) {
            let t = ti(),
                n = td(e);
            return null != n && t?.openDevTools != null && (tu ??= t.canOpenDevTools?.() === !0)
                ? async () => {
                      try {
                          await t.openDevTools?.(n);
                      } catch (e) {
                          o.warn(`frame view ${n} DevTools did not open`, e);
                      }
                  }
                : null;
        },
        GS: function () {
            return ti()?.supportsLayoutScale === !0;
        },
        H3: function (e) {
            for (let t of d.values())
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
            let t = ti();
            return null != t && (1 === e || !0 === t.supportsShimPort);
        },
        KQ: Q,
        oe: function (e, t) {
            let n = ti(),
                i = td(e);
            return null == n || null == i ? null : n.capture(i, t);
        },
        r8: function (e) {
            let t = td(e);
            return null != t && Y === t;
        },
        t8: function (e) {
            return null != td(e);
        },
        xW: function (e, t, n, a, c) {
            let _ = ti();
            if (null == _ || e.ownerDocument !== document) return null;
            (null == B &&
                ((V = j()),
                (B = new MutationObserver(W)).observe(document.documentElement, {
                    attributes: !0,
                    attributeFilter: ["class"],
                }),
                B.observe(document.head, { childList: !0, subtree: !0, characterData: !0 })),
                u !== _ &&
                    ((u = _),
                    _.onMessage((e, t, n) => {
                        let i = d.get(e);
                        null != i &&
                            window.dispatchEvent(new MessageEvent("message", { data: t, origin: n, source: i.source }));
                    }),
                    _.onLoad((e) => d.get(e)?.onLoad()),
                    _.onCursor((e, t) => {
                        let n = d.get(e)?.inputTarget;
                        null != n &&
                            (function (e, t, n) {
                                let i = tt.get(e);
                                if (null == i) {
                                    null == te &&
                                        ((te = document.createElement("style")), document.head.appendChild(te));
                                    let n = te.sheet;
                                    if (null == n) return;
                                    let r = tn++;
                                    t.setAttribute(e9, String(r));
                                    let a = n.insertRule(`[${e9}="${r}"] {}`, n.cssRules.length);
                                    ((i = n.cssRules[a]), tt.set(e, i));
                                }
                                i.style.cursor = n;
                            })(e, n, Object.hasOwn(e7, t) ? e7[t] : t.includes("-panning") ? "all-scroll" : "default");
                    }),
                    _.onUnder?.(eX),
                    _.onExitFullscreen?.((e) => {
                        let t = d.get(e),
                            n = null != t ? ef(t.iframe) : null;
                        null != n && (0, l.sP)(n);
                    }),
                    _.onExit((e, t) => {
                        var n, i;
                        let r,
                            a,
                            s,
                            l = d.get(e);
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
                    _.onFocus((e, t) => {
                        if (d.has(e)) {
                            if (t) {
                                ((Y = e), (0, s.XC)(window, !0));
                                return;
                            }
                            (Y === e && (Y = null), document.hasFocus() || (0, s.XC)(window, !1));
                        }
                    })));
            let f = (function (e, t) {
                let { port1: n } = new MessageChannel();
                return (
                    Object.defineProperty(n, "postMessage", {
                        value: (i, a, s) => {
                            if (s?.length === 1 && (0, r.Hm)(i) && "connection_open" === i[r.Y5]) {
                                let e = d.get(t);
                                e?.source === n &&
                                    e.shell?.postMessage({ message: i, targetOrigin: a }, window.location.origin, s);
                                return;
                            }
                            e.postMessage(t, i, "string" == typeof a ? a : "/").catch(() => {});
                        },
                    }),
                    n
                );
            })(_, t);
            (Object.defineProperty(e, "contentWindow", { configurable: !0, get: () => f }),
                Object.defineProperty(e, "src", { configurable: !0, get: () => n.src }));
            let A = e.parentElement,
                I =
                    null != A
                        ? (function (e, t, n) {
                              let i = new AbortController(),
                                  { signal: r } = i,
                                  a = !1,
                                  s = !1,
                                  l = !1,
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
                                              (o.warn(`frame view ${t} input failed`, e), i());
                                          }),
                                      ));
                              }
                              function h(n) {
                                  let i = null != u ? [u, n] : [n];
                                  for (let n of ((u = null), i))
                                      f(e.sendInput(t, n).catch((e) => o.warn(`frame view ${t} input failed`, e)));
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
                                  (null != i && n.contains(i)) || (h(p("mouseLeave", e)), ez(t, !1));
                              }
                              (I("pointerdown", (e) => {
                                  "mouse" === e.pointerType && (n.setPointerCapture(e.pointerId), (s = !0));
                              }),
                                  I("lostpointercapture", (e) => {
                                      ((s = !1), eF === t && eq(), l && ((l = !1), m(e)));
                                  }),
                                  I("mousedown", (e) => {
                                      (e.preventDefault(), (c = e.buttons), ek === t && eQ());
                                      let n = e8[e.button];
                                      null != n && h({ ...p("mouseDown", e), button: n, clickCount: e.detail });
                                  }),
                                  I("mouseup", (e) => {
                                      c = e.buttons;
                                      let n = e8[e.button];
                                      (null != n && h({ ...p("mouseUp", e), button: n, clickCount: e.detail }),
                                          eF === t && eq());
                                  }));
                              let g = !1;
                              for (let e of (n.addEventListener(
                                  "pointerrawupdate",
                                  (e) => {
                                      (g = "mouse" === e.pointerType) &&
                                          !a &&
                                          ((c = e.buttons), A(p("mouseMove", e)), ez(t, !0));
                                  },
                                  { signal: r },
                              ),
                              I("mousemove", (e) => {
                                  g || ((c = e.buttons), A(p("mouseMove", e)), ez(t, !0));
                              }),
                              I("mouseenter", (e) => {
                                  (h(p("mouseEnter", e)), ez(t, !0));
                              }),
                              I("mouseleave", (e) => {
                                  if (s) {
                                      l = !0;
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
                                              let n = tt.get(e);
                                              if (null == n) return;
                                              (tt.delete(e), t.removeAttribute(e9));
                                              let i = te?.sheet;
                                              if (null == i) return;
                                              let r = [...i.cssRules].indexOf(n);
                                              r >= 0 && i.deleteRule(r);
                                          })(t, n),
                                          ez(t, !1));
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
                          })(_, t, A)
                        : null,
                p = n.colorScheme,
                m = {
                    iframe: e,
                    source: f,
                    shell: null,
                    onLoad: a,
                    inputTarget: A,
                    lastLayout: null,
                    inputSuspended: !1,
                    input: I,
                },
                T = new AbortController();
            function O() {
                d.get(t) === m &&
                    (d.delete(t),
                    S === e && (S = null),
                    ek === t && (ek = null),
                    eH++,
                    eF === t && (eF = null),
                    eB === t && (eB = null),
                    eV === t && (eV = null),
                    w?.visibility?.unobserve(e),
                    e5(),
                    I?.abort(),
                    T.abort(),
                    Y === t && ((Y = null), document.hasFocus() || (0, s.XC)(window, !1)),
                    Reflect.deleteProperty(e, "contentWindow"),
                    Reflect.deleteProperty(e, "src"),
                    0 === d.size
                        ? (null != w &&
                              (w.controller.abort(),
                              w.mutations.disconnect(),
                              w.ancestors?.disconnect(),
                              w.containers?.disconnect(),
                              w.visibility?.disconnect(),
                              (w = null),
                              G.clear(),
                              x.clear(),
                              (k = ""),
                              C.clear(),
                              R.clear(),
                              y.clear(),
                              P.clear(),
                              (v = !1),
                              eK.clear(),
                              (ek = null),
                              (eF = null),
                              (eB = null),
                              (eV = null),
                              eY.clear(),
                              (L = null),
                              (b = !1),
                              (g = null),
                              (h = !1),
                              null != E && (clearTimeout(E), (E = null))),
                          eG([]),
                          B?.disconnect(),
                          (B = null),
                          (F = !1))
                        : null != ed && ed.contains(e) && (eA(null), e0(!0)));
            }
            return (
                e.addEventListener(
                    "focus",
                    () => {
                        setTimeout(() => {
                            d.get(t) === m &&
                                document.activeElement === e &&
                                _.enter(t).catch((e) => o.warn(`frame view ${t} focus failed`, e));
                        }, 0);
                    },
                    { signal: T.signal },
                ),
                d.set(t, m),
                !(function () {
                    if (null != w) return;
                    let e = new AbortController(),
                        { signal: t } = e,
                        n = { capture: !0, signal: t },
                        r = { capture: !0, passive: !0, signal: t };
                    for (let n of ((w = {
                        controller: e,
                        mutations: new MutationObserver(e4),
                        ancestors: "u" > typeof ResizeObserver ? new ResizeObserver(eZ) : null,
                        containers: "u" > typeof ResizeObserver ? new ResizeObserver(e1) : null,
                        visibility:
                            "u" > typeof IntersectionObserver
                                ? new IntersectionObserver(() => e0(!0), {
                                      threshold: [0, 0.01, 0.25, 0.5, 0.75, 0.99, 1],
                                  })
                                : null,
                    }).mutations.observe(document.documentElement, {
                        subtree: !0,
                        childList: !0,
                        attributes: !0,
                        attributeFilter: ["class", "style", "hidden", "open", "data-theme"],
                    }),
                    w.mutations.observe(document.head, { subtree: !0, childList: !0, characterData: !0 }),
                    window.addEventListener("resize", () => e0(!1), { signal: t }),
                    document.addEventListener(
                        "scroll",
                        (e) => {
                            eD(e.target) && e0(!1);
                        },
                        r,
                    ),
                    ["pointerover", "pointerout", "pointerdown", "pointerup", "focusin", "focusout"]))
                        document.addEventListener(n, e1, r);
                    for (let e of ["transitionrun", "animationstart"])
                        document.addEventListener(
                            e,
                            (t) => {
                                let { target: n } = t;
                                if ((0, i.vq)(n, Element)) {
                                    if (null != ek) {
                                        (eY.set(n, 64), eJ(!1));
                                        return;
                                    }
                                    (!(function (e) {
                                        let t = eN(),
                                            n = e;
                                        for (let e = 0; null != n && e < 40; e++, n = n.parentElement) {
                                            if (R.has(n)) return;
                                            if (
                                                "none" === getComputedStyle(n).pointerEvents &&
                                                ((null != t && n.contains(t)) || eb(n))
                                            ) {
                                                (R.add(n), e0(!0));
                                                return;
                                            }
                                        }
                                    })(n),
                                        eD(n) ? (C.add(n), e0(!0)) : "transitionrun" === e && N.has(n) && e0(!0));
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
                                    null != ek && (eY.set(t, 0), eJ(!1));
                                    for (let e of [...R])
                                        e.contains(t) &&
                                            ((e.isConnected && "none" === getComputedStyle(e).pointerEvents) ||
                                                (R.delete(e), e0(!0)));
                                    C.delete(t) && e0(!0);
                                }
                            },
                            n,
                        );
                    for (let e of (document.addEventListener(
                        "load",
                        (e) => {
                            let { target: t } = e;
                            (0, i.vq)(t, HTMLLinkElement) && e0(!0);
                        },
                        n,
                    ),
                    ec))
                        window.matchMedia(e).addEventListener("change", () => e0(!0), { signal: t });
                    let a = (0, l.a3)(document, () => e0(!0));
                    for (let e of (t.addEventListener("abort", a), ["dragstart", "dragenter"]))
                        document.addEventListener(e, () => eQ(), r);
                    document.addEventListener(
                        "pointerover",
                        (e) => {
                            let { target: t } = e;
                            if (null == eB) return;
                            let n = d.get(eB)?.inputTarget;
                            (null != n && (0, i.vq)(t, Element) && n.contains(t)) || ez(eB, !1);
                        },
                        r,
                    );
                })(),
                w?.visibility?.observe(e),
                e5(),
                _.create(t, n).then(
                    (e) => {
                        d.get(t) === m &&
                            ((m.shell = window.open(e.url, e.name)),
                            null == m.shell &&
                                (o.error(`frame view ${t} shell did not open`),
                                O(),
                                _.destroy(t).catch(() => {}),
                                c?.()));
                    },
                    (e) => {
                        d.get(t) === m && (o.error(`frame view ${t} was not created`, e), O(), c?.());
                    },
                ),
                e0(!0),
                {
                    destroy() {
                        d.get(t) === m && (O(), _.destroy(t).catch(() => {}));
                    },
                    setInputSuspended(e) {
                        ((m.inputSuspended = e), e && ek === t && eQ(), I?.setSuspended(e));
                    },
                    setColorScheme(e) {
                        e !== p &&
                            d.get(t) === m &&
                            ((p = e),
                            _.setColorScheme(t, e).catch((e) => o.warn(`frame view ${t} color scheme failed`, e)));
                    },
                }
            );
        },
    },
);
