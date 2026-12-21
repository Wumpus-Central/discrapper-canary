(n.d(t, { RL: () => eO, oO: () => ev, dL: () => ey }), n(321073));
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
var b = n(309954),
    N = n(682689),
    j = n(128221),
    R = n(950232);
let O = (e) => {
    let { pricingOptions: t, disabled: n } = e,
        { balance: r } = (0, b.W)(),
        {
            selectedPricingOption: a,
            setPricingOption: s,
            isOrderLocked: o,
        } = (0, N.t4)((e) => ({
            selectedPricingOption: e.get("checkoutSelectedPricingOption"),
            setPricingOption: e.setPricingOption,
            isOrderLocked: e.getIsOrderLocked(),
        })),
        u = i.useMemo(() => (0, j.IM)(t), [t]),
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
    return (0, l.jsx)(R.k, {
        checked: m,
        onChange: c,
        disabled: n || o || (!m && !p),
        label: v.intl.formatToPlainString(A.default.htRfPJ, { orbAmount: d }),
        description: h,
    });
};
var M = n(744615),
    L = n(241989),
    k = n(818296),
    w = n(977445),
    D = n(525877),
    U = n(486020),
    G = n(580630),
    F = n(403581),
    B = n(278416),
    H = n(993408),
    W = n(1076),
    V = n(288106),
    Y = n(604913),
    K = n(223311),
    Z = n(65238),
    q = n(436912),
    z = n(306396),
    $ = n(664749),
    Q = n(518865),
    J = n(536572),
    X = n(652215),
    ee = n(651365),
    et = n(812095),
    en = n(240248),
    el = n(305037),
    ei = n(669470),
    er = n(808598),
    ea = n(22007),
    es = n(865830),
    eo = n(773669),
    eu = n(287809),
    ec = n(927578),
    ed = n(339385);
