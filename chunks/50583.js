var r = n(477900);
n(582128);
var l = n(503698),
    a = n.n(l),
    i = n(866665),
    o = n(559106),
    s = n(289873),
    u = n(763175),
    c = n(146587),
    d = n(767701);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { type: t = "button", shape: n = "round", disabled: l, loading: f = !1, onClick: m } = e,
                p = c.intl.string(c.t.geKm7t);
            return (0, r.jsx)(i.m, {
                asContainer: !0,
                text: p,
                ariaHidden: !0,
                children: (0, r.jsx)(o.vN, {
                    offset: 2,
                    children: (0, r.jsx)("button", {
                        type: t,
                        className: a()(d.x6, { [d.Ew]: "square" === n }),
                        disabled: l || f,
                        "aria-busy": !!f || void 0,
                        "aria-label": p,
                        onClick: m,
                        children: f
                            ? (0, r.jsx)(s.y, { type: s.t.SPINNING_CIRCLE_SIMPLE, className: d.u1 })
                            : (0, r.jsx)(u.ArrowLargeUpIcon, { size: "refresh_sm", color: "currentColor" }),
                    }),
                }),
            });
        },
    },
);
