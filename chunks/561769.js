var r = n(582128),
    i = n(575593),
    a = n(164636),
    l = n(688810),
    s = n(821925),
    u = n(129230),
    o = n(857512),
    c = n(590180),
    d = n(161918),
    I = n(295586),
    p = n(298072),
    f = n(986630),
    m = n(623373),
    v = n(572595),
    g = n(722258),
    x = n(758836),
    C = n(652215);
let h = r.createContext({
    flattenProductVariants: void 0,
    productOverride: void 0,
    prioritizedCurrency: void 0,
    standalonePreview: void 0,
});
n.d(
    t,
    {},
    {
        Mk: function (e) {
            return e === x.G2.ORBS ? x.Hi.ORBS : void 0;
        },
        UU: function (e, t, n) {
            return (r) => {
                u.default.track(C.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                    collectibles_shop_session_id: n?.sessionId,
                    sku_id: e.skuId,
                    page_type: t,
                    page_section: n?.pageSection,
                    page_category: t === x.G2.HOME ? void 0 : n?.pageCategory,
                    page_index: t === x.G2.CATALOG ? n?.pageIndex : void 0,
                    page_size: t === x.G2.CATALOG ? n?.pageSize : void 0,
                    tile_type: i.R[e.type],
                    tile_position: String(n?.tilePosition),
                    cta_name: r,
                });
            };
        },
        Vm: function (e) {
            let { flattenProductVariants: t, productOverride: n } = r.useContext(h),
                { legacyProduct: i, storefrontProduct: l } = (0, a.cf)(
                    [c.A, s.A],
                    () => {
                        if (null != n) return { legacyProduct: void 0, storefrontProduct: void 0 };
                        let r =
                            !0 === t
                                ? c.A.getProduct(e)
                                : c.A.getCategoryForProduct(e)?.products.find((t) => t.skuId === e);
                        return {
                            legacyProduct: r,
                            storefrontProduct: null == r ? s.A.getProductsForSku(e)?.[0] : void 0,
                        };
                    },
                    [e, t, n],
                ),
                u = null == n && null == i && null == l;
            r.useEffect(() => {
                u && "" !== e && I.p.requestProducts([e]);
            }, [u, e]);
            let o = r.useMemo(
                () =>
                    null != l
                        ? (f.A.fromStorefrontProductRecord(l, { flattenVariantSkuId: !0 === t ? e : void 0 }) ?? void 0)
                        : void 0,
                [l, t, e],
            );
            return n ?? i ?? o;
        },
        gZ: function () {
            return r.useContext(h).prioritizedCurrency;
        },
        ql: function (e, t, n) {
            let i = (0, d.Mk)(),
                s = i?.tab,
                u = (0, o.uM)(),
                { standalonePreview: I, flattenProductVariants: f } = r.useContext(h),
                { analyticsLocations: x } = (0, l.Ay)(t),
                C = (0, a.bG)([c.A], () => c.A.getCategoryForProduct(e.skuId)),
                _ = (0, p.Q)(e),
                E = (0, m.rb)(e, _).skuId,
                A = r.useRef(null);
            return r.useCallback(
                (r) => {
                    ((A.current = r.currentTarget), n?.(), I)
                        ? (0, g.B)({
                              skuId: e.skuId,
                              flattenVariants: f,
                              analyticsLocations: x,
                              analyticsSource: t,
                              tab: s,
                              returnRef: A,
                              initialVariantSkuId: E,
                              cardId: u?.cardId,
                              sessionId: u?.sessionId,
                              tilePosition: u?.tilePosition,
                          })
                        : null != C &&
                          (0, v.t)({
                              product: e,
                              category: C,
                              analyticsLocations: x,
                              analyticsSource: t,
                              returnRef: A,
                              tab: s,
                              cardId: u?.cardId,
                              sessionId: u?.sessionId,
                              tilePosition: u?.tilePosition,
                          });
                },
                [e, E, s, C, I, f, t, x, n, u?.cardId, u?.sessionId, u?.tilePosition],
            );
        },
        v3: h,
    },
);
