var l = r(855986),
    n = r(73153);
let c = {},
    i = {},
    o = {},
    u = {},
    s = {},
    a = {};
class d extends l.Ay.Store {
    static displayName = "StorefrontCollectionStore";
    getFetchState(e) {
        return null != e ? c[e]?.state : void 0;
    }
    getFetchStateForApplication(e) {
        return null != e ? i[e]?.state : void 0;
    }
    getFetchedAt(e) {
        return null != e ? c[e]?.fetchedAt : void 0;
    }
    getFetchedAtForApplication(e) {
        return null != e ? i[e]?.fetchedAt : void 0;
    }
    getFetchError(e) {
        return null != e ? c[e]?.fetchError : void 0;
    }
    getFetchErrorForApplication(e) {
        return null != e ? i[e]?.fetchError : void 0;
    }
    getCollection(e) {
        let t = null != e ? c[e] : null;
        return null == t || t?.state === "error" || null == t.collection ? null : t.collection;
    }
    hasPricingCoverage(e) {
        return !0 === (null != e && c[e]?.includePricing);
    }
    getPricingKey(e) {
        let t = null != e ? c[e] : null;
        return t?.state === "success" ? t.pricingKey : void 0;
    }
    getFetchParamsForApplication(e) {
        let t = null != e ? i[e] : null;
        return t?.state === "success" ? { includePricing: t.includePricing, skuTypes: t.skuTypes } : void 0;
    }
    getCollectionsForApplication(e) {
        let t = null != e ? i[e] : null;
        return null == t || "error" === t.state || null == t.collections ? null : t.collections;
    }
    getCollectionPageFetchState(e) {
        return o[e]?.state;
    }
    getCollectionPageFetchedAt(e) {
        return o[e]?.fetchedAt;
    }
    getCollectionPageIds(e) {
        let t = o[e];
        return null == t || "error" === t.state || null == t.collectionIds ? null : t.collectionIds;
    }
    getCollectionListTotal(e) {
        return u[e];
    }
    getCollectionsAfterFetchState(e) {
        return s[e]?.state;
    }
    getCollectionsAfterFetchedAt(e) {
        return s[e]?.fetchedAt;
    }
    getCollectionsAfterIds(e) {
        let t = s[e];
        return null == t || "error" === t.state || null == t.collectionIds ? null : t.collectionIds;
    }
    getCollectionOrSummary(e) {
        return null == e ? null : (this.getCollection(e) ?? a[e] ?? null);
    }
}
let _ = new d(n.h, {
    STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH: function (e) {
        let { collectionIds: t, includePricing: r } = e;
        t.forEach((e) => {
            let t = c[e];
            c[e] = {
                state: "loading",
                collection: t?.collection,
                includePricing: r || (t?.collection != null && !0 === t.includePricing),
            };
        });
    },
    STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_SUCCESS: function (e) {
        let { collectionIds: t, collections: r, includePricing: l, pricingKey: n = "" } = e,
            i = Date.now(),
            o = new Set();
        (r.forEach((e) => {
            o.add(e.id);
            let t = c[e.id];
            if (!l && t?.state === "success" && t.includePricing) {
                c[e.id] = { ...t, fetchedAt: i };
                return;
            }
            c[e.id] = { state: "success", collection: e, fetchedAt: i, includePricing: l, pricingKey: n };
        }),
            t.forEach((e) => {
                o.has(e) || delete c[e];
            }));
    },
    STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_FAILURE: function (e) {
        let { collectionIds: t, apiError: r } = e,
            l = Date.now();
        t.forEach((e) => {
            c[e] = { state: "error", fetchedAt: l, fetchError: r };
        });
    },
    STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH: function (e) {
        let { applicationId: t } = e;
        i[t] = { state: "loading", collections: i[t]?.collections };
    },
    STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_SUCCESS: function (e) {
        let { applicationId: t, collections: r, includePricing: l, skuTypes: n } = e,
            o = Date.now();
        ((i[t] = { state: "success", collections: r, fetchedAt: o, includePricing: l, skuTypes: n }),
            r.forEach((e) => {
                c[e.id] = { state: "success", collection: e, fetchedAt: o, includePricing: l, pricingKey: "" };
            }));
    },
    STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_FAILURE: function (e) {
        let { applicationId: t, apiError: r } = e;
        i[t] = { state: "error", fetchedAt: Date.now(), fetchError: r };
    },
    STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH: function (e) {
        let { pageKey: t } = e;
        o[t] = { state: "loading", collectionIds: o[t]?.collectionIds };
    },
    STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_SUCCESS: function (e) {
        let { pageKey: t, listKey: r, collections: l, total: n, pricingKey: i = "" } = e,
            s = Date.now();
        ((o[t] = { state: "success", collectionIds: l.map((e) => e.id), fetchedAt: s }),
            (u[r] = n),
            l.forEach((e) => {
                c[e.id] = { state: "success", collection: e, fetchedAt: s, includePricing: !0, pricingKey: i };
            }));
    },
    STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_FAILURE: function (e) {
        let { pageKey: t, apiError: r } = e;
        o[t] = { state: "error", fetchedAt: Date.now(), fetchError: r };
    },
    STOREFRONT_COLLECTIONS_AFTER_FETCH: function (e) {
        let { requestKey: t } = e;
        s[t] = { state: "loading", collectionIds: s[t]?.collectionIds };
    },
    STOREFRONT_COLLECTIONS_AFTER_FETCH_SUCCESS: function (e) {
        let { requestKey: t, collections: r } = e;
        ((s[t] = { state: "success", collectionIds: r.map((e) => e.id), fetchedAt: Date.now() }),
            r.forEach((e) => {
                a[e.id] = e;
            }));
    },
    STOREFRONT_COLLECTIONS_AFTER_FETCH_FAILURE: function (e) {
        let { requestKey: t, apiError: r } = e;
        s[t] = { state: "error", fetchedAt: Date.now(), fetchError: r };
    },
    LOGOUT: function (e) {
        ((c = {}), (i = {}), (o = {}), (u = {}), (s = {}), (a = {}));
    },
});
r.d(t, {}, { A: _ });
