var n = r(477900),
    l = r(582128),
    a = r(707554),
    s = r(534514),
    i = r(258576),
    o = r(146587),
    d = r(540777);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { title: t, count: r, action: c, children: u } = e,
                m = l.useId();
            return (0, n.jsx)("section", {
                className: d.u,
                "aria-labelledby": m,
                children: (0, n.jsx)(a.F, {
                    component: (0, n.jsxs)("div", {
                        className: d.w,
                        children: [
                            (0, n.jsx)(s.D, {
                                id: m,
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                "aria-label":
                                    null != r
                                        ? o.intl.formatToPlainString(i.default.HVQMYw, { title: t, count: r })
                                        : void 0,
                                children:
                                    null != r
                                        ? o.intl.formatToPlainString(i.default.zwEdDv, { title: t, count: r })
                                        : t,
                            }),
                            c,
                        ],
                    }),
                    children: u,
                }),
            });
        },
    },
);
