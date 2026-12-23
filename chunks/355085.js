t.d(n, { A: () => m });
var l = t(582128),
    a = t(855986),
    r = t(287809),
    i = t(982240),
    s = t(988341),
    o = t(234e3),
    d = t(248284),
    u = t(682618),
    c = t(555149);
function m() {
    let e = r.default.getCurrentUser()?.id,
        n = (0, a.yK)([i.Ay], () => (null == e ? [] : i.Ay.getBadges(e)), [e]);
    !(function (e) {
        let { fetchOnOpen: n = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            t = (0, a.bG)([i.Ay], () => (null == e ? null : i.Ay.getInvalidatedAt(e)), [e]),
            r = l.useRef(!1);
        l.useEffect(() => {
            if (null != e) {
                if (
                    !i.Ay.hasCatalogFor(e) ||
                    i.Ay.isCatalogStaleFor(e) ||
                    i.Ay.hasCatalogFetchErrorFor(e) ||
                    null != t
                ) {
                    let l = n && !r.current;
                    (0, u.RS)(e, { isAutomatic: !0, ignoreBackoff: l, startedAfter: t });
                }
                r.current = !0;
            }
        }, [e, t, n]);
    })(e);
    let { pendingBadgeDisplayOrder: t, pendingBadgeHiddenBadges: m } = (0, c.A)(),
        g = l.useMemo(
            () => (0, s.Cw)((0, o.S0)(n, { pendingBadgeDisplayOrder: t, pendingBadgeHiddenBadges: m })),
            [n, t, m],
        ),
        f = (0, d.A)((e) => e.hiddenOrder),
        { hiddenBadges: h, nextHiddenOrder: x } = l.useMemo(() => {
            let e = new Map(g.hiddenBadges.map((e) => [e.badge_id, e])),
                n = f.flatMap((n) => {
                    let t = e.get(n);
                    return null != t ? [t] : [];
                }),
                t = new Set(n.map((e) => e.badge_id)),
                l = g.hiddenBadges.filter((e) => !t.has(e.badge_id)),
                a = [...n, ...l];
            return { hiddenBadges: a, nextHiddenOrder: a.map((e) => e.badge_id) };
        }, [g.hiddenBadges, f]);
    return (
        l.useEffect(() => {
            (x.length === f.length && x.every((e, n) => e === f[n])) || d.A.setState({ hiddenOrder: x });
        }, [x, f]),
        { ...g, hiddenBadges: h }
    );
}
