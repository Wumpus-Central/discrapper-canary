(n.d(t, { RL: () => eL, oO: () => ex, dL: () => ev }), n(321073));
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
    h = n(69882);
let f = (0, n(945810).mj)({
    name: "2026-12-otp-server-order-summary",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var C = n(682689),
    g = n(101502),
    E = n(503698),
    S = n.n(E),
    I = n(834730),
    y = n(725836),
    A = n(381247),
    v = n(26279),
    P = n(60498),
    x = n(146587),
    _ = n(901645);
let T = new Set([v.pp.DISCOUNT, v.pp.GIFT_CARD_ADJUSTMENT]);
function b(e) {
    let { orderSummary: t } = e,
        { lines: n, total_adjustments: i } = t,
        r = n.filter((e) => e.type !== v.pp.ITEM);
    return 1 === r.length && r[0].type === v.pp.TAX
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { className: _.yF }),
                  (0, l.jsx)(y.gw, {
                      children: (0, l.jsx)("div", { className: _.sR, children: (0, l.jsx)(N, { line: r[0] }) }),
                  }),
              ],
          })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { className: S()(_.yF, _.s3) }),
                  r.length > 0 &&
                      (0, l.jsx)(A.h, {
                          label: x.intl.string(P.default.eoXh7B),
                          defaultExpanded: null != i,
                          collapsedContent:
                              null != i
                                  ? (0, l.jsx)(I.E, {
                                        variant: "body-md/medium",
                                        color: "text-feedback-positive",
                                        children: i,
                                    })
                                  : null,
                          children: n.map((e, t) => (0, l.jsx)(N, { line: e }, t)),
                      }),
              ],
          });
}
function N(e) {
    let { line: t } = e;
    return (0, l.jsx)(A.i, {
        label: t.label,
        value: t.amount,
        valueColor: T.has(t.type) ? "text-feedback-positive" : "text-muted",
    });
}
var j = n(150934),
    R = n(309954),
    O = n(128221),
    M = n(751114);
let L = (e) => {
    let { pricingOptions: t, disabled: n } = e,
        { balance: r } = (0, R.W)(),
        {
            selectedPricingOption: a,
            setPricingOption: s,
            isOrderLocked: o,
        } = (0, C.t4)((e) => ({
            selectedPricingOption: e.get("checkoutSelectedPricingOption"),
            setPricingOption: e.setPricingOption,
            isOrderLocked: e.getIsOrderLocked(),
        })),
        u = i.useMemo(() => (0, O.IM)(t), [t]),
        c = i.useCallback(
            (e) => {
                null != u && s(e ? u.pricing_option : v.u4.FIAT);
            },
            [u, s],
        );
    if (null == u || null == u.orb_amount) return null;
    let d = u.orb_amount,
        m = a === u.pricing_option,
        p = null != r && r >= d,
        h = null != r ? x.intl.formatToPlainString(P.default.xfryaP, { orbAmount: r }) : void 0;
    return (0, l.jsx)("div", {
        className: M.k,
        children: (0, l.jsx)(j.S, {
            checked: m,
            onChange: c,
            disabled: n || o || (!m && !p),
            label: x.intl.formatToPlainString(P.default.htRfPJ, { orbAmount: d }),
            description: h,
        }),
    });
};
var k = n(744615),
    w = n(241989),
    D = n(818296),
    U = n(977445),
    G = n(525877),
    F = n(486020),
    B = n(580630),
    H = n(403581),
    W = n(278416),
    V = n(993408),
    Y = n(1076),
    K = n(288106),
    Z = n(604913),
    q = n(223311),
    z = n(65238),
    Q = n(436912),
    $ = n(306396),
    J = n(664749),
    X = n(518865),
    ee = n(536572),
    et = n(652215),
    en = n(651365),
    el = n(812095),
    ei = n(240248),
    er = n(305037),
    ea = n(669470),
    es = n(808598),
    eo = n(22007),
    eu = n(865830),
    ec = n(773669),
    ed = n(287809),
    em = n(927578),
    ep = n(246317);
