var n = i(477900),
    r = i(855986),
    a = i(301198),
    s = i(46653),
    d = i(471505);
i.d(
    t,
    {},
    {
        _: function (e) {
            let { sku: t, location: i, isCardHovered: o = !0, trackButtonClick: l, ...u } = e,
                c = (0, r.bG)([s.default], () => s.default.getId()),
                {
                    isWishlisted: m,
                    isBusy: p,
                    isFirstTimeWishlister: v,
                    handleToggle: f,
                } = (0, d.G)({ userId: c, sku: t, location: i, trackButtonClick: l });
            return (0, n.jsx)(a._, {
                skuId: t.id,
                productName: t.name,
                isWishlisted: m,
                isBusy: p,
                isFirstTimeWishlister: v,
                isVisuallyHidden: !o && !m,
                onClick: f,
                ...u,
            });
        },
    },
);
