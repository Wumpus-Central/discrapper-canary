var l = i(855986),
    s = i(812020),
    a = i(46653),
    r = i(994500),
    n = i(474090),
    c = i(851746),
    o = i(103411);
i.d(
    t,
    {},
    {
        d: function (e) {
            let t = (0, o.m)(),
                i = (0, l.bG)([c.A], () => c.A.getReferralsRemaining()),
                u = (0, l.bG)([c.A], () => null != e && c.A.getSentUserIds().includes(e.id), [e]),
                d = (0, l.bG)([a.default], () => a.default.getId()),
                A = (0, l.bG)([r.A], () => null != e && r.A.isBlockedOrIgnored(e.id), [e]),
                _ = (0, l.bG)(
                    [s.A],
                    () => {
                        if (null == e) return !1;
                        let t = s.A.getUserAffinity(e.id);
                        return null != t && null != t.communicationRank && t.communicationRank <= 20;
                    },
                    [e],
                );
            return null != e && e.id !== d && !0 !== e.bot && !(0, n.ki)(e) && !A && !u && t && null != i && i > 0 && _;
        },
    },
);
