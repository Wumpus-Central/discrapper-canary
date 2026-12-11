n.d(t, { A: () => I });
var i = n(855986),
    r = n(400845);
function a(e, t, n, i) {
    return i <= 0 ? e : (t.elements[n]?.[i - 1] ?? e);
}
var s = n(146587);
let { useCopyExperimentMessage: l, getCopyExperimentMessage: o } = (function (e) {
    let t = new Map();
    for (let [n, i] of Object.entries(e)) {
        let e = (function (e, t) {
            let n = new Set(Object.values(t.elements).map((e) => e.length));
            if (0 === n.size) throw Error(`Copy experiment "${e}": must define at least one element.`);
            let [i] = n;
            if (1 !== n.size || 0 === i)
                throw Error(
                    `Copy experiment "${e}": every element must list the same, non-zero number of treatments (one per variation; use null for "unchanged in this variation").`,
                );
            return i;
        })(n, i);
        t.set(n, {
            definition: i,
            apex: (function (e, t) {
                let n = {};
                for (let e = 1; e <= t; e++) n[e] = { variation: e };
                return (0, r.Ay)({ name: e, kind: "user", defaultConfig: { variation: 0 }, variations: n });
            })(n, e),
        });
    }
    function n(e) {
        let n = t.get(e);
        if (null == n) throw Error(`Copy experiment "${e}" is not registered.`);
        return n;
    }
    function i(e, t) {
        return `copy:${e}:${t}`;
    }
    return {
        useCopyExperimentMessage: function (e, t, r) {
            let s = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3],
                { definition: l, apex: o } = n(t),
                { variation: d } = o.useConfig({ location: i(t, r) });
            return s ? a(e, l, r, d) : e;
        },
        getCopyExperimentMessage: function (e, t, r) {
            let s = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3],
                { definition: l, apex: o } = n(t);
            if (!s) return e;
            let { variation: d } = o.getConfig({ location: i(t, r) });
            return a(e, l, r, d);
        },
    };
})({ "2026-11-nitro-mking-page-main-cta": { elements: { element1: [s.t.JST6jl, s.t.sEAnVH, s.t.JPI1pf] } } });
var d = n(832946),
    c = n(287809),
    u = n(166403),
    _ = n(927578),
    E = n(683760),
    A = n(363075),
    f = n(682901),
    h = n(652215);
function I(e) {
    let {
            subscriptionTier: t,
            subscriptionPlanId: n,
            buttonTextOverride: r,
            defaultTextOverride: a,
            enableMarketingSubscribeCopyTest: o = !1,
        } = e,
        I = (0, i.bG)([c.default], () => c.default.getCurrentUser()),
        p = (0, i.bG)([u.A], () => u.A.getPremiumTypeSubscription()),
        m = (0, i.bG)([E.A], () => E.A.getPremiumTypeOverride()),
        g = l(s.t["2pG5Ga"], "2026-11-nitro-mking-page-main-cta", "element1", o),
        T = (0, A.TT)();
    if (null != T) return { buttonText: T, disabled: !1 };
    let S = a ?? s.intl.string(g),
        N = null != p ? (0, _.EL)(p) : null,
        C = void 0 !== m ? m : null != N ? (0, _.m6)(N.planId) : I?.premiumType,
        O = t === f.pe.TIER_2 && null != C && [f.PremiumTypes.TIER_0, f.PremiumTypes.TIER_1].includes(C),
        R = null != n && null != N && N?.planId !== n;
    (O || R) && (S = s.intl.string(s.t.IJI7yk));
    let y = null != p && (0, _.Nc)(p);
    if (!((null != p && p.status !== h.Dmq.ACCOUNT_HOLD && !(0, d.m1)(p.planId) && !O && !R && void 0 === m) || y))
        return { buttonText: r ?? S };
    {
        let e = (function (e) {
            let t,
                n,
                { ctaSubscriptionSkuId: i, currentPremiumType: r, isSwitchingDisabled: a, subscription: l } = e;
            if (null != i && i !== f.pe.LEGACY && i !== f.pe.TIER_0 && i !== f.pe.TIER_1 && i !== f.pe.TIER_2)
                return { disabledButtonText: t, disabledButtonTooltipText: n };
            let o = null != i ? f.WN[(0, _.mH)(i)] : null,
                d = null != o ? f.ci[o] : null,
                c = null != r ? f.ci[r] : null;
            return (
                a
                    ? (n = (0, _.Q8)(l) ?? void 0)
                    : null != c && null != d && d < c
                      ? ((t = s.intl.string(s.t["2pG5Ga"])), (n = s.intl.string(s.t.jXaaRk)))
                      : null != o && null != r && o === r
                        ? ((t = s.intl.string(s.t.ymSxhy)), (n = s.intl.string(s.t.jXaaRk)))
                        : null == o && null != r && r === f.PremiumTypes.TIER_2 && (n = s.intl.string(s.t.jXaaRk)),
                { disabledButtonText: t, disabledButtonTooltipText: n }
            );
        })({ ctaSubscriptionSkuId: t, currentPremiumType: C, isSwitchingDisabled: y, subscription: p });
        return {
            buttonText: e.disabledButtonText ?? r ?? S,
            buttonTooltipText: e.disabledButtonTooltipText,
            disabled: !0,
        };
    }
}
