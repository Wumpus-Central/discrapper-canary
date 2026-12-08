(n.d(t, { RL: () => eE, oO: () => eo, dL: () => ea }), n(321073));
var l = n(477900),
    i = n(582128),
    r = n(575593),
    a = n(991690),
    s = n(855986),
    o = n(318254),
    u = n(262427),
    c = n(10716),
    d = n(120700),
    m = n(854354),
    p = n(886767),
    h = n(69882),
    C = n(744615),
    f = n(241989),
    E = n(125423),
    S = n(818296),
    g = n(977445),
    I = n(525877),
    y = n(486020),
    A = n(580630),
    v = n(403581),
    P = n(278416),
    x = n(993408),
    _ = n(1076),
    T = n(288106),
    b = n(604913),
    N = n(223311),
    j = n(65238),
    R = n(436912),
    O = n(306396),
    M = n(664749),
    L = n(518865),
    k = n(536572),
    w = n(652215),
    D = n(792996),
    U = n(651365),
    G = n(812095),
    F = n(240248),
    B = n(305037),
    H = n(669470),
    W = n(808598),
    V = n(22007),
    Y = n(865830),
    K = n(773669),
    Z = n(287809),
    q = n(927578),
    z = n(60498),
    $ = n(246317);
function Q(e) {
    let { requiredCheckoutFlow: t, invoicePreview: n, product: l } = e;
    return (
        !(function (e) {
            let { invoicePreview: t, product: n } = e,
                {
                    setCollectedModalOverrideTitle: l,
                    setCollectedModalOverrideDescription: r,
                    setCollectedModalGradientColor: a,
                    setCompletesCollectAndClaimPromotion: o,
                } = (0, _.z)(),
                u = (0, N.A)(w.FYj),
                c = (0, j.d3)(u)?.collectionId,
                d = (0, s.bG)([R.A], () => (null != c ? R.A.getSequencedOffersForCollection(c) : null));
            (0, i.useEffect)(() => {
                let e = (0, M.AD)(u, t);
                switch (e?.type) {
                    case b.hE.COLLECT_AND_CLAIM: {
                        if (null == n) break;
                        let t = (0, M.L0)(n, u),
                            i = t?.progress;
                        if (null == i) break;
                        let s = Math.min(i.current + (0, O.oO)(n, e.collectionId), i.target);
                        t?.rewardStatus === T.GM.IN_PROGRESS
                            ? l(D.intl.formatToPlainString(D.t.Jkxtln, { current: s, target: i.target }))
                            : l(void 0);
                        let c = t?.rewardStatus === T.GM.IN_PROGRESS && s >= i.target;
                        (r(
                            D.intl.formatToPlainString(c ? D.t.OUIULI : D.t["8yvdPi"], {
                                collectibleTitle: (0, k.VG)(n),
                            }),
                        ),
                            a(void 0),
                            o(c));
                        return;
                    }
                    case b.hE.TARGETED_OFFER: {
                        let { reward: t } = e;
                        (l(t.collected?.overrideTitle), r(void 0), a((0, L.lG)(t.flavor)), o(!1));
                        return;
                    }
                    case b.hE.COLLECTION_SALE: {
                        let { percentOff: t } = e;
                        (l(D.intl.formatToPlainString(D.t.VuV3Td, { discountOfferAmount: t })),
                            r(void 0),
                            a(void 0),
                            o(!1));
                        return;
                    }
                    case b.hE.COLLECTION_SEQUENCED_OFFER: {
                        if (null == n) break;
                        let { position: t } = e,
                            i = d?.promotions.some((e) => e.position > t) === !0;
                        (l(D.intl.formatToPlainString(D.t.LoVrW5, { day: t })),
                            r(
                                i
                                    ? D.intl.formatToPlainString(D.t.st59ZX, { collectibleTitle: (0, k.VG)(n) })
                                    : D.intl.formatToPlainString(D.t["4kp0AB"], { itemName: (0, k.VG)(n) }),
                            ),
                            a(void 0),
                            o(!1));
                        return;
                    }
                }
                (l(void 0), r(void 0), a(void 0), o(!1));
            }, [u, n, t, d, l, r, a, o]);
        })({ invoicePreview: n, product: l }),
        null
    );
}
var J = n(418200),
    X = n(284009),
    ee = n.n(X),
    et = n(31823),
    en = n(427675),
    el = n(566980),
    ei = n(319820),
    er = n(52635);
