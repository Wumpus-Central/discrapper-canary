(n.d(t, { RL: () => eb, oO: () => eS, dL: () => eE }), n(321073));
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
var C = n(125423),
    E = n(503698),
    g = n.n(E),
    S = n(834730),
    I = n(725836),
    y = n(381247),
    A = n(26279),
    v = n(60498),
    P = n(146587),
    x = n(901645);
let _ = new Set([A.pp.DISCOUNT, A.pp.GIFT_CARD_ADJUSTMENT]);
function T(e) {
    let { orderSummary: t } = e,
        { lines: n, total_adjustments: i } = t,
        r = n.filter((e) => e.type !== A.pp.ITEM);
    return 1 === r.length && r[0].type === A.pp.TAX
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { className: x.yF }),
                  (0, l.jsx)(I.gw, {
                      children: (0, l.jsx)("div", { className: x.sR, children: (0, l.jsx)(b, { line: r[0] }) }),
                  }),
              ],
          })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", { className: g()(x.yF, x.s3) }),
                  r.length > 0 &&
                      (0, l.jsx)(y.h, {
                          label: P.intl.string(v.default.eoXh7B),
                          defaultExpanded: null != i,
                          collapsedContent:
                              null != i
                                  ? (0, l.jsx)(S.E, {
                                        variant: "body-md/medium",
                                        color: "text-feedback-positive",
                                        children: i,
                                    })
                                  : null,
                          children: n.map((e, t) => (0, l.jsx)(b, { line: e }, t)),
                      }),
              ],
          });
}
function b(e) {
    let { line: t } = e;
    return (0, l.jsx)(y.i, {
        label: t.label,
        value: t.amount,
        valueColor: _.has(t.type) ? "text-feedback-positive" : "text-muted",
    });
}
var N = n(744615),
    j = n(241989),
    R = n(818296),
    O = n(977445),
    L = n(525877),
    M = n(486020),
    k = n(580630),
    w = n(403581),
    D = n(278416),
    U = n(993408),
    G = n(1076),
    F = n(288106),
    B = n(604913),
    H = n(223311),
    W = n(65238),
    V = n(436912),
    Y = n(306396),
    K = n(664749),
    Z = n(518865),
    q = n(536572),
    z = n(652215),
    $ = n(651365),
    Q = n(812095),
    J = n(240248),
    X = n(305037),
    ee = n(669470),
    et = n(808598),
    en = n(22007),
    el = n(865830),
    ei = n(773669),
    er = n(287809),
    ea = n(927578),
    es = n(246317);
