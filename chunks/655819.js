var a = r(477900),
    n = r(582128),
    s = r(707554),
    l = r(534514),
    i = r(258576),
    o = r(146587),
    c = r(540777);
r.d(
    e,
    {},
    {
        A: function (t) {
            let { title: e, count: r, action: d, children: u } = t,
                m = n.useId();
            return (0, a.jsx)("section", {
                className: c.u,
                "aria-labelledby": m,
                children: (0, a.jsx)(s.F, {
                    component: (0, a.jsxs)("div", {
                        className: c.w,
                        children: [
                            (0, a.jsx)(l.D, {
                                id: m,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                "aria-label":
                                    null != r
                                        ? o.intl.formatToPlainString(i.default.HVQMYw, { title: e, count: r })
                                        : void 0,
                                children:
                                    null != r
                                        ? o.intl.formatToPlainString(i.default.zwEdDv, { title: e, count: r })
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
