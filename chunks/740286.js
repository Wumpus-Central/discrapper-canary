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
n.d(
    t,
    {},
    {
        VX: function (e, t) {
            if (!d.has(e)) return null;
            let n = null;
            for (let e of t) {
                let { reason_code: t, actionable: i } = e;
                if (!(i || u(t))) {
                    if (c(t)) return e;
                    null != n || o.has(t) || (n = e);
                }
            }
            return n;
        },
        bH: c,
        f$: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.intl.string(a.t["5mlOCW"]),
                n = "number" == typeof e ? null : e;
            switch ("number" == typeof e ? e : e.reason_code) {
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
                    return null != n && null != n.message ? n.message : t;
            }
        },
        hR: u,
    },
);
