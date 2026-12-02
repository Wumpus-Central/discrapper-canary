var l = e(582128);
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
e.d(
    n,
    {},
    {
        $p: function (t) {
            return s(t)?.shownEvalId != null;
        },
        Jm: function (t) {
            return s(t)?.openedAt ?? null;
        },
        qr: function (t, n) {
            let e = u.get(t);
            null != e && e.shownEvalId !== n && (u.set(t, { ...e, shownEvalId: n }), a());
        },
        yE: function (t, n) {
            return (
                l.useEffect(() => {
                    if (null != t && n)
                        return (
                            u.set(t, { openedAt: Date.now(), shownEvalId: null }),
                            a(),
                            () => {
                                (u.delete(t), a());
                            }
                        );
                }, [t, n]),
                s(t)
            );
        },
    },
);
