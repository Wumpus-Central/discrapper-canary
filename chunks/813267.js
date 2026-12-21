n.d(t, { Ay: () => B, gS: () => F, O7: () => U });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(284009),
    o = n.n(s),
    u = n(118751),
    c = n(855986),
    d = n(834730),
    m = n(150934),
    p = n(939249),
    h = n(682689),
    f = n(143133),
    C = n(418200),
    g = n(773669),
    E = n(97352),
    S = n(45938),
    I = n(927578),
    y = n(580630),
    A = n(371710),
    v = n(600534),
    P = n(742655),
    x = n(682901),
    _ = n(240964),
    T = n(146587),
    b = n(771871),
    N = n(688810),
    j = n(129230),
    R = n(652215),
    O = n(574892);
function M(e) {
    let {
            planId: t,
            subscriptionPlan: n,
            planLabel: r,
            priceSubtext: s,
            selected: o,
            disabled: u,
            onSelect: c,
            children: m,
        } = e,
        {
            setSelectedPlanId: f,
            isRecurringGift: C,
            setIsRecurringGift: g,
            loadId: E,
        } = (0, h.t4)((e) => ({
            setSelectedPlanId: e.setSelectedPlanId,
            isRecurringGift: e.isRecurringGift,
            setIsRecurringGift: e.setIsRecurringGift,
            loadId: e.contextMetadata.loadId,
        })),
        { analyticsLocations: S } = (0, N.Ay)(),
        I = n.interval === x.WT.YEAR ? _.default.rstMwN : _.default.Vb8FaC,
        y = i.useMemo(
            () => [
                { isRecurring: !0, label: I },
                { isRecurring: !1, label: _.default["hs/Nr+"] },
            ],
            [I],
        ),
        v = i.useCallback(
            (e) => {
                (f(t),
                    g(e),
                    e !== C &&
                        j.default.track(R.HAw.GIFTED_SUBSCRIPTION_RENEWAL_OPTION_SELECTED, {
                            is_recurring_gift: e,
                            subscription_plan_id: t,
                            gift_subscription_plan_id: e ? (0, A.o_)(t) : null,
                            load_id: E,
                            location_stack: S,
                        }));
            },
            [t, C, E, S, f, g],
        );
    return o
        ? (0, l.jsxs)("div", {
              className: a()(O.Gb, O.wH),
              children: [
                  m,
                  (0, l.jsx)("div", {
                      className: O.Hg,
                      children: y.map((e) => {
                          let { isRecurring: t, label: n } = e,
                              i = C === t;
                          return (0, l.jsxs)(
                              p.D,
                              {
                                  role: "radio",
                                  "aria-checked": i,
                                  "aria-label": T.intl.formatToPlainString(_.default.PR7GrT, {
                                      plan: r,
                                      option: T.intl.string(n),
                                  }),
                                  tabIndex: i ? 0 : -1,
                                  className: O.Mg,
                                  onClick: () => v(t),
                                  children: [
                                      (0, l.jsx)(b.T, { disabled: u, checked: i }),
                                      (0, l.jsx)(d.E, { variant: "body-sm/medium", children: T.intl.string(n) }),
                                  ],
                              },
                              String(t),
                          );
                      }),
                  }),
              ],
          })
        : (0, l.jsx)(p.D, {
              role: "radio",
              "aria-checked": !1,
              "aria-label": T.intl.formatToPlainString(_.default.nRS0N2, { plan: r, price: s }),
              tabIndex: -1,
              focusProps: { offset: { left: -4, right: -4, top: 0, bottom: 0 } },
              onClick: c,
              className: O.Gb,
              children: m,
          });
}
var L = n(35587),
    k = n(387278),
    w = n(664490),
    D = n(268431);
