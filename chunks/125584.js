var i = n(409481),
    r = n(683760),
    a = n(92684),
    s = n(219882),
    l = n(474090),
    o = n(652215),
    d = n(682901);
n.d(
    t,
    {},
    {
        Db: function (e, t) {
            return (
                null != e &&
                !!(0, l.YE)(e, d.PremiumTypes.TIER_0) &&
                a.S.getConfig({ location: t }, { autoTrackExposure: !1 }).enabled
            );
        },
        WA: function (e) {
            e.some((e) => e > i.t) && a.S.getConfig({ location: "uploadFileOver20MB" });
        },
        fJ: function (e) {
            return null == e
                ? o.TbF
                : e.isStaff() && !r.A.hasPremiumTypeOverride(e)
                  ? o.mu
                  : null != e.premiumType && (0, l.ki)(e)
                    ? e.premiumType === d.PremiumTypes.TIER_2
                        ? (0, s.ew)({ location: "getUserMaxFileSize" })
                        : e.premiumType === d.PremiumTypes.TIER_0 && (0, a.g)("getUserMaxFileSize")
                          ? d.ks
                          : d.f5[e.premiumType].fileSize
                    : o.TbF;
        },
    },
);
