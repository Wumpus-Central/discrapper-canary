r.d(t, { E: () => F, e: () => R });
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
    v = r(273340);
let g = {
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
            g = n.useMemo(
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
                value: g,
                children: (0, d.jsx)(v.A, {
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
                value: g,
                children: (0, d.jsx)(v.A, {
                    columns: e,
                    rows: n,
                    children: (0, d.jsx)(f.A, { skuId: t, aspectRatio: i }),
                }),
            });
        }
        return r
            ? (0, d.jsx)(p.v3.Provider, { value: g, children: (0, d.jsx)(f.A, { skuId: t, aspectRatio: "1/1" }) })
            : (0, d.jsx)(p.v3.Provider, {
                  value: g,
                  children: (0, d.jsx)(v.A, {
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
var x = r(364801),
    b = r(197498),
    E = r(488757),
    A = r(70613),
    y = r(217109),
    T = r(449543),
    C = r(735353),
    S = r(560275),
    j = r(436476),
    k = r(873580),
    L = r(498381),
    _ = r(215171),
    I = r(790219),
    M = r(879923),
    N = r(538235),
    O = r(891167),
    w = r(897723);
let P = {
        [r(652215).FYj]: g,
        "1582791296597098506": {
            CommerceProductCard: function (e) {
                let { skuId: t, position: r } = e;
                return (0, d.jsx)(w.Ay, { skuId: t, positionInSection: r });
            },
        },
    },
    F = {
        ...g,
        NarrowContent: k.A,
        FullBleedContent: j.A,
        InteractiveHScroll: T.A,
        Carousel: E.A,
        Grid: y.Ay,
        GridItem: v.A,
        Section: C.A,
        Card: b.A,
        BackgroundImage: x.A,
        GradientBackground: A.A,
        Skeleton: S.A,
        SubLayout: function (e) {
            let { layoutId: t, tenantId: r, skeleton: n } = e,
                { renderLayout: l } = (0, _.S)(),
                { layout: a, loading: i } = (0, I.A)(r, t);
            return i && null == a && null != n
                ? l({ tenantId: r, layout: { id: "skeleton", children: n } })
                : null == a
                  ? null
                  : l({ layout: a, tenantId: r });
        },
        SubTemplate: function (e) {
            let { templateId: t, tenantId: r, skeleton: n, requestParams: l } = e,
                { renderLayout: a } = (0, _.S)(),
                { layout: i, loading: c } = (0, M.A)(r, t, l);
            return c && null == i && null != n
                ? a({ tenantId: r, layout: { id: "skeleton", children: n } })
                : null == i
                  ? null
                  : a({ layout: i, tenantId: r });
        },
        Button: L.aF,
        Heading: L.i0,
        Stack: L.Ym,
        Text: L.Ni,
        Tooltip: L.F4,
        Image: O.A,
        Any: N.A,
    };
function R() {
    let { tenant: e, overrides: t } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return n.useMemo(() => {
        let r = { ...(null != e ? P[e] : void 0) },
            n = { ...t };
        for (let e of [r, n]) for (let t in e) null == e[t] && delete e[t];
        return { ...(0, l.cloneDeep)(F), ...r, ...n };
    }, [e, t]);
}
