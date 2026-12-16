var l = n(477900);
n(582128);
var i = n(503698),
    r = n.n(i),
    a = n(559106),
    s = n(834730),
    o = n(866665),
    u = n(584841),
    c = n(723149);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    tooltipText: t,
                    "aria-label": n,
                    hideWhenInactive: i = !1,
                    idle: d = !1,
                    icon: m,
                    selectedIcon: p,
                    pressed: g,
                    text: f = null,
                    buttonRef: h,
                    onClick: A,
                    ...x
                } = e,
                v = (0, l.jsx)("span", {
                    className: r()(u.V7, { [u.kl]: i, [u.N7]: d }),
                    children: (0, l.jsx)(a.vN, {
                        children: (0, l.jsxs)("button", {
                            ...x,
                            ref: h,
                            type: "button",
                            className: r()(c.x, { [c.i]: null != f }),
                            "aria-pressed": g,
                            "aria-label": null != f ? void 0 : (n ?? t),
                            onClick: function (e) {
                                (e.stopPropagation(), A?.(e));
                            },
                            children: [
                                (0, l.jsx)(g && null != p ? p : m, {
                                    size: "xs",
                                    color: "currentColor",
                                    "aria-hidden": !0,
                                }),
                                null != f
                                    ? (0, l.jsx)(s.E, {
                                          tag: "span",
                                          variant: "body-sm/medium",
                                          color: "control-overlay-secondary-text-default",
                                          lineClamp: 1,
                                          children: f,
                                      })
                                    : null,
                            ],
                        }),
                    }),
                });
            return null == t ? v : (0, l.jsx)(o.m, { text: t, hideOnClick: !1, children: v });
        },
    },
);
