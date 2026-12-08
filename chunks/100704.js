var l = r(927813);
let n = 12 * l.A.Millis.HOUR,
    c = 10 * l.A.Millis.MINUTE;
r.d(
    t,
    {},
    {
        HB: n,
        d3: function (e) {
            let { fetchState: t, fetchedAt: r, needsPricing: l = !1, hasPricingCoverage: i = !1 } = e;
            if ("error" === t) return null == r || Date.now() - r > c;
            let o = l && !i;
            return "loading" === t ? o : null == r || o || Date.now() - r > n;
        },
        qq: c,
    },
);
