var e = i(855986),
    r = i(587895),
    o = i(212534),
    p = i(851767);
i.d(
    t,
    {},
    {
        G: function (a) {
            return (0, e.bG)(
                [r.A, p.A, o.A],
                () =>
                    r.A.getApplication(a)?.storefront_available ??
                    p.A.getUserProfile(a)?.application?.storefront_available ??
                    o.A.getApplication(a)?.storefront_available ??
                    !1,
                [a],
            );
        },
    },
);
