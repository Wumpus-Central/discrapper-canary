n.d(t, { Wo: () => o, Xb: () => h, rG: () => E, Lh: () => g, $F: () => U, p3: () => _, bu: () => M });
var c,
    a = n(582128),
    d = n(855986),
    s = n(439174),
    r = n(851767),
    f = n(287809),
    b = n(166403),
    u = n(474090),
    i = n(678022);
function p(e) {
    return (0, d.bG)([r.A, f.default], () => {
        let t,
            n = null != e ? r.A.getUserProfile(e) : null,
            c = n?.premiumSince;
        if (null == n || null == c) return null;
        if (
            (n?.badges?.forEach((e) => {
                let n = (0, s.cZ)(e.id);
                null != n && (t = n);
            }),
            null != t)
        )
            return t;
        let a = f.default.getCurrentUser();
        return e === a?.id && (0, i.Sn)(a) ? (0, s.UO)(c) : null;
    });
}
var l = n(682901),
    o = (((c = {}).UPCOMING = "upcoming"), (c.WITHHELD = "withheld"), (c.EARNED = "earned"), c);
function m(e) {
    if (null == e) return e;
    let t = e instanceof Date ? e : new Date(e);
    return Number.isNaN(t.getTime()) ? null : t;
}
function g() {
    let e = (0, d.bG)([f.default], () => f.default.getCurrentUser());
    return p(e?.id) ?? null;
}
function E(e) {
    let t = (0, d.bG)([r.A], () => {
        if (null == e) return null;
        let t = r.A.getUserProfile(e);
        return t?.premiumSince;
    });
    return (0, a.useMemo)(() => m(t), [t]);
}
function h() {
    let e = (0, d.bG)([f.default], () => f.default.getCurrentUser()),
        t = (0, u.YE)(e, l.PremiumTypes.TIER_2),
        n = (0, d.bG)(
            [b.A],
            () => {
                let e = b.A.getPremiumSubscription();
                return null != e && t ? e.premiumSince : null;
            },
            [t],
        ),
        c = E(e?.id),
        s = n ?? c;
    return (0, a.useMemo)(() => m(s), [s]);
}
function M() {
    let e = (0, d.bG)([f.default], () => f.default.getCurrentUser()),
        t = (0, d.bG)([b.A], () => b.A.getPremiumTypeSubscription());
    return (0, i.Sn)(e) ? (0, s.UO)(t?.premiumSince) : null;
}
function U() {
    let e,
        t,
        n = (0, d.bG)([f.default], () => f.default.getCurrentUser()),
        c = _(n?.id),
        a =
            ((e = g()),
            (t = (0, d.bG)([b.A], () => b.A.getPremiumTypeSubscription())),
            null == e || null == t || null == t.premiumSince ? null : (0, s.Xr)(e, t.premiumSince)),
        r = h();
    if (null != c) return { ...c, earnedOnDate: a, status: "earned" };
    if (null == r) return null;
    if (!(0, i.Sn)(n)) {
        let e = (0, s.UO)(r);
        if (null != e) return { ...l.VD[e], earnedOnDate: (0, s.Xr)(e, r), status: "withheld" };
    }
    return { ...Object.values(l.VD)[0], status: "upcoming" };
}
function _(e) {
    let t = p(e);
    return null == t ? null : l.VD[t];
}
