n.d(e, { A: () => tR });
var i = n(477900),
    a = n(582128),
    r = n(503698),
    l = n.n(r),
    s = n(115560),
    o = n(612324),
    d = n(575593),
    c = n(334279),
    u = n(890856),
    x = n(825484),
    I = n(444927),
    k = n(793574),
    p = n(688810),
    C = n(713517),
    b = n(857512),
    m = n(161918),
    f = n(503089),
    g = n(818296),
    T = n(682301),
    v = n(777829),
    j = n(859587),
    A = n(918838),
    P = n(664749),
    y = n(536572),
    S = n(268959),
    h = n(387945),
    L = n(601938),
    E = n(140877),
    N = n(164636),
    _ = n(43990),
    R = n(44120),
    O = n(465794),
    H = n(757036),
    U = n(206835),
    V = n(106799),
    w = n(652165),
    D = n(287809),
    Y = n(927578),
    B = n(580630),
    M = n(969935),
    W = n(4227),
    F = n(298072),
    $ = n(993408),
    q = n(450481),
    K = n(740076),
    z = n(466459),
    G = n(623373),
    Q = n(314458),
    J = n(561769),
    Z = n(766172),
    X = n(57020),
    tt = n(61750),
    te = n(758836),
    tn = n(682901),
    ti = n(818348),
    ta = n(146587),
    tr = n(508672);
