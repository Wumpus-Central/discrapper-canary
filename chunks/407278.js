var i = n(477900),
    l = n(196765),
    s = n(855986),
    a = n(506774),
    r = n(834730),
    o = n(434831),
    u = n(47167),
    d = n(976860),
    c = n(734057),
    m = n(652215),
    p = n(307687),
    g = n(146587),
    h = n(720722);
let f = "legacyGameInviteChannelChatBannerDismissed",
    I = new Set([
        "1433122113031639161",
        "1433122091707924543",
        "1433122057616490537",
        "1433122142479847514",
        "1433122166102163598",
    ]),
    A = "1526555294518349946",
    E = (0, l.v)(() => ({
        dismissedChannelIds: a.w.get(f) ?? [],
        dismissChannel: (e) => {
            E.setState((t) => {
                let n = [...t.dismissedChannelIds, e];
                return (a.w.set(f, n), { dismissedChannelIds: n });
            });
        },
    }));
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, s.bG)([c.A], () => c.A.getChannel(A)),
                t = (0, u.Ay)(e);
            function n() {
                E.getState().dismissChannel(A);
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
                              ((0, d.pX)(m.BVt.CHANNEL(e.guild_id, e.id)), n());
                          },
                          onDismissClick: () => n(),
                      }),
                  });
        },
        L: function (e) {
            let { dismissedChannelIds: t } = E(),
                n = t?.includes(A);
            return null != (0, s.bG)([c.A], () => c.A.getChannel(A)) && I.has(e) && !n;
        },
    },
);
