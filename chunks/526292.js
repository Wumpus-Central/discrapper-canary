var i = n(582128),
    s = n(536637),
    l = n.n(s),
    r = n(855986),
    a = n(155718),
    o = n(166403),
    c = n(89366),
    u = n(881489),
    d = n(694080),
    m = n(432779),
    f = n(423814),
    g = n(77528),
    E = n(682901);
let h = () => {
    let e = (0, r.bG)([o.A], () => o.A.getPremiumTypeSubscription()),
        t = e?.metadata?.active_discount_expires_at;
    return null != t && l()(Date.now()) <= l()(t);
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
                let e = t.discounts.find((e) => e.type === a.iS.SUBSCRIPTION_PLAN);
                if (e?.discount_id != null && E.i_.includes(e.discount_id))
                    return {
                        duration: I(e.discount_id)?.duration,
                        percentage: e.percentage_amount,
                        discountId: e.discount_id,
                    };
            }
            return null;
        },
        ar: function () {
            let e = (0, g.V)(),
                t = (0, c.QQ)(),
                n = (0, f.O)(),
                i = h();
            return null != e || t || null != n || i;
        },
        f9: function () {
            let e = (0, r.bG)([o.A], () => o.A.getPremiumTypeSubscription()),
                t = h(),
                n = null !== e && e.hasPremiumNitroMonthly,
                i = !!e?.hasActiveTrial;
            return n && !t && !i;
        },
        g5: function (e) {
            let t = (0, m.A)(E.q),
                n = (0, m.A)(E.W7),
                s = (0, m.A)(E.Qo),
                l = (0, m.A)(E.EG),
                r = (0, m.A)(E.Ki),
                [a, o] = i.useState(!1),
                [c, u] = i.useState(!1),
                [f, g] = i.useState(null),
                h = t ?? n ?? s ?? l ?? r ?? null;
            if (null != h) return { churnUserDiscountOffer: h, isFetchingChurnDiscountOffer: !1 };
            if (e) return { churnUserDiscountOffer: f, isFetchingChurnDiscountOffer: c };
            function I() {
                (o(!0), u(!1));
            }
            return (
                c ||
                    a ||
                    (u(!0),
                    (0, d.qz)()
                        .then((e) => {
                            (g(e), I());
                        })
                        .catch((e) => {
                            I();
                        })),
                { churnUserDiscountOffer: f, isFetchingChurnDiscountOffer: c }
            );
        },
        k0: function () {
            return (0, u.ds)();
        },
        k5: h,
        nf: function () {
            let e = (0, r.bG)([o.A], () => o.A.getPremiumTypeSubscription());
            return I(e?.metadata?.active_discount_id);
        },
    },
);
