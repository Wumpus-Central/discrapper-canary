let r;
n(321073);
var l = n(306327),
    i = n(646514);
let a = new Map();
function o(e, t, n, r) {
    return r < 1
        ? `rgba(${e}, ${t}, ${n}, ${Number(r.toFixed(2))})`
        : `#${[e, t, n].map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function s(e) {
    let t = a.get(e);
    if (null != t) return t;
    let n = e;
    try {
        let t = new l.A(e).to("srgb").toGamut(),
            [r, i, a] = t.coords.map((e) => Math.round(255 * e));
        n = o(r, i, a, t.alpha);
    } catch {
        if ("u" > typeof CSS && !/(?:var\(|currentcolor|light-dark\()/i.test(e) && CSS.supports("color", e)) {
            let t = document.createElement("canvas");
            t.width = t.height = 1;
            let r = t.getContext("2d", { willReadFrequently: !0 });
            if (null != r) {
                if ((r.clearRect(0, 0, 1, 1), (r.fillStyle = "#010203"), (r.fillStyle = e), "#010203" === r.fillStyle))
                    return e;
                r.fillRect(0, 0, 1, 1);
                let [t, l, i, a] = r.getImageData(0, 0, 1, 1).data;
                n = o(t, l, i, a / 255);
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
            let l = s(t);
            if (/^rgba\(.*, 0\)$/.test(l)) return;
            let a = (function (e) {
                    let t = p.map((t) => e.getPropertyValue(t).trim()).join("|"),
                        n = f.get(t);
                    if (null != n) return n;
                    n = new Map();
                    let { semantic: l, palette: a } = (r ??= {
                            semantic: Object.keys(i.A.colors).map(u),
                            palette: Object.keys(i.A.unsafe_rawColors).map(u),
                        }),
                        o = document.createElement("div");
                    (o.setAttribute("data-cap-capture-ui", ""),
                        o.setAttribute("aria-hidden", "true"),
                        (o.style.cssText = `position:fixed;top:0;left:0;width:0;height:0;overflow:hidden;visibility:hidden;contain:strict;color:${g}`));
                    let c = [];
                    for (let [t, n] of [
                        [l, !1],
                        [a, !0],
                    ])
                        for (let r of t) {
                            let t = e.getPropertyValue(r).trim();
                            if ("" === t) continue;
                            o.style.setProperty(r, t);
                            let l = document.createElement("span");
                            ((l.style.color = `var(${r})`),
                                o.append(l),
                                c.push({ name: r, palette: n, value: t, span: l }));
                        }
                    document.body.append(o);
                    try {
                        for (let { name: e, palette: t, value: r, span: l } of c) {
                            let i = getComputedStyle(l).color,
                                a = "" === i || i.includes("var(") ? r : i;
                            if (a !== g)
                                for (let r of new Set([a, s(a)])) {
                                    let l = n.get(r) ?? [];
                                    (l.push({ name: e, palette: t }), n.set(r, l));
                                }
                        }
                    } finally {
                        o.remove();
                    }
                    return (f.size >= 8 && f.clear(), f.set(t, n), n);
                })(e),
                o = a.get(t) ?? a.get(l);
            if (null == o) return;
            let m = [],
                h = 1 / 0;
            for (let { name: e, palette: t } of o) {
                let r = (function (e, t, n) {
                    let r = d[t];
                    if (n) return r.length + 1;
                    let l = r.findIndex((t, n) => t.test(e) && (n < r.length - 1 || !c.test(e)));
                    return -1 === l ? r.length : l;
                })(e, n, t);
                r < h ? ((h = r), (m = [e])) : r !== h || m.includes(e) || m.push(e);
            }
            return 0 === m.length ? void 0 : m.slice(0, 2).join(" / ");
        },
        S$: function (e, t, n) {
            if (null == e) return;
            let r = s(e),
                l = t.split(" \xb7 ").flatMap((e) => {
                    let t = m.exec(e);
                    return null == t ? [] : [{ property: t[1], name: t[2], value: t[3] }];
                }),
                i = l.find((e) => e.property === n);
            if (null != i) return i.name;
            let a = l.filter((e) => null == e.property && s(e.value) === r);
            return 1 === a.length ? a[0].name : r;
        },
        SG: s,
    },
);
