var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(939249),
    o = n(834730),
    c = n(847374),
    u = n(650583),
    d = n(628095);
let m = l.memo(function (e) {
    let {
        children: t,
        collapsedPreview: n,
        accessory: l,
        trailing: s,
        className: m,
        style: f,
        icon: h,
        isCollapsed: g,
        onClick: E,
        "aria-label": I,
    } = e;
    return (0, i.jsxs)("div", {
        className: r()(d.iE, m),
        style: f,
        children: [
            (0, i.jsxs)(a.D, {
                onClick: E,
                onKeyDown: (e) => {
                    e.key !== u.dh.ESCAPE && e.stopPropagation();
                },
                className: r()(d.wx, { [d.bG]: null != g || null != E }),
                "aria-expanded": null != g ? !g : void 0,
                "aria-label": I,
                children: [
                    null != h && (0, i.jsx)("div", { "aria-hidden": !0, className: d.nr, children: h }),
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
                    l,
                ],
            }),
            s,
        ],
    });
});
n.d(t, {}, { A: m });
