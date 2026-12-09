var i = n(620632),
    r = n(73153),
    a = n(627784),
    s = n(652215);
n.d(
    t,
    {},
    {
        Bf: async function () {
            r.h.dispatch({ type: "VIRTUAL_CURRENCY_BALANCE_FETCH" });
            try {
                let e = await i.Bo.get({ url: s.Rsh.VIRTUAL_CURRENCY_USER_BALANCE, rejectWithError: !1 }),
                    t = e.body.balance;
                return (r.h.dispatch({ type: "VIRTUAL_CURRENCY_BALANCE_FETCH_SUCCESS", balance: t }), e.body);
            } catch (t) {
                let e = t instanceof a.Ey ? t : new a.Ey(t);
                r.h.dispatch({ type: "VIRTUAL_CURRENCY_BALANCE_FETCH_FAIL", error: e });
            }
        },
        Ce: async function () {
            r.h.dispatch({ type: "VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH" });
            try {
                let e = await i.Bo.get({ url: s.Rsh.VIRTUAL_CURRENCY_USER_TOTAL_REDEEMED, rejectWithError: !1 }),
                    t = e.body.total_redeemed;
                return (
                    r.h.dispatch({ type: "VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH_SUCCESS", totalRedeemed: t }), e.body
                );
            } catch (t) {
                let e = t instanceof a.Ey ? t : new a.Ey(t);
                r.h.dispatch({ type: "VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH_FAIL", error: e });
            }
        },
        G7: function (e) {
            return r.h.dispatch({ type: "VIRTUAL_CURRENCY_SET_BALANCE_PILL_OVERLAY", balancePillOverlay: e });
        },
        sn: function (e) {
            let { skuId: t, entitlements: n } = e;
            r.h.dispatch({ type: "VIRTUAL_CURRENCY_REDEEM_SUCCESS", skuId: t, entitlements: n });
        },
    },
);
