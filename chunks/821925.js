r(321073);
var l = r(855986),
    n = r(73153);
let c = {},
    o = {};
function i(e, t, r) {
    let l = c[e.id];
    if (!r && l?.state === "success" && l.includePricing) {
        c[e.id] = { ...l, fetchedAt: t };
        return;
    }
    c[e.id] = { state: "success", product: e, fetchedAt: t, includePricing: r };
}
function u(e) {}
class s extends l.Ay.Store {
    static displayName = "StorefrontProductStore";
    initialize() {}
    getFetchState(e) {
        return null != e ? c[e]?.state : void 0;
    }
    getFetchStateForSku(e) {
        return null != e ? o[e]?.state : void 0;
    }
    getFetchedAt(e) {
        return null != e ? c[e]?.fetchedAt : void 0;
    }
    getFetchedAtForSku(e) {
        return null != e ? o[e]?.fetchedAt : void 0;
    }
    getFetchError(e) {
        return null != e ? c[e]?.fetchError : void 0;
    }
    getFetchErrorForSku(e) {
        return null != e ? o[e]?.fetchError : void 0;
    }
    getProduct(e) {
        let t = null != e ? c[e] : null;
        return null == t || t?.state === "error" || null == t.product ? null : t.product;
    }
    getPricingKeyForSku(e) {
        let t = null != e ? o[e] : null;
        return t?.state === "success" ? t.pricingKey : void 0;
    }
    getNativeStorefrontCountry() {
        let e;
        return null != e && "" !== e ? e : null;
    }
    getProductsForSku(e) {
        return null != e ? o[e]?.products : void 0;
    }
    hasPricingCoverage(e) {
        return !0 === (null != e && c[e]?.includePricing);
    }
}
let _ = new s(n.h, {
    STOREFRONT_PRODUCTS_WITH_SKUS_FETCH: function (e) {
        let { productIds: t } = e;
        t.forEach((e) => {
            c[e] = { state: "loading", product: c[e]?.product, includePricing: !0 };
        });
    },
    STOREFRONT_PRODUCTS_WITH_SKUS_FETCH_SUCCESS: function (e) {
        let { productIds: t, products: r } = e,
            l = Date.now(),
            n = new Set();
        (r.forEach((e) => {
            (n.add(e.id), (c[e.id] = { state: "success", product: e, fetchedAt: l, includePricing: !0 }));
        }),
            t.forEach((e) => {
                n.has(e) || delete c[e];
            }));
    },
    STOREFRONT_PRODUCTS_WITH_SKUS_FETCH_FAILURE: function (e) {
        let { productIds: t, apiError: r } = e,
            l = Date.now();
        t.forEach((e) => {
            c[e] = { state: "error", fetchedAt: l, fetchError: r };
        });
    },
    STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH: function (e) {
        let { skuIds: t } = e;
        t.forEach((e) => {
            o[e] = { state: "loading", products: o[e]?.products };
        });
    },
    STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH_SUCCESS: function (e) {
        let { skuIds: t, products: r, pricingKey: l = "" } = e,
            n = Date.now(),
            i = r.reduce(
                (e, t) => (
                    t.skuIds.forEach((r) => {
                        null == e[r] ? (e[r] = [t]) : e[r].push(t);
                    }),
                    e
                ),
                {},
            );
        (t.forEach((e) => {
            null == i[e] ? delete o[e] : (o[e] = { state: "success", products: i[e], fetchedAt: n, pricingKey: l });
        }),
            r.forEach((e) => {
                c[e.id] = { state: "success", product: e, fetchedAt: n, includePricing: !0 };
            }));
    },
    STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH_FAILURE: function (e) {
        let { skuIds: t, apiError: r } = e,
            l = Date.now();
        t.forEach((e) => {
            o[e] = { state: "error", fetchedAt: l, fetchError: r };
        });
    },
    STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_SUCCESS: function (e) {
        let { collections: t, includePricing: r, pricingKey: l = "" } = e,
            n = Date.now();
        t.forEach((e) => {
            e.products.forEach((e) => {
                (i(e, n, r),
                    r &&
                        e.skuIds.forEach((t) => {
                            o[t] = { state: "success", products: [e], fetchedAt: n, pricingKey: l };
                        }));
            });
        });
    },
    STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_SUCCESS: function (e) {
        let { collections: t, includePricing: r } = e,
            l = Date.now();
        t.forEach((e) => {
            e.products.forEach((e) => {
                i(e, l, r);
            });
        });
    },
    STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_SUCCESS: function (e) {
        let { collections: t, pricingKey: r = "" } = e,
            l = Date.now();
        t.forEach((e) => {
            e.products.forEach((e) => {
                ((c[e.id] = { state: "success", product: e, fetchedAt: l, includePricing: !0 }),
                    e.skuIds.forEach((t) => {
                        o[t] = { state: "success", products: [e], fetchedAt: l, pricingKey: r };
                    }));
            });
        });
    },
    LOGOUT: function (e) {
        ((c = {}), (o = {}));
    },
    GENERIC_IAP_SET_STORE_FRONT: u,
    IAP_LOAD_GENERIC_PRODUCTS: u,
});
r.d(t, {}, { A: _ });
