var i = n(536637),
    s = n.n(i),
    l = n(855986),
    r = n(295405),
    a = n(97352),
    o = n(166403),
    u = n(927578),
    c = n(652215),
    d = n(818348);
n.d(
    t,
    {},
    {
        l: function () {
            let e = (0, l.bG)([o.A], () => o.A.getPremiumTypeSubscription()),
                t = (0, l.bG)([a.A], () =>
                    null != e && null != e.planIdFromItems ? a.A.get(e?.planIdFromItems) : null,
                ),
                n = (0, l.bG)(
                    [r.A],
                    () => (null != e && null != e.paymentSourceId ? r.A.getPaymentSource(e.paymentSourceId) : null),
                    [e],
                ),
                i = null != n && d.AD.has(n.type),
                g = e?.status === c.Dmq.PAST_DUE ? s()().diff(s()(e.currentPeriodStart), "days") : 0;
            return (
                !!(null != e && null != t && (0, u.xq)(t.id)) &&
                i &&
                g >= 0 &&
                g <= (0, u.ji)(e).days &&
                e.status === c.Dmq.PAST_DUE &&
                !e.isPurchasedExternally
            );
        },
    },
);
