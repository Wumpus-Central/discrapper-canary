var n = r(477900);
r(582128);
var l = r(834730),
    a = r(289873),
    s = r(43990),
    i = r(258576),
    o = r(146587),
    d = r(584723);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { failed: t, onRetry: r } = e;
            return (0, n.jsxs)("div", {
                className: d.co,
                children: [
                    (0, n.jsx)("div", {
                        role: "status",
                        children: t
                            ? (0, n.jsx)(l.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: o.intl.string(i.default.DJAPMO),
                              })
                            : (0, n.jsx)(a.y, {}),
                    }),
                    t
                        ? (0, n.jsx)(s.$, {
                              variant: "secondary",
                              size: "sm",
                              text: o.intl.string(i.default["WFJ/vb"]),
                              onClick: r,
                          })
                        : null,
                ],
            });
        },
    },
);
