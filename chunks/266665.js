var i = n(945810),
    r = n(723702);
let a = (0, i.mj)({
    name: "2026-11-phoenix-install",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function s() {
    return (0, r.uF)() && window.DiscordNative?.os.arch === "arm64";
}
n.d(
    t,
    {},
    {
        D: function (e) {
            let { location: t } = e,
                { enabled: n } = a.useConfig({ location: t }, { autoTrackExposure: !1 });
            return !s() && n;
        },
        I: function (e) {
            let { location: t } = e,
                { autoTrackExposure: n = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            return !s() && a.getConfig({ location: t }, { autoTrackExposure: n }).enabled;
        },
    },
);
