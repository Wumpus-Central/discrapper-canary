var n = r(73153),
    a = r(485389),
    i = r(655130),
    o = r(916630);
r.d(
    t,
    {},
    {
        l: function (e, t) {
            (0, a.L)() &&
                t !== o.x.TYPING &&
                t !== o.x.WAITING_ON_CAP &&
                t !== o.x.STARTING_UP &&
                n.h.dispatch({
                    type: "CAP_MANUAL_STATUS_SET",
                    threadId: e,
                    manual: null == t ? null : { status: t, setAt: Date.now(), basis: i.A.getStatusBasis(e) },
                });
        },
    },
);
