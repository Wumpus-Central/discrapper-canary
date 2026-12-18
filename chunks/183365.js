var r = n(477900);
n(582128);
var o = n(834730),
    a = n(939249),
    i = n(640302),
    l = n(611496),
    s = n(353671);
n(83766);
var _ = n(703403),
    c = n(447199);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { ref: t, threadId: n, count: d, collapsed: p = !1, compact: u, onToggle: m, children: g } = e,
                h = (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)(l.A, { expanded: !p, className: _.OW }),
                        (0, r.jsxs)(o.E, {
                            variant: "body-xs/medium",
                            color: "text-muted",
                            children: [d, " ", s.cp.toLowerCase()],
                        }),
                    ],
                });
            return (0, r.jsxs)("div", {
                ref: t,
                className: _.Os,
                "data-cap-followup-parent": n,
                children: [
                    null == m
                        ? (0, r.jsx)("div", { className: _.AD, children: h })
                        : (0, r.jsx)(a.D, {
                              className: _.AD,
                              "aria-expanded": !p,
                              "aria-label": `${d} ${s.cp.toLowerCase()}`,
                              onClick: m,
                              children: h,
                          }),
                    p
                        ? null
                        : (0, r.jsxs)("ul", {
                              className: `${c.k} ${_.Ge}`,
                              role: "group",
                              "aria-label": s.cp,
                              children: [(0, r.jsx)(i.qG, { lastRowExtraHeight: 16 * !u }), g],
                          }),
                ],
            });
        },
    },
);
