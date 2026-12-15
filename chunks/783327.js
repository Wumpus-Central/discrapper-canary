var r = n(477900),
    l = n(582128),
    i = n(643909),
    a = n(87952),
    s = n(652215);
let u = l.createContext("unset_context");
n.d(
    t,
    {},
    {
        R: function (e) {
            let { children: t } = e,
                n = (0, a.A)();
            return (0, r.jsx)(u.Provider, {
                value: n,
                children: (0, r.jsx)(i.Elements, { options: s.XL8, stripe: n, children: t }),
            });
        },
        S: function () {
            let e = l.useContext(u);
            if ("unset_context" === e)
                throw Error("useCheckoutStripeInstance must be used within a CheckoutStripeProvider");
            return e;
        },
    },
);
