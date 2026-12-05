var i = n(945810),
    r = n(93136);
let a = (0, i.mj)({
    name: "2026-11-phoenix-rollout",
    kind: "user",
    defaultConfig: { forcedClient: null },
    variations: { 0: { forcedClient: null }, 1: { forcedClient: r.N.PHOENIX }, 2: { forcedClient: r.N.LEGACY } },
});
n.d(
    t,
    {},
    {
        Ay: a,
        fJ: function (e, t) {
            let { forcedClient: n } = a.getConfig({ location: t }, { autoTrackExposure: !1 }),
                [, r] = i.Bt.getConfigEvaluationAndAssignment("user", e, a.definition.name);
            if (null == r || !0 === r.useAsEligibility) return { forcedClient: n };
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
            })(r.config);
            return null == s ? { forcedClient: n } : { forcedClient: n, v: s };
        },
    },
);
