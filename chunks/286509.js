var l = s(477900),
    n = s(582128),
    i = s(503698),
    r = s.n(i),
    o = s(939249),
    a = s(834730),
    c = s(847374),
    h = s(650583),
    d = s(146583);
let u = n.memo(function (e) {
    let { children: t, trailing: s, className: n, icon: i, isCollapsed: u, onClick: m, "aria-label": p } = e;
    return (0, l.jsxs)("div", {
        className: r()(d.iE, n),
        children: [
            (0, l.jsxs)(o.D, {
                onClick: m,
                onKeyDown: (e) => {
                    e.key !== h.dh.ESCAPE && e.stopPropagation();
                },
                className: r()(d.wx, { [d.bG]: null != u }),
                "aria-expanded": null != u ? !u : void 0,
                "aria-label": p,
                children: [
                    null != i && (0, l.jsx)("div", { "aria-hidden": !0, className: d.nr, children: i }),
                    (0, l.jsx)(a.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "none",
                        lineClamp: 1,
                        className: d.Gp,
                        children: t,
                    }),
                    null != u
                        ? (0, l.jsx)(c.ChevronSmallDownIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: r()(d.Cj, { [d.Tu]: u }),
                              height: 16,
                              width: 16,
                          })
                        : null,
                ],
            }),
            s,
        ],
    });
});
s.d(t, {}, { A: u });
