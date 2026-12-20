var n = r(477900),
    l = r(582128),
    a = r(674658),
    i = r(283393),
    c = r(561769);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { skuId: t, aspectRatio: r } = e,
                { product: s } = (0, a.q)(t, !0),
                {
                    flattenProductVariants: u,
                    productOverride: o,
                    prioritizedCurrency: d,
                    standalonePreview: h,
                } = l.useContext(c.v3),
                m = l.useMemo(
                    () => ({
                        flattenProductVariants: u ?? !1,
                        productOverride: o,
                        prioritizedCurrency: d,
                        standalonePreview: h,
                    }),
                    [u, o, d, h],
                );
            return null == s
                ? null
                : (0, n.jsx)(c.v3.Provider, { value: m, children: (0, n.jsx)(i.A, { skuId: t, aspectRatio: r }) });
        },
    },
);
