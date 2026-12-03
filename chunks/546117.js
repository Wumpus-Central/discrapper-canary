var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(939249),
    o = n(834730),
    c = n(847374),
    u = n(650583),
    d = n(628095);
let m = s.memo(function (e) {
    let {
        children: t,
        collapsedPreview: n,
        trailing: s,
        className: l,
        style: m,
        icon: E,
        isCollapsed: f,
        onClick: I,
        "aria-label": g,
    } = e;
    return (0, i.jsxs)("div", {
        className: r()(d.iE, l),
        style: m,
        children: [
            (0, i.jsxs)(a.D, {
                onClick: I,
                onKeyDown: (e) => {
                    e.key !== u.dh.ESCAPE && e.stopPropagation();
                },
                className: r()(d.wx, { [d.bG]: null != f }),
                "aria-expanded": null != f ? !f : void 0,
                "aria-label": g,
                children: [
                    null != E && (0, i.jsx)("div", { "aria-hidden": !0, className: d.nr, children: E }),
                    (0, i.jsx)(o.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "none",
                        lineClamp: 1,
                        className: d.Gp,
                        children: t,
                    }),
                    null != f
                        ? (0, i.jsx)(c.ChevronSmallDownIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: r()(d.Cj, { [d.Tu]: f }),
                              height: 16,
                              width: 16,
                          })
                        : null,
                    !0 === f ? n : null,
                ],
            }),
            s,
        ],
    });
});
n.d(t, {}, { A: m });
