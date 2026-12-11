n.d(t, { I3: () => u, r6: () => _, TT: () => E });
var i = n(855986),
    r = n(166403);
let a = (0, n(945810).mj)({
    name: "2026-12-bear-claw",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var s = n(601107),
    l = n(146587);
let o = "premium_subscribe_button";
function d(e) {
    return e.hasFetchedSubscriptions() ? e.getPremiumTypeSubscription() : e.getMostRecentPremiumTypeSubscription();
}
function c(e) {
    return null != e && e.isPausedAllowsResumeButNotUpdates && e.pauseReason !== s.qf.USER_TEMPORARY_BAN;
}
function u() {
    let e = d(r.A);
    return c(e) ? (a.getConfig({ location: o }).enabled ? e : null) : null;
}
function _() {
    var e;
    let t = c((0, i.bG)([r.A], () => d(r.A))),
        n = ((e = { autoTrackExposure: t }), a.useConfig({ location: o }, e).enabled);
    return t && n;
}
function E() {
    return _() ? l.intl.string(l.t.zpi5pg) : null;
}
