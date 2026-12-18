var i = n(477900);
n(582128);
var s = n(534514),
    l = n(834730),
    r = n(192308),
    a = n(315629),
    o = n(866665),
    u = n(43990),
    c = n(793574),
    d = n(688810),
    g = n(778705),
    m = n(832946),
    A = n(392943),
    E = n(927578),
    h = n(580630),
    S = n(682901),
    f = n(652215),
    p = n(146587),
    b = n(267023),
    x = n(907970);
let T = { page: f.liQ.USER_SETTINGS, section: f.JJy.SETTINGS_PREMIUM, object: f.ZSU.CARD };
function I(e) {
    let { premiumSubscription: t, discountInfo: n } = e;
    if (null == n.duration || null == n.percentage) return null;
    let r = (0, E.y8)(S.gD.PREMIUM_MONTH_TIER_2, !1, !1, { currency: t.currency, paymentSourceId: t.paymentSourceId }),
        a = (0, h.$g)(r.amount, r.currency),
        o = Math.round(r.amount * (1 - n.percentage / 100)),
        u = (0, h.$g)(o, r.currency);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(s.D, {
                variant: "heading-xl/medium",
                color: "text-strong",
                children: p.intl.string(p.t["53BCd6"]),
            }),
            (0, i.jsx)(l.E, {
                variant: "body-sm/medium",
                color: "text-default",
                children: p.intl.format(p.t.N43FMx, {
                    numMonths: n.duration,
                    discountedPrice: u,
                    billingPeriod: p.intl.string(p.t.FPybU7),
                    fullPrice: a,
                }),
            }),
        ],
    });
}
function _(e, t) {
    let { analyticsLocations: s } = (0, d.Ay)(c.A.REFERRAL_INCENTIVE_DISCOUNT_SUBSCRIPTION_HEADER);
    return {
        unsubscribe: function () {
            e.status !== f.Dmq.CANCELED &&
                (0, r.mM)(async () => {
                    let { default: l } = await Promise.all([
                        n.e(489361),
                        n.e(216806),
                        n.e(363094),
                        n.e(162439),
                        n.e(594161),
                        n.e(435432),
                        n.e(80347),
                        n.e(52513),
                    ]).then(n.bind(n, 336888));
                    return (n) =>
                        (0, i.jsx)(l, {
                            ...n,
                            premiumSubscription: e,
                            analyticsLocation: t,
                            analyticsLocations: s,
                            initialStep: void 0,
                        });
                });
        },
        switchPlans: function () {
            (0, g.A)({ analyticsLocations: s, analyticsLocation: t, analyticsObject: T, subscription: e });
        },
    };
}
n.d(
    t,
    {},
    {
        A: function (e) {
            var t;
            let { subscription: n, invoicePreview: s, isLoading: r, discountInfo: c, analyticsLocation: d } = e,
                { unsubscribe: g, switchPlans: h } = _(n, d),
                S = E.Ay.getPlanIdFromInvoice(n, s);
            if ((0, m.m1)(S)) return null;
            let f = E.Ay.isSwitchingPlansDisabled(n),
                T = E.Ay.getSwitchingPlansDisabledMessage(n),
                y =
                    null == (t = n.metadata?.active_discount_expires_at)
                        ? null
                        : p.intl.formatToPlainString(p.t.u8bQ1q, { expiryDate: new Date(t) });
            return (0, i.jsx)("div", {
                className: b.b8,
                children: (0, i.jsx)(a.h, {
                    color: "nitro-pink",
                    className: b.YL,
                    children: (0, i.jsxs)("div", {
                        className: b.vK,
                        children: [
                            (0, i.jsxs)("div", {
                                className: b.Gp,
                                children: [
                                    (0, i.jsx)(A.A, {
                                        color: "currentcolor",
                                        className: b.Ss,
                                        "aria-label": p.intl.string(p.t.lpNrPu),
                                    }),
                                    (0, i.jsx)(l.E, {
                                        className: b.Sd,
                                        variant: "body-sm/medium",
                                        color: "text-strong",
                                        children: y,
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", { className: b.yF }),
                            (0, i.jsxs)("div", {
                                className: b.IH,
                                children: [
                                    (0, i.jsxs)("div", {
                                        className: b.Tm,
                                        children: [
                                            (0, i.jsx)(I, { premiumSubscription: n, discountInfo: c }),
                                            (0, i.jsx)("div", {
                                                className: b.Xc,
                                                children: (0, i.jsxs)("div", {
                                                    className: b.qK,
                                                    children: [
                                                        (0, i.jsx)(o.m, {
                                                            text: T,
                                                            shouldShow: f && null != T,
                                                            asContainer: !0,
                                                            children: (0, i.jsx)(u.$, {
                                                                variant: "expressive",
                                                                disabled: f,
                                                                text: p.intl.string(p.t["dylp/7"]),
                                                                size: "md",
                                                                onClick: h,
                                                            }),
                                                        }),
                                                        (0, i.jsx)(u.$, {
                                                            variant: "secondary",
                                                            size: "md",
                                                            text: p.intl.string(p.t["ETE/oC"]),
                                                            loading: r,
                                                            onClick: g,
                                                        }),
                                                    ],
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, i.jsx)("img", { className: b._e, src: x.A, alt: "", draggable: !1 }),
                                ],
                            }),
                        ],
                    }),
                }),
            });
        },
        C: _,
    },
);
