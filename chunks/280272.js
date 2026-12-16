var n = i(855986),
    l = i(945810),
    s = i(598476),
    a = i(287809);
let r = { enabled: !1 },
    d = { 0: r, 1: { enabled: !0 } },
    o = (0, l.mj)({ name: "2026-12-profile-widget-read-state", kind: "user", defaultConfig: r, variations: d });
function u() {
    let e = a.default.getCurrentUser()?.id;
    if (null == e) return null;
    let t = s.A.getAssignment("user", e, o.definition.name);
    return t?.variantId == null || t.useAsEligibility ? null : (d[t.variantId] ?? null);
}
i.d(
    t,
    {},
    {
        EY: function (e) {
            let { location: t } = e;
            return (o.useConfig({ location: t }), null);
        },
        Y$: u,
        jq: function () {
            return (0, n.bG)([a.default, s.A], u);
        },
    },
);
