var r = n(582128),
    o = n(855986),
    a = n(80682),
    i = n(617617),
    l = n(287809),
    s = n(570597),
    _ = n(427262),
    c = n(245179),
    d = n(503275),
    u = n(260498),
    p = n(189714),
    m = n(315780),
    g = n(215380),
    h = n(146587);
let x = [u.Ay, c.A, l.default, i.A];
function f(e) {
    return e.length > 0
        ? (0, s.X)(
              e.map((e) => (0, _.mG)(e)),
              e.length,
          )
        : null;
}
function C(e, t, n) {
    let s = (0, o.yK)(x, () => {
            if (!n || null == e || 0 === t.length) return [];
            let r = l.default.getCurrentUser()?.id,
                o = new Set();
            for (let e of t) {
                if ((0, p.j)(i.A.settings, e)) continue;
                let t = u.Ay.getProject(e);
                for (let n of (null != t && o.add(t.owner_user_id), c.A.getMessages(e)))
                    "user" === n.role && null != n.user_id && o.add(n.user_id);
            }
            return (null != r && o.delete(r), [...o].slice(0, 25));
        }, [n, e, t]),
        _ = r.useMemo(() => (null != e && s.length > 0 ? { [e]: s } : {}), [e, s]);
    (0, a.Eq)(_, "ConjureOtherActiveUsers");
}
function v(e) {
    let t = (0, o.bG)([l.default], () => l.default.getCurrentUser()?.id);
    return (
        r.useEffect(() => {
            for (let n of e) n !== t && (0, d.Y_)(n);
        }, [e, t]),
        (0, o.yK)(
            [l.default],
            () =>
                e
                    .filter((e) => e !== t)
                    .map((e) => l.default.getUser(e))
                    .filter((e) => null != e),
            [e, t],
        )
    );
}
n.d(
    t,
    {},
    {
        Ay: function (e, t, n) {
            return (
                C(
                    t,
                    r.useMemo(() => [e], [e]),
                    n?.subscribePresence === !0,
                ),
                v((0, o.bG)([m.A], () => m.A.getActiveUserIds(e, t), [e, t]))
            );
        },
        aj: f,
        n$: function (e, t, n) {
            return (
                C(t, e, n?.subscribePresence === !0),
                v(
                    (0, o.yK)(
                        [m.A, i.A],
                        () => {
                            if (0 === e.length) return [];
                            let n = new Set();
                            for (let r of e)
                                if (!(0, p.j)(i.A.settings, r)) for (let e of m.A.getActiveUserIds(r, t)) n.add(e);
                            return [...n];
                        },
                        [e, t],
                    ),
                )
            );
        },
        xU: function (e) {
            let t = f(e);
            return null != t ? `${h.intl.string(g.default.pQZqMA)}: ${t}` : null;
        },
    },
);
