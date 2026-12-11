var e = t(477900),
    a = t(582128),
    l = t(613412),
    o = t(855986),
    p = t(617020),
    r = t(116833),
    s = t(141628),
    c = t(660298),
    u = t(587895),
    d = t(4901),
    A = t(112614),
    f = t(546614),
    k = t(744700),
    m = t(591022),
    C = t(377840),
    g = t(674725),
    L = t(575359),
    _ = t(122393),
    h = t(222951),
    N = t(673383),
    S = t(291848),
    y = t(146587);
t.d(
    i,
    {},
    {
        default: function (n) {
            let { code: i, analyticsLocations: t, transitionState: I, onClose: b } = n,
                D = (0, g.A)(i),
                v = (0, A.A)(D?.application.id),
                x = (0, f.A)(D?.application.id),
                E = D?.application.id,
                O = (0, o.bG)([u.A], () => u.A.getApplication(E)),
                R = (0, m.O)(E),
                { startAuthorization: T, canStartAuthorization: U } = (0, c.RD)(O);
            (a.useEffect(() => {
                (0, C.A)(i);
            }, [i]),
                a.useEffect(() => {
                    "linked" === R && (b(), (0, h.A)(i));
                }, [R, i, b]));
            let G = "error" === R || (("needs_link" === R || "link_unavailable" === R) && !U),
                K = null;
            if (
                (G
                    ? (K = N.HU.LINK_UNAVAILABLE)
                    : ("needs_link" === R || "link_unavailable" === R) && (K = N.HU.LINK_ACCOUNT),
                (0, L.A)({ invite: D, step: K, type: l.ImpressionTypes.MODAL, accountLinkRequired: !0 }),
                null == D)
            )
                return null;
            if (G)
                return (0, e.jsx)(_.default, {
                    code: i,
                    reason: N.ru.ERROR,
                    impressionStep: null,
                    transitionState: I,
                    onClose: b,
                });
            let P = "loading" === R || "linked" === R,
                j = v.displayNoun;
            return (0, e.jsx)(p.k, {
                transitionState: I,
                onClose: b,
                gradientColor: "purple",
                graphic: {
                    type: "dynamic",
                    component: r.DynamicGraphicComponent.ACCOUNT_LINK_DISPLAY,
                    props: {
                        application: null != x && (0, k.h)(x.icon) ? x : O,
                        isLoading: P || null == O,
                        size: "lg",
                    },
                },
                title: y.intl.formatToPlainString(S.default.a1DdcF, {
                    gameName: (0, d.z)(D.application, x),
                    displayNoun: j,
                }),
                subtitle: y.intl.formatToPlainString(S.default["xd+PSv"], { displayNoun: j }),
                actions: [
                    {
                        text: y.intl.string(S.default.qD9GKX),
                        variant: "primary",
                        icon: s.ExperimentalGameControllerLinkIcon,
                        loading: P,
                        onClick: function () {
                            (b(), T({ analyticsLocations: t, onSuccess: () => (0, h.A)(i) }));
                        },
                    },
                ],
            });
        },
    },
);
