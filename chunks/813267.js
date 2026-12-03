n.d(t, { Ay: () => G, gS: () => U, O7: () => w });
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
    h = n(125423),
    C = n(418200),
    f = n(773669),
    E = n(97352),
    S = n(45938),
    g = n(463057),
    I = n(580630),
    y = n(371710),
    A = n(600534),
    P = n(742655),
    v = n(682901),
    x = n(67640),
    _ = n(792996),
    T = n(771871),
    b = n(688810),
    N = n(129230),
    j = n(652215),
    R = n(574892);
function O(e) {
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
            setSelectedPlanId: C,
            isRecurringGift: f,
            setIsRecurringGift: E,
            loadId: S,
        } = (0, h.t4)((e) => ({
            setSelectedPlanId: e.setSelectedPlanId,
            isRecurringGift: e.isRecurringGift,
            setIsRecurringGift: e.setIsRecurringGift,
            loadId: e.contextMetadata.loadId,
        })),
        { analyticsLocations: g } = (0, b.Ay)(),
        I = n.interval === v.WT.YEAR ? x.default.rstMwN : x.default.Vb8FaC,
        A = i.useMemo(
            () => [
                { isRecurring: !0, label: I },
                { isRecurring: !1, label: x.default["hs/Nr+"] },
            ],
            [I],
        ),
        P = i.useCallback(
            (e) => {
                (C(t),
                    E(e),
                    e !== f &&
                        N.default.track(j.HAw.GIFTED_SUBSCRIPTION_RENEWAL_OPTION_SELECTED, {
                            is_recurring_gift: e,
                            subscription_plan_id: t,
                            gift_subscription_plan_id: e ? (0, y.o_)(t) : null,
                            load_id: S,
                            location_stack: g,
                        }));
            },
            [t, f, S, g, C, E],
        );
    return o
        ? (0, l.jsxs)("div", {
              className: a()(R.Gb, R.wH),
              children: [
                  m,
                  (0, l.jsx)("div", {
                      className: R.Hg,
                      children: A.map((e) => {
                          let { isRecurring: t, label: n } = e,
                              i = f === t;
                          return (0, l.jsxs)(
                              p.D,
                              {
                                  role: "radio",
                                  "aria-checked": i,
                                  "aria-label": _.intl.formatToPlainString(x.default.PR7GrT, {
                                      plan: r,
                                      option: _.intl.string(n),
                                  }),
                                  tabIndex: i ? 0 : -1,
                                  className: R.Mg,
                                  onClick: () => P(t),
                                  children: [
                                      (0, l.jsx)(T.T, { disabled: u, checked: i }),
                                      (0, l.jsx)(d.E, { variant: "body-sm/medium", children: _.intl.string(n) }),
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
              "aria-label": _.intl.formatToPlainString(x.default.nRS0N2, { plan: r, price: s }),
              tabIndex: -1,
              focusProps: { offset: { left: -4, right: -4, top: 0, bottom: 0 } },
              onClick: c,
              className: R.Gb,
              children: m,
          });
}
var M = n(35587),
    L = n(387278),
    k = n(268431);
function w(e, t) {
    let n = e.interval === v.WT.YEAR ? _.t.ECT4A5 : _.t.v9QeON;
    return _.intl.format(n, { price: (0, I.$g)(t.amount, t.currency) });
}
function D(e) {
    return { type: "badge", textBadgeVariant: "body-sm/medium", text: e };
}
function U(e, t, n) {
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
    if (i) return a || s !== v.gD.PREMIUM_MONTH_TIER_2 ? null : D(_.intl.string(_.t.iQTfWx));
    if (null != t && (t.interval !== v.WT.YEAR || null == e) && !(r && !m)) return null;
    if (
        null != t &&
        !m &&
        (0, L.sR)({ targetSubscriptionPlan: t, isGift: a, shouldShowSavingsPercent: r, isEligibleForTrial: d ?? !1 })
    ) {
        let e = (0, L.vK)(t, a, c);
        return null != e ? D(e) : null;
    }
    return null != t && t.interval === v.WT.YEAR && null != e
        ? _.intl.string(_.t["122kWB"])
        : r && !m && null != o
          ? D(_.intl.format(_.t.IAybsG, { discount: (0, u.l9)(l, o / 100) }))
          : null;
}
function G(e) {
    let t,
        n,
        r,
        {
            premiumSubscription: s,
            planId: u,
            selected: T,
            priceOptions: b,
            isPrepaid: N,
            shouldShowTrialOrDiscountLayout: j,
            isEligibleForDiscount: R,
            isEligibleForTrial: L,
            isCurrentPlan: D,
            disabled: G,
            isRecurringGiftEnabled: F,
        } = e,
        B = (0, c.bG)([f.default], () => f.default.locale),
        {
            discountInfo: H,
            setSelectedPlanId: W,
            setIsRecurringGift: V,
            isGift: Y,
        } = (0, h.t4)((e) => ({
            discountInfo: e.premiumDiscountInfo,
            setSelectedPlanId: e.setSelectedPlanId,
            setIsRecurringGift: e.setIsRecurringGift,
            isGift: e.isGift,
        })),
        { giftRecipient: K } = (0, C.Pv)(),
        Z = Y && (0, S.Ik)(K),
        { discountOffer: q, discountAmountOff: z, applicablePlan: $ } = H,
        Q = (0, c.bG)([E.A], () => E.A.get(u));
    o()(null != Q, "Missing subscriptionPlan");
    let J = (0, g.m6)(Q.id),
        X = Z && J === v.PremiumTypes.TIER_2,
        ee = (0, A.k)({ location: `PremiumSwitchPlanSelectOption${X ? "" : "-DISABLED"}` }),
        et = Z && (!X || !ee || T),
        en = (0, M.Sq)(),
        el = (0, g.L_)({ planId: u, isGift: Y, priceOptions: b, subscriptionPlan: Q }),
        ei = (0, g.y8)(u, !1, Y, b),
        er = null != el && !j,
        ea = i.useCallback(() => {
            let e = U(s, Q, {
                userLocale: B,
                isEligibleForBOGOPromotion: en,
                shouldShowSavingsPercent: er,
                isGift: Y,
                planId: u,
                savingsPercent: el,
                priceOptions: b,
                isEligibleForTrial: L,
            });
            return "string" == typeof e
                ? (0, l.jsxs)("span", { className: k.IS, children: ["(", e, ")"] })
                : null != e
                  ? (e.type,
                    (0, l.jsx)(d.E, {
                        tag: "span",
                        variant: e.textBadgeVariant,
                        color: "text-overlay-light",
                        className: k.kP,
                        children: e.text,
                    }))
                  : null;
        }, [B, en, Q, s, er, Y, u, el, b, L]),
        es = i.useMemo(
            () => (0, g.D8)(Q.interval, Y, N, Q.intervalCount, Z, J),
            [Q.interval, Q.intervalCount, Y, N, Z, J],
        ),
        eo = F && Z && (0, y.dI)(u),
        eu =
            ((t = (0, h.t4)((e) => e.isRecurringGift)),
            (n = T && t),
            (r = Q.interval === v.WT.YEAR),
            {
                priceSubtext: n
                    ? _.intl.string(x.default["0llBr2"])
                    : _.intl.formatToPlainString(_.t.ori2Jm, { currencyAmount: (0, I.$g)(ei.amount, ei.currency) }),
                priceInterval: n ? _.intl.string(r ? x.default.mqaMxh : x.default.JUUvJw) : null,
            }),
        ec = null != $ && u === $;
    function ed() {
        (G || T || W(u, { shouldUpdateQuantity: !(0, P.bM)(u) }), eo || V(!1));
    }
    let em = j
            ? _.intl.format(_.t.hXcaLT, {
                  price:
                      R && null != z && ec
                          ? (0, I.$g)(ei.amount - z, ei.currency)
                          : L
                            ? (0, I.$g)(0, ei.currency, { minimumFractionDigits: 0, maximumFractionDigits: 0 })
                            : (0, I.$g)(ei.amount, ei.currency),
              })
            : (0, I.$g)(ei.amount, ei.currency),
        ep = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsxs)("div", {
                    className: a()(k.XM, { [k.PA]: G }),
                    children: [
                        (0, l.jsxs)("div", {
                            className: k.l,
                            children: [
                                !Z &&
                                    (0, l.jsx)("div", {
                                        className: k.E2,
                                        children: (0, l.jsx)(m.S, {
                                            checked: T,
                                            value: T,
                                            label: "",
                                            description: "",
                                            onChange: ed,
                                        }),
                                    }),
                                (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsxs)("div", {
                                            className: a()(k.Gl, { [k.h4]: T || Z, [k.ox]: j && (T || Z) }),
                                            children: [es, Z && ea()],
                                        }),
                                        et &&
                                            (0, l.jsx)("div", {
                                                className: k._R,
                                                children: eo
                                                    ? eu.priceSubtext
                                                    : _.intl.format(_.t.ori2Jm, {
                                                          currencyAmount: (0, I.$g)(ei.amount, ei.currency),
                                                      }),
                                            }),
                                    ],
                                }),
                                D &&
                                    (0, l.jsxs)("span", {
                                        className: k.bq,
                                        children: ["(", _.intl.string(_.t.ymSxhy), ")"],
                                    }),
                                !Z && ea(),
                            ],
                        }),
                        j
                            ? (0, l.jsx)("div", { className: a()({ [k.kb]: T }), children: em })
                            : (0, l.jsxs)("div", {
                                  className: a()({ [k.h4]: T || Z }),
                                  children: [
                                      em,
                                      eo &&
                                          null != eu.priceInterval &&
                                          (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  " ",
                                                  (0, l.jsx)(d.E, {
                                                      tag: "span",
                                                      variant: "body-md/medium",
                                                      color: "text-muted",
                                                      children: eu.priceInterval,
                                                  }),
                                              ],
                                          }),
                                  ],
                              }),
                    ],
                }),
                j &&
                    (0, l.jsx)("div", {
                        className: k.hB,
                        children: (0, l.jsx)(d.E, {
                            variant: "body-md/normal",
                            color: T ? "text-default" : "interactive-text-default",
                            className: a()(k.Ub, { [k.sw]: R || L }),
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
                                    ? e.interval === v.WT.YEAR
                                        ? _.intl.format(_.t["EQmTl+"], {
                                              numYears: a?.discount.intervalCount ?? 1,
                                              regularPrice: (0, I.$g)(n.amount, n.currency),
                                          })
                                        : _.intl.format(_.t["VeE/4E"], {
                                              numMonths: a?.discount.intervalCount ?? 1,
                                              discountedPrice: (0, I.$g)(n.amount - r, n.currency),
                                              regularPrice: (0, I.$g)(n.amount, n.currency),
                                          })
                                    : i
                                      ? w(e, n)
                                      : e.interval === v.WT.YEAR
                                        ? _.intl.formatToPlainString(_.t.rtLTJP, { percent: o ?? "" })
                                        : null;
                            })(Q, {
                                price: ei,
                                isEligibleForDiscount: R,
                                isEligibleForTrial: L,
                                discountAmountOff: z,
                                discountOffer: q,
                                isDiscountApplicableToPlan: ec,
                                savingsPercent: el,
                            }),
                        }),
                    }),
            ],
        });
    return eo
        ? (0, l.jsx)(O, {
              planId: u,
              subscriptionPlan: Q,
              planLabel: es,
              priceSubtext: eu.priceSubtext,
              selected: T,
              disabled: G,
              onSelect: ed,
              children: (0, l.jsx)("div", { className: a()(k.G_, k.S4), children: ep }),
          })
        : (0, l.jsx)(p.D, {
              role: "radio",
              "aria-checked": T,
              tabIndex: T ? 0 : -1,
              focusProps: { offset: { left: -4, right: -4, top: 0, bottom: 0 } },
              onClick: ed,
              className: a()(k.G_, { [k.vW]: Z && T, [k.Gb]: Z }),
              children: ep,
          });
}
