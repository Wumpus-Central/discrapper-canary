s.d(t, { default: () => ek });
var r,
    l = s(477900),
    i = s(582128),
    n = s(855986),
    u = s(935462),
    d = s(289873),
    a = s(354328),
    o = s(744082),
    c = s(634110),
    S = s(287809),
    I = s(4227),
    p = s(298072),
    h = s(682301),
    f = s(841702),
    A = s(466459);
(s(321073), s(134528), s(947204));
var E = s(334279);
function m(e) {
    return { currentSkuId: e, history: [], hasSwapped: !1 };
}
function C(e, t) {
    switch (t.type) {
        case "SELECT_SIMILAR_ITEM": {
            let { nextSkuId: s, leftSkuId: r } = t,
                l = e.history.filter((e) => e !== s && e !== r);
            return (E.I.ALL.has(r) || l.push(r), { currentSkuId: s, history: l.slice(-20), hasSwapped: !0 });
        }
        case "GO_BACK": {
            let t = k(e);
            if (null == t) return e;
            return { currentSkuId: t, history: e.history.slice(0, -1), hasSwapped: !0 };
        }
        case "RESTORE": {
            let s = new Set([t.skuId, ...t.productSkuIds]);
            return { currentSkuId: t.skuId, history: e.history.filter((e) => !s.has(e)), hasSwapped: t.hasSwapped };
        }
    }
}
function k(e) {
    let { history: t } = e;
    return t.at(-1) ?? null;
}
var O = s(623373),
    R = s(599062),
    _ = s(844821);
