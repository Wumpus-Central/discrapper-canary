var r = n(582128),
    l = n(164636),
    i = n(682689),
    a = n(669815),
    s = n(176095);
n.d(
    t,
    {},
    {
        h: function () {
            let e = (0, i.t4)((e) => e.getGiftCardWallet()?.id);
            r.useEffect(() => {
                null != e && (0, a.YP)(e);
            }, [e]);
            let t = (0, l.bG)([s.A], () => (null != e ? s.A.getBalance(e) : null), [e]);
            return { giftCardBalance: null != t ? t.amount : null, giftCardCurrency: null != t ? t.currency : null };
        },
    },
);
