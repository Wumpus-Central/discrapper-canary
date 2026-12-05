var t = l(477900),
    i = l(582128),
    a = l(855986),
    s = l(265872),
    r = l(780338),
    c = l(782603),
    o = l(832712),
    u = l(543465),
    d = l(188567),
    h = l(477427),
    g = l(58736),
    m = l(461678),
    A = l(652215),
    p = l(792996);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n } = e,
                l = i.useRef(null),
                [j, f] = (0, a.yK)(
                    [u.Ay],
                    () => [u.Ay.isChannelMuted(n.getGuildId(), n.id), u.Ay.resolvedMessageNotifications(n)],
                    [n],
                ),
                [x, N] = i.useState(!1);
            function b(e) {
                e.shiftKey
                    ? o.A.updateChannelOverrideSettings({
                          guildId: n.guild_id,
                          channelId: n.id,
                          settings: { muted: !j },
                          label: h.G_.muted(!j),
                      })
                    : N((e) => !e);
            }
            i.useEffect(() => {
                function e() {
                    return N(!0);
                }
                return (
                    d._.subscribe(A.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e),
                    () => {
                        d._.unsubscribe(A.jej.OPEN_THREAD_NOTIFICATION_SETTINGS, e);
                    }
                );
            }, []);
            let C = p.intl.string(p.t.h850Ss);
            return (0, t.jsx)(s.Y, {
                targetElementRef: l,
                shouldShow: x,
                animation: s.Y.Animation.NONE,
                position: "bottom",
                align: "right",
                autoInvert: !1,
                onRequestClose: () => N(!1),
                renderPopout: (e) =>
                    (0, t.jsx)(m.A, { ...e, channel: n, navId: "channel-context", label: p.intl.string(p.t.Xm41aV) }),
                clickTrap: !0,
                children: (e, n) => {
                    let { isShown: i } = n;
                    return (0, t.jsx)(g.Ay.Icon, {
                        ...e,
                        ref: l,
                        onClick: b,
                        tooltip: i ? null : C,
                        icon: j || f !== A.orn.ALL_MESSAGES ? r.BellSlashIcon : c.BellIcon,
                        "aria-label": C,
                        selected: i,
                    });
                },
            });
        },
    },
);
