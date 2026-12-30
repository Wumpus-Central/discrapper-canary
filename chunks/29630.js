l(321073);
var n = l(582128),
    r = l(855986),
    i = l(55730),
    a = l(46653),
    s = l(287809),
    u = l(503275),
    d = l(372423),
    o = l(652215),
    c = l(146587);
function f(e) {
    let t = e.secrets?.join;
    return "string" == typeof t && t.length > 0 ? t : null;
}
l.d(
    t,
    {},
    {
        Gn: function (e) {
            let t = e.metadata?.button_urls;
            return Array.isArray(t) ? t.map((e) => ("string" == typeof e ? e : void 0)) : [];
        },
        OP: function (e, t) {
            let l = (0, r.bG)([a.default], () => a.default.getId()),
                i = (0, r.bG)([s.default], () => s.default.getCurrentUser()),
                o = (0, r.bG)([d.A], () => d.A.getLocalActivity(t), [t]),
                c = (0, r.bG)([d.A], () => d.A.getLocalUpdatedAt(t), [t]),
                f = (0, r.bG)([d.A], () => d.A.getRemoteEntries(e), [e]),
                p = n.useMemo(() => f.filter((e) => e.userId !== l), [l, f]);
            n.useEffect(() => {
                for (let e of p) (0, u.Y_)(e.userId);
            }, [p]);
            let m = (0, r.yK)([s.default], () => p.map((e) => s.default.getUser(e.userId)), [p]),
                A = n.useMemo(() => {
                    let e = [];
                    for (let t = 0; t < p.length; t++) {
                        let l = m[t];
                        null != l && e.push({ userId: p[t].userId, user: l, activity: p[t].activity });
                    }
                    return e;
                }, [p, m]);
            return {
                currentUser: i,
                localActivity: o,
                localUpdatedAt: c,
                collaborators: A,
                hasAny: null != o || A.length > 0,
            };
        },
        XC: function (e) {
            let t = e.party?.size;
            return null == t || t.length < 2
                ? null
                : 0 === t[1]
                  ? c.intl.formatToPlainString(c.t.IM4J4e, { count: t[0] })
                  : c.intl.formatToPlainString(c.t["u//9By"], { count: t[0], max: t[1] });
        },
        aw: function (e) {
            return null != f(e) || (0, i.A)(e, o.jUm.JOIN);
        },
        iA: f,
        oF: function (e) {
            return null != e.details && "" !== e.details
                ? e.details
                : null != e.state && "" !== e.state
                  ? e.state
                  : e.name;
        },
    },
);
