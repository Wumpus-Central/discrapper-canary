var l = n(582128),
    s = n(855986),
    r = n(157695),
    a = n(122760),
    i = n(971276);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, s.bG)([r.A], () => r.A.getNoFillForPlacement(e), [e]),
                n = (0, s.bG)([a.A], () => null != a.A.questEnrollmentBlockedUntil),
                [o, u] = l.useState(null);
            return (
                l.useEffect(() => {
                    if (null == t) return;
                    let e = setTimeout(() => u(t.decisionId), Math.max(t.fetchedAt + t.ttlMillis - Date.now(), 0));
                    return () => clearTimeout(e);
                }, [t]),
                null != t && t.decisionId !== o && (0, i.s)() && !n ? t : null
            );
        },
    },
);
