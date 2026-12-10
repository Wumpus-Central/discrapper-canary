var i = n(477900),
    l = n(196765),
    a = n(855986),
    s = n(506774),
    r = n(834730),
    d = n(434831),
    u = n(47167),
    o = n(976860),
    c = n(734057),
    m = n(652215),
    g = n(657371),
    I = n(792996),
    f = n(720722);
let A = "legacyGameInviteChannelChatBannerDismissed",
    h = new Set([
        "1433122113031639161",
        "1433122091707924543",
        "1433122057616490537",
        "1433122142479847514",
        "1433122166102163598",
    ]),
    E = "1526555294518349946",
    N = (0, l.v)(() => ({
        dismissedChannelIds: s.w.get(A) ?? [],
        dismissChannel: (e) => {
            N.setState((t) => {
                let n = [...t.dismissedChannelIds, e];
                return (s.w.set(A, n), { dismissedChannelIds: n });
            });
        },
    }));
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, a.bG)([c.A], () => c.A.getChannel(E)),
                t = (0, u.Ay)(e);
            function n() {
                N.getState().dismissChannel(E);
            }
            return null == e || null == t
                ? null
                : (0, i.jsx)(r.E, {
                      variant: "body-sm/medium",
                      color: "text-muted",
                      className: f.v,
                      children: I.intl.format(g.default["5jIPgz"], {
                          channelIconHook: () =>
                              (0, i.jsx)(d.ExperimentalLfgIcon, { size: "xs", color: "currentColor" }),
                          channelName: t,
                          onChannelClick: () => {
                              ((0, o.pX)(m.BVt.CHANNEL(e.guild_id, e.id)), n());
                          },
                          onDismissClick: () => n(),
                      }),
                  });
        },
        L: function (e) {
            let { dismissedChannelIds: t } = N(),
                n = t?.includes(E);
            return null != (0, a.bG)([c.A], () => c.A.getChannel(E)) && h.has(e) && !n;
        },
    },
);
