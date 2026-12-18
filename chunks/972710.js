var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(284009),
    o = n.n(a),
    u = n(607399),
    c = n(855986),
    d = n(404938),
    g = n(683071),
    m = n(192308),
    A = n(123292),
    E = n(834730),
    h = n(793574),
    S = n(688810),
    f = n(701273),
    p = n(669815),
    b = n(780964),
    x = n(766075),
    T = n(287809),
    I = n(129230),
    _ = n(927578),
    y = n(327479),
    N = n(652215),
    C = n(601107),
    v = n(146587),
    j = n(583690);
let O = [N.Dmq.PAST_DUE, N.Dmq.ACCOUNT_HOLD, N.Dmq.BILLING_RETRY],
    D = (e) => {
        let { transitionState: t, onClose: n, subscription: l, analyticsLocations: r, analyticsLocation: a } = e,
            [o, u] = s.useState(!1),
            [c, m] = s.useState(!1);
        s.useEffect(() => {
            I.default.track(N.HAw.GUILD_BOOST_PAST_DUE_CANCEL_MODAL_VIEWED, {
                subscription_id: l.id,
                location_stack: r,
            });
        }, []);
        let A = [
            { text: v.intl.string(v.t.oEAioF), onClick: () => n(), variant: "secondary" },
            {
                text: v.intl.string(v.t["cY+Oob"]),
                onClick: () =>
                    (async function () {
                        (u(!0), m(!1));
                        try {
                            (await (0, p.M2)(l.id, r, a),
                                I.default.track(N.HAw.GUILD_BOOST_PAST_DUE_CANCELLATION_FLOW_COMPLETED, {
                                    subscription_id: l.id,
                                    location_stack: r,
                                }),
                                (0, p.hP)(),
                                n());
                        } catch (e) {
                            (m(!0), u(!1));
                        }
                    })(),
                disabled: o,
                variant: "critical-primary",
                loading: o,
            },
        ];
        return (0, i.jsx)(d.a, {
            size: "md",
            transitionState: t,
            title: v.intl.string(v.t.LZunzZ),
            subtitle: v.intl.string(v.t.FClXh9),
            actions: A,
            onClose: async () => n(),
            children: c
                ? (0, i.jsx)(g.w, { type: "critical", message: v.intl.string(v.t["5mlOCW"]), role: "alert" })
                : null,
        });
    };
n.d(
    t,
    {},
    {
        C: function (e) {
            let t,
                {
                    subscription: n,
                    renewalInvoicePreview: s,
                    fractionalPremiumInfo: l,
                    fromStandaloneBillingPage: a = !0,
                    analyticsLocation: d,
                } = e,
                g = (0, c.bG)([T.default], () => {
                    let e = T.default.getCurrentUser();
                    return (o()(null != e, "GuildBoostingHeader: currentUser cannot be undefined"), e);
                }),
                { analyticsLocations: p } = (0, S.Ay)(h.A.GUILD_BOOSTING_SUBSCRIPTION_HEADER);
            if (0 === (0, _.bx)(n.additionalPlans)) return null;
            let { status: I } = n,
                P = (0, _.$k)(n),
                R = !P && n.isBoostOnly && O.includes(n.status);
            if (P) t = j.v2;
            else
                switch (I) {
                    case N.Dmq.PAST_DUE:
                    case N.Dmq.ACCOUNT_HOLD:
                    case N.Dmq.BILLING_RETRY:
                        t = j.P7;
                        break;
                    case N.Dmq.PAUSE_PENDING:
                    case N.Dmq.PAUSED:
                        t = n.pauseReason !== C.qf.FRACTIONAL_PREMIUM ? j.C7 : j.wG;
                        break;
                    default:
                        t = j.wG;
                }
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsxs)("div", {
                        className: r()(t, j.Qn),
                        children: [
                            (0, i.jsx)("div", { className: j.Kq }),
                            (0, i.jsx)("div", { className: j.OL }),
                            (0, i.jsxs)("div", {
                                className: j.eC,
                                children: [
                                    (0, i.jsx)("div", { className: r()(j.Ab, { [j.aD]: P }) }),
                                    (0, i.jsx)("div", {
                                        children: (0, _.Uf)({
                                            subscription: n,
                                            renewalInvoicePreview: s,
                                            user: g,
                                            fractionalPremiumInfo: l,
                                        }),
                                    }),
                                ],
                            }),
                            a &&
                                (0, i.jsxs)("div", {
                                    className: j.BQ,
                                    children: [
                                        R &&
                                            (0, i.jsx)("div", {
                                                className: j.x7,
                                                children: (0, i.jsx)(A.Q, {
                                                    variant: "always-white",
                                                    onClick: function () {
                                                        O.includes(n.status) &&
                                                            (0, m.mM)(
                                                                async () => (e) =>
                                                                    (0, i.jsx)(D, {
                                                                        ...e,
                                                                        subscription: n,
                                                                        analyticsLocations: p,
                                                                        analyticsLocation: d,
                                                                    }),
                                                            );
                                                    },
                                                    size: "sm",
                                                    text: v.intl.string(v.t["ETE/oC"]),
                                                }),
                                            }),
                                        (0, i.jsx)(y.A, {
                                            onClick: () =>
                                                (0, x.openUserSettings)(
                                                    b.WebUserSettings.PREMIUM_GUILD_SUBSCRIPTIONS_PANEL,
                                                ),
                                            text: v.intl.string(v.t["NQ5g/U"]),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    !a &&
                        (0, i.jsx)(E.E, {
                            className: j.yW,
                            variant: "body-sm/normal",
                            children: v.intl.format(u.Fr ? v.t.uxYBEa : v.t.k6haR9, {
                                openAppHook: () => (0, f.A)("app"),
                            }),
                        }),
                ],
            });
        },
    },
);
