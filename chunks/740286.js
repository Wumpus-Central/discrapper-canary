var i = n(679677),
    r = n(26279),
    a = n(88001),
    s = n(792996),
    l = n(707328);
let o = new Set([i.j.SPENDING_LIMIT_REACHED, i.j.SPENDING_LIMIT_WILL_EXCEED]),
    d = new Set([i.j.INSUFFICIENT_ORB_BALANCE]),
    c = new Set([r.Re.DRAFT, r.Re.SIGNING_FAILED]);
function u(e) {
    return o.has(e);
}
function _(e) {
    return e === i.j.ORDER_HYDRATION_DRIFT;
}
n.d(
    t,
    {},
    {
        GD: function (e, t) {
            if (!c.has(e)) return null;
            let n = null;
            for (let { reason_code: e, actionable: i } of t)
                if (!(i || _(e))) {
                    if (u(e)) return e;
                    null != n || d.has(e) || (n = e);
                }
            return n;
        },
        bH: u,
        f$: function (e, t) {
            switch (e) {
                case i.j.SPENDING_LIMIT_REACHED:
                case i.j.SPENDING_LIMIT_WILL_EXCEED:
                    return s.intl.string(s.t["73Islf"]);
                case i.j.INSUFFICIENT_ORB_BALANCE:
                    return s.intl.string(s.t.keFvXM);
                case i.j.SKU_ALREADY_OWNED:
                    return s.intl.string(s.t.m371Mx);
                case i.j.BUNDLE_PARTIALLY_OWNED:
                    return s.intl.string(s.t.v9oC0p);
                case i.j.FRACTIONAL_PREMIUM_ACTIVE_MOBILE_SUBSCRIPTION:
                    return s.intl.string(s.t.NbveHD);
                case i.j.FRACTIONAL_PREMIUM_SUBSCRIPTION_GROUP_MEMBER:
                    return s.intl.formatToPlainString(l.default.Mssjzg, { premiumGroupProductName: (0, a.DP)() });
                case i.j.EMAIL_VERIFICATION_REQUIRED:
                    return s.intl.string(s.t["0LgOKH"]);
                default:
                    return t;
            }
        },
        hR: _,
    },
);
