let i;
var r = n(855986),
    a = n(73153),
    s = n(431955),
    l = n(773669);
let o = new Map(),
    d = new Set(),
    c = new Set(),
    u = new Set(),
    _ = new Map(),
    E = new Map(),
    A = new Map();
function f(e) {
    var t;
    let n = _.get(e.id),
        i =
            ((t = s.A.createFromServer(e)),
            null == n ||
                (null == t.price && null != n.price && (t.price = n.price),
                0 === Object.keys(t.prices).length && Object.keys(n.prices).length > 0 && (t.prices = n.prices),
                null == t.orbsReward && null != n.orbsReward && (t.orbsReward = n.orbsReward),
                0 === t.eligibleOffers.length && n.eligibleOffers.length > 0 && (t.eligibleOffers = n.eligibleOffers),
                null == t.googleSkuIds && null != n.googleSkuIds && (t.googleSkuIds = n.googleSkuIds)),
            t);
    (_.set(e.id, i),
        d.delete(e.id),
        u.delete(e.id),
        e.bundled_sku_ids?.forEach((t) => {
            o.set(t, e.id);
        }),
        E.has(e.application_id) || E.set(e.application_id, new Set()),
        E.get(e.application_id).add(e.id));
}
function h(e) {
    (f(e.sku),
        null != e.child_skus && e.child_skus.forEach((e) => f(e)),
        null != e.alternative_skus && e.alternative_skus.forEach((e) => f(e)));
}
function I(e) {
    let { entitlements: t } = e;
    for (let e of t) null != e.sku && f(e.sku);
}
function p() {
    ((o = new Map()),
        (d = new Set()),
        (c = new Set()),
        (u = new Set()),
        (_ = new Map()),
        (E = new Map()),
        (A = new Map()));
}
function m() {
    if (i === l.default.locale) return !1;
    ((i = l.default.locale), p());
}
class g extends r.il {
    static displayName = "SKUStore";
    initialize() {
        (this.waitFor(l.default), this.syncWith([l.default], m), (i = l.default.locale));
    }
    get(e) {
        return _.get(e);
    }
    getForApplication(e) {
        let t = E.get(e);
        return null == t ? [] : Array.from(t).map((e) => _.get(e));
    }
    isFetching(e) {
        return d.has(e);
    }
    isFetchingGoogleSkuIds(e) {
        return c.has(e);
    }
    getFetchingSkuIds() {
        return [...d.keys()];
    }
    getSKUs() {
        return Object.fromEntries(_);
    }
    getParentSKU(e) {
        let t = o.get(e);
        if (null != t) return this.get(t);
    }
    didFetchingSkuFail(e) {
        return u.has(e);
    }
}
let T = new g(a.h, {
    STORE_LISTINGS_FETCH_START: function (e) {
        let { skuId: t, withGoogleSkuIds: n } = e;
        (d.add(t), !0 === n && c.add(t));
    },
    STORE_LISTINGS_FETCH_FAIL: function (e) {
        let { skuId: t, withGoogleSkuIds: n } = e;
        (d.delete(t), u.add(t), !0 === n && c.delete(t));
    },
    STORE_LISTINGS_FETCH_SUCCESS: function (e) {
        let { storeListings: t } = e;
        for (let e of t) h(e);
    },
    STORE_LISTING_FETCH_SUCCESS: function (e) {
        let { storeListing: t, withGoogleSkuIds: n } = e;
        (h(t), !0 === n && c.delete(t.sku.id));
    },
    GIFT_CODE_RESOLVE_SUCCESS: function (e) {
        let { giftCode: t } = e;
        if (null == t.store_listing) return !1;
        f(t.store_listing.sku);
    },
    SKU_FETCH_START: function (e) {
        let { skuId: t } = e;
        d.add(t);
    },
    SKU_FETCH_SUCCESS: function (e) {
        let { sku: t } = e;
        f(t);
    },
    SKU_FETCH_FAIL: function (e) {
        let { skuId: t } = e;
        (d.delete(t), u.add(t));
    },
    SKUS_FETCH_SUCCESS: function (e) {
        let { guildId: t, skus: n } = e;
        for (let e of n) f(e);
        null != t && A.set(t, new Set(n.map((e) => e.id)));
    },
    ENTITLEMENTS_GIFTABLE_FETCH_SUCCESS: I,
    APPLICATION_STORE_CLEAR_DATA: p,
    APPLICATION_SUBSCRIPTIONS_FETCH_ENTITLEMENTS_SUCCESS: I,
    ENTITLEMENTS_FETCH_FOR_USER_SUCCESS: I,
});
n.d(t, {}, { A: T });
