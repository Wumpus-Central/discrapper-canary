var n = l(582128),
    r = l(855986),
    i = l(80682),
    a = l(617617),
    s = l(287809),
    u = l(570597),
    d = l(427262),
    o = l(245179),
    c = l(503275),
    f = l(260498),
    p = l(189714),
    m = l(315780),
    A = l(215380),
    g = l(146587);
let h = [f.Ay, o.A, s.default, a.A];
function x(e) {
    return e.length > 0
        ? (0, u.X)(
              e.map((e) => (0, d.mG)(e)),
              e.length,
          )
        : null;
}
function v(e, t, l) {
    let u = (0, r.yK)(h, () => {
            if (!l || null == e || 0 === t.length) return [];
            let n = s.default.getCurrentUser()?.id,
                r = new Set();
            for (let e of t) {
                if ((0, p.j)(a.A.settings, e)) continue;
                let t = f.Ay.getProject(e);
                for (let l of (null != t && r.add(t.owner_user_id), o.A.getMessages(e)))
                    "user" === l.role && null != l.user_id && r.add(l.user_id);
            }
            return (null != n && r.delete(n), [...r].slice(0, 25));
        }, [l, e, t]),
        d = n.useMemo(() => (null != e && u.length > 0 ? { [e]: u } : {}), [e, u]);
    (0, i.Eq)(d, "ConjureOtherActiveUsers");
}
function j(e) {
    let t = (0, r.bG)([s.default], () => s.default.getCurrentUser()?.id);
    return (
        n.useEffect(() => {
            for (let l of e) l !== t && (0, c.Y_)(l);
        }, [e, t]),
        (0, r.yK)(
            [s.default],
            () =>
                e
                    .filter((e) => e !== t)
                    .map((e) => s.default.getUser(e))
                    .filter((e) => null != e),
            [e, t],
        )
    );
}
l.d(
    t,
    {},
    {
        Ay: function (e, t, l) {
            return (
                v(
                    t,
                    n.useMemo(() => [e], [e]),
                    l?.subscribePresence === !0,
                ),
                j((0, r.bG)([m.A], () => m.A.getActiveUserIds(e, t), [e, t]))
            );
        },
        aj: x,
        n$: function (e, t, l) {
            return (
                v(t, e, l?.subscribePresence === !0),
                j(
                    (0, r.yK)(
                        [m.A, a.A],
                        () => {
                            if (0 === e.length) return [];
                            let l = new Set();
                            for (let n of e)
                                if (!(0, p.j)(a.A.settings, n)) for (let e of m.A.getActiveUserIds(n, t)) l.add(e);
                            return [...l];
                        },
                        [e, t],
                    ),
                )
            );
        },
        xU: function (e) {
            let t = x(e);
            return null != t ? `${g.intl.string(A.default.pQZqMA)}: ${t}` : null;
        },
    },
);
