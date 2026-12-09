var t = l(477900),
    a = l(582128);
if (221552 == l.j) var i = l(331322);
if (221552 == l.j) var r = l(834730);
var s = l(617025),
    d = l(263541),
    u = l(160676),
    o = l(792996),
    c = l(404785);
function f(e) {
    let n = (0, d.t)(e);
    return [
        { label: o.intl.string(u.default.h1JX4d), value: e.size },
        { label: o.intl.string(u.default.qEIf39), value: `${n.padding ?? "\u2014"} / ${n.margin ?? "\u2014"}` },
        { label: o.intl.string(u.default.RLn08b), value: (0, s.S$)(n.color, e.tokens, "color"), swatch: n.color },
        { label: o.intl.string(u.default.CGbR7z), value: (0, s.S$)(n.bg, e.tokens, "bg"), swatch: n.bg },
        { label: o.intl.string(u.default["RfFg/G"]), value: n.font },
        { label: o.intl.string(u.default.WfliIy), value: n.radius },
    ];
}
function g(e) {
    let { color: n } = e;
    return (0, t.jsx)("span", {
        "aria-hidden": !0,
        className: c.nf,
        ref: (e) => {
            null != e && (e.style.backgroundColor = n);
        },
    });
}
l.d(
    n,
    {},
    {
        $F: g,
        bB: function (e) {
            let { reference: n } = e;
            return (0, t.jsxs)(i.B, {
                gap: 12,
                padding: 16,
                fullWidth: !1,
                className: c.Nr,
                children: [
                    (0, t.jsxs)(i.B, {
                        direction: "horizontal",
                        align: "center",
                        justify: "space-between",
                        gap: 8,
                        className: c.DD,
                        children: [
                            (0, t.jsx)(r.E, { variant: "body-md/semibold", lineClamp: 1, children: n.name }),
                            (0, t.jsx)(r.E, {
                                variant: "body-xs/medium",
                                color: "text-subtle",
                                children: `<${n.tag}>`,
                            }),
                        ],
                    }),
                    (0, t.jsx)("div", {
                        className: c.Ge,
                        children: f(n).map((e) => {
                            let { label: n, value: l, swatch: s } = e;
                            return (0, t.jsxs)(
                                a.Fragment,
                                {
                                    children: [
                                        (0, t.jsx)(r.E, {
                                            variant: "body-sm/medium",
                                            color: "text-subtle",
                                            children: n,
                                        }),
                                        (0, t.jsxs)(i.B, {
                                            direction: "horizontal",
                                            align: "center",
                                            gap: 6,
                                            className: c.Uq,
                                            children: [
                                                null != s && (0, t.jsx)(g, { color: s }),
                                                (0, t.jsx)(r.E, {
                                                    variant: "body-sm/normal",
                                                    lineClamp: 1,
                                                    children: l ?? "\u2014",
                                                }),
                                            ],
                                        }),
                                    ],
                                },
                                n,
                            );
                        }),
                    }),
                    !1,
                ],
            });
        },
        l$: f,
    },
);
