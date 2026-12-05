i.r(e);
var a = i(477900),
    t = i(582128),
    l = i(408278),
    n = i(477155),
    r = i(534514),
    c = i(43990),
    d = i(516521),
    o = i(271072),
    u = i(34690),
    m = i(792996),
    h = i(159887);
i.d(
    e,
    {},
    {
        default: function (s) {
            let { onBack: e } = s;
            (0, u.G7)();
            let i = (0, o.di)(),
                p = t.useRef(null);
            return (
                t.useEffect(() => {
                    p.current?.focus();
                }, []),
                (0, a.jsxs)("div", {
                    className: h.Ww,
                    children: [
                        (0, a.jsxs)("div", {
                            className: h.wx,
                            children: [
                                (0, a.jsx)(l.K, {
                                    buttonRef: p,
                                    variant: "secondary",
                                    size: "sm",
                                    icon: n.ArrowSmallLeftIcon,
                                    "aria-label": m.intl.string(m.t["13/7kX"]),
                                    onClick: e,
                                }),
                                (0, a.jsx)(r.D, {
                                    variant: "heading-sm/semibold",
                                    color: "text-default",
                                    lineClamp: 1,
                                    className: h.DD,
                                    children: m.intl.string(m.t.qSVpwd),
                                }),
                                (0, a.jsx)(c.$, {
                                    variant: "primary",
                                    size: "sm",
                                    text: m.intl.string(m.t.fLgtLA),
                                    disabled: i,
                                    onClick: () => (0, o.Xq)(),
                                }),
                            ],
                        }),
                        (0, a.jsx)("div", {
                            className: h.nd,
                            children: (0, a.jsx)(d.Ch, {
                                className: h.XG,
                                children: (0, a.jsx)(o.HL, { className: h.p_ }),
                            }),
                        }),
                    ],
                })
            );
        },
    },
);
