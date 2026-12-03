var t = l(582128),
    i = l(158390),
    n = l(855986),
    a = l(927813),
    o = l(682618),
    r = l(864197),
    m = l(982240),
    d = l(988341);
function u(e) {
    let { currentUserId: s, fetchCatalog: l = !0 } = e,
        u = (0, n.bG)([m.Ay], () => null != s && m.Ay.hasCatalogFor(s), [s]),
        c = (0, n.bG)([m.Ay], () => null != s && m.Ay.hasCatalogFetchErrorFor(s), [s]),
        [p] = t.useState(() => new i.A(5 * a.A.Millis.SECOND, 5 * a.A.Millis.MINUTE)),
        f = t.useRef(null);
    t.useEffect(() => {
        if (null != s && l) {
            if (u) return void p.succeed();
            if (c) {
                if (p.fails >= 3) return;
                return (p.fail(() => (0, o.RS)(s, { isRetry: !0 })), () => p.cancel());
            }
            f.current !== s && ((f.current = s), (0, o.RS)(s));
        }
    }, [s, l, u, c, p]);
    let S = (0, n.bG)(
            [m.Ay],
            () => (null != s ? m.Ay.getBadges(s).filter((e) => d.sC.has(e.badge_id) && e.owned).length : 0),
            [s],
        ),
        g = (0, n.yK)([m.Ay], () => (null != s ? (0, r.z)(m.Ay.getBadges(s)) : []), [s]),
        h = t.useMemo(
            () =>
                null != s && u
                    ? S > 0
                        ? { variant: "progress", newBadgeCount: S, badgeIconUrls: g }
                        : { variant: "no-progress" }
                    : null,
            [s, u, S, g],
        ),
        A = l && p.fails < 3;
    return { variantProps: h, isPending: null != s && !u && (!c || A) };
}
l.d(
    s,
    {},
    {
        V: u,
        b: function (e) {
            return u(e).variantProps;
        },
    },
);
