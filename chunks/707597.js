var i = n(477900);
n(582128);
var r = n(855986),
    a = n(866665),
    s = n(408278),
    l = n(99677),
    o = n(138399),
    d = n(976860),
    c = n(734057),
    u = n(576705),
    _ = n(309010),
    E = n(652215),
    A = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t, messageId: n } = e,
                f = (0, r.bG)(
                    [c.A, u.A],
                    () => {
                        let e = c.A.getChannel(t);
                        return null != e && (e.isPrivate() || u.A.can(E.xBc.VIEW_CHANNEL, e)) ? e : null;
                    },
                    [t],
                );
            return null == f
                ? null
                : (0, i.jsx)(a.m, {
                      text: A.intl.string(A.t["+TSRGD"]),
                      children: (0, i.jsx)(s.K, {
                          icon: l.ChatArrowRightIcon,
                          size: "sm",
                          variant: "overlay-secondary",
                          "aria-label": A.intl.string(A.t["+TSRGD"]),
                          onClick: () => {
                              _.Ay.getChannelId() === t
                                  ? o.A.jumpToMessage({ channelId: t, messageId: n, flash: !0 })
                                  : (0, d.pX)(E.BVt.CHANNEL(f.getGuildId(), t, n));
                          },
                      }),
                  });
        },
    },
);
