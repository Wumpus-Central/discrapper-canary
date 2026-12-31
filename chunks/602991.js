var l = s(477900);
s(582128);
var i = s(442433),
    a = s(800202),
    r = s(174865),
    t = s(119199),
    c = s(95264);
function d(n, e) {
    let { onExport: s } = (0, a.A)(n);
    return { ...(0, r.A)(n, e), onRemix: () => (0, c.A)(n, e), onExport: s };
}
function o(n) {
    let { project: e, guildId: s } = n,
        a = d(e, s);
    return (0, l.jsx)(t.z, { ...a, onCloseMenu: i.Z_ });
}
s.d(
    e,
    {},
    {
        S: function (n) {
            let { project: e, guildId: s } = n,
                i = d(e, s);
            return (0, l.jsx)(t.A, { ...i });
        },
        V: function (n, e, s) {
            let a = n.currentTarget;
            (0, i.jA)(n, () => (0, l.jsx)(o, { project: e, guildId: s }), {
                onClose: () => {
                    let { activeElement: n, body: e } = a.ownerDocument;
                    a.isConnected && (null == n || n === e) && a.focus();
                },
            });
        },
    },
);