function em(e) {
    let { requiredCheckoutFlow: t, invoicePreview: n, product: l } = e;
    return (
        !(function (e) {
            let { invoicePreview: t, product: n } = e,
                {
                    setCollectedModalOverrideTitle: l,
                    setCollectedModalOverrideDescription: r,
                    setCollectedModalGradientColor: a,
                    setCompletesCollectAndClaimPromotion: o,
                } = (0, W.z)(),
                u = (0, K.A)(X.FYj),
                c = (0, Z.d3)(u)?.collectionId,
                d = (0, s.bG)([q.A], () => (null != c ? q.A.getSequencedOffersForCollection(c) : null));
            (0, i.useEffect)(() => {
                let e = (0, $.AD)(u, t);
                switch (e?.type) {
                    case Y.hE.COLLECT_AND_CLAIM: {
                        if (null == n) break;
                        let t = (0, $.L0)(n, u),
                            i = t?.progress;
                        if (null == i) break;
                        let s = Math.min(i.current + (0, z.oO)(n, e.collectionId), i.target);
                        t?.rewardStatus === V.GM.IN_PROGRESS
                            ? l(v.intl.formatToPlainString(v.t.Jkxtln, { current: s, target: i.target }))
                            : l(void 0);
                        let c = t?.rewardStatus === V.GM.IN_PROGRESS && s >= i.target;
                        (r(
                            v.intl.formatToPlainString(c ? v.t.OUIULI : v.t["8yvdPi"], {
                                collectibleTitle: (0, J.VG)(n),
                            }),
                        ),
                            a(void 0),
                            o(c));
                        return;
                    }
                    case Y.hE.TARGETED_OFFER: {
                        let { reward: t } = e;
                        (l(t.collected?.overrideTitle), r(void 0), a((0, Q.lG)(t.flavor)), o(!1));
                        return;
                    }
                    case Y.hE.COLLECTION_SALE: {
                        let { percentOff: t } = e;
                        (l(v.intl.formatToPlainString(v.t.VuV3Td, { discountOfferAmount: t })),
                            r(void 0),
                            a(void 0),
                            o(!1));
                        return;
                    }
                    case Y.hE.COLLECTION_SEQUENCED_OFFER: {
                        if (null == n) break;
                        let { position: t } = e,
                            i = d?.promotions.some((e) => e.position > t) === !0;
                        (l(v.intl.formatToPlainString(v.t.LoVrW5, { day: t })),
                            r(
                                i
                                    ? v.intl.formatToPlainString(v.t.st59ZX, { collectibleTitle: (0, J.VG)(n) })
                                    : v.intl.formatToPlainString(v.t["4kp0AB"], { itemName: (0, J.VG)(n) }),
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
var ep = n(418200),
    eh = n(284009),
    ef = n.n(eh),
    eC = n(31823),
    eg = n(427675),
    eE = n(566980),
    eS = n(319820),
    eI = n(52635);
function ey(e) {
    return e.name;
}
let eA = {
    [r.R.BUNDLE]: () => v.intl.string(A.default["jM8/71"]),
    [r.R.AVATAR_DECORATION]: () => v.intl.string(A.default.r29Oel),
    [r.R.PROFILE_EFFECT]: () => v.intl.string(A.default.eTYAvF),
    [r.R.NAMEPLATE]: () => v.intl.string(A.default.of9bom),
    [r.R.PROFILE_FRAME]: () => v.intl.string(A.default.HzDn6w),
};
function ev(e) {
    let t = v.intl.string(A.default.iZe9Wy);
    if (null == e);
    else if (e.type in eA) return (0, eA[e.type])();
    return t;
}
function eP(e) {
    let {
            sku: t,
            collectiblesProduct: n,
            priceText: i,
            description: r = v.intl.string(A.default.iZe9Wy),
            giftRecipient: a,
            ...s
        } = e,
        o = (0, l.jsx)(L.WH, { sku: t, product: n }),
        u = ey(t);
    return (0, l.jsx)(L.f7, {
        description: r,
        price: i,
        graphic: o,
        label: u,
        target: null != a ? { type: "gift", user: a } : void 0,
        ...s,
    });
}
function ex(e) {
    let { application: t, sku: n } = e,
        { isSocialLayerGameItem: i } = (0, eS.AO)({ sku: n }),
        r = i ? v.intl.string(A.default.qwSlCO) : v.intl.string(A.default.iZe9Wy),
        a = i
            ? { header: t.name, headerIconSrc: U.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, size: 16 }) }
            : {};
    return (0, l.jsx)(eP, { ...e, description: r, ...a });
}
function e_(e) {
    let t = v.intl.string(A.default.hewwdA);
    return (0, l.jsx)(eP, { ...e, description: t });
}
function eT(e) {
    let { sku: t } = e,
        { product: n } = (0, eS.AO)({ sku: t }),
        i = ev(n),
        r =
            null != n
                ? (function (e) {
                      let t = eu.default.getCurrentUser(),
                          n = ec.Ay.canUseShopDiscounts(t),
                          l = (0, H.xM)(t),
                          i = (0, H.WD)(e, { hasShopDiscount: n, discount: (0, H.fT)(e, n) });
                      if (null != i && !i.showDefaultPriceOnly && i.showDiscountPrice) {
                          if (l === H.D0.NITRO)
                              return { PriceIcon: F.NitroWheelIcon, priceTooltip: v.intl.string(A.default.YUNJJa) };
                          if (l === H.D0.THIRDPARTY)
                              return { PriceIcon: B.TagIcon, priceTooltip: v.intl.string(ed.default.DePOcS) };
                      }
                      return {};
                  })(n)
                : {};
    return (0, l.jsx)(eP, { ...e, description: i, collectiblesProduct: n, ...r });
}
function eb(e) {
    let { productLine: t, application: n, isGift: r } = e,
        a = (0, D.o)({ application: n, productLine: t, isGift: r }),
        s = i.useMemo(() => {
            let e = [];
            return (null != a && e.push(a), e.length > 0 ? e : null);
        }, [a]);
    return (0, l.jsx)(h.Wl, { footerInlineNoticeProps: s });
}
function eN(e) {
    let { productLine: t, application: n, isGift: i } = e;
    return (0, N.t4)((e) => e.unifiedCheckoutFlow) === d.C.SLAYER_STOREFRONT_CHECKOUT
        ? (0, l.jsx)(eb, { productLine: t, application: n, isGift: i })
        : null;
}
function ej(e) {
    let { application: t } = e,
        n = (0, s.bG)([c.A], () => c.A.getFetchState()),
        r = (0, w.uS)(t.id),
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
function eR(e) {
    let { application: t } = e,
        n = (0, N.t4)((e) => e.unifiedCheckoutFlow);
    return n === d.C.SLAYER_STOREFRONT_CHECKOUT || n === d.C.PREMIUM_APPS_OTP_CHECKOUT
        ? (0, l.jsx)(ej, { application: t })
        : (0, l.jsx)(h.zJ, { upperInlineNoticeProps: null, shouldShowGlobalNotices: !0 });
}
function eO(e) {
    let t,
        { handlePaymentSourceAdd: n } = e,
        {
            unifiedCheckoutFlow: r,
            checkoutInvoicePreview: a,
            paymentSourceType: s,
        } = (0, N.t4)((e) => {
            let t = e.get("checkoutSelectedPaymentSource");
            return {
                unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                checkoutInvoicePreview: e.checkoutInvoicePreview,
                paymentSourceType: null != t ? t.type : null,
            };
        }),
        { isGift: c, giftRecipient: C } = (0, ep.Pv)(),
        {
            sku: g,
            application: E,
            eligiblePaymentGateways: S,
            disabled: I,
        } = (function () {
            let { selectedSkuId: e, purchaseState: t } = (0, N.t4)((e) => ({
                    selectedSkuId: e.selectedSkuId,
                    purchaseState: e.purchaseState,
                })),
                { application: n } = (0, eC.V)(),
                l = (0, eg.gU)();
            ef()(null != e, "Expected selectedSkuId");
            let i = l[e],
                r = i?.eligiblePaymentGateways;
            return (
                ef()(null != i, "SKU must exist and be fetched."),
                ef()(null != n, "Application must exist."),
                {
                    sku: i,
                    application: n,
                    eligiblePaymentGateways: r,
                    disabled: t === eE.h.PURCHASING || t === eE.h.COMPLETED,
                }
            );
        })(),
        P = i.useMemo(
            () =>
                (function (e, t) {
                    let { skuId: n, paymentSourceType: i, isGift: r } = t;
                    return e === d.C.SLAYER_STOREFRONT_CHECKOUT
                        ? (0, l.jsx)(eI.EB, { paymentSourceType: i, skuId: n, isGift: r })
                        : (0, l.jsx)(eI.T3, { paymentSourceType: i });
                })(r, { skuId: g.id, paymentSourceType: s, isGift: c }),
            [r, g.id, s, c],
        ),
        x = i.useMemo(() => ({ paymentGatewayRestrictions: S, shouldUseUnifiedCheckoutUI: !0 }), [S]),
        T = (0, f.U)(),
        b =
            null != T && T.showPricingOptionToggle
                ? (0, l.jsx)(O, { pricingOptions: T.pricingOptions, disabled: I })
                : void 0,
        j = (0, l.jsx)(p.N, {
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
        { product: R } = (0, eS.AO)({ sku: g }),
        {
            invoiceSummaryContent: L,
            priceText: w,
            invoiceTotalDueValue: D,
        } = ((t = (0, N.t4)((e) => e.get("checkoutOrderSummary"))),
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
                    let { discount: e, basePrice: i, showTaxes: r } = (0, eS.yh)({ invoicePreview: n });
                    (l.push({ id: "sku", label: ey(t), amount: i }),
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
                            priceText: (0, G.$g)(i, n.currency),
                            discount: e,
                        }
                    );
                }
                return { unifiedInvoiceSummaryProps: null, priceText: "", discount: null };
            })({ sku: g, invoicePreview: a });
            return {
                invoiceSummaryContent: null != e ? (0, l.jsx)(M.Vm, { ...e }) : null,
                priceText: n,
                invoiceTotalDueValue: null != a ? (0, G.$g)(a.getAmountDue(), a.currency) : void 0,
            };
        }, [t, g, a])),
        U = i.useMemo(() => {
            var e, t;
            return (
                (e = r),
                (t = { priceText: w, sku: g, application: E, giftRecipient: C }),
                e === d.C.SLAYER_STOREFRONT_CHECKOUT
                    ? (0, l.jsx)(ex, { ...t })
                    : e === d.C.GUILD_PRODUCT_CHECKOUT
                      ? (0, l.jsx)(e_, { ...t })
                      : e === d.C.COLLECTIBLES_CHECKOUT
                        ? (0, l.jsx)(eT, { ...t })
                        : (0, l.jsx)(eP, { ...t })
            );
        }, [r, g, E, C, w]),
        F = (0, k.g)(R ?? null),
        H = i.useMemo(
            () =>
                (function (e, t) {
                    let { invoicePreview: n, isGift: i, promotion: r, productLine: a } = t;
                    if (e === d.C.COLLECTIBLES_CHECKOUT) {
                        let e = (function (e, t, n) {
                            let l = e?.tenantMetadata?.collectibles?.blocks?.[ee.D.CHECKOUT_OFFER_NOTICE];
                            if (null == e || null == l || !(0, ei.IT)(e)) return null;
                            let i = (0, el.o)({ block: l, promotion: e, locale: n, orbsBack: t });
                            return null == i
                                ? null
                                : { label: i.label, countdown: i.countdown, style: l.style, Icon: (0, ea.s)(l.icon) };
                        })(r, n?.orbsReward ?? null, eo.default.locale);
                        if (null != e) return (0, l.jsx)(es.Q, { ...e });
                        let t = (function (e, t, n) {
                            let l = (0, $.AD)(e, n);
                            switch (l?.type) {
                                case Y.hE.TARGETED_OFFER:
                                    var i;
                                    let r, a;
                                    return (
                                        (i = l.reward),
                                        (r = i.checkout?.offerNotice),
                                        (a = r?.text),
                                        (0, en.uJ)(a)
                                            ? null
                                            : {
                                                  Icon: (0, ea.s)(r?.icon),
                                                  text: (0, et.U)(a),
                                                  gradientColor: (0, Q.aJ)(i.flavor),
                                              }
                                    );
                                case Y.hE.COLLECTION_SALE:
                                case Y.hE.COLLECTION_SEQUENCED_OFFER:
                                    return null;
                                case Y.hE.COLLECT_AND_CLAIM:
                                    return t
                                        ? null
                                        : (function (e) {
                                              if (e.rewardStatus !== V.GM.IN_PROGRESS) return null;
                                              let t = e.progress;
                                              if (null == t || null == e.endsAt) return null;
                                              let n = (0, er.X)(e.endsAt);
                                              return null == n
                                                  ? null
                                                  : {
                                                        Icon: B.TagIcon,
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
                            gradientColor: a === X.EZt.SOCIAL_LAYER_GAME_ITEM ? "green" : "default",
                        });
                    }
                    return null;
                })(r, { invoicePreview: a, isGift: c, promotion: F, productLine: g.productLine }),
            [r, a, c, F, g.productLine],
        ),
        W = i.useMemo(() => (null != H ? { headerBadgeText: v.intl.string(A.default.Fjpyfj) } : {}), [H]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            r === d.C.COLLECTIBLES_CHECKOUT &&
                (0, l.jsx)(em, { requiredCheckoutFlow: d.C.COLLECTIBLES_CHECKOUT, invoicePreview: a, product: R }),
            (0, l.jsx)(h.T_, {
                headerBadgeConfig: W,
                purchaseItemContent: U,
                invoiceSummaryContent: L,
                paymentMethodContent: j,
                legalContent: P,
                promotionalNoticeContent: H,
                upperInlineNoticeContent: (0, l.jsx)(eR, { application: E }),
                footerInlineNoticeContent: (0, l.jsx)(eN, { productLine: g.productLine, application: E, isGift: c }),
                invoiceTotalDueLabel: v.intl.string(A.default.Zxav97),
                invoiceTotalDueValue: D,
            }),
        ],
    });
}
