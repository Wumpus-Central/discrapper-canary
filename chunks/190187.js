var i = n(582128),
    r = n(855986),
    l = n(287809),
    u = n(526292),
    s = n(89366),
    a = n(851746);
n.d(
    e,
    {},
    {
        i: function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                e = (0, r.bG)([l.default], () => l.default.getCurrentUser()),
                n = (0, u.k5)(),
                o = (0, s.QQ)(),
                d = e?.verified === !0 && e.hasPaidTier2Subscription() && !n && !o;
            i.useEffect(() => {
                d && !t && a.A.checkAndFetchReferralsRemaining();
            }, [d, t]);
        },
    },
);
