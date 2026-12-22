var i = n(136857),
    r = n(65125),
    a = n(26279),
    s = n(146587),
    l = n(82740);
let o = new Set([r.j.SPENDING_LIMIT_REACHED, r.j.SPENDING_LIMIT_WILL_EXCEED]),
    d = new Set([r.j.INSUFFICIENT_ORB_BALANCE]),
    u = new Set([
        i.tG.BILLING_PURCHASE_BLOCKED_LINK_FAMILY_CENTER,
        i.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED,
        i.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED_REGULATED,
        i.tG.BILLING_PURCHASE_BLOCKED_VERIFY_AGE,
        i.tG.BILLING_PURCHASE_BLOCKED_FAMILY_CENTER_UNAVAILABLE,
    ]),
    c = new Set([a.Re.DRAFT, a.Re.SIGNING_FAILED]);
function _(e) {
    return o.has(e);
}
function E(e) {
    return e === r.j.ORDER_HYDRATION_DRIFT;
}
n.d(
    t,
    {},
    {
        $2: function (e) {
            return null != e &&
                e.reason_code === r.j.PURCHASE_RESTRICTED &&
                null != e.billing_error_code &&
                u.has(e.billing_error_code)
                ? e.billing_error_code
                : null;
        },
        PW: function (e) {
            return e.some((e) => e.purchase_type === a.BM.SUBSCRIPTION);
        },
        VX: function (e, t) {
            if (!c.has(e)) return null;
            let n = null;
            for (let e of t) {
                let { reason_code: t, actionable: i } = e;
                if (!(i || E(t))) {
                    if (_(t)) return e;
                    null != n || d.has(t) || (n = e);
                }
            }
            return n;
        },
        bH: _,
        f$: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s.intl.string(s.t["5mlOCW"]),
                n = "number" == typeof e ? null : e;
            switch ("number" == typeof e ? e : e.reason_code) {
                case r.j.SPENDING_LIMIT_REACHED:
                case r.j.SPENDING_LIMIT_WILL_EXCEED:
                    return s.intl.string(s.t["73Islf"]);
                case r.j.INSUFFICIENT_ORB_BALANCE:
                    return s.intl.string(s.t.keFvXM);
                case r.j.SKU_ALREADY_OWNED:
                    return s.intl.string(s.t.m371Mx);
                case r.j.BUNDLE_PARTIALLY_OWNED:
                    return s.intl.string(s.t.v9oC0p);
                case r.j.FRACTIONAL_PREMIUM_ACTIVE_MOBILE_SUBSCRIPTION:
                    return s.intl.string(s.t.NbveHD);
                case r.j.FRACTIONAL_PREMIUM_SUBSCRIPTION_GROUP_MEMBER:
                    return s.intl.formatToPlainString(l.default.Mssjzg, {
                        premiumGroupProductName: s.intl.string(l.default.aFBQ3d),
                    });
                case r.j.EMAIL_VERIFICATION_REQUIRED:
                    return s.intl.string(s.t["0LgOKH"]);
                default:
                    return null != n && null != n.message ? n.message : t;
            }
        },
        hR: E,
    },
);
