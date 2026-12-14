var e = l(582128);
let u = new Map(),
    i = new Set();
function a() {
    i.forEach((t) => t());
}
function r(t) {
    return (i.add(t), () => i.delete(t));
}
function s(t) {
    return e.useSyncExternalStore(r, () => (null != t ? (u.get(t) ?? null) : null));
}
l.d(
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
            let l = u.get(t);
            null != l && l.shownEvalId !== n && (u.set(t, { ...l, shownEvalId: n }), a());
        },
        yE: function (t, n) {
            return (
                e.useEffect(() => {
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
