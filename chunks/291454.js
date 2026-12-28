var i = n(855986),
    r = n(945810);
let a = (0, r.mj)({
    name: "2026-12-conjure-connected-apps-panel",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
n.d(
    t,
    {},
    {
        d6: function (e) {
            let { autoTrackExposure: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            return a.getConfig({ location: e }, { autoTrackExposure: t }).enabled;
        },
        wL: function (e, t) {
            let { autoTrackExposure: n = !0 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return (0, i.bG)([r.Bt], () => e && a.getConfig({ location: t }, { autoTrackExposure: n }).enabled, [
                e,
                t,
                n,
            ]);
        },
    },
);
