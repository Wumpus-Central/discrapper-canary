var i = e(855986),
    l = e(688810),
    a = e(211401),
    r = e(500049),
    s = e(975412),
    o = e(355622),
    c = e(267102),
    u = e(734057),
    d = e(309010),
    A = e(652215);
e.d(
    n,
    {},
    {
        A: function (t) {
            let { applicationId: n, onClose: e } = t,
                { newestAnalyticsLocation: x } = (0, l.Ay)(),
                _ = (0, i.bG)([u.A, d.Ay], () => u.A.getChannel(d.Ay.getChannelId())),
                p = (0, c.Us)() === A.BRT.POPOUT;
            return () => {
                (e?.(),
                    null == _ || _?.isVocal()
                        ? (0, s.A)({
                              context: null != _ ? { type: "channel", channel: _ } : { type: "contextless" },
                              analyticsLocation: x,
                              openInPopout: p,
                              initialState: { applicationId: n },
                          })
                        : (0, a.R)(r.s4.TEXT, o.oU.NORMAL, { applicationId: n }, _.id));
            };
        },
    },
);
