var I = i(620632),
    n = i(73153),
    c = i(619019),
    h = i(949192),
    _ = i(652215);
i.d(
    e,
    {},
    {
        E: async function () {
            n.h.dispatch({ type: "BILLING_PREMIUM_AFFINITY_FETCH_START" });
            try {
                let t = await I.Bo.get({ url: _.Rsh.BILLING_NITRO_AFFINITY, rejectWithError: !0 });
                n.h.dispatch({ type: "BILLING_PREMIUM_AFFINITY_FETCH_SUCCEEDED", res: t.body.map((t) => new c.A(t)) });
            } catch (t) {
                (0, h.gr)(t) || (0, h.pM)(t);
            } finally {
                n.h.dispatch({ type: "BILLING_PREMIUM_AFFINITY_FETCHED" });
            }
        },
    },
);
