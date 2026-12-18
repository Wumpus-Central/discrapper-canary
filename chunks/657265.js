var l = t(582128),
    i = t(183150),
    s = t(706496),
    a = t(370340),
    r = t(652215);
function o() {
    return () => {};
}
t.d(
    n,
    {},
    {
        qk: function (e, n) {
            let { eligible: t, accountId: l } = (0, a.r)(n);
            return (0, i.nD)(e, n.id, t, l);
        },
        sC: function (e, n) {
            let { eligible: t, accountId: i } = (0, a.r)(n),
                c = t && e.type === r.lAJ.DEFAULT && !e.author.bot,
                [u] = l.useState(() => Symbol("messageContext")),
                d = l.useSyncExternalStore(c ? s.vr : o, c ? s.ws : () => void 0),
                g = l.useCallback((e) => (c ? (0, s.Oc)(u, e) : () => {}), [u, c]),
                m = l.useCallback(() => (c ? (d?.get(u) ?? null) : null), [c, d, u]),
                A = l.useSyncExternalStore(g, m);
            return (
                l.useLayoutEffect(() => {
                    if (c && null != d) return (d.open(u, e), () => d.close(u));
                }, [u, d, e, c, i]),
                A
            );
        },
    },
);
