var s = l(477900);
l(582128);
var r = l(442433),
    t = l(800202),
    i = l(174865),
    a = l(119199),
    c = l(95264);
function o(n, e) {
    let { onExport: l } = (0, t.A)(n);
    return { ...(0, i.A)(n, e), onRemix: () => (0, c.A)(n, e), onExport: l };
}
function u(n) {
    let { project: e, guildId: l } = n,
        t = o(e, l);
    return (0, s.jsx)(a.z, { ...t, onCloseMenu: r.Z_ });
}
l.d(
    e,
    {},
    {
        S: function (n) {
            let { project: e, guildId: l } = n,
                r = o(e, l);
            return (0, s.jsx)(a.A, { ...r });
        },
        V: function (n, e, l) {
            let t = n.currentTarget;
            (0, r.jA)(n, () => (0, s.jsx)(u, { project: e, guildId: l }), {
                onClose: () => {
                    let { activeElement: n, body: e } = t.ownerDocument;
                    t.isConnected && (null == n || n === e) && t.focus();
                },
            });
        },
    },
);
