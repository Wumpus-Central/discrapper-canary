var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(319354),
    l = n(866665),
    o = n(939249),
    d = n(573435),
    c = n(428588);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    icon: t,
                    size: n = "sm",
                    onClick: r,
                    selected: u = !1,
                    showBadge: _ = !1,
                    disabled: E = !1,
                    color: A,
                    colorClass: f,
                    tooltip: h,
                    tooltipKeyboardShortcut: I,
                    overlay: p,
                    "aria-label": m,
                    "aria-expanded": g,
                    "aria-haspopup": T,
                    "data-jump-section": S,
                    ref: N,
                } = e,
                C = (0, i.jsx)(t, { size: n, color: A ?? "currentColor", colorClass: f });
            return (0, i.jsx)(l.m, {
                position: "bottom",
                text: h,
                keyboardShortcut: I,
                ariaHidden: !0,
                children: (0, i.jsxs)(o.D, {
                    innerRef: N,
                    tag: "div",
                    onClick: E ? void 0 : r,
                    className: a()(c.vk, { [c.wH]: u, [c.r9]: E }),
                    role: "button",
                    "aria-label": null != m ? m : h,
                    "aria-haspopup": T,
                    "aria-expanded": g,
                    "data-jump-section": S,
                    "aria-disabled": E,
                    children: [
                        _
                            ? (0, i.jsxs)("div", {
                                  className: c.fC,
                                  children: [
                                      (0, i.jsx)(d.Ay, {
                                          mask: d.Ay.Masks.HEADER_BAR_BADGE_BOTTOM,
                                          height: s.E[n],
                                          width: s.E[n],
                                          children: C,
                                      }),
                                      (0, i.jsx)("span", { className: c.qS }),
                                  ],
                              })
                            : C,
                        p,
                    ],
                }),
            });
        },
    },
);
