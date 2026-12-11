n.d(t, { r6: () => eu, MR: () => er, oK: () => eo, Rf: () => ea });
var l,
    i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    o = n(855986),
    u = n(331322),
    c = n(462887),
    d = n(534514),
    m = n(834730),
    p = n(315629),
    h = n(736653),
    C = n(287809),
    f = n(166403),
    E = n(927578),
    S = n(580630),
    g = n(526292),
    I = n(517352),
    y = n(805251),
    A = n(406810),
    v = n(418200),
    P = n(421108),
    x = n(240248),
    _ = n(807098),
    T = n(412260),
    b = n(860300),
    N = n(531536),
    j = n(146587),
    R = n(951321);
function O() {
    let { claimableRewards: e } = (0, v.Pv)(),
        { enabled: t } = b.J.useConfig({ location: "PremiumBrandRefreshGiftPromotionElement" }),
        n = (0, o.bG)(
            [T.A],
            () => T.A.getMarketingComponentBySurface(I.oW.GIFT_PLAN_SELECTION_CARD_BANNER)?.surface ?? null,
        ),
        l = (0, _.T)(n?.avatarAsset),
        r = (0, o.bG)([T.A], () => T.A.getGiftPromotion()),
        a = (0, P.dA)(r?.endDate, t);
    return null == n || null == e || 0 === e.length
        ? null
        : (0, i.jsx)(L, {
              rewardImageUrl: l,
              countdownText: a,
              header: (0, x.uJ)(n.header) ? j.intl.string(j.t.OEtqpm) : n.header,
              body: (0, x.uJ)(n.desktopBody)
                  ? j.intl.formatToPlainString(j.t["2h5M+X"], { availableCount: e.length })
                  : n.desktopBody,
          });
}
function L(e) {
    let { rewardImageUrl: t, countdownText: n, header: l, body: r } = e;
    return (0, i.jsx)("div", {
        className: R.KE,
        "data-panel-banner": "true",
        children: (0, i.jsx)(N.W, {
            image: null != t ? (0, i.jsx)("img", { className: R.L8, alt: "", src: t }) : void 0,
            badge:
                null != n
                    ? (0, i.jsx)(y.E, { type: { text: n.toUpperCase() }, variant: "primary", icon: A.ClockIcon })
                    : void 0,
            textGroupClassName: R.RI,
            title: (0, i.jsx)(m.E, { variant: "body-md/medium", color: "text-default", children: l }),
            body: (0, i.jsx)(m.E, { variant: "body-sm/medium", color: "text-muted", children: r }),
        }),
    });
}
var M = n(887257),
    k = n(423814),
    w = n(77528),
    D = n(35587),
    U = n(511484),
    G = n(774774),
    F = n(289873),
    B = n(626584),
    H = n(97352),
    W = n(682901),
    V = n(707328),
    Y = n(12260),
    K = n(658859);
let Z = new B.A("PremiumGroupPrice.tsx"),
    q = (0, i.jsx)(F.y, { type: F.y.Type.PULSING_ELLIPSIS, className: K.xB }),
    z = function (e) {
        let t,
            { isGift: n = !1, priceOptions: l } = e,
            r = (0, o.bG)([H.A], () => H.A.get(W.gD.PREMIUM_GROUP_MONTH)),
            a = (0, c.q)((0, h.Ay)());
        if (null == r) return q;
        try {
            t = (0, E.sS)(r, l, !1, n, !1);
        } catch {
            return (Z.warn(`No price available for plan ${r.id} in currency ${l?.currency ?? "unknown"}`), q);
        }
        let s = W.WT.MONTH;
        return (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    children: [
                        (0, i.jsx)(m.E, {
                            variant: "heading-xxl/semibold",
                            color: a ? "text-strong" : "text-overlay-light",
                            tag: "span",
                            children: t,
                        }),
                        (0, i.jsxs)(m.E, {
                            variant: "body-xs/medium",
                            tag: "span",
                            color: "text-muted",
                            children: ["/", (0, E.FJ)(s)],
                        }),
                    ],
                }),
                (0, i.jsx)(d.D, {
                    variant: "heading-sm/semibold",
                    color: "text-muted",
                    children: j.intl.string(V.default["R+dzZw"]),
                }),
                (0, i.jsx)("hr", { className: Y.y }),
            ],
        });
    };
var $ = n(795269),
    Q = n(926239),
    J = n(824069),
    X = n(222719),
    ee = n(174788),
    et = n(232266),
    en = n(243002),
    el = n(241988);
