var r = n(477900);
n(582128);
var l = n(866665),
    a = n(559106),
    i = n(289873),
    o = n(763175),
    s = n(146587),
    u = n(767701);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { type: t = "button", disabled: n, loading: c = !1, onClick: d } = e,
                f = s.intl.string(s.t.geKm7t);
            return (0, r.jsx)(l.m, {
                asContainer: !0,
                text: f,
                ariaHidden: !0,
                children: (0, r.jsx)(a.vN, {
                    offset: 2,
                    children: (0, r.jsx)("button", {
                        type: t,
                        className: u.x,
                        disabled: n || c,
                        "aria-busy": !!c || void 0,
                        "aria-label": f,
                        onClick: d,
                        children: c
                            ? (0, r.jsx)(i.y, { type: i.t.SPINNING_CIRCLE_SIMPLE, className: u.u })
                            : (0, r.jsx)(o.ArrowLargeUpIcon, { size: "refresh_sm", color: "currentColor" }),
                    }),
                }),
            });
        },
    },
);
