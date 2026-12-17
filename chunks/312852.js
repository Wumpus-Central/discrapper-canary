var n = _(855986),
    o = _(4227),
    r = _(623373);
_.d(
    e,
    {},
    {
        K: function (t) {
            let e = (0, n.bG)([o.A], () => o.A.purchases);
            return null != t && (0, r.B1)(t)
                ? Math.max(
                      0,
                      t.variants.findIndex((t) => !e.has(t.skuId)),
                  )
                : 0;
        },
    },
);
