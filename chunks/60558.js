n.d(t, { A: () => f });
var i = n(855986),
    r = n(73153),
    a = n(469778),
    s = n(931093),
    l = n(661191),
    o = n(682901);
let d = new Set([s.z.USER_GIFT, s.z.DEVELOPER_GIFT]);
var c = n(733196);
let u = null,
    _ = null;
function E(e, t) {
    return `${e}:${t}`;
}
class A extends i.Ay.Store {
    static displayName = "GiftExpirationContextStore";
    initialize() {
        this.syncWith([a.A], () => null != _);
    }
    getContext(e) {
        return null == e ||
            null == _ ||
            !(0, c.vY)(e) ||
            E(e.id, e.currentPeriodEnd.getTime()) !== u ||
            (function (e, t) {
                let n = a.A.getForSku(o.pe.TIER_2);
                if (null == n) return !1;
                for (let i of n)
                    if (
                        (function (e, t, n) {
                            let i = t.currentPeriodEnd.getTime();
                            return (
                                null != e.parentId &&
                                d.has(e.type) &&
                                !0 !== e.consumed &&
                                !e.deleted &&
                                (null == e.startsAt || e.startsAt.getTime() <= i) &&
                                (null == e.endsAt || e.endsAt.getTime() >= i) &&
                                l.default.compare(e.id, n) > 0
                            );
                        })(i, e, t)
                    )
                        return !0;
                return !1;
            })(e, _.giftPeriodInvoiceId)
            ? null
            : _;
    }
    hasRequested(e, t) {
        return E(e, t) === u;
    }
}
let f = new A(r.h, {
    GIFT_EXPIRATION_CONTEXT_FETCH_START: function (e) {
        let { subscriptionId: t, currentPeriodEnd: n } = e;
        ((u = E(t, n)), (_ = null));
    },
    GIFT_EXPIRATION_CONTEXT_FETCH_SUCCESS: function (e) {
        let { subscriptionId: t, currentPeriodEnd: n, context: i } = e;
        if (E(t, n) !== u) return !1;
        _ = i?.expiresAt === n ? i : null;
    },
    LOGOUT: function () {
        ((u = null), (_ = null));
    },
});
