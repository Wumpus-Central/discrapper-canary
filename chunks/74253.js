n(321073);
var i = n(582128),
    r = n(73153);
let a = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,
    s = /^(?:rgba?|hsla?|oklch|oklab|lab|lch)\([0-9a-zA-Z.,%\s/+-]+\)$/,
    l = /^linear-gradient\([0-9a-zA-Z#.,%\s/+()-]+\)$/i,
    o = {
        "to top": 0,
        "to top right": 45,
        "to right top": 45,
        "to right": 90,
        "to bottom right": 135,
        "to right bottom": 135,
        "to bottom": 180,
        "to bottom left": 225,
        "to left bottom": 225,
        "to left": 270,
        "to top left": 315,
        "to left top": 315,
    };
function d(e) {
    if (e.length > 280 || !l.test(e)) return null;
    let t = e.indexOf("(");
    if (-1 === t || !e.endsWith(")")) return null;
    let n = (function (e) {
        let t = [],
            n = 0,
            i = 0;
        for (let r = 0; r < e.length; r += 1) {
            let a = e[r];
            "(" === a
                ? (n += 1)
                : ")" === a
                  ? (n -= 1)
                  : "," === a && 0 === n && (t.push(e.slice(i, r).trim()), (i = r + 1));
        }
        return (t.push(e.slice(i).trim()), t.filter((e) => "" !== e));
    })(e.slice(t + 1, -1));
    if (n.length < 2) return null;
    let i = 180,
        r = 0,
        d = n[0].toLowerCase().replace(/\s+/g, " "),
        c = /^([+-]?[0-9.]+)deg$/.exec(d);
    if (null != c) {
        let e = Number(c[1]);
        if (!Number.isFinite(e)) return null;
        ((i = ((e % 360) + 360) % 360), (r = 1));
    } else d in o && ((i = o[d]), (r = 1));
    let f = n.slice(r);
    if (f.length < 2 || f.length > 6) return null;
    let A = [],
        h = [],
        I = !1;
    for (let e of f) {
        let t = /\s+([0-9.]+%(?:\s+[0-9.]+%)?)$/.exec(e),
            n = (null != t ? e.slice(0, t.index) : e).trim(),
            i = null != t ? ` ${t[1]}` : "";
        if (!a.test(n) && !s.test(n)) return null;
        let r = u(n);
        if (null != r && r[3] < E) {
            I = !0;
            let e = Math.max(_, r[3]),
                t = `rgba(${Math.round(r[0])}, ${Math.round(r[1])}, ${Math.round(r[2])}, ${Number(e.toFixed(3))})`;
            (A.push(t), h.push(`${t}${i}`));
        } else (A.push(n), h.push(`${n}${i}`));
    }
    return { css: `linear-gradient(${i}deg, ${h.join(", ")})`, colors: A, hasTranslucentStop: I };
}
function u(e) {
    if (e.startsWith("#")) {
        let t = e.slice(1);
        return 3 === t.length || 4 === t.length
            ? [
                  parseInt(t[0] + t[0], 16),
                  parseInt(t[1] + t[1], 16),
                  parseInt(t[2] + t[2], 16),
                  4 === t.length ? parseInt(t[3] + t[3], 16) / 255 : 1,
              ]
            : 6 === t.length || 8 === t.length
              ? [
                    parseInt(t.slice(0, 2), 16),
                    parseInt(t.slice(2, 4), 16),
                    parseInt(t.slice(4, 6), 16),
                    8 === t.length ? parseInt(t.slice(6, 8), 16) / 255 : 1,
                ]
              : null;
    }
    let t = /^rgba?\(\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i.exec(e);
    if (null != t) {
        let e = Number(t[1]),
            n = Number(t[2]),
            i = Number(t[3]),
            r = t[4],
            a = null == r ? 1 : r.endsWith("%") ? Number(r.slice(0, -1)) / 100 : Number(r);
        return [e, n, i, a].every(Number.isFinite) ? [e, n, i, a] : null;
    }
    let n =
        /^hsla?\(\s*([0-9.+-]+)(?:deg)?\s*[,\s]\s*([0-9.]+)%\s*[,\s]\s*([0-9.]+)%(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i.exec(
            e,
        );
    if (null != n) {
        let e = ((Number(n[1]) % 360) + 360) % 360,
            t = Math.min(1, Math.max(0, Number(n[2]) / 100)),
            i = Math.min(1, Math.max(0, Number(n[3]) / 100)),
            r = n[4],
            a = null == r ? 1 : r.endsWith("%") ? Number(r.slice(0, -1)) / 100 : Number(r),
            s = (1 - Math.abs(2 * i - 1)) * t,
            l = s * (1 - Math.abs(((e / 60) % 2) - 1)),
            o = i - s / 2,
            d = 0,
            u = 0,
            c = 0;
        return (
            e < 60
                ? ([d, u, c] = [s, l, 0])
                : e < 120
                  ? ([d, u, c] = [l, s, 0])
                  : e < 180
                    ? ([d, u, c] = [0, s, l])
                    : e < 240
                      ? ([d, u, c] = [0, l, s])
                      : e < 300
                        ? ([d, u, c] = [l, 0, s])
                        : ([d, u, c] = [s, 0, l]),
            [(d + o) * 255, (u + o) * 255, (c + o) * 255, a]
        );
    }
    return null;
}
function c(e) {
    let t = u(e);
    if (null != t) {
        var n;
        let e;
        return (
            (n = t[0]),
            0.2126 *
                (e = [n, t[1], t[2]].map((e) => {
                    let t = Math.min(1, Math.max(0, e / 255));
                    return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
                }))[0] +
                0.7152 * e[1] +
                0.0722 * e[2]
        );
    }
    let i = /^ok(?:lch|lab)\(\s*([0-9.]+)(%?)/i.exec(e);
    if (null != i) {
        let e = Number(i[1]);
        return Number.isFinite(e) ? Math.min(1, Math.max(0, "%" === i[2] ? e / 100 : e)) ** 3 : null;
    }
    let r = /^(?:lab|lch)\(\s*([0-9.]+)%?/i.exec(e);
    if (null != r) {
        let e = Number(r[1]);
        return Number.isFinite(e) ? (Math.min(100, Math.max(0, e)) / 100) ** 2.4 : null;
    }
    return null;
}
let _ = 0.55,
    E = 0.98;
function f(e, t) {
    if (null == e) return "light" === t || "dark" === t ? t : "dark";
    if ("transparent" === e) return "light" === t || "dark" === t ? t : void 0;
    if (e.toLowerCase().startsWith("linear-gradient(")) {
        let n = d(e);
        if (null == n) return "light" === t || "dark" === t ? t : void 0;
        let i = n.colors.map((e) => c(e)).filter((e) => null != e);
        return 0 === i.length
            ? "light" === t || "dark" === t
                ? t
                : void 0
            : i.reduce((e, t) => e + t, 0) / i.length > 0.36
              ? "light"
              : "dark";
    }
    let n = c(e);
    return null == n ? ("light" === t || "dark" === t ? t : void 0) : n > 0.36 ? "light" : "dark";
}
let A = new Map(),
    h = new Map(),
    I = new Set(),
    p = 0;
function m(e) {
    return (I.add(e), () => I.delete(e));
}
function g() {
    return p;
}
function T() {
    for (let e of ((p += 1), I)) e();
}
(r.h.subscribe("FRAME_STOP", (e) => {
    var t;
    let { frameId: n } = e;
    ((t = n), h.delete(t), A.delete(t) && T());
}),
    n.d(
        t,
        {},
        {
            C3: function (e, t) {
                h.set(e, t);
            },
            C5: function (e) {
                if ("string" != typeof e) return null;
                let t = e.trim();
                if ("" === t) return null;
                let n = t.toLowerCase();
                return "transparent" === n
                    ? "transparent"
                    : (t.length <= 96 && (a.test(t) || s.test(t))) || (n.startsWith("linear-gradient(") && null != d(t))
                      ? t
                      : null;
            },
            D2: function (e) {
                return "light" === e || "dark" === e ? e : "auto";
            },
            Fg: function (e, t) {
                if (null == e) return { surface: "pill", backgroundColor: null, gradient: null, theme: f(null, t) };
                if ("transparent" === e)
                    return {
                        surface: "transparent",
                        backgroundColor: null,
                        gradient: null,
                        theme: f("transparent", t),
                    };
                if (e.toLowerCase().startsWith("linear-gradient(")) {
                    let n = d(e);
                    return null == n
                        ? { surface: "pill", backgroundColor: null, gradient: null, theme: f(null, t) }
                        : {
                              surface: n.hasTranslucentStop ? "tinted-glass" : "solid",
                              backgroundColor: n.css,
                              gradient: n,
                              theme: f(e, t),
                          };
                }
                let n = u(e);
                if (null != n && n[3] < E) {
                    let i = Math.max(_, n[3]);
                    return {
                        surface: "tinted-glass",
                        backgroundColor: `rgba(${Math.round(n[0])}, ${Math.round(n[1])}, ${Math.round(n[2])}, ${Number(i.toFixed(3))})`,
                        gradient: null,
                        theme: f(e, t),
                    };
                }
                return { surface: "solid", backgroundColor: e, gradient: null, theme: f(e, t) };
            },
            GS: function (e) {
                return "overlay" === e ? "overlay" : "default";
            },
            ek: function (e, t) {
                let n = A.get(e);
                (null == n || n.mode !== t.mode || n.backgroundColor !== t.backgroundColor || n.tone !== t.tone) &&
                    (A.set(e, t), T());
            },
            il: function (e) {
                return h.get(e) ?? null;
            },
            n8: function (e) {
                return (i.useSyncExternalStore(m, g), null != e ? (A.get(e) ?? null) : null);
            },
            nj: function (e) {
                return "overlay" === e;
            },
        },
    ));
