var n = r(477900),
    a = r(582128),
    l = r(707554),
    s = r(534514),
    i = r(817784),
    o = r(146587),
    c = r(540777);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { title: t, count: r, action: u, children: d } = e,
                m = a.useId();
            return (0, n.jsx)("section", {
                className: c.u,
                "aria-labelledby": m,
                children: (0, n.jsx)(l.F, {
                    component: (0, n.jsxs)("div", {
                        className: c.w,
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
                            u,
                        ],
                    }),
                    children: d,
                }),
            });
        },
    },
);
