(n(321073), n(205816));
var i = n(621466),
    r = n(611599),
    a = n(350723);
let s = new r.Vy("NativeFrameView"),
    l = new Map(),
    o = null,
    d = [250, 1e3, 2e3],
    c = null,
    u = null,
    _ = 0,
    E = 0,
    A = !1,
    f = !1,
    h = 0,
    I = !1,
    p = null,
    m = null,
    g = null,
    T = new WeakSet(),
    S = new Set();
function N() {
    let e = !1;
    for (let t of S) {
        if (!t.isConnected) {
            S.delete(t);
            continue;
        }
        if ("function" != typeof t.getAnimations) return !0;
        let n = t.getAnimations();
        0 === n.length
            ? S.delete(t)
            : n.some((e) => {
                  let { playState: t } = e;
                  return "running" === t;
              }) && (e = !0);
    }
    return e;
}
let C = new Set(),
    O = new Set(),
    R = null,
    L = !1,
    y = !1,
    D = !1,
    b = new Set(),
    v = new WeakMap(),
    P = 1,
    M = null,
    U = new Set(),
    w = new Set(),
    G = "",
    x = !1,
    k = null,
    F = "",
    B = /^(?:theme-|custom-theme-background$|custom-client-theme$)/;
function V() {
    let e = [...document.documentElement.classList].filter((e) => B.test(e)).sort(),
        t = document.querySelector("style[data-client-themes]")?.textContent ?? "";
    return `${e.join(" ")}
${t}`;
}
function H() {
    let e = V();
    e !== F && ((F = e), (x = !0), e$(!0));
}
let j = null,
    W = "data-native-frame-view-hole",
    Y = "data-native-frame-view-covered",
    K = "data-native-frame-view-mask",
    $ = "data-native-frame-view-floating",
    z = "data-native-frame-view-pointer-scope",
    X = `[${z}]`.repeat(4),
    q = ["x", "y", "width", "height", "top-left", "top-right", "bottom-right", "bottom-left"],
    Q = ["color", "image", "size", "position", "repeat", ...q];
function J(e, t) {
    let n = `var(--native-frame-view-hole-${e})`;
    return `radial-gradient(circle at ${t}, transparent calc(${n} - 1px), #000 ${n})`;
}
function Z(e, t, n) {
    return `calc(var(--native-frame-view-hole-${e}) + var(--native-frame-view-hole-${t}) - var(--native-frame-view-hole-${n}))`;
}
let ee = `
${Q.map((e) => `@property --native-frame-view-hole-${e} { syntax: '*'; inherits: false; }`).join("\n")}
[${W}] {
  background: transparent !important;
}
[${W}]::before {
  ${Q.map((e) => `--native-frame-view-hole-${e}: inherit;`).join("\n  ")}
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
    ${J("top-left", "100% 100%")},
    ${J("top-right", "0 100%")},
    ${J("bottom-right", "0 0")},
    ${J("bottom-left", "100% 0")},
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
    ${Z("x", "width", "top-right")} var(--native-frame-view-hole-y),
    ${Z("x", "width", "bottom-right")} ${Z("y", "height", "bottom-right")},
    var(--native-frame-view-hole-x) ${Z("y", "height", "bottom-left")},
    0 0,
    var(--native-frame-view-hole-x) var(--native-frame-view-hole-y);
  mask-repeat: no-repeat;
  /* The box less the hole, then the corners added back. */
  mask-composite: add, add, add, add, subtract, add;
}
[${Y}] {
  background: transparent !important;
}
[${K}] {
  mask-image: linear-gradient(#000, #000), linear-gradient(#000, #000);
  mask-size: 100% 100%, var(--native-frame-view-hole-width) var(--native-frame-view-hole-height);
  mask-position: 0 0, var(--native-frame-view-hole-x) var(--native-frame-view-hole-y);
  mask-repeat: repeat, no-repeat;
  mask-origin: padding-box;
  mask-clip: no-clip;
  mask-composite: subtract;
}
/* Specific enough to win over the important rules that turn pointer events off, like Discord's animating layers. */
html body ${X}, html body ${X} * {
  pointer-events: auto !important;
}`,
    et = [
        ["--native-frame-view-hole-color", "backgroundColor"],
        ["--native-frame-view-hole-image", "backgroundImage"],
        ["--native-frame-view-hole-size", "backgroundSize"],
        ["--native-frame-view-hole-position", "backgroundPosition"],
        ["--native-frame-view-hole-repeat", "backgroundRepeat"],
    ],
    en = new Map(),
    ei = new Map(),
    er = new Set(),
    ea = null,
    es = [
        "(prefers-color-scheme: dark)",
        "(prefers-reduced-motion: reduce)",
        "(prefers-contrast: more)",
        "(forced-colors: active)",
        "(resolution: 2dppx)",
    ];
