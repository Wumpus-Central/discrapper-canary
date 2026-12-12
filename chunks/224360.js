var n = l(477900);
l(582128);
var i = l(503698),
    a = l.n(i),
    s = l(939249),
    r = l(789645),
    d = l(534514),
    c = l(915089),
    o = l(146587),
    u = l(772168);
l.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    onDismiss: t,
                    children: l,
                    className: i,
                    heading: m,
                    headingVariant: g = "body-xs/medium",
                    compactHeader: x = !1,
                } = e,
                f = (0, c.GV)();
            return (0, n.jsxs)("aside", {
                className: a()(u.kL, i),
                "aria-labelledby": f,
                children: [
                    (0, n.jsxs)("div", {
                        className: a()(u.wx, x && u.xn),
                        children: [
                            (0, n.jsx)(s.D, {
                                className: u.r,
                                "aria-label": o.intl.string(o.t["pUR+3g"]),
                                onClick: t,
                                children: (0, n.jsx)(r.XSmallIcon, { size: "sm", color: "currentColor" }),
                            }),
                            (0, n.jsx)(d.D, {
                                id: f,
                                variant: g,
                                color: "text-subtle",
                                children: m ?? o.intl.string(o.t.zMUr6Z),
                            }),
                        ],
                    }),
                    l,
                ],
            });
        },
    },
);
