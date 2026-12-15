var r = n(477900),
    l = n(582128),
    i = n(786300),
    a = n(195269);
let [s, u, o] = (0, i.A)();
n.d(
    t,
    {},
    {
        Gm: u,
        yv: function (e) {
            let { children: t } = e,
                { purchaseErrorBlockRef: n } = (0, a.L)(),
                [i, u] = l.useState(null),
                [o, c] = l.useState(null),
                [d, p] = l.useState(null),
                h = l.useMemo(
                    () => ({
                        purchaseErrorBlockRef: n,
                        bodyNode: i,
                        setBodyNode: u,
                        footerNode: o,
                        setFooterNode: c,
                        modalOverlayNode: d,
                        setModalOverlayNode: p,
                    }),
                    [n, i, o, d],
                );
            return (0, r.jsx)(s, { value: h, children: t });
        },
    },
);
