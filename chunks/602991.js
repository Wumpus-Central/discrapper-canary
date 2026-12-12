var s = l(477900);
l(582128);
var t = l(442433),
    r = l(800202),
    a = l(174865),
    i = l(119199),
    u = l(95264);
function c(e, n) {
    let { onExport: l } = (0, r.A)(e);
    return { ...(0, a.A)(e, n), onRemix: () => (0, u.A)(e, n), onExport: l };
}
function o(e) {
    let { project: n, guildId: l } = e,
        r = c(n, l);
    return (0, s.jsx)(i.z, { ...r, onCloseMenu: t.Z_ });
}
l.d(
    n,
    {},
    {
        S: function (e) {
            let { project: n, guildId: l } = e,
                t = c(n, l);
            return (0, s.jsx)(i.A, { ...t });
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
