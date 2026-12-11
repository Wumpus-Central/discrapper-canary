var s = l(477900);
l(582128);
var a = l(442433),
    i = l(800202),
    t = l(174865),
    r = l(119199),
    u = l(95264);
function d(n, e) {
    let { onExport: l } = (0, i.A)(n);
    return { ...(0, t.A)(n, e), onRemix: () => (0, u.A)(n, e), onExport: l };
}
function o(n) {
    let { project: e, guildId: l } = n,
        i = d(e, l);
    return (0, s.jsx)(r.z, { ...i, onCloseMenu: a.Z_ });
}
l.d(
    e,
    {},
    {
        S: function (n) {
            let { project: e, guildId: l } = n,
                a = d(e, l);
            return (0, s.jsx)(r.A, { ...a });
        },
        V: function (n, e, l) {
            let i = n.currentTarget;
            (0, a.jA)(n, () => (0, s.jsx)(o, { project: e, guildId: l }), {
                onClose: () => {
                    let { activeElement: n, body: e } = i.ownerDocument;
                    i.isConnected && (null == n || n === e) && i.focus();
                },
            });
        },
    },
);
