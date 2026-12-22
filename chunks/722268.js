var e = l(582128);
let i = new Map(),
    u = new Set();
function a() {
    u.forEach((t) => t());
}
function r(t) {
    return (u.add(t), () => u.delete(t));
}
function s(t) {
    return e.useSyncExternalStore(r, () => (null != t ? (i.get(t) ?? null) : null));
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
            let l = i.get(t);
            null != l && l.shownEvalId !== n && (i.set(t, { ...l, shownEvalId: n }), a());
        },
        yE: function (t, n) {
            return (
                e.useEffect(() => {
                    if (null != t && n)
                        return (
                            i.set(t, { openedAt: Date.now(), shownEvalId: null }),
                            a(),
                            () => {
                                (i.delete(t), a());
                            }
                        );
                }, [t, n]),
                s(t)
            );
        },
    },
);
