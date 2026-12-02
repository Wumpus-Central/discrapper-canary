var i = a(477900);
a(582128);
var l = a(404938),
    e = a(580342),
    s = a(621709),
    r = a(252753),
    u = a(258576),
    p = a(792996);
a.d(
    n,
    {},
    {
        default: function (t) {
            let { projectId: n, transitionState: a, onClose: o } = t,
                c = (0, s.A)(n);
            (0, e.A)(n);
            let { project: d } = c;
            return (0, i.jsx)(l.a, {
                transitionState: a,
                onClose: o,
                title: p.intl.formatToPlainString(u.default.pgxjO4, { app: d?.name ?? "" }),
                subtitle: p.intl.string(u.default.mbybxl),
                actions: [],
                children: null != d ? (0, i.jsx)(r.A, { project: d, sharing: c }) : null,
            });
        },
    },
);