function ea(e) {
    return e.name;
}
let es = {
    [r.R.BUNDLE]: () => D.intl.string(z.default["jM8/71"]),
    [r.R.AVATAR_DECORATION]: () => D.intl.string(z.default.r29Oel),
    [r.R.PROFILE_EFFECT]: () => D.intl.string(z.default.eTYAvF),
    [r.R.NAMEPLATE]: () => D.intl.string(z.default.of9bom),
    [r.R.PROFILE_FRAME]: () => D.intl.string(z.default.HzDn6w),
};
function eo(e) {
    let t = D.intl.string(z.default.iZe9Wy);
    if (null == e);
    else if (e.type in es) return (0, es[e.type])();
    return t;
}
function eu(e) {
    let {
            sku: t,
            collectiblesProduct: n,
            priceText: i,
            description: r = D.intl.string(z.default.iZe9Wy),
            giftRecipient: a,
            ...s
        } = e,
        o = (0, l.jsx)(f.WH, { sku: t, product: n }),
        u = ea(t);
    return (0, l.jsx)(f.f7, {
        description: r,
        price: i,
        graphic: o,
        label: u,
        target: null != a ? { type: "gift", user: a } : void 0,
        ...s,
    });
}
function ec(e) {
    let { application: t, sku: n } = e,
        { isSocialLayerGameItem: i } = (0, ei.AO)({ sku: n }),
        r = i ? D.intl.string(z.default.qwSlCO) : D.intl.string(z.default.iZe9Wy),
        a = i
            ? { header: t.name, headerIconSrc: y.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, size: 16 }) }
            : {};
    return (0, l.jsx)(eu, { ...e, description: r, ...a });
}
function ed(e) {
    let t = D.intl.string(z.default.hewwdA);
    return (0, l.jsx)(eu, { ...e, description: t });
}
function em(e) {
    let { sku: t } = e,
        { product: n } = (0, ei.AO)({ sku: t }),
        i = eo(n),
        r =
            null != n
                ? (function (e) {
                      let t = Z.default.getCurrentUser(),
                          n = q.Ay.canUseShopDiscounts(t),
                          l = (0, x.xM)(t),
                          i = (0, x.WD)(e, { hasShopDiscount: n, discount: (0, x.fT)(e, n) });
                      if (null != i && !i.showDefaultPriceOnly && i.showDiscountPrice) {
                          if (l === x.D0.NITRO)
                              return { PriceIcon: v.NitroWheelIcon, priceTooltip: D.intl.string(z.default.YUNJJa) };
                          if (l === x.D0.THIRDPARTY)
                              return { PriceIcon: P.TagIcon, priceTooltip: D.intl.string($.default.DePOcS) };
                      }
                      return {};
                  })(n)
                : {};
    return (0, l.jsx)(eu, { ...e, description: i, collectiblesProduct: n, ...r });
}
function ep(e) {
    let { productLine: t, application: n, isGift: r } = e,
        a = (0, I.o)({ application: n, productLine: t, isGift: r }),
        s = i.useMemo(() => {
            let e = [];
            return (null != a && e.push(a), e.length > 0 ? e : null);
        }, [a]);
    return (0, l.jsx)(h.Wl, { footerInlineNoticeProps: s });
}
function eh(e) {
    let { productLine: t, application: n, isGift: i } = e;
    return (0, E.t4)((e) => e.unifiedCheckoutFlow) === d.C.SLAYER_STOREFRONT_CHECKOUT
        ? (0, l.jsx)(ep, { productLine: t, application: n, isGift: i })
        : null;
}
function eC(e) {
    let { application: t } = e,
        n = (0, s.bG)([c.A], () => c.A.getFetchState()),
        r = (0, g.uS)(t.id),
        o = t.supportsEmbeddedSurface(a.U.MAIN) && n === c.$.ERROR,
        u = i.useMemo(() => {
            let e = [];
            return (
                r &&
                    e.push({
                        type: "warning",
                        message: D.intl.string(D.t.OvMyMd),
                        role: "none",
                        key: "test-mode-warning-notice",
                    }),
                o &&
                    e.push({
                        type: "critical",
                        message: D.intl.string(D.t.tAmECt),
                        role: "alert",
                        key: "dev-shelf-error-notice",
                    }),
                e.length > 0 ? e : null
            );
        }, [r, o]);
    return (0, l.jsx)(h.zJ, { upperInlineNoticeProps: u, shouldShowGlobalNotices: !0 });
}
function ef(e) {
    let { application: t } = e,
        n = (0, E.t4)((e) => e.unifiedCheckoutFlow);
    return n === d.C.SLAYER_STOREFRONT_CHECKOUT || n === d.C.PREMIUM_APPS_OTP_CHECKOUT
        ? (0, l.jsx)(eC, { application: t })
        : (0, l.jsx)(h.zJ, { upperInlineNoticeProps: null, shouldShowGlobalNotices: !0 });
}
function eE(e) {
    let { handlePaymentSourceAdd: t } = e,
        {
            unifiedCheckoutFlow: n,
            checkoutInvoicePreview: r,
            paymentSourceType: a,
        } = (0, E.t4)((e) => {
            let t = e.get("checkoutSelectedPaymentSource");
            return {
                unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                checkoutInvoicePreview: e.checkoutInvoicePreview,
                paymentSourceType: null != t ? t.type : null,
            };
        }),
        { isGift: s, giftRecipient: c } = (0, J.Pv)(),
        {
            sku: f,
            application: g,
            eligiblePaymentGateways: I,
            disabled: y,
        } = (function () {
            let { selectedSkuId: e, purchaseState: t } = (0, E.t4)((e) => ({
                    selectedSkuId: e.selectedSkuId,
                    purchaseState: e.purchaseState,
                })),
                { application: n } = (0, et.V)(),
                l = (0, en.gU)();
            ee()(null != e, "Expected selectedSkuId");
            let i = l[e],
                r = i?.eligiblePaymentGateways;
            return (
                ee()(null != i, "SKU must exist and be fetched."),
                ee()(null != n, "Application must exist."),
                {
                    sku: i,
                    application: n,
                    eligiblePaymentGateways: r,
                    disabled: t === el.h.PURCHASING || t === el.h.COMPLETED,
                }
            );
        })(),
        v = i.useMemo(
            () =>
                (function (e, t) {
                    let { skuId: n, paymentSourceType: i, isGift: r } = t;
                    return e === d.C.SLAYER_STOREFRONT_CHECKOUT
                        ? (0, l.jsx)(er.EB, { paymentSourceType: i, skuId: n, isGift: r })
                        : (0, l.jsx)(er.T3, { paymentSourceType: i });
                })(n, { skuId: f.id, paymentSourceType: a, isGift: s }),
            [n, f.id, a, s],
        ),
        x = i.useMemo(() => ({ paymentGatewayRestrictions: I, shouldUseUnifiedCheckoutUI: !0 }), [I]),
        _ = (0, l.jsx)(p.N, {
            label: D.intl.string(D.t["u+Cw58"]),
            location: "OneTimePurchaseReviewStepBody",
            onPaymentSourceAdd: t,
            additionalPaymentSourceDropdownProps: x,
            disabled: y,
        }),
        { product: N } = (0, ei.AO)({ sku: f }),
        { unifiedInvoiceSummaryProps: j, priceText: R } = i.useMemo(
            () =>
                (function (e) {
                    let { sku: t, invoicePreview: n } = e,
                        l = [];
                    if (null != n) {
                        let { discount: e, basePrice: i, showTaxes: r } = (0, ei.yh)({ invoicePreview: n });
                        (l.push({ id: "sku", label: ea(t), amount: i }),
                            null != e &&
                                l.push({
                                    id: "discount",
                                    label: e.description,
                                    amount: e.amount > 0 ? -1 * e.amount : e.amount,
                                }),
                            r && l.push({ id: "tax", label: D.intl.string(D.t["/I8zmP"]), amount: n.tax }));
                        let a = (0, m.Dn)(n);
                        return (
                            null != a && l.push(a),
                            {
                                unifiedInvoiceSummaryProps: {
                                    lineItems: l,
                                    label: D.intl.string(z.default.eoXh7B),
                                    currency: n.currency,
                                    defaultExpanded: null != e || null != a,
                                },
                                priceText: (0, A.$g)(i, n.currency),
                                discount: e,
                            }
                        );
                    }
                    return { unifiedInvoiceSummaryProps: null, priceText: "", discount: null };
                })({ sku: f, invoicePreview: r }),
            [f, r],
        ),
        O = i.useMemo(() => (null != j ? (0, l.jsx)(C.Vm, { ...j }) : null), [j]),
        k = i.useMemo(() => {
            var e, t;
            return (
                (e = n),
                (t = { priceText: R, sku: f, application: g, giftRecipient: c }),
                e === d.C.SLAYER_STOREFRONT_CHECKOUT
                    ? (0, l.jsx)(ec, { ...t })
                    : e === d.C.GUILD_PRODUCT_CHECKOUT
                      ? (0, l.jsx)(ed, { ...t })
                      : e === d.C.COLLECTIBLES_CHECKOUT
                        ? (0, l.jsx)(em, { ...t })
                        : (0, l.jsx)(eu, { ...t })
            );
        }, [n, f, g, c, R]),
        Z = i.useMemo(() => (null != r ? (0, A.$g)(r.getAmountDue(), r.currency) : void 0), [r]),
        q = (0, S.g)(N ?? null),
        $ = i.useMemo(
            () =>
                (function (e, t) {
                    let { invoicePreview: n, isGift: i, promotion: r, productLine: a } = t;
                    if (e === d.C.COLLECTIBLES_CHECKOUT) {
                        let e = (function (e, t, n) {
                            let l = e?.tenantMetadata?.collectibles?.blocks?.[U.D.CHECKOUT_OFFER_NOTICE];
                            if (null == e || null == l || !(0, H.IT)(e)) return null;
                            let i = (0, B.o)({ block: l, promotion: e, locale: n, orbsBack: t });
                            return null == i
                                ? null
                                : { label: i.label, countdown: i.countdown, style: l.style, Icon: (0, V.s)(l.icon) };
                        })(r, n?.orbsReward ?? null, K.default.locale);
                        if (null != e) return (0, l.jsx)(Y.Q, { ...e });
                        let t = (function (e, t, n) {
                            let l = (0, M.AD)(e, n);
                            switch (l?.type) {
                                case b.hE.TARGETED_OFFER:
                                    var i;
                                    let r, a;
                                    return (
                                        (i = l.reward),
                                        (r = i.checkout?.offerNotice),
                                        (a = r?.text),
                                        (0, F.uJ)(a)
                                            ? null
                                            : {
                                                  Icon: (0, V.s)(r?.icon),
                                                  text: (0, G.U)(a),
                                                  gradientColor: (0, L.aJ)(i.flavor),
                                              }
                                    );
                                case b.hE.COLLECTION_SALE:
                                case b.hE.COLLECTION_SEQUENCED_OFFER:
                                    return null;
                                case b.hE.COLLECT_AND_CLAIM:
                                    return t
                                        ? null
                                        : (function (e) {
                                              if (e.rewardStatus !== T.GM.IN_PROGRESS) return null;
                                              let t = e.progress;
                                              if (null == t || null == e.endsAt) return null;
                                              let n = (0, W.X)(e.endsAt);
                                              return null == n
                                                  ? null
                                                  : {
                                                        Icon: P.TagIcon,
                                                        text: D.intl.formatToPlainString(D.t["/nFLZv"], {
                                                            current: t.current,
                                                            target: t.target,
                                                            numDays: n,
                                                        }),
                                                        gradientColor: "promotion",
                                                        textVariant: "body-sm/normal",
                                                        textColor: "text-overlay-light",
                                                    };
                                          })(l.promotion);
                                default:
                                    return null;
                            }
                        })(r, i, n);
                        return null == t ? null : (0, l.jsx)(u.J, { ...t });
                    }
                    if (e === d.C.SLAYER_STOREFRONT_CHECKOUT) {
                        let e = n?.orbsReward;
                        if (null == e || e <= 0) return null;
                        let t = i ? D.t["ZV+aS9"] : D.t["0StwHe"];
                        return (0, l.jsx)(u.J, {
                            Icon: o.OrbsIcon,
                            text: D.intl.format(t, { orbCount: e }),
                            gradientColor: a === w.EZt.SOCIAL_LAYER_GAME_ITEM ? "green" : "default",
                        });
                    }
                    return null;
                })(n, { invoicePreview: r, isGift: s, promotion: q, productLine: f.productLine }),
            [n, r, s, q, f.productLine],
        ),
        X = i.useMemo(() => (null != $ ? { headerBadgeText: D.intl.string(z.default.Fjpyfj) } : {}), [$]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            n === d.C.COLLECTIBLES_CHECKOUT &&
                (0, l.jsx)(Q, { requiredCheckoutFlow: d.C.COLLECTIBLES_CHECKOUT, invoicePreview: r, product: N }),
            (0, l.jsx)(h.T_, {
                headerBadgeConfig: X,
                purchaseItemContent: k,
                invoiceSummaryContent: O,
                paymentMethodContent: _,
                legalContent: v,
                promotionalNoticeContent: $,
                upperInlineNoticeContent: (0, l.jsx)(ef, { application: g }),
                footerInlineNoticeContent: (0, l.jsx)(eh, { productLine: f.productLine, application: g, isGift: s }),
                invoiceTotalDueLabel: D.intl.string(z.default.Zxav97),
                invoiceTotalDueValue: Z,
            }),
        ],
    });
}
