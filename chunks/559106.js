let n;
var i,
    a = r(582128),
    o = r(477900),
    s = Object.defineProperty,
    l = (e, t, r) => {
        let n;
        return (
            (n = "symbol" != typeof t ? t + "" : t) in e
                ? s(e, n, { enumerable: !0, configurable: !0, writable: !0, value: r })
                : (e[n] = r),
            r
        );
    },
    u = { exports: {} },
    c = {}.hasOwnProperty;
function d() {
    for (var e = [], t = 0; t < arguments.length; t++) {
        var r = arguments[t];
        if (r) {
            var n = typeof r;
            if ("string" === n || "number" === n) e.push(r);
            else if (Array.isArray(r)) {
                if (r.length) {
                    var i = d.apply(null, r);
                    i && e.push(i);
                }
            } else if ("object" === n) {
                if (r.toString !== Object.prototype.toString && !r.toString.toString().includes("[native code]")) {
                    e.push(r.toString());
                    continue;
                }
                for (var a in r) c.call(r, a) && r[a] && e.push(a);
            }
        }
    }
    return e.join(" ");
}
u.exports ? ((d.default = d), (u.exports = d)) : (window.classNames = d);
let f = u.exports;
var p = function (e, t, r, n, i, a, o, s) {
    if (!e) {
        var l;
        if (void 0 === t)
            l = Error(
                "Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.",
            );
        else {
            var u = [r, n, i, a, o, s],
                c = 0;
            (l = Error(
                t.replace(/%s/g, function () {
                    return u[c++];
                }),
            )).name = "Invariant Violation";
        }
        throw ((l.framesToPop = 1), l);
    }
};
let h = /^#[0-9a-f]{3,8}$/i,
    m = /^((?:rgb|hsl)a?)\s*\(([^)]*)\)/i;
