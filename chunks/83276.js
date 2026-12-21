(n.d(t, { RL: () => eM, oO: () => eP, dL: () => eA }), n(321073));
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
    f = n(101502),
    C = n(503698),
    g = n.n(C),
    E = n(834730),
    S = n(725836),
    I = n(381247),
    y = n(26279),
    A = n(330446),
    v = n(146587),
    P = n(901645);
let x = new Set([y.pp.DISCOUNT, y.pp.GIFT_CARD_ADJUSTMENT, y.pp.ORBS_ADJUSTMENT]);
function _(e) {
    let { orderSummary: t } = e,
        { lines: n, total_adjustments: i } = t,
        r = n.filter((e) => e.type !== y.pp.ITEM);
    return 1 === r.length && r[0].type === y.pp.TAX
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { className: P.yF }),
                  (0, l.jsx)(S.gw, {
                      children: (0, l.jsx)("div", { className: P.sR, children: (0, l.jsx)(T, { line: r[0] }) }),
                  }),
              ],
          })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { className: g()(P.yF, P.s3) }),
                  r.length > 0 &&
                      (0, l.jsx)(I.h, {
                          label: v.intl.string(A.default.eoXh7B),
                          defaultExpanded: null != i,
                          collapsedContent:
                              null != i
                                  ? (0, l.jsx)(E.E, {
                                        variant: "body-md/medium",
                                        color: "text-feedback-positive",
                                        children: i,
                                    })
                                  : null,
                          children: n.map((e, t) => (0, l.jsx)(T, { line: e }, t)),
                      }),
              ],
          });
}
function T(e) {
    let { line: t } = e;
    return (0, l.jsx)(I.i, {
        label: t.label,
        value: t.amount,
        valueColor: x.has(t.type) ? "text-feedback-positive" : "text-muted",
    });
}
var b = n(150934),
    N = n(309954),
    j = n(682689),
    R = n(128221),
    O = n(751114);
let M = (e) => {
    let { pricingOptions: t, disabled: n } = e,
        { balance: r } = (0, N.W)(),
        {
            selectedPricingOption: a,
            setPricingOption: s,
            isOrderLocked: o,
        } = (0, j.t4)((e) => ({
            selectedPricingOption: e.get("checkoutSelectedPricingOption"),
            setPricingOption: e.setPricingOption,
            isOrderLocked: e.getIsOrderLocked(),
        })),
        u = i.useMemo(() => (0, R.IM)(t), [t]),
        c = i.useCallback(
            (e) => {
                null != u && s(e ? u.pricing_option : y.u4.FIAT);
            },
            [u, s],
        );
    if (null == u || null == u.orb_amount) return null;
    let d = u.orb_amount,
        m = a === u.pricing_option,
        p = null != r && r >= d,
        h = null != r ? v.intl.formatToPlainString(A.default.xfryaP, { orbAmount: r }) : void 0;
    return (0, l.jsx)("div", {
        className: O.k,
        children: (0, l.jsx)(b.S, {
            checked: m,
            onChange: c,
            disabled: n || o || (!m && !p),
            label: v.intl.formatToPlainString(A.default.htRfPJ, { orbAmount: d }),
            description: h,
        }),
    });
};
var L = n(744615),
    k = n(241989),
    w = n(818296),
    D = n(977445),
    U = n(525877),
    G = n(486020),
    F = n(580630),
    B = n(403581),
    H = n(278416),
    W = n(993408),
    V = n(1076),
    Y = n(288106),
    K = n(604913),
    Z = n(223311),
    q = n(65238),
    z = n(436912),
    $ = n(306396),
    Q = n(664749),
    J = n(518865),
    X = n(536572),
    ee = n(652215),
    et = n(651365),
    en = n(812095),
    el = n(240248),
    ei = n(305037),
    er = n(669470),
    ea = n(808598),
    es = n(22007),
    eo = n(865830),
    eu = n(773669),
    ec = n(287809),
    ed = n(927578),
    em = n(339385);
