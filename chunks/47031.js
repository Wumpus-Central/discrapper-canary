var n = a(477900),
    s = a(582128),
    d = a(901117),
    i = a(323384),
    r = a(866665),
    t = a(559106),
    o = a(34011);
a(647193);
var c = a(65051),
    u = a(215380),
    h = a(146587),
    p = a(717821);
a.d(
    l,
    {},
    {
        A: function (e) {
            let { value: l, onChange: a, error: m, isPrivate: x, disabled: b } = e,
                [g, j] = s.useState(null),
                k = (0, c.A)(l.trim()),
                v = "" === k ? l : k,
                f = x ? d.AppsLockIcon : i.AppsIcon,
                I = h.intl.string(u.default.xI4N6Q),
                A = h.intl.string(u.default.RXXA5n);
            return (0, n.jsx)(r.m, {
                text: I,
                shouldShow: null == g,
                children: (0, n.jsxs)("div", {
                    className: p.Ix,
                    children: [
                        (0, n.jsx)(t.vN, {
                            children: (0, n.jsx)("span", {
                                className: p.Kk,
                                role: "img",
                                "aria-label": I,
                                tabIndex: 0,
                                children: (0, n.jsx)(f, {
                                    size: "refresh_sm",
                                    color: "currentColor",
                                    "aria-hidden": !0,
                                }),
                            }),
                        }),
                        (0, n.jsx)("div", {
                            className: p.uE,
                            children: (0, n.jsx)(o.w, {
                                label: A,
                                hideLabel: !0,
                                required: !0,
                                value: g ?? v,
                                onChange: (e) => {
                                    (j(e), a(e));
                                },
                                onFocus: () => j(v),
                                onBlur: () => j(null),
                                placeholder: A,
                                error: m ?? void 0,
                                maxLength: 100,
                                disabled: b,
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