function eo(e) {
    let { requiredCheckoutFlow: t, invoicePreview: n, product: l } = e;
    return (
        !(function (e) {
            let { invoicePreview: t, product: n } = e,
                {
                    setCollectedModalOverrideTitle: l,
                    setCollectedModalOverrideDescription: r,
                    setCollectedModalGradientColor: a,
                    setCompletesCollectAndClaimPromotion: o,
                } = (0, G.z)(),
                u = (0, H.A)(z.FYj),
                c = (0, W.d3)(u)?.collectionId,
                d = (0, s.bG)([V.A], () => (null != c ? V.A.getSequencedOffersForCollection(c) : null));
            (0, i.useEffect)(() => {
                let e = (0, K.AD)(u, t);
                switch (e?.type) {
                    case B.hE.COLLECT_AND_CLAIM: {
                        if (null == n) break;
                        let t = (0, K.L0)(n, u),
                            i = t?.progress;
                        if (null == i) break;
                        let s = Math.min(i.current + (0, Y.oO)(n, e.collectionId), i.target);
                        t?.rewardStatus === F.GM.IN_PROGRESS
                            ? l(P.intl.formatToPlainString(P.t.Jkxtln, { current: s, target: i.target }))
                            : l(void 0);
                        let c = t?.rewardStatus === F.GM.IN_PROGRESS && s >= i.target;
                        (r(
                            P.intl.formatToPlainString(c ? P.t.OUIULI : P.t["8yvdPi"], {
                                collectibleTitle: (0, q.VG)(n),
                            }),
                        ),
                            a(void 0),
                            o(c));
                        return;
                    }
                    case B.hE.TARGETED_OFFER: {
                        let { reward: t } = e;
                        (l(t.collected?.overrideTitle), r(void 0), a((0, Z.lG)(t.flavor)), o(!1));
                        return;
                    }
                    case B.hE.COLLECTION_SALE: {
                        let { percentOff: t } = e;
                        (l(P.intl.formatToPlainString(P.t.VuV3Td, { discountOfferAmount: t })),
                            r(void 0),
                            a(void 0),
                            o(!1));
                        return;
                    }
                    case B.hE.COLLECTION_SEQUENCED_OFFER: {
                        if (null == n) break;
                        let { position: t } = e,
                            i = d?.promotions.some((e) => e.position > t) === !0;
                        (l(P.intl.formatToPlainString(P.t.LoVrW5, { day: t })),
                            r(
                                i
                                    ? P.intl.formatToPlainString(P.t.st59ZX, { collectibleTitle: (0, q.VG)(n) })
                                    : P.intl.formatToPlainString(P.t["4kp0AB"], { itemName: (0, q.VG)(n) }),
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
var eu = n(418200),
    ec = n(284009),
    ed = n.n(ec),
    em = n(31823),
    ep = n(427675),
    eh = n(566980),
    ef = n(319820),
    eC = n(52635);
function eE(e) {
    return e.name;
}
let eg = {
    [r.R.BUNDLE]: () => P.intl.string(v.default["jM8/71"]),
    [r.R.AVATAR_DECORATION]: () => P.intl.string(v.default.r29Oel),
    [r.R.PROFILE_EFFECT]: () => P.intl.string(v.default.eTYAvF),
    [r.R.NAMEPLATE]: () => P.intl.string(v.default.of9bom),
    [r.R.PROFILE_FRAME]: () => P.intl.string(v.default.HzDn6w),
};
function eS(e) {
    let t = P.intl.string(v.default.iZe9Wy);
    if (null == e);
    else if (e.type in eg) return (0, eg[e.type])();
    return t;
}
function eI(e) {
    let {
            sku: t,
            collectiblesProduct: n,
            priceText: i,
            description: r = P.intl.string(v.default.iZe9Wy),
            giftRecipient: a,
            ...s
        } = e,
        o = (0, l.jsx)(j.WH, { sku: t, product: n }),
        u = eE(t);
    return (0, l.jsx)(j.f7, {
        description: r,
        price: i,
        graphic: o,
        label: u,
        target: null != a ? { type: "gift", user: a } : void 0,
        ...s,
    });
}
function ey(e) {
    let { application: t, sku: n } = e,
        { isSocialLayerGameItem: i } = (0, ef.AO)({ sku: n }),
        r = i ? P.intl.string(v.default.qwSlCO) : P.intl.string(v.default.iZe9Wy),
        a = i
            ? { header: t.name, headerIconSrc: M.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, size: 16 }) }
            : {};
    return (0, l.jsx)(eI, { ...e, description: r, ...a });
}
function eA(e) {
    let t = P.intl.string(v.default.hewwdA);
    return (0, l.jsx)(eI, { ...e, description: t });
}
function ev(e) {
    let { sku: t } = e,
        { product: n } = (0, ef.AO)({ sku: t }),
        i = eS(n),
        r =
            null != n
                ? (function (e) {
                      let t = er.default.getCurrentUser(),
                          n = ea.Ay.canUseShopDiscounts(t),
                          l = (0, U.xM)(t),
                          i = (0, U.WD)(e, { hasShopDiscount: n, discount: (0, U.fT)(e, n) });
                      if (null != i && !i.showDefaultPriceOnly && i.showDiscountPrice) {
                          if (l === U.D0.NITRO)
                              return { PriceIcon: w.NitroWheelIcon, priceTooltip: P.intl.string(v.default.YUNJJa) };
                          if (l === U.D0.THIRDPARTY)
                              return { PriceIcon: D.TagIcon, priceTooltip: P.intl.string(es.default.DePOcS) };
                      }
                      return {};
                  })(n)
                : {};
    return (0, l.jsx)(eI, { ...e, description: i, collectiblesProduct: n, ...r });
}
function eP(e) {
    let { productLine: t, application: n, isGift: r } = e,
        a = (0, L.o)({ application: n, productLine: t, isGift: r }),
        s = i.useMemo(() => {
            let e = [];
            return (null != a && e.push(a), e.length > 0 ? e : null);
        }, [a]);
    return (0, l.jsx)(h.Wl, { footerInlineNoticeProps: s });
}
function ex(e) {
    let { productLine: t, application: n, isGift: i } = e;
    return (0, C.t4)((e) => e.unifiedCheckoutFlow) === d.C.SLAYER_STOREFRONT_CHECKOUT
        ? (0, l.jsx)(eP, { productLine: t, application: n, isGift: i })
        : null;
}
function e_(e) {
    let { application: t } = e,
        n = (0, s.bG)([c.A], () => c.A.getFetchState()),
        r = (0, O.uS)(t.id),
        o = t.supportsEmbeddedSurface(a.U.MAIN) && n === c.$.ERROR,
        u = i.useMemo(() => {
            let e = [];
            return (
                r &&
                    e.push({
                        type: "warning",
                        message: P.intl.string(P.t.OvMyMd),
                        role: "none",
                        key: "test-mode-warning-notice",
                    }),
                o &&
                    e.push({
                        type: "critical",
                        message: P.intl.string(P.t.tAmECt),
                        role: "alert",
                        key: "dev-shelf-error-notice",
                    }),
                e.length > 0 ? e : null
            );
        }, [r, o]);
    return (0, l.jsx)(h.zJ, { upperInlineNoticeProps: u, shouldShowGlobalNotices: !0 });
}
function eT(e) {
    let { application: t } = e,
        n = (0, C.t4)((e) => e.unifiedCheckoutFlow);
    return n === d.C.SLAYER_STOREFRONT_CHECKOUT || n === d.C.PREMIUM_APPS_OTP_CHECKOUT
        ? (0, l.jsx)(e_, { application: t })
        : (0, l.jsx)(h.zJ, { upperInlineNoticeProps: null, shouldShowGlobalNotices: !0 });
}
function eb(e) {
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
        { isGift: c, giftRecipient: E } = (0, eu.Pv)(),
        {
            sku: g,
            application: S,
            eligiblePaymentGateways: I,
            disabled: y,
        } = (function () {
            let { selectedSkuId: e, purchaseState: t } = (0, C.t4)((e) => ({
                    selectedSkuId: e.selectedSkuId,
                    purchaseState: e.purchaseState,
                })),
                { application: n } = (0, em.V)(),
                l = (0, ep.gU)();
            ed()(null != e, "Expected selectedSkuId");
            let i = l[e],
                r = i?.eligiblePaymentGateways;
            return (
                ed()(null != i, "SKU must exist and be fetched."),
                ed()(null != n, "Application must exist."),
                {
                    sku: i,
                    application: n,
                    eligiblePaymentGateways: r,
                    disabled: t === eh.h.PURCHASING || t === eh.h.COMPLETED,
                }
            );
        })(),
        x = i.useMemo(
            () =>
                (function (e, t) {
                    let { skuId: n, paymentSourceType: i, isGift: r } = t;
                    return e === d.C.SLAYER_STOREFRONT_CHECKOUT
                        ? (0, l.jsx)(eC.EB, { paymentSourceType: i, skuId: n, isGift: r })
                        : (0, l.jsx)(eC.T3, { paymentSourceType: i });
                })(r, { skuId: g.id, paymentSourceType: s, isGift: c }),
            [r, g.id, s, c],
        ),
        _ = i.useMemo(() => ({ paymentGatewayRestrictions: I, shouldUseUnifiedCheckoutUI: !0 }), [I]),
        b = (0, l.jsx)(p.N, {
            label: P.intl.string(P.t["u+Cw58"]),
            location: "OneTimePurchaseReviewStepBody",
            onPaymentSourceAdd: n,
            additionalPaymentSourceDropdownProps: _,
            disabled: y,
        }),
        { product: j } = (0, ef.AO)({ sku: g }),
        {
            invoiceSummaryContent: O,
            priceText: L,
            invoiceTotalDueValue: M,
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
                    invoiceSummaryContent: (0, l.jsx)(T, { orderSummary: t }),
                    priceText: t.lines.find((e) => e.type === A.pp.ITEM)?.amount ?? "",
                    invoiceTotalDueValue: t.total_due,
                };
            let { unifiedInvoiceSummaryProps: e, priceText: n } = (function (e) {
                let { sku: t, invoicePreview: n } = e,
                    l = [];
                if (null != n) {
                    let { discount: e, basePrice: i, showTaxes: r } = (0, ef.yh)({ invoicePreview: n });
                    (l.push({ id: "sku", label: eE(t), amount: i }),
                        null != e &&
                            l.push({
                                id: "discount",
                                label: e.description,
                                amount: e.amount > 0 ? -1 * e.amount : e.amount,
                            }),
                        r && l.push({ id: "tax", label: P.intl.string(P.t["/I8zmP"]), amount: n.tax }));
                    let a = (0, m.Dn)(n);
                    return (
                        null != a && l.push(a),
                        {
                            unifiedInvoiceSummaryProps: {
                                lineItems: l,
                                label: P.intl.string(v.default.eoXh7B),
                                currency: n.currency,
                                defaultExpanded: null != e || null != a,
                            },
                            priceText: (0, k.$g)(i, n.currency),
                            discount: e,
                        }
                    );
                }
                return { unifiedInvoiceSummaryProps: null, priceText: "", discount: null };
            })({ sku: g, invoicePreview: a });
            return {
                invoiceSummaryContent: null != e ? (0, l.jsx)(N.Vm, { ...e }) : null,
                priceText: n,
                invoiceTotalDueValue: null != a ? (0, k.$g)(a.getAmountDue(), a.currency) : void 0,
            };
        }, [t, g, a])),
        w = i.useMemo(() => {
            var e, t;
            return (
                (e = r),
                (t = { priceText: L, sku: g, application: S, giftRecipient: E }),
                e === d.C.SLAYER_STOREFRONT_CHECKOUT
                    ? (0, l.jsx)(ey, { ...t })
                    : e === d.C.GUILD_PRODUCT_CHECKOUT
                      ? (0, l.jsx)(eA, { ...t })
                      : e === d.C.COLLECTIBLES_CHECKOUT
                        ? (0, l.jsx)(ev, { ...t })
                        : (0, l.jsx)(eI, { ...t })
            );
        }, [r, g, S, E, L]),
        U = (0, R.g)(j ?? null),
        G = i.useMemo(
            () =>
                (function (e, t) {
                    let { invoicePreview: n, isGift: i, promotion: r, productLine: a } = t;
                    if (e === d.C.COLLECTIBLES_CHECKOUT) {
                        let e = (function (e, t, n) {
                            let l = e?.tenantMetadata?.collectibles?.blocks?.[$.D.CHECKOUT_OFFER_NOTICE];
                            if (null == e || null == l || !(0, ee.IT)(e)) return null;
                            let i = (0, X.o)({ block: l, promotion: e, locale: n, orbsBack: t });
                            return null == i
                                ? null
                                : { label: i.label, countdown: i.countdown, style: l.style, Icon: (0, en.s)(l.icon) };
                        })(r, n?.orbsReward ?? null, ei.default.locale);
                        if (null != e) return (0, l.jsx)(el.Q, { ...e });
                        let t = (function (e, t, n) {
                            let l = (0, K.AD)(e, n);
                            switch (l?.type) {
                                case B.hE.TARGETED_OFFER:
                                    var i;
                                    let r, a;
                                    return (
                                        (i = l.reward),
                                        (r = i.checkout?.offerNotice),
                                        (a = r?.text),
                                        (0, J.uJ)(a)
                                            ? null
                                            : {
                                                  Icon: (0, en.s)(r?.icon),
                                                  text: (0, Q.U)(a),
                                                  gradientColor: (0, Z.aJ)(i.flavor),
                                              }
                                    );
                                case B.hE.COLLECTION_SALE:
                                case B.hE.COLLECTION_SEQUENCED_OFFER:
                                    return null;
                                case B.hE.COLLECT_AND_CLAIM:
                                    return t
                                        ? null
                                        : (function (e) {
                                              if (e.rewardStatus !== F.GM.IN_PROGRESS) return null;
                                              let t = e.progress;
                                              if (null == t || null == e.endsAt) return null;
                                              let n = (0, et.X)(e.endsAt);
                                              return null == n
                                                  ? null
                                                  : {
                                                        Icon: D.TagIcon,
                                                        text: P.intl.formatToPlainString(P.t["/nFLZv"], {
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
                        let t = i ? P.t["ZV+aS9"] : P.t["0StwHe"];
                        return (0, l.jsx)(u.J, {
                            Icon: o.OrbsIcon,
                            text: P.intl.format(t, { orbCount: e }),
                            gradientColor: a === z.EZt.SOCIAL_LAYER_GAME_ITEM ? "green" : "default",
                        });
                    }
                    return null;
                })(r, { invoicePreview: a, isGift: c, promotion: U, productLine: g.productLine }),
            [r, a, c, U, g.productLine],
        ),
        H = i.useMemo(() => (null != G ? { headerBadgeText: P.intl.string(v.default.Fjpyfj) } : {}), [G]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            r === d.C.COLLECTIBLES_CHECKOUT &&
                (0, l.jsx)(eo, { requiredCheckoutFlow: d.C.COLLECTIBLES_CHECKOUT, invoicePreview: a, product: j }),
            (0, l.jsx)(h.T_, {
                headerBadgeConfig: H,
                purchaseItemContent: w,
                invoiceSummaryContent: O,
                paymentMethodContent: b,
                legalContent: x,
                promotionalNoticeContent: G,
                upperInlineNoticeContent: (0, l.jsx)(eT, { application: S }),
                footerInlineNoticeContent: (0, l.jsx)(ex, { productLine: g.productLine, application: S, isGift: c }),
                invoiceTotalDueLabel: P.intl.string(v.default.Zxav97),
                invoiceTotalDueValue: M,
            }),
        ],
    });
}
