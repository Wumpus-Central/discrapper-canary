var a = l(477900),
    t = l(582128),
    i = l(901117),
    s = l(323384),
    u = l(866665),
    r = l(559106),
    o = l(34011);
l(647193);
var p = l(65051),
    c = l(258576),
    d = l(146587),
    h = l(717821);
l.d(
    e,
    {},
    {
        A: function (n) {
            let { value: e, onChange: l, error: m, isPrivate: C, disabled: f } = n,
                [g, v] = t.useState(null),
                w = (0, p.A)(e.trim()),
                A = "" === w ? e : w,
                b = C ? i.AppsLockIcon : s.AppsIcon,
                k = d.intl.string(c.default.xI4N6Q),
                x = d.intl.string(c.default.RXXA5n);
            return (0, a.jsx)(u.m, {
                text: k,
                shouldShow: null == g,
                children: (0, a.jsxs)("div", {
                    className: h.Ix,
                    children: [
                        (0, a.jsx)(r.vN, {
                            children: (0, a.jsx)("span", {
                                className: h.Kk,
                                role: "img",
                                "aria-label": k,
                                tabIndex: 0,
                                children: (0, a.jsx)(b, {
                                    size: "refresh_sm",
                                    color: "currentColor",
                                    "aria-hidden": !0,
                                }),
                            }),
                        }),
                        (0, a.jsx)("div", {
                            className: h.uE,
                            children: (0, a.jsx)(o.w, {
                                label: x,
                                hideLabel: !0,
                                required: !0,
                                value: g ?? A,
                                onChange: (n) => {
                                    (v(n), l(n));
                                },
                                onFocus: () => v(A),
                                onBlur: () => v(null),
                                placeholder: x,
                                error: m ?? void 0,
                                maxLength: 100,
                                disabled: f,
                                autoComplete: "off",
                                paddingBlock: "md",
                                paddingInline: "sm",
                                textVariant: "body-md/medium",
                            }),
                        }),
                    ],
                }),
            });
        },
    },
);
