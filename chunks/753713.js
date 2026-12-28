var a = l(477900);
l(582128);
var n = l(834730),
    i = l(853390),
    r = l(146587),
    s = l(767395);
l.d(
    e,
    {},
    {
        A: function (t) {
            let { start: e, end: l } = t,
                { elapsed: o, duration: c, percentage: u } = (0, i.Ay)({ start: e, end: l }),
                g = (function (t) {
                    let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
                    return Math.floor(t / e) * e;
                })(o),
                m = c > 0 ? Math.round((g / c) * 100) : 0,
                d = (0, i.Ar)(g),
                f = (0, i.Ar)(c),
                A = r.intl.formatToPlainString(r.t.bnnNER, { elapsed: d, duration: f });
            return (0, a.jsxs)("div", {
                className: s.kL,
                children: [
                    (0, a.jsx)(n.E, {
                        variant: "body-xs/normal",
                        color: "text-default",
                        className: s.Qq,
                        "aria-hidden": !0,
                        children: (0, i.fU)(o),
                    }),
                    (0, a.jsx)("div", {
                        role: "progressbar",
                        className: s.M0,
                        "aria-label": r.intl.string(r.t.z2lxfe),
                        "aria-valuenow": m,
                        "aria-valuemin": 0,
                        "aria-valuemax": 100,
                        "aria-valuetext": A,
                        children: (0, a.jsx)("div", { className: s.qB, style: { width: `${100 * u}%` } }),
                    }),
                    (0, a.jsx)(n.E, {
                        variant: "body-xs/normal",
                        color: "text-default",
                        className: s.Qq,
                        "aria-hidden": !0,
                        children: (0, i.fU)(c),
                    }),
                ],
            });
        },
    },
);
