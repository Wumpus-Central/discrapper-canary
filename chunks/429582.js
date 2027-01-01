(n(321073), n(205816));
var i = n(621466),
    r = n(535558),
    a = n(611599),
    s = n(192308),
    l = n(350723),
    o = n(475815);
let d = new a.Vy("NativeFrameView"),
    u = new Map(),
    c = null,
    _ = !1,
    E = [250, 1e3, 2e3],
    f = null,
    A = null,
    h = 0,
    I = 0,
    p = !1,
    m = !1,
    g = 0,
    T = !1,
    S = null,
    N = null,
    C = null,
    O = new WeakSet(),
    R = new Set();
function y() {
    let e = !1;
    for (let t of R) {
        if (!t.isConnected) {
            R.delete(t);
            continue;
        }
        if ("function" != typeof t.getAnimations) return !0;
        let n = t.getAnimations();
        0 === n.length
            ? R.delete(t)
            : n.some((e) => {
                  let { playState: t } = e;
                  return "running" === t;
              }) && (e = !0);
    }
    return e;
}
let L = new Set(),
    b = new Set(),
    D = null,
    v = !1,
    P = !1,
    M = !1,
    U = new Set(),
    w = new WeakMap(),
    G = 1,
    x = null,
    k = new Set(),
    F = new Set(),
    B = "",
    V = !1,
    H = null,
    j = "",
    W = /^(?:theme-|custom-theme-background$|custom-client-theme$)/;
function Y() {
    let e = [...document.documentElement.classList].filter((e) => W.test(e)).sort(),
        t = document.querySelector("style[data-client-themes]")?.textContent ?? "";
    return `${e.join(" ")}
${t}`;
}
function K() {
    let e = Y();
    e !== j && ((j = e), (V = !0), e2(!0));
}
let $ = null,
    z = "data-native-frame-view-hole",
    X = "data-native-frame-view-covered",
    q = "data-native-frame-view-mask",
    Q = "data-native-frame-view-fullscreen",
    J = "data-native-frame-view-fullscreen-root",
    Z = "data-native-frame-view-floating",
    ee = "data-native-frame-view-pointer-scope",
    et = `[${ee}]`.repeat(4),
    en = ["x", "y", "width", "height", "top-left", "top-right", "bottom-right", "bottom-left"],
    ei = ["color", "image", "size", "position", "repeat", ...en];
function er(e, t) {
    let n = `var(--native-frame-view-hole-${e})`;
    return `radial-gradient(circle at ${t}, transparent calc(${n} - 1px), #000 ${n})`;
}
function ea(e, t, n) {
    return `calc(var(--native-frame-view-hole-${e}) + var(--native-frame-view-hole-${t}) - var(--native-frame-view-hole-${n}))`;
}
let es = `
${ei.map((e) => `@property --native-frame-view-hole-${e} { syntax: '*'; inherits: false; }`).join("\n")}
[${z}] {
  background: transparent !important;
}
[${z}]::before {
  ${ei.map((e) => `--native-frame-view-hole-${e}: inherit;`).join("\n  ")}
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
    ${er("top-left", "100% 100%")},
    ${er("top-right", "0 100%")},
    ${er("bottom-right", "0 0")},
    ${er("bottom-left", "100% 0")},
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
    ${ea("x", "width", "top-right")} var(--native-frame-view-hole-y),
    ${ea("x", "width", "bottom-right")} ${ea("y", "height", "bottom-right")},
    var(--native-frame-view-hole-x) ${ea("y", "height", "bottom-left")},
    0 0,
    var(--native-frame-view-hole-x) var(--native-frame-view-hole-y);
  mask-repeat: no-repeat;
  /* The box less the hole, then the corners added back. */
  mask-composite: add, add, add, add, subtract, add;
}
[${X}] {
  background: transparent !important;
}
[${q}] {
  mask-image: linear-gradient(#000, #000), linear-gradient(#000, #000);
  mask-size: 100% 100%, var(--native-frame-view-hole-width) var(--native-frame-view-hole-height);
  mask-position: 0 0, var(--native-frame-view-hole-x) var(--native-frame-view-hole-y);
  mask-repeat: repeat, no-repeat;
  mask-origin: padding-box;
  mask-clip: no-clip;
  mask-composite: subtract;
}
html[${J}] {
  visibility: hidden !important;
  background: transparent !important;
}
html[${J}] body {
  background: transparent !important;
}
[${Q}] {
  visibility: visible !important;
}
[${Q}]::backdrop {
  background: transparent !important;
}
/* Specific enough to win over the important rules that turn pointer events off, like Discord's animating layers. */
html body ${et}, html body ${et} * {
  pointer-events: auto !important;
}`,
    el = [
        ["--native-frame-view-hole-color", "backgroundColor"],
        ["--native-frame-view-hole-image", "backgroundImage"],
        ["--native-frame-view-hole-size", "backgroundSize"],
        ["--native-frame-view-hole-position", "backgroundPosition"],
        ["--native-frame-view-hole-repeat", "backgroundRepeat"],
    ],
    eo = new Map(),
    ed = new Map(),
    eu = new Set(),
    ec = null,
    e_ = null,
    eE = [
        "(prefers-color-scheme: dark)",
        "(prefers-reduced-motion: reduce)",
        "(prefers-contrast: more)",
        "(forced-colors: active)",
        "(resolution: 2dppx)",
    ];
