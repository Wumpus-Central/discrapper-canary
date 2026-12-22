var i = n(310784),
    r = n.n(i);
let a = { NonText: 3, Text: 4.5, HighContrastText: 7 };
function s(e) {
    let [t, n, i, r] = e.rgba();
    return `rgba(${t}, ${n}, ${i}, ${r})`;
}
n.d(
    t,
    {},
    {
        OB: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = t.contrastRatio ?? a.NonText,
                i = t.tolerance ?? 3,
                l = r()(t.base ?? e),
                o = r()(e),
                d = l.luminance(),
                u = o,
                c = n + i,
                _ = r().contrast(l, o),
                E = 100;
            for (; E-- > 0;) {
                let e = _ < n,
                    t = _ > c;
                if (!e && !t) break;
                let i = u.luminance() > d;
                ((u = (t && i) || (e && !i) ? u.darken() : u.brighten()), (_ = r().contrast(l, u)));
            }
            return s(u);
        },
        Pf: function (e, t) {
            return s(r()(e).brighten(t));
        },
        Tr: a,
    },
);
