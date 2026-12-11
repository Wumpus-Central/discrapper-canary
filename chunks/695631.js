n(321073);
var l = n(989324),
    i = n(621466);
n(824446);
var r = n(555575);
let o = ["\u2061", "\u2062", "\u2063"],
    a = "\u2064\u2064",
    u = /\u2064([\u2061-\u2063]*)\u2064/g,
    s = /[\u2061-\u2064]/g,
    d = ["aria-label", "aria-description", "aria-placeholder", "aria-valuetext", "title", "placeholder", "alt"],
    c = d.map((e) => `[${e}*="\u2064"]`).join(","),
    p = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"]),
    f = "#ffd60a",
    h = { position: "fixed", inset: "0", pointerEvents: "none", zIndex: "2147483647", contain: "strict" },
    m = {
        position: "absolute",
        left: "0",
        top: "0",
        boxSizing: "border-box",
        outline: `2px solid ${f}`,
        outlineOffset: "1px",
        borderRadius: "2px",
    },
    g = {
        position: "absolute",
        left: "0",
        top: "0",
        display: "none",
        boxSizing: "border-box",
        maxWidth: "min(420px, 100vw)",
        padding: "2px 5px",
        color: "#fff",
        background: "#000",
        border: `1px solid ${f}`,
        borderRadius: "3px",
        overflowWrap: "anywhere",
    },
    v = { font: "600 11px/14px monospace", color: f },
    w = { font: "400 11px/14px sans-serif" };
function y(e) {
    return e.replace(s, "");
}
let x = [],
    b = new Map(),
    E = new Map();
function M(e, t) {
    let n = E.get(e);
    if (n?.source === t) return n.marked;
    let i = b.get(e);
    if (null == i) return t;
    let r = t.ast,
        o = "string" == typeof r ? [i, r, a] : [i, ...r, a],
        u = new l.InternalIntlMessage(o, t.locale);
    return (E.set(e, { source: t, marked: u }), u);
}
function k(e) {
    let t = e.clipboardData;
    if (null == t) return;
    let n = e.defaultPrevented ? t.getData("text/plain") : (window.getSelection()?.toString() ?? "");
    if (!n.includes("\u2064")) return;
    let l = e.defaultPrevented ? t.getData("text/html") : "";
    (t.setData("text/plain", y(n)), "" !== l && t.setData("text/html", y(l)), e.preventDefault());
}
let L = !1,
    C = 0,
    S = null;
