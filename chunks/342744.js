var i = n(477900),
    s = n(582128),
    l = n(284009),
    r = n.n(l),
    a = n(855986),
    o = n(404938),
    u = n(683071),
    c = n(289873),
    d = n(559201),
    g = n(627784),
    m = n(136857),
    A = n(793574),
    E = n(688810),
    h = n(669815),
    S = n(253390),
    f = n(166403),
    p = n(927578),
    b = n(682502),
    x = n(816571),
    T = n(146587),
    I = n(17456);
function _(e) {
    let { errorMsg: t } = e;
    return (0, i.jsxs)("div", {
        className: I.rf,
        children: [
            null !== t &&
                (0, i.jsx)("div", {
                    className: I.z3,
                    children: (0, i.jsx)(u.w, { type: "critical", message: t, role: "alert" }),
                }),
            (0, i.jsx)("div", { children: T.intl.string(T.t.DY2CXs) }),
        ],
    });
}
function y() {
    return (0, i.jsxs)("div", {
        className: I.rf,
        children: [(0, i.jsx)("div", { className: I.dk }), (0, i.jsx)("div", { children: T.intl.string(T.t.G27uHe) })],
    });
}
function N(e) {
    let { step: t, errorMsg: n, premiumSubscription: s } = e;
    if (null == s) return (0, i.jsx)(c.y, {});
    switch (t) {
        case 1:
            return (0, i.jsx)(_, { errorMsg: n });
        case 2:
            return (0, i.jsx)(y, {});
        default:
            throw new b.f({ message: `Unexpected step: ${t}` });
    }
}
n.d(
    t,
    {},
    {
        default: function (e) {
            let { guildBoostSlotId: t, transitionState: n, onClose: l } = e,
                { analyticsLocations: u } = (0, E.Ay)(A.A.GUILD_BOOST_UNCANCELLATION_MODAL);
            s.useEffect(() => {
                f.A.hasFetchedSubscriptions() || (0, h.hP)();
            }, []);
            let c = (0, a.bG)([f.A], () => f.A.getPremiumTypeSubscription()),
                [b, I] = s.useState(1),
                [_, y] = s.useState(!1),
                [C, v] = s.useState(null),
                j = s.useCallback(async () => {
                    if (null != c)
                        try {
                            (y(!0), v(null));
                            let e = (0, S.v)(c, 1);
                            (r()(
                                (0, p.bx)(e) <= (0, p.bx)(c.additionalPlans),
                                "Uncanceling should not increase the number of guild subscriptions",
                            ),
                                await (async function (e, t, n, i) {
                                    let s = (0, p.aE)(e, t);
                                    (await (0, d.Ey)(n),
                                        await (0, h.nV)(
                                            e,
                                            { items: s },
                                            { amount: 0, currency: e.currency },
                                            (0, p.UC)(s, e.currency, e.paymentSourceId),
                                            i,
                                        ));
                                })(c, e, t, u),
                                I(2));
                        } catch (t) {
                            let e = t instanceof g.Ey ? t : new g.Ey(t, t.code);
                            (v(
                                T.intl.string(
                                    e.code === m.tG.BILLING_PAUSE_INVALID_UPDATE ? T.t.dq4vq7 : T.t["5mlOCW"],
                                ),
                            ),
                                y(!1));
                        }
                }, [c, t, u]);
            return (0, i.jsx)(E.f5, {
                value: u,
                children: (0, i.jsx)(o.a, {
                    transitionState: n,
                    onClose: async () => await l(),
                    size: "sm",
                    title: (function () {
                        switch (b) {
                            case 1:
                                return T.intl.string(T.t.l52ih2);
                            case 2:
                                return T.intl.string(T.t.H9QUAB);
                            default:
                                return "";
                        }
                    })(),
                    actions: (function () {
                        switch (b) {
                            case 1:
                                return [
                                    { variant: "secondary", text: T.intl.string(T.t.oEAioF), disabled: _, onClick: l },
                                    { variant: "primary", text: T.intl.string(T.t.etZP4B), loading: _, onClick: j },
                                ];
                            case 2:
                                return [{ variant: "primary", text: T.intl.string(T.t.BddRzS), onClick: l }];
                            default:
                                return [];
                        }
                    })(),
                    children: (0, i.jsx)(x.d, {
                        errorHandlingBehavior: "close-and-alert",
                        guildBoostSlotId: t,
                        children: (0, i.jsx)(N, { step: b, errorMsg: C, premiumSubscription: c }),
                    }),
                }),
            });
        },
    },
);
