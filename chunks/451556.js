var i = t(477900);
t(582128);
var l = t(855986),
    s = t(477782),
    r = t(138134),
    a = t(928658),
    o = t(734057),
    c = t(792996);
t.d(
    n,
    {},
    {
        A: function (e, n) {
            let t = (0, l.bG)([o.A], () => o.A.getChannel(n)),
                u = t?.getGuildId();
            return null == e
                ? null
                : (0, i.jsx)(s.rX, {
                      children: (0, i.jsx)(s.Dr, {
                          id: "report-app",
                          color: "danger",
                          label: c.intl.string(c.t.NgA5vp),
                          action: () =>
                              (0, a.r3)({
                                  application: e,
                                  entrypoint: "activity_ui_channel_call",
                                  contextualGuildId: u ?? void 0,
                                  contextualChannelId: t?.id,
                              }),
                          icon: r.FlagIcon,
                          leadingAccessory: { type: "icon", icon: r.FlagIcon },
                      }),
                  });
        },
    },
);