function tl(t) {
    let {
            product: e,
            cardRef: n,
            hasShopDiscount: a,
            analyticsLocations: r,
            selectedVariantIndex: l,
            fiatPrice: s,
            text: o,
            onTrackClick: d,
            productLabel: c,
            tabIndex: u,
        } = t,
        x = null != s ? (0, B.$g)(s.amount, s.currency) : (0, $.R8)(e, a, !1),
        I = (0, b.uM)()?.sessionId,
        k = o ?? ta.intl.formatToPlainString(ta.t["cNSL/j"], { price: x });
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(),
                d?.(te.sH.BUY_WITH_FIAT),
                (0, R.A)({
                    skuId: (0, Z.Y)({ product: e, selectedVariantIndex: l }),
                    returnRef: n,
                    analyticsLocations: r,
                    discoverySessionId: I,
                }));
        },
        text: k,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: k, productLabel: c }),
        fullWidth: !0,
        tabIndex: u,
    });
}
function ts(t) {
    let { text: e, onTrackClick: n, productLabel: a, tabIndex: r } = t,
        l = e ?? ta.intl.string(ta.t.sEAnVH);
    return (0, i.jsx)(O.A, {
        subscriptionTier: tn.pe.TIER_2,
        fullWidth: !0,
        buttonTextOverride: l,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: l, productLabel: a }),
        onClick: (t) => {
            (t.stopPropagation(), n?.(te.sH.UNLOCK_WITH_NITRO));
        },
        tabIndex: r,
    });
}
function to(t) {
    let { handlePreviewButtonClick: e, text: n, onTrackClick: a, productLabel: r, tabIndex: l } = t,
        s = n ?? ta.intl.string(ta.t.FdGl5A);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), a?.(te.sH.VIEW_DETAILS), e(t));
        },
        text: s,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: s, productLabel: r }),
        fullWidth: !0,
        tabIndex: l,
    });
}
function td(t) {
    let { handleUseNow: e, isApplying: n, text: a, onTrackClick: r, productLabel: l, tabIndex: s } = t,
        o = a ?? ta.intl.string(ta.t.MAS7uK);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), r?.(te.sH.USE_NOW), e());
        },
        loading: n,
        text: o,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: o, productLabel: l }),
        fullWidth: !0,
        tabIndex: s,
    });
}
function tc(t) {
    let { text: e, onTrackClick: n, productLabel: a, tabIndex: r } = t,
        l = (0, U.A)(),
        s = e ?? ta.intl.string(ta.t["2p2aYz"]);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), n?.(te.sH.EDIT_PROFILE), l());
        },
        text: s,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: s, productLabel: a }),
        fullWidth: !0,
        tabIndex: r,
    });
}
function tu(t) {
    let { skuId: e, onClick: n, text: a, productLabel: r, tabIndex: l } = t,
        s = a ?? ta.intl.string(ta.t.FdGl5A);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), n(e));
        },
        text: s,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: s, productLabel: r }),
        fullWidth: !0,
        tabIndex: l,
    });
}
function tx(t) {
    let {
            product: e,
            isClaimPremiumProductDisabled: n,
            isClaiming: a,
            analyticsLocations: r,
            text: l,
            onClickAnalytics: s,
            onTrackClick: o,
            productLabel: d,
            tabIndex: c,
        } = t,
        u = l ?? ta.intl.string(ta.t.zp6caO);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(),
                (async function () {
                    (s?.("claim premium product button"),
                        o?.(te.sH.ADD_TO_COLLECTION),
                        await (0, M.iJ)(e.skuId),
                        (0, tt.A)({ product: e, analyticsLocations: r, purchaseType: te.gs.PREMIUM_PURCHASE }));
                })());
        },
        disabled: n,
        loading: a,
        loadingStartedLabel: ta.intl.string(ta.t["TYw+9s"]),
        loadingFinishedLabel: ta.intl.string(ta.t.Pg1UP5),
        text: u,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: u, productLabel: d }),
        fullWidth: !0,
        tabIndex: c,
    });
}
function tI(t) {
    let {
            product: e,
            checkoutEligiblePrices: n,
            analyticsLocations: a,
            selectedVariantIndex: r,
            text: l,
            onClickAnalytics: s,
            onTrackClick: o,
            productLabel: d,
            tabIndex: c,
        } = t,
        u = (0, b.uM)()?.sessionId,
        x = l ?? ta.intl.formatToPlainString(ta.t.yi41qQ, { orbPrice: n[0].amount });
    return (0, i.jsx)(_.$, {
        variant: "primary",
        text:
            l ??
            ta.intl.format(ta.t.JC15qj, {
                orbPrice: n[0].amount,
                orbIconHook: () => (0, i.jsx)(V.A, { className: tr.f }),
            }),
        onClick: (t) => {
            (t.stopPropagation(),
                s?.("claim with orbs button"),
                o?.(te.sH.BUY_WITH_ORBS),
                (0, w.B4)({
                    skuId: (0, Z.Y)({ product: e, selectedVariantIndex: r }),
                    onComplete: (t) => {
                        ((0, M.gB)(),
                            (0, tt.A)({
                                product: e,
                                analyticsLocations: a,
                                itemConsumed: t?.entitlements?.[0]?.consumed,
                                purchaseType: te.gs.ORB,
                            }));
                    },
                    analyticsLocations: a,
                    discoverySessionId: u,
                }));
        },
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: x, productLabel: d }),
        fullWidth: !0,
        tabIndex: c,
    });
}
function tk(t) {
    let { handlePreviewButtonClick: e, text: n, onTrackClick: a, productLabel: r, tabIndex: l } = t,
        s = n ?? ta.intl.string(ta.t.GpnHfH);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), a?.(te.sH.PAYMENT_OPTIONS), e(t));
        },
        text: s,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: s, productLabel: r }),
        fullWidth: !0,
        tabIndex: l,
    });
}
function tp(t) {
    let {
            product: e,
            cardRef: n,
            selectedVariantIndex: a,
            onClick: r,
            text: l,
            prioritizedCurrency: s,
            onClickAnalytics: o,
            onTrackClick: d,
            tabIndex: c,
        } = t,
        u = (0, N.bG)([D.default], () => D.default.getCurrentUser()),
        x = (0, H.L)(tn.PremiumTypes.TIER_2),
        I = Y.Ay.canUseShopDiscounts(u),
        C = (0, Q.K)(e),
        { isPurchased: b, isPartiallyOwnedBundle: m } = (0, z.h)(e),
        f = (0, $.G0)(e),
        g = (0, $.tt)(e),
        { isDisabled: T } = (0, K.I)(e.skuId),
        v = (0, $.Zu)({ product: e, isPartiallyOwnedBundle: m, isPurchased: b }),
        {
            shouldCheckoutWithOrbs: j,
            hasSufficientOrbs: A,
            checkoutEligiblePrices: P,
            checkoutEligibleFormerPrices: S,
            isOrbExclusive: h,
        } = (0, X.F)({ product: e, hasShopDiscount: I, prioritizedCurrency: s }),
        L = P.find((t, e) => t.currency !== ti.Yr.DISCORD_ORB && null != S[e]),
        { analyticsLocations: E } = (0, p.Ay)(k.A.COLLECTIBLES_SHOP_CARD),
        _ = (0, y.s7)(e),
        R = (0, J.ql)(e, k.A.COLLECTIBLES_SHOP_CARD_PREVIEW_BUTTON, o),
        [O, U] = (0, N.yK)([W.A], () => [
            W.A.isClaiming === e.skuId,
            null != W.A.isClaiming && W.A.isClaiming !== e.skuId,
        ]),
        { handleUseNow: V, isApplying: w, canUseNow: B } = (0, q.p)({ product: e }),
        M = l ?? C ?? void 0;
    if (null != r) return (0, i.jsx)(tu, { onClick: r, skuId: e.skuId, text: l, productLabel: _, tabIndex: c });
    if (f && !x && !g) return (0, i.jsx)(ts, { text: l, onTrackClick: d, productLabel: _, tabIndex: c });
    if (!v || T)
        return (0, i.jsx)(to, { handlePreviewButtonClick: R, text: l, onTrackClick: d, productLabel: _, tabIndex: c });
    if (b)
        return B
            ? (0, i.jsx)(td, { handleUseNow: V, isApplying: w, text: l, onTrackClick: d, productLabel: _, tabIndex: c })
            : (0, i.jsx)(tc, { text: l, onTrackClick: d, productLabel: _, tabIndex: c });
    if (f)
        return (0, i.jsx)(tx, {
            product: e,
            isClaimPremiumProductDisabled: U,
            isClaiming: O,
            analyticsLocations: E,
            text: l,
            onClickAnalytics: o,
            onTrackClick: d,
            productLabel: _,
            tabIndex: c,
        });
    if (j && A)
        return (0, i.jsx)(tI, {
            product: e,
            checkoutEligiblePrices: P,
            analyticsLocations: E,
            selectedVariantIndex: a,
            text: l,
            onClickAnalytics: o,
            onTrackClick: d,
            productLabel: _,
            tabIndex: c,
        });
    if (j && !A)
        if (P.length > 1)
            return (0, i.jsx)(tk, {
                handlePreviewButtonClick: R,
                text: l,
                onTrackClick: d,
                productLabel: _,
                tabIndex: c,
            });
        else
            return (0, i.jsx)(to, {
                handlePreviewButtonClick: R,
                text: l,
                onTrackClick: d,
                productLabel: _,
                tabIndex: c,
            });
    return h
        ? (0, i.jsx)(to, { handlePreviewButtonClick: R, text: l, onTrackClick: d, productLabel: _, tabIndex: c })
        : (0, i.jsx)(tl, {
              product: e,
              cardRef: n,
              hasShopDiscount: I,
              analyticsLocations: E,
              selectedVariantIndex: a,
              fiatPrice: L,
              text: M,
              onTrackClick: d,
              productLabel: _,
              tabIndex: c,
          });
}
let tC = function (t) {
    let {
            skuId: e,
            cardRef: n,
            onClick: a,
            text: r,
            prioritizedCurrency: l,
            onClickAnalytics: s,
            onTrackClick: o,
            tabIndex: d,
        } = t,
        c = (0, J.Vm)(e),
        u = (0, F.Q)(c);
    if (null == c) return null;
    let x = (0, G.rb)(c, u);
    return (0, i.jsx)(tp, {
        product: x,
        cardRef: n,
        selectedVariantIndex: u,
        onClick: a,
        text: r,
        prioritizedCurrency: l,
        onClickAnalytics: s,
        onTrackClick: o,
        tabIndex: d,
    });
};
var tb = n(408278),
    tm = n(39623),
    tf = n(142901),
    tg = n(347722);
