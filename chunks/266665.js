let i = (0, n(945810).mj)({
    name: "2026-11-phoenix-install",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
n.d(
    t,
    {},
    {
        D: function (e) {
            let { location: t } = e;
            return i.useConfig({ location: t }, { autoTrackExposure: !1 }).enabled;
        },
        I: function (e) {
            let { location: t } = e,
                { autoTrackExposure: n = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            return i.getConfig({ location: t }, { autoTrackExposure: n }).enabled;
        },
    },
);
