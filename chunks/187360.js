var t = l(477900),
    i = l(582128),
    a = l(855986),
    r = l(954040),
    s = l(780338),
    c = l(782603),
    o = l(832712),
    u = l(543465),
    d = l(203982),
    h = l(477427),
    g = l(58736),
    A = l(461678),
    m = l(652215),
    p = l(146587);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n } = e,
                l = i.useRef(null),
                [x, j] = (0, a.yK)(
                    [u.Ay],
                    () => [u.Ay.isChannelMuted(n.getGuildId(), n.id), u.Ay.resolvedMessageNotifications(n)],
                    [n],
                ),
                [f, N] = i.useState(!1);
            function C(e) {
                e.shiftKey
                    ? o.A.updateChannelOverrideSettings({
                          guildId: n.guild_id,
                          channelId: n.id,
                          settings: { muted: !x },
                          label: h.G_.muted(!x),
                      })
                    : N((e) => !e);
            }
            i.useEffect(() => {
                function e() {
                    return N(!0);
                }
                return (
                    d._.subscribe(m.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e),
                    () => {
                        d._.unsubscribe(m.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e);
                    }
                );
            }, []);
            let b = p.intl.string(p.t.h850Ss);
            return (0, t.jsx)(r.Y, {
                targetElementRef: l,
                shouldShow: f,
                animation: r.Y.Animation.NONE,
                position: "bottom",
                align: "right",
                autoInvert: !1,
                onRequestClose: () => N(!1),
                renderPopout: (e) =>
                    (0, t.jsx)(A.A, { ...e, channel: n, navId: "channel-context", label: p.intl.string(p.t.Xm41aV) }),
                clickTrap: !0,
                children: (e, n) => {
                    let { isShown: i } = n;
                    return (0, t.jsx)(g.Ay.Icon, {
                        ...e,
                        ref: l,
                        onClick: C,
                        tooltip: i ? null : b,
                        icon: x || j !== m.orn.ALL_MESSAGES ? s.BellSlashIcon : c.BellIcon,
                        "aria-label": b,
                        selected: i,
                    });
                },
            });
        },
    },
);
