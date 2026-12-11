var i = n(914313),
    r = n(710969),
    a = n(723702),
    s = n(929482);
function l() {
    return i.Se.getConfig({ location: "quest_ios_attribution" }).enabled && (0, a.un)();
}
function o(e, t) {
    return (0, r.vZ)(e, t)?.is_campaign_ios_attribution_enabled === !0;
}
n.d(
    t,
    {},
    {
        C$: l,
        Oh: o,
        vV: function (e, t, n) {
            return l() && e && o(t, n) ? (0, s.BU)() : null;
        },
    },
);
