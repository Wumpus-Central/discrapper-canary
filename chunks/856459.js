var i = n(477900),
    l = n(582128),
    s = n(646514),
    r = n(331322),
    a = n(403581),
    o = n(534514),
    c = n(805251),
    u = n(834730),
    d = n(43990),
    m = n(866665),
    f = n(408278),
    h = n(789645),
    g = n(240248),
    E = n(49999),
    p = n(997758),
    I = n(792996),
    A = n(857913),
    y = n(298079);
let x = (0, g.xI)(s.A.space.PX_128) - 1;
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onViewEmojiPacks: t, onDismiss: n } = e,
                g = l.useId();
            return (0, i.jsxs)(r.B, {
                as: "section",
                "aria-labelledby": g,
                className: A.vK,
                direction: "horizontal",
                align: "center",
                gap: 8,
                padding: { left: 16, right: 12 },
                fullWidth: !1,
                children: [
                    (0, i.jsxs)(r.B, {
                        className: A.C,
                        direction: "vertical",
                        align: "start",
                        gap: 12,
                        padding: { top: 16, bottom: 16 },
                        fullWidth: !1,
                        children: [
                            (0, i.jsxs)(r.B, {
                                direction: "vertical",
                                gap: 4,
                                fullWidth: !1,
                                children: [
                                    (0, i.jsxs)(r.B, {
                                        className: A.$,
                                        direction: "horizontal",
                                        align: "center",
                                        gap: 4,
                                        fullWidth: !1,
                                        children: [
                                            (0, i.jsx)(a.NitroWheelIcon, {
                                                color: s.A.colors.ICON_DEFAULT,
                                                size: "xs",
                                            }),
                                            (0, i.jsx)(o.D, {
                                                id: g,
                                                variant: "body-sm/semibold",
                                                color: "text-default",
                                                children: I.intl.string(p.default["0+5+Oy"]),
                                            }),
                                            (0, i.jsx)(c.E, { type: "beta", variant: "primary" }),
                                        ],
                                    }),
                                    (0, i.jsx)(u.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        lineClamp: 2,
                                        children: I.intl.string(p.default["6mcVBm"]),
                                    }),
                                ],
                            }),
                            (0, i.jsx)(d.$, {
                                size: "sm",
                                variant: "secondary",
                                text: I.intl.string(p.default.Nj8Y3C),
                                onClick: function () {
                                    (n(E.i.TAKE_ACTION), t());
                                },
                            }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: A.Sl,
                        children: (0, i.jsx)("img", { alt: "", className: A.Qw, src: y.A }),
                    }),
                    (0, i.jsx)("div", {
                        className: A.VN,
                        children: (0, i.jsx)(m.m, {
                            text: I.intl.string(I.t.WAI6xu),
                            children: (0, i.jsx)(f.K, {
                                "aria-label": I.intl.string(I.t.WAI6xu),
                                icon: h.XSmallIcon,
                                size: "sm",
                                variant: "icon-only",
                                onClick: () => n(E.i.USER_DISMISS),
                            }),
                        }),
                    }),
                ],
            });
        },
        D: x,
    },
);
