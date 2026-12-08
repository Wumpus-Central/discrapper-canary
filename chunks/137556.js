var t = e(477900),
    a = e(582128),
    l = e(613412),
    o = e(855986),
    r = e(617020),
    p = e(116833),
    s = e(141628),
    u = e(660298),
    c = e(587895),
    d = e(112614),
    A = e(591022),
    f = e(377840),
    k = e(674725),
    m = e(575359),
    C = e(122393),
    g = e(222951),
    L = e(673383),
    _ = e(291848),
    N = e(792996);
e.d(
    i,
    {},
    {
        default: function (n) {
            let { code: i, analyticsLocations: e, transitionState: S, onClose: h } = n,
                y = (0, k.A)(i),
                I = (0, d.A)(y?.application.id),
                b = y?.application.id,
                D = (0, o.bG)([c.A], () => c.A.getApplication(b)),
                v = (0, A.O)(b),
                { startAuthorization: x, canStartAuthorization: E } = (0, u.RD)(D);
            (a.useEffect(() => {
                (0, f.A)(i);
            }, [i]),
                a.useEffect(() => {
                    "linked" === v && (h(), (0, g.A)(i));
                }, [v, i, h]));
            let O = "error" === v || (("needs_link" === v || "link_unavailable" === v) && !E),
                R = null;
            if (
                (O
                    ? (R = L.HU.LINK_UNAVAILABLE)
                    : ("needs_link" === v || "link_unavailable" === v) && (R = L.HU.LINK_ACCOUNT),
                (0, m.A)({ invite: y, step: R, type: l.ImpressionTypes.MODAL, accountLinkRequired: !0 }),
                null == y)
            )
                return null;
            if (O)
                return (0, t.jsx)(C.default, {
                    code: i,
                    reason: L.ru.ERROR,
                    impressionStep: null,
                    transitionState: S,
                    onClose: h,
                });
            let T = "loading" === v || "linked" === v,
                U = I.displayNoun;
            return (0, t.jsx)(r.k, {
                transitionState: S,
                onClose: h,
                gradientColor: "purple",
                graphic: {
                    type: "dynamic",
                    component: p.DynamicGraphicComponent.ACCOUNT_LINK_DISPLAY,
                    props: { application: D, isLoading: T || null == D, size: "lg" },
                },
                title: N.intl.formatToPlainString(_.default.a1DdcF, { gameName: y.application.name, displayNoun: U }),
                subtitle: N.intl.formatToPlainString(_.default["xd+PSv"], { displayNoun: U }),
                actions: [
                    {
                        text: N.intl.string(_.default.qD9GKX),
                        variant: "primary",
                        icon: s.ExperimentalGameControllerLinkIcon,
                        loading: T,
                        onClick: function () {
                            (h(), x({ analyticsLocations: e, onSuccess: () => (0, g.A)(i) }));
                        },
                    },
                ],
            });
        },
    },
);
