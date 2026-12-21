e.d(n, { A: () => tR });
var i = e(477900),
    a = e(582128),
    r = e(503698),
    l = e.n(r),
    s = e(115560),
    o = e(612324),
    d = e(575593),
    c = e(334279),
    u = e(890856),
    x = e(825484),
    I = e(444927),
    k = e(793574),
    p = e(688810),
    C = e(713517),
    b = e(857512),
    m = e(161918),
    f = e(503089),
    g = e(818296),
    T = e(682301),
    v = e(777829),
    j = e(859587),
    A = e(918838),
    P = e(664749),
    y = e(536572),
    S = e(268959),
    h = e(387945),
    L = e(601938),
    E = e(140877),
    N = e(164636),
    _ = e(43990),
    R = e(44120),
    O = e(465794),
    H = e(757036),
    U = e(206835),
    V = e(106799),
    w = e(652165),
    D = e(287809),
    Y = e(927578),
    B = e(580630),
    M = e(969935),
    W = e(4227),
    F = e(298072),
    $ = e(993408),
    q = e(450481),
    K = e(740076),
    z = e(466459),
    G = e(623373),
    Q = e(314458),
    J = e(561769),
    Z = e(766172),
    X = e(57020),
    tt = e(61750),
    tn = e(758836),
    te = e(682901),
    ti = e(818348),
    ta = e(146587),
    tr = e(508672);
