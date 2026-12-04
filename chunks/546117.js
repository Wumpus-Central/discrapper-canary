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
        icon: f,
        isCollapsed: g,
        onClick: h,
        "aria-label": E,
    } = e;
    return (0, i.jsxs)("div", {
        className: r()(d.iE, l),
        style: m,
        children: [
            (0, i.jsxs)(a.D, {
                onClick: h,
                onKeyDown: (e) => {
                    e.key !== u.dh.ESCAPE && e.stopPropagation();
                },
                className: r()(d.wx, { [d.bG]: null != g }),
                "aria-expanded": null != g ? !g : void 0,
                "aria-label": E,
                children: [
                    null != f && (0, i.jsx)("div", { "aria-hidden": !0, className: d.nr, children: f }),
                    (0, i.jsx)(o.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "none",
                        lineClamp: 1,
                        className: d.Gp,
                        children: t,
                    }),
                    null != g
                        ? (0, i.jsx)(c.ChevronSmallDownIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: r()(d.Cj, { [d.Tu]: g }),
                              height: 16,
                              width: 16,
                          })
                        : null,
                    !0 === g ? n : null,
                ],
            }),
            s,
        ],
    });
});
n.d(t, {}, { A: m });
