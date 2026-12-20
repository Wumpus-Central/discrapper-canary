var l = n(477900),
    i = n(582128),
    r = n(855986),
    a = n(935462),
    s = n(20742),
    o = n(883645),
    u = n(427675),
    c = n(580133),
    d = n(682689),
    m = n(602787),
    p = n(242874),
    h = n(573359),
    f = n(163074),
    C = n(742655),
    g = n(372089),
    E = n(892349),
    S = n(35587),
    I = n(635676),
    y = n(683166),
    A = n(45938),
    v = n(927578),
    P = n(418200),
    x = n(166532),
    _ = n(652215),
    T = n(682901),
    b = n(146587),
    N = n(299960),
    j = n(896314),
    R = n(116956),
    O = n(711729);
function M(e) {
    let { onClose: t } = e,
        {
            selectedSkuId: n,
            selectedPlanId: c,
            purchaseState: S,
            quantity: M,
        } = (0, d.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            selectedPlanId: e.selectedPlanId,
            purchaseState: e.purchaseState,
            quantity: e.quantity,
        })),
        L = (0, r.bG)([h.A], () => h.A.isDisplayingWowMomentConfirmation),
        { isPremium: k, isPremiumGroupPurchase: w, isEligibleForTrial: D, isEligibleForDiscount: U } = (0, m.i)(),
        G = (0, u.S3)(),
        F = (0, o.s2)(),
        { isGift: B, selectedGiftStyle: H, giftRecipient: W } = (0, P.Pv)(),
        V = (0, E.p)("PremiumUnifiedCheckoutCustomHeader"),
        { enabled: Y } = f.A.useConfig({ location: "PremiumUnifiedCheckoutCustomHeader" }),
        K = G?.productLine === _.EZt.COLLECTIBLES,
        Z = G?.productLine === _.EZt.SOCIAL_LAYER_GAME_ITEM,
        q = F === x.pn.CONFIRM && Y && (0, C.MW)({ isGift: B, giftRecipient: W, selectedPlanId: c }),
        z = (0, g.J)({ location: "PremiumUnifiedCheckoutCustomHeader", trackExposure: !1 }),
        $ = F === x.pn.CONFIRM && z,
        Q = B && (0, A.Ik)(W) && F === x.pn.CONFIRM && null != H && !K && !Z,
        J = [x.pn.SKU_SELECT, x.pn.SELECT_FREE_SKU],
        X = null != F && !J.includes(F) && null != n,
        ee = i.useCallback(() => t(!1), [t]);
    return i.useMemo(() => {
        if (null == F) return;
        let e = null;
        return (
            q
                ? (e = (0, l.jsx)(s.rQ, {
                      alignCenter: !0,
                      gradientColor: "nitro-pink",
                      graphic: { type: "image", src: O.A, aspectRatio: "16/9" },
                      title: b.intl.formatToPlainString(j.default["7Zw7AB"], { giftCount: M }),
                      titleTextVariant: "heading-xl/semibold",
                      subtitle: b.intl.format(j.default.geFoof, {
                          giftCount: M,
                          skuName: null != c ? (0, v.RH)(c) : "",
                      }),
                  }))
                : $
                  ? (e = (0, l.jsx)(s.rQ, {
                        alignCenter: !0,
                        gradientColor: "blue",
                        graphic: { type: "image", src: O.A, aspectRatio: "16/9" },
                        title: b.intl.formatToPlainString(N.default.qDxWRO, { count: M }),
                        titleTextVariant: "heading-xl/semibold",
                    }))
                  : Q
                    ? (e = (0, l.jsxs)("div", {
                          className: R.kL,
                          children: [
                              (0, l.jsx)("div", {
                                  "aria-hidden": !0,
                                  style: { display: "contents" },
                                  children: (0, l.jsx)(I.A, {
                                      defaultAnimationState: p.oA.LOOP,
                                      giftStyle: H,
                                      className: R.qq,
                                  }),
                              }),
                              (0, l.jsx)(a.s_, { onClick: ee, className: R.b, "data-migration-pending": !0 }),
                          ],
                      }))
                    : V
                      ? (e = (0, l.jsx)(s.rQ, { gradientColor: "nitro-pink", title: b.intl.string(b.t["7YWj6+"]) }))
                      : X &&
                        (e =
                            n in T.WN
                                ? (0, l.jsx)(y.A, {
                                      currentStep: F ?? void 0,
                                      purchaseState: S,
                                      premiumType: T.WN[n],
                                      onClose: ee,
                                      showTrialBadge: D,
                                      showDiscountBadge: U,
                                      isGift: B,
                                      giftRecipient: W,
                                      isEligibleForTrial: D,
                                      enablePremiumBrandRefresh: k,
                                      isDisplayingWowMomentConfirmation: L,
                                      isPremiumGroupPurchase: w,
                                  })
                                : (0, l.jsx)(s.rQ, { title: b.intl.string(b.t.q9EGps) })),
            e
        );
    }, [H, ee, S, n, F, D, U, M, c, q, $, Q, V, X, B, W, k, L, w]);
}
function L(e) {
    let { premiumDiscountPercent: t, isPremiumDiscountAppliedToCheckoutInvoice: n } = (0, d.t4)((e) => ({
            premiumDiscountPercent: e.get("premiumDiscountPercent"),
            isPremiumDiscountAppliedToCheckoutInvoice: e.get("isPremiumDiscountAppliedToCheckoutInvoice"),
            selectedPlanId: e.selectedPlanId,
        })),
        { isPremiumGroupPurchase: l, isEligibleForTrial: r, isEligibleForDiscount: a } = (0, m.i)(),
        s = (0, S.Sq)();
    return i.useMemo(() => {
        let i, o;
        return (l
            ? (o = "beta")
            : r
              ? (o = "trial")
              : (a || s) &&
                (n && null != t && (i = b.intl.formatToPlainString(b.t.iiLbvu, { percent: t })), (o = "promo")),
        null != e)
            ? e
            : null != i
              ? { headerBadgeText: i }
              : { headerBadgePreset: o };
    }, [e, l, r, a, s, t, n]);
}
function k() {
    let e = L();
    return (0, l.jsx)(c.f, { headerBadgeConfig: e });
}
n.d(
    t,
    {},
    {
        Fe: L,
        kc: function (e) {
            let { isGift: t } = (0, P.Pv)();
            return e.step !== x.pn.PLAN_SELECT || t ? (0, l.jsx)(M, { ...e }) : (0, l.jsx)(k, {});
        },
    },
);