class g {
    constructor(e, t, r, n) {
        ((this.red = e), (this.green = t), (this.blue = r), (this.alpha = n));
    }
    toHexString() {
        let e = Math.round(this.red).toString(16),
            t = Math.round(this.green).toString(16),
            r = Math.round(this.blue).toString(16);
        return (
            "#" + (this.red > 15.5 ? e : "0" + e) + (this.green > 15.5 ? t : "0" + t) + (this.blue > 15.5 ? r : "0" + r)
        );
    }
    static parseString(e) {
        return e.match(m) ? this.parseColorFnString(e) : e.match(h) ? this.parseHexString(e) : void 0;
    }
    static parseRgbString(e) {
        return "transparent" === e ? new g(0, 0, 0, 0) : this.parseColorFnString(e);
    }
    static parseHexString(e) {
        if (!e.match(h) || [6, 8].includes(e.length)) return;
        if ((e = e.replace("#", "")).length < 6) {
            let [t, r, n, i] = e.split("");
            ((e = t + t + r + r + n + n), i && (e += i + i));
        }
        let t = e.match(/.{1,2}/g);
        if (null != t)
            return new g(
                parseInt(t[0], 16),
                parseInt(t[1], 16),
                parseInt(t[2], 16),
                null != t[3] ? parseInt(t[3], 16) / 255 : 1,
            );
    }
    static parseColorFnString(e) {
        var t;
        let [, r, n] = null != (t = e.match(m)) ? t : [];
        if (!r || !n) return;
        let i = n
            .split(/\s*[,/\s]\s*/)
            .map((e) => e.replace(",", "").trim())
            .filter((e) => "" !== e)
            .map((e, t) =>
                (function (e, t, r) {
                    if (/%$/.test(t)) return 3 === r ? parseFloat(t) / 100 : (255 * parseFloat(t)) / 100;
                    if ("h" === e[r]) {
                        if (/turn$/.test(t)) return 360 * parseFloat(t);
                        if (/rad$/.test(t)) return 57.3 * parseFloat(t);
                    }
                    return parseFloat(t);
                })(r, e, t),
            );
        if ("hsl" === r.substr(0, 3)) {
            let e = (function ({ hue: e, saturation: t, lightness: r, alpha: n }) {
                let i = (1 - Math.abs(2 * (r /= 255) - 1)) * (t /= 255),
                    a = i * (1 - Math.abs(((e / 60) % 2) - 1)),
                    o = r - i / 2,
                    s = (
                        e < 60
                            ? [i, a, 0]
                            : e < 120
                              ? [a, i, 0]
                              : e < 180
                                ? [0, i, a]
                                : e < 240
                                  ? [0, a, i]
                                  : e < 300
                                    ? [a, 0, i]
                                    : [i, 0, a]
                    ).map((e) => Math.round((e + o) * 255));
                return { red: s[0], green: s[1], blue: s[2], alpha: n };
            })({ hue: i[0], saturation: i[1], lightness: i[2], alpha: i[3] });
            return new g(e.red, e.green, e.blue, e.alpha);
        }
        return new g(i[0], i[1], i[2], "number" == typeof i[3] ? i[3] : 1);
    }
    toHSL() {
        return (function ({ red: e, green: t, blue: r, alpha: n }) {
            let i = e / 255,
                a = t / 255,
                o = r / 255,
                s = Math.max(i, a, o),
                l = Math.min(i, a, o),
                u = s - l,
                c = (s + l) / 2,
                d = u > 0 ? u / (1 - Math.abs(2 * c - 1)) : 0;
            if (0 === u) return { hue: 0, saturation: d, lightness: c, alpha: n };
            let f = 0;
            switch (s) {
                case i:
                    f = ((a - o) / u) % 6;
                    break;
                case a:
                    f = (o - i) / u + 2;
                    break;
                case o:
                    f = (a - o) / u + 4;
            }
            return { hue: 60 * f, saturation: d, lightness: c, alpha: n };
        })({ red: this.red, green: this.green, blue: this.blue, alpha: this.alpha });
    }
    getRelativeLuminance() {
        let e = this.red / 255,
            t = this.green / 255,
            r = this.blue / 255;
        return (
            0.2126 * (e <= 0.03928 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4)) +
            0.7152 * (t <= 0.03928 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)) +
            0.0722 * (r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4))
        );
    }
}
function y(e, t) {
    let r = e.alpha;
    return new g(
        (1 - r) * t.red + r * e.red,
        (1 - r) * t.green + r * e.green,
        (1 - r) * t.blue + r * e.blue,
        e.alpha + t.alpha * (1 - e.alpha),
    );
}
function v(e) {
    if (e) return parseInt(e) > 0 ? e : void 0;
}
class b {
    constructor() {
        (l(this, "targetElement"),
            l(this, "targetAncestry"),
            l(this, "boundingBox"),
            l(this, "className"),
            l(this, "offset", 0),
            l(this, "zIndex"),
            l(this, "container", null),
            l(this, "themeOptions"),
            l(this, "invalidate", () => null));
    }
    setContainer(e) {
        this.container = e;
    }
    setThemeOptions(e) {
        this.themeOptions = e;
    }
    showElement(e, t = {}) {
        var r;
        ((this.targetElement = e),
            (this.targetAncestry = this.getElementAncestors(this.targetElement)),
            (this.boundingBox = void 0),
            (this.className = t.className),
            (this.offset = null != (r = t.offset) ? r : 0),
            (this.zIndex = t.zIndex),
            this !== n && (null == n || n.hide(), (n = this)),
            this.invalidate());
    }
    hide() {
        ((this.targetElement = void 0),
            (this.targetAncestry = void 0),
            (this.boundingBox = void 0),
            (this.className = void 0),
            (this.offset = 0),
            (this.zIndex = void 0),
            this.invalidate());
    }
    get visible() {
        return null != this.targetElement || null != this.boundingBox;
    }
    getElementAncestors(e) {
        if (null == e) return { elements: [], styles: [] };
        let t = [],
            r = [],
            n = e;
        for (; null != n;)
            (t.push(n), "u" > typeof window && r.push(window.getComputedStyle(n)), (n = n.parentElement));
        return { elements: t, styles: r };
    }
    getNextZIndexForAncestry(e) {
        for (let t = 0; t < e.elements.length; t++) {
            let r = e.elements[t],
                n = parseInt(e.styles[t].getPropertyValue("z-index"));
            if (!isNaN(n)) return n + 1;
            if (r === this.container) break;
        }
    }
    getBorderRadius(e) {
        var t, r, n, i, a, o, s, l;
        let u = null != (r = v(null == (t = e.styles[0]) ? void 0 : t.borderTopLeftRadius)) ? r : "0",
            c = null != (i = v(null == (n = e.styles[0]) ? void 0 : n.borderTopRightRadius)) ? i : "0",
            d = null != (o = v(null == (a = e.styles[0]) ? void 0 : a.borderBottomRightRadius)) ? o : "0",
            f = null != (l = v(null == (s = e.styles[0]) ? void 0 : s.borderBottomLeftRadius)) ? l : "0";
        if ("0" !== u || "0" !== c || "0" !== d || "0" !== f) return `${u} ${c} ${d} ${f}`;
    }
    makePositionFromDOMRect(e) {
        var t, r, n, i;
        if (null == this.container) return {};
        let a = this.container.getBoundingClientRect(),
            { scrollTop: o, scrollLeft: s, clientTop: l, clientLeft: u } = this.container,
            c = 0,
            d = 0,
            f = 0,
            p = 0;
        return (
            "number" == typeof this.offset
                ? ((c = this.offset), (d = this.offset), (f = this.offset), (p = this.offset))
                : ((c = null != (t = this.offset.top) ? t : 0),
                  (d = null != (r = this.offset.right) ? r : 0),
                  (f = null != (n = this.offset.bottom) ? n : 0),
                  (p = null != (i = this.offset.left) ? i : 0)),
            {
                top: o + e.top - (a.top + l) + c,
                width: e.width - (d + p),
                height: e.height - (f + c),
                left: s + e.left - (a.left + u) + p,
            }
        );
    }
    getStyle() {
        var e;
        let t = {};
        if (
            (null != this.boundingBox &&
                (t = { ...this.makePositionFromDOMRect(this.boundingBox), zIndex: this.zIndex }),
            null != this.targetElement && null != this.targetAncestry)
        ) {
            let r = (function (e) {
                let t = [];
                for (let r of e.styles.slice(1)) {
                    let e = g.parseString(r.backgroundColor);
                    if (null != e) {
                        if (e.alpha > 0.95) return e;
                        t.push(e);
                    }
                }
                return (t.push(new g(255, 255, 255, 1)), t.reduce(y));
            })(this.targetAncestry);
            t = {
                ...this.makePositionFromDOMRect(this.targetElement.getBoundingClientRect()),
                zIndex: null != (e = this.zIndex) ? e : this.getNextZIndexForAncestry(this.targetAncestry),
                "--__adaptive-focus-ring-color": (function (e, t) {
                    if (null == e) return "var(--focus-primary)";
                    let { saturation: r } = e.toHSL(),
                        n = e.getRelativeLuminance();
                    return r <= 0.4
                        ? "var(--focus-primary)"
                        : "u" > typeof t
                          ? n < (t.brightnessTreshold || 0.2)
                              ? "var(--focus-light, rgba(255,255,255,0.7))"
                              : "var(--focus-dark, rgba(0, 0, 0, 0.85))"
                          : "rgba(255,255,255,0.7)";
                })(r, this.themeOptions),
                "--__adaptive-focus-ring-radius": this.getBorderRadius(this.targetAncestry),
            };
        }
        return t;
    }
}
let w = new b();
"u" > typeof window && w.setContainer(document.body);
let _ = a.createContext(w);
var E = function (e, t, r, n) {
    var i = r ? r.call(n, e, t) : void 0;
    if (void 0 !== i) return !!i;
    if (e === t) return !0;
    if ("object" != typeof e || !e || "object" != typeof t || !t) return !1;
    var a = Object.keys(e),
        o = Object.keys(t);
    if (a.length !== o.length) return !1;
    for (var s = Object.prototype.hasOwnProperty.bind(t), l = 0; l < a.length; l++) {
        var u = a[l];
        if (!s(u)) return !1;
        var c = e[u],
            d = t[u];
        if (!1 === (i = r ? r.call(n, c, d, u) : void 0) || (void 0 === i && c !== d)) return !1;
    }
    return !0;
};
let x = !1,
    C,
    T = {};
