var r = n(73153),
    l = n(975189);
n.d(
    t,
    {},
    {
        X: function (e, t) {
            let n = (0, l.KY)(e);
            try {
                if (null == n) throw Error("Not connected");
                n.sendModelSettings(t);
            } catch (e) {
                console.error("[conjure] model settings send failed", e);
            }
        },
        p: {
            model_settings(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_MODEL_SETTINGS_SET",
                    projectId: n,
                    tierSettings: e.tier_settings,
                    tiers: e.tiers,
                    choices: e.choices,
                });
            },
        },
    },
);
