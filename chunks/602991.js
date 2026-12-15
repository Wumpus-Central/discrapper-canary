var s = l(477900);
l(582128);
var t = l(442433),
    r = l(800202),
    i = l(174865),
    a = l(119199),
    u = l(95264);
function o(e, n) {
    let { onExport: l } = (0, r.A)(e);
    return { ...(0, i.A)(e, n), onRemix: () => (0, u.A)(e, n), onExport: l };
}
function c(e) {
    let { project: n, guildId: l } = e,
        r = o(n, l);
    return (0, s.jsx)(a.z, { ...r, onCloseMenu: t.Z_ });
}
l.d(
    n,
    {},
    {
        S: function (e) {
            let { project: n, guildId: l } = e,
                t = o(n, l);
            return (0, s.jsx)(a.A, { ...t });
        },
        V: function (e, n, l) {
            let r = e.currentTarget;
            (0, t.jA)(e, () => (0, s.jsx)(c, { project: n, guildId: l }), {
                onClose: () => {
                    let { activeElement: e, body: n } = r.ownerDocument;
                    r.isConnected && (null == e || e === n) && r.focus();
                },
            });
        },
    },
);