function ef(e) {
    return "rgba(0, 0, 0, 0)" !== e.backgroundColor || "none" !== e.backgroundImage;
}
function eA(e, t) {
    for (let [t] of (e.removeAttribute(z), el)) e.style.removeProperty(t);
    for (let t of en) e.style.removeProperty(`--native-frame-view-hole-${t}`);
    (t && (e.style.position = ""), eo.delete(e), (m = !0));
}
function eh(e) {
    let t = (0, o.UE)();
    return (0, i.vq)(t, HTMLElement) && t.contains(e) ? t : null;
}
function eI(e) {
    e !== ec &&
        (null != ec && (ec.removeAttribute(Q), document.documentElement.removeAttribute(J)),
        null != (ec = e) && (ec.setAttribute(Q, ""), document.documentElement.setAttribute(J, "")),
        (m = !0));
}
let ep = 2 / 64;
function em(e) {
    return Math.round(e * window.devicePixelRatio) / window.devicePixelRatio;
}
function eg(e) {
    let t = parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function eT(e) {
    let { left: t, top: n, right: i, bottom: r } = e.getBoundingClientRect(),
        { borderLeftWidth: a, borderTopWidth: s } = getComputedStyle(e);
    return { left: t, top: n, right: i, bottom: r, borderLeft: eg(a), borderTop: eg(s) };
}
function eS(e, t, n) {
    let i = n.left + n.borderLeft,
        r = n.top + n.borderTop,
        a = em(t.x),
        s = em(t.y),
        l = em(t.x + t.width) - a + ep,
        o = em(t.y + t.height) - s + ep;
    (e.style.setProperty("--native-frame-view-hole-x", `${a - i}px`),
        e.style.setProperty("--native-frame-view-hole-y", `${s - r}px`),
        e.style.setProperty("--native-frame-view-hole-width", `${l}px`),
        e.style.setProperty("--native-frame-view-hole-height", `${o}px`),
        e.style.setProperty("--native-frame-view-hole-top-left", `${t.corners.topLeft}px`),
        e.style.setProperty("--native-frame-view-hole-top-right", `${t.corners.topRight}px`),
        e.style.setProperty("--native-frame-view-hole-bottom-right", `${t.corners.bottomRight}px`),
        e.style.setProperty("--native-frame-view-hole-bottom-left", `${t.corners.bottomLeft}px`));
}
function eN(e) {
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
function eC(e) {
    let t = w.get(e);
    return (null == t && ((t = G++), w.set(e, t)), t);
}
function eO() {
    if (null != C) return C;
    for (let e of u.values()) return e.iframe;
    return null;
}
function eR(e, t) {
    if (null == N) return !1;
    let { x: n, y: i, width: r, height: a } = N,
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
let ey = new Set(["IMG", "VIDEO", "CANVAS", "IFRAME", "OBJECT", "EMBED", "INPUT", "TEXTAREA", "SELECT"]);
function eL(e) {
    return null != e && "" !== e && "none" !== e;
}
function eb(e) {
    let t = getComputedStyle(e);
    if (ef(t) || eL(t.boxShadow) || eL(t.backdropFilter) || (eL(t.outlineStyle) && parseFloat(t.outlineWidth) > 0))
        return !0;
    for (let e of ["top", "right", "bottom", "left"])
        if (parseFloat(t.getPropertyValue(`border-${e}-width`)) > 0 && eL(t.getPropertyValue(`border-${e}-style`)))
            return !0;
    if (ey.has(e.tagName) || e instanceof SVGElement) return !0;
    for (let t of ["::before", "::after"]) {
        let { content: n } = getComputedStyle(e, t);
        if (eL(n) && "normal" !== n) return !0;
    }
    return [...e.childNodes].some((e) => e.nodeType === Node.TEXT_NODE && "" !== (e.textContent ?? "").trim());
}
function eD(e) {
    if (!e.isConnected) return !1;
    let t = [e];
    for (let n = 0; n < t.length; n++) {
        if (n >= 200)
            return (function (e) {
                let t = eO();
                if (null == N || null == t) return !0;
                let n = N;
                return ew(() => {
                    for (let [i, r] of eN(n))
                        for (let n of document.elementsFromPoint(i, r)) {
                            if (n.contains(t) || eo.has(n) || ed.has(n)) break;
                            if (e.contains(n) && (n.checkVisibility?.({ opacityProperty: !0 }) ?? !0) && eb(n))
                                return !0;
                        }
                    return !1;
                }, e);
            })(e);
        let i = t[n];
        if (i.checkVisibility?.({ opacityProperty: !0 }) === !1) continue;
        let r = eR(i, 0);
        if ((i.checkVisibility?.({ visibilityProperty: !0 }) ?? !0) && r && eb(i)) return !0;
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
                    (eL(t.transform) || eL(t.filter))
                );
            })(i)) ||
            t.push(...i.children);
    }
    return !1;
}
function ev(e) {
    if (null == N || !(0, i.vq)(e, Element)) return !1;
    let { x: t, y: n, width: r, height: a } = N,
        s = e.getBoundingClientRect();
    return s.right > t && s.left < t + r && s.bottom > n && s.top < n + a;
}
function eP(e) {
    if (null == e || e === document || e === window) return !0;
    if (!(0, i.vq)(e, Element)) return !1;
    for (let t of u.values()) if (e.contains(t.iframe)) return !0;
    return !1;
}
function eM(e) {
    let t = eU(e);
    if (null == t) return !1;
    for (let n of [...eo.keys(), ...ed.keys(), ...eu]) if (t.contains(n) && !n.contains(e)) return !0;
    return !1;
}
function eU(e) {
    let t = null;
    for (let n = e.parentElement; null != n && n !== document.body; n = n.parentElement)
        "none" === getComputedStyle(n).pointerEvents && (t = n);
    return t;
}
function ew(e) {
    for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
    let r = [...L, ...n].filter((e) => e?.isConnected === !0);
    for (let e of r) e.setAttribute(ee, "");
    try {
        return e();
    } finally {
        for (let e of r) e.removeAttribute(ee);
    }
}
function eG(e) {
    let { iframe: t, clip: n } = e;
    return ew(() => {
        let e = [];
        for (let [i, r] of eN(n)) {
            let n = document.elementsFromPoint(i, r),
                a = n.findIndex((e) => e.contains(t));
            if (a < 0) {
                e.push("-");
                continue;
            }
            for (let t of n.slice(a)) {
                let n = eC(t);
                if (eo.has(t) || ed.has(t)) {
                    e.push(`${n}p`);
                    continue;
                }
                let { backgroundColor: i, backgroundImage: r } = getComputedStyle(t);
                e.push(`${n}:${i}:${"none" === r ? "" : r.length}`);
            }
            e.push("/");
        }
        for (let t of b) e.push(`pin${eC(t)}`);
        return e.join(" ");
    }, eU(t));
}
function ex() {
    let e = C;
    if (null != e && eM(e)) return ((M = !0), !0);
    if (M || null == D || null == e) return !1;
    for (let t of u.values()) if (t.iframe !== e && tl(t.iframe)?.clip != null) return !1;
    let t = tl(e);
    return t?.clip != null && JSON.stringify(t) === D.layout && eG({ iframe: e, clip: t.clip }) === D.value;
}
function ek(e) {
    ((T = !1), (N = e[0]?.clip ?? null), (C = 1 === e.length ? e[0].iframe : null), (g = performance.now()));
    let t = null;
    for (let { iframe: n } of e) {
        let e = eh(n);
        null != e && (t = e);
    }
    if ((null != ec && (V || t !== ec) && eI(null), V)) {
        for (let e of ((V = !1), ed.keys())) e.removeAttribute(X);
        for (let [e, t] of (ed.clear(), [...eo])) eA(e, t);
    }
    null == e_ &&
        e.length > 0 &&
        (((e_ = document.createElement("style")).textContent = es), document.head.appendChild(e_));
    let n = new Map(),
        r = new Set(),
        a = new Set(),
        s = new Set(),
        l = new Map(),
        o = new Set();
    for (let { iframe: t } of e) for (let e = t; null != e; e = e.parentElement) o.add(e);
    function d(e, t) {
        !(!(0, i.vq)(e, HTMLElement) || n.has(e)) && (eo.has(e) || ed.has(e) || ef(getComputedStyle(e))) && n.set(e, t);
    }
    for (let { iframe: t, clip: n } of e) {
        let e = t.closest(`[${Z}]`),
            u = eh(t);
        if (null != u)
            for (let e = u.parentElement; null != e && e !== document.documentElement; e = e.parentElement)
                for (let t of e.children) !o.has(t) && (0, i.vq)(t, HTMLElement) && l.set(t, n);
        for (let e = t.parentElement; null != e; e = e.parentElement) d(e, n);
        for (let i of (ew(() => {
            for (let [i, u] of eN(n)) {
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
        }, eU(t)),
        [...b]))
            !i.isConnected || a.has(i) || "none" !== getComputedStyle(i).pointerEvents
                ? b.delete(i)
                : ev(i) && (r.add(i), d(i, n));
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
                        if (eo.has(e))
                            return [
                                e.style.getPropertyValue("--native-frame-view-hole-color"),
                                e.style.getPropertyValue("--native-frame-view-hole-image"),
                            ];
                        let t = ed.get(e);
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
        for (let e of ed.keys()) a.has(e) || e.removeAttribute(X);
        for (let t of a.keys()) (e.delete(t), ed.has(t) || t.setAttribute(X, ""));
        for (let [e, t] of (ed.clear(), a)) ed.set(e, t);
    })(n),
    [...eo]))
        n.has(e) || eA(e, t);
    for (let e of [...eu])
        u.has(e) ||
            (function (e) {
                for (let t of (e.removeAttribute(q), en)) e.style.removeProperty(`--native-frame-view-hole-${t}`);
                (eu.delete(e), (m = !0));
            })(e);
    for (let e of n.keys())
        !(function (e) {
            if (eo.has(e)) return;
            let t = getComputedStyle(e);
            for (let [n, i] of el) e.style.setProperty(n, t[i]);
            let n = "static" === t.position;
            (n && (e.style.position = "relative"), e.setAttribute(z, ""), eo.set(e, n), (m = !0));
        })(e);
    for (let e of u.keys()) (e.setAttribute(q, ""), eu.has(e) || (m = !0), eu.add(e));
    let E = new Map([...n, ...u]),
        f = new Map([...E.keys()].map((e) => [e, eT(e)]));
    for (let [e, t] of E) eS(e, t, f.get(e));
    let A = { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
    for (let e of f.values())
        A = {
            left: Math.max(A.left, e.left),
            top: Math.max(A.top, e.top),
            right: Math.min(A.right, e.right),
            bottom: Math.min(A.bottom, e.bottom),
        };
    ((S = E.size > 0 && 1 === e.length ? A : null),
        (O = new WeakSet([...n.keys(), ...r, ...o])),
        (function (e, t) {
            if (null == x) return;
            let n = "";
            for (let e of t) n += `${eC(e)},`;
            for (let { iframe: t } of e) n += `|${eC(t)}`;
            if (n === B) return;
            B = n;
            let i = new Set();
            function r(e) {
                for (let t = e; null != t; t = t.parentElement)
                    i.has(t) || "normal" === getComputedStyle(t).containerType || i.add(t);
            }
            for (let { iframe: t } of e) r(t);
            for (let e of t) r(e);
            for (let e of F) i.has(e) || x.containers?.unobserve(e);
            for (let e of i) F.has(e) || x.containers?.observe(e);
            for (let e of (F.clear(), i)) F.add(e);
        })(e, r),
        eI(t),
        x?.mutations.takeRecords(),
        (D = null),
        (v = !0));
}
function eF(e) {
    for (let [t, n] of ((N = e), [...eo.keys(), ...eu].map((e) => [e, eT(e)]))) eS(t, e, n);
    (x?.mutations.takeRecords(), (T = !0));
}
let eB = null,
    eV = null,
    eH = null,
    ej = null,
    eW = 0,
    eY = !1,
    eK = !1,
    e$ = new Map(),
    ez = new Set();
