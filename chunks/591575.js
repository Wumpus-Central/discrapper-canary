var e = a(477900),
    l = a(582128),
    t = a(404598),
    o = a(855986),
    s = a(660298),
    p = a(587895),
    u = a(4901),
    d = a(112614),
    c = a(546614),
    r = a(740082),
    A = a(591022),
    k = a(377840),
    f = a(674725),
    N = a(575359),
    L = a(122393),
    _ = a(222951),
    b = a(673383),
    g = a(678180),
    m = a(146587);
a.d(
    n,
    {},
    {
        default: function (i) {
            let { code: n, analyticsLocations: a, transitionState: y, onClose: C } = i,
                S = (0, f.A)(n),
                h = (0, d.A)(S?.application.id),
                R = (0, c.A)(S?.application.id),
                v = S?.application.id,
                E = (0, o.bG)([p.A], () => p.A.getApplication(v)),
                I = (0, A.O)(v),
                { startAuthorization: O, canStartAuthorization: U } = (0, s.RD)(E);
            (l.useEffect(() => {
                (0, k.A)(n);
            }, [n]),
                l.useEffect(() => {
                    "linked" === I && (C(), (0, _.A)(n));
                }, [I, n, C]));
            let x = "error" === I || (("needs_link" === I || "link_unavailable" === I) && !U),
                T = null;
            return (x
                ? (T = b.HU.LINK_UNAVAILABLE)
                : ("needs_link" === I || "link_unavailable" === I) && (T = b.HU.LINK_ACCOUNT),
            (0, N.A)({ invite: S, step: T, type: t.ImpressionTypes.MODAL, accountLinkRequired: !0 }),
            null == S)
                ? null
                : x
                  ? (0, e.jsx)(L.default, {
                        code: n,
                        reason: b.ru.ERROR,
                        impressionStep: null,
                        transitionState: y,
                        onClose: C,
                    })
                  : (0, e.jsx)(r.default, {
                        transitionState: y,
                        onClose: C,
                        application: E,
                        game: R,
                        gameName: (0, u.z)(S.application, R),
                        displayNoun: h.displayNoun,
                        subtitle: m.intl.formatToPlainString(g.default["xd+PSv"], { displayNoun: h.displayNoun }),
                        isLoading: "loading" === I || "linked" === I,
                        onLinkAccount: function () {
                            O({ analyticsLocations: a, onSuccess: () => (0, _.A)(n) });
                        },
                    });
        },
    },
);
