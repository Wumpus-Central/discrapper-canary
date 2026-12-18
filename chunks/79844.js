r.d(t, { E: () => w, e: () => P });
var n = r(582128),
    l = r(435558),
    a = r(650993),
    i = r(450117),
    c = r(834805),
    s = r(74871),
    u = r(857623),
    o = r(512584),
    d = r(477900),
    h = r(575593),
    m = r(674658),
    f = r(505774),
    p = r(561769),
    g = r(273340);
let v = {
    CollectiblesProductCard: o.A,
    GridItemShopProductCard: function (e) {
        let { skuId: t, auto: r, columns: l, rows: a } = e,
            { product: i } = (0, m.q)(t, !0),
            {
                flattenProductVariants: c,
                productOverride: s,
                prioritizedCurrency: u,
                standalonePreview: o,
            } = n.useContext(p.v3),
            v = n.useMemo(
                () => ({
                    flattenProductVariants: c ?? !1,
                    productOverride: s,
                    prioritizedCurrency: u,
                    standalonePreview: o,
                }),
                [c, s, u, o],
            );
        if (null == i) return null;
        if (i.type === h.R.BUNDLE) {
            let e = r ? 2 : l,
                n = r ? 1 : a,
                i = `${e}/${n}`;
            return (0, d.jsx)(p.v3.Provider, {
                value: v,
                children: (0, d.jsx)(g.A, {
                    columns: e,
                    rows: n,
                    children: (0, d.jsx)(f.A, { skuId: t, aspectRatio: i }),
                }),
            });
        }
        if (i.type === h.R.PROFILE_EFFECT) {
            let e = r ? 1 : l,
                n = r ? 2 : a,
                i = `${e}/${n}`;
            return (0, d.jsx)(p.v3.Provider, {
                value: v,
                children: (0, d.jsx)(g.A, {
                    columns: e,
                    rows: n,
                    children: (0, d.jsx)(f.A, { skuId: t, aspectRatio: i }),
                }),
            });
        }
        return r
            ? (0, d.jsx)(p.v3.Provider, { value: v, children: (0, d.jsx)(f.A, { skuId: t, aspectRatio: "1/1" }) })
            : (0, d.jsx)(p.v3.Provider, {
                  value: v,
                  children: (0, d.jsx)(g.A, {
                      columns: l,
                      rows: a,
                      children: (0, d.jsx)(f.A, { skuId: t, aspectRatio: `${l}/${a}` }),
                  }),
              });
    },
    SkuList: u.A,
    FullHero: s.A,
    ContainedHero: c.A,
    FeaturedCollection: i.A,
    FeaturedChip: a.A,
    FeaturedProduct: () => null,
};
var b = r(364801),
    E = r(197498),
    x = r(488757),
    A = r(70613),
    y = r(217109),
    T = r(449543),
    S = r(735353),
    j = r(560275),
    C = r(436476),
    k = r(873580),
    L = r(498381),
    _ = r(790219),
    I = r(879923),
    M = r(538235),
    N = r(891167);
let O = { [r(652215).FYj]: v, "1582791296597098506": {} },
    w = {
        ...v,
        NarrowContent: k.A,
        FullBleedContent: C.A,
        InteractiveHScroll: T.A,
        Carousel: x.A,
        Grid: y.Ay,
        GridItem: g.A,
        Section: S.A,
        Card: E.A,
        BackgroundImage: b.A,
        GradientBackground: A.A,
        Skeleton: j.A,
        SubLayout: function (e) {
            let { layoutId: t, tenantId: r, skeleton: n, componentMap: l, renderLayout: a } = e,
                { layout: i, loading: c } = (0, _.A)(r, t);
            return c && null == i && null != n
                ? a({ overrides: l, layout: { id: "skeleton", children: n } })
                : null == i
                  ? null
                  : a({ layout: i, overrides: l });
        },
        SubTemplate: function (e) {
            let { templateId: t, tenantId: r, skeleton: n, requestParams: l, componentMap: a, renderLayout: i } = e,
                { layout: c, loading: s } = (0, I.A)(r, t, l);
            return s && null == c && null != n
                ? i({ overrides: a, layout: { id: "skeleton", children: n } })
                : null == c
                  ? null
                  : i({ layout: c, overrides: a });
        },
        Button: L.aF,
        Heading: L.i0,
        Stack: L.Ym,
        Text: L.Ni,
        Tooltip: L.F4,
        Image: N.A,
        Any: M.A,
    };
function P() {
    let { tenant: e, overrides: t } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return n.useMemo(() => {
        let r = { ...(null != e ? O[e] : void 0) },
            n = { ...t };
        for (let e of [r, n]) for (let t in e) null == e[t] && delete e[t];
        return { ...(0, l.cloneDeep)(w), ...r, ...n };
    }, [e, t]);
}
