var i = t(582128),
    s = t(129230),
    r = t(857512),
    l = t(993408),
    a = t(331884),
    c = t(652215);
t.d(
    n,
    {},
    {
        R: function (e) {
            let { skuId: n, productSkuIds: t, analyticsLocations: d } = e,
                { cardId: o, sessionId: u } = (0, r.uM)() ?? {},
                m = (0, a.o)(),
                p = (0, l.xM)(m);
            return i.useCallback(
                (e, i) => {
                    s.default.track(c.HAw.SHOP_PRODUCT_DETAIL_PAGE_CLICKED, {
                        sku_id: i ?? n,
                        cta: e,
                        shop_session_id: u,
                        card_id: o,
                        product_sku_ids: t,
                        location_stack: d,
                        discount_source: (0, l.b_)(p),
                    });
                },
                [n, d, o, t, u, p],
            );
        },
    },
);
