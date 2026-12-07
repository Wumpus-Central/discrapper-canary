n.d(t, {
    $p: () => ej,
    cD: () => ev,
    LR: () => eN,
    yq: () => eg,
    U_: () => eS,
    Ct: () => e_,
    RO: () => ey,
    O8: () => eI,
});
var l = n(477900),
    i = n(582128),
    r = n(284009),
    a = n.n(r),
    s = n(855986),
    o = n(785007),
    u = n(331322),
    c = n(534514),
    d = n(834730),
    m = n(726656),
    p = n(558620),
    h = n(125423),
    C = n(602787),
    f = n(773444),
    E = n(418200),
    S = n(97352),
    g = n(45938),
    I = n(975571),
    y = n(448645),
    A = n(580630),
    P = n(881489),
    v = n(774962),
    x = n(371710),
    _ = n(163074),
    T = n(547902),
    b = n(767803),
    N = n(810498),
    j = n(742655),
    R = n(841907),
    O = n(650583),
    L = n(452027),
    M = n(403581),
    k = n(646514),
    w = n(682901),
    D = n(67640),
    U = n(792996),
    G = n(318824);
let F = { presets: [1, 2, 3, 4], defaultCustomQuantity: 5 },
    B = { presets: [1, 3, 5, 10], defaultCustomQuantity: 20 };
