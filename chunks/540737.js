var l = r(73153),
    n = r(181658),
    c = r(773669),
    o = r(371794),
    i = r(100704),
    u = r(821925),
    s = r(634393),
    _ = r(103348),
    a = r(652215);
function d(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.Kd)();
    if (!e) return !1;
    let r = u.A.getFetchStateForSku(e);
    if ("loading" === r) return !1;
    if ("success" === r && u.A.getPricingKeyForSku(e) !== t) return !0;
    let l = u.A.getFetchedAtForSku(e);
    if (null != l) {
        let e = "error" === r ? i.qq : i.HB;
        return Date.now() - l > e;
    }
    return !0;
}
r.d(
    t,
    {},
    {
        jn: d,
        tu: async function (e) {
            let { skuIds: t, ignoreCache: r = !1 } = e,
                i = (0, s.tz)(),
                u = (0, s.Kd)(i),
                T = t.filter((e) => d(e, u));
            if (0 !== T.length)
                try {
                    l.h.dispatch({ type: "STOREFRONT_PRODUCTS_BY_SKU_IDS_FETCH", skuIds: T });
                    let e = await (0, o.aP)({
                        url: a.Rsh.STOREFRONT_PRODUCTS_BY_SKU_IDS,
                        query: {
                            ...i,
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
                        products: e.body.products.map(_.A.fromServer),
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
