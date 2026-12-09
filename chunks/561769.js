var r = n(582128),
    i = n(575593),
    s = n(164636),
    l = n(688810),
    a = n(821925),
    u = n(129230),
    o = n(857512),
    c = n(590180),
    d = n(161918),
    p = n(295586),
    f = n(298072),
    I = n(986630),
    m = n(623373),
    v = n(572595),
    g = n(722258),
    h = n(758836),
    x = n(652215);
let C = r.createContext({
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
            return e === h.G2.ORBS ? h.Hi.ORBS : void 0;
        },
        UU: function (e, t, n) {
            return (r) => {
                u.default.track(x.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                    collectibles_shop_session_id: n?.sessionId,
                    sku_id: e.skuId,
                    page_type: t,
                    page_section: n?.pageSection,
                    page_category: t === h.G2.HOME ? void 0 : n?.pageCategory,
                    page_index: t === h.G2.CATALOG ? n?.pageIndex : void 0,
                    page_size: t === h.G2.CATALOG ? n?.pageSize : void 0,
                    tile_type: i.R[e.type],
                    tile_position: String(n?.tilePosition),
                    cta_name: r,
                });
            };
        },
        Vm: function (e) {
            let { flattenProductVariants: t, productOverride: n } = r.useContext(C),
                { legacyProduct: i, storefrontProduct: l } = (0, s.cf)(
                    [c.A, a.A],
                    () => {
                        if (null != n) return { legacyProduct: void 0, storefrontProduct: void 0 };
                        let r =
                            !0 === t
                                ? c.A.getProduct(e)
                                : c.A.getCategoryForProduct(e)?.products.find((t) => t.skuId === e);
                        return {
                            legacyProduct: r,
                            storefrontProduct: null == r ? a.A.getProductsForSku(e)?.[0] : void 0,
                        };
                    },
                    [e, t, n],
                ),
                u = null == n && null == i && null == l;
            r.useEffect(() => {
                u && "" !== e && p.p.requestProducts([e]);
            }, [u, e]);
            let o = r.useMemo(
                () =>
                    null != l
                        ? (I.A.fromStorefrontProductRecord(l, { flattenVariantSkuId: !0 === t ? e : void 0 }) ?? void 0)
                        : void 0,
                [l, t, e],
            );
            return n ?? i ?? o;
        },
        gZ: function () {
            return r.useContext(C).prioritizedCurrency;
        },
        ql: function (e, t, n) {
            let i = (0, d.Mk)(),
                a = i?.tab,
                u = (0, o.uM)(),
                { standalonePreview: p, flattenProductVariants: I } = r.useContext(C),
                { analyticsLocations: h } = (0, l.Ay)(t),
                x = (0, s.bG)([c.A], () => c.A.getCategoryForProduct(e.skuId)),
                _ = (0, f.Q)(e),
                A = (0, m.rb)(e, _).skuId,
                E = r.useRef(null);
            return r.useCallback(
                (r) => {
                    ((E.current = r.currentTarget), n?.(), p)
                        ? (0, g.B)({
                              skuId: e.skuId,
                              flattenVariants: I,
                              analyticsLocations: h,
                              analyticsSource: t,
                              tab: a,
                              returnRef: E,
                              initialVariantSkuId: A,
                              cardId: u?.cardId,
                              sessionId: u?.sessionId,
                              tilePosition: u?.tilePosition,
                          })
                        : null != x &&
                          (0, v.t)({
                              product: e,
                              category: x,
                              analyticsLocations: h,
                              analyticsSource: t,
                              returnRef: E,
                              tab: a,
                              cardId: u?.cardId,
                              sessionId: u?.sessionId,
                              tilePosition: u?.tilePosition,
                          });
                },
                [e, A, a, x, p, I, t, h, n, u?.cardId, u?.sessionId, u?.tilePosition],
            );
        },
        v3: C,
    },
);
