var n = r(582128),
    l = r(855986),
    i = r(80682),
    u = r(617617),
    s = r(287809),
    f = r(570597),
    o = r(427262),
    d = r(179509),
    a = r(503275),
    c = r(260498),
    g = r(189714),
    h = r(315780),
    A = r(215380),
    p = r(146587);
let m = [c.Ay, d.A, s.default, u.A];
function P(t) {
    return t.length > 0
        ? (0, f.X)(
              t.map((t) => (0, o.mG)(t)),
              t.length,
          )
        : null;
}
r.d(
    e,
    {},
    {
        Ay: function (t, e, r) {
            var f, o;
            let A,
                p,
                P,
                U = n.useMemo(() => [t], [t]);
            return (
                (f = r?.subscribePresence === !0),
                (A = (0, l.yK)(m, () => {
                    if (!f || null == e || 0 === U.length) return [];
                    let t = s.default.getCurrentUser()?.id,
                        r = new Set();
                    for (let t of U) {
                        if ((0, g.j)(u.A.settings, t)) continue;
                        let e = c.Ay.getProject(t);
                        for (let n of (null != e && r.add(e.owner_user_id), d.A.getMessages(t)))
                            "user" === n.role && null != n.user_id && r.add(n.user_id);
                    }
                    return (null != t && r.delete(t), [...r].slice(0, 25));
                }, [f, e, U])),
                (p = n.useMemo(() => (null != e && A.length > 0 ? { [e]: A } : {}), [e, A])),
                (0, i.Eq)(p, "ConjureOtherActiveUsers"),
                (o = (0, l.bG)([h.A], () => h.A.getActiveUserIds(t, e), [t, e])),
                (P = (0, l.bG)([s.default], () => s.default.getCurrentUser()?.id)),
                n.useEffect(() => {
                    for (let t of o) t !== P && (0, a.Y_)(t);
                }, [o, P]),
                (0, l.yK)(
                    [s.default],
                    () =>
                        o
                            .filter((t) => t !== P)
                            .map((t) => s.default.getUser(t))
                            .filter((t) => null != t),
                    [o, P],
                )
            );
        },
        aj: P,
        xU: function (t) {
            let e = P(t);
            return null != e ? `${p.intl.string(A.default.pQZqMA)}: ${e}` : null;
        },
    },
);
