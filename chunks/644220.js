var r = s(477900);
s(582128);
var l = s(834730),
    i = s(289873),
    n = s(43990),
    a = s(817784),
    d = s(146587),
    o = s(584723);
s.d(
    t,
    {},
    {
        A: function (e) {
            let { failed: t, onRetry: s } = e;
            return (0, r.jsxs)("div", {
                className: o.co,
                children: [
                    (0, r.jsx)("div", {
                        role: "status",
                        children: t
                            ? (0, r.jsx)(l.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: d.intl.string(a.default.DJAPMO),
                              })
                            : (0, r.jsx)(i.y, {}),
                    }),
                    t
                        ? (0, r.jsx)(n.$, {
                              variant: "secondary",
                              size: "sm",
                              text: d.intl.string(a.default["WFJ/vb"]),
                              onClick: s,
                          })
                        : null,
                ],
            });
        },
    },
);
