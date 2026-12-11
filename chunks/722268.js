var l = e(582128);
let i = new Map(),
    u = new Set();
function a() {
    u.forEach((t) => t());
}
function r(t) {
    return (u.add(t), () => u.delete(t));
}
function s(t) {
    return l.useSyncExternalStore(r, () => (null != t ? (i.get(t) ?? null) : null));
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
            let e = i.get(t);
            null != e && e.shownEvalId !== n && (i.set(t, { ...e, shownEvalId: n }), a());
        },
        yE: function (t, n) {
            return (
                l.useEffect(() => {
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
