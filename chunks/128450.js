var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    t = n(834730),
    s = n(742158),
    d = n(244367),
    u = n(450232),
    c = n(468450),
    o = n(212168),
    p = n(3294);
function m(e) {
    let { errors: l } = e;
    return (0, i.jsx)(i.Fragment, {
        children: l.map((e, l) =>
            (0, i.jsx)(
                t.E,
                { variant: "body-xs/normal", color: "text-feedback-critical", className: p.gJ, children: (0, c.d3)(e) },
                l,
            ),
        ),
    });
}
n.d(
    l,
    {},
    {
        A: function (e) {
            let {
                title: l,
                titleIcon: n,
                titleBadge: r,
                titleId: t,
                description: c,
                children: g,
                className: f,
                errors: h,
                disabled: v = !1,
                hideDivider: x = !1,
                showBorder: b = !1,
                borderType: A,
                hasBackground: j = !1,
                forcedDivider: N = !1,
                showPremiumIcon: k = !1,
                ref: y,
            } = e;
            return (0, i.jsx)("div", {
                className: a()(p.fz, f, { [p.r9]: v, [p.Ai]: x, [p.Ac]: b, [p.Cx]: N }),
                ref: y,
                children: (0, i.jsxs)(o.A, {
                    className: p.D6,
                    backgroundClassName: p.fr,
                    isShown: b,
                    type: A,
                    hasBackground: j,
                    children: [
                        (0, i.jsxs)(s.z, {
                            className: p.DD,
                            id: t,
                            "data-migration-pending": !0,
                            children: [l, k && (0, i.jsx)(u.A, { size: "xs", inline: !0 }), n, r],
                        }),
                        null != c
                            ? (0, i.jsx)(d.a, {
                                  type: d.a.Types.DESCRIPTION,
                                  className: p.yV,
                                  "data-migration-pending": !0,
                                  children: c,
                              })
                            : null,
                        g,
                        null != h && (0, i.jsx)(m, { errors: h }),
                    ],
                }),
            });
        },
    },
);
