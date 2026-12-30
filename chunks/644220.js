var t = i(477900);
i(582128);
var n = i(834730),
    l = i(289873),
    r = i(43990),
    a = i(215380),
    d = i(146587),
    c = i(584723);
i.d(
    s,
    {},
    {
        A: function (e) {
            let { failed: s, onRetry: i } = e;
            return (0, t.jsxs)("div", {
                className: c.co,
                children: [
                    (0, t.jsx)("div", {
                        role: "status",
                        children: s
                            ? (0, t.jsx)(n.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: d.intl.string(a.default.DJAPMO),
                              })
                            : (0, t.jsx)(l.y, {}),
                    }),
                    s
                        ? (0, t.jsx)(r.$, {
                              variant: "secondary",
                              size: "sm",
                              text: d.intl.string(a.default["WFJ/vb"]),
                              onClick: i,
                          })
                        : null,
                ],
            });
        },
    },
);
