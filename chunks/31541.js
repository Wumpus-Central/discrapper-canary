s.d(t, { default: () => eP });
var i,
    l,
    r = s(477900),
    n = s(582128),
    d = s(855986),
    a = s(935462),
    u = s(289873),
    o = s(354328),
    c = s(744082),
    S = s(634110),
    I = s(287809),
    p = s(857512),
    h = s(4227),
    f = s(298072),
    E = s(682301),
    A = s(841702),
    _ = s(466459);
(s(321073), s(134528), s(947204));
var C = s(334279);
function m(e) {
    return { currentSkuId: e, history: [], hasSwapped: !1 };
}
function k(e, t) {
    switch (t.type) {
        case "SELECT_SIMILAR_ITEM": {
            let { nextSkuId: s, leftSkuId: i } = t,
                l = e.history.filter((e) => e !== s && e !== i);
            return (
                C.I.ALL.has(i) || l.push(i), { currentSkuId: s, history: l.slice(-20), hasSwapped: !0, tile: t.tile }
            );
        }
        case "GO_BACK": {
            let s = O(e);
            if (null == s) return e;
            return { currentSkuId: s, history: e.history.slice(0, -1), hasSwapped: !0, tile: t.tile };
        }
        case "RESTORE": {
            let s = new Set([t.skuId, ...t.productSkuIds]);
            return {
                currentSkuId: t.skuId,
                history: e.history.filter((e) => !s.has(e)),
                hasSwapped: t.hasSwapped,
                tile: t.tile,
            };
        }
    }
}
function O(e) {
    let { history: t } = e;
    return t.at(-1) ?? null;
}
var R = s(623373),
    y = s(599062),
    v = s(119858);
