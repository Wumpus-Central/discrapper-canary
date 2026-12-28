var t = l(477900),
    i = l(582128),
    a = l(855986),
    s = l(954040),
    r = l(780338),
    c = l(782603),
    d = l(832712),
    u = l(543465),
    o = l(203982),
    h = l(477427),
    m = l(58736),
    A = l(461678),
    g = l(652215),
    x = l(146587);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n } = e,
                l = i.useRef(null),
                [p, j] = (0, a.yK)(
                    [u.Ay],
                    () => [u.Ay.isChannelMuted(n.getGuildId(), n.id), u.Ay.resolvedMessageNotifications(n)],
                    [n],
                ),
                [N, f] = i.useState(!1);
            function I(e) {
                e.shiftKey
                    ? d.A.updateChannelOverrideSettings({
                          guildId: n.guild_id,
                          channelId: n.id,
                          settings: { muted: !p },
                          label: h.G_.muted(!p),
                      })
                    : f((e) => !e);
            }
            i.useEffect(() => {
                function e() {
                    return f(!0);
                }
                return (
                    o._.subscribe(g.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e),
                    () => {
                        o._.unsubscribe(g.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e);
                    }
                );
            }, []);
            let C = x.intl.string(x.t.h850Ss);
            return (0, t.jsx)(s.Y, {
                targetElementRef: l,
                shouldShow: N,
                animation: s.Y.Animation.NONE,
                position: "bottom",
                align: "right",
                autoInvert: !1,
                onRequestClose: () => f(!1),
                renderPopout: (e) =>
                    (0, t.jsx)(A.A, { ...e, channel: n, navId: "channel-context", label: x.intl.string(x.t.Xm41aV) }),
                clickTrap: !0,
                children: (e, n) => {
                    let { isShown: i } = n;
                    return (0, t.jsx)(m.Ay.Icon, {
                        ...e,
                        ref: l,
                        onClick: I,
                        tooltip: i ? null : C,
                        icon: p || j !== g.orn.ALL_MESSAGES ? r.BellSlashIcon : c.BellIcon,
                        "aria-label": C,
                        selected: i,
                    });
                },
            });
        },
    },
);