let y = (0, s(945810).mj)({
    name: "2026-11-shop-pdp-similar-items",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var v = s(517461),
    g = (((r = {}).LOADING = "loading"), (r.SUCCESS = "success"), (r.ERROR = "error"), r),
    x = s(821925),
    w = s(295586),
    T = s(993408),
    b = s(986630),
    L = s(758836);
function j(e, t, s, r) {
    let l = e.items.flatMap((e) => {
            if (e.product.skuIds.some((e) => t.has(e))) return [];
            let l = (function (e, t, s) {
                let { skuId: r, product: l } = e,
                    i = l.skus.find((e) => e.id === r);
                if (null == i || !i.isAvailable() || E.I.ALL.has(r) || r === L.Dp.ORB_PROFILE_BADGE) return null;
                let n = b.A.fromStorefrontProductRecord(l, { flattenVariantSkuId: r });
                if (
                    null == n ||
                    n.isCategoryReward ||
                    (0, T.tt)(n) ||
                    (null == (0, O.$K)({ product: n, hasShopDiscount: s }) &&
                        null == (0, O.CW)({ product: n, hasShopDiscount: s }))
                )
                    return null;
                let { isPurchased: u, isPartiallyOwnedBundle: d } = (0, A.o)(t, n);
                return { skuId: r, sku: i, product: n, isOwned: u || d };
            })(e, s, r);
            return null != l ? [{ productId: e.product.id, item: l }] : [];
        }),
        i = new Set(),
        n = [];
    for (let { productId: e, item: t } of [...l.filter((e) => !e.item.isOwned), ...l.filter((e) => e.item.isOwned)]) {
        if (6 === n.length) break;
        i.has(e) || (i.add(e), n.push(t));
    }
    return n;
}
var M = s(158390),
    N = s(620632),
    F = s(73153),
    P = s(627784),
    G = s(39418),
    U = s(103348),
    D = s(773669),
    V = s(927813);
let H = 30 * V.A.Millis.MINUTE,
    B = {};
function q() {
    B = {};
}
class z extends n.Ay.Store {
    static displayName = "ShopSimilarItemsStore";
    initialize() {
        this.syncWith([D.default], q);
    }
    getFetchState(e) {
        return B[e]?.state;
    }
    getResult(e) {
        let t = B[e];
        return t?.state === g.SUCCESS ? t.result : void 0;
    }
    shouldFetch(e) {
        let t = B[e];
        return null == t || t.state === g.ERROR || (t.state === g.SUCCESS && Date.now() - t.fetchedAt >= H);
    }
}
let W = new z(F.h, {
    SHOP_SIMILAR_ITEMS_FETCH_START: function (e) {
        let { seedSkuId: t } = e;
        B = { ...B, [t]: { state: g.LOADING } };
    },
    SHOP_SIMILAR_ITEMS_FETCH_SUCCESS: function (e) {
        let { seedSkuId: t, result: s } = e;
        B = { ...B, [t]: { state: g.SUCCESS, fetchedAt: Date.now(), result: s } };
    },
    SHOP_SIMILAR_ITEMS_FETCH_FAILURE: function (e) {
        let { seedSkuId: t } = e;
        B = { ...B, [t]: { state: g.ERROR } };
    },
    LOGOUT: q,
});
var Y = s(652215);
let $ = new M.A(2 * V.A.Millis.SECOND, 5 * V.A.Millis.MINUTE),
    K = 0,
    Q = 0;
F.h.subscribe("LOGOUT", () => {
    (Q++, (K = 0), $.succeed());
});
let Z = [];
var J = s(503698),
    X = s.n(J),
    ee = s(939249),
    et = s(900797),
    es = s(646514),
    er = s(847374),
    el = s(834730),
    ei = s(406810),
    en = s(146423),
    eu = s(460442),
    ed = s(536572),
    ea = s(140877),
    eo = s(561769),
    ec = s(699976),
    eS = s(792996),
    eI = s(498654);
let ep = Array.from({ length: 6 }, (e, t) => `skeleton-${t}`),
    eh = (e) => {
        let { trayId: t, isOpen: s, onToggle: r } = e;
        return (0, l.jsxs)(ee.D, {
            className: eI.L$,
            "aria-expanded": s,
            "aria-controls": t,
            onClick: r,
            children: [
                s
                    ? (0, l.jsx)(et.ChevronSmallUpIcon, {
                          size: "md",
                          color: es.A.colors.TEXT_STRONG,
                          "aria-hidden": !0,
                      })
                    : (0, l.jsx)(er.ChevronSmallDownIcon, {
                          size: "md",
                          color: es.A.colors.TEXT_STRONG,
                          "aria-hidden": !0,
                      }),
                (0, l.jsx)(el.E, {
                    tag: "span",
                    variant: "body-sm/medium",
                    color: "text-strong",
                    className: eI.BJ,
                    children: eS.intl.string(s ? eS.t["0PiW99"] : eS.t["69Y8jQ"]),
                }),
            ],
        });
    },
    ef = i.memo(function (e) {
        let { item: t, user: s, onSelect: r } = e,
            n = i.useMemo(() => ({ productOverride: t.product }), [t.product]),
            u = i.useId(),
            d = i.useCallback(() => {
                r(t);
            }, [t, r]),
            [a, o] = i.useState(!1),
            c = i.useCallback(
                (e) => {
                    (o(e),
                        e &&
                            (w.p.requestProducts([t.skuId]),
                            "" !== t.product.categorySkuId && w.p.requestCollections([t.product.categorySkuId])));
                },
                [t],
            ),
            S = (0, ed.VG)(t.product);
        return (0, l.jsx)("li", {
            className: eI.AS,
            children: (0, l.jsxs)(en.A, {
                sku: t.sku,
                user: s,
                spec: ec.Z.SIZE_133,
                cardStyle: X()(eI.Nr, t.isOwned && !t.isViewed && eI.Q$),
                skuPreviewStyle: t.isOwned && !a ? eI.uB : void 0,
                "aria-label": t.isViewed ? eS.intl.formatToPlainString(eS.t.TTApvp, { productName: S }) : S,
                "aria-describedby": t.isViewed ? void 0 : u,
                onClick: d,
                onHoverOrFocusChange: c,
                children: [
                    t.isOwned && (0, l.jsx)(eu.gS, { isHoveringOrFocusing: a }),
                    (0, l.jsx)("div", {
                        className: eI._0,
                        children: (0, l.jsx)("div", {
                            id: u,
                            className: eI.JW,
                            children: t.isViewed
                                ? (0, l.jsxs)(l.Fragment, {
                                      children: [
                                          (0, l.jsx)(ei.ClockIcon, {
                                              size: "xs",
                                              color: es.A.colors.ICON_STRONG,
                                              "aria-hidden": !0,
                                          }),
                                          (0, l.jsx)(el.E, {
                                              variant: "body-xs/semibold",
                                              color: "text-strong",
                                              children: eS.intl.string(eS.t.RJ8Bfx),
                                          }),
                                      ],
                                  })
                                : (0, l.jsx)(eo.v3.Provider, {
                                      value: n,
                                      children: (0, l.jsx)(ea.A, {
                                          skuId: t.skuId,
                                          textVariant: "body-xs/semibold",
                                          discountIconSize: "xs",
                                      }),
                                  }),
                        }),
                    }),
                ],
            }),
        });
    }),
    eA = (e) => {
        let { trayId: t, footer: s, onSelect: r } = e,
            { isOpen: i, similarItems: u } = s,
            { status: d, items: a } = u,
            o = d === g.LOADING,
            c = o ? ep.length : a.length,
            I = (0, n.bG)([S.default], () => S.default.getCurrentUser());
        return (0, l.jsx)("div", {
            className: eI.qr,
            "data-open": i,
            children: (0, l.jsx)("section", {
                id: t,
                className: eI.OG,
                "data-open": i,
                "aria-label": eS.intl.string(eS.t.IsYU9r),
                "aria-busy": o,
                "aria-hidden": !i,
                inert: !i,
                children: (0, l.jsx)("div", {
                    className: eI.Fm,
                    children: (0, l.jsx)("ul", {
                        className: eI.ld,
                        "data-full": c >= 6,
                        children: o
                            ? ep.map((e) =>
                                  (0, l.jsx)(
                                      "li",
                                      {
                                          className: X()(eI.AS, eI.qV),
                                          "aria-hidden": !0,
                                          children: (0, l.jsx)("span", { className: eI.Zl }),
                                      },
                                      e,
                                  ),
                              )
                            : a.map((e) => (0, l.jsx)(ef, { item: e, user: I, onSelect: r }, e.skuId)),
                    }),
                }),
            }),
        });
    },
    eE = (e) => {
        let { seedSkuId: t, viewedSkuId: s, onNavigate: r, ...u } = e,
            { product: d, isSwapping: a = !1 } = u,
            o =
                y.useConfig({ location: "collectibles_shop_pdp" }).enabled &&
                !(0, L.EZ)(d.skuId) &&
                d.skuId !== L.Dp.ORB_PROFILE_BADGE,
            c = (0, p.Q)(d),
            h = (0, O.rb)(d, c).skuId,
            f = (function (e) {
                let { seedSkuId: t, excludedSkuIds: s, viewedSkuId: r, isEnabled: l, isPdpLoading: u } = e,
                    [d, a] = (0, v.V)("shop-pdp-similar-items-tray-open", !0),
                    o = d ?? !0,
                    c = (function (e) {
                        let { seedSkuId: t, excludedSkuIds: s, viewedSkuId: r, isEnabled: l, isPdpLoading: u } = e;
                        i.useEffect(() => {
                            l && null != r && w.p.requestProducts([r]);
                        }, [l, r]);
                        let { fetchState: d, result: a } = (0, n.cf)(
                            [W],
                            () => ({ fetchState: W.getFetchState(t), result: W.getResult(t) }),
                            [t],
                        );
                        i.useEffect(() => {
                            l &&
                                (function (e) {
                                    if (W.shouldFetch(e)) {
                                        if (Date.now() < K)
                                            return F.h.dispatch({
                                                type: "SHOP_SIMILAR_ITEMS_FETCH_FAILURE",
                                                seedSkuId: e,
                                            });
                                        !(async function (e) {
                                            let t = Q,
                                                s = D.default.locale;
                                            function r() {
                                                return t !== Q || s !== D.default.locale;
                                            }
                                            F.h.dispatch({ type: "SHOP_SIMILAR_ITEMS_FETCH_START", seedSkuId: e });
                                            try {
                                                let t = await N.Bo.get({
                                                    url: "/storefront/similar-items",
                                                    query: {
                                                        seed_sku_ids: [e],
                                                        application_ids: [Y.FYj],
                                                        limit: 24,
                                                        hydrate: !0,
                                                        locale: s,
                                                    },
                                                    rejectWithError: !0,
                                                    failImmediatelyWhenRateLimited: !0,
                                                });
                                                if (r()) return;
                                                ((K = 0),
                                                    $.succeed(),
                                                    F.h.dispatch({
                                                        type: "SHOP_SIMILAR_ITEMS_FETCH_SUCCESS",
                                                        seedSkuId: e,
                                                        result: {
                                                            items: t.body.recommended_items.flatMap((e) => {
                                                                let { sku_id: t, product: s } = e;
                                                                return null != s
                                                                    ? [{ skuId: t, product: U.A.fromServer(s) }]
                                                                    : [];
                                                            }),
                                                            requestId: t.body.request_id,
                                                        },
                                                    }));
                                            } catch (s) {
                                                if (r()) return;
                                                let t = new P.LG(s);
                                                if (((0, G.o)(t), null == t.status || !(0, N.RU)(t.status))) {
                                                    let e =
                                                        null != t.retryAfter
                                                            ? t.retryAfter * V.A.Millis.SECOND
                                                            : void 0;
                                                    K = Date.now() + $.fail(void 0, e);
                                                }
                                                F.h.dispatch({
                                                    type: "SHOP_SIMILAR_ITEMS_FETCH_FAILURE",
                                                    seedSkuId: e,
                                                });
                                            }
                                        })(e);
                                    }
                                })(t);
                        }, [l, t, null != d]);
                        let { viewedStorefrontProduct: o, viewedFetchState: c } = (0, n.cf)(
                                [x.A],
                                () => ({
                                    viewedStorefrontProduct: x.A.getProductsForSku(r)?.[0],
                                    viewedFetchState: x.A.getFetchStateForSku(r),
                                }),
                                [r],
                            ),
                            p = (0, n.bG)([I.A], () => I.A.purchases),
                            h = (0, n.bG)([I.A], () => {
                                var e;
                                return null != (e = I.A).fetchError
                                    ? g.ERROR
                                    : e.hasPreviouslyFetched
                                      ? g.SUCCESS
                                      : g.LOADING;
                            }),
                            f = (0, n.bG)([S.default], () => null != (0, T.xM)(S.default.getCurrentUser())),
                            m = (function (e) {
                                let { isPdpLoading: t, fetchState: s, purchasesState: r } = e;
                                return t
                                    ? g.LOADING
                                    : r === g.ERROR || s === g.ERROR
                                      ? g.ERROR
                                      : s === g.SUCCESS && r === g.SUCCESS
                                        ? g.SUCCESS
                                        : g.LOADING;
                            })({ isPdpLoading: u, fetchState: d, purchasesState: h }),
                            C = null != r && null == o && "loading" === c,
                            k = m === g.SUCCESS && C ? g.LOADING : m,
                            R = i.useMemo(
                                () =>
                                    null != r && null != o
                                        ? (function (e, t) {
                                              if (E.I.ALL.has(t)) return null;
                                              let s = e.skus.find((e) => e.id === t),
                                                  r = b.A.fromStorefrontProductRecord(e, { flattenVariantSkuId: t });
                                              return null != s && null != r
                                                  ? { skuId: t, sku: s, product: r, isOwned: !1, isViewed: !0 }
                                                  : null;
                                          })(o, r)
                                        : null,
                                [r, o],
                            ),
                            _ = i.useMemo(
                                () =>
                                    l && k === g.SUCCESS && null != a
                                        ? (function (e, t, s, r, l) {
                                              let i = null != l ? (0, O.v8)(l.product) : [];
                                              if (null == l || i.some((e) => t.has(e)))
                                                  return j(e, t, s, r).map((e) => ({ ...e, isViewed: !1 }));
                                              let n = j(e, new Set([...t, ...i]), s, r)
                                                      .slice(0, 5)
                                                      .map((e) => ({ ...e, isViewed: !1 })),
                                                  { isPurchased: u, isPartiallyOwnedBundle: d } = (0, A.o)(
                                                      s,
                                                      l.product,
                                                  );
                                              return [...n, { ...l, isOwned: u || d }];
                                          })(a, s, { getPurchase: (e) => (null != e ? p.get(e) : void 0) }, f, R)
                                        : Z,
                                [l, k, a, s, p, f, R],
                            );
                        return { status: k, items: _ };
                    })({ seedSkuId: t, excludedSkuIds: s, viewedSkuId: r, isEnabled: l && o, isPdpLoading: u }),
                    p = i.useCallback(() => a(!o), [o, a]);
                return {
                    isVisible: l && (!o || c.status === g.LOADING || c.items.length > 0),
                    isOpen: o,
                    onToggle: p,
                    similarItems: c,
                };
            })({
                seedSkuId: a ? t : h,
                excludedSkuIds: i.useMemo(() => new Set((0, O.v8)(d)), [d]),
                viewedSkuId: s,
                isEnabled: o,
                isPdpLoading: a,
            }),
            m = i.useId(),
            C = i.useCallback(
                (e) =>
                    r(
                        e.isViewed
                            ? { type: "GO_BACK" }
                            : { type: "SELECT_SIMILAR_ITEM", nextSkuId: e.skuId, leftSkuId: h },
                    ),
                [r, h],
            );
        return (0, l.jsx)(_.default, {
            ...u,
            leftPanelFooter: f.isVisible
                ? (0, l.jsx)(eh, { trayId: m, isOpen: f.isOpen, onToggle: f.onToggle })
                : void 0,
            footer: f.isVisible ? (0, l.jsx)(eA, { trayId: m, footer: f, onSelect: C }) : void 0,
        });
    };
var em = s(850186);
let eC = { isPurchased: !1, isPartiallyOwnedBundle: !1, isPartiallyOwnedVariantsGroup: !1 },
    ek = function (e) {
        let {
                skuId: t,
                flattenVariants: s = !1,
                transitionState: r,
                onClose: E,
                returnRef: y,
                analyticsLocations: v,
                analyticsSource: g,
                tab: x,
                giftRecipient: w,
                giftingOrigin: T,
                initialVariantSkuId: b,
            } = e,
            L = (0, a.A)("shop_include_unpublished"),
            [j, M] = i.useReducer(C, t, m),
            { currentSkuId: N, hasSwapped: F } = j,
            P = k(j),
            {
                product: G,
                category: U,
                state: D,
                retry: V,
            } = (0, h.IK)(N, {
                needsCategory: !0,
                seedCategoryStore: !0,
                includeUnpublished: L,
                flattenVariants: !F && s,
            }),
            { hasPreviouslyFetched: H, fetchPurchasesError: B } = (0, f.b5)(),
            q = H || null != B;
        ((0, o.A)(Y.FYj), (0, c.pE)());
        let z = (0, n.cf)([I.A], () => (null != G ? (0, A.o)(I.A, G) : eC), [G]),
            W = G?.isCategoryReward === !0 && !z.isPurchased,
            $ = (0, n.bG)([S.default], () => S.default.getCurrentUser()?.id),
            K = null != w && w.id !== $;
        i.useEffect(() => {
            "ready" === D && q && W && E();
        }, [D, q, W, E]);
        let [Q, Z] = i.useState(null);
        if (null != G && (0, O.B1)(G) && Q?.skuId !== N) {
            let e = F ? N : (b ?? t),
                s = G.variants.findIndex((t) => t.skuId === e);
            Z({ skuId: N, product: G, variantIndex: s, isApplied: -1 === s });
        }
        let J = (0, p.Q)(G ?? void 0);
        (Q?.skuId !== N || Q.isApplied || J !== Q.variantIndex || Z({ ...Q, isApplied: !0 }),
            i.useEffect(() => {
                null != Q && Q.variantIndex > -1 && (0, p.n)(Q.product, Q.variantIndex);
            }, [Q]));
        let X = null != G && (0, O.B1)(G) && (Q?.skuId !== N || !Q.isApplied),
            ee = "ready" === D && q && !W && !X,
            et = i.useMemo(
                () => (ee && null != G && null != U ? { skuId: N, product: G, category: U } : null),
                [ee, N, G, U],
            ),
            [es, er] = i.useState(null);
        (null != et && et !== es && er(et),
            "error" === D &&
                null != es &&
                es.skuId !== N &&
                (M({
                    type: "RESTORE",
                    skuId: es.skuId,
                    productSkuIds: (0, O.v8)(es.product),
                    hasSwapped: es.skuId !== t,
                }),
                Z({ skuId: es.skuId, product: es.product, variantIndex: -1, isApplied: !0 })));
        let el = et ?? es;
        if (null != el) {
            let e = {
                transitionState: r,
                onClose: E,
                returnRef: y,
                product: el.product,
                category: el.category,
                analyticsLocations: v,
                analyticsSource: g,
                tab: x,
                giftRecipient: w,
                giftingOrigin: T,
                isSwapping: el.skuId !== N,
            };
            return K
                ? (0, l.jsx)(_.default, { ...e })
                : (0, l.jsx)(eE, { ...e, seedSkuId: N, viewedSkuId: P, onNavigate: M });
        }
        return (0, l.jsx)(u.EO, {
            returnRef: y,
            transitionState: r,
            size: u.rI.DYNAMIC,
            parentComponent: "CollectiblesShopStandaloneProductDetailsModal",
            children: (0, l.jsx)(u.$m, {
                children:
                    "error" === D
                        ? (0, l.jsx)(R.h, { onRetry: V, errorOrigin: R.A.GIFT_MODAL })
                        : (0, l.jsx)("div", {
                              className: em.g,
                              children: (0, l.jsx)(d.y, { type: d.t.SPINNING_CIRCLE }),
                          }),
            }),
        });
    };
