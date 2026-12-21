var r = n(477900),
    i = n(582128),
    a = n(164636),
    l = n(669815),
    s = n(176095),
    u = n(580630),
    o = n(682689),
    c = n(950232),
    d = n(616014),
    m = n(146587);
n.d(
    t,
    {},
    {
        o: function (e) {
            let { giftCardWallet: t, ...n } = e,
                { checked: f, onChange: p, locked: v } = n,
                g = (0, a.bG)([s.A], () => s.A.getBalance(t.id), [t.id]),
                x = (0, a.bG)([s.A], () => s.A.getIsFetching(t.id), [t.id]),
                b = (0, a.bG)([s.A], () => s.A.hasSettled(t.id), [t.id]),
                h = (0, o.t4)((e) => e.getWalletLegBalance()),
                y = (0, o.t4)((e) => e.invoicePreviewRefetchKey);
            i.useEffect(() => {
                (0, l.YP)(t.id);
            }, [t.id, y]);
            let I = b && null == g && !x,
                T = i.useMemo(() => {
                    if (null == g) return;
                    let e = (0, u.$g)(h ?? g.amount, g.currency);
                    return m.intl.format(d.default["9Nb9Bz"], { amount: e });
                }, [g, h]);
            return (i.useEffect(() => {
                !v && I && f && p(!1);
            }, [v, I, f, p]),
            I && !v)
                ? null
                : (0, r.jsx)(c.k, {
                      ...n,
                      label: m.intl.string(d.default["febr+T"]),
                      description: T,
                      loadingBalance: x,
                  });
        },
    },
);
