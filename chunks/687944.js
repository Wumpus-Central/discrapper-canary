var i = n(477900);
n(582128);
var s = n(534514),
    l = n(834730),
    r = n(192308),
    a = n(43990),
    o = n(403581),
    u = n(866665),
    c = n(315629),
    d = n(793574),
    g = n(688810),
    m = n(778705),
    A = n(832946),
    E = n(97352),
    h = n(392943),
    S = n(927578),
    f = n(580630),
    p = n(511484),
    b = n(811611),
    x = n(473702),
    T = n(682901),
    I = n(652215),
    _ = n(146587),
    y = n(858432),
    N = n(398932);
let C = { page: I.liQ.USER_SETTINGS, section: I.JJy.SETTINGS_PREMIUM, object: I.ZSU.CARD };
function v(e) {
    let { premiumSubscription: t, discountInfo: n, invoicePreview: r, isDiscountActive: a } = e,
        o = S.Ay.getPlanIdFromInvoice(t, r),
        u = E.A.get(o);
    if (null == u || null == r || null == n || null == n.duration || null == n.percentage) return null;
    let c = r.invoiceItems.find((e) => {
        let { subscriptionPlanId: t } = e;
        return t === u.id;
    });
    if (null == c) return null;
    let d = (0, f.$g)(c.amount, r.currency),
        g = (0, S.y8)(T.gD.PREMIUM_MONTH_TIER_2, !1, !1, { currency: t.currency, paymentSourceId: t.paymentSourceId }),
        m = (0, f.$g)(g.amount, g.currency);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(s.D, {
                variant: "heading-xl/medium",
                color: "text-strong",
                children: _.intl.format(_.t["50bA2I"], { percent: n.percentage }),
            }),
            (0, i.jsx)(l.E, {
                variant: "body-sm/medium",
                color: "text-default",
                children: a
                    ? _.intl.format(_.t["3ZiutU"], { percent: n.percentage, numMonths: n.duration, regularPrice: m })
                    : _.intl.format(_.t.N43FMx, {
                          numMonths: n.duration,
                          discountedPrice: d,
                          billingPeriod: _.intl.string(_.t.FPybU7),
                          fullPrice: m,
                      }),
            }),
        ],
    });
}
function j(e) {
    let { discountOffer: t, premiumSubscription: n } = e,
        r = (0, p.tQ)(n, T.gD.PREMIUM_MONTH_TIER_2, t);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(s.D, {
                variant: "heading-xl/medium",
                color: "text-strong",
                children: _.intl.format(_.t.sFO20P, { percent: t.discount.amount }),
            }),
            (0, i.jsx)(l.E, {
                variant: "body-sm/medium",
                color: "text-default",
                children: _.intl.format(_.t["PH7Q+R"], {
                    numMonths: t.discount.intervalCount,
                    discountedPrice: r,
                    billingPeriod: (0, S.Ke)(t.discount.intervalType),
                }),
            }),
        ],
    });
}
function O(e, t) {
    let { analyticsLocations: s } = (0, g.Ay)(d.A.CHURN_DISCOUNT_SUBSCRIPTION_HEADER);
    function l(l) {
        (0, r.mM)(async () => {
            let { default: r } = await Promise.all([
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
                (0, i.jsx)(r, {
                    ...n,
                    premiumSubscription: e,
                    analyticsLocation: t,
                    analyticsLocations: s,
                    initialStep: l,
                });
        });
    }
    return {
        unsubscribe: function () {
            e.status !== I.Dmq.CANCELED && l();
        },
        showCancelModal: l,
        switchPlans: function () {
            (0, m.A)({ analyticsLocations: s, analyticsLocation: t, analyticsObject: C, subscription: e });
        },
    };
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    subscription: t,
                    invoicePreview: n,
                    isLoading: s,
                    analyticsLocation: r,
                    discountInfo: d,
                    renewalChurnDiscountInfo: g,
                    discountOffer: m,
                } = e,
                { unsubscribe: E, showCancelModal: f, switchPlans: p } = O(t, r),
                T = S.Ay.getPlanIdFromInvoice(t, n),
                I = (0, b.ux)(m?.expiresAt?.toISOString());
            return (0, A.m1)(T)
                ? null
                : (0, i.jsx)("div", {
                      className: y.S6,
                      children: (0, i.jsx)(c.h, {
                          color: "nitro-pink",
                          className: y.YL,
                          children: (0, i.jsxs)("div", {
                              className: y.mK,
                              children: [
                                  (0, i.jsxs)("div", {
                                      className: y.Gp,
                                      children: [
                                          (0, i.jsx)(h.A, {
                                              color: "currentcolor",
                                              className: y.fJ,
                                              "aria-label": _.intl.string(_.t.lpNrPu),
                                          }),
                                          (0, i.jsx)(l.E, {
                                              className: y.tD,
                                              variant: "body-sm/medium",
                                              color: "text-strong",
                                              children: null != m && I,
                                          }),
                                      ],
                                  }),
                                  (0, i.jsx)("div", { className: y.T }),
                                  (0, i.jsxs)("div", {
                                      className: y.ly,
                                      children: [
                                          (0, i.jsxs)("div", {
                                              className: y.Yc,
                                              children: [
                                                  null != m
                                                      ? (0, i.jsx)(j, { discountOffer: m, premiumSubscription: t })
                                                      : (0, i.jsx)(v, {
                                                            premiumSubscription: t,
                                                            discountInfo: d ?? g,
                                                            invoicePreview: n,
                                                            isDiscountActive: null != d,
                                                        }),
                                                  (0, i.jsx)("div", {
                                                      className: y.e_,
                                                      children: (function () {
                                                          let e = S.Ay.isSwitchingPlansDisabled(t),
                                                              n = S.Ay.getSwitchingPlansDisabledMessage(t);
                                                          if (!S.Ay.isBaseSubscriptionCanceled(t))
                                                              return (0, i.jsxs)("div", {
                                                                  className: y.qK,
                                                                  children: [
                                                                      (0, i.jsx)(u.m, {
                                                                          text: n,
                                                                          shouldShow: e && null != n,
                                                                          asContainer: !0,
                                                                          children: (0, i.jsx)(a.$, {
                                                                              variant: "overlay-primary",
                                                                              disabled: e,
                                                                              text: _.intl.string(_.t["dylp/7"]),
                                                                              size: "md",
                                                                              onClick: p,
                                                                          }),
                                                                      }),
                                                                      (0, i.jsx)(a.$, {
                                                                          variant: "secondary",
                                                                          size: "md",
                                                                          text: _.intl.string(_.t["ETE/oC"]),
                                                                          loading: s,
                                                                          onClick: E,
                                                                      }),
                                                                  ],
                                                              });
                                                          {
                                                              let e =
                                                                  null != m
                                                                      ? _.intl.format(_.t.XIVblY, {
                                                                            percent: m.discount.amount,
                                                                        })
                                                                      : _.intl.string(_.t.zrCzVB);
                                                              return (0, i.jsx)(a.$, {
                                                                  variant: "expressive",
                                                                  icon: o.NitroWheelIcon,
                                                                  size: "md",
                                                                  text: e,
                                                                  loading: s,
                                                                  onClick: () => f(x.g.CONFIRM_DISCOUNT),
                                                              });
                                                          }
                                                      })(),
                                                  }),
                                              ],
                                          }),
                                          (0, i.jsx)("img", { className: y.Hp, src: N.A, alt: "", draggable: !1 }),
                                      ],
                                  }),
                              ],
                          }),
                      }),
                  });
        },
        P: O,
    },
);
