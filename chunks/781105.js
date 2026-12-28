var i = t(855986),
    a = t(945810);
let d = (0, a.mj)({
    name: "2026-10-conjure-mobile",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: {
        1: { enabled: !1 },
        2: { enabled: !0, entryPoint: "you_bar" },
        3: { enabled: !0, entryPoint: "profile" },
    },
});
t.d(
    n,
    {},
    {
        NJ: function (e, n) {
            let { autoTrackExposure: t = !0 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return (0, i.bG)([a.Bt], () => e && d.getConfig({ location: n }, { autoTrackExposure: t }).enabled, [
                e,
                n,
                t,
            ]);
        },
    },
);
