var r = n(477900),
    a = n(582128),
    l = n(707554),
    i = n(534514),
    s = n(834730),
    o = n(215380),
    c = n(146587),
    u = n(540777);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { title: t, projectHeader: n = !1, guildName: d, count: m, action: h, children: f } = e,
                g = a.useId(),
                p = null != d && "" !== d,
                v = p ? c.intl.formatToPlainString(o.default.VDn7uf, { title: t, server: d }) : void 0;
            return (0, r.jsx)("section", {
                className: u.uW,
                "aria-labelledby": g,
                children: (0, r.jsx)(l.F, {
                    component: (0, r.jsxs)("div", {
                        className: n ? u.p9 : u.wx,
                        children: [
                            (0, r.jsx)(i.D, {
                                id: g,
                                className: n ? u.kf : void 0,
                                variant: n ? "body-md/medium" : "body-sm/medium",
                                color: n ? "text-default" : "text-subtle",
                                "aria-label":
                                    null != m
                                        ? c.intl.formatToPlainString(o.default.HVQMYw, { title: v ?? t, count: m })
                                        : v,
                                children: t,
                            }),
                            p
                                ? (0, r.jsx)(s.E, {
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