function tT(t) {
    let {
            product: e,
            selectedVariantIndex: n,
            cardRef: a,
            onClick: r,
            icon: l,
            prioritizedCurrency: s,
            onClickAnalytics: o,
            onTrackClick: d,
            tabIndex: c,
            isCardHovered: u = !1,
        } = t,
        x = (0, m.Mk)(),
        I = x?.tab,
        p = (0, b.uM)(),
        C = (0, tg.X)(e, s),
        f = (0, J.ql)(e, k.A.COLLECTIBLES_SHOP_CARD_PREVIEW_BUTTON, o),
        g = (0, y.s7)(e);
    return null != r || null != l
        ? (0, i.jsx)(tb.K, {
              variant: "primary",
              "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], {
                  ctaLabel: ta.intl.string(ta.t.SKNnqq),
                  productLabel: g,
              }),
              icon: l ?? tm.EyeIcon,
              onClick: (t) => {
                  (t.stopPropagation(), null != r ? r(e.skuId) : (d?.(te.sH.OPEN_DETAILS), f(t)));
              },
              tabIndex: c,
          })
        : C
          ? (0, i.jsx)(b.R9, {
                newValue: { pageCategory: I === te.G2.HOME ? void 0 : p?.pageCategory },
                children: (0, i.jsx)(tf.A, {
                    primary: !0,
                    product: e,
                    selectedVariantIndex: n,
                    returnRef: a,
                    tooltipDelay: 250,
                    onTrackClick: d,
                    tabIndex: c,
                    isTrinketAnimationEnabled: u,
                }),
            })
          : null;
}
let tv = function (t) {
    let {
            skuId: e,
            cardRef: n,
            onClick: a,
            icon: r,
            prioritizedCurrency: l,
            onClickAnalytics: s,
            onTrackClick: o,
            tabIndex: d,
            isCardHovered: c,
        } = t,
        u = (0, J.Vm)(e),
        x = (0, F.Q)(u);
    if (null == u) return null;
    let I = (0, G.rb)(u, x);
    return (0, i.jsx)(tT, {
        product: I,
        cardRef: n,
        selectedVariantIndex: x,
        onClick: a,
        icon: r,
        prioritizedCurrency: l,
        onClickAnalytics: s,
        onTrackClick: o,
        tabIndex: d,
        isCardHovered: c,
    });
};
var tj = n(484469),
    tA = n(784054),
    tP = n(301198),
    ty = n(668253);
