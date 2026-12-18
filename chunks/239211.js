var o = n(477900);
n(582128);
var l = n(855986),
    s = n(477782),
    a = n(192308),
    r = n(492366),
    i = n(440121),
    c = n(994500),
    d = n(287809),
    u = n(652215),
    b = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    user: t,
                    guildId: h,
                    channelId: k,
                    onBlock: p,
                    onIgnore: A,
                    onUnblock: f,
                    location: g = "ContextMenu",
                    appContext: w = u.BRT.APP,
                } = e,
                { id: v } = t,
                x = (0, l.bG)([d.default], () => d.default.getCurrentUser()?.id === v, [v]),
                C = (0, l.bG)([c.A], () => c.A.isBlocked(v), [v]);
            return x
                ? null
                : (0, o.jsx)(s.Dr, {
                      id: "block",
                      color: (C ? "default" : "danger") ?? "default",
                      label: C ? b.intl.string(b.t.XyHpKH) : b.intl.string(b.t.l4Emac),
                      action: C
                          ? () => {
                                (f?.(),
                                    r.A.unblockUser(v, { location: g }, k ?? void 0, {
                                        onSuccess: () => i.A.showUnblockSuccessToast(v, k ?? void 0),
                                        onError: () => i.A.showFailedToast(),
                                    }));
                            }
                          : () => {
                                (0, a.mM)(
                                    async () => {
                                        let { default: e } = await Promise.all([
                                            n.e(337375),
                                            n.e(728431),
                                            n.e(283887),
                                            n.e(600607),
                                            n.e(363618),
                                            n.e(820683),
                                            n.e(512755),
                                            n.e(164501),
                                            n.e(826696),
                                        ]).then(n.bind(n, 796788));
                                        return (n) =>
                                            (0, o.jsx)(e, {
                                                ...n,
                                                user: t,
                                                guildId: h,
                                                channelId: k,
                                                onBlock: p,
                                                onIgnore: A,
                                                location: g,
                                            });
                                    },
                                    { contextKey: (0, a.TI)(w) },
                                );
                            },
                  });
        },
    },
);
