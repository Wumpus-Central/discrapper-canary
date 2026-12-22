s.d(t, { default: () => eU });
var l,
    i,
    r = s(477900),
    n = s(582128),
    a = s(855986),
    u = s(935462),
    d = s(289873),
    o = s(354328),
    c = s(744082),
    S = s(634110),
    I = s(287809),
    p = s(857512),
    E = s(4227),
    h = s(298072),
    f = s(682301),
    _ = s(841702),
    C = s(466459);
(s(321073), s(134528), s(947204));
var A = s(334279);
function k(e) {
    return { currentSkuId: e, history: [], hasSwapped: !1 };
}
function O(e, t) {
    switch (t.type) {
        case "SELECT_SIMILAR_ITEM": {
            let { nextSkuId: s, leftSkuId: l } = t,
                i = e.history.filter((e) => e !== s && e !== l);
            return (
                A.I.ALL.has(l) || i.push(l), { currentSkuId: s, history: i.slice(-20), hasSwapped: !0, tile: t.tile }
            );
        }
        case "GO_BACK": {
            let s = m(e);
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
function m(e) {
    let { history: t } = e;
    return t.at(-1) ?? null;
}
var R = s(623373),
    y = s(599062),
    T = s(777671);
let g = (0, s(945810).mj)({
    name: "2026-11-shop-pdp-similar-items",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var v = s(517461),
    M = (((l = {}).LOADING = "loading"), (l.SUCCESS = "success"), (l.ERROR = "error"), (l.STOPPED = "stopped"), l),
    w =
        (((i = {}).SIMILAR_ITEMS = "similar_items"),
        (i.COLLECTION_FALLBACK = "collection_fallback"),
        (i.LAST_VIEWED = "last_viewed"),
        i),
    L = s(821925),
    P = s(295586),
    x = s(993408),
    b = s(986630),
    F = s(758836);
function N(e, t, s, l) {
    let i = e.items.flatMap((e) => {
            if (e.product.skuIds.some((e) => t.has(e))) return [];
            let i = (function (e, t, s) {
                let { skuId: l, product: i } = e,
                    r = i.skus.find((e) => e.id === l);
                if (null == r || !r.isAvailable() || A.I.ALL.has(l) || l === F.Dp.ORB_PROFILE_BADGE) return null;
                let n = b.A.fromStorefrontProductRecord(i, { flattenVariantSkuId: l });
                if (
                    null == n ||
                    n.isCategoryReward ||
                    (0, x.tt)(n) ||
                    (null == (0, R.$K)({ product: n, hasShopDiscount: s }) &&
                        null == (0, R.CW)({ product: n, hasShopDiscount: s }))
                )
                    return null;
                let { isPurchased: a, isPartiallyOwnedBundle: u } = (0, C.o)(t, n);
                return { skuId: l, sku: r, product: n, isOwned: a || u };
            })(e, s, l);
            return null != i ? [{ productId: e.product.id, item: i }] : [];
        }),
        r = new Set(),
        n = [];
    for (let { productId: e, item: t } of [...i.filter((e) => !e.item.isOwned), ...i.filter((e) => e.item.isOwned)]) {
        if (6 === n.length) break;
        r.has(e) || (r.add(e), n.push(t));
    }
    return n;
}
var D = s(158390),
    j = s(620632),
    U = s(73153),
    G = s(627784),
    H = s(39418),
    V = s(350172),
    B = s(103348),
    q = s(773669),
    z = s(927813);
let $ = 30 * z.A.Millis.MINUTE,
    K = {};
function W() {
    K = {};
}
class Y extends a.Ay.Store {
    static displayName = "ShopSimilarItemsStore";
    initialize() {
        this.syncWith([q.default], W);
    }
    getFetchState(e) {
        return K[e]?.state;
    }
    getResult(e) {
        let t = K[e];
        return t?.state === M.SUCCESS ? t.result : void 0;
    }
    isFallback(e) {
        let t = K[e];
        return t?.state === M.SUCCESS && t.isFallback;
    }
    shouldFetch(e) {
        let t = K[e];
        return (
            null == t ||
            t.state === M.ERROR ||
            (t.state === M.SUCCESS && (t.isFallback || Date.now() - t.fetchedAt >= $))
        );
    }
}
let Z = new Y(U.h, {
    SHOP_SIMILAR_ITEMS_FETCH_START: function (e) {
        let { seedSkuId: t } = e;
        K = { ...K, [t]: { state: M.LOADING } };
    },
    SHOP_SIMILAR_ITEMS_FETCH_SUCCESS: function (e) {
        let { seedSkuId: t, result: s, isFallback: l = !1 } = e;
        K = { ...K, [t]: { state: M.SUCCESS, fetchedAt: Date.now(), result: s, isFallback: l } };
    },
    SHOP_SIMILAR_ITEMS_FETCH_FAILURE: function (e) {
        let { seedSkuId: t, isFinal: s = !1 } = e;
        K = { ...K, [t]: { state: s ? M.STOPPED : M.ERROR } };
    },
    LOGOUT: W,
});
var Q = s(652215);
let J = new D.A(2 * z.A.Millis.SECOND, 5 * z.A.Millis.MINUTE),
    X = 0,
    ee = 0;
async function et(e, t, s) {
    let l = ee,
        i = q.default.locale;
    function r() {
        return l !== ee || i !== q.default.locale;
    }
    if ((U.h.dispatch({ type: "SHOP_SIMILAR_ITEMS_FETCH_START", seedSkuId: e }), !s))
        try {
            let t = await j.Bo.get({
                url: "/storefront/similar-items",
                query: { seed_sku_ids: [e], application_ids: [Q.FYj], limit: 24, hydrate: !0, locale: i },
                rejectWithError: !0,
            });
            if (r()) return;
            ((X = 0),
                J.succeed(),
                U.h.dispatch({
                    type: "SHOP_SIMILAR_ITEMS_FETCH_SUCCESS",
                    seedSkuId: e,
                    result: {
                        items: t.body.recommended_items.flatMap((e) => {
                            let { sku_id: t, product: s } = e;
                            return null != s ? [{ skuId: t, product: B.A.fromServer(s) }] : [];
                        }),
                        requestId: t.body.request_id,
                    },
                }));
            return;
        } catch (n) {
            if (r()) return;
            let t = new G.LG(n);
            if (((0, H.o)(t), 503 === t.status))
                return void U.h.dispatch({ type: "SHOP_SIMILAR_ITEMS_FETCH_FAILURE", seedSkuId: e, isFinal: !0 });
            let s = null != t.status && (0, j.RU)(t.status),
                l = t.retryAfter ?? (s ? 5 : null),
                i = null != l ? l * z.A.Millis.SECOND : void 0;
            X = Date.now() + J.fail(void 0, i);
        }
    let n =
        null != t
            ? await (async function (e) {
                  try {
                      return (
                          (await (0, V.gr)({ collectionIds: [e], includePricing: !0 })).find((t) => t.id === e) ?? null
                      );
                  } catch (e) {
                      return ((0, H.o)(new G.LG(e)), null);
                  }
              })(t)
            : null;
    if (!r()) {
        if (null != n && n.products.length > 0)
            return void U.h.dispatch({
                type: "SHOP_SIMILAR_ITEMS_FETCH_SUCCESS",
                seedSkuId: e,
                result: {
                    items: n.products.flatMap((e) => e.skuIds.map((t) => ({ skuId: t, product: e }))),
                    requestId: "",
                },
                isFallback: !0,
            });
        U.h.dispatch({ type: "SHOP_SIMILAR_ITEMS_FETCH_FAILURE", seedSkuId: e });
    }
}
U.h.subscribe("LOGOUT", () => {
    (ee++, (X = 0), J.succeed());
});
let es = [];
var el = s(503698),
    ei = s.n(el),
    er = s(115560),
    en = s(404598),
    ea = s(939249),
    eu = s(900797),
    ed = s(646514),
    eo = s(847374),
    ec = s(834730),
    eS = s(406810),
    eI = s(444927),
    ep = s(793574),
    eE = s(688810),
    eh = s(139286),
    ef = s(146423),
    e_ = s(460442),
    eC = s(129230),
    eA = s(818296),
    ek = s(966619),
    eO = s(918838),
    em = s(664749),
    eR = s(536572),
    ey = s(140877),
    eT = s(561769),
    eg = s(699976),
    ev = s(146587),
    eM = s(498654);
let ew = Array.from({ length: 6 }, (e, t) => `skeleton-${t}`),
    eL = (e) => {
        let { trayId: t, isOpen: s, onToggle: l, skuId: i, productSkuIds: a } = e,
            { analyticsLocations: u } = (0, eE.Ay)(),
            d = (0, ek.R)({ skuId: i, productSkuIds: a, analyticsLocations: u }),
            o = n.useCallback(() => {
                (d(s ? F.sH.CLOSE_RECOMMENDATION_TRAY : F.sH.OPEN_RECOMMENDATION_TRAY), l());
            }, [d, s, l]);
        return (0, r.jsxs)(ea.D, {
            className: eM.L$,
            "aria-expanded": s,
            "aria-controls": t,
            onClick: o,
            children: [
                s
                    ? (0, r.jsx)(eu.ChevronSmallUpIcon, {
                          size: "md",
                          color: ed.A.colors.TEXT_STRONG,
                          "aria-hidden": !0,
                      })
                    : (0, r.jsx)(eo.ChevronSmallDownIcon, {
                          size: "md",
                          color: ed.A.colors.TEXT_STRONG,
                          "aria-hidden": !0,
                      }),
                (0, r.jsx)(ec.E, {
                    tag: "span",
                    variant: "body-sm/medium",
                    color: "text-strong",
                    className: eM.BJ,
                    children: ev.intl.string(ev.t.wry2Bo),
                }),
            ],
        });
    };
function eP(e, t) {
    return e.isViewed ? w.LAST_VIEWED : t ? w.COLLECTION_FALLBACK : w.SIMILAR_ITEMS;
}
let ex = n.memo(function (e) {
        let {
                item: t,
                isFallback: s,
                position: l,
                seedSkuId: i,
                shopSessionId: a,
                analyticsLocations: u,
                user: d,
                onSelect: o,
            } = e,
            c = n.useMemo(() => ({ productOverride: t.product }), [t.product]),
            S = n.useId(),
            I = (0, eI.A)(() => (0, er.A)()),
            p = eP(t, s),
            E = (0, eA.g)(t.product),
            h = (0, em.fP)(E) ? F.Hi.FIAT : void 0,
            f = n.useMemo(
                () => ({
                    sku_id: t.skuId,
                    position_in_section: l,
                    card_id: I,
                    recommendation_type: p,
                    shop_session_id: a,
                    seed_sku_id: i,
                    location_stack: u,
                }),
                [t.skuId, p, l, I, a, i, u],
            ),
            _ = n.useCallback(() => {
                (0, eh.x)(
                    {
                        name: en.ImpressionNames.SHOP_PDP_RECOMMENDED_ITEM,
                        type: en.ImpressionTypes.VIEW,
                        properties: f,
                    },
                    !1,
                    !0,
                );
            }, [f]),
            { visibilityRef: C, trackPendingImpression: A } = (0, eO.w)({
                onImpression: _,
                tracksAgainAfterHidden: !1,
            }),
            k = n.useCallback(() => {
                (A(), eC.default.track(Q.HAw.SHOP_PDP_RECOMMENDED_ITEM_CLICKED, f), o(t, { cardId: I }));
            }, [A, f, t, I, o]),
            [O, m] = n.useState(!1),
            R = n.useCallback(
                (e) => {
                    (m(e),
                        e &&
                            (P.p.requestProducts([t.skuId]),
                            "" !== t.product.categorySkuId && P.p.requestCollections([t.product.categorySkuId])));
                },
                [t],
            ),
            y = (0, eR.VG)(t.product);
        return (0, r.jsx)("li", {
            ref: C,
            className: eM.AS,
            children: (0, r.jsxs)(ef.A, {
                sku: t.sku,
                user: d,
                spec: eg.Z.SIZE_133,
                cardStyle: ei()(eM.Nr, t.isOwned && !t.isViewed && eM.Q$),
                skuPreviewStyle: t.isOwned && !O ? eM.uB : void 0,
                "aria-label": t.isViewed ? ev.intl.formatToPlainString(ev.t.u2FU0s, { productName: y }) : y,
                "aria-describedby": t.isViewed ? void 0 : S,
                onClick: k,
                onHoverOrFocusChange: R,
                children: [
                    t.isOwned && (0, r.jsx)(e_.gS, { isHoveringOrFocusing: O }),
                    (0, r.jsx)("div", {
                        className: eM._0,
                        children: (0, r.jsx)("div", {
                            id: S,
                            className: eM.JW,
                            children: t.isViewed
                                ? (0, r.jsxs)(r.Fragment, {
                                      children: [
                                          (0, r.jsx)(eS.ClockIcon, {
                                              size: "xs",
                                              color: ed.A.colors.ICON_STRONG,
                                              "aria-hidden": !0,
                                          }),
                                          (0, r.jsx)(ec.E, {
                                              variant: "body-xs/semibold",
                                              color: "text-strong",
                                              children: ev.intl.string(ev.t["5/kSa8"]),
                                          }),
                                      ],
                                  })
                                : (0, r.jsx)(eT.v3.Provider, {
                                      value: c,
                                      children: (0, r.jsx)(ey.A, {
                                          skuId: t.skuId,
                                          prioritizedCurrency: h,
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
    eb = (e) => {
        let { trayId: t, footer: s, onSelect: l } = e,
            { isOpen: i, similarItems: n, seedSkuId: u } = s,
            { status: d, items: o, isFallback: c } = n,
            S = d === M.LOADING || d === M.ERROR,
            E = S ? ew.length : o.length,
            h = (0, a.bG)([I.default], () => I.default.getCurrentUser()),
            f = (0, p.uM)()?.sessionId,
            { analyticsLocations: _ } = (0, eE.Ay)(ep.A.COLLECTIBLES_SHOP_PDP_RECOMMENDATIONS);
        return (0, r.jsx)("div", {
            className: eM.qr,
            "data-open": i,
            children: (0, r.jsx)("section", {
                id: t,
                className: eM.OG,
                "data-open": i,
                "aria-label": ev.intl.string(ev.t.IsYU9r),
                "aria-busy": S,
                "aria-hidden": !i,
                inert: !i,
                children: (0, r.jsx)("div", {
                    className: eM.Fm,
                    children: (0, r.jsx)("ul", {
                        className: eM.ld,
                        "data-full": E >= 6,
                        children: S
                            ? ew.map((e) =>
                                  (0, r.jsx)(
                                      "li",
                                      {
                                          className: ei()(eM.AS, eM.qV),
                                          "aria-hidden": !0,
                                          children: (0, r.jsx)("span", { className: eM.Zl }),
                                      },
                                      e,
                                  ),
                              )
                            : o.map((e, t) =>
                                  (0, r.jsx)(
                                      ex,
                                      {
                                          item: e,
                                          isFallback: c,
                                          position: t,
                                          seedSkuId: u,
                                          shopSessionId: f,
                                          analyticsLocations: _,
                                          user: h,
                                          onSelect: l,
                                      },
                                      `${u}:${e.skuId}:${eP(e, c)}`,
                                  ),
                              ),
                    }),
                }),
            }),
        });
    },
    eF = (e) => {
        let { seedSkuId: t, viewedSkuId: s, onNavigate: l, ...i } = e,
            { product: u, isSwapping: d = !1 } = i,
            o =
                g.useConfig({ location: "collectibles_shop_pdp" }).enabled &&
                !(0, F.EZ)(u.skuId) &&
                u.skuId !== F.Dp.ORB_PROFILE_BADGE,
            c = (0, h.Q)(u),
            S = (0, R.rb)(u, c).skuId,
            p = d ? t : S,
            f = n.useMemo(() => (0, R.v8)(u), [u]),
            _ = (function (e) {
                let {
                        seedSkuId: t,
                        excludedSkuIds: s,
                        viewedSkuId: l,
                        isEnabled: i,
                        isPdpLoading: r,
                        collectionId: u,
                    } = e,
                    [d, o] = (0, v.V)("shop-pdp-similar-items-tray-open", !0),
                    c = d ?? !0,
                    S = (function (e) {
                        let {
                            seedSkuId: t,
                            excludedSkuIds: s,
                            viewedSkuId: l,
                            isEnabled: i,
                            isPdpLoading: r,
                            collectionId: u,
                        } = e;
                        n.useEffect(() => {
                            i && null != l && P.p.requestProducts([l]);
                        }, [i, l]);
                        let {
                                fetchState: d,
                                result: o,
                                isFallback: c,
                            } = (0, a.cf)(
                                [Z],
                                () => ({
                                    fetchState: Z.getFetchState(t),
                                    result: Z.getResult(t),
                                    isFallback: Z.isFallback(t),
                                }),
                                [t],
                            ),
                            S = null != d,
                            p = i && !r,
                            h = "" !== u ? u : null;
                        (n.useEffect(() => {
                            p && (!Z.shouldFetch(t) || (Z.isFallback(t) && Date.now() < X) || et(t, h, Date.now() < X));
                        }, [p, t, h, S]),
                            n.useEffect(() => {
                                if (p && d === M.ERROR) {
                                    if (J.fails >= 3)
                                        return void U.h.dispatch({
                                            type: "SHOP_SIMILAR_ITEMS_FETCH_FAILURE",
                                            seedSkuId: t,
                                            isFinal: !0,
                                        });
                                    let e = setTimeout(() => et(t, h, !1), Math.max(X - Date.now(), J.current));
                                    return () => clearTimeout(e);
                                }
                            }, [p, d, t, h]));
                        let { viewedStorefrontProduct: f, viewedFetchState: _ } = (0, a.cf)(
                                [L.A],
                                () => ({
                                    viewedStorefrontProduct: L.A.getProductsForSku(l)?.[0],
                                    viewedFetchState: L.A.getFetchStateForSku(l),
                                }),
                                [l],
                            ),
                            k = (0, a.bG)([E.A], () => E.A.purchases),
                            O = (0, a.bG)([E.A], () => {
                                var e;
                                return null != (e = E.A).fetchError
                                    ? M.ERROR
                                    : e.hasPreviouslyFetched
                                      ? M.SUCCESS
                                      : M.LOADING;
                            }),
                            m = (0, a.bG)([I.default], () => null != (0, x.xM)(I.default.getCurrentUser())),
                            y = (function (e) {
                                let { isPdpLoading: t, fetchState: s, purchasesState: l } = e;
                                return t
                                    ? M.LOADING
                                    : s === M.STOPPED || l === M.ERROR
                                      ? M.STOPPED
                                      : s === M.ERROR
                                        ? M.ERROR
                                        : s === M.SUCCESS && l === M.SUCCESS
                                          ? M.SUCCESS
                                          : M.LOADING;
                            })({ isPdpLoading: r, fetchState: d, purchasesState: O }),
                            T = null != l && null == f && "loading" === _,
                            g = y === M.SUCCESS && T ? M.LOADING : y,
                            v = n.useMemo(
                                () =>
                                    null != l && null != f
                                        ? (function (e, t) {
                                              if (A.I.ALL.has(t)) return null;
                                              let s = e.skus.find((e) => e.id === t),
                                                  l = b.A.fromStorefrontProductRecord(e, { flattenVariantSkuId: t });
                                              return null != s && null != l
                                                  ? { skuId: t, sku: s, product: l, isOwned: !1, isViewed: !0 }
                                                  : null;
                                          })(f, l)
                                        : null,
                                [l, f],
                            ),
                            w = n.useMemo(
                                () =>
                                    g === M.SUCCESS && null != o
                                        ? (function (e, t, s, l, i) {
                                              let r = null != i ? (0, R.v8)(i.product) : [];
                                              if (null == i || r.some((e) => t.has(e)))
                                                  return N(e, t, s, l).map((e) => ({ ...e, isViewed: !1 }));
                                              let n = N(e, new Set([...t, ...r]), s, l)
                                                      .slice(0, 5)
                                                      .map((e) => ({ ...e, isViewed: !1 })),
                                                  { isPurchased: a, isPartiallyOwnedBundle: u } = (0, C.o)(
                                                      s,
                                                      i.product,
                                                  );
                                              return [...n, { ...i, isOwned: a || u }];
                                          })(o, s, { getPurchase: (e) => (null != e ? k.get(e) : void 0) }, m, v)
                                        : es,
                                [g, o, s, k, m, v],
                            );
                        return { status: g, items: w, isFallback: c };
                    })({
                        seedSkuId: t,
                        excludedSkuIds: s,
                        viewedSkuId: l,
                        isEnabled: i && c,
                        isPdpLoading: r,
                        collectionId: u,
                    }),
                    p = n.useCallback(() => o(!c), [c, o]);
                return {
                    isVisible: i && (!c || S.items.length > 0 || (S.status !== M.SUCCESS && S.status !== M.STOPPED)),
                    isOpen: c,
                    onToggle: p,
                    similarItems: S,
                    seedSkuId: t,
                };
            })({
                seedSkuId: p,
                excludedSkuIds: n.useMemo(() => new Set(f), [f]),
                viewedSkuId: s,
                isEnabled: o,
                isPdpLoading: d,
                collectionId: u.categorySkuId,
            }),
            k = n.useId(),
            O = n.useCallback(
                (e, t) =>
                    l(
                        e.isViewed
                            ? { type: "GO_BACK", tile: t }
                            : { type: "SELECT_SIMILAR_ITEM", nextSkuId: e.skuId, leftSkuId: S, tile: t },
                    ),
                [l, S],
            );
        return (0, r.jsx)(T.default, {
            ...i,
            leftPanelFooter: _.isVisible
                ? (0, r.jsx)(eL, { trayId: k, isOpen: _.isOpen, onToggle: _.onToggle, skuId: S, productSkuIds: f })
                : void 0,
            footer: _.isVisible ? (0, r.jsx)(eb, { trayId: k, footer: _, onSelect: O }) : void 0,
        });
    };
var eN = s(850186);
let eD = {
        pageSection: void 0,
        pageCategory: void 0,
        categoryPosition: void 0,
        pageIndex: void 0,
        pageSize: void 0,
        tilePosition: void 0,
    },
    ej = { isPurchased: !1, isPartiallyOwnedBundle: !1, isPartiallyOwnedVariantsGroup: !1 },
    eU = function (e) {
        let {
                skuId: t,
                flattenVariants: s = !1,
                transitionState: l,
                onClose: i,
                returnRef: A,
                analyticsLocations: g,
                analyticsSource: v,
                tab: M,
                giftRecipient: w,
                giftingOrigin: L,
                initialVariantSkuId: P,
            } = e,
            x = (0, o.A)("shop_include_unpublished"),
            [b, F] = n.useReducer(O, t, k),
            { currentSkuId: N, hasSwapped: D, tile: j } = b,
            U = m(b),
            {
                product: G,
                category: H,
                state: V,
                retry: B,
            } = (0, f.IK)(N, {
                needsCategory: !0,
                seedCategoryStore: !0,
                includeUnpublished: x,
                flattenVariants: !D && s,
            }),
            { hasPreviouslyFetched: q, fetchPurchasesError: z } = (0, _.b5)(),
            $ = q || null != z;
        ((0, c.A)(Q.FYj), (0, S.pE)());
        let K = (0, a.cf)([E.A], () => (null != G ? (0, C.o)(E.A, G) : ej), [G]),
            W = G?.isCategoryReward === !0 && !K.isPurchased,
            Y = (0, a.bG)([I.default], () => I.default.getCurrentUser()?.id),
            Z = null != w && w.id !== Y;
        n.useEffect(() => {
            "ready" === V && $ && W && i();
        }, [V, $, W, i]);
        let [J, X] = n.useState(null);
        if (null != G && (0, R.B1)(G) && J?.skuId !== N) {
            let e = D ? N : (P ?? t),
                s = G.variants.findIndex((t) => t.skuId === e);
            X({ skuId: N, product: G, variantIndex: s, isApplied: -1 === s });
        }
        let ee = (0, h.Q)(G ?? void 0);
        (J?.skuId !== N || J.isApplied || ee !== J.variantIndex || X({ ...J, isApplied: !0 }),
            n.useEffect(() => {
                null != J && J.variantIndex > -1 && (0, h.n)(J.product, J.variantIndex);
            }, [J]));
        let et = null != G && (0, R.B1)(G) && (J?.skuId !== N || !J.isApplied),
            es = "ready" === V && $ && !W && !et,
            el = n.useMemo(
                () => (es && null != G && null != H ? { skuId: N, product: G, category: H, tile: j } : null),
                [es, N, G, H, j],
            ),
            [ei, er] = n.useState(null);
        (null != el && el !== ei && er(el),
            "error" === V &&
                null != ei &&
                ei.skuId !== N &&
                (F({
                    type: "RESTORE",
                    skuId: ei.skuId,
                    productSkuIds: (0, R.v8)(ei.product),
                    hasSwapped: ei.skuId !== t,
                    tile: ei.tile,
                }),
                X({ skuId: ei.skuId, product: ei.product, variantIndex: -1, isApplied: !0 })));
        let en = el ?? ei;
        if (null != en) {
            let e = {
                transitionState: l,
                onClose: i,
                returnRef: A,
                product: en.product,
                category: en.category,
                analyticsLocations: g,
                analyticsSource: v,
                tab: M,
                giftRecipient: w,
                giftingOrigin: L,
                isSwapping: en.skuId !== N,
            };
            return Z
                ? (0, r.jsx)(T.default, { ...e })
                : (0, r.jsx)(p.R9, {
                      newValue: null != en.tile ? { ...eD, cardId: en.tile.cardId } : {},
                      children: (0, r.jsx)(eF, { ...e, seedSkuId: N, viewedSkuId: U, onNavigate: F }),
                  });
        }
        return (0, r.jsx)(u.EO, {
            returnRef: A,
            transitionState: l,
            size: u.rI.DYNAMIC,
            parentComponent: "CollectiblesShopStandaloneProductDetailsModal",
            children: (0, r.jsx)(u.$m, {
                children:
                    "error" === V
                        ? (0, r.jsx)(y.h, { onRetry: B, errorOrigin: y.A.GIFT_MODAL })
                        : (0, r.jsx)("div", {
                              className: eN.g,
                              children: (0, r.jsx)(d.y, { type: d.t.SPINNING_CIRCLE }),
                          }),
            }),
        });
    };