function tS(t) {
    let { product: e, selectedVariantIndex: n, isCardHovered: a, onTrackClick: r, tabIndex: l } = t;
    return (0, i.jsx)(tP.R, {
        product: e,
        selectedVariantIndex: n,
        isCardHovered: a,
        className: ty.i,
        onTrackClick: r,
        tabIndex: l,
    });
}
let th = function (t) {
    let { skuId: e, isCardHovered: n, onTrackClick: a, tabIndex: r } = t,
        l = (0, J.Vm)(e),
        s = (0, F.Q)(l);
    return null == l
        ? null
        : (0, i.jsx)(tS, { product: l, selectedVariantIndex: s, isCardHovered: n, onTrackClick: a, tabIndex: r });
};
var tL = n(935094),
    tE = n(521e3),
    tN = n(496552);
let t_ = a.memo(function (t) {
        let {
                product: e,
                hideWishlistButton: n,
                hideProductName: r,
                hideVariantSwitcher: s,
                hidePrice: c,
                hidePrimaryCTA: I,
                hideSecondaryCTA: f,
                badgeOverride: T,
                onClickCard: N,
                onClickPrimaryCTA: _,
                onClickSecondaryCTA: R,
                onMouseEnter: O,
                onMouseLeave: H,
                onFocus: U,
                onBlur: V,
                primaryCTAText: w,
                secondaryCTAIcon: D,
                productNameClassName: Y,
                badgeClassName: B,
                cardClassName: M,
                prioritizedCurrency: W,
                aspectRatio: F,
                hideStaticBundleBackgroundAsset: $,
                listItemProps: q,
            } = t,
            K = q?.tabIndex,
            { previewingVariantIndex: z, handleEntering: G, handleLeaving: Q } = (0, tL.f)(e),
            Z = (0, J.gZ)() ?? W,
            X = (0, g.g)(e),
            tt = (0, P.fP)(X),
            tn = Z ?? (tt ? te.Hi.FIAT : void 0),
            ti = (0, m.Mk)(),
            ta = ti?.tab,
            tr = (0, b.uM)(),
            tl = a.useMemo(() => (0, J.UU)(e, ta, tr), [e, ta, tr]),
            ts = (0, y.s7)(e),
            to = a.useId(),
            td = a.useRef(null),
            { isHoveringOrFocusing: tc } = (0, C.A)(td),
            tu = (0, tE.$c)(e.skuId),
            tx = (0, A.U)(e),
            tI = (0, o.A)(td, tx),
            tk = (0, J.ql)(e, k.A.COLLECTIBLES_SHOP_CARD, tl),
            { analyticsLocations: tp } = (0, p.Ay)(),
            tb = (0, v.f)({ product: e, analyticsLocations: tp }),
            tm = a.useCallback(
                (t) => {
                    null != N ? N(t) : (tb(te.sH.OPEN_DETAILS), tk(t));
                },
                [tb, N, tk],
            );
        (0, j.x)(tc, e);
        let tf = e.type === d.R.BUNDLE && e.previewAssets?.fgStatic != null,
            tg = e.type === d.R.VARIANTS_GROUP && !s,
            tT = a.useMemo(() => ({ maxVariantsToShow: 4, onClick: tk }), [tk]),
            tj = e.type === d.R.BUNDLE && !$,
            tP = !I || !f,
            ty = !(c && r) || tg,
            tS = ty || tP,
            t_ = tP || tg;
        return (0, i.jsx)(u.s, {
            ref: tI,
            onClick: tm,
            "aria-label": ts,
            "aria-describedby": to,
            className: l()(M, tN.ty, { [tN.yo]: tc }),
            buttonProps: { ...q, role: "button" },
            onFocus: () => {
                (q?.onFocus?.(), U?.(e.skuId));
            },
            onBlur: () => V?.(e.skuId),
            onMouseEnter: () => O?.(e.skuId),
            onMouseLeave: () => H?.(e.skuId),
            children: (0, i.jsx)(tE.vf.Provider, {
                value: tu ? td : null,
                children: (0, i.jsxs)("div", {
                    id: to,
                    "data-testid": "collectibles-shop-product-card",
                    className: tN.qt,
                    style: { aspectRatio: F },
                    children: [
                        tj &&
                            e.previewAssets?.bgStatic != null &&
                            (0, i.jsx)("img", { className: tN.vD, src: e.previewAssets.bgStatic, alt: "" }),
                        (0, i.jsx)("div", {
                            className: l()(tN.Dq, { [tN.$r]: !r || ty || t_, [tN.T9]: tf }),
                            children: (0, i.jsx)(L.A, { skuId: e.skuId, isCardHovered: tc, overrideVariantIndex: z }),
                        }),
                        (0, i.jsxs)("div", {
                            className: tN.N1,
                            children: [
                                (0, i.jsx)(S.A, {
                                    skuId: e.skuId,
                                    badgeOverride: T,
                                    className: B,
                                    prioritizedCurrency: tn,
                                    tabIndex: K,
                                }),
                                !n &&
                                    (0, i.jsx)(th, {
                                        skuId: e.skuId,
                                        isCardHovered: tc,
                                        onTrackClick: tb,
                                        tabIndex: K,
                                    }),
                            ],
                        }),
                        tS &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)("div", { className: l()(tN.wY, { [tN.KY]: tf }) }),
                                    (0, i.jsxs)("div", {
                                        className: tN.xQ,
                                        children: [
                                            ty &&
                                                (0, i.jsxs)("div", {
                                                    className: tN.xE,
                                                    children: [
                                                        !(r && c) &&
                                                            (0, i.jsxs)("div", {
                                                                className: tN.Ly,
                                                                children: [
                                                                    !r &&
                                                                        (0, i.jsx)(h.A, {
                                                                            skuId: e.skuId,
                                                                            className: l()(Y, tN.tZ),
                                                                        }),
                                                                    !c &&
                                                                        (0, i.jsx)("div", {
                                                                            className: tN.oh,
                                                                            children: (0, i.jsx)(E.A, {
                                                                                skuId: e.skuId,
                                                                                prioritizedCurrency: tn,
                                                                                promoPriceLayout: tg
                                                                                    ? E.e.STACKED
                                                                                    : E.e.INLINE,
                                                                            }),
                                                                        }),
                                                                ],
                                                            }),
                                                        tg &&
                                                            (0, i.jsx)(tA.A, {
                                                                skuId: e.skuId,
                                                                isCollapsed: !tc,
                                                                onVariantEnter: G,
                                                                onVariantExit: Q,
                                                                overflowProps: tT,
                                                                onTrackClick: tb,
                                                                parentTabIndex: K,
                                                            }),
                                                    ],
                                                }),
                                            tP &&
                                                (0, i.jsx)("div", {
                                                    className: tN.Vs,
                                                    children: (0, i.jsxs)(x.e, {
                                                        wrap: !1,
                                                        className: tN.Ld,
                                                        fullWidth: !0,
                                                        children: [
                                                            !I &&
                                                                (0, i.jsx)(tC, {
                                                                    skuId: e.skuId,
                                                                    cardRef: td,
                                                                    onClick: _,
                                                                    text: w,
                                                                    prioritizedCurrency: tn,
                                                                    onClickAnalytics: tl,
                                                                    onTrackClick: tb,
                                                                    tabIndex: K,
                                                                }),
                                                            !f &&
                                                                (0, i.jsx)(tv, {
                                                                    skuId: e.skuId,
                                                                    cardRef: td,
                                                                    onClick: R,
                                                                    icon: D,
                                                                    prioritizedCurrency: tn,
                                                                    onClickAnalytics: tl,
                                                                    onTrackClick: tb,
                                                                    tabIndex: K,
                                                                    isCardHovered: tc,
                                                                }),
                                                        ],
                                                    }),
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                    ],
                }),
            }),
        });
    }),
    tR = function (t) {
        let e,
            { skuId: n, ...r } = t,
            o = a.useContext(J.v3),
            { state: d, product: u } = (0, T.IK)(n, {
                needsCategory: !1,
                seedCategoryStore: !0,
                flattenVariants: o.flattenProductVariants,
            }),
            x = (0, J.Vm)(n),
            k = u ?? ("loading" === d ? x : void 0),
            p = (0, I.A)(() => ({ cardId: (0, s.A)() })),
            C = ((e = (0, f.c)("product_card")), n === c.j.PREMIUM_TIER_2_1_DAY && !e),
            m = a.useMemo(() => ({ ...o, productOverride: k, standalonePreview: !0 }), [o, k]);
        return C
            ? null
            : null == k
              ? "loading" === d
                  ? (0, i.jsx)(tj.A, {})
                  : null
              : (0, i.jsx)(b.R9, {
                    newValue: p,
                    children: (0, i.jsx)(J.v3.Provider, {
                        value: m,
                        children: (0, i.jsx)(t_, { product: k, ...r, cardClassName: l()(r.cardClassName, tN.w) }),
                    }),
                });
    };
