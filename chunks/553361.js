n.d(t, { A: () => u });
var i = n(477900);
n(582128);
var l = n(182637),
    s = n(503698),
    r = n.n(s),
    a = n(834730),
    o = n(428689),
    d = n(525093);
function c(e) {
    let { total: t, users: n, videoLimit: l } = e;
    return (0, i.jsxs)("div", {
        className: d.iE,
        children: [
            (0, i.jsxs)(a.E, {
                tag: "span",
                color: "text-subtle",
                variant: "body-xs/medium",
                className: r()(d.VV, { [d.Ki]: l, [d.$G]: n >= 100 }),
                children: [
                    l ? (0, i.jsx)(o.VideoIcon, { size: "md", color: "currentColor", className: d.LB }) : null,
                    n.toString().padStart(2, "0"),
                ],
            }),
            (0, i.jsx)(a.E, {
                tag: "span",
                color: "text-subtle",
                variant: "body-xs/medium",
                className: r()(d.X5, { [d.$G]: t >= 100 }),
                children: t.toString().padStart(2, "0"),
            }),
        ],
    });
}
function u(e) {
    let { channel: t, video: n, userCount: s } = e,
        { limit: r } = (0, l.A)(t),
        a = -1,
        o = !1;
    return (
        t.userLimit > 0 && (a = t.userLimit),
        n && r > 0 && ((o = a < 0 || r < a), (a = a > 0 ? Math.min(a, r) : r)),
        (0, i.jsx)(c, { users: s, total: a, videoLimit: o })
    );
}