n.d(
    t,
    {},
    {
        startCopyRefreshV2Highlight: async function (e) {
            let t, n, a;
            if (null != S) return;
            let s = ++C,
                f = e.map(r.uT).filter((e) => null != e);
            if ((await Promise.all(f.map((e) => e.waitForDefaultLocale())), s !== C)) return;
            ((b = new Map(
                (x = e.flatMap((e) => e.keys)).map((e, t) => [
                    e,
                    (function (e) {
                        let t = "";
                        do ((t = o[e % 3] + t), (e = Math.floor(e / 3)));
                        while (e > 0);
                        return "\u2064" + t + "\u2064";
                    })(t),
                ]),
            )),
                (0, r.Xh)(M),
                L || ((L = !0), window.addEventListener("copy", k), window.addEventListener("cut", k)));
            let T = document.createElement("div");
            (T.setAttribute("aria-hidden", "true"), Object.assign(T.style, h));
            let $ = document.createElement("div"),
                A = document.createElement("div");
            Object.assign(A.style, g);
            let O = document.createElement("div");
            Object.assign(O.style, v);
            let H = document.createElement("div");
            (Object.assign(H.style, w), A.append(O, H), T.append($, A));
            let R = new Map();
            for (let t of e) {
                let e = (0, r.uT)(t);
                if (null != e) for (let n of t.keys) R.set(n, e);
            }
            document.body.appendChild(T);
            let W = [],
                D = null,
                F = null,
                P = new Map();
            function j() {
                var e;
                let n, i;
                t = void 0;
                let r =
                    null != D
                        ? (function (e, t, n) {
                              let l = null;
                              for (let i of e)
                                  t < i.left ||
                                      t > i.left + i.width ||
                                      n < i.top ||
                                      n > i.top + i.height ||
                                      ((null == l || i.width * i.height <= l.width * l.height) && (l = i));
                              return l;
                          })(W, D.x, D.y)
                        : null;
                if (r === F) return;
                if (((F = r), null == r)) {
                    A.style.display = "none";
                    return;
                }
                let o = P.get(r.key),
                    a = R.get(r.key),
                    u =
                        null != o
                            ? o.original
                            : null != a
                              ? (function (e, t) {
                                    let n = e.getMessageValue((0, l.runtimeHashMessageKey)(t), "en-US");
                                    if (null == n) return null;
                                    let i = n
                                        .reserialize()
                                        .replace(/\$?\[([^\]]*)\]\([^)]*\)/g, "$1")
                                        .replace(/\*\*|`/g, "")
                                        .replace(/\s+/g, " ")
                                        .trim();
                                    return i.length > 120 ? `${i.slice(0, 119).trimEnd()}\u{2026}` : i;
                                })(a, r.key)
                              : null;
                ((O.textContent = r.key),
                    (H.textContent = null != u ? `Was: ${u}` : ""),
                    (H.style.display = null != u ? "" : "none"),
                    (A.style.display = ""),
                    null == o && ((o = { original: u, width: A.offsetWidth, height: A.offsetHeight }), P.set(r.key, o)),
                    (e = o),
                    (n = r.top - e.height - 4) < 0 && (n = r.top + r.height + 4),
                    (n = Math.max(0, Math.min(n, window.innerHeight - e.height))),
                    (i = Math.max(0, Math.min(r.left, window.innerWidth - e.width))),
                    (A.style.transform = `translate(${i}px, ${n}px)`));
            }
            function z(e) {
                ((D = { x: e.clientX, y: e.clientY }), (t ??= requestAnimationFrame(j)));
            }
            function V() {
                ((D = null), j());
            }
            function I(e) {
                null == e.relatedTarget && V();
            }
            let N = !1,
                q = 0;
            function X() {
                if (((N = !1), (q = performance.now()), !document.hidden)) {
                    for (let e of document.querySelectorAll(c))
                        for (let t of d) {
                            let n = e.getAttribute(t);
                            n?.includes("\u2064") === !0 && e.setAttribute(t, y(n));
                        }
                    document.title.includes("\u2064") && (document.title = y(document.title));
                    var e = (W = (function () {
                        let e = [],
                            t = document.createRange(),
                            n = new Map(),
                            l = [],
                            r = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
                        for (let a = r.nextNode(); null != a; a = r.nextNode()) {
                            if (!a.data.includes("\u2064")) continue;
                            let r = a.parentElement;
                            if (
                                !(null == r || p.has(r.tagName)) &&
                                null == r.closest('[contenteditable]:not([contenteditable="false"]), input, textarea')
                            )
                                for (let r of a.data.matchAll(u)) {
                                    let u = r[1];
                                    if ("" !== u) {
                                        let e =
                                            x[
                                                (function (e) {
                                                    let t = 0;
                                                    for (let n of e) t = 3 * t + o.indexOf(n);
                                                    return t;
                                                })(u)
                                            ];
                                        null != e && l.push({ key: e, node: a, offset: r.index + r[0].length });
                                        continue;
                                    }
                                    let s = l.pop();
                                    if (
                                        null == s ||
                                        e.length >= 500 ||
                                        !(function (e, t) {
                                            let n = e.parentElement;
                                            for (let e = 0; null != n && e < 6; e++) {
                                                if (n.contains(t)) return !0;
                                                n = n.parentElement;
                                            }
                                            return !1;
                                        })(s.node, a)
                                    )
                                        continue;
                                    (t.setStart(s.node, s.offset), t.setEnd(a, r.index));
                                    let d = (function (e, t, n) {
                                        var l, r;
                                        let o,
                                            a = t.commonAncestorContainer,
                                            u = (0, i.vq)(a, Element) ? a : a.parentElement;
                                        if (
                                            null == u ||
                                            !u.checkVisibility({ checkOpacity: !0, checkVisibilityCSS: !0 })
                                        )
                                            return null;
                                        let s = t.getBoundingClientRect();
                                        if (s.width < 2 || s.height < 2) return null;
                                        let d = Math.max(s.left, 0),
                                            c = Math.max(s.top, 0),
                                            p = Math.min(s.right, window.innerWidth),
                                            f = Math.min(s.bottom, window.innerHeight);
                                        for (let e = u; null != e && e !== document.body; e = e.parentElement) {
                                            if (p <= d || f <= c) return null;
                                            let t = (function (e, t) {
                                                let n = t.get(e);
                                                if (void 0 === n) {
                                                    if (
                                                        ((n = null),
                                                        e.scrollHeight > e.clientHeight ||
                                                            e.scrollWidth > e.clientWidth)
                                                    ) {
                                                        let { overflowX: t, overflowY: l } = getComputedStyle(e);
                                                        ("visible" !== t || "visible" !== l) &&
                                                            (n = e.getBoundingClientRect());
                                                    }
                                                    t.set(e, n);
                                                }
                                                return n;
                                            })(e, n);
                                            null != t &&
                                                ((d = Math.max(d, t.left)),
                                                (c = Math.max(c, t.top)),
                                                (p = Math.min(p, t.right)),
                                                (f = Math.min(f, t.bottom)));
                                        }
                                        return p <= d || f <= c
                                            ? null
                                            : ((l = (d + p) / 2),
                                                (r = (c + f) / 2),
                                                null != (o = document.elementFromPoint(l, r)) &&
                                                    (o === u ||
                                                        o.contains(u) ||
                                                        u.contains(o) ||
                                                        "none" === getComputedStyle(u).pointerEvents))
                                              ? { key: e, left: d, top: c, width: p - d, height: f - c }
                                              : null;
                                    })(s.key, t, n);
                                    null != d && e.push(d);
                                }
                        }
                        return e;
                    })());
                    for (let t = 0; t < e.length; t++) {
                        let n = $.children[t];
                        null == n && (Object.assign((n = document.createElement("div")).style, m), $.appendChild(n));
                        let { left: l, top: i, width: r, height: o } = e[t];
                        ((n.style.display = ""),
                            (n.style.transform = `translate(${l}px, ${i}px)`),
                            (n.style.width = `${r}px`),
                            (n.style.height = `${o}px`));
                    }
                    for (let t = e.length; t < $.children.length; t++) $.children[t].style.display = "none";
                    (j(), performance.measure("CopyRefreshV2HighlightScan", { start: q }));
                }
            }
            function _() {
                N ||
                    ((N = !0),
                    (n = setTimeout(
                        () => {
                            a = requestAnimationFrame(X);
                        },
                        Math.max(0, q + 150 - performance.now()),
                    )));
            }
            let B = new MutationObserver((e) => {
                e.some((e) => !T.contains(e.target)) && _();
            });
            function Y() {
                (V(), _());
            }
            (B.observe(document.documentElement, {
                childList: !0,
                subtree: !0,
                characterData: !0,
                attributes: !0,
                attributeFilter: ["class", "style", "hidden", ...d],
            }),
                window.addEventListener("scroll", Y, { capture: !0, passive: !0 }),
                window.addEventListener("resize", _, { passive: !0 }),
                document.addEventListener("visibilitychange", _),
                document.addEventListener("pointermove", z, { capture: !0, passive: !0 }),
                document.addEventListener("pointerout", I, { capture: !0, passive: !0 }),
                window.addEventListener("blur", V),
                _(),
                (S = () => {
                    ((0, r.Xh)(null),
                        E.clear(),
                        B.disconnect(),
                        window.removeEventListener("scroll", Y, { capture: !0 }),
                        window.removeEventListener("resize", _),
                        document.removeEventListener("visibilitychange", _),
                        document.removeEventListener("pointermove", z, { capture: !0 }),
                        document.removeEventListener("pointerout", I, { capture: !0 }),
                        window.removeEventListener("blur", V),
                        clearTimeout(n),
                        null != a && cancelAnimationFrame(a),
                        null != t && cancelAnimationFrame(t),
                        T.remove());
                }));
        },
        stopCopyRefreshV2Highlight: function () {
            (C++, S?.(), (S = null));
        },
    },
);
