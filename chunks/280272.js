var n = i(855986),
    l = i(945810),
    s = i(598476),
    a = i(287809);
let r = { enabled: !1 },
    d = { 0: r, 1: { enabled: !0 } },
    o = (0, l.mj)({ name: "2026-12-profile-widget-read-state", kind: "user", defaultConfig: r, variations: d });
function u() {
    let t = a.default.getCurrentUser()?.id;
    if (null == t) return null;
    let e = s.A.getAssignment("user", t, o.definition.name);
    return e?.variantId == null || e.useAsEligibility ? null : (d[e.variantId] ?? null);
}
i.d(
    e,
    {},
    {
        EY: function (t) {
            let { location: e } = t;
            return (o.useConfig({ location: e }), null);
        },
        Y$: u,
        jq: function () {
            return (0, n.bG)([a.default, s.A], u);
        },
    },
);
