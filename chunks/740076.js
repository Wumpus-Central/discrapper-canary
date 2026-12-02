var r = n(334279),
    i = n(855986),
    a = n(166403),
    l = n(792996);
n.d(
    t,
    {},
    {
        I: function (e) {
            let t = (0, i.bG)([a.A], () => {
                let e = a.A.getPremiumSubscription();
                return e?.isPurchasedExternally === !0;
            });
            return r.I.ALL.has(e)
                ? { isDisabled: t, disabledReason: t ? l.intl.string(l.t.NbveHD) : null }
                : { isDisabled: !1, disabledReason: null };
        },
    },
);
