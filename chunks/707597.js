var i = n(477900);
n(582128);
var r = n(855986),
    a = n(99677),
    s = n(138399),
    l = n(976860),
    o = n(734057),
    d = n(576705),
    c = n(309010),
    u = n(231164),
    _ = n(652215),
    E = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t, messageId: n } = e,
                A = (0, r.bG)(
                    [o.A, d.A],
                    () => {
                        let e = o.A.getChannel(t);
                        return null != e && (e.isPrivate() || d.A.can(_.xBc.VIEW_CHANNEL, e)) ? e : null;
                    },
                    [t],
                );
            return null == A
                ? null
                : (0, i.jsx)(u.A, {
                      icon: a.ChatArrowRightIcon,
                      label: E.intl.string(E.t["+TSRGD"]),
                      onClick: () => {
                          c.Ay.getChannelId() === t
                              ? s.A.jumpToMessage({ channelId: t, messageId: n, flash: !0 })
                              : (0, l.pX)(_.BVt.CHANNEL(A.getGuildId(), t, n));
                      },
                  });
        },
    },
);
