var i = l(477900),
    s = l(582128),
    n = l(503698),
    r = l.n(n),
    a = l(707554),
    d = l(534514),
    o = l(834730),
    u = l(215380),
    c = l(146587),
    m = l(540777);
l.d(
    e,
    {},
    {
        A: function (t) {
            let { title: e, subtitle: l, icon: n, projectHeader: g = !1, count: f, action: p, children: h } = t,
                b = s.useId();
            return (0, i.jsx)("section", {
                className: r()(m.uW, { [m.Fw]: g }),
                "aria-labelledby": b,
                children: (0, i.jsx)(a.F, {
                    component: (0, i.jsxs)("div", {
                        className: g ? m.p9 : m.wx,
                        children: [
                            null != n ? (0, i.jsx)("span", { className: m.nr, "aria-hidden": !0, children: n }) : null,
                            (0, i.jsx)(d.D, {
                                id: b,
                                className: g ? m.kf : void 0,
                                variant: g ? "body-md/medium" : "body-sm/medium",
                                color: g ? "text-default" : "text-subtle",
                                "aria-label":
                                    null != f
                                        ? c.intl.formatToPlainString(u.default.HVQMYw, { title: e, count: f })
                                        : void 0,
                                children: e,
                            }),
                            null != l
                                ? (0, i.jsx)(o.E, {
                                      tag: "span",
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      className: m.VA,
                                      children: l,
                                  })
                                : null,
                            p,
                        ],
                    }),
                    children: h,
                }),
            });
        },
    },
);
