var r = l(477900),
    n = l(582128),
    s = l(707554),
    t = l(534514),
    i = l(215380),
    o = l(146587),
    d = l(540777);
l.d(
    a,
    {},
    {
        A: function (e) {
            let { title: a, icon: l, projectHeader: c = !1, count: u, action: m, children: h } = e,
                p = n.useId();
            return (0, r.jsx)("section", {
                className: d.uW,
                "aria-labelledby": p,
                children: (0, r.jsx)(s.F, {
                    component: (0, r.jsxs)("div", {
                        className: c ? d.p9 : d.wx,
                        children: [
                            null != l ? (0, r.jsx)("span", { className: d.nr, "aria-hidden": !0, children: l }) : null,
                            (0, r.jsx)(t.D, {
                                id: p,
                                className: c ? d.kf : void 0,
                                variant: c ? "body-md/medium" : "body-sm/medium",
                                color: c ? "text-default" : "text-subtle",
                                "aria-label":
                                    null != u
                                        ? o.intl.formatToPlainString(i.default.HVQMYw, { title: a, count: u })
                                        : void 0,
                                children: a,
                            }),
                            m,
                        ],
                    }),
                    children: h,
                }),
            });
        },
    },
);
