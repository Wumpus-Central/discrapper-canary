r.d(t, { E: () => O, e: () => w });
var n = r(582128),
    l = r(435558),
    a = r(364801),
    i = r(197498),
    c = r(488757),
    s = r(70613),
    u = r(217109),
    o = r(273340),
    d = r(449543),
    h = r(735353),
    m = r(560275),
    f = r(436476),
    p = r(873580),
    g = r(650993),
    v = r(450117),
    E = r(834805),
    x = r(74871),
    b = r(498381),
    A = r(857623),
    y = r(790219),
    S = r(879923),
    T = r(477900),
    j = r(575593),
    C = r(674658),
    k = r(505774),
    L = r(561769),
    _ = r(303720),
    I = r(538235),
    M = r(891167);
let N = { [r(652215).FYj]: {}, "1582791296597098506": {} },
    O = {
        ContainedHero: E.A,
        FullHero: x.A,
        NarrowContent: p.A,
        FullBleedContent: f.A,
        InteractiveHScroll: d.A,
        Carousel: c.A,
        Grid: u.Ay,
        GridItem: o.A,
        Section: h.A,
        Card: i.A,
        BackgroundImage: a.A,
        GradientBackground: s.A,
        Skeleton: m.A,
        FeaturedChip: g.A,
        FeaturedCollection: v.A,
        FeaturedProduct: () => null,
        ShopProductCard: _.A,
        GridItemShopProductCard: function (e) {
            let { skuId: t, auto: r, columns: l, rows: a } = e,
                { product: i } = (0, C.q)(t, !0),
                {
                    flattenProductVariants: c,
                    productOverride: s,
                    prioritizedCurrency: u,
                    standalonePreview: d,
                } = n.useContext(L.v3),
                h = n.useMemo(
                    () => ({
                        flattenProductVariants: c ?? !1,
                        productOverride: s,
                        prioritizedCurrency: u,
                        standalonePreview: d,
                    }),
                    [c, s, u, d],
                );
            if (null == i) return null;
            if (i.type === j.R.BUNDLE) {
                let e = r ? 2 : l,
                    n = r ? 1 : a,
                    i = `${e}/${n}`;
                return (0, T.jsx)(L.v3.Provider, {
                    value: h,
                    children: (0, T.jsx)(o.A, {
                        columns: e,
                        rows: n,
                        children: (0, T.jsx)(k.A, { skuId: t, aspectRatio: i }),
                    }),
                });
            }
            if (i.type === j.R.PROFILE_EFFECT) {
                let e = r ? 1 : l,
                    n = r ? 2 : a,
                    i = `${e}/${n}`;
                return (0, T.jsx)(L.v3.Provider, {
                    value: h,
                    children: (0, T.jsx)(o.A, {
                        columns: e,
                        rows: n,
                        children: (0, T.jsx)(k.A, { skuId: t, aspectRatio: i }),
                    }),
                });
            }
            return r
                ? (0, T.jsx)(L.v3.Provider, { value: h, children: (0, T.jsx)(k.A, { skuId: t, aspectRatio: "1/1" }) })
                : (0, T.jsx)(L.v3.Provider, {
                      value: h,
                      children: (0, T.jsx)(o.A, {
                          columns: l,
                          rows: a,
                          children: (0, T.jsx)(k.A, { skuId: t, aspectRatio: `${l}/${a}` }),
                      }),
                  });
        },
        SkuList: A.A,
        SubLayout: function (e) {
            let { layoutId: t, tenantId: r, skeleton: n, componentMap: l, renderLayout: a } = e,
                { layout: i, loading: c } = (0, y.A)(r, t);
            return c && null == i && null != n
                ? a({ overrides: l, layout: { id: "skeleton", children: n } })
                : null == i
                  ? null
                  : a({ layout: i, overrides: l });
        },
        SubTemplate: function (e) {
            let { templateId: t, tenantId: r, skeleton: n, requestParams: l, componentMap: a, renderLayout: i } = e,
                { layout: c, loading: s } = (0, S.A)(r, t, l);
            return s && null == c && null != n
                ? i({ overrides: a, layout: { id: "skeleton", children: n } })
                : null == c
                  ? null
                  : i({ layout: c, overrides: a });
        },
        Button: b.aF,
        Heading: b.i0,
        Stack: b.Ym,
        Text: b.Ni,
        Tooltip: b.F4,
        Image: M.A,
        Any: I.A,
    };
function w() {
    let { tenant: e, overrides: t } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return n.useMemo(() => {
        let r = { ...(null != e ? N[e] : void 0) },
            n = { ...t };
        for (let e of [r, n]) for (let t in e) null == e[t] && delete e[t];
        return { ...(0, l.cloneDeep)(O), ...r, ...n };
    }, [e, t]);
}
