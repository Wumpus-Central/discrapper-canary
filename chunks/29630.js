n(321073);
var r = n(582128),
    o = n(855986),
    a = n(55730),
    i = n(46653),
    l = n(287809),
    s = n(503275),
    _ = n(372423),
    c = n(652215),
    d = n(146587);
function u(e) {
    let t = e.secrets?.join;
    return "string" == typeof t && t.length > 0 ? t : null;
}
n.d(
    t,
    {},
    {
        Gn: function (e) {
            let t = e.metadata?.button_urls;
            return Array.isArray(t) ? t.map((e) => ("string" == typeof e ? e : void 0)) : [];
        },
        OP: function (e, t) {
            let n = (0, o.bG)([i.default], () => i.default.getId()),
                a = (0, o.bG)([l.default], () => l.default.getCurrentUser()),
                c = (0, o.bG)([_.A], () => _.A.getLocalActivity(t), [t]),
                d = (0, o.bG)([_.A], () => _.A.getLocalUpdatedAt(t), [t]),
                u = (0, o.bG)([_.A], () => _.A.getRemoteEntries(e), [e]),
                p = r.useMemo(() => u.filter((e) => e.userId !== n), [n, u]);
            r.useEffect(() => {
                for (let e of p) (0, s.Y_)(e.userId);
            }, [p]);
            let m = (0, o.yK)([l.default], () => p.map((e) => l.default.getUser(e.userId)), [p]),
                g = r.useMemo(() => {
                    let e = [];
                    for (let t = 0; t < p.length; t++) {
                        let n = m[t];
                        null != n && e.push({ userId: p[t].userId, user: n, activity: p[t].activity });
                    }
                    return e;
                }, [p, m]);
            return {
                currentUser: a,
                localActivity: c,
                localUpdatedAt: d,
                collaborators: g,
                hasAny: null != c || g.length > 0,
            };
        },
        XC: function (e) {
            let t = e.party?.size;
            return null == t || t.length < 2
                ? null
                : 0 === t[1]
                  ? d.intl.formatToPlainString(d.t.IM4J4e, { count: t[0] })
                  : d.intl.formatToPlainString(d.t["u//9By"], { count: t[0], max: t[1] });
        },
        aw: function (e) {
            return null != u(e) || (0, a.A)(e, c.jUm.JOIN);
        },
        iA: u,
        oF: function (e) {
            return null != e.details && "" !== e.details
                ? e.details
                : null != e.state && "" !== e.state
                  ? e.state
                  : e.name;
        },
    },
);
