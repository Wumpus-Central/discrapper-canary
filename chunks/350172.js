var l = r(73153),
    n = r(181658),
    c = r(773669),
    i = r(371794),
    o = r(100704),
    u = r(730202),
    s = r(634393),
    a = r(442007),
    d = r(652215);
async function _(e) {
    let {
            collectionIds: t,
            includeUnpublishedProducts: r = !1,
            includeUnpublishedCollections: l = !1,
            ignoreCache: n = !1,
            includePricing: o = !1,
        } = e,
        u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.tz)();
    return (
        await (0, i.aP)({
            url: d.Rsh.STOREFRONT_COLLECTIONS_WITH_PRODUCTS,
            query: {
                ...u,
                collection_ids: t,
                locale: c.default.locale,
                with_bundled_skus: !0,
                include_pricing: o,
                include_google_sku_ids: !1,
                include_unpublished_products: r,
                include_unpublished_collections: l,
                ignore_cache: n,
            },
            rejectWithError: !0,
        })
    ).body.collections.map(a.A.fromServer);
}
function E(e) {
    let {
            applicationId: t,
            useShopOrdering: r = !0,
            includeUnpublishedProducts: l = !1,
            includeUnpublishedCollections: n = !1,
        } = e,
        c = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.Kd)();
    return `${t}:${r}:${l}:${n}:${c}`;
}
function T(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.Kd)();
    return `${E(e, t)}:${e.offset}:${e.limit}`;
}
function O(e) {
    let {
        applicationId: t,
        anchorCollectionId: r,
        limit: l,
        includeUnpublishedProducts: n = !1,
        includeUnpublishedCollections: c = !1,
    } = e;
    return `${t}:after:${r}:${l}:${n}:${c}`;
}
r.d(
    t,
    {},
    {
        H: T,
        HX: O,
        Su: async function (e) {
            let {
                applicationId: t,
                anchorCollectionId: r,
                limit: s,
                includeUnpublishedProducts: _ = !1,
                includeUnpublishedCollections: E = !1,
                ignoreCache: T = !1,
            } = e;
            if (!t || !r) return;
            let S = O(e),
                C = u.A.getCollectionsAfterFetchState(S);
            if ("loading" === C) return;
            let h = u.A.getCollectionsAfterFetchedAt(S);
            if (!T && null != h) {
                let e = "error" === C ? o.qq : o.HB;
                if (Date.now() - h <= e) return;
            }
            try {
                l.h.dispatch({ type: "STOREFRONT_COLLECTIONS_AFTER_FETCH", requestKey: S });
                let e = await (0, i.aP)({
                    url: d.Rsh.STOREFRONT_COLLECTIONS_FOR_APPLICATION,
                    query: {
                        application_id: t,
                        use_shop_ordering: !0,
                        anchor_collection_id: r,
                        limit: s,
                        include_products: !1,
                        include_pricing: !1,
                        include_google_sku_ids: !1,
                        locale: c.default.locale,
                        include_unpublished_products: _,
                        include_unpublished_collections: E,
                        ignore_cache: T,
                    },
                    rejectWithError: !0,
                });
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_AFTER_FETCH_SUCCESS",
                    requestKey: S,
                    collections: e.body.collections.map(a.A.fromServer),
                });
            } catch (e) {
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_AFTER_FETCH_FAILURE",
                    requestKey: S,
                    apiError: new n.A(e),
                });
            }
        },
        _v: async function (e) {
            let {
                    collectionIds: t,
                    includeUnpublishedProducts: r = !1,
                    includeUnpublishedCollections: c = !1,
                    ignoreCache: i = !1,
                    includePricing: a = !1,
                } = e,
                { retryAfterError: d = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                E = (0, s.tz)(),
                T = (0, s.Kd)(E),
                O = t.filter((e) => {
                    if (!e) return !1;
                    let t = u.A.getFetchState(e);
                    return (
                        !!(
                            (d && "error" === t) ||
                            (a && "success" === t && u.A.hasPricingCoverage(e) && u.A.getPricingKey(e) !== T)
                        ) ||
                        (0, o.d3)({
                            fetchState: t,
                            fetchedAt: u.A.getFetchedAt(e),
                            needsPricing: a,
                            hasPricingCoverage: u.A.hasPricingCoverage(e),
                        })
                    );
                });
            if (0 !== O.length)
                try {
                    l.h.dispatch({
                        type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH",
                        collectionIds: O,
                        includePricing: a,
                    });
                    let e = await _(
                        {
                            collectionIds: O,
                            includeUnpublishedProducts: r,
                            includeUnpublishedCollections: c,
                            ignoreCache: i,
                            includePricing: a,
                        },
                        E,
                    );
                    l.h.dispatch({
                        type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_SUCCESS",
                        collectionIds: O,
                        collections: e,
                        includePricing: a,
                        pricingKey: T,
                    });
                } catch (e) {
                    l.h.dispatch({
                        type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_FAILURE",
                        collectionIds: O,
                        apiError: new n.A(e),
                    });
                }
        },
        cS: async function (e) {
            let { retryAfterError: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                {
                    applicationId: r,
                    offset: _,
                    limit: O,
                    useShopOrdering: S = !0,
                    includeUnpublishedProducts: C = !1,
                    includeUnpublishedCollections: h = !1,
                    ignoreCache: f = !1,
                } = e;
            if (!r) return;
            let F = (0, s.tz)(),
                R = (0, s.Kd)(F),
                A = T(e, R),
                g = E(e, R),
                I = u.A.getCollectionPageFetchState(A);
            if ("loading" === I) return;
            let p = u.A.getCollectionPageFetchedAt(A);
            if (!f && null != p && !(t && "error" === I)) {
                let e = "error" === I ? o.qq : o.HB;
                if (Date.now() - p <= e) return;
            }
            try {
                l.h.dispatch({ type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH", pageKey: A });
                let e = await (0, i.aP)({
                    url: d.Rsh.STOREFRONT_COLLECTIONS_FOR_APPLICATION,
                    query: {
                        ...F,
                        application_id: r,
                        use_shop_ordering: S,
                        offset: _,
                        limit: O,
                        include_pricing: !0,
                        locale: c.default.locale,
                        with_bundled_skus: !0,
                        include_google_sku_ids: !1,
                        include_unpublished_products: C,
                        include_unpublished_collections: h,
                        ignore_cache: f,
                    },
                    rejectWithError: !0,
                });
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_SUCCESS",
                    pageKey: A,
                    listKey: g,
                    applicationId: r,
                    collections: e.body.collections.map(a.A.fromServer),
                    total: e.body.total,
                    pricingKey: R,
                });
            } catch (e) {
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_FAILURE",
                    pageKey: A,
                    apiError: new n.A(e),
                });
            }
        },
        d2: async function (e) {
            let {
                applicationId: t,
                includeUnpublishedProducts: r = !1,
                includeUnpublishedCollections: s = !1,
                ignoreCache: _ = !1,
                skuTypes: E,
                includePricing: T = !1,
            } = e;
            if (!t) return;
            let O = u.A.getFetchStateForApplication(t);
            if ("loading" === O) return;
            let S = u.A.getFetchedAtForApplication(t);
            if (null != S) {
                let e = "error" === O ? o.qq : o.HB;
                if (Date.now() - S <= e) {
                    let e = u.A.getFetchParamsForApplication(t);
                    if (
                        "error" === O ||
                        (null != e &&
                            (function (e, t) {
                                if (t.includePricing && !e.includePricing) return !1;
                                let r = new Set(e.skuTypes ?? []);
                                return (t.skuTypes ?? []).every((e) => r.has(e));
                            })(e, { includePricing: T, skuTypes: E }))
                    )
                        return;
                }
            }
            try {
                l.h.dispatch({ type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH", applicationId: t });
                let e = await (0, i.aP)({
                    url: d.Rsh.STOREFRONT_COLLECTIONS_FOR_APPLICATION,
                    query: {
                        application_id: t,
                        locale: c.default.locale,
                        with_bundled_skus: !0,
                        include_google_sku_ids: !1,
                        include_unpublished_products: r,
                        include_unpublished_collections: s,
                        ignore_cache: _,
                        ...(null != E ? { sku_types: E } : {}),
                        ...(T ? { include_pricing: !0 } : {}),
                    },
                    rejectWithError: !0,
                });
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_SUCCESS",
                    applicationId: t,
                    collections: e.body.collections.map(a.A.fromServer),
                    includePricing: T,
                    skuTypes: E,
                });
            } catch (e) {
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_FAILURE",
                    applicationId: t,
                    apiError: new n.A(e),
                });
            }
        },
        gr: _,
        q7: E,
    },
);
