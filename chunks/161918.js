var r = n(477900),
    i = n(582128);
let a = i.createContext(null);
n.d(
    t,
    {},
    {
        Mk: function () {
            return i.useContext(a);
        },
        iM: function (e) {
            let { tab: t, children: n } = e,
                l = i.useMemo(() => ({ tab: t }), [t]);
            return (0, r.jsx)(a.Provider, { value: l, children: n });
        },
    },
);