function el(e) {
    return "rgba(0, 0, 0, 0)" !== e.backgroundColor || "none" !== e.backgroundImage;
}
function eo(e, t) {
    for (let [t] of (e.removeAttribute(W), et)) e.style.removeProperty(t);
    for (let t of q) e.style.removeProperty(`--native-frame-view-hole-${t}`);
    (t && (e.style.position = ""), en.delete(e), (f = !0));
}
let ed = 2 / 64;
function ec(e) {
    return Math.round(e * window.devicePixelRatio) / window.devicePixelRatio;
}
function eu(e) {
    let t = parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function e_(e) {
    let { left: t, top: n, right: i, bottom: r } = e.getBoundingClientRect(),
        { borderLeftWidth: a, borderTopWidth: s } = getComputedStyle(e);
    return { left: t, top: n, right: i, bottom: r, borderLeft: eu(a), borderTop: eu(s) };
}
function eE(e, t, n) {
    let i = n.left + n.borderLeft,
        r = n.top + n.borderTop,
        a = ec(t.x),
        s = ec(t.y),
        l = ec(t.x + t.width) - a + ed,
        o = ec(t.y + t.height) - s + ed;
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
function ef(e) {
    let t = v.get(e);
    return (null == t && ((t = P++), v.set(e, t)), t);
}
function eh() {
    if (null != g) return g;
    for (let e of l.values()) return e.iframe;
    return null;
}
function eI(e, t) {
    if (null == m) return !1;
    let { x: n, y: i, width: r, height: a } = m,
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
let ep = new Set(["IMG", "VIDEO", "CANVAS", "IFRAME", "OBJECT", "EMBED", "INPUT", "TEXTAREA", "SELECT"]);
function em(e) {
    return null != e && "" !== e && "none" !== e;
}
function eg(e) {
    let t = getComputedStyle(e);
    if (el(t) || em(t.boxShadow) || em(t.backdropFilter) || (em(t.outlineStyle) && parseFloat(t.outlineWidth) > 0))
        return !0;
    for (let e of ["top", "right", "bottom", "left"])
        if (parseFloat(t.getPropertyValue(`border-${e}-width`)) > 0 && em(t.getPropertyValue(`border-${e}-style`)))
            return !0;
    if (ep.has(e.tagName) || e instanceof SVGElement) return !0;
    for (let t of ["::before", "::after"]) {
        let { content: n } = getComputedStyle(e, t);
        if (em(n) && "normal" !== n) return !0;
    }
    return [...e.childNodes].some((e) => e.nodeType === Node.TEXT_NODE && "" !== (e.textContent ?? "").trim());
}
function eT(e) {
    if (!e.isConnected) return !1;
    let t = [e];
    for (let n = 0; n < t.length; n++) {
        if (n >= 200)
            return (function (e) {
                let t = eh();
                if (null == m || null == t) return !0;
                let n = m;
                return eR(() => {
                    for (let [i, r] of eA(n))
                        for (let n of document.elementsFromPoint(i, r)) {
                            if (n.contains(t) || en.has(n) || ei.has(n)) break;
                            if (e.contains(n) && (n.checkVisibility?.({ opacityProperty: !0 }) ?? !0) && eg(n))
                                return !0;
                        }
                    return !1;
                }, e);
            })(e);
        let i = t[n];
        if (i.checkVisibility?.({ opacityProperty: !0 }) === !1) continue;
        let r = eI(i, 0);
        if ((i.checkVisibility?.({ visibilityProperty: !0 }) ?? !0) && r && eg(i)) return !0;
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
                    (em(t.transform) || em(t.filter))
                );
            })(i)) ||
            t.push(...i.children);
    }
    return !1;
}
function eS(e) {
    if (null == m || !(0, i.vq)(e, Element)) return !1;
    let { x: t, y: n, width: r, height: a } = m,
        s = e.getBoundingClientRect();
    return s.right > t && s.left < t + r && s.bottom > n && s.top < n + a;
}
function eN(e) {
    if (null == e || e === document || e === window) return !0;
    if (!(0, i.vq)(e, Element)) return !1;
    for (let t of l.values()) if (e.contains(t.iframe)) return !0;
    return !1;
}
function eC(e) {
    let t = eO(e);
    if (null == t) return !1;
    for (let n of [...en.keys(), ...ei.keys(), ...er]) if (t.contains(n) && !n.contains(e)) return !0;
    return !1;
}
function eO(e) {
    let t = null;
    for (let n = e.parentElement; null != n && n !== document.body; n = n.parentElement)
        "none" === getComputedStyle(n).pointerEvents && (t = n);
    return t;
}
function eR(e) {
    for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
    let r = [...C, ...n].filter((e) => e?.isConnected === !0);
    for (let e of r) e.setAttribute(z, "");
    try {
        return e();
    } finally {
        for (let e of r) e.removeAttribute(z);
    }
}
function eL(e) {
    let { iframe: t, clip: n } = e;
    return eR(() => {
        let e = [];
        for (let [i, r] of eA(n)) {
            let n = document.elementsFromPoint(i, r),
                a = n.findIndex((e) => e.contains(t));
            if (a < 0) {
                e.push("-");
                continue;
            }
            for (let t of n.slice(a)) {
                let n = ef(t);
                if (en.has(t) || ei.has(t)) {
                    e.push(`${n}p`);
                    continue;
                }
                let { backgroundColor: i, backgroundImage: r } = getComputedStyle(t);
                e.push(`${n}:${i}:${"none" === r ? "" : r.length}`);
            }
            e.push("/");
        }
        for (let t of O) e.push(`pin${ef(t)}`);
        return e.join(" ");
    }, eO(t));
}
function ey() {
    let e = g;
    if (null != e && eC(e)) return ((D = !0), !0);
    if (D || null == R || null == e) return !1;
    for (let t of l.values()) if (t.iframe !== e && e7(t.iframe)?.clip != null) return !1;
    let t = e7(e);
    return t?.clip != null && JSON.stringify(t) === R.layout && eL({ iframe: e, clip: t.clip }) === R.value;
}
function eD(e) {
    if (((I = !1), (m = e[0]?.clip ?? null), (g = 1 === e.length ? e[0].iframe : null), (h = performance.now()), x)) {
        for (let e of ((x = !1), ei.keys())) e.removeAttribute(Y);
        for (let [e, t] of (ei.clear(), [...en])) eo(e, t);
    }
    null == ea &&
        e.length > 0 &&
        (((ea = document.createElement("style")).textContent = ee), document.head.appendChild(ea));
    let t = new Map(),
        n = new Set(),
        r = new Set(),
        a = new Set(),
        s = new Map();
    function l(e, n) {
        !(!(0, i.vq)(e, HTMLElement) || t.has(e)) && (en.has(e) || ei.has(e) || el(getComputedStyle(e))) && t.set(e, n);
    }
    for (let { iframe: t, clip: i } of e) {
        let e = t.closest(`[${$}]`),
            o = new Set();
        for (let t = e; null != t; t = t.parentElement) o.add(t);
        for (let e = t.parentElement; null != e; e = e.parentElement) l(e, i);
        for (let d of (eR(() => {
            for (let [d, c] of eA(i)) {
                let u = document.elementsFromPoint(d, c),
                    _ = u.findIndex((e) => e.contains(t));
                if (!(_ < 0)) {
                    for (let e of u.slice(0, _)) r.add(e);
                    if (e?.contains(u[_]) === !0) for (let e of u.slice(0, _)) a.add(e);
                    for (let t of u.slice(_ + 1))
                        (n.add(t),
                            l(t, i),
                            null == e ||
                                o.has(t) ||
                                s.set(
                                    (function (e, t) {
                                        let n = e;
                                        for (; null != n.parentElement && !t.has(n.parentElement);) n = n.parentElement;
                                        return n;
                                    })(t, o),
                                    i,
                                ));
                }
            }
        }, eO(t)),
        [...O]))
            !d.isConnected || r.has(d) || "none" !== getComputedStyle(d).pointerEvents
                ? O.delete(d)
                : eS(d) && (n.add(d), l(d, i));
    }
    let o = new Map(),
        d = [...a];
    for (let [t, n] of s)
        !(0, i.vq)(t, HTMLElement) ||
            d.some((e) => t.contains(e)) ||
            e.some((e) => {
                let { iframe: n } = e;
                return t.contains(n);
            }) ||
            o.set(t, n);
    let c = [...o.keys()];
    for (let e of [...t.keys()]) c.some((t) => t.contains(e)) && t.delete(e);
    for (let [e, n] of ((function (e) {
        let t = [...e.keys()],
            n = new Map(t.map((e) => [e, e.getBoundingClientRect()])),
            i = new Map(
                t.map((e) => [
                    e,
                    (function (e) {
                        if (en.has(e))
                            return [
                                e.style.getPropertyValue("--native-frame-view-hole-color"),
                                e.style.getPropertyValue("--native-frame-view-hole-image"),
                            ];
                        let t = ei.get(e);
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
        for (let e of ei.keys()) a.has(e) || e.removeAttribute(Y);
        for (let t of a.keys()) (e.delete(t), ei.has(t) || t.setAttribute(Y, ""));
        for (let [e, t] of (ei.clear(), a)) ei.set(e, t);
    })(t),
    [...en]))
        t.has(e) || eo(e, n);
    for (let e of [...er])
        o.has(e) ||
            (function (e) {
                for (let t of (e.removeAttribute(K), q)) e.style.removeProperty(`--native-frame-view-hole-${t}`);
                (er.delete(e), (f = !0));
            })(e);
    for (let e of t.keys())
        !(function (e) {
            if (en.has(e)) return;
            let t = getComputedStyle(e);
            for (let [n, i] of et) e.style.setProperty(n, t[i]);
            let n = "static" === t.position;
            (n && (e.style.position = "relative"), e.setAttribute(W, ""), en.set(e, n), (f = !0));
        })(e);
    for (let e of o.keys()) (e.setAttribute(K, ""), er.has(e) || (f = !0), er.add(e));
    let u = new Map([...t, ...o]),
        _ = new Map([...u.keys()].map((e) => [e, e_(e)]));
    for (let [e, t] of u) eE(e, t, _.get(e));
    let E = { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
    for (let e of _.values())
        E = {
            left: Math.max(E.left, e.left),
            top: Math.max(E.top, e.top),
            right: Math.min(E.right, e.right),
            bottom: Math.min(E.bottom, e.bottom),
        };
    p = u.size > 0 && 1 === e.length ? E : null;
    let A = new WeakSet([...t.keys(), ...n]);
    for (let { iframe: t } of e) for (let e = t; null != e; e = e.parentElement) A.add(e);
    ((T = A),
        (function (e, t) {
            if (null == M) return;
            let n = "";
            for (let e of t) n += `${ef(e)},`;
            for (let { iframe: t } of e) n += `|${ef(t)}`;
            if (n === G) return;
            G = n;
            let i = new Set();
            function r(e) {
                for (let t = e; null != t; t = t.parentElement)
                    i.has(t) || "normal" === getComputedStyle(t).containerType || i.add(t);
            }
            for (let { iframe: t } of e) r(t);
            for (let e of t) r(e);
            for (let e of w) i.has(e) || M.containers?.unobserve(e);
            for (let e of i) w.has(e) || M.containers?.observe(e);
            for (let e of (w.clear(), i)) w.add(e);
        })(e, n),
        M?.mutations.takeRecords(),
        (R = null),
        (L = !0));
}
function eb(e) {
    for (let [t, n] of ((m = e), [...en.keys(), ...er].map((e) => [e, e_(e)]))) eE(t, e, n);
    (M?.mutations.takeRecords(), (I = !0));
}
let ev = null,
    eP = null,
    eM = null,
    eU = null,
    ew = 0,
    eG = !1,
    ex = !1,
    ek = new Map(),
    eF = new Set();
function eB(e, t) {
    let { x: n, y: i, width: r, height: a } = t;
    for (let t = 0; t < 5; t++)
        for (let s = 0; s < 5; s++) {
            let l = document.elementFromPoint(n + 2 + ((r - 4) * s) / 4, i + 2 + ((a - 4) * t) / 4);
            if (
                null == l ||
                l === document.body ||
                l === document.documentElement ||
                (!e.contains(l) && !l.contains(e) && !en.has(l) && !ei.has(l) && ![...er].some((e) => e.contains(l)))
            )
                return !1;
        }
    return !0;
}
function eV(e, t) {
    if (t) {
        if (eM === e) return;
        ((eM = e), (eP = e), ej());
        return;
    }
    eM === e && ((eM = null), (eP = null), eU === e && (eU = null), ev === e && eW(!1));
}
function eH(e) {
    ev === e && (eM === e && ((eM = null), (eP = null), eU === e && (eU = null)), eW(!1, !1));
}
function ej() {
    let e = eP,
        t = e4();
    if (null == e || eU === e || null != ev || null != c || t?.setOnTop == null || (null != g && eC(g))) return;
    let n = l.get(e),
        i = n?.inputTarget,
        r = n?.input;
    if (null == n || n.iframe !== g || null == i || null == r || n.inputSuspended || !r.idle() || null == m || N())
        return;
    for (let e of C) e.isConnected || C.delete(e);
    for (let e of eF) eT(e) || eF.delete(e);
    if (eF.size > 0 || [...C].some((e) => !e.contains(n.iframe) && eT(e)) || [...O].some(eT) || !eB(i, m)) return;
    ((ev = e), null != u && (clearTimeout(u), (u = null)));
    let a = ++ew;
    function o(t) {
        ev === e && ew === a && ((ev = null), t && ((eU = e), (eP = null)), eX(), ez());
    }
    r.drained()
        .then(() => (ev === e && ew === a && r.idle() ? t.setOnTop(e, !0) : null))
        .then(
            (e) => {
                !0 !== e && o(!1 === e);
            },
            (t) => {
                (s.warn(`frame view ${e} could not go on top`, t), o(!0));
            },
        );
}
function eW() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = ev;
    if (null != n) {
        if (
            ((ev = null),
            ew++,
            ek.clear(),
            t &&
                e4()
                    ?.setOnTop?.(n, !1)
                    .catch((e) => s.warn(`frame view ${n} could not go back under`, e)),
            e)
        )
            return void e$(!0);
        (eX(), ez());
    }
}
function eY(e) {
    null == ev ||
        (e && (ex = !0),
        eG ||
            ((eG = !0),
            requestAnimationFrame(() => {
                eG = !1;
                let e = null != ev ? l.get(ev) : null,
                    t = new Map(ek);
                ek.clear();
                let n = ex;
                if (((ex = !1), null != e)) {
                    if (JSON.stringify(e7(e.iframe)) !== e.lastLayout) return void eW();
                    for (let n of t.keys())
                        if (
                            !(!n.isConnected || n === e.iframe || n.contains(e.iframe) || T.has(n)) &&
                            eI(n, t.get(n) ?? 0)
                        ) {
                            (eF.add(n), eW());
                            return;
                        }
                    n && null != e.inputTarget && null != m && !eB(e.inputTarget, m) && eW();
                }
            })));
}
function eK() {
    e$(
        null == ev &&
            (function () {
                let e = e4();
                if (null == e) return !1;
                let t = !1;
                for (let [n, i] of l) {
                    let r = e7(i.iframe),
                        a = JSON.stringify(r);
                    a !== i.lastLayout &&
                        ((i.lastLayout = a),
                        (t = !0),
                        e.setLayout(n, r).catch((e) => s.warn(`frame view ${n} layout failed`, e)));
                }
                return t;
            })(),
    );
}
function e$(e) {
    if (0 !== l.size) {
        if (null != ev) return void eW();
        (e && (A = !0),
            (_ = 0),
            null != u && (clearTimeout(u), (u = null)),
            (E = 0),
            (c ??= requestAnimationFrame(eQ)));
    }
}
function ez() {
    null != ev
        ? eY(!0)
        : 0 === l.size ||
          null == m ||
          y ||
          ((y = !0),
          requestAnimationFrame(() => {
              ((y = !1), ey() || e$(!0));
          }));
}
function eX() {
    null == ev && null == u && l.size > 0 && (u = setTimeout(eq, d[_]));
}
function eq() {
    if (((u = null), null == c && 0 !== l.size)) {
        if (ey()) {
            ((_ = Math.min(_ + 1, d.length - 1)), eX(), ej());
            return;
        }
        ((A = !0),
            (E = 9),
            (_ = eQ() ? 0 : Math.min(_ + 1, d.length - 1)),
            null != u && (clearTimeout(u), (u = null), eX()));
    }
}
function eQ() {
    c = null;
    let e = e4();
    if (null == e) return !1;
    let t = [],
        n = !1;
    for (let [i, r] of l) {
        let a = e7(r.iframe);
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
                                    topLeft: e9(e.borderTopLeftRadius, l),
                                    topRight: e9(e.borderTopRightRadius, l),
                                    bottomRight: e9(e.borderBottomRightRadius, l),
                                    bottomLeft: e9(e.borderBottomLeftRadius, l),
                                };
                            if (o.topLeft <= 0 && o.topRight <= 0 && o.bottomRight <= 0 && o.bottomLeft <= 0) continue;
                            let d = {
                                    left: eu(e.borderLeftWidth),
                                    top: eu(e.borderTopWidth),
                                    right: eu(e.borderRightWidth),
                                    bottom: eu(e.borderBottomWidth),
                                },
                                c = t.x - (s.left + d.left),
                                u = t.y - (s.top + d.top),
                                _ = s.right - d.right - i,
                                E = s.bottom - d.bottom - r;
                            ((n.topLeft = Math.max(n.topLeft, te(o.topLeft - Math.min(d.left, d.top), c, u))),
                                (n.topRight = Math.max(n.topRight, te(o.topRight - Math.min(d.right, d.top), _, u))),
                                (n.bottomRight = Math.max(
                                    n.bottomRight,
                                    te(o.bottomRight - Math.min(d.right, d.bottom), _, E),
                                )),
                                (n.bottomLeft = Math.max(
                                    n.bottomLeft,
                                    te(o.bottomLeft - Math.min(d.left, d.bottom), c, E),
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
        let l = JSON.stringify(a);
        l !== r.lastLayout &&
            ((r.lastLayout = l), (n = !0), e.setLayout(i, a).catch((e) => s.warn(`frame view ${i} layout failed`, e)));
    }
    let i = A;
    ((A = !1), (f = !1));
    let r = n || x || i,
        a = 1 === t.length && eC(t[0].iframe);
    if (a) (r && eb(t[0].clip), (r = !1), (D = !0));
    else if (D) {
        for (let e of ((D = !1), (r = !0), b)) {
            if (!e.isConnected || !eS(e)) continue;
            let t = getComputedStyle(e);
            "none" === t.pointerEvents && el(t) && O.add(e);
        }
        b.clear();
    } else if (!x && !i) {
        let e = performance.now() - h >= 250;
        if (n && !e && 1 === t.length && en.size + er.size > 0 && null != p) {
            let { x: e, y: n, width: i, height: a } = t[0].clip;
            e >= p.left - 0.5 &&
                n >= p.top - 0.5 &&
                e + i <= p.right + 0.5 &&
                n + a <= p.bottom + 0.5 &&
                (eb(t[0].clip), (r = !1));
        } else e && (n || E < 10) && (r = !0);
    }
    if ((r && eD(t), 0 === l.size)) return n;
    let o = n || f;
    if ((E = o ? 0 : E + 1) < 10 || N()) c = requestAnimationFrame(eQ);
    else {
        if (a) return (eX(), o);
        (I && eD(t),
            L &&
                ((L = !1),
                (function (e) {
                    if (((R = null), 1 !== e.length)) return;
                    let { iframe: t } = e[0],
                        n = e7(t);
                    n?.clip != null && (R = { layout: JSON.stringify(n), value: eL({ iframe: t, clip: n.clip }) });
                })(t)),
            eX(),
            ej());
    }
    return o;
}
function eJ(e) {
    if (null != ev) {
        let t = 200,
            n = !1;
        for (let r of e)
            if ("childList" === r.type) {
                for (let e of r.addedNodes)
                    if ((0, i.vq)(e, Element) && !(t <= 0)) {
                        for (let n of [e, ...e.querySelectorAll("*")].slice(0, t)) (t--, ek.set(n, 0));
                        ("STYLE" === e.nodeName || "LINK" === e.nodeName) && (n = !0);
                    }
            } else "attributes" === r.type && (0, i.vq)(r.target, Element) ? ek.set(r.target, 0) : (n = !0);
        eY(n);
        return;
    }
    if (
        !(
            0 === l.size ||
            (function (e) {
                let t = eh(),
                    n = !1,
                    r = null,
                    a = 200;
                if (D) {
                    for (let t of e)
                        for (let e of t.addedNodes)
                            if ((0, i.vq)(e, Element) && !(a <= 0))
                                for (let t of [e, ...e.querySelectorAll("*")].slice(0, a)) (a--, b.add(t));
                    return !1;
                }
                for (let s of e) {
                    if (a <= 0) break;
                    let { target: e } = s;
                    if ("attributes" === s.type && (0, i.vq)(e, Element)) {
                        if ("class" !== s.attributeName && "style" !== s.attributeName) continue;
                        let i = C.has(e);
                        if (!i && !(null != t && e.contains(t)) && !eS(e)) continue;
                        let r = "none" === getComputedStyle(e).pointerEvents;
                        r && !i ? (C.add(e), (n = !0)) : !r && i && (C.delete(e), (n = !0));
                    } else if ("childList" === s.type) {
                        for (let e of s.addedNodes)
                            if ((0, i.vq)(e, Element))
                                for (let i of [e, ...e.querySelectorAll("*")].slice(0, a)) {
                                    if ((a--, !eS(i))) continue;
                                    let e = getComputedStyle(i);
                                    if ("none" === e.pointerEvents && el(e)) {
                                        if ((r ??= null != t && eC(t))) {
                                            b.add(i);
                                            continue;
                                        }
                                        let e = i.parentElement;
                                        if (null != e && "none" === getComputedStyle(e).pointerEvents) continue;
                                        (O.add(i), (n = !0));
                                    }
                                }
                    }
                }
                return (n && e$(!0), n);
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
                return void e$(!0);
            if ("childList" === t.type) {
                if (n.some((e) => (0, i.vq)(e, Element) && (null != m || eN(e)))) return void e$(!0);
            } else if ((0, i.vq)(e, Element) && (T.has(e) || eN(e))) return void e$(!0);
        }
        e.some((e) => "attributes" === e.type) && ez();
    }
}
function eZ() {
    if (null == M) return;
    let e = new Set();
    for (let t of l.values()) for (let n = t.iframe; null != n; n = n.parentElement) e.add(n);
    for (let t of U) e.has(t) || M.ancestors?.unobserve(t);
    for (let t of e) U.has(t) || M.ancestors?.observe(t);
    for (let t of (U.clear(), e)) U.add(t);
}
let e0 = ["left", "middle", "right"],
    e1 = {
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
    e2 = "data-native-frame-view-cursor",
    e3 = null,
    e6 = new Map(),
    e5 = 1;
function e4() {
    return window.DiscordNative?.frameView ?? null;
}
function e8(e, t) {
    let n = Math.max(e.x, t.left),
        i = Math.max(e.y, t.top);
    return {
        x: n,
        y: i,
        width: Math.max(0, Math.min(e.x + e.width, t.right) - n),
        height: Math.max(0, Math.min(e.y + e.height, t.bottom) - i),
    };
}
function e7(e) {
    if (!e.isConnected) return null;
    let t = e.getBoundingClientRect();
    if (t.width <= 0 || t.height <= 0) return null;
    let n = { x: t.left, y: t.top, width: t.width, height: t.height },
        { devicePixelRatio: i } = window;
    if (!e.checkVisibility({ opacityProperty: !0, visibilityProperty: !0 }))
        return { frame: n, clip: null, devicePixelRatio: i };
    let r = e8(n, { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight });
    for (let t = e.parentElement; null != t && r.width > 0; t = t.parentElement) {
        let { overflowX: e, overflowY: n } = getComputedStyle(t);
        ("visible" !== e || "visible" !== n) && (r = e8(r, t.getBoundingClientRect()));
    }
    return {
        frame: n,
        clip:
            (r = (function (e, t) {
                let { x: n, y: i, width: r, height: a } = e,
                    s = Math.ceil(n * t - tt) / t,
                    l = Math.ceil(i * t - tt) / t;
                return {
                    x: s,
                    y: l,
                    width: Math.max(0, Math.floor((n + r) * t + tt) / t - s),
                    height: Math.max(0, Math.floor((i + a) * t + tt) / t - l),
                };
            })(r, i)).width > 0 && r.height > 0
                ? r
                : null,
        devicePixelRatio: i,
    };
}
function e9(e, t) {
    let n = eu(e);
    return /^[\d.]+%/.test(e) ? (n / 100) * t : n;
}
function te(e, t, n) {
    let i = Math.max(0, t),
        r = Math.max(0, n);
    return i < e && r < e ? e - Math.min(i, r) : 0;
}
let tt = 1 / 64;
function tn(e) {
    for (let [t, n] of l) if (n.iframe === e) return t;
    return null;
}
let ti = null;
n.d(
    t,
    {},
    {
        FO: function (e) {
            let t = e4(),
                n = tn(e);
            return null != n && t?.openDevTools != null && (ti ??= t.canOpenDevTools?.() === !0)
                ? async () => {
                      try {
                          await t.openDevTools?.(n);
                      } catch (e) {
                          s.warn(`frame view ${n} DevTools did not open`, e);
                      }
                  }
                : null;
        },
        H3: function (e) {
            for (let t of l.values())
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
        H9: function () {
            return null != e4();
        },
        KQ: $,
        oe: function (e, t) {
            let n = e4(),
                i = tn(e);
            return null == n || null == i ? null : n.capture(i, t);
        },
        r8: function (e) {
            let t = tn(e);
            return null != t && j === t;
        },
        t8: function (e) {
            return null != tn(e);
        },
        xW: function (e, t, n, r, d) {
            let c = e4();
            if (null == c || e.ownerDocument !== document) return null;
            (null == k &&
                ((F = V()),
                (k = new MutationObserver(H)).observe(document.documentElement, {
                    attributes: !0,
                    attributeFilter: ["class"],
                }),
                k.observe(document.head, { childList: !0, subtree: !0, characterData: !0 })),
                o !== c &&
                    ((o = c),
                    c.onMessage((e, t, n) => {
                        let i = l.get(e);
                        null != i &&
                            window.dispatchEvent(new MessageEvent("message", { data: t, origin: n, source: i.source }));
                    }),
                    c.onLoad((e) => l.get(e)?.onLoad()),
                    c.onCursor((e, t) => {
                        let n = l.get(e)?.inputTarget;
                        null != n &&
                            (function (e, t, n) {
                                let i = e6.get(e);
                                if (null == i) {
                                    null == e3 &&
                                        ((e3 = document.createElement("style")), document.head.appendChild(e3));
                                    let n = e3.sheet;
                                    if (null == n) return;
                                    let r = e5++;
                                    t.setAttribute(e2, String(r));
                                    let a = n.insertRule(`[${e2}="${r}"] {}`, n.cssRules.length);
                                    ((i = n.cssRules[a]), e6.set(e, i));
                                }
                                i.style.cursor = n;
                            })(e, n, Object.hasOwn(e1, t) ? e1[t] : t.includes("-panning") ? "all-scroll" : "default");
                    }),
                    c.onUnder?.(eH),
                    c.onExit((e, t) => {
                        var n, i;
                        let r,
                            a,
                            s,
                            o = l.get(e);
                        null != o &&
                            ((n = o.iframe),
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
                        if (l.has(e)) {
                            if (t) {
                                ((j = e), (0, a.XC)(window, !0));
                                return;
                            }
                            (j === e && (j = null), document.hasFocus() || (0, a.XC)(window, !1));
                        }
                    })));
            let _ = (function (e, t) {
                let { port1: n } = new MessageChannel();
                return (
                    Object.defineProperty(n, "postMessage", {
                        value: (n, i) => {
                            e.postMessage(t, n, "string" == typeof i ? i : "/").catch(() => {});
                        },
                    }),
                    n
                );
            })(c, t);
            (Object.defineProperty(e, "contentWindow", { configurable: !0, get: () => _ }),
                Object.defineProperty(e, "src", { configurable: !0, get: () => n.src }));
            let E = e.parentElement,
                f =
                    null != E
                        ? (function (e, t, n) {
                              let i = new AbortController(),
                                  { signal: r } = i,
                                  a = !1,
                                  l = !1,
                                  o = !1,
                                  d = !1,
                                  c = null,
                                  u = 0,
                                  _ = 0,
                                  E = [];
                              function A(e) {
                                  return (
                                      _++,
                                      e.finally(() => {
                                          if (--_ > 0 || d || null != c) return;
                                          let e = E;
                                          for (let t of ((E = []), e)) t();
                                      })
                                  );
                              }
                              function f(n) {
                                  if (d) {
                                      c = n;
                                      return;
                                  }
                                  function i() {
                                      d = !1;
                                      let e = c;
                                      ((c = null), null == e || r.aborted || f(e));
                                  }
                                  ((d = !0),
                                      A(
                                          e.sendInput(t, n).then(i, (e) => {
                                              (s.warn(`frame view ${t} input failed`, e), i());
                                          }),
                                      ));
                              }
                              function h(n) {
                                  let i = null != c ? [c, n] : [n];
                                  for (let n of ((c = null), i))
                                      A(e.sendInput(t, n).catch((e) => s.warn(`frame view ${t} input failed`, e)));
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
                                  (null != i && n.contains(i)) || (h(p("mouseLeave", e)), eV(t, !1));
                              }
                              (I("pointerdown", (e) => {
                                  "mouse" === e.pointerType && (n.setPointerCapture(e.pointerId), (l = !0));
                              }),
                                  I("lostpointercapture", (e) => {
                                      ((l = !1), eP === t && ej(), o && ((o = !1), m(e)));
                                  }),
                                  I("mousedown", (e) => {
                                      (e.preventDefault(), (u = e.buttons), ev === t && eW());
                                      let n = e0[e.button];
                                      null != n && h({ ...p("mouseDown", e), button: n, clickCount: e.detail });
                                  }),
                                  I("mouseup", (e) => {
                                      u = e.buttons;
                                      let n = e0[e.button];
                                      (null != n && h({ ...p("mouseUp", e), button: n, clickCount: e.detail }),
                                          eP === t && ej());
                                  }));
                              let g = !1;
                              for (let e of (n.addEventListener(
                                  "pointerrawupdate",
                                  (e) => {
                                      (g = "mouse" === e.pointerType) &&
                                          !a &&
                                          ((u = e.buttons), f(p("mouseMove", e)), eV(t, !0));
                                  },
                                  { signal: r },
                              ),
                              I("mousemove", (e) => {
                                  g || ((u = e.buttons), f(p("mouseMove", e)), eV(t, !0));
                              }),
                              I("mouseenter", (e) => {
                                  (h(p("mouseEnter", e)), eV(t, !0));
                              }),
                              I("mouseleave", (e) => {
                                  if (l) {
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
                                          e.deltaMode === WheelEvent.DOM_DELTA_LINE
                                              ? 40
                                              : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
                                                ? n.clientHeight
                                                : 1;
                                      h({ ...p("mouseWheel", e), deltaX: e.deltaX * t, deltaY: e.deltaY * t });
                                  },
                                  { passive: !1 },
                              ),
                              I("contextmenu", (e) => e.preventDefault()),
                              ["dragenter", "dragover", "drop"]))
                                  I(e, (e) => e.stopPropagation());
                              return (
                                  r.addEventListener("abort", () => {
                                      ((c = null),
                                          (function (e, t) {
                                              let n = e6.get(e);
                                              if (null == n) return;
                                              (e6.delete(e), t.removeAttribute(e2));
                                              let i = e3?.sheet;
                                              if (null == i) return;
                                              let r = [...i.cssRules].indexOf(n);
                                              r >= 0 && i.deleteRule(r);
                                          })(t, n),
                                          eV(t, !1));
                                  }),
                                  {
                                      abort: () => i.abort(),
                                      setSuspended(e) {
                                          (e && !a && h({ type: "mouseLeave", x: 0, y: 0, modifiers: [] }), (a = e));
                                      },
                                      idle: () => 0 === u && !l,
                                      drained: () =>
                                          0 !== _ || d || null != c ? new Promise((e) => E.push(e)) : Promise.resolve(),
                                  }
                              );
                          })(c, t, E)
                        : null,
                h = n.colorScheme,
                I = {
                    iframe: e,
                    source: _,
                    shell: null,
                    onLoad: r,
                    inputTarget: E,
                    lastLayout: null,
                    inputSuspended: !1,
                    input: f,
                },
                m = new AbortController();
            function N() {
                l.get(t) === I &&
                    (l.delete(t),
                    g === e && (g = null),
                    ev === t && (ev = null),
                    ew++,
                    eP === t && (eP = null),
                    eM === t && (eM = null),
                    eU === t && (eU = null),
                    M?.visibility?.unobserve(e),
                    eZ(),
                    f?.abort(),
                    m.abort(),
                    j === t && ((j = null), document.hasFocus() || (0, a.XC)(window, !1)),
                    Reflect.deleteProperty(e, "contentWindow"),
                    Reflect.deleteProperty(e, "src"),
                    0 === l.size &&
                        (null != M &&
                            (M.controller.abort(),
                            M.mutations.disconnect(),
                            M.ancestors?.disconnect(),
                            M.containers?.disconnect(),
                            M.visibility?.disconnect(),
                            (M = null),
                            U.clear(),
                            w.clear(),
                            (G = ""),
                            S.clear(),
                            C.clear(),
                            O.clear(),
                            b.clear(),
                            (D = !1),
                            eF.clear(),
                            (ev = null),
                            (eP = null),
                            (eM = null),
                            (eU = null),
                            ek.clear(),
                            (R = null),
                            (L = !1),
                            (p = null),
                            (A = !1),
                            null != u && (clearTimeout(u), (u = null))),
                        eD([]),
                        k?.disconnect(),
                        (k = null),
                        (x = !1)));
            }
            return (
                e.addEventListener(
                    "focus",
                    () => {
                        setTimeout(() => {
                            l.get(t) === I &&
                                document.activeElement === e &&
                                c.enter(t).catch((e) => s.warn(`frame view ${t} focus failed`, e));
                        }, 0);
                    },
                    { signal: m.signal },
                ),
                l.set(t, I),
                !(function () {
                    if (null != M) return;
                    let e = new AbortController(),
                        { signal: t } = e,
                        n = { capture: !0, signal: t },
                        r = { capture: !0, passive: !0, signal: t };
                    for (let n of ((M = {
                        controller: e,
                        mutations: new MutationObserver(eJ),
                        ancestors: "u" > typeof ResizeObserver ? new ResizeObserver(eK) : null,
                        containers: "u" > typeof ResizeObserver ? new ResizeObserver(ez) : null,
                        visibility:
                            "u" > typeof IntersectionObserver
                                ? new IntersectionObserver(() => e$(!0), {
                                      threshold: [0, 0.01, 0.25, 0.5, 0.75, 0.99, 1],
                                  })
                                : null,
                    }).mutations.observe(document.documentElement, {
                        subtree: !0,
                        childList: !0,
                        attributes: !0,
                        attributeFilter: ["class", "style", "hidden", "open", "data-theme"],
                    }),
                    M.mutations.observe(document.head, { subtree: !0, childList: !0, characterData: !0 }),
                    window.addEventListener("resize", () => e$(!1), { signal: t }),
                    document.addEventListener(
                        "scroll",
                        (e) => {
                            eN(e.target) && e$(!1);
                        },
                        r,
                    ),
                    ["pointerover", "pointerout", "pointerdown", "pointerup", "focusin", "focusout"]))
                        document.addEventListener(n, ez, r);
                    for (let e of ["transitionrun", "animationstart"])
                        document.addEventListener(
                            e,
                            (t) => {
                                let { target: n } = t;
                                if ((0, i.vq)(n, Element)) {
                                    if (null != ev) {
                                        (ek.set(n, 64), eY(!1));
                                        return;
                                    }
                                    (!(function (e) {
                                        let t = eh(),
                                            n = e;
                                        for (let e = 0; null != n && e < 40; e++, n = n.parentElement) {
                                            if (C.has(n)) return;
                                            if (
                                                "none" === getComputedStyle(n).pointerEvents &&
                                                ((null != t && n.contains(t)) || eS(n))
                                            ) {
                                                (C.add(n), e$(!0));
                                                return;
                                            }
                                        }
                                    })(n),
                                        eN(n) ? (S.add(n), e$(!0)) : "transitionrun" === e && T.has(n) && e$(!0));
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
                                    null != ev && (ek.set(t, 0), eY(!1));
                                    for (let e of [...C])
                                        e.contains(t) &&
                                            ((e.isConnected && "none" === getComputedStyle(e).pointerEvents) ||
                                                (C.delete(e), e$(!0)));
                                    S.delete(t) && e$(!0);
                                }
                            },
                            n,
                        );
                    for (let e of (document.addEventListener(
                        "load",
                        (e) => {
                            let { target: t } = e;
                            (0, i.vq)(t, HTMLLinkElement) && e$(!0);
                        },
                        n,
                    ),
                    es))
                        window.matchMedia(e).addEventListener("change", () => e$(!0), { signal: t });
                    for (let e of ["dragstart", "dragenter"]) document.addEventListener(e, () => eW(), r);
                    document.addEventListener(
                        "pointerover",
                        (e) => {
                            let { target: t } = e;
                            if (null == eM) return;
                            let n = l.get(eM)?.inputTarget;
                            (null != n && (0, i.vq)(t, Element) && n.contains(t)) || eV(eM, !1);
                        },
                        r,
                    );
                })(),
                M?.visibility?.observe(e),
                eZ(),
                c.create(t, n).then(
                    (e) => {
                        l.get(t) === I &&
                            ((I.shell = window.open(e.url, e.name)),
                            null == I.shell &&
                                (s.error(`frame view ${t} shell did not open`),
                                N(),
                                c.destroy(t).catch(() => {}),
                                d?.()));
                    },
                    (e) => {
                        l.get(t) === I && (s.error(`frame view ${t} was not created`, e), N(), d?.());
                    },
                ),
                e$(!0),
                {
                    destroy() {
                        l.get(t) === I && (N(), c.destroy(t).catch(() => {}));
                    },
                    setInputSuspended(e) {
                        ((I.inputSuspended = e), e && ev === t && eW(), f?.setSuspended(e));
                    },
                    setColorScheme(e) {
                        e !== h &&
                            l.get(t) === I &&
                            ((h = e),
                            c.setColorScheme(t, e).catch((e) => s.warn(`frame view ${t} color scheme failed`, e)));
                    },
                }
            );
        },
    },
);
