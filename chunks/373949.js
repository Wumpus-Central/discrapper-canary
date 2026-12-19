n.d(t, { D0: () => p, iW: () => d, Pu: () => c });
var r = n(855986),
    i = n(287809),
    s = n(474090);
let u = (0, n(945810).mj)({
    name: "2026-11-discord-labs",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var a = n(682901);
let o = "discord_labs_access",
    l = { autoTrackExposure: !1 };
function d() {
    return (0, s.ki)(i.default.getCurrentUser(), a.PremiumTypes.TIER_2) && u.getConfig({ location: o }, l).enabled;
}
function c() {
    let e = (0, r.bG)([i.default], () => (0, s.ki)(i.default.getCurrentUser(), a.PremiumTypes.TIER_2)),
        { enabled: t } = u.useConfig({ location: o }, l);
    return e && t;
}
function p(e) {
    return d() && e.isTreatment(e.experiment.getConfig({ location: o }, l));
}
