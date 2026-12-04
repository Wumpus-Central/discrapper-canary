var i = l(855986),
    s = l(812020),
    a = l(46653),
    n = l(994500),
    r = l(474090),
    c = l(851746),
    u = l(103411);
l.d(
    t,
    {},
    {
        d: function (e) {
            let t = (0, u.m)(),
                l = (0, i.bG)([c.A], () => c.A.getReferralsRemaining()),
                d = (0, i.bG)([c.A], () => null != e && c.A.getSentUserIds().includes(e.id), [e]),
                o = (0, i.bG)([a.default], () => a.default.getId()),
                A = (0, i.bG)([n.A], () => null != e && n.A.isBlockedOrIgnored(e.id), [e]),
                _ = (0, i.bG)(
                    [s.A],
                    () => {
                        if (null == e) return !1;
                        let t = s.A.getUserAffinity(e.id);
                        return null != t && null != t.communicationRank && t.communicationRank <= 20;
                    },
                    [e],
                );
            return null != e && e.id !== o && !0 !== e.bot && !(0, r.ki)(e) && !A && !d && t && null != l && l > 0 && _;
        },
    },
);
