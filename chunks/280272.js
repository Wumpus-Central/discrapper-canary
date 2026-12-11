var l = n(855986),
    i = n(945810),
    r = n(340344),
    u = n(287809);
let a = { enabled: !1 },
    s = { 0: a, 1: { enabled: !0 } },
    o = (0, i.mj)({ name: "2026-12-profile-widget-read-state", kind: "user", defaultConfig: a, variations: s });
function d() {
    let e = u.default.getCurrentUser()?.id;
    if (null == e) return null;
    let t = r.A.getAssignment("user", e, o.definition.name);
    return t?.variantId == null || t.useAsEligibility ? null : (s[t.variantId] ?? null);
}
n.d(
    t,
    {},
    {
        Y$: d,
        jq: function () {
            return (0, l.bG)([u.default, r.A], d);
        },
    },
);
