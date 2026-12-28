var i = n(991690),
    r = n(933958),
    u = n(91242),
    a = n(326843),
    o = n(995802),
    l = n(964404),
    A = n(778597),
    c = n(111534),
    p = n(754027),
    d = n(165610);
n.d(
    t,
    {},
    {
        D: function (e) {
            return (
                (0, p.Q5)(e.surface) ||
                (0, p.UT)(e) ||
                (e.intent === d.sV.MAIN && e.applicationId === c.A.getLastBuilderPreviewApplicationId())
            );
        },
        M: function (e) {
            var t;
            let n;
            return (
                !!(0, a.A)(e, l.Ay) &&
                !!(0, o.Pc)(e.applicationId) &&
                ((t = e.id),
                (null == (n = u.A.getMainFrame()) || n.id === t) && null == r.Ay.getCurrentEmbeddedActivity()) &&
                (e.surface.type !== i.U.VOICE_CHANNEL ||
                    !!(0, p.Q5)(e.surface) ||
                    A.A.isAppVisible(e.surface.channelId, !0))
            );
        },
    },
);
