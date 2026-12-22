n.d(t, { D0: () => h, iW: () => u, Pu: () => d });
var i = n(855986),
    r = n(287809),
    l = n(474090);
let s = (0, n(945810).mj)({
    name: "2026-11-discord-labs",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var a = n(682901);
let o = "discord_labs_access",
    c = { autoTrackExposure: !1 };
function u() {
    return (0, l.ki)(r.default.getCurrentUser(), a.PremiumTypes.TIER_2) && s.getConfig({ location: o }, c).enabled;
}
function d() {
    let e = (0, i.bG)([r.default], () => (0, l.ki)(r.default.getCurrentUser(), a.PremiumTypes.TIER_2)),
        { enabled: t } = s.useConfig({ location: o }, c);
    return e && t;
}
function h(e) {
    return u() && e.isTreatment(e.experiment.getConfig({ location: o }, c));
}
