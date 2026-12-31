var r = e(855986),
    d = e(179509),
    n = e(874421),
    s = e(886540);
e(260498);
var u = e(738601),
    a = e(277867);
e.d(
    i,
    {},
    {
        U: function (t) {
            let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
            return (0, r.yK)(
                u.Nl,
                () =>
                    (0, a.Nu)(
                        t().map((t) => {
                            let i = (0, s.Ji)(d.A.getMessages(t.id));
                            return {
                                project: t,
                                turnStartedAt: null != i ? (0, n.S)(i) : null,
                                finishedAt: d.A.getFinishedAt(t.id),
                                priority: (0, u.Uf)(t.id),
                            };
                        }),
                    ),
                i,
            );
        },
    },
);
