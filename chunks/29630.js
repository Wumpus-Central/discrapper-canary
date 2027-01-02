l(321073);
var n = l(582128),
    i = l(350835),
    r = l(855986),
    a = l(55730),
    s = l(46653),
    u = l(290863),
    o = l(894768),
    d = l(287809),
    c = l(503275),
    f = l(372423),
    m = l(652215),
    p = l(146587);
function A(e) {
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
            let l = (0, r.bG)([s.default], () => s.default.getId()),
                i = (0, r.bG)([d.default], () => d.default.getCurrentUser()),
                a = (0, r.bG)([f.A], () => f.A.getLocalActivity(t), [t]),
                u = (0, r.bG)([f.A], () => f.A.getLocalUpdatedAt(t), [t]),
                o = (0, r.bG)([f.A], () => f.A.getRemoteEntries(e), [e]),
                m = n.useMemo(() => o.filter((e) => e.userId !== l), [l, o]);
            n.useEffect(() => {
                for (let e of m) (0, c.Y_)(e.userId);
            }, [m]);
            let p = (0, r.yK)([d.default], () => m.map((e) => d.default.getUser(e.userId)), [m]),
                A = n.useMemo(() => {
                    let e = [];
                    for (let t = 0; t < m.length; t++) {
                        let l = p[t];
                        null != l && e.push({ userId: m[t].userId, user: l, activity: m[t].activity });
                    }
                    return e;
                }, [m, p]);
            return {
                currentUser: i,
                localActivity: a,
                localUpdatedAt: u,
                collaborators: A,
                hasAny: null != a || A.length > 0,
            };
        },
        XC: function (e) {
            let t = e.party?.size;
            return null == t || t.length < 2
                ? null
                : 0 === t[1]
                  ? p.intl.formatToPlainString(p.t.IM4J4e, { count: t[0] })
                  : p.intl.formatToPlainString(p.t["u//9By"], { count: t[0], max: t[1] });
        },
        XW: function (e, t, l) {
            return (0, r.cf)(
                [o.A, u.A],
                () => {
                    if (null == e) return { status: null, streaming: !1, isMobileOnline: !1, isVROnline: !1 };
                    if (t) {
                        let e = o.A.getStatus(),
                            t = o.A.getActivities().some((e) => {
                                let { type: t } = e;
                                return t === i.$.STREAMING;
                            });
                        return {
                            status: e === m.clD.UNKNOWN ? null : e,
                            streaming: t,
                            isMobileOnline: !1,
                            isVROnline: !1,
                        };
                    }
                    let n = u.A.getStatus(e, l),
                        r = u.A.getActivities(e, l).some((e) => {
                            let { type: t } = e;
                            return t === i.$.STREAMING;
                        });
                    return {
                        status: n === m.clD.UNKNOWN ? null : n,
                        streaming: r,
                        isMobileOnline: u.A.isMobileOnline(e),
                        isVROnline: u.A.isVROnline(e),
                    };
                },
                [l, t, e],
            );
        },
        aw: function (e) {
            return null != A(e) || (0, a.A)(e, m.jUm.JOIN);
        },
        iA: A,
        oF: function (e) {
            return null != e.details && "" !== e.details
                ? e.details
                : null != e.state && "" !== e.state
                  ? e.state
                  : e.name;
        },
    },
);
