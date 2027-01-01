var l = s(477900),
    i = s(582128),
    a = s(442433),
    r = s(949757),
    t = s(536947),
    c = s(381991),
    o = s(174865),
    d = s(119199),
    u = s(95264);
function x(n, e) {
    let s = (0, t.zU)(n),
        l = n.id,
        a = n.name,
        d = i.useCallback(() => {
            (0, r.wF)((n) => {
                (0, t.qC)({ projectId: l, projectName: a, file: n, onBeforeImport: () => (0, c.A)(l) });
            });
        }, [l, a]);
    return { ...(0, o.A)(n, e), onRemix: () => (0, u.A)(n, e), onExport: s, onImport: d };
}
function j(n) {
    let { project: e, guildId: s } = n,
        i = x(e, s);
    return (0, l.jsx)(d.z, { ...i, onCloseMenu: a.Z_ });
}
s.d(
    e,
    {},
    {
        S: function (n) {
            let { project: e, guildId: s } = n,
                i = x(e, s);
            return (0, l.jsx)(d.A, { ...i });
        },
        V: function (n, e, s) {
            let i = n.currentTarget;
            (0, a.jA)(n, () => (0, l.jsx)(j, { project: e, guildId: s }), {
                onClose: () => {
                    let { activeElement: n, body: e } = i.ownerDocument;
                    i.isConnected && (null == n || n === e) && i.focus();
                },
            });
        },
    },
);