function ei(e) {
    let { children: t, footer: n } = e;
    return null == n
        ? (0, i.jsx)(u.B, { direction: "vertical", gap: 0, className: ee.tierCardStack, children: t })
        : (0, i.jsxs)(u.B, {
              direction: "vertical",
              justify: "space-between",
              gap: 0,
              className: ee.tierCardStack,
              children: [
                  (0, i.jsx)(u.B, { direction: "vertical", gap: 0, className: ee.tierCardStackContent, children: t }),
                  (0, i.jsx)("div", { className: ee.footer, children: n }),
              ],
          });
}
function er(e) {
    let {
            ctaButton: t,
            showYearlyPrice: n,
            className: l,
            isGift: r = !1,
            priceOptions: a,
            isApplicationHome: u = !1,
            useShortTitle: m = !1,
        } = e,
        p = (0, o.bG)([f.A], () => f.A.getPremiumTypeSubscription()),
        E = (0, o.bG)([C.default], () => C.default.getCurrentUser()),
        S = (0, w.V)(),
        g = S?.subscriptionTrial?.skuId,
        I = p?.hasActiveTrial ? E?.premiumType : null,
        y = (0, G.Lj)(I, g),
        A = null != y,
        v = (0, c.q)((0, h.Ay)()),
        P = m ? j.intl.string(j.t.tUbSDK) : j.intl.string(j.t["t9uG/o"]),
        x = (0, i.jsxs)(ei, {
            footer: t,
            children: [
                A && (0, i.jsx)($.R, { text: y, className: ee.pill }),
                (0, i.jsx)(d.D, {
                    variant: "nitro-md",
                    color: v ? "text-strong" : "text-overlay-light",
                    className: ee.cardTitle,
                    children: P,
                }),
                (0, i.jsx)(X.A, {
                    isGift: r,
                    premiumTier: W.PremiumTypes.TIER_0,
                    offerType: W.Vk.PREMIUM_TRIAL,
                    offerTierMatchesCard: g === W.pe.TIER_0,
                    showYearlyPrice: n,
                    priceOptions: a,
                    enablePremiumBrandRefresh: !0,
                    headingVariant: "body-md/medium",
                    headingColor: "text-strong",
                    headerClassName: ee.priceHeader,
                }),
                (0, i.jsx)("hr", { className: ee.divider }),
                (0, i.jsx)(Q.nH, { enablePremiumBrandRefresh: !0, isApplicationHome: u, showEclairUploadLimit: !r }),
            ],
        }),
        _ = s()(ee.card, ee.tier0, l, { [ee.pillMargin]: !u && A });
    return (0, i.jsx)("div", { className: _, children: x });
}
var ea =
    (((l = {}).IN_CARD = "inCard"),
    (l.OUTER_CORNER = "outerCorner"),
    (l.INSIDE_CORNER = "insideCorner"),
    (l.GIFT_SELECTION_MODAL = "giftSelectionModal"),
    l);
