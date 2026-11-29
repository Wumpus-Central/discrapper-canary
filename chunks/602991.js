var s = e(477900);
e(582128);
var a = e(442433),
    t = e(800202),
    i = e(174865),
    r = e(119199),
    u = e(95264);
function d(n, l) {
    let { onExport: e } = (0, t.A)(n);
    return { ...(0, i.A)(n, l), onRemix: () => (0, u.A)(n, l), onExport: e };
}
function o(n) {
    let { project: l, guildId: e } = n,
        t = d(l, e);
    return (0, s.jsx)(r.z, { ...t, onCloseMenu: a.Z_ });
}
e.d(
    l,
    {},
    {
        S: function (n) {
            let { project: l, guildId: e } = n,
                a = d(l, e);
            return (0, s.jsx)(r.A, { ...a });
        },
        V: function (n, l, e) {
            let t = n.currentTarget;
            (0, a.jA)(n, () => (0, s.jsx)(o, { project: l, guildId: e }), {
                onClose: () => {
                    let { activeElement: n, body: l } = t.ownerDocument;
                    t.isConnected && (null == n || n === l) && t.focus();
                },
            });
        },
    },
);
