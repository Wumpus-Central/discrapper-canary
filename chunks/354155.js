var a = l(477900),
    i = l(582128),
    t = l(234103),
    r = l(866665),
    o = l(408278),
    s = l(972213),
    c = l(95362),
    d = l(627363),
    p = l(416733),
    u = l(967165),
    j = l(18112),
    h = l(400880),
    x = l(146587),
    m = l(708225);
l.d(
    n,
    {},
    {
        default: function (e) {
            let { applicationId: n, guildId: l, channelId: C, ticket: k, transitionState: y, onClose: I } = e,
                g = (0, d.YY)(n).data,
                v = g?.conjureProjectId != null ? g : null,
                { creator: b, isSettled: A } = (0, p.A)(v, l, !0),
                w = (0, j.A)(n, k),
                N = "ready" === w.type && w.canRemix ? w.project : null,
                f = i.useMemo(() => ({ project: N, ticket: k }), [N, k]),
                z = x.intl.string(x.t.cpT0Cq);
            return (0, a.jsx)(t.d, {
                transitionState: y,
                onClose: I,
                size: "sm",
                "aria-label": v?.name ?? x.intl.string(x.t.ZTNur7),
                children: (0, a.jsxs)("div", {
                    className: m.G,
                    children: [
                        (0, a.jsx)("div", {
                            className: m.V,
                            children: (0, a.jsx)(r.m, {
                                text: z,
                                children: (0, a.jsx)(o.K, {
                                    icon: s.XLargeIcon,
                                    size: "sm",
                                    variant: "overlay-secondary",
                                    "aria-label": z,
                                    onClick: I,
                                }),
                            }),
                        }),
                        null != v
                            ? (0, a.jsx)(c.Ip, {
                                  orientation: "auto",
                                  children: (0, a.jsx)(u.s, {
                                      application: v,
                                      creator: b,
                                      remixProject: null,
                                      showCreator: !(A && null == b),
                                      guildId: l,
                                      linkRemix: f,
                                      openAppButton:
                                          "ready" === w.type
                                              ? (0, a.jsx)(h.A, {
                                                    project: w.project,
                                                    application: w.application,
                                                    guildId: l,
                                                    channelId: C,
                                                    onClose: I,
                                                })
                                              : null,
                                      inModal: !0,
                                      onClose: I,
                                  }),
                              })
                            : null,
                    ],
                }),
            });
        },
    },
);
