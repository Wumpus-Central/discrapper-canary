var l = n(582128),
    r = n(172218);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { wishlistId: t, onAction: n, productLines: i } = e,
                [u, a] = (0, l.useState)(!1),
                s = (0, l.useCallback)(
                    (e) => {
                        e &&
                            null != t &&
                            (n({ action: "VIEW_WISHLIST", wishlistId: t, productLines: i ?? void 0 }), a(!0));
                    },
                    [t, n, i],
                );
            return (0, r.K)(s, void 0, null != t && !u);
        },
    },
);
