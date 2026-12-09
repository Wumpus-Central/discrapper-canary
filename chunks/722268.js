var l = n(582128);
let u = new Map(),
    i = new Set();
function a() {
    i.forEach((t) => t());
}
function r(t) {
    return (i.add(t), () => i.delete(t));
}
function s(t) {
    return l.useSyncExternalStore(r, () => (null != t ? (u.get(t) ?? null) : null));
}
n.d(
    e,
    {},
    {
        $p: function (t) {
            return s(t)?.shownEvalId != null;
        },
        Jm: function (t) {
            return s(t)?.openedAt ?? null;
        },
        qr: function (t, e) {
            let n = u.get(t);
            null != n && n.shownEvalId !== e && (u.set(t, { ...n, shownEvalId: e }), a());
        },
        yE: function (t, e) {
            return (
                l.useEffect(() => {
                    if (null != t && e)
                        return (
                            u.set(t, { openedAt: Date.now(), shownEvalId: null }),
                            a(),
                            () => {
                                (u.delete(t), a());
                            }
                        );
                }, [t, e]),
                s(t)
            );
        },
    },
);
