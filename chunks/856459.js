var i = n(477900),
    s = n(582128),
    l = n(646514),
    r = n(331322),
    a = n(403581),
    o = n(534514),
    c = n(805251),
    u = n(834730),
    d = n(821609),
    m = n(866665),
    E = n(408278),
    I = n(789645),
    f = n(240248),
    g = n(49999),
    h = n(997758),
    A = n(792996),
    p = n(857913),
    N = n(298079);
let _ = (0, f.xI)(l.A.space.PX_128) - 1;
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onViewEmojiPacks: t, onDismiss: n } = e,
                f = s.useId();
            return (0, i.jsxs)(r.B, {
                as: "section",
                "aria-labelledby": f,
                className: p.vK,
                direction: "horizontal",
                align: "center",
                gap: 8,
                padding: { left: 16, right: 12 },
                fullWidth: !1,
                children: [
                    (0, i.jsxs)(r.B, {
                        className: p.C,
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
                                        className: p.$,
                                        direction: "horizontal",
                                        align: "center",
                                        gap: 4,
                                        fullWidth: !1,
                                        children: [
                                            (0, i.jsx)(a.NitroWheelIcon, {
                                                color: l.A.colors.ICON_DEFAULT,
                                                size: "xs",
                                            }),
                                            (0, i.jsx)(o.D, {
                                                id: f,
                                                variant: "body-sm/semibold",
                                                color: "text-default",
                                                children: A.intl.string(h.default["0+5+Oy"]),
                                            }),
                                            (0, i.jsx)(c.E, { type: "beta", variant: "primary" }),
                                        ],
                                    }),
                                    (0, i.jsx)(u.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        lineClamp: 2,
                                        children: A.intl.string(h.default["6mcVBm"]),
                                    }),
                                ],
                            }),
                            (0, i.jsx)(d.$, {
                                size: "sm",
                                variant: "secondary",
                                text: A.intl.string(h.default.Nj8Y3C),
                                onClick: function () {
                                    (n(g.i.TAKE_ACTION), t());
                                },
                            }),
                        ],
                    }),
                    (0, i.jsx)("div", {
                        className: p.Sl,
                        children: (0, i.jsx)("img", { alt: "", className: p.Qw, src: N.A }),
                    }),
                    (0, i.jsx)("div", {
                        className: p.VN,
                        children: (0, i.jsx)(m.m, {
                            text: A.intl.string(A.t.WAI6xu),
                            children: (0, i.jsx)(E.K, {
                                "aria-label": A.intl.string(A.t.WAI6xu),
                                icon: I.XSmallIcon,
                                size: "sm",
                                variant: "icon-only",
                                onClick: () => n(g.i.USER_DISMISS),
                            }),
                        }),
                    }),
                ],
            });
        },
        D: _,
    },
);
