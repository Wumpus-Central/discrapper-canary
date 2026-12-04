var i = n(136857),
    r = n(158317),
    a = n(652215);
n(758836);
var s = n(792996);
n.d(
    t,
    {},
    {
        $9: function (e, t) {
            if (null == e) return null;
            if (e.code === i.tG.BILLING_PURCHASE_BLOCKED_BY_RESTRICTION) return e.message;
            if (e instanceof r.FY) {
                let n = e.getOrbCheckoutErrorMessage(t);
                if (null != n) return n;
            }
            return e instanceof r.j2
                ? s.intl.string(s.t["2BmwgV"])
                : e.code === i.tG.VIRTUAL_CURRENCY_INSUFFICIENT_BALANCE
                  ? s.intl.string(s.t.keFvXM)
                  : e.code === i.tG.ALREADY_PURCHASED
                    ? s.intl.string(s.t.m371Mx)
                    : e.code === i.tG.BILLING_ORDER_NOT_SIGNABLE
                      ? s.intl.string(s.t.ZHgEG7)
                      : s.intl.string(s.t.fqJZ11);
        },
        dR: function (e, t) {
            let n = t && null != e[a.lid.PREMIUM_TIER_2] ? e[a.lid.PREMIUM_TIER_2] : e[a.lid.DEFAULT];
            return (n?.countryPrices?.prices ?? []).find((e) => e.currency === a.Yri.DISCORD_ORB) ?? null;
        },
    },
);