function U(e, t) {
    let n = e.interval === x.WT.YEAR ? T.t.ECT4A5 : T.t.v9QeON;
    return T.intl.format(n, { price: (0, y.$g)(t.amount, t.currency) });
}
function G(e) {
    return { type: "badge", textBadgeVariant: "body-sm/medium", text: e };
}
function F(e, t, n) {
    let {
            userLocale: l,
            isEligibleForBOGOPromotion: i,
            shouldShowSavingsPercent: r,
            isGift: a,
            planId: s,
            savingsPercent: o,
            priceOptions: c,
            isEligibleForTrial: d,
        } = n,
        m = null != e && (e.planId === s || (null != t && e.planId === t.id));
    if (i) return a || s !== x.gD.PREMIUM_MONTH_TIER_2 ? null : G(T.intl.string(T.t.iQTfWx));
    if (null != t && (t.interval !== x.WT.YEAR || null == e) && !(r && !m)) return null;
    if (
        null != t &&
        !m &&
        (0, k.sR)({ targetSubscriptionPlan: t, isGift: a, shouldShowSavingsPercent: r, isEligibleForTrial: d ?? !1 })
    ) {
        let e = (0, k.vK)(t, a, c);
        return null != e ? G(e) : null;
    }
    return null != t && t.interval === x.WT.YEAR && null != e
        ? T.intl.string(T.t["122kWB"])
        : r && !m && null != o
          ? G(T.intl.format(T.t.IAybsG, { discount: (0, u.l9)(l, o / 100) }))
          : null;
}
function B(e) {
    let t,
        n,
        r,
        {
            premiumSubscription: s,
            planId: u,
            selected: b,
            priceOptions: N,
            isPrepaid: j,
            shouldShowTrialOrDiscountLayout: R,
            isEligibleForDiscount: O,
            isEligibleForTrial: k,
            isCurrentPlan: G,
            disabled: B,
            isRecurringGiftEnabled: H,
        } = e,
        W = (0, c.bG)([g.default], () => g.default.locale),
        {
            discountInfo: V,
            setSelectedPlanId: Y,
            setIsRecurringGift: K,
            isGift: Z,
        } = (0, h.t4)((e) => ({
            discountInfo: e.premiumDiscountInfo,
            setSelectedPlanId: e.setSelectedPlanId,
            setIsRecurringGift: e.setIsRecurringGift,
            isGift: e.isGift,
        })),
        { giftRecipient: q } = (0, C.Pv)(),
        z = Z && (0, S.Ik)(q),
        { discountOffer: $, discountAmountOff: Q, applicablePlan: J } = V,
        X = (0, c.bG)([E.A], () => E.A.get(u));
    o()(null != X, "Missing subscriptionPlan");
    let ee = (0, I.m6)(X.id),
        et = z && ee === x.PremiumTypes.TIER_2,
        en = (0, v.k)({ location: `PremiumSwitchPlanSelectOption${et ? "" : "-DISABLED"}` }),
        el = z && (!et || !en || b),
        ei = (0, L.Sq)(),
        er = (0, I.L_)({ planId: u, isGift: Z, priceOptions: N, subscriptionPlan: X }),
        ea = (0, I.y8)(u, !1, Z, N),
        es = null != er && !R,
        eo = i.useCallback(() => {
            let e = F(s, X, {
                userLocale: W,
                isEligibleForBOGOPromotion: ei,
                shouldShowSavingsPercent: es,
                isGift: Z,
                planId: u,
                savingsPercent: er,
                priceOptions: N,
                isEligibleForTrial: k,
            });
            return "string" == typeof e
                ? (0, l.jsxs)("span", { className: D.IS, children: ["(", e, ")"] })
                : null != e
                  ? (e.type,
                    (0, l.jsx)(d.E, {
                        tag: "span",
                        variant: e.textBadgeVariant,
                        color: "text-overlay-light",
                        className: D.kP,
                        children: e.text,
                    }))
                  : null;
        }, [W, ei, X, s, es, Z, u, er, N, k]),
        eu = i.useMemo(
            () => (0, I.D8)(X.interval, Z, j, X.intervalCount, z, ee),
            [X.interval, X.intervalCount, Z, j, z, ee],
        ),
        ec = H && z && (0, A.dI)(u),
        ed =
            ((t = (0, h.t4)((e) => e.isRecurringGift)),
            (n = b && t),
            (r = X.interval === x.WT.YEAR),
            {
                priceSubtext: n
                    ? T.intl.string(_.default["0llBr2"])
                    : T.intl.formatToPlainString(T.t.ori2Jm, { currencyAmount: (0, y.$g)(ea.amount, ea.currency) }),
                priceInterval: n ? T.intl.string(r ? _.default.mqaMxh : _.default.JUUvJw) : null,
            }),
        em = null != J && u === J;
    function ep() {
        (B || b || Y(u, { shouldUpdateQuantity: !(0, P.bM)(u) }), ec || K(!1));
    }
    let eh = R
            ? T.intl.format(T.t.hXcaLT, {
                  price:
                      O && null != Q && em
                          ? (0, y.$g)(ea.amount - Q, ea.currency)
                          : k
                            ? (0, y.$g)(0, ea.currency, { minimumFractionDigits: 0, maximumFractionDigits: 0 })
                            : (0, y.$g)(ea.amount, ea.currency),
              })
            : (0, y.$g)(ea.amount, ea.currency),
        ef = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsxs)("div", {
                    className: a()(D.XM, { [D.PA]: B }),
                    children: [
                        (0, l.jsxs)("div", {
                            className: D.l,
                            children: [
                                !z &&
                                    (0, l.jsx)("div", {
                                        className: D.E2,
                                        children: (0, l.jsx)(m.S, {
                                            checked: b,
                                            value: b,
                                            label: "",
                                            description: "",
                                            onChange: ep,
                                        }),
                                    }),
                                (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsxs)("div", {
                                            className: a()(D.Gl, { [D.h4]: b || z, [D.ox]: R && (b || z) }),
                                            children: [eu, z && eo()],
                                        }),
                                        el &&
                                            (0, l.jsx)("div", {
                                                className: D._R,
                                                children: ec
                                                    ? ed.priceSubtext
                                                    : T.intl.format(T.t.ori2Jm, {
                                                          currencyAmount: (0, y.$g)(ea.amount, ea.currency),
                                                      }),
                                            }),
                                    ],
                                }),
                                G &&
                                    (0, l.jsxs)("span", {
                                        className: D.bq,
                                        children: ["(", T.intl.string((0, f.dU)(T.t.ymSxhy, w.default["6LdapR"])), ")"],
                                    }),
                                !z && eo(),
                            ],
                        }),
                        R
                            ? (0, l.jsx)("div", { className: a()({ [D.kb]: b }), children: eh })
                            : (0, l.jsxs)("div", {
                                  className: a()({ [D.h4]: b || z }),
                                  children: [
                                      eh,
                                      ec &&
                                          null != ed.priceInterval &&
                                          (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  " ",
                                                  (0, l.jsx)(d.E, {
                                                      tag: "span",
                                                      variant: "body-md/medium",
                                                      color: "text-muted",
                                                      children: ed.priceInterval,
                                                  }),
                                              ],
                                          }),
                                  ],
                              }),
                    ],
                }),
                R &&
                    (0, l.jsx)("div", {
                        className: D.hB,
                        children: (0, l.jsx)(d.E, {
                            variant: "body-md/normal",
                            color: b ? "text-default" : "interactive-text-default",
                            className: a()(D.Ub, { [D.sw]: O || k }),
                            children: (function (e, t) {
                                let {
                                    price: n,
                                    isEligibleForDiscount: l,
                                    isEligibleForTrial: i,
                                    discountAmountOff: r,
                                    discountOffer: a,
                                    isDiscountApplicableToPlan: s,
                                    savingsPercent: o,
                                } = t;
                                return l && null != r && s
                                    ? e.interval === x.WT.YEAR
                                        ? T.intl.format(T.t["EQmTl+"], {
                                              numYears: a?.discount.intervalCount ?? 1,
                                              regularPrice: (0, y.$g)(n.amount, n.currency),
                                          })
                                        : T.intl.format(T.t["VeE/4E"], {
                                              numMonths: a?.discount.intervalCount ?? 1,
                                              discountedPrice: (0, y.$g)(n.amount - r, n.currency),
                                              regularPrice: (0, y.$g)(n.amount, n.currency),
                                          })
                                    : i
                                      ? U(e, n)
                                      : e.interval === x.WT.YEAR
                                        ? T.intl.formatToPlainString(T.t.rtLTJP, { percent: o ?? "" })
                                        : null;
                            })(X, {
                                price: ea,
                                isEligibleForDiscount: O,
                                isEligibleForTrial: k,
                                discountAmountOff: Q,
                                discountOffer: $,
                                isDiscountApplicableToPlan: em,
                                savingsPercent: er,
                            }),
                        }),
                    }),
            ],
        });
    return ec
        ? (0, l.jsx)(M, {
              planId: u,
              subscriptionPlan: X,
              planLabel: eu,
              priceSubtext: ed.priceSubtext,
              selected: b,
              disabled: B,
              onSelect: ep,
              children: (0, l.jsx)("div", { className: a()(D.G_, D.S4), children: ef }),
          })
        : (0, l.jsx)(p.D, {
              role: "radio",
              "aria-checked": b,
              tabIndex: b ? 0 : -1,
              focusProps: { offset: { left: -4, right: -4, top: 0, bottom: 0 } },
              onClick: ep,
              className: a()(D.G_, { [D.vW]: z && b, [D.Gb]: z }),
              children: ef,
          });
}
