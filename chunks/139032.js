l(321073);
var n = l(582128),
    u = l(512750),
    r = l(855986),
    i = l(71393),
    o = l(645619),
    s = l(864310),
    A = l(568065),
    a = l(652215);
let _ = [
    { skuId: u.ec, threshold: 1 },
    { skuId: u.RV, threshold: 2 },
    { skuId: u.YG, threshold: 2 },
    { skuId: u.SL, threshold: 1 },
    { skuId: u.aN, threshold: 1 },
    { skuId: u.jF, threshold: 1 },
    { skuId: u.OJ, threshold: 1 },
];
l.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, r.bG)([o.A], () => o.A.getStateForGuild(e)),
                { available: l } = (0, s.A)(e),
                u = (0, r.bG)(
                    [i.A],
                    () => i.A.getGuild(e)?.features.has(a.GuildFeatures.PREMIUM_TIER_3_OVERRIDE) === !0,
                ),
                [d] = n.useState(() => Math.random());
            return n.useMemo(() => {
                if (null == t) return;
                let { allPowerups: e, unlockedPowerups: n } = t,
                    r = [];
                for (let t of _) {
                    let { skuId: i, threshold: o } = t,
                        s = e[i];
                    if (null == s || (u && A.o2.has(i)) || null != n[i] || !s.dependencies.every((e) => null != n[e]))
                        continue;
                    let a = s.cost - l;
                    a > 0 && a <= o && r.push(s);
                }
                if (r.length > 0) {
                    let e = Math.floor(d * r.length);
                    return r[e];
                }
            }, [t, l, u, d]);
        },
    },
);
