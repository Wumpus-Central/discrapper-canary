var s = l(477900),
    n = l(582128),
    i = l(503698),
    r = l.n(i),
    o = l(939249),
    a = l(834730),
    c = l(847374),
    h = l(650583),
    d = l(146583);
let u = n.memo(function (e) {
    let { children: t, trailing: l, className: n, icon: i, isCollapsed: u, onClick: m, "aria-label": p } = e;
    return (0, s.jsxs)("div", {
        className: r()(d.iE, n),
        children: [
            (0, s.jsxs)(o.D, {
                onClick: m,
                onKeyDown: (e) => {
                    e.key !== h.dh.ESCAPE && e.stopPropagation();
                },
                className: r()(d.wx, { [d.bG]: null != u }),
                "aria-expanded": null != u ? !u : void 0,
                "aria-label": p,
                children: [
                    null != i && (0, s.jsx)("div", { "aria-hidden": !0, className: d.nr, children: i }),
                    (0, s.jsx)(a.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "none",
                        lineClamp: 1,
                        className: d.Gp,
                        children: t,
                    }),
                    null != u
                        ? (0, s.jsx)(c.ChevronSmallDownIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: r()(d.Cj, { [d.Tu]: u }),
                              height: 16,
                              width: 16,
                          })
                        : null,
                ],
            }),
            l,
        ],
    });
});
l.d(t, {}, { A: u });