function S() {
    if (!x) return;
    let e = null == n ? void 0 : n.getStyle();
    (null == e || E(e, T) ? null != C && cancelAnimationFrame(C) : ((T = e), null == n || n.invalidate()),
        (C = requestAnimationFrame(S)));
}
let P = !1,
    M = {
        get ringsEnabled() {
            return P;
        },
        setRingsEnabled(e) {
            ((P = e), null == n || n.invalidate());
        },
        enableAnimationTracking() {
            ((x = !0), (C = requestAnimationFrame(S)));
        },
        disableAnimationTracking() {
            ((x = !1), null != C && cancelAnimationFrame(C));
        },
    };
function k() {
    let e = a.useContext(_),
        [, t] = a.useState({});
    return (
        a.useEffect(
            () => (
                (e.invalidate = () => t({})),
                () => {
                    e.invalidate = () => null;
                }
            ),
            [e],
        ),
        M.ringsEnabled && e.visible
            ? (0, o.jsx)("div", { className: f("focus-rings-ring", e.className), style: e.getStyle() })
            : null
    );
}
let A =
    "u" > typeof window && (null == (i = window.document) ? void 0 : i.createElement) != null
        ? a.useLayoutEffect
        : a.useEffect;
r.d(
    t,
    {},
    {
        oP: M,
        vN: function (e) {
            let {
                within: t = !1,
                enabled: r = !0,
                focused: n,
                offset: i = 0,
                focusTarget: o,
                ringTarget: s,
                ringClassName: l,
                focusClassName: u,
                focusWithinClassName: c,
                children: d,
            } = e;
            (null != o &&
                p(
                    null != s,
                    "FocusRing was given a focusTarget but the required ringTarget was not provided. A ringTarget is required to avoid ambiguity of where the ring will be applied.",
                ),
                null != n &&
                    p(
                        null != s,
                        "FocusRing was given a controlled focused prop but no ringTarget to apply the ring to. A ringTarget is required since it cannot be inferred through regular focus events.",
                    ));
            let h = a.useRef(!1),
                [m, g] = a.useState(!1),
                y = a.useContext(_),
                v = a.Children.only(d),
                { onBlur: b, onFocus: w, ...E } = v.props,
                x = a.useMemo(() => ({ className: l, offset: i }), [l, i]);
            (A(() => {
                r && y.invalidate();
            }),
                a.useEffect(() => {
                    r || y.hide();
                }, [r, y]),
                a.useEffect(
                    () => () => {
                        h.current && y.hide();
                    },
                    [y],
                ),
                a.useEffect(() => {
                    let e = null == s ? void 0 : s.current;
                    null == n || null == e || ((h.current = n), n ? y.showElement(e, x) : !1 === n && y.hide());
                }, [n, x, y, s]),
                A(() => {
                    if (null != n) return;
                    let e = null == o ? void 0 : o.current,
                        r = null == s ? void 0 : s.current;
                    if (null != e && null != r)
                        return (
                            e.addEventListener("focusin", i, !0),
                            e.addEventListener("focusout", a, !0),
                            () => {
                                (e.removeEventListener("focusin", i, !0), e.removeEventListener("focusout", a, !0));
                            }
                        );
                    function i(e) {
                        if (null != r) {
                            if (e.currentTarget === e.target) {
                                ((h.current = !0), y.showElement(r, x));
                                return;
                            }
                            (g(!0), t && y.showElement(r, x));
                        }
                    }
                    function a() {
                        (y.hide(), (h.current = !1), g(!1));
                    }
                }, [t, x, n, y, o, s]));
            let C = a.useCallback(
                    (e) => {
                        (y.hide(), (h.current = !1), g(!1), null == b || b(e));
                    },
                    [b, y],
                ),
                T = a.useCallback(
                    (e) => {
                        let r = null == s ? void 0 : s.current;
                        (e.currentTarget === e.target
                            ? ((h.current = !0), y.showElement(null != r ? r : e.currentTarget, x))
                            : (g(!0), t && y.showElement(null != r ? r : e.currentTarget, x)),
                            null == w || w(e));
                    },
                    [s, t, w, y, x],
                );
            return r && null == o && null == n
                ? a.cloneElement(v, {
                      ...E,
                      className: f(E.className, h.current ? u : void 0, m ? c : void 0),
                      onBlur: C,
                      onFocus: T,
                  })
                : v;
        },
        xp: function (e) {
            let { containerRef: t, children: r, themeOptions: n } = e,
                i = a.useRef(new b());
            return (
                a.useEffect(() => {
                    (i.current.setContainer(t.current), i.current.setThemeOptions(n));
                }, [t.current]),
                (0, o.jsxs)(_.Provider, { value: i.current, children: [r, (0, o.jsx)(k, {})] })
            );
        },
    },
);
