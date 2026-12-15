let l;
n(321073);
var r = n(306327),
    i = n(646514);
let a = new Map();
function o(e, t, n, l) {
    return l < 1
        ? `rgba(${e}, ${t}, ${n}, ${Number(l.toFixed(2))})`
        : `#${[e, t, n].map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function s(e) {
    let t = a.get(e);
    if (null != t) return t;
    let n = e;
    try {
        let t = new r.A(e).to("srgb").toGamut(),
            [l, i, a] = t.coords.map((e) => Math.round(255 * e));
        n = o(l, i, a, t.alpha);
    } catch {
        if ("u" > typeof CSS && !/(?:var\(|currentcolor|light-dark\()/i.test(e) && CSS.supports("color", e)) {
            let t = document.createElement("canvas");
            t.width = t.height = 1;
            let l = t.getContext("2d", { willReadFrequently: !0 });
            if (null != l) {
                if ((l.clearRect(0, 0, 1, 1), (l.fillStyle = "#010203"), (l.fillStyle = e), "#010203" === l.fillStyle))
                    return e;
                l.fillRect(0, 0, 1, 1);
                let [t, r, i, a] = l.getImageData(0, 0, 1, 1).data;
                n = o(t, r, i, a / 255);
            }
        }
    }
    return (a.size >= 2048 && a.clear(), a.set(e, n), n);
}
function u(e) {
    return `--${e.toLowerCase().replace(/_/g, "-")}`;
}
let c = /^--(?:text|icon|background|border)-/,
    d = { color: [/^--text-(?!code)/, /^--icon-/, /-(?:text|icon)-/], bg: [/^--background-/, /-(?:background|bg)-/] },
    f = new Map(),
    p = ["--text-default", "--text-subtle", "--background-base-lower", "--background-brand"],
    g = "rgba(1, 2, 3, 0.01)",
    m = /^(?:(color|bg) )?(--[\w-]+(?: \/ --[\w-]+)*): (.+)$/;
n.d(
    t,
    {},
    {
        KM: function (e, t, n) {
            let r = s(t);
            if (/^rgba\(.*, 0\)$/.test(r)) return;
            let a = (function (e) {
                    let t = p.map((t) => e.getPropertyValue(t).trim()).join("|"),
                        n = f.get(t);
                    if (null != n) return n;
                    n = new Map();
                    let { semantic: r, palette: a } = (l ??= {
                            semantic: Object.keys(i.A.colors).map(u),
                            palette: Object.keys(i.A.unsafe_rawColors).map(u),
                        }),
                        o = document.createElement("div");
                    (o.setAttribute("data-cap-capture-ui", ""),
                        o.setAttribute("aria-hidden", "true"),
                        (o.style.cssText = `position:fixed;top:0;left:0;width:0;height:0;overflow:hidden;visibility:hidden;contain:strict;color:${g}`));
                    let c = [];
                    for (let [t, n] of [
                        [r, !1],
                        [a, !0],
                    ])
                        for (let l of t) {
                            let t = e.getPropertyValue(l).trim();
                            if ("" === t) continue;
                            o.style.setProperty(l, t);
                            let r = document.createElement("span");
                            ((r.style.color = `var(${l})`),
                                o.append(r),
                                c.push({ name: l, palette: n, value: t, span: r }));
                        }
                    document.body.append(o);
                    try {
                        for (let { name: e, palette: t, value: l, span: r } of c) {
                            let i = getComputedStyle(r).color,
                                a = "" === i || i.includes("var(") ? l : i;
                            if (a !== g)
                                for (let l of new Set([a, s(a)])) {
                                    let r = n.get(l) ?? [];
                                    (r.push({ name: e, palette: t }), n.set(l, r));
                                }
                        }
                    } finally {
                        o.remove();
                    }
                    return (f.size >= 8 && f.clear(), f.set(t, n), n);
                })(e),
                o = a.get(t) ?? a.get(r);
            if (null == o) return;
            let m = [],
                h = 1 / 0;
            for (let { name: e, palette: t } of o) {
                let l = (function (e, t, n) {
                    let l = d[t];
                    if (n) return l.length + 1;
                    let r = l.findIndex((t, n) => t.test(e) && (n < l.length - 1 || !c.test(e)));
                    return -1 === r ? l.length : r;
                })(e, n, t);
                l < h ? ((h = l), (m = [e])) : l !== h || m.includes(e) || m.push(e);
            }
            return 0 === m.length ? void 0 : m.slice(0, 2).join(" / ");
        },
        S$: function (e, t, n) {
            if (null == e) return;
            let l = s(e),
                r = t.split(" \xb7 ").flatMap((e) => {
                    let t = m.exec(e);
                    return null == t ? [] : [{ property: t[1], name: t[2], value: t[3] }];
                }),
                i = r.find((e) => e.property === n);
            if (null != i) return i.name;
            let a = r.filter((e) => null == e.property && s(e.value) === l);
            return 1 === a.length ? a[0].name : l;
        },
        SG: s,
    },
);
