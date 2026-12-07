var l = r(73153),
    n = r(181658),
    c = r(773669),
    o = r(371794),
    i = r(100704),
    u = r(730202),
    s = r(634393),
    _ = r(442007),
    a = r(652215);
function d(e) {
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
    return `${d(e, t)}:${e.offset}:${e.limit}`;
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
                includeUnpublishedProducts: d = !1,
                includeUnpublishedCollections: T = !1,
                ignoreCache: E = !1,
            } = e;
            if (!t || !r) return;
            let S = O(e),
                C = u.A.getCollectionsAfterFetchState(S);
            if ("loading" === C) return;
            let h = u.A.getCollectionsAfterFetchedAt(S);
            if (!E && null != h) {
                let e = "error" === C ? i.qq : i.HB;
                if (Date.now() - h <= e) return;
            }
            try {
                l.h.dispatch({ type: "STOREFRONT_COLLECTIONS_AFTER_FETCH", requestKey: S });
                let e = await (0, o.aP)({
                    url: a.Rsh.STOREFRONT_COLLECTIONS_FOR_APPLICATION,
                    query: {
                        application_id: t,
                        use_shop_ordering: !0,
                        anchor_collection_id: r,
                        limit: s,
                        include_products: !1,
                        include_pricing: !1,
                        include_google_sku_ids: !1,
                        locale: c.default.locale,
                        include_unpublished_products: d,
                        include_unpublished_collections: T,
                        ignore_cache: E,
                    },
                    rejectWithError: !0,
                });
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_AFTER_FETCH_SUCCESS",
                    requestKey: S,
                    collections: e.body.collections.map(_.A.fromServer),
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
                    includeUnpublishedCollections: d = !1,
                    ignoreCache: T = !1,
                    includePricing: O = !1,
                } = e,
                { retryAfterError: E = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                S = (0, s.tz)(),
                C = (0, s.Kd)(S),
                h = t.filter((e) => {
                    if (!e) return !1;
                    let t = u.A.getFetchState(e);
                    return (
                        !!(
                            (E && "error" === t) ||
                            (O && "success" === t && u.A.hasPricingCoverage(e) && u.A.getPricingKey(e) !== C)
                        ) ||
                        (0, i.d3)({
                            fetchState: t,
                            fetchedAt: u.A.getFetchedAt(e),
                            needsPricing: O,
                            hasPricingCoverage: u.A.hasPricingCoverage(e),
                        })
                    );
                });
            if (0 !== h.length)
                try {
                    l.h.dispatch({
                        type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH",
                        collectionIds: h,
                        includePricing: O,
                    });
                    let e = await (0, o.aP)({
                        url: a.Rsh.STOREFRONT_COLLECTIONS_WITH_PRODUCTS,
                        query: {
                            ...S,
                            collection_ids: h,
                            locale: c.default.locale,
                            with_bundled_skus: !0,
                            include_pricing: O,
                            include_google_sku_ids: !1,
                            include_unpublished_products: r,
                            include_unpublished_collections: d,
                            ignore_cache: T,
                        },
                        rejectWithError: !0,
                    });
                    l.h.dispatch({
                        type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_SUCCESS",
                        collectionIds: h,
                        collections: e.body.collections.map(_.A.fromServer),
                        includePricing: O,
                        pricingKey: C,
                    });
                } catch (e) {
                    l.h.dispatch({
                        type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_FAILURE",
                        collectionIds: h,
                        apiError: new n.A(e),
                    });
                }
        },
        cS: async function (e) {
            let { retryAfterError: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                {
                    applicationId: r,
                    offset: O,
                    limit: E,
                    useShopOrdering: S = !0,
                    includeUnpublishedProducts: C = !1,
                    includeUnpublishedCollections: h = !1,
                    ignoreCache: F = !1,
                } = e;
            if (!r) return;
            let R = (0, s.tz)(),
                f = (0, s.Kd)(R),
                A = T(e, f),
                g = d(e, f),
                I = u.A.getCollectionPageFetchState(A);
            if ("loading" === I) return;
            let p = u.A.getCollectionPageFetchedAt(A);
            if (!F && null != p && !(t && "error" === I)) {
                let e = "error" === I ? i.qq : i.HB;
                if (Date.now() - p <= e) return;
            }
            try {
                l.h.dispatch({ type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH", pageKey: A });
                let e = await (0, o.aP)({
                    url: a.Rsh.STOREFRONT_COLLECTIONS_FOR_APPLICATION,
                    query: {
                        ...R,
                        application_id: r,
                        use_shop_ordering: S,
                        offset: O,
                        limit: E,
                        include_pricing: !0,
                        locale: c.default.locale,
                        with_bundled_skus: !0,
                        include_google_sku_ids: !1,
                        include_unpublished_products: C,
                        include_unpublished_collections: h,
                        ignore_cache: F,
                    },
                    rejectWithError: !0,
                });
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_SUCCESS",
                    pageKey: A,
                    listKey: g,
                    applicationId: r,
                    collections: e.body.collections.map(_.A.fromServer),
                    total: e.body.total,
                    pricingKey: f,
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
                ignoreCache: d = !1,
                skuTypes: T,
                includePricing: O = !1,
            } = e;
            if (!t) return;
            let E = u.A.getFetchStateForApplication(t);
            if ("loading" === E) return;
            let S = u.A.getFetchedAtForApplication(t);
            if (null != S) {
                let e = "error" === E ? i.qq : i.HB;
                if (Date.now() - S <= e) {
                    let e = u.A.getFetchParamsForApplication(t);
                    if (
                        "error" === E ||
                        (null != e &&
                            (function (e, t) {
                                if (t.includePricing && !e.includePricing) return !1;
                                let r = new Set(e.skuTypes ?? []);
                                return (t.skuTypes ?? []).every((e) => r.has(e));
                            })(e, { includePricing: O, skuTypes: T }))
                    )
                        return;
                }
            }
            try {
                l.h.dispatch({ type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH", applicationId: t });
                let e = await (0, o.aP)({
                    url: a.Rsh.STOREFRONT_COLLECTIONS_FOR_APPLICATION,
                    query: {
                        application_id: t,
                        locale: c.default.locale,
                        with_bundled_skus: !0,
                        include_google_sku_ids: !1,
                        include_unpublished_products: r,
                        include_unpublished_collections: s,
                        ignore_cache: d,
                        ...(null != T ? { sku_types: T } : {}),
                        ...(O ? { include_pricing: !0 } : {}),
                    },
                    rejectWithError: !0,
                });
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_SUCCESS",
                    applicationId: t,
                    collections: e.body.collections.map(_.A.fromServer),
                    includePricing: O,
                    skuTypes: T,
                });
            } catch (e) {
                l.h.dispatch({
                    type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_FAILURE",
                    applicationId: t,
                    apiError: new n.A(e),
                });
            }
        },
        q7: d,
    },
);
