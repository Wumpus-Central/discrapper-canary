var i = n(927813),
    r = n(815556),
    l = n(28032);
let s = 7 * i.A.Millis.DAY,
    a = i.A.Millis.DAY,
    o = 7 * i.A.Millis.DAY;
function c(e, t, n) {
    return `${e}:${t}:${n}`;
}
function u(e, t, n) {
    let { labId: i, promptVersion: a, surface: o } = t;
    return (
        !(!(0, l.A)() && (0, r.Sl)(o)) ||
        (null == e.promptedAt[c(i, a, o)] && (null == e.lastActivePromptAt || n - e.lastActivePromptAt >= s))
    );
}
n.d(
    t,
    {},
    {
        Cl: u,
        GV: a,
        Xm: function (e, t, n) {
            return !!(0, l.A)() || (null != e && n - e > t);
        },
        _5: function (e, t, n) {
            function i(e) {
                let t = r.Pb.indexOf(e.surface);
                return -1 === t ? -1 : t;
            }
            return [...t.filter((t) => u(e, t, n))].sort((e, t) => i(e) - i(t))[0] ?? null;
        },
        fJ: o,
        w5: c,
    },
);
