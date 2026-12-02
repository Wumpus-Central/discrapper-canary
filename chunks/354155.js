var r = t(477900),
    o = t(582128),
    l = t(234103),
    a = t(866665),
    s = t(408278),
    i = t(972213),
    d = t(95362),
    u = t(627363),
    c = t(416733),
    v = t(967165),
    m = t(18112),
    g = t(792996),
    j = t(708225);
t.d(
    n,
    {},
    {
        default: function (e) {
            let { applicationId: n, guildId: t, ticket: p, transitionState: x, onClose: f } = e,
                h = (0, u.YY)(n).data,
                C = h?.conjureProjectId != null ? h : null,
                { creator: E, isSettled: I } = (0, c.A)(C, t, !0),
                L = (0, m.A)(n, p),
                H = "ready" === L.type && L.canRemix ? L.project : null,
                k = o.useMemo(() => ({ project: H, ticket: p }), [H, p]),
                b = g.intl.string(g.t.cpT0Cq);
            return (0, r.jsx)(l.d, {
                transitionState: x,
                onClose: f,
                size: "sm",
                "aria-label": C?.name ?? g.intl.string(g.t.ZTNur7),
                children: (0, r.jsxs)("div", {
                    className: j.G,
                    children: [
                        (0, r.jsx)("div", {
                            className: j.V,
                            children: (0, r.jsx)(a.m, {
                                text: b,
                                children: (0, r.jsx)(s.K, {
                                    icon: i.XLargeIcon,
                                    size: "sm",
                                    variant: "overlay-secondary",
                                    "aria-label": b,
                                    onClick: f,
                                }),
                            }),
                        }),
                        null != C
                            ? (0, r.jsx)(d.Ip, {
                                  orientation: "auto",
                                  children: (0, r.jsx)(v.s, {
                                      application: C,
                                      creator: E,
                                      remixProject: null,
                                      editProject: null,
                                      showFooter: !(I && null == E),
                                      guildId: t,
                                      linkRemix: k,
                                      inModal: !0,
                                      onClose: f,
                                  }),
                              })
                            : null,
                    ],
                }),
            });
        },
    },
);