function ep(e) {
    let { requiredCheckoutFlow: t, invoicePreview: n, product: l } = e;
    return (
        !(function (e) {
            let { invoicePreview: t, product: n } = e,
                {
                    setCollectedModalOverrideTitle: l,
                    setCollectedModalOverrideDescription: r,
                    setCollectedModalGradientColor: a,
                    setCompletesCollectAndClaimPromotion: o,
                } = (0, V.z)(),
                u = (0, Z.A)(ee.FYj),
                c = (0, q.d3)(u)?.collectionId,
                d = (0, s.bG)([z.A], () => (null != c ? z.A.getSequencedOffersForCollection(c) : null));
            (0, i.useEffect)(() => {
                let e = (0, Q.AD)(u, t);
                switch (e?.type) {
                    case K.hE.COLLECT_AND_CLAIM: {
                        if (null == n) break;
                        let t = (0, Q.L0)(n, u),
                            i = t?.progress;
                        if (null == i) break;
                        let s = Math.min(i.current + (0, $.oO)(n, e.collectionId), i.target);
                        t?.rewardStatus === Y.GM.IN_PROGRESS
                            ? l(v.intl.formatToPlainString(v.t.Jkxtln, { current: s, target: i.target }))
                            : l(void 0);
                        let c = t?.rewardStatus === Y.GM.IN_PROGRESS && s >= i.target;
                        (r(
                            v.intl.formatToPlainString(c ? v.t.OUIULI : v.t["8yvdPi"], {
                                collectibleTitle: (0, X.VG)(n),
                            }),
                        ),
                            a(void 0),
                            o(c));
                        return;
                    }
                    case K.hE.TARGETED_OFFER: {
                        let { reward: t } = e;
                        (l(t.collected?.overrideTitle), r(void 0), a((0, J.lG)(t.flavor)), o(!1));
                        return;
                    }
                    case K.hE.COLLECTION_SALE: {
                        let { percentOff: t } = e;
                        (l(v.intl.formatToPlainString(v.t.VuV3Td, { discountOfferAmount: t })),
                            r(void 0),
                            a(void 0),
                            o(!1));
                        return;
                    }
                    case K.hE.COLLECTION_SEQUENCED_OFFER: {
                        if (null == n) break;
                        let { position: t } = e,
                            i = d?.promotions.some((e) => e.position > t) === !0;
                        (l(v.intl.formatToPlainString(v.t.LoVrW5, { day: t })),
                            r(
                                i
                                    ? v.intl.formatToPlainString(v.t.st59ZX, { collectibleTitle: (0, X.VG)(n) })
                                    : v.intl.formatToPlainString(v.t["4kp0AB"], { itemName: (0, X.VG)(n) }),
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
var eh = n(418200),
    ef = n(284009),
    eC = n.n(ef),
    eg = n(31823),
    eE = n(427675),
    eS = n(566980),
    eI = n(319820),
    ey = n(52635);
function eA(e) {
    return e.name;
}
let ev = {
    [r.R.BUNDLE]: () => v.intl.string(A.default["jM8/71"]),
    [r.R.AVATAR_DECORATION]: () => v.intl.string(A.default.r29Oel),
    [r.R.PROFILE_EFFECT]: () => v.intl.string(A.default.eTYAvF),
    [r.R.NAMEPLATE]: () => v.intl.string(A.default.of9bom),
    [r.R.PROFILE_FRAME]: () => v.intl.string(A.default.HzDn6w),
};
function eP(e) {
    let t = v.intl.string(A.default.iZe9Wy);
    if (null == e);
    else if (e.type in ev) return (0, ev[e.type])();
    return t;
}
function ex(e) {
    let {
            sku: t,
            collectiblesProduct: n,
            priceText: i,
            description: r = v.intl.string(A.default.iZe9Wy),
            giftRecipient: a,
            ...s
        } = e,
        o = (0, l.jsx)(k.WH, { sku: t, product: n }),
        u = eA(t);
    return (0, l.jsx)(k.f7, {
        description: r,
        price: i,
        graphic: o,
        label: u,
        target: null != a ? { type: "gift", user: a } : void 0,
        ...s,
    });
}
function e_(e) {
    let { application: t, sku: n } = e,
        { isSocialLayerGameItem: i } = (0, eI.AO)({ sku: n }),
        r = i ? v.intl.string(A.default.qwSlCO) : v.intl.string(A.default.iZe9Wy),
        a = i
            ? { header: t.name, headerIconSrc: G.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, size: 16 }) }
            : {};
    return (0, l.jsx)(ex, { ...e, description: r, ...a });
}
function eT(e) {
    let t = v.intl.string(A.default.hewwdA);
    return (0, l.jsx)(ex, { ...e, description: t });
}
function eb(e) {
    let { sku: t } = e,
        { product: n } = (0, eI.AO)({ sku: t }),
        i = eP(n),
        r =
            null != n
                ? (function (e) {
                      let t = ec.default.getCurrentUser(),
                          n = ed.Ay.canUseShopDiscounts(t),
                          l = (0, W.xM)(t),
                          i = (0, W.WD)(e, { hasShopDiscount: n, discount: (0, W.fT)(e, n) });
                      if (null != i && !i.showDefaultPriceOnly && i.showDiscountPrice) {
                          if (l === W.D0.NITRO)
                              return { PriceIcon: B.NitroWheelIcon, priceTooltip: v.intl.string(A.default.YUNJJa) };
                          if (l === W.D0.THIRDPARTY)
                              return { PriceIcon: H.TagIcon, priceTooltip: v.intl.string(em.default.DePOcS) };
                      }
                      return {};
                  })(n)
                : {};
    return (0, l.jsx)(ex, { ...e, description: i, collectiblesProduct: n, ...r });
}
function eN(e) {
    let { productLine: t, application: n, isGift: r } = e,
        a = (0, U.o)({ application: n, productLine: t, isGift: r }),
        s = i.useMemo(() => {
            let e = [];
            return (null != a && e.push(a), e.length > 0 ? e : null);
        }, [a]);
    return (0, l.jsx)(h.Wl, { footerInlineNoticeProps: s });
}
function ej(e) {
    let { productLine: t, application: n, isGift: i } = e;
    return (0, j.t4)((e) => e.unifiedCheckoutFlow) === d.C.SLAYER_STOREFRONT_CHECKOUT
        ? (0, l.jsx)(eN, { productLine: t, application: n, isGift: i })
        : null;
}
function eR(e) {
    let { application: t } = e,
        n = (0, s.bG)([c.A], () => c.A.getFetchState()),
        r = (0, D.uS)(t.id),
        o = t.supportsEmbeddedSurface(a.U.MAIN) && n === c.$.ERROR,
        u = i.useMemo(() => {
            let e = [];
            return (
                r &&
                    e.push({
                        type: "warning",
                        message: v.intl.string(v.t.OvMyMd),
                        role: "none",
                        key: "test-mode-warning-notice",
                    }),
                o &&
                    e.push({
                        type: "critical",
                        message: v.intl.string(v.t.tAmECt),
                        role: "alert",
                        key: "dev-shelf-error-notice",
                    }),
                e.length > 0 ? e : null
            );
        }, [r, o]);
    return (0, l.jsx)(h.zJ, { upperInlineNoticeProps: u, shouldShowGlobalNotices: !0 });
}
function eO(e) {
    let { application: t } = e,
        n = (0, j.t4)((e) => e.unifiedCheckoutFlow);
    return n === d.C.SLAYER_STOREFRONT_CHECKOUT || n === d.C.PREMIUM_APPS_OTP_CHECKOUT
        ? (0, l.jsx)(eR, { application: t })
        : (0, l.jsx)(h.zJ, { upperInlineNoticeProps: null, shouldShowGlobalNotices: !0 });
}
function eM(e) {
    let t,
        { handlePaymentSourceAdd: n } = e,
        {
            unifiedCheckoutFlow: r,
            checkoutInvoicePreview: a,
            paymentSourceType: s,
        } = (0, j.t4)((e) => {
            let t = e.get("checkoutSelectedPaymentSource");
            return {
                unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                checkoutInvoicePreview: e.checkoutInvoicePreview,
                paymentSourceType: null != t ? t.type : null,
            };
        }),
        { isGift: c, giftRecipient: C } = (0, eh.Pv)(),
        {
            sku: g,
            application: E,
            eligiblePaymentGateways: S,
            disabled: I,
        } = (function () {
            let { selectedSkuId: e, purchaseState: t } = (0, j.t4)((e) => ({
                    selectedSkuId: e.selectedSkuId,
                    purchaseState: e.purchaseState,
                })),
                { application: n } = (0, eg.V)(),
                l = (0, eE.gU)();
            eC()(null != e, "Expected selectedSkuId");
            let i = l[e],
                r = i?.eligiblePaymentGateways;
            return (
                eC()(null != i, "SKU must exist and be fetched."),
                eC()(null != n, "Application must exist."),
                {
                    sku: i,
                    application: n,
                    eligiblePaymentGateways: r,
                    disabled: t === eS.h.PURCHASING || t === eS.h.COMPLETED,
                }
            );
        })(),
        P = i.useMemo(
            () =>
                (function (e, t) {
                    let { skuId: n, paymentSourceType: i, isGift: r } = t;
                    return e === d.C.SLAYER_STOREFRONT_CHECKOUT
                        ? (0, l.jsx)(ey.EB, { paymentSourceType: i, skuId: n, isGift: r })
                        : (0, l.jsx)(ey.T3, { paymentSourceType: i });
                })(r, { skuId: g.id, paymentSourceType: s, isGift: c }),
            [r, g.id, s, c],
        ),
        x = i.useMemo(() => ({ paymentGatewayRestrictions: S, shouldUseUnifiedCheckoutUI: !0 }), [S]),
        T = (0, f.U)(),
        b =
            null != T && T.showPricingOptionToggle
                ? (0, l.jsx)(M, { pricingOptions: T.pricingOptions, disabled: I })
                : void 0,
        N = (0, l.jsx)(p.N, {
            label: v.intl.string(v.t["u+Cw58"]),
            location: "OneTimePurchaseReviewStepBody",
            onPaymentSourceAdd: n,
            additionalPaymentSourceDropdownProps: x,
            disabled: I,
            pricingOptionToggle: b,
            hideGiftCardToggle: null != T && !T.showGiftCardToggle,
            hidePaymentSourceDropdown: null != T && !T.showPaymentSourceDropdown,
            hideCurrencySelect: null != T && !T.showCurrencySelect,
        }),
        { product: R } = (0, eI.AO)({ sku: g }),
        {
            invoiceSummaryContent: O,
            priceText: k,
            invoiceTotalDueValue: D,
        } = ((t = (0, j.t4)((e) => e.get("checkoutOrderSummary"))),
        i.useMemo(() => {
            if (null != t)
                return {
                    invoiceSummaryContent: (0, l.jsx)(_, { orderSummary: t }),
                    priceText: t.lines.find((e) => e.type === y.pp.ITEM)?.amount ?? "",
                    invoiceTotalDueValue: t.total_due,
                };
            let { unifiedInvoiceSummaryProps: e, priceText: n } = (function (e) {
                let { sku: t, invoicePreview: n } = e,
                    l = [];
                if (null != n) {
                    let { discount: e, basePrice: i, showTaxes: r } = (0, eI.yh)({ invoicePreview: n });
                    (l.push({ id: "sku", label: eA(t), amount: i }),
                        null != e &&
                            l.push({
                                id: "discount",
                                label: e.description,
                                amount: e.amount > 0 ? -1 * e.amount : e.amount,
                            }),
                        r && l.push({ id: "tax", label: v.intl.string(v.t["/I8zmP"]), amount: n.tax }));
                    let a = (0, m.Dn)(n);
                    return (
                        null != a && l.push(a),
                        {
                            unifiedInvoiceSummaryProps: {
                                lineItems: l,
                                label: v.intl.string(A.default.eoXh7B),
                                currency: n.currency,
                                defaultExpanded: null != e || null != a,
                            },
                            priceText: (0, F.$g)(i, n.currency),
                            discount: e,
                        }
                    );
                }
                return { unifiedInvoiceSummaryProps: null, priceText: "", discount: null };
            })({ sku: g, invoicePreview: a });
            return {
                invoiceSummaryContent: null != e ? (0, l.jsx)(L.Vm, { ...e }) : null,
                priceText: n,
                invoiceTotalDueValue: null != a ? (0, F.$g)(a.getAmountDue(), a.currency) : void 0,
            };
        }, [t, g, a])),
        U = i.useMemo(() => {
            var e, t;
            return (
                (e = r),
                (t = { priceText: k, sku: g, application: E, giftRecipient: C }),
                e === d.C.SLAYER_STOREFRONT_CHECKOUT
                    ? (0, l.jsx)(e_, { ...t })
                    : e === d.C.GUILD_PRODUCT_CHECKOUT
                      ? (0, l.jsx)(eT, { ...t })
                      : e === d.C.COLLECTIBLES_CHECKOUT
                        ? (0, l.jsx)(eb, { ...t })
                        : (0, l.jsx)(ex, { ...t })
            );
        }, [r, g, E, C, k]),
        G = (0, w.g)(R ?? null),
        B = i.useMemo(
            () =>
                (function (e, t) {
                    let { invoicePreview: n, isGift: i, promotion: r, productLine: a } = t;
                    if (e === d.C.COLLECTIBLES_CHECKOUT) {
                        let e = (function (e, t, n) {
                            let l = e?.tenantMetadata?.collectibles?.blocks?.[et.D.CHECKOUT_OFFER_NOTICE];
                            if (null == e || null == l || !(0, er.IT)(e)) return null;
                            let i = (0, ei.o)({ block: l, promotion: e, locale: n, orbsBack: t });
                            return null == i
                                ? null
                                : { label: i.label, countdown: i.countdown, style: l.style, Icon: (0, es.s)(l.icon) };
                        })(r, n?.orbsReward ?? null, eu.default.locale);
                        if (null != e) return (0, l.jsx)(eo.Q, { ...e });
                        let t = (function (e, t, n) {
                            let l = (0, Q.AD)(e, n);
                            switch (l?.type) {
                                case K.hE.TARGETED_OFFER:
                                    var i;
                                    let r, a;
                                    return (
                                        (i = l.reward),
                                        (r = i.checkout?.offerNotice),
                                        (a = r?.text),
                                        (0, el.uJ)(a)
                                            ? null
                                            : {
                                                  Icon: (0, es.s)(r?.icon),
                                                  text: (0, en.U)(a),
                                                  gradientColor: (0, J.aJ)(i.flavor),
                                              }
                                    );
                                case K.hE.COLLECTION_SALE:
                                case K.hE.COLLECTION_SEQUENCED_OFFER:
                                    return null;
                                case K.hE.COLLECT_AND_CLAIM:
                                    return t
                                        ? null
                                        : (function (e) {
                                              if (e.rewardStatus !== Y.GM.IN_PROGRESS) return null;
                                              let t = e.progress;
                                              if (null == t || null == e.endsAt) return null;
                                              let n = (0, ea.X)(e.endsAt);
                                              return null == n
                                                  ? null
                                                  : {
                                                        Icon: H.TagIcon,
                                                        text: v.intl.formatToPlainString(v.t["/nFLZv"], {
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
                        let t = i ? v.t["ZV+aS9"] : v.t["0StwHe"];
                        return (0, l.jsx)(u.J, {
                            Icon: o.OrbsIcon,
                            text: v.intl.format(t, { orbCount: e }),
                            gradientColor: a === ee.EZt.SOCIAL_LAYER_GAME_ITEM ? "green" : "default",
                        });
                    }
                    return null;
                })(r, { invoicePreview: a, isGift: c, promotion: G, productLine: g.productLine }),
            [r, a, c, G, g.productLine],
        ),
        W = i.useMemo(() => (null != B ? { headerBadgeText: v.intl.string(A.default.Fjpyfj) } : {}), [B]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            r === d.C.COLLECTIBLES_CHECKOUT &&
                (0, l.jsx)(ep, { requiredCheckoutFlow: d.C.COLLECTIBLES_CHECKOUT, invoicePreview: a, product: R }),
            (0, l.jsx)(h.T_, {
                headerBadgeConfig: W,
                purchaseItemContent: U,
                invoiceSummaryContent: O,
                paymentMethodContent: N,
                legalContent: P,
                promotionalNoticeContent: B,
                upperInlineNoticeContent: (0, l.jsx)(eO, { application: E }),
                footerInlineNoticeContent: (0, l.jsx)(ej, { productLine: g.productLine, application: E, isGift: c }),
                invoiceTotalDueLabel: v.intl.string(A.default.Zxav97),
                invoiceTotalDueValue: D,
            }),
        ],
    });
}
