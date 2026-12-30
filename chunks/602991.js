var s = l(477900);
l(582128);
var t = l(442433),
    r = l(800202),
    i = l(174865),
    a = l(119199),
    u = l(95264);
function d(e, n) {
    let { onExport: l } = (0, r.A)(e);
    return { ...(0, i.A)(e, n), onRemix: () => (0, u.A)(e, n), onExport: l };
}
function o(e) {
    let { project: n, guildId: l } = e,
        r = d(n, l);
    return (0, s.jsx)(a.z, { ...r, onCloseMenu: t.Z_ });
}
l.d(
    n,
    {},
    {
        S: function (e) {
            let { project: n, guildId: l } = e,
                t = d(n, l);
            return (0, s.jsx)(a.A, { ...t });
        },
        V: function (e, n, l) {
            let r = e.currentTarget;
            (0, t.jA)(e, () => (0, s.jsx)(o, { project: n, guildId: l }), {
                onClose: () => {
                    let { activeElement: e, body: n } = r.ownerDocument;
                    r.isConnected && (null == e || e === n) && r.focus();
                },
            });
        },
    },
);
