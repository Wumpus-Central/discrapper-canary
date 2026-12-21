var n = r(477900),
    a = r(582128),
    l = r(707554),
    i = r(534514),
    s = r(834730),
    o = r(215380),
    c = r(146587),
    u = r(540777);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { title: t, projectHeader: r = !1, guildName: d, count: m, action: h, children: f } = e,
                g = a.useId(),
                v = null != d && "" !== d,
                p = v ? c.intl.formatToPlainString(o.default.VDn7uf, { title: t, server: d }) : void 0;
            return (0, n.jsx)("section", {
                className: u.uW,
                "aria-labelledby": g,
                children: (0, n.jsx)(l.F, {
                    component: (0, n.jsxs)("div", {
                        className: r ? u.p9 : u.wx,
                        children: [
                            (0, n.jsx)(i.D, {
                                id: g,
                                className: r ? u.kf : void 0,
                                variant: r ? "body-md/medium" : "body-sm/medium",
                                color: r ? "text-default" : "text-subtle",
                                "aria-label":
                                    null != m
                                        ? c.intl.formatToPlainString(o.default.HVQMYw, { title: p ?? t, count: m })
                                        : p,
                                children: t,
                            }),
                            v
                                ? (0, n.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      "aria-hidden": !0,
                                      children: d,
                                  })
                                : null,
                            h,
                        ],
                    }),
                    children: f,
                }),
            });
        },
    },
);
