var o = r(477900),
    n = r(582128);
let i = (0, n.createContext)(null);
r.d(
    t,
    {},
    {
        H: function () {
            let e = (0, n.useContext)(i);
            return { navigateToStorefrontPage: e?.navigateToStorefrontPage, viewProductDetails: e?.viewProductDetails };
        },
        J: function (e) {
            let { navigateToStorefrontPage: t, viewProductDetails: r, children: l } = e,
                s = n.useMemo(() => ({ navigateToStorefrontPage: t, viewProductDetails: r }), [t, r]);
            return (0, o.jsx)(i.Provider, { value: s, children: l });
        },
    },
);
