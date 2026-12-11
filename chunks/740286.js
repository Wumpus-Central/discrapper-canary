var i = n(679677),
    r = n(26279),
    a = n(146587),
    s = n(707328);
let l = new Set([i.j.SPENDING_LIMIT_REACHED, i.j.SPENDING_LIMIT_WILL_EXCEED]),
    o = new Set([i.j.INSUFFICIENT_ORB_BALANCE]),
    d = new Set([r.Re.DRAFT, r.Re.SIGNING_FAILED]);
function c(e) {
    return l.has(e);
}
function u(e) {
    return e === i.j.ORDER_HYDRATION_DRIFT;
}
function _(e, t) {
    switch (e) {
        case i.j.SPENDING_LIMIT_REACHED:
        case i.j.SPENDING_LIMIT_WILL_EXCEED:
            return a.intl.string(a.t["73Islf"]);
        case i.j.INSUFFICIENT_ORB_BALANCE:
            return a.intl.string(a.t.keFvXM);
        case i.j.SKU_ALREADY_OWNED:
            return a.intl.string(a.t.m371Mx);
        case i.j.BUNDLE_PARTIALLY_OWNED:
            return a.intl.string(a.t.v9oC0p);
        case i.j.FRACTIONAL_PREMIUM_ACTIVE_MOBILE_SUBSCRIPTION:
            return a.intl.string(a.t.NbveHD);
        case i.j.FRACTIONAL_PREMIUM_SUBSCRIPTION_GROUP_MEMBER:
            return a.intl.formatToPlainString(s.default.Mssjzg, {
                premiumGroupProductName: a.intl.string(s.default.aFBQ3d),
            });
        case i.j.EMAIL_VERIFICATION_REQUIRED:
            return a.intl.string(a.t["0LgOKH"]);
        default:
            return t;
    }
}
n.d(
    t,
    {},
    {
        GD: function (e, t) {
            if (!d.has(e)) return null;
            let n = null;
            for (let { reason_code: e, actionable: i } of t)
                if (!(i || u(e))) {
                    if (c(e)) return e;
                    null != n || o.has(e) || (n = e);
                }
            return n;
        },
        O5: function (e) {
            return _(e, a.intl.string(a.t.fqJZ11));
        },
        bH: c,
        f$: _,
        hR: u,
    },
);
