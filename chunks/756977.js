var i = n(855986),
    r = n(309010),
    a = n(628279),
    s = n(902435),
    l = n(146587);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = (0, i.bG)([a.A], () => a.A.isRequestOnCooldown(e)),
                o = (0, i.bG)([r.Ay], () => r.Ay.getVoiceChannelId() === t, [t]);
            return n
                ? [!0, l.intl.string(s.default.mVFTUg)]
                : o
                  ? [!1, l.intl.string(s.default.qRXats)]
                  : [!0, l.intl.string(s.default.qRXats)];
        },
    },
);