let g = (0, s(945810).mj)({
    name: "2026-11-shop-pdp-similar-items",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var M = s(517461),
    T = (((i = {}).LOADING = "loading"), (i.SUCCESS = "success"), (i.ERROR = "error"), i),
    w = (((l = {}).SIMILAR_ITEMS = "similar_items"), (l.LAST_VIEWED = "last_viewed"), l),
    x = s(821925),
    L = s(295586),
    N = s(993408),
    b = s(986630),
    P = s(758836);
function j(e, t, s, i) {
    let l = e.items.flatMap((e) => {
            if (e.product.skuIds.some((e) => t.has(e))) return [];
            let l = (function (e, t, s) {
                let { skuId: i, product: l } = e,
                    r = l.skus.find((e) => e.id === i);
                if (null == r || !r.isAvailable() || C.I.ALL.has(i) || i === P.Dp.ORB_PROFILE_BADGE) return null;
                let n = b.A.fromStorefrontProductRecord(l, { flattenVariantSkuId: i });
                if (
                    null == n ||
                    n.isCategoryReward ||
                    (0, N.tt)(n) ||
                    (null == (0, R.$K)({ product: n, hasShopDiscount: s }) &&
                        null == (0, R.CW)({ product: n, hasShopDiscount: s }))
                )
                    return null;
                let { isPurchased: d, isPartiallyOwnedBundle: a } = (0, _.o)(t, n);
                return { skuId: i, sku: r, product: n, isOwned: d || a };
            })(e, s, i);
            return null != l ? [{ productId: e.product.id, item: l }] : [];
        }),
        r = new Set(),
        n = [];
    for (let { productId: e, item: t } of [...l.filter((e) => !e.item.isOwned), ...l.filter((e) => e.item.isOwned)]) {
        if (6 === n.length) break;
        r.has(e) || (r.add(e), n.push(t));
    }
    return n;
}
var D = s(158390),
    F = s(620632),
    G = s(73153),
    U = s(627784),
    V = s(39418),
    H = s(103348),
    B = s(773669),
    W = s(927813);
let q = 30 * W.A.Millis.MINUTE,
    $ = {};
function z() {
    $ = {};
}
class Y extends d.Ay.Store {
    static displayName = "ShopSimilarItemsStore";
    initialize() {
        this.syncWith([B.default], z);
    }
    getFetchState(e) {
        return $[e]?.state;
    }
    getResult(e) {
        let t = $[e];
        return t?.state === T.SUCCESS ? t.result : void 0;
    }
    shouldFetch(e) {
        let t = $[e];
        return null == t || t.state === T.ERROR || (t.state === T.SUCCESS && Date.now() - t.fetchedAt >= q);
    }
}
let K = new Y(G.h, {
    SHOP_SIMILAR_ITEMS_FETCH_START: function (e) {
        let { seedSkuId: t } = e;
        $ = { ...$, [t]: { state: T.LOADING } };
    },
    SHOP_SIMILAR_ITEMS_FETCH_SUCCESS: function (e) {
        let { seedSkuId: t, result: s } = e;
        $ = { ...$, [t]: { state: T.SUCCESS, fetchedAt: Date.now(), result: s } };
    },
    SHOP_SIMILAR_ITEMS_FETCH_FAILURE: function (e) {
        let { seedSkuId: t } = e;
        $ = { ...$, [t]: { state: T.ERROR } };
    },
    LOGOUT: z,
});
var Q = s(652215);
let Z = new D.A(2 * W.A.Millis.SECOND, 5 * W.A.Millis.MINUTE),
    J = 0,
    X = 0;
G.h.subscribe("LOGOUT", () => {
    (X++, (J = 0), Z.succeed());
});
let ee = [];
var et = s(503698),
    es = s.n(et),
    ei = s(115560),
    el = s(613412),
    er = s(939249),
    en = s(900797),
    ed = s(646514),
    ea = s(847374),
    eu = s(834730),
    eo = s(406810),
    ec = s(444927),
    eS = s(793574),
    eI = s(688810),
    ep = s(139286),
    eh = s(146423),
    ef = s(460442),
    eE = s(129230),
    eA = s(966619),
    e_ = s(918838),
    eC = s(536572),
    em = s(140877),
    ek = s(561769),
    eO = s(699976),
    eR = s(792996),
    ey = s(498654);
let ev = Array.from({ length: 6 }, (e, t) => `skeleton-${t}`),
    eg = (e) => {
        let { trayId: t, isOpen: s, onToggle: i, skuId: l, productSkuIds: d } = e,
            { analyticsLocations: a } = (0, eI.Ay)(),
            u = (0, eA.R)({ skuId: l, productSkuIds: d, analyticsLocations: a }),
            o = n.useCallback(() => {
                (u(s ? P.sH.CLOSE_RECOMMENDATION_TRAY : P.sH.OPEN_RECOMMENDATION_TRAY), i());
            }, [u, s, i]);
        return (0, r.jsxs)(er.D, {
            className: ey.L$,
            "aria-expanded": s,
            "aria-controls": t,
            onClick: o,
            children: [
                s
                    ? (0, r.jsx)(en.ChevronSmallUpIcon, {
                          size: "md",
                          color: ed.A.colors.TEXT_STRONG,
                          "aria-hidden": !0,
                      })
                    : (0, r.jsx)(ea.ChevronSmallDownIcon, {
                          size: "md",
                          color: ed.A.colors.TEXT_STRONG,
                          "aria-hidden": !0,
                      }),
                (0, r.jsx)(eu.E, {
                    tag: "span",
                    variant: "body-sm/medium",
                    color: "text-strong",
                    className: ey.BJ,
                    children: eR.intl.string(s ? eR.t["0PiW99"] : eR.t["69Y8jQ"]),
                }),
            ],
        });
    };
function eM(e) {
    return e.isViewed ? w.LAST_VIEWED : w.SIMILAR_ITEMS;
}
let eT = n.memo(function (e) {
        let { item: t, position: s, seedSkuId: i, shopSessionId: l, analyticsLocations: d, user: a, onSelect: u } = e,
            o = n.useMemo(() => ({ productOverride: t.product }), [t.product]),
            c = n.useId(),
            S = (0, ec.A)(() => (0, ei.A)()),
            I = eM(t),
            p = n.useMemo(
                () => ({
                    sku_id: t.skuId,
                    position_in_section: s,
                    card_id: S,
                    recommendation_type: I,
                    shop_session_id: l,
                    seed_sku_id: i,
                    location_stack: d,
                }),
                [t.skuId, I, s, S, l, i, d],
            ),
            h = n.useCallback(() => {
                (0, ep.x)(
                    {
                        name: el.ImpressionNames.SHOP_PDP_RECOMMENDED_ITEM,
                        type: el.ImpressionTypes.VIEW,
                        properties: p,
                    },
                    !1,
                    !0,
                );
            }, [p]),
            { visibilityRef: f, trackPendingImpression: E } = (0, e_.w)({
                onImpression: h,
                tracksAgainAfterHidden: !1,
            }),
            A = n.useCallback(() => {
                (E(), eE.default.track(Q.HAw.SHOP_PDP_RECOMMENDED_ITEM_CLICKED, p), u(t, { cardId: S }));
            }, [E, p, t, S, u]),
            [_, C] = n.useState(!1),
            m = n.useCallback(
                (e) => {
                    (C(e),
                        e &&
                            (L.p.requestProducts([t.skuId]),
                            "" !== t.product.categorySkuId && L.p.requestCollections([t.product.categorySkuId])));
                },
                [t],
            ),
            k = (0, eC.VG)(t.product);
        return (0, r.jsx)("li", {
            ref: f,
            className: ey.AS,
            children: (0, r.jsxs)(eh.A, {
                sku: t.sku,
                user: a,
                spec: eO.Z.SIZE_133,
                cardStyle: es()(ey.Nr, t.isOwned && !t.isViewed && ey.Q$),
                skuPreviewStyle: t.isOwned && !_ ? ey.uB : void 0,
                "aria-label": t.isViewed ? eR.intl.formatToPlainString(eR.t.TTApvp, { productName: k }) : k,
                "aria-describedby": t.isViewed ? void 0 : c,
                onClick: A,
                onHoverOrFocusChange: m,
                children: [
                    t.isOwned && (0, r.jsx)(ef.gS, { isHoveringOrFocusing: _ }),
                    (0, r.jsx)("div", {
                        className: ey._0,
                        children: (0, r.jsx)("div", {
                            id: c,
                            className: ey.JW,
                            children: t.isViewed
                                ? (0, r.jsxs)(r.Fragment, {
                                      children: [
                                          (0, r.jsx)(eo.ClockIcon, {
                                              size: "xs",
                                              color: ed.A.colors.ICON_STRONG,
                                              "aria-hidden": !0,
                                          }),
                                          (0, r.jsx)(eu.E, {
                                              variant: "body-xs/semibold",
                                              color: "text-strong",
                                              children: eR.intl.string(eR.t.RJ8Bfx),
                                          }),
                                      ],
                                  })
                                : (0, r.jsx)(ek.v3.Provider, {
                                      value: o,
                                      children: (0, r.jsx)(em.A, {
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
    ew = (e) => {
        let { trayId: t, footer: s, onSelect: i } = e,
            { isOpen: l, similarItems: n, seedSkuId: a } = s,
            { status: u, items: o } = n,
            c = u === T.LOADING,
            S = c ? ev.length : o.length,
            h = (0, d.bG)([I.default], () => I.default.getCurrentUser()),
            f = (0, p.uM)()?.sessionId,
            { analyticsLocations: E } = (0, eI.Ay)(eS.A.COLLECTIBLES_SHOP_PDP_RECOMMENDATIONS);
        return (0, r.jsx)("div", {
            className: ey.qr,
            "data-open": l,
            children: (0, r.jsx)("section", {
                id: t,
                className: ey.OG,
                "data-open": l,
                "aria-label": eR.intl.string(eR.t.IsYU9r),
                "aria-busy": c,
                "aria-hidden": !l,
                inert: !l,
                children: (0, r.jsx)("div", {
                    className: ey.Fm,
                    children: (0, r.jsx)("ul", {
                        className: ey.ld,
                        "data-full": S >= 6,
                        children: c
                            ? ev.map((e) =>
                                  (0, r.jsx)(
                                      "li",
                                      {
                                          className: es()(ey.AS, ey.qV),
                                          "aria-hidden": !0,
                                          children: (0, r.jsx)("span", { className: ey.Zl }),
                                      },
                                      e,
                                  ),
                              )
                            : o.map((e, t) =>
                                  (0, r.jsx)(
                                      eT,
                                      {
                                          item: e,
                                          position: t,
                                          seedSkuId: a,
                                          shopSessionId: f,
                                          analyticsLocations: E,
                                          user: h,
                                          onSelect: i,
                                      },
                                      `${a}:${e.skuId}:${eM(e)}`,
                                  ),
                              ),
                    }),
                }),
            }),
        });
    },
    ex = (e) => {
        let { seedSkuId: t, viewedSkuId: s, onNavigate: i, ...l } = e,
            { product: a, isSwapping: u = !1 } = l,
            o =
                g.useConfig({ location: "collectibles_shop_pdp" }).enabled &&
                !(0, P.EZ)(a.skuId) &&
                a.skuId !== P.Dp.ORB_PROFILE_BADGE,
            c = (0, f.Q)(a),
            S = (0, R.rb)(a, c).skuId,
            p = u ? t : S,
            E = n.useMemo(() => (0, R.v8)(a), [a]),
            A = (function (e) {
                let { seedSkuId: t, excludedSkuIds: s, viewedSkuId: i, isEnabled: l, isPdpLoading: r } = e,
                    [a, u] = (0, M.V)("shop-pdp-similar-items-tray-open", !0),
                    o = a ?? !0,
                    c = (function (e) {
                        let { seedSkuId: t, excludedSkuIds: s, viewedSkuId: i, isEnabled: l, isPdpLoading: r } = e;
                        n.useEffect(() => {
                            l && null != i && L.p.requestProducts([i]);
                        }, [l, i]);
                        let { fetchState: a, result: u } = (0, d.cf)(
                            [K],
                            () => ({ fetchState: K.getFetchState(t), result: K.getResult(t) }),
                            [t],
                        );
                        n.useEffect(() => {
                            l &&
                                (function (e) {
                                    if (K.shouldFetch(e)) {
                                        if (Date.now() < J)
                                            return G.h.dispatch({
                                                type: "SHOP_SIMILAR_ITEMS_FETCH_FAILURE",
                                                seedSkuId: e,
                                            });
                                        !(async function (e) {
                                            let t = X,
                                                s = B.default.locale;
                                            function i() {
                                                return t !== X || s !== B.default.locale;
                                            }
                                            G.h.dispatch({ type: "SHOP_SIMILAR_ITEMS_FETCH_START", seedSkuId: e });
                                            try {
                                                let t = await F.Bo.get({
                                                    url: "/storefront/similar-items",
                                                    query: {
                                                        seed_sku_ids: [e],
                                                        application_ids: [Q.FYj],
                                                        limit: 24,
                                                        hydrate: !0,
                                                        locale: s,
                                                    },
                                                    rejectWithError: !0,
                                                    failImmediatelyWhenRateLimited: !0,
                                                });
                                                if (i()) return;
                                                ((J = 0),
                                                    Z.succeed(),
                                                    G.h.dispatch({
                                                        type: "SHOP_SIMILAR_ITEMS_FETCH_SUCCESS",
                                                        seedSkuId: e,
                                                        result: {
                                                            items: t.body.recommended_items.flatMap((e) => {
                                                                let { sku_id: t, product: s } = e;
                                                                return null != s
                                                                    ? [{ skuId: t, product: H.A.fromServer(s) }]
                                                                    : [];
                                                            }),
                                                            requestId: t.body.request_id,
                                                        },
                                                    }));
                                            } catch (s) {
                                                if (i()) return;
                                                let t = new U.LG(s);
                                                if (((0, V.o)(t), null == t.status || !(0, F.RU)(t.status))) {
                                                    let e =
                                                        null != t.retryAfter
                                                            ? t.retryAfter * W.A.Millis.SECOND
                                                            : void 0;
                                                    J = Date.now() + Z.fail(void 0, e);
                                                }
                                                G.h.dispatch({
                                                    type: "SHOP_SIMILAR_ITEMS_FETCH_FAILURE",
                                                    seedSkuId: e,
                                                });
                                            }
                                        })(e);
                                    }
                                })(t);
                        }, [l, t, null != a]);
                        let { viewedStorefrontProduct: o, viewedFetchState: c } = (0, d.cf)(
                                [x.A],
                                () => ({
                                    viewedStorefrontProduct: x.A.getProductsForSku(i)?.[0],
                                    viewedFetchState: x.A.getFetchStateForSku(i),
                                }),
                                [i],
                            ),
                            S = (0, d.bG)([h.A], () => h.A.purchases),
                            p = (0, d.bG)([h.A], () => {
                                var e;
                                return null != (e = h.A).fetchError
                                    ? T.ERROR
                                    : e.hasPreviouslyFetched
                                      ? T.SUCCESS
                                      : T.LOADING;
                            }),
                            f = (0, d.bG)([I.default], () => null != (0, N.xM)(I.default.getCurrentUser())),
                            E = (function (e) {
                                let { isPdpLoading: t, fetchState: s, purchasesState: i } = e;
                                return t
                                    ? T.LOADING
                                    : i === T.ERROR || s === T.ERROR
                                      ? T.ERROR
                                      : s === T.SUCCESS && i === T.SUCCESS
                                        ? T.SUCCESS
                                        : T.LOADING;
                            })({ isPdpLoading: r, fetchState: a, purchasesState: p }),
                            A = null != i && null == o && "loading" === c,
                            m = E === T.SUCCESS && A ? T.LOADING : E,
                            k = n.useMemo(
                                () =>
                                    null != i && null != o
                                        ? (function (e, t) {
                                              if (C.I.ALL.has(t)) return null;
                                              let s = e.skus.find((e) => e.id === t),
                                                  i = b.A.fromStorefrontProductRecord(e, { flattenVariantSkuId: t });
                                              return null != s && null != i
                                                  ? { skuId: t, sku: s, product: i, isOwned: !1, isViewed: !0 }
                                                  : null;
                                          })(o, i)
                                        : null,
                                [i, o],
                            ),
                            O = n.useMemo(
                                () =>
                                    m === T.SUCCESS && null != u
                                        ? (function (e, t, s, i, l) {
                                              let r = null != l ? (0, R.v8)(l.product) : [];
                                              if (null == l || r.some((e) => t.has(e)))
                                                  return j(e, t, s, i).map((e) => ({ ...e, isViewed: !1 }));
                                              let n = j(e, new Set([...t, ...r]), s, i)
                                                      .slice(0, 5)
                                                      .map((e) => ({ ...e, isViewed: !1 })),
                                                  { isPurchased: d, isPartiallyOwnedBundle: a } = (0, _.o)(
                                                      s,
                                                      l.product,
                                                  );
                                              return [...n, { ...l, isOwned: d || a }];
                                          })(u, s, { getPurchase: (e) => (null != e ? S.get(e) : void 0) }, f, k)
                                        : ee,
                                [m, u, s, S, f, k],
                            );
                        return { status: m, items: O };
                    })({ seedSkuId: t, excludedSkuIds: s, viewedSkuId: i, isEnabled: l && o, isPdpLoading: r }),
                    S = n.useCallback(() => u(!o), [o, u]);
                return {
                    isVisible: l && (!o || c.status === T.LOADING || c.items.length > 0),
                    isOpen: o,
                    onToggle: S,
                    similarItems: c,
                    seedSkuId: t,
                };
            })({
                seedSkuId: p,
                excludedSkuIds: n.useMemo(() => new Set(E), [E]),
                viewedSkuId: s,
                isEnabled: o,
                isPdpLoading: u,
            }),
            m = n.useId(),
            k = n.useCallback(
                (e, t) =>
                    i(
                        e.isViewed
                            ? { type: "GO_BACK", tile: t }
                            : { type: "SELECT_SIMILAR_ITEM", nextSkuId: e.skuId, leftSkuId: S, tile: t },
                    ),
                [i, S],
            );
        return (0, r.jsx)(v.default, {
            ...l,
            leftPanelFooter: A.isVisible
                ? (0, r.jsx)(eg, { trayId: m, isOpen: A.isOpen, onToggle: A.onToggle, skuId: S, productSkuIds: E })
                : void 0,
            footer: A.isVisible ? (0, r.jsx)(ew, { trayId: m, footer: A, onSelect: k }) : void 0,
        });
    };
var eL = s(850186);
let eN = {
        pageSection: void 0,
        pageCategory: void 0,
        categoryPosition: void 0,
        pageIndex: void 0,
        pageSize: void 0,
        tilePosition: void 0,
    },
    eb = { isPurchased: !1, isPartiallyOwnedBundle: !1, isPartiallyOwnedVariantsGroup: !1 },
    eP = function (e) {
        let {
                skuId: t,
                flattenVariants: s = !1,
                transitionState: i,
                onClose: l,
                returnRef: C,
                analyticsLocations: g,
                analyticsSource: M,
                tab: T,
                giftRecipient: w,
                giftingOrigin: x,
                initialVariantSkuId: L,
            } = e,
            N = (0, o.A)("shop_include_unpublished"),
            [b, P] = n.useReducer(k, t, m),
            { currentSkuId: j, hasSwapped: D, tile: F } = b,
            G = O(b),
            {
                product: U,
                category: V,
                state: H,
                retry: B,
            } = (0, E.IK)(j, {
                needsCategory: !0,
                seedCategoryStore: !0,
                includeUnpublished: N,
                flattenVariants: !D && s,
            }),
            { hasPreviouslyFetched: W, fetchPurchasesError: q } = (0, A.b5)(),
            $ = W || null != q;
        ((0, c.A)(Q.FYj), (0, S.pE)());
        let z = (0, d.cf)([h.A], () => (null != U ? (0, _.o)(h.A, U) : eb), [U]),
            Y = U?.isCategoryReward === !0 && !z.isPurchased,
            K = (0, d.bG)([I.default], () => I.default.getCurrentUser()?.id),
            Z = null != w && w.id !== K;
        n.useEffect(() => {
            "ready" === H && $ && Y && l();
        }, [H, $, Y, l]);
        let [J, X] = n.useState(null);
        if (null != U && (0, R.B1)(U) && J?.skuId !== j) {
            let e = D ? j : (L ?? t),
                s = U.variants.findIndex((t) => t.skuId === e);
            X({ skuId: j, product: U, variantIndex: s, isApplied: -1 === s });
        }
        let ee = (0, f.Q)(U ?? void 0);
        (J?.skuId !== j || J.isApplied || ee !== J.variantIndex || X({ ...J, isApplied: !0 }),
            n.useEffect(() => {
                null != J && J.variantIndex > -1 && (0, f.n)(J.product, J.variantIndex);
            }, [J]));
        let et = null != U && (0, R.B1)(U) && (J?.skuId !== j || !J.isApplied),
            es = "ready" === H && $ && !Y && !et,
            ei = n.useMemo(
                () => (es && null != U && null != V ? { skuId: j, product: U, category: V, tile: F } : null),
                [es, j, U, V, F],
            ),
            [el, er] = n.useState(null);
        (null != ei && ei !== el && er(ei),
            "error" === H &&
                null != el &&
                el.skuId !== j &&
                (P({
                    type: "RESTORE",
                    skuId: el.skuId,
                    productSkuIds: (0, R.v8)(el.product),
                    hasSwapped: el.skuId !== t,
                    tile: el.tile,
                }),
                X({ skuId: el.skuId, product: el.product, variantIndex: -1, isApplied: !0 })));
        let en = ei ?? el;
        if (null != en) {
            let e = {
                transitionState: i,
                onClose: l,
                returnRef: C,
                product: en.product,
                category: en.category,
                analyticsLocations: g,
                analyticsSource: M,
                tab: T,
                giftRecipient: w,
                giftingOrigin: x,
                isSwapping: en.skuId !== j,
            };
            return Z
                ? (0, r.jsx)(v.default, { ...e })
                : (0, r.jsx)(p.R9, {
                      newValue: null != en.tile ? { ...eN, cardId: en.tile.cardId } : {},
                      children: (0, r.jsx)(ex, { ...e, seedSkuId: j, viewedSkuId: G, onNavigate: P }),
                  });
        }
        return (0, r.jsx)(a.EO, {
            returnRef: C,
            transitionState: i,
            size: a.rI.DYNAMIC,
            parentComponent: "CollectiblesShopStandaloneProductDetailsModal",
            children: (0, r.jsx)(a.$m, {
                children:
                    "error" === H
                        ? (0, r.jsx)(y.h, { onRetry: B, errorOrigin: y.A.GIFT_MODAL })
                        : (0, r.jsx)("div", {
                              className: eL.g,
                              children: (0, r.jsx)(u.y, { type: u.t.SPINNING_CIRCLE }),
                          }),
            }),
        });
    };
