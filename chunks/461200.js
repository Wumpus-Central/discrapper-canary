var l = n(740286),
    i = n(142313),
    o = n(43420),
    r = n(679677);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = (0, o.s)(),
                a = (0, i.F)();
            return null == e || e === r.j.PAYMENT_SOURCE_REQUIRED
                ? null
                : e === r.j.PAYMENT_SOURCE_INVALID_BILLING_ADDRESS
                  ? a
                  : (0, l.bH)(e)
                    ? n
                    : t;
        },
    },
);