function H(e) {
    return e?.interval === w.WT.MONTH ? B : F;
}
function W(e) {
    return null != e && e > 0 ? U.intl.formatToPlainString(D.default.rr3AQS, { percent: e }) : null;
}
function V(e) {
    return Number.isInteger(e) && e >= 1 && e <= 50;
}
function Y(e) {
    let { label: t, savingsLabel: n, selected: i, labelId: r, savingsId: a } = e;
    return (0, l.jsxs)("span", {
        className: G.l_,
        children: [
            (0, l.jsx)(d.E, {
                id: r,
                tag: "span",
                variant: "body-sm/semibold",
                color: i ? "text-strong" : "text-default",
                children: t,
            }),
            null != n
                ? (0, l.jsx)(d.E, {
                      id: a,
                      tag: "span",
                      variant: "body-xs/semibold",
                      color: "text-feedback-positive",
                      children: n,
                  })
                : null,
        ],
    });
}
function K(e) {
    let { amount: t, currency: n, selected: i, announce: r, id: a } = e;
    return (0, l.jsx)("span", {
        id: a,
        className: G.f$,
        "aria-live": r ? "polite" : void 0,
        children: (0, l.jsx)(d.E, {
            tag: "span",
            variant: "body-sm/semibold",
            color: i ? "text-strong" : "text-default",
            tabularNumbers: !0,
            children: (0, A.$g)(t, n),
        }),
    });
}
function Z(e) {
    let { selectedPlanId: t, planOptions: n, unitPrice: r } = e,
        a = (0, s.yK)([S.A], () => n.map((e) => S.A.get(e))),
        {
            quantity: o,
            setQuantity: c,
            setSelectedPlanId: m,
            checkoutPriceOptions: p,
        } = (0, h.t4)((e) => ({
            quantity: e.quantity,
            setQuantity: e.setQuantity,
            setSelectedPlanId: e.setSelectedPlanId,
            checkoutPriceOptions: e.checkoutPriceOptions,
        })),
        C = a
            .filter((e) => null != e && (0, j.bM)(e.id))
            .map((e) => ({
                plan: e,
                label:
                    e.interval === w.WT.YEAR
                        ? U.intl.formatToPlainString(U.t.IfYQVC, { years: e.intervalCount })
                        : U.intl.formatToPlainString(U.t.erUSmA, { months: e.intervalCount }),
                savingsPercent: (0, y.L_)({ planId: e.id, isGift: !0, priceOptions: p, subscriptionPlan: e }),
            })),
        { presets: f, defaultCustomQuantity: E } = H(
            C.find((e) => {
                let { plan: n } = e;
                return n.id === t;
            })?.plan,
        ),
        g = !f.includes(o) && V(o),
        I = g ? o : E,
        [A, P] = i.useState(() => (f.includes(o) ? "preset" : "custom")),
        [v, x] = i.useState(() => String(I)),
        [_, T] = i.useState(I),
        [b, N] = i.useState(g),
        R = i.useId(),
        O = i.useId(),
        F = i.useId(),
        B = i.useId();
    function Z(e) {
        let { total: t, percentOff: n } = (0, j.YX)(r.amount, e);
        return { total: t, savingsLabel: W(n) };
    }
    let q = Z(_);
    function z(e) {
        (x(String(e)), T(e));
    }
    return (0, l.jsxs)(u.B, {
        gap: 24,
        padding: { bottom: 12 },
        children: [
            (0, l.jsx)(L.D, {
                label: U.intl.string(D.default.UWycjR),
                role: "radiogroup",
                children: (0, l.jsx)("div", {
                    className: G.bH,
                    children: C.map((e) => {
                        let { plan: n, label: i, savingsPercent: r } = e,
                            a = n.id === t,
                            s = W(r);
                        return (0, l.jsxs)(
                            "label",
                            {
                                className: G.Ap,
                                "data-selected": a,
                                children: [
                                    (0, l.jsx)("input", {
                                        className: G.Ts,
                                        type: "radio",
                                        name: R,
                                        value: n.id,
                                        checked: a,
                                        onChange: () =>
                                            (function (e) {
                                                if (e.id === t) return;
                                                m(e.id, { shouldUpdateQuantity: !1 });
                                                let n = H(e);
                                                n.presets.includes(o)
                                                    ? (P("preset"),
                                                      (!b || n.presets.includes(_)) &&
                                                          (z(n.defaultCustomQuantity), N(!1)))
                                                    : "preset" === A && (P("custom"), z(o), N(!1));
                                            })(n),
                                    }),
                                    (0, l.jsx)("span", { "aria-hidden": "true", className: G.FC }),
                                    (0, l.jsx)(d.E, {
                                        tag: "span",
                                        variant: "body-sm/semibold",
                                        color: "text-default",
                                        children: i,
                                    }),
                                    null != s
                                        ? (0, l.jsx)(d.E, {
                                              tag: "span",
                                              variant: "body-xs/semibold",
                                              color: "text-feedback-positive",
                                              className: G.eQ,
                                              children: s,
                                          })
                                        : null,
                                ],
                            },
                            n.id,
                        );
                    }),
                }),
            }),
            (0, l.jsx)(L.D, {
                label: U.intl.string(D.default.H3pTAa),
                role: "group",
                children: (0, l.jsxs)("div", {
                    className: G._L,
                    children: [
                        f.map((e) => {
                            let t = "preset" === A && o === e,
                                n = Z(e);
                            return (0, l.jsxs)(
                                "button",
                                {
                                    type: "button",
                                    "aria-pressed": t,
                                    className: G.Jy,
                                    onClick: () => {
                                        (P("preset"), c(e));
                                    },
                                    children: [
                                        (0, l.jsx)("div", {
                                            className: G.E6,
                                            "aria-hidden": "true",
                                            children: (0, l.jsx)(M.NitroWheelIcon, {
                                                size: "sm",
                                                color: k.A.colors.ICON_STRONG,
                                            }),
                                        }),
                                        (0, l.jsx)(Y, {
                                            label: U.intl.formatToPlainString(D.default["AxON/M"], { giftCount: e }),
                                            savingsLabel: n.savingsLabel,
                                            selected: t,
                                        }),
                                        (0, l.jsx)(K, { amount: n.total, currency: r.currency, selected: t }),
                                    ],
                                },
                                e,
                            );
                        }),
                        (0, l.jsxs)("label", {
                            className: G.r8,
                            "data-selected": "custom" === A,
                            onPointerUp: function () {
                                "custom" !== A && (P("custom"), c(_));
                            },
                            children: [
                                (0, l.jsx)("input", {
                                    className: G.Wb,
                                    type: "text",
                                    inputMode: "numeric",
                                    pattern: "[0-9]*",
                                    maxLength: String(50).length,
                                    value: v,
                                    "aria-labelledby": O,
                                    "aria-describedby": null != q.savingsLabel ? `${F} ${B}` : B,
                                    onChange: function (e) {
                                        let t = e.currentTarget.value;
                                        if (!/^\d*$/.test(t)) return;
                                        if ("" !== t && Number(t) > 50) {
                                            (P("custom"), N(!0), z(50), c(50));
                                            return;
                                        }
                                        x(t);
                                        let n = Number(t);
                                        V(n) && (P("custom"), N(!0), T(n), c(n));
                                    },
                                    onBlur: function () {
                                        let e = Number(v);
                                        x(String(V(e) ? e : _));
                                    },
                                }),
                                (0, l.jsx)(Y, {
                                    label: U.intl.string(D.default.jhNRIe),
                                    savingsLabel: q.savingsLabel,
                                    selected: "custom" === A,
                                    labelId: O,
                                    savingsId: F,
                                }),
                                (0, l.jsx)(K, {
                                    id: B,
                                    amount: q.total,
                                    currency: r.currency,
                                    selected: "custom" === A,
                                    announce: "custom" === A,
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
var q = n(503698),
    z = n.n(q),
    Q = n(778712),
    $ = n(123292),
    J = n(103557),
    X = n(966327),
    ee = n(7584),
    et = n(427262),
    en = n(390755);
function el(e) {
    let { className: t, giftRecipient: n, isMessageAttached: r, customGiftMessage: a, setCustomGiftMessage: s } = e,
        o = i.useRef(null);
    return (
        i.useEffect(() => {
            r && o.current?.focus();
        }, [r]),
        (0, l.jsx)("div", {
            className: t,
            children: (0, l.jsxs)(u.B, {
                gap: 8,
                children: [
                    (0, l.jsx)(d.E, {
                        variant: "body-md/medium",
                        color: "text-default",
                        children: U.intl.string(U.t.xFn72s),
                    }),
                    (0, l.jsxs)("div", {
                        className: en.Nr,
                        children: [
                            (0, l.jsxs)("div", {
                                className: en.MT,
                                children: [
                                    (0, l.jsx)(X.A, { user: n, size: Q._3.SIZE_24 }),
                                    (0, l.jsxs)("div", {
                                        className: en.rG,
                                        children: [
                                            (0, l.jsx)(d.E, {
                                                variant: "body-md/medium",
                                                color: "text-default",
                                                lineClamp: 1,
                                                children: et.Ay.getName(n),
                                            }),
                                            (0, l.jsx)(d.E, {
                                                variant: "body-md/medium",
                                                color: "text-muted",
                                                lineClamp: 1,
                                                children: et.Ay.getUserTag(n),
                                            }),
                                        ],
                                    }),
                                    r
                                        ? (0, l.jsx)($.Q, {
                                              variant: "critical",
                                              text: U.intl.string(U.t.MhoLHy),
                                              onClick: () => s(void 0),
                                          })
                                        : (0, l.jsx)($.Q, {
                                              text: U.intl.string(U.t.RoS6FI),
                                              onClick: () => s(U.intl.string(U.t.ZkOo1U)),
                                          }),
                                ],
                            }),
                            (0, l.jsx)("div", {
                                className: z()(en.ob, r && en.F8),
                                children: (0, l.jsx)("div", {
                                    className: en.GM,
                                    inert: !r,
                                    children: (0, l.jsx)("div", {
                                        className: en.BK,
                                        children: (0, l.jsx)(J.f, {
                                            label: U.intl.string(U.t.B3miE8),
                                            hideLabel: !0,
                                            value: a ?? "",
                                            onChange: (e) => s(ee.Ay.translateInlineEmojiToSurrogates(e)),
                                            maxLength: 190,
                                            showCharacterCount: !0,
                                            inputRef: o,
                                        }),
                                    }),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        })
    );
}
var ei = n(477421),
    er = n(35587),
    ea = n(511484),
    es = n(735164),
    eo = n(428212);
function eu(e) {
    let {
            price: t,
            currency: n,
            intervalType: i,
            className: r,
            intervalCount: a = 1,
            isPrepaidPaymentSource: s = !1,
        } = e,
        o = (0, A.$g)(t, n),
        u = null;
    return (
        i === w.WT.YEAR
            ? (u = U.intl.format(U.t["3U719t"], { price: o }))
            : i === w.WT.MONTH && 1 === a
              ? (u = U.intl.format(U.t.NkR7BU, { price: o }))
              : i === w.WT.MONTH && a > 1 && (u = U.intl.format(U.t.CNAGg4, { price: o, intervalCount: a })),
        (0, l.jsx)("div", {
            className: z()(eo.S, r),
            "data-testid": `PricePerInterval-${n}`,
            children: null == i || s ? (0, l.jsx)("strong", { children: o }) : u,
        })
    );
}
var ec = n(781949),
    ed = n(968060),
    em = n(274076),
    ep = n(813267),
    eh = n(948388),
    eC = n(652215);
n(26279);
var ef = n(818348),
    eE = n(305828);
function eS(e, t) {
    let { isEligibleForBOGOPromotion: n, hasGiftExpirationContext: l = !1 } = t;
    return null != e && !n && !l;
}
function eg(e, t) {
    let n = U.intl.string(U.t.BYa62u),
        l = U.intl.string(U.t.CDa6Dq),
        i = (() => {
            switch (e.interval) {
                case w.WT.YEAR:
                    return n;
                case w.WT.MONTH:
                default:
                    return l;
            }
        })(),
        r = e.skuId;
    switch (t) {
        case w.pe.TIER_0:
            switch (r) {
                case w.pe.TIER_1:
                    return U.intl.string(U.t.q6mxDS);
                case w.pe.TIER_2:
                    return U.intl.string(U.t.seZVS0);
                default:
                    return i;
            }
        case w.pe.TIER_1:
            switch (r) {
                case w.pe.TIER_0:
                    return U.intl.string(U.t["7+u2zg"]);
                case w.pe.TIER_2:
                    return U.intl.string(U.t.NG2qcc);
                default:
                    return i;
            }
        case w.pe.TIER_2:
            switch (r) {
                case w.pe.TIER_0:
                case w.pe.TIER_1:
                    return U.intl.string(U.t["eB0/w9"]);
                case w.pe.TIER_2:
                    return e.interval === w.WT.MONTH
                        ? U.intl.formatToPlainString(U.t.RqUv86, { numFreeGuildSubscriptions: 2 })
                        : i;
                default:
                    return i;
            }
        default:
            return i;
    }
}
function eI() {
    let { userTrialOffer: e } = (0, C.i)(),
        t = e?.subscriptionTrial,
        { daysCount: n, copy: l } = i.useMemo(
            () =>
                t?.interval === w.WT.DAY
                    ? t?.intervalCount > 7
                        ? { daysCount: 14, copy: U.intl.string(U.t.Z1V2cs) }
                        : { daysCount: 7, copy: U.intl.string(U.t.MI1rHs) }
                    : { daysCount: 30, copy: U.intl.string(U.t["+S5lrV"]) },
            [t],
        );
    return { daysCount: n, copy: l, userTrialOffer: e };
}
function ey(e) {
    let { selectedPlanId: t, priceOptions: n, planOptions: l, subscriptionPeriodEnd: r, showTotal: u } = e,
        {
            selectedSkuId: c,
            setSelectedPlanId: d,
            checkoutPriceOptions: m,
            activeSubscription: f,
        } = (0, h.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            setSelectedPlanId: e.setSelectedPlanId,
            checkoutPriceOptions: e.checkoutPriceOptions,
            activeSubscription: e.activeSubscription,
        })),
        { userTrialOffer: I, isEligibleForTrial: A, discountOffer: P } = (0, C.i)(),
        v = (0, ea.YJ)(P),
        {
            isGift: x,
            giftRecipient: _,
            selectedGiftStyle: T,
            customGiftMessage: j,
            setCustomGiftMessage: O,
            claimableRewards: L,
            setSelectedGiftingPromotionRewards: M,
        } = (0, E.Pv)(),
        k = (0, p.A)(),
        w = (0, h.t4)((e) => e.getIsRecurringGiftCheckout());
    (0, R.r)(w);
    let D = (0, N.kz)(k, x && (0, g.Ik)(_), L);
    a()(void 0 !== f, "should not be undefined");
    let U = (0, b.A)(x ? null : f),
        [G, F] = (0, s.yK)([S.A], () => [null != f ? S.A.get(f.planId) : null, null != t ? S.A.get(t) : null]),
        B = I?.subscriptionTrial,
        H = I?.isReferralTrial === !0,
        W = (0, er.Sq)() && !H,
        V = F ?? k,
        Y = n ?? m;
    a()(null != Y, "Price option has to be set");
    let K = P?.discount?.planIds,
        Z = null != P && l.some((e) => K?.includes(e)) && null != P.discount,
        q = null != v && l.includes(v) ? (0, y.y8)(v, !1, x, Y) : void 0,
        z = null != V ? V.id : void 0,
        Q = null != z && l.includes(z);
    (i.useEffect(() => {
        if (Q) return void d(z, { shouldUpdateQuantity: !1 });
        let e = !x && null != v && l.includes(v) ? v : null;
        if (null == G || x) d(e ?? l[0]);
        else if (null != G) {
            var t;
            let e = ((t = G.id), (U ? l.find((e) => e === t) : void 0) ?? l.find((e) => e !== t));
            null != e && d(e);
        }
    }, [Q, x, l, G, d, z, v, U]),
        i.useEffect(() => {
            D && null != L && L.length > 0 && M(L);
        }, [L, M, D]));
    let { ref: $, ...J } = (0, o._u)(),
        X = V?.id != null ? (0, y.y8)(V.id, !1, x, Y) : void 0,
        { ipCountryCode: ee } = (0, ei.A)(),
        et = "HR" === ee && null != X && X.currency === ef.Yr.EUR,
        en = (0, y.J$)(Y.paymentSourceId),
        el = !x && (Z || (null != B && A && null != r)),
        { copy: es } = eI();
    return {
        skuId: c,
        selectedPlan: V,
        selectedPlanPrice: X,
        premiumSubscriptionPlan: G,
        premiumSubscription: f,
        thePriceOptions: Y,
        shouldShowTrialOrDiscountLayout: el,
        shouldShowHRKEuroWarning: et,
        shouldShowTotalInSubscriptionFlow: !A && !Z && Q && u,
        canContinue: Q,
        isPrepaid: en,
        radioGroupRef: $,
        radioGroupProps: J,
        isGift: x,
        giftRecipient: _,
        customGiftMessage: j,
        setCustomGiftMessage: O,
        selectedGiftStyle: T,
        isEligibleForBOGOPromotion: W,
        hasGiftExpirationContext: U,
        isEligibleForTrial: A,
        userTrialOffer: I,
        trialPeriodCopy: es,
        isPlansEligibleForDiscount: Z,
        discountedPlanRegularPrice: q,
    };
}
function eA(e) {
    let { isPrepaid: t, selectedPlan: n, selectedPlanPrice: i, intervalType: r, className: a } = e;
    return (0, l.jsxs)("div", {
        className: a,
        children: [
            (0, l.jsx)("div", { className: eE.T }),
            (0, l.jsx)(es.Sd, {
                label: U.intl.string(U.t.txajQG),
                value: (0, l.jsx)(eu, {
                    price: i.amount,
                    currency: i.currency,
                    intervalType: r,
                    intervalCount: n.intervalCount,
                    isPrepaidPaymentSource: t,
                }),
                className: eE.M3,
            }),
        ],
    });
}
function eP(e) {
    let {
            giftRecipient: t,
            customGiftMessage: n,
            setCustomGiftMessage: i,
            selectedGiftStyle: r,
            isPrepaid: a,
            canContinue: s,
            selectedPlan: o,
            selectedPlanPrice: d,
            useCompactGiftComponents: m,
            isRecurringGiftEnabled: p,
            quantityPresetsSelector: C,
            showTotal: f,
            switchPlanSelectComponent: E,
            warningComponent: S,
        } = e,
        I = (0, h.t4)((e) => e.hasClearedDefaultGiftMessage);
    function y(e) {
        return (0, l.jsxs)(u.B, {
            gap: 8,
            children: [
                (0, l.jsx)(c.D, {
                    variant: "heading-sm/semibold",
                    color: "text-strong",
                    children: U.intl.string(U.t["3E5hXj"]),
                }),
                e,
            ],
        });
    }
    return null != C
        ? (0, l.jsxs)(l.Fragment, { children: [C, S] })
        : (0, g.Ik)(t)
          ? (0, l.jsxs)("div", {
                className: eE.mh,
                children: [
                    (0, l.jsx)("div", { className: eE.MU, children: null != r && (0, l.jsx)(em.t, {}) }),
                    (0, l.jsxs)("div", {
                        className: eE.Tc,
                        children: [
                            p && null != t && null != i
                                ? (0, l.jsx)(el, {
                                      className: m ? eE.KW : eE.xp,
                                      giftRecipient: t,
                                      isMessageAttached: I && null != n,
                                      customGiftMessage: n,
                                      setCustomGiftMessage: i,
                                  })
                                : (0, l.jsxs)(l.Fragment, {
                                      children: [
                                          (0, l.jsx)(eh.Z, { className: m ? eE.KW : void 0, giftRecipient: t }),
                                          (function () {
                                              if ((0, g.lo)(t) === g.tB.CUSTOM_MESSAGE_EMOJI_SOUNDBOARD && null != i)
                                                  return (0, l.jsx)(ed.A, {
                                                      className: eE.iX,
                                                      innerClassName: eE.pt,
                                                      onTextChange: (e) => i(e),
                                                      pendingText: n,
                                                      currentText: n,
                                                  });
                                          })(),
                                      ],
                                  }),
                            y(E),
                            S,
                        ],
                    }),
                ],
            })
          : (0, l.jsxs)("div", {
                className: eE.Du,
                children: [
                    (0, l.jsx)(eh.Z, { className: m ? eE.KW : void 0, giftRecipient: t }),
                    y(E),
                    s &&
                        f &&
                        null != o &&
                        null != d &&
                        (0, l.jsx)(eA, { selectedPlan: o, selectedPlanPrice: d, intervalType: null, isPrepaid: a }),
                    S,
                ],
            });
}
function ev(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        l = !n && null != e && e.planId === t,
        i =
            l ||
            (t === w.gD.PREMIUM_MONTH_TIER_2 &&
                null != e &&
                [w.gD.PREMIUM_YEAR_TIER_0, w.gD.PREMIUM_YEAR_TIER_1].includes(e.planId));
    return { isCurrentPlan: l, disabled: i };
}
function ex(e) {
    let {
            isPrepaid: t,
            planOptions: n,
            radioGroupRef: r,
            selectedPlan: a,
            radioGroupProps: s,
            shouldShowTrialOrDiscountLayout: o,
            thePriceOptions: u,
            isPlansEligibleForDiscount: c,
            isEligibleForTrial: d,
            isRecurringGiftEnabled: m,
        } = e,
        { currentPremiumSubscriptionForCheckout: p } = (0, h.t4)((e) => ({
            currentPremiumSubscriptionForCheckout: e.isGift ? null : e.activeSubscription,
        })),
        C = (0, b.A)(p),
        { onKeyDown: f, ...E } = s,
        S = i.useCallback(
            (e) => {
                var t;
                if (!m) return void f(e);
                let n =
                        (t = e.key) === O.dh.ARROW_DOWN || t === O.dh.ARROW_RIGHT
                            ? 1
                            : t === O.dh.ARROW_UP || t === O.dh.ARROW_LEFT
                              ? -1
                              : 0,
                    l = e.key === O.dh.SPACE || e.key === O.dh.ENTER;
                if (0 === n && (!l || e.repeat)) return;
                let i = e.currentTarget,
                    r = e.target.closest('[role="radio"]'),
                    a = Array.from(i.querySelectorAll('[role="radio"]')),
                    s = null != r ? a.indexOf(r) : -1;
                s < 0 ||
                    (e.preventDefault(),
                    e.stopPropagation(),
                    a[(s + n + a.length) % a.length].click(),
                    requestAnimationFrame(() => i.querySelector('[role="radio"][aria-checked="true"]')?.focus()));
            },
            [m, f],
        ),
        g = i.useMemo(
            () =>
                n.map((n) => {
                    let { isCurrentPlan: i, disabled: r } = ev(p, n, C);
                    return (0, l.jsx)(
                        ep.Ay,
                        {
                            planId: n,
                            selected: a?.id === n,
                            isCurrentPlan: i,
                            disabled: e.disabled || r,
                            premiumSubscription: p,
                            isPrepaid: t,
                            priceOptions: u,
                            shouldShowTrialOrDiscountLayout: o,
                            isEligibleForDiscount: c,
                            isEligibleForTrial: d,
                            isRecurringGiftEnabled: m,
                        },
                        n,
                    );
                }),
            [e.disabled, n, a, p, C, t, u, o, c, d, m],
        );
    return (0, l.jsx)("div", {
        ref: r,
        ...E,
        "aria-label": m ? U.intl.string(U.t["3E5hXj"]) : void 0,
        onKeyDown: S,
        children: g,
    });
}
function e_(e, t) {
    let { subscriptionPeriodEnd: n, trialPeriodCopy: l } = t,
        i = e?.isReferralTrial === !0;
    return null == n
        ? null
        : i
          ? U.intl.format(U.t.nG95hA, { endDate: n })
          : U.intl.format(U.t.s4E7kb, { trialEnd: n, trialPeriod: l });
}
function eT(e) {
    let { shouldShowHRKEuroWarning: t, selectedPlanPrice: n } = e;
    return t && null != n
        ? (0, l.jsx)(m.A, {
              message: U.intl.formatToPlainString(U.t["9hnZoK"], {
                  kunaPriceWithCurrency: (0, A.$g)(7.5345 * n.amount, ef.Yr.HRK),
              }),
          })
        : null;
}
function eb() {
    let e = (0, v.p)("StatefulUnifiedCheckoutPremiumPlanSelect");
    return (0, l.jsx)(m.A, {
        message: e
            ? U.intl.string(U.t.jHqrJW)
            : U.intl.format(U.t.Om31w8, { documentationLink: I.A.getArticleURL(eC.MVz.LOCALIZED_PRICING) }),
    });
}
function eN(e) {
    let {
        selectedPlan: t,
        selectedPlanPrice: n,
        isPrepaid: i,
        shouldShowHRKEuroWarning: r,
        shouldShowTrialOrDiscountLayout: a,
        showTotal: s,
        shouldShowTotalInSubscriptionFlow: o,
        previewTotalSectionClassName: u,
    } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            o &&
                null != t &&
                null != n &&
                (0, l.jsx)(eA, {
                    className: u,
                    selectedPlan: t,
                    selectedPlanPrice: n,
                    intervalType: t.interval,
                    isPrepaid: i,
                }),
            eT({ shouldShowHRKEuroWarning: r, selectedPlanPrice: n }),
            !a && s && (0, l.jsx)(eb, {}),
        ],
    });
}
function ej(e) {
    let {
            disabled: t,
            selectedPlanId: n,
            planGroup: r,
            priceOptions: a,
            planOptions: s,
            subscriptionPeriodEnd: o,
            showTotal: u = !0,
            useCompactGiftComponents: m,
        } = e,
        {
            skuId: p,
            selectedPlan: C,
            premiumSubscription: S,
            premiumSubscriptionPlan: g,
            isEligibleForBOGOPromotion: I,
            hasGiftExpirationContext: y,
            isGift: v,
            thePriceOptions: b,
            isEligibleForTrial: N,
            giftRecipient: R,
            customGiftMessage: O,
            setCustomGiftMessage: L,
            selectedGiftStyle: M,
            isPlansEligibleForDiscount: k,
            discountedPlanRegularPrice: D,
            userTrialOffer: G,
            shouldShowTrialOrDiscountLayout: F,
            isPrepaid: B,
            radioGroupRef: H,
            radioGroupProps: W,
            selectedPlanPrice: V,
            shouldShowHRKEuroWarning: Y,
            shouldShowTotalInSubscriptionFlow: K,
            canContinue: q,
            trialPeriodCopy: z,
        } = ey({ selectedPlanId: n, priceOptions: a, planOptions: s, subscriptionPeriodEnd: o, showTotal: u }),
        { discountAmountOff: Q, applicablePlan: $, discountOffer: J } = (0, h.t4)((e) => e.premiumDiscountInfo),
        X = (0, x.Cu)({ isGift: v, giftRecipient: R, planOptions: s }),
        ee = T.A.useConfig({ location: "PremiumSwitchPlanSelectBody" }, { autoTrackExposure: X }),
        et = X && ee;
    !(function (e) {
        let { hasClearedDefaultGiftMessage: t, setHasClearedDefaultGiftMessage: n } = (0, h.t4)((e) => ({
                hasClearedDefaultGiftMessage: e.hasClearedDefaultGiftMessage,
                setHasClearedDefaultGiftMessage: e.setHasClearedDefaultGiftMessage,
            })),
            { setCustomGiftMessage: l } = (0, E.Pv)();
        i.useEffect(() => {
            e && !t && (n(!0), l?.(void 0));
        }, [t, e, l, n]);
    })(et);
    let en = (0, P.ds)(),
        { enabled: el } = _.A.useConfig({ location: "PremiumSwitchPlanSelectBody" }),
        ei = (0, j.MW)({ isGift: v, giftRecipient: R, selectedPlanId: C?.id });
    function er() {
        return (0, l.jsx)(ex, {
            disabled: t,
            planOptions: s,
            radioGroupRef: H,
            radioGroupProps: W,
            isGift: v,
            isPrepaid: B,
            premiumSubscription: S,
            selectedPlan: C,
            thePriceOptions: b,
            shouldShowTrialOrDiscountLayout: F,
            isEligibleForTrial: N,
            isPlansEligibleForDiscount: k,
            isRecurringGiftEnabled: et,
        });
    }
    let { showFractionalPremiumBanner: ea, fractionalPremiumInfo: es } = (0, f._V)({
        premiumSubscription: S,
        selectedPlanId: n,
        planGroup: r,
        isGift: v,
        fractionalPremiumInfoArgs: { forceFetch: !1, excludeReverseTrial: !1, excludeReverseTrialFromCountdown: !0 },
    });
    if (v)
        return (0, l.jsx)(eP, {
            giftRecipient: R,
            customGiftMessage: O,
            setCustomGiftMessage: L,
            selectedGiftStyle: M,
            isPrepaid: B,
            canContinue: q,
            selectedPlan: C,
            selectedPlanPrice: V,
            useCompactGiftComponents: m,
            isRecurringGiftEnabled: et,
            quantityPresetsSelector:
                ei && el && null != C && null != V
                    ? (0, l.jsx)(Z, { selectedPlanId: C.id, planOptions: s, unitPrice: V })
                    : null,
            showTotal: u,
            switchPlanSelectComponent: er(),
            warningComponent: eT({ shouldShowHRKEuroWarning: Y, selectedPlanPrice: V }),
        });
    let eo = !(N && ea && !en),
        eu = eS(g, { isEligibleForBOGOPromotion: I, hasGiftExpirationContext: y });
    return (0, l.jsxs)("div", {
        children: [
            ea &&
                !en &&
                (0, l.jsx)(ec.vi, {
                    fractionalPremiumInfo: es,
                    enablePremiumBrandRefresh: !0,
                    variant: N ? ec.uA.TRIAL : void 0,
                    trialPeriod: N ? z : void 0,
                    trialEnd: N ? o : void 0,
                }),
            eu &&
                !ea &&
                (0, l.jsx)(d.E, {
                    variant: "body-md/medium",
                    color: "interactive-text-default",
                    className: eE.G3,
                    children: eg(g, p),
                }),
            eo &&
                (function (e, t, i) {
                    if (!F)
                        return (0, l.jsx)(c.D, {
                            variant: "heading-sm/semibold",
                            color: "text-strong",
                            className: eE.VZ,
                            children: U.intl.string(U.t.a19jpU),
                        });
                    if (t)
                        return (0, l.jsxs)("div", {
                            children: [
                                (0, l.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    className: eE.Tz,
                                    children: e_(e, { subscriptionPeriodEnd: o, trialPeriodCopy: z }),
                                }),
                                (0, l.jsx)("hr", { className: eE.RA }),
                            ],
                        });
                    if (i && null != Q && null != D && null != $ && n === $) {
                        let e = C?.interval === w.WT.YEAR,
                            t = (0, A.$g)(D.amount - Q, D.currency),
                            n = (0, A.$g)(D.amount, D.currency);
                        return (0, l.jsxs)("div", {
                            children: [
                                (0, l.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    className: eE.Tz,
                                    children: e
                                        ? U.intl.format(U.t.ofweWu, {
                                              numYears: J?.discount.intervalCount ?? "",
                                              discountedPrice: t,
                                              regularPrice: n,
                                          })
                                        : U.intl.format(U.t["nG7g/E"], {
                                              numMonths: J?.discount.intervalCount ?? "",
                                              discountedPrice: t,
                                              regularPrice: n,
                                          }),
                                }),
                                (0, l.jsx)("hr", { className: eE.RA }),
                            ],
                        });
                    }
                })(G, N, k),
            er(),
            eN({
                selectedPlan: C,
                selectedPlanPrice: V,
                isPrepaid: B,
                shouldShowHRKEuroWarning: Y,
                shouldShowTrialOrDiscountLayout: F,
                showTotal: u,
                shouldShowTotalInSubscriptionFlow: K,
            }),
        ],
    });
}
