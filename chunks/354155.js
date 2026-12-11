var r = n(477900),
    o = n(582128),
    a = n(234103),
    l = n(866665),
    i = n(408278),
    s = n(972213),
    d = n(95362),
    c = n(627363),
    u = n(416733),
    v = n(967165),
    m = n(18112),
    g = n(146587),
    p = n(708225);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { applicationId: t, guildId: n, ticket: j, transitionState: f, onClose: x } = e,
                C = (0, c.YY)(t).data,
                h = C?.conjureProjectId != null ? C : null,
                { creator: L, isSettled: E } = (0, u.A)(h, n, !0),
                I = (0, m.A)(t, j),
                H = "ready" === I.type && I.canRemix ? I.project : null,
                k = o.useMemo(() => ({ project: H, ticket: j }), [H, j]),
                R = g.intl.string(g.t.cpT0Cq);
            return (0, r.jsx)(a.d, {
                transitionState: f,
                onClose: x,
                size: "sm",
                "aria-label": h?.name ?? g.intl.string(g.t.ZTNur7),
                children: (0, r.jsxs)("div", {
                    className: p.G,
                    children: [
                        (0, r.jsx)("div", {
                            className: p.V,
                            children: (0, r.jsx)(l.m, {
                                text: R,
                                children: (0, r.jsx)(i.K, {
                                    icon: s.XLargeIcon,
                                    size: "sm",
                                    variant: "overlay-secondary",
                                    "aria-label": R,
                                    onClick: x,
                                }),
                            }),
                        }),
                        null != h
                            ? (0, r.jsx)(d.Ip, {
                                  orientation: "auto",
                                  children: (0, r.jsx)(v.s, {
                                      application: h,
                                      creator: L,
                                      remixProject: null,
                                      editProject: null,
                                      showFooter: !(E && null == L),
                                      guildId: n,
                                      linkRemix: k,
                                      inModal: !0,
                                      onClose: x,
                                  }),
                              })
                            : null,
                    ],
                }),
            });
        },
    },
);
