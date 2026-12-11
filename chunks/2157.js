var l = n(582128),
    i = n(240248),
    r = n(936785),
    a = n(879043),
    s = n(296045),
    o = n(556766),
    u = n(459005),
    c = n(804280),
    d = n(146587);
function m(e) {
    let { surface: t, applicationId: n, skuId: m } = e,
        p = (0, o.m)(n),
        h = (0, s.x)({ surface: t, skuId: m }),
        f = l.useMemo(() => {
            if (null == p) return null;
            for (let e of h) {
                let t = p[e.promotionId];
                if (null != t) return t;
            }
            return null;
        }, [p, h]),
        C = (0, u.n)({ surface: t, skuId: m }),
        E = (0, a.j)(f, "pdp.label"),
        g = (0, a.j)(f, "pdp.tooltip"),
        S = (0, a.j)(f, "checkout.label"),
        I = (0, a.j)(f, "checkout.tooltip");
    return (
        (0, a.P)(n, t),
        l.useMemo(() => {
            if (null == f) return null;
            let e = (0, r.RD)(f.endsAt);
            switch (t) {
                case "gift_customization": {
                    if (null == C) return null;
                    let t = (0, r.Ew)(S, C.amount);
                    if ((0, i.uJ)(t)) return null;
                    return {
                        id: f.id,
                        Icon: (0, r.LZ)(f.checkout?.icon ?? null),
                        text: t,
                        tooltip: (0, r.Ew)(I, C.amount),
                        endsAt: e,
                        flavor: f.flavor,
                        rewardRequirements: f.rewardRequirements,
                    };
                }
                case "pdp":
                case "card": {
                    let t = f.pdp,
                        n = (0, r.Ew)(E, C?.amount ?? null);
                    if ((0, i.uJ)(n)) return null;
                    return {
                        id: f.id,
                        Icon: (0, r.LZ)(t?.icon ?? null),
                        text: n,
                        tooltip: (0, r.Ew)(g, C?.amount ?? null),
                        endsAt: e,
                        flavor: f.flavor,
                        rewardRequirements: f.rewardRequirements,
                        rewardStatus: f.rewardStatus,
                    };
                }
                case "sku_purchase_badge":
                case "sku_gift_badge": {
                    if (null == C) return null;
                    let n = "sku_gift_badge" === t ? S : E,
                        l = "sku_gift_badge" === t ? I : g,
                        a = (0, r.Ew)(n, C.amount);
                    if ((0, i.uJ)(a)) return null;
                    return {
                        id: f.id,
                        Icon: (0, r.LZ)("TAG"),
                        text: d.intl.string(c.default.hriMCc),
                        tooltip: (0, r.Ew)(l, C.amount),
                        endsAt: e,
                        flavor: f.flavor,
                        rewardRequirements: f.rewardRequirements,
                    };
                }
            }
        }, [t, f, C, E, g, S, I])
    );
}
n.d(
    t,
    {},
    {
        D: m,
        b: function (e) {
            let { surface: t, applicationId: n, skuId: i } = e,
                r = m({ surface: t, applicationId: n, skuId: i }),
                a = (0, u.n)({ surface: t, skuId: i }),
                o = (0, s.x)({ surface: t, skuId: i });
            return l.useMemo(() => ({ display: r, reward: a, offers: o }), [r, a, o]);
        },
    },
);
