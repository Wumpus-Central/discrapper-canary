var i = n(945810);
let r = (0, i.mj)({
        name: "2026-09-build-a-bear",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    a = (0, i.mj)({
        name: "2026-09-build-a-bear-cards",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    s = (0, i.mj)({
        name: "2026-10-build-a-bear-qa",
        kind: "user",
        defaultConfig: { mode: "off" },
        variations: { 0: { mode: "off" }, 1: { mode: "all" }, 2: { mode: "reset_only" } },
    }),
    l = (0, i.mj)({
        name: "2026-11-checkpoint-intro",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    o = (0, i.mj)({
        name: "2026-11-build-a-bear-images",
        kind: "user",
        defaultConfig: { canSaveImages: !1 },
        variations: { 0: { canSaveImages: !1 }, 1: { canSaveImages: !0 } },
    });
n.d(
    t,
    {},
    {
        B3: function (e) {
            let { canSaveImages: t } = o.useConfig({ location: e });
            return t;
        },
        FX: function (e) {
            let { enabled: t } = r.useConfig({ location: e });
            return t;
        },
        Hd: function (e) {
            let { enabled: t } = a.useConfig({ location: e });
            return t;
        },
        Pr: function (e) {
            let { enabled: t } = l.useConfig({ location: e });
            return t;
        },
        aT: function (e) {
            if (
                !(function (e) {
                    let { enabled: t } = a.getConfig({ location: e });
                    return t;
                })(e)
            )
                return !1;
            let { canSaveImages: t } = o.getConfig({ location: e });
            return t;
        },
        hF: function (e) {
            let { mode: t } = s.useConfig({ location: e });
            return t;
        },
        w: function (e) {
            let { enabled: t } = r.getConfig({ location: e });
            return t;
        },
    },
);
