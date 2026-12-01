var l = n(740286),
    i = n(142313),
    r = n(43420),
    a = n(679677);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = (0, r.s)(),
                s = (0, i.F)();
            return null == e || e === a.j.PAYMENT_SOURCE_REQUIRED
                ? null
                : e === a.j.PAYMENT_SOURCE_INVALID_BILLING_ADDRESS
                  ? s
                  : (0, l.bH)(e)
                    ? n
                    : (0, l.f$)(e, t);
        },
    },
);
