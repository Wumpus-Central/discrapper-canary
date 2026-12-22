var l = a(855986),
    n = a(963027),
    r = a(262763),
    i = a(976860),
    s = a(734057),
    o = a(977997),
    u = a(499211),
    c = a(652215);
a.d(
    t,
    {},
    {
        A: function (e, t) {
            let a = (0, l.bG)([s.A], () => s.A.getChannel(t)),
                { needSubscriptionToAccess: d } = (0, u.A)(a?.id);
            if (null == a || d || a.isObfuscated()) return null;
            let h = a.isGuildVocal();
            return {
                navigateToChannel: function () {
                    null != a &&
                        (h
                            ? r.A.handleVoiceConnect({
                                  channel: a,
                                  connected: o.A.isInChannel(a.id),
                                  needSubscriptionToAccess: !1,
                                  routeDirectlyToChannel: !0,
                              })
                            : (0, i.pX)(c.BVt.CHANNEL(e, a.id)));
                },
                ariaLabel: (0, n.Ay)({ channel: a }),
            };
        },
    },
);
