var i = n(927813),
    r = n(815556);
let l = 7 * i.A.Millis.DAY,
    s = i.A.Millis.DAY,
    a = 7 * i.A.Millis.DAY;
function o(e, t, n) {
    return `${e}:${t}:${n}`;
}
function c(e, t, n) {
    let { labId: i, promptVersion: s, surface: a } = t;
    return (
        !(0, r.Sl)(a) ||
        (null == e.promptedAt[o(i, s, a)] && (null == e.lastActivePromptAt || n - e.lastActivePromptAt >= l))
    );
}
n.d(
    t,
    {},
    {
        Cl: c,
        GV: s,
        Xm: function (e, t, n) {
            return null != e && n - e > t;
        },
        _5: function (e, t, n) {
            function i(e) {
                let t = r.Pb.indexOf(e.surface);
                return -1 === t ? -1 : t;
            }
            return [...t.filter((t) => c(e, t, n))].sort((e, t) => i(e) - i(t))[0] ?? null;
        },
        fJ: a,
        w5: o,
    },
);
