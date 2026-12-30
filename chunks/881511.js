var i = n(991690),
    r = n(933958),
    u = n(91242),
    a = n(326843),
    o = n(995802),
    c = n(964404),
    l = n(778597),
    A = n(111534),
    p = n(754027),
    s = n(165610);
n.d(
    t,
    {},
    {
        D: function (e) {
            return (
                (0, p.Q5)(e.surface) ||
                (0, p.UT)(e) ||
                (e.intent === s.sV.MAIN && e.applicationId === A.A.getLastBuilderPreviewApplicationId())
            );
        },
        M: function (e) {
            var t;
            let n;
            return (
                !!(0, a.A)(e, c.Ay) &&
                !!(0, o.Pc)(e.applicationId) &&
                ((t = e.id),
                (null == (n = u.A.getMainFrame()) || n.id === t) && null == r.Ay.getCurrentEmbeddedActivity()) &&
                (e.surface.type !== i.U.VOICE_CHANNEL ||
                    !!(0, p.Q5)(e.surface) ||
                    l.A.isAppVisible(e.surface.channelId, !0))
            );
        },
    },
);
