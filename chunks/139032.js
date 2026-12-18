l(321073);
var n = l(582128),
    u = l(512750),
    r = l(855986),
    i = l(71393),
    o = l(645619),
    A = l(864310),
    s = l(568065),
    E = l(652215);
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
                { available: l } = (0, A.A)(e),
                u = (0, r.bG)(
                    [i.A],
                    () => i.A.getGuild(e)?.features.has(E.GuildFeatures.PREMIUM_TIER_3_OVERRIDE) === !0,
                ),
                [a] = n.useState(() => Math.random());
            return n.useMemo(() => {
                if (null == t) return;
                let { allPowerups: e, unlockedPowerups: n } = t,
                    r = [];
                for (let t of _) {
                    let { skuId: i, threshold: o } = t,
                        A = e[i];
                    if (null == A || (u && s.o2.has(i)) || null != n[i] || !A.dependencies.every((e) => null != n[e]))
                        continue;
                    let E = A.cost - l;
                    E > 0 && E <= o && r.push(A);
                }
                if (r.length > 0) {
                    let e = Math.floor(a * r.length);
                    return r[e];
                }
            }, [t, l, u, a]);
        },
    },
);
