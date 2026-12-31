var i = l(477900);
l(582128);
var s = l(834730),
    n = l(289873),
    r = l(43990),
    a = l(215380),
    d = l(146587),
    o = l(584723);
l.d(
    e,
    {},
    {
        A: function (t) {
            let { failed: e, onRetry: l } = t;
            return (0, i.jsxs)("div", {
                className: o.co,
                children: [
                    (0, i.jsx)("div", {
                        role: "status",
                        children: e
                            ? (0, i.jsx)(s.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: d.intl.string(a.default.DJAPMO),
                              })
                            : (0, i.jsx)(n.y, {}),
                    }),
                    e
                        ? (0, i.jsx)(r.$, {
                              variant: "secondary",
                              size: "sm",
                              text: d.intl.string(a.default["WFJ/vb"]),
                              onClick: l,
                          })
                        : null,
                ],
            });
        },
    },
);
