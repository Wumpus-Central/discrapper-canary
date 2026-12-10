var s = i(477900);
i(582128);
var n = i(534514),
    l = i(834730),
    a = i(691885),
    r = i(825484),
    c = i(43990),
    o = i(506425);
i.d(
    t,
    {},
    {
        A: function (e) {
            let {
                heading: t,
                subtitle: i,
                methodSelect: d,
                ctaButton: u,
                secondaryCtaButton: m,
                children: x,
                footerNotice: h,
            } = e;
            return (0, s.jsxs)("div", {
                className: o.kL,
                children: [
                    (0, s.jsx)(n.D, {
                        variant: "heading-xl/semibold",
                        color: "text-strong",
                        className: o.DD,
                        children: t,
                    }),
                    (0, s.jsx)(l.E, { variant: "body-sm/medium", color: "text-subtle", className: o.VA, children: i }),
                    null != d &&
                        d.length > 0 &&
                        d.map(
                            (e) =>
                                !1 !== e.visible &&
                                (0, s.jsx)(
                                    "div",
                                    {
                                        className: o.oL,
                                        children: (0, s.jsx)(a.l, {
                                            label: e.label,
                                            hideLabel: !0,
                                            placeholder: e.placeholder,
                                            selectionMode: "single",
                                            fullWidth: !0,
                                            value: e.value ?? void 0,
                                            onSelectionChange: (t) => {
                                                e.onSelectionChange(t);
                                            },
                                            options: e.options,
                                            disabled: e.disabled,
                                        }),
                                    },
                                    e.label,
                                ),
                        ),
                    x,
                    null != u &&
                        (0, s.jsx)("div", {
                            className: o.WJ,
                            children: (0, s.jsxs)(r.e, {
                                direction: "vertical",
                                fullWidth: !0,
                                size: "md",
                                children: [
                                    null != u &&
                                        (0, s.jsx)(c.$, {
                                            variant: "primary",
                                            text: u.text,
                                            loading: u.loading,
                                            icon: u.icon,
                                            onClick: u.onClick,
                                        }),
                                    null != m &&
                                        (0, s.jsx)(c.$, {
                                            variant: "secondary",
                                            text: m.text,
                                            loading: m.loading,
                                            icon: m.icon,
                                            onClick: m.onClick,
                                        }),
                                ],
                            }),
                        }),
                    null != h && (0, s.jsx)("div", { className: o.wi, children: h }),
                ],
            });
        },
    },
);