function es(e) {
    let { discountOffer: t, priceOptions: n, isGift: l, narrowLayout: a = !1 } = e,
        s = (0, U.N1)(W.gD.PREMIUM_YEAR_TIER_2),
        o = r.useMemo(() => {
            try {
                let e = (0, E.y8)(W.gD.PREMIUM_YEAR_TIER_2, !1, l, n);
                return (0, S.$g)(e.amount, e.currency);
            } catch {
                return null;
            }
        }, [l, n]);
    return null == s || null == o
        ? null
        : (0, i.jsxs)("div", {
              className: ee.annualDiscountBanner,
              children: [
                  (0, i.jsxs)("div", {
                      className: ee.annualDiscountBannerText,
                      children: [
                          (0, i.jsx)(m.E, {
                              variant: a ? "body-sm/semibold" : "body-md/semibold",
                              color: "text-overlay-light",
                              children: j.intl.format(j.t["TCFNZ/"], { discountedPrice: s }),
                          }),
                          (0, i.jsx)(m.E, {
                              variant: a ? "body-xs/normal" : "body-sm/normal",
                              children: j.intl.format(j.t.aUTlph, { regularPrice: o }),
                          }),
                      ],
                  }),
                  (0, i.jsx)($.R, { text: j.intl.formatToPlainString(j.t.v5WSns, { percent: t.discount.amount }) }),
              ],
          });
}
function eo(e) {
    let {
            ctaButton: t,
            showYearlyPrice: n,
            featureSet: l = Q.Nz.DEFAULT,
            className: r,
            isGift: a = !1,
            isModal: u = !1,
            priceOptions: m,
            showPromotionalGiftBanner: E = !1,
            wumpusPosition: S = "inCard",
            isApplicationHome: I = !1,
            showWumpus: y = !0,
            showPill: A = !0,
            narrowLayout: v = !1,
        } = e,
        P = (0, o.bG)([f.A], () => f.A.getPremiumTypeSubscription()),
        x = (0, o.bG)([C.default], () => C.default.getCurrentUser()),
        _ = (0, w.V)(),
        T = _?.subscriptionTrial?.skuId,
        b = P?.hasActiveTrial ? x?.premiumType : null,
        N = P?.planIdFromItems === W.gD.PREMIUM_YEAR_TIER_2,
        R = (0, k.O)(),
        L = (0, g.k5)(),
        { showsActiveDiscount: F } = (0, M.k)(),
        B = null != T || null != b ? W.Vk.PREMIUM_TRIAL : null != R || L ? W.Vk.PREMIUM_DISCOUNT : null,
        H = (0, c.q)((0, h.Ay)()),
        V = !a && null != R && (0, U.hm)(R),
        Y = !a && F && N && B === W.Vk.PREMIUM_DISCOUNT,
        K = (0, G.rm)(L, b, a ? null : R, _, T),
        Z = (0, D.Sq)() && !a && null == B,
        q = null != t || E ? (0, i.jsxs)(i.Fragment, { children: [t, E && (0, i.jsx)(O, {})] }) : null,
        z = u && !a,
        er = (0, i.jsxs)(ei, {
            footer: q,
            children: [
                y &&
                    !Y &&
                    (0, i.jsx)(function () {
                        return (0, i.jsxs)(i.Fragment, {
                            children: [
                                !V &&
                                    (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)("img", { src: en, alt: "", className: s()(ee.bigCloud, ee[S]) }),
                                            (0, i.jsx)("img", {
                                                src: et,
                                                alt: "",
                                                className: s()(ee.smallCloud, ee[S]),
                                            }),
                                        ],
                                    }),
                                (!V || null != t) &&
                                    (0, i.jsx)("img", {
                                        src: el,
                                        alt: "",
                                        className: s()(ee.wumpus, ee[S], { [ee.withAnnualDiscountBanner]: V }),
                                    }),
                            ],
                        });
                    }, {}),
                A &&
                    !V &&
                    (0, i.jsx)($.R, {
                        text:
                            K ??
                            (Z
                                ? j.intl.formatToPlainString(j.t["4SEnCZ"], { months: 1 })
                                : j.intl.string(j.t["6bEcYr"])),
                        className: ee.pill,
                    }),
                (0, i.jsx)(d.D, {
                    variant: "nitro-md",
                    color: H ? "text-strong" : "text-overlay-light",
                    className: ee.cardTitle,
                    children: j.intl.string(j.t.lG6a5x),
                }),
                (0, i.jsx)(X.A, {
                    isGift: a,
                    premiumTier: W.PremiumTypes.TIER_2,
                    offerType: B,
                    offerTierMatchesCard: T === W.pe.TIER_2 || (0, U.U9)(R, W.pe.TIER_2),
                    showYearlyPrice: n && !V,
                    priceOptions: m,
                    enablePremiumBrandRefresh: !0,
                    headingVariant: "body-md/medium",
                    headingColor: "text-strong",
                    headerClassName: ee.priceHeader,
                }),
                V
                    ? (0, i.jsx)(es, { discountOffer: R, priceOptions: m, isGift: a, narrowLayout: v })
                    : (0, i.jsx)("hr", { className: ee.divider }),
                (0, i.jsx)(Q.ZP, {
                    featureSet: l,
                    isModal: u,
                    isGift: a,
                    enablePremiumBrandRefresh: !0,
                    isApplicationHome: I,
                    firstFeatureItemClassName:
                        V || ("inCard" !== S && "giftSelectionModal" !== S) ? void 0 : ee.firstFeatureItemContainer,
                }),
                z && (0, i.jsx)(J.K, {}),
            ],
        }),
        ea = s()(ee.card, r, { [ee.withGiftBanner]: E });
    return (0, i.jsx)(p.h, { color: "nitro-pink", className: ea, children: er });
}
function eu(e) {
    let { className: t, ctaButton: n, isApplicationHome: l, priceOptions: r } = e,
        a = (0, c.q)((0, h.Ay)()),
        o = (0, i.jsxs)(ei, {
            footer: n,
            children: [
                (0, i.jsxs)("div", {
                    className: ee.cardHeader,
                    children: [
                        (0, i.jsx)(d.D, {
                            variant: "nitro-md",
                            color: a ? "text-strong" : "text-overlay-light",
                            className: ee.cardTitle,
                            children: j.intl.string(V.default.eSKiXk),
                        }),
                        (0, i.jsx)($.R, { text: j.intl.string(j.t.oW0eUd), className: ee.betaPill }),
                    ],
                }),
                (0, i.jsx)(z, { priceOptions: r }),
                (0, i.jsx)(Q.Lg, { isApplicationHome: l }),
            ],
        });
    return (0, i.jsx)("div", { className: s()(ee.card, ee.borderGradient, t), children: o });
}