function tl(t) {
    let {
            product: n,
            cardRef: e,
            hasShopDiscount: a,
            analyticsLocations: r,
            selectedVariantIndex: l,
            fiatPrice: s,
            text: o,
            onTrackClick: d,
            productLabel: c,
            tabIndex: u,
        } = t,
        x = null != s ? (0, B.$g)(s.amount, s.currency) : (0, $.R8)(n, a, !1),
        I = (0, b.uM)()?.sessionId,
        k = o ?? ta.intl.formatToPlainString(ta.t["cNSL/j"], { price: x });
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(),
                d?.(tn.sH.BUY_WITH_FIAT),
                (0, R.A)({
                    skuId: (0, Z.Y)({ product: n, selectedVariantIndex: l }),
                    returnRef: e,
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
    let { text: n, onTrackClick: e, productLabel: a, tabIndex: r } = t,
        l = n ?? ta.intl.string(ta.t.sEAnVH);
    return (0, i.jsx)(O.A, {
        subscriptionTier: te.pe.TIER_2,
        fullWidth: !0,
        buttonTextOverride: l,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: l, productLabel: a }),
        onClick: (t) => {
            (t.stopPropagation(), e?.(tn.sH.UNLOCK_WITH_NITRO));
        },
        tabIndex: r,
    });
}
function to(t) {
    let { handlePreviewButtonClick: n, text: e, onTrackClick: a, productLabel: r, tabIndex: l } = t,
        s = e ?? ta.intl.string(ta.t.FdGl5A);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), a?.(tn.sH.VIEW_DETAILS), n(t));
        },
        text: s,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: s, productLabel: r }),
        fullWidth: !0,
        tabIndex: l,
    });
}
function td(t) {
    let { handleUseNow: n, isApplying: e, text: a, onTrackClick: r, productLabel: l, tabIndex: s } = t,
        o = a ?? ta.intl.string(ta.t.MAS7uK);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), r?.(tn.sH.USE_NOW), n());
        },
        loading: e,
        text: o,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: o, productLabel: l }),
        fullWidth: !0,
        tabIndex: s,
    });
}
function tc(t) {
    let { text: n, onTrackClick: e, productLabel: a, tabIndex: r } = t,
        l = (0, U.A)(),
        s = n ?? ta.intl.string(ta.t["2p2aYz"]);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), e?.(tn.sH.EDIT_PROFILE), l());
        },
        text: s,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: s, productLabel: a }),
        fullWidth: !0,
        tabIndex: r,
    });
}
function tu(t) {
    let { skuId: n, onClick: e, text: a, productLabel: r, tabIndex: l } = t,
        s = a ?? ta.intl.string(ta.t.FdGl5A);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), e(n));
        },
        text: s,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: s, productLabel: r }),
        fullWidth: !0,
        tabIndex: l,
    });
}
function tx(t) {
    let {
            product: n,
            isClaimPremiumProductDisabled: e,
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
                        o?.(tn.sH.ADD_TO_COLLECTION),
                        await (0, M.iJ)(n.skuId),
                        (0, tt.A)({ product: n, analyticsLocations: r, purchaseType: tn.gs.PREMIUM_PURCHASE }));
                })());
        },
        disabled: e,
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
            product: n,
            checkoutEligiblePrices: e,
            analyticsLocations: a,
            selectedVariantIndex: r,
            text: l,
            onClickAnalytics: s,
            onTrackClick: o,
            productLabel: d,
            tabIndex: c,
        } = t,
        u = (0, b.uM)()?.sessionId,
        x = l ?? ta.intl.formatToPlainString(ta.t.yi41qQ, { orbPrice: e[0].amount });
    return (0, i.jsx)(_.$, {
        variant: "primary",
        text:
            l ??
            ta.intl.format(ta.t.JC15qj, {
                orbPrice: e[0].amount,
                orbIconHook: () => (0, i.jsx)(V.A, { className: tr.f }),
            }),
        onClick: (t) => {
            (t.stopPropagation(),
                s?.("claim with orbs button"),
                o?.(tn.sH.BUY_WITH_ORBS),
                (0, w.B4)({
                    skuId: (0, Z.Y)({ product: n, selectedVariantIndex: r }),
                    onComplete: (t) => {
                        ((0, M.gB)(),
                            (0, tt.A)({
                                product: n,
                                analyticsLocations: a,
                                itemConsumed: t?.entitlements?.[0]?.consumed,
                                purchaseType: tn.gs.ORB,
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
    let { handlePreviewButtonClick: n, text: e, onTrackClick: a, productLabel: r, tabIndex: l } = t,
        s = e ?? ta.intl.string(ta.t.GpnHfH);
    return (0, i.jsx)(_.$, {
        variant: "primary",
        onClick: (t) => {
            (t.stopPropagation(), a?.(tn.sH.PAYMENT_OPTIONS), n(t));
        },
        text: s,
        "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], { ctaLabel: s, productLabel: r }),
        fullWidth: !0,
        tabIndex: l,
    });
}
function tp(t) {
    let {
            product: n,
            cardRef: e,
            selectedVariantIndex: a,
            onClick: r,
            text: l,
            prioritizedCurrency: s,
            onClickAnalytics: o,
            onTrackClick: d,
            tabIndex: c,
        } = t,
        u = (0, N.bG)([D.default], () => D.default.getCurrentUser()),
        x = (0, H.L)(te.PremiumTypes.TIER_2),
        I = Y.Ay.canUseShopDiscounts(u),
        C = (0, Q.K)(n),
        { isPurchased: b, isPartiallyOwnedBundle: m } = (0, z.h)(n),
        f = (0, $.G0)(n),
        g = (0, $.tt)(n),
        { isDisabled: T } = (0, K.I)(n.skuId),
        v = (0, $.Zu)({ product: n, isPartiallyOwnedBundle: m, isPurchased: b }),
        {
            shouldCheckoutWithOrbs: j,
            hasSufficientOrbs: A,
            checkoutEligiblePrices: P,
            checkoutEligibleFormerPrices: S,
            isOrbExclusive: h,
        } = (0, X.F)({ product: n, hasShopDiscount: I, prioritizedCurrency: s }),
        L = P.find((t, n) => t.currency !== ti.Yr.DISCORD_ORB && null != S[n]),
        { analyticsLocations: E } = (0, p.Ay)(k.A.COLLECTIBLES_SHOP_CARD),
        _ = (0, y.s7)(n),
        R = (0, J.ql)(n, k.A.COLLECTIBLES_SHOP_CARD_PREVIEW_BUTTON, o),
        [O, U] = (0, N.yK)([W.A], () => [
            W.A.isClaiming === n.skuId,
            null != W.A.isClaiming && W.A.isClaiming !== n.skuId,
        ]),
        { handleUseNow: V, isApplying: w, canUseNow: B } = (0, q.p)({ product: n }),
        M = l ?? C ?? void 0;
    if (null != r) return (0, i.jsx)(tu, { onClick: r, skuId: n.skuId, text: l, productLabel: _, tabIndex: c });
    if (f && !x && !g) return (0, i.jsx)(ts, { text: l, onTrackClick: d, productLabel: _, tabIndex: c });
    if (!v || T)
        return (0, i.jsx)(to, { handlePreviewButtonClick: R, text: l, onTrackClick: d, productLabel: _, tabIndex: c });
    if (b)
        return B
            ? (0, i.jsx)(td, { handleUseNow: V, isApplying: w, text: l, onTrackClick: d, productLabel: _, tabIndex: c })
            : (0, i.jsx)(tc, { text: l, onTrackClick: d, productLabel: _, tabIndex: c });
    if (f)
        return (0, i.jsx)(tx, {
            product: n,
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
            product: n,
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
              product: n,
              cardRef: e,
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
            skuId: n,
            cardRef: e,
            onClick: a,
            text: r,
            prioritizedCurrency: l,
            onClickAnalytics: s,
            onTrackClick: o,
            tabIndex: d,
        } = t,
        c = (0, J.Vm)(n),
        u = (0, F.Q)(c);
    if (null == c) return null;
    let x = (0, G.rb)(c, u);
    return (0, i.jsx)(tp, {
        product: x,
        cardRef: e,
        selectedVariantIndex: u,
        onClick: a,
        text: r,
        prioritizedCurrency: l,
        onClickAnalytics: s,
        onTrackClick: o,
        tabIndex: d,
    });
};
var tb = e(408278),
    tm = e(39623),
    tf = e(363511),
    tg = e(347722);
function tT(t) {
    let {
            product: n,
            selectedVariantIndex: e,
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
        C = (0, tg.X)(n, s),
        f = (0, J.ql)(n, k.A.COLLECTIBLES_SHOP_CARD_PREVIEW_BUTTON, o),
        g = (0, y.s7)(n);
    return null != r || null != l
        ? (0, i.jsx)(tb.K, {
              variant: "primary",
              "aria-label": ta.intl.formatToPlainString(ta.t["5UYoSr"], {
                  ctaLabel: ta.intl.string(ta.t.SKNnqq),
                  productLabel: g,
              }),
              icon: l ?? tm.EyeIcon,
              onClick: (t) => {
                  (t.stopPropagation(), null != r ? r(n.skuId) : (d?.(tn.sH.OPEN_DETAILS), f(t)));
              },
              tabIndex: c,
          })
        : C
          ? (0, i.jsx)(b.R9, {
                newValue: { pageCategory: I === tn.G2.HOME ? void 0 : p?.pageCategory },
                children: (0, i.jsx)(tf.A, {
                    primary: !0,
                    product: n,
                    selectedVariantIndex: e,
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
            skuId: n,
            cardRef: e,
            onClick: a,
            icon: r,
            prioritizedCurrency: l,
            onClickAnalytics: s,
            onTrackClick: o,
            tabIndex: d,
            isCardHovered: c,
        } = t,
        u = (0, J.Vm)(n),
        x = (0, F.Q)(u);
    if (null == u) return null;
    let I = (0, G.rb)(u, x);
    return (0, i.jsx)(tT, {
        product: I,
        cardRef: e,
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
var tj = e(484469),
    tA = e(784054),
    tP = e(301198),
    ty = e(668253);
function tS(t) {
    let { product: n, selectedVariantIndex: e, isCardHovered: a, onTrackClick: r, tabIndex: l } = t;
    return (0, i.jsx)(tP.R, {
        product: n,
        selectedVariantIndex: e,
        isCardHovered: a,
        className: ty.i,
        onTrackClick: r,
        tabIndex: l,
    });
}
let th = function (t) {
    let { skuId: n, isCardHovered: e, onTrackClick: a, tabIndex: r } = t,
        l = (0, J.Vm)(n),
        s = (0, F.Q)(l);
    return null == l
        ? null
        : (0, i.jsx)(tS, { product: l, selectedVariantIndex: s, isCardHovered: e, onTrackClick: a, tabIndex: r });
};
var tL = e(935094),
    tE = e(521e3),
    tN = e(496552);
let t_ = a.memo(function (t) {
        let {
                product: n,
                hideWishlistButton: e,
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
            { previewingVariantIndex: z, handleEntering: G, handleLeaving: Q } = (0, tL.f)(n),
            Z = (0, J.gZ)() ?? W,
            X = (0, g.g)(n),
            tt = (0, P.fP)(X),
            te = Z ?? (tt ? tn.Hi.FIAT : void 0),
            ti = (0, m.Mk)(),
            ta = ti?.tab,
            tr = (0, b.uM)(),
            tl = a.useMemo(() => (0, J.UU)(n, ta, tr), [n, ta, tr]),
            ts = (0, y.s7)(n),
            to = a.useId(),
            td = a.useRef(null),
            { isHoveringOrFocusing: tc } = (0, C.A)(td),
            tu = (0, tE.$c)(n.skuId),
            tx = (0, A.U)(n),
            tI = (0, o.A)(td, tx),
            tk = (0, J.ql)(n, k.A.COLLECTIBLES_SHOP_CARD, tl),
            { analyticsLocations: tp } = (0, p.Ay)(),
            tb = (0, v.f)({ product: n, analyticsLocations: tp }),
            tm = a.useCallback(
                (t) => {
                    null != N ? N(t) : (tb(tn.sH.OPEN_DETAILS), tk(t));
                },
                [tb, N, tk],
            );
        (0, j.x)(tc, n);
        let tf = n.type === d.R.BUNDLE && n.previewAssets?.fgStatic != null,
            tg = n.type === d.R.VARIANTS_GROUP && !s,
            tT = a.useMemo(() => ({ maxVariantsToShow: 4, onClick: tk }), [tk]),
            tj = n.type === d.R.BUNDLE && !$,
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
                (q?.onFocus?.(), U?.(n.skuId));
            },
            onBlur: () => V?.(n.skuId),
            onMouseEnter: () => O?.(n.skuId),
            onMouseLeave: () => H?.(n.skuId),
            children: (0, i.jsx)(tE.vf.Provider, {
                value: tu ? td : null,
                children: (0, i.jsxs)("div", {
                    id: to,
                    "data-testid": "collectibles-shop-product-card",
                    className: tN.qt,
                    style: { aspectRatio: F },
                    children: [
                        tj &&
                            n.previewAssets?.bgStatic != null &&
                            (0, i.jsx)("img", { className: tN.vD, src: n.previewAssets.bgStatic, alt: "" }),
                        (0, i.jsx)("div", {
                            className: l()(tN.Dq, { [tN.$r]: !r || ty || t_, [tN.T9]: tf }),
                            children: (0, i.jsx)(L.A, { skuId: n.skuId, isCardHovered: tc, overrideVariantIndex: z }),
                        }),
                        (0, i.jsxs)("div", {
                            className: tN.N1,
                            children: [
                                (0, i.jsx)(S.A, {
                                    skuId: n.skuId,
                                    badgeOverride: T,
                                    className: B,
                                    prioritizedCurrency: te,
                                    tabIndex: K,
                                }),
                                !e &&
                                    (0, i.jsx)(th, {
                                        skuId: n.skuId,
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
                                                                            skuId: n.skuId,
                                                                            className: l()(Y, tN.tZ),
                                                                        }),
                                                                    !c &&
                                                                        (0, i.jsx)("div", {
                                                                            className: tN.oh,
                                                                            children: (0, i.jsx)(E.A, {
                                                                                skuId: n.skuId,
                                                                                prioritizedCurrency: te,
                                                                                promoPriceLayout: tg
                                                                                    ? E.e.STACKED
                                                                                    : E.e.INLINE,
                                                                            }),
                                                                        }),
                                                                ],
                                                            }),
                                                        tg &&
                                                            (0, i.jsx)(tA.A, {
                                                                skuId: n.skuId,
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
                                                                    skuId: n.skuId,
                                                                    cardRef: td,
                                                                    onClick: _,
                                                                    text: w,
                                                                    prioritizedCurrency: te,
                                                                    onClickAnalytics: tl,
                                                                    onTrackClick: tb,
                                                                    tabIndex: K,
                                                                }),
                                                            !f &&
                                                                (0, i.jsx)(tv, {
                                                                    skuId: n.skuId,
                                                                    cardRef: td,
                                                                    onClick: R,
                                                                    icon: D,
                                                                    prioritizedCurrency: te,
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
        let n,
            { skuId: e, ...r } = t,
            o = a.useContext(J.v3),
            { state: d, product: u } = (0, T.IK)(e, {
                needsCategory: !1,
                seedCategoryStore: !0,
                flattenVariants: o.flattenProductVariants,
            }),
            x = (0, J.Vm)(e),
            k = u ?? ("loading" === d ? x : void 0),
            p = (0, I.A)(() => ({ cardId: (0, s.A)() })),
            C = ((n = (0, f.c)("product_card")), e === c.j.PREMIUM_TIER_2_1_DAY && !n),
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
