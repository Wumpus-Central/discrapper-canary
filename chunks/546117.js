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
            badge: f,
            trailing: h,
            className: g,
            style: E,
            icon: p,
            isCollapsed: I,
            onClick: A,
            "aria-label": y,
        } = e;
        return (0, i.jsxs)("div", {
            className: r()(d.iE, g),
            style: E,
            [m]: !0,
            children: [
                (0, i.jsxs)(o.D, {
                    onClick: A,
                    onKeyDown: (e) => {
                        e.key !== u.dh.ESCAPE && e.stopPropagation();
                    },
                    className: r()(d.wx, { [d.bG]: null != I || null != A }),
                    "aria-expanded": null != I ? !I : void 0,
                    "aria-label": y,
                    children: [
                        null != p && (0, i.jsx)("div", { "aria-hidden": !0, className: d.nr, children: p }),
                        (0, i.jsx)(a.E, {
                            tag: "span",
                            variant: "body-sm/semibold",
                            color: "none",
                            lineClamp: 1,
                            className: d.Gp,
                            children: t,
                        }),
                        null != f ? (0, i.jsx)("div", { className: d.b4, children: f }) : null,
                        null != I
                            ? (0, i.jsx)(c.ChevronSmallDownIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  className: r()(d.Cj, { [d.Tu]: I }),
                                  height: 16,
                                  width: 16,
                              })
                            : null,
                        (l ?? !0 === I) ? n : null,
                        s,
                    ],
                }),
                h,
            ],
        });
    });
n.d(t, {}, { A: f, y: m });
