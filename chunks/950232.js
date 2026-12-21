var r = n(477900);
n(582128);
var i = n(150934),
    a = n(289873),
    l = n(885574),
    s = n(866665),
    u = n(883904);
n.d(
    t,
    {},
    {
        k: function (e) {
            let {
                    label: t,
                    description: n,
                    checked: o,
                    onChange: c,
                    disabled: d = !1,
                    disabledTooltip: m,
                    showDisabledInfoIcon: f = !0,
                    locked: p = !1,
                    loading: v = !1,
                    loadingBalance: g = !1,
                } = e,
                x = v || g,
                b = d || x,
                h = b || p ? m : void 0,
                y = (0, r.jsxs)("div", {
                    className: u.kL,
                    "data-disabled": b || void 0,
                    "data-locked": p || void 0,
                    "aria-busy": x || void 0,
                    children: [
                        (0, r.jsx)(i.S, {
                            label: t,
                            description: g ? void 0 : n,
                            checked: !v && o,
                            disabled: b || p,
                            onChange: c,
                        }),
                        v && (0, r.jsx)(a.y, { className: u.u1, type: a.y.Type.SPINNING_CIRCLE_SIMPLE }),
                        b &&
                            null != h &&
                            f &&
                            (0, r.jsx)(l.CircleInformationIcon, {
                                className: u.ZY,
                                size: "xs",
                                color: "currentColor",
                                "aria-hidden": !0,
                            }),
                        g && (0, r.jsx)(a.y, { className: u.ZY, type: a.y.Type.PULSING_ELLIPSIS }),
                    ],
                });
            return null == h ? y : (0, r.jsx)(s.m, { text: h, asContainer: !0, tag: "div", spacing: 6, children: y });
        },
    },
);