function eX(e, t) {
    let { x: n, y: i, width: r, height: a } = t;
    for (let t = 0; t < 5; t++)
        for (let s = 0; s < 5; s++) {
            let l = document.elementFromPoint(n + 2 + ((r - 4) * s) / 4, i + 2 + ((a - 4) * t) / 4);
            if (
                null == l ||
                l === document.body ||
                l === document.documentElement ||
                (!e.contains(l) && !l.contains(e) && !eo.has(l) && !ed.has(l) && ![...eu].some((e) => e.contains(l)))
            )
                return !1;
        }
    return !0;
}
function eq(e, t) {
    if (t) {
        if (eH === e) return;
        ((eH = e), (eV = e), eJ());
        return;
    }
    eH === e && ((eH = null), (eV = null), ej === e && (ej = null), eB === e && eZ(!1));
}
function eQ(e) {
    eB === e && (eH === e && ((eH = null), (eV = null), ej === e && (ej = null)), eZ(!1, !1));
}
function eJ() {
    let e = eV,
        t = ta();
    if (null == e || ej === e || null != eB || null != f || t?.setOnTop == null || (null != C && eM(C))) return;
    let n = u.get(e),
        i = n?.inputTarget,
        r = n?.input;
    if (null == n || n.iframe !== C || null == i || null == r || n.inputSuspended || !r.idle() || null == N || y())
        return;
    for (let e of L) e.isConnected || L.delete(e);
    for (let e of ez) eD(e) || ez.delete(e);
    if (ez.size > 0 || [...L].some((e) => !e.contains(n.iframe) && eD(e)) || [...b].some(eD) || !eX(i, N)) return;
    ((eB = e), null != A && (clearTimeout(A), (A = null)));
    let a = ++eW;
    function s(t) {
        eB === e && eW === a && ((eB = null), t && ((ej = e), (eV = null)), e6(), e3());
    }
    r.drained()
        .then(() => (eB === e && eW === a && r.idle() ? t.setOnTop(e, !0) : null))
        .then(
            (e) => {
                !0 !== e && s(!1 === e);
            },
            (t) => {
                (d.warn(`frame view ${e} could not go on top`, t), s(!0));
            },
        );
}
function eZ() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = eB;
    if (null != n) {
        if (
            ((eB = null),
            eW++,
            e$.clear(),
            t &&
                ta()
                    ?.setOnTop?.(n, !1)
                    .catch((e) => d.warn(`frame view ${n} could not go back under`, e)),
            e)
        )
            return void e2(!0);
        (e6(), e3());
    }
}
function e0(e) {
    null == eB ||
        (e && (eK = !0),
        eY ||
            ((eY = !0),
            requestAnimationFrame(() => {
                eY = !1;
                let e = null != eB ? u.get(eB) : null,
                    t = new Map(e$);
                e$.clear();
                let n = eK;
                if (((eK = !1), null != e)) {
                    if (JSON.stringify(tl(e.iframe)) !== e.lastLayout) return void eZ();
                    for (let n of t.keys())
                        if (
                            !(!n.isConnected || n === e.iframe || n.contains(e.iframe) || O.has(n)) &&
                            eR(n, t.get(n) ?? 0)
                        ) {
                            (ez.add(n), eZ());
                            return;
                        }
                    n && null != e.inputTarget && null != N && !eX(e.inputTarget, N) && eZ();
                }
            })));
}
function e1() {
    e2(
        null == eB &&
            (function () {
                let e = ta();
                if (null == e) return !1;
                let t = !1;
                for (let [n, i] of u) {
                    let r = tl(i.iframe),
                        a = JSON.stringify(r);
                    a !== i.lastLayout &&
                        ((i.lastLayout = a),
                        (t = !0),
                        e.setLayout(n, r).catch((e) => d.warn(`frame view ${n} layout failed`, e)));
                }
                return t;
            })(),
    );
}
function e2(e) {
    if (0 !== u.size) {
        if (null != eB) return void eZ();
        (e && (p = !0),
            (h = 0),
            null != A && (clearTimeout(A), (A = null)),
            (I = 0),
            (f ??= requestAnimationFrame(e5)));
    }
}
function e3() {
    null != eB
        ? e0(!0)
        : 0 === u.size ||
          null == N ||
          P ||
          ((P = !0),
          requestAnimationFrame(() => {
              ((P = !1), ex() || e2(!0));
          }));
}
function e6() {
    null == eB && null == A && u.size > 0 && (A = setTimeout(e4, E[h]));
}
function e4() {
    if (((A = null), null == f && 0 !== u.size)) {
        if (ex()) {
            ((h = Math.min(h + 1, E.length - 1)), e6(), eJ());
            return;
        }
        ((p = !0),
            (I = 9),
            (h = e5() ? 0 : Math.min(h + 1, E.length - 1)),
            null != A && (clearTimeout(A), (A = null), e6()));
    }
}
function e5() {
    f = null;
    let e = ta();
    if (null == e) return !1;
    let t = [],
        n = !1;
    for (let [i, r] of u) {
        let a = tl(r.iframe);
        a?.clip != null &&
            t.push({
                iframe: r.iframe,
                clip: {
                    ...a.clip,
                    corners: (function (e, t) {
                        let n = eh(e),
                            i = { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
                            r = t.x + t.width,
                            a = t.y + t.height;
                        for (let s = e.parentElement; null != s; s = s.parentElement) {
                            let e = getComputedStyle(s);
                            if ("visible" !== e.overflowX || "visible" !== e.overflowY) {
                                let n = s.getBoundingClientRect(),
                                    l = Math.min(n.width, n.height),
                                    o = {
                                        topLeft: to(e.borderTopLeftRadius, l),
                                        topRight: to(e.borderTopRightRadius, l),
                                        bottomRight: to(e.borderBottomRightRadius, l),
                                        bottomLeft: to(e.borderBottomLeftRadius, l),
                                    };
                                if (o.topLeft > 0 || o.topRight > 0 || o.bottomRight > 0 || o.bottomLeft > 0) {
                                    let s = {
                                            left: eg(e.borderLeftWidth),
                                            top: eg(e.borderTopWidth),
                                            right: eg(e.borderRightWidth),
                                            bottom: eg(e.borderBottomWidth),
                                        },
                                        l = t.x - (n.left + s.left),
                                        d = t.y - (n.top + s.top),
                                        u = n.right - s.right - r,
                                        c = n.bottom - s.bottom - a;
                                    ((i.topLeft = Math.max(i.topLeft, td(o.topLeft - Math.min(s.left, s.top), l, d))),
                                        (i.topRight = Math.max(
                                            i.topRight,
                                            td(o.topRight - Math.min(s.right, s.top), u, d),
                                        )),
                                        (i.bottomRight = Math.max(
                                            i.bottomRight,
                                            td(o.bottomRight - Math.min(s.right, s.bottom), u, c),
                                        )),
                                        (i.bottomLeft = Math.max(
                                            i.bottomLeft,
                                            td(o.bottomLeft - Math.min(s.left, s.bottom), l, c),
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
            ((r.lastLayout = s), (n = !0), e.setLayout(i, a).catch((e) => d.warn(`frame view ${i} layout failed`, e)));
    }
    let i = p;
    ((p = !1), (m = !1));
    let r = n || V || i,
        a = 1 === t.length && eM(t[0].iframe);
    if (a) (r && eF(t[0].clip), (r = !1), (M = !0));
    else if (M) {
        for (let e of ((M = !1), (r = !0), U)) {
            if (!e.isConnected || !ev(e)) continue;
            let t = getComputedStyle(e);
            "none" === t.pointerEvents && ef(t) && b.add(e);
        }
        U.clear();
    } else if (!V && !i) {
        let e = performance.now() - g >= 250;
        if (n && !e && 1 === t.length && eo.size + eu.size > 0 && null != S) {
            let { x: e, y: n, width: i, height: a } = t[0].clip;
            e >= S.left - 0.5 &&
                n >= S.top - 0.5 &&
                e + i <= S.right + 0.5 &&
                n + a <= S.bottom + 0.5 &&
                (eF(t[0].clip), (r = !1));
        } else e && (n || I < 10) && (r = !0);
    }
    if ((r && ek(t), 0 === u.size)) return n;
    let s = n || m;
    if ((I = s ? 0 : I + 1) < 10 || y()) f = requestAnimationFrame(e5);
    else {
        if (a) return (e6(), s);
        (T && ek(t),
            v &&
                ((v = !1),
                (function (e) {
                    if (((D = null), 1 !== e.length)) return;
                    let { iframe: t } = e[0],
                        n = tl(t);
                    n?.clip != null && (D = { layout: JSON.stringify(n), value: eG({ iframe: t, clip: n.clip }) });
                })(t)),
            e6(),
            eJ());
    }
    return s;
}
function e8(e) {
    if (null != eB) {
        let t = 200,
            n = !1;
        for (let r of e)
            if ("childList" === r.type) {
                for (let e of r.addedNodes)
                    if ((0, i.vq)(e, Element) && !(t <= 0)) {
                        for (let n of [e, ...e.querySelectorAll("*")].slice(0, t)) (t--, e$.set(n, 0));
                        ("STYLE" === e.nodeName || "LINK" === e.nodeName) && (n = !0);
                    }
            } else "attributes" === r.type && (0, i.vq)(r.target, Element) ? e$.set(r.target, 0) : (n = !0);
        e0(n);
        return;
    }
    if (
        !(
            0 === u.size ||
            (function (e) {
                let t = eO(),
                    n = !1,
                    r = null,
                    a = 200;
                if (M) {
                    for (let t of e)
                        for (let e of t.addedNodes)
                            if ((0, i.vq)(e, Element) && !(a <= 0))
                                for (let t of [e, ...e.querySelectorAll("*")].slice(0, a)) (a--, U.add(t));
                    return !1;
                }
                for (let s of e) {
                    if (a <= 0) break;
                    let { target: e } = s;
                    if ("attributes" === s.type && (0, i.vq)(e, Element)) {
                        if ("class" !== s.attributeName && "style" !== s.attributeName) continue;
                        let i = L.has(e);
                        if (!i && !(null != t && e.contains(t)) && !ev(e)) continue;
                        let r = "none" === getComputedStyle(e).pointerEvents;
                        r && !i ? (L.add(e), (n = !0)) : !r && i && (L.delete(e), (n = !0));
                    } else if ("childList" === s.type) {
                        for (let e of s.addedNodes)
                            if ((0, i.vq)(e, Element))
                                for (let i of [e, ...e.querySelectorAll("*")].slice(0, a)) {
                                    if ((a--, !ev(i))) continue;
                                    let e = getComputedStyle(i);
                                    if ("none" === e.pointerEvents && ef(e)) {
                                        if ((r ??= null != t && eM(t))) {
                                            U.add(i);
                                            continue;
                                        }
                                        let e = i.parentElement;
                                        if (null != e && "none" === getComputedStyle(e).pointerEvents) continue;
                                        (b.add(i), (n = !0));
                                    }
                                }
                    }
                }
                return (n && e2(!0), n);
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
                return void e2(!0);
            if ("childList" === t.type) {
                if (n.some((e) => (0, i.vq)(e, Element) && (null != N || eP(e)))) return void e2(!0);
            } else if ((0, i.vq)(e, Element) && (O.has(e) || eP(e))) return void e2(!0);
        }
        e.some((e) => "attributes" === e.type) && e3();
    }
}
function e7() {
    if (null == x) return;
    let e = new Set();
    for (let t of u.values()) for (let n = t.iframe; null != n; n = n.parentElement) e.add(n);
    for (let t of k) e.has(t) || x.ancestors?.unobserve(t);
    for (let t of e) k.has(t) || x.ancestors?.observe(t);
    for (let t of (k.clear(), e)) k.add(t);
}
let e9 = ["left", "middle", "right"],
    te = {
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
    tt = "data-native-frame-view-cursor",
    tn = null,
    ti = new Map(),
    tr = 1;
function ta() {
    return window.DiscordNative?.frameView ?? null;
}
function ts(e, t) {
    let n = Math.max(e.x, t.left),
        i = Math.max(e.y, t.top);
    return {
        x: n,
        y: i,
        width: Math.max(0, Math.min(e.x + e.width, t.right) - n),
        height: Math.max(0, Math.min(e.y + e.height, t.bottom) - i),
    };
}
function tl(e) {
    if (!e.isConnected) return null;
    let t = e.getBoundingClientRect();
    if (t.width <= 0 || t.height <= 0) return null;
    let n = { x: t.left, y: t.top, width: t.width, height: t.height },
        i = e.offsetWidth > 0 ? t.width / e.offsetWidth : 1,
        r = ta()?.supportsLayoutScale === !0 && Math.abs(i - 1) > 0.001 ? Math.round(1e4 * i) / 1e4 : void 0,
        { devicePixelRatio: a } = window;
    if (!e.checkVisibility({ opacityProperty: !0, visibilityProperty: !0 }))
        return { frame: n, clip: null, devicePixelRatio: a, ...(null != r ? { scale: r } : {}) };
    let s = eh(e),
        l = ts(n, { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight });
    for (let t = e.parentElement; null != t && l.width > 0; t = t.parentElement) {
        let { overflowX: e, overflowY: n } = getComputedStyle(t);
        if ((("visible" !== e || "visible" !== n) && (l = ts(l, t.getBoundingClientRect())), t === s)) break;
    }
    return {
        frame: n,
        clip:
            (l = (function (e, t) {
                let { x: n, y: i, width: r, height: a } = e,
                    s = Math.ceil(n * t - tu) / t + 0,
                    l = Math.ceil(i * t - tu) / t + 0;
                return {
                    x: s,
                    y: l,
                    width: Math.max(0, Math.floor((n + r) * t + tu) / t - s),
                    height: Math.max(0, Math.floor((i + a) * t + tu) / t - l),
                };
            })(l, a)).width > 0 && l.height > 0
                ? l
                : null,
        devicePixelRatio: a,
        ...(null != r ? { scale: r } : {}),
    };
}
function to(e, t) {
    let n = eg(e);
    return /^[\d.]+%/.test(e) ? (n / 100) * t : n;
}
function td(e, t, n) {
    let i = Math.max(0, t),
        r = Math.max(0, n);
    return i < e && r < e ? e - Math.min(i, r) : 0;
}
let tu = 1 / 64;
function tc(e) {
    for (let [t, n] of u) if (n.iframe === e) return t;
    return null;
}
function t_() {
    let e = $;
    if (null == e) return;
    null != eB && eZ();
    let t = ta();
    null != t &&
        (async function (e, t) {
            try {
                await e.focusOwner?.(t);
            } catch {}
        })(t, e);
}
let tE = null;
n.d(
    t,
    {},
    {
        FO: function (e) {
            let t = ta(),
                n = tc(e);
            return null != n && t?.openDevTools != null && (tE ??= t.canOpenDevTools?.() === !0)
                ? async () => {
                      try {
                          await t.openDevTools?.(n);
                      } catch (e) {
                          d.warn(`frame view ${n} DevTools did not open`, e);
                      }
                  }
                : null;
        },
        GS: function () {
            return ta()?.supportsLayoutScale === !0;
        },
        H3: function (e) {
            for (let t of u.values())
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
            let t = ta();
            return null != t && (1 === e || !0 === t.supportsShimPort);
        },
        KQ: Z,
        oe: function (e, t) {
            let n = ta(),
                i = tc(e);
            return null == n || null == i ? null : n.capture(i, t);
        },
        pj: t_,
        r8: function (e) {
            let t = tc(e);
            return null != t && $ === t;
        },
        t8: function (e) {
            return null != tc(e);
        },
        xW: function (e, t, n, a, E) {
            let f = ta();
            if (null == f || e.ownerDocument !== document) return null;
            (null == H &&
                ((j = Y()),
                (H = new MutationObserver(K)).observe(document.documentElement, {
                    attributes: !0,
                    attributeFilter: ["class"],
                }),
                H.observe(document.head, { childList: !0, subtree: !0, characterData: !0 })),
                _ ||
                    ((_ = !0),
                    s.re.subscribe(() => {
                        null != $ && (0, s.ue)() && t_();
                    })),
                c !== f &&
                    ((c = f),
                    f.onMessage((e, t, n) => {
                        let i = u.get(e);
                        null != i &&
                            window.dispatchEvent(new MessageEvent("message", { data: t, origin: n, source: i.source }));
                    }),
                    f.onLoad((e) => u.get(e)?.onLoad()),
                    f.onCursor((e, t) => {
                        let n = u.get(e)?.inputTarget;
                        null != n &&
                            (function (e, t, n) {
                                let i = ti.get(e);
                                if (null == i) {
                                    null == tn &&
                                        ((tn = document.createElement("style")), document.head.appendChild(tn));
                                    let n = tn.sheet;
                                    if (null == n) return;
                                    let r = tr++;
                                    t.setAttribute(tt, String(r));
                                    let a = n.insertRule(`[${tt}="${r}"] {}`, n.cssRules.length);
                                    ((i = n.cssRules[a]), ti.set(e, i));
                                }
                                i.style.cursor = n;
                            })(e, n, Object.hasOwn(te, t) ? te[t] : t.includes("-panning") ? "all-scroll" : "default");
                    }),
                    f.onUnder?.(eQ),
                    f.onExitFullscreen?.((e) => {
                        let t = u.get(e),
                            n = null != t ? eh(t.iframe) : null;
                        null != n && (0, o.sP)(n);
                    }),
                    f.onExit((e, t) => {
                        var n, i;
                        let r,
                            a,
                            s,
                            l = u.get(e);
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
                    f.onFocus((e, t) => {
                        if (u.has(e)) {
                            if (t) {
                                (($ = e), (0, l.XC)(window, !0));
                                return;
                            }
                            ($ === e && ($ = null), document.hasFocus() || (0, l.XC)(window, !1));
                        }
                    })));
            let h = (function (e, t) {
                let { port1: n } = new MessageChannel();
                return (
                    Object.defineProperty(n, "postMessage", {
                        value: (i, a, s) => {
                            if (s?.length === 1 && (0, r.Hm)(i) && "connection_open" === i[r.Y5]) {
                                let e = u.get(t);
                                e?.source === n &&
                                    e.shell?.postMessage({ message: i, targetOrigin: a }, window.location.origin, s);
                                return;
                            }
                            e.postMessage(t, i, "string" == typeof a ? a : "/").catch(() => {});
                        },
                    }),
                    n
                );
            })(f, t);
            (Object.defineProperty(e, "contentWindow", { configurable: !0, get: () => h }),
                Object.defineProperty(e, "src", { configurable: !0, get: () => n.src }));
            let I = e.parentElement,
                m =
                    null != I
                        ? (function (e, t, n) {
                              let i = new AbortController(),
                                  { signal: r } = i,
                                  a = !1,
                                  s = !1,
                                  l = !1,
                                  o = !1,
                                  u = null,
                                  c = 0,
                                  _ = 0,
                                  E = [];
                              function f(e) {
                                  return (
                                      _++,
                                      e.finally(() => {
                                          if (--_ > 0 || o || null != u) return;
                                          let e = E;
                                          for (let t of ((E = []), e)) t();
                                      })
                                  );
                              }
                              function A(n) {
                                  if (o) {
                                      u = n;
                                      return;
                                  }
                                  function i() {
                                      o = !1;
                                      let e = u;
                                      ((u = null), null == e || r.aborted || A(e));
                                  }
                                  ((o = !0),
                                      f(
                                          e.sendInput(t, n).then(i, (e) => {
                                              (d.warn(`frame view ${t} input failed`, e), i());
                                          }),
                                      ));
                              }
                              function h(n) {
                                  let i = null != u ? [u, n] : [n];
                                  for (let n of ((u = null), i))
                                      f(e.sendInput(t, n).catch((e) => d.warn(`frame view ${t} input failed`, e)));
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
                                  (null != i && n.contains(i)) || (h(p("mouseLeave", e)), eq(t, !1));
                              }
                              (I("pointerdown", (e) => {
                                  "mouse" === e.pointerType && (n.setPointerCapture(e.pointerId), (s = !0));
                              }),
                                  I("lostpointercapture", (e) => {
                                      ((s = !1), eV === t && eJ(), l && ((l = !1), m(e)));
                                  }),
                                  I("mousedown", (e) => {
                                      (e.preventDefault(), (c = e.buttons), eB === t && eZ());
                                      let n = e9[e.button];
                                      null != n && h({ ...p("mouseDown", e), button: n, clickCount: e.detail });
                                  }),
                                  I("mouseup", (e) => {
                                      c = e.buttons;
                                      let n = e9[e.button];
                                      (null != n && h({ ...p("mouseUp", e), button: n, clickCount: e.detail }),
                                          eV === t && eJ());
                                  }));
                              let g = !1;
                              for (let e of (n.addEventListener(
                                  "pointerrawupdate",
                                  (e) => {
                                      (g = "mouse" === e.pointerType) &&
                                          !a &&
                                          ((c = e.buttons), A(p("mouseMove", e)), eq(t, !0));
                                  },
                                  { signal: r },
                              ),
                              I("mousemove", (e) => {
                                  g || ((c = e.buttons), A(p("mouseMove", e)), eq(t, !0));
                              }),
                              I("mouseenter", (e) => {
                                  (h(p("mouseEnter", e)), eq(t, !0));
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
                                              let n = ti.get(e);
                                              if (null == n) return;
                                              (ti.delete(e), t.removeAttribute(tt));
                                              let i = tn?.sheet;
                                              if (null == i) return;
                                              let r = [...i.cssRules].indexOf(n);
                                              r >= 0 && i.deleteRule(r);
                                          })(t, n),
                                          eq(t, !1));
                                  }),
                                  {
                                      abort: () => i.abort(),
                                      setSuspended(e) {
                                          (e && !a && h({ type: "mouseLeave", x: 0, y: 0, modifiers: [] }), (a = e));
                                      },
                                      idle: () => 0 === c && !s,
                                      drained: () =>
                                          0 !== _ || o || null != u ? new Promise((e) => E.push(e)) : Promise.resolve(),
                                  }
                              );
                          })(f, t, I)
                        : null,
                g = n.colorScheme,
                T = {
                    iframe: e,
                    source: h,
                    shell: null,
                    onLoad: a,
                    inputTarget: I,
                    lastLayout: null,
                    inputSuspended: !1,
                    input: m,
                },
                N = new AbortController();
            function y() {
                u.get(t) === T &&
                    (u.delete(t),
                    C === e && (C = null),
                    eB === t && (eB = null),
                    eW++,
                    eV === t && (eV = null),
                    eH === t && (eH = null),
                    ej === t && (ej = null),
                    x?.visibility?.unobserve(e),
                    e7(),
                    m?.abort(),
                    N.abort(),
                    $ === t && (($ = null), document.hasFocus() || (0, l.XC)(window, !1)),
                    Reflect.deleteProperty(e, "contentWindow"),
                    Reflect.deleteProperty(e, "src"),
                    0 === u.size
                        ? (null != x &&
                              (x.controller.abort(),
                              x.mutations.disconnect(),
                              x.ancestors?.disconnect(),
                              x.containers?.disconnect(),
                              x.visibility?.disconnect(),
                              (x = null),
                              k.clear(),
                              F.clear(),
                              (B = ""),
                              R.clear(),
                              L.clear(),
                              b.clear(),
                              U.clear(),
                              (M = !1),
                              ez.clear(),
                              (eB = null),
                              (eV = null),
                              (eH = null),
                              (ej = null),
                              e$.clear(),
                              (D = null),
                              (v = !1),
                              (S = null),
                              (p = !1),
                              null != A && (clearTimeout(A), (A = null))),
                          ek([]),
                          H?.disconnect(),
                          (H = null),
                          (V = !1))
                        : null != ec && ec.contains(e) && (eI(null), e2(!0)));
            }
            return (
                e.addEventListener(
                    "focus",
                    () => {
                        setTimeout(() => {
                            u.get(t) === T &&
                                document.activeElement === e &&
                                f.enter(t).catch((e) => d.warn(`frame view ${t} focus failed`, e));
                        }, 0);
                    },
                    { signal: N.signal },
                ),
                u.set(t, T),
                !(function () {
                    if (null != x) return;
                    let e = new AbortController(),
                        { signal: t } = e,
                        n = { capture: !0, signal: t },
                        r = { capture: !0, passive: !0, signal: t };
                    for (let n of ((x = {
                        controller: e,
                        mutations: new MutationObserver(e8),
                        ancestors: "u" > typeof ResizeObserver ? new ResizeObserver(e1) : null,
                        containers: "u" > typeof ResizeObserver ? new ResizeObserver(e3) : null,
                        visibility:
                            "u" > typeof IntersectionObserver
                                ? new IntersectionObserver(() => e2(!0), {
                                      threshold: [0, 0.01, 0.25, 0.5, 0.75, 0.99, 1],
                                  })
                                : null,
                    }).mutations.observe(document.documentElement, {
                        subtree: !0,
                        childList: !0,
                        attributes: !0,
                        attributeFilter: ["class", "style", "hidden", "open", "data-theme"],
                    }),
                    x.mutations.observe(document.head, { subtree: !0, childList: !0, characterData: !0 }),
                    window.addEventListener("resize", () => e2(!1), { signal: t }),
                    document.addEventListener(
                        "scroll",
                        (e) => {
                            eP(e.target) && e2(!1);
                        },
                        r,
                    ),
                    ["pointerover", "pointerout", "pointerdown", "pointerup", "focusin", "focusout"]))
                        document.addEventListener(n, e3, r);
                    for (let e of ["transitionrun", "animationstart"])
                        document.addEventListener(
                            e,
                            (t) => {
                                let { target: n } = t;
                                if ((0, i.vq)(n, Element)) {
                                    if (null != eB) {
                                        (e$.set(n, 64), e0(!1));
                                        return;
                                    }
                                    (!(function (e) {
                                        let t = eO(),
                                            n = e;
                                        for (let e = 0; null != n && e < 40; e++, n = n.parentElement) {
                                            if (L.has(n)) return;
                                            if (
                                                "none" === getComputedStyle(n).pointerEvents &&
                                                ((null != t && n.contains(t)) || ev(n))
                                            ) {
                                                (L.add(n), e2(!0));
                                                return;
                                            }
                                        }
                                    })(n),
                                        eP(n) ? (R.add(n), e2(!0)) : "transitionrun" === e && O.has(n) && e2(!0));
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
                                    null != eB && (e$.set(t, 0), e0(!1));
                                    for (let e of [...L])
                                        e.contains(t) &&
                                            ((e.isConnected && "none" === getComputedStyle(e).pointerEvents) ||
                                                (L.delete(e), e2(!0)));
                                    R.delete(t) && e2(!0);
                                }
                            },
                            n,
                        );
                    for (let e of (document.addEventListener(
                        "load",
                        (e) => {
                            let { target: t } = e;
                            (0, i.vq)(t, HTMLLinkElement) && e2(!0);
                        },
                        n,
                    ),
                    eE))
                        window.matchMedia(e).addEventListener("change", () => e2(!0), { signal: t });
                    let a = (0, o.a3)(document, () => e2(!0));
                    for (let e of (t.addEventListener("abort", a), ["dragstart", "dragenter"]))
                        document.addEventListener(e, () => eZ(), r);
                    document.addEventListener(
                        "pointerover",
                        (e) => {
                            let { target: t } = e;
                            if (null == eH) return;
                            let n = u.get(eH)?.inputTarget;
                            (null != n && (0, i.vq)(t, Element) && n.contains(t)) || eq(eH, !1);
                        },
                        r,
                    );
                })(),
                x?.visibility?.observe(e),
                e7(),
                f.create(t, n).then(
                    (e) => {
                        u.get(t) === T &&
                            ((T.shell = window.open(e.url, e.name)),
                            null == T.shell &&
                                (d.error(`frame view ${t} shell did not open`),
                                y(),
                                f.destroy(t).catch(() => {}),
                                E?.()));
                    },
                    (e) => {
                        u.get(t) === T && (d.error(`frame view ${t} was not created`, e), y(), E?.());
                    },
                ),
                e2(!0),
                {
                    destroy() {
                        u.get(t) === T && (y(), f.destroy(t).catch(() => {}));
                    },
                    setInputSuspended(e) {
                        ((T.inputSuspended = e), e && eB === t && eZ(), m?.setSuspended(e));
                    },
                    setColorScheme(e) {
                        e !== g &&
                            u.get(t) === T &&
                            ((g = e),
                            f.setColorScheme(t, e).catch((e) => d.warn(`frame view ${t} color scheme failed`, e)));
                    },
                }
            );
        },
    },
);