function eh(e) {
    let { requiredCheckoutFlow: t, invoicePreview: n, product: l } = e;
    return (
        !(function (e) {
            let { invoicePreview: t, product: n } = e,
                {
                    setCollectedModalOverrideTitle: l,
                    setCollectedModalOverrideDescription: r,
                    setCollectedModalGradientColor: a,
                    setCompletesCollectAndClaimPromotion: o,
                } = (0, Y.z)(),
                u = (0, q.A)(et.FYj),
                c = (0, z.d3)(u)?.collectionId,
                d = (0, s.bG)([Q.A], () => (null != c ? Q.A.getSequencedOffersForCollection(c) : null));
            (0, i.useEffect)(() => {
                let e = (0, J.AD)(u, t);
                switch (e?.type) {
                    case Z.hE.COLLECT_AND_CLAIM: {
                        if (null == n) break;
                        let t = (0, J.L0)(n, u),
                            i = t?.progress;
                        if (null == i) break;
                        let s = Math.min(i.current + (0, $.oO)(n, e.collectionId), i.target);
                        t?.rewardStatus === K.GM.IN_PROGRESS
                            ? l(x.intl.formatToPlainString(x.t.Jkxtln, { current: s, target: i.target }))
                            : l(void 0);
                        let c = t?.rewardStatus === K.GM.IN_PROGRESS && s >= i.target;
                        (r(
                            x.intl.formatToPlainString(c ? x.t.OUIULI : x.t["8yvdPi"], {
                                collectibleTitle: (0, ee.VG)(n),
                            }),
                        ),
                            a(void 0),
                            o(c));
                        return;
                    }
                    case Z.hE.TARGETED_OFFER: {
                        let { reward: t } = e;
                        (l(t.collected?.overrideTitle), r(void 0), a((0, X.lG)(t.flavor)), o(!1));
                        return;
                    }
                    case Z.hE.COLLECTION_SALE: {
                        let { percentOff: t } = e;
                        (l(x.intl.formatToPlainString(x.t.VuV3Td, { discountOfferAmount: t })),
                            r(void 0),
                            a(void 0),
                            o(!1));
                        return;
                    }
                    case Z.hE.COLLECTION_SEQUENCED_OFFER: {
                        if (null == n) break;
                        let { position: t } = e,
                            i = d?.promotions.some((e) => e.position > t) === !0;
                        (l(x.intl.formatToPlainString(x.t.LoVrW5, { day: t })),
                            r(
                                i
                                    ? x.intl.formatToPlainString(x.t.st59ZX, { collectibleTitle: (0, ee.VG)(n) })
                                    : x.intl.formatToPlainString(x.t["4kp0AB"], { itemName: (0, ee.VG)(n) }),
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
var ef = n(418200),
    eC = n(284009),
    eg = n.n(eC),
    eE = n(31823),
    eS = n(427675),
    eI = n(566980),
    ey = n(319820),
    eA = n(52635);
function ev(e) {
    return e.name;
}
let eP = {
    [r.R.BUNDLE]: () => x.intl.string(P.default["jM8/71"]),
    [r.R.AVATAR_DECORATION]: () => x.intl.string(P.default.r29Oel),
    [r.R.PROFILE_EFFECT]: () => x.intl.string(P.default.eTYAvF),
    [r.R.NAMEPLATE]: () => x.intl.string(P.default.of9bom),
    [r.R.PROFILE_FRAME]: () => x.intl.string(P.default.HzDn6w),
};
function ex(e) {
    let t = x.intl.string(P.default.iZe9Wy);
    if (null == e);
    else if (e.type in eP) return (0, eP[e.type])();
    return t;
}
function e_(e) {
    let {
            sku: t,
            collectiblesProduct: n,
            priceText: i,
            description: r = x.intl.string(P.default.iZe9Wy),
            giftRecipient: a,
            ...s
        } = e,
        o = (0, l.jsx)(w.WH, { sku: t, product: n }),
        u = ev(t);
    return (0, l.jsx)(w.f7, {
        description: r,
        price: i,
        graphic: o,
        label: u,
        target: null != a ? { type: "gift", user: a } : void 0,
        ...s,
    });
}
function eT(e) {
    let { application: t, sku: n } = e,
        { isSocialLayerGameItem: i } = (0, ey.AO)({ sku: n }),
        r = i ? x.intl.string(P.default.qwSlCO) : x.intl.string(P.default.iZe9Wy),
        a = i
            ? { header: t.name, headerIconSrc: F.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, size: 16 }) }
            : {};
    return (0, l.jsx)(e_, { ...e, description: r, ...a });
}
function eb(e) {
    let t = x.intl.string(P.default.hewwdA);
    return (0, l.jsx)(e_, { ...e, description: t });
}
function eN(e) {
    let { sku: t } = e,
        { product: n } = (0, ey.AO)({ sku: t }),
        i = ex(n),
        r =
            null != n
                ? (function (e) {
                      let t = ed.default.getCurrentUser(),
                          n = em.Ay.canUseShopDiscounts(t),
                          l = (0, V.xM)(t),
                          i = (0, V.WD)(e, { hasShopDiscount: n, discount: (0, V.fT)(e, n) });
                      if (null != i && !i.showDefaultPriceOnly && i.showDiscountPrice) {
                          if (l === V.D0.NITRO)
                              return { PriceIcon: H.NitroWheelIcon, priceTooltip: x.intl.string(P.default.YUNJJa) };
                          if (l === V.D0.THIRDPARTY)
                              return { PriceIcon: W.TagIcon, priceTooltip: x.intl.string(ep.default.DePOcS) };
                      }
                      return {};
                  })(n)
                : {};
    return (0, l.jsx)(e_, { ...e, description: i, collectiblesProduct: n, ...r });
}
function ej(e) {
    let { productLine: t, application: n, isGift: r } = e,
        a = (0, G.o)({ application: n, productLine: t, isGift: r }),
        s = i.useMemo(() => {
            let e = [];
            return (null != a && e.push(a), e.length > 0 ? e : null);
        }, [a]);
    return (0, l.jsx)(h.Wl, { footerInlineNoticeProps: s });
}
function eR(e) {
    let { productLine: t, application: n, isGift: i } = e;
    return (0, C.t4)((e) => e.unifiedCheckoutFlow) === d.C.SLAYER_STOREFRONT_CHECKOUT
        ? (0, l.jsx)(ej, { productLine: t, application: n, isGift: i })
        : null;
}
function eO(e) {
    let { application: t } = e,
        n = (0, s.bG)([c.A], () => c.A.getFetchState()),
        r = (0, U.uS)(t.id),
        o = t.supportsEmbeddedSurface(a.U.MAIN) && n === c.$.ERROR,
        u = i.useMemo(() => {
            let e = [];
            return (
                r &&
                    e.push({
                        type: "warning",
                        message: x.intl.string(x.t.OvMyMd),
                        role: "none",
                        key: "test-mode-warning-notice",
                    }),
                o &&
                    e.push({
                        type: "critical",
                        message: x.intl.string(x.t.tAmECt),
                        role: "alert",
                        key: "dev-shelf-error-notice",
                    }),
                e.length > 0 ? e : null
            );
        }, [r, o]);
    return (0, l.jsx)(h.zJ, { upperInlineNoticeProps: u, shouldShowGlobalNotices: !0 });
}
function eM(e) {
    let { application: t } = e,
        n = (0, C.t4)((e) => e.unifiedCheckoutFlow);
    return n === d.C.SLAYER_STOREFRONT_CHECKOUT || n === d.C.PREMIUM_APPS_OTP_CHECKOUT
        ? (0, l.jsx)(eO, { application: t })
        : (0, l.jsx)(h.zJ, { upperInlineNoticeProps: null, shouldShowGlobalNotices: !0 });
}
function eL(e) {
    let t,
        { handlePaymentSourceAdd: n } = e,
        {
            unifiedCheckoutFlow: r,
            checkoutInvoicePreview: a,
            paymentSourceType: s,
        } = (0, C.t4)((e) => {
            let t = e.get("checkoutSelectedPaymentSource");
            return {
                unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                checkoutInvoicePreview: e.checkoutInvoicePreview,
                paymentSourceType: null != t ? t.type : null,
            };
        }),
        { isGift: c, giftRecipient: E } = (0, ef.Pv)(),
        {
            sku: S,
            application: I,
            eligiblePaymentGateways: y,
            disabled: A,
        } = (function () {
            let { selectedSkuId: e, purchaseState: t } = (0, C.t4)((e) => ({
                    selectedSkuId: e.selectedSkuId,
                    purchaseState: e.purchaseState,
                })),
                { application: n } = (0, eE.V)(),
                l = (0, eS.gU)();
            eg()(null != e, "Expected selectedSkuId");
            let i = l[e],
                r = i?.eligiblePaymentGateways;
            return (
                eg()(null != i, "SKU must exist and be fetched."),
                eg()(null != n, "Application must exist."),
                {
                    sku: i,
                    application: n,
                    eligiblePaymentGateways: r,
                    disabled: t === eI.h.PURCHASING || t === eI.h.COMPLETED,
                }
            );
        })(),
        _ = i.useMemo(
            () =>
                (function (e, t) {
                    let { skuId: n, paymentSourceType: i, isGift: r } = t;
                    return e === d.C.SLAYER_STOREFRONT_CHECKOUT
                        ? (0, l.jsx)(eA.EB, { paymentSourceType: i, skuId: n, isGift: r })
                        : (0, l.jsx)(eA.T3, { paymentSourceType: i });
                })(r, { skuId: S.id, paymentSourceType: s, isGift: c }),
            [r, S.id, s, c],
        ),
        T = i.useMemo(() => ({ paymentGatewayRestrictions: y, shouldUseUnifiedCheckoutUI: !0 }), [y]),
        N = (0, g.U)(),
        j =
            null != N && N.showPricingOptionToggle
                ? (0, l.jsx)(L, { pricingOptions: N.pricingOptions, disabled: A })
                : void 0,
        R = (0, l.jsx)(p.N, {
            label: x.intl.string(x.t["u+Cw58"]),
            location: "OneTimePurchaseReviewStepBody",
            onPaymentSourceAdd: n,
            additionalPaymentSourceDropdownProps: T,
            disabled: A,
            pricingOptionToggle: j,
            hideGiftCardToggle: null != N && !N.showGiftCardToggle,
            hidePaymentSourceDropdown: null != N && !N.showPaymentSourceDropdown,
            hideCurrencySelect: null != N && !N.showCurrencySelect,
        }),
        { product: O } = (0, ey.AO)({ sku: S }),
        {
            invoiceSummaryContent: M,
            priceText: w,
            invoiceTotalDueValue: U,
        } = ((t = (function () {
            var e, t;
            let n = (0, C.t4)((e) => e.get("checkoutOrderSummary")),
                { enabled: l } =
                    ((e = { location: "OneTimePurchaseReviewStepBody" }),
                    (t = { autoTrackExposure: null != n }),
                    { enabled: f.useConfig(e, t).enabled });
            return l ? n : null;
        })()),
        i.useMemo(() => {
            if (null != t)
                return {
                    invoiceSummaryContent: (0, l.jsx)(b, { orderSummary: t }),
                    priceText: t.lines.find((e) => e.type === v.pp.ITEM)?.amount ?? "",
                    invoiceTotalDueValue: t.total_due,
                };
            let { unifiedInvoiceSummaryProps: e, priceText: n } = (function (e) {
                let { sku: t, invoicePreview: n } = e,
                    l = [];
                if (null != n) {
                    let { discount: e, basePrice: i, showTaxes: r } = (0, ey.yh)({ invoicePreview: n });
                    (l.push({ id: "sku", label: ev(t), amount: i }),
                        null != e &&
                            l.push({
                                id: "discount",
                                label: e.description,
                                amount: e.amount > 0 ? -1 * e.amount : e.amount,
                            }),
                        r && l.push({ id: "tax", label: x.intl.string(x.t["/I8zmP"]), amount: n.tax }));
                    let a = (0, m.Dn)(n);
                    return (
                        null != a && l.push(a),
                        {
                            unifiedInvoiceSummaryProps: {
                                lineItems: l,
                                label: x.intl.string(P.default.eoXh7B),
                                currency: n.currency,
                                defaultExpanded: null != e || null != a,
                            },
                            priceText: (0, B.$g)(i, n.currency),
                            discount: e,
                        }
                    );
                }
                return { unifiedInvoiceSummaryProps: null, priceText: "", discount: null };
            })({ sku: S, invoicePreview: a });
            return {
                invoiceSummaryContent: null != e ? (0, l.jsx)(k.Vm, { ...e }) : null,
                priceText: n,
                invoiceTotalDueValue: null != a ? (0, B.$g)(a.getAmountDue(), a.currency) : void 0,
            };
        }, [t, S, a])),
        G = i.useMemo(() => {
            var e, t;
            return (
                (e = r),
                (t = { priceText: w, sku: S, application: I, giftRecipient: E }),
                e === d.C.SLAYER_STOREFRONT_CHECKOUT
                    ? (0, l.jsx)(eT, { ...t })
                    : e === d.C.GUILD_PRODUCT_CHECKOUT
                      ? (0, l.jsx)(eb, { ...t })
                      : e === d.C.COLLECTIBLES_CHECKOUT
                        ? (0, l.jsx)(eN, { ...t })
                        : (0, l.jsx)(e_, { ...t })
            );
        }, [r, S, I, E, w]),
        F = (0, D.g)(O ?? null),
        H = i.useMemo(
            () =>
                (function (e, t) {
                    let { invoicePreview: n, isGift: i, promotion: r, productLine: a } = t;
                    if (e === d.C.COLLECTIBLES_CHECKOUT) {
                        let e = (function (e, t, n) {
                            let l = e?.tenantMetadata?.collectibles?.blocks?.[en.D.CHECKOUT_OFFER_NOTICE];
                            if (null == e || null == l || !(0, ea.IT)(e)) return null;
                            let i = (0, er.o)({ block: l, promotion: e, locale: n, orbsBack: t });
                            return null == i
                                ? null
                                : { label: i.label, countdown: i.countdown, style: l.style, Icon: (0, eo.s)(l.icon) };
                        })(r, n?.orbsReward ?? null, ec.default.locale);
                        if (null != e) return (0, l.jsx)(eu.Q, { ...e });
                        let t = (function (e, t, n) {
                            let l = (0, J.AD)(e, n);
                            switch (l?.type) {
                                case Z.hE.TARGETED_OFFER:
                                    var i;
                                    let r, a;
                                    return (
                                        (i = l.reward),
                                        (r = i.checkout?.offerNotice),
                                        (a = r?.text),
                                        (0, ei.uJ)(a)
                                            ? null
                                            : {
                                                  Icon: (0, eo.s)(r?.icon),
                                                  text: (0, el.U)(a),
                                                  gradientColor: (0, X.aJ)(i.flavor),
                                              }
                                    );
                                case Z.hE.COLLECTION_SALE:
                                case Z.hE.COLLECTION_SEQUENCED_OFFER:
                                    return null;
                                case Z.hE.COLLECT_AND_CLAIM:
                                    return t
                                        ? null
                                        : (function (e) {
                                              if (e.rewardStatus !== K.GM.IN_PROGRESS) return null;
                                              let t = e.progress;
                                              if (null == t || null == e.endsAt) return null;
                                              let n = (0, es.X)(e.endsAt);
                                              return null == n
                                                  ? null
                                                  : {
                                                        Icon: W.TagIcon,
                                                        text: x.intl.formatToPlainString(x.t["/nFLZv"], {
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
                        let t = i ? x.t["ZV+aS9"] : x.t["0StwHe"];
                        return (0, l.jsx)(u.J, {
                            Icon: o.OrbsIcon,
                            text: x.intl.format(t, { orbCount: e }),
                            gradientColor: a === et.EZt.SOCIAL_LAYER_GAME_ITEM ? "green" : "default",
                        });
                    }
                    return null;
                })(r, { invoicePreview: a, isGift: c, promotion: F, productLine: S.productLine }),
            [r, a, c, F, S.productLine],
        ),
        V = i.useMemo(() => (null != H ? { headerBadgeText: x.intl.string(P.default.Fjpyfj) } : {}), [H]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            r === d.C.COLLECTIBLES_CHECKOUT &&
                (0, l.jsx)(eh, { requiredCheckoutFlow: d.C.COLLECTIBLES_CHECKOUT, invoicePreview: a, product: O }),
            (0, l.jsx)(h.T_, {
                headerBadgeConfig: V,
                purchaseItemContent: G,
                invoiceSummaryContent: M,
                paymentMethodContent: R,
                legalContent: _,
                promotionalNoticeContent: H,
                upperInlineNoticeContent: (0, l.jsx)(eM, { application: I }),
                footerInlineNoticeContent: (0, l.jsx)(eR, { productLine: S.productLine, application: I, isGift: c }),
                invoiceTotalDueLabel: x.intl.string(P.default.Zxav97),
                invoiceTotalDueValue: U,
            }),
        ],
    });
}
