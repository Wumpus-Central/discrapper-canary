var i = n(683760),
    r = n(92684),
    a = n(219882),
    s = n(474090),
    l = n(652215),
    o = n(682901);
n.d(
    t,
    {},
    {
        Db: function (e, t) {
            return (
                null != e &&
                !!(0, s.YE)(e, o.PremiumTypes.TIER_0) &&
                r.S.getConfig({ location: t }, { autoTrackExposure: !1 }).enabled
            );
        },
        fJ: function (e) {
            return null == e
                ? l.TbF
                : e.isStaff() && !i.A.hasPremiumTypeOverride(e)
                  ? l.mu
                  : null != e.premiumType && (0, s.ki)(e)
                    ? e.premiumType === o.PremiumTypes.TIER_2
                        ? (0, a.ew)({ location: "getUserMaxFileSize" })
                        : e.premiumType === o.PremiumTypes.TIER_0 && (0, r.g)("getUserMaxFileSize")
                          ? o.ks
                          : o.f5[e.premiumType].fileSize
                    : l.TbF;
        },
    },
);
