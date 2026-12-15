var a = t(477900),
    o = t(617020),
    e = t(116833),
    l = t(141628),
    r = t(997013),
    c = t(744700),
    p = t(146587),
    s = t(291848);
t.d(
    i,
    {},
    {
        default: function (n) {
            let {
                    application: i,
                    game: t,
                    gameName: d,
                    displayNoun: u,
                    subtitle: m,
                    isLoading: C = !1,
                    onLinkAccount: h,
                    transitionState: f,
                    onClose: g,
                } = n,
                k = t instanceof r.A ? t.media?.icon : t?.icon;
            return (0, a.jsx)(o.k, {
                transitionState: f,
                onClose: g,
                gradientColor: "purple",
                graphic: {
                    type: "dynamic",
                    component: e.DynamicGraphicComponent.ACCOUNT_LINK_DISPLAY,
                    props: { application: null != t && (0, c.h)(k) ? t : i, isLoading: C || null == i, size: "lg" },
                },
                title: p.intl.formatToPlainString(s.default.a1DdcF, { gameName: d, displayNoun: u }),
                subtitle: m,
                actions: [
                    {
                        text: p.intl.string(s.default.qD9GKX),
                        variant: "primary",
                        icon: l.ExperimentalGameControllerLinkIcon,
                        loading: C,
                        onClick: function () {
                            (g(), h());
                        },
                    },
                ],
            });
        },
    },
);
