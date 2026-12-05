var i = n(582128),
    l = n(536637),
    s = n.n(l),
    r = n(855986),
    a = n(155718),
    o = n(166403);
n(463057);
var c = n(89366),
    u = n(881489),
    d = n(694080),
    m = n(432779),
    f = n(423814),
    h = n(77528),
    g = n(682901);
let E = () => {
    let e = (0, r.bG)([o.A], () => o.A.getPremiumTypeSubscription()),
        t = e?.metadata?.active_discount_expires_at;
    return null != t && s()(Date.now()) <= s()(t);
};
function I(e) {
    switch (e) {
        case g.q:
        case g.lj:
            return { duration: 1, percentage: 30, discountId: e };
        case g.W7:
            return { duration: 1, percentage: 10, discountId: e };
        case g.Qo:
            return { duration: 1, percentage: 50, discountId: e };
        case g.EG:
        case g.TU:
        case g.KG:
            return { duration: 3, percentage: 30, discountId: e };
        case g.HF:
        case g.Ki:
            return { duration: 1, percentage: 40, discountId: e };
        case g.BR:
            return { duration: 1, percentage: 20, discountId: e };
        case g.CW:
            return { duration: 1, percentage: 25, discountId: e };
        case g.UX:
            return { duration: 12, percentage: 20, discountId: e };
        case g.RG:
            return { duration: 12, percentage: 30, discountId: e };
        case g.V2:
            return { duration: 1, percentage: 40, discountId: e };
        case g.sC:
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
                if (e?.discount_id != null && g.i_.includes(e.discount_id))
                    return {
                        duration: I(e.discount_id)?.duration,
                        percentage: e.percentage_amount,
                        discountId: e.discount_id,
                    };
            }
            return null;
        },
        ar: function () {
            let e = (0, h.V)(),
                t = (0, c.QQ)(),
                n = (0, f.O)(),
                i = E();
            return null != e || t || null != n || i;
        },
        f9: function () {
            let e = (0, r.bG)([o.A], () => o.A.getPremiumTypeSubscription()),
                t = E(),
                n = null !== e && e.hasPremiumNitroMonthly,
                i = !!e?.hasActiveTrial;
            return n && !t && !i;
        },
        g5: function (e) {
            let t = (0, m.A)(g.q),
                n = (0, m.A)(g.W7),
                l = (0, m.A)(g.Qo),
                s = (0, m.A)(g.EG),
                r = (0, m.A)(g.Ki),
                [a, o] = i.useState(!1),
                [c, u] = i.useState(!1),
                [f, h] = i.useState(null),
                E = t ?? n ?? l ?? s ?? r ?? null;
            if (null != E) return { churnUserDiscountOffer: E, isFetchingChurnDiscountOffer: !1 };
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
                            (h(e), I());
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
        k5: E,
        nf: function () {
            let e = (0, r.bG)([o.A], () => o.A.getPremiumTypeSubscription());
            return I(e?.metadata?.active_discount_id);
        },
    },
);
