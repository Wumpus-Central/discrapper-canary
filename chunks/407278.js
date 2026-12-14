var i = n(477900),
    l = n(196765),
    s = n(855986),
    a = n(506774),
    r = n(834730),
    o = n(434831),
    d = n(47167),
    u = n(976860),
    c = n(734057),
    m = n(652215),
    p = n(657371),
    g = n(146587),
    h = n(720722);
let A = "legacyGameInviteChannelChatBannerDismissed",
    f = new Set([
        "1433122113031639161",
        "1433122091707924543",
        "1433122057616490537",
        "1433122142479847514",
        "1433122166102163598",
    ]),
    I = "1526555294518349946",
    y = (0, l.v)(() => ({
        dismissedChannelIds: a.w.get(A) ?? [],
        dismissChannel: (e) => {
            y.setState((t) => {
                let n = [...t.dismissedChannelIds, e];
                return (a.w.set(A, n), { dismissedChannelIds: n });
            });
        },
    }));
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, s.bG)([c.A], () => c.A.getChannel(I)),
                t = (0, d.Ay)(e);
            function n() {
                y.getState().dismissChannel(I);
            }
            return null == e || null == t
                ? null
                : (0, i.jsx)(r.E, {
                      variant: "body-sm/medium",
                      color: "text-muted",
                      className: h.v,
                      children: g.intl.format(p.default["5jIPgz"], {
                          channelIconHook: () =>
                              (0, i.jsx)(o.ExperimentalLfgIcon, { size: "xs", color: "currentColor" }),
                          channelName: t,
                          onChannelClick: () => {
                              ((0, u.pX)(m.BVt.CHANNEL(e.guild_id, e.id)), n());
                          },
                          onDismissClick: () => n(),
                      }),
                  });
        },
        L: function (e) {
            let { dismissedChannelIds: t } = y(),
                n = t?.includes(I);
            return null != (0, s.bG)([c.A], () => c.A.getChannel(I)) && f.has(e) && !n;
        },
    },
);
