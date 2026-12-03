var l = t(582128),
    a = t(855986),
    r = t(287809),
    i = t(982240),
    s = t(988341),
    o = t(234e3),
    d = t(248284),
    u = t(555149);
t.d(
    n,
    {},
    {
        A: function () {
            let e = r.default.getCurrentUser()?.id,
                n = (0, a.yK)([i.Ay], () => (null == e ? [] : i.Ay.getBadges(e)), [e]),
                { pendingBadgeDisplayOrder: t, pendingBadgeHiddenBadges: c } = (0, u.A)(),
                m = l.useMemo(
                    () => (0, s.Cw)((0, o.S0)(n, { pendingBadgeDisplayOrder: t, pendingBadgeHiddenBadges: c })),
                    [n, t, c],
                ),
                g = (0, d.A)((e) => e.hiddenOrder),
                { hiddenBadges: f, nextHiddenOrder: x } = l.useMemo(() => {
                    let e = new Map(m.hiddenBadges.map((e) => [e.badge_id, e])),
                        n = g.flatMap((n) => {
                            let t = e.get(n);
                            return null != t ? [t] : [];
                        }),
                        t = new Set(n.map((e) => e.badge_id)),
                        l = m.hiddenBadges.filter((e) => !t.has(e.badge_id)),
                        a = [...n, ...l];
                    return { hiddenBadges: a, nextHiddenOrder: a.map((e) => e.badge_id) };
                }, [m.hiddenBadges, g]);
            return (
                l.useEffect(() => {
                    (x.length === g.length && x.every((e, n) => e === g[n])) || d.A.setState({ hiddenOrder: x });
                }, [x, g]),
                { ...m, hiddenBadges: f }
            );
        },
    },
);
