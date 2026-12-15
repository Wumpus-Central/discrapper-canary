var t = n(855986),
    i = n(166403),
    u = n(871123),
    l = n(69236),
    s = n(760716),
    o = n(682901);
function a(r) {
    let { flavor: e, rewardRequirements: n, hasEligibleNitro: t, currentPlanId: i } = r;
    if ("nitro" !== e) return "NONE";
    if (!t) return "NEEDS_NITRO";
    let l = (0, u.eV)(n);
    if (null == l || 1 !== l.length || null == i) return "NONE";
    let s = o.LE.indexOf(i),
        a = o.LE.indexOf(l[0]);
    return -1 === s || -1 === a || s >= a ? "NONE" : "NEEDS_UPGRADE";
}
n.d(
    e,
    {},
    {
        A: a,
        Pc: function (r) {
            let e = (0, l.W8)(),
                n = (0, s.i)((r) => (r.overrideCurrentPremiumPlanId ? r.currentPremiumPlanId : void 0)),
                u = (0, t.bG)([i.A], () => {
                    let r = i.A.getPremiumSubscription();
                    return null != r && r.statusAllowsPerks
                        ? (r.getCurrentSubscriptionPlanIdForGroup(o.LE) ?? null)
                        : null;
                });
            return null == r
                ? "NONE"
                : a({
                      flavor: r.flavor,
                      rewardRequirements: r.rewardRequirements,
                      hasEligibleNitro: e,
                      currentPlanId: void 0 !== n ? n : u,
                  });
        },
        ad: function (r) {
            return "NONE" !== r;
        },
    },
);
