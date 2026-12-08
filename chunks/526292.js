var i = n(582128),
    l = n(536637),
    s = n.n(l),
    r = n(855986),
    o = n(155718),
    a = n(166403),
    c = n(448645),
    u = n(89366),
    d = n(881489),
    m = n(694080),
    f = n(432779),
    h = n(423814),
    g = n(77528),
    E = n(682901);
let p = () => {
    let e = (0, r.bG)([a.A], () => a.A.getPremiumTypeSubscription()),
        t = e?.metadata?.active_discount_expires_at;
    return null != t && s()(Date.now()) <= s()(t);
};
function I(e) {
    switch (e) {
        case E.q:
        case E.lj:
            return { duration: 1, percentage: 30, discountId: e };
        case E.W7:
            return { duration: 1, percentage: 10, discountId: e };
        case E.Qo:
            return { duration: 1, percentage: 50, discountId: e };
        case E.EG:
        case E.TU:
        case E.KG:
            return { duration: 3, percentage: 30, discountId: e };
        case E.HF:
        case E.Ki:
            return { duration: 1, percentage: 40, discountId: e };
        case E.BR:
            return { duration: 1, percentage: 20, discountId: e };
        case E.CW:
            return { duration: 1, percentage: 25, discountId: e };
        case E.UX:
            return { duration: 12, percentage: 20, discountId: e };
        case E.RG:
            return { duration: 12, percentage: 30, discountId: e };
        case E.V2:
            return { duration: 1, percentage: 40, discountId: e };
        case E.sC:
            return { duration: 1, percentage: 30, discountId: e };
        default:
            return;
    }
}
n.d(
    t,
    {},
    {
        Bv: function (e) {
            for (let t of e.invoiceItems) {
                let e = t.discounts.find((e) => e.type === o.iS.SUBSCRIPTION_PLAN);
                if (e?.discount_id != null && E.i_.includes(e.discount_id))
                    return {
                        duration: I(e.discount_id)?.duration,
                        percentage: e.percentage_amount,
                        discountId: e.discount_id,
                    };
            }
            return null;
        },
        RH: function (e) {
            return e.hasActiveDiscount && !(0, c.$Y)(e);
        },
        ar: function () {
            let e = (0, g.V)(),
                t = (0, u.QQ)(),
                n = (0, h.O)(),
                i = p();
            return null != e || t || null != n || i;
        },
        cR: I,
        f9: function () {
            let e = (0, r.bG)([a.A], () => a.A.getPremiumTypeSubscription()),
                t = p(),
                n = null !== e && e.hasPremiumNitroMonthly,
                i = !!e?.hasActiveTrial;
            return n && !t && !i;
        },
        g5: function (e) {
            let t = (0, f.A)(E.q),
                n = (0, f.A)(E.W7),
                l = (0, f.A)(E.Qo),
                s = (0, f.A)(E.EG),
                r = (0, f.A)(E.Ki),
                [o, a] = i.useState(!1),
                [c, u] = i.useState(!1),
                [d, h] = i.useState(null),
                g = t ?? n ?? l ?? s ?? r ?? null;
            if (null != g) return { churnUserDiscountOffer: g, isFetchingChurnDiscountOffer: !1 };
            if (e) return { churnUserDiscountOffer: d, isFetchingChurnDiscountOffer: c };
            function p() {
                (a(!0), u(!1));
            }
            return (
                c ||
                    o ||
                    (u(!0),
                    (0, m.qz)()
                        .then((e) => {
                            (h(e), p());
                        })
                        .catch((e) => {
                            p();
                        })),
                { churnUserDiscountOffer: d, isFetchingChurnDiscountOffer: c }
            );
        },
        k0: function () {
            return (0, d.ds)();
        },
        k5: p,
        yk: function (e) {
            let { activeDiscount: t } = e;
            return e.hasActiveDiscount && null != t && t.id === e.metadata?.active_discount_id
                ? t.getMarketingInfo()
                : null;
        },
    },
);
