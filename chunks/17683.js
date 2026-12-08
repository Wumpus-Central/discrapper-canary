n.d(t, { A: () => d, $: () => o });
var i = n(945810),
    r = n(93136);
let a = { forcedClient: null },
    s = { 0: { forcedClient: null }, 1: { forcedClient: r.N.PHOENIX }, 2: { forcedClient: r.N.LEGACY } };
(0, i.mj)({ name: "2026-11-phoenix-rollout", kind: "user", defaultConfig: a, variations: s });
let l = (0, i.mj)({ name: "2026-12-phoenix-rollout-desktop", kind: "user", defaultConfig: a, variations: s });
function o(e, t) {
    return (function (e, t, n) {
        let { forcedClient: r } = e.getConfig({ location: n }, { autoTrackExposure: !1 }),
            [, a] = i.Bt.getConfigEvaluationAndAssignment("user", t, e.definition.name);
        if (null == a || !0 === a.useAsEligibility) return { forcedClient: r };
        let s = (function (e) {
            let t;
            if (null == e || "" === e) return;
            try {
                t = JSON.parse(e);
            } catch {
                return;
            }
            let n = "object" == typeof t && null != t ? t.v : void 0;
            if ("number" == typeof n && Number.isSafeInteger(n) && !(n < 0) && !(n > 0x7fffffff)) return n;
        })(a.config);
        return null == s ? { forcedClient: r } : { forcedClient: r, v: s };
    })(l, e, t);
}
let d = l;
