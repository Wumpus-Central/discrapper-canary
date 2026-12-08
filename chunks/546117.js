var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(939249),
    a = n(834730),
    c = n(847374),
    u = n(650583),
    d = n(628095);
let m = "data-expression-section-heading",
    f = l.memo(function (e) {
        let {
            children: t,
            collapsedPreview: n,
            isPreviewShown: l,
            accessory: s,
            trailing: f,
            className: h,
            style: g,
            icon: E,
            isCollapsed: p,
            onClick: I,
            "aria-label": A,
        } = e;
        return (0, i.jsxs)("div", {
            className: r()(d.iE, h),
            style: g,
            [m]: !0,
            children: [
                (0, i.jsxs)(o.D, {
                    onClick: I,
                    onKeyDown: (e) => {
                        e.key !== u.dh.ESCAPE && e.stopPropagation();
                    },
                    className: r()(d.wx, { [d.bG]: null != p || null != I }),
                    "aria-expanded": null != p ? !p : void 0,
                    "aria-label": A,
                    children: [
                        null != E && (0, i.jsx)("div", { "aria-hidden": !0, className: d.nr, children: E }),
                        (0, i.jsx)(a.E, {
                            tag: "span",
                            variant: "body-sm/semibold",
                            color: "none",
                            lineClamp: 1,
                            className: d.Gp,
                            children: t,
                        }),
                        null != p
                            ? (0, i.jsx)(c.ChevronSmallDownIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  className: r()(d.Cj, { [d.Tu]: p }),
                                  height: 16,
                                  width: 16,
                              })
                            : null,
                        (l ?? !0 === p) ? n : null,
                        s,
                    ],
                }),
                f,
            ],
        });
    });
n.d(t, {}, { A: f, y: m });
