var s = l(477900),
    n = l(582128),
    i = l(503698),
    r = l.n(i),
    o = l(939249),
    a = l(834730),
    c = l(847374),
    u = l(650583),
    h = l(146583);
let d = n.memo(function (e) {
    let { children: t, trailing: l, className: n, icon: i, isCollapsed: d, onClick: m, "aria-label": p } = e;
    return (0, s.jsxs)("div", {
        className: r()(h.iE, n),
        children: [
            (0, s.jsxs)(o.D, {
                onClick: m,
                onKeyDown: (e) => {
                    e.key !== u.dh.ESCAPE && e.stopPropagation();
                },
                className: r()(h.wx, { [h.bG]: null != d }),
                "aria-expanded": null != d ? !d : void 0,
                "aria-label": p,
                children: [
                    null != i && (0, s.jsx)("div", { "aria-hidden": !0, className: h.nr, children: i }),
                    (0, s.jsx)(a.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "none",
                        lineClamp: 1,
                        className: h.Gp,
                        children: t,
                    }),
                    null != d
                        ? (0, s.jsx)(c.ChevronSmallDownIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: r()(h.Cj, { [h.Tu]: d }),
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
l.d(t, {}, { A: d });
