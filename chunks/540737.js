var l = r(73153),
    n = r(181658),
    c = r(773669),
    i = r(371794),
    o = r(100704),
    u = r(821925),
    s = r(634393),
    a = r(103348),
    d = r(652215);
function _(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.Kd)();
    if (!e) return !1;
    let r = u.A.getFetchStateForSku(e);
    if ("loading" === r) return !1;
    if ("success" === r && u.A.getPricingKeyForSku(e) !== t) return !0;
    let l = u.A.getFetchedAtForSku(e);
    if (null != l) {
        let e = "error" === r ? o.qq : o.HB;
        return Date.now() - l > e;
    }
    return !0;
}
r.d(
    t,
    {},
    {
        jn: _,
        tu: async function (e) {
            let { skuIds: t, ignoreCache: r = !1 } = e,
                o = (0, s.tz)(),
                u = (0, s.Kd)(o),
                T = t.filter((e) => _(e, u));
            if (0 !== T.length)
                try {
                    l.h.dispatch({ type: "STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH", skuIds: T });
                    let e = await (0, i.aP)({
                        url: d.Rsh.STOREFRONT_PRODUCTS_BY_SKU_IDS,
                        query: {
                            ...o,
                            sku_ids: T,
                            locale: c.default.locale,
                            with_bundled_skus: !0,
                            include_google_sku_ids: !1,
                            ignore_cache: r,
                        },
                        rejectWithError: !0,
                    });
                    l.h.dispatch({
                        type: "STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH_SUCCESS",
                        skuIds: T,
                        products: e.body.products.map(a.A.fromServer),
                        pricingKey: u,
                    });
                } catch (e) {
                    l.h.dispatch({
                        type: "STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH_FAILURE",
                        skuIds: T,
                        apiError: new n.A(e),
                    });
                }
        },
    },
);
