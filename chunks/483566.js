var r = n(855986),
    i = n(287809),
    l = n(92684),
    a = n(682901);
n.d(
    t,
    {},
    {
        Z: function (e, t) {
            let { showEclairUploadLimit: n } = t,
                s = (0, r.bG)([i.default], () => i.default.getCurrentUser()?.premiumType === a.PremiumTypes.TIER_2),
                o = n && !s,
                { enabled: c } = l.S.useConfig({ location: e }, { autoTrackExposure: o });
            return o && c;
        },
    },
);
