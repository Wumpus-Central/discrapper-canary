var r = t(477900),
    o = t(582128),
    l = t(234103),
    a = t(866665),
    i = t(408278),
    s = t(972213),
    d = t(95362),
    c = t(627363),
    u = t(416733),
    v = t(967165),
    m = t(18112),
    p = t(797242),
    g = t(146587),
    j = t(708225);
t.d(
    n,
    {},
    {
        default: function (e) {
            let { applicationId: n, guildId: t, channelId: x, ticket: f, transitionState: h, onClose: C } = e,
                A = (0, c.YY)(n).data,
                I = A?.conjureProjectId != null ? A : null,
                { creator: L, isSettled: E } = (0, u.A)(I, t, !0),
                H = (0, m.A)(n, f),
                b = "ready" === H.type && H.canRemix ? H.project : null,
                k = o.useMemo(() => ({ project: b, ticket: f }), [b, f]),
                R = g.intl.string(g.t.cpT0Cq);
            return (0, r.jsx)(l.d, {
                transitionState: h,
                onClose: C,
                size: "sm",
                "aria-label": I?.name ?? g.intl.string(g.t.ZTNur7),
                children: (0, r.jsxs)("div", {
                    className: j.G,
                    children: [
                        (0, r.jsx)("div", {
                            className: j.V,
                            children: (0, r.jsx)(a.m, {
                                text: R,
                                children: (0, r.jsx)(i.K, {
                                    icon: s.XLargeIcon,
                                    size: "sm",
                                    variant: "overlay-secondary",
                                    "aria-label": R,
                                    onClick: C,
                                }),
                            }),
                        }),
                        null != I
                            ? (0, r.jsx)(d.Ip, {
                                  orientation: "auto",
                                  children: (0, r.jsx)(v.s, {
                                      application: I,
                                      creator: L,
                                      remixProject: null,
                                      editProject: null,
                                      showFooter: !(E && null == L),
                                      guildId: t,
                                      linkRemix: k,
                                      openAppButton:
                                          "ready" === H.type
                                              ? (0, r.jsx)(p.A, {
                                                    shared: H,
                                                    guildId: t,
                                                    channelId: x,
                                                    size: "md",
                                                    onClose: C,
                                                })
                                              : null,
                                      inModal: !0,
                                      onClose: C,
                                  }),
                              })
                            : null,
                    ],
                }),
            });
        },
    },
);
