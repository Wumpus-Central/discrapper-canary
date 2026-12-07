var l = s(477900),
    n = s(582128),
    i = s(503698),
    r = s.n(i),
    o = s(939249),
    a = s(834730),
    c = s(847374),
    h = s(650583),
    u = s(146583);
let d = n.memo(function (e) {
    let { children: t, trailing: s, className: n, icon: i, isCollapsed: d, onClick: m, "aria-label": p } = e;
    return (0, l.jsxs)("div", {
        className: r()(u.iE, n),
        children: [
            (0, l.jsxs)(o.D, {
                onClick: m,
                onKeyDown: (e) => {
                    e.key !== h.dh.ESCAPE && e.stopPropagation();
                },
                className: r()(u.wx, { [u.bG]: null != d }),
                "aria-expanded": null != d ? !d : void 0,
                "aria-label": p,
                children: [
                    null != i && (0, l.jsx)("div", { "aria-hidden": !0, className: u.nr, children: i }),
                    (0, l.jsx)(a.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "none",
                        lineClamp: 1,
                        className: u.Gp,
                        children: t,
                    }),
                    null != d
                        ? (0, l.jsx)(c.ChevronSmallDownIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: r()(u.Cj, { [u.Tu]: d }),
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
s.d(t, {}, { A: d });
