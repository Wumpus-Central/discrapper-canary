var t = l(477900),
    r = l(582128);
let i = (0, r.createContext)(null);
l.d(
    n,
    {},
    {
        H: function () {
            let e = (0, r.useContext)(i);
            return { navigateToStorefrontPage: e?.navigateToStorefrontPage, viewProductDetails: e?.viewProductDetails };
        },
        J: function (e) {
            let { navigateToStorefrontPage: n, viewProductDetails: l, children: a } = e,
                o = r.useMemo(() => ({ navigateToStorefrontPage: n, viewProductDetails: l }), [n, l]);
            return (0, t.jsx)(i.Provider, { value: o, children: a });
        },
    },
);
