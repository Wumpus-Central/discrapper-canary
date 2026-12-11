var s = l(477900);
l(582128);
var a = l(442433),
    t = l(800202),
    i = l(174865),
    r = l(119199),
    o = l(95264);
function c(n, e) {
    let { onExport: l } = (0, t.A)(n);
    return { ...(0, i.A)(n, e), onRemix: () => (0, o.A)(n, e), onExport: l };
}
function u(n) {
    let { project: e, guildId: l } = n,
        t = c(e, l);
    return (0, s.jsx)(r.z, { ...t, onCloseMenu: a.Z_ });
}
l.d(
    e,
    {},
    {
        S: function (n) {
            let { project: e, guildId: l } = n,
                a = c(e, l);
            return (0, s.jsx)(r.A, { ...a });
        },
        V: function (n, e, l) {
            let t = n.currentTarget;
            (0, a.jA)(n, () => (0, s.jsx)(u, { project: e, guildId: l }), {
                onClose: () => {
                    let { activeElement: n, body: e } = t.ownerDocument;
                    t.isConnected && (null == n || n === e) && t.focus();
                },
            });
        },
    },
);
