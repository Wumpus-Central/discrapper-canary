var r = a(477900),
    n = a(582128),
    l = a(707554),
    s = a(534514),
    i = a(258576),
    o = a(792996),
    c = a(540777);
a.d(
    e,
    {},
    {
        A: function (t) {
            let { title: e, count: a, action: d, children: u } = t,
                m = n.useId();
            return (0, r.jsx)("section", {
                className: c.u,
                "aria-labelledby": m,
                children: (0, r.jsx)(l.F, {
                    component: (0, r.jsxs)("div", {
                        className: c.w,
                        children: [
                            (0, r.jsx)(s.D, {
                                id: m,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                "aria-label":
                                    null != a
                                        ? o.intl.formatToPlainString(i.default.HVQMYw, { title: e, count: a })
                                        : void 0,
                                children:
                                    null != a
                                        ? o.intl.formatToPlainString(i.default.zwEdDv, { title: e, count: a })
                                        : e,
                            }),
                            d,
                        ],
                    }),
                    children: u,
                }),
            });
        },
    },
);
