var s = l(477900);
l(582128);
var a = l(442433),
    t = l(800202),
    i = l(174865),
    r = l(119199),
    u = l(95264);
function o(n, e) {
    let { onExport: l } = (0, t.A)(n);
    return { ...(0, i.A)(n, e), onRemix: () => (0, u.A)(n, e), onExport: l };
}
function d(n) {
    let { project: e, guildId: l } = n,
        t = o(e, l);
    return (0, s.jsx)(r.z, { ...t, onCloseMenu: a.Z_ });
}
l.d(
    e,
    {},
    {
        S: function (n) {
            let { project: e, guildId: l } = n,
                a = o(e, l);
            return (0, s.jsx)(r.A, { ...a });
        },
        V: function (n, e, l) {
            (0, a.jA)(n, () => (0, s.jsx)(d, { project: e, guildId: l }));
        },
    },
);
