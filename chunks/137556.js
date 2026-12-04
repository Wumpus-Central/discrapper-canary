var t = e(477900),
    a = e(582128),
    l = e(613412),
    o = e(855986),
    r = e(617020),
    s = e(116833),
    p = e(141628),
    u = e(660298),
    c = e(587895),
    d = e(591022),
    f = e(377840),
    A = e(674725),
    k = e(575359),
    m = e(122393),
    C = e(222951),
    g = e(673383),
    L = e(291848),
    _ = e(792996);
e.d(
    i,
    {},
    {
        default: function (n) {
            let { code: i, analyticsLocations: e, transitionState: h, onClose: N } = n,
                S = (0, A.A)(i),
                y = S?.application.id,
                I = (0, o.bG)([c.A], () => c.A.getApplication(y)),
                b = (0, d.O)(y),
                { startAuthorization: D, canStartAuthorization: v } = (0, u.RD)(I);
            (a.useEffect(() => {
                (0, f.A)(i);
            }, [i]),
                a.useEffect(() => {
                    "linked" === b && (N(), (0, C.A)(i));
                }, [b, i, N]));
            let x = "error" === b || (("needs_link" === b || "link_unavailable" === b) && !v),
                E = null;
            if (
                (x
                    ? (E = g.HU.LINK_UNAVAILABLE)
                    : ("needs_link" === b || "link_unavailable" === b) && (E = g.HU.LINK_ACCOUNT),
                (0, k.A)({ invite: S, step: E, type: l.ImpressionTypes.MODAL, accountLinkRequired: !0 }),
                null == S)
            )
                return null;
            if (x)
                return (0, t.jsx)(m.default, {
                    code: i,
                    reason: g.ru.ERROR,
                    impressionStep: null,
                    transitionState: h,
                    onClose: N,
                });
            let O = "loading" === b || "linked" === b,
                R = S.displayNoun ?? "other";
            return (0, t.jsx)(r.k, {
                transitionState: h,
                onClose: N,
                gradientColor: "purple",
                graphic: {
                    type: "dynamic",
                    component: s.DynamicGraphicComponent.ACCOUNT_LINK_DISPLAY,
                    props: { application: I, isLoading: O || null == I, size: "lg" },
                },
                title: _.intl.formatToPlainString(L.default.a1DdcF, { gameName: S.application.name, displayNoun: R }),
                subtitle: _.intl.formatToPlainString(L.default["xd+PSv"], { displayNoun: R }),
                actions: [
                    {
                        text: _.intl.string(L.default.qD9GKX),
                        variant: "primary",
                        icon: p.ExperimentalGameControllerLinkIcon,
                        loading: O,
                        onClick: function () {
                            (N(), D({ analyticsLocations: e, onSuccess: () => (0, C.A)(i) }));
                        },
                    },
                ],
            });
        },
    },
);
